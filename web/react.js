import { createElement,forwardRef,useRef,useImperativeHandle,useLayoutEffect } from 'react'
import { tags } from './dist/index.js'
const events={"onVeilChange": "veil-change", "onVeilAction": "veil-action", "onVeilSubmit": "veil-submit", "onVeilConfirm": "veil-confirm", "onVeilBeforeClose": "veil-before-close", "onVeilClose": "veil-close", "onVeilExpand": "veil-expand", "onVeilSort": "veil-sort", "onVeilOpen": "veil-open"}
function component(name){
  const c=forwardRef(function VeilComponent({children,...props},ref){
    const r=useRef(null)
    useImperativeHandle(ref,()=>r.current,[])
    const rest={...props}
    for(const key in events)delete rest[key]
    useLayoutEffect(()=>{
      const host=r.current
      for(const [k,v] of Object.entries(events))if(props[k])host.addEventListener(v,props[k])
      return ()=>{for(const [k,v] of Object.entries(events))if(props[k])host.removeEventListener(v,props[k])}
    })
    return createElement(tags[name],{...rest,ref:r},children)
  })
  c.displayName=name
  return c
}
export const VeilSurface=component('VeilSurface')
export const VeilIcon=component('VeilIcon')
export const VeilButton=component('VeilButton')
export const VeilIconButton=component('VeilIconButton')
export const VeilField=component('VeilField')
export const VeilTextarea=component('VeilTextarea')
export const VeilSearch=component('VeilSearch')
export const VeilCheck=component('VeilCheck')
export const VeilSwitch=component('VeilSwitch')
export const VeilRadioGroup=component('VeilRadioGroup')
export const VeilSlider=component('VeilSlider')
export const VeilStepper=component('VeilStepper')
export const VeilSelect=component('VeilSelect')
export const VeilMenu=component('VeilMenu')
export const VeilToolbar=component('VeilToolbar')
export const VeilSegmented=component('VeilSegmented')
export const VeilTabs=component('VeilTabs')
export const VeilDisclosure=component('VeilDisclosure')
export const VeilTree=component('VeilTree')
export const VeilTable=component('VeilTable')
export const VeilDialog=component('VeilDialog')
export const VeilSheet=component('VeilSheet')
export const VeilNotice=component('VeilNotice')
export const VeilToast=component('VeilToast')
export const VeilProgress=component('VeilProgress')
export const VeilBadge=component('VeilBadge')
export const VeilEmpty=component('VeilEmpty')
export const VeilTooltip=component('VeilTooltip')
