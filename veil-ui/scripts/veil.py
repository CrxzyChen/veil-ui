"""Offline lookup for Veil. Python 3.9+, standard library only. Reads by default."""
import argparse, json, re, sys, zipfile
from pathlib import Path
from xml.etree import ElementTree as ET
sys.dont_write_bytecode=True
import build
S=Path(__file__).resolve().parents[1]
R=S/'references'
A=S/'assets'
def read(name):return json.loads((R/(name+'.json')).read_text(encoding='utf-8'))
boards=read('boards')
icons=read('icons')
tokens=build.t
pr=tokens['products']
routes=dict(button=['Buttons','BTouch'],field=['Fields','FTouch'],menu=['Dropdown','DTouch','Menus'],dialog=['Dialogs','MTouch','Sheets'],icon=['Glyphs','ITouch'],workspace=['Tools','Data','Tabs'],feedback=['Notices','Progress'],input=['Search','Choice','Parameters','Advanced'],mobile=['Phone','Sheets'],surface=['Color','Surfaces','Type','Density','Interaction'])
def emit(d):print(json.dumps(d,ensure_ascii=False,indent=2))
def board(name):
    b=boards[name]
    return dict(name=name,title=b['title'],light='references/'+b['light'],dark='references/'+b['dark'])
def brief(args):
    app=pr[args.product]
    direct=app['screens'].get(args.device,[])
    alt=list(app['screens'].values())[0]
    if not direct and args.device=='pad':
        alt=app['screens'].get('pc',app['screens'].get('phone',alt))
    if not direct and args.device in ('phone','pc'):
        alt=app['screens'].get('pad',alt)
    screens=direct or alt
    recipes=[args.component] if args.component else ['mobile' if args.device=='phone' else 'workspace']
    chosen=['Density','Surfaces']+[i for recipe in recipes for i in routes[recipe]]
    if args.product in ('forge','image') and args.component=='icon':
        chosen.extend([args.product.title(),args.product.title()+'State'])
    emit(dict(product=app['label'],device=args.device,
              note=('参考概念稿，按实际指令表核对。' if direct==['ForgeTouch'] else '使用本端整屏稿' if direct else '没有此端整屏稿。所列为邻近端参考，需按三端规范重新编排并标明推演。'),
              layout=tokens['layout'][args.device],
              colors={m:{k:v for k,v in build.resolve(args.product,m).items() if k in ['ink','sub','base','accent','link','focus','action']} for m in ['light','dark']},
              screens=[board(k) for k in screens],
              details=[board(k) for k in dict.fromkeys(chosen)],
              examples={k:icons[k]['label'] for k in app['examples']},
              mapping='references/products.md',verification='references/review.md'))
def find(args):
    items=icons if args.cmd=='icon' else read('parts')
    key=args.query.strip()
    rows={k:v for k,v in items.items() if key.lower()==k.lower()}
    if not rows:rows={k:v for k,v in items.items() if key.lower() in (k+' '+' '.join(map(str,v.values()))).lower()}
    if not rows:raise SystemExit('未匹配。按中文功能名、英文名称或精确编号查询。')
    if not args.out:return emit(rows)
    if len(rows)!=1:raise SystemExit('请先查询，再按唯一编号导出。')
    name=next(iter(rows))
    f=Path(args.out)
    if f.suffix.lower()!='.svg':raise SystemExit('导出路径应以 .svg 结尾。')
    icon=args.cmd=='icon'
    with zipfile.ZipFile(A/('icons.zip' if icon else 'parts.zip')) as z:
        data=z.read(name+'/'+args.variant+'.svg' if icon else name+'.svg')
    with f.open('xb') as out:out.write(data)
    print(name, f.resolve())
def require(x,label):
    if not x:raise SystemExit('Check failed: '+label)
