import baseStyle from './controls.css'
import material from './material.css'
const css=baseStyle+material
import {glyphs} from './icons.js'
export const catalog = Object.freeze(Object.fromEntries(Object.entries(glyphs)
  .map(([id,[label,name,group]])=>[id,{label,name,group}])))

let sheet
if (typeof CSSStyleSheet !== 'undefined' && 'replaceSync' in CSSStyleSheet.prototype) {
  sheet = new CSSStyleSheet()
  sheet.replaceSync(css)
}
export function node(tag, props={},...children) {
  const n=document.createElement(tag)
  for(const [k,v] of Object.entries(props)) {
    if(v===null || v===undefined) continue
    if(k.startsWith('on') && typeof v==='function') n.addEventListener(k.slice(2),v)
    else if(k==='class') n.className=v
    else if(k.startsWith('aria-')||k.startsWith('data-')||k==='role'||k==='part'||k==='for') n.setAttribute(k,String(v))
    else n[k]=v
  }
  n.append(...children.filter(c=>c!=null))
  return n
}
export function icon(code,size) {
  if(!code)return null
  const item=glyphs[code]
  if(!Object.hasOwn(glyphs,code))throw new RangeError('Unknown Veil icon '+code)
  const template=document.createElement('template')
  // The only markup parsed here is the fixed, packaged vector set.
  template.innerHTML=item[3]
  const svg=template.content.firstElementChild
  if(size){svg.setAttribute('width',String(size));svg.setAttribute('height',String(size))}
  return svg
}
export const attrBool = (host,k)=>host.hasAttribute(k) && host.getAttribute(k)!=='false'
export const text = (a)=>a == null ? '' : String(a)
export function items(raw) {
  const list=typeof raw==='string'? JSON.parse(raw||'[]'):raw
  if(!Array.isArray(list))throw new TypeError('Expected an array')
  return list.map(x=>typeof x==='string'?{value:x,label:x}:{...x,value:String(x.value??x.label),label:String(x.label??x.value)})
}
export class Base extends HTMLElement {
  static get observedAttributes(){return ['label','icon','kind','disabled','size','selected','title-text','loading','success','busy-label','toggle','open','value','options','hint','error','readonly','required','checked','placeholder','type','min','max','step','unit','name','solid','duration','heading','message','confirm','cancel','columns','rows','expanded','level','variant','indeterminate','clearable','count','max-length','closable','commands','show-labels','multiple','description','empty','align']}
  constructor(){
    super()
    const r=this.attachShadow({mode:'open'})
    if(sheet && 'adoptedStyleSheets' in r)r.adoptedStyleSheets=[sheet]
    else r.append(node('style',{},css))
    this.root=node('div',{class:'root'})
    r.append(this.root)
  }
  connectedCallback(){
    for(const key of ['value','options','checked','disabled','loading','selected','open','rows','columns','expanded']){
      if(Object.hasOwn(this,key) && key in Object.getPrototypeOf(this)){
        const v=this[key];delete this[key];this[key]=v
      }
    }
    this.update()
  }
  attributeChangedCallback(k,old,v){
    if(old===v)return
    if(k==='value')this._value=v
    if(k==='checked')this._checked=attrBool(this,'checked')
    if(k==='options')this._options=undefined
    if(k==='rows')this._rows=undefined
    if(k==='columns')this._columns=undefined
    if(k==='expanded')this._expanded=undefined
    if(this.isConnected)this.update(k)
  }
  get disabled(){return this._groupDisabled||this.has('disabled')}
  set disabled(v){this.toggleAttribute('disabled',!!v)}
  get selected(){return this.has('selected')}
  set selected(v){this.toggleAttribute('selected',!!v)}
  get loading(){return this.has('loading')}
  set loading(v){this.toggleAttribute('loading',!!v)}
  get label(){return this.get('label')}
  set label(v){this.setAttribute('label',v)}
  has(k){return attrBool(this,k)}
  get(k,d=''){return this.getAttribute(k)??d}
  num(k,d){const x=Number(this.get(k,String(d)));return Number.isFinite(x)?x:d}
  set(...content){this.root.replaceChildren(...content.filter(c=>c!=null))}
  send(name,detail={},cancelable=false){
    return this.dispatchEvent(new CustomEvent('veil-'+name,{detail,bubbles:true,composed:true,cancelable}))
  }
  focus(opts){(this.control||this.root.querySelector('button:not(:disabled),input,textarea,summary,[tabindex="0"]'))?.focus(opts)}
  update(){}
}
export class FieldBase extends Base {
  static formAssociated=true
  constructor(){
    super()
    this.internals=this.attachInternals?.()
    this.addEventListener('invalid',()=>{if(!this.disabled)this.focus()})
  }
  get value(){return this._value??this.get('value')}
  set value(v){this._value=text(v);if(this.isConnected)this.update('value')}
  get options(){return this._options??items(this.get('options'))}
  set options(v){this._options=items(v);if(this.isConnected)this.update('options')}
  formResetCallback(){
    this._value=this.get('value')
    this._checked=this.has('checked')
    this.update('reset')
  }
  formStateRestoreCallback(v){
    if('checked' in this)this.checked=v==='on'
    else this.value=v
  }
  formDisabledCallback(state){this._groupDisabled=state;if(this.isConnected)this.update('disabled')}
  sync(value=this.value,invalid='',control=this.control){
    const i=this.internals
    i?.setFormValue?.(this.disabled?null:value)
    const message=this.disabled?'':(this.get('error')||invalid)
    i?.setValidity?.(message?{customError:true}:{},message,control||undefined)
  }
  commit(v,extra={}){
    this.value=v
    this.notify(extra)
  }
  notify(extra={}){
    this.dispatchEvent(new Event('input',{bubbles:true,composed:true}))
    this.dispatchEvent(new Event('change',{bubbles:true,composed:true}))
    this.send('change',{value:this.value,...extra})
  }
}
export function rove(e,list,current,activate=false){
  const keys=['ArrowLeft','ArrowUp','ArrowRight','ArrowDown','Home','End']
  const i=keys.indexOf(e.key)
  if(i<0||!list.length)return false
  e.preventDefault()
  const next=i===4?0:i===5?list.length-1:(list.indexOf(current)+(i<2?-1:1)+list.length)%list.length
  if(activate)list[next].click()
  list[next].focus()
  return true
}

