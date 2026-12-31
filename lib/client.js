window.__ModuleLoader__.load({id:"dsh-plugin-neon-glass-pet",factory(require){"use strict";const React=require("react");
"use strict";var __dshNeonGlassPet=(()=>{var $r=Object.create;var Ve=Object.defineProperty;var Ur=Object.getOwnPropertyDescriptor;var Hr=Object.getOwnPropertyNames;var Wr=Object.getPrototypeOf,Fr=Object.prototype.hasOwnProperty;var jr=(n,e,t)=>e in n?Ve(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var q=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var Yr=(n,e)=>{for(var t in e)Ve(n,t,{get:e[t],enumerable:!0})},an=(n,e,t,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of Hr(e))!Fr.call(n,i)&&i!==t&&Ve(n,i,{get:()=>e[i],enumerable:!(r=Ur(e,i))||r.enumerable});return n};var Ee=(n,e,t)=>(t=n!=null?$r(Wr(n)):{},an(e||!n||!n.__esModule?Ve(t,"default",{value:n,enumerable:!0}):t,n)),Gr=n=>an(Ve({},"__esModule",{value:!0}),n);var u=(n,e,t)=>jr(n,typeof e!="symbol"?e+"":e,t);var Di={};Yr(Di,{PLUGIN_MODULE_ID:()=>Ci,apply:()=>Or,inject:()=>Lr});var _r=Ee(q("react"),1);var O=Ee(q("react"),1),ue=q("react");var zr=Ee(q("react"),1);function be(n){if(typeof n!="function")return null;try{let e=n();return typeof e=="function"?e:null}catch{return null}}var Ae=q("react");function Q(n){return(0,Ae.useSyncExternalStore)(e=>n.subscribe(e),()=>n.getSnapshot(),()=>n.getSnapshot())}function ln(){let n="(prefers-reduced-motion: reduce)",[e,t]=(0,Ae.useState)(()=>{try{return typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia(n).matches===!0:!1}catch{return!1}});return(0,Ae.useEffect)(()=>{if(typeof window>"u"||typeof window.matchMedia!="function")return;let r=null;try{r=window.matchMedia(n)}catch{return}if(!r)return;let i=()=>{t(r?.matches===!0)};i();try{if(typeof r.addEventListener=="function")return r.addEventListener("change",i),()=>r?.removeEventListener("change",i);let o=r;return o.addListener?.(i),()=>o.removeListener?.(i)}catch{return}},[]),e}function Ke(n,e,t){if(typeof n=="function")try{return t?n(e,t):n(e)}catch{return}}function Ne(n,e,t){if(typeof n!="function")return t;try{let r=n(e);return r===void 0?t:r}catch{return t}}function _e(n,e,t){if(typeof n!="function")return t;try{let r=n(e);return r===void 0?t:r}catch{return t}}function dn(n){let{runtime:e}=n,t=Q(e.bridge.store),r=be(n.useDocumentPortal),i=n.sessionId??t.activeSessionId??"",o=Ke(n.useProjection,"agentTeam"),l=Ke(n.useProjection,"modelSelection"),a=Ne(n.useSession,F=>F?.subagent!==null&&F?.subagent!==void 0,!1),d=_e(n.useSessions,F=>F?.byId?.[i]?.origin==="subagent",!1),[m,h]=(0,ue.useState)(!1),[b,E]=(0,ue.useState)(!1),[y,D]=(0,ue.useState)(null),S=!n.sessionId||n.sessionId===t.activeSessionId,v=typeof n.useProjection=="function";(0,ue.useEffect)(()=>{n.sessionId&&!a&&!d&&e.setActiveSessionId(n.sessionId)},[e,n.sessionId,a,d]);let g=o&&typeof o=="object"?o:void 0,T=S?t.team:void 0,P=g?g.enabled===!0||g.mode?.enabled===!0:T?.enabled===!0,k=g!==void 0||T?.available===!0,W=a||d||S&&t.isSubagent,N=S?t.modelSelection:null,_=v?l!=null:N!=null,me=(l&&typeof l=="object"?l:null)??N,ae=me?me.lastUsed??null:null,ge=ae!=null,X=(0,ue.useCallback)(async F=>{if(!(!i||W)){E(!0),D(null);try{let he=await e.setTeamEnabled(i,F);he.ok?he.defaultSaveFailed&&D("\u5F53\u524D\u4F1A\u8BDD\u5DF2\u5207\u6362\uFF0C\u4F46\u672A\u80FD\u4FDD\u5B58\u56E2\u961F\u9ED8\u8BA4\u8BBE\u7F6E"):D("\u5207\u6362\u667A\u80FD\u4F53\u56E2\u961F\u534F\u4F5C\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5")}catch{D("\u5207\u6362\u667A\u80FD\u4F53\u56E2\u961F\u534F\u4F5C\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5")}finally{E(!1)}}},[e,i,W]),le=()=>{if(!(W||b||!k||!_)){if(P){if(ge){h(!0);return}X(!1);return}X(!0)}};(0,ue.useEffect)(()=>{(!P||W||!_)&&h(!1)},[P,W,_]);let V=m&&P&&!W&&_?O.createElement("div",{className:"ngp-modal-backdrop","data-testid":"ngp-team-confirm-backdrop",onPointerDown:F=>{F.target===F.currentTarget&&h(!1)}},O.createElement("div",{className:"ngp-modal",role:"dialog","aria-modal":"true","aria-labelledby":"ngp-team-confirm-title","data-testid":"ngp-team-confirm"},O.createElement("h3",{className:"ngp-modal-title",id:"ngp-team-confirm-title"},"\u786E\u8BA4\u5173\u95ED\u667A\u80FD\u4F53\u56E2\u961F\u534F\u4F5C\uFF1F"),O.createElement("p",{className:"ngp-modal-desc"},"\u5BF9\u8BDD\u8FC7\u7A0B\u4E2D\u5173\u95ED\u667A\u80FD\u4F53\u56E2\u961F\u534F\u4F5C\uFF0C\u5C06\u505C\u6B62\u5171\u4EAB\u4EFB\u52A1\u5DE5\u5177\u548C\u56E2\u961F\u534F\u8C03\u6307\u4EE4\u3002"),O.createElement("p",{className:"ngp-modal-warn"},"\u5173\u95ED\u540E\u53EF\u80FD\u5F71\u54CD\u7F13\u5B58\u590D\u7528\u3001\u589E\u52A0\u540E\u7EED token \u7528\u91CF\u4E0E\u5F00\u9500\uFF0C\u5E76\u5F71\u54CD\u5F53\u524D\u4EFB\u52A1\u7684\u534F\u4F5C\u6548\u679C\u3002"),y?O.createElement("p",{role:"alert",className:"ngp-modal-desc"},y):null,O.createElement("div",{className:"ngp-modal-actions"},O.createElement("button",{type:"button",className:"ngp-btn","data-testid":"ngp-team-confirm-cancel",disabled:b,onClick:()=>h(!1)},"\u53D6\u6D88"),O.createElement("button",{type:"button",className:"ngp-btn","data-primary":"true","data-testid":"ngp-team-confirm-ok",disabled:b,onClick:()=>{h(!1),X(!1)}},"\u786E\u8BA4\u5173\u95ED")))):null;return O.createElement(O.Fragment,null,W?O.createElement("span",{className:"ngp-team-switch","data-testid":"ngp-team-switch","data-locked":"true","data-enabled":P?"true":"false",role:"button","aria-disabled":"true","aria-label":"\u667A\u80FD\u4F53\u56E2\u961F\u534F\u4F5C\uFF1A\u7EE7\u627F\u56E2\u961F\uFF08\u5B50\u4F1A\u8BDD\u53EA\u8BFB\uFF09",title:"\u5B50\u4F1A\u8BDD\u7EE7\u627F\u4E3B\u4F1A\u8BDD\u7684\u56E2\u961F\u8BBE\u7F6E"},O.createElement("span",{className:"ngp-team-dot","aria-hidden":"true"}),"\u7EE7\u627F\u56E2\u961F",O.createElement("span",{className:"ngp-team-lock","aria-hidden":"true"},"\u{1F512}")):O.createElement("button",{type:"button",className:"ngp-team-switch","data-testid":"ngp-team-switch","data-locked":"false","data-enabled":P?"true":"false","aria-pressed":P,"aria-busy":b||void 0,"data-model-known":_?"true":"false",disabled:b||!k||!_,title:k?_?P?"\u5173\u95ED\u667A\u80FD\u4F53\u56E2\u961F\u534F\u4F5C":"\u5F00\u542F\u667A\u80FD\u4F53\u56E2\u961F\u534F\u4F5C":"\u6A21\u578B\u9009\u62E9\u4FE1\u606F\u52A0\u8F7D\u4E2D\u2026":"\u5F53\u524D\u4F1A\u8BDD\u4E0D\u652F\u6301\u667A\u80FD\u4F53\u56E2\u961F\u534F\u4F5C",onClick:le},O.createElement("span",{className:"ngp-team-dot","aria-hidden":"true"}),P?"\u56E2\u961F\u5DF2\u5F00\u542F":"\u56E2\u961F\u534F\u4F5C"),y&&!m?O.createElement("span",{className:"ngp-inline-error",role:"alert","data-testid":"ngp-team-error"},y):null,V?r?O.createElement(r,null,V):V:null)}var I=Ee(q("react"),1),R=q("react");var cn="dsh-plugin-neon-glass-pet",un="dsh-ngp:preferences:v1",st={glass:"dsh-ngp-style-glass",neon:"dsh-ngp-style-neon",ui:"dsh-ngp-style-ui"};var pe="dsh-ngp-aurora-backdrop",Se="dsh-ngp-grain-overlay",pn=4,fn=3e3,mn=450,gn=900,Mt=2500,Le=4e3,qe=36,Oe=36,hn=36,bn=36,Sn=4,vn=58,yn=20,xn=12,wn=2,Ct=4,En=5,Xr=140,Tn=560,Pn=680,Rn=160,Dt=180,In=1,Bn=3e3,kn=1800,Mn=5,Cn=2200,At=520,Nt=3,_t=20,Dn=1,An=3;var fe={material:"matte",petSpecies:"whale",neonEnabled:!0,auroraEnabled:!0,petEnabled:!0,shiny:!1,affinity:0,treats:Nt},Nn=[{value:"matte",label:"\u78E8\u7802\u73BB\u7483",shortLabel:"\u78E8\u7802",description:"\u9AD8\u96FE\u5EA6\u67D4\u5149\u78E8\u7802 + \u7EC6\u5FAE\u566A\u70B9\u7EB9\u7406\uFF08\u9ED8\u8BA4\uFF09"},{value:"liquid",label:"\u901A\u900F\u73BB\u7483",shortLabel:"\u901A\u900F",description:"\u8F7B\u76C8\u9AD8\u900F\u6298\u5C04\u9AD8\u5149\uFF0C\u900F\u51FA\u66F4\u591A\u6D41\u5149\u5C42\u6B21"},{value:"solid",label:"\u7EAF\u8272\u964D\u7EA7",shortLabel:"\u7EAF\u8272",description:"\u5173\u95ED\u80CC\u666F\u6A21\u7CCA\uFF0C\u9AD8\u5BF9\u6BD4\u5EA6\u96F6\u900F\u660E\u964D\u7EA7\u6A21\u5F0F"}],_n=[{value:"whale",label:"\u50CF\u7D20\u5C0F\u9CB8\u9C7C",emoji:"\u{1F433}"},{value:"cat",label:"\u50CF\u7D20\u5C0F\u6A58\u732B",emoji:"\u{1F431}"},{value:"otter",label:"\u50CF\u7D20\u5C0F\u6C34\u736D",emoji:"\u{1F9A6}"}],Lt={whale:"\u5C0F\u9CB8\u9C7C",cat:"\u5C0F\u6A58\u732B",otter:"\u5C0F\u6C34\u736D"},Ot=["minimal","low","medium","high","max"],$t={minimal:"Minimal",low:"Low",medium:"Medium",high:"High",max:"Max"},ve={off:{tier:"off",label:"\u5173\u95ED\u63A8\u7406",shortLabel:"\u5173",description:"\u51B0\u5DDD\u51B0\u84DD\u5FAE\u6D41\u5149 \xB7 \u5173\u95ED\u63A8\u7406",colors:["#7dd3fc","#38bdf8","#bae6fd","#e0f2fe"],speedSec:7.5,idleSpeedSec:16.5,glowIntensity:.5},minimal:{tier:"minimal",label:"\u6781\u7B80",shortLabel:"\u6781\u7B80",description:"\u51B0\u84DD\u5FAE\u6D41\u5149 \xB7 \u5FEB\u901F\u76F4\u7B54",colors:["#7dd3fc","#38bdf8","#bae6fd","#e0f2fe"],speedSec:7.5,idleSpeedSec:16.5,glowIntensity:.5},low:{tier:"low",label:"\u8F7B\u91CF",shortLabel:"\u8F7B",description:"\u8584\u8377\u9752\u6D41\u5149 \xB7 \u8F7B\u5EA6\u63A8\u7406",colors:["#34d399","#2dd4bf","#22d3ee","#6ee7b7"],speedSec:4.8,idleSpeedSec:10.56,glowIntensity:.65},medium:{tier:"medium",label:"\u5747\u8861",shortLabel:"\u4E2D",description:"\u7535\u5149\u84DD\u7D2B\u6D41\u5149 \xB7 \u5747\u8861\u601D\u8003",colors:["#3b82f6","#6366f1","#818cf8","#38bdf8"],speedSec:3,idleSpeedSec:6.6,glowIntensity:.8},high:{tier:"high",label:"\u6DF1\u5EA6",shortLabel:"\u9AD8",description:"\u9713\u8679\u7D2B\u6D0B\u7EA2\u6D41\u5149 \xB7 \u6DF1\u5EA6\u63A8\u7406",colors:["#a855f7","#ec4899","#d946ef","#8b5cf6"],speedSec:1.6,idleSpeedSec:3.52,glowIntensity:.92},max:{tier:"max",label:"\u6781\u9650",shortLabel:"\u6781",description:"\u70BD\u91D1\u8679\u5F69\u8109\u51B2 \xB7 \u6EE1\u8F7D\u63A8\u7406",colors:["#f59e0b","#f43f5e","#d946ef","#fde047"],speedSec:.85,idleSpeedSec:1.87,glowIntensity:1}},Ln=.42;var On=["dragging","patting","error","done","tool","streaming","thinking","idle"],$n={thinking:"\u601D\u8003\u4E2D\u2026",tool:"\u6267\u884C\u547D\u4EE4\u4E2D\u2026",done:"\u6536\u5DE5\uFF01"},Un={idle:500,thinking:420,tool:180,streaming:200,done:160,error:140,dragging:Xr,patting:200};var G=class{constructor(e){u(this,"value");u(this,"listeners",new Set);u(this,"getSnapshot",()=>this.value);u(this,"subscribe",e=>(this.listeners.add(e),()=>{this.listeners.delete(e)}));this.value=e}set(e){let t=typeof e=="function"?e(this.value):e;if(!Object.is(t,this.value)){this.value=t;for(let r of[...this.listeners])try{r()}catch{}}}notify(){for(let e of[...this.listeners])try{e()}catch{}}},$e=class{constructor(){u(this,"timeouts",new Set);u(this,"intervals",new Set)}setTimeout(e,t){let r=setTimeout(()=>{this.timeouts.delete(r);try{e()}catch{}},Math.max(0,t));return this.timeouts.add(r),r}clearTimeout(e){e&&(this.timeouts.delete(e),clearTimeout(e))}setInterval(e,t){let r=setInterval(()=>{try{e()}catch{}},Math.max(1,t));return this.intervals.add(r),r}clearInterval(e){e&&(this.intervals.delete(e),clearInterval(e))}get activeCount(){return this.timeouts.size+this.intervals.size}clearAll(){for(let e of this.timeouts)clearTimeout(e);for(let e of this.intervals)clearInterval(e);this.timeouts.clear(),this.intervals.clear()}};var Vr=["--dsh-neon-color-1","--dsh-neon-color-2","--dsh-neon-color-3","--dsh-neon-color-4","--dsh-neon-speed","--dsh-neon-idle-speed","--dsh-neon-sweep-speed","--dsh-neon-idle-sweep-speed","--dsh-neon-glow","--dsh-neon-opacity"],Kr=/^(off|none|disabled|0|no|关闭|關閉|关|關|不推理|无|無|无推理)$/i;function Hn(n){let e=n.trim().toLowerCase();return e?Kr.test(e)?"off":e==="minimal"||e==="min"?"minimal":e==="low"||e==="light"?"low":e==="medium"||e==="med"||e==="normal"||e==="default"?"medium":e==="high"||e==="deep"?"high":e==="max"||e==="maximum"||e==="xhigh"||e==="extreme"||e==="ultra"?"max":null:null}function Ue(n,e=[]){if(typeof n=="string"&&n.trim()){let t=Hn(n);if(t)return t}if(e.length>0){let t=typeof n=="string"?e.indexOf(n):-1;if(t>=0){let r=Hn(e[t]??"");if(r)return r;if(e.length===1)return"medium";let i=Math.round(t/(e.length-1)*(Ot.length-1));return Ot[i]??"medium"}}return"medium"}function qr(n){let e=ve[n]??ve.medium;return{"--dsh-neon-color-1":e.colors[0],"--dsh-neon-color-2":e.colors[1],"--dsh-neon-color-3":e.colors[2],"--dsh-neon-color-4":e.colors[3],"--dsh-neon-speed":`${e.speedSec}s`,"--dsh-neon-idle-speed":`${e.idleSpeedSec}s`,"--dsh-neon-sweep-speed":`${Number((e.speedSec*.55).toFixed(3))}s`,"--dsh-neon-idle-sweep-speed":`${Number((e.idleSpeedSec*.55).toFixed(3))}s`,"--dsh-neon-glow":String(e.glowIntensity)}}function Wn(){return`
@property --dsh-neon-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}

@keyframes dsh-ngp-neon-spin {
  to { --dsh-neon-angle: 360deg; }
}

@keyframes dsh-ngp-neon-done-flash {
  0% { filter: drop-shadow(0 0 0 rgba(34, 197, 94, 0)); }
  35% { filter: drop-shadow(0 0 18px rgba(34, 197, 94, 0.95)); }
  100% { filter: drop-shadow(0 0 4px rgba(34, 197, 94, 0.35)); }
}

@keyframes dsh-ngp-neon-error-pulse {
  0%, 100% { opacity: 0.55; filter: drop-shadow(0 0 4px rgba(239, 68, 68, 0.55)); }
  50% { opacity: 1; filter: drop-shadow(0 0 18px rgba(239, 68, 68, 0.95)); }
}

/* Prism \u5149\u5B66\u98CE\u706F\u6761\uFF1A\u9510\u5229 2px \u6298\u5149\u73AF + \u56DB\u89D2\u68F1\u955C\u9AD8\u5149\u70B9 + \u53CC\u5C42\u8272\u6563 bloom + \u767D\u8272\u7126\u6563\u626B\u5149\u3002
   \u914D\u8272\u53EA\u4F7F\u7528\u5F53\u524D\u6863\u4F4D\u7684 --dsh-neon-color-* \u4E0E\u767D\u8272\u9AD8\u5149\uFF0C\u4E0D\u5F15\u5165\u56FA\u5B9A\u7D2B\u7F57\u5170\u8272\u3002 */
.ngp-neon-frame {
  position: fixed;
  pointer-events: none;
  z-index: 64;
  box-sizing: border-box;
  border-radius: 22px;
  padding: 2px;
  background:
    radial-gradient(circle at 14px 14px, rgba(255, 255, 255, 0.96) 0 1.2px, rgba(255, 255, 255, 0) 3.4px),
    radial-gradient(circle at calc(100% - 14px) 14px, rgba(255, 255, 255, 0.92) 0 1.2px, rgba(255, 255, 255, 0) 3.4px),
    radial-gradient(circle at 14px calc(100% - 14px), rgba(255, 255, 255, 0.9) 0 1.2px, rgba(255, 255, 255, 0) 3.4px),
    radial-gradient(circle at calc(100% - 14px) calc(100% - 14px), rgba(255, 255, 255, 0.96) 0 1.2px, rgba(255, 255, 255, 0) 3.4px),
    conic-gradient(
      from var(--dsh-neon-angle),
      var(--dsh-neon-color-1, #3b82f6),
      var(--dsh-neon-color-2, #6366f1),
      var(--dsh-neon-color-3, #818cf8),
      var(--dsh-neon-color-4, #38bdf8),
      var(--dsh-neon-color-1, #3b82f6)
    );
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  mask-composite: exclude;
  opacity: var(--dsh-neon-opacity, 0.42);
  animation: dsh-ngp-neon-spin var(--dsh-neon-idle-speed, 6.6s) linear infinite;
  filter:
    drop-shadow(0 0 calc(5px * var(--dsh-neon-glow, 0.8)) var(--dsh-neon-color-2, #6366f1))
    drop-shadow(0 0 calc(16px * var(--dsh-neon-glow, 0.8)) var(--dsh-neon-color-1, #3b82f6));
  transition: opacity 260ms ease;
  will-change: opacity;
}

/* \u7126\u6563\u626B\u5149\uFF1A\u767D\u8272\u9AD8\u5149\u6CBF\u73AF\u53CD\u5411\u626B\u8FC7\uFF08\u6A21\u62DF\u68F1\u955C\u6298\u5149\u8272\u6563\uFF09 */
.ngp-neon-frame::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: inherit;
  background: conic-gradient(
    from var(--dsh-neon-angle),
    rgba(255, 255, 255, 0) 0deg,
    rgba(255, 255, 255, 0.92) 26deg,
    rgba(255, 255, 255, 0.18) 46deg,
    rgba(255, 255, 255, 0) 72deg,
    rgba(255, 255, 255, 0) 172deg,
    rgba(255, 255, 255, 0.72) 204deg,
    rgba(255, 255, 255, 0) 236deg,
    rgba(255, 255, 255, 0) 360deg
  );
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  mask-composite: exclude;
  animation: dsh-ngp-neon-spin var(--dsh-neon-idle-sweep-speed, 3.6s) linear infinite reverse;
  mix-blend-mode: screen;
  opacity: 0.6;
  pointer-events: none;
}

html[data-ngp-neon-enabled="off"] .ngp-neon-frame {
  display: none;
}

html[data-ngp-neon-state="idle"] .ngp-neon-frame {
  animation-duration: var(--dsh-neon-idle-speed, 6.6s);
  opacity: 0.42;
}

html[data-ngp-neon-state="idle"] .ngp-neon-frame::before {
  animation-duration: var(--dsh-neon-idle-sweep-speed, 3.6s);
  opacity: 0.55;
}

html[data-ngp-neon-state="running"] .ngp-neon-frame {
  animation-duration: var(--dsh-neon-speed, 3s);
  opacity: 1;
}

html[data-ngp-neon-state="running"] .ngp-neon-frame::before {
  animation-duration: var(--dsh-neon-sweep-speed, 1.65s);
  opacity: 1;
}

html[data-ngp-neon-state="done"] .ngp-neon-frame {
  --dsh-neon-color-1: #22c55e;
  --dsh-neon-color-2: #4ade80;
  --dsh-neon-color-3: #86efac;
  --dsh-neon-color-4: #10b981;
  animation: dsh-ngp-neon-spin var(--dsh-neon-speed, 3s) linear infinite,
    dsh-ngp-neon-done-flash 900ms ease-out both;
  animation-duration: var(--dsh-neon-speed, 3s), 900ms;
  opacity: 1;
}

html[data-ngp-neon-state="done"] .ngp-neon-frame::before {
  animation-duration: var(--dsh-neon-sweep-speed, 1.65s);
  opacity: 1;
}

html[data-ngp-neon-state="error"] .ngp-neon-frame {
  background:
    radial-gradient(circle at 14px 14px, rgba(255, 255, 255, 0.92) 0 1.2px, rgba(255, 255, 255, 0) 3.4px),
    radial-gradient(circle at calc(100% - 14px) 14px, rgba(255, 255, 255, 0.9) 0 1.2px, rgba(255, 255, 255, 0) 3.4px),
    radial-gradient(circle at 14px calc(100% - 14px), rgba(255, 255, 255, 0.88) 0 1.2px, rgba(255, 255, 255, 0) 3.4px),
    radial-gradient(circle at calc(100% - 14px) calc(100% - 14px), rgba(255, 255, 255, 0.92) 0 1.2px, rgba(255, 255, 255, 0) 3.4px),
    conic-gradient(
      from var(--dsh-neon-angle),
      #ef4444,
      #f97316,
      #ef4444,
      #b91c1c,
      #ef4444
    );
  animation: dsh-ngp-neon-spin var(--dsh-neon-speed, 3s) linear infinite,
    dsh-ngp-neon-error-pulse 700ms ease-in-out infinite;
  opacity: 1;
}

html[data-ngp-neon-state="error"] .ngp-neon-frame::before {
  animation-duration: var(--dsh-neon-sweep-speed, 1.65s);
  opacity: 1;
}

@media (prefers-reduced-motion: reduce) {
  .ngp-neon-frame,
  .ngp-neon-frame::before {
    animation: none !important;
  }
}
`.trim()}var at=class{constructor(e=typeof document<"u"?document:void 0){u(this,"store",new G({enabled:!0,tier:"medium",basePhase:"idle",phase:"idle"}));u(this,"timers",new $e);u(this,"pulse",null);u(this,"pulseTimer",null);u(this,"disposed",!1);u(this,"doc");this.doc=e}start(){this.apply()}setEnabled(e){this.store.getSnapshot().enabled!==e&&(this.store.set({...this.store.getSnapshot(),enabled:e}),this.apply())}setTier(e){this.store.getSnapshot().tier!==e&&(this.store.set({...this.store.getSnapshot(),tier:e}),this.apply())}setBasePhase(e){this.store.getSnapshot().basePhase!==e&&(e==="running"&&this.pulse==="error"&&this.clearPulseInternal(),this.store.set({...this.store.getSnapshot(),basePhase:e,phase:this.pulse??e}),this.apply())}pulseDone(){this.setPulse("done",gn)}pulseError(e=Le){this.setPulse("error",e)}clearPulse(){this.clearPulseInternal(),this.store.set({...this.store.getSnapshot(),phase:this.store.getSnapshot().basePhase}),this.apply()}dispose(){if(this.disposed)return;this.disposed=!0,this.timers.clearAll(),this.pulseTimer=null,this.pulse=null;let e=this.doc?.documentElement;if(e){for(let t of["data-ngp-neon-enabled","data-ngp-neon-tier","data-ngp-neon-state","data-ngp-neon-speed"])e.removeAttribute(t);for(let t of Vr)e.style.removeProperty(t)}}setPulse(e,t){this.disposed||(this.pulseTimer&&(this.timers.clearTimeout(this.pulseTimer),this.pulseTimer=null),this.pulse=e,this.store.set({...this.store.getSnapshot(),phase:e}),this.apply(),this.pulseTimer=this.timers.setTimeout(()=>{this.pulseTimer=null,!this.disposed&&(this.pulse=null,this.store.set({...this.store.getSnapshot(),phase:this.store.getSnapshot().basePhase}),this.apply())},t))}clearPulseInternal(){this.pulseTimer&&(this.timers.clearTimeout(this.pulseTimer),this.pulseTimer=null),this.pulse=null}apply(){if(this.disposed)return;let e=this.doc?.documentElement;if(!e)return;let t=this.store.getSnapshot(),r=ve[t.tier]??ve.medium;e.setAttribute("data-ngp-neon-enabled",t.enabled?"on":"off"),e.setAttribute("data-ngp-neon-tier",t.tier),e.setAttribute("data-ngp-neon-state",t.phase);let i=qr(t.tier);for(let[l,a]of Object.entries(i))e.style.setProperty(l,a);let o=t.enabled?t.phase==="idle"?String(Ln):"1":"0";e.style.setProperty("--dsh-neon-opacity",o),e.setAttribute("data-ngp-neon-speed",`${r.speedSec}`)}};function Qe(n,e){try{return n?.get?.(e)}catch{return}}function Fn(n,e){return n&&typeof n.dispose=="function"?n:typeof n=="function"?{dispose:n}:e}function jn(n){if(!(!n||typeof n.dispose!="function"))try{let e=n.dispose();e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}}function Ht(n){let e=!1;return()=>{e||(e=!0,n())}}function ye(n,e,t,r){let i=!1,o=null,l=null,a=()=>{let m=o;if(o=null,!!m)try{m()}catch{}},d=(m,h)=>{if(!(i||m===void 0||m===null)){a();try{let b=t(m,h);typeof b=="function"&&(o=Ht(b))}catch{o=null}}};if(typeof n.inject=="function")try{let m=n.inject([e],h=>{if(i)return;let b=Qe(h,e)??r?.(h);if(b!=null)try{let E=t(b,h??n);if(typeof E!="function")return;let y=Ht(E);return o=y,y}catch{o=null;return}});l=Fn(m,l)}catch{let m=r?r(n):Qe(n,e);d(m,n)}else{let m=r?r(n):Qe(n,e);d(m,n)}return()=>{if(i)return;i=!0,a();let m=l;l=null,jn(m)}}function Ut(n,e){let t=Qe(n,e);if(t!=null)return t;try{let r=n[e];if(r!=null)return r}catch{}if(e.startsWith("remote:")){let r=e.slice(7);try{let o=Qe(n,"remote")?.[r];if(o!=null)return o}catch{}}}function lt(n,e,t){let r=!1,i=null,o=null,l=()=>{let d=i;if(i=null,!!d)try{d()}catch{}},a=d=>{if(!(r||!d)){l();try{let m=t(d);if(typeof m!="function")return;let h=Ht(m);return i=h,h}catch{i=null;return}}};if(typeof n.inject=="function")try{let d=n.inject(["remote",e],m=>{if(r)return;let h=Ut(m??n,e);return a(h)});o=Fn(d,o)}catch{a(Ut(n,e))}else a(Ut(n,e));return()=>{if(r)return;r=!0,l();let d=o;o=null,jn(d)}}var Ft={supported:!1,provider:null,model:null,modelName:null,effortId:null,defaultEffort:null,efforts:[],tier:"minimal",label:"Standard"};function Yn(n,e){try{return n.get?.(e)}catch{return}}function Wt(n,e){let t=!1;try{t=typeof n[e]=="function"}catch{t=!1}return t?(...r)=>{let i=n,o=i[e];if(typeof o!="function")throw new Error(`remote namespace method unavailable: ${e}`);return o.apply(i,r)}:null}function Qr(n){try{return typeof n()=="function"}catch{return!1}}function Gn(n,e){if(!(!n||!e))try{let t=n;return typeof t.get=="function"?t.get(e):n[e]}catch{return}}function Xn(n){if(!n)return[];if(Array.isArray(n))return n.filter(e=>!!e&&typeof e=="object"&&typeof e.id=="string");if(typeof n=="object"){let e=n;return Array.isArray(e.items)?Xn(e.items):Object.entries(e).filter(([,t])=>!!t&&typeof t=="object").map(([t,r])=>({id:t,...r}))}return[]}function Zr(n){if(n==="running"||n==="done"||n==="error"||n==="attention"||n==="idle")return n;if(n==="completed"||n==="complete")return"done";if(n==="failed")return"error"}function Jr(n){let e=n.replace(/^child[-_:]/i,"");return e.length>10?`${e.slice(0,8)}\u2026`:e}function ei(n,e,t){if(n.length===0)return null;let r=n.filter(i=>i.status==="deleted"?!1:i.ownerId&&i.ownerId===e?!0:!!i.ownerName&&!!t&&i.ownerName===t);return r.length===0?null:r.find(i=>i.status!=="completed")??r[0]??null}function jt(n){if(!n)return null;let e=n.next??n.lastUsed??null;return e&&typeof e=="object"?e:null}function Yt(...n){for(let e of n)if(Array.isArray(e)&&e.length>0)return e;return[]}function Gt(n){let e=n.selection;if(!e)return{...Ft};let t=e.provider??e.providerId??null,r=e.model??e.modelId??null;if(!t||!r)return{...Ft};let i=n.groups.find(y=>y.id===t)?.models.find(y=>y.id===r),o=i?.reasoning,l=Array.isArray(o?.efforts)?o.efforts.map(y=>({id:y.id,name:y.name||y.id,description:y.description})):[],a=o?.defaultEffort??null,d=e.reasoningEffort??e.effort??a??l[0]?.id??null,m=l.map(y=>y.id),h=Ue(d,m),b=l.length>=2,E=l.find(y=>y.id===d)?.name??d??"Standard";return{supported:b,provider:t,model:r,modelName:i?.name??e.modelName??r,effortId:d,defaultEffort:a,efforts:l,tier:h,label:b?E:"Standard"}}function dt(n,e){return!n||!e?null:n.projectionsBySession?.[e]?.values??null}function zn(n){let e=n?.byId??{};return Object.values(e).find(t=>(t?.retainedBy?.mainView??0)>0)?.id??null}var ct=class{constructor(e){this.ctx=e;u(this,"store",new G({activeSessionId:null,running:!1,error:!1,errorTick:0,isSubagent:!1,effort:Ft,team:{available:!1,enabled:!1,tasks:[]},modelSelection:null,subagents:[],toolActive:!1,toolName:"",streaming:!1,thinking:!1,turnDraft:""}));u(this,"sessions");u(this,"modelDirectories");u(this,"remote");u(this,"statuses");u(this,"agentTeamsNamespace");u(this,"sessionNamespace");u(this,"subagentsNamespace");u(this,"explicitActiveId",null);u(this,"sidebarMountedId");u(this,"remoteRunning",new Map);u(this,"signals",new Map);u(this,"errorTick",0);u(this,"lastErrorSessionId",null);u(this,"directory",null);u(this,"directorySessionId",null);u(this,"unsubscribeDirectory",null);u(this,"cleanups",[]);u(this,"started",!1);u(this,"disposed",!1)}start(){this.disposed||this.started||(this.started=!0,this.bindStatusService(),this.bindSessionsService(),this.bindModelDirectoriesService(),this.bindRemoteService(),this.bindRemoteNamespaces(),this.bindSidebarRightService(),this.recompute())}dispose(){if(!this.disposed){this.disposed=!0,this.unsubscribeDirectory?.(),this.unsubscribeDirectory=null,this.directory=null;for(let e of this.cleanups.splice(0))try{e()}catch{}this.signals.clear(),this.remoteRunning.clear()}}bindStatusService(){let e=r=>Yn(r,"uiSession:sessionStatus")??Yn(r,"uiSession")?.sessionStatus,t=ye(this.ctx,"uiSession:sessionStatus",r=>{let i=()=>{try{this.statuses=r.getSnapshot?.()}catch{}this.recompute()};i();let o;return typeof r.subscribe=="function"&&(o=this.safeSubscribe(r.subscribe.bind(r),i)??void 0),()=>{try{o?.()}catch{}this.statuses=void 0,this.recompute()}},e);this.cleanups.push(t)}bindSessionsService(){let e=ye(this.ctx,"sessions",t=>{this.sessions=t;let r=[],i=t.list;if(i&&typeof i.getSnapshot=="function"&&typeof i.subscribe=="function"){let o=this.safeSubscribe(i.subscribe.bind(i),()=>this.recompute());o&&r.push(o)}else if(typeof t.subscribe=="function"){let o=this.safeSubscribe(t.subscribe.bind(t),()=>this.recompute());o&&r.push(o)}return this.recompute(),()=>{for(let o of r)try{o()}catch{}this.sessions=void 0,this.recompute()}});this.cleanups.push(e)}bindModelDirectoriesService(){let e=ye(this.ctx,"modelDirectories",t=>{this.modelDirectories=t;let r;try{let i=t.catalogState?.subscribe?.(()=>this.recompute());typeof i=="function"&&(r=i)}catch{r=void 0}return this.recompute(),()=>{try{r?.()}catch{}this.unsubscribeDirectory?.(),this.unsubscribeDirectory=null,this.directory=null,this.directorySessionId=null,this.modelDirectories=void 0,this.recompute()}});this.cleanups.push(e)}bindRemoteService(){let e=ye(this.ctx,"remote",t=>{this.remote=t;let r=[];try{let i=t.$on?.("api-session/status",(o,l)=>{typeof o=="string"&&(this.remoteRunning.set(o,l===!0),this.recompute())});typeof i=="function"&&r.push(i)}catch{}try{let i=t.$on?.("api-session/error",o=>{typeof o=="string"&&(this.lastErrorSessionId=o),this.errorTick+=1,this.recompute()});typeof i=="function"&&r.push(i)}catch{}return this.recompute(),()=>{for(let i of r)try{i()}catch{}this.remote=void 0,this.recompute()}});this.cleanups.push(e)}bindRemoteNamespaces(){this.cleanups.push(lt(this.ctx,"remote:agentTeams",e=>{let t=Wt(e,"setEnabled");if(!t){this.agentTeamsNamespace=void 0;return}return this.agentTeamsNamespace={setEnabled:(r,i)=>t(r,i)},this.recompute(),()=>{this.agentTeamsNamespace=void 0,this.recompute()}})),this.cleanups.push(lt(this.ctx,"remote:session",e=>{let t=Wt(e,"selectModel");if(!t){this.sessionNamespace=void 0;return}return this.sessionNamespace={selectModel:r=>t(r)},()=>{this.sessionNamespace=void 0}})),this.cleanups.push(lt(this.ctx,"remote:subagents",e=>{let t=Wt(e,"selectModelByUser");if(!t){this.subagentsNamespace=void 0;return}return this.subagentsNamespace={selectModelByUser:r=>t(r)},()=>{this.subagentsNamespace=void 0}}))}bindSidebarRightService(){let e=ye(this.ctx,"sidebarRight",t=>{let r=[],i=t.mounted,o=()=>{try{let l=i?.getSnapshot?.();this.sidebarMountedId=typeof l=="string"&&l.length>0?l:void 0}catch{this.sidebarMountedId=void 0}};if(i&&typeof i.getSnapshot=="function"&&(o(),this.explicitActiveId&&this.sidebarMountedId&&this.explicitActiveId!==this.sidebarMountedId&&(this.explicitActiveId=null),typeof i.subscribe=="function")){let l=this.safeSubscribe(i.subscribe.bind(i),()=>{o(),this.explicitActiveId&&this.sidebarMountedId&&this.explicitActiveId!==this.sidebarMountedId&&(this.explicitActiveId=null),this.recompute()});l&&r.push(l)}return this.recompute(),()=>{for(let l of r)try{l()}catch{}this.sidebarMountedId=void 0,this.recompute()}});this.cleanups.push(e)}getErrorTick(){return this.errorTick}getErrorSessionId(){return this.lastErrorSessionId}getSnapshot(){return this.store.getSnapshot()}getActiveSessionId(){return this.store.getSnapshot().activeSessionId}getDirectory(){return this.directory}getSessionsService(){return this.sessions}getRemoteService(){return this.remote}getAgentTeamsNamespace(){return this.agentTeamsNamespace}getSessionNamespace(){return this.sessionNamespace}getSubagentsNamespace(){return this.subagentsNamespace}getModelDirectoriesService(){return this.modelDirectories}getCatalogGroups(){try{let e=this.modelDirectories?.catalogState?.getSnapshot?.();return Array.isArray(e?.value?.groups)?e.value.groups:[]}catch{return[]}}getSessionProjection(e,t){if(!e)return;let r=dt(this.readListState(),e);return r?r[t]:void 0}isSubagentSession(e){if(!e)return!1;let r=this.readListState()?.byId?.[e];if(r&&(r.origin==="subagent"||r.parentId)||this.signals.get(e)?.isSubagent===!0)return!0;try{if(this.sessions?.subagentAddress?.(e))return!0}catch{}return this.getActiveSessionId()===e&&this.store.getSnapshot().isSubagent}setActiveSessionId(e){let t=typeof e=="string"&&e.length>0?e:null;if(t===null){if(this.explicitActiveId===null)return;this.explicitActiveId=null,this.recompute();return}if(this.isSubagentSessionInternal(t))return;let r=this.readListState(),i=zn(r);this.sidebarMountedId&&this.sidebarMountedId!==t||i&&i!==t||this.explicitActiveId!==t&&(this.explicitActiveId=t,this.recompute())}setSessionSignal(e,t){if(!e)return;let r=this.signals.get(e)??{},i={...r,...t};r.running===i.running&&r.hasError===i.hasError&&r.isSubagent===i.isSubagent&&r.turnDraft===i.turnDraft&&r.chatSignal===i.chatSignal||(this.signals.set(e,i),this.getActiveSessionId()===e&&this.recompute())}clearSessionSignal(e){e&&this.signals.delete(e)&&this.getActiveSessionId()===e&&this.recompute()}safeSubscribe(e,t){try{let r=e(t);return typeof r=="function"?r:()=>{}}catch{return null}}readListState(){let e=this.sessions;if(!e)return null;try{if(e.list&&typeof e.list.getSnapshot=="function")return e.list.getSnapshot()??null;if(typeof e.getState=="function")return e.getState()??null;if(e.state)return e.state}catch{return null}return null}isSubagentSessionInternal(e){let r=this.readListState()?.byId?.[e];if(r&&(r.origin==="subagent"||r.parentId)||this.signals.get(e)?.isSubagent===!0)return!0;try{if(this.sessions?.subagentAddress?.(e))return!0}catch{}return!1}bindDirectory(e){if(!(e===this.directorySessionId&&(this.directory!==null||!this.modelDirectories))&&(e!==this.directorySessionId&&(this.unsubscribeDirectory?.(),this.unsubscribeDirectory=null,this.directory=null,this.directorySessionId=e),!(!e||!this.modelDirectories)))try{let t=this.modelDirectories.directoryFor?.(e);if(!t)return;this.directory=t;let r=t.store;r&&typeof r.subscribe=="function"&&(this.unsubscribeDirectory=this.safeSubscribe(r.subscribe.bind(r),()=>this.recompute()));try{let i=t.load?.();i&&typeof i.catch=="function"&&i.catch(()=>{})}catch{}}catch{this.directory=null}}resolveActiveId(e){let t=e?.byId??{},r=zn(e),i=e,o=i?.activeId??i?.currentId??i?.selectedId??null,l=null;try{l=this.sessions?.getActiveSessionId?.()??this.sessions?.activeSessionId??null}catch{l=null}if(this.sidebarMountedId)return this.sidebarMountedId;if(r)return r;if(this.explicitActiveId&&!this.isSubagentSessionInternal(this.explicitActiveId))return this.explicitActiveId;if(o)return o;if(l)return l;let a=Object.values(t).filter(m=>m&&m.origin!=="subagent"&&!m.parentId);if(a.length===1)return a[0]?.id??null;let d=e?.ids;return Array.isArray(d)&&d.length===1?d[0]??null:null}resolveEffort(e){let t=this.directory?.store?.getSnapshot?.(),r=t?.current??jt(e),i=Yt(t?.groups,this.getCatalogGroups(),this.directory?.catalogState?.groups);return Gt({selection:r,groups:i})}resolveTeam(e,t){let r=dt(this.readListState(),t)??null,i=r?.agentTeam,o=Array.isArray(i?.tasks)?i.tasks.filter(m=>!!m&&typeof m=="object"):[],l=i?.enabled===!0||i?.mode?.enabled===!0,a=Qr(()=>this.remote?.agentTeams?.setEnabled);return{team:{available:i!==void 0||this.agentTeamsNamespace!==void 0||a,enabled:l,tasks:o},projection:r?.modelSelection??e}}resolveSubagents(e,t,r){if(!e||!t)return[];let i=dt(e,t),o=Xn(i?.subagentCatalog),l=e.byId??{},a=[];for(let d of o){let m=d.id;if(!m)continue;let h=l[m],b=Gn(this.statuses,m),E=Zr(d.status),y=b?.running??h?.running??(E!==void 0?E==="running":d.isRunning??d.active??!1),S=h?.projectionValues?.subagentTiming?.lastTurnCompleted===!0||E==="done"||typeof d.completedAt=="number",v=b?.completionFailed===!0||E==="error"||!!d.error,g=E==="attention"||d.needsAttention===!0,T=y?"running":v?"error":g?"attention":S?"done":"idle",P=d.name||d.label||d.title||Jr(m),k=ei(r,m,d.name);a.push({id:m,parentId:t,name:P,label:d.label||d.name||P,role:d.role||d.name||d.label||d.mode||"worker",mode:d.mode||"unknown",status:T,taskSubject:k?k.subject??k.title??null:null})}return a}recompute(){if(this.disposed)return;let e=this.readListState(),t=this.resolveActiveId(e);this.bindDirectory(t);let r=t?e?.byId?.[t]:void 0,i=Gn(this.statuses,t),o=t?this.signals.get(t):void 0,l=dt(e,t),a=o?.running??(t?this.remoteRunning.get(t):void 0)??i?.running??r?.running??r?.isRunning??!1,d=o?.hasError===!0||i?.completionFailed===!0||r?.error!=null,m=o?.isSubagent===!0||(t?r?.origin==="subagent":!1),h=l?.modelSelection??null,{team:b,projection:E}=this.resolveTeam(h,t),y=this.resolveEffort(E),D=this.resolveSubagents(e,t,b.tasks),S=l?.turnOutline,v=o?.turnDraft??(typeof S?.draft=="string"?S.draft:""),g=o?.chatSignal??"",T="",P=!1;g.startsWith("tool:")&&(T=g.slice(5),P=a||T.length>0);let k=a&&!P&&(g==="streaming"||v.length>0),W=a&&!P&&!k,N={activeSessionId:t,running:a,error:d,errorTick:this.errorTick,isSubagent:m,effort:y,team:b,modelSelection:E,subagents:D,toolActive:P,toolName:T,streaming:k,thinking:W,turnDraft:v};this.store.set(N)}};var Vn=/^(off|none|disabled|0|no|关闭|關閉|关|關|不推理|无|無|无推理|關閉推理)$/i;function ti(n,e){let t=String(n??"").trim();if(t&&Vn.test(t))return!0;let r=String(e??"").trim();return!!r&&Vn.test(r)}function zt(n){return n.filter(e=>!ti(e.id,e.name))}function Kn(n,e,t){if(n.length===0)return 0;let r=e?n.findIndex(o=>o.id===e):-1;if(r>=0)return r;let i=t?n.findIndex(o=>o.id===t):-1;return i>=0?i:0}function qn(n){let e=Array.isArray(n.reasoning?.efforts)?n.reasoning.efforts:[],t=zt(e);return t.length===0?null:(t.find(o=>o.id===n.reasoning?.defaultEffort)??t[0]).id}function Qn(n,e){let t=String(n??"").trim().toLowerCase();return t&&$t[t]?$t[t]:String(e??"").trim()||String(n??"")}function Xt(n,e){return!Number.isFinite(n)||!Number.isFinite(e)||e<=1?0:Math.min(1,Math.max(0,n/(e-1)))}function Vt(n,e,t){let r=Math.floor(t);if(r<=1)return 0;let i=Math.min(1,Math.max(0,Number.isFinite(e)?e:0)),o=Math.floor(Number.isFinite(n)?n:0),l=Math.min(r-1,Math.max(0,o)),a=1/(r-1);if(i>=l*a)for(;l<r-1&&i>=(l+1/3)*a-1e-9;)l+=1;else for(;l>0&&i<=(l-1/3)*a+1e-9;)l-=1;return l}function Zn(n,e,t=14){if(!Number.isFinite(n)||!e||!Number.isFinite(e.width)||e.width<=0)return 0;let r=e.width-t*2;return r<=0?Math.min(1,Math.max(0,(n-e.left)/e.width)):Math.min(1,Math.max(0,(n-e.left-t)/r))}function He(n){let e=Math.imul(n^2654435769,2246822507)>>>0;return e=Math.imul(e^e>>>13,3266489909)>>>0,e^=e>>>16,(e>>>0)/4294967295}var Jn=22;function er(n=Jn){let e=[];for(let t=0;t<n;t+=1)e.push({topPct:18+He(t*7+1)*64,leftPct:8+He(t*11+3)*84,sizePx:t%5===0?3:2.4,durationSec:1.4+He(t*13+5)*1.8,delaySec:He(t*17+7)*2.4,opacity:.55+He(t*19+9)*.45,driftPx:60+He(t*23+11)*60});return e}function tr(n){let e=Math.min(1,Math.max(0,Number.isFinite(n)?n:0));return Math.round(8+e*(Jn-8))}var nr=Ee(q("react"),1),Ze=q("react");function ni(n){try{let e=n;if(!e||typeof e!="object")return"";let t=Array.isArray(e.order)?e.order:[],r=e.nodes?.get;if(typeof r!="function")return"";let i=Math.max(0,t.length-16);for(let o=t.length-1;o>=i;o--){let l;try{l=r.call(e.nodes,String(t[o]))}catch{continue}if(!(!l||typeof l!="object")){if(l.kind==="tool-call"){let a=l.data?.root;if(a&&(a.phase==="preparing"||a.phase==="start"))return`tool:${typeof a.name=="string"?a.name:""}`}if(l.kind==="assistant-step")return l.data?.status==="running"?"streaming":""}}}catch{}return""}function ri({useChat:n,onSignal:e}){let t=n(r=>ni(r));return(0,Ze.useEffect)(()=>{e(t||"")},[t,e]),null}function rr({runtime:n,sessionId:e,useSession:t,useProjection:r,useChat:i}){let[o,l]=(0,Ze.useState)(""),a=t?t(b=>b?.running===!0):void 0,d=t?t(b=>!!(b?.lastAgentError||b?.promptError)):void 0,m=t?t(b=>b?.subagent!==null&&b?.subagent!==void 0):void 0,h=r?r("turnOutline",b=>typeof b?.draft=="string"?b.draft:""):void 0;return(0,Ze.useEffect)(()=>{e&&n.bridge.setSessionSignal(e,{...typeof a=="boolean"?{running:a}:{},...typeof d=="boolean"?{hasError:d}:{},...typeof m=="boolean"?{isSubagent:m}:{},...typeof h=="string"?{turnDraft:h}:{},chatSignal:o})},[n,e,a,d,m,h,o]),!i||!e?null:nr.createElement(ri,{useChat:i,onSignal:l})}var ir="\u5207\u6362\u63A8\u7406\u7B49\u7EA7 \xB7 \u4E0B\u4E00\u8F6E\u8BF7\u6C42\u751F\u6548",or=240,sr=320,ii=6e3,oi={getSnapshot:()=>{},subscribe:()=>()=>{}},si=er();function ar(n){let{runtime:e}=n,t=Q(e.bridge.store),r=be(n.useDocumentPortal),i=n.sessionId??t.activeSessionId??"",o=!n.sessionId||n.sessionId===t.activeSessionId,l=Ne(n.useSession,c=>c?.subagent!==null&&c?.subagent!==void 0,!1),a=_e(n.useSessions,c=>c?.byId?.[i]?.origin==="subagent",!1),d=l||a||e.bridge.isSubagentSession(i),m=Ke(n.useProjection,"modelSelection"),h=e.resolveSessionDirectory(i),b=Q(h?.store??oi),E=Yt(b?.groups,e.bridge.getCatalogGroups(),h?.catalogState?.groups),y=(m&&typeof m=="object"?m:null)??e.bridge.getSessionProjection(i,"modelSelection")??(o?t.modelSelection:null),D=b?.current??jt(y),S=Gt({selection:D,groups:E}),v=(0,R.useMemo)(()=>zt(S.efforts),[S.efforts]),g=v.map(c=>c.id),T=v.length>0&&!!S.provider&&!!S.model,P=T?v.find(c=>c.id===S.effortId)?.id??null:null,k=Kn(v,S.effortId,S.defaultEffort),W=`${S.provider??""}/${S.model??""}/${g.join(",")}/default:${S.defaultEffort??""}`,[N,_]=(0,R.useState)(null),[me,ae]=(0,R.useState)(!1),[ge,X]=(0,R.useState)(null),[le,V]=(0,R.useState)(!1),[F,he]=(0,R.useState)({left:12,top:12}),[Re,Z]=(0,R.useState)(0),[J,te]=(0,R.useState)(!1),U=T&&N!==null&&N>=0&&N<v.length?N:k,H=(0,R.useRef)(U);H.current=U;let j=(0,R.useRef)(null),ie=(0,R.useRef)(null),Ie=(0,R.useRef)(null),Be=(0,R.useRef)(null),ee=(0,R.useRef)(null),Fe=(0,R.useRef)(Re);Fe.current=Re;let ne=(0,R.useRef)(null),de=(0,R.useMemo)(()=>E.map(c=>({id:c.id,name:c.name??c.id,models:Array.isArray(c.models)?c.models:[]})).filter(c=>c.models.length>0),[E]),K=(0,R.useMemo)(()=>de.flatMap(c=>c.models.map(s=>({provider:c.id,providerName:c.name,model:s}))),[de]);(0,R.useEffect)(()=>{_(null),ie.current=null,ae(!1),o&&e.setEffortPreview(null),j.current=null,X(null),V(!1)},[W,i,e,o]),(0,R.useEffect)(()=>{N!==null&&N===k&&_(null)},[N,k]),(0,R.useEffect)(()=>{j.current!==null&&j.current!==P&&(j.current=null)},[P]),(0,R.useEffect)(()=>{n.sessionId&&!l&&!a&&e.setActiveSessionId(n.sessionId)},[e,n.sessionId,l,a]),(0,R.useEffect)(()=>{if(ge)return ne.current&&clearTimeout(ne.current),ne.current=setTimeout(()=>{ne.current=null,X(null)},ii),()=>{ne.current&&(clearTimeout(ne.current),ne.current=null)}},[ge]);let xe=(0,R.useCallback)(c=>{o&&e.setEffortPreview(c)},[o,e]),je=(0,R.useCallback)(c=>{let s=v[c];s&&(H.current=c,_(c),xe(Ue(s.id,g)))},[xe,v,g]),Ye=(0,R.useCallback)(async c=>{if(!T||!S.provider||!S.model||!i)return;let s=Math.min(v.length-1,Math.max(0,Math.floor(c))),f=v[s];if(!f)return;if(f.id===P){xe(null),_(null);return}if(j.current===f.id)return;xe(Ue(f.id,g)),j.current=f.id,X(null);let p=await e.commitEffort({sessionId:i,provider:S.provider,model:S.model,effortId:f.id,isSubagent:d,directory:h});if(!p||p.ok===!1){if(j.current!==f.id)return;j.current=null,H.current=k,_(null),X("\u5207\u6362\u63A8\u7406\u7B49\u7EA7\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}},[T,S.provider,S.model,g,v,i,e,P,k,xe,d,h]),Je=c=>{let s=Ie.current,f={left:0,width:0};if(s&&typeof s.getBoundingClientRect=="function")try{let p=s.getBoundingClientRect();f={left:p.left,width:p.width}}catch{f={left:0,width:0}}return Zn(c,f)},xt=c=>{if(!T||typeof c.button=="number"&&c.button!==0)return;typeof c.preventDefault=="function"&&c.preventDefault();try{c.currentTarget.setPointerCapture?.(c.pointerId??1)}catch{}try{c.currentTarget.focus?.()}catch{}ie.current={pointerId:c.pointerId??1},ae(!0);let s=typeof c.clientX=="number"?c.clientX:0,f=Vt(H.current,Je(s),v.length);f!==H.current&&je(f)},wt=c=>{let s=ie.current;if(!s||typeof c.pointerId=="number"&&c.pointerId!==s.pointerId)return;let f=typeof c.clientX=="number"?c.clientX:0,p=Vt(H.current,Je(f),v.length);p!==H.current&&je(p)},et=(c,s)=>{let f=ie.current;if(f&&!(typeof c.pointerId=="number"&&c.pointerId!==f.pointerId)){ie.current=null;try{c.currentTarget.releasePointerCapture?.(f.pointerId)}catch{}if(ae(!1),s){H.current=k,_(null),o&&e.setEffortPreview(null);return}Ye(H.current)}},Et=c=>et(c,!1),Tt=c=>et(c,!0),tt=c=>{if(!T)return;let s=null;if(c.key==="ArrowLeft"||c.key==="ArrowDown"?s=H.current-1:c.key==="ArrowRight"||c.key==="ArrowUp"?s=H.current+1:c.key==="Home"?s=0:c.key==="End"&&(s=v.length-1),s===null)return;typeof c.preventDefault=="function"&&c.preventDefault();let f=Math.min(v.length-1,Math.max(0,s));je(f),Ye(f)},ke=de.find(c=>c.id===S.provider)?.models.find(c=>c.id===S.model)?.name??S.modelName??(S.model?String(S.model):"\u9009\u62E9\u6A21\u578B"),nt=K.findIndex(c=>c.provider===S.provider&&c.model.id===S.model),Pt=()=>{if(le){V(!1);return}let c=typeof window<"u"&&window.innerWidth>0?window.innerWidth:1024,s=typeof window<"u"&&window.innerHeight>0?window.innerHeight:768,f=12,p=12;try{let x=Be.current?.getBoundingClientRect?.();if(x){f=Math.max(8,Math.min(x.left,c-or-8));let w=Math.min(sr,Math.max(72,K.length*32+de.length*24+16)),A=x.bottom+6;p=A+w>s-8?Math.max(8,x.top-w-6):A}}catch{f=12,p=12}he({left:f,top:p}),Z(nt>=0?nt:0),V(!0)},Ge=(0,R.useCallback)(async c=>{if(V(!1),!i||J||c.provider===S.provider&&c.model.id===S.model)return;let s=qn(c.model);X(null),te(!0),_(null),j.current=null;try{let f=await e.commitModelSwitch({sessionId:i,provider:c.provider,model:c.model.id,reasoningEffort:s??void 0,isSubagent:d,directory:h});(!f||f.ok===!1)&&X("\u5207\u6362\u6A21\u578B\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}catch{X("\u5207\u6362\u6A21\u578B\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}finally{te(!1)}},[i,J,S.provider,S.model,e,d,h]);(0,R.useEffect)(()=>{if(!le)return;let c=p=>{let x=p.target;x&&ee.current?.contains(x)||x&&Be.current?.contains(x)||V(!1)},s=p=>{if(p.key==="Escape"){V(!1);return}if(K.length!==0){if(p.key==="ArrowDown")p.preventDefault(),Z(x=>(x+1)%K.length);else if(p.key==="ArrowUp")p.preventDefault(),Z(x=>(x-1+K.length)%K.length);else if(p.key==="Enter"){let x=K[Fe.current];x&&(p.preventDefault(),Ge(x))}}},f=()=>V(!1);return document.addEventListener("pointerdown",c),document.addEventListener("mousedown",c),document.addEventListener("keydown",s),window.addEventListener("resize",f),()=>{document.removeEventListener("pointerdown",c),document.removeEventListener("mousedown",c),document.removeEventListener("keydown",s),window.removeEventListener("resize",f)}},[le,K,Ge]);let Rt=I.createElement(rr,{runtime:e,sessionId:n.sessionId??i,useSession:n.useSession,useProjection:n.useProjection,useChat:n.useChat}),Me=T?Ue(v[U]?.id,g):"minimal",oe=ve[Me]?.colors??ve.medium.colors,rt=Xt(U,v.length),it=rt,It=tr(it),ze=T?Qn(v[U]?.id,v[U]?.name):"Standard",ot={"--ngp-tier-1":oe[0],"--ngp-tier-2":oe[1],"--ngp-tier-3":oe[2],"--ngp-tier-4":oe[3],"--ngp-effort-progress":rt,"--ngp-effort-energy":(.35+.65*it).toFixed(2)},Bt=I.createElement("button",{ref:Be,type:"button",className:"ngp-model-btn","data-testid":"ngp-model-button","data-model":S.model??"","data-provider":S.provider??"","aria-haspopup":"menu","aria-expanded":le,"aria-busy":J||void 0,disabled:J||K.length===0,title:S.provider&&S.model?`\u5F53\u524D\u6A21\u578B\uFF1A${ke}\uFF08\u70B9\u51FB\u5207\u6362\u6A21\u578B\uFF09`:"\u9009\u62E9\u6A21\u578B",onClick:Pt},I.createElement("span",{className:"ngp-model-btn-name"},ke),I.createElement("span",{className:"ngp-model-btn-caret","aria-hidden":"true"},"\u25BE")),Ce=le?I.createElement("div",{ref:ee,className:"ngp-panel ngp-model-menu","data-testid":"ngp-model-menu",role:"menu","aria-label":"\u5207\u6362\u6A21\u578B",style:{left:`${F.left}px`,top:`${F.top}px`,width:`${or}px`,maxHeight:`${sr}px`}},de.length===0?I.createElement("div",{className:"ngp-model-empty"},"\u6682\u65E0\u53EF\u7528\u6A21\u578B"):de.map(c=>I.createElement("div",{key:c.id,className:"ngp-model-group",role:"group","aria-label":c.name},I.createElement("div",{className:"ngp-model-group-title"},c.name),c.models.map(s=>{let f=K.findIndex(x=>x.provider===c.id&&x.model.id===s.id),p=S.provider===c.id&&S.model===s.id;return I.createElement("button",{key:s.id,type:"button",role:"menuitemradio","aria-checked":p,className:"ngp-model-item","data-testid":`ngp-model-item-${c.id}-${s.id}`,"data-current":p?"true":"false","data-active":f===Re?"true":"false",onPointerEnter:()=>Z(f),onClick:()=>{Ge({provider:c.id,providerName:c.name,model:s})}},I.createElement("span",{className:"ngp-model-item-name"},s.name??s.id),p?I.createElement("span",{className:"ngp-model-item-check","aria-hidden":"true"},"\u2713"):null)})))):null,kt=Ce?r?I.createElement(r,null,Ce):Ce:null;return I.createElement(I.Fragment,null,Rt,T?I.createElement("div",{className:"ngp-effort","data-testid":"ngp-effort-slider","data-tier":Me,"data-effort":v[U]?.id??"","data-session":i,"data-dragging":me?"true":"false",style:ot},I.createElement("span",{className:"ngp-effort-title"},"\u63A8\u7406"),I.createElement("div",{ref:Ie,className:"ngp-effort-track","data-testid":"ngp-effort-track","data-dragging":me?"true":"false",role:"slider",tabIndex:0,"aria-label":"\u63A8\u7406\u7B49\u7EA7","aria-valuemin":0,"aria-valuemax":v.length-1,"aria-valuenow":U,"aria-valuetext":`${ze}\uFF08\u4E0B\u4E00\u8F6E\u8BF7\u6C42\u751F\u6548\uFF09`,title:ir,onPointerDown:xt,onPointerMove:wt,onPointerUp:Et,onPointerCancel:Tt,onKeyDown:tt},I.createElement("span",{className:"ngp-effort-rail","aria-hidden":"true"},I.createElement("span",{className:"ngp-effort-fill"},I.createElement("span",{className:"ngp-effort-energy"}),I.createElement("span",{className:"ngp-effort-stars"},si.map((c,s)=>I.createElement("span",{key:s,className:"ngp-effort-star","data-testid":"ngp-effort-star","data-active":s<It?"true":"false",style:{top:`${c.topPct}%`,left:`${c.leftPct}%`,width:`${c.sizePx}px`,height:`${c.sizePx}px`,opacity:c.opacity,"--ngp-star-dur":`${c.durationSec}s`,"--ngp-star-delay":`${c.delaySec}s`,"--ngp-star-drift":`${c.driftPx}px`}})))),I.createElement("span",{className:"ngp-effort-ticks"},v.map((c,s)=>I.createElement("span",{key:c.id,className:"ngp-effort-tick","data-testid":"ngp-effort-tick","data-on":s<=U?"true":"false",style:{left:`calc(14px + (100% - 28px) * ${Xt(s,v.length)})`}}))),I.createElement("span",{className:"ngp-effort-knob","data-testid":"ngp-effort-knob"}))),I.createElement("span",{key:`${U}:${v[U]?.id??""}`,className:"ngp-effort-value","data-testid":"ngp-effort-value",title:ir},ze)):I.createElement("span",{className:"ngp-effort-standard","data-testid":"ngp-effort-standard","data-readonly":"true",title:S.provider&&S.model?"\u5F53\u524D\u6A21\u578B\u4E0D\u652F\u6301\u8C03\u8282\u63A8\u7406\u7B49\u7EA7":"\u5F53\u524D\u6A21\u578B\u672A\u63D0\u4F9B\u63A8\u7406\u7B49\u7EA7\u6863\u4F4D"},I.createElement("span",{"aria-hidden":"true"},"\u26A1"),"Standard"),Bt,ge?I.createElement("span",{className:"ngp-inline-error",role:"alert","data-testid":"ngp-effort-error"},ge):null,kt)}var B=Ee(q("react"),1),re=q("react");var lr=268,dr=430;function cr(n){let{runtime:e}=n,t=Q(e.preferences),r=be(n.useDocumentPortal),[i,o]=(0,re.useState)(!1),[l,a]=(0,re.useState)({left:12,top:12}),d=(0,re.useRef)(null),m=(0,re.useRef)(null),h=n.sessionId??"",b=Ne(n.useSession,g=>g?.subagent!==null&&g?.subagent!==void 0,!1),E=_e(n.useSessions,g=>g?.byId?.[h]?.origin==="subagent",!1);(0,re.useEffect)(()=>{n.sessionId&&!b&&!E&&e.setActiveSessionId(n.sessionId)},[e,n.sessionId,b,E]);let y=(0,re.useCallback)(()=>{try{let g=d.current?.getBoundingClientRect(),T=typeof window<"u"?window.innerWidth:1024,P=typeof window<"u"?window.innerHeight:768;if(!g){a({left:12,top:12});return}let k=Math.max(8,Math.min(g.right-lr,T-lr-8)),W=g.bottom+6,N=W+dr>P?Math.max(8,Math.min(g.top-dr-6,P-120)):W;a({left:k,top:N})}catch{a({left:12,top:12})}},[]);(0,re.useEffect)(()=>{if(!i)return;y();let g=P=>{let k=P.target;k&&d.current?.contains(k)||k&&m.current?.contains(k)||o(!1)},T=P=>{P.key==="Escape"&&o(!1)};return document.addEventListener("pointerdown",g),document.addEventListener("mousedown",g),document.addEventListener("keydown",T),window.addEventListener("resize",y),()=>{document.removeEventListener("pointerdown",g),document.removeEventListener("mousedown",g),document.removeEventListener("keydown",T),window.removeEventListener("resize",y)}},[i,y]);let D=g=>{e.preferences.update({material:g})},S=g=>{e.preferences.update({petSpecies:g})},v=i?B.createElement("div",{ref:m,className:"ngp-panel ngp-header-menu","data-testid":"ngp-header-menu",role:"menu","aria-label":"\u9713\u8679\u73BB\u7483\u5BA0\u7269\u5916\u89C2\u83DC\u5355",style:{left:l.left,top:l.top}},B.createElement("div",{className:"ngp-menu-section"},B.createElement("div",{className:"ngp-menu-label"},"\u73BB\u7483\u6750\u8D28"),B.createElement("div",{className:"ngp-seg"},Nn.map(g=>B.createElement("button",{key:g.value,type:"button",className:"ngp-seg-btn","data-testid":`ngp-material-${g.value}`,"aria-pressed":t.material===g.value,title:g.description,onClick:()=>D(g.value)},g.shortLabel)))),B.createElement("div",{className:"ngp-menu-section"},B.createElement("div",{className:"ngp-menu-label"},"\u9713\u8679\u4E0E\u6C1B\u56F4"),B.createElement("div",{className:"ngp-seg"},B.createElement("button",{type:"button",className:"ngp-seg-btn","data-testid":"ngp-toggle-neon","aria-pressed":t.neonEnabled,onClick:()=>e.preferences.update({neonEnabled:!t.neonEnabled})},"\u9713\u8679 ",t.neonEnabled?"\u5F00":"\u5173"),B.createElement("button",{type:"button",className:"ngp-seg-btn","data-testid":"ngp-toggle-aurora","aria-pressed":t.auroraEnabled,onClick:()=>e.preferences.update({auroraEnabled:!t.auroraEnabled})},"\u6781\u5149 ",t.auroraEnabled?"\u5F00":"\u5173"))),B.createElement("div",{className:"ngp-menu-section"},B.createElement("div",{className:"ngp-menu-label"},"\u5BA0\u7269\u7269\u79CD"),B.createElement("div",{className:"ngp-seg"},_n.map(g=>B.createElement("button",{key:g.value,type:"button",className:"ngp-seg-btn","data-testid":`ngp-species-${g.value}`,"aria-pressed":t.petSpecies===g.value,onClick:()=>S(g.value)},g.label.replace("\u50CF\u7D20",""))))),B.createElement("div",{className:"ngp-menu-section"},B.createElement("div",{className:"ngp-menu-label"},"\u5BA0\u7269\u5916\u89C2"),B.createElement("div",{className:"ngp-seg"},B.createElement("button",{type:"button",className:"ngp-seg-btn","data-testid":"ngp-toggle-shiny","aria-pressed":t.shiny,onClick:()=>e.preferences.update({shiny:!t.shiny})},t.shiny?"\u2728 Shiny \u5DF2\u5F00":"\u2728 Shiny \u5F02\u8272"))),B.createElement("div",{className:"ngp-menu-section"},B.createElement("button",{type:"button",className:"ngp-menu-action","data-testid":"ngp-toggle-pet","aria-pressed":!t.petEnabled,onClick:()=>e.preferences.update({petEnabled:!t.petEnabled})},B.createElement("span",null,t.petEnabled?"\u9690\u85CF\u5BA0\u7269":"\u53EC\u5524\u5BA0\u7269"),B.createElement("span",{"aria-hidden":"true"},t.petEnabled?"\u{1F648}":"\u2728")))):null;return B.createElement(B.Fragment,null,B.createElement("button",{ref:d,type:"button",className:"ngp-header-btn","data-testid":"ngp-header-menu-button","aria-haspopup":"menu","aria-expanded":i,title:"\u9713\u8679\u73BB\u7483\u76AE\u80A4\u4E0E\u50CF\u7D20\u5BA0\u7269",onClick:()=>o(g=>!g)},B.createElement("span",{"aria-hidden":"true"},"\u{1F433}"),"\u5916\u89C2"),v?r?B.createElement(r,null,v):v:null)}var C=Ee(q("react"),1),M=q("react");function ut(n){return n.dragging?"dragging":n.patting?"patting":n.simulated&&n.simulated!=="dragging"&&n.simulated!=="patting"&&On.includes(n.simulated)?n.simulated:n.error?"error":n.done?"done":n.tool?"tool":n.streaming?"streaming":n.thinking?"thinking":"idle"}function ur(n,e,t){return!Number.isFinite(n)||n<=0?!0:e-n>=t}function z(n,e,t){return!Number.isFinite(n)||t<e?e:Math.min(t,Math.max(e,n))}function fr(n){let e=n.petWidth??qe,t=n.petHeight??Oe,r=Math.max(0,n.viewport.width||0),i=Math.max(0,n.viewport.height||0),o=Ct,l=Math.max(o,r-e-o),a=Math.max(o,i-t-o),d=n.composerRect;if(d&&d.width>0){let E=z(d.right-xn-e,o,l),y=d.top+wn,D=z(y-t,o,a);return{x:E,y:D,left:E,top:D,width:e,height:t,right:E+e,bottom:D+t,mode:"docked",usingFallback:!1}}let m=z(r-e-24,o,l),b=z(i-96,t+o,Math.max(t+o,i-o))-t;return{x:m,y:b,left:m,top:b,width:e,height:t,right:m+e,bottom:b+t,mode:"docked",usingFallback:!0}}function Kt(n,e,t=En){return Math.hypot(n,e)>=t}function mr(n,e){return!Number.isFinite(n)||!Number.isFinite(e)?"rise":n<e?"fall":"rise"}function gr(n,e){return e?Rn:n==="fall"?Tn:Pn}function pr(n){let e=z(n,0,1);return e*e*(3-2*e)}function ai(n){let e=z(n,0,1);return 1-(1-e)*(1-e)}function qt(n,e){let t=z(e,0,1);if(n.phase==="fall"){let d=t*t;return{x:n.fromX+(n.toX-n.fromX)*pr(t),y:n.fromY+(n.toY-n.fromY)*d}}let r=Math.abs(n.toX-n.fromX),i=Math.abs(n.toY-n.fromY),o=Math.min(96,18+i*.18+r*.06),l=n.fromY+(n.toY-n.fromY)*ai(t),a=Math.sin(Math.PI*t)*o;return{x:n.fromX+(n.toX-n.fromX)*pr(t),y:l-a}}function hr(n){let e=n.mainHeight??Oe,t=n.miniWidth??hn,r=n.miniHeight??bn,i=n.gap??Sn,o=n.badgeWidth??vn,l=n.badgeHeight??yn,a=Math.max(0,Math.floor(n.count)),d=Math.max(0,n.viewportWidth||0),m=typeof n.viewportHeight=="number"&&n.viewportHeight>0?n.viewportHeight:null,h=Ct,b=(v,g)=>{let T=m===null?Math.max(h,v):Math.max(h,m-g-h);return z(v,h,T)},E=b(n.mainY+e-r,r),y=[];for(let v=0;v<a;v++){let g=n.mainX-i-t-v*(t+i);y.push({x:z(g,h,Math.max(h,d-t-h)),y:E,width:t,height:r})}let D=n.mainX-i-a*(t+i)-o,S={x:z(D,h,Math.max(h,d-o-h)),y:b(n.mainY+e-l,l),width:o,height:l,visible:a>0};return{side:"left",positions:y,badge:S}}var br={whale:{B:"#4d6bfe",D:"#3444c7",W:"#eef2ff",E:"#0f172a",P:"#fb7185",C:"#7dd3fc",S:"#ffffff",Y:"#facc15",R:"#ef4444",G:"#4ade80",K:"#1e293b",O:"#fb923c",L:"#38bdf8"},cat:{B:"#fb923c",D:"#c2410c",W:"#fff7ed",E:"#1f2937",P:"#fb7185",C:"#7dd3fc",S:"#ffffff",Y:"#facc15",R:"#ef4444",G:"#4ade80",K:"#1e293b",O:"#f97316",L:"#38bdf8"},otter:{B:"#a16207",D:"#713f12",W:"#fef3c7",E:"#1f2937",P:"#fb7185",C:"#7dd3fc",S:"#ffffff",Y:"#facc15",R:"#ef4444",G:"#4ade80",K:"#1e293b",O:"#f59e0b",L:"#38bdf8"}},Sr={whale:{B:"#fde047",D:"#d97706",W:"#fffbeb",C:"#67e8f9",E:"#78350f",P:"#fb7185"},cat:{B:"#c4b5fd",D:"#7c3aed",W:"#f5f3ff",C:"#a5f3fc",E:"#312e81",P:"#f472b6"},otter:{B:"#5eead4",D:"#0f766e",W:"#ecfeff",C:"#bae6fd",E:"#134e4a",P:"#fb7185"}},vr={whale:[["............","....C..C....","...C.CC.C...","....C..C....","...BBBBBB...","..BWWBBBBB..",".BBWEBBBBBB.",".BBBBBBBBBB.",".BBBBBBBBBB.","..BBBBBBBB..","...DDDDDD...","............"],["............",".....C..C...","....C.CC.C..",".....C..C...","...BBBBBB...","..BWWBBBBB..",".BBWEBBBBBB.",".BBBBBBBBBB.",".BBBBBBBBBB.","..BBBBBBBB..","...DDDDDD...","............"]],cat:[["............",".BB......BB.",".BBB....BBB.",".BBBBBBBBBB.",".BWBWBBWBWB.",".BBEBBBBEBB.",".BBBBPPBBBB.","..BBBBBBBB..","..BWWWWWWB..","..BWWWWWWB..","..DD....DD..",".....DD....."],["............",".BB......BB.",".BBB....BBB.",".BBBBBBBBBB.",".BWBWBBWBWB.",".BBEBBBBEBB.",".BBBBPPBBBB.","..BBBBBBBB..","..BWWWWWWB.D","..BWWWWWWDBD","..DD....DD.D",".....DD....."]],otter:[["............","..BB....BB..",".BBBB..BBBB.",".BBBBBBBBBB.",".BWBBBBBBWB.",".BBEBBBBEBB.",".BBBBPPBBBB.","..BBBBBBBB..",".BWWWWWWWWB.",".BWWWWWWWWB.","..DDDDDDDD..","...DD..DD..."],["............","..BB....BB..",".BBBB..BBBB.",".BBBBBBBBBB.",".BWBBBBBBWB.",".BBEBBBBEBB.",".BBBBPPBBBB.","..BBBBBBBB..",".BWWWWWWWWB.",".BWWWWWWWWB.","..DDDDDDDD..","...DD..DD..."]]},yr={whale:[["BB","BB"],["..BB","..BB"]],cat:[["BB","BB"],["WW","WW"]],otter:[["BB","BB"],["..BB","..BB"]]};function xr(n){let e=[];for(let t=0;t<12;t++){let r=(n[t]??"").padEnd(12,".").slice(0,12);e.push(r.split(""))}return e}function wr(n){return n.map(e=>e.join(""))}function L(n,e,t,r){for(let i=0;i<e.length;i++){let o=e[i]??"";for(let l=0;l<o.length;l++){let a=o[l]??".";if(a===".")continue;let d=t+l,m=r+i;d<0||m<0||d>=12||m>=12||(n[m][d]=a)}}}function pt(n,e,t){for(let r of n)for(let i=0;i<r.length;i++)r[i]===e&&(r[i]=t)}var li=[".Y.Y.","YYYYY","YYYYY"],di=["KKKKKKKK","KSKSKSKS"],ci=["KKKKKKKK","SKSKSKSK"],ui=["..YY","YYYY","..YY"],Qt=["G.G",".Y.","G.G"],pi=[".C","C.",".C"];function fi(n,e={}){let t={...br[n]??br.whale};return e.shiny&&Object.assign(t,Sr[n]??Sr.whale),t}function ft(n,e,t=0,r={}){let i=vr[n]??vr.whale,o=xr(i[t===1?1:0]);switch(e){case"idle":t===1&&pt(o,"E","D");break;case"thinking":{L(o,t===0?[".C","CC"]:["C.","CC"],8,0),L(o,t===0?[".C.","C.."]:["C..",".C."],9,2);break}case"tool":L(o,t===0?di:ci,2,10),L(o,["SS","SS"],9,2);break;case"streaming":L(o,t===0?["..CC..",".C..C."]:[".C..C.","..CC.."],3,0);break;case"done":pt(o,"E","P"),L(o,Qt,0,0),L(o,Qt,9,1),L(o,t===0?["Y"]:["G"],7,1);break;case"error":pt(o,"E","R"),L(o,t===0?pi:[".C","C.",".."],10,1),L(o,["R","R"].slice(t===0?0:1),4,0);break;case"dragging":{let[l,a]=yr[n]??yr.whale,d=t===0?l:a;t===0?(L(o,d,0,4),L(o,d,12-(d[0]?.length??2),4),L(o,["C"],2,1),L(o,["C"],9,1)):(L(o,d,0,6),L(o,d,12-(d[0]?.length??2),6),L(o,["C"],1,3),L(o,["C"],10,3));break}case"patting":pt(o,"E","P"),L(o,Qt,0,1),L(o,["G"],10,0);break;default:break}return r.crown&&L(o,li,4,0),{width:12,height:12,rows:wr(o),palette:fi(n,r)}}function Er(n,e=0,t={}){let r=ft(n,"patting",e,t),i=xr(r.rows);return L(i,ui,8,7),{...r,rows:wr(i)}}function Tr(n){let e=[];for(let t=0;t<n.height;t++){let r=n.rows[t]??"",i=0;for(;i<n.width;){let o=r[i]??".";if(o==="."||!n.palette[o]){i+=1;continue}let l=1;for(;i+l<n.width&&r[i+l]===o;)l+=1;e.push({x:i,y:t,width:l,height:1,color:n.palette[o]}),i+=l}}return e}var mi=16;function Zt(n){return`mini:${n.id}`}function Pr({sprite:n}){let e=(0,M.useMemo)(()=>Tr(n),[n]);return C.createElement("svg",{viewBox:`0 0 ${n.width} ${n.height}`,width:"100%",height:"100%","aria-hidden":"true",shapeRendering:"crispEdges",preserveAspectRatio:"xMidYMid meet",focusable:"false"},e.map((t,r)=>C.createElement("rect",{key:r,x:t.x,y:t.y,width:t.width,height:t.height,fill:t.color})))}function Rr(n){let{runtime:e}=n,t=Q(e.preferences),r=Q(e.bridge.store),i=Q(e.interaction),o=Q(e.squad.store),l=Q(e.composer.store),a=be(n.useDocumentPortal),d=ln(),[m,h]=(0,M.useState)(null),b=(0,M.useRef)(null);b.current=m;let E=(0,M.useRef)(null),[y,D]=(0,M.useState)(null),S=(0,M.useRef)(null);S.current=y;let v=(0,M.useRef)(null),g=(0,M.useRef)(null),[T,P]=(0,M.useState)([]),k=(0,M.useRef)(T);k.current=T;let[,W]=(0,M.useState)(0),[N,_]=(0,M.useState)(!1),me=(0,M.useRef)(null),ae=(0,M.useRef)(null),[ge,X]=(0,M.useState)(0),[le,V]=(0,M.useState)(0);(0,M.useEffect)(()=>{if(typeof window>"u")return;let s=()=>X(f=>f+1);return window.addEventListener("resize",s),()=>window.removeEventListener("resize",s)},[]),(0,M.useEffect)(()=>{if(T.length===0||typeof window>"u")return;let s=setInterval(()=>{let f=Date.now(),p=k.current;if(p.length===0)return;let x=p.filter(w=>f-w.startedAt>=w.duration);x.length>0?(P(p.filter(w=>f-w.startedAt<w.duration)),x.some(w=>w.targetId==="main")&&e.pulseLanding()):W(w=>w%1e6+1)},mi);return()=>clearInterval(s)},[T.length,e]);let F=(0,M.useMemo)(()=>e.getViewport(),[e,ge,l]),he=F.width,Re=F.height,Z=Date.now(),J=fr({composerRect:l,viewport:F}),te=T.find(s=>s.targetId==="main")??null,U=J.x,H=J.y;if(m)U=m.x,H=m.y;else if(te){let s=te.duration>0?(Z-te.startedAt)/te.duration:1,f=qt(te,s);U=f.x,H=f.y}let j=m!==null,ie=te!==null,Ie=i.patKind!==null&&i.patUntil>Z,Be=i.refuseUntil>Z&&!j,ee=j?"dragging":ut({patting:Ie,simulated:i.simulatedState,error:i.errorUntil>Z,done:i.doneUntil>Z,tool:r.toolActive,streaming:r.streaming,thinking:r.thinking}),Fe=Un[ee]??400;(0,M.useEffect)(()=>{if(d||!t.petEnabled)return;let s=setInterval(()=>{V(f=>(f+1)%2)},Fe);return()=>clearInterval(s)},[ee,Fe,d,t.petEnabled]);let ne=d?0:le%2,de=!j&&!ie?$n[ee]??"":"",K=(s,f,p,x,w,A=Oe)=>{let Y=mr(p+A/2,w+A/2),ce=gr(Y,d),De={targetId:s,phase:Y,fromX:f,fromY:p,toX:x,toY:w,startedAt:Date.now(),duration:ce};P(Xe=>[...Xe.filter($=>$.targetId!==s),De])},xe=s=>{if(ie||typeof s.button=="number"&&s.button!==0)return;typeof s.preventDefault=="function"&&s.preventDefault();try{s.currentTarget.setPointerCapture?.(s.pointerId??1)}catch{}let f=typeof s.clientX=="number"?s.clientX:0,p=typeof s.clientY=="number"?s.clientY:0;E.current={pointerId:s.pointerId??1,startX:f,startY:p,startPetX:U,startPetY:H,dragging:!1}},je=s=>{let f=E.current;if(!f)return;let p=typeof s.clientX=="number"?s.clientX:0,x=typeof s.clientY=="number"?s.clientY:0,w=p-f.startX,A=x-f.startY;!f.dragging&&Kt(w,A)&&(f.dragging=!0),f.dragging&&h({x:f.startPetX+w,y:f.startPetY+A})},Ye=(s,f)=>{let p=E.current;if(!p)return;E.current=null;try{s.currentTarget.releasePointerCapture?.(p.pointerId)}catch{}if(!p.dragging){f||e.pat();return}let x=b.current,w=typeof s.clientX=="number"?s.clientX:p.startX,A=typeof s.clientY=="number"?s.clientY:p.startY,Y=x?x.x:p.startPetX+(w-p.startX),ce=x?x.y:p.startPetY+(A-p.startY);h(null),K("main",Y,ce,J.x,J.y,Oe)},Je=s=>Ye(s,!1),xt=s=>Ye(s,!0),wt=s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),ie||e.pat())},et=s=>{s.preventDefault(),!(j||ie)&&e.feed()},Et=(s,f,p)=>{if(typeof p.button=="number"&&p.button!==0)return;let x=Zt(s);if(k.current.some(Y=>Y.targetId===x))return;try{p.currentTarget.setPointerCapture?.(p.pointerId??1)}catch{}g.current=null;let w=typeof p.clientX=="number"?p.clientX:0,A=typeof p.clientY=="number"?p.clientY:0;v.current={pointerId:p.pointerId??1,childId:s.id,startX:w,startY:A,startPetX:f.x,startPetY:f.y,dragging:!1}},Tt=(s,f)=>{let p=v.current;if(!p||p.childId!==s.id||typeof f.pointerId=="number"&&f.pointerId!==p.pointerId)return;let x=typeof f.clientX=="number"?f.clientX:0,w=typeof f.clientY=="number"?f.clientY:0,A=x-p.startX,Y=w-p.startY;!p.dragging&&Kt(A,Y)&&(p.dragging=!0,g.current=s.id),p.dragging&&D({id:s.id,x:p.startPetX+A,y:p.startPetY+Y})},tt=(s,f,p,x)=>{let w=v.current;if(!w||w.childId!==s.id)return;v.current=null;try{p.currentTarget.releasePointerCapture?.(w.pointerId)}catch{}if(!w.dragging){x&&(g.current=null);return}let A=S.current&&S.current.id===s.id?S.current:null,Y=typeof p.clientX=="number"?p.clientX:w.startX,ce=typeof p.clientY=="number"?p.clientY:w.startY,De=A?A.x:w.startPetX+(Y-w.startX),Xe=A?A.y:w.startPetY+(ce-w.startY);D($=>$&&$.id===s.id?null:$),x||(g.current=s.id),K(Zt(s),De,Xe,f.x,f.y,f.height)};(0,M.useEffect)(()=>{N&&o.overflowCount===0&&_(!1)},[N,o.overflowCount]),(0,M.useEffect)(()=>{t.petEnabled||(_(!1),E.current=null,v.current=null,h(null),D(null),P([]))},[t.petEnabled]),(0,M.useEffect)(()=>{if(!N)return;let s=p=>{let x=p.target;x&&ae.current?.contains(x)||x&&me.current?.contains(x)||_(!1)},f=p=>{p.key==="Escape"&&_(!1)};return document.addEventListener("pointerdown",s),document.addEventListener("mousedown",s),document.addEventListener("keydown",f),()=>{document.removeEventListener("pointerdown",s),document.removeEventListener("mousedown",s),document.removeEventListener("keydown",f)}},[N]);let we=t.petSpecies,ke=o.total>0,nt=Be&&ee==="idle"?"error":ee,Pt=Ie&&i.patKind==="feed"?Er(we,ne,{shiny:t.shiny,crown:ke}):ft(we,nt,ne,{shiny:t.shiny,crown:ke}),Ge={left:`${z(U+qe/2-80,4,Math.max(4,he-168))}px`,top:`${Math.max(4,H-26)}px`},Rt=Ie?Array.from({length:i.patKind==="feed"?2:An},(s,f)=>({key:`${i.patBurstId}-${f}`,kind:i.patKind==="feed"?"fish":"heart",left:U+qe/2+(f-(i.patKind==="feed"?.5:1))*10,top:H+2+f%2*5,drift:(f%2===0?-1:1)*(6+f*4)})):[],Me=hr({mainX:J.x,mainY:J.y,count:o.visible.length,viewportWidth:he,viewportHeight:Re}),oe=Me.badge,rt=z(oe.x-110,8,Math.max(8,he-232)),it=z(Math.max(8,oe.y-8-Math.max(1,o.entries.length)*36),8,Math.max(8,Re-260)),It=s=>a?C.createElement(a,null,s):s,ze=t.neonEnabled&&l&&l.width>0?C.createElement("div",{className:"ngp-neon-frame","data-testid":"ngp-neon-frame","aria-hidden":"true",style:{left:`${l.left-4}px`,top:`${l.top-4}px`,width:`${l.width+8}px`,height:`${l.height+8}px`}}):null;if(!t.petEnabled)return C.createElement("div",{className:"ngp-stage","data-testid":"ngp-stage","data-pet-hidden":"true"},ze);let ot=s=>{s.mode!=="external"&&e.openSubagentChat(s)},Bt=s=>{if(g.current===s.id){g.current=null;return}ot(s)},Ce=N?C.createElement("div",{ref:me,className:"ngp-panel ngp-overflow-list","data-testid":"ngp-overflow-list",role:"menu","aria-label":"\u5B50\u4EE3\u7406\u5C0F\u961F\u6210\u5458",style:{left:`${rt}px`,top:`${it}px`}},C.createElement("div",{className:"ngp-overflow-title"},"\u5C0F\u961F\u6210\u5458\uFF08",o.total,"\uFF09"),o.entries.map(s=>C.createElement("button",{key:s.id,type:"button",className:"ngp-overflow-item","data-testid":"ngp-overflow-item","data-child-id":s.id,"data-phase":s.phase,disabled:s.mode==="external",onClick:()=>{_(!1),ot(s)}},C.createElement("span",{className:"ngp-overflow-item-text"},C.createElement("span",{className:"ngp-overflow-item-name"},"@",s.name,s.taskSubject?` \xB7 ${s.taskSubject}`:""),C.createElement("span",{className:"ngp-overflow-item-task"},s.mode==="external"?"\u5916\u90E8\u4EFB\u52A1":s.phase==="celebrating"?"\u4EA4\u5377\u5E86\u795D\u4E2D":s.phase==="attention"?"\u9700\u8981\u5173\u6CE8":"\u534F\u4F5C\u4E2D"))))):null,kt=Ce?It(Ce):null,c=i.landingUntil>Z;return C.createElement(C.Fragment,null,C.createElement("div",{className:"ngp-stage","data-testid":"ngp-stage","data-ngp-state":ee,"data-side":Me.side},ze,Rt.map(s=>C.createElement("span",{key:s.key,className:"ngp-particle","data-testid":"ngp-particle","data-kind":s.kind,"aria-hidden":"true",style:{left:`${s.left}px`,top:`${s.top}px`,"--ngp-drift":`${s.drift}px`}},s.kind==="fish"?"\u{1F41F}":"\u{1F497}")),de?C.createElement("div",{className:"ngp-bubble","data-testid":"ngp-bubble","data-ngp-state":ee,role:"status",style:Ge},de):null,C.createElement("button",{type:"button",className:"ngp-pet","data-testid":"ngp-main-pet","data-ngp-state":ee,"data-ngp-species":we,"data-shiny":t.shiny?"true":"false","data-dragging":j?"true":"false","data-mode":"docked","data-fallback":J.usingFallback?"true":"false","data-landing":c?"true":"false","data-team-crown":ke?"true":"false","data-refuse":Be?"true":"false","data-returning":te?te.phase:"false","aria-label":`\u50CF\u7D20\u5BA0\u7269 ${Lt[we]}\uFF08${ee}\uFF09\uFF0C\u70B9\u51FB\u629A\u6478 \xB7 \u53F3\u952E\u6295\u5582 \xB7 \u62D6\u52A8`,title:`${Lt[we]} \xB7 \u70B9\u51FB\u629A\u6478 \xB7 \u53F3\u952E\u6295\u5582 \xB7 \u62D6\u52A8`,style:{left:`${U}px`,top:`${H}px`},onPointerDown:xe,onPointerMove:je,onPointerUp:Je,onPointerCancel:xt,onContextMenu:et,onKeyDown:wt},C.createElement("span",{className:"ngp-pet-sprite","data-testid":"ngp-pet-sprite"},C.createElement(Pr,{sprite:Pt}))),o.visible.map((s,f)=>{let p=Me.positions[f];if(!p)return null;let x=Zt(s),w=T.find($=>$.targetId===x)??null,A=y?.id===s.id,Y=p.x,ce=p.y;if(A&&y)Y=y.x,ce=y.y;else if(w){let $=w.duration>0?(Z-w.startedAt)/w.duration:1,sn=qt(w,$);Y=sn.x,ce=sn.y}let De=A?"dragging":s.phase==="celebrating"?"done":s.phase==="attention"?"error":s.status==="running"?"streaming":"idle",Xe=ft(we,De,ne,{shiny:t.shiny});return C.createElement("button",{key:s.id,type:"button",className:"ngp-mini","data-testid":"ngp-mini-pet","data-child-id":s.id,"data-phase":s.phase,"data-mode":s.mode,"data-external":s.mode==="external"?"true":"false","data-ngp-state":De,"data-dragging":A?"true":"false","data-returning":w?w.phase:"false",style:{left:`${Y}px`,top:`${ce}px`,width:`${p.width}px`,height:`${p.height}px`},"aria-label":`\u5B50\u5BA0\u7269 @${s.name}${s.phase==="celebrating"?"\uFF08\u4EA4\u5377\u5E86\u795D\u4E2D\uFF09":""}`,title:s.taskSubject?`@${s.name} \xB7 ${s.taskSubject}`:`@${s.name}`,onPointerDown:$=>Et(s,p,$),onPointerMove:$=>Tt(s,$),onPointerUp:$=>tt(s,p,$,!1),onPointerCancel:$=>tt(s,p,$,!0),onContextMenu:$=>$.preventDefault(),onClick:()=>Bt(s)},C.createElement("span",{className:"ngp-mini-sprite"},C.createElement(Pr,{sprite:Xe})))}),o.overflowCount>0&&oe.visible?C.createElement("button",{ref:ae,type:"button",className:"ngp-squad-badge","data-testid":"ngp-overflow-badge",style:{left:`${oe.x}px`,top:`${oe.y}px`},"aria-expanded":N,"aria-label":`\u5C55\u5F00\u5176\u4F59 ${o.overflowCount} \u4E2A\u5B50\u4EE3\u7406`,onClick:()=>_(s=>!s)},o.overflowBadgeText):null),kt)}function Ir(n,e,t){return`dsh-resource://subagentchat/session/${encodeURIComponent(n)}?parent=${encodeURIComponent(e)}&mode=${encodeURIComponent(t)}`}var gi={entries:[],visible:[],hidden:[],overflowCount:0,total:0,teamEnabled:!1,overflowBadgeText:""},mt=class{constructor(e={}){u(this,"store",new G(gi));u(this,"entries",[]);u(this,"teamEnabled",!1);u(this,"dismissedDoneIds",new Set);u(this,"lastSessionId",null);u(this,"timer",null);u(this,"disposed",!1);u(this,"now");u(this,"celebrateMs");u(this,"exitMs");u(this,"maxVisible");u(this,"setTimer");u(this,"clearTimer");u(this,"subscribe",e=>this.store.subscribe(e));this.now=e.now??(()=>Date.now()),this.celebrateMs=e.celebrateMs??fn,this.exitMs=e.exitMs??mn,this.maxVisible=e.maxVisible??pn,this.setTimer=e.setTimer??((t,r)=>setTimeout(t,r)),this.clearTimer=e.clearTimer??(t=>clearTimeout(t))}getSnapshot(){return this.store.getSnapshot()}sync(e,t={}){if(this.disposed)return this.getSnapshot();let r=this.now(),i=!1;if(typeof t.teamEnabled=="boolean"&&this.teamEnabled!==t.teamEnabled&&(this.teamEnabled=t.teamEnabled,i=!0),t.sessionId!==void 0&&t.sessionId!==this.lastSessionId){if(this.lastSessionId!==null&&(this.entries.length>0&&(this.entries=[],i=!0),this.dismissedDoneIds.clear(),this.timer!==null)){try{this.clearTimer(this.timer)}catch{}this.timer=null}this.lastSessionId=t.sessionId??null}let o=new Map(this.entries.map(a=>[a.id,a])),l=new Set;for(let a of e){if(!a||typeof a.id!="string")continue;if(l.add(a.id),this.dismissedDoneIds.has(a.id)){if(a.status!=="running")continue;this.dismissedDoneIds.delete(a.id)}let d=o.get(a.id);if(!d){if(a.status==="done"){this.dismissedDoneIds.add(a.id);continue}let E=a.status==="error"||a.status==="attention",y={...a,phase:E?"attention":"active",enteredAt:r,phaseChangedAt:r,celebrating:!1};this.entries.push(y),i=!0;continue}let m=d.phase,h=d.phaseChangedAt,b=d.celebrating;a.status==="done"?d.phase!=="celebrating"&&d.phase!=="exiting"&&(m="celebrating",h=r,b=!0):a.status==="error"||a.status==="attention"?(d.phase!=="celebrating"&&d.phase!=="exiting"&&d.phase!=="attention"&&(m="attention",h=r),b=!1):(d.phase==="celebrating"||d.phase==="attention"||d.phase==="exiting")&&(m="active",h=r,b=!1),(d.name!==a.name||d.label!==a.label||d.role!==a.role||d.mode!==a.mode||d.status!==a.status||d.taskSubject!==a.taskSubject||d.parentId!==a.parentId||d.phase!==m||d.phaseChangedAt!==h||d.celebrating!==b)&&(d.name=a.name,d.label=a.label,d.role=a.role,d.mode=a.mode,d.status=a.status,d.taskSubject=a.taskSubject,d.parentId=a.parentId,d.phase=m,d.phaseChangedAt=h,d.celebrating=b,i=!0)}for(let a of this.entries)l.has(a.id)||a.phase!=="exiting"&&(a.phase="exiting",a.phaseChangedAt=r,a.celebrating=!1,i=!0);return this.pruneExpired(r)&&(i=!0),this.schedule(r),i&&this.publish(),this.getSnapshot()}tick(e){if(this.disposed)return this.getSnapshot();let t=e??this.now(),r=this.pruneExpired(t);return this.schedule(t),r&&this.publish(),this.getSnapshot()}dispose(){if(!this.disposed){if(this.disposed=!0,this.timer!==null){try{this.clearTimer(this.timer)}catch{}this.timer=null}this.entries=[],this.dismissedDoneIds.clear(),this.lastSessionId=null}}pruneExpired(e){let t=[],r=!1;for(let i of this.entries){if(!(i.phase==="celebrating"?e-i.phaseChangedAt>=this.celebrateMs:i.phase==="exiting"?e-i.phaseChangedAt>=this.exitMs:!1)){t.push(i);continue}r=!0,(i.phase==="celebrating"||i.status==="done")&&this.dismissedDoneIds.add(i.id)}return r&&(this.entries=t),r}computeNextDeadline(){let e=null;for(let t of this.entries){let r=null;t.phase==="celebrating"?r=t.phaseChangedAt+this.celebrateMs:t.phase==="exiting"&&(r=t.phaseChangedAt+this.exitMs),r!==null&&(e===null||r<e)&&(e=r)}return e}schedule(e){if(this.timer!==null&&(this.clearTimer(this.timer),this.timer=null),this.disposed)return;let t=this.computeNextDeadline();if(t===null)return;let r=Math.max(0,t-e);this.timer=this.setTimer(()=>{if(this.timer=null,this.disposed)return;let i=this.now(),o=this.pruneExpired(i);this.schedule(i),o&&this.publish()},r)}publish(){let e=this.entries.slice(),t=e.slice(0,this.maxVisible),r=e.slice(this.maxVisible),i=r.length;this.store.set({entries:e,visible:t,hidden:r,overflowCount:i,total:e.length,teamEnabled:this.teamEnabled,overflowBadgeText:i>0?`+${i} \u5C0F\u961F`:""})}};var hi=`url("data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.62'/%3E%3C/svg%3E")`,tn={base:"rgba(244, 247, 252, 0.72)",layer1:"rgba(255, 255, 255, 0.64)",layer2:"rgba(248, 250, 253, 0.60)",layer3:"rgba(241, 245, 251, 0.58)",overlay:"rgba(255, 255, 255, 0.86)",card:"rgba(255, 255, 255, 0.68)",border1:"rgba(148, 163, 184, 0.20)",border2:"rgba(100, 116, 139, 0.26)",sidebar:"rgba(238, 243, 250, 0.74)",sidebarGlass:"rgba(255, 255, 255, 0.58)",menu:"rgba(255, 255, 255, 0.84)",input:"rgba(255, 255, 255, 0.70)",bubble:"rgba(59, 130, 246, 0.10)",selector:"rgba(255, 255, 255, 0.74)",tip:"rgba(30, 41, 59, 0.86)",blur:"22px",saturate:"150%",grainOpacity:"0.10",composerShadow:"0 18px 50px rgba(30, 64, 175, 0.16), 0 2px 10px rgba(15, 23, 42, 0.08)"},nn={base:"rgba(10, 14, 26, 0.76)",layer1:"rgba(20, 26, 42, 0.66)",layer2:"rgba(27, 34, 54, 0.62)",layer3:"rgba(34, 42, 64, 0.58)",overlay:"rgba(18, 24, 40, 0.90)",card:"rgba(22, 28, 46, 0.68)",border1:"rgba(148, 163, 184, 0.14)",border2:"rgba(148, 163, 184, 0.24)",sidebar:"rgba(12, 17, 30, 0.78)",sidebarGlass:"rgba(22, 29, 48, 0.64)",menu:"rgba(19, 25, 43, 0.88)",input:"rgba(18, 24, 42, 0.72)",bubble:"rgba(96, 165, 250, 0.16)",selector:"rgba(26, 33, 54, 0.76)",tip:"rgba(226, 232, 240, 0.92)",blur:"24px",saturate:"160%",grainOpacity:"0.14",composerShadow:"0 22px 60px rgba(2, 6, 23, 0.55), 0 0 0 1px rgba(148, 163, 184, 0.08)"},bi={...tn,base:"rgba(240, 246, 255, 0.46)",layer1:"rgba(255, 255, 255, 0.40)",layer2:"rgba(248, 251, 255, 0.36)",layer3:"rgba(238, 245, 255, 0.34)",overlay:"rgba(255, 255, 255, 0.72)",card:"rgba(255, 255, 255, 0.42)",border1:"rgba(148, 163, 184, 0.18)",border2:"rgba(125, 211, 252, 0.45)",sidebar:"rgba(236, 244, 255, 0.48)",sidebarGlass:"rgba(255, 255, 255, 0.36)",menu:"rgba(255, 255, 255, 0.72)",input:"rgba(255, 255, 255, 0.46)",selector:"rgba(255, 255, 255, 0.52)",blur:"30px",saturate:"190%",grainOpacity:"0.06",composerShadow:"0 22px 60px rgba(56, 189, 248, 0.20), inset 0 1px 0 rgba(255, 255, 255, 0.65)"},Si={...nn,base:"rgba(8, 12, 24, 0.44)",layer1:"rgba(18, 25, 44, 0.44)",layer2:"rgba(26, 34, 58, 0.42)",layer3:"rgba(34, 44, 70, 0.40)",overlay:"rgba(16, 22, 40, 0.74)",card:"rgba(20, 27, 48, 0.46)",border1:"rgba(148, 163, 184, 0.16)",border2:"rgba(129, 140, 248, 0.42)",sidebar:"rgba(10, 15, 30, 0.50)",sidebarGlass:"rgba(22, 30, 52, 0.42)",menu:"rgba(18, 25, 44, 0.76)",input:"rgba(17, 24, 44, 0.48)",selector:"rgba(24, 32, 56, 0.54)",blur:"34px",saturate:"200%",grainOpacity:"0.08",composerShadow:"0 26px 70px rgba(2, 6, 23, 0.6), 0 0 34px rgba(99, 102, 241, 0.22)"},Jt={...tn,base:"#ffffff",layer1:"#ffffff",layer2:"#f8fafc",layer3:"#f1f5f9",overlay:"#ffffff",card:"#ffffff",border1:"#e2e8f0",border2:"#cbd5e1",sidebar:"#f1f5f9",sidebarGlass:"#f8fafc",menu:"#ffffff",input:"#ffffff",bubble:"#eff6ff",selector:"#ffffff",tip:"#1e293b",blur:"0px",saturate:"100%",grainOpacity:"0",composerShadow:"0 10px 30px rgba(15, 23, 42, 0.10)"},en={...nn,base:"#0b0f1c",layer1:"#121829",layer2:"#182036",layer3:"#1e2842",overlay:"#141b2f",card:"#121929",border1:"#252f4a",border2:"#33405f",sidebar:"#0e1424",sidebarGlass:"#131a2c",menu:"#141b2f",input:"#121929",bubble:"#1d2b4d",selector:"#161e34",tip:"#e2e8f0",blur:"0px",saturate:"100%",grainOpacity:"0",composerShadow:"0 14px 34px rgba(0, 0, 0, 0.5)"};function se(n){return`
  --ngp-composer-bg: ${n.card};
  --ngp-blur: ${n.blur};
  --ngp-saturate: ${n.saturate};
  --ngp-grain-opacity: ${n.grainOpacity};
  --ngp-composer-shadow: ${n.composerShadow};
  --ngp-border-strong: ${n.border2};
  --dsw-alias-bg-base: ${n.base};
  --dsw-alias-bg-layer-1: ${n.layer1};
  --dsw-alias-bg-layer-2: ${n.layer2};
  --dsw-alias-bg-layer-3: ${n.layer3};
  --dsw-alias-bg-overlay: ${n.overlay};
  --dsw-alias-card-fill: ${n.card};
  --dsw-alias-hovercard-bg: ${n.overlay};
  --dsw-alias-border-l1: ${n.border1};
  --dsw-alias-border-l2: ${n.border2};
  --dsw-alias-menu-group-header-fill: ${n.layer2};
  --dsw-specific-input-major: ${n.input};
  --dsw-specific-menu: ${n.menu};
  --dsw-specific-sidebar-fill: ${n.sidebar};
  --dsw-specific-sidebar-glass-fill: ${n.sidebarGlass};
  --dsw-specific-sidebar-tint: ${n.sidebarGlass};
  --dsw-specific-bubble: ${n.bubble};
  --dsw-specific-bubble-highlight: ${n.layer2};
  --dsw-specific-selector: ${n.selector};
  --dsw-specific-tip: ${n.tip};
  --dsw-specific-file-upload-track: ${n.layer2};`}function We(n,e){let t=`[data-ngp-material="${n}"][data-ngp-scheme="${e}"]`;return`html${t},
:root${t} body`}function gt(n){let e=`[data-ngp-material][data-ngp-scheme="${n}"]`;return`html${e},
  :root${e} body`}function Br(){return`
${We("matte","light")} {${se(tn)}
}
${We("matte","dark")} {${se(nn)}
}
${We("liquid","light")} {${se(bi)}
}
${We("liquid","dark")} {${se(Si)}
}
${We("solid","light")} {${se(Jt)}
}
${We("solid","dark")} {${se(en)}
}

/* \u65E0\u969C\u788D\u964D\u7EA7\uFF1A\u51CF\u5C11\u900F\u660E / \u5F3A\u5236\u9AD8\u5BF9\u6BD4\u65F6\u6309\u660E\u6697\u65B9\u6848\u5F3A\u5236\u7EAF\u8272\u5916\u89C2\uFF0C\u5173\u95ED\u6A21\u7CCA\u4E0E\u566A\u70B9 */
@media (prefers-reduced-transparency: reduce) {
  ${gt("light")} {${se(Jt)}
  }
  ${gt("dark")} {${se(en)}
  }
  html[data-ngp-material] [data-composer-card] {
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
  }
  html[data-ngp-material] #${Se},
  html[data-ngp-material] #${pe} {
    display: none !important;
  }
}
@media (forced-colors: active) {
  ${gt("light")} {${se(Jt)}
  }
  ${gt("dark")} {${se(en)}
  }
  html[data-ngp-material] [data-composer-card] {
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
    border-color: CanvasText !important;
  }
  html[data-ngp-material] #${Se},
  html[data-ngp-material] #${pe} {
    display: none !important;
  }
}

/* \u6781\u5149\u5E95\u666F */
#${pe} {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  opacity: 0.85;
  background:
    radial-gradient(60% 50% at 12% 8%, rgba(56, 189, 248, 0.20), transparent 62%),
    radial-gradient(52% 48% at 88% 12%, rgba(168, 85, 247, 0.18), transparent 64%),
    radial-gradient(64% 58% at 50% 108%, rgba(45, 212, 191, 0.16), transparent 66%),
    linear-gradient(160deg, rgba(99, 102, 241, 0.06), rgba(236, 72, 153, 0.05));
  transition: opacity 320ms ease;
}
html[data-ngp-aurora="off"] #${pe},
html[data-ngp-material="solid"] #${pe} {
  opacity: 0;
  display: none;
}

/* \u4F4E\u900F\u660E\u5EA6\u5206\u5F62\u566A\u70B9\u9897\u7C92 */
#${Se} {
  position: fixed;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  opacity: var(--ngp-grain-opacity, 0.1);
  background-image: ${hi};
  background-size: 180px 180px;
  mix-blend-mode: overlay;
  transition: opacity 320ms ease;
}
html[data-ngp-material="solid"] #${Se} {
  display: none;
}

/* \u8F93\u5165\u6846\u5361\u7247\u73BB\u7483\u6750\u8D28\uFF08DSH \u7A33\u5B9A\u5C5E\u6027 data-composer-card\uFF09 */
html[data-ngp-material] [data-composer-card] {
  background: var(--ngp-composer-bg) !important;
  backdrop-filter: blur(var(--ngp-blur, 22px)) saturate(var(--ngp-saturate, 150%));
  -webkit-backdrop-filter: blur(var(--ngp-blur, 22px)) saturate(var(--ngp-saturate, 150%));
  box-shadow: var(--ngp-composer-shadow) !important;
  transition: background 260ms ease, box-shadow 260ms ease, border-color 260ms ease;
}
html[data-ngp-material="solid"] [data-composer-card] {
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
}
`.trim()}function vi(n,e={}){return e.reducedTransparency||e.forcedColors?"solid":n==="liquid"||n==="solid"?n:"matte"}function kr(n,e){if(!n||typeof n.matchMedia!="function")return null;try{return n.matchMedia(e)??null}catch{return null}}function yi(n,e,t){let r=kr(n,e);if(!r)return null;try{if(typeof r.addEventListener=="function")return r.addEventListener("change",t),{query:e,mql:r,onChange:t,remove:()=>r.removeEventListener("change",t)};if(typeof r.addListener=="function")return r.addListener(t),{query:e,mql:r,onChange:t,remove:()=>{r.removeListener(t)}}}catch{}return null}var ht=class{constructor(e,t,r=typeof document<"u"?document:void 0,i=typeof window<"u"?window:void 0){this.ctx=e;this.prefs=t;this.doc=r;this.win=i;u(this,"store",new G({material:"matte",effectiveMaterial:"matte",scheme:"light",auroraEnabled:!0}));u(this,"cleanups",[]);u(this,"mediaBindings",[]);u(this,"grainEl",null);u(this,"auroraEl",null);u(this,"themeService");u(this,"themeScheme",null);u(this,"systemScheme","light");u(this,"reducedTransparency",!1);u(this,"forcedColors",!1);u(this,"disposed",!1)}start(){if(this.disposed)return;this.cleanups.push(ye(this.ctx,"theme",i=>{this.themeService=i,this.readTheme(),this.refresh();let o,l=()=>{this.readTheme(),this.refresh()};try{let a=i.onChange?.(l)??i.subscribe?.(l)??void 0;typeof a=="function"&&(o=a)}catch{o=void 0}return()=>{try{o?.()}catch{}this.themeService=void 0,this.readTheme(),this.refresh()}}));let e=i=>{i&&typeof i=="object"?this.applyThemeSnapshot(i):this.readTheme(),this.refresh()};try{let i=this.ctx.on?.("theme/change",e);typeof i=="function"&&this.cleanups.push(i)}catch{}let t=(i,o)=>{let l=yi(this.win,i,()=>{o(l?.mql.matches===!0),this.refresh()});l&&(o(l.mql.matches===!0),this.mediaBindings.push(l),this.cleanups.push(()=>{try{l.remove()}catch{}}))};t("(prefers-reduced-transparency: reduce)",i=>{this.reducedTransparency=i}),t("(forced-colors: active)",i=>{this.forcedColors=i}),t("(prefers-color-scheme: dark)",i=>{this.systemScheme=i?"dark":"light"});let r=this.prefs.subscribe(()=>this.refresh());this.cleanups.push(r),this.ensureLayerNodes(),this.refresh()}dispose(){if(this.disposed)return;this.disposed=!0;for(let t of this.cleanups.splice(0))try{t()}catch{}this.mediaBindings=[];for(let t of[this.grainEl,this.auroraEl])try{t?.remove()}catch{}this.grainEl=null,this.auroraEl=null;let e=this.doc?.documentElement;e&&(e.removeAttribute("data-ngp-material"),e.removeAttribute("data-ngp-scheme"),e.removeAttribute("data-ngp-aurora"))}readTheme(){try{let e=this.themeService?.getTheme?.()??null,t=e?.active?.colorScheme??e?.colorScheme;this.themeScheme=t==="dark"||t==="light"?t:null}catch{this.themeScheme=null}}applyThemeSnapshot(e){let t=e.active?.colorScheme??e.colorScheme;(t==="dark"||t==="light")&&(this.themeScheme=t)}resolveScheme(){if(this.themeScheme)return this.themeScheme;let e=kr(this.win,"(prefers-color-scheme: dark)");return e?e.matches?"dark":"light":this.systemScheme}ensureLayerNodes(){let e=this.doc,t=e?.body;if(!(!e||!t)){if(!this.auroraEl){let r=e.getElementById(pe);if(r)this.auroraEl=r;else{let i=e.createElement("div");i.id=pe,i.setAttribute("aria-hidden","true"),i.setAttribute("data-plugin","dsh-plugin-neon-glass-pet"),t.appendChild(i),this.auroraEl=i}}if(!this.grainEl){let r=e.getElementById(Se);if(r)this.grainEl=r;else{let i=e.createElement("div");i.id=Se,i.setAttribute("aria-hidden","true"),i.setAttribute("data-plugin","dsh-plugin-neon-glass-pet"),t.appendChild(i),this.grainEl=i}}}}refresh(){if(this.disposed)return;let e=this.prefs.get(),t=e.material,r=vi(t,{reducedTransparency:this.reducedTransparency,forcedColors:this.forcedColors}),i=this.resolveScheme(),o=e.auroraEnabled,l={material:t,effectiveMaterial:r,scheme:i,auroraEnabled:o};this.store.set(l),this.ensureLayerNodes();let a=this.doc?.documentElement;a&&(a.setAttribute("data-ngp-material",r),a.setAttribute("data-ngp-scheme",i),a.setAttribute("data-ngp-aurora",o&&r!=="solid"?"on":"off"))}};function Mr(){return`
.ngp-stage {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 66;
  font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif);
}

/* ---------- \u72B6\u6001\u6C14\u6CE1\uFF08\u4EC5\u4E3B\u5BA0\u4E09\u79CD\u72B6\u6001\uFF1B\u663E\u5F0F\u9AD8\u5BF9\u6BD4\u5B9E\u8272\uFF0C\u4E0D\u4F9D\u8D56\u73BB\u7483\u53D8\u91CF\uFF09 ---------- */
.ngp-bubble {
  position: fixed;
  pointer-events: none;
  z-index: 67;
  box-sizing: border-box;
  max-width: 156px;
  padding: 3px 8px;
  border-radius: 9px;
  font-size: 10.5px;
  line-height: 1.4;
  font-weight: 600;
  letter-spacing: 0.01em;
  color: #e5e7eb;
  background: #0f172a;
  border: 1px solid #334155;
  box-shadow: 0 6px 16px rgba(2, 6, 23, 0.38);
  white-space: nowrap;
  animation: ngp-bubble-in 160ms ease-out;
}
html[data-ngp-scheme="light"] .ngp-bubble {
  color: #0f172a;
  background: #ffffff;
  border-color: #cbd5e1;
}
.ngp-bubble[data-ngp-state="done"] {
  border-color: rgba(34, 197, 94, 0.72);
  box-shadow: 0 6px 16px rgba(34, 197, 94, 0.24);
}
@keyframes ngp-bubble-in {
  from { opacity: 0; transform: translateY(3px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ---------- \u4E3B\u5BA0\u7269\uFF0836\xD736px\uFF09 ---------- */
.ngp-pet {
  position: fixed;
  width: 36px;
  height: 36px;
  padding: 0;
  margin: 0;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: inherit;
  cursor: grab;
  pointer-events: auto;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  display: grid;
  place-items: center;
  outline: none;
  filter: drop-shadow(0 4px 6px rgba(2, 6, 23, 0.35));
  transition: filter 160ms ease;
  z-index: 67;
}
.ngp-pet:focus-visible {
  box-shadow: 0 0 0 2px var(--dsh-neon-color-2, #6366f1);
}
.ngp-pet[data-dragging="true"] {
  cursor: grabbing;
  z-index: 69;
  filter: drop-shadow(0 10px 14px rgba(2, 6, 23, 0.45));
}
.ngp-pet[data-team-crown="true"] {
  filter: drop-shadow(0 4px 10px rgba(250, 204, 21, 0.42));
}
.ngp-pet-sprite {
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  transform-origin: center bottom;
}
.ngp-pet-sprite svg,
.ngp-mini-sprite svg {
  display: block;
  width: 100%;
  height: 100%;
  image-rendering: pixelated;
  shape-rendering: crispEdges;
}
.ngp-pet[data-landing="true"] .ngp-pet-sprite {
  animation: ngp-land 180ms cubic-bezier(0.2, 0.9, 0.3, 1.3);
}
.ngp-pet[data-refuse="true"] .ngp-pet-sprite {
  animation: ngp-shake 0.14s linear 3;
}
.ngp-pet[data-ngp-state="idle"] .ngp-pet-sprite {
  animation: ngp-breathe 2.6s ease-in-out infinite;
}
.ngp-pet[data-ngp-state="thinking"] .ngp-pet-sprite {
  animation: ngp-bob 1.4s ease-in-out infinite;
}
.ngp-pet[data-ngp-state="tool"] .ngp-pet-sprite {
  animation: ngp-bob 0.7s ease-in-out infinite;
}
.ngp-pet[data-ngp-state="streaming"] .ngp-pet-sprite {
  animation: ngp-sway 0.8s ease-in-out infinite;
}
.ngp-pet[data-ngp-state="done"] .ngp-pet-sprite {
  animation: ngp-hop 0.5s ease-in-out infinite;
}
.ngp-pet[data-ngp-state="error"] .ngp-pet-sprite {
  animation: ngp-shake 0.16s linear infinite;
}
.ngp-pet[data-ngp-state="patting"] .ngp-pet-sprite {
  animation: ngp-hop 0.42s ease-in-out infinite;
}
/* \u62D6\u52A8\u6323\u624E\uFF1A\u53EA\u7531\u50CF\u7D20\u5E27\u9A71\u52A8\uFF0C\u4E0D\u505A\u62C9\u4F38/\u538B\u6241/\u503E\u659C\u53D8\u5F62 */
.ngp-pet[data-ngp-state="dragging"] .ngp-pet-sprite,
.ngp-mini[data-ngp-state="dragging"] .ngp-mini-sprite {
  animation: none;
}
@keyframes ngp-breathe {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-1.5px) scale(1.02); }
}
@keyframes ngp-bob {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-3px); }
}
@keyframes ngp-sway {
  0%, 100% { transform: rotate(-3deg); }
  50% { transform: rotate(3deg); }
}
@keyframes ngp-hop {
  0%, 100% { transform: translateY(0) scale(1); }
  45% { transform: translateY(-6px) scale(1.04, 0.96); }
}
@keyframes ngp-shake {
  0% { transform: translateX(-2px) rotate(-3deg); }
  50% { transform: translateX(2px) rotate(3deg); }
  100% { transform: translateX(-2px) rotate(-3deg); }
}
@keyframes ngp-land {
  0% { transform: scale(1.1, 0.86) translateY(2px); }
  60% { transform: scale(0.96, 1.06) translateY(-1px); }
  100% { transform: scale(1) translateY(0); }
}

/* \u7231\u5FC3 / \u5C0F\u9C7C\u5E72\u7C92\u5B50 */
.ngp-particle {
  position: fixed;
  pointer-events: none;
  z-index: 68;
  font-size: 11px;
  line-height: 1;
  animation: ngp-float-up 1.8s ease-out forwards;
  filter: drop-shadow(0 2px 3px rgba(236, 72, 153, 0.42));
}
.ngp-particle[data-kind="fish"] {
  font-size: 12px;
  animation-duration: 2.2s;
}
@keyframes ngp-float-up {
  0% { opacity: 0; transform: translate(0, 0) scale(0.7); }
  18% { opacity: 1; transform: translate(0, -8px) scale(1.05); }
  100% { opacity: 0; transform: translate(var(--ngp-drift, 0px), -34px) scale(0.85); }
}

/* ---------- \u5B50\u5BA0\u7269\uFF08\u4E0E\u4E3B\u5BA0\u540C\u6B3E 36\xD736\uFF0C\u65E0\u89D2\u8272\u8272\u73AF/\u9053\u5177/\u6C14\u6CE1\uFF09 ---------- */
.ngp-mini {
  position: fixed;
  width: 36px;
  height: 36px;
  box-sizing: border-box;
  padding: 0;
  margin: 0;
  border: 0;
  border-radius: 10px;
  background: transparent;
  pointer-events: auto;
  cursor: grab;
  display: grid;
  place-items: center;
  z-index: 66;
  outline: none;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  filter: drop-shadow(0 4px 6px rgba(2, 6, 23, 0.35));
  transition: opacity 420ms ease, filter 160ms ease;
}
.ngp-mini:focus-visible {
  box-shadow: 0 0 0 2px var(--dsh-neon-color-2, #6366f1);
}
.ngp-mini[data-external="true"] {
  cursor: pointer;
}
.ngp-mini[data-dragging="true"] {
  cursor: grabbing;
  z-index: 69;
  filter: drop-shadow(0 10px 14px rgba(2, 6, 23, 0.45));
}
.ngp-mini[data-phase="celebrating"] {
  animation: ngp-celebrate 0.5s ease-in-out infinite alternate;
}
.ngp-mini[data-phase="exiting"] {
  opacity: 0;
  transform: scale(0.86) translateY(6px);
}
.ngp-mini[data-ngp-state="error"] .ngp-mini-sprite {
  animation: ngp-shake 0.16s linear infinite;
}
.ngp-mini[data-ngp-state="streaming"] .ngp-mini-sprite {
  animation: ngp-sway 0.9s ease-in-out infinite;
}
@keyframes ngp-celebrate {
  from { transform: translateY(0) scale(1); }
  to { transform: translateY(-5px) scale(1.08); }
}
.ngp-mini-sprite {
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
}

.ngp-squad-badge {
  position: fixed;
  pointer-events: auto;
  cursor: pointer;
  height: 20px;
  padding: 0 7px;
  margin: 0;
  box-sizing: border-box;
  border-radius: 999px;
  border: 1px solid var(--ngp-border-strong, rgba(148, 163, 184, 0.4));
  background: #0f172a;
  color: #e5e7eb;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.02em;
  z-index: 67;
  box-shadow: 0 4px 12px rgba(2, 6, 23, 0.35);
  white-space: nowrap;
}
html[data-ngp-scheme="light"] .ngp-squad-badge {
  background: #ffffff;
  color: #0f172a;
  border-color: #cbd5e1;
}
.ngp-squad-badge:hover {
  border-color: var(--dsh-neon-color-2, #6366f1);
}

/* ---------- \u901A\u7528\u6D6E\u5C42\u9762\u677F\uFF08portal \u6D6E\u5C42\u9AD8\u4E0D\u900F\u660E\u5EA6\u5B9E\u8272\uFF0C\u4FDD\u8BC1\u53EF\u8BFB\uFF09 ---------- */
.ngp-panel {
  background: #0f172a;
  color: #f1f5f9;
  border: 1px solid #334155;
  box-shadow: 0 18px 48px rgba(2, 6, 23, 0.5);
  border-radius: 14px;
}
html[data-ngp-scheme="light"] .ngp-panel {
  background: #ffffff;
  color: #0f172a;
  border-color: #cbd5e1;
  box-shadow: 0 18px 48px rgba(15, 23, 42, 0.18);
}

.ngp-overflow-list {
  position: fixed;
  z-index: 74;
  min-width: 196px;
  max-width: 268px;
  max-height: 244px;
  overflow: auto;
  padding: 7px;
  pointer-events: auto;
  font-size: 11.5px;
}
.ngp-overflow-title {
  font-size: 10.5px;
  font-weight: 700;
  opacity: 0.72;
  padding: 2px 6px 5px;
}
.ngp-overflow-item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 5px 7px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: inherit;
  text-align: left;
  font-size: 11.5px;
  cursor: pointer;
}
.ngp-overflow-item:hover {
  background: rgba(148, 163, 184, 0.18);
}
.ngp-overflow-item[disabled] {
  opacity: 0.55;
  cursor: default;
}
.ngp-overflow-item-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: 1px;
}
.ngp-overflow-item-name {
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ngp-overflow-item-task {
  font-size: 10px;
  opacity: 0.7;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* ---------- \u6309\u94AE ---------- */
.ngp-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  height: 28px;
  padding: 0 11px;
  border-radius: 8px;
  border: 1px solid #475569;
  background: #1e293b;
  color: #e2e8f0;
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}
.ngp-btn:hover {
  background: #273449;
}
.ngp-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.ngp-btn[data-primary="true"] {
  border-color: var(--dsh-neon-color-2, #6366f1);
  background: color-mix(in srgb, var(--dsh-neon-color-2, #6366f1) 42%, #1e293b);
  color: #ffffff;
}
html[data-ngp-scheme="light"] .ngp-btn {
  border-color: #cbd5e1;
  background: #f1f5f9;
  color: #0f172a;
}
html[data-ngp-scheme="light"] .ngp-btn:hover {
  background: #e2e8f0;
}
html[data-ngp-scheme="light"] .ngp-btn[data-primary="true"] {
  background: var(--dsh-neon-color-2, #6366f1);
  color: #ffffff;
}

/* ---------- \u6A21\u6001\u786E\u8BA4\u6846\uFF08\u4E0D\u900F\u660E\u5B9E\u8272\u5361\u7247 + \u6DF1\u8272\u8499\u5C42\uFF1Bmatte/liquid/solid \xD7 light/dark \u5168\u7EC4\u5408\u53EF\u8BFB\uFF09 ---------- */
.ngp-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 85;
  background: rgba(2, 6, 23, 0.62);
  display: grid;
  place-items: center;
  pointer-events: auto;
  padding: 12px;
}
html[data-ngp-scheme="light"] .ngp-modal-backdrop {
  background: rgba(15, 23, 42, 0.48);
}
.ngp-modal {
  width: min(380px, 100%);
  box-sizing: border-box;
  padding: 16px;
  font-size: 12px;
  line-height: 1.55;
  pointer-events: auto;
  border-radius: 14px;
  background: #0f172a;
  color: #f1f5f9;
  border: 1px solid #334155;
  box-shadow: 0 18px 48px rgba(2, 6, 23, 0.55);
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
}
html[data-ngp-material][data-ngp-scheme="dark"] .ngp-modal {
  background: #0f172a;
  color: #f1f5f9;
  border-color: #334155;
}
html[data-ngp-material][data-ngp-scheme="light"] .ngp-modal {
  background: #ffffff;
  color: #0f172a;
  border-color: #cbd5e1;
}
.ngp-modal-title {
  margin: 0 0 8px;
  font-size: 14px;
  font-weight: 800;
  color: inherit;
}
.ngp-modal-desc {
  margin: 0 0 6px;
  color: #cbd5e1;
}
html[data-ngp-scheme="light"] .ngp-modal-desc {
  color: #334155;
}
.ngp-modal-warn {
  margin: 0 0 12px;
  padding: 8px 10px;
  border-radius: 9px;
  font-size: 11px;
  color: #fde68a;
  background: rgba(245, 158, 11, 0.18);
  border: 1px solid rgba(245, 158, 11, 0.58);
}
html[data-ngp-scheme="light"] .ngp-modal-warn {
  color: #92400e;
  background: #fffbeb;
  border-color: #f59e0b;
}
.ngp-modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 12px;
}
.ngp-modal [role="alert"] {
  color: #fca5a5;
  font-weight: 600;
}
html[data-ngp-scheme="light"] .ngp-modal [role="alert"] {
  color: #b91c1c;
}

/* ---------- Obsidian-Prism \u98CE\u683C\u63A8\u7406\u6ED1\u5757 ---------- */
.ngp-effort {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 2px;
  box-sizing: border-box;
  color: var(--dsw-alias-label-primary, #e2e8f0);
  font-size: 11px;
  font-weight: 600;
  user-select: none;
  -webkit-user-select: none;
  flex: none;
}
.ngp-effort-title {
  font-size: 10.5px;
  opacity: 0.72;
  white-space: nowrap;
  letter-spacing: 0.02em;
}
.ngp-effort-track {
  position: relative;
  width: 106px;
  height: 28px;
  flex: none;
  border-radius: 999px;
  cursor: pointer;
  touch-action: none;
  outline: none;
}
.ngp-effort-track:focus-visible {
  box-shadow: 0 0 0 2px var(--dsh-neon-color-2, #6366f1);
}
.ngp-effort-rail {
  position: absolute;
  inset: 0;
  border-radius: 999px;
  overflow: hidden;
  background: linear-gradient(180deg, #1c2030 0%, #12141f 56%, #0c0e17 100%);
  box-shadow:
    inset 0 2px 3px rgba(0, 0, 0, 0.55),
    inset 0 -1px 0 rgba(255, 255, 255, 0.05),
    inset 0 0 0 1px rgba(255, 255, 255, 0.10),
    0 0 calc(3px + 12px * var(--ngp-effort-energy, 0.3)) color-mix(in srgb, var(--ngp-tier-2, #6366f1) 52%, transparent);
  transition: box-shadow 220ms ease;
}
.ngp-effort[data-dragging="true"] .ngp-effort-rail {
  box-shadow:
    inset 0 2px 3px rgba(0, 0, 0, 0.55),
    inset 0 0 0 1px rgba(255, 255, 255, 0.18),
    0 0 calc(7px + 16px * var(--ngp-effort-energy, 0.3)) color-mix(in srgb, var(--ngp-tier-2, #6366f1) 68%, transparent);
}
.ngp-effort-fill {
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  width: calc(14px + (100% - 28px) * var(--ngp-effort-progress, 0));
  border-radius: 14px 0 0 14px;
  overflow: hidden;
  pointer-events: none;
  background: linear-gradient(
    90deg,
    color-mix(in srgb, var(--ngp-tier-1, #34d399) 44%, transparent) 0%,
    var(--ngp-tier-1, #34d399) 20%,
    var(--ngp-tier-2, #2dd4bf) 56%,
    var(--ngp-tier-3, #22d3ee) 84%,
    var(--ngp-tier-4, #6ee7b7) 100%
  );
  transition: width 200ms cubic-bezier(0.22, 1, 0.36, 1);
}
.ngp-effort[data-dragging="true"] .ngp-effort-fill {
  transition: width 70ms linear;
}
.ngp-effort-energy {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(100deg, transparent 12%, rgba(255, 255, 255, 0.36) 46%, rgba(255, 255, 255, 0.06) 62%, transparent 88%);
  animation: ngp-effort-sweep 2.4s linear infinite;
}
@keyframes ngp-effort-sweep {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}
.ngp-effort-stars {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: var(--ngp-effort-energy, 0.3);
  transition: opacity 200ms ease;
}
.ngp-effort[data-dragging="true"] .ngp-effort-stars {
  opacity: 1;
}
.ngp-effort-star {
  position: absolute;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 0 5px rgba(255, 255, 255, 0.95), 0 0 9px var(--ngp-tier-3, #38bdf8);
  animation: ngp-effort-star-drift var(--ngp-star-dur, 2s) linear var(--ngp-star-delay, 0s) infinite;
  pointer-events: none;
}
.ngp-effort-star[data-active="false"] {
  display: none;
}
@keyframes ngp-effort-star-drift {
  0% { transform: translate3d(0, 0, 0) scale(0.7); opacity: 0; }
  12% { opacity: 1; }
  50% { transform: translate3d(calc(var(--ngp-star-drift, 80px) * -0.5), 0, 0) scale(1); }
  88% { opacity: 1; }
  100% { transform: translate3d(calc(var(--ngp-star-drift, 80px) * -1), 0, 0) scale(0.7); opacity: 0; }
}
.ngp-effort-ticks {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.ngp-effort-tick {
  position: absolute;
  top: 50%;
  width: 3px;
  height: 3px;
  margin: -1.5px 0 0 -1.5px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.26);
  transition: background-color 140ms ease, box-shadow 140ms ease;
}
.ngp-effort-tick[data-on="true"] {
  background: rgba(255, 255, 255, 0.94);
  box-shadow: 0 0 5px rgba(255, 255, 255, 0.72);
}
.ngp-effort-knob {
  position: absolute;
  top: 50%;
  left: calc(14px + (100% - 28px) * var(--ngp-effort-progress, 0));
  width: 28px;
  height: 28px;
  margin: -14px 0 0 -14px;
  border-radius: 50%;
  background: radial-gradient(circle at 36% 30%, #ffffff 0%, #f8fafc 55%, #e2e8f0 100%);
  box-shadow:
    0 2px 6px rgba(0, 0, 0, 0.42),
    0 0 0 1px rgba(255, 255, 255, 0.6),
    0 0 calc(5px + 7px * var(--ngp-effort-energy, 0)) color-mix(in srgb, var(--ngp-tier-3, #22d3ee) 55%, transparent);
  pointer-events: none;
  transition: left 200ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 200ms ease;
  will-change: left;
}
.ngp-effort-track[data-dragging="true"] .ngp-effort-knob {
  transition: left 70ms linear, box-shadow 140ms ease;
}
.ngp-effort-value {
  position: relative;
  min-width: 40px;
  text-align: left;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.01em;
  white-space: nowrap;
  color: var(--ngp-tier-4, #e2e8f0);
  text-shadow: 0 0 calc(4px + 5px * var(--ngp-effort-energy, 0.4)) color-mix(in srgb, var(--ngp-tier-2, #6366f1) 85%, transparent);
  animation: ngp-effort-bloom 400ms cubic-bezier(0.16, 1, 0.3, 1);
}
html[data-ngp-scheme="light"] .ngp-effort-value {
  color: color-mix(in srgb, var(--ngp-tier-2, #6366f1) 70%, #0f172a);
}
@keyframes ngp-effort-bloom {
  0% { opacity: 0.55; transform: scale(0.92); filter: brightness(1); }
  30% { opacity: 1; transform: scale(1.14); filter: brightness(1.6); text-shadow: 0 0 14px #ffffff, 0 0 22px var(--ngp-tier-2, #6366f1); }
  100% { opacity: 1; transform: scale(1); filter: brightness(1); }
}
.ngp-effort-standard {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 10px;
  box-sizing: border-box;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l1, rgba(148, 163, 184, 0.24));
  background: var(--dsw-specific-input-major, rgba(148, 163, 184, 0.10));
  color: var(--dsw-alias-label-secondary, #94a3b8);
  font-size: 11px;
  font-weight: 600;
  opacity: 0.9;
  flex: none;
  cursor: default;
}

/* ---------- \u6A21\u578B\u5207\u6362\u6309\u94AE\u4E0E portal \u83DC\u5355 ---------- */
.ngp-model-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 28px;
  max-width: 148px;
  padding: 0 9px;
  box-sizing: border-box;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(148, 163, 184, 0.32));
  background: var(--dsw-specific-input-major, rgba(148, 163, 184, 0.12));
  color: var(--dsw-alias-label-primary, #e2e8f0);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  user-select: none;
  flex: none;
  transition: border-color 160ms ease, background 160ms ease;
}
.ngp-model-btn:hover:not(:disabled) {
  border-color: var(--dsh-neon-color-2, #6366f1);
}
.ngp-model-btn:disabled {
  opacity: 0.55;
  cursor: default;
}
.ngp-model-btn[aria-expanded="true"] {
  border-color: var(--dsh-neon-color-2, #6366f1);
}
.ngp-model-btn-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}
.ngp-model-btn-caret {
  font-size: 9px;
  opacity: 0.7;
  flex: none;
}
.ngp-model-menu {
  position: fixed;
  z-index: 78;
  box-sizing: border-box;
  overflow: auto;
  padding: 6px;
  pointer-events: auto;
  font-size: 12px;
}
.ngp-model-group + .ngp-model-group {
  margin-top: 4px;
  padding-top: 4px;
  border-top: 1px solid rgba(148, 163, 184, 0.22);
}
.ngp-model-group-title {
  font-size: 10px;
  font-weight: 700;
  opacity: 0.65;
  padding: 3px 8px 4px;
  letter-spacing: 0.03em;
}
.ngp-model-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  padding: 6px 8px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: inherit;
  text-align: left;
  font-size: 12px;
  cursor: pointer;
}
.ngp-model-item:hover,
.ngp-model-item[data-active="true"] {
  background: rgba(148, 163, 184, 0.18);
}
html[data-ngp-scheme="dark"] .ngp-model-item:hover,
html[data-ngp-scheme="dark"] .ngp-model-item[data-active="true"] {
  background: rgba(148, 163, 184, 0.2);
}
.ngp-model-item[data-current="true"] {
  color: var(--dsh-neon-color-2, #6366f1);
  font-weight: 700;
}
.ngp-model-item-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ngp-model-item-check {
  flex: none;
  font-size: 11px;
}
.ngp-model-empty {
  padding: 10px 8px;
  opacity: 0.7;
  font-size: 11.5px;
}

/* \u63A7\u4EF6\u65C1\u7684\u5185\u8054\u9519\u8BEF\u63D0\u793A\uFF08\u4E0D\u518D\u4F7F\u7528\u5BA0\u7269\u6C14\u6CE1\uFF09 */
.ngp-inline-error {
  display: inline-flex;
  align-items: center;
  max-width: 190px;
  height: 24px;
  padding: 0 8px;
  box-sizing: border-box;
  border-radius: 999px;
  font-size: 10.5px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: #fecaca;
  background: rgba(127, 29, 29, 0.9);
  border: 1px solid rgba(248, 113, 113, 0.72);
}
html[data-ngp-scheme="light"] .ngp-inline-error {
  color: #991b1b;
  background: #fef2f2;
  border-color: #f87171;
}

/* ---------- \u56E2\u961F\u5F00\u5173 ---------- */
.ngp-team-switch {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 10px;
  box-sizing: border-box;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(148, 163, 184, 0.32));
  background: var(--dsw-specific-input-major, rgba(148, 163, 184, 0.12));
  color: var(--dsw-alias-label-primary, #e2e8f0);
  font-size: 11px;
  font-weight: 650;
  cursor: pointer;
  user-select: none;
  flex: none;
  width: auto;
  transition: border-color 180ms ease, background 180ms ease, box-shadow 180ms ease;
}
.ngp-team-switch[data-enabled="true"] {
  border-color: var(--dsh-neon-color-2, #6366f1);
  background: color-mix(in srgb, var(--dsh-neon-color-2, #6366f1) 20%, transparent);
  box-shadow: 0 0 12px color-mix(in srgb, var(--dsh-neon-color-2, #6366f1) 35%, transparent);
}
.ngp-team-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: rgba(148, 163, 184, 0.8);
  transition: background 180ms ease, box-shadow 180ms ease;
}
.ngp-team-switch[data-enabled="true"] .ngp-team-dot {
  background: #34d399;
  box-shadow: 0 0 8px #34d399;
}
.ngp-team-switch[data-locked="true"] {
  cursor: not-allowed;
  opacity: 0.78;
}
.ngp-team-switch[data-locked="true"] .ngp-team-dot {
  background: #f59e0b;
  box-shadow: none;
}
.ngp-team-lock {
  font-size: 10px;
  opacity: 0.8;
}

/* ---------- \u9876\u680F\u83DC\u5355 ---------- */
.ngp-header-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 9px;
  box-sizing: border-box;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l1, rgba(148, 163, 184, 0.24));
  background: var(--dsw-specific-input-major, rgba(148, 163, 184, 0.10));
  color: var(--dsw-alias-label-primary, #e2e8f0);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  user-select: none;
  white-space: nowrap;
}
.ngp-header-btn:hover {
  border-color: var(--dsh-neon-color-2, #6366f1);
}
.ngp-header-menu {
  position: fixed;
  z-index: 76;
  width: 268px;
  max-width: calc(100vw - 16px);
  max-height: min(520px, calc(100vh - 24px));
  overflow: auto;
  padding: 10px;
  pointer-events: auto;
  font-size: 12px;
}
.ngp-menu-section {
  padding: 6px 4px;
  border-bottom: 1px solid rgba(148, 163, 184, 0.2);
}
.ngp-menu-section:last-child {
  border-bottom: 0;
  padding-bottom: 2px;
}
.ngp-menu-label {
  font-size: 10.5px;
  font-weight: 700;
  opacity: 0.68;
  margin-bottom: 5px;
  letter-spacing: 0.02em;
}
.ngp-seg {
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
}
.ngp-seg-btn {
  flex: 1;
  min-width: 56px;
  height: 26px;
  padding: 0 6px;
  border-radius: 8px;
  border: 1px solid rgba(148, 163, 184, 0.34);
  background: transparent;
  color: inherit;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}
.ngp-seg-btn[aria-pressed="true"] {
  border-color: var(--dsh-neon-color-2, #6366f1);
  background: color-mix(in srgb, var(--dsh-neon-color-2, #6366f1) 24%, transparent);
}
.ngp-menu-action {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: 28px;
  padding: 0 8px;
  margin-top: 4px;
  border: 1px solid rgba(148, 163, 184, 0.3);
  border-radius: 8px;
  background: transparent;
  color: inherit;
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
}
.ngp-menu-action:hover {
  background: rgba(148, 163, 184, 0.18);
}
.ngp-menu-action[aria-pressed="true"] {
  border-color: var(--dsh-neon-color-2, #6366f1);
}

@media (prefers-reduced-motion: reduce) {
  .ngp-pet-sprite,
  .ngp-pet[data-ngp-state] .ngp-pet-sprite,
  .ngp-mini,
  .ngp-mini[data-ngp-state] .ngp-mini-sprite,
  .ngp-particle,
  .ngp-bubble,
  .ngp-effort-energy,
  .ngp-effort-star,
  .ngp-effort-value {
    animation: none !important;
  }
  .ngp-effort-star {
    display: none !important;
  }
  .ngp-effort-knob,
  .ngp-effort-fill,
  .ngp-effort-track[data-dragging="true"] .ngp-effort-knob,
  .ngp-effort[data-dragging="true"] .ngp-effort-fill,
  .ngp-mini {
    transition: none !important;
  }
}
`.trim()}var xi="[data-composer-card]",Cr="data-composer-session",wi=150;function Ei(n){let e=n.getBoundingClientRect(),t=Math.round(e.left),r=Math.round(e.top),i=Math.round(e.width),o=Math.round(e.height),l=Math.round(e.right||t+i),a=Math.round(e.bottom||r+o);return{left:t,top:r,right:l,bottom:a,width:i,height:o}}function Ti(n,e){return n===e?!0:!n||!e?!1:Math.abs(n.left-e.left)<.5&&Math.abs(n.top-e.top)<.5&&Math.abs(n.right-e.right)<.5&&Math.abs(n.bottom-e.bottom)<.5&&Math.abs(n.width-e.width)<.5&&Math.abs(n.height-e.height)<.5}var bt=class{constructor(e=()=>null,t=typeof window<"u"?window:void 0,r=typeof document<"u"?document:void 0){this.getPreferredSessionId=e;this.win=t;this.doc=r;u(this,"store",new G(null));u(this,"element",null);u(this,"resizeObserver",null);u(this,"mutationObserver",null);u(this,"clearTimer",null);u(this,"disposed",!1);u(this,"scheduled",!1);u(this,"cleanups",[]);u(this,"subscribe",e=>this.store.subscribe(e))}start(){if(this.disposed)return;this.refresh();let e=this.win,t=this.doc;if(e&&typeof e.addEventListener=="function"){let r=()=>{this.scheduleMeasure()};e.addEventListener("resize",r,{passive:!0}),e.addEventListener("scroll",r,{passive:!0,capture:!0}),this.cleanups.push(()=>{e.removeEventListener("resize",r),e.removeEventListener("scroll",r,!0)})}if(t&&typeof MutationObserver=="function"){let r=t.body??t.documentElement;if(r)try{this.mutationObserver=new MutationObserver(()=>{this.scheduleMeasure()}),this.mutationObserver.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[Cr,"data-composer-card","class"]}),this.cleanups.push(()=>{this.mutationObserver?.disconnect(),this.mutationObserver=null})}catch{this.mutationObserver=null}}}getRect(){return this.store.getSnapshot()}refresh(){if(this.disposed)return this.store.getSnapshot();let e=this.findComposerElement();if(e!==this.element&&(this.detachResizeObserver(),this.element=e,this.attachResizeObserver(e)),!e)return this.clearTimer===null&&this.store.getSnapshot()!==null&&(this.clearTimer=setTimeout(()=>{this.clearTimer=null,!this.disposed&&this.findComposerElement()===null&&(this.element=null,this.detachResizeObserver(),this.store.set(null))},wi)),this.store.getSnapshot();this.cancelClearTimer();let t=Ei(e);return Ti(this.store.getSnapshot(),t)||this.store.set(t),t}dispose(){if(!this.disposed){this.disposed=!0,this.cancelClearTimer(),this.detachResizeObserver();for(let e of this.cleanups.splice(0))try{e()}catch{}this.mutationObserver=null,this.element=null}}cancelClearTimer(){this.clearTimer!==null&&(clearTimeout(this.clearTimer),this.clearTimer=null)}scheduleMeasure(){this.disposed||this.scheduled||(this.scheduled=!0,queueMicrotask(()=>{this.scheduled=!1,!this.disposed&&this.refresh()}))}attachResizeObserver(e){if(!(!e||typeof ResizeObserver!="function"))try{let t=new ResizeObserver(()=>{this.disposed||this.element!==e||this.refresh()});t.observe(e),this.resizeObserver=t}catch{this.resizeObserver=null}}detachResizeObserver(){if(this.resizeObserver){try{this.resizeObserver.disconnect()}catch{}this.resizeObserver=null}}findComposerElement(){let e=this.doc;if(!e||typeof e.querySelectorAll!="function")return null;let t=[];try{t=Array.from(e.querySelectorAll(xi))}catch{return null}if(t.length===0)return null;let r=this.getPreferredSessionId();if(r){let o=t.find(l=>l.getAttribute(Cr)===r);if(o)return o}let i=t.filter(o=>{let l=o.getBoundingClientRect();return l.width>0&&l.height>0});return i[i.length-1]??t[t.length-1]??null}};var Pi=new Set(["matte","liquid","solid"]),Ri=new Set(["whale","cat","otter"]);function Ii(n,e,t){return Math.min(t,Math.max(e,n))}function Dr(n){return typeof n=="number"&&Number.isFinite(n)}function Ar(n){return!n||typeof n!="object"?{...fe}:{material:Pi.has(n.material)?n.material:fe.material,petSpecies:Ri.has(n.petSpecies)?n.petSpecies:fe.petSpecies,neonEnabled:typeof n.neonEnabled=="boolean"?n.neonEnabled:fe.neonEnabled,auroraEnabled:typeof n.auroraEnabled=="boolean"?n.auroraEnabled:fe.auroraEnabled,petEnabled:typeof n.petEnabled=="boolean"?n.petEnabled:fe.petEnabled,shiny:typeof n.shiny=="boolean"?n.shiny:fe.shiny,affinity:Dr(n.affinity)&&n.affinity>=0?Math.floor(n.affinity):fe.affinity,treats:Dr(n.treats)?Ii(Math.floor(n.treats),0,_t):Nt}}function Bi(n,e){return n.material===e.material&&n.petSpecies===e.petSpecies&&n.neonEnabled===e.neonEnabled&&n.auroraEnabled===e.auroraEnabled&&n.petEnabled===e.petEnabled&&n.shiny===e.shiny&&n.affinity===e.affinity&&n.treats===e.treats}var St=class{constructor(e,t=un){u(this,"state");u(this,"listeners",new Set);u(this,"storageKey");u(this,"ctx");u(this,"getSnapshot",()=>this.state);u(this,"subscribe",e=>(this.listeners.add(e),()=>{this.listeners.delete(e)}));this.ctx=e,this.storageKey=t,this.state=this.loadInitial()}loadInitial(){let e=null;try{if(typeof window<"u"&&window.localStorage){let t=window.localStorage.getItem(this.storageKey);t&&(e=JSON.parse(t))}}catch{e=null}try{let t=this.ctx?.get?.("configForms")?.get?.("neon-glass-pet");if(t){let r=t.get?.("material")??t.getSnapshot?.()?.value?.material,i=t.get?.("petSpecies")??t.getSnapshot?.()?.value?.petSpecies;e={...e??{},...typeof r=="string"?{material:r}:{},...typeof i=="string"?{petSpecies:i}:{}}}}catch{}return Ar(e)}get(){return this.state}update(e){let t=Ar({...this.state,...e});if(Bi(t,this.state))return this.state;this.state=t,this.persist(t);for(let r of[...this.listeners])try{r(this.state)}catch{}return this.state}incrementAffinity(e=1){return!Number.isFinite(e)||e<=0?this.state.affinity:this.update({affinity:this.state.affinity+Math.floor(e)}).affinity}consumeTreat(){return this.state.treats<=0?!1:(this.update({treats:this.state.treats-1}),!0)}awardTreat(e=1){return!Number.isFinite(e)||e<=0?this.state.treats:this.update({treats:Math.min(_t,this.state.treats+Math.floor(e))}).treats}persist(e){try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(this.storageKey,JSON.stringify(e))}catch{}try{let t=this.ctx?.get?.("configForms")?.get?.("neon-glass-pet");t?.set?.("material",e.material),t?.set?.("petSpecies",e.petSpecies)}catch{}}};var ki={patKind:null,patUntil:0,patBurstId:0,lastPatScoredAt:0,refuseUntil:0,doneUntil:0,errorUntil:0,simulatedState:null,effortPreviewTier:null,landingUntil:0};function Te(n){return!!n&&typeof n=="object"&&n.ok===!1}function Pe(n){return n?.error}function Mi(n){let e=typeof n?.innerWidth=="number"&&n.innerWidth>0?n.innerWidth:1280,t=typeof n?.innerHeight=="number"&&n.innerHeight>0?n.innerHeight:800;return{width:e,height:t}}var rn=class{constructor(e){this.ctx=e;u(this,"preferences");u(this,"glass");u(this,"neon");u(this,"bridge");u(this,"squad");u(this,"composer");u(this,"interaction",new G({...ki}));u(this,"timers",new $e);u(this,"cleanups",[]);u(this,"disposed",!1);u(this,"started",!1);u(this,"prevBridge",null);u(this,"prevRunning",!1);u(this,"lastSubmittedEffortId",null);u(this,"lastSubmittedSessionId",null);u(this,"loadedDirectories",new Set);u(this,"patTimer",null);u(this,"doneTimer",null);u(this,"errorTimer",null);u(this,"landingTimer",null);u(this,"refuseTimer",null);u(this,"doc");u(this,"win");u(this,"styleEls",[]);this.doc=typeof document<"u"?document:void 0,this.win=typeof window<"u"?window:void 0,this.preferences=new St(e),this.glass=new ht(e,this.preferences,this.doc,this.win),this.neon=new at(this.doc),this.bridge=new ct(e),this.squad=new mt({setTimer:(t,r)=>this.timers.setTimeout(t,r),clearTimer:t=>this.timers.clearTimeout(t)}),this.composer=new bt(()=>this.bridge.getActiveSessionId(),this.win,this.doc)}start(){this.started||this.disposed||(this.started=!0,this.injectStyles(),this.glass.start(),this.neon.start(),this.composer.start(),this.cleanups.push(this.preferences.subscribe(()=>{this.neon.setEnabled(this.preferences.get().neonEnabled)})),this.neon.setEnabled(this.preferences.get().neonEnabled),this.cleanups.push(this.bridge.store.subscribe(()=>this.handleBridgeChange())),this.bridge.start(),this.neon.setTier(this.effectiveTier()),this.handleBridgeChange())}dispose(){if(!this.disposed){this.disposed=!0;for(let e of this.cleanups.splice(0))try{e()}catch{}this.timers.clearAll(),this.patTimer=null,this.doneTimer=null,this.errorTimer=null,this.landingTimer=null,this.refuseTimer=null,this.loadedDirectories.clear(),this.squad.dispose(),this.composer.dispose(),this.bridge.dispose(),this.neon.dispose(),this.glass.dispose();for(let e of this.styleEls)try{e.remove()}catch{}this.styleEls=[]}}injectStyles(){let e=this.doc;if(!e)return;let t=e.head??e.documentElement;if(!t)return;let r=[[st.glass,Br()],[st.neon,Wn()],[st.ui,Mr()]];for(let[i,o]of r)try{let l=e.getElementById(i);l&&l.remove();let a=e.createElement("style");a.id=i,a.setAttribute("data-plugin",cn),a.textContent=o,t.appendChild(a),this.styleEls.push(a)}catch{}}getViewport(){return Mi(this.win)}getComposerRect(){return this.composer.getRect()}effectiveTier(){let e=this.interaction.getSnapshot().effortPreviewTier;if(e)return e;let t=this.bridge.getSnapshot().effort;return t.supported?t.tier:"minimal"}getVisualState(){let e=Date.now(),t=this.interaction.getSnapshot(),r=this.bridge.getSnapshot(),i=t.patKind!==null&&t.patUntil>e;return ut({patting:i,simulated:t.simulatedState,error:t.errorUntil>e,done:t.doneUntil>e,tool:r.toolActive,streaming:r.streaming,thinking:r.thinking})}pat(){if(this.disposed)return{scored:!1,affinity:this.preferences.get().affinity,burstId:0};let e=Date.now(),t=this.interaction.getSnapshot(),r=ur(t.lastPatScoredAt,e,Bn);r&&(this.preferences.incrementAffinity(In),this.interaction.set(o=>({...o,lastPatScoredAt:e})));let i=t.patBurstId+1;return this.startPatting("pat",i,e,kn),{scored:r,affinity:this.preferences.get().affinity,burstId:i}}feed(){if(this.disposed)return{fed:!1,treats:this.preferences.get().treats,affinity:this.preferences.get().affinity};let e=Date.now(),t=this.preferences.get();if(t.treats<=0){let i=e+At;return this.interaction.set(o=>({...o,refuseUntil:i})),this.refuseTimer&&this.timers.clearTimeout(this.refuseTimer),this.refuseTimer=this.timers.setTimeout(()=>{this.refuseTimer=null,!this.disposed&&this.interaction.set(o=>o.refuseUntil===i?{...o,refuseUntil:0}:o)},At),{fed:!1,treats:0,affinity:t.affinity}}this.preferences.update({treats:t.treats-1,affinity:t.affinity+Mn});let r=this.interaction.getSnapshot().patBurstId+1;return this.startPatting("feed",r,e,Cn),{fed:!0,treats:this.preferences.get().treats,affinity:this.preferences.get().affinity}}startPatting(e,t,r,i){this.patTimer&&(this.timers.clearTimeout(this.patTimer),this.patTimer=null),this.interaction.set(o=>({...o,patKind:e,patUntil:r+i,patBurstId:t})),this.patTimer=this.timers.setTimeout(()=>{this.patTimer=null,!this.disposed&&this.interaction.set(o=>o.patBurstId===t?{...o,patKind:null,patUntil:0}:o)},i)}setSimulatedState(e){this.disposed||this.interaction.set(t=>({...t,simulatedState:e}))}setEffortPreview(e){this.interaction.getSnapshot().effortPreviewTier!==e&&(this.interaction.set(r=>({...r,effortPreviewTier:e})),this.neon.setTier(this.effectiveTier()))}triggerDone(){if(this.disposed)return;let e=Date.now();this.preferences.awardTreat(Dn),this.doneTimer&&this.timers.clearTimeout(this.doneTimer),this.errorTimer&&(this.timers.clearTimeout(this.errorTimer),this.errorTimer=null),this.interaction.set(t=>({...t,doneUntil:e+Mt,errorUntil:0})),this.neon.pulseDone(),this.doneTimer=this.timers.setTimeout(()=>{this.doneTimer=null,!this.disposed&&this.interaction.set(t=>({...t,doneUntil:0}))},Mt)}triggerError(){if(this.disposed)return;let e=Date.now();this.errorTimer&&this.timers.clearTimeout(this.errorTimer),this.doneTimer&&(this.timers.clearTimeout(this.doneTimer),this.doneTimer=null),this.interaction.set(t=>({...t,errorUntil:e+Le,doneUntil:0})),this.neon.pulseError(Le),this.errorTimer=this.timers.setTimeout(()=>{this.errorTimer=null,!this.disposed&&this.interaction.set(t=>({...t,errorUntil:0}))},Le)}handleBridgeChange(){if(this.disposed)return;let e=this.bridge.getSnapshot(),t=this.prevBridge,r=Date.now();if(this.interaction.getSnapshot().effortPreviewTier||this.neon.setTier(this.effectiveTier()),this.neon.setBasePhase(e.running?"running":"idle"),!t){this.prevBridge=e,this.prevRunning=e.running,this.squad.sync(e.subagents,{teamEnabled:e.team.enabled,sessionId:e.activeSessionId});return}if(t.activeSessionId!==e.activeSessionId)this.clearTransientStates(),this.prevRunning=e.running,this.lastSubmittedEffortId=null,this.lastSubmittedSessionId=null,this.interaction.getSnapshot().effortPreviewTier&&(this.interaction.set(o=>({...o,effortPreviewTier:null})),this.neon.setTier(this.effectiveTier()));else{if(e.errorTick!==t.errorTick){let o=this.bridge.getErrorSessionId();(o===null||o===e.activeSessionId)&&this.triggerError()}e.running&&!this.prevRunning?(this.clearTransientStates(),this.neon.setBasePhase("running")):!e.running&&this.prevRunning&&(e.error||this.interaction.getSnapshot().errorUntil>r?this.interaction.getSnapshot().errorUntil<=r&&this.triggerError():this.triggerDone()),this.prevRunning=e.running}this.lastSubmittedEffortId&&this.lastSubmittedSessionId===e.activeSessionId&&e.effort.effortId===this.lastSubmittedEffortId&&(this.lastSubmittedEffortId=null,this.lastSubmittedSessionId=null,this.interaction.getSnapshot().effortPreviewTier&&this.interaction.set(o=>({...o,effortPreviewTier:null})),this.neon.setTier(this.effectiveTier())),this.squad.sync(e.subagents,{teamEnabled:e.team.enabled,sessionId:e.activeSessionId}),this.prevBridge=e}clearTransientStates(){this.doneTimer&&(this.timers.clearTimeout(this.doneTimer),this.doneTimer=null),this.errorTimer&&(this.timers.clearTimeout(this.errorTimer),this.errorTimer=null);let e=this.interaction.getSnapshot();(e.doneUntil!==0||e.errorUntil!==0)&&this.interaction.set(t=>({...t,doneUntil:0,errorUntil:0})),this.neon.clearPulse()}clearTransient(){this.disposed||this.clearTransientStates()}pulseLanding(){if(this.disposed)return;let e=Date.now();this.landingTimer&&this.timers.clearTimeout(this.landingTimer),this.interaction.set(t=>({...t,landingUntil:e+Dt})),this.landingTimer=this.timers.setTimeout(()=>{this.landingTimer=null,!this.disposed&&this.interaction.set(t=>({...t,landingUntil:0}))},Dt)}resolveSessionDirectory(e){if(!e)return null;let t=this.bridge.getModelDirectoriesService();if(!t)return null;try{let r=t.directoryFor?.(e);if(!r)return null;if(!this.loadedDirectories.has(e)){this.loadedDirectories.add(e);try{let i=r.load?.();i&&typeof i.catch=="function"&&i.catch(()=>{this.loadedDirectories.delete(e)})}catch{this.loadedDirectories.delete(e)}}return r}catch{return null}}async commitEffort(e){return this.commitSelection({sessionId:e.sessionId,provider:e.provider,model:e.model,reasoningEffort:e.effortId,isSubagent:e.isSubagent,directory:e.directory,trackPreview:!0})}async commitModelSwitch(e){return this.commitSelection({sessionId:e.sessionId,provider:e.provider,model:e.model,reasoningEffort:e.reasoningEffort,isSubagent:e.isSubagent,directory:e.directory,trackPreview:!1})}async commitSelection(e){if(this.disposed)return{ok:!1,error:new Error("runtime disposed")};let{sessionId:t,provider:r,model:i,reasoningEffort:o,isSubagent:l}=e;if(!t)return{ok:!1,error:new Error("missing sessionId")};let a=t===this.bridge.getActiveSessionId(),d=e.trackPreview&&o!==void 0;d&&a&&(this.lastSubmittedEffortId=o,this.lastSubmittedSessionId=t,this.timers.setTimeout(()=>{this.disposed||this.lastSubmittedEffortId!==o||this.lastSubmittedSessionId!==t||(this.lastSubmittedEffortId=null,this.lastSubmittedSessionId=null,this.interaction.getSnapshot().effortPreviewTier&&this.interaction.set(b=>({...b,effortPreviewTier:null})),this.neon.setTier(this.effectiveTier()))},1500));let m=b=>(a&&d&&this.lastSubmittedEffortId===o&&this.lastSubmittedSessionId===t&&(this.lastSubmittedEffortId=null,this.lastSubmittedSessionId=null,this.setEffortPreview(null)),{ok:!1,error:b}),h=o!==void 0?{provider:r,model:i,reasoningEffort:o}:{provider:r,model:i};try{let b=e.directory!==void 0?e.directory:this.resolveSessionDirectory(t);if(b&&typeof b.select=="function"){let S=await b.select(h);return Te(S)?m(Pe(S)):{ok:!0}}if(l){let S=this.bridge.getSubagentsNamespace();if(S&&typeof S.selectModelByUser=="function"){let T=await S.selectModelByUser({childSessionId:t,...h});return Te(T)?m(Pe(T)):{ok:!0}}let v;try{v=this.bridge.getRemoteService()?.subagents}catch{v=void 0}if(!v||typeof v.selectModelByUser!="function")return m(new Error("subagent model selection unavailable"));let g=await v.selectModelByUser({childSessionId:t,...h});return Te(g)?m(Pe(g)):{ok:!0}}let E=this.bridge.getSessionNamespace();if(E&&typeof E.selectModel=="function"){let S=await E.selectModel({sessionId:t,...h});return Te(S)?m(Pe(S)):{ok:!0}}let y;try{y=this.bridge.getRemoteService()?.session}catch{y=void 0}if(!y||typeof y.selectModel!="function")return m(new Error("model selection unavailable"));let D=await y.selectModel({sessionId:t,...h});return Te(D)?m(Pe(D)):{ok:!0}}catch(b){return m(b)}}async setTeamEnabled(e,t){if(this.disposed||!e)return{ok:!1,error:new Error("invalid session")};try{let r=!1,i=this.bridge.getAgentTeamsNamespace();if(i&&typeof i.setEnabled=="function"){let o=await i.setEnabled(e,t);if(Te(o))return{ok:!1,error:Pe(o)};r=!0}else{let o,l;try{o=this.bridge.getRemoteService()?.agentTeams}catch(a){o=void 0,l=a}if(o&&typeof o.setEnabled=="function"){let a=await o.setEnabled(e,t);if(Te(a))return{ok:!1,error:Pe(a)};r=!0}if(!r)return{ok:!1,error:l??new Error("agent teams namespace unavailable")}}if(!r)return{ok:!1,error:new Error("agent teams namespace unavailable")};try{if(await this.ctx.get?.("configForms")?.get?.("agent-team")?.set?.("defaultEnabled",t)===!1)return{ok:!0,defaultSaveFailed:!0}}catch{return{ok:!0,defaultSaveFailed:!0}}return{ok:!0}}catch(r){return{ok:!1,error:r}}}openSubagentChat(e){if(!e||e.mode==="external")return!1;let t=Ir(e.id,e.parentId,e.mode);try{let r=this.ctx.get?.("sidebarRight");if(r&&typeof r.openResource=="function")return r.openResource(t,{kind:"subagentchat",preferNewPane:!0}),!0;if(r&&typeof r.open=="function")return r.open(t),!0;if(r&&typeof r.show=="function")return r.show(t),!0}catch{}return!1}setActiveSessionId(e){this.bridge.setActiveSessionId(e)}refreshComposer(){this.composer.refresh()}};function Nr(n){return new rn(n)}var Lr=["slots"],on=new WeakMap;function vt(n,e){let t=r=>_r.createElement(e,{...r,key:r.sessionId,runtime:n});return t.displayName=`NgpBound(${e.displayName??e.name??"Component"})`,t}function yt(n,e,t,r){let i=n.slots;if(!i)return;let o={name:e,...t},l=()=>{if(typeof i.inject=="function"){let a=i.inject(e,()=>{if(typeof i.register=="function")return i.register(o,r)});return typeof a=="function"?a:void 0}if(typeof i.register=="function"){let a=i.register(o,r);return typeof a=="function"?a:void 0}};typeof n.effect=="function"?n.effect(()=>{let a=l();return()=>{try{a?.()}catch{}}}):l()}function Or(n){if(!n||typeof n!="object")return;let e=Nr(n);on.set(n,e);let t=()=>{try{e.start()}catch(r){throw e.dispose(),r}return()=>{e.dispose(),on.get(n)===e&&on.delete(n)}};typeof n.effect=="function"?n.effect(t):t(),yt(n,"shell.overlay",{id:"neon-glass-pet.overlay",order:66},vt(e,Rr)),yt(n,"conversation.input.left",{id:"neon-glass-pet.effort-slider",order:200},vt(e,ar)),yt(n,"conversation.input.left",{id:"neon-glass-pet.team-switch",order:210},vt(e,dn)),yt(n,"conversation.session.header.utilities",{id:"neon-glass-pet.header",order:110},vt(e,cr));try{n.get?.("ngpDemo")?.attach?.(e)}catch{}}var Ci="dsh-plugin-neon-glass-pet";return Gr(Di);})();
return __dshNeonGlassPet;}});
