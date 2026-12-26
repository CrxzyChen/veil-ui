import {icon,catalog} from './base.js'
import {VeilIcon,VeilButton,VeilIconButton,VeilField,VeilTextarea,VeilSearch,VeilSlider,VeilStepper,VeilCheck,VeilSwitch} from './fields.js'
import {VeilSelect,VeilMenu,VeilRadioGroup,VeilToolbar,VeilSegmented,VeilTabs,VeilDisclosure,VeilTable,VeilTree} from './navigation.js'
import {VeilSurface,VeilDialog,VeilSheet,VeilNotice,VeilToast,VeilProgress,VeilBadge,VeilEmpty,VeilTooltip} from './feedback.js'
const elements={VeilSurface,VeilIcon,VeilButton,VeilIconButton,VeilField,VeilTextarea,VeilSearch,VeilCheck,VeilSwitch,VeilRadioGroup,VeilSlider,VeilStepper,VeilSelect,VeilMenu,VeilToolbar,VeilSegmented,VeilTabs,VeilDisclosure,VeilTree,VeilTable,VeilDialog,VeilSheet,VeilNotice,VeilToast,VeilProgress,VeilBadge,VeilEmpty,VeilTooltip}
const tags=Object.freeze(Object.fromEntries(Object.entries(elements).map(([key,ctor])=>{
  const name=key.replace(/([a-z])([A-Z])/g,'$1-$2').toLowerCase()
  if(!customElements.get(name))customElements.define(name,ctor)
  return [key,name]
})))
function theme(root,{product='forge',mode='light',size='auto',solid=false}={}){
  if(!['forge','image','wenque','novel','node'].includes(product))throw new RangeError('Veil product')
  if(!['light','dark'].includes(mode))throw new RangeError('Veil mode')
  root.dataset.veil=product
  root.dataset.vTheme=mode
  if(size==='auto')delete root.dataset.vSize
  else root.dataset.vSize=size
  root.toggleAttribute('data-v-solid',solid)
}
export {tags,theme,icon,catalog}
