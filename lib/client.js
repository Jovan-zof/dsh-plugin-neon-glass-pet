window.__ModuleLoader__.load({id:"dsh-plugin-neon-glass-pet",factory(require){"use strict";const React=require("react");
"use strict";var __dshNeonGlassPet=(()=>{var $r=Object.create;var Fe=Object.defineProperty;var Wr=Object.getOwnPropertyDescriptor;var Fr=Object.getOwnPropertyNames;var Hr=Object.getPrototypeOf,Yr=Object.prototype.hasOwnProperty;var zr=(n,e,t)=>e in n?Fe(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var X=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var jr=(n,e)=>{for(var t in e)Fe(n,t,{get:e[t],enumerable:!0})},Jt=(n,e,t,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of Fr(e))!Yr.call(n,i)&&i!==t&&Fe(n,i,{get:()=>e[i],enumerable:!(r=Wr(e,i))||r.enumerable});return n};var ve=(n,e,t)=>(t=n!=null?$r(Hr(n)):{},Jt(e||!n||!n.__esModule?Fe(t,"default",{value:n,enumerable:!0}):t,n)),Gr=n=>Jt(Fe({},"__esModule",{value:!0}),n);var u=(n,e,t)=>zr(n,typeof e!="symbol"?e+"":e,t);var _i={};jr(_i,{PLUGIN_MODULE_ID:()=>Li,apply:()=>Sr,inject:()=>br});var mr=ve(X("react"),1);var M=ve(X("react"),1),ue=X("react");var Ur=ve(X("react"),1);function de(n){if(typeof n!="function")return null;try{let e=n();return typeof e=="function"?e:null}catch{return null}}var Ae=X("react");function G(n){return(0,Ae.useSyncExternalStore)(e=>n.subscribe(e),()=>n.getSnapshot(),()=>n.getSnapshot())}function en(){let n="(prefers-reduced-motion: reduce)",[e,t]=(0,Ae.useState)(()=>{try{return typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia(n).matches===!0:!1}catch{return!1}});return(0,Ae.useEffect)(()=>{if(typeof window>"u"||typeof window.matchMedia!="function")return;let r=null;try{r=window.matchMedia(n)}catch{return}if(!r)return;let i=()=>{t(r?.matches===!0)};i();try{if(typeof r.addEventListener=="function")return r.addEventListener("change",i),()=>r?.removeEventListener("change",i);let o=r;return o.addListener?.(i),()=>o.removeListener?.(i)}catch{return}},[]),e}function He(n,e,t){if(typeof n=="function")try{return t?n(e,t):n(e)}catch{return}}function Me(n,e,t){if(typeof n!="function")return t;try{let r=n(e);return r===void 0?t:r}catch{return t}}function De(n,e,t){if(typeof n!="function")return t;try{let r=n(e);return r===void 0?t:r}catch{return t}}function tn(n){let{runtime:e}=n,t=G(e.bridge.store),r=de(n.useDocumentPortal),i=n.sessionId??t.activeSessionId??"",o=He(n.useProjection,"agentTeam"),a=He(n.useProjection,"modelSelection"),s=Me(n.useSession,H=>H?.subagent!==null&&H?.subagent!==void 0,!1),d=De(n.useSessions,H=>H?.byId?.[i]?.origin==="subagent",!1),[f,c]=(0,ue.useState)(!1),[g,b]=(0,ue.useState)(!1),[m,w]=(0,ue.useState)(null),S=!n.sessionId||n.sessionId===t.activeSessionId,x=typeof n.useProjection=="function";(0,ue.useEffect)(()=>{n.sessionId&&!s&&!d&&e.setActiveSessionId(n.sessionId)},[e,n.sessionId,s,d]);let h=o&&typeof o=="object"?o:void 0,E=S?t.team:void 0,y=h?h.enabled===!0||h.mode?.enabled===!0:E?.enabled===!0,R=h!==void 0||E?.available===!0,A=s||d||S&&t.isSubagent,z=S?t.modelSelection:null,F=x?a!=null:z!=null,N=(a&&typeof a=="object"?a:null)??z,V=N?N.lastUsed??null:null,K=V!=null,j=(0,ue.useCallback)(async H=>{if(!(!i||A)){b(!0),w(null);try{(await e.setTeamEnabled(i,H)).ok||w("\u5207\u6362\u667A\u80FD\u4F53\u56E2\u961F\u534F\u4F5C\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5")}catch{w("\u5207\u6362\u667A\u80FD\u4F53\u56E2\u961F\u534F\u4F5C\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5")}finally{b(!1)}}},[e,i,A]),Te=()=>{if(!(A||g||!R||!F)){if(y){if(K){c(!0);return}j(!1);return}j(!0)}},se=f?M.createElement("div",{className:"ngp-modal-backdrop","data-testid":"ngp-team-confirm-backdrop",onPointerDown:H=>{H.target===H.currentTarget&&c(!1)}},M.createElement("div",{className:"ngp-modal ngp-panel",role:"dialog","aria-modal":"true","aria-labelledby":"ngp-team-confirm-title","data-testid":"ngp-team-confirm"},M.createElement("h3",{className:"ngp-modal-title",id:"ngp-team-confirm-title"},"\u786E\u8BA4\u5173\u95ED\u667A\u80FD\u4F53\u56E2\u961F\u534F\u4F5C\uFF1F"),M.createElement("p",{className:"ngp-modal-desc"},"\u5BF9\u8BDD\u8FC7\u7A0B\u4E2D\u5173\u95ED\u667A\u80FD\u4F53\u56E2\u961F\u534F\u4F5C\uFF0C\u5C06\u505C\u6B62\u5171\u4EAB\u4EFB\u52A1\u5DE5\u5177\u548C\u56E2\u961F\u534F\u8C03\u6307\u4EE4\u3002"),M.createElement("p",{className:"ngp-modal-warn"},"\u5173\u95ED\u540E\u53EF\u80FD\u5F71\u54CD\u7F13\u5B58\u590D\u7528\u3001\u589E\u52A0\u540E\u7EED token \u7528\u91CF\u4E0E\u5F00\u9500\uFF0C\u5E76\u5F71\u54CD\u5F53\u524D\u4EFB\u52A1\u7684\u534F\u4F5C\u6548\u679C\u3002"),m?M.createElement("p",{role:"alert",className:"ngp-modal-desc"},m):null,M.createElement("div",{className:"ngp-modal-actions"},M.createElement("button",{type:"button",className:"ngp-btn","data-testid":"ngp-team-confirm-cancel",disabled:g,onClick:()=>c(!1)},"\u53D6\u6D88"),M.createElement("button",{type:"button",className:"ngp-btn","data-primary":"true","data-testid":"ngp-team-confirm-ok",disabled:g,onClick:()=>{c(!1),j(!1)}},"\u786E\u8BA4\u5173\u95ED")))):null;return M.createElement(M.Fragment,null,A?M.createElement("span",{className:"ngp-team-switch","data-testid":"ngp-team-switch","data-locked":"true","data-enabled":y?"true":"false",role:"button","aria-disabled":"true","aria-label":"\u667A\u80FD\u4F53\u56E2\u961F\u534F\u4F5C\uFF1A\u7EE7\u627F\u56E2\u961F\uFF08\u5B50\u4F1A\u8BDD\u53EA\u8BFB\uFF09",title:"\u5B50\u4F1A\u8BDD\u7EE7\u627F\u4E3B\u4F1A\u8BDD\u7684\u56E2\u961F\u8BBE\u7F6E"},M.createElement("span",{className:"ngp-team-dot","aria-hidden":"true"}),"\u7EE7\u627F\u56E2\u961F",M.createElement("span",{className:"ngp-team-lock","aria-hidden":"true"},"\u{1F512}")):M.createElement("button",{type:"button",className:"ngp-team-switch","data-testid":"ngp-team-switch","data-locked":"false","data-enabled":y?"true":"false","aria-pressed":y,"aria-busy":g||void 0,"data-model-known":F?"true":"false",disabled:g||!R||!F,title:R?F?y?"\u5173\u95ED\u667A\u80FD\u4F53\u56E2\u961F\u534F\u4F5C":"\u5F00\u542F\u667A\u80FD\u4F53\u56E2\u961F\u534F\u4F5C":"\u6A21\u578B\u9009\u62E9\u4FE1\u606F\u52A0\u8F7D\u4E2D\u2026":"\u5F53\u524D\u4F1A\u8BDD\u4E0D\u652F\u6301\u667A\u80FD\u4F53\u56E2\u961F\u534F\u4F5C",onClick:Te},M.createElement("span",{className:"ngp-team-dot","aria-hidden":"true"}),y?"\u56E2\u961F\u5DF2\u5F00\u542F":"\u56E2\u961F\u534F\u4F5C"),m&&!f?M.createElement("span",{role:"alert",style:{fontSize:10,opacity:.85}},m):null,se?r?M.createElement(r,null,se):se:null)}var W=ve(X("react"),1),_=X("react");var nn="dsh-plugin-neon-glass-pet",rn="dsh-ngp:preferences:v1",et={glass:"dsh-ngp-style-glass",neon:"dsh-ngp-style-neon",ui:"dsh-ngp-style-ui"};var ie="dsh-ngp-aurora-backdrop",ce="dsh-ngp-grain-overlay",on=4,sn=3e3,an=450,ln=900,tt=2500,ye=4e3,pe=72,xe=72,dn=44,un=44,cn=8,pn=5,fn=28,hn=16,gn=2,wt=12,Tt=180,Ye=.04,ze=.9,Et=.08,Z={mode:"docked",railRatio:Et},mn=.6,bn=1,Sn=3e3,vn=1800,yn=5,Pt=2200,Bt=3,Rt=20,xn=1,wn=3,Tn=3e4,Le=3200,En=.35,It=18,J={material:"matte",petSpecies:"whale",neonEnabled:!0,auroraEnabled:!0,petEnabled:!0,shiny:!1,muteBubbles:!1,affinity:0,treats:Bt,nickname:"",petPlacement:Z},Pn=[{value:"matte",label:"\u78E8\u7802\u73BB\u7483",shortLabel:"\u78E8\u7802",description:"\u9AD8\u96FE\u5EA6\u67D4\u5149\u78E8\u7802 + \u7EC6\u5FAE\u566A\u70B9\u7EB9\u7406\uFF08\u9ED8\u8BA4\uFF09"},{value:"liquid",label:"\u901A\u900F\u73BB\u7483",shortLabel:"\u901A\u900F",description:"\u8F7B\u76C8\u9AD8\u900F\u6298\u5C04\u9AD8\u5149\uFF0C\u900F\u51FA\u66F4\u591A\u6D41\u5149\u5C42\u6B21"},{value:"solid",label:"\u7EAF\u8272\u964D\u7EA7",shortLabel:"\u7EAF\u8272",description:"\u5173\u95ED\u80CC\u666F\u6A21\u7CCA\uFF0C\u9AD8\u5BF9\u6BD4\u5EA6\u96F6\u900F\u660E\u964D\u7EA7\u6A21\u5F0F"}],nt=[{value:"whale",label:"\u50CF\u7D20\u5C0F\u9CB8\u9C7C",emoji:"\u{1F433}"},{value:"cat",label:"\u50CF\u7D20\u5C0F\u6A58\u732B",emoji:"\u{1F431}"},{value:"otter",label:"\u50CF\u7D20\u5C0F\u6C34\u736D",emoji:"\u{1F9A6}"}],je={whale:"\u5C0F\u9CB8",cat:"\u6A58\u5EA7",otter:"\u56E2\u56E2"},Bn={whale:"\u5C0F\u9CB8\u9C7C",cat:"\u5C0F\u6A58\u732B",otter:"\u5C0F\u6C34\u736D"},kt=["minimal","low","medium","high","max"],we={off:{tier:"off",label:"\u6781\u901F\u5173\u95ED",shortLabel:"\u5173",description:"\u51B0\u5DDD\u51B0\u84DD\u5FAE\u6D41\u5149 \xB7 \u6700\u4F4E\u601D\u8003\u5F00\u9500",colors:["#7dd3fc","#38bdf8","#bae6fd","#e0f2fe"],speedSec:7.5,idleSpeedSec:16.5,glowIntensity:.5},minimal:{tier:"minimal",label:"\u6781\u7B80",shortLabel:"\u6781\u7B80",description:"\u51B0\u84DD\u5FAE\u6D41\u5149 \xB7 \u5FEB\u901F\u76F4\u7B54",colors:["#7dd3fc","#38bdf8","#bae6fd","#e0f2fe"],speedSec:7.5,idleSpeedSec:16.5,glowIntensity:.5},low:{tier:"low",label:"\u8F7B\u91CF",shortLabel:"\u8F7B",description:"\u8584\u8377\u9752\u6D41\u5149 \xB7 \u8F7B\u5EA6\u63A8\u7406",colors:["#34d399","#2dd4bf","#22d3ee","#6ee7b7"],speedSec:4.8,idleSpeedSec:10.56,glowIntensity:.65},medium:{tier:"medium",label:"\u5747\u8861",shortLabel:"\u4E2D",description:"\u7535\u5149\u84DD\u7D2B\u6D41\u5149 \xB7 \u5747\u8861\u601D\u8003",colors:["#3b82f6","#6366f1","#818cf8","#38bdf8"],speedSec:3,idleSpeedSec:6.6,glowIntensity:.8},high:{tier:"high",label:"\u6DF1\u5EA6",shortLabel:"\u9AD8",description:"\u9713\u8679\u7D2B\u6D0B\u7EA2\u6D41\u5149 \xB7 \u6DF1\u5EA6\u63A8\u7406",colors:["#a855f7","#ec4899","#d946ef","#8b5cf6"],speedSec:1.6,idleSpeedSec:3.52,glowIntensity:.92},max:{tier:"max",label:"\u6781\u9650",shortLabel:"\u6781",description:"\u70BD\u91D1\u8679\u5F69\u8109\u51B2 \xB7 \u6EE1\u8F7D\u63A8\u7406",colors:["#f59e0b","#f43f5e","#d946ef","#fde047"],speedSec:.85,idleSpeedSec:1.87,glowIntensity:1}},Rn=.42;var In={scout:{color:"#38bdf8",label:"\u4FA6\u5BDF"},builder:{color:"#f59e0b",label:"\u6784\u5EFA"},reviewer:{color:"#a855f7",label:"\u5BA1\u67E5"},researcher:{color:"#10b981",label:"\u8C03\u7814"},planner:{color:"#ec4899",label:"\u89C4\u5212"},worker:{color:"#4d6bfe",label:"\u534F\u4F5C"}},Ge=[{min:0,title:"\u521D\u8BC6\u5E7C\u9CB8"},{min:15,title:"\u7F16\u7801\u65C5\u4F34"},{min:50,title:"\u6DF1\u6D77\u62CD\u6863"},{min:120,title:"\u7075\u9B42\u6218\u53CB"},{min:300,title:"\u8D5B\u535A\u7F81\u7ECA"}],rt=[{key:"debugging",en:"Debugging",zh:"\u6392\u969C\u55C5\u89C9"},{key:"patience",en:"Patience",zh:"\u7F16\u8BD1\u8010\u5FC3"},{key:"chaos",en:"Chaos",zh:"\u6574\u6D3B\u6307\u6570"},{key:"wisdom",en:"Wisdom",zh:"\u67B6\u6784\u76F4\u89C9"},{key:"snark",en:"Snark",zh:"\u6BD2\u820C\u7A0B\u5EA6"}],kn=75,Cn=["dragging","patting","error","done","tool","streaming","thinking","idle"];var $={pat:["\u563F\u563F\uFF0C\u6478\u5934\u597D\u8212\u670D\uFF5E","\u518D\u6478\u4E00\u4E0B\u4E0B\u561B\uFF01","\u672C\u9CB8\u4ECA\u5929\u4E5F\u5F88\u52AA\u529B\u54E6\uFF01","\u624B\u611F\u4E0D\u9519\u5427\uFF1F","\u597D\u8036\uFF0C\u6478\u9C7C\u65F6\u95F4\uFF01"],feed:["\u554A\u545C\uFF01\u5C0F\u9C7C\u5E72\u6700\u68D2\u4E86\uFF01","\u5494\u5693\u5494\u5693\uFF0C\u80FD\u91CF\u6EE1\u683C\uFF01","\u8C22\u8C22\u4F60\u6295\u5582\uFF0C\u5E72\u52B2\u5341\u8DB3\uFF01","\u518D\u6765\u4E00\u6761\u4E5F\u6CA1\u95EE\u9898\uFF01"],feedEmpty:"\u5C0F\u9C7C\u5E72\u5403\u5149\u5566\uFF0C\u591A\u8DD1\u4E24\u8F6E\u4EFB\u52A1\u5C31\u6709\u54AF\uFF5E",done:["\u6536\u5DE5\u4EA4\u5377\uFF01","\u641E\u5B9A\u5566\uFF0C\u51FB\u638C\uFF01","\u5706\u6EE1\u5B8C\u6210\uFF0C\u8036\uFF01","\u4EFB\u52A1\u6E05\u96F6\uFF0C\u53BB\u6478\u9C7C\u54AF\uFF5E"],errorSnarkLow:["\u54CE\u5440\uFF0C\u8FD9\u6B21\u5361\u58F3\u4E86\u2026","\u51FA\u4E86\u70B9\u5C0F\u72B6\u51B5\uFF0C\u6211\u4EEC\u518D\u8BD5\u8BD5\uFF1F","\u521A\u624D\u597D\u50CF\u4E0D\u592A\u987A\u5229\uFF0C\u91CD\u65B0\u6765\u4E00\u6B21\u5427\u3002"],errorSnarkHigh:["\u5C31\u8FD9\uFF1F\u62A5\u9519\u7684\u6837\u5B50\u5012\u662F\u633A\u6709\u521B\u610F\u3002","\u53C8\u70B8\u4E86\uFF0C\u6211\u6000\u7591\u7F16\u8BD1\u5668\u5728\u9488\u5BF9\u6211\u4EEC\u3002","\u7A33\u4F4F\u4E86\uFF01\u624D\u602A\u3002\u6765\u770B\u770B\u65E5\u5FD7\u5427\u3002","\u8FD9\u62A5\u9519\u6BD4\u6211\u7684\u6BD2\u820C\u8FD8\u76F4\u63A5\u3002"],thinking:["\u6DF1\u5EA6\u63A8\u6F14\u4E2D","\u8BA9\u6211\u60F3\u60F3\u2026","\u6B63\u5728\u8111\u5B50\u91CC\u8DD1\u6A21\u62DF\u2026","\u63A8\u6F14\u4E00\u4E0B\u4E0B\u4E00\u6B65"],toolShell:"\u6267\u884C\u547D\u4EE4\u4E2D...",toolRead:"\u68C0\u7D22\u4EE3\u7801\u4E2D...",toolEdit:"\u7F16\u8F91\u4EE3\u7801\u4E2D...",toolOther:"\u8C03\u7528\u5DE5\u5177\u4E2D...",streaming:"",idleChatter:["\u4ECA\u5929\u7684\u4EE3\u7801\u98CE\u5E73\u6D6A\u9759\uFF5E","\u8981\u4E0D\u8981\u6478\u6478\u6211\uFF1F","\u5C0F\u9C7C\u5E72\u5E93\u5B58\u8FD8\u591F\u5417\uFF1F","\u6211\u5728\u8F93\u5165\u6846\u4E0A\u6CBF\u5F85\u547D\u54E6\uFF5E","\u8BB0\u5F97\u4F11\u606F\u4E00\u4E0B\u773C\u775B\u3002"]},An={idle:500,thinking:420,tool:180,streaming:200,done:160,error:140,dragging:160,patting:200};var U=class{constructor(e){u(this,"value");u(this,"listeners",new Set);u(this,"getSnapshot",()=>this.value);u(this,"subscribe",e=>(this.listeners.add(e),()=>{this.listeners.delete(e)}));this.value=e}set(e){let t=typeof e=="function"?e(this.value):e;if(!Object.is(t,this.value)){this.value=t;for(let r of[...this.listeners])try{r()}catch{}}}notify(){for(let e of[...this.listeners])try{e()}catch{}}},_e=class{constructor(){u(this,"timeouts",new Set);u(this,"intervals",new Set)}setTimeout(e,t){let r=setTimeout(()=>{this.timeouts.delete(r);try{e()}catch{}},Math.max(0,t));return this.timeouts.add(r),r}clearTimeout(e){e&&(this.timeouts.delete(e),clearTimeout(e))}setInterval(e,t){let r=setInterval(()=>{try{e()}catch{}},Math.max(1,t));return this.intervals.add(r),r}clearInterval(e){e&&(this.intervals.delete(e),clearInterval(e))}get activeCount(){return this.timeouts.size+this.intervals.size}clearAll(){for(let e of this.timeouts)clearTimeout(e);for(let e of this.intervals)clearInterval(e);this.timeouts.clear(),this.intervals.clear()}};var Vr=["--dsh-neon-color-1","--dsh-neon-color-2","--dsh-neon-color-3","--dsh-neon-color-4","--dsh-neon-speed","--dsh-neon-idle-speed","--dsh-neon-glow","--dsh-neon-opacity"];function Mn(n){let e=n.trim().toLowerCase();return e?e==="off"||e==="minimal"||e==="min"||e==="none"?"minimal":e==="low"||e==="light"?"low":e==="medium"||e==="med"||e==="normal"||e==="default"?"medium":e==="high"||e==="deep"?"high":e==="max"||e==="maximum"||e==="xhigh"||e==="extreme"?"max":null:null}function Ne(n,e=[]){if(typeof n=="string"&&n.trim()){let t=Mn(n);if(t)return t}if(e.length>0){let t=typeof n=="string"?e.indexOf(n):-1;if(t>=0){let r=Mn(e[t]??"");if(r)return r;if(e.length===1)return"medium";let i=Math.round(t/(e.length-1)*(kt.length-1));return kt[i]??"medium"}}return"medium"}function Kr(n){let e=we[n]??we.medium;return{"--dsh-neon-color-1":e.colors[0],"--dsh-neon-color-2":e.colors[1],"--dsh-neon-color-3":e.colors[2],"--dsh-neon-color-4":e.colors[3],"--dsh-neon-speed":`${e.speedSec}s`,"--dsh-neon-idle-speed":`${e.idleSpeedSec}s`,"--dsh-neon-glow":String(e.glowIntensity)}}function Dn(){return`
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

.ngp-neon-frame {
  position: fixed;
  pointer-events: none;
  z-index: 64;
  box-sizing: border-box;
  border-radius: 22px;
  padding: 2px;
  background: conic-gradient(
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
  filter: drop-shadow(0 0 calc(8px * var(--dsh-neon-glow, 0.8)) var(--dsh-neon-color-2, #6366f1));
  transition: opacity 260ms ease;
  will-change: opacity;
}

html[data-ngp-neon-enabled="off"] .ngp-neon-frame {
  display: none;
}

html[data-ngp-neon-state="idle"] .ngp-neon-frame {
  animation-duration: var(--dsh-neon-idle-speed, 6.6s);
  opacity: 0.42;
}

html[data-ngp-neon-state="running"] .ngp-neon-frame {
  animation-duration: var(--dsh-neon-speed, 3s);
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

html[data-ngp-neon-state="error"] .ngp-neon-frame {
  background: conic-gradient(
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

@media (prefers-reduced-motion: reduce) {
  .ngp-neon-frame {
    animation: none !important;
  }
}
`.trim()}var it=class{constructor(e=typeof document<"u"?document:void 0){u(this,"store",new U({enabled:!0,tier:"medium",basePhase:"idle",phase:"idle"}));u(this,"timers",new _e);u(this,"pulse",null);u(this,"pulseTimer",null);u(this,"disposed",!1);u(this,"doc");this.doc=e}start(){this.apply()}setEnabled(e){this.store.getSnapshot().enabled!==e&&(this.store.set({...this.store.getSnapshot(),enabled:e}),this.apply())}setTier(e){this.store.getSnapshot().tier!==e&&(this.store.set({...this.store.getSnapshot(),tier:e}),this.apply())}setBasePhase(e){this.store.getSnapshot().basePhase!==e&&(e==="running"&&this.pulse==="error"&&this.clearPulseInternal(),this.store.set({...this.store.getSnapshot(),basePhase:e,phase:this.pulse??e}),this.apply())}pulseDone(){this.setPulse("done",ln)}pulseError(e=ye){this.setPulse("error",e)}clearPulse(){this.clearPulseInternal(),this.store.set({...this.store.getSnapshot(),phase:this.store.getSnapshot().basePhase}),this.apply()}dispose(){if(this.disposed)return;this.disposed=!0,this.timers.clearAll(),this.pulseTimer=null,this.pulse=null;let e=this.doc?.documentElement;if(e){for(let t of["data-ngp-neon-enabled","data-ngp-neon-tier","data-ngp-neon-state","data-ngp-neon-speed"])e.removeAttribute(t);for(let t of Vr)e.style.removeProperty(t)}}setPulse(e,t){this.disposed||(this.pulseTimer&&(this.timers.clearTimeout(this.pulseTimer),this.pulseTimer=null),this.pulse=e,this.store.set({...this.store.getSnapshot(),phase:e}),this.apply(),this.pulseTimer=this.timers.setTimeout(()=>{this.pulseTimer=null,!this.disposed&&(this.pulse=null,this.store.set({...this.store.getSnapshot(),phase:this.store.getSnapshot().basePhase}),this.apply())},t))}clearPulseInternal(){this.pulseTimer&&(this.timers.clearTimeout(this.pulseTimer),this.pulseTimer=null),this.pulse=null}apply(){if(this.disposed)return;let e=this.doc?.documentElement;if(!e)return;let t=this.store.getSnapshot(),r=we[t.tier]??we.medium;e.setAttribute("data-ngp-neon-enabled",t.enabled?"on":"off"),e.setAttribute("data-ngp-neon-tier",t.tier),e.setAttribute("data-ngp-neon-state",t.phase);let i=Kr(t.tier);for(let[a,s]of Object.entries(i))e.style.setProperty(a,s);let o=t.enabled?t.phase==="idle"?String(Rn):"1":"0";e.style.setProperty("--dsh-neon-opacity",o),e.setAttribute("data-ngp-neon-speed",`${r.speedSec}`)}};function Ue(n){let e=2166136261;for(let t=0;t<n.length;t++)e^=n.charCodeAt(t),e=Math.imul(e,16777619)>>>0;return e>>>0}function Xr(n,e){return Ue(`${n.toString(36)}:${e}`)}function qr(n){return n.replace(/\s+/g," ").trim().slice(0,16)}function Ct(n,e){return(typeof e=="string"?qr(e):"")||je[n]||je.whale}function Ve(n,e){let t=Ct(n,e),r=Ue(`${n}:${t}`),i={};return rt.forEach((o,a)=>{let d=40+(Xr(r,o.key)+a*29)%60;i[o.key]=d}),i}function At(n){let e=Number.isFinite(n)&&n>0?Math.floor(n):0,t=0;for(let d=0;d<Ge.length;d++)e>=Ge[d].min&&(t=d);let r=Ge[t],i=Ge[t+1]??null,o=i?i.min:null,a=i?Math.max(1,i.min-r.min):1,s=i?Math.min(1,Math.max(0,(e-r.min)/a)):1;return{title:r.title,level:t+1,current:e,next:o,progress:s}}function Ln(n){return At(n).title}function oe(n,e=Math.random){if(n.length===0)return"";let t=Math.min(n.length-1,Math.max(0,Math.floor(e()*n.length)));return n[t]??n[0]}function Qr(n,e=Math.random){return oe(n.snark>=kn?$.errorSnarkHigh:$.errorSnarkLow,e)}function _n(n){let e=(n??"").toLowerCase();return e?/(^|[_\-.]:)(bash|shell|pwsh|powershell|terminal|cmd|exec|command|sh|zsh|run)([_\-. ]|$)/.test(e)||/bash|shell|pwsh|powershell|terminal|exec/.test(e)?"shell":/read|cat|grep|glob|search|list|ls|find|view|inspect|query/.test(e)?"read":/edit|write|patch|replace|create|delete|remove|move|rename|apply|modify|insert/.test(e)?"edit":"other":"other"}function Zr(n){switch(n){case"shell":return $.toolShell;case"read":return $.toolRead;case"edit":return $.toolEdit;default:return $.toolOther}}function Jr(n){return n?`\u6DF1\u5EA6\u63A8\u6F14\u4E2D (${n})...`:"\u6DF1\u5EA6\u63A8\u6F14\u4E2D..."}function ot(n){return n.dragging?"dragging":n.patting?"patting":n.simulated&&n.simulated!=="dragging"&&n.simulated!=="patting"&&Cn.includes(n.simulated)?n.simulated:n.error?"error":n.done?"done":n.tool?"tool":n.streaming?"streaming":n.thinking?"thinking":"idle"}function Ke(n,e,t){let r=t.random??Math.random;switch(n){case"dragging":return"\u8981\u642C\u53BB\u54EA\u513F\uFF5E";case"patting":return oe(e==="feed"?$.feed:$.pat,r);case"error":return Qr(t.stats,r);case"done":return oe($.done,r);case"tool":return Zr(t.toolFamily);case"streaming":return"";case"thinking":return Jr(t.tierLabel);case"idle":default:return""}}function Nn(n,e,t){return!Number.isFinite(n)||n<=0?!0:e-n>=t}var On=["whale","cat","otter"];function Mt(n){let e=Ue(n||"subagent")%On.length;return On[e]??"whale"}var ei=[{badge:"scout",pattern:/scout|explore|search|侦察|探索|搜索/i},{badge:"builder",pattern:/build|code|dev|implement|构建|开发|实现/i},{badge:"reviewer",pattern:/review|test|audit|审查|评审|测试/i},{badge:"researcher",pattern:/research|analy|investigat|调研|分析|研究/i},{badge:"planner",pattern:/plan|architect|design|规划|计划|设计/i},{badge:"worker",pattern:/worker|team|协作|执行/i}];function ti(n,e,t){let r=`${n??""} ${e??""}`;for(let{badge:o,pattern:a}of ei)if(a.test(r))return o;let i=["scout","builder","reviewer","researcher","planner","worker"];return i[Ue(t||"worker")%i.length]??"worker"}function ni(n){return In[n]?.color??"#38bdf8"}var $n={scout:"\u{1F50D}",builder:"\u{1F527}",reviewer:"\u{1F9D0}",researcher:"\u{1F52C}",planner:"\u{1F5D2}\uFE0F",worker:"\u2699\uFE0F"};function Wn(n,e,t){return`dsh-resource://subagentchat/session/${encodeURIComponent(n)}?parent=${encodeURIComponent(e)}&mode=${encodeURIComponent(t)}`}var ri={entries:[],visible:[],hidden:[],overflowCount:0,total:0,teamEnabled:!1,overflowBadgeText:""},st=class{constructor(e={}){u(this,"store",new U(ri));u(this,"entries",[]);u(this,"teamEnabled",!1);u(this,"dismissedDoneIds",new Set);u(this,"lastSessionId",null);u(this,"timer",null);u(this,"disposed",!1);u(this,"now");u(this,"celebrateMs");u(this,"exitMs");u(this,"maxVisible");u(this,"setTimer");u(this,"clearTimer");u(this,"subscribe",e=>this.store.subscribe(e));this.now=e.now??(()=>Date.now()),this.celebrateMs=e.celebrateMs??sn,this.exitMs=e.exitMs??an,this.maxVisible=e.maxVisible??on,this.setTimer=e.setTimer??((t,r)=>setTimeout(t,r)),this.clearTimer=e.clearTimer??(t=>clearTimeout(t))}getSnapshot(){return this.store.getSnapshot()}sync(e,t={}){if(this.disposed)return this.getSnapshot();let r=this.now(),i=!1;if(typeof t.teamEnabled=="boolean"&&this.teamEnabled!==t.teamEnabled&&(this.teamEnabled=t.teamEnabled,i=!0),t.sessionId!==void 0&&t.sessionId!==this.lastSessionId){if(this.lastSessionId!==null&&(this.entries.length>0&&(this.entries=[],i=!0),this.dismissedDoneIds.clear(),this.timer!==null)){try{this.clearTimer(this.timer)}catch{}this.timer=null}this.lastSessionId=t.sessionId??null}let o=new Map(this.entries.map(s=>[s.id,s])),a=new Set;for(let s of e){if(!s||typeof s.id!="string")continue;a.add(s.id);let d=ti(s.role,s.name,s.id),f=ni(d);if(this.dismissedDoneIds.has(s.id)){if(s.status!=="running")continue;this.dismissedDoneIds.delete(s.id)}let c=o.get(s.id);if(!c){if(s.status==="done"){this.dismissedDoneIds.add(s.id);continue}let S=s.status==="error"||s.status==="attention",x={...s,speciesVariant:s.speciesVariant||Mt(s.id),phase:S?"attention":"active",roleBadge:d,roleColor:f,enteredAt:r,phaseChangedAt:r,celebrating:!1};this.entries.push(x),i=!0;continue}let b=c.phase,m=c.phaseChangedAt,w=c.celebrating;s.status==="done"?c.phase!=="celebrating"&&c.phase!=="exiting"&&(b="celebrating",m=r,w=!0):s.status==="error"||s.status==="attention"?(c.phase!=="celebrating"&&c.phase!=="exiting"&&c.phase!=="attention"&&(b="attention",m=r),w=!1):(c.phase==="celebrating"||c.phase==="attention"||c.phase==="exiting")&&(b="active",m=r,w=!1),(c.name!==s.name||c.label!==s.label||c.role!==s.role||c.mode!==s.mode||c.status!==s.status||c.taskSubject!==s.taskSubject||c.parentId!==s.parentId||c.phase!==b||c.phaseChangedAt!==m||c.celebrating!==w||c.roleBadge!==d||c.roleColor!==f)&&(c.name=s.name,c.label=s.label,c.role=s.role,c.mode=s.mode,c.status=s.status,c.taskSubject=s.taskSubject,c.parentId=s.parentId,c.phase=b,c.phaseChangedAt=m,c.celebrating=w,c.roleBadge=d,c.roleColor=f,i=!0)}for(let s of this.entries)a.has(s.id)||s.phase!=="exiting"&&(s.phase="exiting",s.phaseChangedAt=r,s.celebrating=!1,i=!0);return this.pruneExpired(r)&&(i=!0),this.schedule(r),i&&this.publish(),this.getSnapshot()}tick(e){if(this.disposed)return this.getSnapshot();let t=e??this.now(),r=this.pruneExpired(t);return this.schedule(t),r&&this.publish(),this.getSnapshot()}dispose(){if(!this.disposed){if(this.disposed=!0,this.timer!==null){try{this.clearTimer(this.timer)}catch{}this.timer=null}this.entries=[],this.dismissedDoneIds.clear(),this.lastSessionId=null}}pruneExpired(e){let t=[],r=!1;for(let i of this.entries){if(!(i.phase==="celebrating"?e-i.phaseChangedAt>=this.celebrateMs:i.phase==="exiting"?e-i.phaseChangedAt>=this.exitMs:!1)){t.push(i);continue}r=!0,(i.phase==="celebrating"||i.status==="done")&&this.dismissedDoneIds.add(i.id)}return r&&(this.entries=t),r}computeNextDeadline(){let e=null;for(let t of this.entries){let r=null;t.phase==="celebrating"?r=t.phaseChangedAt+this.celebrateMs:t.phase==="exiting"&&(r=t.phaseChangedAt+this.exitMs),r!==null&&(e===null||r<e)&&(e=r)}return e}schedule(e){if(this.timer!==null&&(this.clearTimer(this.timer),this.timer=null),this.disposed)return;let t=this.computeNextDeadline();if(t===null)return;let r=Math.max(0,t-e);this.timer=this.setTimer(()=>{if(this.timer=null,this.disposed)return;let i=this.now(),o=this.pruneExpired(i);this.schedule(i),o&&this.publish()},r)}publish(){let e=this.entries.slice(),t=e.slice(0,this.maxVisible),r=e.slice(this.maxVisible),i=r.length;this.store.set({entries:e,visible:t,hidden:r,overflowCount:i,total:e.length,teamEnabled:this.teamEnabled,overflowBadgeText:i>0?`+${i} \u5C0F\u961F`:""})}};function Dt(n,e){try{return n?.get?.(e)}catch{return}}function fe(n,e,t,r){let i=!1,o=null,a=null,s=(d,f)=>{if(!(i||d===void 0||d===null)){try{o?.()}catch{}o=null;try{let c=t(d,f);typeof c=="function"&&(o=c)}catch{o=null}}};if(typeof n.inject=="function")try{let d=n.inject([e],f=>{if(i)return;let c=Dt(f,e)??r?.(f);if(c==null)return;let g=t(c,f??n);return typeof g=="function"?g:void 0});d&&typeof d.dispose=="function"?a=d:typeof d=="function"&&(a={dispose:d})}catch{let d=r?r(n):Dt(n,e);s(d,n)}else{let d=r?r(n):Dt(n,e);s(d,n)}return()=>{if(i)return;i=!0;try{o?.()}catch{}o=null;let d=a;if(a=null,d&&typeof d.dispose=="function")try{let f=d.dispose();f&&typeof f.catch=="function"&&f.catch(()=>{})}catch{}}}var Lt={supported:!1,provider:null,model:null,modelName:null,effortId:null,defaultEffort:null,efforts:[],tier:"minimal",label:"Standard"};function Fn(n,e){try{return n.get?.(e)}catch{return}}function Hn(n,e){if(!(!n||!e))try{let t=n;return typeof t.get=="function"?t.get(e):n[e]}catch{return}}function zn(n){if(!n)return[];if(Array.isArray(n))return n.filter(e=>!!e&&typeof e=="object"&&typeof e.id=="string");if(typeof n=="object"){let e=n;return Array.isArray(e.items)?zn(e.items):Object.entries(e).filter(([,t])=>!!t&&typeof t=="object").map(([t,r])=>({id:t,...r}))}return[]}function ii(n){if(n==="running"||n==="done"||n==="error"||n==="attention"||n==="idle")return n;if(n==="completed"||n==="complete")return"done";if(n==="failed")return"error"}function oi(n){let e=n.replace(/^child[-_:]/i,"");return e.length>10?`${e.slice(0,8)}\u2026`:e}function si(n,e,t){if(n.length===0)return null;let r=n.filter(i=>i.status==="deleted"?!1:i.ownerId&&i.ownerId===e?!0:!!i.ownerName&&!!t&&i.ownerName===t);return r.length===0?null:r.find(i=>i.status!=="completed")??r[0]??null}function _t(n){if(!n)return null;let e=n.next??n.lastUsed??null;return e&&typeof e=="object"?e:null}function Nt(...n){for(let e of n)if(Array.isArray(e)&&e.length>0)return e;return[]}function Ot(n){let e=n.selection;if(!e)return{...Lt};let t=e.provider??e.providerId??null,r=e.model??e.modelId??null;if(!t||!r)return{...Lt};let i=n.groups.find(m=>m.id===t)?.models.find(m=>m.id===r),o=i?.reasoning,a=Array.isArray(o?.efforts)?o.efforts.map(m=>({id:m.id,name:m.name||m.id,description:m.description})):[],s=o?.defaultEffort??null,d=e.reasoningEffort??e.effort??s??a[0]?.id??null,f=a.map(m=>m.id),c=Ne(d,f),g=a.length>=2,b=a.find(m=>m.id===d)?.name??d??"Standard";return{supported:g,provider:t,model:r,modelName:i?.name??e.modelName??r,effortId:d,defaultEffort:s,efforts:a,tier:c,label:g?b:"Standard"}}function at(n,e){return!n||!e?null:n.projectionsBySession?.[e]?.values??null}function Yn(n){let e=n?.byId??{};return Object.values(e).find(t=>(t?.retainedBy?.mainView??0)>0)?.id??null}var lt=class{constructor(e){this.ctx=e;u(this,"store",new U({activeSessionId:null,running:!1,error:!1,errorTick:0,isSubagent:!1,effort:Lt,team:{available:!1,enabled:!1,tasks:[]},modelSelection:null,subagents:[],toolActive:!1,toolName:"",streaming:!1,thinking:!1,turnDraft:""}));u(this,"sessions");u(this,"modelDirectories");u(this,"remote");u(this,"statuses");u(this,"explicitActiveId",null);u(this,"sidebarMountedId");u(this,"remoteRunning",new Map);u(this,"signals",new Map);u(this,"errorTick",0);u(this,"lastErrorSessionId",null);u(this,"directory",null);u(this,"directorySessionId",null);u(this,"unsubscribeDirectory",null);u(this,"cleanups",[]);u(this,"started",!1);u(this,"disposed",!1)}start(){this.disposed||this.started||(this.started=!0,this.bindStatusService(),this.bindSessionsService(),this.bindModelDirectoriesService(),this.bindRemoteService(),this.bindSidebarRightService(),this.recompute())}dispose(){if(!this.disposed){this.disposed=!0,this.unsubscribeDirectory?.(),this.unsubscribeDirectory=null,this.directory=null;for(let e of this.cleanups.splice(0))try{e()}catch{}this.signals.clear(),this.remoteRunning.clear()}}bindStatusService(){let e=r=>Fn(r,"uiSession:sessionStatus")??Fn(r,"uiSession")?.sessionStatus,t=fe(this.ctx,"uiSession:sessionStatus",r=>{let i=()=>{try{this.statuses=r.getSnapshot?.()}catch{}this.recompute()};i();let o;return typeof r.subscribe=="function"&&(o=this.safeSubscribe(r.subscribe.bind(r),i)??void 0),()=>{try{o?.()}catch{}this.statuses=void 0,this.recompute()}},e);this.cleanups.push(t)}bindSessionsService(){let e=fe(this.ctx,"sessions",t=>{this.sessions=t;let r=[],i=t.list;if(i&&typeof i.getSnapshot=="function"&&typeof i.subscribe=="function"){let o=this.safeSubscribe(i.subscribe.bind(i),()=>this.recompute());o&&r.push(o)}else if(typeof t.subscribe=="function"){let o=this.safeSubscribe(t.subscribe.bind(t),()=>this.recompute());o&&r.push(o)}return this.recompute(),()=>{for(let o of r)try{o()}catch{}this.sessions=void 0,this.recompute()}});this.cleanups.push(e)}bindModelDirectoriesService(){let e=fe(this.ctx,"modelDirectories",t=>{this.modelDirectories=t;let r;try{let i=t.catalogState?.subscribe?.(()=>this.recompute());typeof i=="function"&&(r=i)}catch{r=void 0}return this.recompute(),()=>{try{r?.()}catch{}this.unsubscribeDirectory?.(),this.unsubscribeDirectory=null,this.directory=null,this.directorySessionId=null,this.modelDirectories=void 0,this.recompute()}});this.cleanups.push(e)}bindRemoteService(){let e=fe(this.ctx,"remote",t=>{this.remote=t;let r=[];try{let i=t.$on?.("api-session/status",(o,a)=>{typeof o=="string"&&(this.remoteRunning.set(o,a===!0),this.recompute())});typeof i=="function"&&r.push(i)}catch{}try{let i=t.$on?.("api-session/error",o=>{typeof o=="string"&&(this.lastErrorSessionId=o),this.errorTick+=1,this.recompute()});typeof i=="function"&&r.push(i)}catch{}return this.recompute(),()=>{for(let i of r)try{i()}catch{}this.remote=void 0,this.recompute()}});this.cleanups.push(e)}bindSidebarRightService(){let e=fe(this.ctx,"sidebarRight",t=>{let r=[],i=t.mounted,o=()=>{try{let a=i?.getSnapshot?.();this.sidebarMountedId=typeof a=="string"&&a.length>0?a:void 0}catch{this.sidebarMountedId=void 0}};if(i&&typeof i.getSnapshot=="function"&&(o(),this.explicitActiveId&&this.sidebarMountedId&&this.explicitActiveId!==this.sidebarMountedId&&(this.explicitActiveId=null),typeof i.subscribe=="function")){let a=this.safeSubscribe(i.subscribe.bind(i),()=>{o(),this.explicitActiveId&&this.sidebarMountedId&&this.explicitActiveId!==this.sidebarMountedId&&(this.explicitActiveId=null),this.recompute()});a&&r.push(a)}return this.recompute(),()=>{for(let a of r)try{a()}catch{}this.sidebarMountedId=void 0,this.recompute()}});this.cleanups.push(e)}getErrorTick(){return this.errorTick}getErrorSessionId(){return this.lastErrorSessionId}getSnapshot(){return this.store.getSnapshot()}getActiveSessionId(){return this.store.getSnapshot().activeSessionId}getDirectory(){return this.directory}getSessionsService(){return this.sessions}getRemoteService(){return this.remote}getModelDirectoriesService(){return this.modelDirectories}getCatalogGroups(){try{let e=this.modelDirectories?.catalogState?.getSnapshot?.();return Array.isArray(e?.value?.groups)?e.value.groups:[]}catch{return[]}}getSessionProjection(e,t){if(!e)return;let r=at(this.readListState(),e);return r?r[t]:void 0}isSubagentSession(e){if(!e)return!1;let r=this.readListState()?.byId?.[e];if(r&&(r.origin==="subagent"||r.parentId)||this.signals.get(e)?.isSubagent===!0)return!0;try{if(this.sessions?.subagentAddress?.(e))return!0}catch{}return this.getActiveSessionId()===e&&this.store.getSnapshot().isSubagent}setActiveSessionId(e){let t=typeof e=="string"&&e.length>0?e:null;if(t===null){if(this.explicitActiveId===null)return;this.explicitActiveId=null,this.recompute();return}if(this.isSubagentSessionInternal(t))return;let r=this.readListState(),i=Yn(r);this.sidebarMountedId&&this.sidebarMountedId!==t||i&&i!==t||this.explicitActiveId!==t&&(this.explicitActiveId=t,this.recompute())}setSessionSignal(e,t){if(!e)return;let r=this.signals.get(e)??{},i={...r,...t};r.running===i.running&&r.hasError===i.hasError&&r.isSubagent===i.isSubagent&&r.turnDraft===i.turnDraft&&r.chatSignal===i.chatSignal||(this.signals.set(e,i),this.getActiveSessionId()===e&&this.recompute())}clearSessionSignal(e){e&&this.signals.delete(e)&&this.getActiveSessionId()===e&&this.recompute()}safeSubscribe(e,t){try{let r=e(t);return typeof r=="function"?r:()=>{}}catch{return null}}readListState(){let e=this.sessions;if(!e)return null;try{if(e.list&&typeof e.list.getSnapshot=="function")return e.list.getSnapshot()??null;if(typeof e.getState=="function")return e.getState()??null;if(e.state)return e.state}catch{return null}return null}isSubagentSessionInternal(e){let r=this.readListState()?.byId?.[e];if(r&&(r.origin==="subagent"||r.parentId)||this.signals.get(e)?.isSubagent===!0)return!0;try{if(this.sessions?.subagentAddress?.(e))return!0}catch{}return!1}bindDirectory(e){if(!(e===this.directorySessionId&&(this.directory!==null||!this.modelDirectories))&&(e!==this.directorySessionId&&(this.unsubscribeDirectory?.(),this.unsubscribeDirectory=null,this.directory=null,this.directorySessionId=e),!(!e||!this.modelDirectories)))try{let t=this.modelDirectories.directoryFor?.(e);if(!t)return;this.directory=t;let r=t.store;r&&typeof r.subscribe=="function"&&(this.unsubscribeDirectory=this.safeSubscribe(r.subscribe.bind(r),()=>this.recompute()));try{let i=t.load?.();i&&typeof i.catch=="function"&&i.catch(()=>{})}catch{}}catch{this.directory=null}}resolveActiveId(e){let t=e?.byId??{},r=Yn(e),i=e,o=i?.activeId??i?.currentId??i?.selectedId??null,a=null;try{a=this.sessions?.getActiveSessionId?.()??this.sessions?.activeSessionId??null}catch{a=null}if(this.sidebarMountedId)return this.sidebarMountedId;if(r)return r;if(this.explicitActiveId&&!this.isSubagentSessionInternal(this.explicitActiveId))return this.explicitActiveId;if(o)return o;if(a)return a;let s=Object.values(t).filter(f=>f&&f.origin!=="subagent"&&!f.parentId);if(s.length===1)return s[0]?.id??null;let d=e?.ids;return Array.isArray(d)&&d.length===1?d[0]??null:null}resolveEffort(e){let t=this.directory?.store?.getSnapshot?.(),r=t?.current??_t(e),i=Nt(t?.groups,this.getCatalogGroups(),this.directory?.catalogState?.groups);return Ot({selection:r,groups:i})}resolveTeam(e,t){let r=at(this.readListState(),t)??null,i=r?.agentTeam,o=Array.isArray(i?.tasks)?i.tasks.filter(d=>!!d&&typeof d=="object"):[],a=i?.enabled===!0||i?.mode?.enabled===!0;return{team:{available:i!==void 0||typeof this.remote?.agentTeams?.setEnabled=="function",enabled:a,tasks:o},projection:r?.modelSelection??e}}resolveSubagents(e,t,r){if(!e||!t)return[];let i=at(e,t),o=zn(i?.subagentCatalog),a=e.byId??{},s=[];for(let d of o){let f=d.id;if(!f)continue;let c=a[f],g=Hn(this.statuses,f),b=ii(d.status),m=g?.running??c?.running??(b!==void 0?b==="running":d.isRunning??d.active??!1),S=c?.projectionValues?.subagentTiming?.lastTurnCompleted===!0||b==="done"||typeof d.completedAt=="number",x=g?.completionFailed===!0||b==="error"||!!d.error,h=b==="attention"||d.needsAttention===!0,E=m?"running":x?"error":h?"attention":S?"done":"idle",y=d.name||d.label||d.title||oi(f),R=si(r,f,d.name);s.push({id:f,parentId:t,name:y,label:d.label||d.name||y,role:d.role||d.name||d.label||d.mode||"worker",mode:d.mode||"unknown",status:E,taskSubject:R?R.subject??R.title??null:null,speciesVariant:Mt(f)})}return s}recompute(){if(this.disposed)return;let e=this.readListState(),t=this.resolveActiveId(e);this.bindDirectory(t);let r=t?e?.byId?.[t]:void 0,i=Hn(this.statuses,t),o=t?this.signals.get(t):void 0,a=at(e,t),s=o?.running??(t?this.remoteRunning.get(t):void 0)??i?.running??r?.running??r?.isRunning??!1,d=o?.hasError===!0||i?.completionFailed===!0||r?.error!=null,f=o?.isSubagent===!0||(t?r?.origin==="subagent":!1),c=a?.modelSelection??null,{team:g,projection:b}=this.resolveTeam(c,t),m=this.resolveEffort(b),w=this.resolveSubagents(e,t,g.tasks),S=a?.turnOutline,x=o?.turnDraft??(typeof S?.draft=="string"?S.draft:""),h=o?.chatSignal??"",E="",y=!1;h.startsWith("tool:")&&(E=h.slice(5),y=s||E.length>0);let R=s&&!y&&(h==="streaming"||x.length>0),A=s&&!y&&!R,z={activeSessionId:t,running:s,error:d,errorTick:this.errorTick,isSubagent:f,effort:m,team:g,modelSelection:b,subagents:w,toolActive:y,toolName:E,streaming:R,thinking:A,turnDraft:x};this.store.set(z)}};var jn=ve(X("react"),1),Xe=X("react");function ai(n){try{let e=n;if(!e||typeof e!="object")return"";let t=Array.isArray(e.order)?e.order:[],r=e.nodes?.get;if(typeof r!="function")return"";let i=Math.max(0,t.length-16);for(let o=t.length-1;o>=i;o--){let a;try{a=r.call(e.nodes,String(t[o]))}catch{continue}if(!(!a||typeof a!="object")){if(a.kind==="tool-call"){let s=a.data?.root;if(s&&(s.phase==="preparing"||s.phase==="start"))return`tool:${typeof s.name=="string"?s.name:""}`}if(a.kind==="assistant-step")return a.data?.status==="running"?"streaming":""}}}catch{}return""}function li({useChat:n,onSignal:e}){let t=n(r=>ai(r));return(0,Xe.useEffect)(()=>{e(t||"")},[t,e]),null}function Gn({runtime:n,sessionId:e,useSession:t,useProjection:r,useChat:i}){let[o,a]=(0,Xe.useState)(""),s=t?t(g=>g?.running===!0):void 0,d=t?t(g=>!!(g?.lastAgentError||g?.promptError)):void 0,f=t?t(g=>g?.subagent!==null&&g?.subagent!==void 0):void 0,c=r?r("turnOutline",g=>typeof g?.draft=="string"?g.draft:""):void 0;return(0,Xe.useEffect)(()=>{e&&n.bridge.setSessionSignal(e,{...typeof s=="boolean"?{running:s}:{},...typeof d=="boolean"?{hasError:d}:{},...typeof f=="boolean"?{isSubagent:f}:{},...typeof c=="string"?{turnDraft:c}:{},chatSignal:o})},[n,e,s,d,f,c,o]),!i||!e?null:jn.createElement(li,{useChat:i,onSignal:a})}var Un="\u5207\u6362\u63A8\u7406\u7B49\u7EA7 \xB7 \u4E0B\u4E00\u8F6E\u8BF7\u6C42\u751F\u6548",di={getSnapshot:()=>{},subscribe:()=>()=>{}};function Vn(n){let{runtime:e}=n,t=G(e.bridge.store),r=de(n.useDocumentPortal),i=n.sessionId??t.activeSessionId??"",o=!n.sessionId||n.sessionId===t.activeSessionId,a=Me(n.useSession,T=>T?.subagent!==null&&T?.subagent!==void 0,!1),s=De(n.useSessions,T=>T?.byId?.[i]?.origin==="subagent",!1),d=a||s||e.bridge.isSubagentSession(i),f=He(n.useProjection,"modelSelection"),c=e.resolveSessionDirectory(i),g=G(c?.store??di),b=Nt(g?.groups,e.bridge.getCatalogGroups(),c?.catalogState?.groups),m=(f&&typeof f=="object"?f:null)??e.bridge.getSessionProjection(i,"modelSelection")??(o?t.modelSelection:null),w=g?.current??_t(m),S=Ot({selection:w,groups:b}),x=S.efforts,h=x.map(T=>T.id),E=`${S.provider??""}/${S.model??""}/${h.join(",")}`,y=S.supported&&!!S.provider&&!!S.model&&x.length>=2,[R,A]=(0,_.useState)(null),[z,F]=(0,_.useState)(null),N=(()=>{if(!y)return 0;let T=x.findIndex(C=>C.id===S.effortId);return T>=0?T:0})(),V=y&&R!==null&&R>=0&&R<x.length?R:N,K=(0,_.useRef)(V);K.current=V;let j=(0,_.useRef)(null),Te=(0,_.useRef)(null),se=(0,_.useRef)(()=>{});(0,_.useEffect)(()=>{A(null),j.current=null},[E]),(0,_.useEffect)(()=>{R!==null&&R===N&&A(null)},[R,N]),(0,_.useEffect)(()=>{j.current!==null&&j.current!==S.effortId&&(j.current=null)},[S.effortId]),(0,_.useEffect)(()=>{n.sessionId&&!a&&!s&&e.setActiveSessionId(n.sessionId)},[e,n.sessionId,a,s]);let H=(0,_.useCallback)(T=>{o&&e.setEffortPreview(T)},[o,e]),te=(0,_.useCallback)(async T=>{if(!y||!S.provider||!S.model||!i)return;let C=Math.min(x.length-1,Math.max(0,Math.floor(T))),k=x[C];if(!k||(H(Ne(k.id,h)),j.current===k.id)||C===N)return;j.current=k.id;let re=await e.commitEffort({sessionId:i,provider:S.provider,model:S.model,effortId:k.id,isSubagent:d,directory:c});(!re||re.ok===!1)&&(j.current===k.id&&(j.current=null),K.current=N,A(null))},[y,S.provider,S.model,h,i,e,N,H,d,c,x]);se.current=T=>{te(T)},(0,_.useEffect)(()=>{if(!y)return;let T=Te.current;if(!T||typeof T.addEventListener!="function")return;let C=()=>{let k=Number(T.value);se.current(Number.isFinite(k)?k:K.current)};return T.addEventListener("change",C),()=>{T.removeEventListener("change",C)}},[y,E]);let he=T=>{if(!y)return;let C=Number(T.currentTarget.value),k=Number.isFinite(C)?Math.min(x.length-1,Math.max(0,Math.round(C))):0,re=x[k];re&&(K.current=k,A(k),H(Ne(re.id,h)))},Ee=()=>{te(K.current)},ge=T=>{if(!y)return;let C=null;if(T.key==="ArrowLeft"||T.key==="ArrowDown"?C=K.current-1:T.key==="ArrowRight"||T.key==="ArrowUp"?C=K.current+1:T.key==="Home"?C=0:T.key==="End"&&(C=x.length-1),C===null)return;T.preventDefault();let k=Math.min(x.length-1,Math.max(0,C));K.current=k,A(k),te(k)},ne=T=>{try{let C=T.currentTarget.getBoundingClientRect(),re=Math.max(8,Math.min(C.left,(typeof window<"u"?window.innerWidth:1024)-200-8));F({left:re,top:C.bottom+8})}catch{F({left:12,top:12})}},Pe=()=>F(null),Y=W.createElement(Gn,{runtime:e,sessionId:n.sessionId??i,useSession:n.useSession,useProjection:n.useProjection,useChat:n.useChat});if(!y)return W.createElement(W.Fragment,null,Y,W.createElement("span",{className:"ngp-effort-standard","data-testid":"ngp-effort-standard","data-readonly":"true",title:S.provider&&S.model?"\u5F53\u524D\u6A21\u578B\u4E0D\u652F\u6301\u8C03\u8282\u63A8\u7406\u7B49\u7EA7":"\u5F53\u524D\u6A21\u578B\u672A\u63D0\u4F9B\u63A8\u7406\u7B49\u7EA7\u6863\u4F4D"},W.createElement("span",{"aria-hidden":"true"},"\u26A1"),"Standard"));let me=Ne(x[V]?.id,h),ae=we[me]?.shortLabel??"\u4E2D",q=x[V]?.name??S.label??ae,Be=x.length-1,$e=Be>0?Math.round(V/Be*100):0;return W.createElement(W.Fragment,null,Y,W.createElement("div",{className:"ngp-effort","data-testid":"ngp-effort-slider","data-tier":me,"data-effort":x[V]?.id??"","data-session":i,style:{"--ngp-effort-progress":`${$e}%`}},W.createElement("span",{className:"ngp-effort-label"},W.createElement("i",{"aria-hidden":"true"}),"\u63A8\u7406 \xB7 ",q),W.createElement("div",{className:"ngp-effort-track"},W.createElement("input",{ref:Te,type:"range",min:0,max:Be,step:1,value:V,"aria-label":"\u63A8\u7406\u7B49\u7EA7","aria-valuetext":`${q}\uFF08\u4E0B\u4E00\u8F6E\u8BF7\u6C42\u751F\u6548\uFF09`,title:Un,"data-testid":"ngp-effort-range",onInput:he,onPointerUp:Ee,onKeyDown:ge,onPointerEnter:ne,onPointerLeave:Pe,onFocus:ne,onBlur:Pe,onChange:()=>{}}))),r&&z?W.createElement(r,null,W.createElement("div",{className:"ngp-effort-tip","data-testid":"ngp-effort-tooltip",role:"tooltip",style:{left:z.left,top:z.top}},Un)):null)}var B=ve(X("react"),1),Q=X("react");var Kn=268,Xn=430;function qn(n){let{runtime:e}=n,t=G(e.preferences),r=de(n.useDocumentPortal),[i,o]=(0,Q.useState)(!1),[a,s]=(0,Q.useState)({left:12,top:12}),d=(0,Q.useRef)(null),f=(0,Q.useRef)(null),c=n.sessionId??"",g=Me(n.useSession,h=>h?.subagent!==null&&h?.subagent!==void 0,!1),b=De(n.useSessions,h=>h?.byId?.[c]?.origin==="subagent",!1);(0,Q.useEffect)(()=>{n.sessionId&&!g&&!b&&e.setActiveSessionId(n.sessionId)},[e,n.sessionId,g,b]);let m=(0,Q.useCallback)(()=>{try{let h=d.current?.getBoundingClientRect(),E=typeof window<"u"?window.innerWidth:1024,y=typeof window<"u"?window.innerHeight:768;if(!h){s({left:12,top:12});return}let R=Math.max(8,Math.min(h.right-Kn,E-Kn-8)),A=h.bottom+6,z=A+Xn>y?Math.max(8,Math.min(h.top-Xn-6,y-120)):A;s({left:R,top:z})}catch{s({left:12,top:12})}},[]);(0,Q.useEffect)(()=>{if(!i)return;m();let h=y=>{let R=y.target;R&&d.current?.contains(R)||R&&f.current?.contains(R)||o(!1)},E=y=>{y.key==="Escape"&&o(!1)};return document.addEventListener("pointerdown",h),document.addEventListener("mousedown",h),document.addEventListener("keydown",E),window.addEventListener("resize",m),()=>{document.removeEventListener("pointerdown",h),document.removeEventListener("mousedown",h),document.removeEventListener("keydown",E),window.removeEventListener("resize",m)}},[i,m]);let w=h=>{e.preferences.update({material:h})},S=h=>{e.preferences.update({petSpecies:h})},x=i?B.createElement("div",{ref:f,className:"ngp-panel ngp-header-menu","data-testid":"ngp-header-menu",role:"menu","aria-label":"\u9713\u8679\u73BB\u7483\u5BA0\u7269\u5916\u89C2\u83DC\u5355",style:{left:a.left,top:a.top}},B.createElement("div",{className:"ngp-menu-section"},B.createElement("div",{className:"ngp-menu-label"},"\u73BB\u7483\u6750\u8D28"),B.createElement("div",{className:"ngp-seg"},Pn.map(h=>B.createElement("button",{key:h.value,type:"button",className:"ngp-seg-btn","data-testid":`ngp-material-${h.value}`,"aria-pressed":t.material===h.value,title:h.description,onClick:()=>w(h.value)},h.shortLabel)))),B.createElement("div",{className:"ngp-menu-section"},B.createElement("div",{className:"ngp-menu-label"},"\u9713\u8679\u4E0E\u6C1B\u56F4"),B.createElement("div",{className:"ngp-seg"},B.createElement("button",{type:"button",className:"ngp-seg-btn","data-testid":"ngp-toggle-neon","aria-pressed":t.neonEnabled,onClick:()=>e.preferences.update({neonEnabled:!t.neonEnabled})},"\u9713\u8679 ",t.neonEnabled?"\u5F00":"\u5173"),B.createElement("button",{type:"button",className:"ngp-seg-btn","data-testid":"ngp-toggle-aurora","aria-pressed":t.auroraEnabled,onClick:()=>e.preferences.update({auroraEnabled:!t.auroraEnabled})},"\u6781\u5149 ",t.auroraEnabled?"\u5F00":"\u5173"))),B.createElement("div",{className:"ngp-menu-section"},B.createElement("div",{className:"ngp-menu-label"},"\u5BA0\u7269\u7269\u79CD"),B.createElement("div",{className:"ngp-seg"},nt.map(h=>B.createElement("button",{key:h.value,type:"button",className:"ngp-seg-btn","data-testid":`ngp-species-${h.value}`,"aria-pressed":t.petSpecies===h.value,onClick:()=>S(h.value)},h.label.replace("\u50CF\u7D20",""))))),B.createElement("div",{className:"ngp-menu-section"},B.createElement("div",{className:"ngp-menu-label"},"\u5BA0\u7269\u5916\u89C2"),B.createElement("div",{className:"ngp-seg"},B.createElement("button",{type:"button",className:"ngp-seg-btn","data-testid":"ngp-toggle-shiny","aria-pressed":t.shiny,onClick:()=>e.preferences.update({shiny:!t.shiny})},t.shiny?"\u2728 Shiny \u5DF2\u5F00":"\u2728 Shiny \u5F02\u8272"),B.createElement("button",{type:"button",className:"ngp-seg-btn","data-testid":"ngp-toggle-mute","aria-pressed":t.muteBubbles,onClick:()=>e.preferences.update({muteBubbles:!t.muteBubbles})},t.muteBubbles?"\u{1F507} \u6C14\u6CE1\u5DF2\u9759\u97F3":"\u{1F50A} \u6C14\u6CE1\u9759\u97F3")),B.createElement("div",{style:{fontSize:10.5,opacity:.72,padding:"4px 2px 0"}},Ln(t.affinity)," \xB7 \u597D\u611F ",t.affinity," \xB7 \u5C0F\u9C7C\u5E72 ",t.treats)),B.createElement("div",{className:"ngp-menu-section"},B.createElement("button",{type:"button",className:"ngp-menu-action","data-testid":"ngp-reset-placement",onClick:()=>{e.resetPlacement(),o(!1)}},B.createElement("span",null,"\u5F52\u4F4D\u5230\u5BF9\u8BDD\u6846"),B.createElement("span",{"aria-hidden":"true"},"\u2302")),B.createElement("button",{type:"button",className:"ngp-menu-action","data-testid":"ngp-toggle-pet","aria-pressed":!t.petEnabled,onClick:()=>e.preferences.update({petEnabled:!t.petEnabled})},B.createElement("span",null,t.petEnabled?"\u9690\u85CF\u5BA0\u7269":"\u53EC\u5524\u5BA0\u7269"),B.createElement("span",{"aria-hidden":"true"},t.petEnabled?"\u{1F648}":"\u2728")))):null;return B.createElement(B.Fragment,null,B.createElement("button",{ref:d,type:"button",className:"ngp-header-btn","data-testid":"ngp-header-menu-button","aria-haspopup":"menu","aria-expanded":i,title:"\u9713\u8679\u73BB\u7483\u76AE\u80A4\u4E0E\u50CF\u7D20\u5BA0\u7269",onClick:()=>o(h=>!h)},B.createElement("span",{"aria-hidden":"true"},"\u{1F433}"),"\u5916\u89C2"),x?r?B.createElement(r,null,x):x:null)}var p=ve(X("react"),1),I=X("react");function L(n,e,t){return!Number.isFinite(n)||t<e?e:Math.min(t,Math.max(e,n))}function Qn(n){let e=n.petWidth??pe,t=n.petHeight??xe,r=Math.max(0,n.viewport.width||0),i=Math.max(0,n.viewport.height||0),o=wt,a=Math.max(o,r-e-o),s=Math.max(o,i-t-o),d=n.placement??Z;if(d.mode==="docked"){let m=L(Number.isFinite(d.railRatio)?d.railRatio:Et,Ye,ze),w=n.composerRect;if(w&&w.width>0){let E=w.left+w.width*m,y=L(E,o,a),A=w.top+gn-t;return{x:y,y:A,left:y,top:A,width:e,height:t,right:y+e,bottom:A+t,mode:"docked",usingFallback:!1}}let S=L(24,o,a),x=Math.max(t+o,i-96),h=x-t;return{x:S,y:h,left:S,top:h,width:e,height:t,right:S+e,bottom:x,mode:"docked",usingFallback:!0}}let f=Number.isFinite(d.viewportXRatio)?d.viewportXRatio:.06,c=Number.isFinite(d.viewportYRatio)?d.viewportYRatio:.7,g=L(f*r,o,a),b=L(c*i,o,s);return{x:g,y:b,left:g,top:b,width:e,height:t,right:g+e,bottom:b+t,mode:"floating",usingFallback:!1}}function Zn(n,e,t=pn){return Math.hypot(n,e)>=t}function Jn(n){if(!Number.isFinite(n)||n===0)return 0;let e=L(-n*En,-It,It);return e===0?0:e}function er(n){let e=n.petWidth??pe,t=n.petHeight??xe,r=Math.max(1,n.viewport.width||1),i=Math.max(1,n.viewport.height||1),o=n.snapDistance??fn,a=n.horizontalMargin??hn,s=n.composerRect,d=n.petX+e/2,f=n.petY+t;if(s&&s.width>0){let c=Math.abs(f-s.top)<=o,g=d>=s.left-a&&d<=s.right+a;if(c&&g)return{placement:{mode:"docked",railRatio:L((d-s.left)/s.width,Ye,ze)},docked:!0}}return{placement:{mode:"floating",viewportXRatio:L(n.petX/r,0,1),viewportYRatio:L(n.petY/i,0,1)},docked:!1}}function tr(n){let e=n.mainWidth??pe,t=n.mainHeight??xe,r=n.miniWidth??dn,i=n.miniHeight??un,o=n.gap??cn,a=n.badgeWidth??72,s=n.badgeHeight??26,d=Math.max(0,Math.floor(n.count)),f=Math.max(0,n.viewportWidth||0),c=typeof n.viewportHeight=="number"&&n.viewportHeight>0?n.viewportHeight:null,g=n.mainX>f*mn?"left":"right",b=wt,m=(E,y)=>{let R=c===null?Math.max(b,E):Math.max(b,c-y-b);return L(E,b,R)},w=m(n.mainY+t-i,i),S=[];for(let E=0;E<d;E++){let y=g==="right"?n.mainX+e+o+E*(r+o):n.mainX-o-r-E*(r+o);S.push({x:L(y,b,Math.max(b,f-r-b)),y:w,width:r,height:i})}let x=g==="right"?n.mainX+e+o+d*(r+o):n.mainX-o-d*(r+o)-a,h={x:L(x,b,Math.max(b,f-a-b)),y:m(n.mainY+t-s,s),width:a,height:s,visible:d>0};return{side:g,positions:S,badge:h}}var nr={whale:{B:"#4d6bfe",D:"#3444c7",W:"#eef2ff",E:"#0f172a",P:"#fb7185",C:"#7dd3fc",S:"#ffffff",Y:"#facc15",R:"#ef4444",G:"#4ade80",K:"#1e293b",O:"#fb923c",L:"#38bdf8"},cat:{B:"#fb923c",D:"#c2410c",W:"#fff7ed",E:"#1f2937",P:"#fb7185",C:"#7dd3fc",S:"#ffffff",Y:"#facc15",R:"#ef4444",G:"#4ade80",K:"#1e293b",O:"#f97316",L:"#38bdf8"},otter:{B:"#a16207",D:"#713f12",W:"#fef3c7",E:"#1f2937",P:"#fb7185",C:"#7dd3fc",S:"#ffffff",Y:"#facc15",R:"#ef4444",G:"#4ade80",K:"#1e293b",O:"#f59e0b",L:"#38bdf8"}},rr={whale:{B:"#fde047",D:"#d97706",W:"#fffbeb",C:"#67e8f9",E:"#78350f",P:"#fb7185"},cat:{B:"#c4b5fd",D:"#7c3aed",W:"#f5f3ff",C:"#a5f3fc",E:"#312e81",P:"#f472b6"},otter:{B:"#5eead4",D:"#0f766e",W:"#ecfeff",C:"#bae6fd",E:"#134e4a",P:"#fb7185"}},ir={whale:[["............","....C..C....","...C.CC.C...","....C..C....","...BBBBBB...","..BWWBBBBB..",".BBWEBBBBBB.",".BBBBBBBBBB.",".BBBBBBBBBB.","..BBBBBBBB..","...DDDDDD...","............"],["............",".....C..C...","....C.CC.C..",".....C..C...","...BBBBBB...","..BWWBBBBB..",".BBWEBBBBBB.",".BBBBBBBBBB.",".BBBBBBBBBB.","..BBBBBBBB..","...DDDDDD...","............"]],cat:[["............",".BB......BB.",".BBB....BBB.",".BBBBBBBBBB.",".BWBWBBWBWB.",".BBEBBBBEBB.",".BBBBPPBBBB.","..BBBBBBBB..","..BWWWWWWB..","..BWWWWWWB..","..DD....DD..",".....DD....."],["............",".BB......BB.",".BBB....BBB.",".BBBBBBBBBB.",".BWBWBBWBWB.",".BBEBBBBEBB.",".BBBBPPBBBB.","..BBBBBBBB..","..BWWWWWWB.D","..BWWWWWWDBD","..DD....DD.D",".....DD....."]],otter:[["............","..BB....BB..",".BBBB..BBBB.",".BBBBBBBBBB.",".BWBBBBBBWB.",".BBEBBBBEBB.",".BBBBPPBBBB.","..BBBBBBBB..",".BWWWWWWWWB.",".BWWWWWWWWB.","..DDDDDDDD..","...DD..DD..."],["............","..BB....BB..",".BBBB..BBBB.",".BBBBBBBBBB.",".BWBBBBBBWB.",".BBEBBBBEBB.",".BBBBPPBBBB.","..BBBBBBBB..",".BWWWWWWWWB.",".BWWWWWWWWB.","..DDDDDDDD..","...DD..DD..."]]};function or(n){let e=[];for(let t=0;t<12;t++){let r=(n[t]??"").padEnd(12,".").slice(0,12);e.push(r.split(""))}return e}function sr(n){return n.map(e=>e.join(""))}function D(n,e,t,r){for(let i=0;i<e.length;i++){let o=e[i]??"";for(let a=0;a<o.length;a++){let s=o[a]??".";if(s===".")continue;let d=t+a,f=r+i;d<0||f<0||d>=12||f>=12||(n[f][d]=s)}}}function dt(n,e,t){for(let r of n)for(let i=0;i<r.length;i++)r[i]===e&&(r[i]=t)}var ui=[".Y.Y.","YYYYY","YYYYY"],ci=["..CCCCCCCC..",".C........C."],pi=["KKKKKKKK","KSKSKSKS"],fi=["KKKKKKKK","SKSKSKSK"],hi=["..YY","YYYY","..YY"],$t=["G.G",".Y.","G.G"],gi=[".C","C.",".C"],mi={scout:["LLL","L.L","LLL"],builder:["..L",".L.","L.L"],reviewer:["L.L","LLL",".L."],researcher:[".L.","LLL",".L."],planner:["L.L","LLL","L.L"],worker:["LLL","L.L","..."]};function bi(n,e={}){let t={...nr[n]??nr.whale};return e.shiny&&Object.assign(t,rr[n]??rr.whale),e.roleColor&&(t.L=e.roleColor),t}function qe(n,e,t=0,r={}){let i=ir[n]??ir.whale,o=or(i[t===1?1:0]);switch(e){case"idle":t===1&&dt(o,"E","D");break;case"thinking":{D(o,t===0?[".C","CC"]:["C.","CC"],8,0),D(o,t===0?[".C.","C.."]:["C..",".C."],9,2);break}case"tool":D(o,t===0?pi:fi,2,10),D(o,["SS","SS"],9,2);break;case"streaming":D(o,t===0?["..CC..",".C..C."]:[".C..C.","..CC.."],3,0);break;case"done":dt(o,"E","P"),D(o,$t,0,0),D(o,$t,9,1),D(o,t===0?["Y"]:["G"],7,1);break;case"error":dt(o,"E","R"),D(o,t===0?gi:[".C","C.",".."],10,1),D(o,["R","R"].slice(t===0?0:1),4,0);break;case"dragging":t===0?(D(o,["BB","BB"],0,3),D(o,["BB","BB"],10,3)):(D(o,["BB","BB"],0,4),D(o,["BB","BB"],10,4));break;case"patting":dt(o,"E","P"),D(o,$t,0,1),D(o,["G"],10,0);break;default:break}return r.crown&&D(o,ui,4,0),r.headset&&D(o,ci,0,2),r.roleBadge&&D(o,mi[r.roleBadge],9,0),{width:12,height:12,rows:sr(o),palette:bi(n,r)}}function ar(n,e=0,t={}){let r=qe(n,"patting",e,t),i=or(r.rows);return D(i,hi,8,7),{...r,rows:sr(i)}}function lr(n){let e=[];for(let t=0;t<n.height;t++){let r=n.rows[t]??"",i=0;for(;i<n.width;){let o=r[i]??".";if(o==="."||!n.palette[o]){i+=1;continue}let a=1;for(;i+a<n.width&&r[i+a]===o;)a+=1;e.push({x:i,y:t,width:a,height:1,color:n.palette[o]}),i+=a}}return e}function Wt({sprite:n}){let e=(0,I.useMemo)(()=>lr(n),[n]);return p.createElement("svg",{viewBox:`0 0 ${n.width} ${n.height}`,width:"100%",height:"100%","aria-hidden":"true",shapeRendering:"crispEdges",preserveAspectRatio:"xMidYMid meet",focusable:"false"},e.map((t,r)=>p.createElement("rect",{key:r,x:t.x,y:t.y,width:t.width,height:t.height,fill:t.color})))}function dr(n){let{runtime:e}=n,t=G(e.preferences),r=G(e.bridge.store),i=G(e.neon.store),o=G(e.interaction),a=G(e.squad.store),s=G(e.composer.store),d=de(n.useDocumentPortal),f=en(),[c,g]=(0,I.useState)(null),b=(0,I.useRef)(null);b.current=c;let m=(0,I.useRef)(null),[w,S]=(0,I.useState)(!1),x=(0,I.useRef)(!1),h=(0,I.useRef)(null),E=(0,I.useRef)(null),[y,R]=(0,I.useState)(!0),[A,z]=(0,I.useState)(t.nickname),[F,N]=(0,I.useState)(!1),V=(0,I.useRef)(null),K=(0,I.useRef)(null),[j,Te]=(0,I.useState)(0),[se,H]=(0,I.useState)(0);(0,I.useEffect)(()=>{if(typeof window>"u")return;let l=()=>Te(v=>v+1);return window.addEventListener("resize",l),()=>window.removeEventListener("resize",l)},[]),(0,I.useEffect)(()=>{w&&z(t.nickname)},[w,t.nickname]),(0,I.useEffect)(()=>()=>{E.current&&(clearTimeout(E.current),E.current=null)},[]);let te=(0,I.useMemo)(()=>e.getViewport(),[e,j,s]),he=te.width,Ee=te.height,ge=Date.now(),ne=c!==null,Pe=o.patKind!==null&&o.patUntil>ge,Y=ne?"dragging":ot({patting:Pe,simulated:o.simulatedState,error:o.errorUntil>ge,done:o.doneUntil>ge,tool:r.toolActive,streaming:r.streaming,thinking:r.thinking}),me=Qn({placement:t.petPlacement,composerRect:s,viewport:te}),ae=c?c.x:me.x,q=c?c.y:me.y,Be=An[Y]??400;(0,I.useEffect)(()=>{if(f||!t.petEnabled)return;let l=setInterval(()=>{H(v=>(v+1)%2)},Be);return()=>clearInterval(l)},[Y,Be,f,t.petEnabled]);let $e=f?0:se%2,T=(0,I.useMemo)(()=>Ve(t.petSpecies,t.nickname),[t.petSpecies,t.nickname]),C=Ct(t.petSpecies,t.nickname),k=At(t.affinity),re=i.tier==="minimal"?"\u6781\u7B80":r.effort.label??i.tier,vr=e.getToolFamily(),bt=o.bubble&&o.bubble.until>ge?o.bubble:null,Re="",Ze=Y;!t.muteBubbles&&t.petEnabled&&(Y==="streaming"?Re="":ne?(Re="\u8981\u642C\u53BB\u54EA\u513F\uFF5E",Ze="dragging"):bt?(Re=bt.text,Ze=bt.state):(Y==="thinking"||Y==="tool")&&(Re=Ke(Y,o.patKind,{stats:T,tierLabel:re,toolFamily:vr,random:()=>.36}),Ze=Y));let We=()=>{E.current&&(clearTimeout(E.current),E.current=null)},St=(l=!1)=>{l&&(x.current=!0),We(),S(!0)},Je=()=>{x.current||(We(),E.current=setTimeout(()=>{E.current=null,x.current||S(!1)},220))},Ie=()=>{x.current=!1,We(),S(!1)},yr=l=>{if(typeof l.button=="number"&&l.button!==0)return;typeof l.preventDefault=="function"&&l.preventDefault();try{l.currentTarget.setPointerCapture?.(l.pointerId??1)}catch{}let v=typeof l.clientX=="number"?l.clientX:0,P=typeof l.clientY=="number"?l.clientY:0;m.current={pointerId:l.pointerId??1,startX:v,startY:P,startPetX:ae,startPetY:q,dragging:!1,lastX:v,lastTime:Date.now()}},xr=l=>{let v=m.current;if(!v)return;let P=typeof l.clientX=="number"?l.clientX:0,O=typeof l.clientY=="number"?l.clientY:0,Ce=P-v.startX,le=O-v.startY,Se=Date.now(),vt=Math.max(1,Se-v.lastTime),yt=(P-v.lastX)/vt*16;if(v.lastX=P,v.lastTime=Se,!v.dragging&&Zn(Ce,le)&&(v.dragging=!0,Ie(),e.clearBubble()),v.dragging){let xt={x:v.startPetX+Ce,y:v.startPetY+le,tilt:Jn(yt)};g(xt)}},Ut=(l,v)=>{let P=m.current;if(m.current=null,!P)return;try{l.currentTarget.releasePointerCapture?.(P.pointerId)}catch{}if(!P.dragging){v||e.pat();return}if(v){g(null);return}let O=b.current,Ce=O?O.x:P.startPetX+((typeof l.clientX=="number"?l.clientX:P.startX)-P.startX),le=O?O.y:P.startPetY+((typeof l.clientY=="number"?l.clientY:P.startY)-P.startY),Se=er({petX:Ce,petY:le,composerRect:s,viewport:te});e.preferences.update({petPlacement:Se.placement}),g(null),Se.docked?e.pulseLanding():e.showBubble("\u81EA\u7531\u60AC\u6D6E\u4E2D\uFF5E\u53CC\u51FB\u6216\u70B9\u300C\u5F52\u4F4D\u300D\u8D34\u56DE\u5BF9\u8BDD\u6846","idle",2600)},wr=l=>Ut(l,!1),Tr=l=>Ut(l,!0),Er=l=>{(l.key==="Enter"||l.key===" ")&&(l.preventDefault(),e.pat())},Pr=l=>{l.altKey&&(l.preventDefault(),e.resetPlacement())},Br=l=>{l.preventDefault(),!ne&&St(!0)};(0,I.useEffect)(()=>{F&&a.overflowCount===0&&N(!1)},[F,a.overflowCount]),(0,I.useEffect)(()=>{t.petEnabled||(S(!1),x.current=!1,N(!1),m.current=null,g(null))},[t.petEnabled]),(0,I.useEffect)(()=>{if(!w)return;let l=P=>{let O=P.target;O&&h.current?.contains(O)||Ie()},v=P=>{P.key==="Escape"&&Ie()};return document.addEventListener("pointerdown",l),document.addEventListener("mousedown",l),document.addEventListener("keydown",v),()=>{document.removeEventListener("pointerdown",l),document.removeEventListener("mousedown",l),document.removeEventListener("keydown",v)}},[w]),(0,I.useEffect)(()=>{if(!F)return;let l=P=>{let O=P.target;O&&K.current?.contains(O)||O&&V.current?.contains(O)||N(!1)},v=P=>{P.key==="Escape"&&N(!1)};return document.addEventListener("pointerdown",l),document.addEventListener("mousedown",l),document.addEventListener("keydown",v),()=>{document.removeEventListener("pointerdown",l),document.removeEventListener("mousedown",l),document.removeEventListener("keydown",v)}},[F]);let ke=a.teamEnabled,Rr=Pe&&o.patKind==="feed"?ar(t.petSpecies,$e,{shiny:t.shiny,crown:ke,headset:ke}):qe(t.petSpecies,Y,$e,{shiny:t.shiny,crown:ke,headset:ke}),Ir={left:`${L(ae+pe/2-110,8,Math.max(8,he-228))}px`,top:`${Math.max(8,q-44)}px`},kr=Pe?Array.from({length:o.patKind==="feed"?2:wn},(l,v)=>({key:`${o.patBurstId}-${v}`,kind:o.patKind==="feed"?"fish":"heart",left:ae+pe/2+(v-(o.patKind==="feed"?.5:1))*16,top:q+4+v%2*8,drift:(v%2===0?-1:1)*(8+v*5)})):[],be=tr({mainX:ae,mainY:q,count:a.visible.length,viewportWidth:he,viewportHeight:Ee}),Cr=L(ae+pe+10,8,Math.max(8,he-280)),Vt=Ee-(q+xe)<360,Ar=Vt?Math.max(8,q-348):Math.min(Math.max(8,Ee-368),q+xe+8),Mr=L(be.badge.x-110,8,Math.max(8,he-232)),Dr=L(Math.max(8,be.badge.y-40-Math.max(1,a.entries.length)*40),8,Math.max(8,Ee-280)),Kt=l=>d?p.createElement(d,null,l):l,Xt=t.neonEnabled&&s&&s.width>0?p.createElement("div",{className:"ngp-neon-frame","data-testid":"ngp-neon-frame","aria-hidden":"true",style:{left:`${s.left-4}px`,top:`${s.top-4}px`,width:`${s.width+8}px`,height:`${s.height+8}px`}}):null,Lr=ne&&s&&s.width>0?p.createElement("div",{className:"ngp-snap-zone","data-testid":"ngp-snap-zone",style:{left:`${s.left-6}px`,top:`${s.top-16}px`,width:`${s.width+12}px`,height:"44px"}},"\u677E\u624B\u5438\u9644\u5230\u8F93\u5165\u6846\u4E0A\u6CBF"):null;if(!t.petEnabled)return p.createElement("div",{className:"ngp-stage","data-testid":"ngp-stage","data-pet-hidden":"true"},Xt);let qt=l=>{l.mode!=="external"&&e.openSubagentChat(l)},Qt=F?p.createElement("div",{ref:V,className:"ngp-panel ngp-overflow-list","data-testid":"ngp-overflow-list",role:"menu","aria-label":"\u5B50\u4EE3\u7406\u5C0F\u961F\u6210\u5458",style:{left:`${Mr}px`,top:`${Dr}px`}},p.createElement("div",{className:"ngp-overflow-title"},"\u5C0F\u961F\u6210\u5458\uFF08",a.total,"\uFF09"),a.entries.map(l=>p.createElement("button",{key:l.id,type:"button",className:"ngp-overflow-item","data-testid":"ngp-overflow-item","data-child-id":l.id,"data-phase":l.phase,style:{"--ngp-role-color":l.roleColor},disabled:l.mode==="external",onClick:()=>{N(!1),qt(l)}},p.createElement("span",{className:"ngp-role-dot","aria-hidden":"true"}),p.createElement("span",{className:"ngp-overflow-item-text"},p.createElement("span",{className:"ngp-overflow-item-name"},"@",l.name,l.taskSubject?` \xB7 ${l.taskSubject}`:""),p.createElement("span",{className:"ngp-overflow-item-task"},l.mode==="external"?"\u5916\u90E8\u4EFB\u52A1":l.phase==="celebrating"?"\u4EA4\u5377\u5E86\u795D\u4E2D":l.phase==="attention"?"\u9700\u8981\u5173\u6CE8":"\u534F\u4F5C\u4E2D"))))):null,_r=Qt?Kt(Qt):null,Zt=w&&!ne?p.createElement("div",{ref:h,className:"ngp-panel ngp-buddy-card","data-testid":"ngp-buddy-card","data-placement":Vt?"above":"below",role:"dialog","aria-label":"Buddy \u5C5E\u6027\u5361",style:{left:`${Cr}px`,top:`${Ar}px`},onPointerEnter:We,onPointerLeave:Je,onMouseEnter:We,onMouseLeave:Je,onContextMenu:l=>l.preventDefault()},p.createElement("button",{type:"button",className:"ngp-buddy-close","data-testid":"ngp-buddy-close","aria-label":"\u5173\u95ED Buddy \u5C5E\u6027\u5361",title:"\u5173\u95ED (Esc)",onClick:Ie},"\xD7"),p.createElement("div",{className:"ngp-buddy-head"},p.createElement("div",{className:"ngp-buddy-avatar"},p.createElement(Wt,{sprite:qe(t.petSpecies,"idle",0,{shiny:t.shiny,crown:ke})})),p.createElement("div",{className:"ngp-buddy-ident"},p.createElement("div",{className:"ngp-buddy-name-row"},p.createElement("input",{className:"ngp-nickname-input","data-testid":"ngp-nickname-input","aria-label":"\u5BA0\u7269\u6635\u79F0",value:A,placeholder:je[t.petSpecies],maxLength:16,onChange:l=>{let v=l.target.value;z(v),e.preferences.update({nickname:v.slice(0,16)})}}),p.createElement("button",{type:"button",className:"ngp-chip","data-testid":"ngp-card-shiny","aria-pressed":t.shiny,title:"\u5207\u6362 Shiny \u5F02\u8272",onClick:()=>e.preferences.update({shiny:!t.shiny})},"\u2728 Shiny")),p.createElement("div",{className:"ngp-buddy-meta"},p.createElement("span",null,Bn[t.petSpecies]),p.createElement("span",null,"\xB7"),p.createElement("span",{"data-testid":"ngp-card-affinity"},"\u597D\u611F ",t.affinity," \xB7 ",k.title),p.createElement("span",null,"\xB7"),p.createElement("span",{"data-testid":"ngp-card-treats"},"\u5C0F\u9C7C\u5E72 ",t.treats)))),p.createElement("div",{className:"ngp-buddy-affinity"},p.createElement("span",null,"Lv.",k.level," ",k.title),p.createElement("strong",null,k.next===null?"MAX":`\u4E0B\u4E00\u7EA7 ${k.next}`)),p.createElement("button",{type:"button",className:"ngp-buddy-toggle-stats","data-testid":"ngp-stats-toggle","aria-expanded":y,onClick:()=>R(l=>!l)},p.createElement("span",null,"\u5C5E\u6027\u5361 (Buddy Card)"),p.createElement("span",{"aria-hidden":"true"},y?"\u25BE":"\u25B8")),y?p.createElement("div",{className:"ngp-stats","data-testid":"ngp-buddy-stats"},rt.map(l=>{let v=T[l.key];return p.createElement("div",{className:"ngp-stat-row","data-stat":l.key,key:l.key},p.createElement("span",{className:"ngp-stat-label"},l.en,p.createElement("em",null,l.zh)),p.createElement("span",{className:"ngp-stat-value","data-testid":`ngp-stat-${l.key}`},v),p.createElement("span",{className:"ngp-stat-bar","aria-hidden":"true"},p.createElement("span",{style:{width:`${v}%`}})))})):null,p.createElement("div",{className:"ngp-buddy-actions"},p.createElement("button",{type:"button",className:"ngp-btn","data-primary":"true","data-testid":"ngp-feed-button",title:"\u6295\u5582\u5C0F\u9C7C\u5E72\uFF1A\u597D\u611F +5",onClick:()=>e.feed()},"\u{1F41F} \u6295\u5582 (",t.treats,")"),p.createElement("button",{type:"button",className:"ngp-btn","data-testid":"ngp-species-cycle",title:"\u5207\u6362\u5BA0\u7269\u7269\u79CD",onClick:()=>{let l=nt.map(P=>P.value),v=l[(l.indexOf(t.petSpecies)+1)%l.length];e.preferences.update({petSpecies:v})}},"\u6362\u5BA0"),p.createElement("button",{type:"button",className:"ngp-btn","data-testid":"ngp-mute-button","aria-pressed":t.muteBubbles,onClick:()=>e.preferences.update({muteBubbles:!t.muteBubbles})},t.muteBubbles?"\u{1F507} \u5DF2\u9759\u97F3":"\u{1F50A} \u9759\u97F3"),p.createElement("button",{type:"button",className:"ngp-btn","data-testid":"ngp-reset-button",onClick:()=>{e.resetPlacement(),Ie()}},"\u2302 \u5F52\u4F4D"),p.createElement("button",{type:"button",className:"ngp-btn","data-testid":"ngp-hide-button",onClick:()=>{Ie(),e.preferences.update({petEnabled:!1})}},"\u{1F648} \u9690\u85CF"))):null,Nr=Zt?Kt(Zt):null,Or=o.landingUntil>ge;return p.createElement(p.Fragment,null,p.createElement("div",{className:"ngp-stage","data-testid":"ngp-stage","data-ngp-state":Y,"data-side":be.side},Xt,Lr,kr.map(l=>p.createElement("span",{key:l.key,className:"ngp-particle","data-testid":"ngp-particle","data-kind":l.kind,"aria-hidden":"true",style:{left:`${l.left}px`,top:`${l.top}px`,"--ngp-drift":`${l.drift}px`}},l.kind==="fish"?"\u{1F41F}":"\u{1F497}")),Re?p.createElement("div",{className:"ngp-bubble","data-testid":"ngp-bubble","data-ngp-state":Ze,role:"status",style:Ir},Re):null,p.createElement("button",{type:"button",className:"ngp-pet","data-testid":"ngp-main-pet","data-ngp-state":Y,"data-ngp-species":t.petSpecies,"data-shiny":t.shiny?"true":"false","data-dragging":ne?"true":"false","data-mode":me.mode,"data-fallback":me.usingFallback?"true":"false","data-landing":Or?"true":"false","data-team-crown":ke?"true":"false","aria-label":`\u50CF\u7D20\u5BA0\u7269 ${C}\uFF08${Y}\uFF09`,style:{left:`${ae}px`,top:`${q}px`,transform:c&&c.tilt!==0?`rotate(${c.tilt.toFixed(2)}deg)`:void 0},onPointerDown:yr,onPointerMove:xr,onPointerUp:wr,onPointerCancel:Tr,onDoubleClick:Pr,onContextMenu:Br,onPointerEnter:()=>St(!1),onPointerLeave:Je,onMouseEnter:()=>St(!1),onMouseLeave:Je,onKeyDown:Er},p.createElement("span",{className:"ngp-pet-sprite","data-testid":"ngp-pet-sprite"},p.createElement(Wt,{sprite:Rr}))),a.visible.map((l,v)=>{let P=be.positions[v];if(!P)return null;let O=l.phase==="celebrating"?"done":l.phase==="attention"?"error":l.status==="running"?"streaming":"idle",Ce=qe(l.speciesVariant,O,$e,{shiny:t.shiny,roleBadge:l.roleBadge,roleColor:l.roleColor}),le="";if(!t.muteBubbles){let vt=`@${l.name}`,yt=a.teamEnabled?l.taskSubject?` \xB7 ${l.taskSubject}`:" \xB7 \u5F85\u547D":"",xt=l.phase==="celebrating"?" \u2726\u4EA4\u5377":l.phase==="attention"?" !":"";le=`${vt}${yt}${xt}`}let Se=L(P.x+P.width/2-60,8,Math.max(8,he-136));return p.createElement(p.Fragment,{key:l.id},p.createElement("button",{type:"button",className:"ngp-mini","data-testid":"ngp-mini-pet","data-child-id":l.id,"data-phase":l.phase,"data-role":l.roleBadge,"data-mode":l.mode,"data-external":l.mode==="external"?"true":"false",style:{left:`${P.x}px`,top:`${P.y}px`,width:`${P.width}px`,height:`${P.height}px`,"--ngp-role-color":l.roleColor},"aria-label":`\u5B50\u5BA0\u7269 @${l.name}${l.phase==="celebrating"?"\uFF08\u4EA4\u5377\u5E86\u795D\u4E2D\uFF09":""}`,title:l.taskSubject?`@${l.name} \xB7 ${l.taskSubject}`:`@${l.name}`,onClick:()=>qt(l)},p.createElement("span",{className:"ngp-mini-sprite"},p.createElement(Wt,{sprite:Ce})),p.createElement("span",{className:"ngp-mini-prop","aria-hidden":"true"},$n[l.roleBadge])),le&&l.phase!=="exiting"?p.createElement("span",{className:"ngp-mini-bubble","data-testid":"ngp-mini-bubble","data-child-id":l.id,style:{left:`${Se}px`,top:`${Math.max(8,P.y-22)}px`}},le):null)}),a.overflowCount>0&&be.badge.visible?p.createElement("button",{ref:K,type:"button",className:"ngp-squad-badge","data-testid":"ngp-overflow-badge",style:{left:`${be.badge.x}px`,top:`${be.badge.y}px`},"aria-expanded":F,"aria-label":`\u5C55\u5F00\u5176\u4F59 ${a.overflowCount} \u4E2A\u5B50\u4EE3\u7406`,onClick:()=>N(l=>!l)},a.overflowBadgeText):null),Nr,_r)}var Si=`url("data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.62'/%3E%3C/svg%3E")`,Yt={base:"rgba(244, 247, 252, 0.72)",layer1:"rgba(255, 255, 255, 0.64)",layer2:"rgba(248, 250, 253, 0.60)",layer3:"rgba(241, 245, 251, 0.58)",overlay:"rgba(255, 255, 255, 0.86)",card:"rgba(255, 255, 255, 0.68)",border1:"rgba(148, 163, 184, 0.20)",border2:"rgba(100, 116, 139, 0.26)",sidebar:"rgba(238, 243, 250, 0.74)",sidebarGlass:"rgba(255, 255, 255, 0.58)",menu:"rgba(255, 255, 255, 0.84)",input:"rgba(255, 255, 255, 0.70)",bubble:"rgba(59, 130, 246, 0.10)",selector:"rgba(255, 255, 255, 0.74)",tip:"rgba(30, 41, 59, 0.86)",blur:"22px",saturate:"150%",grainOpacity:"0.10",composerShadow:"0 18px 50px rgba(30, 64, 175, 0.16), 0 2px 10px rgba(15, 23, 42, 0.08)"},zt={base:"rgba(10, 14, 26, 0.76)",layer1:"rgba(20, 26, 42, 0.66)",layer2:"rgba(27, 34, 54, 0.62)",layer3:"rgba(34, 42, 64, 0.58)",overlay:"rgba(18, 24, 40, 0.90)",card:"rgba(22, 28, 46, 0.68)",border1:"rgba(148, 163, 184, 0.14)",border2:"rgba(148, 163, 184, 0.24)",sidebar:"rgba(12, 17, 30, 0.78)",sidebarGlass:"rgba(22, 29, 48, 0.64)",menu:"rgba(19, 25, 43, 0.88)",input:"rgba(18, 24, 42, 0.72)",bubble:"rgba(96, 165, 250, 0.16)",selector:"rgba(26, 33, 54, 0.76)",tip:"rgba(226, 232, 240, 0.92)",blur:"24px",saturate:"160%",grainOpacity:"0.14",composerShadow:"0 22px 60px rgba(2, 6, 23, 0.55), 0 0 0 1px rgba(148, 163, 184, 0.08)"},vi={...Yt,base:"rgba(240, 246, 255, 0.46)",layer1:"rgba(255, 255, 255, 0.40)",layer2:"rgba(248, 251, 255, 0.36)",layer3:"rgba(238, 245, 255, 0.34)",overlay:"rgba(255, 255, 255, 0.72)",card:"rgba(255, 255, 255, 0.42)",border1:"rgba(148, 163, 184, 0.18)",border2:"rgba(125, 211, 252, 0.45)",sidebar:"rgba(236, 244, 255, 0.48)",sidebarGlass:"rgba(255, 255, 255, 0.36)",menu:"rgba(255, 255, 255, 0.72)",input:"rgba(255, 255, 255, 0.46)",selector:"rgba(255, 255, 255, 0.52)",blur:"30px",saturate:"190%",grainOpacity:"0.06",composerShadow:"0 22px 60px rgba(56, 189, 248, 0.20), inset 0 1px 0 rgba(255, 255, 255, 0.65)"},yi={...zt,base:"rgba(8, 12, 24, 0.44)",layer1:"rgba(18, 25, 44, 0.44)",layer2:"rgba(26, 34, 58, 0.42)",layer3:"rgba(34, 44, 70, 0.40)",overlay:"rgba(16, 22, 40, 0.74)",card:"rgba(20, 27, 48, 0.46)",border1:"rgba(148, 163, 184, 0.16)",border2:"rgba(129, 140, 248, 0.42)",sidebar:"rgba(10, 15, 30, 0.50)",sidebarGlass:"rgba(22, 30, 52, 0.42)",menu:"rgba(18, 25, 44, 0.76)",input:"rgba(17, 24, 44, 0.48)",selector:"rgba(24, 32, 56, 0.54)",blur:"34px",saturate:"200%",grainOpacity:"0.08",composerShadow:"0 26px 70px rgba(2, 6, 23, 0.6), 0 0 34px rgba(99, 102, 241, 0.22)"},Ft={...Yt,base:"#ffffff",layer1:"#ffffff",layer2:"#f8fafc",layer3:"#f1f5f9",overlay:"#ffffff",card:"#ffffff",border1:"#e2e8f0",border2:"#cbd5e1",sidebar:"#f1f5f9",sidebarGlass:"#f8fafc",menu:"#ffffff",input:"#ffffff",bubble:"#eff6ff",selector:"#ffffff",tip:"#1e293b",blur:"0px",saturate:"100%",grainOpacity:"0",composerShadow:"0 10px 30px rgba(15, 23, 42, 0.10)"},Ht={...zt,base:"#0b0f1c",layer1:"#121829",layer2:"#182036",layer3:"#1e2842",overlay:"#141b2f",card:"#121929",border1:"#252f4a",border2:"#33405f",sidebar:"#0e1424",sidebarGlass:"#131a2c",menu:"#141b2f",input:"#121929",bubble:"#1d2b4d",selector:"#161e34",tip:"#e2e8f0",blur:"0px",saturate:"100%",grainOpacity:"0",composerShadow:"0 14px 34px rgba(0, 0, 0, 0.5)"};function ee(n){return`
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
  --dsw-specific-file-upload-track: ${n.layer2};`}function Oe(n,e){let t=`[data-ngp-material="${n}"][data-ngp-scheme="${e}"]`;return`html${t},
:root${t} body`}function ut(n){let e=`[data-ngp-material][data-ngp-scheme="${n}"]`;return`html${e},
  :root${e} body`}function ur(){return`
${Oe("matte","light")} {${ee(Yt)}
}
${Oe("matte","dark")} {${ee(zt)}
}
${Oe("liquid","light")} {${ee(vi)}
}
${Oe("liquid","dark")} {${ee(yi)}
}
${Oe("solid","light")} {${ee(Ft)}
}
${Oe("solid","dark")} {${ee(Ht)}
}

/* \u65E0\u969C\u788D\u964D\u7EA7\uFF1A\u51CF\u5C11\u900F\u660E / \u5F3A\u5236\u9AD8\u5BF9\u6BD4\u65F6\u6309\u660E\u6697\u65B9\u6848\u5F3A\u5236\u7EAF\u8272\u5916\u89C2\uFF0C\u5173\u95ED\u6A21\u7CCA\u4E0E\u566A\u70B9 */
@media (prefers-reduced-transparency: reduce) {
  ${ut("light")} {${ee(Ft)}
  }
  ${ut("dark")} {${ee(Ht)}
  }
  html[data-ngp-material] [data-composer-card] {
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
  }
  html[data-ngp-material] #${ce},
  html[data-ngp-material] #${ie} {
    display: none !important;
  }
}
@media (forced-colors: active) {
  ${ut("light")} {${ee(Ft)}
  }
  ${ut("dark")} {${ee(Ht)}
  }
  html[data-ngp-material] [data-composer-card] {
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
    border-color: CanvasText !important;
  }
  html[data-ngp-material] #${ce},
  html[data-ngp-material] #${ie} {
    display: none !important;
  }
}

/* \u6781\u5149\u5E95\u666F */
#${ie} {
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
html[data-ngp-aurora="off"] #${ie},
html[data-ngp-material="solid"] #${ie} {
  opacity: 0;
  display: none;
}

/* \u4F4E\u900F\u660E\u5EA6\u5206\u5F62\u566A\u70B9\u9897\u7C92 */
#${ce} {
  position: fixed;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  opacity: var(--ngp-grain-opacity, 0.1);
  background-image: ${Si};
  background-size: 180px 180px;
  mix-blend-mode: overlay;
  transition: opacity 320ms ease;
}
html[data-ngp-material="solid"] #${ce} {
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
`.trim()}function xi(n,e={}){return e.reducedTransparency||e.forcedColors?"solid":n==="liquid"||n==="solid"?n:"matte"}function cr(n,e){if(!n||typeof n.matchMedia!="function")return null;try{return n.matchMedia(e)??null}catch{return null}}function wi(n,e,t){let r=cr(n,e);if(!r)return null;try{if(typeof r.addEventListener=="function")return r.addEventListener("change",t),{query:e,mql:r,onChange:t,remove:()=>r.removeEventListener("change",t)};if(typeof r.addListener=="function")return r.addListener(t),{query:e,mql:r,onChange:t,remove:()=>{r.removeListener(t)}}}catch{}return null}var ct=class{constructor(e,t,r=typeof document<"u"?document:void 0,i=typeof window<"u"?window:void 0){this.ctx=e;this.prefs=t;this.doc=r;this.win=i;u(this,"store",new U({material:"matte",effectiveMaterial:"matte",scheme:"light",auroraEnabled:!0}));u(this,"cleanups",[]);u(this,"mediaBindings",[]);u(this,"grainEl",null);u(this,"auroraEl",null);u(this,"themeService");u(this,"themeScheme",null);u(this,"systemScheme","light");u(this,"reducedTransparency",!1);u(this,"forcedColors",!1);u(this,"disposed",!1)}start(){if(this.disposed)return;this.cleanups.push(fe(this.ctx,"theme",i=>{this.themeService=i,this.readTheme(),this.refresh();let o,a=()=>{this.readTheme(),this.refresh()};try{let s=i.onChange?.(a)??i.subscribe?.(a)??void 0;typeof s=="function"&&(o=s)}catch{o=void 0}return()=>{try{o?.()}catch{}this.themeService=void 0,this.readTheme(),this.refresh()}}));let e=i=>{i&&typeof i=="object"?this.applyThemeSnapshot(i):this.readTheme(),this.refresh()};try{let i=this.ctx.on?.("theme/change",e);typeof i=="function"&&this.cleanups.push(i)}catch{}let t=(i,o)=>{let a=wi(this.win,i,()=>{o(a?.mql.matches===!0),this.refresh()});a&&(o(a.mql.matches===!0),this.mediaBindings.push(a),this.cleanups.push(()=>{try{a.remove()}catch{}}))};t("(prefers-reduced-transparency: reduce)",i=>{this.reducedTransparency=i}),t("(forced-colors: active)",i=>{this.forcedColors=i}),t("(prefers-color-scheme: dark)",i=>{this.systemScheme=i?"dark":"light"});let r=this.prefs.subscribe(()=>this.refresh());this.cleanups.push(r),this.ensureLayerNodes(),this.refresh()}dispose(){if(this.disposed)return;this.disposed=!0;for(let t of this.cleanups.splice(0))try{t()}catch{}this.mediaBindings=[];for(let t of[this.grainEl,this.auroraEl])try{t?.remove()}catch{}this.grainEl=null,this.auroraEl=null;let e=this.doc?.documentElement;e&&(e.removeAttribute("data-ngp-material"),e.removeAttribute("data-ngp-scheme"),e.removeAttribute("data-ngp-aurora"))}readTheme(){try{let e=this.themeService?.getTheme?.()??null,t=e?.active?.colorScheme??e?.colorScheme;this.themeScheme=t==="dark"||t==="light"?t:null}catch{this.themeScheme=null}}applyThemeSnapshot(e){let t=e.active?.colorScheme??e.colorScheme;(t==="dark"||t==="light")&&(this.themeScheme=t)}resolveScheme(){if(this.themeScheme)return this.themeScheme;let e=cr(this.win,"(prefers-color-scheme: dark)");return e?e.matches?"dark":"light":this.systemScheme}ensureLayerNodes(){let e=this.doc,t=e?.body;if(!(!e||!t)){if(!this.auroraEl){let r=e.getElementById(ie);if(r)this.auroraEl=r;else{let i=e.createElement("div");i.id=ie,i.setAttribute("aria-hidden","true"),i.setAttribute("data-plugin","dsh-plugin-neon-glass-pet"),t.appendChild(i),this.auroraEl=i}}if(!this.grainEl){let r=e.getElementById(ce);if(r)this.grainEl=r;else{let i=e.createElement("div");i.id=ce,i.setAttribute("aria-hidden","true"),i.setAttribute("data-plugin","dsh-plugin-neon-glass-pet"),t.appendChild(i),this.grainEl=i}}}}refresh(){if(this.disposed)return;let e=this.prefs.get(),t=e.material,r=xi(t,{reducedTransparency:this.reducedTransparency,forcedColors:this.forcedColors}),i=this.resolveScheme(),o=e.auroraEnabled,a={material:t,effectiveMaterial:r,scheme:i,auroraEnabled:o};this.store.set(a),this.ensureLayerNodes();let s=this.doc?.documentElement;s&&(s.setAttribute("data-ngp-material",r),s.setAttribute("data-ngp-scheme",i),s.setAttribute("data-ngp-aurora",o&&r!=="solid"?"on":"off"))}};function pr(){return`
.ngp-stage {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 66;
  font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif);
}

/* ---------- \u6C14\u6CE1 ---------- */
.ngp-bubble {
  position: fixed;
  pointer-events: none;
  z-index: 67;
  box-sizing: border-box;
  max-width: 236px;
  padding: 6px 10px;
  border-radius: 12px;
  font-size: 12px;
  line-height: 1.45;
  color: var(--dsw-alias-label-primary, #e2e8f0);
  background: var(--dsw-alias-bg-overlay, rgba(17, 23, 40, 0.92));
  border: 1px solid var(--ngp-border-strong, rgba(148, 163, 184, 0.34));
  box-shadow: 0 10px 26px rgba(2, 6, 23, 0.32);
  backdrop-filter: blur(14px) saturate(150%);
  -webkit-backdrop-filter: blur(14px) saturate(150%);
  white-space: normal;
  word-break: break-word;
  animation: ngp-bubble-in 160ms ease-out;
}
.ngp-bubble[data-ngp-state="done"] {
  border-color: rgba(34, 197, 94, 0.6);
  box-shadow: 0 10px 26px rgba(34, 197, 94, 0.22);
}
.ngp-bubble[data-ngp-state="error"] {
  border-color: rgba(239, 68, 68, 0.65);
  box-shadow: 0 10px 26px rgba(239, 68, 68, 0.24);
}
@keyframes ngp-bubble-in {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ---------- \u4E3B\u5BA0\u7269 ---------- */
.ngp-pet {
  position: fixed;
  width: 72px;
  height: 72px;
  padding: 0;
  margin: 0;
  border: 0;
  border-radius: 16px;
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
  filter: drop-shadow(0 8px 14px rgba(2, 6, 23, 0.35));
  transition: transform 120ms ease, filter 160ms ease;
  z-index: 67;
}
.ngp-pet:focus-visible {
  box-shadow: 0 0 0 2px var(--dsh-neon-color-2, #6366f1);
}
.ngp-pet[data-dragging="true"] {
  cursor: grabbing;
  z-index: 69;
  filter: drop-shadow(0 16px 22px rgba(2, 6, 23, 0.45));
}
.ngp-pet[data-team-crown="true"] {
  filter: drop-shadow(0 8px 16px rgba(250, 204, 21, 0.4));
}
.ngp-pet-sprite {
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  transform-origin: center bottom;
  transition: transform 180ms ease;
}
.ngp-pet-sprite svg {
  display: block;
  width: 100%;
  height: 100%;
  image-rendering: pixelated;
  shape-rendering: crispEdges;
}
.ngp-pet[data-landing="true"] .ngp-pet-sprite {
  animation: ngp-land 180ms cubic-bezier(0.2, 0.9, 0.3, 1.3);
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
.ngp-pet[data-ngp-state="dragging"] .ngp-pet-sprite {
  animation: ngp-flail 0.16s steps(2) infinite;
}
.ngp-pet[data-ngp-state="patting"] .ngp-pet-sprite {
  animation: ngp-hop 0.42s ease-in-out infinite;
}
@keyframes ngp-breathe {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-2px) scale(1.02); }
}
@keyframes ngp-bob {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
}
@keyframes ngp-sway {
  0%, 100% { transform: rotate(-3deg); }
  50% { transform: rotate(3deg); }
}
@keyframes ngp-hop {
  0%, 100% { transform: translateY(0) scale(1); }
  45% { transform: translateY(-9px) scale(1.04, 0.96); }
}
@keyframes ngp-shake {
  0% { transform: translateX(-2px) rotate(-3deg); }
  50% { transform: translateX(2px) rotate(3deg); }
  100% { transform: translateX(-2px) rotate(-3deg); }
}
@keyframes ngp-flail {
  0% { transform: translateY(0) rotate(-4deg); }
  100% { transform: translateY(-2px) rotate(4deg); }
}
@keyframes ngp-land {
  0% { transform: scale(1.1, 0.86) translateY(3px); }
  60% { transform: scale(0.96, 1.06) translateY(-2px); }
  100% { transform: scale(1) translateY(0); }
}

/* \u7231\u5FC3 / \u5C0F\u9C7C\u5E72\u7C92\u5B50 */
.ngp-particle {
  position: fixed;
  pointer-events: none;
  z-index: 68;
  font-size: 14px;
  line-height: 1;
  animation: ngp-float-up 1.8s ease-out forwards;
  filter: drop-shadow(0 2px 4px rgba(236, 72, 153, 0.45));
}
.ngp-particle[data-kind="fish"] {
  font-size: 15px;
  animation-duration: 2.2s;
}
@keyframes ngp-float-up {
  0% { opacity: 0; transform: translate(0, 0) scale(0.7); }
  18% { opacity: 1; transform: translate(0, -10px) scale(1.05); }
  100% { opacity: 0; transform: translate(var(--ngp-drift, 0px), -46px) scale(0.85); }
}

/* \u78C1\u5438\u843D\u5EA7\u5E26 */
.ngp-snap-zone {
  position: fixed;
  pointer-events: none;
  z-index: 63;
  box-sizing: border-box;
  border: 2px dashed rgba(125, 211, 252, 0.9);
  border-radius: 20px;
  background: rgba(56, 189, 248, 0.1);
  box-shadow: inset 0 0 0 4px rgba(56, 189, 248, 0.08);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-bottom: 4px;
  font-size: 11px;
  font-weight: 600;
  color: #bae6fd;
  text-shadow: 0 1px 2px rgba(2, 6, 23, 0.8);
}

/* ---------- \u5B50\u5BA0\u7269\u7F16\u961F ---------- */
.ngp-mini {
  position: fixed;
  width: 44px;
  height: 44px;
  box-sizing: border-box;
  padding: 3px;
  margin: 0;
  border-radius: 50%;
  border: 2px solid var(--ngp-role-color, #38bdf8);
  background: var(--dsw-alias-bg-overlay, rgba(15, 23, 42, 0.88));
  pointer-events: auto;
  cursor: pointer;
  display: grid;
  place-items: center;
  z-index: 66;
  box-shadow: 0 0 0 2px rgba(2, 6, 23, 0.35), 0 0 12px color-mix(in srgb, var(--ngp-role-color, #38bdf8) 45%, transparent);
  transition: opacity 420ms ease, transform 220ms ease, box-shadow 200ms ease;
  outline: none;
}
.ngp-mini:focus-visible {
  box-shadow: 0 0 0 2px #fff, 0 0 0 4px var(--ngp-role-color, #38bdf8);
}
.ngp-mini[data-external="true"] {
  cursor: default;
}
.ngp-mini[data-phase="celebrating"] {
  animation: ngp-celebrate 0.5s ease-in-out infinite alternate;
}
.ngp-mini[data-phase="exiting"] {
  opacity: 0;
  transform: scale(0.86) translateY(6px);
}
@keyframes ngp-celebrate {
  from { transform: translateY(0) scale(1); }
  to { transform: translateY(-7px) scale(1.08); }
}
.ngp-mini-sprite {
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
}
.ngp-mini-sprite svg {
  display: block;
  width: 100%;
  height: 100%;
  image-rendering: pixelated;
  shape-rendering: crispEdges;
}
.ngp-mini-prop {
  position: absolute;
  top: -9px;
  right: -8px;
  font-size: 11px;
  line-height: 1;
  padding: 1px 3px;
  border-radius: 6px;
  background: var(--ngp-role-color, #38bdf8);
  color: #0b1020;
  font-weight: 800;
  pointer-events: none;
}
.ngp-mini-bubble {
  position: fixed;
  pointer-events: none;
  z-index: 66;
  max-width: 140px;
  padding: 2px 6px;
  border-radius: 8px;
  font-size: 10px;
  line-height: 1.35;
  color: var(--dsw-alias-label-primary, #e2e8f0);
  background: var(--dsw-alias-bg-overlay, rgba(17, 23, 40, 0.92));
  border: 1px solid var(--ngp-role-color, rgba(148, 163, 184, 0.4));
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ngp-squad-badge {
  position: fixed;
  pointer-events: auto;
  cursor: pointer;
  height: 26px;
  padding: 0 9px;
  margin: 0;
  border-radius: 999px;
  border: 1px solid var(--ngp-border-strong, rgba(148, 163, 184, 0.4));
  background: var(--dsw-alias-bg-overlay, rgba(17, 23, 40, 0.92));
  color: var(--dsw-alias-label-primary, #e2e8f0);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.02em;
  z-index: 67;
  box-shadow: 0 6px 16px rgba(2, 6, 23, 0.35);
  white-space: nowrap;
}
.ngp-squad-badge:hover {
  border-color: var(--dsh-neon-color-2, #6366f1);
}

/* ---------- \u901A\u7528\u73BB\u7483\u9762\u677F ---------- */
.ngp-panel {
  background: var(--dsw-alias-bg-overlay, rgba(17, 23, 40, 0.94));
  color: var(--dsw-alias-label-primary, #e2e8f0);
  backdrop-filter: blur(18px) saturate(160%);
  -webkit-backdrop-filter: blur(18px) saturate(160%);
  border: 1px solid var(--ngp-border-strong, rgba(148, 163, 184, 0.32));
  box-shadow: 0 18px 48px rgba(2, 6, 23, 0.42);
  border-radius: 14px;
}

.ngp-overflow-list {
  position: fixed;
  z-index: 74;
  min-width: 210px;
  max-width: 280px;
  max-height: 260px;
  overflow: auto;
  padding: 8px;
  pointer-events: auto;
  font-size: 12px;
}
.ngp-overflow-title {
  font-size: 11px;
  font-weight: 700;
  opacity: 0.72;
  padding: 2px 6px 6px;
}
.ngp-overflow-item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 6px 8px;
  border: 0;
  border-radius: 9px;
  background: transparent;
  color: inherit;
  text-align: left;
  font-size: 12px;
  cursor: pointer;
}
.ngp-overflow-item:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgba(148, 163, 184, 0.16));
}
.ngp-overflow-item[disabled] {
  opacity: 0.55;
  cursor: default;
}
.ngp-role-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex: none;
  background: var(--ngp-role-color, #38bdf8);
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

/* ---------- Buddy \u5C5E\u6027\u5361 ---------- */
.ngp-buddy-card {
  position: fixed;
  z-index: 75;
  box-sizing: border-box;
  width: 272px;
  max-width: calc(100vw - 16px);
  padding: 12px;
  pointer-events: auto;
  font-size: 12px;
  line-height: 1.45;
}
.ngp-buddy-head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  padding-right: 22px;
}
.ngp-buddy-close {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 22px;
  height: 22px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: inherit;
  font-size: 15px;
  line-height: 1;
  cursor: pointer;
  opacity: 0.68;
  display: grid;
  place-items: center;
}
.ngp-buddy-close:hover,
.ngp-buddy-close:focus-visible {
  opacity: 1;
  background: var(--dsw-alias-interactive-bg-hover, rgba(148, 163, 184, 0.18));
}
.ngp-buddy-avatar {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  background: var(--dsw-alias-bg-layer-2, rgba(148, 163, 184, 0.14));
  flex: none;
}
.ngp-buddy-avatar svg {
  width: 32px;
  height: 32px;
  image-rendering: pixelated;
}
.ngp-buddy-ident {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.ngp-buddy-name-row {
  display: flex;
  align-items: center;
  gap: 6px;
}
.ngp-nickname-input {
  width: 100%;
  min-width: 0;
  height: 24px;
  padding: 0 6px;
  border-radius: 7px;
  border: 1px solid var(--ngp-border-strong, rgba(148, 163, 184, 0.35));
  background: var(--dsw-alias-bg-layer-1, rgba(148, 163, 184, 0.12));
  color: inherit;
  font-size: 12px;
  font-weight: 700;
  outline: none;
}
.ngp-nickname-input:focus {
  border-color: var(--dsh-neon-color-2, #6366f1);
}
.ngp-buddy-meta {
  font-size: 10px;
  opacity: 0.72;
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  align-items: center;
}
.ngp-chip {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  height: 20px;
  padding: 0 7px;
  border-radius: 999px;
  border: 1px solid var(--ngp-border-strong, rgba(148, 163, 184, 0.32));
  background: var(--dsw-alias-bg-layer-2, rgba(148, 163, 184, 0.14));
  color: inherit;
  font-size: 10px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}
.ngp-chip[aria-pressed="true"] {
  border-color: var(--dsh-neon-color-2, #6366f1);
  background: color-mix(in srgb, var(--dsh-neon-color-2, #6366f1) 24%, transparent);
}
.ngp-chip[disabled] {
  opacity: 0.55;
  cursor: default;
}
.ngp-buddy-affinity {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 6px 8px;
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-2, rgba(148, 163, 184, 0.12));
  margin-bottom: 8px;
  font-size: 11px;
}
.ngp-buddy-affinity strong {
  font-size: 12px;
}
.ngp-buddy-toggle-stats {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 5px 2px;
  margin: 0 0 4px;
  border: 0;
  background: transparent;
  color: inherit;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
}
.ngp-stats {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px;
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-2, rgba(148, 163, 184, 0.10));
  margin-bottom: 8px;
}
.ngp-stat-row {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 2px 8px;
  align-items: center;
  font-size: 10.5px;
}
.ngp-stat-label {
  display: flex;
  gap: 4px;
  align-items: baseline;
}
.ngp-stat-label em {
  font-style: normal;
  opacity: 0.6;
  font-size: 9.5px;
}
.ngp-stat-value {
  font-variant-numeric: tabular-nums;
  font-weight: 700;
}
.ngp-stat-bar {
  grid-column: 1 / -1;
  height: 6px;
  border-radius: 999px;
  background: rgba(148, 163, 184, 0.2);
  overflow: hidden;
}
.ngp-stat-bar > span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--dsh-neon-color-1, #38bdf8), var(--dsh-neon-color-2, #6366f1));
}
.ngp-stat-row[data-stat="snark"] .ngp-stat-bar > span {
  background: linear-gradient(90deg, #f59e0b, #ef4444);
}
.ngp-buddy-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.ngp-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  height: 26px;
  padding: 0 9px;
  border-radius: 8px;
  border: 1px solid var(--ngp-border-strong, rgba(148, 163, 184, 0.32));
  background: var(--dsw-alias-bg-layer-2, rgba(148, 163, 184, 0.14));
  color: inherit;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}
.ngp-btn:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgba(148, 163, 184, 0.22));
}
.ngp-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.ngp-btn[data-primary="true"] {
  border-color: var(--dsh-neon-color-2, #6366f1);
  background: color-mix(in srgb, var(--dsh-neon-color-2, #6366f1) 32%, transparent);
}

/* ---------- \u6A21\u6001\u786E\u8BA4\u6846 ---------- */
.ngp-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 85;
  background: rgba(2, 6, 23, 0.48);
  display: grid;
  place-items: center;
  pointer-events: auto;
  padding: 12px;
}
.ngp-modal {
  width: min(380px, 100%);
  box-sizing: border-box;
  padding: 16px;
  font-size: 12px;
  line-height: 1.55;
  pointer-events: auto;
}
.ngp-modal-title {
  margin: 0 0 8px;
  font-size: 14px;
  font-weight: 800;
}
.ngp-modal-desc {
  margin: 0 0 6px;
  opacity: 0.9;
}
.ngp-modal-warn {
  margin: 0 0 12px;
  padding: 8px 10px;
  border-radius: 9px;
  background: rgba(245, 158, 11, 0.14);
  border: 1px solid rgba(245, 158, 11, 0.36);
  font-size: 11px;
}
.ngp-modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

/* ---------- \u63A8\u7406\u6ED1\u5757 ---------- */
.ngp-effort {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 8px;
  box-sizing: border-box;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(148, 163, 184, 0.32));
  background: var(--dsw-specific-input-major, rgba(148, 163, 184, 0.12));
  color: var(--dsw-alias-label-primary, #e2e8f0);
  font-size: 11px;
  font-weight: 600;
  user-select: none;
  flex: none;
}
.ngp-effort-label {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
}
.ngp-effort-label i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--dsh-neon-color-2, #6366f1);
  box-shadow: 0 0 8px var(--dsh-neon-color-2, #6366f1);
  display: inline-block;
}
.ngp-effort-track {
  position: relative;
  width: 92px;
  height: 18px;
  display: inline-flex;
  align-items: center;
}
.ngp-effort-track::before {
  content: '';
  position: absolute;
  left: 2px;
  right: 2px;
  top: 50%;
  height: 4px;
  margin-top: -2px;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--dsh-neon-color-1, #38bdf8), var(--dsh-neon-color-2, #6366f1), var(--dsh-neon-color-3, #818cf8), var(--dsh-neon-color-4, #38bdf8));
  opacity: 0.5;
}
.ngp-effort input[type="range"] {
  position: relative;
  z-index: 1;
  width: 92px;
  height: 18px;
  margin: 0;
  padding: 0;
  background: transparent;
  appearance: none;
  -webkit-appearance: none;
  cursor: pointer;
  outline: none;
}
.ngp-effort input[type="range"]::-webkit-slider-runnable-track {
  height: 4px;
  background: transparent;
}
.ngp-effort input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 14px;
  height: 14px;
  margin-top: -5px;
  border-radius: 50%;
  background: var(--dsh-neon-color-2, #6366f1);
  border: 2px solid #fff;
  box-shadow: 0 0 10px var(--dsh-neon-color-2, #6366f1);
  cursor: grab;
}
.ngp-effort input[type="range"]::-moz-range-track {
  height: 4px;
  background: transparent;
}
.ngp-effort input[type="range"]::-moz-range-thumb {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--dsh-neon-color-2, #6366f1);
  border: 2px solid #fff;
  box-shadow: 0 0 10px var(--dsh-neon-color-2, #6366f1);
  cursor: grab;
}
.ngp-effort input[type="range"]:focus-visible {
  outline: 2px solid var(--dsh-neon-color-2, #6366f1);
  outline-offset: 2px;
  border-radius: 999px;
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
.ngp-effort-tip {
  position: fixed;
  z-index: 78;
  pointer-events: none;
  padding: 4px 8px;
  border-radius: 8px;
  font-size: 11px;
  background: var(--dsw-alias-bg-overlay, rgba(17, 23, 40, 0.94));
  color: var(--dsw-alias-label-primary, #e2e8f0);
  border: 1px solid var(--ngp-border-strong, rgba(148, 163, 184, 0.34));
  box-shadow: 0 8px 20px rgba(2, 6, 23, 0.35);
  white-space: nowrap;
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
  border-bottom: 1px solid var(--dsw-alias-border-l1, rgba(148, 163, 184, 0.16));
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
  border: 1px solid var(--ngp-border-strong, rgba(148, 163, 184, 0.28));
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
  border: 1px solid var(--ngp-border-strong, rgba(148, 163, 184, 0.26));
  border-radius: 8px;
  background: transparent;
  color: inherit;
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
}
.ngp-menu-action:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgba(148, 163, 184, 0.16));
}
.ngp-menu-action[aria-pressed="true"] {
  border-color: var(--dsh-neon-color-2, #6366f1);
}

@media (prefers-reduced-motion: reduce) {
  .ngp-pet-sprite,
  .ngp-pet[data-ngp-state] .ngp-pet-sprite,
  .ngp-mini,
  .ngp-particle,
  .ngp-bubble {
    animation: none !important;
    transition: none !important;
  }
}
`.trim()}var Ti="[data-composer-card]",fr="data-composer-session",Ei=150;function Pi(n){let e=n.getBoundingClientRect(),t=Math.round(e.left),r=Math.round(e.top),i=Math.round(e.width),o=Math.round(e.height),a=Math.round(e.right||t+i),s=Math.round(e.bottom||r+o);return{left:t,top:r,right:a,bottom:s,width:i,height:o}}function Bi(n,e){return n===e?!0:!n||!e?!1:Math.abs(n.left-e.left)<.5&&Math.abs(n.top-e.top)<.5&&Math.abs(n.right-e.right)<.5&&Math.abs(n.bottom-e.bottom)<.5&&Math.abs(n.width-e.width)<.5&&Math.abs(n.height-e.height)<.5}var pt=class{constructor(e=()=>null,t=typeof window<"u"?window:void 0,r=typeof document<"u"?document:void 0){this.getPreferredSessionId=e;this.win=t;this.doc=r;u(this,"store",new U(null));u(this,"element",null);u(this,"resizeObserver",null);u(this,"mutationObserver",null);u(this,"clearTimer",null);u(this,"disposed",!1);u(this,"scheduled",!1);u(this,"cleanups",[]);u(this,"subscribe",e=>this.store.subscribe(e))}start(){if(this.disposed)return;this.refresh();let e=this.win,t=this.doc;if(e&&typeof e.addEventListener=="function"){let r=()=>{this.scheduleMeasure()};e.addEventListener("resize",r,{passive:!0}),e.addEventListener("scroll",r,{passive:!0,capture:!0}),this.cleanups.push(()=>{e.removeEventListener("resize",r),e.removeEventListener("scroll",r,!0)})}if(t&&typeof MutationObserver=="function"){let r=t.body??t.documentElement;if(r)try{this.mutationObserver=new MutationObserver(()=>{this.scheduleMeasure()}),this.mutationObserver.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[fr,"data-composer-card","class"]}),this.cleanups.push(()=>{this.mutationObserver?.disconnect(),this.mutationObserver=null})}catch{this.mutationObserver=null}}}getRect(){return this.store.getSnapshot()}refresh(){if(this.disposed)return this.store.getSnapshot();let e=this.findComposerElement();if(e!==this.element&&(this.detachResizeObserver(),this.element=e,this.attachResizeObserver(e)),!e)return this.clearTimer===null&&this.store.getSnapshot()!==null&&(this.clearTimer=setTimeout(()=>{this.clearTimer=null,!this.disposed&&this.findComposerElement()===null&&(this.element=null,this.detachResizeObserver(),this.store.set(null))},Ei)),this.store.getSnapshot();this.cancelClearTimer();let t=Pi(e);return Bi(this.store.getSnapshot(),t)||this.store.set(t),t}dispose(){if(!this.disposed){this.disposed=!0,this.cancelClearTimer(),this.detachResizeObserver();for(let e of this.cleanups.splice(0))try{e()}catch{}this.mutationObserver=null,this.element=null}}cancelClearTimer(){this.clearTimer!==null&&(clearTimeout(this.clearTimer),this.clearTimer=null)}scheduleMeasure(){this.disposed||this.scheduled||(this.scheduled=!0,queueMicrotask(()=>{this.scheduled=!1,!this.disposed&&this.refresh()}))}attachResizeObserver(e){if(!(!e||typeof ResizeObserver!="function"))try{let t=new ResizeObserver(()=>{this.disposed||this.element!==e||this.refresh()});t.observe(e),this.resizeObserver=t}catch{this.resizeObserver=null}}detachResizeObserver(){if(this.resizeObserver){try{this.resizeObserver.disconnect()}catch{}this.resizeObserver=null}}findComposerElement(){let e=this.doc;if(!e||typeof e.querySelectorAll!="function")return null;let t=[];try{t=Array.from(e.querySelectorAll(Ti))}catch{return null}if(t.length===0)return null;let r=this.getPreferredSessionId();if(r){let o=t.find(a=>a.getAttribute(fr)===r);if(o)return o}let i=t.filter(o=>{let a=o.getBoundingClientRect();return a.width>0&&a.height>0});return i[i.length-1]??t[t.length-1]??null}};var Ri=new Set(["matte","liquid","solid"]),Ii=new Set(["whale","cat","otter"]);function ft(n,e,t){return Math.min(t,Math.max(e,n))}function Qe(n){return typeof n=="number"&&Number.isFinite(n)}function ki(n){if(!n||typeof n!="object")return{...Z};let e=n;if(e.mode==="floating"){let t=Qe(e.viewportXRatio)?ft(e.viewportXRatio,0,1):.06,r=Qe(e.viewportYRatio)?ft(e.viewportYRatio,0,1):.7;return{mode:"floating",viewportXRatio:t,viewportYRatio:r}}return e.mode==="docked"?{mode:"docked",railRatio:Qe(e.railRatio)?ft(e.railRatio,Ye,ze):Z.mode==="docked"?Z.railRatio:.08}:{...Z}}function hr(n){return!n||typeof n!="object"?{...J,petPlacement:{...Z}}:{material:Ri.has(n.material)?n.material:J.material,petSpecies:Ii.has(n.petSpecies)?n.petSpecies:J.petSpecies,neonEnabled:typeof n.neonEnabled=="boolean"?n.neonEnabled:J.neonEnabled,auroraEnabled:typeof n.auroraEnabled=="boolean"?n.auroraEnabled:J.auroraEnabled,petEnabled:typeof n.petEnabled=="boolean"?n.petEnabled:J.petEnabled,shiny:typeof n.shiny=="boolean"?n.shiny:J.shiny,muteBubbles:typeof n.muteBubbles=="boolean"?n.muteBubbles:J.muteBubbles,affinity:Qe(n.affinity)&&n.affinity>=0?Math.floor(n.affinity):J.affinity,treats:Qe(n.treats)?ft(Math.floor(n.treats),0,Rt):Bt,nickname:typeof n.nickname=="string"?n.nickname.slice(0,16):"",petPlacement:ki(n.petPlacement)}}function Ci(n,e){return n.mode!==e.mode?!1:n.mode==="docked"&&e.mode==="docked"?n.railRatio===e.railRatio:n.mode==="floating"&&e.mode==="floating"?n.viewportXRatio===e.viewportXRatio&&n.viewportYRatio===e.viewportYRatio:!1}function Ai(n,e){return n.material===e.material&&n.petSpecies===e.petSpecies&&n.neonEnabled===e.neonEnabled&&n.auroraEnabled===e.auroraEnabled&&n.petEnabled===e.petEnabled&&n.shiny===e.shiny&&n.muteBubbles===e.muteBubbles&&n.affinity===e.affinity&&n.treats===e.treats&&n.nickname===e.nickname&&Ci(n.petPlacement,e.petPlacement)}var ht=class{constructor(e,t=rn){u(this,"state");u(this,"listeners",new Set);u(this,"storageKey");u(this,"ctx");u(this,"getSnapshot",()=>this.state);u(this,"subscribe",e=>(this.listeners.add(e),()=>{this.listeners.delete(e)}));this.ctx=e,this.storageKey=t,this.state=this.loadInitial()}loadInitial(){let e=null;try{if(typeof window<"u"&&window.localStorage){let t=window.localStorage.getItem(this.storageKey);t&&(e=JSON.parse(t))}}catch{e=null}try{let t=this.ctx?.get?.("configForms")?.get?.("neon-glass-pet");if(t){let r=t.get?.("material")??t.getSnapshot?.()?.value?.material,i=t.get?.("petSpecies")??t.getSnapshot?.()?.value?.petSpecies;e={...e??{},...typeof r=="string"?{material:r}:{},...typeof i=="string"?{petSpecies:i}:{}}}}catch{}return hr(e)}get(){return this.state}update(e){let t=hr({...this.state,...e});if(Ai(t,this.state))return this.state;this.state=t,this.persist(t);for(let r of[...this.listeners])try{r(this.state)}catch{}return this.state}incrementAffinity(e=1){return!Number.isFinite(e)||e<=0?this.state.affinity:this.update({affinity:this.state.affinity+Math.floor(e)}).affinity}consumeTreat(){return this.state.treats<=0?!1:(this.update({treats:this.state.treats-1}),!0)}awardTreat(e=1){return!Number.isFinite(e)||e<=0?this.state.treats:this.update({treats:Math.min(Rt,this.state.treats+Math.floor(e))}).treats}resetPlacement(){return this.update({petPlacement:{...Z}})}persist(e){try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(this.storageKey,JSON.stringify(e))}catch{}try{let t=this.ctx?.get?.("configForms")?.get?.("neon-glass-pet");t?.set?.("material",e.material),t?.set?.("petSpecies",e.petSpecies)}catch{}}};var Mi={patKind:null,patUntil:0,patBurstId:0,lastPatScoredAt:0,doneUntil:0,errorUntil:0,bubble:null,simulatedState:null,effortPreviewTier:null,landingUntil:0};function Di(n){let e=typeof n?.innerWidth=="number"&&n.innerWidth>0?n.innerWidth:1280,t=typeof n?.innerHeight=="number"&&n.innerHeight>0?n.innerHeight:800;return{width:e,height:t}}var jt=class{constructor(e){this.ctx=e;u(this,"preferences");u(this,"glass");u(this,"neon");u(this,"bridge");u(this,"squad");u(this,"composer");u(this,"interaction",new U({...Mi}));u(this,"timers",new _e);u(this,"cleanups",[]);u(this,"disposed",!1);u(this,"started",!1);u(this,"bubbleSeq",0);u(this,"prevBridge",null);u(this,"prevRunning",!1);u(this,"lastSubmittedEffortId",null);u(this,"lastSubmittedSessionId",null);u(this,"loadedDirectories",new Set);u(this,"idleTimer",null);u(this,"bubbleTimer",null);u(this,"patTimer",null);u(this,"doneTimer",null);u(this,"errorTimer",null);u(this,"landingTimer",null);u(this,"doc");u(this,"win");u(this,"styleEls",[]);this.doc=typeof document<"u"?document:void 0,this.win=typeof window<"u"?window:void 0,this.preferences=new ht(e),this.glass=new ct(e,this.preferences,this.doc,this.win),this.neon=new it(this.doc),this.bridge=new lt(e),this.squad=new st({setTimer:(t,r)=>this.timers.setTimeout(t,r),clearTimer:t=>this.timers.clearTimeout(t)}),this.composer=new pt(()=>this.bridge.getActiveSessionId(),this.win,this.doc)}start(){this.started||this.disposed||(this.started=!0,this.injectStyles(),this.glass.start(),this.neon.start(),this.composer.start(),this.cleanups.push(this.preferences.subscribe(()=>{let e=this.preferences.get();this.neon.setEnabled(e.neonEnabled),e.muteBubbles&&this.clearBubble(),this.refreshIdleChatter()})),this.neon.setEnabled(this.preferences.get().neonEnabled),this.cleanups.push(this.bridge.store.subscribe(()=>this.handleBridgeChange())),this.cleanups.push(this.squad.store.subscribe(()=>this.refreshIdleChatter())),this.bridge.start(),this.neon.setTier(this.effectiveTier()),this.handleBridgeChange(),this.refreshIdleChatter())}dispose(){if(!this.disposed){this.disposed=!0;for(let e of this.cleanups.splice(0))try{e()}catch{}this.timers.clearAll(),this.idleTimer=null,this.bubbleTimer=null,this.patTimer=null,this.doneTimer=null,this.errorTimer=null,this.landingTimer=null,this.loadedDirectories.clear(),this.squad.dispose(),this.composer.dispose(),this.bridge.dispose(),this.neon.dispose(),this.glass.dispose();for(let e of this.styleEls)try{e.remove()}catch{}this.styleEls=[]}}injectStyles(){let e=this.doc;if(!e)return;let t=e.head??e.documentElement;if(!t)return;let r=[[et.glass,ur()],[et.neon,Dn()],[et.ui,pr()]];for(let[i,o]of r)try{let a=e.getElementById(i);a&&a.remove();let s=e.createElement("style");s.id=i,s.setAttribute("data-plugin",nn),s.textContent=o,t.appendChild(s),this.styleEls.push(s)}catch{}}getViewport(){return Di(this.win)}getComposerRect(){return this.composer.getRect()}getStats(){let e=this.preferences.get();return Ve(e.petSpecies,e.nickname)}getToolFamily(){return _n(this.bridge.getSnapshot().toolName)}effectiveTier(){let e=this.interaction.getSnapshot().effortPreviewTier;if(e)return e;let t=this.bridge.getSnapshot().effort;return t.supported?t.tier:"minimal"}getVisualState(){let e=Date.now(),t=this.interaction.getSnapshot(),r=this.bridge.getSnapshot(),i=t.patKind!==null&&t.patUntil>e;return ot({patting:i,simulated:t.simulatedState,error:t.errorUntil>e,done:t.doneUntil>e,tool:r.toolActive,streaming:r.streaming,thinking:r.thinking})}pat(){if(this.disposed)return{scored:!1,affinity:this.preferences.get().affinity,burstId:0};let e=Date.now(),t=this.interaction.getSnapshot(),r=Nn(t.lastPatScoredAt,e,Sn);r&&(this.preferences.incrementAffinity(bn),this.interaction.set({...this.interaction.getSnapshot(),lastPatScoredAt:e}));let i=t.patBurstId+1;this.startPatting("pat",i,e,vn);let o=oe($.pat);return this.showBubble(o,"patting",Le),this.refreshIdleChatter(),{scored:r,affinity:this.preferences.get().affinity,burstId:i}}feed(){if(this.disposed)return{fed:!1,treats:this.preferences.get().treats,affinity:this.preferences.get().affinity};let e=Date.now(),t=this.preferences.get();if(t.treats<=0)return this.showBubble($.feedEmpty,"idle",Le),{fed:!1,treats:0,affinity:t.affinity};this.preferences.update({treats:t.treats-1,affinity:t.affinity+yn});let r=this.interaction.getSnapshot().patBurstId+1;return this.startPatting("feed",r,e,Pt),this.showBubble(oe($.feed),"patting",Pt),this.refreshIdleChatter(),{fed:!0,treats:this.preferences.get().treats,affinity:this.preferences.get().affinity}}startPatting(e,t,r,i){this.patTimer&&(this.timers.clearTimeout(this.patTimer),this.patTimer=null),this.interaction.set({...this.interaction.getSnapshot(),patKind:e,patUntil:r+i,patBurstId:t}),this.patTimer=this.timers.setTimeout(()=>{if(this.patTimer=null,this.disposed)return;let o=this.interaction.getSnapshot();o.patBurstId===t&&(this.interaction.set({...o,patKind:null,patUntil:0}),this.refreshIdleChatter())},i)}showBubble(e,t="idle",r=Le){if(!e||this.preferences.get().muteBubbles)return;this.bubbleTimer&&(this.timers.clearTimeout(this.bubbleTimer),this.bubbleTimer=null);let i=Date.now(),o={id:++this.bubbleSeq,text:e,until:i+r,state:t};this.interaction.set({...this.interaction.getSnapshot(),bubble:o}),this.bubbleTimer=this.timers.setTimeout(()=>{if(this.bubbleTimer=null,this.disposed)return;let a=this.interaction.getSnapshot();a.bubble?.id===o.id&&(this.interaction.set({...a,bubble:null}),this.refreshIdleChatter())},r)}clearBubble(){this.bubbleTimer&&(this.timers.clearTimeout(this.bubbleTimer),this.bubbleTimer=null);let e=this.interaction.getSnapshot();e.bubble&&this.interaction.set({...e,bubble:null})}setSimulatedState(e){if(this.disposed)return;let t=this.interaction.getSnapshot();if(this.interaction.set({...t,simulatedState:e}),e===null)this.clearBubble();else{let r=this.preferences.get(),i=Ve(r.petSpecies,r.nickname),o=Ke(e,null,{stats:i,tierLabel:this.neon.store.getSnapshot().tier==="minimal"?"\u6781\u7B80":this.bridge.getSnapshot().effort.label,toolFamily:"shell"});o?this.showBubble(o,e,6e4):this.clearBubble()}this.refreshIdleChatter()}setEffortPreview(e){let t=this.interaction.getSnapshot();t.effortPreviewTier!==e&&(this.interaction.set({...t,effortPreviewTier:e}),this.neon.setTier(this.effectiveTier()))}triggerDone(){if(this.disposed)return;let e=Date.now();this.preferences.awardTreat(xn),this.doneTimer&&this.timers.clearTimeout(this.doneTimer),this.errorTimer&&(this.timers.clearTimeout(this.errorTimer),this.errorTimer=null),this.interaction.set({...this.interaction.getSnapshot(),doneUntil:e+tt,errorUntil:0}),this.neon.pulseDone(),this.showBubble(oe($.done),"done",tt),this.doneTimer=this.timers.setTimeout(()=>{this.doneTimer=null,!this.disposed&&(this.interaction.set({...this.interaction.getSnapshot(),doneUntil:0}),this.refreshIdleChatter())},tt),this.refreshIdleChatter()}triggerError(){if(this.disposed)return;let e=Date.now();this.errorTimer&&this.timers.clearTimeout(this.errorTimer),this.doneTimer&&(this.timers.clearTimeout(this.doneTimer),this.doneTimer=null),this.interaction.set({...this.interaction.getSnapshot(),errorUntil:e+ye,doneUntil:0}),this.neon.pulseError(ye);let t=this.getStats();this.showBubble(Ke("error",null,{stats:t}),"error",ye),this.errorTimer=this.timers.setTimeout(()=>{this.errorTimer=null,!this.disposed&&(this.interaction.set({...this.interaction.getSnapshot(),errorUntil:0}),this.refreshIdleChatter())},ye),this.refreshIdleChatter()}handleBridgeChange(){if(this.disposed)return;let e=this.bridge.getSnapshot(),t=this.prevBridge,r=Date.now();if(this.interaction.getSnapshot().effortPreviewTier||this.neon.setTier(this.effectiveTier()),this.neon.setBasePhase(e.running?"running":"idle"),!t){this.prevBridge=e,this.prevRunning=e.running,this.squad.sync(e.subagents,{teamEnabled:e.team.enabled,sessionId:e.activeSessionId}),this.refreshIdleChatter();return}if(t.activeSessionId!==e.activeSessionId)this.clearTransientStates(),this.prevRunning=e.running,this.lastSubmittedEffortId=null,this.lastSubmittedSessionId=null,this.interaction.getSnapshot().effortPreviewTier&&(this.interaction.set({...this.interaction.getSnapshot(),effortPreviewTier:null}),this.neon.setTier(this.effectiveTier()));else{if(e.errorTick!==t.errorTick){let o=this.bridge.getErrorSessionId();(o===null||o===e.activeSessionId)&&this.triggerError()}e.running&&!this.prevRunning?(this.clearTransientStates(),this.neon.setBasePhase("running")):!e.running&&this.prevRunning&&(e.error||this.interaction.getSnapshot().errorUntil>r?this.interaction.getSnapshot().errorUntil<=r&&this.triggerError():this.triggerDone()),this.prevRunning=e.running}this.lastSubmittedEffortId&&this.lastSubmittedSessionId===e.activeSessionId&&e.effort.effortId===this.lastSubmittedEffortId&&(this.lastSubmittedEffortId=null,this.lastSubmittedSessionId=null,this.interaction.getSnapshot().effortPreviewTier&&this.interaction.set({...this.interaction.getSnapshot(),effortPreviewTier:null}),this.neon.setTier(this.effectiveTier())),this.squad.sync(e.subagents,{teamEnabled:e.team.enabled,sessionId:e.activeSessionId}),this.prevBridge=e,this.refreshIdleChatter()}clearTransientStates(){this.doneTimer&&(this.timers.clearTimeout(this.doneTimer),this.doneTimer=null),this.errorTimer&&(this.timers.clearTimeout(this.errorTimer),this.errorTimer=null);let e=this.interaction.getSnapshot();(e.doneUntil!==0||e.errorUntil!==0)&&this.interaction.set({...e,doneUntil:0,errorUntil:0}),this.neon.clearPulse()}clearTransient(){this.disposed||(this.clearTransientStates(),this.refreshIdleChatter())}resetPlacement(){this.disposed||(this.preferences.resetPlacement(),this.pulseLanding(),this.showBubble("\u5DF2\u5F52\u4F4D\u5230\u5BF9\u8BDD\u6846\u4E0A\u6CBF\uFF5E","idle",Le))}pulseLanding(){if(this.disposed)return;let e=Date.now();this.landingTimer&&this.timers.clearTimeout(this.landingTimer),this.interaction.set({...this.interaction.getSnapshot(),landingUntil:e+Tt}),this.landingTimer=this.timers.setTimeout(()=>{this.landingTimer=null,!this.disposed&&this.interaction.set({...this.interaction.getSnapshot(),landingUntil:0})},Tt)}resolveSessionDirectory(e){if(!e)return null;let t=this.bridge.getModelDirectoriesService();if(!t)return null;try{let r=t.directoryFor?.(e);if(!r)return null;if(!this.loadedDirectories.has(e)){this.loadedDirectories.add(e);try{let i=r.load?.();i&&typeof i.catch=="function"&&i.catch(()=>{this.loadedDirectories.delete(e)})}catch{this.loadedDirectories.delete(e)}}return r}catch{return null}}async commitEffort(e){if(this.disposed)return{ok:!1};let{sessionId:t,provider:r,model:i,effortId:o,isSubagent:a}=e;if(!t)return{ok:!1};let s=t===this.bridge.getActiveSessionId();s&&(this.lastSubmittedEffortId=o,this.lastSubmittedSessionId=t,this.timers.setTimeout(()=>{this.disposed||this.lastSubmittedEffortId!==o||this.lastSubmittedSessionId!==t||(this.lastSubmittedEffortId=null,this.lastSubmittedSessionId=null,this.interaction.getSnapshot().effortPreviewTier&&this.interaction.set({...this.interaction.getSnapshot(),effortPreviewTier:null}),this.neon.setTier(this.effectiveTier()))},1500));let d=c=>(s&&(this.lastSubmittedEffortId===o&&this.lastSubmittedSessionId===t&&(this.lastSubmittedEffortId=null,this.lastSubmittedSessionId=null),this.setEffortPreview(null)),this.showBubble("\u5207\u6362\u63A8\u7406\u7B49\u7EA7\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5","error",Le),{ok:!1,error:c}),f=c=>!!c&&typeof c=="object"&&c.ok===!1;try{let c=e.directory!==void 0?e.directory:this.resolveSessionDirectory(t);if(c&&typeof c.select=="function"){let w=await c.select({provider:r,model:i,reasoningEffort:o});return f(w)?d(w.error):{ok:!0}}let g=this.bridge.getRemoteService();if(a){let w=g?.subagents?.selectModelByUser;if(typeof w!="function")return d(new Error("subagent model selection unavailable"));let S=await w({childSessionId:t,provider:r,model:i,reasoningEffort:o});return f(S)?d(S.error):{ok:!0}}let b=g?.session?.selectModel;if(typeof b!="function")return d(new Error("model selection unavailable"));let m=await b({sessionId:t,provider:r,model:i,reasoningEffort:o});return f(m)?d(m.error):{ok:!0}}catch(c){return d(c)}}async setTeamEnabled(e,t){if(this.disposed||!e)return{ok:!1};try{let i=this.bridge.getRemoteService()?.agentTeams?.setEnabled;if(typeof i=="function"){let o=await i(e,t);if(o&&typeof o=="object"&&o.ok===!1)return{ok:!1,error:o.error}}try{let a=this.ctx.get?.("configForms")?.get?.("agent-team")?.set?.("defaultEnabled",t);a&&typeof a.catch=="function"&&a.catch(()=>{})}catch{}return{ok:!0}}catch(r){return{ok:!1,error:r}}}openSubagentChat(e){if(!e||e.mode==="external")return!1;let t=Wn(e.id,e.parentId,e.mode);try{let r=this.ctx.get?.("sidebarRight");if(r&&typeof r.openResource=="function")return r.openResource(t,{kind:"subagentchat",preferNewPane:!0}),!0;if(r&&typeof r.open=="function")return r.open(t),!0;if(r&&typeof r.show=="function")return r.show(t),!0}catch{}return!1}setActiveSessionId(e){this.bridge.setActiveSessionId(e)}refreshComposer(){this.composer.refresh()}refreshIdleChatter(){this.disposed||(this.idleTimer&&(this.timers.clearTimeout(this.idleTimer),this.idleTimer=null),this.preferences.get().muteBubbles)||this.getVisualState()==="idle"&&(this.interaction.getSnapshot().bubble||(this.idleTimer=this.timers.setTimeout(()=>{this.idleTimer=null,!this.disposed&&this.getVisualState()==="idle"&&(this.preferences.get().muteBubbles||this.interaction.getSnapshot().bubble||(this.showBubble(oe($.idleChatter),"idle",4200),this.refreshIdleChatter()))},Tn)))}};function gr(n){return new jt(n)}var br=["slots"],Gt=new WeakMap;function gt(n,e){let t=r=>mr.createElement(e,{...r,runtime:n});return t.displayName=`NgpBound(${e.displayName??e.name??"Component"})`,t}function mt(n,e,t,r){let i=n.slots;if(!i)return;let o={name:e,...t},a=()=>{if(typeof i.inject=="function"){let s=i.inject(e,()=>{if(typeof i.register=="function")return i.register(o,r)});return typeof s=="function"?s:void 0}if(typeof i.register=="function"){let s=i.register(o,r);return typeof s=="function"?s:void 0}};typeof n.effect=="function"?n.effect(()=>{let s=a();return()=>{try{s?.()}catch{}}}):a()}function Sr(n){if(!n||typeof n!="object")return;let e=gr(n);Gt.set(n,e);let t=()=>{try{e.start()}catch(r){throw e.dispose(),r}return()=>{e.dispose(),Gt.get(n)===e&&Gt.delete(n)}};typeof n.effect=="function"?n.effect(t):t(),mt(n,"shell.overlay",{id:"neon-glass-pet.overlay",order:66},gt(e,dr)),mt(n,"conversation.input.left",{id:"neon-glass-pet.effort-slider",order:200},gt(e,Vn)),mt(n,"conversation.input.left",{id:"neon-glass-pet.team-switch",order:210},gt(e,tn)),mt(n,"conversation.session.header.utilities",{id:"neon-glass-pet.header",order:110},gt(e,qn));try{n.get?.("ngpDemo")?.attach?.(e)}catch{}}var Li="dsh-plugin-neon-glass-pet";return Gr(_i);})();
return __dshNeonGlassPet;}});
