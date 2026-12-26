import {defineComponent,h,ref} from 'vue'
import {tags} from './dist/index.js'
const events={"onVeilChange": "veil-change", "onVeilAction": "veil-action", "onVeilSubmit": "veil-submit", "onVeilConfirm": "veil-confirm", "onVeilBeforeClose": "veil-before-close", "onVeilClose": "veil-close", "onVeilExpand": "veil-expand", "onVeilSort": "veil-sort", "onVeilOpen": "veil-open"}
function component(name){
  return defineComponent({
    name,inheritAttrs:false,
    setup(_,{slots,attrs,expose}){
      const el=ref(null)
      expose({el,show:(...a)=>el.value.show(...a),close:()=>el.value.close(),focus:()=>el.value.focus()})
      return ()=>{
        const args={...attrs,ref:el}
        for(const [k,v] of Object.entries(events))if(args[k]){args['on:'+v]=args[k];delete args[k]}
        if(typeof args.modelValue!=='undefined'){
          const prop=['VeilCheck','VeilSwitch'].includes(name)?'checked':'value'
          args[prop]=args.modelValue
          const update=args['onUpdate:modelValue'],listener=args['on:veil-change']
          args['on:veil-change']=e=>{if(e.target===el.value)update?.(e.detail[prop]);listener?.(e)}
          delete args.modelValue
          delete args['onUpdate:modelValue']
        }
        return h(tags[name],args,slots.default?.())
      }
    }
  })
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
