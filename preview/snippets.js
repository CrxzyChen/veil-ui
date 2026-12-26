// Examples are rendered as text, so UI labels never become executable code.
function sample(name,lang,config,iconId){
 const pair=[{value:"A",label:"方案 A"},{value:"B",label:"方案 B"}]
 const tool=[{value:"move",label:"移动",icon:"F09"},{value:"turn",label:"旋转",icon:"F10"}]
 const pick={label:"方案",options:pair,value:"A"}
 const opts='listOf(VeilOption("A","方案 A"), VeilOption("B","方案 B"))'
 const items='listOf(VeilOption("move","移动","F09"), VeilOption("turn","旋转","F10"))'
 const label=VeilUI.catalog[iconId].label
 const group={options:tool,label:"变换",value:"move"}
 const state='value, { value = it }'
 const entries={
  VeilSurface:[{kind:'dock'},'VeilSurface(layer="dock") { Text("对象检查器") }','对象检查器'],
  VeilIcon:[{icon:iconId,label,size:24},'VeilIcon("'+iconId+'", "'+label+'", size = 24.dp)'],
  VeilButton:[{kind:'primary',label:'保存更改',icon:'B068'},'VeilButton("保存更改", onClick = { save() }, icon = "B068")'],
  VeilIconButton:[{label:'旋转',icon:'F10',toggle:true},'VeilIconButton("F10","旋转",{ active = !active }, selected=active)'],
  VeilField:[{label:'项目名称',placeholder:'输入名称',required:true,clearable:true},'VeilField('+state+', "项目名称", clearable = true)'],
  VeilTextarea:[{label:'项目说明',rows:3},'VeilTextarea('+state+', "项目说明")'],
  VeilSearch:[{label:'项目搜索',placeholder:'搜索资源'},'VeilSearch('+state+', "搜索资源")'],
  VeilCheck:[{label:'保留副本',checked:true},'VeilCheck("保留副本", checked, { checked = it })'],
  VeilSwitch:[{label:'同步缩放',checked:true},'VeilSwitch("同步缩放", checked, { checked = it })'],
  VeilRadioGroup:[pick,'VeilRadioGroup('+opts+', '+state+')'],
  VeilSlider:[{label:'旋转角度',min:0,max:360,value:32,unit:'°'},'VeilSlider("旋转角度", angle, { angle = it }, range = 0f..360f, valueText = "$angle°")'],
  VeilStepper:[{label:'采样次数',min:1,max:64,value:16},'VeilStepper("采样次数", steps, { steps = it }, range = 1..64)'],
  VeilSelect:[pick,'VeilSelect("方案", '+opts+', '+state+')'],
  VeilMenu:[{label:'更多操作',options:tool},'VeilMenu("更多操作", '+items+', { runAction(it) })'],
  VeilToolbar:[group,'VeilToolbar('+items+', '+state+')'],
  VeilSegmented:[pick,'VeilSegmented('+opts+', '+state+')'],
  VeilTabs:[pick,'VeilTabs('+opts+', '+state+')'],
  VeilDisclosure:[{label:'变换参数',open:true},'VeilDisclosure("变换参数", expanded, { expanded = it }) { Text("旋转 32°") }','旋转 32°'],
  VeilTree:[{label:'场景',options:[{label:'灯塔',value:'tower',children:[{value:'lamp',label:'航标灯'}]}],expanded:['tower'],value:'lamp'},'VeilTree(listOf(VeilNode("tower","灯塔", children=listOf(VeilNode("lamp","航标灯")))), value, expanded, { value = it }, { expanded = it })'],
  VeilTable:[{label:'资源',columns:[{key:'name',label:'名称',sortable:true},{key:'size',label:'大小',align:'right'}],rows:[{name:'Beacon.ts',size:'18 KB'}]},'VeilTable(listOf("名称","大小"), listOf(listOf("Beacon.ts","18 KB")))'],
  VeilDialog:[{heading:'保存到项目？',message:'请核对当前参数。',confirm:'保存'},'if (opened) VeilDialog("保存到项目？","请核对当前参数。", { save(); opened=false }, { opened=false })'],
  VeilSheet:[{heading:'导出选项',confirm:'应用'},'if (opened) VeilSheet("导出选项", { opened=false }) { Text("PNG · 2×") }','PNG · 2×'],
  VeilNotice:[{kind:'warning',message:'还有未保存的修改。',closable:true},'VeilNotice("还有未保存的修改。", VeilStatus.Warning)'],
  VeilToast:[{message:'项目已保存',kind:'success'},'if (opened) VeilToast("项目已保存", { opened=false }, kind=VeilStatus.Success)'],
  VeilProgress:[{label:'导入资源',value:65},'VeilProgress("导入资源", .65f)'],
  VeilBadge:[{label:'就绪',kind:'success'},'VeilBadge("就绪", VeilStatus.Success)'],
  VeilEmpty:[{label:'暂无参考图',description:'添加图片以开始创作',icon:'I02'},'VeilEmpty("暂无参考图","添加图片以开始创作", icon="I02")'],
  VeilTooltip:[{label:'收藏'},'VeilTooltip("收藏") { VeilIconButton("B084","收藏",{ save() }) }','收藏此项目']
 }
 const [props,kt,children='']=entries[name]
 const {mode,product,size,solid}=config
 if(lang==='android')return 'import veil.ui.*\nimport androidx.compose.material3.Text\nimport androidx.compose.ui.unit.dp\n\n// 放在项目已有的 @Composable 内\nVeilTheme("'+product+'", dark = '+(mode==='dark')+', widthDp = widthDp, solid = '+solid+') {\n    '+kt+'\n}'
 const dialog=['VeilDialog','VeilSheet'].includes(name)
 const toast=name==='VeilToast'
 const wrap='data-veil="'+product+'" data-v-theme="'+mode+'"'+(solid?' data-v-solid=""':'')+(size==='auto'?'':' data-v-size="'+size+'"')
 const tag=VeilUI.tags[name]
 const event=dialog?'confirm':name==='VeilMenu'?'action':name==='VeilTable'?'sort':name==='VeilButton'?'click':['VeilIcon','VeilSurface','VeilEmpty','VeilNotice','VeilBadge','VeilProgress','VeilTooltip','VeilToast'].includes(name)?'':'change'
 const raw=Object.entries(props).map(([k,v])=>v===true?k:typeof v==='object'?k+"='"+JSON.stringify(v)+"'":k+'="'+v+'"').join(' ')
 if(lang==='web'){
  const evt=event==='click'?event:'veil-'+event
  const listener=event?'\n<script>\n  document.querySelector("#example").addEventListener("'+evt+'", e => console.log(e.detail))\n</script>':''
  const opener=dialog?'<button onclick="document.querySelector(\'#example\').show()">打开</button>\n  ':toast?'<button onclick="document.querySelector(\'#example\').show(\'项目已保存\',\'success\')">提示</button>\n  ':''
  return '<link rel="stylesheet" href="./dist/veil.css">\n<script defer src="./dist/veil.global.js"></script>\n\n<section '+wrap+'>\n  '+opener+'<'+tag+' id="example" '+raw+'>'+children+'</'+tag+'>\n</section>'+listener
 }
 const js=lang==='react'
 const attrs=Object.entries(props).map(([k,v])=>v===true?k:typeof v==='string'?k+'="'+v+'"':js?k+'={'+JSON.stringify(v)+'}':':'+k+"='"+JSON.stringify(v)+"'").join(' ')
 let handler=event?(js?' on'+(event==='click'?'Click':'Veil'+event[0].toUpperCase()+event.slice(1))+'={e => console.log(e.detail)}':' @'+(event==='click'?'click':'veil-'+event)+'="console.log($event.detail)"'):''
 if(dialog||toast)handler+=js?' open={opened} onVeilClose={() => setOpened(false)}':' :open="opened" @veil-close="opened = false"'
 const node='<'+name+' '+attrs+handler+(children?'>'+children+'</'+name+'>':' />')
 const imports='import "@veil-kit/ui/style.css"\nimport { '+name+' } from "@veil-kit/ui/'+lang+'"'
 const body='<section '+wrap+'>\n  '+node+'\n</section>'
 return js?imports+'\n\n// 置于现有组件的 JSX 中\n'+body:'<script setup>\n'+imports+'\n</script>\n\n<template>\n'+body+'\n</template>'
}

