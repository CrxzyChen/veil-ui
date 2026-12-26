import {Base,FieldBase,icon,node as h,rove,items,text} from './base.js'

export class VeilGroup extends FieldBase {
  update(reason){
    const tool=this.localName==='veil-toolbar', tabs=this.localName==='veil-tabs', radio=this.localName==='veil-radio-group'
    const type=tool?'toolbar':tabs?'tablist':'radiogroup'
    const group=h('div',{class:'group '+(tool?'tools':tabs?'tabs':radio?'radios':'segments'),role:type,'aria-label':this.label||'选项',part:'group'})
    const list=this.options, keep=this.shadowRoot.activeElement?.dataset?.key
    let active=list.find(x=>x.value===this.value)
    if(!active&&!this.has('commands')&&!this.hasAttribute('value')&&!this._value){
      active=list.find(x=>!x.disabled);this._value=active?.value??''
    }
    const first=active&&!active.disabled?active:list.find(x=>!x.disabled)
    for(const x of list){
      const current=x===active, b=h('button',{type:'button',class:'group-item',part:'item',role:tool?'button':tabs?'tab':'radio',
        'aria-label':x.label,disabled:!!(this.disabled||x.disabled),title:x.label,tabIndex:x===first?0:-1,'data-key':x.value,
        [tool?'aria-pressed':tabs?'aria-selected':'aria-checked']:current},radio?h('span',{class:'radio-dot'}):icon(x.icon),tool&&x.icon&&!this.has('show-labels')?null:x.label)
      b.addEventListener('click',()=>{
        if(this.disabled||x.disabled)return
        if(tool&&this.has('commands')){this.send('action',x);return}
        const wasFocused=this.shadowRoot.activeElement===b
        if(this.value!==x.value)this.commit(x.value,{option:x})
        if(wasFocused)this.control?.focus({preventScroll:true})
      })
      b.addEventListener('keydown',e=>{
        const enabled=[...group.querySelectorAll('button:enabled')]
        if(!rove(e,enabled,b,false))return
        const next=this.shadowRoot.activeElement
        if(tool){b.tabIndex=-1;next.tabIndex=0;this.control=next}
        else next.click()
      })
      group.append(b)
    }
    this.set(group)
    this.control=group.querySelector('button[tabindex="0"]')
    this.sync(this.value,this.has('required')&&!active?'请选择一项':'')
    if(keep && reason!=='value')[...group.children].find(el=>el.dataset.key===keep)?.focus({preventScroll:true})
  }
}
export class VeilTabs extends VeilGroup{}
export class VeilToolbar extends VeilGroup{}
export class VeilRadioGroup extends VeilGroup{}
export class VeilSegmented extends VeilGroup{}

