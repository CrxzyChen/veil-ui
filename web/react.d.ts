import type * as React from 'react'
import type {VeilEvent,VeilProps,VeilControl} from './index.js'
type Events={onVeilChange?:(event:VeilEvent)=>void;onVeilAction?:(event:VeilEvent)=>void;onVeilSubmit?:(event:VeilEvent)=>void;onVeilConfirm?:(event:VeilEvent)=>void;onVeilBeforeClose?:(event:VeilEvent)=>void;onVeilClose?:(event:VeilEvent)=>void;onVeilExpand?:(event:VeilEvent)=>void;onVeilSort?:(event:VeilEvent)=>void;onVeilOpen?:(event:VeilEvent)=>void}
export declare const VeilSurface: React.ForwardRefExoticComponent<React.PropsWithChildren<VeilProps & Events & Omit<React.HTMLAttributes<HTMLElement>,keyof VeilProps>> & React.RefAttributes<VeilControl>>
export declare const VeilIcon: React.ForwardRefExoticComponent<React.PropsWithChildren<VeilProps & Events & Omit<React.HTMLAttributes<HTMLElement>,keyof VeilProps>> & React.RefAttributes<VeilControl>>
export declare const VeilButton: React.ForwardRefExoticComponent<React.PropsWithChildren<VeilProps & Events & Omit<React.HTMLAttributes<HTMLElement>,keyof VeilProps>> & React.RefAttributes<VeilControl>>
export declare const VeilIconButton: React.ForwardRefExoticComponent<React.PropsWithChildren<VeilProps & Events & Omit<React.HTMLAttributes<HTMLElement>,keyof VeilProps>> & React.RefAttributes<VeilControl>>
export declare const VeilField: React.ForwardRefExoticComponent<React.PropsWithChildren<VeilProps & Events & Omit<React.HTMLAttributes<HTMLElement>,keyof VeilProps>> & React.RefAttributes<VeilControl>>
export declare const VeilTextarea: React.ForwardRefExoticComponent<React.PropsWithChildren<VeilProps & Events & Omit<React.HTMLAttributes<HTMLElement>,keyof VeilProps>> & React.RefAttributes<VeilControl>>
export declare const VeilSearch: React.ForwardRefExoticComponent<React.PropsWithChildren<VeilProps & Events & Omit<React.HTMLAttributes<HTMLElement>,keyof VeilProps>> & React.RefAttributes<VeilControl>>
export declare const VeilCheck: React.ForwardRefExoticComponent<React.PropsWithChildren<VeilProps & Events & Omit<React.HTMLAttributes<HTMLElement>,keyof VeilProps>> & React.RefAttributes<VeilControl>>
export declare const VeilSwitch: React.ForwardRefExoticComponent<React.PropsWithChildren<VeilProps & Events & Omit<React.HTMLAttributes<HTMLElement>,keyof VeilProps>> & React.RefAttributes<VeilControl>>
export declare const VeilRadioGroup: React.ForwardRefExoticComponent<React.PropsWithChildren<VeilProps & Events & Omit<React.HTMLAttributes<HTMLElement>,keyof VeilProps>> & React.RefAttributes<VeilControl>>
export declare const VeilSlider: React.ForwardRefExoticComponent<React.PropsWithChildren<VeilProps & Events & Omit<React.HTMLAttributes<HTMLElement>,keyof VeilProps>> & React.RefAttributes<VeilControl>>
export declare const VeilStepper: React.ForwardRefExoticComponent<React.PropsWithChildren<VeilProps & Events & Omit<React.HTMLAttributes<HTMLElement>,keyof VeilProps>> & React.RefAttributes<VeilControl>>
export declare const VeilSelect: React.ForwardRefExoticComponent<React.PropsWithChildren<VeilProps & Events & Omit<React.HTMLAttributes<HTMLElement>,keyof VeilProps>> & React.RefAttributes<VeilControl>>
export declare const VeilMenu: React.ForwardRefExoticComponent<React.PropsWithChildren<VeilProps & Events & Omit<React.HTMLAttributes<HTMLElement>,keyof VeilProps>> & React.RefAttributes<VeilControl>>
export declare const VeilToolbar: React.ForwardRefExoticComponent<React.PropsWithChildren<VeilProps & Events & Omit<React.HTMLAttributes<HTMLElement>,keyof VeilProps>> & React.RefAttributes<VeilControl>>
export declare const VeilSegmented: React.ForwardRefExoticComponent<React.PropsWithChildren<VeilProps & Events & Omit<React.HTMLAttributes<HTMLElement>,keyof VeilProps>> & React.RefAttributes<VeilControl>>
export declare const VeilTabs: React.ForwardRefExoticComponent<React.PropsWithChildren<VeilProps & Events & Omit<React.HTMLAttributes<HTMLElement>,keyof VeilProps>> & React.RefAttributes<VeilControl>>
export declare const VeilDisclosure: React.ForwardRefExoticComponent<React.PropsWithChildren<VeilProps & Events & Omit<React.HTMLAttributes<HTMLElement>,keyof VeilProps>> & React.RefAttributes<VeilControl>>
export declare const VeilTree: React.ForwardRefExoticComponent<React.PropsWithChildren<VeilProps & Events & Omit<React.HTMLAttributes<HTMLElement>,keyof VeilProps>> & React.RefAttributes<VeilControl>>
export declare const VeilTable: React.ForwardRefExoticComponent<React.PropsWithChildren<VeilProps & Events & Omit<React.HTMLAttributes<HTMLElement>,keyof VeilProps>> & React.RefAttributes<VeilControl>>
export declare const VeilDialog: React.ForwardRefExoticComponent<React.PropsWithChildren<VeilProps & Events & Omit<React.HTMLAttributes<HTMLElement>,keyof VeilProps>> & React.RefAttributes<VeilControl>>
export declare const VeilSheet: React.ForwardRefExoticComponent<React.PropsWithChildren<VeilProps & Events & Omit<React.HTMLAttributes<HTMLElement>,keyof VeilProps>> & React.RefAttributes<VeilControl>>
export declare const VeilNotice: React.ForwardRefExoticComponent<React.PropsWithChildren<VeilProps & Events & Omit<React.HTMLAttributes<HTMLElement>,keyof VeilProps>> & React.RefAttributes<VeilControl>>
export declare const VeilToast: React.ForwardRefExoticComponent<React.PropsWithChildren<VeilProps & Events & Omit<React.HTMLAttributes<HTMLElement>,keyof VeilProps>> & React.RefAttributes<VeilControl>>
export declare const VeilProgress: React.ForwardRefExoticComponent<React.PropsWithChildren<VeilProps & Events & Omit<React.HTMLAttributes<HTMLElement>,keyof VeilProps>> & React.RefAttributes<VeilControl>>
export declare const VeilBadge: React.ForwardRefExoticComponent<React.PropsWithChildren<VeilProps & Events & Omit<React.HTMLAttributes<HTMLElement>,keyof VeilProps>> & React.RefAttributes<VeilControl>>
export declare const VeilEmpty: React.ForwardRefExoticComponent<React.PropsWithChildren<VeilProps & Events & Omit<React.HTMLAttributes<HTMLElement>,keyof VeilProps>> & React.RefAttributes<VeilControl>>
export declare const VeilTooltip: React.ForwardRefExoticComponent<React.PropsWithChildren<VeilProps & Events & Omit<React.HTMLAttributes<HTMLElement>,keyof VeilProps>> & React.RefAttributes<VeilControl>>
