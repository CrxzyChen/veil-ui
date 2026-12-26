import type {DefineComponent} from 'vue'
import type {VeilEvent,VeilProps,VeilControl} from './index.js'
type Events={onVeilChange?:(event:VeilEvent)=>void;onVeilAction?:(event:VeilEvent)=>void;onVeilSubmit?:(event:VeilEvent)=>void;onVeilConfirm?:(event:VeilEvent)=>void;onVeilBeforeClose?:(event:VeilEvent)=>void;onVeilClose?:(event:VeilEvent)=>void;onVeilExpand?:(event:VeilEvent)=>void;onVeilSort?:(event:VeilEvent)=>void;onVeilOpen?:(event:VeilEvent)=>void}
export declare const VeilSurface: DefineComponent<VeilProps & Events & {modelValue?:string|number|boolean;onClick?:(e:MouseEvent)=>void}>
export declare const VeilIcon: DefineComponent<VeilProps & Events & {modelValue?:string|number|boolean;onClick?:(e:MouseEvent)=>void}>
export declare const VeilButton: DefineComponent<VeilProps & Events & {modelValue?:string|number|boolean;onClick?:(e:MouseEvent)=>void}>
export declare const VeilIconButton: DefineComponent<VeilProps & Events & {modelValue?:string|number|boolean;onClick?:(e:MouseEvent)=>void}>
export declare const VeilField: DefineComponent<VeilProps & Events & {modelValue?:string|number|boolean;onClick?:(e:MouseEvent)=>void}>
export declare const VeilTextarea: DefineComponent<VeilProps & Events & {modelValue?:string|number|boolean;onClick?:(e:MouseEvent)=>void}>
export declare const VeilSearch: DefineComponent<VeilProps & Events & {modelValue?:string|number|boolean;onClick?:(e:MouseEvent)=>void}>
export declare const VeilCheck: DefineComponent<VeilProps & Events & {modelValue?:string|number|boolean;onClick?:(e:MouseEvent)=>void}>
export declare const VeilSwitch: DefineComponent<VeilProps & Events & {modelValue?:string|number|boolean;onClick?:(e:MouseEvent)=>void}>
export declare const VeilRadioGroup: DefineComponent<VeilProps & Events & {modelValue?:string|number|boolean;onClick?:(e:MouseEvent)=>void}>
export declare const VeilSlider: DefineComponent<VeilProps & Events & {modelValue?:string|number|boolean;onClick?:(e:MouseEvent)=>void}>
export declare const VeilStepper: DefineComponent<VeilProps & Events & {modelValue?:string|number|boolean;onClick?:(e:MouseEvent)=>void}>
export declare const VeilSelect: DefineComponent<VeilProps & Events & {modelValue?:string|number|boolean;onClick?:(e:MouseEvent)=>void}>
export declare const VeilMenu: DefineComponent<VeilProps & Events & {modelValue?:string|number|boolean;onClick?:(e:MouseEvent)=>void}>
export declare const VeilToolbar: DefineComponent<VeilProps & Events & {modelValue?:string|number|boolean;onClick?:(e:MouseEvent)=>void}>
export declare const VeilSegmented: DefineComponent<VeilProps & Events & {modelValue?:string|number|boolean;onClick?:(e:MouseEvent)=>void}>
export declare const VeilTabs: DefineComponent<VeilProps & Events & {modelValue?:string|number|boolean;onClick?:(e:MouseEvent)=>void}>
export declare const VeilDisclosure: DefineComponent<VeilProps & Events & {modelValue?:string|number|boolean;onClick?:(e:MouseEvent)=>void}>
export declare const VeilTree: DefineComponent<VeilProps & Events & {modelValue?:string|number|boolean;onClick?:(e:MouseEvent)=>void}>
export declare const VeilTable: DefineComponent<VeilProps & Events & {modelValue?:string|number|boolean;onClick?:(e:MouseEvent)=>void}>
export declare const VeilDialog: DefineComponent<VeilProps & Events & {modelValue?:string|number|boolean;onClick?:(e:MouseEvent)=>void}>
export declare const VeilSheet: DefineComponent<VeilProps & Events & {modelValue?:string|number|boolean;onClick?:(e:MouseEvent)=>void}>
export declare const VeilNotice: DefineComponent<VeilProps & Events & {modelValue?:string|number|boolean;onClick?:(e:MouseEvent)=>void}>
export declare const VeilToast: DefineComponent<VeilProps & Events & {modelValue?:string|number|boolean;onClick?:(e:MouseEvent)=>void}>
export declare const VeilProgress: DefineComponent<VeilProps & Events & {modelValue?:string|number|boolean;onClick?:(e:MouseEvent)=>void}>
export declare const VeilBadge: DefineComponent<VeilProps & Events & {modelValue?:string|number|boolean;onClick?:(e:MouseEvent)=>void}>
export declare const VeilEmpty: DefineComponent<VeilProps & Events & {modelValue?:string|number|boolean;onClick?:(e:MouseEvent)=>void}>
export declare const VeilTooltip: DefineComponent<VeilProps & Events & {modelValue?:string|number|boolean;onClick?:(e:MouseEvent)=>void}>