def component(args):
    examples=read('components')
    if not args.name:
        print(chr(10).join(examples))
        return
    key=lambda s:s.lower().replace('-','').removeprefix('veil')
    name=next((n for n in examples if key(n)==key(args.name)),None)
    if not name:raise SystemExit('未匹配。使用 component 列出组件名。')
    value=examples[name][args.lang]
    if args.lang=='android':
        value=value.replace('VeilTheme("forge"','VeilTheme("'+args.product+'"')
        if args.dark:value=value.replace('dark = false','dark = true')
        if args.solid:value=value.replace('solid = false','solid = true')
    else:
        value=value.replace('data-veil="forge"','data-veil="'+args.product+'"')
        if args.dark:value=value.replace('data-v-theme="light"','data-v-theme="dark"')
        if args.solid:value=value.replace('data-veil=', 'data-v-solid="" data-veil=')
    print(value)
def check_release():
    import hashlib
    examples=read('components')
    require(len(examples)==28,'component count')
    for n,variants in examples.items():
        require(set(variants)=={'web','react','vue','android'} and all(variants.values()),n)
    for file,digest in read('release').items():
        p=A/file
        require(p.is_file() and hashlib.sha256(p.read_bytes()).hexdigest()==digest,file)
    print('OK: 28 components, 112 snippets, Web and Android packages, examples and sources.')
def check():
    check_release()
    for file,src in [('web/tokens.css',build.css()),('android/VeilTokens.kt',build.kt())]:
        require((A/file).read_text(encoding='utf8')==src,file)
    for name,app in pr.items():
        for group in app['screens'].values():
            for k in group:require(k in boards,k)
        for k in app['examples']:require(k in icons,k)
        for m in ['light','dark']:
            c=build.resolve(name,m)
            for k in ['ink','sub','dim','link','success','warning','error']:
                require(build.contrast(c[k],c['base'])>=4.5,name+' '+k)
            for k in ['focus','edgeStrong']:require(build.contrast(c[k],c['base'])>=3,name+' '+k)
            for _,v,_ in build.ramps(name,m)['label']:require(build.contrast(v,c['onAction'])>=4.5,name+' action')
    for ids in routes.values():
        for k in ids:require(k in boards,k)
    for row in boards.values():
        for m in ['light','dark']:
            p=R/row[m]
            require(p.is_file() and p.stat().st_size>10000 and p.read_bytes()[:2]==b'\xff\xd8',str(p))
    parts=read('parts')
    for n,ids in [('icons',[i+'/'+j+'.svg' for i in icons for j in ('mono','light','dark')]),('parts',[i+'.svg' for i in parts])]:
        with zipfile.ZipFile(A/(n+'.zip')) as z:
            require(set(z.namelist())==set(ids) and len(z.namelist())==len(ids),n+' archive')
            for file in ids:
                raw=z.read(file)
                root=ET.fromstring(raw)
                require(root.tag.endswith('svg') and b'<script' not in raw and b'javascript:' not in raw,file)
                if n=='icons':require(root.get('viewBox')=='0 0 24 24',file)
                if file.endswith('/mono.svg'):require(b'currentColor' in raw,file)
    print('OK:',len(pr),'products,',len(boards)*2,'boards,',len(icons),'icons,',len(parts),'samples, CSS/Kotlin consistent, solid-base contrast OK. Rendered UI still needs review.')
def main():
    ap=argparse.ArgumentParser(description=__doc__)
    sub=ap.add_subparsers(dest='cmd',required=True)
    b=sub.add_parser('brief');b.add_argument('product',choices=pr);b.add_argument('device',choices=tokens['layout']);b.add_argument('component',nargs='?',choices=routes)
    c=sub.add_parser('component',help='Print a Web, React, Vue or Compose example')
    c.add_argument('name',nargs='?')
    c.add_argument('lang',nargs='?',default='web',choices=['web','react','vue','android'])
    c.add_argument('--product',choices=pr,default='forge')
    c.add_argument('--dark',action='store_true')
    c.add_argument('--solid',action='store_true')
    sub.add_parser('check')
    for name in ['icon','part']:
        s=sub.add_parser(name);s.add_argument('query');s.add_argument('--out',type=Path)
        if name=='icon':s.add_argument('--variant',choices=['mono','light','dark'],default='mono')
    args=ap.parse_args()
    if args.cmd=='brief':brief(args)
    elif args.cmd=='check':check()
    elif args.cmd=='component':component(args)
    else:find(args)
if __name__=='__main__':main()
