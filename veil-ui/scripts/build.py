"""Rebuild the two adapters from tokens.json. Default mode compares only."""
import argparse,json,math
from pathlib import Path
A=Path(__file__).resolve().parents[1]/"assets"
t=json.loads((A/"tokens.json").read_text(encoding="utf-8"))
def rgb(s):return [int(s[i:i+2],16) for i in (1,3,5)]
def lum(s):
    c=[n/255 for n in rgb(s)]
    return sum(k*(v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4) for v,k in zip(c,(.2126,.7152,.0722)))
def contrast(a,b):
    lo,hi=sorted((lum(a),lum(b)))
    return (hi+.05)/(lo+.05)
def hx(numbers):return "#"+"".join(f"{round(x):02X}" for x in numbers)
def mix(col,base,v):return hx([x*v+y*(1-v) for x,y in zip(rgb(col),rgb(base))])
def safe(c,bg,ratio=None,goal=None):
    for i in range(101):
        x=mix(goal or ('#000000' if lum(bg)>.4 else '#FFFFFF'),c,i/100)
        if contrast(x,bg)>=(ratio or t['shared']['contrast']['body']):return x
    raise ValueError((c,bg))
def resolve(product,mode):
    theme=t['products'][product]
    p={**t[mode],**theme[mode]}
    dark=mode=="dark"
    wall=p.pop('wall')
    p.update({f'wall{i}':c for i,c in enumerate(wall)})
    p['select']=p['accent']+('2D' if dark else '1B')
    p['onAction']='#FFFFFF'
    p['action']=safe(theme['action'][1][1],p['onAction'],4.8)
    p['danger']=safe('#BB304A',p['onAction'],4.8)
    for k in ['dim','link','error','success','warning','sub','ink']:
        p[k]=safe(p[k],p['base'])
    p['edgeStrong']=safe(p['edge'][:7],p['base'],3.1)
    # Opaque alternatives when translucency would interfere with the content.
    p['panel']=mix(p['base'],p['ink'],.952 if dark else .968)
    p['raised']=mix(p['base'],'#FFFFFF',.92 if dark else .32)
    p['solidSelect']=mix(p['accent'],p['base'],.16 if dark else .095)
    p['solidHover']=mix(p['ink'],p['base'],.09 if dark else .06)
    p['solidActive']=mix(p['link'],p['base'],.22 if dark else .14)
    return p
def ramps(product,mode):
    item=t['products'][product]
    alt=item.get('glassColors',{}).get(mode,{})
    values={k:[[n,alt.get(c,c),o] for n,c,o in s[mode]] for k,s in t['surfaces'].items()}
    values['rim']=t['rim'][mode]
    values['art']=item['action']
    values['label']=[[n,safe(c,'#FFFFFF',4.65),alpha] for n,c,alpha in item['action']]
    return values
def alpha(s,a):return s+f'{round(a*255):02X}'
def rule(sel,values):
    return sel+' {\n'+''.join(f'  {k}: {v};\n' for k,v in values.items())+'}\n'
