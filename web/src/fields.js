import {Base,FieldBase,icon,node as h,text} from './base.js'

export class VeilIcon extends Base {
  update(){
    const svg=icon(this.get('icon'),this.num('size',20))
    if(svg&&this.label){svg.removeAttribute('aria-hidden');svg.setAttribute('role','img');svg.setAttribute('aria-label',this.label)}
    if(svg){svg.style.width=svg.style.height=this.hasAttribute('size')?this.num('size',20)+'px':'1em'}
    this.set(svg)
  }
}
export class VeilButton extends Base {
  constructor(){
    super()
    this.addEventListener('click',e=>{
      if(this.disabled||this.loading){e.preventDefault();e.stopImmediatePropagation();return}
      if(this.has('toggle')){
        this.selected=!this.selected
        this.send('change',{selected:this.selected})
      }
      if(this.get('type')==='submit' && !e.defaultPrevented){
        queueMicrotask(()=>{if(!e.defaultPrevented)this.closest('form')?.requestSubmit()})
      }
    },true)
  }
  update(){
    const only=this.localName==='veil-icon-button', pressed=this.selected, success=this.has('success')
    const b=this.control??=h('button',{type:'button',part:'button'})
    b.className=['btn',only?'square':'',this.get('kind',only?'ghost':'neutral'),this.get('size'),success?'success':'',this.loading?'busy':''].join(' ')
    b.disabled=this.disabled
    b.setAttribute('aria-busy',String(this.loading))
    b.setAttribute('aria-disabled',String(this.disabled||this.loading))
    if(this.hasAttribute('selected')||this.has('toggle'))b.setAttribute('aria-pressed',String(pressed))
    else b.removeAttribute('aria-pressed')
    const label=this.label||this.get('title-text')||''
    if(only){b.title=label;b.setAttribute('aria-label',label)}
    const face=h('span',{class:'face'})
    const image=icon(success?'B040':this.get('icon'))
    if(image)face.append(image)
    if(!only)face.append(label||h('slot'))
    b.replaceChildren(face)
    if(this.loading){
      const cover=h('span',{class:'busy-face'},h('span',{class:'spinner'}))
      const msg=this.get('busy-label','处理中')
      if(!only&&this.hasAttribute('busy-label'))cover.append(msg)
      face.setAttribute('aria-hidden','true');b.setAttribute('aria-label',msg)
      b.append(cover)
    }else if(!only)b.removeAttribute('aria-label')
    if(!b.isConnected)this.set(b)
  }
}
export class VeilIconButton extends VeilButton {}
export class VeilField extends FieldBase {
  update(reason){
    const multi=this.localName==='veil-textarea', search=this.localName==='veil-search'
    if(!this.control){
      const i=this.control=h(multi?'textarea':'input',{id:'input',part:'input'})
      this.caption=h('label',{class:'caption',htmlFor:'input'})
      this.leading=h('span',{class:'prefix'})
      this.clear=h('button',{class:'tiny',type:'button','aria-label':'清空',onclick:()=>{
        if(this.disabled||this.has('readonly'))return
        this.commit('');i.focus()
      }},icon('B039'))
      this.wrap=h('div',{class:'entry',part:'field'},this.leading,i,this.clear)
      this.note=h('div',{class:'note',id:'note','aria-live':'polite'})
      this.set(h('div',{class:'stack'},this.caption,this.wrap,this.note))
      i.setAttribute('aria-describedby','note')
      i.addEventListener('input',e=>{
        this._value=i.value;this.status()
        if(!e.isComposing)this.send('change',{value:i.value})
      })
      i.addEventListener('compositionend',()=>{this._value=i.value;this.status();this.send('change',{value:i.value})})
      i.addEventListener('change',e=>{e.stopPropagation();this.dispatchEvent(new Event('change',{bubbles:true,composed:true}))})
      i.addEventListener('keydown',e=>{
        if(e.isComposing||e.keyCode===229||multi)return
        if(e.key==='Enter'&&!this.send('submit',{value:this.value},true))e.preventDefault()
        else if(e.key==='Enter'&&!e.defaultPrevented&&!search){e.preventDefault();this.internals?.form?.requestSubmit()}
        if(e.key==='Escape'&&search&&this.value&&!i.readOnly){e.preventDefault();e.stopPropagation();this.commit('')}
      })
    }
    const i=this.control
    if(!multi)i.type=search?'search':this.get('type','text')
    if(i.value!==this.value)i.value=this.value
    i.disabled=this.disabled;i.readOnly=this.has('readonly');i.required=this.has('required')
    i.placeholder=this.get('placeholder');i.setAttribute('aria-label',this.label||i.placeholder||'输入')
    if(this.hasAttribute('max-length'))i.maxLength=Math.max(0,this.num('max-length',200))
    else i.removeAttribute('maxlength')
    if(multi)i.rows=Math.max(2,this.num('rows',3))
    this.caption.textContent=this.label;this.caption.hidden=!this.label
    this.leading.replaceChildren()
    const image=icon(this.get('icon',search?'B006':''))
    if(image)this.leading.append(image)
    this.leading.hidden=!image
    this.status()
  }
  status(){
    const i=this.control,err=this.get('error')
    this.note.textContent=err||this.get('hint')
    this.note.hidden=!this.note.textContent;this.note.classList.toggle('error',!!err)
    this.wrap.classList.toggle('invalid',!!err)
    this.wrap.classList.toggle('disabled',!!this.disabled)
    i.setAttribute('aria-invalid',String(!!err))
    this.clear.hidden=this.disabled||i.readOnly||!this.value||!(this.has('clearable')||this.localName==='veil-search')
    this.sync(this.value,i.validationMessage)
  }
}
export class VeilSearch extends VeilField {}
export class VeilTextarea extends VeilField {}