export class VeilSelect extends FieldBase {
  update(reason){
    const command=this.localName==='veil-menu'
    if(!this.control){
      this.caption=h('label',{class:'caption',htmlFor:'trigger'})
      this.control=h('button',{type:'button',class:command?'btn':'trigger',id:'trigger',part:'trigger','aria-haspopup':command?'menu':'listbox','aria-controls':'list','aria-expanded':false})
      this.list=h('div',{class:'popup',id:'list',part:'popup',role:command?'menu':'listbox',tabIndex:-1})
      this.list.setAttribute('popover','auto')
      this.note=h('div',{class:'note',id:'hint','aria-live':'polite'})
      this.control.setAttribute('aria-describedby','hint')
      this.set(h('div',{class:'stack'},this.caption,this.control,this.list,this.note))
      this.control.addEventListener('click',()=>this.open?this.close():this.show())
      this.control.addEventListener('keydown',e=>{
        if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();this.show(e.key==='ArrowUp')}
      })
      this.list.addEventListener('keydown',e=>{
        const enabled=[...this.list.querySelectorAll('button:enabled')]
        if(rove(e,enabled,this.shadowRoot.activeElement))return
        if(e.key==='Escape'||e.key==='Tab'){e.stopPropagation();if(e.key==='Escape')e.preventDefault();this.close();return}
        if(e.key.length===1&&e.key.trim()&&!e.isComposing){
          clearTimeout(this.timer)
          this.search=(this.search||'')+e.key.toLowerCase()
          this.timer=setTimeout(()=>this.search='',600)
          enabled.find(n=>n.textContent.trim().toLowerCase().startsWith(this.search))?.focus()
        }
      })
      this.list.addEventListener('beforetoggle',e=>{if(e.newState==='closed')this.cleanup()})
      this.locate=()=>{
        if(!this.open)return
        const b=this.control.getBoundingClientRect(), s=this.list.style
        const narrow=innerWidth<600||getComputedStyle(this).getPropertyValue('--v-button').trim()==='48px'
        this.list.classList.toggle('bottom',narrow)
        const space=innerHeight-b.bottom-16, above=space<190&&b.top>space
        s.width=(narrow?innerWidth-24:Math.min(innerWidth-24,Math.max(b.width,200)))+'px'
        s.maxHeight=Math.max(90,narrow?innerHeight*.67:Math.min(380,above?b.top-16:space))+'px'
        s.left=(narrow?12:Math.max(12,Math.min(innerWidth-12-this.list.offsetWidth,b.left)))+'px'
        s.top=narrow||above?'auto':b.bottom+6+'px'
        s.bottom=narrow?'max(12px,env(safe-area-inset-bottom))':above?innerHeight-b.top+6+'px':'auto'
      }
    }
    if(this.open)this.close(false)
    this.caption.textContent=this.label;this.caption.hidden=command||!this.label
    const entry=this.options.find(x=>x.value===this.value)
    const label=command?this.label:entry?.label
    const img=icon(command?this.get('icon'):entry?.icon)
    this.control.replaceChildren()
    if(img)this.control.append(img)
    this.control.append(h('span',{class:'trigger-text'},label||this.get('placeholder','请选择')),icon('B022'))
    this.control.disabled=this.disabled
    this.control.setAttribute('aria-label',[this.label,command?'':label||this.get('placeholder','请选择')].filter(Boolean).join(' '))
    this.control.setAttribute('aria-invalid',String(!!this.get('error')))
    this.list.setAttribute('aria-label',this.label||'可选操作')
    this.note.textContent=this.get('error')||this.get('hint')
    this.note.classList.toggle('error',!!this.get('error'));this.note.hidden=!this.note.textContent
    this.sync(command?null:this.value,this.has('required')&&!entry?'请选择一项':'')
  }
  get open(){return this.control?.getAttribute('aria-expanded')==='true'}
  show(last=false){
    if(this.disabled||this.open)return
    const command=this.localName==='veil-menu'
    this.list.replaceChildren()
    for(const x of this.options){
      const current=!command&&x.value===this.value
      this.list.append(h('button',{class:'option'+(x.danger?' destructive':''),type:'button',part:'option',role:command?'menuitem':'option',
        tabIndex:-1,disabled:!!x.disabled,'aria-selected':command?null:current,onclick:()=>{
          this.close()
          if(command)this.send('action',x)
          else if(this.value!==x.value)this.commit(x.value,{option:x})
        }},icon(x.icon),h('span',{},x.label),x.shortcut?h('kbd',{},x.shortcut):null,current?icon('B040'):null))
    }
    if(!this.list.children.length)this.list.append(h('div',{class:'empty-msg'},this.get('empty','没有可用选项')))
    this.control.setAttribute('aria-expanded','true')
    if(this.list.showPopover)this.list.showPopover()
    else this.list.setAttribute('data-fallback','')
    this.locate()
    this.events=new AbortController()
    const opts={signal:this.events.signal}
    window.addEventListener('resize',this.locate,opts)
    document.addEventListener('scroll',e=>{if(!e.composedPath().includes(this.list))this.locate()},{...opts,capture:true})
    document.addEventListener('pointerdown',e=>{if(!e.composedPath().includes(this))this.close(false)},{...opts,capture:true})
    const all=[...this.list.querySelectorAll('button:enabled')]
    const target=this.list.querySelector('button:enabled[aria-selected=true]')||(last?all.at(-1):all[0])||this.list
    target.focus({preventScroll:true})
    if(all.length)target.scrollIntoView({block:'nearest'})
  }
  cleanup(){
    this.events?.abort();clearTimeout(this.timer);this.search=''
    this.control?.setAttribute('aria-expanded','false')
    this.list?.removeAttribute('data-fallback')
  }
  close(returnFocus=true){
    if(!this.open)return
    this.list.hidePopover?.()
    this.cleanup()
    if(returnFocus)this.control.focus({preventScroll:true})
  }
  disconnectedCallback(){this.cleanup()}
}
export class VeilMenu extends VeilSelect{}

export class VeilDisclosure extends Base {
  get open(){return this.has('open')}
  set open(v){this.toggleAttribute('open',!!v)}
  update(){
    if(!this.control){
      this.control=h('button',{type:'button',class:'reveal',part:'trigger','aria-controls':'section',onclick:()=>{this.open=!this.open;this.send('change',{open:this.open})}})
      this.panel=h('div',{id:'section',class:'reveal-body',part:'panel'},h('slot'))
      this.set(this.control,this.panel)
    }
    this.control.replaceChildren(icon(this.open?'B022':'B020'),this.label)
    this.control.disabled=this.disabled;this.control.setAttribute('aria-expanded',String(this.open))
    this.panel.hidden=!this.open
  }
}