def css():
    sh=t['shared']
    def density(size):
        l=t['layout'][size]
        return {'--v-'+k:f'{v}px' for k,v in l.items() if k in ['button','radius','field','fieldRadius','target','icon','option','compactButton','compactRadius']}
    out='/* '+t['version']+' • generated from assets/tokens.json */\n'
    base={'--v-'+k:str(sh[k])+'px' for k in ['blur','outerRim','innerRim','focusWidth','touchMinimum']}
    base.update({'--v-'+k+'Ms':str(ms)+'ms' for k,ms in sh['duration'].items()})
    base.update({'--v-font-'+k:v for k,v in sh['font'].items()})
    base.update({'--v-type-'+k:f'{weight} {size}px/{height}px var(--v-font-'+('reading' if k=='reading' else 'code' if k=='numeric' else 'ui')+')' for k,(size,height,weight) in sh['type'].items()})
    base.update({'--v-space-'+str(i):str(i)+'px' for i in sh['spacing']})
    base.update({'--v-r-'+k:str(s['radius'][0])+'px' for k,s in t['surfaces'].items()})
    out+=rule('[data-veil]',{**base,**density('phone')})
    for size in ('pad','pc'):
        out+=f"@media (min-width:{t['layout'][size]['minWidth']}px) {{\n"+rule('[data-veil]',density(size))+'}\n'
    for size in ('pc','pad','phone'):
        out+=rule('[data-veil][data-v-size="'+size+'"]',density(size))
    for product in t['products']:
        for mode in ('light','dark'):
            sel=f'[data-veil="{product}"]'+(':not([data-v-theme="dark"])' if mode=='light' else '[data-v-theme="dark"]')
            m={'color-scheme':mode}
            m.update({'--v-'+k:v for k,v in resolve(product,mode).items()})
            for k,stops in ramps(product,mode).items():
                m['--v-gradient-'+k]='linear-gradient(145deg, '+', '.join(alpha(c,x)+' '+str(n)+'%' for n,c,x in stops)+')'
            m['--v-shadow']=', '.join('0 '+str(y)+'px '+str(s*2)+'px '+alpha(col,opacity) for y,s,col,opacity in t['shadow'][mode])
            out+=rule(sel,m)
    return out
def kcol(c):return 'Color(0x'+(c[7:9] if len(c)>7 else 'FF')+c[1:7]+')'
def kt():
    colors=list(resolve('forge','light'))
    out='''// Generated from assets/tokens.json. Change the package to match your UI module.
package veil.ui

import androidx.compose.ui.graphics.Color

data class VeilColors(
'''+''.join(f'    val {k}: Color,\n' for k in colors)+')\n\n'
    out+='data class VeilSize(val button: Int, val radius: Int, val field: Int, val fieldRadius: Int, val option: Int, val icon: Int, val target: Int)\n'
    out+='fun veilSize(widthDp: Int) = when {\n'
    for k,settings in t['layout'].items():
        cond=f'widthDp >= {settings["minWidth"]}' if settings['minWidth'] else 'else'
        out+='    '+cond+' -> VeilSize('+', '.join(str(settings[i]) for i in ['button','radius','field','fieldRadius','option','icon','target'])+')\n'
    out+='}\n\n'
    out+='private val themes = mapOf(\n'
    for product in t['products']:
        for mode in ['light','dark']:
            p=resolve(product,mode)
            out+=f'    "{product}-{mode}" to VeilColors(\n'
            out+=''.join('        '+k+' = '+kcol(p[k])+',\n' for k in colors)+'    ),\n'
    out+=''')

fun veilColors(product: String, dark: Boolean): VeilColors =
    themes.getValue(product + if (dark) "-dark" else "-light")

'''
    out+='private val fills = mapOf(\n'
    for product in t['products']:
        for mode in ['light','dark']:
            for layer,stops in ramps(product,mode).items():
                out+=f'    "{product}-{mode}-{layer}" to listOf('+', '.join(f'{n/100}f to '+kcol(alpha(c,o)) for n,c,o in stops)+'),\n'
    out+=''')

fun veilStops(product: String, dark: Boolean, layer: String): List<Pair<Float,Color>> =
    fills.getValue(product + (if (dark) "-dark-" else "-light-") + layer)
'''
    return out
def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--write',action='store_true',help='Replace only the generated CSS and Kotlin files in this copy.')
    args=ap.parse_args()
    mismatch=[]
    for key,content in [('web/tokens.css',css()),('android/VeilTokens.kt',kt())]:
        f=A/key
        if args.write:
            f.parent.mkdir(exist_ok=True,parents=True)
            f.write_text(content,encoding='utf8')
        if not f.is_file() or f.read_text(encoding='utf8')!=content:mismatch.append(key)
    if mismatch:raise SystemExit('Out of sync: '+str(mismatch))
    print(t['version'], 'CSS + Kotlin OK')
if __name__=='__main__':main()
