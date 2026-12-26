export type Product='forge'|'image'|'wenque'|'novel'|'node'
export type Mode='dark'|'light'
export type Device='pc'|'pad'|'phone'|'auto'
export interface Option {label:string;value:string;icon?:string;disabled?:boolean;danger?:boolean;shortcut?:string;children?:Option[]}
export interface Column {key:string;label:string;sortable?:boolean;align?:'right'|'left'}
export interface VeilDetail {value?:string;selected?:boolean;checked?:boolean;open?:boolean;result?:string;number?:number;option?:Option;expanded?:string[];key?:string;ascending?:boolean}
export interface VeilProps {
  label?:string;size?:string|number;kind?:string;icon?:string;name?:string;value?:string|number;disabled?:boolean;
  type?:string;open?:boolean;hint?:string;error?:string;readonly?:boolean;checked?:boolean;toggle?:boolean;
  selected?:boolean;loading?:boolean;success?:boolean;clearable?:boolean;placeholder?:string;unit?:string;required?:boolean;
  options?:Array<Option|string>;rows?:number|Array<Record<string,unknown>>;columns?:Column[];expanded?:string[];
  min?:number;max?:number;step?:number;heading?:string;message?:string;cancel?:string;confirm?:string;closable?:boolean;
  description?:string;commands?:boolean;solid?:boolean;indeterminate?:boolean;duration?:number;
  'max-length'?:number;'busy-label'?:string;'show-labels'?:boolean;'title-text'?:string
}
export interface VeilControl extends HTMLElement {
  value:string;checked:boolean;disabled:boolean;selected:boolean;loading:boolean;label:string;open:boolean;
  options:Option[];rows:Record<string,unknown>[];columns:Column[];expanded:string[];
  show(message?:string,kind?:string,duration?:number):void;close():void
}
export type VeilEvent=CustomEvent<VeilDetail> & {currentTarget:VeilControl}
export declare const tags:Readonly<Record<string,string>>
export declare const catalog:Readonly<Record<string,{name:string;label:string;group:string}>>
export declare function icon(code:string,size?:number):SVGSVGElement
export declare function theme(root:HTMLElement,options?:{product?:Product;mode?:Mode;size?:Device;solid?:boolean}):void
