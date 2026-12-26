function buttons(){
 $('page').innerHTML=card('操作按钮',actionButtons,'点击查看反馈')+
 `<div class="pair">`+card('视口工具',`<veil-toolbar id="vp" label="编辑模式" value="move"></veil-toolbar>
 <div class="line"><veil-tooltip label="收藏当前方案"><veil-icon-button id="pin" icon="B084" label="收藏" toggle></veil-icon-button></veil-tooltip>
 <veil-icon-button selected icon="F06" label="正交视图" toggle></veil-icon-button>
 <veil-icon-button icon="F16" label="网格吸附" toggle></veil-icon-button><veil-icon-button icon="F32" label="显示法线" disabled></veil-icon-button>
 <span class="fine" id="vpstate">移动</span></div>`)+card('任务状态',`<div class="line"><veil-button label="保存" kind="primary" icon="B068" loading></veil-button><veil-button label="已完成" success></veil-button><veil-badge kind="warning" label="等待确认" icon="B128"></veil-badge></div>
 <veil-progress label="资源导入" value="65"></veil-progress>`)+`</div>`+
 card('浮动工具栏',`<div class="material-sample"><veil-surface kind="tool"><veil-toolbar id="compareTools" label="图片比较"></veil-toolbar></veil-surface></div>`,'ImageStudio')
 setOptions('vp',[...toolSet,['pivot','编辑枢轴','F12'],['grid','网格吸附','F16'],['focus','聚焦对象','F05']])
 setOptions('compareTools',[['side','并排对比','I49'],['overlay','叠加比较','I50'],['split','滑动分屏','I51'],['raw','查看原片','I53']])
 change('vp',(v,d)=>$('vpstate').textContent=d.option.label)
 change('compareTools',(v,d)=>msg(d.option.label))
 wireActions()
}
function fields(){
 $('page').innerHTML='<div class="pair">'+
 card('表单字段',`<form id="sampleForm" class="form">
 <veil-field name="title" id="project" label="项目名称" required clearable max-length="24" placeholder="输入项目名称" hint="最多 24 个字，输入“灯塔”可测试重名状态"></veil-field>
 <veil-search name="kw" placeholder="搜索资源" label="项目资源"></veil-search>
 <veil-select name="method" label="查看方式" id="method" value="dual"></veil-select>
 <veil-textarea label="项目说明" name="desc" placeholder="补充项目描述"></veil-textarea>
 <div class="line"><veil-button type="submit" label="校验表单" kind="primary"></veil-button><button class="flat" type="reset">重置</button></div>
 </form>`)+card('选择与调整',`<div class="line"><veil-switch label="自动保存" checked></veil-switch><veil-check label="保留副本"></veil-check></div>
 <veil-radio-group id="quality" value="standard" label="渲染质量"></veil-radio-group>
 <veil-slider label="粗糙度" id="rough" min="0" max="100" value="64" unit="%"></veil-slider>
 <veil-stepper label="采样次数" min="1" max="64" value="16"></veil-stepper>
 <veil-field label="只读路径" readonly value="Scenes/Coast.scene.json" icon="B050"></veil-field>
 <veil-field label="暂不可用" disabled placeholder="请先选择对象"></veil-field>`)+'</div>'
 setOptions('method',[['single','单图','B091'],['dual','双图并排','I49'],['overlay','叠加比较','I50'],['split','滑动分屏','I51',true]])
 setOptions('quality',[['low','快速'],['standard','标准'],['large','精细']])
 const validate=()=>{const v=$('project').value.trim();$('project').setAttribute('error',v==='灯塔'?'名称已存在，请更换项目名称。':v?'':'请输入项目名称。')}
 change('project',validate)
 $('sampleForm').addEventListener('invalid',validate,true)
 $('sampleForm').onreset=()=>$('project').removeAttribute('error')
 $('sampleForm').onsubmit=e=>{e.preventDefault();validate();if(e.target.checkValidity())msg('校验通过 · '+new FormData(e.target).get('title'),'success')}
}
function dataPage(){
 $('page').innerHTML='<div class="pair">'+card('场景与对象',`<veil-tree id="tree" value="lamp" label="场景"></veil-tree><div class="fine" id="pickedNode">当前对象 · 航标灯</div>`)+
 card('工作区导航',`<veil-tabs label="视图" id="tabs" value="scene"></veil-tabs><veil-segmented label="坐标系" id="coords" value="world"></veil-segmented>
 <veil-disclosure label="变换参数" open><div class="line"><veil-stepper label="X" value="12" min="-80" max="80"></veil-stepper><veil-stepper label="Y" value="-6" min="-80" max="80"></veil-stepper></div></veil-disclosure><veil-disclosure label="碰撞体"><veil-switch label="启用物理模拟" checked></veil-switch></veil-disclosure>`)+'</div>'+
 card('资源清单','<veil-table id="table" label="资源清单"></veil-table>','点击列名排序')
 $('tree').expanded=['scene','tower']
 $('tree').options=[{label:'海岸场景',value:'scene',icon:'B145',children:[{label:'主摄像机',value:'cam',icon:'F37'},{label:'灯塔',value:'tower',icon:'B069',children:[{label:'航标灯',value:'lamp',icon:'B155'},{label:'外墙',value:'wall',icon:'F41'}]},{label:'海面',value:'sea',icon:'B156'}]}]
 change('tree',(v,d)=>$('pickedNode').textContent='当前对象 · '+d.option.label)
 setOptions('tabs',[['scene','场景'],['asset','资源'],['log','日志']])
 setOptions('coords',[['local','局部坐标','F13'],['world','世界坐标','F14']])
 change('tabs',(v,d)=>msg('切换至'+d.option.label));change('coords',(v,d)=>msg(d.option.label))
 $('table').columns=[{key:'name',label:'文件名',sortable:true},{key:'type',label:'类型',sortable:true},{key:'size',label:'大小 · KB',align:'right',sortable:true},{key:'stamp',label:'修改时间',align:'right',sortable:true}]
 $('table').rows=[{name:'Coast.scene.json',type:'场景',size:185,stamp:'15:33'},{name:'Signal_Red.mat',type:'材质',size:32,stamp:'14:48'},{name:'Beacon.ts',type:'脚本',size:18,stamp:'13:21'},{name:'Tower.glb',type:'模型',size:1058,stamp:'11:30'}]
}
function feedback(){
 $('page').innerHTML=card('弹窗与菜单','<div class="line">'+btn('openAsk','保存确认','B068','primary')+btn('openSheet','底部面板','B011')+'<veil-menu id="menu" label="更多操作" icon="B041"></veil-menu>'+btn('testToast','轻提示','B081','tint')+'</div>')+
 '<div class="pair">'+card('任务反馈',`<veil-notice kind="info" message="当前文件有未同步的修改。" closable></veil-notice><veil-notice kind="warning" message="剩余空间不足，请调整导出尺寸。"></veil-notice><veil-notice kind="error" message="网络连接中断，已保留本地草稿。"></veil-notice><veil-progress label="正在检查资源" indeterminate></veil-progress>`)+
 card('空状态',`<veil-empty label="还没有参考图" description="将常用图片加入项目，随时查看。" icon="I02"><veil-button id="pickImage" label="添加示例" icon="B037"></veil-button></veil-empty>`)+'</div>'+
 `<veil-dialog id="ask" heading="要保存这次修改吗？" message="还有内容未保存。保存后将返回项目列表。" confirm="保存并返回" cancel="继续编辑"></veil-dialog>
 <veil-sheet id="sheet" heading="导出选项" confirm="应用"><veil-select label="输出格式" id="format" value="png"></veil-select><veil-check label="保留透明背景" checked></veil-check></veil-sheet>`
 setOptions('format',[['png','PNG'],['webp','WebP']])
 $('menu').options=[{label:'复制',icon:'B045',value:'copy',shortcut:'Ctrl+C'},{label:'导出副本',icon:'B067',value:'export'},{label:'删除',icon:'B046',value:'delete',danger:true,disabled:true}]
 $('menu').addEventListener('veil-action',e=>msg('已选择 · '+e.detail.label))
 on('openAsk',()=>$('ask').show());on('openSheet',()=>$('sheet').show())
 for(const k of ['ask','sheet'])$(k).addEventListener('veil-close',e=>msg(e.detail.result==='confirm'?'已确认操作':'已取消'))
 on('testToast',()=>msg('项目同步完成','success'))
 on('pickImage',()=>{$('pickImage').parentElement.replaceWith(Object.assign(document.createElement('veil-badge'),{label:'已添加示例'}))})
}
function icons(){
 $('page').innerHTML=`<section class="glass card"><div class="icon-filters"><veil-segmented id="family" value="all" label="图标集"></veil-segmented><veil-search id="findIcon" placeholder="搜索功能、编号或英文名"></veil-search></div>
 <div class="bar selected"><h2 id="selectedLabel"></h2><div class="line"><a class="download" id="dl">下载 SVG</a>`+btn('icCode','使用代码','B124','primary')+`</div></div>
 <div id="results"></div></section>`
 setOptions('family',[['all','全部 308'],['B','通用 180'],['F','Forge 64'],['I','Image 64']])
 function select(id){
  picked=id;const it=ui.catalog[id]
  $('selectedLabel').replaceChildren(ui.icon(id,25),it.label+' · '+id)
  const file=id+'-'+it.name+'.svg'
  $('dl').href='svg/mono/'+({B:'common',F:'forge',I:'image-studio'})[id[0]]+'/'+file;$('dl').download=file
  $('results').querySelectorAll('.symbol').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.id===picked)))
 }
 function filter(){
  const fam=$('family').value,q=$('findIcon').value.trim().toLowerCase()
  const choices=Object.entries(ui.catalog).filter(([id,it])=>(fam==='all'||id.startsWith(fam))&&[id,it.label,it.group,it.name].join(' ').toLowerCase().includes(q))
  $('results').replaceChildren();let previous,group
  for(const [id,it] of choices){
   if(previous!==it.group){previous=it.group;const head=document.createElement('h3');head.textContent=it.group;group=document.createElement('div');group.className='icon-grid';$('results').append(head,group)}
   const b=document.createElement('button'),label=document.createElement('span'),tag=document.createElement('code')
   b.className='symbol';b.title=it.name;b.dataset.id=id;label.textContent=it.label;tag.textContent=id
   b.append(ui.icon(id,24),label,tag);b.onclick=()=>select(id);group.append(b)
  }
  if(!choices.length){$('results').textContent='没有匹配的图标。';$('dl').parentElement.parentElement.hidden=true}
  else{$('dl').parentElement.parentElement.hidden=false;select(choices.some(([k])=>k===picked)?picked:choices[0][0])}
 }
 change('family',filter);change('findIcon',filter);on('icCode',openCode);filter()
 $('dl').addEventListener('click',e=>{
  e.preventDefault()
  const svg=ui.icon(picked,24)
  svg.removeAttribute('aria-hidden');svg.removeAttribute('focusable')
  const title=document.createElementNS('http://www.w3.org/2000/svg','title')
  title.textContent=ui.catalog[picked].label;svg.prepend(title)
  const url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)],{type:'image/svg+xml'}))
  const a=document.createElement('a')
  a.download=$('dl').download;a.href=url;a.click()
  setTimeout(()=>URL.revokeObjectURL(url),3000)
 })
}
function route(){
 active=nav.find(n=>n[0]===location.hash.slice(1))?.[0]||'overview'
 version++
 for(const [k,label] of nav){
  const b=$('nav-'+k);b.removeAttribute('aria-current')
  if(k===active){b.setAttribute('aria-current','page');$('title').textContent=label}
 }
 $('trail').textContent=active==='icons'?'VEIL   /   ICONS':'VEIL   /   COMPONENTS'
 ;({overview,buttons,fields,data:dataPage,feedback,icons})[active]()
 window.scrollTo(0,0)
}
window.addEventListener('hashchange',route)
theme();route()
