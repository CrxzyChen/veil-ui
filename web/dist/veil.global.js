var VeilUI = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

  // src/index.js
  var index_exports = {};
  __export(index_exports, {
    catalog: () => catalog,
    icon: () => icon,
    tags: () => tags,
    theme: () => theme
  });

  // src/controls.css
  var controls_default = ':host {\r\n  --hit:var(--v-target,34px);--control:var(--v-button,38px);--fh:var(--v-field,38px);--row:var(--v-option,38px);\r\n  display:inline-flex; min-width:0;vertical-align:middle;color:var(--v-ink);text-align:start;\r\n  font:var(--v-type-desktop);box-sizing:border-box;max-width:100%;\r\n}\r\n:host(:is(veil-surface,veil-field,veil-textarea,veil-search,veil-slider,veil-select,veil-tree,veil-table,veil-progress,veil-notice,veil-empty,veil-disclosure,veil-tabs)){display:block}\r\n:host(:is(veil-toast,veil-dialog,veil-sheet)){display:contents}\r\n:host([hidden]),[hidden]{display:none!important}\r\n:host([size=compact]){--control:var(--v-compactButton,32px);--fh:var(--control);--row:var(--control)}\r\n:host([size=compact]) :is(.btn,.entry,.trigger){border-radius:9px;font-size:14px}\r\n:host([size=compact]) .btn{padding-inline:10px}\r\n:host([size=compact]) .square {padding:0}\r\n.root{display:contents}\r\n*,*::before,*::after{box-sizing:border-box}\r\nbutton,input,textarea,select,kbd,output{font:inherit;color:inherit}\r\nbutton{border:0;background:transparent;padding:0;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:8px;line-height:1.35;user-select:none;color:inherit}\r\nbutton, .entry{transition:background-color var(--v-hoverMs),border-color var(--v-hoverMs),box-shadow var(--v-hoverMs),transform var(--v-pressMs)}\r\nbutton:disabled,.disabled,.choice:has(input:disabled){cursor:default;color:var(--v-disabled)}\r\nbutton:focus-visible,input[type=range]:focus-visible,.scroll:focus-visible, .choice input:focus-visible+span{outline:var(--v-focusWidth,2px) solid var(--v-focus);outline-offset:2px}\r\nbutton:active:enabled:not([aria-busy=true]){box-shadow:inset 0 0 0 80px #0d205322}\r\nsvg{flex:none;display:block;width:var(--v-icon);height:var(--v-icon);pointer-events:none}\r\n:host(veil-icon){color:inherit}\r\n:host(veil-icon) svg{width:1em;height:1em}\r\n\r\n:is(.btn,.trigger,.entry,.group){background:var(--v-fieldFill);border:1px solid var(--v-edge);border-radius:var(--v-radius)}\r\n.btn{position:relative;min-height:var(--control);padding:5px 15px;font-size:15px;font-weight:620;box-shadow:inset 0 1px #ffffff30,0 2px 4px #0f24520c}\r\n.face,.busy-face,.prefix,.radio-dot,.check,.tiny{display:inline-flex;align-items:center;justify-content:center;gap:8px}\r\n.btn svg,.entry svg,.trigger svg,.option svg{width:18px;height:18px}\r\n.btn.ghost,.btn.text{background:transparent;box-shadow:none;border-color:transparent}\r\n.btn.text{color:var(--v-link)}\r\n.btn.tint{background:var(--v-select);color:var(--v-link);box-shadow:none;border-color:transparent}\r\n.btn.square,.tiny{padding:0;min-height:var(--hit);min-width:var(--hit);border-radius:calc(var(--hit)*.29);flex:none}\r\n.btn.square svg{width:var(--v-icon);height:var(--v-icon)}\r\n.tiny{min-height:calc(var(--hit) - 4px);min-width:calc(var(--hit) - 4px);color:var(--v-sub);border-radius:9px}\r\n.tiny svg{width:16px;height:16px}\r\n.btn.primary,.btn[aria-pressed=true],.tools .group-item[aria-pressed=true]{background:var(--v-gradient-label);color:var(--v-onAction);border-color:#ffffff42;box-shadow:inset 0 1px #ffffff3b,0 3px 9px #08195324}\r\n.btn.danger{background:var(--v-danger);color:var(--v-onAction)}\r\n.btn.success{color:var(--v-success);background:var(--v-base);border-color:currentColor;box-shadow:none}\r\n.btn.busy{cursor:progress}\r\n.busy .face{visibility:hidden}\r\n.busy-face{position:absolute;inset:0}\r\n.spinner{width:16px;height:16px;display:inline-block;border:2px solid;border-right-color:transparent;border-radius:50%;animation:spin 800ms linear infinite}\r\n@keyframes spin{to{transform:rotate(360deg)}}\r\n@media(hover:hover){\r\n button:enabled:not([aria-busy=true]):not([aria-pressed=true]):not([aria-selected=true]):not([aria-checked=true]):hover{background-color:var(--v-solidHover)}\r\n .btn:is(.primary,.danger):hover:enabled:not([aria-busy=true]),.btn[aria-pressed=true]:hover:enabled{box-shadow:inset 0 0 0 44px #08195314,0 4px 13px #0c246636}\r\n .btn.danger:hover:enabled:not([aria-busy=true]){background-color:var(--v-danger)!important}\r\n .entry:not(.disabled):hover,.trigger:enabled:hover{border-color:var(--v-focus)}\r\n}\r\n.btn:active:enabled:not([aria-busy=true]){transform:translateY(1px);box-shadow:inset 0 0 0 44px #06112f36}\r\n.btn:disabled,.trigger:disabled,.entry.disabled{background:var(--v-panel);border-color:var(--v-line);color:var(--v-disabled);box-shadow:none}\r\n.stack,.range{display:grid;gap:7px;width:100%;min-width:0}\r\n.caption,.stack label,.caprow{font:var(--v-type-caption);color:var(--v-sub);font-weight:610}\r\n.entry,.trigger{width:100%;min-width:0;min-height:var(--fh);padding:0 11px;display:flex;align-items:center;gap:8px;border-radius:var(--v-fieldRadius);font-weight:520;font-size:15px;border-color:var(--v-edgeStrong);box-shadow:inset 0 1px 2px #12245609}\r\n.entry:focus-within,.trigger[aria-expanded=true]{border-color:var(--v-focus);box-shadow:0 0 0 3px var(--v-select)}\r\n.entry.invalid,.trigger[aria-invalid=true]{border-color:var(--v-error);box-shadow:inset 0 0 0 .5px var(--v-error)}\r\n.entry :is(input,textarea){appearance:none;min-width:0;width:100%;height:100%;border:0;outline:0;background:none;padding:4px 0;line-height:1.48;box-sizing:border-box}\r\n.entry textarea{padding:10px 0;resize:vertical}\r\n.entry input[type=search]::-webkit-search-cancel-button{appearance:none}\r\n.entry input::-webkit-inner-spin-button{appearance:none}\r\n.entry input[type=number]{appearance:textfield;text-align:center;font-variant-numeric:tabular-nums}\r\n.entry textarea::placeholder,.entry input::placeholder,.prefix,.note{color:var(--v-dim);opacity:1}\r\n.entry .tiny:last-child{margin-inline-end:-7px}\r\n.entry.number{padding:0;gap:0;min-width:122px;width:auto;max-width:100%}\r\n.entry.number .tiny{margin:0;flex-shrink:0}\r\n.entry.number input{min-width:42px}\r\n.note,.empty-msg{font:var(--v-type-caption)}\r\n.note.error,.destructive{color:var(--v-error)}\r\n.caprow,.dialog-head{display:flex;align-items:center;justify-content:space-between;gap:12px}\r\n.caprow output{font:var(--v-type-numeric);color:var(--v-ink)}\r\ninput[type=range]{margin:0;width:100%;height:24px;accent-color:var(--v-action);cursor:pointer;border-radius:6px}\r\n.choice{position:relative;display:inline-flex;align-items:center;gap:9px;min-height:var(--hit);cursor:pointer;user-select:none}\r\n.choice input{position:absolute;opacity:0;width:1px;height:1px;margin:0}\r\n.toggle,.check,.radio-dot{flex:none;border:1px solid var(--v-edgeStrong);background:var(--v-fieldFill)}\r\n.toggle{display:inline-flex;align-items:center;border-radius:22px;width:38px;height:22px;padding:2px;background:var(--v-edgeStrong)}\r\n.toggle:after{content:"";height:16px;width:16px;border-radius:50%;background:white;box-shadow:0 1px 4px #141f4161;transition:transform .12s}\r\n:checked+.toggle:after{transform:translateX(16px)}\r\n.check{width:19px;height:19px;border-radius:6px}\r\n.check svg{width:16px;height:16px;opacity:0;stroke-width:2.5}\r\n:checked+.check svg{opacity:1}\r\n:indeterminate+.check::after{position:absolute;content:"";width:10px;height:2px;background:white}\r\n:indeterminate+.check svg{opacity:0}\r\n:checked+:is(.check,.toggle),:indeterminate+.check{background:var(--v-gradient-label);border-color:var(--v-action);color:white}\r\ninput:disabled+span{opacity:.56}\r\n.group{display:inline-flex;align-items:center;gap:3px;padding:4px;flex-wrap:wrap;max-width:100%;background:var(--v-line);border-color:transparent}\r\n.group-item{font-size:14px;font-weight:575;min-height:var(--hit);padding:5px 12px;border-radius:calc(var(--v-radius) - 3px);color:var(--v-sub)}\r\n.group-item:disabled,.option:disabled{color:var(--v-disabled);opacity:.7}\r\n.segments .group-item[aria-checked=true]{background:var(--v-raised);color:var(--v-link);box-shadow:0 1px 5px #06174620}\r\n.group.tabs,.group.radios{background:transparent;padding:0;border:0}\r\n.group.tabs{display:flex;gap:6px;border-radius:0;border-bottom:1px solid var(--v-line)}\r\n.tabs .group-item{min-height:var(--row);position:relative}\r\n.tabs [aria-selected=true]{color:var(--v-link);font-weight:685}\r\n.tabs [aria-selected=true]:after{content:"";position:absolute;inset:auto 8px -1px;height:3px;background:var(--v-accent);border-radius:5px}\r\n.radio-dot{width:17px;height:17px;border-radius:50%}\r\n[aria-checked=true] .radio-dot{border-color:var(--v-action)}\r\n[aria-checked=true] .radio-dot::after{content:"";width:9px;height:9px;background:var(--v-action);border-radius:50%}\r\n.radios button{padding-inline:3px 14px}\r\n.group.tools{background:var(--v-fieldFill);border:1px solid var(--v-edge);border-radius:var(--v-r-tool);box-shadow:inset 0 1px #ffffff30,0 1px 6px #0c1f5512}\r\n.tools button{min-width:var(--hit);padding:4px 8px;border-radius:calc(var(--hit)*.28)}\r\n.trigger-text,.option span{flex:1;min-width:0;text-align:left}\r\n.trigger-text{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\r\n[popover]{display:none}\r\n[popover]:popover-open{display:flex}\r\n[popover][data-fallback]{display:flex;z-index:10000}\r\n.popup,.toast,.hint{position:fixed;inset:auto;margin:0;padding:7px;flex-direction:column;background:var(--v-base);border:1px solid var(--v-edge);box-shadow:var(--v-shadow);color:var(--v-ink);border-radius:16px}\r\n.popup{overflow:auto;gap:2px;overscroll-behavior:contain;outline:none}\r\n.popup.bottom{border-radius:23px;padding:12px}\r\n.option{flex:none;min-height:var(--row);padding:6px 12px;justify-content:flex-start;border-radius:10px;text-align:start}\r\n.option:focus-visible{outline-offset:-2px}\r\n.option[aria-selected=true],.branch[aria-selected=true]{background:var(--v-solidSelect);color:var(--v-link);font-weight:650}\r\n.option kbd{color:var(--v-dim);font:var(--v-type-caption)}\r\n.reveal{width:100%;min-height:var(--row);justify-content:flex-start;font-weight:680;border-radius:9px;padding:2px 5px}\r\n.reveal svg,.chev svg{width:15px;height:15px}\r\n.reveal-body{padding:8px 4px 14px}\r\n.tree{display:grid;gap:2px}\r\n.branch{min-width:0;min-height:var(--hit);justify-content:start;text-align:start;padding:4px 8px;border-radius:9px;font-size:14px}\r\n.branch>span:last-child{overflow-wrap:anywhere}\r\n.chev{display:flex;align-items:center;min-width:16px;align-self:stretch}\r\n.scroll{display:block;overflow:auto;max-width:100%;border-radius:10px}\r\ntable{border-collapse:collapse;min-width:100%;font-variant-numeric:tabular-nums;font-size:14px}\r\nth,td{white-space:nowrap;text-align:left;padding:0 10px;height:var(--hit);border-bottom:1px solid var(--v-line)}\r\nth{background:var(--v-line);font-size:13px;font-weight:620;color:var(--v-sub)}\r\nth svg{width:14px;height:14px}\r\nth button{min-height:var(--hit)}\r\n[data-align=right]{text-align:right}\r\ntr:last-child td{border:0}\r\ntbody tr:hover{background:var(--v-line)}\r\n.empty{display:grid;justify-items:center;gap:10px;text-align:center;padding:20px;color:var(--v-sub)}\r\n.empty>svg{width:32px;height:32px;color:var(--v-link)}\r\n.empty strong{font-size:17px;color:var(--v-ink)}\r\nprogress{display:block;appearance:none;height:6px;border:0;border-radius:8px;overflow:hidden;width:100%;background:var(--v-line);color:var(--v-action);accent-color:var(--v-action)}\r\nprogress::-webkit-progress-bar{background:transparent}\r\nprogress::-webkit-progress-value{background:var(--v-gradient-label);border-radius:8px}\r\nprogress::-moz-progress-bar{background:var(--v-gradient-label);border-radius:8px}\r\nprogress:indeterminate{background:linear-gradient(95deg,var(--v-line) 10%,var(--v-accent),var(--v-line) 90%) 0/200%;animation:pulse 1.2s infinite alternate}\r\n@keyframes pulse{to{background-position:100%}}\r\n.message,.pill{display:inline-flex;align-items:center;gap:8px;--ink:var(--v-link);color:var(--ink);line-height:1.45;padding:11px 12px;border-radius:12px;background:var(--v-select);background:color-mix(in srgb,var(--ink) 9%, transparent)}\r\n.message{width:100%;font-size:14px}\r\n.message span{flex:1;min-width:0;overflow-wrap:anywhere}\r\n.message.success,.pill.success{--ink:var(--v-success)}\r\n.message.error,.pill.error{--ink:var(--v-error)}\r\n.message.warning,.pill.warning{--ink:var(--v-warning)}\r\n.pill{font:var(--v-type-caption);font-weight:620;padding:3px 9px;border-radius:22px;gap:5px;white-space:nowrap}\r\n.pill svg{width:15px;height:15px}\r\n\r\n@media (forced-colors:none) {\r\n input[type=range]{appearance:none;-webkit-appearance:none;background:transparent}\r\n input[type=range]::-webkit-slider-runnable-track{height:5px;border-radius:6px;background:linear-gradient(90deg,var(--v-accent),var(--v-action) var(--pct),var(--v-edge) var(--pct))}\r\n input[type=range]::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;border-radius:50%;height:16px;width:16px;background:#fff;border:1px solid var(--v-action);margin-top:-5.5px;box-shadow:0 1px 4px #07266047,0 0 0 2px var(--v-select)}\r\n input[type=range]::-moz-range-track{height:5px;background:var(--v-edge);border-radius:6px}\r\n input[type=range]::-moz-range-progress{height:5px;background:var(--v-action);border-radius:6px}\r\n input[type=range]::-moz-range-thumb{border-radius:50%;height:15px;width:15px;background:white;border:1px solid var(--v-action);box-shadow:0 1px 4px #07266047}\r\n input[type=range]:disabled{opacity:.55;cursor:default}\r\n}\r\n@media(pointer:coarse){.entry.number{min-width:136px}}\r\n\r\n';

  // src/material.css
  var material_default = '.glass{\n  --fill:var(--v-gradient-body);border-radius:var(--v-r-body);border:1px solid var(--v-edge);position:relative;\n  background:var(--v-base);color:var(--v-ink);box-shadow:var(--v-shadow)\n}\n.glass.body,.glass.dock,.glass.tool{padding:var(--veil-padding,18px)}\n.glass.dock{--fill:var(--v-gradient-dock);border-radius:var(--v-r-dock)}\n.glass.tool{--fill:var(--v-gradient-tool);border-radius:var(--v-r-tool);padding:var(--veil-padding,10px)}\n.glass.sheet{--fill:var(--v-gradient-sheet);border-radius:var(--v-r-sheet);padding:var(--veil-padding,24px)}\n@supports ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){\n  .glass:not(.solid),.popup{\n    background:var(--veil-solid-fill,var(--fill,var(--v-gradient-sheet)));background-clip:padding-box;\n    backdrop-filter:var(--veil-filter,blur(var(--v-blur)));-webkit-backdrop-filter:var(--veil-filter,blur(var(--v-blur)));\n    box-shadow:inset 0 1px #ffffff30,var(--v-shadow);\n  }\n  @supports (mask-composite:exclude){\n    .glass:not(.solid){border-color:transparent}\n    .glass:not(.solid)::before{content:"";inset:0;position:absolute;padding:var(--v-outerRim);border-radius:inherit;background:var(--v-gradient-rim);pointer-events:none;mask:linear-gradient(black 0 0) content-box,linear-gradient(black 0 0);mask-composite:exclude}\n  }\n}\ndialog.glass{position:fixed;inset:0;margin:auto;min-width:0;max-height:calc(100dvh - 32px);max-width:calc(100vw - 32px);width:var(--veil-dialog-width,440px);overflow:auto;overscroll-behavior:contain}\ndialog::backdrop{background:var(--v-scrim)}\n.dialog-head h2{margin:0;font:var(--v-type-section)}\ndialog p{margin:12px 0;color:var(--v-sub)}\ndialog footer{margin-top:20px;display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap}\ndialog.drawer{inset:auto 0 0;margin:0 auto;max-width:min(100vw,620px);width:100%;border-radius:24px 24px 0 0!important;padding-bottom:max(24px,env(safe-area-inset-bottom))!important}\ndialog.drawer .dialog-head{margin-top:9px}\ndialog.drawer .dialog-head::before{content:"";position:absolute;top:10px;left:calc(50% - 19px);border-radius:10px;background:var(--v-edge);width:38px;height:4px}\n.toast.glass.sheet{position:fixed;inset:auto 0 max(24px,env(safe-area-inset-bottom));margin:auto;max-width:min(92vw,430px);width:max-content;padding:0;border-radius:14px}\n.toast .message{padding:7px 10px 7px 16px;background:transparent}\n.hint{font:var(--v-type-caption);padding:6px 10px;border-radius:9px;max-width:min(240px,90vw)}\n@media(max-width:640px){\n dialog.glass:not(.drawer){inset:auto 0 12px;margin:0 auto;border-radius:24px;padding:20px}\n dialog footer{flex-direction:column-reverse}\n :is(.entry,.trigger,.btn){font-size:16px}\n}\n@media(pointer:coarse){\n :host,:host([size=compact]){--control:max(44px,var(--v-button));--hit:max(44px,var(--v-target));--row:max(44px,var(--v-option));--fh:max(44px,var(--v-field))}\n .tiny{min-width:44px;min-height:44px}\n input[type=range]{height:44px}\n}\n@media(prefers-reduced-motion:reduce){\n *,*::after,*::before{animation:none!important;transition:none!important;transform:none!important}\n :checked+.toggle:after{margin-left:16px}\n}\n@media(prefers-reduced-transparency:reduce),(forced-colors:active){\n .glass,.popup{background:var(--v-base)!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;box-shadow:none!important;border-color:var(--v-edgeStrong)!important}\n .glass::before{display:none}\n}\n@media(forced-colors:active){\n .btn,.option,.trigger,.entry,.group-item{border:1px solid ButtonText}\n :is([aria-pressed=true],[aria-checked=true],[aria-selected=true]){outline:2px solid Highlight;outline-offset:-3px}\n}\n';

  // src/icons.js
  var glyphs = { "B001": ["\u9996\u9875", "home", "\u5BFC\u822A\u4E0E\u89C6\u56FE", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10q0-1.7 1.35-2.7L10 3.1q2-1.55 4 0l5.65 4.2Q21 8.3 21 10v7.7q0 3.3-3.3 3.3H15v-5.1q0-1.9-1.9-1.9h-2.2Q9 14 9 15.9V21H6.3Q3 21 3 17.7Z"/></svg>'], "B002": ["\u6A21\u5757", "grid", "\u5BFC\u822A\u4E0E\u89C6\u56FE", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7.2" height="7.2" rx="2.4"/><rect x="13.8" y="3" width="7.2" height="7.2" rx="2.4"/><rect x="3" y="13.8" width="7.2" height="7.2" rx="2.4"/><rect x="13.8" y="13.8" width="7.2" height="7.2" rx="2.4"/></svg>'], "B003": ["\u53D1\u73B0", "compass", "\u5BFC\u822A\u4E0E\u89C6\u56FE", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.25"/><path d="M16 8l-2.35 5.65L8 16l2.35-5.65L16 8Z"/></svg>'], "B004": ["\u6536\u4EF6\u7BB1", "inbox", "\u5BFC\u822A\u4E0E\u89C6\u56FE", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 13.5 5.2 5q.6-1.8 2.6-1.8h8.4q2 0 2.6 1.8l2.7 8.5v4q0 3-3 3h-13q-3 0-3-3ZM2.8 13h5.4a3.8 3.8 0 0 0 7.6 0h5.4"/></svg>'], "B005": ["\u56FE\u5C42", "layers", "\u5BFC\u822A\u4E0E\u89C6\u56FE", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3.3 7.5Q2 6.8 3.3 6.1L11 2.6q1-.5 2 0l7.7 3.5q1.3.7 0 1.4L13 11q-1 .5-2 0ZM2.7 12.2l8.3 3.9q1 .5 2 0l8.3-3.9M2.7 17.4l8.3 3.9q1 .5 2 0l8.3-3.9"/></svg>'], "B006": ["\u641C\u7D22", "search", "\u5BFC\u822A\u4E0E\u89C6\u56FE", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="10.55" cy="10.55" r="7.7"/><path d="M16.3 16.3l4.9 4.9"/></svg>'], "B007": ["\u83DC\u5355", "menu", "\u5BFC\u822A\u4E0E\u89C6\u56FE", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3.2 5.5h17.6M3.2 12H16M3.2 18.5h17.6"/></svg>'], "B008": ["\u5217\u8868", "list", "\u5BFC\u822A\u4E0E\u89C6\u56FE", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="4" cy="5.3" r="1.35" fill="currentColor" stroke="none"/><circle cx="4" cy="12" r="1.35" fill="currentColor" stroke="none"/><circle cx="4" cy="18.7" r="1.35" fill="currentColor" stroke="none"/><path d="M8.7 5.3H21M8.7 12H21M8.7 18.7H21"/></svg>'], "B009": ["\u770B\u677F", "board", "\u5BFC\u822A\u4E0E\u89C6\u56FE", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="3.5" width="19" height="17" rx="4"/><path d="M9 4v16m6-16v11"/></svg>'], "B010": ["\u5361\u7247", "cards", "\u5BFC\u822A\u4E0E\u89C6\u56FE", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="7" rx="2.4"/><rect x="3" y="14" width="18" height="7" rx="2.4"/></svg>'], "B011": ["\u4FA7\u680F", "panel", "\u5BFC\u822A\u4E0E\u89C6\u56FE", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="3.6" width="19" height="16.8" rx="4"/><path d="M9 4v16"/></svg>'], "B012": ["\u5E03\u5C40", "tiles", "\u5BFC\u822A\u4E0E\u89C6\u56FE", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><rect x="2.6" y="3" width="18.8" height="18" rx="4.5"/><path d="M3 10h18m-8 0v10.7"/></svg>'], "B013": ["\u5730\u56FE", "map", "\u5BFC\u822A\u4E0E\u89C6\u56FE", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6.2 9 3l6 3 6-3v14.8L15 21l-6-3-6 3V6.2ZM9 3v15m6-12v15"/></svg>'], "B014": ["\u4F4D\u7F6E", "pin", "\u5BFC\u822A\u4E0E\u89C6\u56FE", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M19.7 10.1c0 5-5.2 9.8-7.2 11.2a.8.8 0 0 1-1 0C9.5 19.9 4.3 15 4.3 10.1a7.7 7.7 0 1 1 15.4 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/></svg>'], "B015": ["\u5B9A\u4F4D", "locate", "\u5BFC\u822A\u4E0E\u89C6\u56FE", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="7.35"/><circle cx="12" cy="12" r="2.5" fill="currentColor" stroke="none"/><path d="M12 2v2.5M2 12h2.5M12 22v-2.5M22 12h-2.5"/></svg>'], "B016": ["\u5168\u7403", "globe", "\u5BFC\u822A\u4E0E\u89C6\u56FE", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.25"/><path d="M2.8 12h18.4M12 2.8c-5.3 4.4-5.3 14 0 18.4 5.3-4.4 5.3-14 0-18.4Z"/></svg>'], "B017": ["\u8DEF\u7EBF", "route", "\u5BFC\u822A\u4E0E\u89C6\u56FE", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="5.2" cy="5.2" r="2.4"/><circle cx="18.8" cy="18.8" r="2.4"/><path d="M7.6 5.2h9.6a3.4 3.4 0 0 1 0 6.8H6.8a3.4 3.4 0 0 0 0 6.8h9.6"/></svg>'], "B018": ["\u6307\u9488", "cursor", "\u5BFC\u822A\u4E0E\u89C6\u56FE", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 4.3q-.3-1.2 1-.9l15.7 6.5q1.8.8 0 1.5l-6.4 2.1-2.3 6.8q-.6 1.7-1.4 0Z"/></svg>'], "B019": ["\u5411\u5DE6", "left", "\u65B9\u5411\u4E0E\u79FB\u52A8", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(180 12 12)"><path d="M9 5.5 15.1 11.3Q15.85 12 15.1 12.7L9 18.5"/></g></svg>'], "B020": ["\u5411\u53F3", "right", "\u65B9\u5411\u4E0E\u79FB\u52A8", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5.5 15.1 11.3Q15.85 12 15.1 12.7L9 18.5"/></svg>'], "B021": ["\u5411\u4E0A", "up", "\u65B9\u5411\u4E0E\u79FB\u52A8", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(-90 12 12)"><path d="M9 5.5 15.1 11.3Q15.85 12 15.1 12.7L9 18.5"/></g></svg>'], "B022": ["\u5411\u4E0B", "down", "\u65B9\u5411\u4E0E\u79FB\u52A8", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(90 12 12)"><path d="M9 5.5 15.1 11.3Q15.85 12 15.1 12.7L9 18.5"/></g></svg>'], "B023": ["\u540E\u9000", "back", "\u65B9\u5411\u4E0E\u79FB\u52A8", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(180 12 12)"><path d="M3.5 12h17M14 5.5l6 5.8q.75.7 0 1.4l-6 5.8"/></g></svg>'], "B024": ["\u524D\u8FDB", "forward", "\u65B9\u5411\u4E0E\u79FB\u52A8", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 12h17M14 5.5l6 5.8q.75.7 0 1.4l-6 5.8"/></svg>'], "B025": ["\u4E0A\u79FB", "rise", "\u65B9\u5411\u4E0E\u79FB\u52A8", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(-90 12 12)"><path d="M3.5 12h17M14 5.5l6 5.8q.75.7 0 1.4l-6 5.8"/></g></svg>'], "B026": ["\u4E0B\u79FB", "fall", "\u65B9\u5411\u4E0E\u79FB\u52A8", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(90 12 12)"><path d="M3.5 12h17M14 5.5l6 5.8q.75.7 0 1.4l-6 5.8"/></g></svg>'], "B027": ["\u8DF3\u8F6C", "diagonal", "\u65B9\u5411\u4E0E\u79FB\u52A8", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 19 5M6.4 5H19v12.6"/></svg>'], "B028": ["\u8FDB\u5165", "enter", "\u65B9\u5411\u4E0E\u79FB\u52A8", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 4.6V12Q20.5 15 17.5 15H4m5.5-6L3.4 15l6.1 6"/></svg>'], "B029": ["\u5237\u65B0", "refresh", "\u65B9\u5411\u4E0E\u79FB\u52A8", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M20 4v5h-5M4 20v-5h5M20 9A8.6 8.6 0 0 0 4 9m0 6a8.6 8.6 0 0 0 16 0"/></svg>'], "B030": ["\u64A4\u9500", "undo", "\u65B9\u5411\u4E0E\u79FB\u52A8", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4 3 9.5 9 15M3.6 9.5H15a6 6 0 0 1 6 6v4.4"/></svg>'], "B031": ["\u91CD\u505A", "redo", "\u65B9\u5411\u4E0E\u79FB\u52A8", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4l6 5.5-6 5.5M20.4 9.5H9a6 6 0 0 0-6 6v4.4"/></svg>'], "B032": ["\u5207\u6362", "swap", "\u65B9\u5411\u4E0E\u79FB\u52A8", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7.4h17.6l-4.4-4.3M21 16.6H3.4l4.4 4.3"/></svg>'], "B033": ["\u6392\u5E8F", "sort", "\u65B9\u5411\u4E0E\u79FB\u52A8", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M6.8 21V3l-4.4 4.5M17.2 3v18l4.4-4.5"/></svg>'], "B034": ["\u5C55\u5F00", "expand", "\u65B9\u5411\u4E0E\u79FB\u52A8", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3h7v7m0-7-7 7M3 14v7h7m-7 0 7-7"/></svg>'], "B035": ["\u6536\u8D77", "shrink", "\u65B9\u5411\u4E0E\u79FB\u52A8", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10h-7V3m0 7 7-7M3 14h7v7m0-7-7 7"/></svg>'], "B036": ["\u5168\u5C4F", "full", "\u65B9\u5411\u4E0E\u79FB\u52A8", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9V5q0-2 2-2h4m6 0h4q2 0 2 2v4m0 6v4q0 2-2 2h-4m-6 0H5q-2 0-2-2v-4"/></svg>'], "B037": ["\u6DFB\u52A0", "plus", "\u57FA\u7840\u64CD\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M12 4v16"/></svg>'], "B038": ["\u51CF\u53BB", "minus", "\u57FA\u7840\u64CD\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16"/></svg>'], "B039": ["\u5173\u95ED", "close", "\u57FA\u7840\u64CD\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 5.5l13 13m0-13-13 13"/></svg>'], "B040": ["\u786E\u8BA4", "tick", "\u57FA\u7840\u64CD\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3.7 12.2 9 17.5 20.4 6.3"/></svg>'], "B041": ["\u66F4\u591A", "more", "\u57FA\u7840\u64CD\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="4.5" cy="12" r="1.65" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.65" fill="currentColor" stroke="none"/><circle cx="19.5" cy="12" r="1.65" fill="currentColor" stroke="none"/></svg>'], "B042": ["\u9009\u9879", "dots", "\u57FA\u7840\u64CD\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4.5" r="1.65" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.65" fill="currentColor" stroke="none"/><circle cx="12" cy="19.5" r="1.65" fill="currentColor" stroke="none"/></svg>'], "B043": ["\u7F16\u8F91", "edit", "\u57FA\u7840\u64CD\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M14 5.1l1.8-1.8A3.45 3.45 0 1 1 20.7 8.2L9.4 19.5 2.6 21.4 4.5 14.6ZM13.8 5.3l4.9 4.9"/></svg>'], "B044": ["\u64B0\u5199", "write", "\u57FA\u7840\u64CD\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 3H7C4 3 3 4 3 7v10q0 4 4 4h10q4 0 4-4v-4.5M9.5 14.5l3.7-1L21 5.7 18.3 3l-7.8 7.8Z"/></svg>'], "B045": ["\u590D\u5236", "copy", "\u57FA\u7840\u64CD\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><rect x="7.8" y="7.8" width="13.2" height="13.2" rx="3.3"/><path d="M3 15V6.3Q3 3 6.3 3H15"/></svg>'], "B046": ["\u5220\u9664", "trash", "\u57FA\u7840\u64CD\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3.3 6.2h17.4M5.4 6.5l1 12Q6.6 21 9 21h6q2.4 0 2.6-2.5l1-12M9 6V4.2q0-1.7 1.7-1.7h2.6Q15 2.5 15 4.2V6M10 10.7v5.7m4-5.7v5.7"/></svg>'], "B047": ["\u7B5B\u9009", "filter", "\u57FA\u7840\u64CD\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3.7 3.6h16.6q1.6 0 1 1.6l-7.1 8.4v5.1L10 21v-7.4L2.7 5.2q-.6-1.6 1-1.6Z"/></svg>'], "B048": ["\u8C03\u8282", "tune", "\u57FA\u7840\u64CD\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="8.5" cy="7.1" r="2.7"/><circle cx="15.5" cy="16.9" r="2.7"/><path d="M2.5 7.1h3.2m5.6 0h10.2M2.5 16.9h10.2m5.6 0h3.2"/></svg>'], "B049": ["\u94FE\u63A5", "link", "\u57FA\u7840\u64CD\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M14.6 9.4 9.4 14.6M11 6.2l1.9-2a4.9 4.9 0 0 1 6.9 6.9L17.9 13M13 17.8l-1.9 2a4.9 4.9 0 0 1-6.9-6.9L6.1 11"/></svg>'], "B050": ["\u9501\u5B9A", "lock", "\u57FA\u7840\u64CD\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><rect x="4.4" y="9.6" width="15.2" height="11.7" rx="3.6"/><path d="M7.5 9.5V7.2a4.5 4.5 0 0 1 9 0v2.3M12 14v3"/></svg>'], "B051": ["\u89E3\u9501", "unlock", "\u57FA\u7840\u64CD\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><rect x="4.4" y="9.6" width="15.2" height="11.7" rx="3.6"/><path d="M7.5 9.5V7.2a4.5 4.5 0 0 1 8.9-1M12 14v3"/></svg>'], "B052": ["\u53EF\u89C1", "eye", "\u57FA\u7840\u64CD\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.25"/><path d="M2.2 12Q6 5.2 12 5.2T21.8 12Q18 18.8 12 18.8T2.2 12Z"/></svg>'], "B053": ["\u9690\u85CF", "hidden", "\u57FA\u7840\u64CD\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18M6 6.7Q3.8 8.5 2.3 12q3.2 6.8 9.7 6.8 2.3 0 4.2-.9M10 5.4q6.6-1.7 11.7 6.6-.8 2-2.6 3.8M9.4 9.6a3.4 3.4 0 0 0 5 5"/></svg>'], "B054": ["\u9009\u4E2D", "check", "\u57FA\u7840\u64CD\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M7.5 11.9l3 3.1 6.3-6.4"/></svg>'], "B055": ["\u6587\u4EF6\u5939", "folder", "\u6587\u4EF6\u4E0E\u4F20\u8F93", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 8V6.6q0-3 3.1-3h3.1c2.3 0 2.4 2.8 4.8 2.8h4.9q3.1 0 3.1 3.1v7.8q0 3.1-3.1 3.1H5.6q-3.1 0-3.1-3.1V8Z"/><path d="M2.8 10h18.5"/></svg>'], "B056": ["\u65B0\u5EFA\u6587\u4EF6\u5939", "newfolder", "\u6587\u4EF6\u4E0E\u4F20\u8F93", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 8V6.6q0-3 3.1-3h3.1c2.3 0 2.4 2.8 4.8 2.8h4.9q3.1 0 3.1 3.1v7.8q0 3.1-3.1 3.1H5.6q-3.1 0-3.1-3.1V8Z"/><path d="M12 10.2v6.4M8.8 13.4h6.4"/></svg>'], "B057": ["\u6587\u4EF6", "file", "\u6587\u4EF6\u4E0E\u4F20\u8F93", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M6.8 2.5h6.9l5.8 5.8v10q0 3.2-3.2 3.2H7.7q-3.2 0-3.2-3.2V5.7q0-3.2 2.3-3.2ZM13 2.6v4q0 2.4 2.4 2.4h4"/></svg>'], "B058": ["\u6587\u7A3F", "document", "\u6587\u4EF6\u4E0E\u4F20\u8F93", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M6.8 2.5h6.9l5.8 5.8v10q0 3.2-3.2 3.2H7.7q-3.2 0-3.2-3.2V5.7q0-3.2 2.3-3.2ZM13 2.6v4q0 2.4 2.4 2.4h4"/><path d="M8.6 12.8h6.8m-6.8 4h4.5"/></svg>'], "B059": ["\u4E66\u672C", "book", "\u6587\u4EF6\u4E0E\u4F20\u8F93", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><rect x="4.2" y="2.5" width="15.5" height="19" rx="3.1"/><path d="M8.3 3v14m-4 2.6c.4-2.1 1.9-2.7 4.2-2.7h11"/></svg>'], "B060": ["\u5F52\u6863", "archive", "\u6587\u4EF6\u4E0E\u4F20\u8F93", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><rect x="2.7" y="3" width="18.6" height="5" rx="1.6"/><path d="M4.3 8v9.7q0 3 3 3h9.4q3 0 3-3V8M9 12.5h6"/></svg>'], "B061": ["\u9644\u4EF6", "attachment", "\u6587\u4EF6\u4E0E\u4F20\u8F93", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M18.6 10.4l-8.2 8.2A4.8 4.8 0 0 1 3.6 12L13 2.8a3.5 3.5 0 0 1 5 5L8 17.7a2 2 0 0 1-2.8-2.8L14 6.2"/></svg>'], "B062": ["\u526A\u8D34\u677F", "clipboard", "\u6587\u4EF6\u4E0E\u4F20\u8F93", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><rect x="8.5" y="2.4" width="7" height="5" rx="2"/><path d="M8.5 5H7q-3 0-3 3v10.5q0 3 3 3h10q3 0 3-3V8q0-3-3-3h-1.5M8.3 12H16m-7.7 4.5h4.4"/></svg>'], "B063": ["\u4E91\u7AEF", "cloud", "\u6587\u4EF6\u4E0E\u4F20\u8F93", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M7 19a5 5 0 0 1-.8-9.9A6.7 6.7 0 0 1 19 10a4.6 4.6 0 0 1-1.3 9Z"/></svg>'], "B064": ["\u4E0B\u8F7D", "download", "\u6587\u4EF6\u4E0E\u4F20\u8F93", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5v12.3m-5.4-5 5.4 5.4 5.4-5.4M3 15v2.8q0 3 3 3h12q3 0 3-3V15"/></svg>'], "B065": ["\u4E0A\u4F20", "upload", "\u6587\u4EF6\u4E0E\u4F20\u8F93", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V2.8L6.7 8m5.3-5.2L17.3 8M3 15v2.8q0 3 3 3h12q3 0 3-3V15"/></svg>'], "B066": ["\u5206\u4EAB", "share", "\u6587\u4EF6\u4E0E\u4F20\u8F93", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M12 13.5V2.4L7.6 6.8M12 2.4l4.4 4.4M7 9H6q-2.2 0-2.2 2.2v7.6Q3.8 21 6 21h12q2.2 0 2.2-2.2v-7.6Q20.2 9 18 9h-1"/></svg>'], "B067": ["\u5BFC\u51FA", "export", "\u6587\u4EF6\u4E0E\u4F20\u8F93", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3H6.3Q3 3 3 6.3v11.4Q3 21 6.3 21h11.4q3.3 0 3.3-3.3V14M12 12l9-9m-6.2 0H21v6.2"/></svg>'], "B068": ["\u4FDD\u5B58", "save", "\u6587\u4EF6\u4E0E\u4F20\u8F93", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h10l5 5v10q0 3-3 3H6q-3 0-3-3V6q0-3 3-3ZM8 3v5h7V3M8 21v-7h8v7"/></svg>'], "B069": ["\u65B9\u76D2", "box", "\u6587\u4EF6\u4E0E\u4F20\u8F93", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3.2 7.2 12 2.4l8.8 4.8v9.6L12 21.6l-8.8-4.8ZM3.3 7.3l8.7 4.9 8.7-4.9M12 12.3v9M7.4 5l9 4.7"/></svg>'], "B070": ["\u5B58\u50A8", "database", "\u6587\u4EF6\u4E0E\u4F20\u8F93", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6.1a8 3.6 0 1 0 16 0 8 3.6 0 1 0-16 0ZM4 6v12c0 4.7 16 4.7 16 0V6M4 12c0 4.7 16 4.7 16 0"/></svg>'], "B071": ["\u6253\u5370", "print", "\u6587\u4EF6\u4E0E\u4F20\u8F93", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="14" width="10" height="7.5" rx="1.3"/><path d="M7 7.4v-5h10v5m0 10.3h2q2.5 0 2.5-2.5v-5.1q0-2.6-2.6-2.6H5.1q-2.6 0-2.6 2.6v5.1q0 2.5 2.5 2.5h2M17.1 11h.8"/></svg>'], "B072": ["\u6807\u7B7E", "tag", "\u6587\u4EF6\u4E0E\u4F20\u8F93", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5.2Q3 3 5.2 3h6.4q1 0 1.8.8l7 7q1.7 1.7 0 3.4l-6.2 6.2q-1.7 1.7-3.4 0l-7-7Q3 12.6 3 11.6ZM9.3 8A1.3 1.3 0 1 1 6.7 8a1.3 1.3 0 1 1 2.6 0Z"/></svg>'], "B073": ["\u7528\u6237", "person", "\u6C9F\u901A\u4E0E\u534F\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7.7" r="4.35"/><path d="M3.9 20.8c0-4.1 3.45-6.3 8.1-6.3s8.1 2.2 8.1 6.3"/></svg>'], "B074": ["\u7FA4\u7EC4", "people", "\u6C9F\u901A\u4E0E\u534F\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.9"/><path d="M2.4 20.2c0-7.2 13.2-7.2 13.2 0M15.5 4.6a3.6 3.6 0 0 1 0 6.9M17.5 14.5q4.1.9 4.1 5.2"/></svg>'], "B075": ["\u8D26\u6237", "profile", "\u6C9F\u901A\u4E0E\u534F\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.25"/><circle cx="12" cy="10" r="3.2"/><path d="M5.8 18.4c1.4-4.7 11-4.7 12.4 0"/></svg>'], "B076": ["\u6DFB\u52A0\u597D\u53CB", "invite", "\u6C9F\u901A\u4E0E\u534F\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="9.2" cy="8" r="4.1"/><path d="M2.5 20.5c0-7.8 13.4-7.8 13.4 0M18.7 6.9v6.2m-3.1-3.1h6.2"/></svg>'], "B077": ["\u6D88\u606F", "chat", "\u6C9F\u901A\u4E0E\u534F\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M6.2 18.5Q3 16.6 2.6 12.8C2 6.8 5.8 3.1 12 3.1c5.6 0 9.5 3 9.5 8.4s-4 8.5-9.5 8.5l-1.7-.1-4.8 1.8.7-3.2Z"/><path d="M7.8 10h8.4m-8.4 3.9h5.1"/></svg>'], "B078": ["\u90AE\u4EF6", "mail", "\u6C9F\u901A\u4E0E\u534F\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4.3" width="19" height="15.4" rx="4"/><path d="M3.8 6.2l6.3 5.5q1.9 1.7 3.8 0l6.3-5.5"/></svg>'], "B079": ["\u53D1\u9001", "send", "\u6C9F\u901A\u4E0E\u534F\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3.1 9.7 20 2.8q1.7-.7 1.1 1.2l-6.7 16.6q-.6 1.5-1.6 0l-2.9-6.4L3 11.3q-1.4-.7.1-1.6ZM10 14l6.1-6.2"/></svg>'], "B080": ["\u7535\u8BDD", "phone", "\u6C9F\u901A\u4E0E\u534F\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M5.4 3.2q2.2-1.3 3.3.8l1.4 3.4q.6 1.5-.7 2.4l-1.2 1a13 13 0 0 0 5 5l1-1.2q.9-1.3 2.4-.7l3.4 1.4q2.1 1.1.8 3.3l-1 1.5c-2.9 4.3-12.7-2.9-16-9.6q-2.8-5.1.2-6.6Z"/></svg>'], "B081": ["\u901A\u77E5", "bell", "\u6C9F\u901A\u4E0E\u534F\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M5.4 9.4a6.6 6.6 0 1 1 13.2 0v2.3q0 2 1.6 4.3.8 1.8-1.5 1.8H5.3Q3 17.8 3.8 16q1.6-2.3 1.6-4.3ZM9.7 20.7q2.3 1.8 4.6 0"/></svg>'], "B082": ["\u559C\u6B22", "heart", "\u6C9F\u901A\u4E0E\u534F\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.6C9.5 19.1 2.6 14.4 2.6 8.9 2.6 3.4 9 1.5 12 6 15 1.5 21.4 3.4 21.4 8.9c0 5.5-6.9 10.2-9.4 11.7Z"/></svg>'], "B083": ["\u661F\u6807", "star", "\u6C9F\u901A\u4E0E\u534F\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M11.1 3q.9-1.6 1.8 0l2.7 5.1 5.2.9q1.9.3.6 1.6L17.5 15l.7 5.1q.3 1.9-1.4 1L12 18.7l-4.8 2.4q-1.7.9-1.4-1l.7-5.1-3.9-4.4q-1.3-1.3.6-1.6l5.2-.9Z"/></svg>'], "B084": ["\u6536\u85CF", "bookmark", "\u6C9F\u901A\u4E0E\u534F\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M5.2 6.4Q5.2 3 8.6 3h6.8q3.4 0 3.4 3.4v13.5q0 2-1.7.9L12 17.5l-5.1 3.3q-1.7 1.1-1.7-.9Z"/></svg>'], "B085": ["\u8868\u60C5", "smile", "\u6C9F\u901A\u4E0E\u534F\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.25"/><circle cx="9" cy="10" r="1.1" fill="currentColor" stroke="none"/><circle cx="15" cy="10" r="1.1" fill="currentColor" stroke="none"/><path d="M8.6 14.4q3.4 4.7 6.8 0"/></svg>'], "B086": ["\u6807\u8BB0", "flag", "\u6C9F\u901A\u4E0E\u534F\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M4.7 21.4V4.6C10 .3 14.4 8 20 3.8v10.5c-5.6 4.2-10-3.5-15.3.8"/></svg>'], "B087": ["\u63D0\u53CA", "at", "\u6C9F\u901A\u4E0E\u534F\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M16 9v5c0 3.4 5.4 2.9 5.4-2a9.4 9.4 0 1 0-4.6 8.1"/></svg>'], "B088": ["\u5173\u8054", "network", "\u6C9F\u901A\u4E0E\u534F\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="5.5" cy="12" r="3"/><circle cx="18.5" cy="5" r="2.7"/><circle cx="18.5" cy="19" r="2.7"/><path d="M8.1 10.5l7.9-4M8.1 13.5l7.9 4"/></svg>'], "B089": ["\u8D5E", "like", "\u6C9F\u901A\u4E0E\u534F\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M7.2 10.1 11 4q.6-2.3 2.2-1.7 2 .7 1.4 4.4l-.3 2.1h4.3q3.5 0 2.7 3.5l-1.5 6.2q-.5 2.1-3 2.1h-12q-1.9 0-1.9-1.9v-6.6q0-2 1.9-2ZM7.2 10v10.3"/></svg>'], "B090": ["\u8363\u8A89", "badge", "\u6C9F\u901A\u4E0E\u534F\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8.9" r="6.5"/><path d="M7.3 13.6l-1.5 7.9 6.2-2.8 6.2 2.8-1.5-7.9M9.1 9l1.9 1.8L14.6 7"/></svg>'], "B091": ["\u56FE\u7247", "photo", "\u56FE\u50CF\u4E0E\u5A92\u4F53", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="8.7" cy="8.8" r="1.9"/><path d="M4 18.8l4-4a2 2 0 0 1 2.8 0l1.7 1.7 3.8-4.2q1.2-1.3 2.5-.1L21 14.4"/></svg>'], "B092": ["\u76F8\u673A", "camera", "\u56FE\u50CF\u4E0E\u5A92\u4F53", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12.9" r="4.05"/><path d="M2.5 9Q2.5 6 5.5 6H7l1.5-2.5h7L17 6h1.5q3 0 3 3v8.4q0 3-3 3h-13q-3 0-3-3Z"/></svg>'], "B093": ["\u6444\u50CF", "video", "\u56FE\u50CF\u4E0E\u5A92\u4F53", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><rect x="2.4" y="5" width="13.5" height="14" rx="3.5"/><path d="M16 10l4.2-2.7q1.4-1 1.4.7v8q0 1.7-1.4.7L16 14Z"/></svg>'], "B094": ["\u97F3\u4E50", "music", "\u56FE\u50CF\u4E0E\u5A92\u4F53", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="5.8" cy="17.7" r="3.1"/><circle cx="17.3" cy="15.7" r="3.1"/><path d="M8.9 17.7V5.4l11.5-2.5v12.8M9 9.5 20 7"/></svg>'], "B095": ["\u9EA6\u514B\u98CE", "mic", "\u56FE\u50CF\u4E0E\u5A92\u4F53", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><rect x="8.2" y="2.3" width="7.6" height="12.6" rx="3.8"/><path d="M4.5 10.7a7.5 7.5 0 0 0 15 0M12 18.2v3.5"/></svg>'], "B096": ["\u58F0\u97F3", "volume", "\u56FE\u50CF\u4E0E\u5A92\u4F53", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5q0-1.1 1.2-1.1h3.2L12 4q1.1-.8 1.1.6v14.8q0 1.4-1.1.6l-4.6-4.4H4.2Q3 15.6 3 14.5ZM16.4 8.7a5.7 5.7 0 0 1 0 6.6m2.7-9.4a9.8 9.8 0 0 1 0 12.2"/></svg>'], "B097": ["\u9759\u97F3", "mute", "\u56FE\u50CF\u4E0E\u5A92\u4F53", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5q0-1.1 1.2-1.1h3.2L12 4q1.1-.8 1.1.6v14.8q0 1.4-1.1.6l-4.6-4.4H4.2Q3 15.6 3 14.5ZM17 9.7l4.4 4.6m0-4.6L17 14.3"/></svg>'], "B098": ["\u64AD\u653E", "play", "\u56FE\u50CF\u4E0E\u5A92\u4F53", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M6 5.1q0-2.7 2.5-1.4l11.4 6.8q2.1 1.5 0 3L8.5 20.3Q6 21.6 6 18.9Z"/></svg>'], "B099": ["\u6682\u505C", "pause", "\u56FE\u50CF\u4E0E\u5A92\u4F53", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="4.6" height="16" rx="1.6"/><rect x="14.4" y="4" width="4.6" height="16" rx="1.6"/></svg>'], "B100": ["\u4E0B\u4E00\u9996", "next", "\u56FE\u50CF\u4E0E\u5A92\u4F53", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 6q0-2.5 2.3-1L16 11a1.2 1.2 0 0 1 0 2l-9.2 6q-2.3 1.5-2.3-1ZM19.5 4.7v14.6"/></svg>'], "B101": ["\u4E0A\u4E00\u9996", "previous", "\u56FE\u50CF\u4E0E\u5A92\u4F53", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(180 12 12)"><path d="M4.5 6q0-2.5 2.3-1L16 11a1.2 1.2 0 0 1 0 2l-9.2 6q-2.3 1.5-2.3-1ZM19.5 4.7v14.6"/></g></svg>'], "B102": ["\u8033\u673A", "headphones", "\u56FE\u50CF\u4E0E\u5A92\u4F53", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><rect x="3.1" y="12" width="5.3" height="8.5" rx="2.2"/><rect x="15.6" y="12" width="5.3" height="8.5" rx="2.2"/><path d="M3.1 15v-3.1a8.9 8.9 0 1 1 17.8 0V15"/></svg>'], "B103": ["\u58F0\u6CE2", "wave", "\u56FE\u50CF\u4E0E\u5A92\u4F53", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.7v4.6M7.5 6v12M12 2.5v19M16.5 7v10M21 9.7v4.6"/></svg>'], "B104": ["\u88C1\u5207", "crop", "\u56FE\u50CF\u4E0E\u5A92\u4F53", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M6.8 2.5V15q0 2.2 2.2 2.2h12.5M2.5 6.8H15q2.2 0 2.2 2.2v12.5"/></svg>'], "B105": ["\u94A2\u7B14", "pen", "\u56FE\u50CF\u4E0E\u5A92\u4F53", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="11.3" cy="12.7" r="1.75"/><path d="M3 21l2-12 9-4 5 5-4 9ZM3 21l7-7M14 5l2.1-2.1q.9-.9 1.8 0l3.2 3.2q.9.9 0 1.8L19 10"/></svg>'], "B106": ["\u8C03\u8272", "palette", "\u56FE\u50CF\u4E0E\u5A92\u4F53", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.2" cy="10" r="1.25" fill="currentColor" stroke="none"/><circle cx="10.8" cy="6.9" r="1.25" fill="currentColor" stroke="none"/><circle cx="15.6" cy="8.1" r="1.25" fill="currentColor" stroke="none"/><path d="M10.8 21.2A9.3 9.3 0 1 1 21.3 12c0 3-2.2 3.7-4.9 3.2-3.9-.8-.4 6.9-5.6 6Z"/></svg>'], "B107": ["\u5BF9\u6BD4", "contrast", "\u56FE\u50CF\u4E0E\u5A92\u4F53", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.25"/><path d="M12 3v18M15.3 7.9v8.2m2.8-5.2v2.2"/></svg>'], "B108": ["\u6587\u5B57", "type", "\u56FE\u50CF\u4E0E\u5A92\u4F53", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3.1 8.1V4h17.8v4.1M12 4.4v15.5M7.8 20h8.4"/></svg>'], "B109": ["\u7535\u8111", "monitor", "\u7CFB\u7EDF\u4E0E\u8BBE\u5907", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><rect x="2.3" y="3.4" width="19.4" height="13.5" rx="3.2"/><path d="M12 17v3.8M7.8 21h8.4"/></svg>'], "B110": ["\u5E73\u677F", "tablet", "\u7CFB\u7EDF\u4E0E\u8BBE\u5907", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2.2" width="16" height="19.6" rx="3.6"/><path d="M10 18.5h4"/></svg>'], "B111": ["\u624B\u673A", "mobile", "\u7CFB\u7EDF\u4E0E\u8BBE\u5907", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2.1" width="12" height="19.8" rx="3.2"/><path d="M10.5 5h3m-3.1 13.8h3.2"/></svg>'], "B112": ["\u624B\u8868", "watch", "\u7CFB\u7EDF\u4E0E\u8BBE\u5907", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="5.5" width="14" height="13" rx="4.2"/><path d="M8 5.7l.7-3.2h6.6l.7 3.2M8 18.3l.7 3.2h6.6l.7-3.2"/></svg>'], "B113": ["\u952E\u76D8", "keyboard", "\u7CFB\u7EDF\u4E0E\u8BBE\u5907", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><rect x="2.3" y="5.1" width="19.4" height="13.8" rx="3"/><circle cx="6" cy="9" r="0.88" fill="currentColor" stroke="none"/><circle cx="6" cy="12" r="0.88" fill="currentColor" stroke="none"/><circle cx="9" cy="9" r="0.88" fill="currentColor" stroke="none"/><circle cx="9" cy="12" r="0.88" fill="currentColor" stroke="none"/><circle cx="12" cy="9" r="0.88" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="0.88" fill="currentColor" stroke="none"/><circle cx="15" cy="9" r="0.88" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="0.88" fill="currentColor" stroke="none"/><circle cx="18" cy="9" r="0.88" fill="currentColor" stroke="none"/><circle cx="18" cy="12" r="0.88" fill="currentColor" stroke="none"/><path d="M8.3 15.2h7.4"/></svg>'], "B114": ["\u65E0\u7EBF", "wifi", "\u7CFB\u7EDF\u4E0E\u8BBE\u5907", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="18.7" r="1.45" fill="currentColor" stroke="none"/><path d="M2 8a15 15 0 0 1 20 0M5.2 11.4a10.4 10.4 0 0 1 13.6 0M8.5 14.9a5.6 5.6 0 0 1 7 0"/></svg>'], "B115": ["\u84DD\u7259", "bluetooth", "\u7CFB\u7EDF\u4E0E\u8BBE\u5907", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M5 6.1 17.3 16.8 11.5 21.4V2.6l5.8 4.6L5 17.9"/></svg>'], "B116": ["\u7535\u6C60", "battery", "\u7CFB\u7EDF\u4E0E\u8BBE\u5907", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6.4" width="17.6" height="11.2" rx="2.7"/><path d="M22 10v4M5.8 10v4M9.5 10v4m3.7-4v4"/></svg>'], "B117": ["\u95EA\u7535", "bolt", "\u7CFB\u7EDF\u4E0E\u8BBE\u5907", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M13.6 2.3 4.5 13Q3.4 14.2 5 14.2h5.5l-.9 7.4 9.9-11q1.1-1.2-.7-1.2h-6.2Z"/></svg>'], "B118": ["\u660E\u4EAE", "sun", "\u7CFB\u7EDF\u4E0E\u8BBE\u5907", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4.45"/><path d="M12 2v2.2m0 15.6V22M2 12h2.2m15.6 0H22M4.9 4.9l1.55 1.55m11.1 11.1 1.55 1.55M4.9 19.1l1.55-1.55m11.1-11.1 1.55-1.55"/></svg>'], "B119": ["\u6DF1\u8272", "moon", "\u7CFB\u7EDF\u4E0E\u8BBE\u5907", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 14.9A9.2 9.2 0 0 1 9.1 3.4 9.2 9.2 0 1 0 20.6 14.9Z"/></svg>'], "B120": ["\u8BBE\u7F6E", "settings", "\u7CFB\u7EDF\u4E0E\u8BBE\u5907", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.3"/><path d="M10.9 2.7q1.1-.6 2.2 0l6.2 3.6q1.1.6 1.1 1.9v7.6q0 1.3-1.1 1.9l-6.2 3.6q-1.1.6-2.2 0l-6.2-3.6q-1.1-.6-1.1-1.9V8.2q0-1.3 1.1-1.9Z"/></svg>'], "B121": ["\u5B89\u5168", "shield", "\u7CFB\u7EDF\u4E0E\u8BBE\u5907", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5 20 5v6.4q-.2 6.7-8 10.2-7.8-3.5-8-10.2V5ZM8.7 11.9l2.2 2.2 4.6-4.7"/></svg>'], "B122": ["\u6307\u7EB9", "fingerprint", "\u7CFB\u7EDF\u4E0E\u8BBE\u5907", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 1 16 0v3M4 16v1m3.5 2q1-3 1-7a3.5 3.5 0 0 1 7 0q0 3.7 1.4 7.5M12 12q0 5.5-1.1 9"/></svg>'], "B123": ["\u626B\u63CF", "scan", "\u7CFB\u7EDF\u4E0E\u8BBE\u5907", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8V6q0-3 3-3h2m8 0h2q3 0 3 3v2m0 8v2q0 3-3 3h-2m-8 0H6q-3 0-3-3v-2M3 12h18"/></svg>'], "B124": ["\u4EE3\u7801", "code", "\u7CFB\u7EDF\u4E0E\u8BBE\u5907", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7l-5 5 5 5m10-10 5 5-5 5M14 3l-4 18"/></svg>'], "B125": ["\u7535\u6E90", "power", "\u7CFB\u7EDF\u4E0E\u8BBE\u5907", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.3v8.2M7 5.2a8.8 8.8 0 1 0 10 0"/></svg>'], "B126": ["\u7075\u611F", "spark", "\u7CFB\u7EDF\u4E0E\u8BBE\u5907", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M10.5 5.1c.7 5.6 2.4 7.3 8 8-5.6.7-7.3 2.4-8 8-.7-5.6-2.4-7.3-8-8 5.6-.7 7.3-2.4 8-8ZM18.5 2v6M15.5 5h6"/></svg>'], "B127": ["\u65E5\u5386", "calendar", "\u65F6\u95F4\u4E0E\u72B6\u6001", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.7" width="18" height="16.7" rx="4"/><circle cx="8.4" cy="14.9" r="1.2" fill="currentColor" stroke="none"/><circle cx="13.3" cy="14.9" r="1.2" fill="currentColor" stroke="none"/><path d="M3.2 10h17.6M8 2.3v4.8m8-4.8v4.8"/></svg>'], "B128": ["\u65F6\u949F", "clock", "\u65F6\u95F4\u4E0E\u72B6\u6001", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.25"/><path d="M12 6.4v6l3.8 2.2"/></svg>'], "B129": ["\u8BA1\u65F6", "timer", "\u65F6\u95F4\u4E0E\u72B6\u6001", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13.4" r="8"/><path d="M9.5 2h5M18 7.8l2.3-2.3M12 13.5l2.3-4.1"/></svg>'], "B130": ["\u5386\u53F2", "history", "\u65F6\u95F4\u4E0E\u72B6\u6001", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4v5h5M3.5 9a9 9 0 1 1 .2 6.3M12 7v5.5l3.4 2"/></svg>'], "B131": ["\u7EDF\u8BA1", "chart", "\u65F6\u95F4\u4E0E\u72B6\u6001", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="10" width="4" height="11" rx="1.8"/><rect x="10" y="3" width="4" height="18" rx="1.8"/><rect x="17" y="7" width="4" height="14" rx="1.8"/></svg>'], "B132": ["\u8D8B\u52BF", "trend", "\u65F6\u95F4\u4E0E\u72B6\u6001", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 17.8l6.3-6.7 4.6 4.4L21.5 6M15.4 6h6.1v6.1"/></svg>'], "B133": ["\u5360\u6BD4", "pie", "\u65F6\u95F4\u4E0E\u72B6\u6001", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3.1a9.2 9.2 0 1 0 10.9 10.8H10ZM13.5 2.4a9.5 9.5 0 0 1 8.1 8.1h-8.1Z"/></svg>'], "B134": ["\u6D3B\u52A8", "pulse", "\u65F6\u95F4\u4E0E\u72B6\u6001", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h4.2L9.7 3 14 21l3.7-9H22"/></svg>'], "B135": ["\u76EE\u6807", "target", "\u65F6\u95F4\u4E0E\u72B6\u6001", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.25"/><circle cx="12" cy="12" r="5.4"/><circle cx="12" cy="12" r="1.65" fill="currentColor" stroke="none"/></svg>'], "B136": ["\u65B0\u589E", "add", "\u65F6\u95F4\u4E0E\u72B6\u6001", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.25"/><path d="M8 12h8m-4-4v8"/></svg>'], "B137": ["\u6210\u529F", "success", "\u65F6\u95F4\u4E0E\u72B6\u6001", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.25"/><path d="M7.6 12.2l3.1 3.1 5.9-6.1"/></svg>'], "B138": ["\u5931\u8D25", "failure", "\u65F6\u95F4\u4E0E\u72B6\u6001", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.25"/><path d="M8.9 8.9l6.2 6.2m0-6.2-6.2 6.2"/></svg>'], "B139": ["\u63D0\u793A", "info", "\u65F6\u95F4\u4E0E\u72B6\u6001", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.25"/><circle cx="12" cy="7.9" r="1.06" fill="currentColor" stroke="none"/><path d="M12 11.4v5.1"/></svg>'], "B140": ["\u8B66\u544A", "warning", "\u65F6\u95F4\u4E0E\u72B6\u6001", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="16.4" r="1.05" fill="currentColor" stroke="none"/><path d="M10.2 4.5q1.8-3.1 3.6 0l7.5 13q1.7 3-1.7 3H4.4q-3.4 0-1.7-3ZM12 9v4"/></svg>'], "B141": ["\u5E2E\u52A9", "help", "\u65F6\u95F4\u4E0E\u72B6\u6001", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.25"/><circle cx="12" cy="16.8" r="1.04" fill="currentColor" stroke="none"/><path d="M9 9.3c.1-1.8 1.3-2.8 3.1-2.8 1.7 0 3 1 3 2.7 0 2.5-3.1 2.4-3.1 4.2"/></svg>'], "B142": ["\u505C\u6B62", "stop", "\u65F6\u95F4\u4E0E\u72B6\u6001", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.25"/><rect x="8.8" y="8.8" width="6.4" height="6.4" rx="1.5"/></svg>'], "B143": ["\u7981\u6B62", "ban", "\u65F6\u95F4\u4E0E\u72B6\u6001", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.25"/><path d="M5.5 5.5l13 13"/></svg>'], "B144": ["\u52A0\u8F7D", "loading", "\u65F6\u95F4\u4E0E\u72B6\u6001", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M12.318 2.906A9.1 9.1 0 1 1 3.21 9.645"/></svg>'], "B145": ["\u573A\u666F", "scene", "\u573A\u666F\u4E0E\u5236\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9V5a2 2 0 0 1 2-2h4m6 0h4a2 2 0 0 1 2 2v4m0 6v4q0 2-2 2h-4m-6 0H5q-2 0-2-2v-4M7 9.3 12 6.5l5 2.8v5.5l-5 2.7-5-2.7ZM7 9.3l5 2.8 5-2.8m-5 2.8v5.2"/></svg>'], "B146": ["\u79FB\u52A8", "move", "\u573A\u666F\u4E0E\u5236\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M2 12h20M9 5l3-3 3 3m-6 14 3 3 3-3M5 9l-3 3 3 3m14 0 3-3-3-3"/></svg>'], "B147": ["\u65CB\u8F6C", "rotate", "\u573A\u666F\u4E0E\u5236\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9a8.6 8.6 0 1 0 2-3M3.5 3.5V9H9M12 10v4m-2-2h4"/></svg>'], "B148": ["\u7F29\u653E", "scale", "\u573A\u666F\u4E0E\u5236\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4h5v5m0-5-9.5 9.5M4 12V6q0-2 2-2h4m10 10v4q0 2-2 2H4v-5h5v5"/></svg>'], "B149": ["\u8F74\u5411", "pivot", "\u573A\u666F\u4E0E\u5236\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M12 13V3m-3 3 3-3 3 3m-3 7 8.2 5M16 19l4.6-.7-.6-4.5M12 13l-8.2 5M8 19l-4.6-.7.6-4.5"/></svg>'], "B150": ["\u7F51\u683C", "gridplane", "\u573A\u666F\u4E0E\u5236\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M2 7.5h20M2 16.5h20M7.5 2v20M16.5 2v20"/></svg>'], "B151": ["\u5C42\u7EA7", "hierarchy", "\u573A\u666F\u4E0E\u5236\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4m-6 4v-4h12v4"/></svg>'], "B152": ["\u9884\u5236\u4EF6", "prefab", "\u573A\u666F\u4E0E\u5236\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3.2 7.2 12 2.4l8.8 4.8v9.6L12 21.6l-8.8-4.8ZM3.2 7.2 12 12l8.8-4.8M12 12v9M12 2.5v4.7L7.5 9.5v4.9l4.5 2.5 4.5-2.5V9.5L12 7.2"/></svg>'], "B153": ["\u6750\u8D28", "material", "\u573A\u666F\u4E0E\u5236\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M21.5 12A9.5 9.5 0 1 1 2.5 12a9.5 9.5 0 1 1 19 0ZM6.3 10a6 6 0 0 1 5-4m9.3 2.3c-1 10.8-12 10.3-16 9.2"/></svg>'], "B154": ["\u8F85\u52A9", "wand", "\u573A\u666F\u4E0E\u5236\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17.6 14.6 6l3.5 3.5L6.5 21H3ZM11 9.6l3.5 3.5M6.8 3v5m-2.5-2.5h5M19 14v6m-3-3h6M20 2v4m-2-2h4"/></svg>'], "B155": ["\u706F\u5149", "lamp", "\u573A\u666F\u4E0E\u5236\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M9 17h6c0-3.7 4-4.3 4-8A7 7 0 0 0 5 9c0 3.7 4 4.3 4 8ZM9.8 21h4.4M12 17v-6l2-2m-4 0 2 2"/></svg>'], "B156": ["\u5730\u5F62", "terrain", "\u573A\u666F\u4E0E\u5236\u4F5C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M2 19 9.6 5q.6-1.5 1.4 0l5 9 2.3-4.2q.6-1 1.1 0l3.4 9.2ZM7 10l2 1.5 1.5-1 1.5 1 1.6-1.6M16 14l2.7 5"/></svg>'], "B157": ["\u7EC8\u7AEF", "terminal", "\u5DE5\u5177\u4E0E\u8BCA\u65AD", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5h12q3 0 3 3v11q0 3-3 3H6q-3 0-3-3v-11q0-3 3-3ZM7 8l4 4-4 4m6 0h4"/></svg>'], "B158": ["\u5206\u652F", "branch", "\u5DE5\u5177\u4E0E\u8BCA\u65AD", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5a2 2 0 1 1 4 0 2 2 0 0 1-4 0ZM5 19a2 2 0 1 1 4 0 2 2 0 0 1-4 0ZM15 6a2 2 0 1 1 4 0 2 2 0 0 1-4 0ZM7 7v10m0-2c1-5 9-1 10-7"/></svg>'], "B159": ["\u6D4B\u8BD5", "test", "\u5DE5\u5177\u4E0E\u8BCA\u65AD", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3h8m-6 0v6L4 18q-1.3 3 2.1 3h11.8q3.4 0 2.1-3l-6-9V3M8 13h8"/></svg>'], "B160": ["\u6784\u5EFA", "hammer", "\u5DE5\u5177\u4E0E\u8BCA\u65AD", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6.5 7.5 3 15 3l5.5 5.5-4.4 4.4L11 8M13.5 10.5 5 21l-2-2.1 8.5-10.5M16 14l5.5-5.5"/></svg>'], "B161": ["\u6269\u5C55", "puzzle", "\u5DE5\u5177\u4E0E\u8BCA\u65AD", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M10 4H4v6a2.6 2.6 0 1 1 0 5v5h6a2.6 2.6 0 1 0 5 0h5v-6a2.6 2.6 0 1 0 0-5V4h-5a2.6 2.6 0 1 1-5 0Z"/></svg>'], "B162": ["\u63A7\u5236\u53F0", "console", "\u5DE5\u5177\u4E0E\u8BCA\u65AD", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5l7 7-7 7m8-1h8"/></svg>'], "B163": ["\u670D\u52A1\u5668", "server", "\u5DE5\u5177\u4E0E\u8BCA\u65AD", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h14q2 0 2 2v3q0 2-2 2H5q-2 0-2-2V5q0-2 2-2Zm0 11h14q2 0 2 2v3q0 2-2 2H5q-2 0-2-2v-3q0-2 2-2ZM6.8 6.5h.5m-.5 11h.5M14 6.5h3m-3 11h3"/></svg>'], "B164": ["\u5904\u7406\u5668", "chip", "\u5DE5\u5177\u4E0E\u8BCA\u65AD", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M7 5h10q2 0 2 2v10q0 2-2 2H7q-2 0-2-2V7q0-2 2-2ZM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/></svg>'], "B165": ["\u78C1\u76D8", "disk", "\u5DE5\u5177\u4E0E\u8BCA\u65AD", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 14l3-8q.5-1.5 2-1.5h9q1.5 0 2 1.5l3 8v3q0 2.5-2.5 2.5H5q-2.5 0-2.5-2.5ZM3 13h18M6.5 16.2h.2m3.1 0h.2"/></svg>'], "B166": ["\u76D1\u63A7", "monitorline", "\u5DE5\u5177\u4E0E\u8BCA\u65AD", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4H5q-2 0-2 2v11q0 2 2 2h14q2 0 2-2V6q0-2-2-2h-5M2 12h5l2.5-4.5 4.6 8.2L17 11h5"/></svg>'], "B167": ["\u805A\u7126", "focus", "\u5DE5\u5177\u4E0E\u8BCA\u65AD", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9V5q0-2 2-2h4m6 0h4q2 0 2 2v4m0 6v4q0 2-2 2h-4m-6 0H5q-2 0-2-2v-4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z"/></svg>'], "B168": ["\u5BF9\u7167", "compare", "\u5DE5\u5177\u4E0E\u8BCA\u65AD", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M8.5 5H5Q3 5 3 7v10q0 2 2 2h3.5M15.5 5H19q2 0 2 2v10q0 2-2 2h-3.5M7 10v4m10-4v4"/></svg>'], "B169": ["\u4E66\u7A3F", "bookopen", "\u521B\u4F5C\u4E0E\u9605\u8BFB", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5c4-1.3 6-1.3 10 .7 4-2 6-2 10-.7v14c-4-1.3-6-1.3-10 .7-4-2-6-2-10-.7ZM12 5.7v14"/></svg>'], "B170": ["\u7B14\u8BB0", "note", "\u521B\u4F5C\u4E0E\u9605\u8BFB", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3H6Q4 3 4 5v14q0 2 2 2h8l6-6V6q0-3-3-3ZM14 21v-4q0-2 2-2h4M8 8h8m-8 4h4"/></svg>'], "B171": ["\u5F15\u7528", "quote", "\u521B\u4F5C\u4E0E\u9605\u8BFB", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5c-4 1.9-6 5.7-6 10.8 0 2 1.2 3.2 3.4 3.2S10 17.6 10 15.4C10 13 8.4 12 6.5 12 7 9.5 8.2 8.3 10 7ZM20 5c-4 1.9-6 5.7-6 10.8 0 2 1.2 3.2 3.4 3.2S21 17.6 21 15.4C21 13 19.4 12 17.5 12 18 9.5 19.2 8.3 21 7Z"/></svg>'], "B172": ["\u76EE\u5F55", "chapter", "\u521B\u4F5C\u4E0E\u9605\u8BFB", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h1.8v5m-2 0h4m-4 6c0-2.8 4-2.8 4 0 0 1.7-3.6 2.9-4 5h4.4M11 6h10m-10 6h10m-10 6h10"/></svg>'], "B173": ["\u5B57\u53F7", "font", "\u521B\u4F5C\u4E0E\u9605\u8BFB", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M2 19 8.6 4l6.2 15M4.7 13.5h8M16 12q5-3 5 1v6m0-5c-7-.8-5.5 7.9 0 3.6"/></svg>'], "B174": ["\u7075\u611F\u7B14", "feather", "\u521B\u4F5C\u4E0E\u9605\u8BFB", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21 15 9m-5 9H5l.5-6L14 3.5a4.7 4.7 0 0 1 6.5 6.5L17 13.6h-3l1 1.6-2.8 2.8Z"/></svg>'], "B175": ["\u56FA\u5B9A", "pinboard", "\u521B\u4F5C\u4E0E\u9605\u8BFB", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M13 3l8 8m-9.1-7.2-4 5.7L4 10l10 10 .5-3.9 5.7-4M9 15l-6 6"/></svg>'], "B176": ["\u5468\u671F", "timerange", "\u521B\u4F5C\u4E0E\u9605\u8BFB", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2Zm-2 5h18M8 3v4m8-4v4M8 15h8m-8-1.5v3m8-3v3"/></svg>'], "B177": ["\u8D44\u6599\u5361", "fact", "\u521B\u4F5C\u4E0E\u9605\u8BFB", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM7.5 8.8h9m-9 4.1h5"/></svg>'], "B178": ["\u6279\u6CE8", "label", "\u521B\u4F5C\u4E0E\u9605\u8BFB", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3.5h16q1 0 1 1v12q0 1-1 1h-9L5 21v-3.5H4q-1 0-1-1v-12q0-1 1-1ZM7 8h10m-10 5h6"/></svg>'], "B179": ["\u6821\u5BF9", "mark", "\u521B\u4F5C\u4E0E\u9605\u8BFB", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 19.5h6M5 16l4-12h2l4 12m-9-4h8m-1 6.5 3 3 5.5-6.5"/></svg>'], "B180": ["\u5149\u8DEF", "lightbeam", "\u521B\u4F5C\u4E0E\u9605\u8BFB", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h18M7 5l13 7L7 19M3 5h4M3 19h4M11 2c-4 4-4 16 0 20 4-4 4-16 0-20Z"/></svg>'], "F01": ["\u73AF\u7ED5\u89C6\u89D2", "orbit", "\u89C6\u53E3\u5BFC\u822A", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="orbit \u73AF\u7ED5\u89C6\u89D2" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M6.4 12a5.6 5.6 0 1 0 11.2 0a5.6 5.6 0 1 0 -11.2 0Z" fill="none" stroke="currentColor"/><path d="M5.5 12.1C-.7 18 2.9 21 11.6 16.2c9-5 13.7-12.7 5.6-10.1m1.3-3-2.9 3.3 3.9 1.1" fill="none" stroke="currentColor"/></g></svg>'], "F02": ["\u5E73\u79FB\u89C6\u56FE", "pan-view", "\u89C6\u53E3\u5BFC\u822A", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="pan-view \u5E73\u79FB\u89C6\u56FE" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 12V6.5a1.6 1.6 0 0 1 3.2 0V3.9a1.65 1.65 0 0 1 3.3 0v2a1.6 1.6 0 0 1 3.2 0v2.6a1.6 1.6 0 0 1 3.2 0v6.3q0 4-3 6.1H9.7Q7 20 3.1 13.3c-1.6-2.9.9-4.3 2.8-2.5L7.5 12Z" fill="none" stroke="currentColor"/><path d="M10.7 6v4M14 5.5v4.4M17.2 8v3" fill="none" stroke="currentColor"/></g></svg>'], "F03": ["\u63A8\u62C9\u89C6\u89D2", "dolly", "\u89C6\u53E3\u5BFC\u822A", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="dolly \u63A8\u62C9\u89C6\u89D2" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M2.8000000000000007 10.4a7.6 7.6 0 1 0 15.2 0a7.6 7.6 0 1 0 -15.2 0ZM16 16l5.3 5.3" fill="none" stroke="currentColor"/><path d="M7.1 13.6l6.5-6.5m-3.1 0h3.1v3.1m-3.4 3.4H7.1v-3.1" fill="none" stroke="currentColor"/></g></svg>'], "F04": ["\u663E\u793A\u5168\u90E8", "frame-all", "\u89C6\u53E3\u5BFC\u822A", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="frame-all \u663E\u793A\u5168\u90E8" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8V5q0-2 2-2h3m8 0h3q2 0 2 2v3m0 8v3q0 2-2 2h-3m-8 0H5q-2 0-2-2v-3" fill="none" stroke="currentColor"/><path d="M7.800000000000001 7h4q1.1 0 1.1 1.1v4.1q0 1.1 -1.1 1.1h-4q-1.1 0 -1.1 -1.1v-4.1q0 -1.1 1.1 -1.1Z" fill="none" stroke="currentColor"/><path d="M12.5 11.3h3.7q1.1 0 1.1 1.1v3.7q0 1.1 -1.1 1.1h-3.7q-1.1 0 -1.1 -1.1v-3.7q0 -1.1 1.1 -1.1Z" fill="none" stroke="currentColor"/></g></svg>'], "F05": ["\u805A\u7126\u5BF9\u8C61", "frame-object", "\u89C6\u53E3\u5BFC\u822A", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="frame-object \u805A\u7126\u5BF9\u8C61" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8V5q0-2 2-2h3m8 0h3q2 0 2 2v3m0 8v3q0 2-2 2h-3m-8 0H5q-2 0-2-2v-3" fill="none" stroke="currentColor"/><path d="M7 12a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z" fill="none" stroke="currentColor"/><path d="M10.45 12a1.55 1.55 0 1 0 3.1 0a1.55 1.55 0 1 0 -3.1 0Z" fill="currentColor" stroke="none"/></g></svg>'], "F06": ["\u6B63\u4EA4\u89C6\u56FE", "orthographic", "\u89C6\u53E3\u5BFC\u822A", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="orthographic \u6B63\u4EA4\u89C6\u56FE" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M5.4 7.6h9.7q1.4 0 1.4 1.4v9.7q0 1.4 -1.4 1.4h-9.7q-1.4 0 -1.4 -1.4v-9.7q0 -1.4 1.4 -1.4Z" fill="none" stroke="currentColor"/><path d="M4.6 8 9 3.7h10.2q1.2 0 1.2 1.2V16l-4.2 3.8M16 8l4-4" fill="none" stroke="currentColor"/></g></svg>'], "F07": ["\u900F\u89C6\u89C6\u56FE", "perspective", "\u89C6\u53E3\u5BFC\u822A", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="perspective \u900F\u89C6\u89C6\u56FE" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 4 20.5 8v8l-17 4ZM12 6v12" fill="none" stroke="currentColor"/><path d="M3.5 12h17M16.8 7.4v9.2" fill="none" stroke="currentColor"/></g></svg>'], "F08": ["\u56DB\u89C6\u56FE", "four-views", "\u89C6\u53E3\u5BFC\u822A", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="four-views \u56DB\u89C6\u56FE" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M4.4 3h4.3q1.4 0 1.4 1.4v4.3q0 1.4 -1.4 1.4h-4.3q-1.4 0 -1.4 -1.4v-4.3q0 -1.4 1.4 -1.4Z" fill="none" stroke="currentColor"/><path d="M4.4 13.9h4.3q1.4 0 1.4 1.4v4.3q0 1.4 -1.4 1.4h-4.3q-1.4 0 -1.4 -1.4v-4.3q0 -1.4 1.4 -1.4Z" fill="none" stroke="currentColor"/><path d="M15.3 13.9h4.3q1.4 0 1.4 1.4v4.3q0 1.4 -1.4 1.4h-4.3q-1.4 0 -1.4 -1.4v-4.3q0 -1.4 1.4 -1.4Z" fill="none" stroke="currentColor"/><path d="M15.3 3h4.3q1.4 0 1.4 1.4v4.3q0 1.4 -1.4 1.4h-4.3q-1.4 0 -1.4 -1.4v-4.3q0 -1.4 1.4 -1.4Z" fill="none" stroke="currentColor"/><path d="M15.3 3h4.3q1.4 0 1.4 1.4v4.3q0 1.4 -1.4 1.4h-4.3q-1.4 0 -1.4 -1.4v-4.3q0 -1.4 1.4 -1.4Z" fill="currentColor" stroke="none" opacity=".18"/></g></svg>'], "F09": ["\u8F74\u5411\u79FB\u52A8", "translate-axis", "\u53D8\u6362\u4E0E\u5438\u9644", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="translate-axis \u8F74\u5411\u79FB\u52A8" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M12 13.5 3 19m.7-4.2L3 19l4.3.9M12 13.5l9 5.5m-.7-4.2L21 19l-4.3.9" fill="none" stroke="currentColor"/><path d="M12 13.5V2.5M9 5.7l3-3.2 3 3.2" fill="none" stroke="currentColor"/></g></svg>'], "F10": ["\u65CB\u8F6C\u5BF9\u8C61", "rotate-object", "\u53D8\u6362\u4E0E\u5438\u9644", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="rotate-object \u65CB\u8F6C\u5BF9\u8C61" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M5.4 5.6a9.3 9.3 0 1 1-2.3 9.5M5.5 2.1v4.2h4.2" fill="none" stroke="currentColor"/><path d="M7.2 12.3 12 7.5l4.8 4.8L12 17Z" fill="none" stroke="currentColor"/></g></svg>'], "F11": ["\u7B49\u6BD4\u7F29\u653E", "scale-uniform", "\u53D8\u6362\u4E0E\u5438\u9644", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="scale-uniform \u7B49\u6BD4\u7F29\u653E" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M4.699999999999999 12.3h5.6000000000000005q1.4 0 1.4 1.4v5.6000000000000005q0 1.4 -1.4 1.4h-5.6000000000000005q-1.4 0 -1.4 -1.4v-5.6000000000000005q0 -1.4 1.4 -1.4ZM3.3 8V4.7q0-1.4 1.5-1.4h3.5M15.5 20.7h3.7q1.5 0 1.5-1.5v-3.5" fill="none" stroke="currentColor"/><path d="M11.9 12.1l8.6-8.6M14.5 3.4h6.1v6.1" fill="none" stroke="currentColor"/></g></svg>'], "F12": ["\u7F16\u8F91\u67A2\u8F74", "pivot-origin", "\u53D8\u6362\u4E0E\u5438\u9644", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="pivot-origin \u7F16\u8F91\u67A2\u8F74" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M4.9 12a7.1 7.1 0 1 0 14.2 0a7.1 7.1 0 1 0 -14.2 0ZM2 12h4.7M17.3 12H22M12 2v4.7M12 17.3V22" fill="none" stroke="currentColor"/><path d="M9.6 12a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0Z" fill="currentColor" stroke="none"/></g></svg>'], "F13": ["\u5C40\u90E8\u5750\u6807", "space-local", "\u53D8\u6362\u4E0E\u5438\u9644", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="space-local \u5C40\u90E8\u5750\u6807" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11.7 10 8l7.1 3.7V19L10 22l-7-3ZM3 11.7l7 3.7 7.1-3.7M10 15.4V22" fill="none" stroke="currentColor"/><path d="M16.7 8 21 5.8M18 3.8l3 2-.3 3.4M10 7.7V2M7.6 4.5 10 2l2.4 2.5" fill="none" stroke="currentColor"/></g></svg>'], "F14": ["\u4E16\u754C\u5750\u6807", "space-world", "\u53D8\u6362\u4E0E\u5438\u9644", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="space-world \u4E16\u754C\u5750\u6807" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0ZM3 12h18" fill="none" stroke="currentColor"/><path d="M12 3C5.9 7.5 5.9 16.5 12 21 18.1 16.5 18.1 7.5 12 3Z" fill="none" stroke="currentColor"/></g></svg>'], "F15": ["\u9876\u70B9\u5438\u9644", "snap-vertex", "\u53D8\u6362\u4E0E\u5438\u9644", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="snap-vertex \u9876\u70B9\u5438\u9644" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M4.2 4.3v7.4a6.7 6.7 0 0 0 13.4 0V4.3H13v7.3a2.1 2.1 0 0 1-4.2 0V4.3ZM4.3 8h4.3M13 8h4.5" fill="none" stroke="currentColor"/><path d="M17.5 19.7a2.1 2.1 0 1 0 4.2 0a2.1 2.1 0 1 0 -4.2 0Z" fill="currentColor" stroke="none"/></g></svg>'], "F16": ["\u7F51\u683C\u5438\u9644", "snap-grid", "\u53D8\u6362\u4E0E\u5438\u9644", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="snap-grid \u7F51\u683C\u5438\u9644" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7.5h17.6M3 16.5h7.6M7.5 3v17.8M16.5 3v7.6" fill="none" stroke="currentColor"/><path d="M13 16.5a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0Z" fill="none" stroke="currentColor"/><path d="M16.5 11.7V13m0 7v1.4m-4.8-4.9H13m7 0h1.4" fill="none" stroke="currentColor"/></g></svg>'], "F17": ["\u65B0\u5EFA\u5BF9\u8C61", "new-entity", "\u573A\u666F\u4E0E\u5BF9\u8C61", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="new-entity \u65B0\u5EFA\u5BF9\u8C61" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6.6 10 3l7 3.6v7.8L10 18l-7-3.6ZM3 6.6l7 3.8 7-3.8M10 10.4V18" fill="none" stroke="currentColor"/><path d="M15.7 18.7h6M18.7 15.7v6" fill="none" stroke="currentColor"/></g></svg>'], "F18": ["\u5BF9\u8C61\u7F16\u7EC4", "group-objects", "\u573A\u666F\u4E0E\u5BF9\u8C61", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="group-objects \u5BF9\u8C61\u7F16\u7EC4" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8V5q0-2 2-2h3m8 0h3q2 0 2 2v3m0 8v3q0 2-2 2h-3m-8 0H5q-2 0-2-2v-3" fill="none" stroke="currentColor"/><path d="M7.7 8.5h2.0999999999999996q1 0 1 1v5q0 1 -1 1h-2.0999999999999996q-1 0 -1 -1v-5q0 -1 1 -1Z" fill="none" stroke="currentColor"/><path d="M14.2 8.5h2.0999999999999996q1 0 1 1v5q0 1 -1 1h-2.0999999999999996q-1 0 -1 -1v-5q0 -1 1 -1Z" fill="none" stroke="currentColor"/></g></svg>'], "F19": ["\u8BBE\u4E3A\u7236\u7EA7", "set-parent", "\u573A\u666F\u4E0E\u5BF9\u8C61", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="set-parent \u8BBE\u4E3A\u7236\u7EA7" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M4.4 14.6h4.2q1.4 0 1.4 1.4v3.3q0 1.4 -1.4 1.4h-4.2q-1.4 0 -1.4 -1.4v-3.3q0 -1.4 1.4 -1.4Z" fill="none" stroke="currentColor"/><path d="M15.4 3h4.2q1.4 0 1.4 1.4v3.3q0 1.4 -1.4 1.4h-4.2q-1.4 0 -1.4 -1.4v-3.3q0 -1.4 1.4 -1.4Z" fill="none" stroke="currentColor"/><path d="M6.5 11V6.1h4.2M9 3.9 11.3 6 9 8.5" fill="none" stroke="currentColor"/></g></svg>'], "F20": ["\u89E3\u9664\u7236\u7EA7", "unlink-parent", "\u573A\u666F\u4E0E\u5BF9\u8C61", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="unlink-parent \u89E3\u9664\u7236\u7EA7" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M9.6 6.2l1.7-1.7a5.75 5.75 0 0 1 8.2 8.1l-2 2M14.2 17.6l-1.6 1.7a5.75 5.75 0 0 1-8.2-8l2-2.1" fill="none" stroke="currentColor"/><path d="M5 2.5l1.5 3M2.5 5l3 1.5m13 12 1.5 3m-2.5-4 3.7 1.7M9 15l6-6" fill="none" stroke="currentColor"/></g></svg>'], "F21": ["\u9884\u5236\u4EF6\u5B9E\u4F8B", "prefab-instance", "\u573A\u666F\u4E0E\u5BF9\u8C61", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="prefab-instance \u9884\u5236\u4EF6\u5B9E\u4F8B" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3.3 7.2 12 2.5l8.7 4.7v9.6L12 21.5l-8.7-4.7ZM3.3 7.2 12 12l8.7-4.8M12 12v9.5" fill="none" stroke="currentColor"/><path d="M8 5.1l8.5 4.5V14l-4.3 2.4" fill="none" stroke="currentColor"/></g></svg>'], "F22": ["\u5E94\u7528\u8986\u76D6", "apply-prefab", "\u573A\u666F\u4E0E\u5BF9\u8C61", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="apply-prefab \u5E94\u7528\u8986\u76D6" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6.6 10 3l7 3.6v7.8L10 18l-7-3.6ZM3 6.6l7 3.8 7-3.8M10 10.4V18" fill="none" stroke="currentColor"/><path d="M14.6 18.7l2.2 2.2 4.8-5.5" fill="none" stroke="currentColor"/></g></svg>'], "F23": ["\u8FD8\u539F\u9884\u5236\u4EF6", "revert-prefab", "\u573A\u666F\u4E0E\u5BF9\u8C61", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="revert-prefab \u8FD8\u539F\u9884\u5236\u4EF6" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8l6-3.5L15 8v7l-6 3.5L3 15ZM3 8l6 3.5L15 8M9 11.5v7" fill="none" stroke="currentColor"/><path d="M18.3 10.2Q25 16.9 15 20.4M15 17v3.5h3.6" fill="none" stroke="currentColor"/></g></svg>'], "F24": ["\u9694\u79BB\u67E5\u770B", "isolate", "\u573A\u666F\u4E0E\u5BF9\u8C61", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="isolate \u9694\u79BB\u67E5\u770B" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12Q6 5 12 5t10 7q-4 7-10 7T2 12Z" fill="none" stroke="currentColor"/><path d="M8.4 12 12 8.2l3.6 3.8-3.6 3.8Z" fill="none" stroke="currentColor"/></g></svg>'], "F25": ["\u9876\u70B9\u6A21\u5F0F", "vertex", "\u7F51\u683C\u7F16\u8F91", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="vertex \u9876\u70B9\u6A21\u5F0F" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3.7 6.7 12 3l8.3 3.7v10.1L12 21l-8.3-4.2ZM3.7 6.7 12 11l8.3-4.3M12 11v10" fill="none" stroke="currentColor"/><path d="M9.5 11a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0ZM1.8000000000000003 6.7a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0ZM18.400000000000002 6.7a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0Z" fill="currentColor" stroke="none"/></g></svg>'], "F26": ["\u8FB9\u7EBF\u6A21\u5F0F", "edge", "\u7F51\u683C\u7F16\u8F91", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="edge \u8FB9\u7EBF\u6A21\u5F0F" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3.7 6.7 12 3l8.3 3.7v10.1L12 21l-8.3-4.2ZM12 11v10" fill="none" stroke="currentColor"/><path d="M3.7 6.7 12 11l8.3-4.3" fill="none" stroke="currentColor"/><path d="M3.3 5.3 12 9.6l8.7-4.3v2.6L12 12.5 3.3 7.9Z" fill="currentColor" stroke="none"/></g></svg>'], "F27": ["\u9762\u6A21\u5F0F", "face", "\u7F51\u683C\u7F16\u8F91", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="face \u9762\u6A21\u5F0F" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3.7 6.7 12 3l8.3 3.7v10.1L12 21l-8.3-4.2ZM12 11v10" fill="none" stroke="currentColor"/><path d="M3.7 6.7 12 11l8.3-4.3" fill="none" stroke="currentColor"/><path d="M3.7 6.7 12 3l8.3 3.7L12 11Z" fill="currentColor" stroke="none"/></g></svg>'], "F28": ["\u7EBF\u6846\u6A21\u5F0F", "wireframe", "\u7F51\u683C\u7F16\u8F91", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="wireframe \u7EBF\u6846\u6A21\u5F0F" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3.3 7.2 12 2.5l8.7 4.7v9.6L12 21.5l-8.7-4.7ZM3.3 7.2 12 12l8.7-4.8M12 12v9.5" fill="none" stroke="currentColor"/><path d="M3.4 16.9 12 12l8.6 4.9M12 3v9M3.4 7.4 12 21l8.5-13.5" fill="none" stroke="currentColor"/></g></svg>'], "F29": ["\u6324\u51FA\u9762", "extrude", "\u7F51\u683C\u7F16\u8F91", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="extrude \u6324\u51FA\u9762" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 13.5 12 9l9.5 4.5L12 18Zm0 0v4L12 22l9.5-4.5v-4M12 18v4" fill="none" stroke="currentColor"/><path d="M12 13V2M8.5 5.5 12 2l3.5 3.5" fill="none" stroke="currentColor"/></g></svg>'], "F30": ["\u5012\u89D2", "bevel", "\u7F51\u683C\u7F16\u8F91", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="bevel \u5012\u89D2" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 19V5.1q0-1.5 1.5-1.5H13M20.5 11v8q0 1.5-1.5 1.5H5q-1.5 0-1.5-1.5" fill="none" stroke="currentColor"/><path d="M13 3.6l7.5 7.5M8 3.6l12.5 12.5" fill="none" stroke="currentColor"/><path d="M8 3.6h5l7.5 7.5v5Z" fill="currentColor" stroke="none" opacity=".18"/></g></svg>'], "F31": ["\u73AF\u5207", "loop-cut", "\u7F51\u683C\u7F16\u8F91", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="loop-cut \u73AF\u5207" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7 12 3l9 4v10l-9 4-9-4ZM3 7l9 4 9-4M12 11v10" fill="none" stroke="currentColor"/><path d="M3 12l9 4 9-4-9-4Z" fill="none" stroke="currentColor"/></g></svg>'], "F32": ["\u663E\u793A\u6CD5\u7EBF", "normals", "\u7F51\u683C\u7F16\u8F91", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="normals \u663E\u793A\u6CD5\u7EBF" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M8.7 10 2 14l10 6 10-6-6.7-4M6.5 11.5l10 5" fill="none" stroke="currentColor"/><path d="M12 14V2.5M9 5.4l3-3 3 3" fill="none" stroke="currentColor"/></g></svg>'], "F33": ["\u5E73\u884C\u5149", "directional", "\u706F\u5149\u4E0E\u76F8\u673A", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="directional \u5E73\u884C\u5149" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5h18M5 8h14" fill="none" stroke="currentColor"/><path d="M7 11 3 20m-1-3.3L3 20l3.4-1.1M13 11l-4 9m-1-3.3L9 20l3.4-1.1M19 11l-4 9m-1-3.3L15 20l3.4-1.1" fill="none" stroke="currentColor"/></g></svg>'], "F34": ["\u70B9\u5149\u6E90", "point-light", "\u706F\u5149\u4E0E\u76F8\u673A", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="point-light \u70B9\u5149\u6E90" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M7.2 12a4.8 4.8 0 1 0 9.6 0a4.8 4.8 0 1 0 -9.6 0Z" fill="none" stroke="currentColor"/><path d="M12 2v2.6M12 19.4V22M2 12h2.6M19.4 12H22M5 5l1.9 1.9M17.1 17.1 19 19M5 19l1.9-1.9M17.1 6.9 19 5" fill="none" stroke="currentColor"/></g></svg>'], "F35": ["\u805A\u5149\u706F", "spot", "\u706F\u5149\u4E0E\u76F8\u673A", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="spot \u805A\u5149\u706F" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8l5-5 5 3-7 7ZM5.8 13.2l7.4-7.4" fill="none" stroke="currentColor"/><path d="M9.2 14.8 15 21m-.4-11.7L21 15m-9.1-3.1 6.4 6.4" fill="none" stroke="currentColor"/></g></svg>'], "F36": ["\u9762\u5149\u6E90", "area", "\u706F\u5149\u4E0E\u76F8\u673A", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="area \u9762\u5149\u6E90" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5h18l-3.5 7H6.5ZM3 5V3m18 2V3" fill="none" stroke="currentColor"/><path d="M7 15l-1.5 5.5M12 15v5.5M17 15l1.5 5.5" fill="none" stroke="currentColor"/></g></svg>'], "F37": ["\u573A\u666F\u76F8\u673A", "scene-camera", "\u706F\u5149\u4E0E\u76F8\u673A", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="scene-camera \u573A\u666F\u76F8\u673A" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M4.8 6h7.6q2.3 0 2.3 2.3v7.4q0 2.3 -2.3 2.3h-7.6q-2.3 0 -2.3 -2.3v-7.4q0 -2.3 2.3 -2.3Z" fill="none" stroke="currentColor"/><path d="M14.7 10 21 6.7v10.6L14.7 14Z" fill="none" stroke="currentColor"/><path d="M6.2 9.8h4.5" fill="none" stroke="currentColor"/></g></svg>'], "F38": ["\u6295\u5C04\u9634\u5F71", "cast-shadow", "\u706F\u5149\u4E0E\u76F8\u673A", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="cast-shadow \u6295\u5C04\u9634\u5F71" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M10 4a8.5 8.5 0 1 0 9.3 9.4M10 4v9.4h9.3" fill="none" stroke="currentColor"/><path d="M13.3 3.1a8.2 8.2 0 0 1 7.6 7.1h-7.6Z" fill="none" stroke="currentColor"/><path d="M13.3 3.1a8.2 8.2 0 0 1 7.6 7.1h-7.6Z" fill="currentColor" stroke="none" opacity=".18"/></g></svg>'], "F39": ["\u5929\u7A7A\u76D2", "skybox", "\u706F\u5149\u4E0E\u76F8\u673A", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="skybox \u5929\u7A7A\u76D2" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 15V6q9-5 18 0v9Q12 10.5 3 15ZM3 15v3.5q9 4 18 0V15" fill="none" stroke="currentColor"/><path d="M14.25 8.3a1.65 1.65 0 1 0 3.3 0a1.65 1.65 0 1 0 -3.3 0Z" fill="none" stroke="currentColor"/><path d="M4.7 13.6 9 8.8l4 3.9" fill="none" stroke="currentColor"/></g></svg>'], "F40": ["\u70D8\u7119\u5149\u7167", "bake-light", "\u706F\u5149\u4E0E\u76F8\u673A", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="bake-light \u70D8\u7119\u5149\u7167" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 13 12 17.5 21 13v4.4L12 22l-9-4.6Zm0 0 3.1-1.7M21 13l-3.1-1.7" fill="none" stroke="currentColor"/><path d="M8.8 8a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0 -6.4 0Z" fill="none" stroke="currentColor"/><path d="M12 2v1m-6.3 5H4.5m15 0h-1.2M7.8 3.8l-.9-.9m9.3.9.9-.9" fill="none" stroke="currentColor"/></g></svg>'], "F41": ["\u7740\u8272\u5668", "shader", "\u6750\u8D28\u4E0E\u7269\u7406", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="shader \u7740\u8272\u5668" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M2.6999999999999993 12a9.3 9.3 0 1 0 18.6 0a9.3 9.3 0 1 0 -18.6 0Z" fill="none" stroke="currentColor"/><path d="M4 16Q14 18 19.8 7.3" fill="none" stroke="currentColor"/><path d="M6.6 10.1a5.9 5.9 0 0 1 4.3-3.8" fill="none" stroke="currentColor"/></g></svg>'], "F42": ["\u7EB9\u7406\u8D34\u56FE", "texture-map", "\u6750\u8D28\u4E0E\u7269\u7406", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="texture-map \u7EB9\u7406\u8D34\u56FE" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12q3 0 3 3v12q0 3 -3 3h-12q-3 0 -3 -3v-12q0 -3 3 -3Z" fill="none" stroke="currentColor"/><path d="M4 4h5v5H4Zm11 0h5v5h-5ZM9 9h6v6H9Zm-5 6h5v5H4Zm11 0h5v5h-5Z" fill="currentColor" stroke="none"/></g></svg>'], "F43": ["\u91D1\u5C5E\u5EA6", "metallic", "\u6750\u8D28\u4E0E\u7269\u7406", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="metallic \u91D1\u5C5E\u5EA6" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M9.3 3.2A9.1 9.1 0 1 0 21 12M6.2 17.5l7.5-7.5M10.7 20.9l9-9" fill="none" stroke="currentColor"/><path d="M16.6 1.6000000000000005q0 4.6 4.6 4.6q-4.6 0 -4.6 4.6q0 -4.6 -4.6 -4.6q4.6 0 4.6 -4.6Z" fill="none" stroke="currentColor"/></g></svg>'], "F44": ["\u7C97\u7CD9\u5EA6", "roughness", "\u6750\u8D28\u4E0E\u7269\u7406", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="roughness \u7C97\u7CD9\u5EA6" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M2.6999999999999993 12a9.3 9.3 0 1 0 18.6 0a9.3 9.3 0 1 0 -18.6 0Z" fill="none" stroke="currentColor"/><path d="M6 10a1 1 0 1 0 2 0a1 1 0 1 0 -2 0ZM11 10a1 1 0 1 0 2 0a1 1 0 1 0 -2 0ZM16 10a1 1 0 1 0 2 0a1 1 0 1 0 -2 0ZM8.3 14a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0ZM13.3 14a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0ZM6.5 17a1 1 0 1 0 2 0a1 1 0 1 0 -2 0ZM11 18.1a1 1 0 1 0 2 0a1 1 0 1 0 -2 0ZM15.5 17a1 1 0 1 0 2 0a1 1 0 1 0 -2 0ZM8.84 6.5a0.76 0.76 0 1 0 1.52 0a0.76 0.76 0 1 0 -1.52 0ZM13.64 6.5a0.76 0.76 0 1 0 1.52 0a0.76 0.76 0 1 0 -1.52 0Z" fill="currentColor" stroke="none"/></g></svg>'], "F45": ["\u521A\u4F53", "rigid-body", "\u6750\u8D28\u4E0E\u7269\u7406", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="rigid-body \u521A\u4F53" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8l5.5-3 5.4 3v6l-5.4 3L4 14Zm0 0 5.5 3L15 8M9.5 11v6M2.5 21H21" fill="none" stroke="currentColor"/><path d="M19.2 3v13m-2.3-2.4 2.3 2.7 2.3-2.7" fill="none" stroke="currentColor"/></g></svg>'], "F46": ["\u76D2\u78B0\u649E\u4F53", "box-collider", "\u6750\u8D28\u4E0E\u7269\u7406", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="box-collider \u76D2\u78B0\u649E\u4F53" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8.9 12 5.7l6 3.2v6.3l-6 3.1-6-3.1ZM6 9l6 3 6-3M12 12v6" fill="none" stroke="currentColor"/><path d="M3 7V5q0-2 2-2h3m8 0h3q2 0 2 2v3m0 8v3q0 2-2 2h-3m-8 0H5q-2 0-2-2v-3" fill="none" stroke="currentColor"/></g></svg>'], "F47": ["\u7403\u78B0\u649E\u4F53", "sphere-collider", "\u6750\u8D28\u4E0E\u7269\u7406", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="sphere-collider \u7403\u78B0\u649E\u4F53" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0Z" fill="none" stroke="currentColor"/><path d="M3 8V5q0-2 2-2h3m8 0h3q2 0 2 2v3m0 8v3q0 2-2 2h-3m-8 0H5q-2 0-2-2v-3" fill="none" stroke="currentColor"/><path d="M6 12q6 4 12 0" fill="none" stroke="currentColor"/></g></svg>'], "F48": ["\u89E6\u53D1\u533A", "trigger-zone", "\u6750\u8D28\u4E0E\u7269\u7406", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="trigger-zone \u89E6\u53D1\u533A" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M6.4 3h11.2q3.4 0 3.4 3.4v11.2q0 3.4 -3.4 3.4h-11.2q-3.4 0 -3.4 -3.4v-11.2q0 -3.4 3.4 -3.4Z" fill="none" stroke="currentColor" stroke-dasharray="2.45 2.8"/><path d="M13 4.8 7.6 13h3.7l-.8 6.1 6-9h-4.1Z" fill="currentColor" stroke="none"/></g></svg>'], "F49": ["\u9AA8\u9ABC\u7ED1\u5B9A", "skeleton", "\u52A8\u753B\u4E0E\u811A\u672C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="skeleton \u9AA8\u9ABC\u7ED1\u5B9A" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3.3999999999999995 18a2.7 2.7 0 1 0 5.4 0a2.7 2.7 0 1 0 -5.4 0Z" fill="none" stroke="currentColor"/><path d="M15.5 5.8a2.7 2.7 0 1 0 5.4 0a2.7 2.7 0 1 0 -5.4 0Z" fill="none" stroke="currentColor"/><path d="M5.7 15.3l3.1-6.5 6.7-2.9M8.8 18.2l6.4-3 3-6.7M8.8 8.8l6.4 6.4" fill="none" stroke="currentColor"/></g></svg>'], "F50": ["\u63D2\u5165\u5173\u952E\u5E27", "keyframe-add", "\u52A8\u753B\u4E0E\u811A\u672C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="keyframe-add \u63D2\u5165\u5173\u952E\u5E27" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M11 2.8 2.6 11l8.4 8.3 8.3-8.3Z" fill="none" stroke="currentColor"/><path d="M7.5 11h7M11 7.5v7" fill="none" stroke="currentColor"/></g></svg>'], "F51": ["\u66F2\u7EBF\u7F16\u8F91", "curve-editor", "\u52A8\u753B\u4E0E\u811A\u672C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="curve-editor \u66F2\u7EBF\u7F16\u8F91" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18M4 17c10 0 6-11 16-11" fill="none" stroke="currentColor"/><path d="M10.1 12.1a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0Z" fill="none" stroke="currentColor"/><path d="M4.5 6.1a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM17.2 17.4a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0Z" fill="currentColor" stroke="none"/><path d="M6 6.1l4.5 4.5M13 13.1l5.7 4.3" fill="none" stroke="currentColor"/></g></svg>'], "F52": ["\u65F6\u95F4\u8F74", "timeline", "\u52A8\u753B\u4E0E\u811A\u672C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="timeline \u65F6\u95F4\u8F74" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5.5h6.6m5 0H21M3 10h12m3.5 0H21M3 15h5m7 0h6M3 20h6.5m6.5 0h5" fill="none" stroke="currentColor"/><path d="M12 7v14M9.3 2.7h5.4L12 7Z" fill="none" stroke="currentColor"/></g></svg>'], "F53": ["\u72B6\u6001\u673A", "state-machine", "\u52A8\u753B\u4E0E\u811A\u672C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="state-machine \u72B6\u6001\u673A" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 4h5q1.5 0 1.5 1.5v3q0 1.5 -1.5 1.5h-5q-1.5 0 -1.5 -1.5v-3q0 -1.5 1.5 -1.5Z" fill="none" stroke="currentColor"/><path d="M14.5 14h5q1.5 0 1.5 1.5v3q0 1.5 -1.5 1.5h-5q-1.5 0 -1.5 -1.5v-3q0 -1.5 1.5 -1.5Z" fill="none" stroke="currentColor"/><path d="M14 6.8h4v4M16 9l2 2 2-2M10.2 17.3H6v-4m-2 2.1 2-2.2 2 2.2" fill="none" stroke="currentColor"/></g></svg>'], "F54": ["\u6302\u8F7D\u811A\u672C", "script-attach", "\u52A8\u753B\u4E0E\u811A\u672C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="script-attach \u6302\u8F7D\u811A\u672C" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.7H6q-2 0-2-2V5q0-2 2-2h8l5 5v4m-5-9v5h5M9.4 10l-2.2 2.2 2.2 2.2M12.5 10l2.2 2.2-2.2 2.2" fill="none" stroke="currentColor"/><path d="M15.399999999999999 18.4h6M18.4 15.399999999999999v6" fill="none" stroke="currentColor"/></g></svg>'], "F55": ["\u4EE3\u7801\u5DEE\u5F02", "script-diff", "\u52A8\u753B\u4E0E\u811A\u672C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="script-diff \u4EE3\u7801\u5DEE\u5F02" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M8 5H4.8Q3 5 3 7v10q0 2 1.8 2H8m8-14h3q2 0 2 2v10q0 2-2 2h-3" fill="none" stroke="currentColor"/><path d="M5.6 12h3.6M14.9 12h3.9m-2-2v4" fill="none" stroke="currentColor"/></g></svg>'], "F56": ["\u65AD\u70B9", "breakpoint", "\u52A8\u753B\u4E0E\u811A\u672C", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="breakpoint \u65AD\u70B9" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 4H21M11.5 9h6M11.5 14H21M11.5 19h6" fill="none" stroke="currentColor"/><path d="M2.3000000000000003 9a3.1 3.1 0 1 0 6.2 0a3.1 3.1 0 1 0 -6.2 0Z" fill="currentColor" stroke="none"/><path d="M5.4 15v5" fill="none" stroke="currentColor"/></g></svg>'], "F57": ["\u8FD0\u884C\u573A\u666F", "play-scene", "\u8C03\u8BD5\u4E0E\u6784\u5EFA", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="play-scene \u8FD0\u884C\u573A\u666F" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M5.1 4h13.8q2.6 0 2.6 2.6v10.8q0 2.6 -2.6 2.6h-13.8q-2.6 0 -2.6 -2.6v-10.8q0 -2.6 2.6 -2.6Z" fill="none" stroke="currentColor"/><path d="M9.8 7.8l6.9 4.2-6.9 4.2Z" fill="currentColor" stroke="none"/></g></svg>'], "F58": ["\u5355\u5E27\u6B65\u8FDB", "step-frame", "\u8C03\u8BD5\u4E0E\u6784\u5EFA", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="step-frame \u5355\u5E27\u6B65\u8FDB" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M4.2 5.2v13.6L14.5 12Z" fill="none" stroke="currentColor"/><path d="M18 5v14" fill="none" stroke="currentColor"/></g></svg>'], "F59": ["\u505C\u6B62\u8FD0\u884C", "stop-scene", "\u8C03\u8BD5\u4E0E\u6784\u5EFA", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="stop-scene \u505C\u6B62\u8FD0\u884C" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M5.1 4h13.8q2.6 0 2.6 2.6v10.8q0 2.6 -2.6 2.6h-13.8q-2.6 0 -2.6 -2.6v-10.8q0 -2.6 2.6 -2.6Z" fill="none" stroke="currentColor"/><path d="M9.8 8.3h4.4q1.5 0 1.5 1.5v4.4q0 1.5 -1.5 1.5h-4.4q-1.5 0 -1.5 -1.5v-4.4q0 -1.5 1.5 -1.5Z" fill="currentColor" stroke="none"/></g></svg>'], "F60": ["\u8FD0\u884C\u65E5\u5FD7", "console-log", "\u8C03\u8BD5\u4E0E\u6784\u5EFA", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="console-log \u8FD0\u884C\u65E5\u5FD7" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M5.1 3.5h13.8q2.6 0 2.6 2.6v11.8q0 2.6 -2.6 2.6h-13.8q-2.6 0 -2.6 -2.6v-11.8q0 -2.6 2.6 -2.6ZM12 15.8h5.1" fill="none" stroke="currentColor"/><path d="M6.5 8.1l3.6 3.8-3.6 3.8" fill="none" stroke="currentColor"/></g></svg>'], "F61": ["\u6027\u80FD\u5206\u6790", "profiler", "\u8C03\u8BD5\u4E0E\u6784\u5EFA", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="profiler \u6027\u80FD\u5206\u6790" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M4.3 18.7a9.4 9.4 0 1 1 15.4 0M3 13h2.3M12 4v2.1M5.6 6.9 7 8.3M19 13h2" fill="none" stroke="currentColor"/><path d="M10.1 14a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0Z" fill="none" stroke="currentColor"/><path d="M13.4 12.6 18 7.8" fill="none" stroke="currentColor"/></g></svg>'], "F62": ["\u8FD0\u884C\u6D4B\u8BD5", "test-suite", "\u8C03\u8BD5\u4E0E\u6784\u5EFA", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="test-suite \u8FD0\u884C\u6D4B\u8BD5" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3h8m-6 0v6L4.1 18.2Q2.7 21 6 21h12q3.2 0 1.8-2.8L14 9V3" fill="none" stroke="currentColor"/><path d="M9.1 15.8l2 2.1 3.9-4.4" fill="none" stroke="currentColor"/></g></svg>'], "F63": ["\u6784\u5EFA\u76EE\u6807", "build-target", "\u8C03\u8BD5\u4E0E\u6784\u5EFA", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="build-target \u6784\u5EFA\u76EE\u6807" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8v8.6q0 1.9-2 1.9h-8m5 0v3m-3 0h6" fill="none" stroke="currentColor"/><path d="M2.5 17.5 10 10m-5.6-4.6L7.2 2.6h5L18 8.4l-4.2 4.2L7 5.5Z" fill="none" stroke="currentColor"/></g></svg>'], "F64": ["\u53D1\u5E03\u7248\u672C", "deploy", "\u8C03\u8BD5\u4E0E\u6784\u5EFA", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="deploy \u53D1\u5E03\u7248\u672C" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v5q0 2 2 2h12q2 0 2-2v-5M8 16h8" fill="none" stroke="currentColor"/><path d="M12 13V2.5m-4 4L12 2.4l4 4.1" fill="none" stroke="currentColor"/></g></svg>'], "I01": ["\u521B\u4F5C\u63CF\u8FF0", "prompt", "\u521B\u4F5C\u7F16\u6392", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="prompt \u521B\u4F5C\u63CF\u8FF0" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4H5q-2 0-2 2v10q0 2 2 2h2v3l5-3h7q2 0 2-2v-5M7 9h4M7 13h8" fill="none" stroke="currentColor"/><path d="M18.4 2q0 3.7 3.7 3.7q-3.7 0 -3.7 3.7q0 -3.7 -3.7 -3.7q3.7 0 3.7 -3.7Z" fill="none" stroke="currentColor"/></g></svg>'], "I02": ["\u53C2\u8003\u56FE", "reference", "\u521B\u4F5C\u7F16\u6392", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="reference \u53C2\u8003\u56FE" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4H5Q3 4 3 6v12q0 2 2 2h14q2 0 2-2v-7M3.5 16.3l5-5 4.9 5L17 13l4 4" fill="none" stroke="currentColor"/><path d="M7 8.4a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0Z" fill="none" stroke="currentColor"/><path d="M15 6h7m-3-3 3 3-3 3" fill="none" stroke="currentColor"/></g></svg>'], "I03": ["\u751F\u6210\u53D8\u4F53", "variations", "\u521B\u4F5C\u7F16\u6392", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="variations \u751F\u6210\u53D8\u4F53" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M4.6 3h3.8q1.6 0 1.6 1.6v3.8q0 1.6 -1.6 1.6h-3.8q-1.6 0 -1.6 -1.6v-3.8q0 -1.6 1.6 -1.6Z" fill="none" stroke="currentColor"/><path d="M4.6 14h3.8q1.6 0 1.6 1.6v3.8q0 1.6 -1.6 1.6h-3.8q-1.6 0 -1.6 -1.6v-3.8q0 -1.6 1.6 -1.6Z" fill="none" stroke="currentColor"/><path d="M15.6 14h3.8q1.6 0 1.6 1.6v3.8q0 1.6 -1.6 1.6h-3.8q-1.6 0 -1.6 -1.6v-3.8q0 -1.6 1.6 -1.6Z" fill="none" stroke="currentColor"/><path d="M17.5 2.1000000000000005q0 4.3 4.3 4.3q-4.3 0 -4.3 4.3q0 -4.3 -4.3 -4.3q4.3 0 4.3 -4.3Z" fill="none" stroke="currentColor"/></g></svg>'], "I04": ["\u9501\u5B9A\u79CD\u5B50", "seed-lock", "\u521B\u4F5C\u7F16\u6392", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="seed-lock \u9501\u5B9A\u79CD\u5B50" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17Q0 11 7 6q3-1.9 9-2.9-.4 4.1-2 7M3 20q2-5 8-9" fill="none" stroke="currentColor"/><path d="M14.1 14.7h5.8q1.6 0 1.6 1.6v3.3q0 1.6 -1.6 1.6h-5.8q-1.6 0 -1.6 -1.6v-3.3q0 -1.6 1.6 -1.6Z" fill="none" stroke="currentColor"/><path d="M14.3 14.3v-1q0-2.7 2.7-2.7t2.7 2.7v1" fill="none" stroke="currentColor"/></g></svg>'], "I05": ["\u878D\u5408\u53C2\u8003", "blend-refs", "\u521B\u4F5C\u7F16\u6392", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="blend-refs \u878D\u5408\u53C2\u8003" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 4h8q2 0 2 2v8q0 2 -2 2h-8q-2 0 -2 -2v-8q0 -2 2 -2Z" fill="none" stroke="currentColor"/><path d="M3 13 6.8 9.7l5.8 6.3" fill="none" stroke="currentColor"/><path d="M11.5 8h8q2 0 2 2v8q0 2 -2 2h-8q-2 0 -2 -2v-8q0 -2 2 -2Z" fill="none" stroke="currentColor"/><path d="M11.5 8h8q2 0 2 2v8q0 2 -2 2h-8q-2 0 -2 -2v-8q0 -2 2 -2Z" fill="currentColor" stroke="none" opacity=".18"/></g></svg>'], "I06": ["\u521B\u4F5C\u7F16\u6392", "workflow", "\u521B\u4F5C\u7F16\u6392", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="workflow \u521B\u4F5C\u7F16\u6392" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 9h3.6q1.3 0 1.3 1.3v3.4q0 1.3 -1.3 1.3h-3.6q-1.3 0 -1.3 -1.3v-3.4q0 -1.3 1.3 -1.3Z" fill="none" stroke="currentColor"/><path d="M16.3 3h3.8000000000000003q1.3 0 1.3 1.3v3.4q0 1.3 -1.3 1.3h-3.8000000000000003q-1.3 0 -1.3 -1.3v-3.4q0 -1.3 1.3 -1.3Z" fill="none" stroke="currentColor"/><path d="M16.3 15h3.8000000000000003q1.3 0 1.3 1.3v3.4q0 1.3 -1.3 1.3h-3.8000000000000003q-1.3 0 -1.3 -1.3v-3.4q0 -1.3 1.3 -1.3Z" fill="none" stroke="currentColor"/><path d="M8.5 12h1.2q2 0 2-2V8q0-2 2-2H15M9.7 12q2 0 2 2v2q0 2 2 2H15" fill="none" stroke="currentColor"/></g></svg>'], "I07": ["\u518D\u751F\u6210", "regenerate", "\u521B\u4F5C\u7F16\u6392", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="regenerate \u518D\u751F\u6210" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3.1 10a9.2 9.2 0 1 1 1.1 6m-1-10.5v4.7h4.6" fill="none" stroke="currentColor"/><path d="M12.3 8q0 4 4 4q-4 0 -4 4q0 -4 -4 -4q4 0 4 -4Z" fill="none" stroke="currentColor"/></g></svg>'], "I08": ["\u4EFB\u52A1\u8D39\u7528", "task-cost", "\u521B\u4F5C\u7F16\u6392", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="task-cost \u4EFB\u52A1\u8D39\u7528" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M13.3 3H5.6Q4 3 4 4.6V21l3-1.8 3 1.8 2.2-1.4M7.6 7.5H15M7.6 11h3M18 7.4V4.7Q18 3 16 3H13" fill="none" stroke="currentColor"/><path d="M12.1 16.2a4.9 4.9 0 1 0 9.8 0a4.9 4.9 0 1 0 -9.8 0Z" fill="none" stroke="currentColor"/><path d="M15.4 14.5 17 16.2l1.6-1.7M17 16.2v2" fill="none" stroke="currentColor"/></g></svg>'], "I09": ["\u65B0\u5EFA\u56FE\u5C42", "new-layer", "\u56FE\u5C42\u7BA1\u7406", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="new-layer \u65B0\u5EFA\u56FE\u5C42" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M2.3 8 12 3l9.7 5-9.7 5Z" fill="none" stroke="currentColor"/><path d="M2.4 13 10 17" fill="none" stroke="currentColor"/><path d="M13.8 17.7h7.4M17.5 14v7.4" fill="none" stroke="currentColor"/></g></svg>'], "I10": ["\u56FE\u5C42\u5206\u7EC4", "layer-group", "\u56FE\u5C42\u7BA1\u7406", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="layer-group \u56FE\u5C42\u5206\u7EC4" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9V6q0-2 2-2h4l2 2h8q2 0 2 2v10q0 2-2 2H5q-2 0-2-2V9Z" fill="none" stroke="currentColor"/><path d="M6.4 11.2 12 8.6l5.6 2.6L12 14ZM6.4 14.6l5.6 2.7 5.6-2.7" fill="none" stroke="currentColor"/></g></svg>'], "I11": ["\u590D\u5236\u56FE\u5C42", "duplicate-layer", "\u56FE\u5C42\u7BA1\u7406", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="duplicate-layer \u590D\u5236\u56FE\u5C42" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M2.6 11v7.3q0 2.7 2.6 2.7H14" fill="none" stroke="currentColor"/><path d="M9.7 3h8.6q2.7 0 2.7 2.7v8.6q0 2.7 -2.7 2.7h-8.6q-2.7 0 -2.7 -2.7v-8.6q0 -2.7 2.7 -2.7Z" fill="none" stroke="currentColor"/><path d="M10 10l4-2.2 4 2.2-4 2.2Z" fill="none" stroke="currentColor"/></g></svg>'], "I12": ["\u5411\u4E0B\u5408\u5E76", "merge-down", "\u56FE\u5C42\u7BA1\u7406", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="merge-down \u5411\u4E0B\u5408\u5E76" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M6 10.5l-3.5 1.7L12 17l9.5-4.8-3.5-1.7M2.5 16.8l9.5 4.7 9.5-4.7" fill="none" stroke="currentColor"/><path d="M12 2v10.6m-3.4-3.4 3.4 3.5 3.4-3.5" fill="none" stroke="currentColor"/></g></svg>'], "I13": ["\u62FC\u5408\u56FE\u5C42", "flatten", "\u56FE\u5C42\u7BA1\u7406", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="flatten \u62FC\u5408\u56FE\u5C42" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M2.3 8 12 3l9.7 5-9.7 5Z" fill="none" stroke="currentColor"/><path d="M2.5 12l9.5 5 9.5-5" fill="none" stroke="currentColor"/><path d="M3 20.7h18" fill="none" stroke="currentColor"/></g></svg>'], "I14": ["\u526A\u8D34\u8499\u7248", "clipping-mask", "\u56FE\u5C42\u7BA1\u7406", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="clipping-mask \u526A\u8D34\u8499\u7248" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M4.9 13.5h10.600000000000001q1.4 0 1.4 1.4v4.4q0 1.4 -1.4 1.4h-10.600000000000001q-1.4 0 -1.4 -1.4v-4.4q0 -1.4 1.4 -1.4Z" fill="none" stroke="currentColor"/><path d="M14.5 3h5q1.5 0 1.5 1.5v4q0 1.5 -1.5 1.5h-5q-1.5 0 -1.5 -1.5v-4q0 -1.5 1.5 -1.5Z" fill="none" stroke="currentColor"/><path d="M4 3.5v3q0 2.5 2.5 2.5H10M7.5 6.5 10 9l-2.5 2.5" fill="none" stroke="currentColor"/></g></svg>'], "I15": ["\u6DF7\u5408\u6A21\u5F0F", "blend-mode", "\u56FE\u5C42\u7BA1\u7406", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="blend-mode \u6DF7\u5408\u6A21\u5F0F" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M1.8000000000000007 12a6.6 6.6 0 1 0 13.2 0a6.6 6.6 0 1 0 -13.2 0Z" fill="none" stroke="currentColor"/><path d="M9 12a6.6 6.6 0 1 0 13.2 0a6.6 6.6 0 1 0 -13.2 0Z" fill="none" stroke="currentColor"/><path d="M12 6.5q6 5.5 0 11-6-5.5 0-11Z" fill="currentColor" stroke="none" opacity=".18"/></g></svg>'], "I16": ["\u9501\u5B9A\u900F\u660E", "lock-alpha", "\u56FE\u5C42\u7BA1\u7406", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="lock-alpha \u9501\u5B9A\u900F\u660E" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M10 21H5q-2 0-2-2V5q0-2 2-2h14q2 0 2 2v3M3 9h12M9 3v12M3 15h6M15 3v6" fill="none" stroke="currentColor"/><path d="M13.9 14.4h5.8999999999999995q1.6 0 1.6 1.6v3.5999999999999996q0 1.6 -1.6 1.6h-5.8999999999999995q-1.6 0 -1.6 -1.6v-3.5999999999999996q0 -1.6 1.6 -1.6Z" fill="none" stroke="currentColor"/><path d="M14 14v-1.3a2.85 2.85 0 0 1 5.7 0V14" fill="none" stroke="currentColor"/></g></svg>'], "I17": ["\u77E9\u5F62\u9009\u533A", "rect-select", "\u9009\u533A\u5DE5\u5177", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="rect-select \u77E9\u5F62\u9009\u533A" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M4.8 4h14.4q1.8 0 1.8 1.8v12.4q0 1.8 -1.8 1.8h-14.4q-1.8 0 -1.8 -1.8v-12.4q0 -1.8 1.8 -1.8Z" fill="none" stroke="currentColor" stroke-dasharray="2.45 2.8"/><path d="M3 7V4h3M18 20h3v-3" fill="none" stroke="currentColor"/></g></svg>'], "I18": ["\u692D\u5706\u9009\u533A", "ellipse", "\u9009\u533A\u5DE5\u5177", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="ellipse \u692D\u5706\u9009\u533A" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 12a9.5 7.7 0 1 0 19 0a9.5 7.7 0 1 0-19 0Z" fill="none" stroke="currentColor" stroke-dasharray="2.45 2.8"/><path d="M0.8999999999999999 12a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0ZM19.9 12a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0Z" fill="currentColor" stroke="none"/></g></svg>'], "I19": ["\u81EA\u7531\u5957\u7D22", "lasso", "\u9009\u533A\u5DE5\u5177", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="lasso \u81EA\u7531\u5957\u7D22" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M5.3 15.3C-2.5 10.8 5.5 2.5 13 3.6 24 4.5 24 16.1 10 16.8" fill="none" stroke="currentColor"/><path d="M5.4 16.6a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0Z" fill="none" stroke="currentColor"/><path d="M8.6 19q1.3 3.5 5.7 1.4" fill="none" stroke="currentColor"/></g></svg>'], "I20": ["\u591A\u8FB9\u5F62\u5957\u7D22", "polygon-lasso", "\u9009\u533A\u5DE5\u5177", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="polygon-lasso \u591A\u8FB9\u5F62\u5957\u7D22" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8 14 3l6.8 9.2L13 20.9 4 17.5Z" fill="none" stroke="currentColor"/><path d="M1.8 8a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0ZM12.3 3.2a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0ZM19.1 12.2a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0ZM11.3 20.6a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0ZM2.3 17.5a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0Z" fill="currentColor" stroke="none"/></g></svg>'], "I21": ["\u9B54\u68D2", "magic-wand", "\u9009\u533A\u5DE5\u5177", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="magic-wand \u9B54\u68D2" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18.3 14.7 6.6l2.8 2.8L5.8 21.1H3ZM12 9.4l2.6 2.6" fill="none" stroke="currentColor"/><path d="M6.8 3.2q0 3.3 3.3 3.3q-3.3 0 -3.3 3.3q0 -3.3 -3.3 -3.3q3.3 0 3.3 -3.3Z" fill="none" stroke="currentColor"/><path d="M15.700000000000001 16.9h5.2M18.3 14.299999999999999v5.2" fill="none" stroke="currentColor"/><path d="M18.8 5.4 21 3.1" fill="none" stroke="currentColor"/></g></svg>'], "I22": ["\u9009\u62E9\u4E3B\u4F53", "select-subject", "\u9009\u533A\u5DE5\u5177", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="select-subject \u9009\u62E9\u4E3B\u4F53" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8V5q0-2 2-2h3m8 0h3q2 0 2 2v3m0 8v3q0 2-2 2h-3m-8 0H5q-2 0-2-2v-3" fill="none" stroke="currentColor"/><path d="M9.2 9.7a2.8 2.8 0 1 0 5.6 0a2.8 2.8 0 1 0 -5.6 0Z" fill="none" stroke="currentColor"/><path d="M7.2 17.6Q8 14.4 12 14.4t4.8 3.2" fill="none" stroke="currentColor"/></g></svg>'], "I23": ["\u53CD\u9009", "invert-selection", "\u9009\u533A\u5DE5\u5177", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="invert-selection \u53CD\u9009" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h14q2 0 2 2v14q0 2 -2 2h-14q-2 0 -2 -2v-14q0 -2 2 -2Z" fill="none" stroke="currentColor" stroke-dasharray="2.45 2.8"/><path d="M6.2 17.8 17.8 6.2" fill="none" stroke="currentColor"/><path d="M8 17.8h9.8V8Z" fill="currentColor" stroke="none"/></g></svg>'], "I24": ["\u9009\u533A\u7FBD\u5316", "feather", "\u9009\u533A\u5DE5\u5177", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="feather \u9009\u533A\u7FBD\u5316" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M2.9 20.9 15.1 8.7m-9.2 9.4L6 12l7.7-7.6a4.5 4.5 0 0 1 6.1 6.4L17 13.6h-3.1v3.2l-1.3 1.3H6" fill="none" stroke="currentColor"/><path d="M14.4 20.3a1 1 0 1 0 2 0a1 1 0 1 0 -2 0ZM17.35 17.3a1.25 1.25 0 1 0 2.5 0a1.25 1.25 0 1 0 -2.5 0ZM20.2 14.3a0.8 0.8 0 1 0 1.6 0a0.8 0.8 0 1 0 -1.6 0Z" fill="currentColor" stroke="none"/></g></svg>'], "I25": ["\u56FE\u5C42\u8499\u7248", "layer-mask", "\u5C40\u90E8\u8499\u7248", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="layer-mask \u56FE\u5C42\u8499\u7248" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M4.9 4.7h14.200000000000001q2.2 0 2.2 2.2v10.2q0 2.2 -2.2 2.2h-14.200000000000001q-2.2 0 -2.2 -2.2v-10.2q0 -2.2 2.2 -2.2Z" fill="none" stroke="currentColor"/><path d="M7.7 12a4.3 4.3 0 1 0 8.6 0a4.3 4.3 0 1 0 -8.6 0Z" fill="none" stroke="currentColor"/><path d="M7.7 12a4.3 4.3 0 1 0 8.6 0a4.3 4.3 0 1 0 -8.6 0Z" fill="currentColor" stroke="none" opacity=".18"/></g></svg>'], "I26": ["\u6DFB\u52A0\u8499\u7248", "mask-add", "\u5C40\u90E8\u8499\u7248", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="mask-add \u6DFB\u52A0\u8499\u7248" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M2.8 10a7.2 7.2 0 1 0 14.4 0a7.2 7.2 0 1 0 -14.4 0Z" fill="none" stroke="currentColor"/><path d="M15.5 18.7h6.4M18.7 15.5v6.4" fill="none" stroke="currentColor"/></g></svg>'], "I27": ["\u51CF\u53BB\u8499\u7248", "mask-subtract", "\u5C40\u90E8\u8499\u7248", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="mask-subtract \u51CF\u53BB\u8499\u7248" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M2.8 10a7.2 7.2 0 1 0 14.4 0a7.2 7.2 0 1 0 -14.4 0Z" fill="none" stroke="currentColor"/><path d="M15.4 18.7H22" fill="none" stroke="currentColor"/></g></svg>'], "I28": ["\u8499\u7248\u76F8\u4EA4", "mask-intersect", "\u5C40\u90E8\u8499\u7248", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="mask-intersect \u8499\u7248\u76F8\u4EA4" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 2.5h8.8q2 0 2 2v8.8q0 2 -2 2h-8.8q-2 0 -2 -2v-8.8q0 -2 2 -2Z" fill="none" stroke="currentColor"/><path d="M10.7 8.7h8.8q2 0 2 2v8.8q0 2 -2 2h-8.8q-2 0 -2 -2v-8.8q0 -2 2 -2Z" fill="none" stroke="currentColor"/><path d="M9.549999999999999 8.7h4.8999999999999995q0.85 0 0.85 0.85v4.8999999999999995q0 0.85 -0.85 0.85h-4.8999999999999995q-0.85 0 -0.85 -0.85v-4.8999999999999995q0 -0.85 0.85 -0.85Z" fill="currentColor" stroke="none"/></g></svg>'], "I29": ["\u7EBF\u6027\u6E10\u53D8", "linear-mask", "\u5C40\u90E8\u8499\u7248", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="linear-mask \u7EBF\u6027\u6E10\u53D8" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 5H9M15 5h5.5M3.5 12H21M3.5 19H9m6 0h5.5" fill="none" stroke="currentColor"/><path d="M10 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0Z" fill="none" stroke="currentColor"/><path d="M10 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0Z" fill="none" stroke="currentColor"/><path d="M12 7v10" fill="none" stroke="currentColor"/><path d="M10.25 12a1.75 1.75 0 1 0 3.5 0a1.75 1.75 0 1 0 -3.5 0Z" fill="currentColor" stroke="none"/></g></svg>'], "I30": ["\u5F84\u5411\u6E10\u53D8", "radial-mask", "\u5C40\u90E8\u8499\u7248", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="radial-mask \u5F84\u5411\u6E10\u53D8" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M19.8 8.7a9 9 0 1 0 0 6.6" fill="none" stroke="currentColor"/><path d="M7.9 12a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0Z" fill="none" stroke="currentColor"/><path d="M15.1 12h4.4" fill="none" stroke="currentColor"/><path d="M18.9 12a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0Z" fill="currentColor" stroke="none"/></g></svg>'], "I31": ["\u753B\u7B14\u8499\u7248", "mask-brush", "\u5C40\u90E8\u8499\u7248", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="mask-brush \u753B\u7B14\u8499\u7248" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M9 13 17.8 3.7c2.4-2.4 5 .1 2.5 2.7L12 15.6Z" fill="none" stroke="currentColor"/><path d="M9 13q-4.5.4-4.5 4.2 0 2.5-2.4 3.1Q12 22 12 15.6Z" fill="none" stroke="currentColor"/><path d="M9 13q-4.5.4-4.5 4.2 0 2.5-2.4 3.1Q12 22 12 15.6Z" fill="currentColor" stroke="none" opacity=".18"/></g></svg>'], "I32": ["\u663E\u793A\u8499\u7248", "mask-overlay", "\u5C40\u90E8\u8499\u7248", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="mask-overlay \u663E\u793A\u8499\u7248" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12Q6 5.2 12 5.2T22 12q-4 6.8-10 6.8T2 12Z" fill="none" stroke="currentColor"/><path d="M12 8.3a3.7 3.7 0 0 0 0 7.4Z" fill="none" stroke="currentColor"/><path d="M12 8.3a3.7 3.7 0 0 1 0 7.4Z" fill="currentColor" stroke="none"/></g></svg>'], "I33": ["\u6BD4\u4F8B\u88C1\u5207", "crop-ratio", "\u4FEE\u56FE\u4E0E\u51E0\u4F55", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="crop-ratio \u6BD4\u4F8B\u88C1\u5207" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2.5V16q0 2 2 2h13.5M2.5 6H16q2 0 2 2v13.5" fill="none" stroke="currentColor"/><path d="M10 14l4-4m-3.2-.1h3.3v3.3" fill="none" stroke="currentColor"/></g></svg>'], "I34": ["\u62C9\u76F4\u6821\u6B63", "straighten", "\u4FEE\u56FE\u4E0E\u51E0\u4F55", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="straighten \u62C9\u76F4\u6821\u6B63" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16.6 2.4 11l16.8-4.8 1.7 5.6ZM8.1 9.8l.6 2m3.4-3.2.6 2M16 7.5l.6 2" fill="none" stroke="currentColor"/><path d="M3 20h18M8 4.1q3.2-2.7 7.2-1.1" fill="none" stroke="currentColor"/></g></svg>'], "I35": ["\u900F\u89C6\u6821\u6B63", "warp", "\u4FEE\u56FE\u4E0E\u51E0\u4F55", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="warp \u900F\u89C6\u6821\u6B63" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 3.7h11l4 16.6h-19Z" fill="none" stroke="currentColor"/><path d="M5 11.5h14M10 4.2 9 20m5-15.8L15 20" fill="none" stroke="currentColor"/></g></svg>'], "I36": ["\u5438\u7BA1\u53D6\u8272", "eyedropper", "\u4FEE\u56FE\u4E0E\u51E0\u4F55", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="eyedropper \u5438\u7BA1\u53D6\u8272" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M13.6 7.1 4.5 16.2l-1.6 4.9 4.9-1.6 9.1-9.1M11.6 5l7.5 7.5" fill="none" stroke="currentColor"/><path d="M14.5 7.6l4.1-4.1c1.4-1.4 3.7.8 2.3 2.3l-4.1 4.1" fill="none" stroke="currentColor"/><path d="M6.8 14.2h6.1" fill="none" stroke="currentColor"/></g></svg>'], "I37": ["\u6C61\u70B9\u4FEE\u590D", "heal", "\u4FEE\u56FE\u4E0E\u51E0\u4F55", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="heal \u6C61\u70B9\u4FEE\u590D" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13.8 13.8 4a4.4 4.4 0 0 1 6.2 6.2L10.2 20A4.4 4.4 0 0 1 4 13.8Z" fill="none" stroke="currentColor"/><path d="M8.7 9.1l6.2 6.2M14.8 8.9l-6 6" fill="none" stroke="currentColor"/><path d="M5.9399999999999995 17a0.86 0.86 0 1 0 1.72 0a0.86 0.86 0 1 0 -1.72 0ZM16.14 6.9a0.86 0.86 0 1 0 1.72 0a0.86 0.86 0 1 0 -1.72 0Z" fill="currentColor" stroke="none"/></g></svg>'], "I38": ["\u4EFF\u5236\u56FE\u7AE0", "stamp", "\u4FEE\u56FE\u4E0E\u51E0\u4F55", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="stamp \u4EFF\u5236\u56FE\u7AE0" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M9 13.4c2-3.1-1-4.8-1-7a4 4 0 0 1 8 0c0 2.2-3 3.9-1 7H18q2 0 2 2V18H4v-2.6q0-2 2-2ZM8.5 13.4h7" fill="none" stroke="currentColor"/><path d="M4 21.2h16" fill="none" stroke="currentColor"/></g></svg>'], "I39": ["\u6A61\u76AE\u64E6", "eraser", "\u4FEE\u56FE\u4E0E\u51E0\u4F55", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="eraser \u6A61\u76AE\u64E6" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3.3 12.4 12 3.7q1.5-1.3 3 0l5.5 5.4q1.4 1.4-.1 2.9l-8.6 8.7h-4l-4.5-4.6q-1.5-1.8 0-3.7Z" fill="none" stroke="currentColor"/><path d="M8.2 7.5l8.1 8.1M12 20.7h9.4" fill="none" stroke="currentColor"/></g></svg>'], "I40": ["\u667A\u80FD\u6269\u56FE", "outpaint", "\u4FEE\u56FE\u4E0E\u51E0\u4F55", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="outpaint \u667A\u80FD\u6269\u56FE" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.4q0-1.5 1.6-1.5h9q2 0 2 2v9.2q0 2-2 2H4.7Q3 21.1 3 19ZM3.5 17.1l4.2-3.9 4.8 4.5" fill="none" stroke="currentColor"/><path d="M11 3H6M21 13.5v4.2" fill="none" stroke="currentColor"/><path d="M18.1 2.1000000000000005q0 3.8 3.8 3.8q-3.8 0 -3.8 3.8q0 -3.8 -3.8 -3.8q3.8 0 3.8 -3.8Z" fill="none" stroke="currentColor"/></g></svg>'], "I41": ["\u76F4\u65B9\u56FE", "histogram", "\u5149\u7EBF\u4E0E\u8272\u5F69", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="histogram \u76F4\u65B9\u56FE" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M2.7 4v16.6h19" fill="none" stroke="currentColor"/><path d="M5.3 17v-4M8.5 17V7M11.7 17V3.4M14.9 17V9.7M18.1 17v-5.2M21.3 17v-8" fill="none" stroke="currentColor"/></g></svg>'], "I42": ["\u8272\u8C03\u66F2\u7EBF", "tone-curve", "\u5149\u7EBF\u4E0E\u8272\u5F69", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="tone-curve \u8272\u8C03\u66F2\u7EBF" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M5.8 3h12.4q2.8 0 2.8 2.8v12.4q0 2.8 -2.8 2.8h-12.4q-2.8 0 -2.8 -2.8v-12.4q0 -2.8 2.8 -2.8Z" fill="none" stroke="currentColor"/><path d="M3.3 19c14-.1 3.7-13.8 17.5-13.8" fill="none" stroke="currentColor"/><path d="M7.3 17.1a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0ZM12.9 7.4a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0Z" fill="currentColor" stroke="none"/></g></svg>'], "I43": ["\u8272\u9636", "levels", "\u5149\u7EBF\u4E0E\u8272\u5F69", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="levels \u8272\u9636" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M2.7 13.3h18.6M4.6 10.4l4.1-7.1 3.4 5.4 3.3-3.3 4.2 5" fill="none" stroke="currentColor"/><path d="M4.2 15.4 7 20.5H1.5ZM12 15.4l2.7 5.1H9.3Zm7.8 0 2.7 5.1H17Z" fill="currentColor" stroke="none"/></g></svg>'], "I44": ["\u66DD\u5149\u8865\u507F", "exposure", "\u5149\u7EBF\u4E0E\u8272\u5F69", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="exposure \u66DD\u5149\u8865\u507F" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M5.7 3h12.6q2.7 0 2.7 2.7v12.6q0 2.7 -2.7 2.7h-12.6q-2.7 0 -2.7 -2.7v-12.6q0 -2.7 2.7 -2.7ZM4 20 20 4" fill="none" stroke="currentColor"/><path d="M5.750000000000001 8.2h5.1M8.3 5.6499999999999995v5.1" fill="none" stroke="currentColor"/><path d="M13.3 16h5.1" fill="none" stroke="currentColor"/></g></svg>'], "I45": ["\u9AD8\u5149", "highlights", "\u5149\u7EBF\u4E0E\u8272\u5F69", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="highlights \u9AD8\u5149" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M5.8 18.2a8.8 8.8 0 1 0 12.4-12.4 8.8 8.8 0 0 0-12.4 12.4Z" fill="none" stroke="currentColor"/><path d="M5.8 18.2 18.2 5.8" fill="none" stroke="currentColor"/><path d="M5.8 18.2A8.8 8.8 0 0 1 18.2 5.8Z" fill="currentColor" stroke="none" opacity=".18"/><path d="M6.35 8a1.45 1.45 0 1 0 2.9 0a1.45 1.45 0 1 0 -2.9 0Z" fill="currentColor" stroke="none"/></g></svg>'], "I46": ["\u9634\u5F71", "shadows", "\u5149\u7EBF\u4E0E\u8272\u5F69", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="shadows \u9634\u5F71" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3.1999999999999993 12a8.8 8.8 0 1 0 17.6 0a8.8 8.8 0 1 0 -17.6 0Z" fill="none" stroke="currentColor"/><path d="M5.7 18.2 18.2 5.7M9 20.2l11.2-11M14.3 20.1l5.8-5.8" fill="none" stroke="currentColor"/><path d="M5.7 18.2 18.2 5.7a8.8 8.8 0 0 1-12.5 12.5" fill="currentColor" stroke="none" opacity=".18"/></g></svg>'], "I47": ["\u8272\u6E29", "temperature", "\u5149\u7EBF\u4E0E\u8272\u5F69", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="temperature \u8272\u6E29" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M8.1 5.1a2.6 2.6 0 0 1 5.2 0v8.2a4.6 4.6 0 1 1-5.2 0ZM17 6h3.5M17 10h2.2" fill="none" stroke="currentColor"/><path d="M10.7 8.6v8.7" fill="none" stroke="currentColor"/><path d="M8.799999999999999 17.2a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0Z" fill="currentColor" stroke="none"/></g></svg>'], "I48": ["HSL \u8C03\u8272", "hsl", "\u5149\u7EBF\u4E0E\u8272\u5F69", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="hsl HSL \u8C03\u8272" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5999999999999996 12a9.4 9.4 0 1 0 18.8 0a9.4 9.4 0 1 0 -18.8 0Z" fill="none" stroke="currentColor"/><path d="M12 3v9l7.8 4.6M12 12l-7.8 4.6M12 6.5a5.5 5.5 0 1 0 5.5 5.5" fill="none" stroke="currentColor"/></g></svg>'], "I49": ["\u5E76\u6392\u5BF9\u6BD4", "side-compare", "\u6BD4\u8F83\u4E0E\u590D\u6838", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="side-compare \u5E76\u6392\u5BF9\u6BD4" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M4.2 4.5h4.199999999999999q1.7 0 1.7 1.7v11.6q0 1.7 -1.7 1.7h-4.199999999999999q-1.7 0 -1.7 -1.7v-11.6q0 -1.7 1.7 -1.7Z" fill="none" stroke="currentColor"/><path d="M15.6 4.5h4.199999999999999q1.7 0 1.7 1.7v11.6q0 1.7 -1.7 1.7h-4.199999999999999q-1.7 0 -1.7 -1.7v-11.6q0 -1.7 1.7 -1.7Z" fill="none" stroke="currentColor"/><path d="M3 15l3.8-4.7 3.1 3.1m4.2 2.4 3-3.8 4.1 4.2" fill="none" stroke="currentColor"/></g></svg>'], "I50": ["\u53E0\u52A0\u5BF9\u6BD4", "overlay-compare", "\u6BD4\u8F83\u4E0E\u590D\u6838", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="overlay-compare \u53E0\u52A0\u5BF9\u6BD4" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M4.4 3.8h10.2q1.7 0 1.7 1.7v8.6q0 1.7 -1.7 1.7h-10.2q-1.7 0 -1.7 -1.7v-8.6q0 -1.7 1.7 -1.7Z" fill="none" stroke="currentColor"/><path d="M9.4 8.2h10.2q1.7 0 1.7 1.7v8.6q0 1.7 -1.7 1.7h-10.2q-1.7 0 -1.7 -1.7v-8.6q0 -1.7 1.7 -1.7Z" fill="none" stroke="currentColor"/><path d="M9.4 8.2h10.2q1.7 0 1.7 1.7v8.6q0 1.7 -1.7 1.7h-10.2q-1.7 0 -1.7 -1.7v-8.6q0 -1.7 1.7 -1.7Z" fill="currentColor" stroke="none" opacity=".18"/><path d="M8 12l3.8-3.8M9 15.5l6.8-6.8" fill="none" stroke="currentColor"/></g></svg>'], "I51": ["\u6ED1\u52A8\u5206\u5C4F", "wipe-compare", "\u6BD4\u8F83\u4E0E\u590D\u6838", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="wipe-compare \u6ED1\u52A8\u5206\u5C4F" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M8 5H5q-2 0-2 2v10q0 2 2 2h3M16 5h3q2 0 2 2v10q0 2-2 2h-3" fill="none" stroke="currentColor"/><path d="M12 2.5v19M8 10 6 12l2 2m8-4 2 2-2 2" fill="none" stroke="currentColor"/></g></svg>'], "I52": ["\u540C\u6B65\u7F29\u653E", "sync-zoom", "\u6BD4\u8F83\u4E0E\u590D\u6838", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="sync-zoom \u540C\u6B65\u7F29\u653E" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M2.7 13.2a5 5 0 1 0 10 0a5 5 0 1 0 -10 0ZM11.3 16.8 15.6 21" fill="none" stroke="currentColor"/><path d="M8 5V3h13v12h-3" fill="none" stroke="currentColor"/><path d="M14.8 6.4h3V9.5M17.8 6.4l-4.2 4.2" fill="none" stroke="currentColor"/></g></svg>'], "I53": ["\u67E5\u770B\u539F\u7247", "original", "\u6BD4\u8F83\u4E0E\u590D\u6838", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="original \u67E5\u770B\u539F\u7247" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3.2 9V3.9M3.2 9H8M3.3 8.8a9.2 9.2 0 1 1 .2 7.3" fill="none" stroke="currentColor"/><path d="M8.7 8.7h7.199999999999999q1.2 0 1.2 1.2v4.800000000000001q0 1.2 -1.2 1.2h-7.199999999999999q-1.2 0 -1.2 -1.2v-4.800000000000001q0 -1.2 1.2 -1.2Z" fill="none" stroke="currentColor"/><path d="M8 15l3.4-3.7 2.6 2.6 2-1.3" fill="none" stroke="currentColor"/></g></svg>'], "I54": ["\u5019\u9009\u8BC4\u5206", "rank", "\u6BD4\u8F83\u4E0E\u590D\u6838", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="rank \u5019\u9009\u8BC4\u5206" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20.5h18M5 16.7v-4.1M12 16.7v-2.1M19 16.7V9.2" fill="none" stroke="currentColor"/><path d="M10.3 2l1.6 3.2 3.5.4-2.6 2.5.7 3.5-3.2-1.7-3.1 1.7.6-3.5-2.5-2.5 3.5-.4Z" fill="none" stroke="currentColor"/></g></svg>'], "I55": ["\u753B\u9762\u68C0\u67E5", "quality-check", "\u6BD4\u8F83\u4E0E\u590D\u6838", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="quality-check \u753B\u9762\u68C0\u67E5" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8V5q0-2 2-2h3m8 0h3q2 0 2 2v3m0 8v3q0 2-2 2h-3m-8 0H5q-2 0-2-2v-3" fill="none" stroke="currentColor"/><path d="M6.8 15.9 12 7.5l5.2 8.4ZM12 10.9v1.4" fill="none" stroke="currentColor"/><path d="M11.42 14.2a0.58 0.58 0 1 0 1.16 0a0.58 0.58 0 1 0 -1.16 0Z" fill="currentColor" stroke="none"/></g></svg>'], "I56": ["\u786E\u8BA4\u91C7\u7EB3", "accept", "\u6BD4\u8F83\u4E0E\u590D\u6838", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="accept \u786E\u8BA4\u91C7\u7EB3" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21H5q-2 0-2-2V5q0-2 2-2h14q2 0 2 2v7M3.5 15l5.2-5.3 4.8 4.8" fill="none" stroke="currentColor"/><path d="M14.4 7.9a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0Z" fill="none" stroke="currentColor"/><path d="M13.6 18.6l2.7 2.5 5.3-6.5" fill="none" stroke="currentColor"/></g></svg>'], "I57": ["\u521B\u4F5C\u8F6E\u6B21", "history-round", "\u4EFB\u52A1\u4E0E\u4EA4\u4ED8", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="history-round \u521B\u4F5C\u8F6E\u6B21" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5V4m0 4.5h4.7M3.4 8.5a9.2 9.2 0 1 1-.2 6.8" fill="none" stroke="currentColor"/><path d="M12 7v5.2l4 2.4" fill="none" stroke="currentColor"/></g></svg>'], "I58": ["\u4EFB\u52A1\u961F\u5217", "job-queue", "\u4EFB\u52A1\u4E0E\u4EA4\u4ED8", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="job-queue \u4EFB\u52A1\u961F\u5217" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3.3 5H21M3.3 11.8H12M3.3 18.6H10" fill="none" stroke="currentColor"/><path d="M15 10.5l7 5.1-7 5Z" fill="currentColor" stroke="none"/></g></svg>'], "I59": ["\u8F93\u51FA\u5C3A\u5BF8", "resize", "\u4EFB\u52A1\u4E0E\u4EA4\u4ED8", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="resize \u8F93\u51FA\u5C3A\u5BF8" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M5.8 3h12.4q2.8 0 2.8 2.8v12.4q0 2.8 -2.8 2.8h-12.4q-2.8 0 -2.8 -2.8v-12.4q0 -2.8 2.8 -2.8Z" fill="none" stroke="currentColor"/><path d="M11.2 8H16v4.8M16 8l-8 8M8 11.2V16h4.8" fill="none" stroke="currentColor"/></g></svg>'], "I60": ["\u8272\u5F69\u7A7A\u95F4", "color-profile", "\u4EFB\u52A1\u4E0E\u4EA4\u4ED8", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="color-profile \u8272\u5F69\u7A7A\u95F4" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 14.8a5.6 5.6 0 1 0 11.2 0a5.6 5.6 0 1 0 -11.2 0Z" fill="none" stroke="currentColor"/><path d="M10.3 14.8a5.6 5.6 0 1 0 11.2 0a5.6 5.6 0 1 0 -11.2 0Z" fill="none" stroke="currentColor"/><path d="M6.4 8.2a5.6 5.6 0 1 0 11.2 0a5.6 5.6 0 1 0 -11.2 0Z" fill="none" stroke="currentColor"/><path d="M6.4 8.2a5.6 5.6 0 1 0 11.2 0a5.6 5.6 0 1 0 -11.2 0Z" fill="currentColor" stroke="none" opacity=".18"/></g></svg>'], "I61": ["\u5143\u6570\u636E", "metadata", "\u4EFB\u52A1\u4E0E\u4EA4\u4ED8", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="metadata \u5143\u6570\u636E" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M14 21H6q-2 0-2-2V5q0-2 2-2h8l6 6v3M14 3v6h6M8 9h2M8 13h5M8 17h3" fill="none" stroke="currentColor"/><path d="M17.05 14.8a1.25 1.25 0 1 0 2.5 0a1.25 1.25 0 1 0 -2.5 0Z" fill="currentColor" stroke="none"/><path d="M18.3 18v3" fill="none" stroke="currentColor"/></g></svg>'], "I62": ["\u6C34\u5370", "watermark", "\u4EFB\u52A1\u4E0E\u4EA4\u4ED8", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="watermark \u6C34\u5370" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14q2 0 2 2v9q0 2-2 2H5q-2 0-2-2v-9q0-2 2-2M7 4h10" fill="none" stroke="currentColor"/><path d="M12 10.1c0 0-3.1 3.8-3.1 5.3a3.1 3.1 0 0 0 6.2 0c0-1.5-3.1-5.3-3.1-5.3Z" fill="none" stroke="currentColor"/></g></svg>'], "I63": ["\u6279\u91CF\u5BFC\u51FA", "batch-export", "\u4EFB\u52A1\u4E0E\u4EA4\u4ED8", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="batch-export \u6279\u91CF\u5BFC\u51FA" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9v10q0 2 2 2h11M13 16H9q-2 0-2-2V6q0-2 2-2h4M20 12v2q0 2-2 2" fill="none" stroke="currentColor"/><path d="M12 11l8.5-8.5M15 2.5h5.5V8" fill="none" stroke="currentColor"/></g></svg>'], "I64": ["\u6253\u5305\u4EA4\u4ED8", "delivery-box", "\u4EFB\u52A1\u4E0E\u4EA4\u4ED8", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><g data-name="delivery-box \u6253\u5305\u4EA4\u4ED8" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7.2 12 2.6l9 4.6v9.6L12 21.4l-9-4.6ZM3 7.2l9 4.7 9-4.7M12 12v9.1" fill="none" stroke="currentColor"/><path d="M7.5 4.9 16.8 9.5v4.3l-1.5-.2-1.6 1.7V11L4.5 6.5" fill="none" stroke="currentColor"/></g></svg>'] };

  // src/base.js
  var css = controls_default + material_default;
  var catalog = Object.freeze(Object.fromEntries(Object.entries(glyphs).map(([id, [label, name, group]]) => [id, { label, name, group }])));
  var sheet;
  if (typeof CSSStyleSheet !== "undefined" && "replaceSync" in CSSStyleSheet.prototype) {
    sheet = new CSSStyleSheet();
    sheet.replaceSync(css);
  }
  function node(tag, props = {}, ...children) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (v === null || v === void 0) continue;
      if (k.startsWith("on") && typeof v === "function") n.addEventListener(k.slice(2), v);
      else if (k === "class") n.className = v;
      else if (k.startsWith("aria-") || k.startsWith("data-") || k === "role" || k === "part" || k === "for") n.setAttribute(k, String(v));
      else n[k] = v;
    }
    n.append(...children.filter((c) => c != null));
    return n;
  }
  function icon(code, size) {
    if (!code) return null;
    const item = glyphs[code];
    if (!Object.hasOwn(glyphs, code)) throw new RangeError("Unknown Veil icon " + code);
    const template = document.createElement("template");
    template.innerHTML = item[3];
    const svg = template.content.firstElementChild;
    if (size) {
      svg.setAttribute("width", String(size));
      svg.setAttribute("height", String(size));
    }
    return svg;
  }
  var attrBool = (host, k) => host.hasAttribute(k) && host.getAttribute(k) !== "false";
  var text = (a) => a == null ? "" : String(a);
  function items(raw) {
    const list = typeof raw === "string" ? JSON.parse(raw || "[]") : raw;
    if (!Array.isArray(list)) throw new TypeError("Expected an array");
    return list.map((x) => typeof x === "string" ? { value: x, label: x } : { ...x, value: String(x.value ?? x.label), label: String(x.label ?? x.value) });
  }
  var Base = class extends HTMLElement {
    static get observedAttributes() {
      return ["label", "icon", "kind", "disabled", "size", "selected", "title-text", "loading", "success", "busy-label", "toggle", "open", "value", "options", "hint", "error", "readonly", "required", "checked", "placeholder", "type", "min", "max", "step", "unit", "name", "solid", "duration", "heading", "message", "confirm", "cancel", "columns", "rows", "expanded", "level", "variant", "indeterminate", "clearable", "count", "max-length", "closable", "commands", "show-labels", "multiple", "description", "empty", "align"];
    }
    constructor() {
      super();
      const r = this.attachShadow({ mode: "open" });
      if (sheet && "adoptedStyleSheets" in r) r.adoptedStyleSheets = [sheet];
      else r.append(node("style", {}, css));
      this.root = node("div", { class: "root" });
      r.append(this.root);
    }
    connectedCallback() {
      for (const key of ["value", "options", "checked", "disabled", "loading", "selected", "open", "rows", "columns", "expanded"]) {
        if (Object.hasOwn(this, key) && key in Object.getPrototypeOf(this)) {
          const v = this[key];
          delete this[key];
          this[key] = v;
        }
      }
      this.update();
    }
    attributeChangedCallback(k, old, v) {
      if (old === v) return;
      if (k === "value") this._value = v;
      if (k === "checked") this._checked = attrBool(this, "checked");
      if (k === "options") this._options = void 0;
      if (k === "rows") this._rows = void 0;
      if (k === "columns") this._columns = void 0;
      if (k === "expanded") this._expanded = void 0;
      if (this.isConnected) this.update(k);
    }
    get disabled() {
      return this._groupDisabled || this.has("disabled");
    }
    set disabled(v) {
      this.toggleAttribute("disabled", !!v);
    }
    get selected() {
      return this.has("selected");
    }
    set selected(v) {
      this.toggleAttribute("selected", !!v);
    }
    get loading() {
      return this.has("loading");
    }
    set loading(v) {
      this.toggleAttribute("loading", !!v);
    }
    get label() {
      return this.get("label");
    }
    set label(v) {
      this.setAttribute("label", v);
    }
    has(k) {
      return attrBool(this, k);
    }
    get(k, d = "") {
      return this.getAttribute(k) ?? d;
    }
    num(k, d) {
      const x = Number(this.get(k, String(d)));
      return Number.isFinite(x) ? x : d;
    }
    set(...content) {
      this.root.replaceChildren(...content.filter((c) => c != null));
    }
    send(name, detail = {}, cancelable = false) {
      return this.dispatchEvent(new CustomEvent("veil-" + name, { detail, bubbles: true, composed: true, cancelable }));
    }
    focus(opts) {
      (this.control || this.root.querySelector('button:not(:disabled),input,textarea,summary,[tabindex="0"]'))?.focus(opts);
    }
    update() {
    }
  };
  var FieldBase = class extends Base {
    constructor() {
      super();
      this.internals = this.attachInternals?.();
      this.addEventListener("invalid", () => {
        if (!this.disabled) this.focus();
      });
    }
    get value() {
      return this._value ?? this.get("value");
    }
    set value(v) {
      this._value = text(v);
      if (this.isConnected) this.update("value");
    }
    get options() {
      return this._options ?? items(this.get("options"));
    }
    set options(v) {
      this._options = items(v);
      if (this.isConnected) this.update("options");
    }
    formResetCallback() {
      this._value = this.get("value");
      this._checked = this.has("checked");
      this.update("reset");
    }
    formStateRestoreCallback(v) {
      if ("checked" in this) this.checked = v === "on";
      else this.value = v;
    }
    formDisabledCallback(state) {
      this._groupDisabled = state;
      if (this.isConnected) this.update("disabled");
    }
    sync(value = this.value, invalid = "", control = this.control) {
      const i = this.internals;
      i?.setFormValue?.(this.disabled ? null : value);
      const message = this.disabled ? "" : this.get("error") || invalid;
      i?.setValidity?.(message ? { customError: true } : {}, message, control || void 0);
    }
    commit(v, extra = {}) {
      this.value = v;
      this.notify(extra);
    }
    notify(extra = {}) {
      this.dispatchEvent(new Event("input", { bubbles: true, composed: true }));
      this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
      this.send("change", { value: this.value, ...extra });
    }
  };
  __publicField(FieldBase, "formAssociated", true);
  function rove(e, list, current, activate = false) {
    const keys = ["ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown", "Home", "End"];
    const i = keys.indexOf(e.key);
    if (i < 0 || !list.length) return false;
    e.preventDefault();
    const next = i === 4 ? 0 : i === 5 ? list.length - 1 : (list.indexOf(current) + (i < 2 ? -1 : 1) + list.length) % list.length;
    if (activate) list[next].click();
    list[next].focus();
    return true;
  }

  // src/fields.js
  var VeilIcon = class extends Base {
    update() {
      const svg = icon(this.get("icon"), this.num("size", 20));
      if (svg && this.label) {
        svg.removeAttribute("aria-hidden");
        svg.setAttribute("role", "img");
        svg.setAttribute("aria-label", this.label);
      }
      if (svg) {
        svg.style.width = svg.style.height = this.hasAttribute("size") ? this.num("size", 20) + "px" : "1em";
      }
      this.set(svg);
    }
  };
  var VeilButton = class extends Base {
    constructor() {
      super();
      this.addEventListener("click", (e) => {
        if (this.disabled || this.loading) {
          e.preventDefault();
          e.stopImmediatePropagation();
          return;
        }
        if (this.has("toggle")) {
          this.selected = !this.selected;
          this.send("change", { selected: this.selected });
        }
        if (this.get("type") === "submit" && !e.defaultPrevented) {
          queueMicrotask(() => {
            if (!e.defaultPrevented) this.closest("form")?.requestSubmit();
          });
        }
      }, true);
    }
    update() {
      const only = this.localName === "veil-icon-button", pressed = this.selected, success = this.has("success");
      const b = this.control ?? (this.control = node("button", { type: "button", part: "button" }));
      b.className = ["btn", only ? "square" : "", this.get("kind", only ? "ghost" : "neutral"), this.get("size"), success ? "success" : "", this.loading ? "busy" : ""].join(" ");
      b.disabled = this.disabled;
      b.setAttribute("aria-busy", String(this.loading));
      b.setAttribute("aria-disabled", String(this.disabled || this.loading));
      if (this.hasAttribute("selected") || this.has("toggle")) b.setAttribute("aria-pressed", String(pressed));
      else b.removeAttribute("aria-pressed");
      const label = this.label || this.get("title-text") || "";
      if (only) {
        b.title = label;
        b.setAttribute("aria-label", label);
      }
      const face = node("span", { class: "face" });
      const image = icon(success ? "B040" : this.get("icon"));
      if (image) face.append(image);
      if (!only) face.append(label || node("slot"));
      b.replaceChildren(face);
      if (this.loading) {
        const cover = node("span", { class: "busy-face" }, node("span", { class: "spinner" }));
        const msg = this.get("busy-label", "\u5904\u7406\u4E2D");
        if (!only && this.hasAttribute("busy-label")) cover.append(msg);
        face.setAttribute("aria-hidden", "true");
        b.setAttribute("aria-label", msg);
        b.append(cover);
      } else if (!only) b.removeAttribute("aria-label");
      if (!b.isConnected) this.set(b);
    }
  };
  var VeilIconButton = class extends VeilButton {
  };
  var VeilField = class extends FieldBase {
    update(reason) {
      const multi = this.localName === "veil-textarea", search = this.localName === "veil-search";
      if (!this.control) {
        const i2 = this.control = node(multi ? "textarea" : "input", { id: "input", part: "input" });
        this.caption = node("label", { class: "caption", htmlFor: "input" });
        this.leading = node("span", { class: "prefix" });
        this.clear = node("button", { class: "tiny", type: "button", "aria-label": "\u6E05\u7A7A", onclick: () => {
          if (this.disabled || this.has("readonly")) return;
          this.commit("");
          i2.focus();
        } }, icon("B039"));
        this.wrap = node("div", { class: "entry", part: "field" }, this.leading, i2, this.clear);
        this.note = node("div", { class: "note", id: "note", "aria-live": "polite" });
        this.set(node("div", { class: "stack" }, this.caption, this.wrap, this.note));
        i2.setAttribute("aria-describedby", "note");
        i2.addEventListener("input", (e) => {
          this._value = i2.value;
          this.status();
          if (!e.isComposing) this.send("change", { value: i2.value });
        });
        i2.addEventListener("compositionend", () => {
          this._value = i2.value;
          this.status();
          this.send("change", { value: i2.value });
        });
        i2.addEventListener("change", (e) => {
          e.stopPropagation();
          this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
        });
        i2.addEventListener("keydown", (e) => {
          if (e.isComposing || e.keyCode === 229 || multi) return;
          if (e.key === "Enter" && !this.send("submit", { value: this.value }, true)) e.preventDefault();
          else if (e.key === "Enter" && !e.defaultPrevented && !search) {
            e.preventDefault();
            this.internals?.form?.requestSubmit();
          }
          if (e.key === "Escape" && search && this.value && !i2.readOnly) {
            e.preventDefault();
            e.stopPropagation();
            this.commit("");
          }
        });
      }
      const i = this.control;
      if (!multi) i.type = search ? "search" : this.get("type", "text");
      if (i.value !== this.value) i.value = this.value;
      i.disabled = this.disabled;
      i.readOnly = this.has("readonly");
      i.required = this.has("required");
      i.placeholder = this.get("placeholder");
      i.setAttribute("aria-label", this.label || i.placeholder || "\u8F93\u5165");
      if (this.hasAttribute("max-length")) i.maxLength = Math.max(0, this.num("max-length", 200));
      else i.removeAttribute("maxlength");
      if (multi) i.rows = Math.max(2, this.num("rows", 3));
      this.caption.textContent = this.label;
      this.caption.hidden = !this.label;
      this.leading.replaceChildren();
      const image = icon(this.get("icon", search ? "B006" : ""));
      if (image) this.leading.append(image);
      this.leading.hidden = !image;
      this.status();
    }
    status() {
      const i = this.control, err = this.get("error");
      this.note.textContent = err || this.get("hint");
      this.note.hidden = !this.note.textContent;
      this.note.classList.toggle("error", !!err);
      this.wrap.classList.toggle("invalid", !!err);
      this.wrap.classList.toggle("disabled", !!this.disabled);
      i.setAttribute("aria-invalid", String(!!err));
      this.clear.hidden = this.disabled || i.readOnly || !this.value || !(this.has("clearable") || this.localName === "veil-search");
      this.sync(this.value, i.validationMessage);
    }
  };
  var VeilSearch = class extends VeilField {
  };
  var VeilTextarea = class extends VeilField {
  };
  var VeilCheck = class extends FieldBase {
    get checked() {
      return this._checked ?? this.has("checked");
    }
    set checked(v) {
      this._checked = !!v;
      if (this.isConnected) this.update("checked");
    }
    update() {
      const sw = this.localName === "veil-switch";
      if (!this.control) {
        this.control = node("input", { type: "checkbox", role: sw ? "switch" : "checkbox", part: "input" });
        this.caption = node("span", {});
        this.set(node("label", { class: "choice" }, this.control, node("span", { class: sw ? "toggle" : "check" }, sw ? null : icon("B040")), this.caption));
        this.control.addEventListener("change", (e) => {
          e.stopPropagation();
          this._checked = this.control.checked;
          this.removeAttribute("indeterminate");
          this.update();
          this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
          this.send("change", { value: this.value, checked: this.checked });
        });
        this.control.addEventListener("input", () => {
          this._checked = this.control.checked;
        });
      }
      this.control.checked = this.checked;
      this.control.disabled = this.disabled;
      this.control.required = this.has("required");
      this.control.indeterminate = this.has("indeterminate") && !sw;
      this.caption.textContent = this.label;
      this.caption.hidden = !this.label;
      this.control.setAttribute("aria-label", this.label || this.get("title-text", "\u5207\u6362"));
      this.sync(this.checked ? this.value || "on" : null, this.control.validationMessage);
      this.internals?.setFormValue?.(this.disabled || !this.checked ? null : this.value || "on", this.checked ? "on" : "off");
    }
  };
  var VeilSwitch = class extends VeilCheck {
  };
  var VeilNumber = class extends FieldBase {
    update() {
      const slider = this.localName === "veil-slider";
      const min = this.num("min", 0), max = Math.max(min, this.num("max", 100));
      const step = Math.max(1e-6, this.num("step", 1));
      if (!this.control) {
        const i2 = this.control = node("input", { type: slider ? "range" : "number", id: "n", part: "input" });
        this.caption = node("label", { htmlFor: "n" });
        this.out = node("output", {});
        if (slider) this.set(node("div", { class: "range" }, node("div", { class: "caprow" }, this.caption, this.out), i2));
        else {
          const nudge = (d) => {
            if (i2.disabled || i2.readOnly) return;
            if (d > 0) i2.stepUp();
            else i2.stepDown();
            this.commit(i2.value);
          };
          this.minus = node("button", { class: "tiny", type: "button", "aria-label": "\u51CF\u5C11", onclick: () => nudge(-1) }, icon("B038"));
          this.plus = node("button", { class: "tiny", type: "button", "aria-label": "\u589E\u52A0", onclick: () => nudge(1) }, icon("B037"));
          this.set(node("div", { class: "stack" }, this.caption, node("div", { class: "entry number" }, this.minus, i2, this.plus)));
        }
        i2.addEventListener("input", () => {
          this._value = i2.value;
          this.reflect();
          if (i2.validity.valid) this.send("change", { value: i2.value, number: i2.valueAsNumber });
        });
        i2.addEventListener("change", (e) => {
          e.stopPropagation();
          if (!i2.validity.valid || i2.value === "") {
            const step2 = +i2.step, lo = +i2.min, hi = +i2.max;
            this._value = String(+(lo + Math.max(0, Math.min(Math.floor((hi - lo) / step2 + 1e-8), Math.round(((+i2.value || 0) - lo) / step2))) * step2).toFixed(8));
            this.update();
            this.send("change", { value: i2.value, number: i2.valueAsNumber });
          }
          this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
        });
      }
      const i = this.control;
      i.min = String(min);
      i.max = String(max);
      i.step = String(step);
      const n = Math.max(min, Math.min(max, Number(this.value) || 0));
      if (+i.value !== n || !i.value) i.value = String(n);
      this._value = i.value;
      i.disabled = this.disabled || max === min;
      i.setAttribute("aria-label", this.label || this.get("title-text", "\u8C03\u6574\u6570\u503C"));
      this.caption.textContent = this.label;
      this.caption.hidden = !this.label;
      this.reflect();
    }
    reflect() {
      const i = this.control, n = i.valueAsNumber;
      if (i.type === "range") i.style.setProperty("--pct", (n - +i.min) / Math.max(1e-6, +i.max - +i.min) * 100 + "%");
      this.out.textContent = i.value + this.get("unit");
      i.setAttribute("aria-valuetext", this.out.textContent);
      if (this.plus) {
        this.plus.disabled = i.disabled || n >= +i.max;
        this.minus.disabled = i.disabled || n <= +i.min;
      }
      this.sync(i.value, i.validationMessage);
    }
  };
  var VeilSlider = class extends VeilNumber {
  };
  var VeilStepper = class extends VeilNumber {
  };

  // src/navigation.js
  var VeilGroup = class extends FieldBase {
    update(reason) {
      const tool = this.localName === "veil-toolbar", tabs = this.localName === "veil-tabs", radio = this.localName === "veil-radio-group";
      const type = tool ? "toolbar" : tabs ? "tablist" : "radiogroup";
      const group = node("div", { class: "group " + (tool ? "tools" : tabs ? "tabs" : radio ? "radios" : "segments"), role: type, "aria-label": this.label || "\u9009\u9879", part: "group" });
      const list = this.options, keep = this.shadowRoot.activeElement?.dataset?.key;
      let active = list.find((x) => x.value === this.value);
      if (!active && !this.has("commands") && !this.hasAttribute("value") && !this._value) {
        active = list.find((x) => !x.disabled);
        this._value = active?.value ?? "";
      }
      const first = active && !active.disabled ? active : list.find((x) => !x.disabled);
      for (const x of list) {
        const current = x === active, b = node("button", {
          type: "button",
          class: "group-item",
          part: "item",
          role: tool ? "button" : tabs ? "tab" : "radio",
          "aria-label": x.label,
          disabled: !!(this.disabled || x.disabled),
          title: x.label,
          tabIndex: x === first ? 0 : -1,
          "data-key": x.value,
          [tool ? "aria-pressed" : tabs ? "aria-selected" : "aria-checked"]: current
        }, radio ? node("span", { class: "radio-dot" }) : icon(x.icon), tool && x.icon && !this.has("show-labels") ? null : x.label);
        b.addEventListener("click", () => {
          if (this.disabled || x.disabled) return;
          if (tool && this.has("commands")) {
            this.send("action", x);
            return;
          }
          const wasFocused = this.shadowRoot.activeElement === b;
          if (this.value !== x.value) this.commit(x.value, { option: x });
          if (wasFocused) this.control?.focus({ preventScroll: true });
        });
        b.addEventListener("keydown", (e) => {
          const enabled = [...group.querySelectorAll("button:enabled")];
          if (!rove(e, enabled, b, false)) return;
          const next = this.shadowRoot.activeElement;
          if (tool) {
            b.tabIndex = -1;
            next.tabIndex = 0;
            this.control = next;
          } else next.click();
        });
        group.append(b);
      }
      this.set(group);
      this.control = group.querySelector('button[tabindex="0"]');
      this.sync(this.value, this.has("required") && !active ? "\u8BF7\u9009\u62E9\u4E00\u9879" : "");
      if (keep && reason !== "value") [...group.children].find((el) => el.dataset.key === keep)?.focus({ preventScroll: true });
    }
  };
  var VeilTabs = class extends VeilGroup {
  };
  var VeilToolbar = class extends VeilGroup {
  };
  var VeilRadioGroup = class extends VeilGroup {
  };
  var VeilSegmented = class extends VeilGroup {
  };
  var VeilSelect = class extends FieldBase {
    update(reason) {
      const command = this.localName === "veil-menu";
      if (!this.control) {
        this.caption = node("label", { class: "caption", htmlFor: "trigger" });
        this.control = node("button", { type: "button", class: command ? "btn" : "trigger", id: "trigger", part: "trigger", "aria-haspopup": command ? "menu" : "listbox", "aria-controls": "list", "aria-expanded": false });
        this.list = node("div", { class: "popup", id: "list", part: "popup", role: command ? "menu" : "listbox", tabIndex: -1 });
        this.list.setAttribute("popover", "auto");
        this.note = node("div", { class: "note", id: "hint", "aria-live": "polite" });
        this.control.setAttribute("aria-describedby", "hint");
        this.set(node("div", { class: "stack" }, this.caption, this.control, this.list, this.note));
        this.control.addEventListener("click", () => this.open ? this.close() : this.show());
        this.control.addEventListener("keydown", (e) => {
          if (["ArrowDown", "ArrowUp"].includes(e.key)) {
            e.preventDefault();
            this.show(e.key === "ArrowUp");
          }
        });
        this.list.addEventListener("keydown", (e) => {
          const enabled = [...this.list.querySelectorAll("button:enabled")];
          if (rove(e, enabled, this.shadowRoot.activeElement)) return;
          if (e.key === "Escape" || e.key === "Tab") {
            e.stopPropagation();
            if (e.key === "Escape") e.preventDefault();
            this.close();
            return;
          }
          if (e.key.length === 1 && e.key.trim() && !e.isComposing) {
            clearTimeout(this.timer);
            this.search = (this.search || "") + e.key.toLowerCase();
            this.timer = setTimeout(() => this.search = "", 600);
            enabled.find((n) => n.textContent.trim().toLowerCase().startsWith(this.search))?.focus();
          }
        });
        this.list.addEventListener("beforetoggle", (e) => {
          if (e.newState === "closed") this.cleanup();
        });
        this.locate = () => {
          if (!this.open) return;
          const b = this.control.getBoundingClientRect(), s = this.list.style;
          const narrow = innerWidth < 600 || getComputedStyle(this).getPropertyValue("--v-button").trim() === "48px";
          this.list.classList.toggle("bottom", narrow);
          const space = innerHeight - b.bottom - 16, above = space < 190 && b.top > space;
          s.width = (narrow ? innerWidth - 24 : Math.min(innerWidth - 24, Math.max(b.width, 200))) + "px";
          s.maxHeight = Math.max(90, narrow ? innerHeight * 0.67 : Math.min(380, above ? b.top - 16 : space)) + "px";
          s.left = (narrow ? 12 : Math.max(12, Math.min(innerWidth - 12 - this.list.offsetWidth, b.left))) + "px";
          s.top = narrow || above ? "auto" : b.bottom + 6 + "px";
          s.bottom = narrow ? "max(12px,env(safe-area-inset-bottom))" : above ? innerHeight - b.top + 6 + "px" : "auto";
        };
      }
      if (this.open) this.close(false);
      this.caption.textContent = this.label;
      this.caption.hidden = command || !this.label;
      const entry = this.options.find((x) => x.value === this.value);
      const label = command ? this.label : entry?.label;
      const img = icon(command ? this.get("icon") : entry?.icon);
      this.control.replaceChildren();
      if (img) this.control.append(img);
      this.control.append(node("span", { class: "trigger-text" }, label || this.get("placeholder", "\u8BF7\u9009\u62E9")), icon("B022"));
      this.control.disabled = this.disabled;
      this.control.setAttribute("aria-label", [this.label, command ? "" : label || this.get("placeholder", "\u8BF7\u9009\u62E9")].filter(Boolean).join(" "));
      this.control.setAttribute("aria-invalid", String(!!this.get("error")));
      this.list.setAttribute("aria-label", this.label || "\u53EF\u9009\u64CD\u4F5C");
      this.note.textContent = this.get("error") || this.get("hint");
      this.note.classList.toggle("error", !!this.get("error"));
      this.note.hidden = !this.note.textContent;
      this.sync(command ? null : this.value, this.has("required") && !entry ? "\u8BF7\u9009\u62E9\u4E00\u9879" : "");
    }
    get open() {
      return this.control?.getAttribute("aria-expanded") === "true";
    }
    show(last = false) {
      if (this.disabled || this.open) return;
      const command = this.localName === "veil-menu";
      this.list.replaceChildren();
      for (const x of this.options) {
        const current = !command && x.value === this.value;
        this.list.append(node("button", {
          class: "option" + (x.danger ? " destructive" : ""),
          type: "button",
          part: "option",
          role: command ? "menuitem" : "option",
          tabIndex: -1,
          disabled: !!x.disabled,
          "aria-selected": command ? null : current,
          onclick: () => {
            this.close();
            if (command) this.send("action", x);
            else if (this.value !== x.value) this.commit(x.value, { option: x });
          }
        }, icon(x.icon), node("span", {}, x.label), x.shortcut ? node("kbd", {}, x.shortcut) : null, current ? icon("B040") : null));
      }
      if (!this.list.children.length) this.list.append(node("div", { class: "empty-msg" }, this.get("empty", "\u6CA1\u6709\u53EF\u7528\u9009\u9879")));
      this.control.setAttribute("aria-expanded", "true");
      if (this.list.showPopover) this.list.showPopover();
      else this.list.setAttribute("data-fallback", "");
      this.locate();
      this.events = new AbortController();
      const opts = { signal: this.events.signal };
      window.addEventListener("resize", this.locate, opts);
      document.addEventListener("scroll", (e) => {
        if (!e.composedPath().includes(this.list)) this.locate();
      }, { ...opts, capture: true });
      document.addEventListener("pointerdown", (e) => {
        if (!e.composedPath().includes(this)) this.close(false);
      }, { ...opts, capture: true });
      const all = [...this.list.querySelectorAll("button:enabled")];
      const target = this.list.querySelector("button:enabled[aria-selected=true]") || (last ? all.at(-1) : all[0]) || this.list;
      target.focus({ preventScroll: true });
      if (all.length) target.scrollIntoView({ block: "nearest" });
    }
    cleanup() {
      this.events?.abort();
      clearTimeout(this.timer);
      this.search = "";
      this.control?.setAttribute("aria-expanded", "false");
      this.list?.removeAttribute("data-fallback");
    }
    close(returnFocus = true) {
      if (!this.open) return;
      this.list.hidePopover?.();
      this.cleanup();
      if (returnFocus) this.control.focus({ preventScroll: true });
    }
    disconnectedCallback() {
      this.cleanup();
    }
  };
  var VeilMenu = class extends VeilSelect {
  };
  var VeilDisclosure = class extends Base {
    get open() {
      return this.has("open");
    }
    set open(v) {
      this.toggleAttribute("open", !!v);
    }
    update() {
      if (!this.control) {
        this.control = node("button", { type: "button", class: "reveal", part: "trigger", "aria-controls": "section", onclick: () => {
          this.open = !this.open;
          this.send("change", { open: this.open });
        } });
        this.panel = node("div", { id: "section", class: "reveal-body", part: "panel" }, node("slot"));
        this.set(this.control, this.panel);
      }
      this.control.replaceChildren(icon(this.open ? "B022" : "B020"), this.label);
      this.control.disabled = this.disabled;
      this.control.setAttribute("aria-expanded", String(this.open));
      this.panel.hidden = !this.open;
    }
  };
  var VeilTree = class extends FieldBase {
    get expanded() {
      return this._expanded ?? JSON.parse(this.get("expanded", "[]"));
    }
    set expanded(v) {
      this._expanded = Array.from(v);
      if (this.isConnected) this.update();
    }
    update() {
      const branches = node("div", { role: "tree", class: "tree", "aria-label": this.label || "\u76EE\u5F55" });
      const ids = new Set(this.expanded.map(String));
      const jump = (id) => [...branches.children].find((x) => x.dataset.key === id);
      const focus = (id) => {
        const next = jump(id);
        if (next) {
          for (const it of branches.children) it.tabIndex = -1;
          next.tabIndex = 0;
          next.focus();
          this.control = next;
        }
      };
      const walk = (nodes, depth, parent) => {
        for (const x of items(nodes)) {
          const folder = x.children?.length > 0, show = ids.has(x.value), current = x.value === this.value;
          const b = node(
            "button",
            {
              type: "button",
              role: "treeitem",
              class: "branch",
              tabIndex: -1,
              "data-key": x.value,
              disabled: this.disabled || !!x.disabled,
              "aria-selected": current,
              "aria-level": depth,
              "aria-expanded": folder ? show : null
            },
            node("span", { class: "chev" }, folder ? icon(show ? "B022" : "B020") : null),
            icon(x.icon || (folder ? "B055" : "B057")),
            node("span", {}, x.label)
          );
          b.style.paddingInlineStart = (depth - 1) * 16 + 4 + "px";
          const toggle = () => {
            if (show) ids.delete(x.value);
            else ids.add(x.value);
            this.expanded = [...ids];
            this.send("expand", { expanded: this.expanded, value: x.value });
            this.focusEntry(x.value);
          };
          b.onclick = (e) => {
            if (folder && e.target.closest(".chev")) return toggle();
            this.commit(x.value, { option: x });
            this.focusEntry(x.value);
          };
          b.onkeydown = (e) => {
            const nodes2 = [...branches.querySelectorAll("button:enabled")];
            if (e.key === "ArrowRight") {
              e.preventDefault();
              if (folder) {
                if (!show) toggle();
                else focus(String(x.children[0]?.value ?? x.children[0]));
              }
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              if (folder && show) toggle();
              else if (parent) focus(parent);
            } else if (rove(e, nodes2, b)) focus(this.shadowRoot.activeElement.dataset.key);
          };
          branches.append(b);
          if (folder && show) walk(x.children, depth + 1, x.value);
        }
      };
      walk(this.options, 1, null);
      this.focusEntry = focus;
      this.control = branches.querySelector("button[aria-selected=true]:enabled") || branches.querySelector("button:enabled");
      if (this.control) this.control.tabIndex = 0;
      this.set(branches);
      this.sync();
    }
  };
  var VeilTable = class extends Base {
    set columns(x) {
      this._columns = x;
      if (this.isConnected) this.update();
    }
    get columns() {
      return this._columns ?? JSON.parse(this.get("columns", "[]"));
    }
    set rows(x) {
      this._rows = x;
      if (this.isConnected) this.update();
    }
    get rows() {
      return this._rows ?? JSON.parse(this.get("rows", "[]"));
    }
    update() {
      const t = node("table", { "aria-label": this.label || "\u6570\u636E" }), head = node("tr"), body = node("tbody");
      const cols = this.columns;
      for (const col of cols) {
        const active = col.key === this.sortKey;
        const th = node("th", { scope: "col", "data-align": col.align, "aria-sort": active ? this.asc ? "ascending" : "descending" : null });
        if (col.sortable) {
          const b = node("button", { type: "button", onclick: () => {
            this.asc = active ? !this.asc : true;
            this.sortKey = col.key;
            this.update();
            this.send("sort", { key: col.key, ascending: this.asc });
            this.root.querySelector("th[aria-sort] button")?.focus();
          } }, col.label, icon(active ? this.asc ? "B021" : "B022" : "B033"));
          th.append(b);
        } else th.textContent = col.label;
        head.append(th);
      }
      const rows = [...this.rows];
      if (this.sortKey) rows.sort((a, b) => text(a[this.sortKey]).localeCompare(text(b[this.sortKey]), "zh", { numeric: true }) * (this.asc ? 1 : -1));
      for (const row of rows) {
        const line = node("tr");
        for (const col of cols) line.append(node("td", { "data-align": col.align }, text(row[col.key])));
        body.append(line);
      }
      t.append(node("thead", {}, head), body);
      this.set(node("div", { class: "scroll", tabIndex: 0 }, t, rows.length ? null : node("p", { class: "empty-msg" }, this.get("empty", "\u6682\u65E0\u6570\u636E"))));
    }
  };

  // src/feedback.js
  var VeilSurface = class extends Base {
    update() {
      const layer = ["dock", "body", "sheet", "tool"].includes(this.get("kind")) ? this.get("kind") : "body";
      this.set(node("section", { class: "glass " + layer + (this.has("solid") ? " solid" : ""), part: "surface" }, node("slot")));
    }
  };
  var VeilDialog = class extends Base {
    get open() {
      return this.has("open");
    }
    set open(v) {
      this.toggleAttribute("open", !!v);
    }
    show() {
      this.open = true;
    }
    close(result = "cancel") {
      if (!this.open) return;
      if (!this.send("before-close", { result }, true)) return;
      this.result = result;
      this.open = false;
    }
    update(reason) {
      if (!this.box) {
        this.titleBox = node("h2", { id: "dialog-title" });
        this.info = node("p", { id: "dialog-info" });
        this.dismiss = node("button", { class: "tiny", type: "button", "aria-label": "\u5173\u95ED", onclick: () => this.close() }, icon("B039"));
        this.cancel = node("button", { class: "btn", type: "button", autofocus: true, onclick: () => this.close() });
        this.confirm = node("button", { type: "button", onclick: () => {
          if (!this.loading && !this.disabled && this.send("confirm", {}, true)) this.close("confirm");
        } });
        this.box = node(
          "dialog",
          {
            class: "glass sheet" + (this.localName === "veil-sheet" ? " drawer" : ""),
            part: "dialog",
            "aria-labelledby": "dialog-title",
            "aria-describedby": "dialog-info"
          },
          node("div", { class: "dialog-head" }, this.titleBox, this.dismiss),
          this.info,
          node("div", { class: "dialog-content" }, node("slot")),
          node("footer", {}, this.cancel, this.confirm)
        );
        this.box.addEventListener("cancel", (e) => {
          e.preventDefault();
          this.close();
        });
        this.box.addEventListener("click", (e) => {
          const b = this.box.getBoundingClientRect();
          if (e.target === this.box && (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)) this.close();
        });
        this.set(this.box);
      }
      this.titleBox.textContent = this.get("heading", this.label || "\u786E\u8BA4\u64CD\u4F5C");
      this.info.textContent = this.get("message");
      this.info.hidden = !this.info.textContent;
      this.cancel.textContent = this.get("cancel", "\u53D6\u6D88");
      this.confirm.textContent = this.loading ? this.get("busy-label", "\u5904\u7406\u4E2D\u2026") : this.get("confirm", "\u786E\u5B9A");
      this.confirm.disabled = this.disabled || this.loading;
      this.confirm.className = "btn " + (this.get("kind") === "danger" ? "danger" : "primary");
      if (this.open && !this.box.open) {
        this.result = "cancel";
        this.anchor = this.getRootNode().activeElement;
        this.box.showModal();
        this.send("open");
      } else if (!this.open && this.box.open) {
        this.box.close(this.result);
        if (this.anchor?.isConnected) this.anchor.focus?.({ preventScroll: true });
        this.send("close", { result: this.result });
      }
    }
    disconnectedCallback() {
      if (this.box?.open) this.box.close();
    }
  };
  var VeilSheet = class extends VeilDialog {
  };
  var indicators = { success: "B137", warning: "B140", error: "B138", info: "B139" };
  var VeilBadge = class extends Base {
    update() {
      this.set(node("span", { class: "pill " + this.get("kind"), part: "badge" }, icon(this.get("icon")), this.label || node("slot")));
    }
  };
  var VeilProgress = class extends Base {
    get value() {
      return this.num("value", 0);
    }
    set value(v) {
      this.setAttribute("value", v);
    }
    update() {
      const max = Math.max(this.num("max", 100), 1), v = Math.max(0, Math.min(max, this.value));
      const p = node("progress", { max, part: "bar", "aria-label": this.label || "\u8FDB\u5EA6" });
      if (!this.has("indeterminate")) p.value = v;
      this.set(node("div", { class: "stack" }, this.label ? node("div", { class: "caprow" }, this.label, p.hasAttribute("value") ? node("output", {}, Math.round(100 * v / max) + "%") : null) : null, p));
    }
  };
  var VeilNotice = class extends Base {
    update() {
      const k = this.get("kind", "info");
      this.set(node(
        "div",
        { class: "message " + k, role: k === "error" ? "alert" : "status", part: "notice" },
        icon(this.get("icon", indicators[k] || "B139")),
        node("span", {}, this.get("message") || this.label || node("slot")),
        this.has("closable") ? node("button", { type: "button", "aria-label": "\u5173\u95ED", class: "tiny", onclick: () => {
          this.hidden = true;
          this.send("close");
        } }, icon("B039")) : null
      ));
    }
  };
  var VeilToast = class extends Base {
    show(message, kind = "info", duration = 2400) {
      clearTimeout(this.timer);
      this.setAttribute("kind", kind);
      this.setAttribute("message", message);
      this.open = true;
      if (duration > 0) this.timer = setTimeout(() => this.close(), duration);
    }
    get open() {
      return this.has("open");
    }
    set open(v) {
      this.toggleAttribute("open", !!v);
    }
    close() {
      this.open = false;
      clearTimeout(this.timer);
      this.send("close");
    }
    update() {
      const k = this.get("kind", "info");
      if (!this.box) {
        this.box = node("div", { class: "toast glass sheet", role: "status", "aria-live": "polite", part: "toast" });
        this.box.setAttribute("popover", "manual");
        this.set(this.box);
      }
      this.box.replaceChildren(node(
        "div",
        { class: "message " + k },
        icon(indicators[k] || "B139"),
        node("span", {}, this.get("message")),
        node("button", { type: "button", class: "tiny", "aria-label": "\u5173\u95ED", onclick: () => this.close() }, icon("B039"))
      ));
      if (this.open) {
        if (this.box.showPopover) {
          if (!this.box.matches(":popover-open")) this.box.showPopover();
        } else this.box.setAttribute("data-fallback", "");
      } else {
        this.box.hidePopover?.();
        this.box.removeAttribute("data-fallback");
      }
    }
    disconnectedCallback() {
      clearTimeout(this.timer);
    }
  };
  var VeilEmpty = class extends Base {
    update() {
      this.set(node(
        "div",
        { class: "empty" },
        icon(this.get("icon", "B004")),
        node("strong", {}, this.label || "\u6682\u65E0\u5185\u5BB9"),
        node("span", {}, this.get("description")),
        node("slot")
      ));
    }
  };
  var VeilTooltip = class extends Base {
    constructor() {
      super();
      this.bubble = node("div", { class: "hint", role: "tooltip", id: "tip" });
      this.bubble.setAttribute("popover", "manual");
      this.set(node("slot"), this.bubble);
      const close = () => {
        clearTimeout(this.timer);
        this.bubble.hidePopover?.();
        this.bubble.removeAttribute("data-fallback");
      };
      const open = () => {
        clearTimeout(this.timer);
        this.timer = setTimeout(() => {
          if (!this.isConnected || this.disabled) return;
          if (this.bubble.showPopover) this.bubble.showPopover();
          else this.bubble.setAttribute("data-fallback", "");
          const b = this.getBoundingClientRect(), box = this.bubble, w = box.offsetWidth;
          box.style.left = Math.max(8, Math.min(innerWidth - w - 8, b.left + (b.width - w) / 2)) + "px";
          box.style.top = (b.top > box.offsetHeight + 10 ? b.top - box.offsetHeight - 8 : b.bottom + 7) + "px";
        }, this.num("duration", 500));
      };
      for (const ev of ["pointerenter", "focusin"]) this.addEventListener(ev, open);
      for (const ev of ["pointerleave", "focusout", "click"]) this.addEventListener(ev, close);
      this.addEventListener("keydown", (e) => {
        if (e.key === "Escape") close();
      });
    }
    update() {
      this.bubble.textContent = this.label;
    }
    disconnectedCallback() {
      clearTimeout(this.timer);
    }
  };

  // src/index.js
  var elements = { VeilSurface, VeilIcon, VeilButton, VeilIconButton, VeilField, VeilTextarea, VeilSearch, VeilCheck, VeilSwitch, VeilRadioGroup, VeilSlider, VeilStepper, VeilSelect, VeilMenu, VeilToolbar, VeilSegmented, VeilTabs, VeilDisclosure, VeilTree, VeilTable, VeilDialog, VeilSheet, VeilNotice, VeilToast, VeilProgress, VeilBadge, VeilEmpty, VeilTooltip };
  var tags = Object.freeze(Object.fromEntries(Object.entries(elements).map(([key, ctor]) => {
    const name = key.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
    if (!customElements.get(name)) customElements.define(name, ctor);
    return [key, name];
  })));
  function theme(root, { product = "forge", mode = "light", size = "auto", solid = false } = {}) {
    if (!["forge", "image", "wenque", "novel", "node"].includes(product)) throw new RangeError("Veil product");
    if (!["light", "dark"].includes(mode)) throw new RangeError("Veil mode");
    root.dataset.veil = product;
    root.dataset.vTheme = mode;
    if (size === "auto") delete root.dataset.vSize;
    else root.dataset.vSize = size;
    root.toggleAttribute("data-v-solid", solid);
  }
  return __toCommonJS(index_exports);
})();
