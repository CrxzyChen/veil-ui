/* A Playwright page.evaluate expression. Supply selectors for a single real workflow.
   No field values, document content or image data are collected. */
({scope='[data-veil]', touch=false, targets={}, regions={}, rows={}, before=null, theme=null, product=null, expected={}, strictTokens=false}={}) => {
  const host=document.querySelector(scope);
  if(!host)throw Error('Missing scope '+scope);
  const get=sel=>[...host.querySelectorAll(sel)];
  const shown=e=>{
    if(!e||!e.getClientRects().length)return false;
    const s=getComputedStyle(e), r=e.getBoundingClientRect();
    if(s.visibility==='hidden'||s.display==='none'||s.opacity==='0'||r.width<=0||r.height<=0)return false;
    if(r.right<=0||r.left>=innerWidth||r.bottom<=0||r.top>=innerHeight)return false;
    for(let p=e.parentElement;p;p=p.parentElement){
      const style=getComputedStyle(p),clip=p.getBoundingClientRect();
      if(style.overflowY!=='visible' && (r.bottom<=clip.top || r.top>=clip.bottom))return false;
      if(style.overflowX!=='visible' && (r.right<=clip.left || r.left>=clip.right))return false;
    }
    return true;
  };
  const box=e=>{const b=e.getBoundingClientRect();return [b.x,b.y,b.width,b.height].map(x=>Math.round(x*10)/10)};
  const ui=getComputedStyle(host), issues=[];
  const result={viewport:[innerWidth,innerHeight],product:host.dataset.veil,theme:host.dataset.vTheme||'light',targets:{},regions:{},rows:{},tokens:{},issues};
  if(product && result.product!==product)issues.push('wrong product');
  if(theme && result.theme!==theme)issues.push('wrong theme');
  for(const [name,val] of Object.entries(expected)){
    const actual=ui.getPropertyValue(name).trim();
    result.tokens[name]=actual;
    if(actual.toLowerCase()!==String(val).toLowerCase())issues.push('token '+name);
  }
  if(strictTokens&&(!ui.getPropertyValue('--v-ink').trim()||!ui.getPropertyValue('--v-base').trim()))issues.push('missing Veil tokens');
  if(document.documentElement.scrollWidth>innerWidth+1)issues.push('page overflow');
  if(before&&before.viewport.join(',')!==result.viewport.join(','))issues.push('different viewport');
  for(const [key,sel] of Object.entries(targets)){
    const list=get(sel).filter(shown);
    result.targets[key]=list.length;
    if(!list.length)issues.push('missing target '+key);
    for(const b of list){
      const [x,y,w,h]=box(b);
      if(x<-.5||y<-.5||x+w>innerWidth+.5||y+h>innerHeight+.5)issues.push('clipped target '+key);
      if(touch&&Math.min(w,h)<43.99)issues.push('small hit area '+key);
      if(!b.hasAttribute('disabled')&&!b.contains(document.elementFromPoint(x+w/2,y+h/2)))issues.push('covered target '+key);
    }
  }
  for(const [key,sel] of Object.entries(regions)){
    const node=get(sel).find(shown);result.regions[key]=node?box(node):null;
    if(!node)issues.push('missing region '+key);
  }
  for(const [key,sel] of Object.entries(rows))result.rows[key]=get(sel).filter(shown).length;
  if(before){
    for(const group of ['rows','targets']) for(const [key,count] of Object.entries(before[group]||{})){
      if(!(result[group][key]>=count))issues.push('density regression '+group+' '+key);
    }
    for(const [key,value] of Object.entries(before.regions||{})){
      if(value && !result.regions[key])issues.push('lost region '+key);
    }
  }
  return result;
}