export class VeilTree extends FieldBase {
  get expanded(){return this._expanded??JSON.parse(this.get('expanded','[]'))}
  set expanded(v){this._expanded=Array.from(v);if(this.isConnected)this.update()}
  update(){
    const branches=h('div',{role:'tree',class:'tree','aria-label':this.label||'目录'})
    const ids=new Set(this.expanded.map(String))
    const jump=id=>[...branches.children].find(x=>x.dataset.key===id)
    const focus=id=>{
      const next=jump(id)
      if(next){for(const it of branches.children)it.tabIndex=-1;next.tabIndex=0;next.focus();this.control=next}
    }
    const walk=(nodes,depth,parent)=>{
      for(const x of items(nodes)){
        const folder=x.children?.length>0, show=ids.has(x.value), current=x.value===this.value
        const b=h('button',{type:'button',role:'treeitem',class:'branch',tabIndex:-1,'data-key':x.value,
          disabled:this.disabled||!!x.disabled,'aria-selected':current,'aria-level':depth,'aria-expanded':folder?show:null},
          h('span',{class:'chev'},folder?icon(show?'B022':'B020'):null),icon(x.icon||(folder?'B055':'B057')),h('span',{},x.label))
        b.style.paddingInlineStart=(depth-1)*16+4+'px'
        const toggle=()=>{
          if(show)ids.delete(x.value);else ids.add(x.value)
          this.expanded=[...ids];this.send('expand',{expanded:this.expanded,value:x.value});this.focusEntry(x.value)
        }
        b.onclick=e=>{
          if(folder&&e.target.closest('.chev'))return toggle()
          this.commit(x.value,{option:x});this.focusEntry(x.value)
        }
        b.onkeydown=e=>{
          const nodes=[...branches.querySelectorAll('button:enabled')]
          if(e.key==='ArrowRight'){e.preventDefault();if(folder){if(!show)toggle();else focus(String(x.children[0]?.value??x.children[0]))}}
          else if(e.key==='ArrowLeft'){e.preventDefault();if(folder&&show)toggle();else if(parent)focus(parent)}
          else if(rove(e,nodes,b))focus(this.shadowRoot.activeElement.dataset.key)
        }
        branches.append(b)
        if(folder&&show)walk(x.children,depth+1,x.value)
      }
    }
    walk(this.options,1,null)
    this.focusEntry=focus
    this.control=branches.querySelector('button[aria-selected=true]:enabled')||branches.querySelector('button:enabled')
    if(this.control)this.control.tabIndex=0
    this.set(branches)
    this.sync()
  }
}

export class VeilTable extends Base {
  set columns(x){this._columns=x;if(this.isConnected)this.update()}
  get columns(){return this._columns??JSON.parse(this.get('columns','[]'))}
  set rows(x){this._rows=x;if(this.isConnected)this.update()}
  get rows(){return this._rows??JSON.parse(this.get('rows','[]'))}
  update(){
    const t=h('table',{'aria-label':this.label||'数据'}),head=h('tr'), body=h('tbody')
    const cols=this.columns
    for(const col of cols){
      const active=col.key===this.sortKey
      const th=h('th',{scope:'col','data-align':col.align,'aria-sort':active?(this.asc?'ascending':'descending'):null})
      if(col.sortable){
        const b=h('button',{type:'button',onclick:()=>{
          this.asc=active?!this.asc:true;this.sortKey=col.key;this.update()
          this.send('sort',{key:col.key,ascending:this.asc})
          this.root.querySelector('th[aria-sort] button')?.focus()
        }},col.label,icon(active?(this.asc?'B021':'B022'):'B033'))
        th.append(b)
      }else th.textContent=col.label
      head.append(th)
    }
    const rows=[...this.rows]
    if(this.sortKey)rows.sort((a,b)=>text(a[this.sortKey]).localeCompare(text(b[this.sortKey]),'zh',{numeric:true})*(this.asc?1:-1))
    for(const row of rows){
      const line=h('tr')
      for(const col of cols)line.append(h('td',{'data-align':col.align},text(row[col.key])))
      body.append(line)
    }
    t.append(h('thead',{},head),body)
    this.set(h('div',{class:'scroll',tabIndex:0},t,rows.length?null:h('p',{class:'empty-msg'},this.get('empty','暂无数据'))))
  }
}

