import { useState } from 'react'
import '@veil-kit/ui/style.css'
import { VeilSurface,VeilToolbar,VeilField,VeilSlider,VeilButton,VeilDialog } from '@veil-kit/ui/react'

const tools=[{value:'move',label:'移动',icon:'F09'},{value:'rotate',label:'旋转',icon:'F10'},{value:'scale',label:'缩放',icon:'F11'}]
export function ForgeInspector({dark = false,onSave}:{dark?:boolean;onSave:(v:{name:string;angle:number})=>void}) {
  const [name,setName]=useState('灯塔')
  const [angle,setAngle]=useState(32)
  const [tool,setTool]=useState('rotate')
  const [open,setOpen]=useState(false)
  return <section data-veil="forge" data-v-theme={dark?'dark':'light'} style={{maxWidth:360}}>
    <VeilSurface kind="dock">
      <div style={{display:'grid',gap:16}}>
        <VeilToolbar label="对象工具" options={tools} value={tool} onVeilChange={e=>setTool(e.detail.value!)}/>
        <VeilField label="对象名称" value={name} onVeilChange={e=>setName(e.detail.value!)} error={name.trim()?'':'名称不能为空'}/>
        <VeilSlider label="旋转角度" min={0} max={360} unit="°" value={angle} onVeilChange={e=>setAngle(Number(e.detail.value))}/>
        <VeilButton label="保存更改" icon="B068" kind="primary" disabled={!name.trim()} onClick={()=>setOpen(true)}/>
      </div>
    </VeilSurface>
    <VeilDialog open={open} heading="保存对象？" message={name+' · '+angle+'°'} confirm="保存"
      onVeilConfirm={()=>onSave({name,angle})} onVeilClose={()=>setOpen(false)}/>
  </section>
}
