window.__ModuleLoader__.load({id:"dsh-plugin-neon-glass-pet",factory(require){"use strict";const React=require("react");
"use strict";var __dshNeonGlassPet=(()=>{var kr=Object.create;var Re=Object.defineProperty;var Cr=Object.getOwnPropertyDescriptor;var Ar=Object.getOwnPropertyNames;var Mr=Object.getPrototypeOf,_r=Object.prototype.hasOwnProperty;var Dr=(n,e,t)=>e in n?Re(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Y=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var Lr=(n,e)=>{for(var t in e)Re(n,t,{get:e[t],enumerable:!0})},zt=(n,e,t,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of Ar(e))!_r.call(n,i)&&i!==t&&Re(n,i,{get:()=>e[i],enumerable:!(r=Cr(e,i))||r.enumerable});return n};var ce=(n,e,t)=>(t=n!=null?kr(Mr(n)):{},zt(e||!n||!n.__esModule?Re(t,"default",{value:n,enumerable:!0}):t,n)),Nr=n=>zt(Re({},"__esModule",{value:!0}),n);var d=(n,e,t)=>Dr(n,typeof e!="symbol"?e+"":e,t);var Bi={};Lr(Bi,{PLUGIN_MODULE_ID:()=>ar,apply:()=>_t,inject:()=>Mt});var sr=ce(Y("react"),1);var C=ce(Y("react"),1),re=Y("react");var Or=ce(Y("react"),1);function ne(n){if(typeof n!="function")return null;try{let e=n();return typeof e=="function"?e:null}catch{return null}}var ve=Y("react");function H(n){return(0,ve.useSyncExternalStore)(e=>n.subscribe(e),()=>n.getSnapshot(),()=>n.getSnapshot())}function Ut(){let n="(prefers-reduced-motion: reduce)",[e,t]=(0,ve.useState)(()=>{try{return typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia(n).matches===!0:!1}catch{return!1}});return(0,ve.useEffect)(()=>{if(typeof window>"u"||typeof window.matchMedia!="function")return;let r=null;try{r=window.matchMedia(n)}catch{return}if(!r)return;let i=()=>{t(r?.matches===!0)};i();try{if(typeof r.addEventListener=="function")return r.addEventListener("change",i),()=>r?.removeEventListener("change",i);let o=r;return o.addListener?.(i),()=>o.removeListener?.(i)}catch{return}},[]),e}function pt(n,e,t){if(typeof n=="function")try{return t?n(e,t):n(e)}catch{return}}function Gt(n,e,t){if(typeof n!="function")return t;try{let r=n(e);return r===void 0?t:r}catch{return t}}function jt(n,e,t){if(typeof n!="function")return t;try{let r=n(e);return r===void 0?t:r}catch{return t}}var Vt=ce(Y("react"),1),Ie=Y("react");function Wr(n){try{let e=n;if(!e||typeof e!="object")return"";let t=Array.isArray(e.order)?e.order:[],r=e.nodes?.get;if(typeof r!="function")return"";let i=Math.max(0,t.length-16);for(let o=t.length-1;o>=i;o--){let a;try{a=r.call(e.nodes,String(t[o]))}catch{continue}if(!(!a||typeof a!="object")){if(a.kind==="tool-call"){let s=a.data?.root;if(s&&(s.phase==="preparing"||s.phase==="start"))return`tool:${typeof s.name=="string"?s.name:""}`}if(a.kind==="assistant-step")return a.data?.status==="running"?"streaming":""}}}catch{}return""}function Fr({useChat:n,onSignal:e}){let t=n(r=>Wr(r));return(0,Ie.useEffect)(()=>{e(t||"")},[t,e]),null}function He({runtime:n,sessionId:e,useSession:t,useProjection:r,useChat:i}){let[o,a]=(0,Ie.useState)(""),s=t?t(h=>h?.running===!0):void 0,u=t?t(h=>!!(h?.lastAgentError||h?.promptError)):void 0,f=t?t(h=>h?.subagent!==null&&h?.subagent!==void 0):void 0,c=r?r("turnOutline",h=>typeof h?.draft=="string"?h.draft:""):void 0;return(0,Ie.useEffect)(()=>{e&&n.bridge.setSessionSignal(e,{...typeof s=="boolean"?{running:s}:{},...typeof u=="boolean"?{hasError:u}:{},...typeof f=="boolean"?{isSubagent:f}:{},...typeof c=="string"?{turnDraft:c}:{},chatSignal:o})},[n,e,s,u,f,c,o]),!i||!e?null:Vt.createElement(Fr,{useChat:i,onSignal:a})}function Xt(n){let{runtime:e}=n,t=H(e.bridge.store),r=ne(n.useDocumentPortal),i=n.sessionId??t.activeSessionId??"",o=pt(n.useProjection,"agentTeam"),a=pt(n.useProjection,"modelSelection"),s=Gt(n.useSession,W=>W?.subagent!==null&&W?.subagent!==void 0,!1),u=jt(n.useSessions,W=>W?.byId?.[i]?.origin==="subagent",!1),[f,c]=(0,re.useState)(!1),[h,b]=(0,re.useState)(!1),[x,g]=(0,re.useState)(null);(0,re.useEffect)(()=>{n.sessionId&&e.setActiveSessionId(n.sessionId)},[e,n.sessionId]);let S=o&&typeof o=="object"?o:void 0,v=S?S.enabled===!0||S.mode?.enabled===!0:t.team.enabled,m=S!==void 0||t.team.available,E=s||u||t.isSubagent,I=a&&typeof a=="object"?a:t.modelSelection,M=I?I.lastUsed??null:null,z=M!=null,O=(0,re.useCallback)(async W=>{if(!(!i||E)){b(!0),g(null);try{(await e.setTeamEnabled(i,W)).ok||g("\u5207\u6362\u667A\u80FD\u4F53\u56E2\u961F\u534F\u4F5C\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5")}catch{g("\u5207\u6362\u667A\u80FD\u4F53\u56E2\u961F\u534F\u4F5C\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5")}finally{b(!1)}}},[e,i,E]),j=()=>{if(!(E||h||!m)){if(v){if(z){c(!0);return}O(!1);return}O(!0)}},q=f?C.createElement("div",{className:"ngp-modal-backdrop","data-testid":"ngp-team-confirm-backdrop",onPointerDown:W=>{W.target===W.currentTarget&&c(!1)}},C.createElement("div",{className:"ngp-modal ngp-panel",role:"dialog","aria-modal":"true","aria-labelledby":"ngp-team-confirm-title","data-testid":"ngp-team-confirm"},C.createElement("h3",{className:"ngp-modal-title",id:"ngp-team-confirm-title"},"\u786E\u8BA4\u5173\u95ED\u667A\u80FD\u4F53\u56E2\u961F\u534F\u4F5C\uFF1F"),C.createElement("p",{className:"ngp-modal-desc"},"\u5BF9\u8BDD\u8FC7\u7A0B\u4E2D\u5173\u95ED\u667A\u80FD\u4F53\u56E2\u961F\u534F\u4F5C\uFF0C\u5C06\u505C\u6B62\u5171\u4EAB\u4EFB\u52A1\u5DE5\u5177\u548C\u56E2\u961F\u534F\u8C03\u6307\u4EE4\u3002"),C.createElement("p",{className:"ngp-modal-warn"},"\u5173\u95ED\u540E\u53EF\u80FD\u5F71\u54CD\u7F13\u5B58\u590D\u7528\u3001\u589E\u52A0\u540E\u7EED token \u7528\u91CF\u4E0E\u5F00\u9500\uFF0C\u5E76\u5F71\u54CD\u5F53\u524D\u4EFB\u52A1\u7684\u534F\u4F5C\u6548\u679C\u3002"),x?C.createElement("p",{role:"alert",className:"ngp-modal-desc"},x):null,C.createElement("div",{className:"ngp-modal-actions"},C.createElement("button",{type:"button",className:"ngp-btn","data-testid":"ngp-team-confirm-cancel",disabled:h,onClick:()=>c(!1)},"\u53D6\u6D88"),C.createElement("button",{type:"button",className:"ngp-btn","data-primary":"true","data-testid":"ngp-team-confirm-ok",disabled:h,onClick:()=>{c(!1),O(!1)}},"\u786E\u8BA4\u5173\u95ED")))):null,se=C.createElement(He,{runtime:e,sessionId:n.sessionId??i,useSession:n.useSession,useProjection:n.useProjection,useChat:n.useChat});return C.createElement(C.Fragment,null,se,E?C.createElement("span",{className:"ngp-team-switch","data-testid":"ngp-team-switch","data-locked":"true","data-enabled":v?"true":"false",role:"button","aria-disabled":"true","aria-label":"\u667A\u80FD\u4F53\u56E2\u961F\u534F\u4F5C\uFF1A\u7EE7\u627F\u56E2\u961F\uFF08\u5B50\u4F1A\u8BDD\u53EA\u8BFB\uFF09",title:"\u5B50\u4F1A\u8BDD\u7EE7\u627F\u4E3B\u4F1A\u8BDD\u7684\u56E2\u961F\u8BBE\u7F6E"},C.createElement("span",{className:"ngp-team-dot","aria-hidden":"true"}),"\u7EE7\u627F\u56E2\u961F",C.createElement("span",{className:"ngp-team-lock","aria-hidden":"true"},"\u{1F512}")):C.createElement("button",{type:"button",className:"ngp-team-switch","data-testid":"ngp-team-switch","data-locked":"false","data-enabled":v?"true":"false","aria-pressed":v,"aria-busy":h||void 0,disabled:h||!m,title:m?v?"\u5173\u95ED\u667A\u80FD\u4F53\u56E2\u961F\u534F\u4F5C":"\u5F00\u542F\u667A\u80FD\u4F53\u56E2\u961F\u534F\u4F5C":"\u5F53\u524D\u4F1A\u8BDD\u4E0D\u652F\u6301\u667A\u80FD\u4F53\u56E2\u961F\u534F\u4F5C",onClick:j},C.createElement("span",{className:"ngp-team-dot","aria-hidden":"true"}),v?"\u56E2\u961F\u5DF2\u5F00\u542F":"\u56E2\u961F\u534F\u4F5C"),x&&!f?C.createElement("span",{role:"alert",style:{fontSize:10,opacity:.85}},x):null,q?r?C.createElement(r,null,q):q:null)}var L=ce(Y("react"),1),N=Y("react");var Kt="dsh-plugin-neon-glass-pet",qt="dsh-ngp:preferences:v1",ze={glass:"dsh-ngp-style-glass",neon:"dsh-ngp-style-neon",ui:"dsh-ngp-style-ui"};var Q="dsh-ngp-aurora-backdrop",ie="dsh-ngp-grain-overlay",Qt=4,Zt=3e3,Jt=450,en=900,Ue=2500,ue=4e3,oe=72,pe=72,tn=44,nn=44,rn=8,on=5,sn=28,an=16,ln=2,ft=12,gt=180,ke=.04,Ce=.9,ht=.08,X={mode:"docked",railRatio:ht},dn=.6,cn=1,un=3e3,pn=1800,fn=5,mt=2200,bt=3,vt=20,gn=1,hn=3,mn=3e4,ye=3200,bn=.35,yt=18,K={material:"matte",petSpecies:"whale",neonEnabled:!0,auroraEnabled:!0,petEnabled:!0,shiny:!1,muteBubbles:!1,affinity:0,treats:bt,nickname:"",petPlacement:X},vn=[{value:"matte",label:"\u78E8\u7802\u73BB\u7483",shortLabel:"\u78E8\u7802",description:"\u9AD8\u96FE\u5EA6\u67D4\u5149\u78E8\u7802 + \u7EC6\u5FAE\u566A\u70B9\u7EB9\u7406\uFF08\u9ED8\u8BA4\uFF09"},{value:"liquid",label:"\u901A\u900F\u73BB\u7483",shortLabel:"\u901A\u900F",description:"\u8F7B\u76C8\u9AD8\u900F\u6298\u5C04\u9AD8\u5149\uFF0C\u900F\u51FA\u66F4\u591A\u6D41\u5149\u5C42\u6B21"},{value:"solid",label:"\u7EAF\u8272\u964D\u7EA7",shortLabel:"\u7EAF\u8272",description:"\u5173\u95ED\u80CC\u666F\u6A21\u7CCA\uFF0C\u9AD8\u5BF9\u6BD4\u5EA6\u96F6\u900F\u660E\u964D\u7EA7\u6A21\u5F0F"}],Ge=[{value:"whale",label:"\u50CF\u7D20\u5C0F\u9CB8\u9C7C",emoji:"\u{1F433}"},{value:"cat",label:"\u50CF\u7D20\u5C0F\u6A58\u732B",emoji:"\u{1F431}"},{value:"otter",label:"\u50CF\u7D20\u5C0F\u6C34\u736D",emoji:"\u{1F9A6}"}],Ae={whale:"\u5C0F\u9CB8",cat:"\u6A58\u5EA7",otter:"\u56E2\u56E2"},yn={whale:"\u5C0F\u9CB8\u9C7C",cat:"\u5C0F\u6A58\u732B",otter:"\u5C0F\u6C34\u736D"},St=["minimal","low","medium","high","max"],fe={off:{tier:"off",label:"\u6781\u901F\u5173\u95ED",shortLabel:"\u5173",description:"\u51B0\u5DDD\u51B0\u84DD\u5FAE\u6D41\u5149 \xB7 \u6700\u4F4E\u601D\u8003\u5F00\u9500",colors:["#7dd3fc","#38bdf8","#bae6fd","#e0f2fe"],speedSec:7.5,idleSpeedSec:16.5,glowIntensity:.5},minimal:{tier:"minimal",label:"\u6781\u7B80",shortLabel:"\u6781\u7B80",description:"\u51B0\u84DD\u5FAE\u6D41\u5149 \xB7 \u5FEB\u901F\u76F4\u7B54",colors:["#7dd3fc","#38bdf8","#bae6fd","#e0f2fe"],speedSec:7.5,idleSpeedSec:16.5,glowIntensity:.5},low:{tier:"low",label:"\u8F7B\u91CF",shortLabel:"\u8F7B",description:"\u8584\u8377\u9752\u6D41\u5149 \xB7 \u8F7B\u5EA6\u63A8\u7406",colors:["#34d399","#2dd4bf","#22d3ee","#6ee7b7"],speedSec:4.8,idleSpeedSec:10.56,glowIntensity:.65},medium:{tier:"medium",label:"\u5747\u8861",shortLabel:"\u4E2D",description:"\u7535\u5149\u84DD\u7D2B\u6D41\u5149 \xB7 \u5747\u8861\u601D\u8003",colors:["#3b82f6","#6366f1","#818cf8","#38bdf8"],speedSec:3,idleSpeedSec:6.6,glowIntensity:.8},high:{tier:"high",label:"\u6DF1\u5EA6",shortLabel:"\u9AD8",description:"\u9713\u8679\u7D2B\u6D0B\u7EA2\u6D41\u5149 \xB7 \u6DF1\u5EA6\u63A8\u7406",colors:["#a855f7","#ec4899","#d946ef","#8b5cf6"],speedSec:1.6,idleSpeedSec:3.52,glowIntensity:.92},max:{tier:"max",label:"\u6781\u9650",shortLabel:"\u6781",description:"\u70BD\u91D1\u8679\u5F69\u8109\u51B2 \xB7 \u6EE1\u8F7D\u63A8\u7406",colors:["#f59e0b","#f43f5e","#d946ef","#fde047"],speedSec:.85,idleSpeedSec:1.87,glowIntensity:1}},Sn=.42;var xn={scout:{color:"#38bdf8",label:"\u4FA6\u5BDF"},builder:{color:"#f59e0b",label:"\u6784\u5EFA"},reviewer:{color:"#a855f7",label:"\u5BA1\u67E5"},researcher:{color:"#10b981",label:"\u8C03\u7814"},planner:{color:"#ec4899",label:"\u89C4\u5212"},worker:{color:"#4d6bfe",label:"\u534F\u4F5C"}},Me=[{min:0,title:"\u521D\u8BC6\u5E7C\u9CB8"},{min:15,title:"\u7F16\u7801\u65C5\u4F34"},{min:50,title:"\u6DF1\u6D77\u62CD\u6863"},{min:120,title:"\u7075\u9B42\u6218\u53CB"},{min:300,title:"\u8D5B\u535A\u7F81\u7ECA"}],je=[{key:"debugging",en:"Debugging",zh:"\u6392\u969C\u55C5\u89C9"},{key:"patience",en:"Patience",zh:"\u7F16\u8BD1\u8010\u5FC3"},{key:"chaos",en:"Chaos",zh:"\u6574\u6D3B\u6307\u6570"},{key:"wisdom",en:"Wisdom",zh:"\u67B6\u6784\u76F4\u89C9"},{key:"snark",en:"Snark",zh:"\u6BD2\u820C\u7A0B\u5EA6"}],wn=75,Tn=["dragging","patting","error","done","tool","streaming","thinking","idle"];var D={pat:["\u563F\u563F\uFF0C\u6478\u5934\u597D\u8212\u670D\uFF5E","\u518D\u6478\u4E00\u4E0B\u4E0B\u561B\uFF01","\u672C\u9CB8\u4ECA\u5929\u4E5F\u5F88\u52AA\u529B\u54E6\uFF01","\u624B\u611F\u4E0D\u9519\u5427\uFF1F","\u597D\u8036\uFF0C\u6478\u9C7C\u65F6\u95F4\uFF01"],feed:["\u554A\u545C\uFF01\u5C0F\u9C7C\u5E72\u6700\u68D2\u4E86\uFF01","\u5494\u5693\u5494\u5693\uFF0C\u80FD\u91CF\u6EE1\u683C\uFF01","\u8C22\u8C22\u4F60\u6295\u5582\uFF0C\u5E72\u52B2\u5341\u8DB3\uFF01","\u518D\u6765\u4E00\u6761\u4E5F\u6CA1\u95EE\u9898\uFF01"],feedEmpty:"\u5C0F\u9C7C\u5E72\u5403\u5149\u5566\uFF0C\u591A\u8DD1\u4E24\u8F6E\u4EFB\u52A1\u5C31\u6709\u54AF\uFF5E",done:["\u6536\u5DE5\u4EA4\u5377\uFF01","\u641E\u5B9A\u5566\uFF0C\u51FB\u638C\uFF01","\u5706\u6EE1\u5B8C\u6210\uFF0C\u8036\uFF01","\u4EFB\u52A1\u6E05\u96F6\uFF0C\u53BB\u6478\u9C7C\u54AF\uFF5E"],errorSnarkLow:["\u54CE\u5440\uFF0C\u8FD9\u6B21\u5361\u58F3\u4E86\u2026","\u51FA\u4E86\u70B9\u5C0F\u72B6\u51B5\uFF0C\u6211\u4EEC\u518D\u8BD5\u8BD5\uFF1F","\u521A\u624D\u597D\u50CF\u4E0D\u592A\u987A\u5229\uFF0C\u91CD\u65B0\u6765\u4E00\u6B21\u5427\u3002"],errorSnarkHigh:["\u5C31\u8FD9\uFF1F\u62A5\u9519\u7684\u6837\u5B50\u5012\u662F\u633A\u6709\u521B\u610F\u3002","\u53C8\u70B8\u4E86\uFF0C\u6211\u6000\u7591\u7F16\u8BD1\u5668\u5728\u9488\u5BF9\u6211\u4EEC\u3002","\u7A33\u4F4F\u4E86\uFF01\u624D\u602A\u3002\u6765\u770B\u770B\u65E5\u5FD7\u5427\u3002","\u8FD9\u62A5\u9519\u6BD4\u6211\u7684\u6BD2\u820C\u8FD8\u76F4\u63A5\u3002"],thinking:["\u6DF1\u5EA6\u63A8\u6F14\u4E2D","\u8BA9\u6211\u60F3\u60F3\u2026","\u6B63\u5728\u8111\u5B50\u91CC\u8DD1\u6A21\u62DF\u2026","\u63A8\u6F14\u4E00\u4E0B\u4E0B\u4E00\u6B65"],toolShell:"\u6267\u884C\u547D\u4EE4\u4E2D...",toolRead:"\u68C0\u7D22\u4EE3\u7801\u4E2D...",toolEdit:"\u7F16\u8F91\u4EE3\u7801\u4E2D...",toolOther:"\u8C03\u7528\u5DE5\u5177\u4E2D...",streaming:"",idleChatter:["\u4ECA\u5929\u7684\u4EE3\u7801\u98CE\u5E73\u6D6A\u9759\uFF5E","\u8981\u4E0D\u8981\u6478\u6478\u6211\uFF1F","\u5C0F\u9C7C\u5E72\u5E93\u5B58\u8FD8\u591F\u5417\uFF1F","\u6211\u5728\u8F93\u5165\u6846\u4E0A\u6CBF\u5F85\u547D\u54E6\uFF5E","\u8BB0\u5F97\u4F11\u606F\u4E00\u4E0B\u773C\u775B\u3002"]},En={idle:500,thinking:420,tool:180,streaming:200,done:160,error:140,dragging:160,patting:200};var F=class{constructor(e){d(this,"value");d(this,"listeners",new Set);d(this,"getSnapshot",()=>this.value);d(this,"subscribe",e=>(this.listeners.add(e),()=>{this.listeners.delete(e)}));this.value=e}set(e){let t=typeof e=="function"?e(this.value):e;if(!Object.is(t,this.value)){this.value=t;for(let r of[...this.listeners])try{r()}catch{}}}notify(){for(let e of[...this.listeners])try{e()}catch{}}},Se=class{constructor(){d(this,"timeouts",new Set);d(this,"intervals",new Set)}setTimeout(e,t){let r=setTimeout(()=>{this.timeouts.delete(r);try{e()}catch{}},Math.max(0,t));return this.timeouts.add(r),r}clearTimeout(e){e&&(this.timeouts.delete(e),clearTimeout(e))}setInterval(e,t){let r=setInterval(()=>{try{e()}catch{}},Math.max(1,t));return this.intervals.add(r),r}clearInterval(e){e&&(this.intervals.delete(e),clearInterval(e))}get activeCount(){return this.timeouts.size+this.intervals.size}clearAll(){for(let e of this.timeouts)clearTimeout(e);for(let e of this.intervals)clearInterval(e);this.timeouts.clear(),this.intervals.clear()}};var $r=["--dsh-neon-color-1","--dsh-neon-color-2","--dsh-neon-color-3","--dsh-neon-color-4","--dsh-neon-speed","--dsh-neon-idle-speed","--dsh-neon-glow","--dsh-neon-opacity"];function Pn(n){let e=n.trim().toLowerCase();return e?e==="off"||e==="minimal"||e==="min"||e==="none"?"minimal":e==="low"||e==="light"?"low":e==="medium"||e==="med"||e==="normal"||e==="default"?"medium":e==="high"||e==="deep"?"high":e==="max"||e==="maximum"||e==="xhigh"||e==="extreme"?"max":null:null}function xe(n,e=[]){if(typeof n=="string"&&n.trim()){let t=Pn(n);if(t)return t}if(e.length>0){let t=typeof n=="string"?e.indexOf(n):-1;if(t>=0){let r=Pn(e[t]??"");if(r)return r;if(e.length===1)return"medium";let i=Math.round(t/(e.length-1)*(St.length-1));return St[i]??"medium"}}return"medium"}function Yr(n){let e=fe[n]??fe.medium;return{"--dsh-neon-color-1":e.colors[0],"--dsh-neon-color-2":e.colors[1],"--dsh-neon-color-3":e.colors[2],"--dsh-neon-color-4":e.colors[3],"--dsh-neon-speed":`${e.speedSec}s`,"--dsh-neon-idle-speed":`${e.idleSpeedSec}s`,"--dsh-neon-glow":String(e.glowIntensity)}}function Bn(){return`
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
`.trim()}var Ve=class{constructor(e=typeof document<"u"?document:void 0){d(this,"store",new F({enabled:!0,tier:"medium",basePhase:"idle",phase:"idle"}));d(this,"timers",new Se);d(this,"pulse",null);d(this,"pulseTimer",null);d(this,"disposed",!1);d(this,"doc");this.doc=e}start(){this.apply()}setEnabled(e){this.store.getSnapshot().enabled!==e&&(this.store.set({...this.store.getSnapshot(),enabled:e}),this.apply())}setTier(e){this.store.getSnapshot().tier!==e&&(this.store.set({...this.store.getSnapshot(),tier:e}),this.apply())}setBasePhase(e){this.store.getSnapshot().basePhase!==e&&(e==="running"&&this.pulse==="error"&&this.clearPulseInternal(),this.store.set({...this.store.getSnapshot(),basePhase:e,phase:this.pulse??e}),this.apply())}pulseDone(){this.setPulse("done",en)}pulseError(e=ue){this.setPulse("error",e)}clearPulse(){this.clearPulseInternal(),this.store.set({...this.store.getSnapshot(),phase:this.store.getSnapshot().basePhase}),this.apply()}dispose(){if(this.disposed)return;this.disposed=!0,this.timers.clearAll(),this.pulseTimer=null,this.pulse=null;let e=this.doc?.documentElement;if(e){for(let t of["data-ngp-neon-enabled","data-ngp-neon-tier","data-ngp-neon-state","data-ngp-neon-speed"])e.removeAttribute(t);for(let t of $r)e.style.removeProperty(t)}}setPulse(e,t){this.disposed||(this.pulseTimer&&(this.timers.clearTimeout(this.pulseTimer),this.pulseTimer=null),this.pulse=e,this.store.set({...this.store.getSnapshot(),phase:e}),this.apply(),this.pulseTimer=this.timers.setTimeout(()=>{this.pulseTimer=null,!this.disposed&&(this.pulse=null,this.store.set({...this.store.getSnapshot(),phase:this.store.getSnapshot().basePhase}),this.apply())},t))}clearPulseInternal(){this.pulseTimer&&(this.timers.clearTimeout(this.pulseTimer),this.pulseTimer=null),this.pulse=null}apply(){if(this.disposed)return;let e=this.doc?.documentElement;if(!e)return;let t=this.store.getSnapshot(),r=fe[t.tier]??fe.medium;e.setAttribute("data-ngp-neon-enabled",t.enabled?"on":"off"),e.setAttribute("data-ngp-neon-tier",t.tier),e.setAttribute("data-ngp-neon-state",t.phase);let i=Yr(t.tier);for(let[a,s]of Object.entries(i))e.style.setProperty(a,s);let o=t.enabled?t.phase==="idle"?String(Sn):"1":"0";e.style.setProperty("--dsh-neon-opacity",o),e.setAttribute("data-ngp-neon-speed",`${r.speedSec}`)}};var Rn="\u5207\u6362\u63A8\u7406\u7B49\u7EA7 \xB7 \u4E0B\u4E00\u8F6E\u8BF7\u6C42\u751F\u6548";function In(n){let{runtime:e}=n,t=H(e.bridge.store),r=ne(n.useDocumentPortal),i=n.sessionId??t.activeSessionId??"",o=t.effort,a=o.efforts,s=a.map(T=>T.id),u=`${o.provider??""}/${o.model??""}/${s.join(",")}`,f=o.supported&&!!o.provider&&!!o.model&&a.length>=2,[c,h]=(0,N.useState)(null),[b,x]=(0,N.useState)(null),g=(()=>{if(!f)return 0;let T=a.findIndex(R=>R.id===o.effortId);return T>=0?T:0})(),S=f&&c!==null&&c>=0&&c<a.length?c:g,v=(0,N.useRef)(S);v.current=S;let m=(0,N.useRef)(null),E=(0,N.useRef)(null),I=(0,N.useRef)(()=>{});(0,N.useEffect)(()=>{h(null),m.current=null},[u]),(0,N.useEffect)(()=>{c!==null&&c===g&&h(null)},[c,g]),(0,N.useEffect)(()=>{m.current!==null&&m.current!==o.effortId&&(m.current=null)},[o.effortId]),(0,N.useEffect)(()=>{n.sessionId&&e.setActiveSessionId(n.sessionId)},[e,n.sessionId]);let M=(0,N.useCallback)(T=>{if(!f||!o.provider||!o.model||!i)return;let R=Math.min(a.length-1,Math.max(0,Math.floor(T))),k=a[R];if(!k)return;let V=xe(k.id,s);e.setEffortPreview(V),m.current!==k.id&&R!==g&&(m.current=k.id,e.commitEffort({sessionId:i,provider:o.provider,model:o.model,effortId:k.id,isSubagent:t.isSubagent}))},[f,o.provider,o.model,s,i,e,g,t.isSubagent,a]);I.current=M,(0,N.useEffect)(()=>{if(!f)return;let T=E.current;if(!T||typeof T.addEventListener!="function")return;let R=()=>{let k=Number(T.value);I.current(Number.isFinite(k)?k:v.current)};return T.addEventListener("change",R),()=>{T.removeEventListener("change",R)}},[f,u]);let z=T=>{if(!f)return;let R=Number(T.currentTarget.value),k=Number.isFinite(R)?Math.min(a.length-1,Math.max(0,Math.round(R))):0,V=a[k];V&&(v.current=k,h(k),e.setEffortPreview(xe(V.id,s)))},O=()=>{M(v.current)},j=T=>{if(!f)return;let R=null;if(T.key==="ArrowLeft"||T.key==="ArrowDown"?R=v.current-1:T.key==="ArrowRight"||T.key==="ArrowUp"?R=v.current+1:T.key==="Home"?R=0:T.key==="End"&&(R=a.length-1),R===null)return;T.preventDefault();let k=Math.min(a.length-1,Math.max(0,R));v.current=k,h(k),M(k)},q=T=>{try{let R=T.currentTarget.getBoundingClientRect(),V=Math.max(8,Math.min(R.left,(typeof window<"u"?window.innerWidth:1024)-200-8));x({left:V,top:R.bottom+8})}catch{x({left:12,top:12})}},se=()=>x(null),W=L.createElement(He,{runtime:e,sessionId:n.sessionId??i,useSession:n.useSession,useProjection:n.useProjection,useChat:n.useChat});if(!f){let T=(o.label&&o.label!=="Standard","Standard");return L.createElement(L.Fragment,null,W,L.createElement("span",{className:"ngp-effort-standard","data-testid":"ngp-effort-standard","data-readonly":"true",title:o.supported?"\u5F53\u524D\u6A21\u578B\u4E0D\u652F\u6301\u8C03\u8282\u63A8\u7406\u7B49\u7EA7":"\u5F53\u524D\u6A21\u578B\u672A\u63D0\u4F9B\u63A8\u7406\u7B49\u7EA7\u6863\u4F4D"},L.createElement("span",{"aria-hidden":"true"},"\u26A1"),T))}let Ee=xe(a[S]?.id,s),it=fe[Ee]?.shortLabel??"\u4E2D",We=a[S]?.name??o.label??it,J=a.length-1,ae=J>0?Math.round(S/J*100):0;return L.createElement(L.Fragment,null,W,L.createElement("div",{className:"ngp-effort","data-testid":"ngp-effort-slider","data-tier":Ee,"data-effort":a[S]?.id??"",style:{"--ngp-effort-progress":`${ae}%`}},L.createElement("span",{className:"ngp-effort-label"},L.createElement("i",{"aria-hidden":"true"}),"\u63A8\u7406 \xB7 ",We),L.createElement("div",{className:"ngp-effort-track"},L.createElement("input",{ref:E,type:"range",min:0,max:J,step:1,value:S,"aria-label":"\u63A8\u7406\u7B49\u7EA7","aria-valuetext":`${We}\uFF08\u4E0B\u4E00\u8F6E\u8BF7\u6C42\u751F\u6548\uFF09`,title:Rn,"data-testid":"ngp-effort-range",onInput:z,onPointerUp:O,onKeyDown:j,onPointerEnter:q,onPointerLeave:se,onFocus:q,onBlur:se,onChange:()=>{}}))),r&&b?L.createElement(r,null,L.createElement("div",{className:"ngp-effort-tip","data-testid":"ngp-effort-tooltip",role:"tooltip",style:{left:b.left,top:b.top}},Rn)):null)}var w=ce(Y("react"),1),G=Y("react");function _e(n){let e=2166136261;for(let t=0;t<n.length;t++)e^=n.charCodeAt(t),e=Math.imul(e,16777619)>>>0;return e>>>0}function Hr(n,e){return _e(`${n.toString(36)}:${e}`)}function zr(n){return n.replace(/\s+/g," ").trim().slice(0,16)}function xt(n,e){return(typeof e=="string"?zr(e):"")||Ae[n]||Ae.whale}function De(n,e){let t=xt(n,e),r=_e(`${n}:${t}`),i={};return je.forEach((o,a)=>{let u=40+(Hr(r,o.key)+a*29)%60;i[o.key]=u}),i}function wt(n){let e=Number.isFinite(n)&&n>0?Math.floor(n):0,t=0;for(let u=0;u<Me.length;u++)e>=Me[u].min&&(t=u);let r=Me[t],i=Me[t+1]??null,o=i?i.min:null,a=i?Math.max(1,i.min-r.min):1,s=i?Math.min(1,Math.max(0,(e-r.min)/a)):1;return{title:r.title,level:t+1,current:e,next:o,progress:s}}function kn(n){return wt(n).title}function Z(n,e=Math.random){if(n.length===0)return"";let t=Math.min(n.length-1,Math.max(0,Math.floor(e()*n.length)));return n[t]??n[0]}function Ur(n,e=Math.random){return Z(n.snark>=wn?D.errorSnarkHigh:D.errorSnarkLow,e)}function Cn(n){let e=(n??"").toLowerCase();return e?/(^|[_\-.]:)(bash|shell|pwsh|powershell|terminal|cmd|exec|command|sh|zsh|run)([_\-. ]|$)/.test(e)||/bash|shell|pwsh|powershell|terminal|exec/.test(e)?"shell":/read|cat|grep|glob|search|list|ls|find|view|inspect|query/.test(e)?"read":/edit|write|patch|replace|create|delete|remove|move|rename|apply|modify|insert/.test(e)?"edit":"other":"other"}function Gr(n){switch(n){case"shell":return D.toolShell;case"read":return D.toolRead;case"edit":return D.toolEdit;default:return D.toolOther}}function jr(n){return n?`\u6DF1\u5EA6\u63A8\u6F14\u4E2D (${n})...`:"\u6DF1\u5EA6\u63A8\u6F14\u4E2D..."}function Xe(n){return n.dragging?"dragging":n.patting?"patting":n.simulated&&n.simulated!=="dragging"&&n.simulated!=="patting"&&Tn.includes(n.simulated)?n.simulated:n.error?"error":n.done?"done":n.tool?"tool":n.streaming?"streaming":n.thinking?"thinking":"idle"}function Le(n,e,t){let r=t.random??Math.random;switch(n){case"dragging":return"\u8981\u642C\u53BB\u54EA\u513F\uFF5E";case"patting":return Z(e==="feed"?D.feed:D.pat,r);case"error":return Ur(t.stats,r);case"done":return Z(D.done,r);case"tool":return Gr(t.toolFamily);case"streaming":return"";case"thinking":return jr(t.tierLabel);case"idle":default:return""}}function An(n,e,t){return!Number.isFinite(n)||n<=0?!0:e-n>=t}var Mn=268,_n=430;function Dn(n){let{runtime:e}=n,t=H(e.preferences),r=ne(n.useDocumentPortal),[i,o]=(0,G.useState)(!1),[a,s]=(0,G.useState)({left:12,top:12}),u=(0,G.useRef)(null),f=(0,G.useRef)(null);(0,G.useEffect)(()=>{n.sessionId&&e.setActiveSessionId(n.sessionId)},[e,n.sessionId]);let c=(0,G.useCallback)(()=>{try{let g=u.current?.getBoundingClientRect(),S=typeof window<"u"?window.innerWidth:1024,v=typeof window<"u"?window.innerHeight:768;if(!g){s({left:12,top:12});return}let m=Math.max(8,Math.min(g.right-Mn,S-Mn-8)),E=g.bottom+6,I=E+_n>v?Math.max(8,Math.min(g.top-_n-6,v-120)):E;s({left:m,top:I})}catch{s({left:12,top:12})}},[]);(0,G.useEffect)(()=>{if(!i)return;c();let g=v=>{let m=v.target;m&&u.current?.contains(m)||m&&f.current?.contains(m)||o(!1)},S=v=>{v.key==="Escape"&&o(!1)};return document.addEventListener("pointerdown",g),document.addEventListener("mousedown",g),document.addEventListener("keydown",S),window.addEventListener("resize",c),()=>{document.removeEventListener("pointerdown",g),document.removeEventListener("mousedown",g),document.removeEventListener("keydown",S),window.removeEventListener("resize",c)}},[i,c]);let h=g=>{e.preferences.update({material:g})},b=g=>{e.preferences.update({petSpecies:g})},x=i?w.createElement("div",{ref:f,className:"ngp-panel ngp-header-menu","data-testid":"ngp-header-menu",role:"menu","aria-label":"\u9713\u8679\u73BB\u7483\u5BA0\u7269\u5916\u89C2\u83DC\u5355",style:{left:a.left,top:a.top}},w.createElement("div",{className:"ngp-menu-section"},w.createElement("div",{className:"ngp-menu-label"},"\u73BB\u7483\u6750\u8D28"),w.createElement("div",{className:"ngp-seg"},vn.map(g=>w.createElement("button",{key:g.value,type:"button",className:"ngp-seg-btn","data-testid":`ngp-material-${g.value}`,"aria-pressed":t.material===g.value,title:g.description,onClick:()=>h(g.value)},g.shortLabel)))),w.createElement("div",{className:"ngp-menu-section"},w.createElement("div",{className:"ngp-menu-label"},"\u9713\u8679\u4E0E\u6C1B\u56F4"),w.createElement("div",{className:"ngp-seg"},w.createElement("button",{type:"button",className:"ngp-seg-btn","data-testid":"ngp-toggle-neon","aria-pressed":t.neonEnabled,onClick:()=>e.preferences.update({neonEnabled:!t.neonEnabled})},"\u9713\u8679 ",t.neonEnabled?"\u5F00":"\u5173"),w.createElement("button",{type:"button",className:"ngp-seg-btn","data-testid":"ngp-toggle-aurora","aria-pressed":t.auroraEnabled,onClick:()=>e.preferences.update({auroraEnabled:!t.auroraEnabled})},"\u6781\u5149 ",t.auroraEnabled?"\u5F00":"\u5173"))),w.createElement("div",{className:"ngp-menu-section"},w.createElement("div",{className:"ngp-menu-label"},"\u5BA0\u7269\u7269\u79CD"),w.createElement("div",{className:"ngp-seg"},Ge.map(g=>w.createElement("button",{key:g.value,type:"button",className:"ngp-seg-btn","data-testid":`ngp-species-${g.value}`,"aria-pressed":t.petSpecies===g.value,onClick:()=>b(g.value)},g.label.replace("\u50CF\u7D20",""))))),w.createElement("div",{className:"ngp-menu-section"},w.createElement("div",{className:"ngp-menu-label"},"\u5BA0\u7269\u5916\u89C2"),w.createElement("div",{className:"ngp-seg"},w.createElement("button",{type:"button",className:"ngp-seg-btn","data-testid":"ngp-toggle-shiny","aria-pressed":t.shiny,onClick:()=>e.preferences.update({shiny:!t.shiny})},t.shiny?"\u2728 Shiny \u5DF2\u5F00":"\u2728 Shiny \u5F02\u8272"),w.createElement("button",{type:"button",className:"ngp-seg-btn","data-testid":"ngp-toggle-mute","aria-pressed":t.muteBubbles,onClick:()=>e.preferences.update({muteBubbles:!t.muteBubbles})},t.muteBubbles?"\u{1F507} \u6C14\u6CE1\u5DF2\u9759\u97F3":"\u{1F50A} \u6C14\u6CE1\u9759\u97F3")),w.createElement("div",{style:{fontSize:10.5,opacity:.72,padding:"4px 2px 0"}},kn(t.affinity)," \xB7 \u597D\u611F ",t.affinity," \xB7 \u5C0F\u9C7C\u5E72 ",t.treats)),w.createElement("div",{className:"ngp-menu-section"},w.createElement("button",{type:"button",className:"ngp-menu-action","data-testid":"ngp-reset-placement",onClick:()=>{e.resetPlacement(),o(!1)}},w.createElement("span",null,"\u5F52\u4F4D\u5230\u5BF9\u8BDD\u6846"),w.createElement("span",{"aria-hidden":"true"},"\u2302")),w.createElement("button",{type:"button",className:"ngp-menu-action","data-testid":"ngp-toggle-pet","aria-pressed":!t.petEnabled,onClick:()=>e.preferences.update({petEnabled:!t.petEnabled})},w.createElement("span",null,t.petEnabled?"\u9690\u85CF\u5BA0\u7269":"\u53EC\u5524\u5BA0\u7269"),w.createElement("span",{"aria-hidden":"true"},t.petEnabled?"\u{1F648}":"\u2728")))):null;return w.createElement(w.Fragment,null,w.createElement("button",{ref:u,type:"button",className:"ngp-header-btn","data-testid":"ngp-header-menu-button","aria-haspopup":"menu","aria-expanded":i,title:"\u9713\u8679\u73BB\u7483\u76AE\u80A4\u4E0E\u50CF\u7D20\u5BA0\u7269",onClick:()=>o(g=>!g)},w.createElement("span",{"aria-hidden":"true"},"\u{1F433}"),"\u5916\u89C2"),x?r?w.createElement(r,null,x):x:null)}var p=ce(Y("react"),1),B=Y("react");function _(n,e,t){return!Number.isFinite(n)||t<e?e:Math.min(t,Math.max(e,n))}function Ln(n){let e=n.petWidth??oe,t=n.petHeight??pe,r=Math.max(0,n.viewport.width||0),i=Math.max(0,n.viewport.height||0),o=ft,a=Math.max(o,r-e-o),s=Math.max(o,i-t-o),u=n.placement??X;if(u.mode==="docked"){let x=_(Number.isFinite(u.railRatio)?u.railRatio:ht,ke,Ce),g=n.composerRect;if(g&&g.width>0){let E=g.left+g.width*x,I=_(E,o,a),z=g.top+ln-t;return{x:I,y:z,left:I,top:z,width:e,height:t,right:I+e,bottom:z+t,mode:"docked",usingFallback:!1}}let S=_(24,o,a),v=Math.max(t+o,i-96),m=v-t;return{x:S,y:m,left:S,top:m,width:e,height:t,right:S+e,bottom:v,mode:"docked",usingFallback:!0}}let f=Number.isFinite(u.viewportXRatio)?u.viewportXRatio:.06,c=Number.isFinite(u.viewportYRatio)?u.viewportYRatio:.7,h=_(f*r,o,a),b=_(c*i,o,s);return{x:h,y:b,left:h,top:b,width:e,height:t,right:h+e,bottom:b+t,mode:"floating",usingFallback:!1}}function Nn(n,e,t=on){return Math.hypot(n,e)>=t}function On(n){if(!Number.isFinite(n)||n===0)return 0;let e=_(-n*bn,-yt,yt);return e===0?0:e}function Wn(n){let e=n.petWidth??oe,t=n.petHeight??pe,r=Math.max(1,n.viewport.width||1),i=Math.max(1,n.viewport.height||1),o=n.snapDistance??sn,a=n.horizontalMargin??an,s=n.composerRect,u=n.petX+e/2,f=n.petY+t;if(s&&s.width>0){let c=Math.abs(f-s.top)<=o,h=u>=s.left-a&&u<=s.right+a;if(c&&h)return{placement:{mode:"docked",railRatio:_((u-s.left)/s.width,ke,Ce)},docked:!0}}return{placement:{mode:"floating",viewportXRatio:_(n.petX/r,0,1),viewportYRatio:_(n.petY/i,0,1)},docked:!1}}function Fn(n){let e=n.mainWidth??oe,t=n.mainHeight??pe,r=n.miniWidth??tn,i=n.miniHeight??nn,o=n.gap??rn,a=n.badgeWidth??72,s=n.badgeHeight??26,u=Math.max(0,Math.floor(n.count)),f=Math.max(0,n.viewportWidth||0),c=typeof n.viewportHeight=="number"&&n.viewportHeight>0?n.viewportHeight:null,h=n.mainX>f*dn?"left":"right",b=ft,x=(E,I)=>{let M=c===null?Math.max(b,E):Math.max(b,c-I-b);return _(E,b,M)},g=x(n.mainY+t-i,i),S=[];for(let E=0;E<u;E++){let I=h==="right"?n.mainX+e+o+E*(r+o):n.mainX-o-r-E*(r+o);S.push({x:_(I,b,Math.max(b,f-r-b)),y:g,width:r,height:i})}let v=h==="right"?n.mainX+e+o+u*(r+o):n.mainX-o-u*(r+o)-a,m={x:_(v,b,Math.max(b,f-a-b)),y:x(n.mainY+t-s,s),width:a,height:s,visible:u>0};return{side:h,positions:S,badge:m}}var $n={whale:{B:"#4d6bfe",D:"#3444c7",W:"#eef2ff",E:"#0f172a",P:"#fb7185",C:"#7dd3fc",S:"#ffffff",Y:"#facc15",R:"#ef4444",G:"#4ade80",K:"#1e293b",O:"#fb923c",L:"#38bdf8"},cat:{B:"#fb923c",D:"#c2410c",W:"#fff7ed",E:"#1f2937",P:"#fb7185",C:"#7dd3fc",S:"#ffffff",Y:"#facc15",R:"#ef4444",G:"#4ade80",K:"#1e293b",O:"#f97316",L:"#38bdf8"},otter:{B:"#a16207",D:"#713f12",W:"#fef3c7",E:"#1f2937",P:"#fb7185",C:"#7dd3fc",S:"#ffffff",Y:"#facc15",R:"#ef4444",G:"#4ade80",K:"#1e293b",O:"#f59e0b",L:"#38bdf8"}},Yn={whale:{B:"#fde047",D:"#d97706",W:"#fffbeb",C:"#67e8f9",E:"#78350f",P:"#fb7185"},cat:{B:"#c4b5fd",D:"#7c3aed",W:"#f5f3ff",C:"#a5f3fc",E:"#312e81",P:"#f472b6"},otter:{B:"#5eead4",D:"#0f766e",W:"#ecfeff",C:"#bae6fd",E:"#134e4a",P:"#fb7185"}},Hn={whale:[["............","....C..C....","...C.CC.C...","....C..C....","...BBBBBB...","..BWWBBBBB..",".BBWEBBBBBB.",".BBBBBBBBBB.",".BBBBBBBBBB.","..BBBBBBBB..","...DDDDDD...","............"],["............",".....C..C...","....C.CC.C..",".....C..C...","...BBBBBB...","..BWWBBBBB..",".BBWEBBBBBB.",".BBBBBBBBBB.",".BBBBBBBBBB.","..BBBBBBBB..","...DDDDDD...","............"]],cat:[["............",".BB......BB.",".BBB....BBB.",".BBBBBBBBBB.",".BWBWBBWBWB.",".BBEBBBBEBB.",".BBBBPPBBBB.","..BBBBBBBB..","..BWWWWWWB..","..BWWWWWWB..","..DD....DD..",".....DD....."],["............",".BB......BB.",".BBB....BBB.",".BBBBBBBBBB.",".BWBWBBWBWB.",".BBEBBBBEBB.",".BBBBPPBBBB.","..BBBBBBBB..","..BWWWWWWB.D","..BWWWWWWDBD","..DD....DD.D",".....DD....."]],otter:[["............","..BB....BB..",".BBBB..BBBB.",".BBBBBBBBBB.",".BWBBBBBBWB.",".BBEBBBBEBB.",".BBBBPPBBBB.","..BBBBBBBB..",".BWWWWWWWWB.",".BWWWWWWWWB.","..DDDDDDDD..","...DD..DD..."],["............","..BB....BB..",".BBBB..BBBB.",".BBBBBBBBBB.",".BWBBBBBBWB.",".BBEBBBBEBB.",".BBBBPPBBBB.","..BBBBBBBB..",".BWWWWWWWWB.",".BWWWWWWWWB.","..DDDDDDDD..","...DD..DD..."]]};function zn(n){let e=[];for(let t=0;t<12;t++){let r=(n[t]??"").padEnd(12,".").slice(0,12);e.push(r.split(""))}return e}function Un(n){return n.map(e=>e.join(""))}function A(n,e,t,r){for(let i=0;i<e.length;i++){let o=e[i]??"";for(let a=0;a<o.length;a++){let s=o[a]??".";if(s===".")continue;let u=t+a,f=r+i;u<0||f<0||u>=12||f>=12||(n[f][u]=s)}}}function Ke(n,e,t){for(let r of n)for(let i=0;i<r.length;i++)r[i]===e&&(r[i]=t)}var Vr=[".Y.Y.","YYYYY","YYYYY"],Xr=["..CCCCCCCC..",".C........C."],Kr=["KKKKKKKK","KSKSKSKS"],qr=["KKKKKKKK","SKSKSKSK"],Qr=["..YY","YYYY","..YY"],Tt=["G.G",".Y.","G.G"],Zr=[".C","C.",".C"],Jr={scout:["LLL","L.L","LLL"],builder:["..L",".L.","L.L"],reviewer:["L.L","LLL",".L."],researcher:[".L.","LLL",".L."],planner:["L.L","LLL","L.L"],worker:["LLL","L.L","..."]};function ei(n,e={}){let t={...$n[n]??$n.whale};return e.shiny&&Object.assign(t,Yn[n]??Yn.whale),e.roleColor&&(t.L=e.roleColor),t}function Ne(n,e,t=0,r={}){let i=Hn[n]??Hn.whale,o=zn(i[t===1?1:0]);switch(e){case"idle":t===1&&Ke(o,"E","D");break;case"thinking":{A(o,t===0?[".C","CC"]:["C.","CC"],8,0),A(o,t===0?[".C.","C.."]:["C..",".C."],9,2);break}case"tool":A(o,t===0?Kr:qr,2,10),A(o,["SS","SS"],9,2);break;case"streaming":A(o,t===0?["..CC..",".C..C."]:[".C..C.","..CC.."],3,0);break;case"done":Ke(o,"E","P"),A(o,Tt,0,0),A(o,Tt,9,1),A(o,t===0?["Y"]:["G"],7,1);break;case"error":Ke(o,"E","R"),A(o,t===0?Zr:[".C","C.",".."],10,1),A(o,["R","R"].slice(t===0?0:1),4,0);break;case"dragging":t===0?(A(o,["BB","BB"],0,3),A(o,["BB","BB"],10,3)):(A(o,["BB","BB"],0,4),A(o,["BB","BB"],10,4));break;case"patting":Ke(o,"E","P"),A(o,Tt,0,1),A(o,["G"],10,0);break;default:break}return r.crown&&A(o,Vr,4,0),r.headset&&A(o,Xr,0,2),r.roleBadge&&A(o,Jr[r.roleBadge],9,0),{width:12,height:12,rows:Un(o),palette:ei(n,r)}}function Gn(n,e=0,t={}){let r=Ne(n,"patting",e,t),i=zn(r.rows);return A(i,Qr,8,7),{...r,rows:Un(i)}}function jn(n){let e=[];for(let t=0;t<n.height;t++){let r=n.rows[t]??"",i=0;for(;i<n.width;){let o=r[i]??".";if(o==="."||!n.palette[o]){i+=1;continue}let a=1;for(;i+a<n.width&&r[i+a]===o;)a+=1;e.push({x:i,y:t,width:a,height:1,color:n.palette[o]}),i+=a}}return e}var Vn=["whale","cat","otter"];function Et(n){let e=_e(n||"subagent")%Vn.length;return Vn[e]??"whale"}var ti=[{badge:"scout",pattern:/scout|explore|search|侦察|探索|搜索/i},{badge:"builder",pattern:/build|code|dev|implement|构建|开发|实现/i},{badge:"reviewer",pattern:/review|test|audit|审查|评审|测试/i},{badge:"researcher",pattern:/research|analy|investigat|调研|分析|研究/i},{badge:"planner",pattern:/plan|architect|design|规划|计划|设计/i},{badge:"worker",pattern:/worker|team|协作|执行/i}];function ni(n,e,t){let r=`${n??""} ${e??""}`;for(let{badge:o,pattern:a}of ti)if(a.test(r))return o;let i=["scout","builder","reviewer","researcher","planner","worker"];return i[_e(t||"worker")%i.length]??"worker"}function ri(n){return xn[n]?.color??"#38bdf8"}var Xn={scout:"\u{1F50D}",builder:"\u{1F527}",reviewer:"\u{1F9D0}",researcher:"\u{1F52C}",planner:"\u{1F5D2}\uFE0F",worker:"\u2699\uFE0F"};function Kn(n,e,t){return`dsh-resource://subagentchat/session/${encodeURIComponent(n)}?parent=${encodeURIComponent(e)}&mode=${encodeURIComponent(t)}`}var ii={entries:[],visible:[],hidden:[],overflowCount:0,total:0,teamEnabled:!1,overflowBadgeText:""},qe=class{constructor(e={}){d(this,"store",new F(ii));d(this,"entries",[]);d(this,"teamEnabled",!1);d(this,"timer",null);d(this,"disposed",!1);d(this,"now");d(this,"celebrateMs");d(this,"exitMs");d(this,"maxVisible");d(this,"setTimer");d(this,"clearTimer");d(this,"subscribe",e=>this.store.subscribe(e));this.now=e.now??(()=>Date.now()),this.celebrateMs=e.celebrateMs??Zt,this.exitMs=e.exitMs??Jt,this.maxVisible=e.maxVisible??Qt,this.setTimer=e.setTimer??((t,r)=>setTimeout(t,r)),this.clearTimer=e.clearTimer??(t=>clearTimeout(t))}getSnapshot(){return this.store.getSnapshot()}sync(e,t={}){if(this.disposed)return this.getSnapshot();let r=this.now(),i=!1;typeof t.teamEnabled=="boolean"&&this.teamEnabled!==t.teamEnabled&&(this.teamEnabled=t.teamEnabled,i=!0);let o=new Map(this.entries.map(s=>[s.id,s])),a=new Set;for(let s of e){if(!s||typeof s.id!="string")continue;a.add(s.id);let u=ni(s.role,s.name,s.id),f=ri(u),c=o.get(s.id);if(!c){let S=s.status==="error"||s.status==="attention",v={...s,speciesVariant:s.speciesVariant||Et(s.id),phase:S?"attention":"active",roleBadge:u,roleColor:f,enteredAt:r,phaseChangedAt:r,celebrating:!1};this.entries.push(v),i=!0;continue}let b=c.phase,x=c.phaseChangedAt,g=c.celebrating;s.status==="done"?c.phase!=="celebrating"&&c.phase!=="exiting"&&(b="celebrating",x=r,g=!0):s.status==="error"||s.status==="attention"?(c.phase!=="celebrating"&&c.phase!=="exiting"&&c.phase!=="attention"&&(b="attention",x=r),g=!1):(c.phase==="celebrating"||c.phase==="attention"||c.phase==="exiting")&&(b="active",x=r,g=!1),(c.name!==s.name||c.label!==s.label||c.role!==s.role||c.mode!==s.mode||c.status!==s.status||c.taskSubject!==s.taskSubject||c.parentId!==s.parentId||c.phase!==b||c.phaseChangedAt!==x||c.celebrating!==g||c.roleBadge!==u||c.roleColor!==f)&&(c.name=s.name,c.label=s.label,c.role=s.role,c.mode=s.mode,c.status=s.status,c.taskSubject=s.taskSubject,c.parentId=s.parentId,c.phase=b,c.phaseChangedAt=x,c.celebrating=g,c.roleBadge=u,c.roleColor=f,i=!0)}for(let s of this.entries)a.has(s.id)||s.phase!=="exiting"&&(s.phase="exiting",s.phaseChangedAt=r,s.celebrating=!1,i=!0);return this.pruneExpired(r)&&(i=!0),this.schedule(r),i&&this.publish(),this.getSnapshot()}tick(e){if(this.disposed)return this.getSnapshot();let t=e??this.now(),r=this.pruneExpired(t);return this.schedule(t),r&&this.publish(),this.getSnapshot()}dispose(){if(!this.disposed){if(this.disposed=!0,this.timer!==null){try{this.clearTimer(this.timer)}catch{}this.timer=null}this.entries=[]}}pruneExpired(e){let t=this.entries.length;return this.entries=this.entries.filter(r=>r.phase==="celebrating"?e-r.phaseChangedAt<this.celebrateMs:r.phase==="exiting"?e-r.phaseChangedAt<this.exitMs:!0),this.entries.length!==t}computeNextDeadline(){let e=null;for(let t of this.entries){let r=null;t.phase==="celebrating"?r=t.phaseChangedAt+this.celebrateMs:t.phase==="exiting"&&(r=t.phaseChangedAt+this.exitMs),r!==null&&(e===null||r<e)&&(e=r)}return e}schedule(e){if(this.timer!==null&&(this.clearTimer(this.timer),this.timer=null),this.disposed)return;let t=this.computeNextDeadline();if(t===null)return;let r=Math.max(0,t-e);this.timer=this.setTimer(()=>{if(this.timer=null,this.disposed)return;let i=this.now(),o=this.pruneExpired(i);this.schedule(i),o&&this.publish()},r)}publish(){let e=this.entries.slice(),t=e.slice(0,this.maxVisible),r=e.slice(this.maxVisible),i=r.length;this.store.set({entries:e,visible:t,hidden:r,overflowCount:i,total:e.length,teamEnabled:this.teamEnabled,overflowBadgeText:i>0?`+${i} \u5C0F\u961F`:""})}};function Pt({sprite:n}){let e=(0,B.useMemo)(()=>jn(n),[n]);return p.createElement("svg",{viewBox:`0 0 ${n.width} ${n.height}`,width:"100%",height:"100%","aria-hidden":"true",shapeRendering:"crispEdges",preserveAspectRatio:"xMidYMid meet",focusable:"false"},e.map((t,r)=>p.createElement("rect",{key:r,x:t.x,y:t.y,width:t.width,height:t.height,fill:t.color})))}function qn(n){let{runtime:e}=n,t=H(e.preferences),r=H(e.bridge.store),i=H(e.neon.store),o=H(e.interaction),a=H(e.squad.store),s=H(e.composer.store),u=ne(n.useDocumentPortal),f=Ut(),[c,h]=(0,B.useState)(null),b=(0,B.useRef)(null);b.current=c;let x=(0,B.useRef)(null),[g,S]=(0,B.useState)(!1),v=(0,B.useRef)(!1),m=(0,B.useRef)(null),[E,I]=(0,B.useState)(!0),[M,z]=(0,B.useState)(t.nickname),[O,j]=(0,B.useState)(!1),q=(0,B.useRef)(null),se=(0,B.useRef)(null),[W,Ee]=(0,B.useState)(0),[it,We]=(0,B.useState)(0);(0,B.useEffect)(()=>{if(typeof window>"u")return;let l=()=>Ee(y=>y+1);return window.addEventListener("resize",l),()=>window.removeEventListener("resize",l)},[]),(0,B.useEffect)(()=>{g&&z(t.nickname)},[g,t.nickname]),(0,B.useEffect)(()=>()=>{m.current&&(clearTimeout(m.current),m.current=null)},[]);let J=(0,B.useMemo)(()=>e.getViewport(),[e,W,s]),ae=J.width,T=J.height,R=Date.now(),k=c!==null,V=o.patKind!==null&&o.patUntil>R,U=k?"dragging":Xe({patting:V,simulated:o.simulatedState,error:o.errorUntil>R,done:o.doneUntil>R,tool:r.toolActive,streaming:r.streaming,thinking:r.thinking}),Fe=Ln({placement:t.petPlacement,composerRect:s,viewport:J}),ge=c?c.x:Fe.x,ee=c?c.y:Fe.y,Dt=En[U]??400;(0,B.useEffect)(()=>{if(f||!t.petEnabled)return;let l=setInterval(()=>{We(y=>(y+1)%2)},Dt);return()=>clearInterval(l)},[U,Dt,f,t.petEnabled]);let ot=f?0:it%2,Lt=(0,B.useMemo)(()=>De(t.petSpecies,t.nickname),[t.petSpecies,t.nickname]),lr=xt(t.petSpecies,t.nickname),Pe=wt(t.affinity),dr=i.tier==="minimal"?"\u6781\u7B80":r.effort.label??i.tier,cr=e.getToolFamily(),st=o.bubble&&o.bubble.until>R?o.bubble:null,he="",$e=U;!t.muteBubbles&&t.petEnabled&&(U==="streaming"?he="":k?(he="\u8981\u642C\u53BB\u54EA\u513F\uFF5E",$e="dragging"):st?(he=st.text,$e=st.state):(U==="thinking"||U==="tool")&&(he=Le(U,o.patKind,{stats:Lt,tierLabel:dr,toolFamily:cr,random:()=>.36}),$e=U));let Be=()=>{m.current&&(clearTimeout(m.current),m.current=null)},at=(l=!1)=>{l&&(v.current=!0),Be(),S(!0)},Ye=()=>{v.current||(Be(),m.current=setTimeout(()=>{m.current=null,v.current||S(!1)},220))},lt=()=>{v.current=!1,Be(),S(!1)},ur=l=>{if(typeof l.button=="number"&&l.button!==0)return;typeof l.preventDefault=="function"&&l.preventDefault();try{l.currentTarget.setPointerCapture?.(l.pointerId??1)}catch{}let y=typeof l.clientX=="number"?l.clientX:0,P=typeof l.clientY=="number"?l.clientY:0;x.current={pointerId:l.pointerId??1,startX:y,startY:P,startPetX:ge,startPetY:ee,dragging:!1,lastX:y,lastTime:Date.now()}},pr=l=>{let y=x.current;if(!y)return;let P=typeof l.clientX=="number"?l.clientX:0,$=typeof l.clientY=="number"?l.clientY:0,be=P-y.startX,te=$-y.startY,de=Date.now(),dt=Math.max(1,de-y.lastTime),ct=(P-y.lastX)/dt*16;if(y.lastX=P,y.lastTime=de,!y.dragging&&Nn(be,te)&&(y.dragging=!0,lt(),e.clearBubble()),y.dragging){let ut={x:y.startPetX+be,y:y.startPetY+te,tilt:On(ct)};h(ut)}},Nt=(l,y)=>{let P=x.current;if(x.current=null,!P)return;try{l.currentTarget.releasePointerCapture?.(P.pointerId)}catch{}if(!P.dragging){y||e.pat();return}if(y){h(null);return}let $=b.current,be=$?$.x:P.startPetX+((typeof l.clientX=="number"?l.clientX:P.startX)-P.startX),te=$?$.y:P.startPetY+((typeof l.clientY=="number"?l.clientY:P.startY)-P.startY),de=Wn({petX:be,petY:te,composerRect:s,viewport:J});e.preferences.update({petPlacement:de.placement}),h(null),de.docked?e.pulseLanding():e.showBubble("\u81EA\u7531\u60AC\u6D6E\u4E2D\uFF5E\u53CC\u51FB\u6216\u70B9\u300C\u5F52\u4F4D\u300D\u8D34\u56DE\u5BF9\u8BDD\u6846","idle",2600)},fr=l=>Nt(l,!1),gr=l=>Nt(l,!0),hr=l=>{(l.key==="Enter"||l.key===" ")&&(l.preventDefault(),e.pat())},mr=l=>{l.altKey&&(l.preventDefault(),e.resetPlacement())},br=l=>{l.preventDefault(),!k&&at(!0)};(0,B.useEffect)(()=>{O&&a.overflowCount===0&&j(!1)},[O,a.overflowCount]),(0,B.useEffect)(()=>{t.petEnabled||(S(!1),v.current=!1,j(!1),x.current=null,h(null))},[t.petEnabled]),(0,B.useEffect)(()=>{if(!O)return;let l=P=>{let $=P.target;$&&se.current?.contains($)||$&&q.current?.contains($)||j(!1)},y=P=>{P.key==="Escape"&&j(!1)};return document.addEventListener("pointerdown",l),document.addEventListener("mousedown",l),document.addEventListener("keydown",y),()=>{document.removeEventListener("pointerdown",l),document.removeEventListener("mousedown",l),document.removeEventListener("keydown",y)}},[O]);let me=a.teamEnabled,vr=V&&o.patKind==="feed"?Gn(t.petSpecies,ot,{shiny:t.shiny,crown:me,headset:me}):Ne(t.petSpecies,U,ot,{shiny:t.shiny,crown:me,headset:me}),yr={left:`${_(ge+oe/2-110,8,Math.max(8,ae-228))}px`,top:`${Math.max(8,ee-44)}px`},Sr=V?Array.from({length:o.patKind==="feed"?2:hn},(l,y)=>({key:`${o.patBurstId}-${y}`,kind:o.patKind==="feed"?"fish":"heart",left:ge+oe/2+(y-(o.patKind==="feed"?.5:1))*16,top:ee+4+y%2*8,drift:(y%2===0?-1:1)*(8+y*5)})):[],le=Fn({mainX:ge,mainY:ee,count:a.visible.length,viewportWidth:ae,viewportHeight:T}),xr=_(ge+oe+10,8,Math.max(8,ae-280)),Ot=T-(ee+pe)<360,wr=Ot?Math.max(8,ee-348):Math.min(Math.max(8,T-368),ee+pe+8),Tr=_(le.badge.x-110,8,Math.max(8,ae-232)),Er=_(Math.max(8,le.badge.y-40-Math.max(1,a.entries.length)*40),8,Math.max(8,T-280)),Wt=l=>u?p.createElement(u,null,l):l,Ft=t.neonEnabled&&s&&s.width>0?p.createElement("div",{className:"ngp-neon-frame","data-testid":"ngp-neon-frame","aria-hidden":"true",style:{left:`${s.left-4}px`,top:`${s.top-4}px`,width:`${s.width+8}px`,height:`${s.height+8}px`}}):null,Pr=k&&s&&s.width>0?p.createElement("div",{className:"ngp-snap-zone","data-testid":"ngp-snap-zone",style:{left:`${s.left-6}px`,top:`${s.top-16}px`,width:`${s.width+12}px`,height:"44px"}},"\u677E\u624B\u5438\u9644\u5230\u8F93\u5165\u6846\u4E0A\u6CBF"):null;if(!t.petEnabled)return p.createElement("div",{className:"ngp-stage","data-testid":"ngp-stage","data-pet-hidden":"true"},Ft);let $t=l=>{l.mode!=="external"&&e.openSubagentChat(l)},Yt=O?p.createElement("div",{ref:q,className:"ngp-panel ngp-overflow-list","data-testid":"ngp-overflow-list",role:"menu","aria-label":"\u5B50\u4EE3\u7406\u5C0F\u961F\u6210\u5458",style:{left:`${Tr}px`,top:`${Er}px`}},p.createElement("div",{className:"ngp-overflow-title"},"\u5C0F\u961F\u6210\u5458\uFF08",a.total,"\uFF09"),a.entries.map(l=>p.createElement("button",{key:l.id,type:"button",className:"ngp-overflow-item","data-testid":"ngp-overflow-item","data-child-id":l.id,"data-phase":l.phase,style:{"--ngp-role-color":l.roleColor},disabled:l.mode==="external",onClick:()=>{j(!1),$t(l)}},p.createElement("span",{className:"ngp-role-dot","aria-hidden":"true"}),p.createElement("span",{className:"ngp-overflow-item-text"},p.createElement("span",{className:"ngp-overflow-item-name"},"@",l.name,l.taskSubject?` \xB7 ${l.taskSubject}`:""),p.createElement("span",{className:"ngp-overflow-item-task"},l.mode==="external"?"\u5916\u90E8\u4EFB\u52A1":l.phase==="celebrating"?"\u4EA4\u5377\u5E86\u795D\u4E2D":l.phase==="attention"?"\u9700\u8981\u5173\u6CE8":"\u534F\u4F5C\u4E2D"))))):null,Br=Yt?Wt(Yt):null,Ht=g&&!k?p.createElement("div",{className:"ngp-panel ngp-buddy-card","data-testid":"ngp-buddy-card","data-placement":Ot?"above":"below",role:"dialog","aria-label":"Buddy \u5C5E\u6027\u5361",style:{left:`${xr}px`,top:`${wr}px`},onPointerEnter:Be,onPointerLeave:Ye,onMouseEnter:Be,onMouseLeave:Ye,onContextMenu:l=>l.preventDefault()},p.createElement("div",{className:"ngp-buddy-head"},p.createElement("div",{className:"ngp-buddy-avatar"},p.createElement(Pt,{sprite:Ne(t.petSpecies,"idle",0,{shiny:t.shiny,crown:me})})),p.createElement("div",{className:"ngp-buddy-ident"},p.createElement("div",{className:"ngp-buddy-name-row"},p.createElement("input",{className:"ngp-nickname-input","data-testid":"ngp-nickname-input","aria-label":"\u5BA0\u7269\u6635\u79F0",value:M,placeholder:Ae[t.petSpecies],maxLength:16,onChange:l=>{let y=l.target.value;z(y),e.preferences.update({nickname:y.slice(0,16)})}}),p.createElement("button",{type:"button",className:"ngp-chip","data-testid":"ngp-card-shiny","aria-pressed":t.shiny,title:"\u5207\u6362 Shiny \u5F02\u8272",onClick:()=>e.preferences.update({shiny:!t.shiny})},"\u2728 Shiny")),p.createElement("div",{className:"ngp-buddy-meta"},p.createElement("span",null,yn[t.petSpecies]),p.createElement("span",null,"\xB7"),p.createElement("span",{"data-testid":"ngp-card-affinity"},"\u597D\u611F ",t.affinity," \xB7 ",Pe.title),p.createElement("span",null,"\xB7"),p.createElement("span",{"data-testid":"ngp-card-treats"},"\u5C0F\u9C7C\u5E72 ",t.treats)))),p.createElement("div",{className:"ngp-buddy-affinity"},p.createElement("span",null,"Lv.",Pe.level," ",Pe.title),p.createElement("strong",null,Pe.next===null?"MAX":`\u4E0B\u4E00\u7EA7 ${Pe.next}`)),p.createElement("button",{type:"button",className:"ngp-buddy-toggle-stats","data-testid":"ngp-stats-toggle","aria-expanded":E,onClick:()=>I(l=>!l)},p.createElement("span",null,"\u5C5E\u6027\u5361 (Buddy Card)"),p.createElement("span",{"aria-hidden":"true"},E?"\u25BE":"\u25B8")),E?p.createElement("div",{className:"ngp-stats","data-testid":"ngp-buddy-stats"},je.map(l=>{let y=Lt[l.key];return p.createElement("div",{className:"ngp-stat-row","data-stat":l.key,key:l.key},p.createElement("span",{className:"ngp-stat-label"},l.en,p.createElement("em",null,l.zh)),p.createElement("span",{className:"ngp-stat-value","data-testid":`ngp-stat-${l.key}`},y),p.createElement("span",{className:"ngp-stat-bar","aria-hidden":"true"},p.createElement("span",{style:{width:`${y}%`}})))})):null,p.createElement("div",{className:"ngp-buddy-actions"},p.createElement("button",{type:"button",className:"ngp-btn","data-primary":"true","data-testid":"ngp-feed-button",title:"\u6295\u5582\u5C0F\u9C7C\u5E72\uFF1A\u597D\u611F +5",onClick:()=>e.feed()},"\u{1F41F} \u6295\u5582 (",t.treats,")"),p.createElement("button",{type:"button",className:"ngp-btn","data-testid":"ngp-species-cycle",title:"\u5207\u6362\u5BA0\u7269\u7269\u79CD",onClick:()=>{let l=Ge.map(P=>P.value),y=l[(l.indexOf(t.petSpecies)+1)%l.length];e.preferences.update({petSpecies:y})}},"\u6362\u5BA0"),p.createElement("button",{type:"button",className:"ngp-btn","data-testid":"ngp-mute-button","aria-pressed":t.muteBubbles,onClick:()=>e.preferences.update({muteBubbles:!t.muteBubbles})},t.muteBubbles?"\u{1F507} \u5DF2\u9759\u97F3":"\u{1F50A} \u9759\u97F3"),p.createElement("button",{type:"button",className:"ngp-btn","data-testid":"ngp-reset-button",onClick:()=>{e.resetPlacement(),lt()}},"\u2302 \u5F52\u4F4D"),p.createElement("button",{type:"button",className:"ngp-btn","data-testid":"ngp-hide-button",onClick:()=>{lt(),e.preferences.update({petEnabled:!1})}},"\u{1F648} \u9690\u85CF"))):null,Rr=Ht?Wt(Ht):null,Ir=o.landingUntil>R;return p.createElement(p.Fragment,null,p.createElement("div",{className:"ngp-stage","data-testid":"ngp-stage","data-ngp-state":U,"data-side":le.side},Ft,Pr,Sr.map(l=>p.createElement("span",{key:l.key,className:"ngp-particle","data-testid":"ngp-particle","data-kind":l.kind,"aria-hidden":"true",style:{left:`${l.left}px`,top:`${l.top}px`,"--ngp-drift":`${l.drift}px`}},l.kind==="fish"?"\u{1F41F}":"\u{1F497}")),he?p.createElement("div",{className:"ngp-bubble","data-testid":"ngp-bubble","data-ngp-state":$e,role:"status",style:yr},he):null,p.createElement("button",{type:"button",className:"ngp-pet","data-testid":"ngp-main-pet","data-ngp-state":U,"data-ngp-species":t.petSpecies,"data-shiny":t.shiny?"true":"false","data-dragging":k?"true":"false","data-mode":Fe.mode,"data-fallback":Fe.usingFallback?"true":"false","data-landing":Ir?"true":"false","data-team-crown":me?"true":"false","aria-label":`\u50CF\u7D20\u5BA0\u7269 ${lr}\uFF08${U}\uFF09`,style:{left:`${ge}px`,top:`${ee}px`,transform:c&&c.tilt!==0?`rotate(${c.tilt.toFixed(2)}deg)`:void 0},onPointerDown:ur,onPointerMove:pr,onPointerUp:fr,onPointerCancel:gr,onDoubleClick:mr,onContextMenu:br,onPointerEnter:()=>at(!1),onPointerLeave:Ye,onMouseEnter:()=>at(!1),onMouseLeave:Ye,onKeyDown:hr},p.createElement("span",{className:"ngp-pet-sprite","data-testid":"ngp-pet-sprite"},p.createElement(Pt,{sprite:vr}))),a.visible.map((l,y)=>{let P=le.positions[y];if(!P)return null;let $=l.phase==="celebrating"?"done":l.phase==="attention"?"error":l.status==="running"?"streaming":"idle",be=Ne(l.speciesVariant,$,ot,{shiny:t.shiny,roleBadge:l.roleBadge,roleColor:l.roleColor}),te="";if(!t.muteBubbles){let dt=`@${l.name}`,ct=a.teamEnabled?l.taskSubject?` \xB7 ${l.taskSubject}`:" \xB7 \u5F85\u547D":"",ut=l.phase==="celebrating"?" \u2726\u4EA4\u5377":l.phase==="attention"?" !":"";te=`${dt}${ct}${ut}`}let de=_(P.x+P.width/2-60,8,Math.max(8,ae-136));return p.createElement(p.Fragment,{key:l.id},p.createElement("button",{type:"button",className:"ngp-mini","data-testid":"ngp-mini-pet","data-child-id":l.id,"data-phase":l.phase,"data-role":l.roleBadge,"data-mode":l.mode,"data-external":l.mode==="external"?"true":"false",style:{left:`${P.x}px`,top:`${P.y}px`,width:`${P.width}px`,height:`${P.height}px`,"--ngp-role-color":l.roleColor},"aria-label":`\u5B50\u5BA0\u7269 @${l.name}${l.phase==="celebrating"?"\uFF08\u4EA4\u5377\u5E86\u795D\u4E2D\uFF09":""}`,title:l.taskSubject?`@${l.name} \xB7 ${l.taskSubject}`:`@${l.name}`,onClick:()=>$t(l)},p.createElement("span",{className:"ngp-mini-sprite"},p.createElement(Pt,{sprite:be})),p.createElement("span",{className:"ngp-mini-prop","aria-hidden":"true"},Xn[l.roleBadge])),te&&l.phase!=="exiting"?p.createElement("span",{className:"ngp-mini-bubble","data-testid":"ngp-mini-bubble","data-child-id":l.id,style:{left:`${de}px`,top:`${Math.max(8,P.y-22)}px`}},te):null)}),a.overflowCount>0&&le.badge.visible?p.createElement("button",{ref:se,type:"button",className:"ngp-squad-badge","data-testid":"ngp-overflow-badge",style:{left:`${le.badge.x}px`,top:`${le.badge.y}px`},"aria-expanded":O,"aria-label":`\u5C55\u5F00\u5176\u4F59 ${a.overflowCount} \u4E2A\u5B50\u4EE3\u7406`,onClick:()=>j(l=>!l)},a.overflowBadgeText):null),Rr,Br)}var oi=`url("data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.62'/%3E%3C/svg%3E")`,Bt={base:"rgba(244, 247, 252, 0.72)",layer1:"rgba(255, 255, 255, 0.64)",layer2:"rgba(248, 250, 253, 0.60)",layer3:"rgba(241, 245, 251, 0.58)",overlay:"rgba(255, 255, 255, 0.86)",card:"rgba(255, 255, 255, 0.68)",border1:"rgba(148, 163, 184, 0.20)",border2:"rgba(100, 116, 139, 0.26)",sidebar:"rgba(238, 243, 250, 0.74)",sidebarGlass:"rgba(255, 255, 255, 0.58)",menu:"rgba(255, 255, 255, 0.84)",input:"rgba(255, 255, 255, 0.70)",bubble:"rgba(59, 130, 246, 0.10)",selector:"rgba(255, 255, 255, 0.74)",tip:"rgba(30, 41, 59, 0.86)",blur:"22px",saturate:"150%",grainOpacity:"0.10",composerShadow:"0 18px 50px rgba(30, 64, 175, 0.16), 0 2px 10px rgba(15, 23, 42, 0.08)"},Rt={base:"rgba(10, 14, 26, 0.76)",layer1:"rgba(20, 26, 42, 0.66)",layer2:"rgba(27, 34, 54, 0.62)",layer3:"rgba(34, 42, 64, 0.58)",overlay:"rgba(18, 24, 40, 0.90)",card:"rgba(22, 28, 46, 0.68)",border1:"rgba(148, 163, 184, 0.14)",border2:"rgba(148, 163, 184, 0.24)",sidebar:"rgba(12, 17, 30, 0.78)",sidebarGlass:"rgba(22, 29, 48, 0.64)",menu:"rgba(19, 25, 43, 0.88)",input:"rgba(18, 24, 42, 0.72)",bubble:"rgba(96, 165, 250, 0.16)",selector:"rgba(26, 33, 54, 0.76)",tip:"rgba(226, 232, 240, 0.92)",blur:"24px",saturate:"160%",grainOpacity:"0.14",composerShadow:"0 22px 60px rgba(2, 6, 23, 0.55), 0 0 0 1px rgba(148, 163, 184, 0.08)"},si={...Bt,base:"rgba(240, 246, 255, 0.46)",layer1:"rgba(255, 255, 255, 0.40)",layer2:"rgba(248, 251, 255, 0.36)",layer3:"rgba(238, 245, 255, 0.34)",overlay:"rgba(255, 255, 255, 0.72)",card:"rgba(255, 255, 255, 0.42)",border1:"rgba(148, 163, 184, 0.18)",border2:"rgba(125, 211, 252, 0.45)",sidebar:"rgba(236, 244, 255, 0.48)",sidebarGlass:"rgba(255, 255, 255, 0.36)",menu:"rgba(255, 255, 255, 0.72)",input:"rgba(255, 255, 255, 0.46)",selector:"rgba(255, 255, 255, 0.52)",blur:"30px",saturate:"190%",grainOpacity:"0.06",composerShadow:"0 22px 60px rgba(56, 189, 248, 0.20), inset 0 1px 0 rgba(255, 255, 255, 0.65)"},ai={...Rt,base:"rgba(8, 12, 24, 0.44)",layer1:"rgba(18, 25, 44, 0.44)",layer2:"rgba(26, 34, 58, 0.42)",layer3:"rgba(34, 44, 70, 0.40)",overlay:"rgba(16, 22, 40, 0.74)",card:"rgba(20, 27, 48, 0.46)",border1:"rgba(148, 163, 184, 0.16)",border2:"rgba(129, 140, 248, 0.42)",sidebar:"rgba(10, 15, 30, 0.50)",sidebarGlass:"rgba(22, 30, 52, 0.42)",menu:"rgba(18, 25, 44, 0.76)",input:"rgba(17, 24, 44, 0.48)",selector:"rgba(24, 32, 56, 0.54)",blur:"34px",saturate:"200%",grainOpacity:"0.08",composerShadow:"0 26px 70px rgba(2, 6, 23, 0.6), 0 0 34px rgba(99, 102, 241, 0.22)"},li={...Bt,base:"#ffffff",layer1:"#ffffff",layer2:"#f8fafc",layer3:"#f1f5f9",overlay:"#ffffff",card:"#ffffff",border1:"#e2e8f0",border2:"#cbd5e1",sidebar:"#f1f5f9",sidebarGlass:"#f8fafc",menu:"#ffffff",input:"#ffffff",bubble:"#eff6ff",selector:"#ffffff",tip:"#1e293b",blur:"0px",saturate:"100%",grainOpacity:"0",composerShadow:"0 10px 30px rgba(15, 23, 42, 0.10)"},di={...Rt,base:"#0b0f1c",layer1:"#121829",layer2:"#182036",layer3:"#1e2842",overlay:"#141b2f",card:"#121929",border1:"#252f4a",border2:"#33405f",sidebar:"#0e1424",sidebarGlass:"#131a2c",menu:"#141b2f",input:"#121929",bubble:"#1d2b4d",selector:"#161e34",tip:"#e2e8f0",blur:"0px",saturate:"100%",grainOpacity:"0",composerShadow:"0 14px 34px rgba(0, 0, 0, 0.5)"};function we(n){return`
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
  --dsw-specific-file-upload-track: ${n.layer2};`}var Qn=`
  --ngp-blur: 0px;
  --ngp-saturate: 100%;
  --ngp-grain-opacity: 0;
  --dsw-alias-bg-base: #ffffff;
  --dsw-alias-bg-layer-1: #ffffff;
  --dsw-alias-bg-layer-2: #f8fafc;
  --dsw-alias-bg-overlay: #ffffff;
  --dsw-specific-input-major: #ffffff;
  --dsw-specific-sidebar-fill: #f1f5f9;
  --dsw-specific-sidebar-glass-fill: #f8fafc;
  --dsw-specific-menu: #ffffff;
  --dsw-specific-bubble: #eff6ff;`;function Zn(){return`
html[data-ngp-material="matte"][data-ngp-scheme="light"] {${we(Bt)}
}
html[data-ngp-material="matte"][data-ngp-scheme="dark"] {${we(Rt)}
}
html[data-ngp-material="liquid"][data-ngp-scheme="light"] {${we(si)}
}
html[data-ngp-material="liquid"][data-ngp-scheme="dark"] {${we(ai)}
}
html[data-ngp-material="solid"][data-ngp-scheme="light"] {${we(li)}
}
html[data-ngp-material="solid"][data-ngp-scheme="dark"] {${we(di)}
}

/* \u65E0\u969C\u788D\u964D\u7EA7\uFF1A\u51CF\u5C11\u900F\u660E / \u5F3A\u5236\u9AD8\u5BF9\u6BD4\u65F6\u5F3A\u5236\u7EAF\u8272\u5916\u89C2\uFF0C\u5173\u95ED\u6A21\u7CCA\u4E0E\u566A\u70B9 */
@media (prefers-reduced-transparency: reduce) {
  html[data-ngp-material] {${Qn}
  }
  html[data-ngp-material] [data-composer-card] {
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
  }
  html[data-ngp-material] #${ie},
  html[data-ngp-material] #${Q} {
    display: none !important;
  }
}
@media (forced-colors: active) {
  html[data-ngp-material] {${Qn}
  }
  html[data-ngp-material] [data-composer-card] {
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
    border-color: CanvasText !important;
  }
  html[data-ngp-material] #${ie},
  html[data-ngp-material] #${Q} {
    display: none !important;
  }
}

/* \u6781\u5149\u5E95\u666F */
#${Q} {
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
html[data-ngp-aurora="off"] #${Q},
html[data-ngp-material="solid"] #${Q} {
  opacity: 0;
  display: none;
}

/* \u4F4E\u900F\u660E\u5EA6\u5206\u5F62\u566A\u70B9\u9897\u7C92 */
#${ie} {
  position: fixed;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  opacity: var(--ngp-grain-opacity, 0.1);
  background-image: ${oi};
  background-size: 180px 180px;
  mix-blend-mode: overlay;
  transition: opacity 320ms ease;
}
html[data-ngp-material="solid"] #${ie} {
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
`.trim()}function ci(n,e={}){return e.reducedTransparency||e.forcedColors?"solid":n==="liquid"||n==="solid"?n:"matte"}function Jn(n,e){if(!n||typeof n.matchMedia!="function")return null;try{return n.matchMedia(e)??null}catch{return null}}function ui(n,e,t){let r=Jn(n,e);if(!r)return null;try{if(typeof r.addEventListener=="function")return r.addEventListener("change",t),{query:e,mql:r,onChange:t,remove:()=>r.removeEventListener("change",t)};if(typeof r.addListener=="function")return r.addListener(t),{query:e,mql:r,onChange:t,remove:()=>{r.removeListener(t)}}}catch{}return null}var Qe=class{constructor(e,t,r=typeof document<"u"?document:void 0,i=typeof window<"u"?window:void 0){this.ctx=e;this.prefs=t;this.doc=r;this.win=i;d(this,"store",new F({material:"matte",effectiveMaterial:"matte",scheme:"light",auroraEnabled:!0}));d(this,"cleanups",[]);d(this,"mediaBindings",[]);d(this,"grainEl",null);d(this,"auroraEl",null);d(this,"themeService");d(this,"themeScheme",null);d(this,"systemScheme","light");d(this,"reducedTransparency",!1);d(this,"forcedColors",!1);d(this,"disposed",!1)}start(){if(this.disposed)return;try{this.themeService=this.ctx.get?.("theme")}catch{this.themeService=void 0}this.readTheme();let e=()=>{this.readTheme(),this.refresh()};try{let i=this.ctx.on?.("theme/change",e);typeof i=="function"&&this.cleanups.push(i)}catch{}try{let i=this.themeService?.onChange?.(e)??this.themeService?.subscribe?.(e)??void 0;typeof i=="function"&&this.cleanups.push(i)}catch{}let t=(i,o)=>{let a=ui(this.win,i,()=>{o(a?.mql.matches===!0),this.refresh()});a&&(o(a.mql.matches===!0),this.mediaBindings.push(a),this.cleanups.push(()=>{try{a.remove()}catch{}}))};t("(prefers-reduced-transparency: reduce)",i=>{this.reducedTransparency=i}),t("(forced-colors: active)",i=>{this.forcedColors=i}),t("(prefers-color-scheme: dark)",i=>{this.systemScheme=i?"dark":"light"});let r=this.prefs.subscribe(()=>this.refresh());this.cleanups.push(r),this.ensureLayerNodes(),this.refresh()}dispose(){if(this.disposed)return;this.disposed=!0;for(let t of this.cleanups.splice(0))try{t()}catch{}this.mediaBindings=[];for(let t of[this.grainEl,this.auroraEl])try{t?.remove()}catch{}this.grainEl=null,this.auroraEl=null;let e=this.doc?.documentElement;e&&(e.removeAttribute("data-ngp-material"),e.removeAttribute("data-ngp-scheme"),e.removeAttribute("data-ngp-aurora"))}readTheme(){try{let e=this.themeService?.getTheme?.()??null,t=e?.active?.colorScheme??e?.colorScheme;this.themeScheme=t==="dark"||t==="light"?t:null}catch{this.themeScheme=null}}resolveScheme(){if(this.themeScheme)return this.themeScheme;let e=Jn(this.win,"(prefers-color-scheme: dark)");return e?e.matches?"dark":"light":this.systemScheme}ensureLayerNodes(){let e=this.doc,t=e?.body;if(!(!e||!t)){if(!this.auroraEl){let r=e.getElementById(Q);if(r)this.auroraEl=r;else{let i=e.createElement("div");i.id=Q,i.setAttribute("aria-hidden","true"),i.setAttribute("data-plugin","dsh-plugin-neon-glass-pet"),t.appendChild(i),this.auroraEl=i}}if(!this.grainEl){let r=e.getElementById(ie);if(r)this.grainEl=r;else{let i=e.createElement("div");i.id=ie,i.setAttribute("aria-hidden","true"),i.setAttribute("data-plugin","dsh-plugin-neon-glass-pet"),t.appendChild(i),this.grainEl=i}}}}refresh(){if(this.disposed)return;let e=this.prefs.get(),t=e.material,r=ci(t,{reducedTransparency:this.reducedTransparency,forcedColors:this.forcedColors}),i=this.resolveScheme(),o=e.auroraEnabled,a={material:t,effectiveMaterial:r,scheme:i,auroraEnabled:o};this.store.set(a),this.ensureLayerNodes();let s=this.doc?.documentElement;s&&(s.setAttribute("data-ngp-material",r),s.setAttribute("data-ngp-scheme",i),s.setAttribute("data-ngp-aurora",o&&r!=="solid"?"on":"off"))}};function er(){return`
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
`.trim()}var pi="[data-composer-card]",tr="data-composer-session";function fi(n){let e=n.getBoundingClientRect(),t=Math.round(e.left),r=Math.round(e.top),i=Math.round(e.width),o=Math.round(e.height),a=Math.round(e.right||t+i),s=Math.round(e.bottom||r+o);return{left:t,top:r,right:a,bottom:s,width:i,height:o}}function gi(n,e){return n===e?!0:!n||!e?!1:Math.abs(n.left-e.left)<.5&&Math.abs(n.top-e.top)<.5&&Math.abs(n.right-e.right)<.5&&Math.abs(n.bottom-e.bottom)<.5&&Math.abs(n.width-e.width)<.5&&Math.abs(n.height-e.height)<.5}var Ze=class{constructor(e=()=>null,t=typeof window<"u"?window:void 0,r=typeof document<"u"?document:void 0){this.getPreferredSessionId=e;this.win=t;this.doc=r;d(this,"store",new F(null));d(this,"element",null);d(this,"resizeObserver",null);d(this,"mutationObserver",null);d(this,"disposed",!1);d(this,"scheduled",!1);d(this,"cleanups",[]);d(this,"subscribe",e=>this.store.subscribe(e))}start(){if(this.disposed)return;this.refresh();let e=this.win,t=this.doc;if(e&&typeof e.addEventListener=="function"){let r=()=>{this.scheduleMeasure()};e.addEventListener("resize",r,{passive:!0}),e.addEventListener("scroll",r,{passive:!0,capture:!0}),this.cleanups.push(()=>{e.removeEventListener("resize",r),e.removeEventListener("scroll",r,!0)})}if(t&&typeof MutationObserver=="function"){let r=t.body??t.documentElement;if(r)try{this.mutationObserver=new MutationObserver(()=>{this.scheduleMeasure()}),this.mutationObserver.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[tr,"data-composer-card","class"]}),this.cleanups.push(()=>{this.mutationObserver?.disconnect(),this.mutationObserver=null})}catch{this.mutationObserver=null}}}getRect(){return this.store.getSnapshot()}refresh(){if(this.disposed)return this.store.getSnapshot();let e=this.findComposerElement();if(e!==this.element&&(this.detachResizeObserver(),this.element=e,this.attachResizeObserver(e),e&&e.addEventListener),!e)return this.store.getSnapshot();let t=fi(e);return gi(this.store.getSnapshot(),t)||this.store.set(t),t}dispose(){if(!this.disposed){this.disposed=!0,this.detachResizeObserver();for(let e of this.cleanups.splice(0))try{e()}catch{}this.mutationObserver=null,this.element=null}}scheduleMeasure(){this.disposed||this.scheduled||(this.scheduled=!0,queueMicrotask(()=>{this.scheduled=!1,!this.disposed&&this.refresh()}))}attachResizeObserver(e){if(!(!e||typeof ResizeObserver!="function"))try{let t=new ResizeObserver(()=>{this.disposed||this.element!==e||this.refresh()});t.observe(e),this.resizeObserver=t}catch{this.resizeObserver=null}}detachResizeObserver(){if(this.resizeObserver){try{this.resizeObserver.disconnect()}catch{}this.resizeObserver=null}}findComposerElement(){let e=this.doc;if(!e||typeof e.querySelectorAll!="function")return null;let t=[];try{t=Array.from(e.querySelectorAll(pi))}catch{return null}if(t.length===0)return null;let r=this.getPreferredSessionId();if(r){let o=t.find(a=>a.getAttribute(tr)===r);if(o)return o}let i=t.filter(o=>{let a=o.getBoundingClientRect();return a.width>0&&a.height>0});return i[i.length-1]??t[t.length-1]??null}};var hi=new Set(["matte","liquid","solid"]),mi=new Set(["whale","cat","otter"]);function Je(n,e,t){return Math.min(t,Math.max(e,n))}function Oe(n){return typeof n=="number"&&Number.isFinite(n)}function bi(n){if(!n||typeof n!="object")return{...X};let e=n;if(e.mode==="floating"){let t=Oe(e.viewportXRatio)?Je(e.viewportXRatio,0,1):.06,r=Oe(e.viewportYRatio)?Je(e.viewportYRatio,0,1):.7;return{mode:"floating",viewportXRatio:t,viewportYRatio:r}}return e.mode==="docked"?{mode:"docked",railRatio:Oe(e.railRatio)?Je(e.railRatio,ke,Ce):X.mode==="docked"?X.railRatio:.08}:{...X}}function nr(n){return!n||typeof n!="object"?{...K,petPlacement:{...X}}:{material:hi.has(n.material)?n.material:K.material,petSpecies:mi.has(n.petSpecies)?n.petSpecies:K.petSpecies,neonEnabled:typeof n.neonEnabled=="boolean"?n.neonEnabled:K.neonEnabled,auroraEnabled:typeof n.auroraEnabled=="boolean"?n.auroraEnabled:K.auroraEnabled,petEnabled:typeof n.petEnabled=="boolean"?n.petEnabled:K.petEnabled,shiny:typeof n.shiny=="boolean"?n.shiny:K.shiny,muteBubbles:typeof n.muteBubbles=="boolean"?n.muteBubbles:K.muteBubbles,affinity:Oe(n.affinity)&&n.affinity>=0?Math.floor(n.affinity):K.affinity,treats:Oe(n.treats)?Je(Math.floor(n.treats),0,vt):bt,nickname:typeof n.nickname=="string"?n.nickname.slice(0,16):"",petPlacement:bi(n.petPlacement)}}function vi(n,e){return n.mode!==e.mode?!1:n.mode==="docked"&&e.mode==="docked"?n.railRatio===e.railRatio:n.mode==="floating"&&e.mode==="floating"?n.viewportXRatio===e.viewportXRatio&&n.viewportYRatio===e.viewportYRatio:!1}function yi(n,e){return n.material===e.material&&n.petSpecies===e.petSpecies&&n.neonEnabled===e.neonEnabled&&n.auroraEnabled===e.auroraEnabled&&n.petEnabled===e.petEnabled&&n.shiny===e.shiny&&n.muteBubbles===e.muteBubbles&&n.affinity===e.affinity&&n.treats===e.treats&&n.nickname===e.nickname&&vi(n.petPlacement,e.petPlacement)}var et=class{constructor(e,t=qt){d(this,"state");d(this,"listeners",new Set);d(this,"storageKey");d(this,"ctx");d(this,"getSnapshot",()=>this.state);d(this,"subscribe",e=>(this.listeners.add(e),()=>{this.listeners.delete(e)}));this.ctx=e,this.storageKey=t,this.state=this.loadInitial()}loadInitial(){let e=null;try{if(typeof window<"u"&&window.localStorage){let t=window.localStorage.getItem(this.storageKey);t&&(e=JSON.parse(t))}}catch{e=null}try{let t=this.ctx?.get?.("configForms")?.get?.("neon-glass-pet");if(t){let r=t.get?.("material")??t.getSnapshot?.()?.value?.material,i=t.get?.("petSpecies")??t.getSnapshot?.()?.value?.petSpecies;e={...e??{},...typeof r=="string"?{material:r}:{},...typeof i=="string"?{petSpecies:i}:{}}}}catch{}return nr(e)}get(){return this.state}update(e){let t=nr({...this.state,...e});if(yi(t,this.state))return this.state;this.state=t,this.persist(t);for(let r of[...this.listeners])try{r(this.state)}catch{}return this.state}incrementAffinity(e=1){return!Number.isFinite(e)||e<=0?this.state.affinity:this.update({affinity:this.state.affinity+Math.floor(e)}).affinity}consumeTreat(){return this.state.treats<=0?!1:(this.update({treats:this.state.treats-1}),!0)}awardTreat(e=1){return!Number.isFinite(e)||e<=0?this.state.treats:this.update({treats:Math.min(vt,this.state.treats+Math.floor(e))}).treats}resetPlacement(){return this.update({petPlacement:{...X}})}persist(e){try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(this.storageKey,JSON.stringify(e))}catch{}try{let t=this.ctx?.get?.("configForms")?.get?.("neon-glass-pet");t?.set?.("material",e.material),t?.set?.("petSpecies",e.petSpecies)}catch{}}};var It={supported:!1,provider:null,model:null,modelName:null,effortId:null,defaultEffort:null,efforts:[],tier:"minimal",label:"Standard"};function Te(n,e){try{return n.get?.(e)}catch{return}}function rr(n,e){if(!(!n||!e))try{let t=n;return typeof t.get=="function"?t.get(e):n[e]}catch{return}}function ir(n){if(!n)return[];if(Array.isArray(n))return n.filter(e=>!!e&&typeof e=="object"&&typeof e.id=="string");if(typeof n=="object"){let e=n;return Array.isArray(e.items)?ir(e.items):Object.entries(e).filter(([,t])=>!!t&&typeof t=="object").map(([t,r])=>({id:t,...r}))}return[]}function Si(n){if(n==="running"||n==="done"||n==="error"||n==="attention"||n==="idle")return n;if(n==="completed"||n==="complete")return"done";if(n==="failed")return"error"}function xi(n){let e=n.replace(/^child[-_:]/i,"");return e.length>10?`${e.slice(0,8)}\u2026`:e}function wi(n,e,t){if(n.length===0)return null;let r=n.filter(i=>i.status==="deleted"?!1:i.ownerId&&i.ownerId===e?!0:!!i.ownerName&&!!t&&i.ownerName===t);return r.length===0?null:r.find(i=>i.status!=="completed")??r[0]??null}function Ti(n){if(!n)return null;let e=n.next??n.lastUsed??null;return e&&typeof e=="object"?e:null}function kt(n,e){return!n||!e?null:n.projectionsBySession?.[e]?.values??null}var tt=class{constructor(e){this.ctx=e;d(this,"store",new F({activeSessionId:null,running:!1,error:!1,errorTick:0,isSubagent:!1,effort:It,team:{available:!1,enabled:!1,tasks:[]},modelSelection:null,subagents:[],toolActive:!1,toolName:"",streaming:!1,thinking:!1,turnDraft:""}));d(this,"sessions");d(this,"modelDirectories");d(this,"remote");d(this,"sidebarRight");d(this,"statuses");d(this,"explicitActiveId",null);d(this,"sidebarMountedId");d(this,"remoteRunning",new Map);d(this,"signals",new Map);d(this,"errorTick",0);d(this,"directory",null);d(this,"directorySessionId",null);d(this,"unsubscribeDirectory",null);d(this,"cleanups",[]);d(this,"disposed",!1);d(this,"lastErrorSessionId",null)}start(){if(this.disposed)return;this.sessions=Te(this.ctx,"sessions"),this.modelDirectories=Te(this.ctx,"modelDirectories"),this.remote=Te(this.ctx,"remote"),this.sidebarRight=Te(this.ctx,"sidebarRight");let e=Te(this.ctx,"uiSession:sessionStatus")??Te(this.ctx,"uiSession")?.sessionStatus;if(e&&typeof e.getSnapshot=="function"){let a=()=>{try{this.statuses=e.getSnapshot?.()}catch{}this.recompute()};a(),typeof e.subscribe=="function"&&this.cleanups.push(this.safeSubscribe(e.subscribe.bind(e),a)??(()=>{}))}let t=this.sessions?.list;t&&typeof t.getSnapshot=="function"&&typeof t.subscribe=="function"?this.cleanups.push(this.safeSubscribe(t.subscribe.bind(t),()=>this.recompute())??(()=>{})):this.sessions&&typeof this.sessions.subscribe=="function"&&this.cleanups.push(this.safeSubscribe(this.sessions.subscribe.bind(this.sessions),()=>this.recompute())??(()=>{}));let r=this.sidebarRight?.mounted;r&&typeof r.getSnapshot=="function"&&typeof r.subscribe=="function"&&this.cleanups.push(this.safeSubscribe(r.subscribe.bind(r),()=>{try{this.sidebarMountedId=r.getSnapshot()}catch{this.sidebarMountedId=void 0}this.recompute()})??(()=>{}));let i=this.remote?.$on?.("api-session/status",(a,s)=>{typeof a=="string"&&(this.remoteRunning.set(a,s===!0),this.recompute())});typeof i=="function"&&this.cleanups.push(i);let o=this.remote?.$on?.("api-session/error",a=>{typeof a=="string"&&(this.lastErrorSessionId=a),this.errorTick+=1,this.recompute()});typeof o=="function"&&this.cleanups.push(o);try{let a=this.modelDirectories?.catalogState?.subscribe?.(()=>this.recompute());typeof a=="function"&&this.cleanups.push(a)}catch{}this.recompute()}dispose(){if(!this.disposed){this.disposed=!0,this.unsubscribeDirectory?.(),this.unsubscribeDirectory=null,this.directory=null;for(let e of this.cleanups.splice(0))try{e()}catch{}this.signals.clear(),this.remoteRunning.clear()}}getErrorTick(){return this.errorTick}getErrorSessionId(){return this.lastErrorSessionId}getSnapshot(){return this.store.getSnapshot()}getActiveSessionId(){return this.store.getSnapshot().activeSessionId}setActiveSessionId(e){let t=typeof e=="string"&&e.length>0?e:null;this.explicitActiveId!==t&&(this.explicitActiveId=t,this.recompute())}setSessionSignal(e,t){if(!e)return;let r=this.signals.get(e)??{},i={...r,...t};r.running===i.running&&r.hasError===i.hasError&&r.isSubagent===i.isSubagent&&r.turnDraft===i.turnDraft&&r.chatSignal===i.chatSignal||(this.signals.set(e,i),this.getActiveSessionId()===e&&this.recompute())}clearSessionSignal(e){e&&this.signals.delete(e)&&this.getActiveSessionId()===e&&this.recompute()}getDirectory(){return this.directory}getSessionsService(){return this.sessions}getRemoteService(){return this.remote}safeSubscribe(e,t){try{let r=e(t);return typeof r=="function"?r:()=>{}}catch{return null}}readListState(){let e=this.sessions;if(!e)return null;try{if(e.list&&typeof e.list.getSnapshot=="function")return e.list.getSnapshot()??null;if(typeof e.getState=="function")return e.getState()??null;if(e.state)return e.state}catch{return null}return null}bindDirectory(e){if(!(e===this.directorySessionId&&(this.directory!==null||!this.modelDirectories))&&(e!==this.directorySessionId&&(this.unsubscribeDirectory?.(),this.unsubscribeDirectory=null,this.directory=null,this.directorySessionId=e),!(!e||!this.modelDirectories)))try{let t=this.modelDirectories.directoryFor?.(e);if(!t)return;this.directory=t;let r=t.store;r&&typeof r.subscribe=="function"&&(this.unsubscribeDirectory=this.safeSubscribe(r.subscribe.bind(r),()=>this.recompute()));try{let i=t.load?.();i&&typeof i.catch=="function"&&i.catch(()=>{})}catch{}}catch{this.directory=null}}resolveActiveId(e){let t=e?.byId??{},r=Object.values(t).find(f=>(f?.retainedBy?.mainView??0)>0)?.id??null,i=e,o=i?.activeId??i?.currentId??i?.selectedId??null,a=null;try{a=this.sessions?.getActiveSessionId?.()??this.sessions?.activeSessionId??null}catch{a=null}if(this.sidebarMountedId)return this.sidebarMountedId;if(this.explicitActiveId)return this.explicitActiveId;if(r)return r;if(o)return o;if(a)return a;let s=Object.values(t).filter(f=>f&&f.origin!=="subagent"&&!f.parentId);if(s.length===1)return s[0]?.id??null;let u=e?.ids;return Array.isArray(u)&&u.length===1?u[0]??null:null}resolveEffort(e,t){let r=this.directory?.store?.getSnapshot?.(),i=r?.current??Ti(t),o=r?.groups??[];if(o.length===0){try{o=this.modelDirectories?.catalogState?.getSnapshot?.()?.value?.groups??[]}catch{o=[]}o.length===0&&(o=this.directory?.catalogState?.groups??[])}if(!i)return{...It};let a=i.provider??i.providerId??null,s=i.model??i.modelId??null;if(!a||!s)return{...It};let u=o.find(m=>m.id===a)?.models.find(m=>m.id===s),f=u?.reasoning,c=Array.isArray(f?.efforts)?f.efforts.map(m=>({id:m.id,name:m.name||m.id,description:m.description})):[],h=f?.defaultEffort??null,b=i.reasoningEffort??i.effort??h??c[0]?.id??null,x=c.map(m=>m.id),g=xe(b,x),S=c.length>=2,v=c.find(m=>m.id===b)?.name??b??"Standard";return{supported:S,provider:a,model:s,modelName:u?.name??i.modelName??s,effortId:b,defaultEffort:h,efforts:c,tier:g,label:S?v:v==="Standard"?"Standard":v}}resolveTeam(e,t){let r=kt(this.readListState(),t)??null,i=r?.agentTeam,o=Array.isArray(i?.tasks)?i.tasks.filter(u=>!!u&&typeof u=="object"):[],a=i?.enabled===!0||i?.mode?.enabled===!0;return{team:{available:i!==void 0||typeof this.remote?.agentTeams?.setEnabled=="function",enabled:a,tasks:o},projection:r?.modelSelection??e}}resolveSubagents(e,t,r){if(!e||!t)return[];let i=kt(e,t),o=ir(i?.subagentCatalog),a=e.byId??{},s=[];for(let u of o){let f=u.id;if(!f)continue;let c=a[f],h=rr(this.statuses,f),b=Si(u.status),x=h?.running??c?.running??(b!==void 0?b==="running":u.isRunning??u.active??!1),S=c?.projectionValues?.subagentTiming?.lastTurnCompleted===!0||b==="done"||typeof u.completedAt=="number",v=h?.completionFailed===!0||b==="error"||!!u.error,m=b==="attention"||u.needsAttention===!0,E=x?"running":v?"error":m?"attention":S?"done":"idle",I=u.name||u.label||u.title||xi(f),M=wi(r,f,u.name);s.push({id:f,parentId:t,name:I,label:u.label||u.name||I,role:u.role||u.name||u.label||u.mode||"worker",mode:u.mode||"unknown",status:E,taskSubject:M?M.subject??M.title??null:null,speciesVariant:Et(f)})}return s}recompute(){if(this.disposed)return;let e=this.readListState(),t=this.resolveActiveId(e);this.bindDirectory(t);let r=t?e?.byId?.[t]:void 0,i=rr(this.statuses,t),o=t?this.signals.get(t):void 0,a=kt(e,t),s=o?.running??(t?this.remoteRunning.get(t):void 0)??i?.running??r?.running??r?.isRunning??!1,u=o?.hasError===!0||i?.completionFailed===!0||r?.error!=null,f=o?.isSubagent===!0||(t?r?.origin==="subagent":!1),c=a?.modelSelection??null,{team:h,projection:b}=this.resolveTeam(c,t),x=this.resolveEffort(t,b),g=this.resolveSubagents(e,t,h.tasks),S=a?.turnOutline,v=o?.turnDraft??(typeof S?.draft=="string"?S.draft:""),m=o?.chatSignal??"",E="",I=!1;m.startsWith("tool:")&&(E=m.slice(5),I=s||E.length>0);let M=s&&!I&&(m==="streaming"||v.length>0),z=s&&!I&&!M,O={activeSessionId:t,running:s,error:u,errorTick:this.errorTick,isSubagent:f,effort:x,team:h,modelSelection:b,subagents:g,toolActive:I,toolName:E,streaming:M,thinking:z,turnDraft:v};this.store.set(O)}};var Ei={patKind:null,patUntil:0,patBurstId:0,lastPatScoredAt:0,doneUntil:0,errorUntil:0,bubble:null,simulatedState:null,effortPreviewTier:null,landingUntil:0};function Pi(n){let e=typeof n?.innerWidth=="number"&&n.innerWidth>0?n.innerWidth:1280,t=typeof n?.innerHeight=="number"&&n.innerHeight>0?n.innerHeight:800;return{width:e,height:t}}var Ct=class{constructor(e){this.ctx=e;d(this,"preferences");d(this,"glass");d(this,"neon");d(this,"bridge");d(this,"squad");d(this,"composer");d(this,"interaction",new F({...Ei}));d(this,"timers",new Se);d(this,"cleanups",[]);d(this,"disposed",!1);d(this,"started",!1);d(this,"bubbleSeq",0);d(this,"prevBridge",null);d(this,"prevRunning",!1);d(this,"lastSubmittedEffortId",null);d(this,"idleTimer",null);d(this,"bubbleTimer",null);d(this,"patTimer",null);d(this,"doneTimer",null);d(this,"errorTimer",null);d(this,"landingTimer",null);d(this,"doc");d(this,"win");d(this,"styleEls",[]);this.doc=typeof document<"u"?document:void 0,this.win=typeof window<"u"?window:void 0,this.preferences=new et(e),this.glass=new Qe(e,this.preferences,this.doc,this.win),this.neon=new Ve(this.doc),this.bridge=new tt(e),this.squad=new qe({setTimer:(t,r)=>this.timers.setTimeout(t,r),clearTimer:t=>this.timers.clearTimeout(t)}),this.composer=new Ze(()=>this.bridge.getActiveSessionId(),this.win,this.doc)}start(){this.started||this.disposed||(this.started=!0,this.injectStyles(),this.glass.start(),this.neon.start(),this.composer.start(),this.cleanups.push(this.preferences.subscribe(()=>{let e=this.preferences.get();this.neon.setEnabled(e.neonEnabled),e.muteBubbles&&this.clearBubble(),this.refreshIdleChatter()})),this.neon.setEnabled(this.preferences.get().neonEnabled),this.cleanups.push(this.bridge.store.subscribe(()=>this.handleBridgeChange())),this.cleanups.push(this.squad.store.subscribe(()=>this.refreshIdleChatter())),this.bridge.start(),this.neon.setTier(this.effectiveTier()),this.handleBridgeChange(),this.refreshIdleChatter())}dispose(){if(!this.disposed){this.disposed=!0;for(let e of this.cleanups.splice(0))try{e()}catch{}this.timers.clearAll(),this.idleTimer=null,this.bubbleTimer=null,this.patTimer=null,this.doneTimer=null,this.errorTimer=null,this.landingTimer=null,this.squad.dispose(),this.composer.dispose(),this.bridge.dispose(),this.neon.dispose(),this.glass.dispose();for(let e of this.styleEls)try{e.remove()}catch{}this.styleEls=[]}}injectStyles(){let e=this.doc;if(!e)return;let t=e.head??e.documentElement;if(!t)return;let r=[[ze.glass,Zn()],[ze.neon,Bn()],[ze.ui,er()]];for(let[i,o]of r)try{let a=e.getElementById(i);a&&a.remove();let s=e.createElement("style");s.id=i,s.setAttribute("data-plugin",Kt),s.textContent=o,t.appendChild(s),this.styleEls.push(s)}catch{}}getViewport(){return Pi(this.win)}getComposerRect(){return this.composer.getRect()}getStats(){let e=this.preferences.get();return De(e.petSpecies,e.nickname)}getToolFamily(){return Cn(this.bridge.getSnapshot().toolName)}effectiveTier(){let e=this.interaction.getSnapshot().effortPreviewTier;if(e)return e;let t=this.bridge.getSnapshot().effort;return t.supported?t.tier:"minimal"}getVisualState(){let e=Date.now(),t=this.interaction.getSnapshot(),r=this.bridge.getSnapshot(),i=t.patKind!==null&&t.patUntil>e;return Xe({patting:i,simulated:t.simulatedState,error:t.errorUntil>e,done:t.doneUntil>e,tool:r.toolActive,streaming:r.streaming,thinking:r.thinking})}pat(){if(this.disposed)return{scored:!1,affinity:this.preferences.get().affinity,burstId:0};let e=Date.now(),t=this.interaction.getSnapshot(),r=An(t.lastPatScoredAt,e,un);r&&(this.preferences.incrementAffinity(cn),this.interaction.set({...this.interaction.getSnapshot(),lastPatScoredAt:e}));let i=t.patBurstId+1;this.startPatting("pat",i,e,pn);let o=Z(D.pat);return this.showBubble(o,"patting",ye),this.refreshIdleChatter(),{scored:r,affinity:this.preferences.get().affinity,burstId:i}}feed(){if(this.disposed)return{fed:!1,treats:this.preferences.get().treats,affinity:this.preferences.get().affinity};let e=Date.now(),t=this.preferences.get();if(t.treats<=0)return this.showBubble(D.feedEmpty,"idle",ye),{fed:!1,treats:0,affinity:t.affinity};this.preferences.update({treats:t.treats-1,affinity:t.affinity+fn});let r=this.interaction.getSnapshot().patBurstId+1;return this.startPatting("feed",r,e,mt),this.showBubble(Z(D.feed),"patting",mt),this.refreshIdleChatter(),{fed:!0,treats:this.preferences.get().treats,affinity:this.preferences.get().affinity}}startPatting(e,t,r,i){this.patTimer&&(this.timers.clearTimeout(this.patTimer),this.patTimer=null),this.interaction.set({...this.interaction.getSnapshot(),patKind:e,patUntil:r+i,patBurstId:t}),this.patTimer=this.timers.setTimeout(()=>{if(this.patTimer=null,this.disposed)return;let o=this.interaction.getSnapshot();o.patBurstId===t&&(this.interaction.set({...o,patKind:null,patUntil:0}),this.refreshIdleChatter())},i)}showBubble(e,t="idle",r=ye){if(!e||this.preferences.get().muteBubbles)return;this.bubbleTimer&&(this.timers.clearTimeout(this.bubbleTimer),this.bubbleTimer=null);let i=Date.now(),o={id:++this.bubbleSeq,text:e,until:i+r,state:t};this.interaction.set({...this.interaction.getSnapshot(),bubble:o}),this.bubbleTimer=this.timers.setTimeout(()=>{if(this.bubbleTimer=null,this.disposed)return;let a=this.interaction.getSnapshot();a.bubble?.id===o.id&&(this.interaction.set({...a,bubble:null}),this.refreshIdleChatter())},r)}clearBubble(){this.bubbleTimer&&(this.timers.clearTimeout(this.bubbleTimer),this.bubbleTimer=null);let e=this.interaction.getSnapshot();e.bubble&&this.interaction.set({...e,bubble:null})}setSimulatedState(e){if(this.disposed)return;let t=this.interaction.getSnapshot();if(this.interaction.set({...t,simulatedState:e}),e===null)this.clearBubble();else{let r=this.preferences.get(),i=De(r.petSpecies,r.nickname),o=Le(e,null,{stats:i,tierLabel:this.neon.store.getSnapshot().tier==="minimal"?"\u6781\u7B80":this.bridge.getSnapshot().effort.label,toolFamily:"shell"});o?this.showBubble(o,e,6e4):this.clearBubble()}this.refreshIdleChatter()}setEffortPreview(e){let t=this.interaction.getSnapshot();t.effortPreviewTier!==e&&(this.interaction.set({...t,effortPreviewTier:e}),this.neon.setTier(this.effectiveTier()))}triggerDone(){if(this.disposed)return;let e=Date.now();this.preferences.awardTreat(gn),this.doneTimer&&this.timers.clearTimeout(this.doneTimer),this.errorTimer&&(this.timers.clearTimeout(this.errorTimer),this.errorTimer=null),this.interaction.set({...this.interaction.getSnapshot(),doneUntil:e+Ue,errorUntil:0}),this.neon.pulseDone(),this.showBubble(Z(D.done),"done",Ue),this.doneTimer=this.timers.setTimeout(()=>{this.doneTimer=null,!this.disposed&&(this.interaction.set({...this.interaction.getSnapshot(),doneUntil:0}),this.refreshIdleChatter())},Ue),this.refreshIdleChatter()}triggerError(){if(this.disposed)return;let e=Date.now();this.errorTimer&&this.timers.clearTimeout(this.errorTimer),this.doneTimer&&(this.timers.clearTimeout(this.doneTimer),this.doneTimer=null),this.interaction.set({...this.interaction.getSnapshot(),errorUntil:e+ue,doneUntil:0}),this.neon.pulseError(ue);let t=this.getStats();this.showBubble(Le("error",null,{stats:t}),"error",ue),this.errorTimer=this.timers.setTimeout(()=>{this.errorTimer=null,!this.disposed&&(this.interaction.set({...this.interaction.getSnapshot(),errorUntil:0}),this.refreshIdleChatter())},ue),this.refreshIdleChatter()}handleBridgeChange(){if(this.disposed)return;let e=this.bridge.getSnapshot(),t=this.prevBridge,r=Date.now();if(this.interaction.getSnapshot().effortPreviewTier||this.neon.setTier(this.effectiveTier()),this.neon.setBasePhase(e.running?"running":"idle"),!t){this.prevBridge=e,this.prevRunning=e.running,this.squad.sync(e.subagents,{teamEnabled:e.team.enabled}),this.refreshIdleChatter();return}if(t.activeSessionId!==e.activeSessionId)this.clearTransientStates(),this.prevRunning=e.running,this.lastSubmittedEffortId=null,this.interaction.getSnapshot().effortPreviewTier&&(this.interaction.set({...this.interaction.getSnapshot(),effortPreviewTier:null}),this.neon.setTier(this.effectiveTier()));else{if(e.errorTick!==t.errorTick){let o=this.bridge.getErrorSessionId();(o===null||o===e.activeSessionId)&&this.triggerError()}e.running&&!this.prevRunning?(this.clearTransientStates(),this.neon.setBasePhase("running")):!e.running&&this.prevRunning&&(e.error||this.interaction.getSnapshot().errorUntil>r?this.interaction.getSnapshot().errorUntil<=r&&this.triggerError():this.triggerDone()),this.prevRunning=e.running}this.lastSubmittedEffortId&&e.effort.effortId===this.lastSubmittedEffortId&&(this.lastSubmittedEffortId=null,this.interaction.getSnapshot().effortPreviewTier&&this.interaction.set({...this.interaction.getSnapshot(),effortPreviewTier:null}),this.neon.setTier(this.effectiveTier())),this.squad.sync(e.subagents,{teamEnabled:e.team.enabled}),this.prevBridge=e,this.refreshIdleChatter()}clearTransientStates(){this.doneTimer&&(this.timers.clearTimeout(this.doneTimer),this.doneTimer=null),this.errorTimer&&(this.timers.clearTimeout(this.errorTimer),this.errorTimer=null);let e=this.interaction.getSnapshot();(e.doneUntil!==0||e.errorUntil!==0)&&this.interaction.set({...e,doneUntil:0,errorUntil:0}),this.neon.clearPulse()}clearTransient(){this.disposed||(this.clearTransientStates(),this.refreshIdleChatter())}resetPlacement(){this.disposed||(this.preferences.resetPlacement(),this.pulseLanding(),this.showBubble("\u5DF2\u5F52\u4F4D\u5230\u5BF9\u8BDD\u6846\u4E0A\u6CBF\uFF5E","idle",ye))}pulseLanding(){if(this.disposed)return;let e=Date.now();this.landingTimer&&this.timers.clearTimeout(this.landingTimer),this.interaction.set({...this.interaction.getSnapshot(),landingUntil:e+gt}),this.landingTimer=this.timers.setTimeout(()=>{this.landingTimer=null,!this.disposed&&this.interaction.set({...this.interaction.getSnapshot(),landingUntil:0})},gt)}async commitEffort(e){if(this.disposed)return;let{sessionId:t,provider:r,model:i,effortId:o,isSubagent:a}=e;this.lastSubmittedEffortId=o,this.timers.setTimeout(()=>{this.disposed||this.lastSubmittedEffortId===o&&(this.lastSubmittedEffortId=null,this.interaction.getSnapshot().effortPreviewTier&&this.interaction.set({...this.interaction.getSnapshot(),effortPreviewTier:null}),this.neon.setTier(this.effectiveTier()))},1500);try{let s=this.bridge.getDirectory();if(s&&typeof s.select=="function"){let h=await s.select({provider:r,model:i,reasoningEffort:o});return h&&typeof h=="object"&&h.ok===!1&&(this.lastSubmittedEffortId=null,this.setEffortPreview(null)),h}let u=this.bridge.getRemoteService();if(a){let h=u?.subagents?.selectModelByUser;if(typeof h!="function"){this.lastSubmittedEffortId=null,this.setEffortPreview(null);return}return await h({childSessionId:t,provider:r,model:i,reasoningEffort:o})}let f=u?.session?.selectModel;if(typeof f!="function"){this.lastSubmittedEffortId=null,this.setEffortPreview(null);return}return await f({sessionId:t,provider:r,model:i,reasoningEffort:o})}catch(s){return this.lastSubmittedEffortId=null,this.setEffortPreview(null),this.showBubble("\u5207\u6362\u63A8\u7406\u7B49\u7EA7\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5","error",ye),s}}async setTeamEnabled(e,t){if(this.disposed||!e)return{ok:!1};try{let i=this.bridge.getRemoteService()?.agentTeams?.setEnabled;if(typeof i=="function"){let o=await i(e,t);if(o&&typeof o=="object"&&o.ok===!1)return{ok:!1,error:o.error}}try{let a=this.ctx.get?.("configForms")?.get?.("agent-team")?.set?.("defaultEnabled",t);a&&typeof a.catch=="function"&&a.catch(()=>{})}catch{}return{ok:!0}}catch(r){return{ok:!1,error:r}}}openSubagentChat(e){if(!e||e.mode==="external")return!1;let t=Kn(e.id,e.parentId,e.mode);try{let r=this.ctx.get?.("sidebarRight");if(r&&typeof r.openResource=="function")return r.openResource(t,{kind:"subagentchat",preferNewPane:!0}),!0;if(r&&typeof r.open=="function")return r.open(t),!0;if(r&&typeof r.show=="function")return r.show(t),!0}catch{}return!1}setActiveSessionId(e){this.bridge.setActiveSessionId(e)}refreshComposer(){this.composer.refresh()}refreshIdleChatter(){this.disposed||(this.idleTimer&&(this.timers.clearTimeout(this.idleTimer),this.idleTimer=null),this.preferences.get().muteBubbles)||this.getVisualState()==="idle"&&(this.interaction.getSnapshot().bubble||(this.idleTimer=this.timers.setTimeout(()=>{this.idleTimer=null,!this.disposed&&this.getVisualState()==="idle"&&(this.preferences.get().muteBubbles||this.interaction.getSnapshot().bubble||(this.showBubble(Z(D.idleChatter),"idle",4200),this.refreshIdleChatter()))},mn)))}};function or(n){return new Ct(n)}var Mt=["slots"],At=new WeakMap;function nt(n,e){let t=r=>sr.createElement(e,{...r,runtime:n});return t.displayName=`NgpBound(${e.displayName??e.name??"Component"})`,t}function rt(n,e,t,r){let i=n.slots;if(!i)return;let o={name:e,...t},a=()=>{if(typeof i.inject=="function"){let s=i.inject(e,()=>{if(typeof i.register=="function")return i.register(o,r)});return typeof s=="function"?s:void 0}if(typeof i.register=="function"){let s=i.register(o,r);return typeof s=="function"?s:void 0}};typeof n.effect=="function"?n.effect(()=>{let s=a();return()=>{try{s?.()}catch{}}}):a()}function _t(n){if(!n||typeof n!="object")return;let e=or(n);At.set(n,e);let t=()=>{try{e.start()}catch(r){throw e.dispose(),r}return()=>{e.dispose(),At.get(n)===e&&At.delete(n)}};typeof n.effect=="function"?n.effect(t):t(),rt(n,"shell.overlay",{id:"neon-glass-pet.overlay",order:66},nt(e,qn)),rt(n,"conversation.input.left",{id:"neon-glass-pet.effort-slider",order:200},nt(e,In)),rt(n,"conversation.input.left",{id:"neon-glass-pet.team-switch",order:210},nt(e,Xt)),rt(n,"conversation.session.header.utilities",{id:"neon-glass-pet.header",order:110},nt(e,Dn));try{n.get?.("ngpDemo")?.attach?.(e)}catch{}}var ar="dsh-plugin-neon-glass-pet";typeof window<"u"&&window.__ModuleLoader__&&typeof window.__ModuleLoader__.load=="function"&&window.__ModuleLoader__.load({id:ar,factory(){return{inject:Mt,apply:_t}}});return Nr(Bi);})();
return __dshNeonGlassPet;}});
