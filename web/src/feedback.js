import {Base,icon,node as h} from './base.js'

export class VeilSurface extends Base {
  update(){
    const layer=['dock','body','sheet','tool'].includes(this.get('kind'))?this.get('kind'):'body'
    this.set(h('section',{class:'glass '+layer+(this.has('solid')?' solid':''),part:'surface'},h('slot')))
  }
}
export class VeilDialog extends Base {
  get open(){return this.has('open')}
  set open(v){this.toggleAttribute('open',!!v)}
  show(){this.open=true}
  close(result='cancel'){
    if(!this.open)return
    if(!this.send('before-close',{result},true))return
    this.result=result
    this.open=false
  }
  update(reason){
    if(!this.box){
      this.titleBox=h('h2',{id:'dialog-title'})
      this.info=h('p',{id:'dialog-info'})
      this.dismiss=h('button',{class:'tiny',type:'button','aria-label':'关闭',onclick:()=>this.close()},icon('B039'))
      this.cancel=h('button',{class:'btn',type:'button',autofocus:true,onclick:()=>this.close()})
      this.confirm=h('button',{type:'button',onclick:()=>{
        if(!this.loading&&!this.disabled&&this.send('confirm',{},true))this.close('confirm')
      }})
      this.box=h('dialog',{class:'glass sheet'+(this.localName==='veil-sheet'?' drawer':''),part:'dialog',
        'aria-labelledby':'dialog-title','aria-describedby':'dialog-info'},
        h('div',{class:'dialog-head'},this.titleBox,this.dismiss),this.info,
        h('div',{class:'dialog-content'},h('slot')),h('footer',{},this.cancel,this.confirm))
      this.box.addEventListener('cancel',e=>{e.preventDefault();this.close()})
      this.box.addEventListener('click',e=>{
        const b=this.box.getBoundingClientRect()
        if(e.target===this.box&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))this.close()
      })
      this.set(this.box)
    }
    this.titleBox.textContent=this.get('heading',this.label||'确认操作')
    this.info.textContent=this.get('message');this.info.hidden=!this.info.textContent
    this.cancel.textContent=this.get('cancel','取消')
    this.confirm.textContent=this.loading?this.get('busy-label','处理中…'):this.get('confirm','确定')
    this.confirm.disabled=this.disabled||this.loading
    this.confirm.className='btn '+(this.get('kind')==='danger'?'danger':'primary')
    if(this.open&&!this.box.open){
      this.result='cancel'
      this.anchor=this.getRootNode().activeElement
      this.box.showModal()
      this.send('open')
    }else if(!this.open&&this.box.open){
      this.box.close(this.result)
      if(this.anchor?.isConnected)this.anchor.focus?.({preventScroll:true})
      this.send('close',{result:this.result})
    }
  }
  disconnectedCallback(){if(this.box?.open)this.box.close()}
}
export class VeilSheet extends VeilDialog {}
const indicators={success:'B137',warning:'B140',error:'B138',info:'B139'}
export class VeilBadge extends Base {
  update(){this.set(h('span',{class:'pill '+this.get('kind'),part:'badge'},icon(this.get('icon')),this.label||h('slot')))}
}
export class VeilProgress extends Base {
  get value(){return this.num('value',0)}
  set value(v){this.setAttribute('value',v)}
  update(){
    const max=Math.max(this.num('max',100),1),v=Math.max(0,Math.min(max,this.value))
    const p=h('progress',{max,part:'bar','aria-label':this.label||'进度'})
    if(!this.has('indeterminate'))p.value=v
    this.set(h('div',{class:'stack'},this.label?h('div',{class:'caprow'},this.label,p.hasAttribute('value')?h('output',{},Math.round(100*v/max)+'%'):null):null,p))
  }
}
export class VeilNotice extends Base {
  update(){
    const k=this.get('kind','info')
    this.set(h('div',{class:'message '+k,role:k==='error'?'alert':'status',part:'notice'},
      icon(this.get('icon',indicators[k]||'B139')),h('span',{},this.get('message')||this.label||h('slot')),
      this.has('closable')?h('button',{type:'button','aria-label':'关闭',class:'tiny',onclick:()=>{this.hidden=true;this.send('close')}},icon('B039')):null))
  }
}
export class VeilToast extends Base {
  show(message,kind='info',duration=2400){
    clearTimeout(this.timer)
    this.setAttribute('kind',kind);this.setAttribute('message',message)
    this.open=true
    if(duration>0)this.timer=setTimeout(()=>this.close(),duration)
  }
  get open(){return this.has('open')}
  set open(v){this.toggleAttribute('open',!!v)}
  close(){this.open=false;clearTimeout(this.timer);this.send('close')}
  update(){
    const k=this.get('kind','info')
    if(!this.box){
      this.box=h('div',{class:'toast glass sheet',role:'status','aria-live':'polite',part:'toast'})
      this.box.setAttribute('popover','manual')
      this.set(this.box)
    }
    this.box.replaceChildren(h('div',{class:'message '+k},icon(indicators[k]||'B139'),h('span',{},this.get('message')),
      h('button',{type:'button',class:'tiny','aria-label':'关闭',onclick:()=>this.close()},icon('B039'))))
    if(this.open){
      if(this.box.showPopover){
        if(!this.box.matches(':popover-open'))this.box.showPopover()
      }else this.box.setAttribute('data-fallback','')
    }else{
      this.box.hidePopover?.();this.box.removeAttribute('data-fallback')
    }
  }
  disconnectedCallback(){clearTimeout(this.timer)}
}
export class VeilEmpty extends Base {
  update(){this.set(h('div',{class:'empty'},icon(this.get('icon','B004')),h('strong',{},this.label||'暂无内容'),
    h('span',{},this.get('description')),h('slot')))}
}
export class VeilTooltip extends Base {
  constructor(){
    super()
    this.bubble=h('div',{class:'hint',role:'tooltip',id:'tip'})
    this.bubble.setAttribute('popover','manual')
    this.set(h('slot'),this.bubble)
    const close=()=>{clearTimeout(this.timer);this.bubble.hidePopover?.();this.bubble.removeAttribute('data-fallback')}
    const open=()=>{
      clearTimeout(this.timer)
      this.timer=setTimeout(()=>{
        if(!this.isConnected||this.disabled)return
        if(this.bubble.showPopover)this.bubble.showPopover()
        else this.bubble.setAttribute('data-fallback','')
        const b=this.getBoundingClientRect(),box=this.bubble, w=box.offsetWidth
        box.style.left=Math.max(8,Math.min(innerWidth-w-8,b.left+(b.width-w)/2))+'px'
        box.style.top=(b.top>box.offsetHeight+10?b.top-box.offsetHeight-8:b.bottom+7)+'px'
      },this.num('duration',500))
    }
    for(const ev of ['pointerenter','focusin'])this.addEventListener(ev,open)
    for(const ev of ['pointerleave','focusout','click'])this.addEventListener(ev,close)
    this.addEventListener('keydown',e=>{if(e.key==='Escape')close()})
  }
  update(){this.bubble.textContent=this.label}
  disconnectedCallback(){clearTimeout(this.timer)}
}