export class VeilCheck extends FieldBase {
  get checked(){return this._checked??this.has('checked')}
  set checked(v){this._checked=!!v;if(this.isConnected)this.update('checked')}
  update(){
    const sw=this.localName==='veil-switch'
    if(!this.control){
      this.control=h('input',{type:'checkbox',role:sw?'switch':'checkbox',part:'input'})
      this.caption=h('span',{})
      this.set(h('label',{class:'choice'},this.control,h('span',{class:sw?'toggle':'check'},sw?null:icon('B040')),this.caption))
      this.control.addEventListener('change',e=>{
        e.stopPropagation()
        this._checked=this.control.checked
        this.removeAttribute('indeterminate')
        this.update()
        this.dispatchEvent(new Event('change',{bubbles:true,composed:true}))
        this.send('change',{value:this.value,checked:this.checked})
      })
      this.control.addEventListener('input',()=>{this._checked=this.control.checked})
    }
    this.control.checked=this.checked;this.control.disabled=this.disabled;this.control.required=this.has('required')
    this.control.indeterminate=this.has('indeterminate')&&!sw
    this.caption.textContent=this.label;this.caption.hidden=!this.label
    this.control.setAttribute('aria-label',this.label||this.get('title-text','切换'))
    this.sync(this.checked?this.value||'on':null,this.control.validationMessage)
    this.internals?.setFormValue?.(this.disabled||!this.checked?null:this.value||'on',this.checked?'on':'off')
  }
}
export class VeilSwitch extends VeilCheck {}
export class VeilNumber extends FieldBase {
  update(){
    const slider=this.localName==='veil-slider'
    const min=this.num('min',0),max=Math.max(min,this.num('max',100))
    const step=Math.max(0.000001,this.num('step',1))
    if(!this.control){
      const i=this.control=h('input',{type:slider?'range':'number',id:'n',part:'input'})
      this.caption=h('label',{htmlFor:'n'})
      this.out=h('output',{})
      if(slider)this.set(h('div',{class:'range'},h('div',{class:'caprow'},this.caption,this.out),i))
      else {
        const nudge=d=>{
          if(i.disabled||i.readOnly)return
          if(d>0)i.stepUp();else i.stepDown()
          this.commit(i.value)
        }
        this.minus=h('button',{class:'tiny',type:'button','aria-label':'减少',onclick:()=>nudge(-1)},icon('B038'))
        this.plus=h('button',{class:'tiny',type:'button','aria-label':'增加',onclick:()=>nudge(1)},icon('B037'))
        this.set(h('div',{class:'stack'},this.caption,h('div',{class:'entry number'},this.minus,i,this.plus)))
      }
      i.addEventListener('input',()=>{this._value=i.value;this.reflect();if(i.validity.valid)this.send('change',{value:i.value,number:i.valueAsNumber})})
      i.addEventListener('change',e=>{
        e.stopPropagation()
        if(!i.validity.valid||i.value===''){
          const step=+i.step,lo=+i.min,hi=+i.max
          this._value=String(+(lo+Math.max(0,Math.min(Math.floor((hi-lo)/step+1e-8),Math.round(((+i.value||0)-lo)/step)))*step).toFixed(8))
          this.update()
          this.send('change',{value:i.value,number:i.valueAsNumber})
        }
        this.dispatchEvent(new Event('change',{bubbles:true,composed:true}))
      })
    }
    const i=this.control
    i.min=String(min);i.max=String(max);i.step=String(step)
    const n=Math.max(min,Math.min(max,Number(this.value)||0))
    if(+i.value!==n||!i.value)i.value=String(n)
    this._value=i.value
    i.disabled=this.disabled||max===min;i.setAttribute('aria-label',this.label||this.get('title-text','调整数值'))
    this.caption.textContent=this.label;this.caption.hidden=!this.label
    this.reflect()
  }
  reflect(){
    const i=this.control, n=i.valueAsNumber
    if(i.type==='range')i.style.setProperty('--pct',((n-(+i.min))/Math.max(1e-6,(+i.max)-(+i.min))*100)+'%')
    this.out.textContent=i.value+this.get('unit')
    i.setAttribute('aria-valuetext',this.out.textContent)
    if(this.plus){
      this.plus.disabled=i.disabled||n>=+i.max
      this.minus.disabled=i.disabled||n<=+i.min
    }
    this.sync(i.value,i.validationMessage)
  }
}
export class VeilSlider extends VeilNumber {}
export class VeilStepper extends VeilNumber {}

