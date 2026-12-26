const $=id=>document.getElementById(id), ui=VeilUI, root=document.documentElement
// Keep offline files local and open rendered documentation on the public site.
if(location.hostname==='crxzychen.github.io'){
  for(const link of document.querySelectorAll('#docs a[href$=".md"]')){
    link.href='https://github.com/CrxzyChen/veil-ui/blob/main/'+link.getAttribute('href')
  }
  if($('channel'))$('channel').textContent='在线组件库'
}
const opts=xs=>xs.map(([value,label,icon,disabled=false])=>({value,label,icon,disabled}))
const msg=(s,kind='info')=>$('toast').show(s,kind)
const setOptions=(id,xs)=>$(id).options=opts(xs)
const change=(id,fn)=>$(id).addEventListener('veil-change',e=>{if(e.target===$(id))fn(e.detail.value,e.detail)})
const on=(id,fn)=>$(id).addEventListener('click',fn)
const products=opts([['forge','Forge Studio','B069'],['image','ImageStudio','B005'],['wenque','问雀','B077'],['novel','织章','B169'],['node','巡燕','B163']])
const nav=[
 ['overview','组件总览','B002'],['buttons','按钮与工具','B018'],['fields','输入与选择','B048'],
 ['data','导航与数据','B008'],['feedback','弹窗与反馈','B077'],['icons','图标库','B150']
]
const snippets={
 overview:['VeilSlider','旋转角度','angle'],
 buttons:['VeilButton','保存更改','save'],
 fields:['VeilField','项目名称','name'],
 data:['VeilTabs','工作区','view'],
 feedback:['VeilDialog','保存到项目？','save'],
 icons:['VeilIcon','图标','F09']
}
let active='overview',picked='F09',version=0
let editor, savePoint, prior=[]
const defaultState={name:'棱镜模块',angle:32,zoom:1,x:0,y:0,material:'ice',opacity:84,gap:51,grid:true}
let config={product:'forge',size:'auto',mode:'light',solid:false}
$('product').options=products
setOptions('devices',[['auto','自适应','B012'],['pc','PC 尺寸','B109'],['pad','Pad 尺寸','B110'],['phone','手机尺寸','B111']])
setOptions('langs',[['web','HTML'],['react','React'],['vue','Vue'],['android','Compose']])
const matFor={forge:'ice',image:'iris',novel:'honey',wenque:'jade',node:'jade'}
function theme(){
 ui.theme(root,config)
 $('mode').setAttribute('icon',config.mode==='light'?'B119':'B118')
 $('mode').label=config.mode==='light'?'切换至深色':'切换至浅色'
}
change('product',v=>{
 config.product=v;theme()
 if(editor){prior.push({...editor});editor.material=matFor[v];if(active==='overview')syncStage()}
})
change('devices',v=>{config.size=v;theme();msg({auto:'跟随窗口尺寸',pc:'PC 控件尺寸',pad:'Pad 控件尺寸',phone:'手机控件尺寸'}[v])})
on('mode',()=>{config.mode=config.mode==='light'?'dark':'light';theme()})
change('solid',(_,d)=>{config.solid=d.selected;theme();msg(config.solid?'已切换为实色面板':'已开启半透明材质')})
on('guide',()=>$('docs').show())
$('which').options=Object.keys(ui.tags).map((name,i)=>({value:name,label:name+' · '+['材质面板','图标','按钮','图标按钮','输入框','多行输入','搜索','复选框','开关','单选组','滑杆','步进器','下拉选择','命令菜单','工具栏','分段选择','标签页','可折叠区域','树形目录','数据表格','弹窗','底部面板','通知','轻提示','进度条','状态标记','空状态','工具提示'][i]}))
function snippet(){
 const comp=$('which').value
 $('source').textContent=sample(comp,$('langs').value,config,picked)
 $('copyStatus').textContent='片段中的状态变量和回调由宿主应用提供。'
}
change('which',snippet)
function openCode(){$('which').value=snippets[active][0];snippet();$('snippet').show()}
$('docs').addEventListener('veil-confirm',()=>setTimeout(openCode,0))
on('code',openCode);change('langs',snippet)
$('snippet').addEventListener('veil-confirm',async e=>{
 e.preventDefault()
 try{await navigator.clipboard.writeText($('source').textContent);$('copyStatus').textContent='已复制代码'}
 catch{const r=document.createRange();r.selectNodeContents($('source'));getSelection().removeAllRanges();getSelection().addRange(r);$('copyStatus').textContent=document.execCommand('copy')?'已复制代码':'已选中代码，按 Ctrl+C 复制。'}
})
for(const [key,label,icon] of nav){
 const a=document.createElement('a');a.className='nav-item';a.href='#'+key;a.id='nav-'+key;a.append(ui.icon(icon),label)
 if(key==='icons'){const num=document.createElement('code');num.textContent='308';a.append(num)}
 $('nav').append(a)
}
const actionButtons=`<div class="line">
<veil-button label="保存更改" kind="primary" icon="B068" id="bSave"></veil-button>
<veil-button label="导入" icon="B065" id="bImport"></veil-button>
<veil-button label="预览" kind="tint" icon="B098" id="bPreview"></veil-button>
<veil-button label="重命名" kind="text" id="bRename"></veil-button>
<veil-button label="删除" kind="danger" icon="B046" id="bDelete"></veil-button>
<veil-button label="已锁定" icon="B050" disabled></veil-button></div>
<veil-dialog id="dDelete" heading="删除示例对象？" message="这是危险操作确认示例。不会修改任何本地文件。" kind="danger" confirm="确认删除"></veil-dialog>`
function wireActions(){
 on('bSave',()=>{
  const b=$('bSave');b.loading=true
  setTimeout(()=>{b.loading=false;b.setAttribute('success','');b.label='已保存';setTimeout(()=>{b.removeAttribute('success');b.label='保存更改'},1200)},900)
 })
 for(const [id,text] of [['bImport','导入'],['bPreview','预览'],['bRename','重命名']])on(id,()=>msg('已触发「'+text+'」示例'))
 on('bDelete',()=>$('dDelete').show())
 $('dDelete').addEventListener('veil-confirm',()=>msg('删除确认事件已触发','success'))
}
const header=(title,note='')=>'<div class="bar"><h2>'+title+'</h2><span class="fine">'+note+'</span></div>'
const card=(title,children,note='')=>'<section class="glass card">'+header(title,note)+children+'</section>'
const btn=(id,name,ic='',kind='neutral')=>'<veil-button id="'+id+'" kind="'+kind+'" icon="'+ic+'" label="'+name+'"></veil-button>'
const toolSet=[['move','移动','F09'],['rotate','旋转','F10'],['zoom','缩放','F11']]
function syncStage(){
 if(!$('art'))return
 paintPrism($('art'),editor)
 $('name').value=editor.name
 for(const k of ['material','opacity','angle','gap'])if(String($(k).value)!==String(editor[k]))$(k).value=editor[k]
 $('grid').checked=editor.grid
 $('undo').disabled=!prior.length
 $('level').textContent=Math.round(editor.zoom*100)+'%'
 $('save').disabled=!editor.name.trim()
 $('name').setAttribute('error',editor.name.trim()?'':'请输入对象名称')
 const dirty=JSON.stringify(editor)!==JSON.stringify(savePoint)
 $('saved').label=dirty?'有更改':'已保存'
 $('saved').setAttribute('kind',dirty?'warning':'success')
}
function overview(){
 $('page').innerHTML=`<div class="workspace"><section class="glass canvas">
 <div class="canvas-top"><span class="pill-title"><veil-icon icon="B145"></veil-icon>材质预览</span>
 <div class="canvas-tools"><veil-icon-button id="undo" icon="B030" label="撤销" disabled></veil-icon-button><veil-icon-button id="fit" icon="B167" label="还原视角"></veil-icon-button></div></div>
 <svg id="art" viewBox="0 0 640 420" role="img" aria-label="可拖动的四层玻璃棱镜，使用右侧参数也可调整" preserveAspectRatio="xMidYMid meet"></svg>
 <div class="canvas-foot"><veil-toolbar id="transform" label="视口工具" value="rotate"></veil-toolbar>
 <div class="zoom"><veil-icon-button id="minus" icon="B038" label="缩小"></veil-icon-button><code id="level">100%</code><veil-icon-button id="plus" icon="B037" label="放大"></veil-icon-button></div></div>
 </section>
 <section class="glass inspector"><div class="bar"><h2><veil-icon icon="B048"></veil-icon>对象检查器</h2><veil-badge id="saved" label="已保存" kind="success"></veil-badge></div>
 <veil-field id="name" label="对象名称" icon="B069" max-length="36" required></veil-field>
 <veil-select id="material" label="玻璃材质"></veil-select>
 <div class="adjust"><veil-slider id="angle" label="旋转角度" unit="°" min="0" max="360"></veil-slider>
 <veil-slider id="opacity" label="不透明度" min="8" max="100" unit="%"></veil-slider></div>
 <div class="bar params"><veil-switch label="网格" id="grid"></veil-switch><div class="line smallgap"><span class="fine">层距</span><veil-stepper id="gap" min="18" max="66" step="1" title-text="层距"></veil-stepper></div></div>
 <div class="ins-actions"><veil-button label="重置" id="reset"></veil-button><veil-button id="save" icon="B068" label="保存更改" kind="primary"></veil-button></div>
 </section></div>
 <section class="glass card"><div class="bar"><h2>按钮样式</h2><a href="#buttons">全部状态　→</a></div>`+actionButtons+`</section>
 <veil-dialog id="confirm" heading="保存材质参数？" confirm="保存" message="保存为本次预览的基准值。刷新页面后会恢复默认参数。">
 <div class="dialog-detail"><veil-check id="fail" label="模拟一次保存失败"></veil-check><veil-notice hidden kind="error" id="error" message="保存失败，已保留参数。请重试。"></veil-notice></div></veil-dialog>`
 setOptions('transform',toolSet)
 setOptions('material',[['ice','冰蓝水晶','B069'],['iris','鸢尾紫','B069'],['jade','青瓷绿','B069'],['honey','暖琥珀','B069']])
 if(!editor){editor={...defaultState,material:matFor[config.product]};savePoint={...editor}}
 syncStage()
 const checkpoint=()=>{prior.push({...editor});if(prior.length>40)prior.shift()}
 let last='',stamp=0
 for(const k of ['name','material','angle','opacity','grid','gap']) change(k,(v,detail)=>{
  if(last!==k||Date.now()-stamp>520||['grid','material'].includes(k))checkpoint()
  stamp=Date.now();last=k
  editor[k]=k==='grid'?detail.checked:['angle','opacity','gap'].includes(k)?+v:v
  syncStage()
 })
 on('undo',()=>{if(prior.length){editor=prior.pop();last='';syncStage()}})
 on('reset',()=>{checkpoint();editor={...defaultState,material:matFor[config.product]};syncStage()})
 on('fit',()=>{checkpoint();Object.assign(editor,{x:0,y:0,zoom:1,angle:32});syncStage()})
 const zoom=v=>Math.min(1.55,Math.max(.5,v))
 for(const [k,d] of [['minus',-.1],['plus',.1]])on(k,()=>{checkpoint();editor.zoom=zoom(editor.zoom+d);syncStage()})
 const art=$('art')
 let drag
 art.onpointerdown=e=>{if(e.button!==0)return;drag={x:e.clientX,y:e.clientY,state:{...editor}};art.setPointerCapture(e.pointerId)}
 art.onlostpointercapture=()=>drag=null
 art.onpointermove=e=>{
   if(!drag||!art.hasPointerCapture(e.pointerId))return
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y, origin=drag.state
   if(!drag.started){drag.started=true;checkpoint()}
   if($('transform').value==='rotate')editor.angle=(Math.round(origin.angle+dx*.6)%360+360)%360
   else if($('transform').value==='zoom')editor.zoom=zoom(origin.zoom-dy*.006)
   else{editor.x=Math.min(160,Math.max(-160,origin.x+dx));editor.y=Math.min(120,Math.max(-120,origin.y+dy))}
   syncStage()
 }
 const dialog=$('confirm'), current=version
 on('save',()=>{$('error').hidden=true;dialog.show()})
 dialog.addEventListener('veil-confirm',e=>{
   e.preventDefault();dialog.loading=true
   const run=++dialog.attempt
   setTimeout(()=>{
     if(current!==version||run!==dialog.attempt||!dialog.open)return
     dialog.loading=false
     if($('fail').checked){$('fail').checked=false;$('error').hidden=false;return}
     savePoint={...editor};prior=[];syncStage();dialog.close('confirm');msg('材质参数已保存','success')
   },670)
 })
 dialog.attempt=0
 dialog.addEventListener('veil-close',()=>{dialog.attempt++;dialog.loading=false})
 wireActions()
}

