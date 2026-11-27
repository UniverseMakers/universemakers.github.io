(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function t(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(i){if(i.ep)return;i.ep=!0;const a=t(i);fetch(i.href,a)}})();const Ns=Symbol.for("yaml.alias"),gs=Symbol.for("yaml.document"),rt=Symbol.for("yaml.map"),Ii=Symbol.for("yaml.pair"),Ze=Symbol.for("yaml.scalar"),$t=Symbol.for("yaml.seq"),Ve=Symbol.for("yaml.node.type"),gt=n=>!!n&&typeof n=="object"&&n[Ve]===Ns,Tn=n=>!!n&&typeof n=="object"&&n[Ve]===gs,rn=n=>!!n&&typeof n=="object"&&n[Ve]===rt,pe=n=>!!n&&typeof n=="object"&&n[Ve]===Ii,ne=n=>!!n&&typeof n=="object"&&n[Ve]===Ze,on=n=>!!n&&typeof n=="object"&&n[Ve]===$t;function he(n){if(n&&typeof n=="object")switch(n[Ve]){case rt:case $t:return!0}return!1}function me(n){if(n&&typeof n=="object")switch(n[Ve]){case Ns:case rt:case Ze:case $t:return!0}return!1}const Li=n=>(ne(n)||he(n))&&!!n.anchor,dt=Symbol("break visit"),tr=Symbol("skip children"),en=Symbol("remove node");function Ft(n,e){const t=nr(e);Tn(n)?At(null,n.contents,t,Object.freeze([n]))===en&&(n.contents=null):At(null,n,t,Object.freeze([]))}Ft.BREAK=dt;Ft.SKIP=tr;Ft.REMOVE=en;function At(n,e,t,s){const i=sr(n,e,t,s);if(me(i)||pe(i))return ir(n,s,i),At(n,i,t,s);if(typeof i!="symbol"){if(he(e)){s=Object.freeze(s.concat(e));for(let a=0;a<e.items.length;++a){const r=At(a,e.items[a],t,s);if(typeof r=="number")a=r-1;else{if(r===dt)return dt;r===en&&(e.items.splice(a,1),a-=1)}}}else if(pe(e)){s=Object.freeze(s.concat(e));const a=At("key",e.key,t,s);if(a===dt)return dt;a===en&&(e.key=null);const r=At("value",e.value,t,s);if(r===dt)return dt;r===en&&(e.value=null)}}return i}function nr(n){return typeof n=="object"&&(n.Collection||n.Node||n.Value)?Object.assign({Alias:n.Node,Map:n.Node,Scalar:n.Node,Seq:n.Node},n.Value&&{Map:n.Value,Scalar:n.Value,Seq:n.Value},n.Collection&&{Map:n.Collection,Seq:n.Collection},n):n}function sr(n,e,t,s){var i,a,r,o,l;if(typeof t=="function")return t(n,e,s);if(rn(e))return(i=t.Map)==null?void 0:i.call(t,n,e,s);if(on(e))return(a=t.Seq)==null?void 0:a.call(t,n,e,s);if(pe(e))return(r=t.Pair)==null?void 0:r.call(t,n,e,s);if(ne(e))return(o=t.Scalar)==null?void 0:o.call(t,n,e,s);if(gt(e))return(l=t.Alias)==null?void 0:l.call(t,n,e,s)}function ir(n,e,t){const s=e[e.length-1];if(he(s))s.items[n]=t;else if(pe(s))n==="key"?s.key=t:s.value=t;else if(Tn(s))s.contents=t;else{const i=gt(s)?"alias":"scalar";throw new Error(`Cannot replace node with ${i} parent`)}}const ar={"!":"%21",",":"%2C","[":"%5B","]":"%5D","{":"%7B","}":"%7D"},rr=n=>n.replace(/[!,[\]{}]/g,e=>ar[e]);class Te{constructor(e,t){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},Te.defaultYaml,e),this.tags=Object.assign({},Te.defaultTags,t)}clone(){const e=new Te(this.yaml,this.tags);return e.docStart=this.docStart,e}atDocument(){const e=new Te(this.yaml,this.tags);switch(this.yaml.version){case"1.1":this.atNextDocument=!0;break;case"1.2":this.atNextDocument=!1,this.yaml={explicit:Te.defaultYaml.explicit,version:"1.2"},this.tags=Object.assign({},Te.defaultTags);break}return e}add(e,t){this.atNextDocument&&(this.yaml={explicit:Te.defaultYaml.explicit,version:"1.1"},this.tags=Object.assign({},Te.defaultTags),this.atNextDocument=!1);const s=e.trim().split(/[ \t]+/),i=s.shift();switch(i){case"%TAG":{if(s.length!==2&&(t(0,"%TAG directive should contain exactly two parts"),s.length<2))return!1;const[a,r]=s;return this.tags[a]=r,!0}case"%YAML":{if(this.yaml.explicit=!0,s.length!==1)return t(0,"%YAML directive should contain exactly one part"),!1;const[a]=s;if(a==="1.1"||a==="1.2")return this.yaml.version=a,!0;{const r=/^\d+\.\d+$/.test(a);return t(6,`Unsupported YAML version ${a}`,r),!1}}default:return t(0,`Unknown directive ${i}`,!0),!1}}tagName(e,t){if(e==="!")return"!";if(e[0]!=="!")return t(`Not a valid tag: ${e}`),null;if(e[1]==="<"){const r=e.slice(2,-1);return r==="!"||r==="!!"?(t(`Verbatim tags aren't resolved, so ${e} is invalid.`),null):(e[e.length-1]!==">"&&t("Verbatim tags must end with a >"),r)}const[,s,i]=e.match(/^(.*!)([^!]*)$/s);i||t(`The ${e} tag has no suffix`);const a=this.tags[s];if(a)try{return a+decodeURIComponent(i)}catch(r){return t(String(r)),null}return s==="!"?e:(t(`Could not resolve tag: ${e}`),null)}tagString(e){for(const[t,s]of Object.entries(this.tags))if(e.startsWith(s))return t+rr(e.substring(s.length));return e[0]==="!"?e:`!<${e}>`}toString(e){const t=this.yaml.explicit?[`%YAML ${this.yaml.version||"1.2"}`]:[],s=Object.entries(this.tags);let i;if(e&&s.length>0&&me(e.contents)){const a={};Ft(e.contents,(r,o)=>{me(o)&&o.tag&&(a[o.tag]=!0)}),i=Object.keys(a)}else i=[];for(const[a,r]of s)a==="!!"&&r==="tag:yaml.org,2002:"||(!e||i.some(o=>o.startsWith(r)))&&t.push(`%TAG ${a} ${r}`);return t.join(`
`)}}Te.defaultYaml={explicit:!1,version:"1.2"};Te.defaultTags={"!!":"tag:yaml.org,2002:"};function Ni(n){if(/[\x00-\x19\s,[\]{}]/.test(n)){const t=`Anchor must not contain whitespace or control characters: ${JSON.stringify(n)}`;throw new Error(t)}return!0}function Ci(n){const e=new Set;return Ft(n,{Value(t,s){s.anchor&&e.add(s.anchor)}}),e}function Ai(n,e){for(let t=1;;++t){const s=`${n}${t}`;if(!e.has(s))return s}}function or(n,e){const t=[],s=new Map;let i=null;return{onAnchor:a=>{t.push(a),i??(i=Ci(n));const r=Ai(e,i);return i.add(r),r},setAnchors:()=>{for(const a of t){const r=s.get(a);if(typeof r=="object"&&r.anchor&&(ne(r.node)||he(r.node)))r.node.anchor=r.anchor;else{const o=new Error("Failed to resolve repeated object (this should not happen)");throw o.source=a,o}}},sourceObjects:s}}function Tt(n,e,t,s){if(s&&typeof s=="object")if(Array.isArray(s))for(let i=0,a=s.length;i<a;++i){const r=s[i],o=Tt(n,s,String(i),r);o===void 0?delete s[i]:o!==r&&(s[i]=o)}else if(s instanceof Map)for(const i of Array.from(s.keys())){const a=s.get(i),r=Tt(n,s,i,a);r===void 0?s.delete(i):r!==a&&s.set(i,r)}else if(s instanceof Set)for(const i of Array.from(s)){const a=Tt(n,s,i,i);a===void 0?s.delete(i):a!==i&&(s.delete(i),s.add(a))}else for(const[i,a]of Object.entries(s)){const r=Tt(n,s,i,a);r===void 0?delete s[i]:r!==a&&(s[i]=r)}return n.call(e,t,s)}function Ue(n,e,t){if(Array.isArray(n))return n.map((s,i)=>Ue(s,String(i),t));if(n&&typeof n.toJSON=="function"){if(!t||!Li(n))return n.toJSON(e,t);const s={aliasCount:0,count:1,res:void 0};t.anchors.set(n,s),t.onCreate=a=>{s.res=a,delete t.onCreate};const i=n.toJSON(e,t);return t.onCreate&&t.onCreate(i),i}return typeof n=="bigint"&&!(t!=null&&t.keep)?Number(n):n}class Cs{constructor(e){Object.defineProperty(this,Ve,{value:e})}clone(){const e=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(e.range=this.range.slice()),e}toJS(e,{mapAsMap:t,maxAliasCount:s,onAnchor:i,reviver:a}={}){if(!Tn(e))throw new TypeError("A document argument is required");const r={anchors:new Map,doc:e,keep:!0,mapAsMap:t===!0,mapKeyWarned:!1,maxAliasCount:typeof s=="number"?s:100},o=Ue(this,"",r);if(typeof i=="function")for(const{count:l,res:c}of r.anchors.values())i(c,l);return typeof a=="function"?Tt(a,{"":o},"",o):o}}class As extends Cs{constructor(e){super(Ns),this.source=e,Object.defineProperty(this,"tag",{set(){throw new Error("Alias nodes cannot have tags")}})}resolve(e,t){let s;t!=null&&t.aliasResolveCache?s=t.aliasResolveCache:(s=[],Ft(e,{Node:(a,r)=>{(gt(r)||Li(r))&&s.push(r)}}),t&&(t.aliasResolveCache=s));let i;for(const a of s){if(a===this)break;a.anchor===this.source&&(i=a)}return i}toJSON(e,t){if(!t)return{source:this.source};const{anchors:s,doc:i,maxAliasCount:a}=t,r=this.resolve(i,t);if(!r){const l=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new ReferenceError(l)}let o=s.get(r);if(o||(Ue(r,null,t),o=s.get(r)),(o==null?void 0:o.res)===void 0){const l="This should not happen: Alias anchor was not resolved?";throw new ReferenceError(l)}if(a>=0&&(o.count+=1,o.aliasCount===0&&(o.aliasCount=Sn(i,r,s)),o.count*o.aliasCount>a)){const l="Excessive alias count indicates a resource exhaustion attack";throw new ReferenceError(l)}return o.res}toString(e,t,s){const i=`*${this.source}`;if(e){if(Ni(this.source),e.options.verifyAliasOrder&&!e.anchors.has(this.source)){const a=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new Error(a)}if(e.implicitKey)return`${i} `}return i}}function Sn(n,e,t){if(gt(e)){const s=e.resolve(n),i=t&&s&&t.get(s);return i?i.count*i.aliasCount:0}else if(he(e)){let s=0;for(const i of e.items){const a=Sn(n,i,t);a>s&&(s=a)}return s}else if(pe(e)){const s=Sn(n,e.key,t),i=Sn(n,e.value,t);return Math.max(s,i)}return 1}const Ti=n=>!n||typeof n!="function"&&typeof n!="object";class V extends Cs{constructor(e){super(Ze),this.value=e}toJSON(e,t){return t!=null&&t.keep?this.value:Ue(this.value,e,t)}toString(){return String(this.value)}}V.BLOCK_FOLDED="BLOCK_FOLDED";V.BLOCK_LITERAL="BLOCK_LITERAL";V.PLAIN="PLAIN";V.QUOTE_DOUBLE="QUOTE_DOUBLE";V.QUOTE_SINGLE="QUOTE_SINGLE";const lr="tag:yaml.org,2002:";function cr(n,e,t){if(e){const s=t.filter(a=>a.tag===e),i=s.find(a=>!a.format)??s[0];if(!i)throw new Error(`Tag ${e} not found`);return i}return t.find(s=>{var i;return((i=s.identify)==null?void 0:i.call(s,n))&&!s.format})}function nn(n,e,t){var f,p,m;if(Tn(n)&&(n=n.contents),me(n))return n;if(pe(n)){const y=(p=(f=t.schema[rt]).createNode)==null?void 0:p.call(f,t.schema,null,t);return y.items.push(n),y}(n instanceof String||n instanceof Number||n instanceof Boolean||typeof BigInt<"u"&&n instanceof BigInt)&&(n=n.valueOf());const{aliasDuplicateObjects:s,onAnchor:i,onTagObj:a,schema:r,sourceObjects:o}=t;let l;if(s&&n&&typeof n=="object"){if(l=o.get(n),l)return l.anchor??(l.anchor=i(n)),new As(l.anchor);l={anchor:null,node:null},o.set(n,l)}e!=null&&e.startsWith("!!")&&(e=lr+e.slice(2));let c=cr(n,e,r.tags);if(!c){if(n&&typeof n.toJSON=="function"&&(n=n.toJSON()),!n||typeof n!="object"){const y=new V(n);return l&&(l.node=y),y}c=n instanceof Map?r[rt]:Symbol.iterator in Object(n)?r[$t]:r[rt]}a&&(a(c),delete t.onTagObj);const u=c!=null&&c.createNode?c.createNode(t.schema,n,t):typeof((m=c==null?void 0:c.nodeClass)==null?void 0:m.from)=="function"?c.nodeClass.from(t.schema,n,t):new V(n);return e?u.tag=e:c.default||(u.tag=c.tag),l&&(l.node=u),u}function In(n,e,t){let s=t;for(let i=e.length-1;i>=0;--i){const a=e[i];if(typeof a=="number"&&Number.isInteger(a)&&a>=0){const r=[];r[a]=s,s=r}else s=new Map([[a,s]])}return nn(s,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw new Error("This should not happen, please report a bug.")},schema:n,sourceObjects:new Map})}const Xt=n=>n==null||typeof n=="object"&&!!n[Symbol.iterator]().next().done;class Mi extends Cs{constructor(e,t){super(e),Object.defineProperty(this,"schema",{value:t,configurable:!0,enumerable:!1,writable:!0})}clone(e){const t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return e&&(t.schema=e),t.items=t.items.map(s=>me(s)||pe(s)?s.clone(e):s),this.range&&(t.range=this.range.slice()),t}addIn(e,t){if(Xt(e))this.add(t);else{const[s,...i]=e,a=this.get(s,!0);if(he(a))a.addIn(i,t);else if(a===void 0&&this.schema)this.set(s,In(this.schema,i,t));else throw new Error(`Expected YAML collection at ${s}. Remaining path: ${i}`)}}deleteIn(e){const[t,...s]=e;if(s.length===0)return this.delete(t);const i=this.get(t,!0);if(he(i))return i.deleteIn(s);throw new Error(`Expected YAML collection at ${t}. Remaining path: ${s}`)}getIn(e,t){const[s,...i]=e,a=this.get(s,!0);return i.length===0?!t&&ne(a)?a.value:a:he(a)?a.getIn(i,t):void 0}hasAllNullValues(e){return this.items.every(t=>{if(!pe(t))return!1;const s=t.value;return s==null||e&&ne(s)&&s.value==null&&!s.commentBefore&&!s.comment&&!s.tag})}hasIn(e){const[t,...s]=e;if(s.length===0)return this.has(t);const i=this.get(t,!0);return he(i)?i.hasIn(s):!1}setIn(e,t){const[s,...i]=e;if(i.length===0)this.set(s,t);else{const a=this.get(s,!0);if(he(a))a.setIn(i,t);else if(a===void 0&&this.schema)this.set(s,In(this.schema,i,t));else throw new Error(`Expected YAML collection at ${s}. Remaining path: ${i}`)}}}const ur=n=>n.replace(/^(?!$)(?: $)?/gm,"#");function et(n,e){return/^\n+$/.test(n)?n.substring(1):e?n.replace(/^(?! *$)/gm,e):n}const ft=(n,e,t)=>n.endsWith(`
`)?et(t,e):t.includes(`
`)?`
`+et(t,e):(n.endsWith(" ")?"":" ")+t,Oi="flow",ys="block",kn="quoted";function Mn(n,e,t="flow",{indentAtStart:s,lineWidth:i=80,minContentWidth:a=20,onFold:r,onOverflow:o}={}){if(!i||i<0)return n;i<a&&(a=0);const l=Math.max(1+a,1+i-e.length);if(n.length<=l)return n;const c=[],u={};let f=i-e.length;typeof s=="number"&&(s>i-Math.max(2,a)?c.push(0):f=i-s);let p,m,y=!1,h=-1,g=-1,S=-1;t===ys&&(h=ei(n,h,e.length),h!==-1&&(f=h+l));for(let E;E=n[h+=1];){if(t===kn&&E==="\\"){switch(g=h,n[h+1]){case"x":h+=3;break;case"u":h+=5;break;case"U":h+=9;break;default:h+=1}S=h}if(E===`
`)t===ys&&(h=ei(n,h,e.length)),f=h+e.length+l,p=void 0;else{if(E===" "&&m&&m!==" "&&m!==`
`&&m!=="	"){const k=n[h+1];k&&k!==" "&&k!==`
`&&k!=="	"&&(p=h)}if(h>=f)if(p)c.push(p),f=p+l,p=void 0;else if(t===kn){for(;m===" "||m==="	";)m=E,E=n[h+=1],y=!0;const k=h>S+1?h-2:g-1;if(u[k])return n;c.push(k),u[k]=!0,f=k+l,p=void 0}else y=!0}m=E}if(y&&o&&o(),c.length===0)return n;r&&r();let _=n.slice(0,c[0]);for(let E=0;E<c.length;++E){const k=c[E],N=c[E+1]||n.length;k===0?_=`
${e}${n.slice(0,N)}`:(t===kn&&u[k]&&(_+=`${n[k]}\\`),_+=`
${e}${n.slice(k+1,N)}`)}return _}function ei(n,e,t){let s=e,i=e+1,a=n[i];for(;a===" "||a==="	";)if(e<i+t)a=n[++e];else{do a=n[++e];while(a&&a!==`
`);s=e,i=e+1,a=n[i]}return s}const On=(n,e)=>({indentAtStart:e?n.indent.length:n.indentAtStart,lineWidth:n.options.lineWidth,minContentWidth:n.options.minContentWidth}),xn=n=>/^(%|---|\.\.\.)/m.test(n);function dr(n,e,t){if(!e||e<0)return!1;const s=e-t,i=n.length;if(i<=s)return!1;for(let a=0,r=0;a<i;++a)if(n[a]===`
`){if(a-r>s)return!0;if(r=a+1,i-r<=s)return!1}return!0}function tn(n,e){const t=JSON.stringify(n);if(e.options.doubleQuotedAsJSON)return t;const{implicitKey:s}=e,i=e.options.doubleQuotedMinMultiLineLength,a=e.indent||(xn(n)?"  ":"");let r="",o=0;for(let l=0,c=t[l];c;c=t[++l])if(c===" "&&t[l+1]==="\\"&&t[l+2]==="n"&&(r+=t.slice(o,l)+"\\ ",l+=1,o=l,c="\\"),c==="\\")switch(t[l+1]){case"u":{r+=t.slice(o,l);const u=t.substr(l+2,4);switch(u){case"0000":r+="\\0";break;case"0007":r+="\\a";break;case"000b":r+="\\v";break;case"001b":r+="\\e";break;case"0085":r+="\\N";break;case"00a0":r+="\\_";break;case"2028":r+="\\L";break;case"2029":r+="\\P";break;default:u.substr(0,2)==="00"?r+="\\x"+u.substr(2):r+=t.substr(l,6)}l+=5,o=l+1}break;case"n":if(s||t[l+2]==='"'||t.length<i)l+=1;else{for(r+=t.slice(o,l)+`

`;t[l+2]==="\\"&&t[l+3]==="n"&&t[l+4]!=='"';)r+=`
`,l+=2;r+=a,t[l+2]===" "&&(r+="\\"),l+=1,o=l+1}break;default:l+=1}return r=o?r+t.slice(o):t,s?r:Mn(r,a,kn,On(e,!1))}function bs(n,e){if(e.options.singleQuote===!1||e.implicitKey&&n.includes(`
`)||/[ \t]\n|\n[ \t]/.test(n))return tn(n,e);const t=e.indent||(xn(n)?"  ":""),s="'"+n.replace(/'/g,"''").replace(/\n+/g,`$&
${t}`)+"'";return e.implicitKey?s:Mn(s,t,Oi,On(e,!1))}function Mt(n,e){const{singleQuote:t}=e.options;let s;if(t===!1)s=tn;else{const i=n.includes('"'),a=n.includes("'");i&&!a?s=bs:a&&!i?s=tn:s=t?bs:tn}return s(n,e)}let vs;try{vs=new RegExp(`(^|(?<!
))
+(?!
|$)`,"g")}catch{vs=/\n+(?!\n|$)/g}function En({comment:n,type:e,value:t},s,i,a){const{blockQuote:r,commentString:o,lineWidth:l}=s.options;if(!r||/\n[\t ]+$/.test(t))return Mt(t,s);const c=s.indent||(s.forceBlockIndent||xn(t)?"  ":""),u=r==="literal"?!0:r==="folded"||e===V.BLOCK_FOLDED?!1:e===V.BLOCK_LITERAL?!0:!dr(t,l,c.length);if(!t)return u?`|
`:`>
`;let f,p;for(p=t.length;p>0;--p){const N=t[p-1];if(N!==`
`&&N!=="	"&&N!==" ")break}let m=t.substring(p);const y=m.indexOf(`
`);y===-1?f="-":t===m||y!==m.length-1?(f="+",a&&a()):f="",m&&(t=t.slice(0,-m.length),m[m.length-1]===`
`&&(m=m.slice(0,-1)),m=m.replace(vs,`$&${c}`));let h=!1,g,S=-1;for(g=0;g<t.length;++g){const N=t[g];if(N===" ")h=!0;else if(N===`
`)S=g;else break}let _=t.substring(0,S<g?S+1:g);_&&(t=t.substring(_.length),_=_.replace(/\n+/g,`$&${c}`));let k=(h?c?"2":"1":"")+f;if(n&&(k+=" "+o(n.replace(/ ?[\r\n]+/g," ")),i&&i()),!u){const N=t.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,"$1$2").replace(/\n+/g,`$&${c}`);let I=!1;const T=On(s,!0);r!=="folded"&&e!==V.BLOCK_FOLDED&&(T.onOverflow=()=>{I=!0});const b=Mn(`${_}${N}${m}`,c,ys,T);if(!I)return`>${k}
${c}${b}`}return t=t.replace(/\n+/g,`$&${c}`),`|${k}
${c}${_}${t}${m}`}function fr(n,e,t,s){const{type:i,value:a}=n,{actualString:r,implicitKey:o,indent:l,indentStep:c,inFlow:u}=e;if(o&&a.includes(`
`)||u&&/[[\]{},]/.test(a))return Mt(a,e);if(/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(a))return o||u||!a.includes(`
`)?Mt(a,e):En(n,e,t,s);if(!o&&!u&&i!==V.PLAIN&&a.includes(`
`))return En(n,e,t,s);if(xn(a)){if(l==="")return e.forceBlockIndent=!0,En(n,e,t,s);if(o&&l===c)return Mt(a,e)}const f=a.replace(/\n+/g,`$&
${l}`);if(r){const p=h=>{var g;return h.default&&h.tag!=="tag:yaml.org,2002:str"&&((g=h.test)==null?void 0:g.test(f))},{compat:m,tags:y}=e.doc.schema;if(y.some(p)||m!=null&&m.some(p))return Mt(a,e)}return o?f:Mn(f,l,Oi,On(e,!1))}function Ts(n,e,t,s){const{implicitKey:i,inFlow:a}=e,r=typeof n.value=="string"?n:Object.assign({},n,{value:String(n.value)});let{type:o}=n;o!==V.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(r.value)&&(o=V.QUOTE_DOUBLE);const l=u=>{switch(u){case V.BLOCK_FOLDED:case V.BLOCK_LITERAL:return i||a?Mt(r.value,e):En(r,e,t,s);case V.QUOTE_DOUBLE:return tn(r.value,e);case V.QUOTE_SINGLE:return bs(r.value,e);case V.PLAIN:return fr(r,e,t,s);default:return null}};let c=l(o);if(c===null){const{defaultKeyType:u,defaultStringType:f}=e.options,p=i&&u||f;if(c=l(p),c===null)throw new Error(`Unsupported default string type ${p}`)}return c}function xi(n,e){const t=Object.assign({blockQuote:!0,commentString:ur,defaultKeyType:null,defaultStringType:"PLAIN",directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:"false",flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:"null",simpleKeys:!1,singleQuote:null,trailingComma:!1,trueStr:"true",verifyAliasOrder:!0},n.schema.toStringOptions,e);let s;switch(t.collectionStyle){case"block":s=!1;break;case"flow":s=!0;break;default:s=null}return{anchors:new Set,doc:n,flowCollectionPadding:t.flowCollectionPadding?" ":"",indent:"",indentStep:typeof t.indent=="number"?" ".repeat(t.indent):"  ",inFlow:s,options:t}}function hr(n,e){var i;if(e.tag){const a=n.filter(r=>r.tag===e.tag);if(a.length>0)return a.find(r=>r.format===e.format)??a[0]}let t,s;if(ne(e)){s=e.value;let a=n.filter(r=>{var o;return(o=r.identify)==null?void 0:o.call(r,s)});if(a.length>1){const r=a.filter(o=>o.test);r.length>0&&(a=r)}t=a.find(r=>r.format===e.format)??a.find(r=>!r.format)}else s=e,t=n.find(a=>a.nodeClass&&s instanceof a.nodeClass);if(!t){const a=((i=s==null?void 0:s.constructor)==null?void 0:i.name)??(s===null?"null":typeof s);throw new Error(`Tag not resolved for ${a} value`)}return t}function mr(n,e,{anchors:t,doc:s}){if(!s.directives)return"";const i=[],a=(ne(n)||he(n))&&n.anchor;a&&Ni(a)&&(t.add(a),i.push(`&${a}`));const r=n.tag??(e.default?null:e.tag);return r&&i.push(s.directives.tagString(r)),i.join(" ")}function Pt(n,e,t,s){var l;if(pe(n))return n.toString(e,t,s);if(gt(n)){if(e.doc.directives)return n.toString(e);if((l=e.resolvedAliases)!=null&&l.has(n))throw new TypeError("Cannot stringify circular structure without alias nodes");e.resolvedAliases?e.resolvedAliases.add(n):e.resolvedAliases=new Set([n]),n=n.resolve(e.doc)}let i;const a=me(n)?n:e.doc.createNode(n,{onTagObj:c=>i=c});i??(i=hr(e.doc.schema.tags,a));const r=mr(a,i,e);r.length>0&&(e.indentAtStart=(e.indentAtStart??0)+r.length+1);const o=typeof i.stringify=="function"?i.stringify(a,e,t,s):ne(a)?Ts(a,e,t,s):a.toString(e,t,s);return r?ne(a)||o[0]==="{"||o[0]==="["?`${r} ${o}`:`${r}
${e.indent}${o}`:o}function pr({key:n,value:e},t,s,i){const{allNullValues:a,doc:r,indent:o,indentStep:l,options:{commentString:c,indentSeq:u,simpleKeys:f}}=t;let p=me(n)&&n.comment||null;if(f){if(p)throw new Error("With simple keys, key nodes cannot have comments");if(he(n)||!me(n)&&typeof n=="object"){const T="With simple keys, collection cannot be used as a key value";throw new Error(T)}}let m=!f&&(!n||p&&e==null&&!t.inFlow||he(n)||(ne(n)?n.type===V.BLOCK_FOLDED||n.type===V.BLOCK_LITERAL:typeof n=="object"));t=Object.assign({},t,{allNullValues:!1,implicitKey:!m&&(f||!a),indent:o+l});let y=!1,h=!1,g=Pt(n,t,()=>y=!0,()=>h=!0);if(!m&&!t.inFlow&&g.length>1024){if(f)throw new Error("With simple keys, single line scalar must not span more than 1024 characters");m=!0}if(t.inFlow){if(a||e==null)return y&&s&&s(),g===""?"?":m?`? ${g}`:g}else if(a&&!f||e==null&&m)return g=`? ${g}`,p&&!y?g+=ft(g,t.indent,c(p)):h&&i&&i(),g;y&&(p=null),m?(p&&(g+=ft(g,t.indent,c(p))),g=`? ${g}
${o}:`):(g=`${g}:`,p&&(g+=ft(g,t.indent,c(p))));let S,_,E;me(e)?(S=!!e.spaceBefore,_=e.commentBefore,E=e.comment):(S=!1,_=null,E=null,e&&typeof e=="object"&&(e=r.createNode(e))),t.implicitKey=!1,!m&&!p&&ne(e)&&(t.indentAtStart=g.length+1),h=!1,!u&&l.length>=2&&!t.inFlow&&!m&&on(e)&&!e.flow&&!e.tag&&!e.anchor&&(t.indent=t.indent.substring(2));let k=!1;const N=Pt(e,t,()=>k=!0,()=>h=!0);let I=" ";if(p||S||_){if(I=S?`
`:"",_){const T=c(_);I+=`
${et(T,t.indent)}`}N===""&&!t.inFlow?I===`
`&&E&&(I=`

`):I+=`
${t.indent}`}else if(!m&&he(e)){const T=N[0],b=N.indexOf(`
`),O=b!==-1,q=t.inFlow??e.flow??e.items.length===0;if(O||!q){let x=!1;if(O&&(T==="&"||T==="!")){let D=N.indexOf(" ");T==="&"&&D!==-1&&D<b&&N[D+1]==="!"&&(D=N.indexOf(" ",D+1)),(D===-1||b<D)&&(x=!0)}x||(I=`
${t.indent}`)}}else(N===""||N[0]===`
`)&&(I="");return g+=I+N,t.inFlow?k&&s&&s():E&&!k?g+=ft(g,t.indent,c(E)):h&&i&&i(),g}function Pi(n,e){(n==="debug"||n==="warn")&&console.warn(e)}const pn="<<",tt={identify:n=>n===pn||typeof n=="symbol"&&n.description===pn,default:"key",tag:"tag:yaml.org,2002:merge",test:/^<<$/,resolve:()=>Object.assign(new V(Symbol(pn)),{addToJSMap:Ri}),stringify:()=>pn},gr=(n,e)=>(tt.identify(e)||ne(e)&&(!e.type||e.type===V.PLAIN)&&tt.identify(e.value))&&(n==null?void 0:n.doc.schema.tags.some(t=>t.tag===tt.tag&&t.default));function Ri(n,e,t){if(t=n&&gt(t)?t.resolve(n.doc):t,on(t))for(const s of t.items)Jn(n,e,s);else if(Array.isArray(t))for(const s of t)Jn(n,e,s);else Jn(n,e,t)}function Jn(n,e,t){const s=n&&gt(t)?t.resolve(n.doc):t;if(!rn(s))throw new Error("Merge sources must be maps or map aliases");const i=s.toJSON(null,n,Map);for(const[a,r]of i)e instanceof Map?e.has(a)||e.set(a,r):e instanceof Set?e.add(a):Object.prototype.hasOwnProperty.call(e,a)||Object.defineProperty(e,a,{value:r,writable:!0,enumerable:!0,configurable:!0});return e}function $i(n,e,{key:t,value:s}){if(me(t)&&t.addToJSMap)t.addToJSMap(n,e,s);else if(gr(n,t))Ri(n,e,s);else{const i=Ue(t,"",n);if(e instanceof Map)e.set(i,Ue(s,i,n));else if(e instanceof Set)e.add(i);else{const a=yr(t,i,n),r=Ue(s,a,n);a in e?Object.defineProperty(e,a,{value:r,writable:!0,enumerable:!0,configurable:!0}):e[a]=r}}return e}function yr(n,e,t){if(e===null)return"";if(typeof e!="object")return String(e);if(me(n)&&(t!=null&&t.doc)){const s=xi(t.doc,{});s.anchors=new Set;for(const a of t.anchors.keys())s.anchors.add(a.anchor);s.inFlow=!0,s.inStringifyKey=!0;const i=n.toString(s);if(!t.mapKeyWarned){let a=JSON.stringify(i);a.length>40&&(a=a.substring(0,36)+'..."'),Pi(t.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${a}. Set mapAsMap: true to use object keys.`),t.mapKeyWarned=!0}return i}return JSON.stringify(e)}function Ms(n,e,t){const s=nn(n,void 0,t),i=nn(e,void 0,t);return new Me(s,i)}class Me{constructor(e,t=null){Object.defineProperty(this,Ve,{value:Ii}),this.key=e,this.value=t}clone(e){let{key:t,value:s}=this;return me(t)&&(t=t.clone(e)),me(s)&&(s=s.clone(e)),new Me(t,s)}toJSON(e,t){const s=t!=null&&t.mapAsMap?new Map:{};return $i(t,s,this)}toString(e,t,s){return e!=null&&e.doc?pr(this,e,t,s):JSON.stringify(this)}}function Fi(n,e,t){return(e.inFlow??n.flow?vr:br)(n,e,t)}function br({comment:n,items:e},t,{blockItemPrefix:s,flowChars:i,itemIndent:a,onChompKeep:r,onComment:o}){const{indent:l,options:{commentString:c}}=t,u=Object.assign({},t,{indent:a,type:null});let f=!1;const p=[];for(let y=0;y<e.length;++y){const h=e[y];let g=null;if(me(h))!f&&h.spaceBefore&&p.push(""),Ln(t,p,h.commentBefore,f),h.comment&&(g=h.comment);else if(pe(h)){const _=me(h.key)?h.key:null;_&&(!f&&_.spaceBefore&&p.push(""),Ln(t,p,_.commentBefore,f))}f=!1;let S=Pt(h,u,()=>g=null,()=>f=!0);g&&(S+=ft(S,a,c(g))),f&&g&&(f=!1),p.push(s+S)}let m;if(p.length===0)m=i.start+i.end;else{m=p[0];for(let y=1;y<p.length;++y){const h=p[y];m+=h?`
${l}${h}`:`
`}}return n?(m+=`
`+et(c(n),l),o&&o()):f&&r&&r(),m}function vr({items:n},e,{flowChars:t,itemIndent:s}){const{indent:i,indentStep:a,flowCollectionPadding:r,options:{commentString:o}}=e;s+=a;const l=Object.assign({},e,{indent:s,inFlow:!0,type:null});let c=!1,u=0;const f=[];for(let y=0;y<n.length;++y){const h=n[y];let g=null;if(me(h))h.spaceBefore&&f.push(""),Ln(e,f,h.commentBefore,!1),h.comment&&(g=h.comment);else if(pe(h)){const _=me(h.key)?h.key:null;_&&(_.spaceBefore&&f.push(""),Ln(e,f,_.commentBefore,!1),_.comment&&(c=!0));const E=me(h.value)?h.value:null;E?(E.comment&&(g=E.comment),E.commentBefore&&(c=!0)):h.value==null&&(_!=null&&_.comment)&&(g=_.comment)}g&&(c=!0);let S=Pt(h,l,()=>g=null);c||(c=f.length>u||S.includes(`
`)),y<n.length-1?S+=",":e.options.trailingComma&&(e.options.lineWidth>0&&(c||(c=f.reduce((_,E)=>_+E.length+2,2)+(S.length+2)>e.options.lineWidth)),c&&(S+=",")),g&&(S+=ft(S,s,o(g))),f.push(S),u=f.length}const{start:p,end:m}=t;if(f.length===0)return p+m;if(!c){const y=f.reduce((h,g)=>h+g.length+2,2);c=e.options.lineWidth>0&&y>e.options.lineWidth}if(c){let y=p;for(const h of f)y+=h?`
${a}${i}${h}`:`
`;return`${y}
${i}${m}`}else return`${p}${r}${f.join(" ")}${r}${m}`}function Ln({indent:n,options:{commentString:e}},t,s,i){if(s&&i&&(s=s.replace(/^\n+/,"")),s){const a=et(e(s),n);t.push(a.trimStart())}}function ht(n,e){const t=ne(e)?e.value:e;for(const s of n)if(pe(s)&&(s.key===e||s.key===t||ne(s.key)&&s.key.value===t))return s}class Fe extends Mi{static get tagName(){return"tag:yaml.org,2002:map"}constructor(e){super(rt,e),this.items=[]}static from(e,t,s){const{keepUndefined:i,replacer:a}=s,r=new this(e),o=(l,c)=>{if(typeof a=="function")c=a.call(t,l,c);else if(Array.isArray(a)&&!a.includes(l))return;(c!==void 0||i)&&r.items.push(Ms(l,c,s))};if(t instanceof Map)for(const[l,c]of t)o(l,c);else if(t&&typeof t=="object")for(const l of Object.keys(t))o(l,t[l]);return typeof e.sortMapEntries=="function"&&r.items.sort(e.sortMapEntries),r}add(e,t){var r;let s;pe(e)?s=e:!e||typeof e!="object"||!("key"in e)?s=new Me(e,e==null?void 0:e.value):s=new Me(e.key,e.value);const i=ht(this.items,s.key),a=(r=this.schema)==null?void 0:r.sortMapEntries;if(i){if(!t)throw new Error(`Key ${s.key} already set`);ne(i.value)&&Ti(s.value)?i.value.value=s.value:i.value=s.value}else if(a){const o=this.items.findIndex(l=>a(s,l)<0);o===-1?this.items.push(s):this.items.splice(o,0,s)}else this.items.push(s)}delete(e){const t=ht(this.items,e);return t?this.items.splice(this.items.indexOf(t),1).length>0:!1}get(e,t){const s=ht(this.items,e),i=s==null?void 0:s.value;return(!t&&ne(i)?i.value:i)??void 0}has(e){return!!ht(this.items,e)}set(e,t){this.add(new Me(e,t),!0)}toJSON(e,t,s){const i=s?new s:t!=null&&t.mapAsMap?new Map:{};t!=null&&t.onCreate&&t.onCreate(i);for(const a of this.items)$i(t,i,a);return i}toString(e,t,s){if(!e)return JSON.stringify(this);for(const i of this.items)if(!pe(i))throw new Error(`Map items must all be pairs; found ${JSON.stringify(i)} instead`);return!e.allNullValues&&this.hasAllNullValues(!1)&&(e=Object.assign({},e,{allNullValues:!0})),Fi(this,e,{blockItemPrefix:"",flowChars:{start:"{",end:"}"},itemIndent:e.indent||"",onChompKeep:s,onComment:t})}}const Bt={collection:"map",default:!0,nodeClass:Fe,tag:"tag:yaml.org,2002:map",resolve(n,e){return rn(n)||e("Expected a mapping for this tag"),n},createNode:(n,e,t)=>Fe.from(n,e,t)};class pt extends Mi{static get tagName(){return"tag:yaml.org,2002:seq"}constructor(e){super($t,e),this.items=[]}add(e){this.items.push(e)}delete(e){const t=gn(e);return typeof t!="number"?!1:this.items.splice(t,1).length>0}get(e,t){const s=gn(e);if(typeof s!="number")return;const i=this.items[s];return!t&&ne(i)?i.value:i}has(e){const t=gn(e);return typeof t=="number"&&t<this.items.length}set(e,t){const s=gn(e);if(typeof s!="number")throw new Error(`Expected a valid index, not ${e}.`);const i=this.items[s];ne(i)&&Ti(t)?i.value=t:this.items[s]=t}toJSON(e,t){const s=[];t!=null&&t.onCreate&&t.onCreate(s);let i=0;for(const a of this.items)s.push(Ue(a,String(i++),t));return s}toString(e,t,s){return e?Fi(this,e,{blockItemPrefix:"- ",flowChars:{start:"[",end:"]"},itemIndent:(e.indent||"")+"  ",onChompKeep:s,onComment:t}):JSON.stringify(this)}static from(e,t,s){const{replacer:i}=s,a=new this(e);if(t&&Symbol.iterator in Object(t)){let r=0;for(let o of t){if(typeof i=="function"){const l=t instanceof Set?o:String(r++);o=i.call(t,l,o)}a.items.push(nn(o,void 0,s))}}return a}}function gn(n){let e=ne(n)?n.value:n;return e&&typeof e=="string"&&(e=Number(e)),typeof e=="number"&&Number.isInteger(e)&&e>=0?e:null}const Ut={collection:"seq",default:!0,nodeClass:pt,tag:"tag:yaml.org,2002:seq",resolve(n,e){return on(n)||e("Expected a sequence for this tag"),n},createNode:(n,e,t)=>pt.from(n,e,t)},Pn={identify:n=>typeof n=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:n=>n,stringify(n,e,t,s){return e=Object.assign({actualString:!0},e),Ts(n,e,t,s)}},Rn={identify:n=>n==null,createNode:()=>new V(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new V(null),stringify:({source:n},e)=>typeof n=="string"&&Rn.test.test(n)?n:e.options.nullStr},Os={identify:n=>typeof n=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:n=>new V(n[0]==="t"||n[0]==="T"),stringify({source:n,value:e},t){if(n&&Os.test.test(n)){const s=n[0]==="t"||n[0]==="T";if(e===s)return n}return e?t.options.trueStr:t.options.falseStr}};function Ye({format:n,minFractionDigits:e,tag:t,value:s}){if(typeof s=="bigint")return String(s);const i=typeof s=="number"?s:Number(s);if(!isFinite(i))return isNaN(i)?".nan":i<0?"-.inf":".inf";let a=Object.is(s,-0)?"-0":JSON.stringify(s);if(!n&&e&&(!t||t==="tag:yaml.org,2002:float")&&/^\d/.test(a)){let r=a.indexOf(".");r<0&&(r=a.length,a+=".");let o=e-(a.length-r-1);for(;o-- >0;)a+="0"}return a}const Bi={identify:n=>typeof n=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:n=>n.slice(-3).toLowerCase()==="nan"?NaN:n[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:Ye},Ui={identify:n=>typeof n=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:n=>parseFloat(n),stringify(n){const e=Number(n.value);return isFinite(e)?e.toExponential():Ye(n)}},Vi={identify:n=>typeof n=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(n){const e=new V(parseFloat(n)),t=n.indexOf(".");return t!==-1&&n[n.length-1]==="0"&&(e.minFractionDigits=n.length-t-1),e},stringify:Ye},$n=n=>typeof n=="bigint"||Number.isInteger(n),xs=(n,e,t,{intAsBigInt:s})=>s?BigInt(n):parseInt(n.substring(e),t);function Di(n,e,t){const{value:s}=n;return $n(s)&&s>=0?t+s.toString(e):Ye(n)}const Hi={identify:n=>$n(n)&&n>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^0o[0-7]+$/,resolve:(n,e,t)=>xs(n,2,8,t),stringify:n=>Di(n,8,"0o")},ji={identify:$n,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9]+$/,resolve:(n,e,t)=>xs(n,0,10,t),stringify:Ye},qi={identify:n=>$n(n)&&n>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^0x[0-9a-fA-F]+$/,resolve:(n,e,t)=>xs(n,2,16,t),stringify:n=>Di(n,16,"0x")},wr=[Bt,Ut,Pn,Rn,Os,Hi,ji,qi,Bi,Ui,Vi];function ti(n){return typeof n=="bigint"||Number.isInteger(n)}const yn=({value:n})=>JSON.stringify(n),_r=[{identify:n=>typeof n=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:n=>n,stringify:yn},{identify:n=>n==null,createNode:()=>new V(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^null$/,resolve:()=>null,stringify:yn},{identify:n=>typeof n=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^true$|^false$/,resolve:n=>n==="true",stringify:yn},{identify:ti,default:!0,tag:"tag:yaml.org,2002:int",test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(n,e,{intAsBigInt:t})=>t?BigInt(n):parseInt(n,10),stringify:({value:n})=>ti(n)?n.toString():JSON.stringify(n)},{identify:n=>typeof n=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:n=>parseFloat(n),stringify:yn}],Sr={default:!0,tag:"",test:/^/,resolve(n,e){return e(`Unresolved plain scalar ${JSON.stringify(n)}`),n}},kr=[Bt,Ut].concat(_r,Sr),Ps={identify:n=>n instanceof Uint8Array,default:!1,tag:"tag:yaml.org,2002:binary",resolve(n,e){if(typeof atob=="function"){const t=atob(n.replace(/[\n\r]/g,"")),s=new Uint8Array(t.length);for(let i=0;i<t.length;++i)s[i]=t.charCodeAt(i);return s}else return e("This environment does not support reading binary tags; either Buffer or atob is required"),n},stringify({comment:n,type:e,value:t},s,i,a){if(!t)return"";const r=t;let o;if(typeof btoa=="function"){let l="";for(let c=0;c<r.length;++c)l+=String.fromCharCode(r[c]);o=btoa(l)}else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");if(e??(e=V.BLOCK_LITERAL),e!==V.QUOTE_DOUBLE){const l=Math.max(s.options.lineWidth-s.indent.length,s.options.minContentWidth),c=Math.ceil(o.length/l),u=new Array(c);for(let f=0,p=0;f<c;++f,p+=l)u[f]=o.substr(p,l);o=u.join(e===V.BLOCK_LITERAL?`
`:" ")}return Ts({comment:n,type:e,value:o},s,i,a)}};function Ki(n,e){if(on(n))for(let t=0;t<n.items.length;++t){let s=n.items[t];if(!pe(s)){if(rn(s)){s.items.length>1&&e("Each pair must have its own sequence indicator");const i=s.items[0]||new Me(new V(null));if(s.commentBefore&&(i.key.commentBefore=i.key.commentBefore?`${s.commentBefore}
${i.key.commentBefore}`:s.commentBefore),s.comment){const a=i.value??i.key;a.comment=a.comment?`${s.comment}
${a.comment}`:s.comment}s=i}n.items[t]=pe(s)?s:new Me(s)}}else e("Expected a sequence for this tag");return n}function Gi(n,e,t){const{replacer:s}=t,i=new pt(n);i.tag="tag:yaml.org,2002:pairs";let a=0;if(e&&Symbol.iterator in Object(e))for(let r of e){typeof s=="function"&&(r=s.call(e,String(a++),r));let o,l;if(Array.isArray(r))if(r.length===2)o=r[0],l=r[1];else throw new TypeError(`Expected [key, value] tuple: ${r}`);else if(r&&r instanceof Object){const c=Object.keys(r);if(c.length===1)o=c[0],l=r[o];else throw new TypeError(`Expected tuple with one key, not ${c.length} keys`)}else o=r;i.items.push(Ms(o,l,t))}return i}const Rs={collection:"seq",default:!1,tag:"tag:yaml.org,2002:pairs",resolve:Ki,createNode:Gi};class Ot extends pt{constructor(){super(),this.add=Fe.prototype.add.bind(this),this.delete=Fe.prototype.delete.bind(this),this.get=Fe.prototype.get.bind(this),this.has=Fe.prototype.has.bind(this),this.set=Fe.prototype.set.bind(this),this.tag=Ot.tag}toJSON(e,t){if(!t)return super.toJSON(e);const s=new Map;t!=null&&t.onCreate&&t.onCreate(s);for(const i of this.items){let a,r;if(pe(i)?(a=Ue(i.key,"",t),r=Ue(i.value,a,t)):a=Ue(i,"",t),s.has(a))throw new Error("Ordered maps must not include duplicate keys");s.set(a,r)}return s}static from(e,t,s){const i=Gi(e,t,s),a=new this;return a.items=i.items,a}}Ot.tag="tag:yaml.org,2002:omap";const $s={collection:"seq",identify:n=>n instanceof Map,nodeClass:Ot,default:!1,tag:"tag:yaml.org,2002:omap",resolve(n,e){const t=Ki(n,e),s=[];for(const{key:i}of t.items)ne(i)&&(s.includes(i.value)?e(`Ordered maps must not include duplicate keys: ${i.value}`):s.push(i.value));return Object.assign(new Ot,t)},createNode:(n,e,t)=>Ot.from(n,e,t)};function Wi({value:n,source:e},t){return e&&(n?Yi:zi).test.test(e)?e:n?t.options.trueStr:t.options.falseStr}const Yi={identify:n=>n===!0,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new V(!0),stringify:Wi},zi={identify:n=>n===!1,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new V(!1),stringify:Wi},Er={identify:n=>typeof n=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:n=>n.slice(-3).toLowerCase()==="nan"?NaN:n[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:Ye},Ir={identify:n=>typeof n=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:n=>parseFloat(n.replace(/_/g,"")),stringify(n){const e=Number(n.value);return isFinite(e)?e.toExponential():Ye(n)}},Lr={identify:n=>typeof n=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(n){const e=new V(parseFloat(n.replace(/_/g,""))),t=n.indexOf(".");if(t!==-1){const s=n.substring(t+1).replace(/_/g,"");s[s.length-1]==="0"&&(e.minFractionDigits=s.length)}return e},stringify:Ye},ln=n=>typeof n=="bigint"||Number.isInteger(n);function Fn(n,e,t,{intAsBigInt:s}){const i=n[0];if((i==="-"||i==="+")&&(e+=1),n=n.substring(e).replace(/_/g,""),s){switch(t){case 2:n=`0b${n}`;break;case 8:n=`0o${n}`;break;case 16:n=`0x${n}`;break}const r=BigInt(n);return i==="-"?BigInt(-1)*r:r}const a=parseInt(n,t);return i==="-"?-1*a:a}function Fs(n,e,t){const{value:s}=n;if(ln(s)){const i=s.toString(e);return s<0?"-"+t+i.substr(1):t+i}return Ye(n)}const Nr={identify:ln,default:!0,tag:"tag:yaml.org,2002:int",format:"BIN",test:/^[-+]?0b[0-1_]+$/,resolve:(n,e,t)=>Fn(n,2,2,t),stringify:n=>Fs(n,2,"0b")},Cr={identify:ln,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^[-+]?0[0-7_]+$/,resolve:(n,e,t)=>Fn(n,1,8,t),stringify:n=>Fs(n,8,"0")},Ar={identify:ln,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9][0-9_]*$/,resolve:(n,e,t)=>Fn(n,0,10,t),stringify:Ye},Tr={identify:ln,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(n,e,t)=>Fn(n,2,16,t),stringify:n=>Fs(n,16,"0x")};class xt extends Fe{constructor(e){super(e),this.tag=xt.tag}add(e){let t;pe(e)?t=e:e&&typeof e=="object"&&"key"in e&&"value"in e&&e.value===null?t=new Me(e.key,null):t=new Me(e,null),ht(this.items,t.key)||this.items.push(t)}get(e,t){const s=ht(this.items,e);return!t&&pe(s)?ne(s.key)?s.key.value:s.key:s}set(e,t){if(typeof t!="boolean")throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);const s=ht(this.items,e);s&&!t?this.items.splice(this.items.indexOf(s),1):!s&&t&&this.items.push(new Me(e))}toJSON(e,t){return super.toJSON(e,t,Set)}toString(e,t,s){if(!e)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},e,{allNullValues:!0}),t,s);throw new Error("Set items must all have null values")}static from(e,t,s){const{replacer:i}=s,a=new this(e);if(t&&Symbol.iterator in Object(t))for(let r of t)typeof i=="function"&&(r=i.call(t,r,r)),a.items.push(Ms(r,null,s));return a}}xt.tag="tag:yaml.org,2002:set";const Bs={collection:"map",identify:n=>n instanceof Set,nodeClass:xt,default:!1,tag:"tag:yaml.org,2002:set",createNode:(n,e,t)=>xt.from(n,e,t),resolve(n,e){if(rn(n)){if(n.hasAllNullValues(!0))return Object.assign(new xt,n);e("Set items must all have null values")}else e("Expected a mapping for this tag");return n}};function Us(n,e){const t=n[0],s=t==="-"||t==="+"?n.substring(1):n,i=r=>e?BigInt(r):Number(r),a=s.replace(/_/g,"").split(":").reduce((r,o)=>r*i(60)+i(o),i(0));return t==="-"?i(-1)*a:a}function Ji(n){let{value:e}=n,t=r=>r;if(typeof e=="bigint")t=r=>BigInt(r);else if(isNaN(e)||!isFinite(e))return Ye(n);let s="";e<0&&(s="-",e*=t(-1));const i=t(60),a=[e%i];return e<60?a.unshift(0):(e=(e-a[0])/i,a.unshift(e%i),e>=60&&(e=(e-a[0])/i,a.unshift(e))),s+a.map(r=>String(r).padStart(2,"0")).join(":").replace(/000000\d*$/,"")}const Xi={identify:n=>typeof n=="bigint"||Number.isInteger(n),default:!0,tag:"tag:yaml.org,2002:int",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(n,e,{intAsBigInt:t})=>Us(n,t),stringify:Ji},Qi={identify:n=>typeof n=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:n=>Us(n,!1),stringify:Ji},Bn={identify:n=>n instanceof Date,default:!0,tag:"tag:yaml.org,2002:timestamp",test:RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),resolve(n){const e=n.match(Bn.test);if(!e)throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");const[,t,s,i,a,r,o]=e.map(Number),l=e[7]?Number((e[7]+"00").substr(1,3)):0;let c=Date.UTC(t,s-1,i,a||0,r||0,o||0,l);const u=e[8];if(u&&u!=="Z"){let f=Us(u,!1);Math.abs(f)<30&&(f*=60),c-=6e4*f}return new Date(c)},stringify:({value:n})=>(n==null?void 0:n.toISOString().replace(/(T00:00:00)?\.000Z$/,""))??""},ni=[Bt,Ut,Pn,Rn,Yi,zi,Nr,Cr,Ar,Tr,Er,Ir,Lr,Ps,tt,$s,Rs,Bs,Xi,Qi,Bn],si=new Map([["core",wr],["failsafe",[Bt,Ut,Pn]],["json",kr],["yaml11",ni],["yaml-1.1",ni]]),ii={binary:Ps,bool:Os,float:Vi,floatExp:Ui,floatNaN:Bi,floatTime:Qi,int:ji,intHex:qi,intOct:Hi,intTime:Xi,map:Bt,merge:tt,null:Rn,omap:$s,pairs:Rs,seq:Ut,set:Bs,timestamp:Bn},Mr={"tag:yaml.org,2002:binary":Ps,"tag:yaml.org,2002:merge":tt,"tag:yaml.org,2002:omap":$s,"tag:yaml.org,2002:pairs":Rs,"tag:yaml.org,2002:set":Bs,"tag:yaml.org,2002:timestamp":Bn};function Xn(n,e,t){const s=si.get(e);if(s&&!n)return t&&!s.includes(tt)?s.concat(tt):s.slice();let i=s;if(!i)if(Array.isArray(n))i=[];else{const a=Array.from(si.keys()).filter(r=>r!=="yaml11").map(r=>JSON.stringify(r)).join(", ");throw new Error(`Unknown schema "${e}"; use one of ${a} or define customTags array`)}if(Array.isArray(n))for(const a of n)i=i.concat(a);else typeof n=="function"&&(i=n(i.slice()));return t&&(i=i.concat(tt)),i.reduce((a,r)=>{const o=typeof r=="string"?ii[r]:r;if(!o){const l=JSON.stringify(r),c=Object.keys(ii).map(u=>JSON.stringify(u)).join(", ");throw new Error(`Unknown custom tag ${l}; use one of ${c}`)}return a.includes(o)||a.push(o),a},[])}const Or=(n,e)=>n.key<e.key?-1:n.key>e.key?1:0;class Vs{constructor({compat:e,customTags:t,merge:s,resolveKnownTags:i,schema:a,sortMapEntries:r,toStringDefaults:o}){this.compat=Array.isArray(e)?Xn(e,"compat"):e?Xn(null,e):null,this.name=typeof a=="string"&&a||"core",this.knownTags=i?Mr:{},this.tags=Xn(t,this.name,s),this.toStringOptions=o??null,Object.defineProperty(this,rt,{value:Bt}),Object.defineProperty(this,Ze,{value:Pn}),Object.defineProperty(this,$t,{value:Ut}),this.sortMapEntries=typeof r=="function"?r:r===!0?Or:null}clone(){const e=Object.create(Vs.prototype,Object.getOwnPropertyDescriptors(this));return e.tags=this.tags.slice(),e}}function xr(n,e){var l;const t=[];let s=e.directives===!0;if(e.directives!==!1&&n.directives){const c=n.directives.toString(n);c?(t.push(c),s=!0):n.directives.docStart&&(s=!0)}s&&t.push("---");const i=xi(n,e),{commentString:a}=i.options;if(n.commentBefore){t.length!==1&&t.unshift("");const c=a(n.commentBefore);t.unshift(et(c,""))}let r=!1,o=null;if(n.contents){if(me(n.contents)){if(n.contents.spaceBefore&&s&&t.push(""),n.contents.commentBefore){const f=a(n.contents.commentBefore);t.push(et(f,""))}i.forceBlockIndent=!!n.comment,o=n.contents.comment}const c=o?void 0:()=>r=!0;let u=Pt(n.contents,i,()=>o=null,c);o&&(u+=ft(u,"",a(o))),(u[0]==="|"||u[0]===">")&&t[t.length-1]==="---"?t[t.length-1]=`--- ${u}`:t.push(u)}else t.push(Pt(n.contents,i));if((l=n.directives)!=null&&l.docEnd)if(n.comment){const c=a(n.comment);c.includes(`
`)?(t.push("..."),t.push(et(c,""))):t.push(`... ${c}`)}else t.push("...");else{let c=n.comment;c&&r&&(c=c.replace(/^\n+/,"")),c&&((!r||o)&&t[t.length-1]!==""&&t.push(""),t.push(et(a(c),"")))}return t.join(`
`)+`
`}class Un{constructor(e,t,s){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,Ve,{value:gs});let i=null;typeof t=="function"||Array.isArray(t)?i=t:s===void 0&&t&&(s=t,t=void 0);const a=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:"warn",prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:"1.2"},s);this.options=a;let{version:r}=a;s!=null&&s._directives?(this.directives=s._directives.atDocument(),this.directives.yaml.explicit&&(r=this.directives.yaml.version)):this.directives=new Te({version:r}),this.setSchema(r,s),this.contents=e===void 0?null:this.createNode(e,i,s)}clone(){const e=Object.create(Un.prototype,{[Ve]:{value:gs}});return e.commentBefore=this.commentBefore,e.comment=this.comment,e.errors=this.errors.slice(),e.warnings=this.warnings.slice(),e.options=Object.assign({},this.options),this.directives&&(e.directives=this.directives.clone()),e.schema=this.schema.clone(),e.contents=me(this.contents)?this.contents.clone(e.schema):this.contents,this.range&&(e.range=this.range.slice()),e}add(e){Et(this.contents)&&this.contents.add(e)}addIn(e,t){Et(this.contents)&&this.contents.addIn(e,t)}createAlias(e,t){if(!e.anchor){const s=Ci(this);e.anchor=!t||s.has(t)?Ai(t||"a",s):t}return new As(e.anchor)}createNode(e,t,s){let i;if(typeof t=="function")e=t.call({"":e},"",e),i=t;else if(Array.isArray(t)){const g=_=>typeof _=="number"||_ instanceof String||_ instanceof Number,S=t.filter(g).map(String);S.length>0&&(t=t.concat(S)),i=t}else s===void 0&&t&&(s=t,t=void 0);const{aliasDuplicateObjects:a,anchorPrefix:r,flow:o,keepUndefined:l,onTagObj:c,tag:u}=s??{},{onAnchor:f,setAnchors:p,sourceObjects:m}=or(this,r||"a"),y={aliasDuplicateObjects:a??!0,keepUndefined:l??!1,onAnchor:f,onTagObj:c,replacer:i,schema:this.schema,sourceObjects:m},h=nn(e,u,y);return o&&he(h)&&(h.flow=!0),p(),h}createPair(e,t,s={}){const i=this.createNode(e,null,s),a=this.createNode(t,null,s);return new Me(i,a)}delete(e){return Et(this.contents)?this.contents.delete(e):!1}deleteIn(e){return Xt(e)?this.contents==null?!1:(this.contents=null,!0):Et(this.contents)?this.contents.deleteIn(e):!1}get(e,t){return he(this.contents)?this.contents.get(e,t):void 0}getIn(e,t){return Xt(e)?!t&&ne(this.contents)?this.contents.value:this.contents:he(this.contents)?this.contents.getIn(e,t):void 0}has(e){return he(this.contents)?this.contents.has(e):!1}hasIn(e){return Xt(e)?this.contents!==void 0:he(this.contents)?this.contents.hasIn(e):!1}set(e,t){this.contents==null?this.contents=In(this.schema,[e],t):Et(this.contents)&&this.contents.set(e,t)}setIn(e,t){Xt(e)?this.contents=t:this.contents==null?this.contents=In(this.schema,Array.from(e),t):Et(this.contents)&&this.contents.setIn(e,t)}setSchema(e,t={}){typeof e=="number"&&(e=String(e));let s;switch(e){case"1.1":this.directives?this.directives.yaml.version="1.1":this.directives=new Te({version:"1.1"}),s={resolveKnownTags:!1,schema:"yaml-1.1"};break;case"1.2":case"next":this.directives?this.directives.yaml.version=e:this.directives=new Te({version:e}),s={resolveKnownTags:!0,schema:"core"};break;case null:this.directives&&delete this.directives,s=null;break;default:{const i=JSON.stringify(e);throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${i}`)}}if(t.schema instanceof Object)this.schema=t.schema;else if(s)this.schema=new Vs(Object.assign(s,t));else throw new Error("With a null YAML version, the { schema: Schema } option is required")}toJS({json:e,jsonArg:t,mapAsMap:s,maxAliasCount:i,onAnchor:a,reviver:r}={}){const o={anchors:new Map,doc:this,keep:!e,mapAsMap:s===!0,mapKeyWarned:!1,maxAliasCount:typeof i=="number"?i:100},l=Ue(this.contents,t??"",o);if(typeof a=="function")for(const{count:c,res:u}of o.anchors.values())a(u,c);return typeof r=="function"?Tt(r,{"":l},"",l):l}toJSON(e,t){return this.toJS({json:!0,jsonArg:e,mapAsMap:!1,onAnchor:t})}toString(e={}){if(this.errors.length>0)throw new Error("Document with errors cannot be stringified");if("indent"in e&&(!Number.isInteger(e.indent)||Number(e.indent)<=0)){const t=JSON.stringify(e.indent);throw new Error(`"indent" option must be a positive integer, not ${t}`)}return xr(this,e)}}function Et(n){if(he(n))return!0;throw new Error("Expected a YAML collection as document contents")}class Zi extends Error{constructor(e,t,s,i){super(),this.name=e,this.code=s,this.message=i,this.pos=t}}class Qt extends Zi{constructor(e,t,s){super("YAMLParseError",e,t,s)}}class Pr extends Zi{constructor(e,t,s){super("YAMLWarning",e,t,s)}}const ai=(n,e)=>t=>{if(t.pos[0]===-1)return;t.linePos=t.pos.map(o=>e.linePos(o));const{line:s,col:i}=t.linePos[0];t.message+=` at line ${s}, column ${i}`;let a=i-1,r=n.substring(e.lineStarts[s-1],e.lineStarts[s]).replace(/[\n\r]+$/,"");if(a>=60&&r.length>80){const o=Math.min(a-39,r.length-79);r="…"+r.substring(o),a-=o-1}if(r.length>80&&(r=r.substring(0,79)+"…"),s>1&&/^ *$/.test(r.substring(0,a))){let o=n.substring(e.lineStarts[s-2],e.lineStarts[s-1]);o.length>80&&(o=o.substring(0,79)+`…
`),r=o+r}if(/[^ ]/.test(r)){let o=1;const l=t.linePos[1];(l==null?void 0:l.line)===s&&l.col>i&&(o=Math.max(1,Math.min(l.col-i,80-a)));const c=" ".repeat(a)+"^".repeat(o);t.message+=`:

${r}
${c}
`}};function Rt(n,{flow:e,indicator:t,next:s,offset:i,onError:a,parentIndent:r,startOnNewline:o}){let l=!1,c=o,u=o,f="",p="",m=!1,y=!1,h=null,g=null,S=null,_=null,E=null,k=null,N=null;for(const b of n)switch(y&&(b.type!=="space"&&b.type!=="newline"&&b.type!=="comma"&&a(b.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),y=!1),h&&(c&&b.type!=="comment"&&b.type!=="newline"&&a(h,"TAB_AS_INDENT","Tabs are not allowed as indentation"),h=null),b.type){case"space":!e&&(t!=="doc-start"||(s==null?void 0:s.type)!=="flow-collection")&&b.source.includes("	")&&(h=b),u=!0;break;case"comment":{u||a(b,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");const O=b.source.substring(1)||" ";f?f+=p+O:f=O,p="",c=!1;break}case"newline":c?f?f+=b.source:(!k||t!=="seq-item-ind")&&(l=!0):p+=b.source,c=!0,m=!0,(g||S)&&(_=b),u=!0;break;case"anchor":g&&a(b,"MULTIPLE_ANCHORS","A node can have at most one anchor"),b.source.endsWith(":")&&a(b.offset+b.source.length-1,"BAD_ALIAS","Anchor ending in : is ambiguous",!0),g=b,N??(N=b.offset),c=!1,u=!1,y=!0;break;case"tag":{S&&a(b,"MULTIPLE_TAGS","A node can have at most one tag"),S=b,N??(N=b.offset),c=!1,u=!1,y=!0;break}case t:(g||S)&&a(b,"BAD_PROP_ORDER",`Anchors and tags must be after the ${b.source} indicator`),k&&a(b,"UNEXPECTED_TOKEN",`Unexpected ${b.source} in ${e??"collection"}`),k=b,c=t==="seq-item-ind"||t==="explicit-key-ind",u=!1;break;case"comma":if(e){E&&a(b,"UNEXPECTED_TOKEN",`Unexpected , in ${e}`),E=b,c=!1,u=!1;break}default:a(b,"UNEXPECTED_TOKEN",`Unexpected ${b.type} token`),c=!1,u=!1}const I=n[n.length-1],T=I?I.offset+I.source.length:i;return y&&s&&s.type!=="space"&&s.type!=="newline"&&s.type!=="comma"&&(s.type!=="scalar"||s.source!=="")&&a(s.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),h&&(c&&h.indent<=r||(s==null?void 0:s.type)==="block-map"||(s==null?void 0:s.type)==="block-seq")&&a(h,"TAB_AS_INDENT","Tabs are not allowed as indentation"),{comma:E,found:k,spaceBefore:l,comment:f,hasNewline:m,anchor:g,tag:S,newlineAfterProp:_,end:T,start:N??T}}function sn(n){if(!n)return null;switch(n.type){case"alias":case"scalar":case"double-quoted-scalar":case"single-quoted-scalar":if(n.source.includes(`
`))return!0;if(n.end){for(const e of n.end)if(e.type==="newline")return!0}return!1;case"flow-collection":for(const e of n.items){for(const t of e.start)if(t.type==="newline")return!0;if(e.sep){for(const t of e.sep)if(t.type==="newline")return!0}if(sn(e.key)||sn(e.value))return!0}return!1;default:return!0}}function ws(n,e,t){if((e==null?void 0:e.type)==="flow-collection"){const s=e.end[0];s.indent===n&&(s.source==="]"||s.source==="}")&&sn(e)&&t(s,"BAD_INDENT","Flow end indicator should be more indented than parent",!0)}}function ea(n,e,t){const{uniqueKeys:s}=n.options;if(s===!1)return!1;const i=typeof s=="function"?s:(a,r)=>a===r||ne(a)&&ne(r)&&a.value===r.value;return e.some(a=>i(a.key,t))}const ri="All mapping items must start at the same column";function Rr({composeNode:n,composeEmptyNode:e},t,s,i,a){var u;const r=(a==null?void 0:a.nodeClass)??Fe,o=new r(t.schema);t.atRoot&&(t.atRoot=!1);let l=s.offset,c=null;for(const f of s.items){const{start:p,key:m,sep:y,value:h}=f,g=Rt(p,{indicator:"explicit-key-ind",next:m??(y==null?void 0:y[0]),offset:l,onError:i,parentIndent:s.indent,startOnNewline:!0}),S=!g.found;if(S){if(m&&(m.type==="block-seq"?i(l,"BLOCK_AS_IMPLICIT_KEY","A block sequence may not be used as an implicit map key"):"indent"in m&&m.indent!==s.indent&&i(l,"BAD_INDENT",ri)),!g.anchor&&!g.tag&&!y){c=g.end,g.comment&&(o.comment?o.comment+=`
`+g.comment:o.comment=g.comment);continue}(g.newlineAfterProp||sn(m))&&i(m??p[p.length-1],"MULTILINE_IMPLICIT_KEY","Implicit keys need to be on a single line")}else((u=g.found)==null?void 0:u.indent)!==s.indent&&i(l,"BAD_INDENT",ri);t.atKey=!0;const _=g.end,E=m?n(t,m,g,i):e(t,_,p,null,g,i);t.schema.compat&&ws(s.indent,m,i),t.atKey=!1,ea(t,o.items,E)&&i(_,"DUPLICATE_KEY","Map keys must be unique");const k=Rt(y??[],{indicator:"map-value-ind",next:h,offset:E.range[2],onError:i,parentIndent:s.indent,startOnNewline:!m||m.type==="block-scalar"});if(l=k.end,k.found){S&&((h==null?void 0:h.type)==="block-map"&&!k.hasNewline&&i(l,"BLOCK_AS_IMPLICIT_KEY","Nested mappings are not allowed in compact mappings"),t.options.strict&&g.start<k.found.offset-1024&&i(E.range,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));const N=h?n(t,h,k,i):e(t,l,y,null,k,i);t.schema.compat&&ws(s.indent,h,i),l=N.range[2];const I=new Me(E,N);t.options.keepSourceTokens&&(I.srcToken=f),o.items.push(I)}else{S&&i(E.range,"MISSING_CHAR","Implicit map keys need to be followed by map values"),k.comment&&(E.comment?E.comment+=`
`+k.comment:E.comment=k.comment);const N=new Me(E);t.options.keepSourceTokens&&(N.srcToken=f),o.items.push(N)}}return c&&c<l&&i(c,"IMPOSSIBLE","Map comment with trailing content"),o.range=[s.offset,l,c??l],o}function $r({composeNode:n,composeEmptyNode:e},t,s,i,a){const r=(a==null?void 0:a.nodeClass)??pt,o=new r(t.schema);t.atRoot&&(t.atRoot=!1),t.atKey&&(t.atKey=!1);let l=s.offset,c=null;for(const{start:u,value:f}of s.items){const p=Rt(u,{indicator:"seq-item-ind",next:f,offset:l,onError:i,parentIndent:s.indent,startOnNewline:!0});if(!p.found)if(p.anchor||p.tag||f)(f==null?void 0:f.type)==="block-seq"?i(p.end,"BAD_INDENT","All sequence items must start at the same column"):i(l,"MISSING_CHAR","Sequence item without - indicator");else{c=p.end,p.comment&&(o.comment=p.comment);continue}const m=f?n(t,f,p,i):e(t,p.end,u,null,p,i);t.schema.compat&&ws(s.indent,f,i),l=m.range[2],o.items.push(m)}return o.range=[s.offset,l,c??l],o}function cn(n,e,t,s){let i="";if(n){let a=!1,r="";for(const o of n){const{source:l,type:c}=o;switch(c){case"space":a=!0;break;case"comment":{t&&!a&&s(o,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");const u=l.substring(1)||" ";i?i+=r+u:i=u,r="";break}case"newline":i&&(r+=l),a=!0;break;default:s(o,"UNEXPECTED_TOKEN",`Unexpected ${c} at node end`)}e+=l.length}}return{comment:i,offset:e}}const Qn="Block collections are not allowed within flow collections",Zn=n=>n&&(n.type==="block-map"||n.type==="block-seq");function Fr({composeNode:n,composeEmptyNode:e},t,s,i,a){var g;const r=s.start.source==="{",o=r?"flow map":"flow sequence",l=(a==null?void 0:a.nodeClass)??(r?Fe:pt),c=new l(t.schema);c.flow=!0;const u=t.atRoot;u&&(t.atRoot=!1),t.atKey&&(t.atKey=!1);let f=s.offset+s.start.source.length;for(let S=0;S<s.items.length;++S){const _=s.items[S],{start:E,key:k,sep:N,value:I}=_,T=Rt(E,{flow:o,indicator:"explicit-key-ind",next:k??(N==null?void 0:N[0]),offset:f,onError:i,parentIndent:s.indent,startOnNewline:!1});if(!T.found){if(!T.anchor&&!T.tag&&!N&&!I){S===0&&T.comma?i(T.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${o}`):S<s.items.length-1&&i(T.start,"UNEXPECTED_TOKEN",`Unexpected empty item in ${o}`),T.comment&&(c.comment?c.comment+=`
`+T.comment:c.comment=T.comment),f=T.end;continue}!r&&t.options.strict&&sn(k)&&i(k,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line")}if(S===0)T.comma&&i(T.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${o}`);else if(T.comma||i(T.start,"MISSING_CHAR",`Missing , between ${o} items`),T.comment){let b="";e:for(const O of E)switch(O.type){case"comma":case"space":break;case"comment":b=O.source.substring(1);break e;default:break e}if(b){let O=c.items[c.items.length-1];pe(O)&&(O=O.value??O.key),O.comment?O.comment+=`
`+b:O.comment=b,T.comment=T.comment.substring(b.length+1)}}if(!r&&!N&&!T.found){const b=I?n(t,I,T,i):e(t,T.end,N,null,T,i);c.items.push(b),f=b.range[2],Zn(I)&&i(b.range,"BLOCK_IN_FLOW",Qn)}else{t.atKey=!0;const b=T.end,O=k?n(t,k,T,i):e(t,b,E,null,T,i);Zn(k)&&i(O.range,"BLOCK_IN_FLOW",Qn),t.atKey=!1;const q=Rt(N??[],{flow:o,indicator:"map-value-ind",next:I,offset:O.range[2],onError:i,parentIndent:s.indent,startOnNewline:!1});if(q.found){if(!r&&!T.found&&t.options.strict){if(N)for(const H of N){if(H===q.found)break;if(H.type==="newline"){i(H,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line");break}}T.start<q.found.offset-1024&&i(q.found,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit flow sequence key")}}else I&&("source"in I&&((g=I.source)==null?void 0:g[0])===":"?i(I,"MISSING_CHAR",`Missing space after : in ${o}`):i(q.start,"MISSING_CHAR",`Missing , or : between ${o} items`));const x=I?n(t,I,q,i):q.found?e(t,q.end,N,null,q,i):null;x?Zn(I)&&i(x.range,"BLOCK_IN_FLOW",Qn):q.comment&&(O.comment?O.comment+=`
`+q.comment:O.comment=q.comment);const D=new Me(O,x);if(t.options.keepSourceTokens&&(D.srcToken=_),r){const H=c;ea(t,H.items,O)&&i(b,"DUPLICATE_KEY","Map keys must be unique"),H.items.push(D)}else{const H=new Fe(t.schema);H.flow=!0,H.items.push(D);const j=(x??O).range;H.range=[O.range[0],j[1],j[2]],c.items.push(H)}f=x?x.range[2]:q.end}}const p=r?"}":"]",[m,...y]=s.end;let h=f;if((m==null?void 0:m.source)===p)h=m.offset+m.source.length;else{const S=o[0].toUpperCase()+o.substring(1),_=u?`${S} must end with a ${p}`:`${S} in block collection must be sufficiently indented and end with a ${p}`;i(f,u?"MISSING_CHAR":"BAD_INDENT",_),m&&m.source.length!==1&&y.unshift(m)}if(y.length>0){const S=cn(y,h,t.options.strict,i);S.comment&&(c.comment?c.comment+=`
`+S.comment:c.comment=S.comment),c.range=[s.offset,h,S.offset]}else c.range=[s.offset,h,h];return c}function es(n,e,t,s,i,a){const r=t.type==="block-map"?Rr(n,e,t,s,a):t.type==="block-seq"?$r(n,e,t,s,a):Fr(n,e,t,s,a),o=r.constructor;return i==="!"||i===o.tagName?(r.tag=o.tagName,r):(i&&(r.tag=i),r)}function Br(n,e,t,s,i){var p;const a=s.tag,r=a?e.directives.tagName(a.source,m=>i(a,"TAG_RESOLVE_FAILED",m)):null;if(t.type==="block-seq"){const{anchor:m,newlineAfterProp:y}=s,h=m&&a?m.offset>a.offset?m:a:m??a;h&&(!y||y.offset<h.offset)&&i(h,"MISSING_CHAR","Missing newline after block sequence props")}const o=t.type==="block-map"?"map":t.type==="block-seq"?"seq":t.start.source==="{"?"map":"seq";if(!a||!r||r==="!"||r===Fe.tagName&&o==="map"||r===pt.tagName&&o==="seq")return es(n,e,t,i,r);let l=e.schema.tags.find(m=>m.tag===r&&m.collection===o);if(!l){const m=e.schema.knownTags[r];if((m==null?void 0:m.collection)===o)e.schema.tags.push(Object.assign({},m,{default:!1})),l=m;else return m?i(a,"BAD_COLLECTION_TYPE",`${m.tag} used for ${o} collection, but expects ${m.collection??"scalar"}`,!0):i(a,"TAG_RESOLVE_FAILED",`Unresolved tag: ${r}`,!0),es(n,e,t,i,r)}const c=es(n,e,t,i,r,l),u=((p=l.resolve)==null?void 0:p.call(l,c,m=>i(a,"TAG_RESOLVE_FAILED",m),e.options))??c,f=me(u)?u:new V(u);return f.range=c.range,f.tag=r,l!=null&&l.format&&(f.format=l.format),f}function Ur(n,e,t){const s=e.offset,i=Vr(e,n.options.strict,t);if(!i)return{value:"",type:null,comment:"",range:[s,s,s]};const a=i.mode===">"?V.BLOCK_FOLDED:V.BLOCK_LITERAL,r=e.source?Dr(e.source):[];let o=r.length;for(let h=r.length-1;h>=0;--h){const g=r[h][1];if(g===""||g==="\r")o=h;else break}if(o===0){const h=i.chomp==="+"&&r.length>0?`
`.repeat(Math.max(1,r.length-1)):"";let g=s+i.length;return e.source&&(g+=e.source.length),{value:h,type:a,comment:i.comment,range:[s,g,g]}}let l=e.indent+i.indent,c=e.offset+i.length,u=0;for(let h=0;h<o;++h){const[g,S]=r[h];if(S===""||S==="\r")i.indent===0&&g.length>l&&(l=g.length);else{g.length<l&&t(c+g.length,"MISSING_CHAR","Block scalars with more-indented leading empty lines must use an explicit indentation indicator"),i.indent===0&&(l=g.length),u=h,l===0&&!n.atRoot&&t(c,"BAD_INDENT","Block scalar values in collections must be indented");break}c+=g.length+S.length+1}for(let h=r.length-1;h>=o;--h)r[h][0].length>l&&(o=h+1);let f="",p="",m=!1;for(let h=0;h<u;++h)f+=r[h][0].slice(l)+`
`;for(let h=u;h<o;++h){let[g,S]=r[h];c+=g.length+S.length+1;const _=S[S.length-1]==="\r";if(_&&(S=S.slice(0,-1)),S&&g.length<l){const k=`Block scalar lines must not be less indented than their ${i.indent?"explicit indentation indicator":"first line"}`;t(c-S.length-(_?2:1),"BAD_INDENT",k),g=""}a===V.BLOCK_LITERAL?(f+=p+g.slice(l)+S,p=`
`):g.length>l||S[0]==="	"?(p===" "?p=`
`:!m&&p===`
`&&(p=`

`),f+=p+g.slice(l)+S,p=`
`,m=!0):S===""?p===`
`?f+=`
`:p=`
`:(f+=p+S,p=" ",m=!1)}switch(i.chomp){case"-":break;case"+":for(let h=o;h<r.length;++h)f+=`
`+r[h][0].slice(l);f[f.length-1]!==`
`&&(f+=`
`);break;default:f+=`
`}const y=s+i.length+e.source.length;return{value:f,type:a,comment:i.comment,range:[s,y,y]}}function Vr({offset:n,props:e},t,s){if(e[0].type!=="block-scalar-header")return s(e[0],"IMPOSSIBLE","Block scalar header not found"),null;const{source:i}=e[0],a=i[0];let r=0,o="",l=-1;for(let p=1;p<i.length;++p){const m=i[p];if(!o&&(m==="-"||m==="+"))o=m;else{const y=Number(m);!r&&y?r=y:l===-1&&(l=n+p)}}l!==-1&&s(l,"UNEXPECTED_TOKEN",`Block scalar header includes extra characters: ${i}`);let c=!1,u="",f=i.length;for(let p=1;p<e.length;++p){const m=e[p];switch(m.type){case"space":c=!0;case"newline":f+=m.source.length;break;case"comment":t&&!c&&s(m,"MISSING_CHAR","Comments must be separated from other tokens by white space characters"),f+=m.source.length,u=m.source.substring(1);break;case"error":s(m,"UNEXPECTED_TOKEN",m.message),f+=m.source.length;break;default:{const y=`Unexpected token in block scalar header: ${m.type}`;s(m,"UNEXPECTED_TOKEN",y);const h=m.source;h&&typeof h=="string"&&(f+=h.length)}}}return{mode:a,indent:r,chomp:o,comment:u,length:f}}function Dr(n){const e=n.split(/\n( *)/),t=e[0],s=t.match(/^( *)/),a=[s!=null&&s[1]?[s[1],t.slice(s[1].length)]:["",t]];for(let r=1;r<e.length;r+=2)a.push([e[r],e[r+1]]);return a}function Hr(n,e,t){const{offset:s,type:i,source:a,end:r}=n;let o,l;const c=(p,m,y)=>t(s+p,m,y);switch(i){case"scalar":o=V.PLAIN,l=jr(a,c);break;case"single-quoted-scalar":o=V.QUOTE_SINGLE,l=qr(a,c);break;case"double-quoted-scalar":o=V.QUOTE_DOUBLE,l=Kr(a,c);break;default:return t(n,"UNEXPECTED_TOKEN",`Expected a flow scalar value, but found: ${i}`),{value:"",type:null,comment:"",range:[s,s+a.length,s+a.length]}}const u=s+a.length,f=cn(r,u,e,t);return{value:l,type:o,comment:f.comment,range:[s,u,f.offset]}}function jr(n,e){let t="";switch(n[0]){case"	":t="a tab character";break;case",":t="flow indicator character ,";break;case"%":t="directive indicator character %";break;case"|":case">":{t=`block scalar indicator ${n[0]}`;break}case"@":case"`":{t=`reserved character ${n[0]}`;break}}return t&&e(0,"BAD_SCALAR_START",`Plain value cannot start with ${t}`),ta(n)}function qr(n,e){return(n[n.length-1]!=="'"||n.length===1)&&e(n.length,"MISSING_CHAR","Missing closing 'quote"),ta(n.slice(1,-1)).replace(/''/g,"'")}function ta(n){let e,t;try{e=new RegExp(`(.*?)(?<![ 	])[ 	]*\r?
`,"sy"),t=new RegExp(`[ 	]*(.*?)(?:(?<![ 	])[ 	]*)?\r?
`,"sy")}catch{e=/(.*?)[ \t]*\r?\n/sy,t=/[ \t]*(.*?)[ \t]*\r?\n/sy}let s=e.exec(n);if(!s)return n;let i=s[1],a=" ",r=e.lastIndex;for(t.lastIndex=r;s=t.exec(n);)s[1]===""?a===`
`?i+=a:a=`
`:(i+=a+s[1],a=" "),r=t.lastIndex;const o=/[ \t]*(.*)/sy;return o.lastIndex=r,s=o.exec(n),i+a+((s==null?void 0:s[1])??"")}function Kr(n,e){let t="";for(let s=1;s<n.length-1;++s){const i=n[s];if(!(i==="\r"&&n[s+1]===`
`))if(i===`
`){const{fold:a,offset:r}=Gr(n,s);t+=a,s=r}else if(i==="\\"){let a=n[++s];const r=Wr[a];if(r)t+=r;else if(a===`
`)for(a=n[s+1];a===" "||a==="	";)a=n[++s+1];else if(a==="\r"&&n[s+1]===`
`)for(a=n[++s+1];a===" "||a==="	";)a=n[++s+1];else if(a==="x"||a==="u"||a==="U"){const o={x:2,u:4,U:8}[a];t+=Yr(n,s+1,o,e),s+=o}else{const o=n.substr(s-1,2);e(s-1,"BAD_DQ_ESCAPE",`Invalid escape sequence ${o}`),t+=o}}else if(i===" "||i==="	"){const a=s;let r=n[s+1];for(;r===" "||r==="	";)r=n[++s+1];r!==`
`&&!(r==="\r"&&n[s+2]===`
`)&&(t+=s>a?n.slice(a,s+1):i)}else t+=i}return(n[n.length-1]!=='"'||n.length===1)&&e(n.length,"MISSING_CHAR",'Missing closing "quote'),t}function Gr(n,e){let t="",s=n[e+1];for(;(s===" "||s==="	"||s===`
`||s==="\r")&&!(s==="\r"&&n[e+2]!==`
`);)s===`
`&&(t+=`
`),e+=1,s=n[e+1];return t||(t=" "),{fold:t,offset:e}}const Wr={0:"\0",a:"\x07",b:"\b",e:"\x1B",f:"\f",n:`
`,r:"\r",t:"	",v:"\v",N:"",_:" ",L:"\u2028",P:"\u2029"," ":" ",'"':'"',"/":"/","\\":"\\","	":"	"};function Yr(n,e,t,s){const i=n.substr(e,t),r=i.length===t&&/^[0-9a-fA-F]+$/.test(i)?parseInt(i,16):NaN;if(isNaN(r)){const o=n.substr(e-2,t+2);return s(e-2,"BAD_DQ_ESCAPE",`Invalid escape sequence ${o}`),o}return String.fromCodePoint(r)}function na(n,e,t,s){const{value:i,type:a,comment:r,range:o}=e.type==="block-scalar"?Ur(n,e,s):Hr(e,n.options.strict,s),l=t?n.directives.tagName(t.source,f=>s(t,"TAG_RESOLVE_FAILED",f)):null;let c;n.options.stringKeys&&n.atKey?c=n.schema[Ze]:l?c=zr(n.schema,i,l,t,s):e.type==="scalar"?c=Jr(n,i,e,s):c=n.schema[Ze];let u;try{const f=c.resolve(i,p=>s(t??e,"TAG_RESOLVE_FAILED",p),n.options);u=ne(f)?f:new V(f)}catch(f){const p=f instanceof Error?f.message:String(f);s(t??e,"TAG_RESOLVE_FAILED",p),u=new V(i)}return u.range=o,u.source=i,a&&(u.type=a),l&&(u.tag=l),c.format&&(u.format=c.format),r&&(u.comment=r),u}function zr(n,e,t,s,i){var o;if(t==="!")return n[Ze];const a=[];for(const l of n.tags)if(!l.collection&&l.tag===t)if(l.default&&l.test)a.push(l);else return l;for(const l of a)if((o=l.test)!=null&&o.test(e))return l;const r=n.knownTags[t];return r&&!r.collection?(n.tags.push(Object.assign({},r,{default:!1,test:void 0})),r):(i(s,"TAG_RESOLVE_FAILED",`Unresolved tag: ${t}`,t!=="tag:yaml.org,2002:str"),n[Ze])}function Jr({atKey:n,directives:e,schema:t},s,i,a){const r=t.tags.find(o=>{var l;return(o.default===!0||n&&o.default==="key")&&((l=o.test)==null?void 0:l.test(s))})||t[Ze];if(t.compat){const o=t.compat.find(l=>{var c;return l.default&&((c=l.test)==null?void 0:c.test(s))})??t[Ze];if(r.tag!==o.tag){const l=e.tagString(r.tag),c=e.tagString(o.tag),u=`Value may be parsed as either ${l} or ${c}`;a(i,"TAG_RESOLVE_FAILED",u,!0)}}return r}function Xr(n,e,t){if(e){t??(t=e.length);for(let s=t-1;s>=0;--s){let i=e[s];switch(i.type){case"space":case"comment":case"newline":n-=i.source.length;continue}for(i=e[++s];(i==null?void 0:i.type)==="space";)n+=i.source.length,i=e[++s];break}}return n}const Qr={composeNode:sa,composeEmptyNode:Ds};function sa(n,e,t,s){const i=n.atKey,{spaceBefore:a,comment:r,anchor:o,tag:l}=t;let c,u=!0;switch(e.type){case"alias":c=Zr(n,e,s),(o||l)&&s(e,"ALIAS_PROPS","An alias node must not specify any properties");break;case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"block-scalar":c=na(n,e,l,s),o&&(c.anchor=o.source.substring(1));break;case"block-map":case"block-seq":case"flow-collection":try{c=Br(Qr,n,e,t,s),o&&(c.anchor=o.source.substring(1))}catch(f){const p=f instanceof Error?f.message:String(f);s(e,"RESOURCE_EXHAUSTION",p)}break;default:{const f=e.type==="error"?e.message:`Unsupported token (type: ${e.type})`;s(e,"UNEXPECTED_TOKEN",f),u=!1}}return c??(c=Ds(n,e.offset,void 0,null,t,s)),o&&c.anchor===""&&s(o,"BAD_ALIAS","Anchor cannot be an empty string"),i&&n.options.stringKeys&&(!ne(c)||typeof c.value!="string"||c.tag&&c.tag!=="tag:yaml.org,2002:str")&&s(l??e,"NON_STRING_KEY","With stringKeys, all keys must be strings"),a&&(c.spaceBefore=!0),r&&(e.type==="scalar"&&e.source===""?c.comment=r:c.commentBefore=r),n.options.keepSourceTokens&&u&&(c.srcToken=e),c}function Ds(n,e,t,s,{spaceBefore:i,comment:a,anchor:r,tag:o,end:l},c){const u={type:"scalar",offset:Xr(e,t,s),indent:-1,source:""},f=na(n,u,o,c);return r&&(f.anchor=r.source.substring(1),f.anchor===""&&c(r,"BAD_ALIAS","Anchor cannot be an empty string")),i&&(f.spaceBefore=!0),a&&(f.comment=a,f.range[2]=l),f}function Zr({options:n},{offset:e,source:t,end:s},i){const a=new As(t.substring(1));a.source===""&&i(e,"BAD_ALIAS","Alias cannot be an empty string"),a.source.endsWith(":")&&i(e+t.length-1,"BAD_ALIAS","Alias ending in : is ambiguous",!0);const r=e+t.length,o=cn(s,r,n.strict,i);return a.range=[e,r,o.offset],o.comment&&(a.comment=o.comment),a}function eo(n,e,{offset:t,start:s,value:i,end:a},r){const o=Object.assign({_directives:e},n),l=new Un(void 0,o),c={atKey:!1,atRoot:!0,directives:l.directives,options:l.options,schema:l.schema},u=Rt(s,{indicator:"doc-start",next:i??(a==null?void 0:a[0]),offset:t,onError:r,parentIndent:0,startOnNewline:!0});u.found&&(l.directives.docStart=!0,i&&(i.type==="block-map"||i.type==="block-seq")&&!u.hasNewline&&r(u.end,"MISSING_CHAR","Block collection cannot start on same line with directives-end marker")),l.contents=i?sa(c,i,u,r):Ds(c,u.end,s,null,u,r);const f=l.contents.range[2],p=cn(a,f,!1,r);return p.comment&&(l.comment=p.comment),l.range=[t,f,p.offset],l}function Wt(n){if(typeof n=="number")return[n,n+1];if(Array.isArray(n))return n.length===2?n:[n[0],n[1]];const{offset:e,source:t}=n;return[e,e+(typeof t=="string"?t.length:1)]}function oi(n){var i;let e="",t=!1,s=!1;for(let a=0;a<n.length;++a){const r=n[a];switch(r[0]){case"#":e+=(e===""?"":s?`

`:`
`)+(r.substring(1)||" "),t=!0,s=!1;break;case"%":((i=n[a+1])==null?void 0:i[0])!=="#"&&(a+=1),t=!1;break;default:t||(s=!0),t=!1}}return{comment:e,afterEmptyLine:s}}class to{constructor(e={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(t,s,i,a)=>{const r=Wt(t);a?this.warnings.push(new Pr(r,s,i)):this.errors.push(new Qt(r,s,i))},this.directives=new Te({version:e.version||"1.2"}),this.options=e}decorate(e,t){const{comment:s,afterEmptyLine:i}=oi(this.prelude);if(s){const a=e.contents;if(t)e.comment=e.comment?`${e.comment}
${s}`:s;else if(i||e.directives.docStart||!a)e.commentBefore=s;else if(he(a)&&!a.flow&&a.items.length>0){let r=a.items[0];pe(r)&&(r=r.key);const o=r.commentBefore;r.commentBefore=o?`${s}
${o}`:s}else{const r=a.commentBefore;a.commentBefore=r?`${s}
${r}`:s}}t?(Array.prototype.push.apply(e.errors,this.errors),Array.prototype.push.apply(e.warnings,this.warnings)):(e.errors=this.errors,e.warnings=this.warnings),this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:oi(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(e,t=!1,s=-1){for(const i of e)yield*this.next(i);yield*this.end(t,s)}*next(e){switch(e.type){case"directive":this.directives.add(e.source,(t,s,i)=>{const a=Wt(e);a[0]+=t,this.onError(a,"BAD_DIRECTIVE",s,i)}),this.prelude.push(e.source),this.atDirectives=!0;break;case"document":{const t=eo(this.options,this.directives,e,this.onError);this.atDirectives&&!t.directives.docStart&&this.onError(e,"MISSING_CHAR","Missing directives-end/doc-start indicator line"),this.decorate(t,!1),this.doc&&(yield this.doc),this.doc=t,this.atDirectives=!1;break}case"byte-order-mark":case"space":break;case"comment":case"newline":this.prelude.push(e.source);break;case"error":{const t=e.source?`${e.message}: ${JSON.stringify(e.source)}`:e.message,s=new Qt(Wt(e),"UNEXPECTED_TOKEN",t);this.atDirectives||!this.doc?this.errors.push(s):this.doc.errors.push(s);break}case"doc-end":{if(!this.doc){const s="Unexpected doc-end without preceding document";this.errors.push(new Qt(Wt(e),"UNEXPECTED_TOKEN",s));break}this.doc.directives.docEnd=!0;const t=cn(e.end,e.offset+e.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),t.comment){const s=this.doc.comment;this.doc.comment=s?`${s}
${t.comment}`:t.comment}this.doc.range[2]=t.offset;break}default:this.errors.push(new Qt(Wt(e),"UNEXPECTED_TOKEN",`Unsupported token ${e.type}`))}}*end(e=!1,t=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(e){const s=Object.assign({_directives:this.directives},this.options),i=new Un(void 0,s);this.atDirectives&&this.onError(t,"MISSING_CHAR","Missing directives-end indicator line"),i.range=[0,t,t],this.decorate(i,!1),yield i}}}const ia="\uFEFF",aa="",ra="",_s="";function no(n){switch(n){case ia:return"byte-order-mark";case aa:return"doc-mode";case ra:return"flow-error-end";case _s:return"scalar";case"---":return"doc-start";case"...":return"doc-end";case"":case`
`:case`\r
`:return"newline";case"-":return"seq-item-ind";case"?":return"explicit-key-ind";case":":return"map-value-ind";case"{":return"flow-map-start";case"}":return"flow-map-end";case"[":return"flow-seq-start";case"]":return"flow-seq-end";case",":return"comma"}switch(n[0]){case" ":case"	":return"space";case"#":return"comment";case"%":return"directive-line";case"*":return"alias";case"&":return"anchor";case"!":return"tag";case"'":return"single-quoted-scalar";case'"':return"double-quoted-scalar";case"|":case">":return"block-scalar-header"}return null}function Ke(n){switch(n){case void 0:case" ":case`
`:case"\r":case"	":return!0;default:return!1}}const li=new Set("0123456789ABCDEFabcdef"),so=new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"),bn=new Set(",[]{}"),io=new Set(` ,[]{}
\r	`),ts=n=>!n||io.has(n);class ao{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer="",this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(e,t=!1){if(e){if(typeof e!="string")throw TypeError("source is not a string");this.buffer=this.buffer?this.buffer+e:e,this.lineEndPos=null}this.atEnd=!t;let s=this.next??"stream";for(;s&&(t||this.hasChars(1));)s=yield*this.parseNext(s)}atLineEnd(){let e=this.pos,t=this.buffer[e];for(;t===" "||t==="	";)t=this.buffer[++e];return!t||t==="#"||t===`
`?!0:t==="\r"?this.buffer[e+1]===`
`:!1}charAt(e){return this.buffer[this.pos+e]}continueScalar(e){let t=this.buffer[e];if(this.indentNext>0){let s=0;for(;t===" ";)t=this.buffer[++s+e];if(t==="\r"){const i=this.buffer[s+e+1];if(i===`
`||!i&&!this.atEnd)return e+s+1}return t===`
`||s>=this.indentNext||!t&&!this.atEnd?e+s:-1}if(t==="-"||t==="."){const s=this.buffer.substr(e,3);if((s==="---"||s==="...")&&Ke(this.buffer[e+3]))return-1}return e}getLine(){let e=this.lineEndPos;return(typeof e!="number"||e!==-1&&e<this.pos)&&(e=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=e),e===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[e-1]==="\r"&&(e-=1),this.buffer.substring(this.pos,e))}hasChars(e){return this.pos+e<=this.buffer.length}setNext(e){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=e,null}peek(e){return this.buffer.substr(this.pos,e)}*parseNext(e){switch(e){case"stream":return yield*this.parseStream();case"line-start":return yield*this.parseLineStart();case"block-start":return yield*this.parseBlockStart();case"doc":return yield*this.parseDocument();case"flow":return yield*this.parseFlowCollection();case"quoted-scalar":return yield*this.parseQuotedScalar();case"block-scalar":return yield*this.parseBlockScalar();case"plain-scalar":return yield*this.parsePlainScalar()}}*parseStream(){let e=this.getLine();if(e===null)return this.setNext("stream");if(e[0]===ia&&(yield*this.pushCount(1),e=e.substring(1)),e[0]==="%"){let t=e.length,s=e.indexOf("#");for(;s!==-1;){const a=e[s-1];if(a===" "||a==="	"){t=s-1;break}else s=e.indexOf("#",s+1)}for(;;){const a=e[t-1];if(a===" "||a==="	")t-=1;else break}const i=(yield*this.pushCount(t))+(yield*this.pushSpaces(!0));return yield*this.pushCount(e.length-i),this.pushNewline(),"stream"}if(this.atLineEnd()){const t=yield*this.pushSpaces(!0);return yield*this.pushCount(e.length-t),yield*this.pushNewline(),"stream"}return yield aa,yield*this.parseLineStart()}*parseLineStart(){const e=this.charAt(0);if(!e&&!this.atEnd)return this.setNext("line-start");if(e==="-"||e==="."){if(!this.atEnd&&!this.hasChars(4))return this.setNext("line-start");const t=this.peek(3);if((t==="---"||t==="...")&&Ke(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,t==="---"?"doc":"stream"}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!Ke(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){const[e,t]=this.peek(2);if(!t&&!this.atEnd)return this.setNext("block-start");if((e==="-"||e==="?"||e===":")&&Ke(t)){const s=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=s,yield*this.parseBlockStart()}return"doc"}*parseDocument(){yield*this.pushSpaces(!0);const e=this.getLine();if(e===null)return this.setNext("doc");let t=yield*this.pushIndicators();switch(e[t]){case"#":yield*this.pushCount(e.length-t);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,"flow";case"}":case"]":return yield*this.pushCount(1),"doc";case"*":return yield*this.pushUntil(ts),"doc";case'"':case"'":return yield*this.parseQuotedScalar();case"|":case">":return t+=yield*this.parseBlockScalarHeader(),t+=yield*this.pushSpaces(!0),yield*this.pushCount(e.length-t),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let e,t,s=-1;do e=yield*this.pushNewline(),e>0?(t=yield*this.pushSpaces(!1),this.indentValue=s=t):t=0,t+=yield*this.pushSpaces(!0);while(e+t>0);const i=this.getLine();if(i===null)return this.setNext("flow");if((s!==-1&&s<this.indentNext&&i[0]!=="#"||s===0&&(i.startsWith("---")||i.startsWith("..."))&&Ke(i[3]))&&!(s===this.indentNext-1&&this.flowLevel===1&&(i[0]==="]"||i[0]==="}")))return this.flowLevel=0,yield ra,yield*this.parseLineStart();let a=0;for(;i[a]===",";)a+=yield*this.pushCount(1),a+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(a+=yield*this.pushIndicators(),i[a]){case void 0:return"flow";case"#":return yield*this.pushCount(i.length-a),"flow";case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,"flow";case"}":case"]":return yield*this.pushCount(1),this.flowKey=!0,this.flowLevel-=1,this.flowLevel?"flow":"doc";case"*":return yield*this.pushUntil(ts),"flow";case'"':case"'":return this.flowKey=!0,yield*this.parseQuotedScalar();case":":{const r=this.charAt(1);if(this.flowKey||Ke(r)||r===",")return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),"flow"}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){const e=this.charAt(0);let t=this.buffer.indexOf(e,this.pos+1);if(e==="'")for(;t!==-1&&this.buffer[t+1]==="'";)t=this.buffer.indexOf("'",t+2);else for(;t!==-1;){let a=0;for(;this.buffer[t-1-a]==="\\";)a+=1;if(a%2===0)break;t=this.buffer.indexOf('"',t+1)}const s=this.buffer.substring(0,t);let i=s.indexOf(`
`,this.pos);if(i!==-1){for(;i!==-1;){const a=this.continueScalar(i+1);if(a===-1)break;i=s.indexOf(`
`,a)}i!==-1&&(t=i-(s[i-1]==="\r"?2:1))}if(t===-1){if(!this.atEnd)return this.setNext("quoted-scalar");t=this.buffer.length}return yield*this.pushToIndex(t+1,!1),this.flowLevel?"flow":"doc"}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let e=this.pos;for(;;){const t=this.buffer[++e];if(t==="+")this.blockScalarKeep=!0;else if(t>"0"&&t<="9")this.blockScalarIndent=Number(t)-1;else if(t!=="-")break}return yield*this.pushUntil(t=>Ke(t)||t==="#")}*parseBlockScalar(){let e=this.pos-1,t=0,s;e:for(let a=this.pos;s=this.buffer[a];++a)switch(s){case" ":t+=1;break;case`
`:e=a,t=0;break;case"\r":{const r=this.buffer[a+1];if(!r&&!this.atEnd)return this.setNext("block-scalar");if(r===`
`)break}default:break e}if(!s&&!this.atEnd)return this.setNext("block-scalar");if(t>=this.indentNext){this.blockScalarIndent===-1?this.indentNext=t:this.indentNext=this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{const a=this.continueScalar(e+1);if(a===-1)break;e=this.buffer.indexOf(`
`,a)}while(e!==-1);if(e===-1){if(!this.atEnd)return this.setNext("block-scalar");e=this.buffer.length}}let i=e+1;for(s=this.buffer[i];s===" ";)s=this.buffer[++i];if(s==="	"){for(;s==="	"||s===" "||s==="\r"||s===`
`;)s=this.buffer[++i];e=i-1}else if(!this.blockScalarKeep)do{let a=e-1,r=this.buffer[a];r==="\r"&&(r=this.buffer[--a]);const o=a;for(;r===" ";)r=this.buffer[--a];if(r===`
`&&a>=this.pos&&a+1+t>o)e=a;else break}while(!0);return yield _s,yield*this.pushToIndex(e+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){const e=this.flowLevel>0;let t=this.pos-1,s=this.pos-1,i;for(;i=this.buffer[++s];)if(i===":"){const a=this.buffer[s+1];if(Ke(a)||e&&bn.has(a))break;t=s}else if(Ke(i)){let a=this.buffer[s+1];if(i==="\r"&&(a===`
`?(s+=1,i=`
`,a=this.buffer[s+1]):t=s),a==="#"||e&&bn.has(a))break;if(i===`
`){const r=this.continueScalar(s+1);if(r===-1)break;s=Math.max(s,r-2)}}else{if(e&&bn.has(i))break;t=s}return!i&&!this.atEnd?this.setNext("plain-scalar"):(yield _s,yield*this.pushToIndex(t+1,!0),e?"flow":"doc")}*pushCount(e){return e>0?(yield this.buffer.substr(this.pos,e),this.pos+=e,e):0}*pushToIndex(e,t){const s=this.buffer.slice(this.pos,e);return s?(yield s,this.pos+=s.length,s.length):(t&&(yield""),0)}*pushIndicators(){switch(this.charAt(0)){case"!":return(yield*this.pushTag())+(yield*this.pushSpaces(!0))+(yield*this.pushIndicators());case"&":return(yield*this.pushUntil(ts))+(yield*this.pushSpaces(!0))+(yield*this.pushIndicators());case"-":case"?":case":":{const e=this.flowLevel>0,t=this.charAt(1);if(Ke(t)||e&&bn.has(t))return e?this.flowKey&&(this.flowKey=!1):this.indentNext=this.indentValue+1,(yield*this.pushCount(1))+(yield*this.pushSpaces(!0))+(yield*this.pushIndicators())}}return 0}*pushTag(){if(this.charAt(1)==="<"){let e=this.pos+2,t=this.buffer[e];for(;!Ke(t)&&t!==">";)t=this.buffer[++e];return yield*this.pushToIndex(t===">"?e+1:e,!1)}else{let e=this.pos+1,t=this.buffer[e];for(;t;)if(so.has(t))t=this.buffer[++e];else if(t==="%"&&li.has(this.buffer[e+1])&&li.has(this.buffer[e+2]))t=this.buffer[e+=3];else break;return yield*this.pushToIndex(e,!1)}}*pushNewline(){const e=this.buffer[this.pos];return e===`
`?yield*this.pushCount(1):e==="\r"&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(e){let t=this.pos-1,s;do s=this.buffer[++t];while(s===" "||e&&s==="	");const i=t-this.pos;return i>0&&(yield this.buffer.substr(this.pos,i),this.pos=t),i}*pushUntil(e){let t=this.pos,s=this.buffer[t];for(;!e(s);)s=this.buffer[++t];return yield*this.pushToIndex(t,!1)}}class ro{constructor(){this.lineStarts=[],this.addNewLine=e=>this.lineStarts.push(e),this.linePos=e=>{let t=0,s=this.lineStarts.length;for(;t<s;){const a=t+s>>1;this.lineStarts[a]<e?t=a+1:s=a}if(this.lineStarts[t]===e)return{line:t+1,col:1};if(t===0)return{line:0,col:e};const i=this.lineStarts[t-1];return{line:t,col:e-i+1}}}}function it(n,e){for(let t=0;t<n.length;++t)if(n[t].type===e)return!0;return!1}function ci(n){for(let e=0;e<n.length;++e)switch(n[e].type){case"space":case"comment":case"newline":break;default:return e}return-1}function oa(n){switch(n==null?void 0:n.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"flow-collection":return!0;default:return!1}}function vn(n){switch(n.type){case"document":return n.start;case"block-map":{const e=n.items[n.items.length-1];return e.sep??e.start}case"block-seq":return n.items[n.items.length-1].start;default:return[]}}function It(n){var t;if(n.length===0)return[];let e=n.length;e:for(;--e>=0;)switch(n[e].type){case"doc-start":case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":case"newline":break e}for(;((t=n[++e])==null?void 0:t.type)==="space";);return n.splice(e,n.length)}function ui(n){if(n.start.type==="flow-seq-start")for(const e of n.items)e.sep&&!e.value&&!it(e.start,"explicit-key-ind")&&!it(e.sep,"map-value-ind")&&(e.key&&(e.value=e.key),delete e.key,oa(e.value)?e.value.end?Array.prototype.push.apply(e.value.end,e.sep):e.value.end=e.sep:Array.prototype.push.apply(e.start,e.sep),delete e.sep)}class oo{constructor(e){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source="",this.type="",this.lexer=new ao,this.onNewLine=e}*parse(e,t=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(const s of this.lexer.lex(e,t))yield*this.next(s);t||(yield*this.end())}*next(e){if(this.source=e,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=e.length;return}const t=no(e);if(t)if(t==="scalar")this.atNewLine=!1,this.atScalar=!0,this.type="scalar";else{switch(this.type=t,yield*this.step(),t){case"newline":this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+e.length);break;case"space":this.atNewLine&&e[0]===" "&&(this.indent+=e.length);break;case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":this.atNewLine&&(this.indent+=e.length);break;case"doc-mode":case"flow-error-end":return;default:this.atNewLine=!1}this.offset+=e.length}else{const s=`Not a YAML token: ${e}`;yield*this.pop({type:"error",offset:this.offset,message:s,source:e}),this.offset+=e.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){const e=this.peek(1);if(this.type==="doc-end"&&(e==null?void 0:e.type)!=="doc-end"){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:"doc-end",offset:this.offset,source:this.source});return}if(!e)return yield*this.stream();switch(e.type){case"document":return yield*this.document(e);case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return yield*this.scalar(e);case"block-scalar":return yield*this.blockScalar(e);case"block-map":return yield*this.blockMap(e);case"block-seq":return yield*this.blockSequence(e);case"flow-collection":return yield*this.flowCollection(e);case"doc-end":return yield*this.documentEnd(e)}yield*this.pop()}peek(e){return this.stack[this.stack.length-e]}*pop(e){const t=e??this.stack.pop();if(!t)yield{type:"error",offset:this.offset,source:"",message:"Tried to pop an empty stack"};else if(this.stack.length===0)yield t;else{const s=this.peek(1);switch(t.type==="block-scalar"?t.indent="indent"in s?s.indent:0:t.type==="flow-collection"&&s.type==="document"&&(t.indent=0),t.type==="flow-collection"&&ui(t),s.type){case"document":s.value=t;break;case"block-scalar":s.props.push(t);break;case"block-map":{const i=s.items[s.items.length-1];if(i.value){s.items.push({start:[],key:t,sep:[]}),this.onKeyLine=!0;return}else if(i.sep)i.value=t;else{Object.assign(i,{key:t,sep:[]}),this.onKeyLine=!i.explicitKey;return}break}case"block-seq":{const i=s.items[s.items.length-1];i.value?s.items.push({start:[],value:t}):i.value=t;break}case"flow-collection":{const i=s.items[s.items.length-1];!i||i.value?s.items.push({start:[],key:t,sep:[]}):i.sep?i.value=t:Object.assign(i,{key:t,sep:[]});return}default:yield*this.pop(),yield*this.pop(t)}if((s.type==="document"||s.type==="block-map"||s.type==="block-seq")&&(t.type==="block-map"||t.type==="block-seq")){const i=t.items[t.items.length-1];i&&!i.sep&&!i.value&&i.start.length>0&&ci(i.start)===-1&&(t.indent===0||i.start.every(a=>a.type!=="comment"||a.indent<t.indent))&&(s.type==="document"?s.end=i.start:s.items.push({start:i.start}),t.items.splice(-1,1))}}}*stream(){switch(this.type){case"directive-line":yield{type:"directive",offset:this.offset,source:this.source};return;case"byte-order-mark":case"space":case"comment":case"newline":yield this.sourceToken;return;case"doc-mode":case"doc-start":{const e={type:"document",offset:this.offset,start:[]};this.type==="doc-start"&&e.start.push(this.sourceToken),this.stack.push(e);return}}yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(e){if(e.value)return yield*this.lineEnd(e);switch(this.type){case"doc-start":{ci(e.start)!==-1?(yield*this.pop(),yield*this.step()):e.start.push(this.sourceToken);return}case"anchor":case"tag":case"space":case"comment":case"newline":e.start.push(this.sourceToken);return}const t=this.startBlockValue(e);t?this.stack.push(t):yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(e){if(this.type==="map-value-ind"){const t=vn(this.peek(2)),s=It(t);let i;e.end?(i=e.end,i.push(this.sourceToken),delete e.end):i=[this.sourceToken];const a={type:"block-map",offset:e.offset,indent:e.indent,items:[{start:s,key:e,sep:i}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=a}else yield*this.lineEnd(e)}*blockScalar(e){switch(this.type){case"space":case"comment":case"newline":e.props.push(this.sourceToken);return;case"scalar":if(e.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let t=this.source.indexOf(`
`)+1;for(;t!==0;)this.onNewLine(this.offset+t),t=this.source.indexOf(`
`,t)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(e){var s;const t=e.items[e.items.length-1];switch(this.type){case"newline":if(this.onKeyLine=!1,t.value){const i="end"in t.value?t.value.end:void 0,a=Array.isArray(i)?i[i.length-1]:void 0;(a==null?void 0:a.type)==="comment"?i==null||i.push(this.sourceToken):e.items.push({start:[this.sourceToken]})}else t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case"space":case"comment":if(t.value)e.items.push({start:[this.sourceToken]});else if(t.sep)t.sep.push(this.sourceToken);else{if(this.atIndentedComment(t.start,e.indent)){const i=e.items[e.items.length-2],a=(s=i==null?void 0:i.value)==null?void 0:s.end;if(Array.isArray(a)){Array.prototype.push.apply(a,t.start),a.push(this.sourceToken),e.items.pop();return}}t.start.push(this.sourceToken)}return}if(this.indent>=e.indent){const i=!this.onKeyLine&&this.indent===e.indent,a=i&&(t.sep||t.explicitKey)&&this.type!=="seq-item-ind";let r=[];if(a&&t.sep&&!t.value){const o=[];for(let l=0;l<t.sep.length;++l){const c=t.sep[l];switch(c.type){case"newline":o.push(l);break;case"space":break;case"comment":c.indent>e.indent&&(o.length=0);break;default:o.length=0}}o.length>=2&&(r=t.sep.splice(o[1]))}switch(this.type){case"anchor":case"tag":a||t.value?(r.push(this.sourceToken),e.items.push({start:r}),this.onKeyLine=!0):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case"explicit-key-ind":!t.sep&&!t.explicitKey?(t.start.push(this.sourceToken),t.explicitKey=!0):a||t.value?(r.push(this.sourceToken),e.items.push({start:r,explicitKey:!0})):this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case"map-value-ind":if(t.explicitKey)if(t.sep)if(t.value)e.items.push({start:[],key:null,sep:[this.sourceToken]});else if(it(t.sep,"map-value-ind"))this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:r,key:null,sep:[this.sourceToken]}]});else if(oa(t.key)&&!it(t.sep,"newline")){const o=It(t.start),l=t.key,c=t.sep;c.push(this.sourceToken),delete t.key,delete t.sep,this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,key:l,sep:c}]})}else r.length>0?t.sep=t.sep.concat(r,this.sourceToken):t.sep.push(this.sourceToken);else if(it(t.start,"newline"))Object.assign(t,{key:null,sep:[this.sourceToken]});else{const o=It(t.start);this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,key:null,sep:[this.sourceToken]}]})}else t.sep?t.value||a?e.items.push({start:r,key:null,sep:[this.sourceToken]}):it(t.sep,"map-value-ind")?this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{const o=this.flowScalar(this.type);a||t.value?(e.items.push({start:r,key:o,sep:[]}),this.onKeyLine=!0):t.sep?this.stack.push(o):(Object.assign(t,{key:o,sep:[]}),this.onKeyLine=!0);return}default:{const o=this.startBlockValue(e);if(o){if(o.type==="block-seq"){if(!t.explicitKey&&t.sep&&!it(t.sep,"newline")){yield*this.pop({type:"error",offset:this.offset,message:"Unexpected block-seq-ind on same line with key",source:this.source});return}}else i&&e.items.push({start:r});this.stack.push(o);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(e){var s;const t=e.items[e.items.length-1];switch(this.type){case"newline":if(t.value){const i="end"in t.value?t.value.end:void 0,a=Array.isArray(i)?i[i.length-1]:void 0;(a==null?void 0:a.type)==="comment"?i==null||i.push(this.sourceToken):e.items.push({start:[this.sourceToken]})}else t.start.push(this.sourceToken);return;case"space":case"comment":if(t.value)e.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(t.start,e.indent)){const i=e.items[e.items.length-2],a=(s=i==null?void 0:i.value)==null?void 0:s.end;if(Array.isArray(a)){Array.prototype.push.apply(a,t.start),a.push(this.sourceToken),e.items.pop();return}}t.start.push(this.sourceToken)}return;case"anchor":case"tag":if(t.value||this.indent<=e.indent)break;t.start.push(this.sourceToken);return;case"seq-item-ind":if(this.indent!==e.indent)break;t.value||it(t.start,"seq-item-ind")?e.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return}if(this.indent>e.indent){const i=this.startBlockValue(e);if(i){this.stack.push(i);return}}yield*this.pop(),yield*this.step()}*flowCollection(e){const t=e.items[e.items.length-1];if(this.type==="flow-error-end"){let s;do yield*this.pop(),s=this.peek(1);while((s==null?void 0:s.type)==="flow-collection")}else if(e.end.length===0){switch(this.type){case"comma":case"explicit-key-ind":!t||t.sep?e.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return;case"map-value-ind":!t||t.value?e.items.push({start:[],key:null,sep:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});return;case"space":case"comment":case"newline":case"anchor":case"tag":!t||t.value?e.items.push({start:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{const i=this.flowScalar(this.type);!t||t.value?e.items.push({start:[],key:i,sep:[]}):t.sep?this.stack.push(i):Object.assign(t,{key:i,sep:[]});return}case"flow-map-end":case"flow-seq-end":e.end.push(this.sourceToken);return}const s=this.startBlockValue(e);s?this.stack.push(s):(yield*this.pop(),yield*this.step())}else{const s=this.peek(2);if(s.type==="block-map"&&(this.type==="map-value-ind"&&s.indent===e.indent||this.type==="newline"&&!s.items[s.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type==="map-value-ind"&&s.type!=="flow-collection"){const i=vn(s),a=It(i);ui(e);const r=e.end.splice(1,e.end.length);r.push(this.sourceToken);const o={type:"block-map",offset:e.offset,indent:e.indent,items:[{start:a,key:e,sep:r}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=o}else yield*this.lineEnd(e)}}flowScalar(e){if(this.onNewLine){let t=this.source.indexOf(`
`)+1;for(;t!==0;)this.onNewLine(this.offset+t),t=this.source.indexOf(`
`,t)+1}return{type:e,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(e){switch(this.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return this.flowScalar(this.type);case"block-scalar-header":return{type:"block-scalar",offset:this.offset,indent:this.indent,props:[this.sourceToken],source:""};case"flow-map-start":case"flow-seq-start":return{type:"flow-collection",offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case"seq-item-ind":return{type:"block-seq",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case"explicit-key-ind":{this.onKeyLine=!0;const t=vn(e),s=It(t);return s.push(this.sourceToken),{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:s,explicitKey:!0}]}}case"map-value-ind":{this.onKeyLine=!0;const t=vn(e),s=It(t);return{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:s,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(e,t){return this.type!=="comment"||this.indent<=t?!1:e.every(s=>s.type==="newline"||s.type==="space")}*documentEnd(e){this.type!=="doc-mode"&&(e.end?e.end.push(this.sourceToken):e.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop()))}*lineEnd(e){switch(this.type){case"comma":case"doc-start":case"doc-end":case"flow-seq-end":case"flow-map-end":case"map-value-ind":yield*this.pop(),yield*this.step();break;case"newline":this.onKeyLine=!1;case"space":case"comment":default:e.end?e.end.push(this.sourceToken):e.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop())}}}function lo(n){const e=n.prettyErrors!==!1;return{lineCounter:n.lineCounter||e&&new ro||null,prettyErrors:e}}function co(n,e={}){const{lineCounter:t,prettyErrors:s}=lo(e),i=new oo(t==null?void 0:t.addNewLine),a=new to(e);let r=null;for(const o of a.compose(i.parse(n),!0,n.length))if(!r)r=o;else if(r.options.logLevel!=="silent"){r.errors.push(new Qt(o.range.slice(0,2),"MULTIPLE_DOCS","Source contains multiple documents; please use YAML.parseAllDocuments()"));break}return s&&t&&(r.errors.forEach(ai(n,t)),r.warnings.forEach(ai(n,t))),r}function nt(n,e,t){let s;const i=co(n,t);if(!i)return null;if(i.warnings.forEach(a=>Pi(i.options.logLevel,a)),i.errors.length>0){if(i.options.logLevel!=="silent")throw i.errors[0];i.errors=[]}return i.toJS(Object.assign({reviver:s},t))}const uo=`# Simulation family catalog source-of-truth.
#
# Each top-level key is one simulation family shown in the UI.
# Parameter definitions live in \`parameter-info.yaml\`.
# Display stat configuration lives in \`summary-stats-config.yaml\`.
#
# \`views\`
#   Optional display-mode video tabs.
#   - \`id\` must match a view key in the generated run manifest
#   - \`label\` renders text in the switcher
#   - \`icon\` can be used instead of text when a theme wants glyph-first tabs

planetary:
  label: Planetary
  placeholderImage: assets/planetary-parameter-overlay.webp
  parameterSubtitle: Set up your collision scenario to explore how varied the outcomes of giant impacts can be.  What parameters lead to the formation of a Moon like ours, a debris disk from which it could grow, or something dramatically different?
  views:
    - id: houdini
      label: Cinematic render
      icon: icon_houdini
      audio: false
      description: |-
        View the data of your simulated impact, rendered in 3D, as rock and iron get pushed and shocked by immense pressure, and pulled and disrupted by strong gravity.

        The colour, glow, and opacity of the visualised material are set directly by the simulation data.  Although, if we could see a real impact this close up, there would be a lot more thick dust making it harder to see than what is shown here.
    - id: material
      label: Material
      icon: icon_material
      audio: false
      description: See how materials mix at this planetary scale, with a cut-away view of your impact simulation.  The material is coloured to show the target-planet's metal core in purple, its rocky mantle in orange, the impactor's core in blue, and its mantle in yellow.
    - id: temperature
      label: Temperature
      icon: icon_temperature
      audio: false
      description: See how hot a planet gets when shocked and rocked by a giant impact, with a cut-away view of your impact simulation. The material is coloured to show the temperature, from hundreds of degrees in dark blue to tens of thousands in yellow.

galaxy:
  label: Galaxy
  placeholderImage: assets/galaxy_example.webp
  parameterSubtitle: Discover how brighter and fainter galaxies are shaped by their local neighbourhood. Can you make a spiral galaxy, an elliptical galaxy and an irregular galaxy?
  views:
    - id: hst
      label: Hubble Space Telescope
      icon: hubble-space-telescope
      audio: true
      description: See your galaxy as the Hubble Space Telescope would — a luminous swirl of billions of stars.  Brighter regions trace where the most stars were born while dark lanes mark the dust (complex molecules and tiny grains) that blocks starlight.
    - id: turntable
      label: 360 View
      icon: turntable
      description: A rotating view of the galaxy at the present day, showing the final state you created from every angle.
    - id: sph_plus_hst
      label: Large Scale Structure
      icon: large-scale-structure
      audio: true
      description: Zoom out to see the grand architecture of your galaxy — vast streams of gas funnelling in to sustain the galaxy's star formation along the hidden skeleton of dark matter that holds everything together.
    - id: line_trace
      label: Sonification
      icon: line-trace
      audio: true
      description: The sounds you are hearing denote different processes. This tab allows you to follow the sonification as it happens.  The harp-like notes denote the intensity of star formation, the wind-like sound maps to energy flowing out of the galaxy, and the Geiger-counter clicks indicate periods of strong supermassive black hole accretion.

cosmos:
  label: Cosmos
  placeholderImage: assets/cosmos_example.webp
  parameterSubtitle: Adjust the fundamental laws of the Universe and see how matter evolves from the beginning of time.  What parameters best explain the Universe we observe?
  views:
    - id: gas_density
      label: Gas Density
      icon: gas-density
      description: The density of gas in the Universe.  Gas collapses onto the cosmic web as it cools and succumbs to gravity.  Bright knots are galaxy clusters and groups, the wispy threads are filaments of gas stretching between them, and the dark empty patches are vast cosmic voids separating them.
    - id: gas_temperature
      label: Gas Temperature
      icon: gas-temperature
      description: The temperature of the gas in the Universe.  As gas collapses onto the cosmic web, it heats up but also cools as it radiates energy away.  This cooling is imperitive for the formation of galaxies and stars, which can only form in cold, dense gas.  However, once stars form they begin to heat the surrounding gas suppresing local star formation while supermassive black holes super heats gas as it falls into the black hole and ejects energy back into the surrounding gas on the largest scales.  These are the massive bubbles seen in the gas temperature view.
    - id: dark_matter_density
      label: Dark Matter
      icon: dark-matter
      description: The invisible scaffolding of the cosmos.  Dark matter outweighs ordinary matter five to one in our Universe — you can't see it, but without it, galaxies like ours would never have formed.
    - id: gas_metallicity_plus_stellar_density
      label: Metals + Stars
      icon: metals-stars
      description: See uncountably many stars be born and die across the age of the Universe.  This view combines the light of stars with the heavy elements they forge (oxygen, carbon, iron, etc.). These heavy elements are sprayed back into space by supernova explosions to seed the next generation of stars and continue the cycle that eventually leads to the formation of planets and life.
`,fo=`# Parameter definitions for each simulation family.
#
# Each top-level key is a simulation family. Parameters are keyed by id
# and define the range, step, and display formatting used by the
# parameter editor sliders in the selection overlay.
#
# Slider starting values are randomized in app code rather than authored here.
#
# \`description\` fields appear in a popover when the user clicks the info
# button next to a parameter name.

planetary:
  impactor_mass:
    label: Impactor Mass
    description: How big was the object that smashed into the young Earth?  A more massive impactor could spray out more debris — and perhaps result in a bigger Moon.
    unit: Earth masses
    min: 0.03
    max: 0.37
    step: 0.01
    primary: false
  impactor_velocity:
    label: Impact Speed
    description: How fast was the impactor traveling when it hit?  Faster collisions are more violent, ejecting more and hotter debris.
    unit: km/s
    min: 6.7
    max: 31
    step: 0.1
    primary: false
  impactor_angle:
    label: Impact Angle
    description: Was the impact head-on, or grazing at a high angle?  A direct hit blasts material straight out, while a sideswipe can spray the debris out into a disk, or even escape as a hit and run.
    unit: °
    min: 0
    max: 63
    step: 1
    primary: true

galaxy:
  crowding:
    label: Neighbourhood
    description: Are you making a galaxy that stays far away from others, is part of a group of galaxies, or joins a huge cluster of galaxies? Merging with other galaxies is more common in a more crowded neighbourhood.
    quali_labels:
      - lonely
      - sparse
      - bustling
      - crowded
    display_format: qualitative
    min: -0.5
    max: 3.5
    primary: true
  mass_rank:
    label: Luminosity
    description: How bright is the galaxy you're making? Brighter galaxies usually have more stars, are bigger and are more massive.
    quali_labels:
      - faintest
      - fainter
      - faint
      - bright
      - brighter
      - brightest
    display_format: qualitative
    min: -0.5
    max: 5.5
    primary: true

cosmos:
  baryon_fraction:
    label: Baryon Fraction
    description: How much of the Universe is made of ordinary "stuff" — the atoms that form stars, planets, and you?  Turn this up and there's more gas to make galaxies; turn it down and dark matter dominates.
    unit: ''
    min: 0.10
    max: 4
    step: 0.01
    value_scale: 0.159
    primary: true
  black_hole_strength:
    label: Black Hole Strength
    description: How powerfully do black holes push back?  As gas spirals inward it heats to millions of degrees and then some.  Some of that energy blasts back out as fierce winds or jets, shutting down star formation across entire galaxies.
    unit: 'K'
    min: 0.01
    max: 50.0
    step: 0.01
    value_scale: 8.80e7
    display_format: compact
    display_significant_figures: 3
    log_scale: true
    primary: true
  gravity_strength:
    label: Gravity
    description: What if gravity were stronger — or weaker?  Turn it up and the cosmic web forms faster, pulling galaxies into tighter clumps.  Turn it down and the Universe stays smoother and emptier for longer.
    unit: m/s²
    min: 0.01
    max: 10
    step: 0.01
    value_scale: 9.81
    display_significant_figures: 2
    log_scale: true
    primary: true
`,ho=`# Summary overlay display configuration for each simulation family.
#
# Each family has four config blocks:
#   resources       — cards shown in the "Resources Used" section
#   results         — bars shown in the "Similarity Results" section
#   simulationStats — cards shown in the "Simulation Stats" section
#   similarityScore — fallback score display when no scientific bars exist
#
# Stat fields:
#   id             — built-in metric key or key in the run's run_summary.yaml
#                    summaryMetrics map
#   label          — override for the card title (falls back to metric label)
#   value          — fallback display value (shown when the metric is missing;
#                    use -- to make absent data obvious)
#   unit           — appended after the formatted value
#   description    — explanatory text shown in a tap-to-open overlay
#   target         — reference value used by result bars for similarity scoring
#   value_scale    — multiply numeric values before formatting for display
#   display_format — \`integer\`, \`float\`, or \`scientific\`
#   precision      — decimal places (float mode only; ignored by compact/scientific)

planetary:
  resources:
    - &resource_runtime
      id: runtime
      value: '--'
      unit: hours
      display_format: float
      precision: 2
      description: How long the simulation took to run.  Calculating how everything moves and affects each other takes a lot of work, even for a supercomputer!
    - &resource_carbon_burnt
      id: carbonBurnt
      value: '--'
      unit: kg CO₂
      display_format: float
      precision: 2
      description: |
        The estimated carbon footprint of this run.  Carbon dioxide is a major driver of climate change, and supercomputer-driven research at this scale has real environmental costs that must be considered when we plan our research.  

        For context, driving the average car for 100 miles produces roughly 40 kg of CO₂, and the average transatlantic flight produces roughly 1,000 kg of CO₂ per passenger.
    - &resource_compute_used
      id: computeUsed
      value: '--'
      description: |
        How much computing time and memory the simulation needed to crunch all that physics. A CPU-hour is one hour of work for a single CPU core, 2 CPU cores working for 2 hours would be 4 CPU-hours. 

        With a supercomputer you can have thousands or tens of thousands of CPU cores working together, so a simulation can take a few hours to run but use tens of thousands of CPU-hours to do it.
  results:
    - id: moon_mass
      label: Moon-forming mass
      target: 1.0
      value: '--'
      unit: Lunar masses
      display_format: float
      precision: 2
      description: How big a moon was formed or could later form by growing out of orbiting debris.
    - id: earth_mass
      label: Planet mass
      target: 1.0
      value: '--'
      unit: Earth masses
      display_format: float
      precision: 2
      description: How big the planet ended up after the impact.
    - id: spin
      label: System spin
      target: 1.0
      value: '--'
      unit: Earth—Moon system
      display_format: float
      precision: 3
      description: The combined 'angular momentum' of the spinning planet and anything in orbit, compared with the real system (3.4×10³⁴ kg m² / s).
  simulationStats:
    - id: similarityScore
      label: Similarity score
      value: '--'
      description: How similar the planet—moon system after this impact would be to ours overall.
    - id: moon_iron_percent
      label: Moon-forming iron
      value: '--'
      unit: '%'
      display_format: float
      precision: 1
      description: |
        The fraction of the moon-forming material that is iron.  

        Our Moon is mostly rock with a very small iron core, around 2% of its mass.  Typical rocky planets like Earth are around 30% core and 70% mantle.
    - id: proto_earth_in_moon_percent
      label: Moon-forming proto-Earth
      value: '--'
      unit: '%'
      display_format: float
      precision: 1
      description: |
        What fraction of the moon-forming material came from the proto-Earth target rather than the impactor?  

        Analysis of Moon and Earth rocks shows their makeup is very similar, but most impact scenarios struggle to mix together enough material to immediately explain this.
    - id: likelihood
      label: Scenario likelihood
      value: '--'
      unit: ''
      display_format: string
      description: |
        We only have one Moon like ours to study, and it's possible that its formation wasn't very likely!  However, impacts at very low or high angles, or very high speeds, are less likely.  

        Impacts at very low speeds might not even be possible in reality without something mysterious to slow down the impactor, but that doesn't stop us from simulating what could happen if it did!
  similarityScore:
    value: '--'

galaxy:
  resources:
    - *resource_runtime
    - *resource_carbon_burnt
    - *resource_compute_used
  results:
    - id: crowding
      label: Neighbourhood
      target: 1
      value: '--'
      description: Are you making a galaxy that stays far away from others, is part of a group of galaxies, or joins a huge cluster of galaxies?  Merging with other galaxies is more common in a more crowded neighbourhood.
    - id: mass_rank
      label: Luminosity
      target: 3
      value: '--'
      description: How bright is the galaxy you're making?  Brighter galaxies usually have more stars, are bigger and are more massive.
  simulationStats:
    - id: stellar_mass_msun
      label: Stellar mass
      value: '--'
      unit: Msun
      display_format: compact
      precision: 3
      description: How many stars your galaxy managed to make.  Each solar mass is the weight of our own Sun.
    - id: stellar_size_kpc
      label: Stellar size
      value: '--'
      unit: ly
      value_scale: 3261.56
      display_format: compact
      precision: 2
      description: The size of your galaxy's star-lit disc from one edge to the other.
    - id: galaxy_age
      label: Galaxy age
      value: '--'
      unit: yrs
      value_scale: 1.0e9
      display_format: compact
      description: The average age of the stars in this galaxy.  Older galaxies tend to look redder and smoother, while younger ones are bluer and more chaotic.
    - id: black_hole_mass_msun
      label: Black hole mass
      value: '--'
      unit: Msun
      display_format: compact
      precision: 3
      description: The monster at the centre — how massive your galaxy's central black hole grew.
  similarityScore:
    value: '--'
  morphologyChecklist:
    - id: spiral
      label: Spiral
      description: A rotating disc of stars with graceful spiral arms winding outward from a bright centre.  The Milky Way is a spiral galaxy, and so are most of the large galaxies in our local Universe.
      hint: Spiral galaxies are common and can be found across a wide range in brightness.
    - id: elliptical
      label: Elliptical
      description: A smooth, rounded ball of stars with very little gas or dust.  Elliptical galaxies are often the result of major mergers between two or more galaxies, and they contain mostly older, redder stars.
      hint: Elliptical galaxies are rarer than spirals and irregulars. They are usually brighter and live in more crowded neighbourhoods.
    - id: irregular
      label: Irregular
      description: A galaxy with no clear shape — no spiral arms, no smooth oval.  Irregular galaxies are often smaller, chaotic systems that have been disturbed by interactions, or are still in the early stages of assembling themselves.
      hint: Fainter galaxies often have irregular shapes. Irregular galaxies can also result from collisions between galaxies.

cosmos:
  resources:
    - *resource_runtime
    - *resource_carbon_burnt
    - *resource_compute_used
  results:
    - id: stellar_fraction
      label: Stellar fraction
      target: 0.007851
      value: '--'
      unit: '%'
      value_scale: 100
      display_format: float
      precision: 2
      description: What fraction of your universe's mass ended up locked inside stars.
    - id: average_temperature_kelvin
      label: Average gas temperature
      target: 901647
      value: '--'
      unit: K
      display_format: compact
      description: The average temperature of gas across your universe.  Hotter gas means more energetic feedback from stars and black holes.
    - id: nhalos
      label: Galaxy halos
      target: 1587
      value: '--'
      display_format: integer
      description: How many galaxy-sized dark matter halos (above 10 billion solar masses) your universe managed to build.
  simulationStats:
    - id: simulationVolume
      label: Simulation Volume
      value: '--'
      description: The volume of this chunk of the universe.  When we run simulations we have to limit to a fixed volume of the universe that includes enough of what we want to study, while making sure the simulation doesn't become too costly.  We tend to describe this in terms of the length along a side, e.g. 25 Mpc/81.5M light years.
    - id: stellar_mass_msun
      label: Stellar mass formed
      value: '--'
      unit: Msun
      display_format: compact
      precision: 3
      description: How much "star-stuff" your chunk of the universe managed to cook up across all of cosmic history.  In our Universe we would expect roughly 4.8 trillion Msun of stellar mass in this volume of the universe.
    - id: number_of_black_holes
      label: Black holes formed
      value: '--'
      display_format: integer
      description: How many supermassive black holes with masses greater than 50k Msun popped into existence over the course of your chunk of the universe's evolution.  In our Universe we would expect roughly 4,800 black holes in this volume of the universe.
    - id: particlesUpdated
      label: Particles updated
      value: '--'
      display_format: compact
      description: The sheer number of moving pieces the simulation had to keep track of every single frame.  In our Universe we would expect roughly 19.1 billion particle updates in this volume of the universe.
  similarityScore:
    value: '--'
`,mo=`# Live telemetry HUD display configuration for each simulation family.
#
# - \`value\` is the initial/fallback display value
# - \`unit\` is appended by the app
# - \`live: true\` means a CSV stream should provide updates
# - \`live_key\` can override which CSV column should be used
# - \`from_video: true\` means the final value should be pulled from the active
#   video's sidecar metadata YAML
# - \`video_key\` can override which metadata key should be used
# - \`scale_with_time: true\` (when \`live\`) scales the final metadata value
#   linearly by normalized playback time
# - \`value_scale\` multiplies a live numeric value before formatting

planetary:
  liveStats:
    - id: impactor_mass
      value: '0.10'
      unit: Earth masses
      live: false
      precision: 2
    - id: impactor_velocity
      value: '12.0'
      unit: km/s
      live: false
      precision: 2
    - id: impactor_angle
      value: '45'
      unit: °
      live: false
    - id: time
      value: 0.0
      unit: hours
      label: Time
      live: true
      live_key: time_seconds
      value_scale: 2.777777777777778e-4
      precision: 2
    - id: particlesUpdated
      value: '0'
      label: Particle updates
      live: true
      live_key: particlesUpdated
      integer: true

galaxy:
  liveStats:
    - id: redshift
      value: 0.0
      unit: ''
      label: Redshift
      live: true
      live_key: Redshift
    - id: cosmic_time
      value: 0.0
      unit: yrs
      label: Universe Age
      live: true
      live_key: CosmicTime_Gyr
      value_scale: 1.0e9
    - id: stellar_mass
      value: '0'
      unit: Msun
      label: Stellar Mass
      live: true
      live_key: StellarMassWithinR200_Msun
    - id: stellar_size
      value: 0.0
      unit: ly
      label: Stellar Size
      live: true
      live_key: StellarHalfMassRadius_kpc
      value_scale: 3261.56
    - id: black_hole_mass
      value: '0'
      unit: Msun
      label: Black Hole Mass
      live: true
      live_key: BHSubgridMassWithinR200_Msun
    - id: star_formation_rate
      value: 0.0
      unit: Msun/yr
      label: Star Formation Rate
      live: true
      live_key: StarFormationRateWithinR200_Msun_per_yr

cosmos:
  liveStats:
    - id: age
      value: 0.0
      unit: yrs
      live: true
      live_key: age_years
      label: Universe Age
    - id: redshift
      value: 0.0
      unit: ''
      live: true
      label: Redshift
    - id: stellar_mass
      value: '0'
      label: Stellar Mass
      unit: Msun
      live: true
    - id: bh_mass
      value: '0'
      label: Black Hole Mass
      unit: Msun
      live: true
    - id: g_updates_total
      value: '0'
      label: Particle updates
      live: true
      integer: true
`;function ae(n){if(/^[a-z]+:\/\//i.test(n)||n.startsWith("data:")||n.startsWith("blob:"))return n;const e="/engine/",t=e.endsWith("/")?e:`${e}/`,s=n.startsWith("/")?n.slice(1):n;return`${t}${s}`}function la(n,e,t){const s=n.indexOf("#"),i=s>=0?n.slice(0,s):n,a=s>=0?n.slice(s):"",r=new RegExp(`([?&])${po(e)}=[^&#]*`);if(r.test(i))return`${i.replace(r,`$1${e}=${encodeURIComponent(t)}`)}${a}`;const o=i.includes("?")?"&":"?";return`${i}${o}${e}=${encodeURIComponent(t)}${a}`}function po(n){return n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}const go=nt(uo),yo=nt(fo),ns=nt(ho),bo=nt(mo),Lt=Object.entries(go).map(([n,e])=>{var r,o,l;const t=vo(ns[n]),s=(((r=ns[n])==null?void 0:r.results)??[]).map(wo),i=((o=bo[n])==null?void 0:o.liveStats)??[],a=yo[n]??{};return{id:n,label:e.label,placeholderImage:ae(e.placeholderImage),parameterSubtitle:e.parameterSubtitle,metadata:{results:s,summaryStats:t.map(Ss),liveStats:i.map(Ss),morphologyChecklist:(l=ns[n])==null?void 0:l.morphologyChecklist},parameters:Object.entries(a).map(([c,u])=>{const f=u.quali_labels,p=f!==void 0&&f.length>0,m=p?0:u.min,y=p?f.length-1:u.max,h=p?1:u.step??_o(u.min,u.max),g=p?Math.floor(f.length/2):u.log_scale?Math.sqrt(u.min*u.max):So(u.min,u.max);return{id:c,label:u.label,unit:u.unit??"",min:m,max:y,step:h,fallbackValue:g,description:u.description,valueScale:u.value_scale,displayUnit:u.display_unit,displayFormat:u.display_format,displaySignificantFigures:u.display_significant_figures,logScale:u.log_scale,qualiLabels:f,primary:u.primary??!0}}),views:(e.views??[]).map(c=>({id:c.id,label:c.label,icon:c.icon,audio:c.audio??!1,description:c.description}))}});function vo(n){if(!n)return[];const e=[];for(const t of n.resources??[])e.push({...t,section:"resources"});for(const t of n.simulationStats??[])e.push({...t,section:"simulationStats"});return n.similarityScore&&e.push({id:"similarityScore",value:n.similarityScore.value}),e}function Ss(n){return{id:n.id,label:n.label,section:n.section,value:n.value,unit:n.unit,description:n.description,live:n.live??!1,liveKey:n.live_key,fromVideo:n.from_video??!1,videoKey:n.video_key,scaleWithTime:n.scale_with_time??!1,integer:n.integer??!1,valueScale:n.value_scale,displayFormat:n.display_format,precision:n.precision}}function wo(n){return{...Ss(n),target:n.target}}function _o(n,e){const s=Math.max(e-n,1e-9)/100,i=10**Math.floor(Math.log10(s)),a=s/i;let r=1;return a<=1?r=1:a<=2?r=2:a<=5?r=5:r=10,r*i}function So(n,e){return n+(e-n)/2}const ca="universe-engine-theme",ua=[{id:"glass",label:"Glass",icon:"[ ]"},{id:"matrix",label:"Matrix",icon:"[#]"},{id:"hal",label:"HAL 9000",icon:"( )"},{id:"nostromo",label:"Nostromo",icon:"[=]"},{id:"tron",label:"Tron",icon:"<>"}];function ko(){const n=localStorage.getItem(ca);return Io(n)?n:"glass"}function ss(n){document.documentElement.setAttribute("data-theme",n),localStorage.setItem(ca,n)}function Eo(n,e,t){const s=document.createElement("div");s.className="theme-picker";const i=new Map;for(const r of ua){const o=document.createElement("button");o.className="theme-picker__option",o.type="button",o.innerHTML=`
      <span class="theme-picker__icon">${r.icon}</span>
      <span class="theme-picker__label">${r.label}</span>
    `,o.addEventListener("click",()=>{a(r.id),t(r.id)}),s.appendChild(o),i.set(r.id,o)}n.appendChild(s),a(e);function a(r){for(const[o,l]of i.entries()){const c=o===r;l.classList.toggle("active",c),l.setAttribute("aria-pressed",String(c))}}return{setActive:a}}function Io(n){return ua.some(e=>e.id===n)}let Ie=null,We="primary";function Lo(n,e=null){Ie={primaryBase:n.replace(/\/+$/,""),backupBase:e?e.replace(/\/+$/,""):null}}function No(){Ie=null,We="primary"}function Co(n){We=n}function Ao(n){return n==="local"?{mode:"local",base:null}:Ie?{mode:We,base:da()}:{mode:"primary",base:null}}function Ge(n){if(!Ie)return n;const e=da();if(!e)return n;if(/^https?:\/\//i.test(n)){const t=new URL(n);return!fi(t,Ie.primaryBase)&&(!Ie.backupBase||!fi(t,Ie.backupBase))?n:hi(e,`${t.pathname}${t.search}${t.hash}`)}return hi(e,n)}async function at(n,e){const t=Ge(n),s=!!(Ie!=null&&Ie.backupBase)&&We==="primary";try{const i=await fetch(t,e);if(i.ok||!s)return i;const a=await di(n,e);return a.ok&&(We="backup"),a}catch(i){if(!s)throw i;const a=await di(n,e);return a.ok&&(We="backup"),a}}function da(){return Ie?We==="backup"&&Ie.backupBase?Ie.backupBase:Ie.primaryBase:null}async function di(n,e){if(!(Ie!=null&&Ie.backupBase))throw new Error("Backup asset host is not configured.");const t=We;We="backup";try{const s=await fetch(Ge(n),e);return s.ok||(We=t),s}catch(s){throw We=t,s}}function fi(n,e){const t=new URL(e);return n.origin===t.origin}function hi(n,e){return`${n}${e.startsWith("/")?"":"/"}${e}`}function To(n,e){const t=document.createElement("div");t.className="viewport";const s=document.createElement("video");s.className="viewport__media is-empty",s.crossOrigin="anonymous",s.src=e,s.loop=!1,s.muted=!0,s.playsInline=!0,s.preload="auto",s.setAttribute("aria-label","Simulation output"),t.appendChild(s),n.appendChild(t);let i,a,r,o=new Set,l=!1;const c=new Map,u=new Map,f=new Map;let p=null,m=null;const y=document.createElement("canvas"),h=y.getContext("2d");s.addEventListener("play",()=>r==null?void 0:r(!1)),s.addEventListener("pause",()=>r==null?void 0:r(!0)),s.addEventListener("ended",()=>r==null?void 0:r(!0)),s.addEventListener("timeupdate",()=>{!i||!Number.isFinite(s.duration)||s.duration<=0||i(s.currentTime/s.duration)}),s.addEventListener("ended",()=>{a==null||a()});let g=s.playbackRate;function S(){p&&(URL.revokeObjectURL(p),p=null)}function _(C,v={}){const A=u.get(C);A&&(u.delete(C),v={...v,ownedObjectUrl:!0},C=A),s.classList.add("fade-out"),window.setTimeout(()=>{if(s.src.endsWith(C)){s.classList.remove("fade-out");return}const B=s.muted,P=v.seekFraction;S(),m=null,p=v.ownedObjectUrl?C:null,s.src=C,s.load(),s.onloadeddata=()=>{if(s.muted=B,P!==void 0&&Number.isFinite(s.duration)&&s.duration>0){const G=Math.max(0,Math.min(.999,P));s.currentTime=G*s.duration}else s.currentTime=0;s.playbackRate=g,s.classList.remove("fade-out"),v.autoplay&&s.play().catch(()=>{})}},120)}function E(C){s.muted=C}async function k(){await s.play()}function N(){s.pause()}function I(){s.classList.add("is-empty")}function T(){s.removeAttribute("src"),s.load(),m=null}function b(){s.classList.remove("is-empty")}function O(C){if(!Number.isFinite(s.duration)||s.duration<=0)return;const v=Math.max(0,Math.min(1,C));s.currentTime=v*s.duration}function q(){s.currentTime=0,i==null||i(0)}function x(C=8e3){return s.readyState>=HTMLMediaElement.HAVE_CURRENT_DATA?Promise.resolve():new Promise(v=>{const A=()=>{P(),v()},B=window.setTimeout(()=>{P(),v()},Math.max(0,C));function P(){window.clearTimeout(B),s.removeEventListener("loadeddata",A)}s.addEventListener("loadeddata",A,{once:!0})})}function D(C,v=8e3){const A=Math.max(0,C);return A===0||j(A)?Promise.resolve():new Promise(B=>{const P=()=>{j(A)&&(fe(),B())},G=window.setTimeout(()=>{fe(),B()},Math.max(0,v));function fe(){window.clearTimeout(G),s.removeEventListener("progress",P),s.removeEventListener("canplay",P),s.removeEventListener("loadeddata",P)}s.addEventListener("progress",P),s.addEventListener("canplay",P),s.addEventListener("loadeddata",P),P()})}function H(C=250){return!s.seeking&&s.readyState>=HTMLMediaElement.HAVE_CURRENT_DATA?Promise.resolve():new Promise(v=>{const A=()=>{s.seeking||s.readyState<HTMLMediaElement.HAVE_CURRENT_DATA||(P(),v())},B=window.setTimeout(()=>{P(),v()},Math.max(0,C));function P(){window.clearTimeout(B),s.removeEventListener("seeked",A),s.removeEventListener("canplay",A),s.removeEventListener("loadeddata",A)}s.addEventListener("seeked",A),s.addEventListener("canplay",A),s.addEventListener("loadeddata",A),A()})}function j(C){const v=s.currentTime;for(let A=0;A<s.buffered.length;A+=1){const B=s.buffered.start(A),P=s.buffered.end(A);if(!(v<B||v>P))return P-v>=C}return!1}function se(C){o=new Set(C.filter(Boolean).filter(v=>v!==s.currentSrc)),l||F()}function re(){l=!0,J(),be()}function L(){if(!l){F();return}l=!1,F()}function F(){for(const[C,v]of c.entries())o.has(C)||(v.removeAttribute("src"),v.load(),c.delete(C));for(const[C,v]of f.entries())o.has(C)||(v.abort(),f.delete(C));for(const C of o){if(!c.has(C)){const v=document.createElement("video");v.preload="auto",v.crossOrigin="anonymous",v.muted=!0,v.playsInline=!0,v.src=Ge(C),v.load(),c.set(C,v)}u.has(C)||f.has(C)||oe(C)}}function J(){for(const C of c.values())C.removeAttribute("src"),C.load();c.clear()}function be(){for(const C of f.values())C.abort();f.clear()}function oe(C){const v=new AbortController;f.set(C,v);const A=la(C,"_",`${Date.now()}`);at(A,{signal:v.signal}).then(async B=>{if(!B.ok)return;const P=await B.blob();o.has(C)&&u.set(C,URL.createObjectURL(P))}).catch(B=>{B instanceof DOMException&&B.name}).finally(()=>{f.get(C)===v&&f.delete(C)})}function ve(){o.clear(),l=!1,J(),be();for(const C of u.values())URL.revokeObjectURL(C);u.clear()}function we(C){return u.get(C)??null}function ge(){if(!(!h||s.readyState<2||s.videoWidth===0||s.videoHeight===0)){y.width=s.videoWidth,y.height=s.videoHeight;try{h.drawImage(s,0,0,y.width,y.height),m=y.toDataURL("image/jpeg",.85)}catch{m=null}}}function le(){return ge(),m}function ie(C){i=C}function de(C){a=C}return{setSource:_,setMuted:E,play:k,pause:N,hideMedia:I,clearSource:T,showMedia:b,seekToFraction:O,resetPlayback:q,waitForLoadedData:x,waitForBufferedAhead:D,waitForSeekSettled:H,onTimeUpdate:ie,onEnded:de,getDurationSeconds:()=>Number.isFinite(s.duration)?s.duration:0,getCurrentTimeSeconds:()=>Number.isFinite(s.currentTime)?s.currentTime:0,getPlaybackFraction:()=>!Number.isFinite(s.duration)||s.duration<=0?0:s.currentTime/s.duration,isPaused:()=>s.paused,setPlaybackRate:C=>{g=C,s.playbackRate=C},getPlaybackRate:()=>g,onPlayStateChange:C=>{r=C},getElement:()=>t,prewarmSources:se,suspendPrewarming:re,resumePrewarming:L,clearPrewarmedSources:ve,getPrewarmedBlobUrl:we,captureFrame:le}}const Mo=[.25,.5,1,2];function Oo(n,e={}){const{onChange:t,onTogglePlay:s,onSpeedChange:i,onSummaryClick:a,onAudioToggle:r,onScrubStart:o,onScrubEnd:l,initialSpeed:c=1}=e,u=document.createElement("div");let f=!1;u.className="timeline";const p=document.createElement("div");p.className="timeline__bar-row";const m=document.createElement("div");m.className="timeline__audio is-hidden";const y=document.createElement("button");y.className="timeline__audio-btn",y.type="button",y.setAttribute("aria-label","Toggle audio mute"),y.innerHTML=xo(),y.addEventListener("click",()=>r==null?void 0:r()),m.appendChild(y);const h=document.createElement("button");h.className="timeline__play-btn",h.type="button",h.setAttribute("aria-label","Toggle playback"),h.addEventListener("click",()=>s==null?void 0:s());const g=document.createElement("input");g.className="timeline__slider",g.type="range",g.min="0",g.max="1000",g.step="1",g.value="0",g.style.setProperty("--fill","0%"),g.setAttribute("aria-label","Simulation time");const S=document.createElement("div");S.className="timeline__speed";const _=document.createElement("button");_.className="timeline__speed-btn",_.type="button",_.setAttribute("aria-label","Playback speed"),_.addEventListener("click",()=>{S.classList.toggle("open")});const E=document.createElement("div");E.className="timeline__speed-menu";for(const b of Mo){const O=document.createElement("button");O.className="timeline__speed-option",O.type="button",O.textContent=is(b),O.addEventListener("click",()=>{S.classList.remove("open"),i==null||i(b)}),E.appendChild(O)}S.appendChild(_),S.appendChild(E);const k=document.createElement("button");k.className="timeline__summary-btn",k.type="button",k.setAttribute("aria-label","View run summary"),k.textContent="ⓘ",k.addEventListener("click",()=>a==null?void 0:a()),p.appendChild(m),p.appendChild(h),p.appendChild(g),p.appendChild(S),p.appendChild(k);let N=null,I=null;return g.addEventListener("input",()=>{const b=parseInt(g.value,10)/1e3;g.style.setProperty("--fill",`${b*100}%`),N=b,I===null&&(I=requestAnimationFrame(()=>{if(I=null,N===null)return;const O=N;N=null,t==null||t(O)}))}),g.addEventListener("pointerdown",()=>{f||(f=!0,o==null||o())}),g.addEventListener("pointerup",()=>{f&&(f=!1,l==null||l())}),g.addEventListener("change",()=>{f&&(f=!1,l==null||l())}),document.addEventListener("click",b=>{S.contains(b.target)||S.classList.remove("open")}),u.appendChild(p),n.appendChild(u),T(c),{setPosition(b){const O=Math.max(0,Math.min(1,b));g.value=String(Math.round(O*1e3)),g.style.setProperty("--fill",`${O*100}%`)},setPlaying(b){h.textContent=b?"❚❚︎":"▶︎",h.classList.toggle("is-paused",!b),h.setAttribute("aria-label",b?"Pause":"Play")},setSpeed(b){T(b)},setAudioVisible(b){m.hidden=!b,m.classList.toggle("is-hidden",!b)},setMuted(b){y.classList.toggle("is-muted",b),y.setAttribute("aria-label",b?"Unmute audio":"Mute audio")}};function T(b){_.textContent=is(b);for(const O of E.children)O.classList.toggle("is-active",O.textContent===is(b))}}function is(n){return`x${n}`}function xo(){return`
    <svg class="timeline__audio-icon" viewBox="0 0 24 24" fill="none"
         stroke="currentColor" stroke-width="1.5"
         stroke-linecap="round" stroke-linejoin="round"
         aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path class="timeline__audio-waves" d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path class="timeline__audio-waves" d="M19.07 4.93a10 10 0 0 1 0 14.14" />
      <line class="timeline__audio-mute-x" x1="3" y1="3" x2="21" y2="21"
            stroke="currentColor" stroke-width="2" />
    </svg>`}function Po(n,e){const t=Math.min(fa(e),2);return n.toFixed(t)}function Be(n,e){return e?`${n} ${e}`:n}function Vn(n){const e=Math.abs(n),t=n<0?"−":"";return Number.isFinite(n)?e<1e3?Yt(n):e<1e6?`${t}${Yt(n/1e3)}k`:e<1e9?`${t}${Yt(n/1e6)}M`:e<1e12?`${t}${Yt(n/1e9)}B`:`${t}${Yt(n/1e12)}T`:String(n)}function Yt(n){return n.toFixed(1).replace(new RegExp("\\.0+$|(?<=\\..*?)0+$","g"),"").replace(/\.$/,"")}function Ro(n,e={}){const t=n.trim();if(t.length===0)return n;const s=Number(t);if(!Number.isFinite(s))return n;const i=s*(e.scale??1);return e.integer?Math.max(0,Math.round(i)).toLocaleString(void 0):i.toFixed(2).replace(new RegExp("\\.0+$|(?<=\\..*?)0+$","g"),"").replace(/\.$/,"")}function Nn(n,e={}){const t=n.trim();if(t.length===0)return n;const s=Number(t);if(!Number.isFinite(s))return n;const i=e.mode??"float",a=s*(e.scale??1);if(i==="integer")return Math.round(a).toLocaleString(void 0);if(i==="scientific"||i==="compact")return Vn(a);const r=Math.max(0,e.precision??2);return a.toFixed(r).replace(new RegExp("\\.0+$|(?<=\\..*?)0+$","g"),"").replace(/\.$/,"")}function mt(n,e,t={}){const s=t.scale??1,i=n*s,a=e*s;return t.format==="qualitative"?String(Math.round(n)):t.format==="compact"||t.format==="scientific"?Vn(i):Po(i,a)}function fa(n){const e=String(n),t=e.indexOf(".");return t===-1?0:e.length-t-1}function $o(n){const e=document.createElement("aside");e.className="data-panel";const t=document.createElement("div");return t.className="data-panel__metrics",e.appendChild(t),n.appendChild(e),{update(s,i,a={}){t.innerHTML="";const r=Fo(s,i,a);for(const o of s.metadata.liveStats){const l=Uo(o,r),c=document.createElement("div");c.className="data-panel__metric",c.innerHTML=`
          <span class="data-panel__metric-label">${l.label}</span>
          <span class="data-panel__metric-value">${l.value}</span>
        `,t.appendChild(c)}}}}function Fo(n,e,t){const s=Object.fromEntries(n.parameters.map(a=>[a.id,{label:a.label,value:a.displayFormat==="qualitative"&&a.qualiLabels?a.qualiLabels[Math.round(e[a.id]??a.fallbackValue)]??"--":mt(e[a.id]??a.fallbackValue,a.step,{scale:a.valueScale,format:a.displayFormat,significantFigures:a.displaySignificantFigures})}])),i={scale:{label:"Scale",value:n.label},parameters:{label:"Parameters",value:String(n.parameters.length)}};return{...s,...i,...Object.fromEntries(Object.entries(t).map(([a,r])=>[a,{label:Bo(a),value:r}]))}}function Bo(n){return n.replace(/_/g," ").replace(/([a-z0-9])([A-Z])/g,"$1 $2")}function Uo(n,e){const t=e[n.id]??{label:n.id,value:"--"},s=n.liveKey??n.id,i=e[s],a=Vo((i==null?void 0:i.value)??t.value??"--",n,!!i);return{label:n.label??(i==null?void 0:i.label)??t.label,value:Be(a,n.unit)}}function Vo(n,e,t){if(n==="--")return n;const s=Number(n);if(!Number.isFinite(s))return n;const i=e.valueScale??1,a=s*i;return typeof e.precision=="number"&&!e.integer?a.toFixed(Math.max(0,e.precision)):t?e.integer?Vn(Math.round(a)):Do(a):e.integer?Math.max(0,Math.round(a)).toLocaleString(void 0):Ro(n,{integer:e.integer})}function Do(n){const e=Math.abs(n),t=n<0?"−":"";return e<1e3?n.toFixed(2):e<1e6?`${t}${(e/1e3).toFixed(2)}k`:e<1e9?`${t}${(e/1e6).toFixed(2)}M`:e<1e12?`${t}${(e/1e9).toFixed(2)}B`:`${t}${(e/1e12).toFixed(2)}T`}function ha(){const n=ae("assets/2-McAlpine.webp"),e=document.createElement("div"),t=document.createElement("button");t.className="view-switcher__info entry-overlay__info-button",t.type="button",t.setAttribute("aria-label","About this experience"),t.appendChild(jo()),e.className="sci-modal is-hidden",e.innerHTML=`
    <div class="entry-info-modal">
      <button class="entry-info-modal__close" type="button" aria-label="Close">×</button>
      <div class="entry-info-modal__shell">
        <div class="entry-info-modal__media">
          <img
            class="entry-info-modal__image"
            src="${n}"
            alt="Universe Engine preview"
            width="1920"
            height="1080"
            decoding="async"
          />
          <div class="entry-info-modal__media-copy">
            <p class="entry-info-modal__eyebrow">Universe Engine</p>
            <h2 class="entry-info-modal__headline">Explore Cosmic Simulations On Human Scales</h2>
          </div>
        </div>
        <div class="entry-info-modal__content">
          <div class="entry-info-modal__header">
            <p class="entry-info-modal__eyebrow">About</p>
            <h2 class="entry-info-modal__title">What Is The Universe Engine?</h2>
            <p class="entry-info-modal__subtitle">
              Universe Engine turns large scientific simulations into an interactive hands-on
              experience 
            </p>
          </div>
          <div class="entry-info-modal__body">
            <section class="entry-info-modal__section">
              <p class="entry-info-modal__copy">
                Choose a cosmic scale, select your inputs, and see how those decisions reshape the cosmos.
              </p>
              <p class="entry-info-modal__copy">
                Run your own simulations of proto-planetary impacts, galaxy formation, and cosmic evolution.
              </p>
              <p class="entry-info-modal__copy">
                Compare your choices with real scientific targets and outputs, and see the computational cost
                of real computational astrophysical research.  
              </p>
            </section>
            <section class="entry-info-modal__section">
              <h3 class="entry-info-modal__section-title">From Universes to Worlds</h3>
              <div class="entry-info-modal__theme-list">
                <div class="entry-info-modal__theme">
                  <p class="entry-info-modal__theme-title">Cosmos</p>
                  <p class="entry-info-modal__copy">
                    The largest structures in the Universe began as tiny ripples in the early cosmos. Over billions
                    of years, gravity amplifies these subtle differences, drawing dark matter and eventually
                    gas into a vast cosmic web — the skeleton of the Universe. Along this skeleton, gas continues
                    to collapse, forming stars, galaxies, stars, planets, and eventually us. Explore how changing
                    the fundamental laws of the Universe shapes the filaments, clusters, and voids we see today.
                  </p>
                </div>
                <div class="entry-info-modal__theme">
                  <p class="entry-info-modal__theme-title">Galaxy</p>
                  <p class="entry-info-modal__copy">
                    Galaxies emerge from darkness as gas collapses and cools on cosmic scales. Within them, stars
                    are born, live, and die, recycling matter into new generations of stars and planets.
                    These processes ultimately help create the conditions for life as we know it. But no two galaxies
                    are quite the same. Their shapes, colours, sizes, and histories are shaped by the complex
                    interplay of dark matter, gas, stars, and cosmic environment. Explore this diversity
                    and discover the many kinds of galaxies in our Universe — and what drives their differences.
                  </p>
                </div>
                <div class="entry-info-modal__theme">
                  <p class="entry-info-modal__theme-title">Planetary</p>
                  <p class="entry-info-modal__copy">
                    Even the smallest changes in angle, speed, or mass can completely transform how a giant
                    impact unfolds. See if you can find the right combination to form a Moon like ours, and uncover
                    the hidden interplay between the initial conditions that turns planetary chaos into an Earth–Moon system.
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  `;const s=e.querySelector(".entry-info-modal__close");function i(){e.classList.remove("is-hidden")}function a(){e.classList.add("is-hidden")}return t.addEventListener("click",i),s.addEventListener("click",a),e.addEventListener("click",r=>{r.target===e&&a()}),{infoButton:t,infoModal:e,open:i,close:a}}function Ho(n){const e=document.createElementNS("http://www.w3.org/2000/svg","svg");return e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("fill","none"),e.setAttribute("stroke","currentColor"),e.setAttribute("stroke-width","1.5"),e.setAttribute("stroke-linecap","round"),e.setAttribute("stroke-linejoin","round"),e.innerHTML=n,e}function jo(){return Ho(`
    <circle cx="12" cy="12" r="10"></circle>
    <path d="M12 16.5v-6"></path>
    <circle cx="12" cy="8.5" r="1.1" fill="currentColor" stroke="none"></circle>
  `)}const qo={planetary:"Smash a planet into the early Earth.  Can you make the Moon?",cosmos:"Take control of the fundamental laws of the Universe",galaxy:"Explore the boundless diversity of galaxies in the Universe"};function Ko(n,e,t){const s=ae("assets/banner-1600.webp"),i=[`${ae("assets/banner-960.webp")} 960w`,`${ae("assets/banner-1600.webp")} 1600w`].join(", "),a=document.createElement("section");a.className="overlay overlay--entry",a.hidden=!0,a.classList.add("is-hidden");const r=document.createElement("div");r.className="entry-overlay",r.innerHTML=`
    <div class="entry-overlay__banner-frame" aria-hidden="true">
      <img class="entry-overlay__banner" src="${s}" srcset="${i}" sizes="(max-width: 640px) 100vw, 38rem" width="1600" height="381" alt="" loading="eager" fetchpriority="high" decoding="async" />
    </div>
    <p class="entry-overlay__eyebrow">Universe Engine</p>
    <h1 class="entry-overlay__title">Choose a cosmic scale</h1>
  `;const o=document.createElement("div");o.className="entry-overlay__actions";function l(p){o.innerHTML="";for(const m of p){const y=document.createElement("button");y.className="entry-overlay__button",y.type="button";const h=qo[m.id]??"Explore this simulation scale.";y.innerHTML=`
        <span class="entry-overlay__button-label">${m.label}</span>
        <span class="entry-overlay__button-description">${h}</span>
      `,y.addEventListener("click",()=>t(m)),o.appendChild(y)}}l(e);const{infoButton:c,infoModal:u,close:f}=ha();return r.appendChild(o),a.appendChild(r),a.appendChild(c),a.appendChild(u),n.appendChild(a),{show(){a.hidden=!1,a.classList.remove("is-hidden")},hide(){f(),a.hidden=!0,a.classList.add("is-hidden")},setSimulationClasses(p){l(p)}}}function Go(n,e,t,s){const i=Object.fromEntries(n.metadata.results.map(k=>[k.id,k.target])),a=n.metadata.results.map(k=>{const N=rs(n,e,s,k.id);return N===null?null:{id:k.id,value:N,target:k.target}}).filter(k=>k!==null),r=n.parameters.filter(k=>i[k.id]!==void 0).map(k=>{const N=e[k.id]??k.fallbackValue,I=i[k.id]??k.fallbackValue;return Math.abs(N-I)/Math.max(k.max-k.min,1e-9)}),o=r.reduce((k,N)=>k+N,0)/Math.max(r.length,1),l=zo(a),c=((s==null?void 0:s.carbonBurnt)??.8+o*4.2).toFixed(2),u=(s==null?void 0:s.computeUsed)??18+o*46,f=(s==null?void 0:s.memoryUsed)??12+o*84,p=`${as(u,1)} CPU-hrs
${as(f,1)} GB`,m=String(n.parameters.length),y=`${(o*100).toFixed(1)}%`,h=String(n.parameters.length+6),g="Present",S=Yo((s==null?void 0:s.wallclockSeconds)??t),_=mi(pi(rs(n,e,s,"moon_iron"))),E=mi(pi(rs(n,e,s,"proto_earth_in_moon")));return{scale:{label:"Scale",value:n.label},parameters:{label:"Parameters",value:m},runtime:{label:"Total Runtime",value:S},similarityScore:{label:"Similarity Score",value:`${l}/100`},bestFitDelta:{label:"Best-Fit Delta",value:y},carbonBurnt:{label:"Carbon Burnt",value:c},computeUsed:{label:"Compute Used",value:p},memoryUsed:{label:"Memory Used",value:as(f,1)},simulationVolume:{label:"Simulation Volume",value:`25³ Mpc³
81.5M³ ly³`},particlesUpdated:{label:"Particle updates",value:s?Wo(s.particlesUpdated):"--"},moon_iron_percent:{label:"Iron in Moon",value:_},proto_earth_in_moon_percent:{label:"Proto-Earth in Moon",value:E},audioTrack:{label:"Audio Track",value:g},terminalLines:{label:"Terminal Lines",value:h},...Object.fromEntries(Object.entries((s==null?void 0:s.summaryMetrics)??{}).map(([k,N])=>[k,{label:N.label,value:N.value}]))}}function Wo(n){return String(Math.max(0,n))}function Yo(n){return(Math.max(0,n)/3600).toFixed(2).replace(new RegExp("\\.0+$|(?<=\\..*?)0+$","g"),"").replace(/\.$/,"")}function as(n,e){return n.toFixed(e).replace(new RegExp("\\.0+$|(?<=\\..*?)0+$","g"),"").replace(/\.$/,"")}function rs(n,e,t,s){var l,c;const i=n.parameters.find(u=>u.id===s);if(i)return e[s]??i.fallbackValue;const a=(l=t==null?void 0:t.summaryMetrics[`${s}_bar`])==null?void 0:l.value;if(a!==void 0){const u=Number(a);if(Number.isFinite(u))return u}const r=(c=t==null?void 0:t.summaryMetrics[s])==null?void 0:c.value;if(r!==void 0){const u=Number(r);if(Number.isFinite(u))return u}const o=t==null?void 0:t.parameterValues[s];return typeof o=="number"&&Number.isFinite(o)?o:null}function mi(n){return n===null?"--":n.toFixed(1)}function pi(n){return n===null?null:Math.max(0,(1-Math.abs(n-1))*100)}function zo(n){if(n.length===0)return 0;const e=n.reduce((t,s)=>t+Math.max(0,1-Math.abs(s.value/Math.max(s.target,1e-9)-1)),0);return Math.round(e/n.length*100)}const ks={TYPING_MS_PER_CHAR:3.5,MIN_TERMINAL_TIME_MS:3e3,FINAL_PAUSE_MS:500},Jo={HIDE_AFTER_MS:980},ma="https://media.universemakers.org/engine/run-manifest.json",os="https://pub-e00201311979473b8a30e279dcc56838.r2.dev/engine/run-manifest.json",Xo="https://api.universemakers.org/api/track-run",Qo=`# Target messages for scientific bar detail popups, shown when a bar is tapped.
# Each section is a simulation family (theme).
# Each entry maps situation keys (greenLow, greenHigh, amberLow, amberHigh,
# redLow, redHigh) to descriptive message text.
# Entries are keyed by stable result ids so authored copy survives label tweaks.

planetary:
  moon_mass:
    greenLow: Spot on!  Your moon — or the moon that could grow out of your orbiting debris disk — came out just a fraction lighter than our real one.
    greenHigh: Spot on!  Your moon — or the moon that could grow out of your orbiting debris disk — came out just a fraction heavier than our real one.
    amberLow: A bit light.  Slightly too little material made it into orbit, or with not enough spin ("angular momentum"), so this impact would make a moon a bit smaller than ours.
    amberHigh: A bit heavy.  A lot of material made it into orbit, so this impact would make a moon even bigger than ours.
    redLow: Very light.  Not much material made it into orbit — this impact would make a moon much smaller than ours, or maybe no moon at all.
    redHigh: That's a big moon!  So much material was flung into orbit that this impact would make a moon far larger than ours.
  earth_mass:
    greenLow: Spot on.  The planet ended up a fraction lighter than our Earth — well within range.
    greenHigh: Spot on.  The planet ended up a fraction heavier than our Earth — well within range.
    amberLow: A bit light.  A little too much was lost in the collision, leaving Earth slightly underweight.
    amberHigh: A bit heavy.  A little too much material merged with the planet, leaving Earth slightly overweight.
    redLow: Far too light.  This impact stripped away too much material, or not enough material was added, leaving a planet far smaller than our Earth.
    redHigh: Far too heavy.  Lots of material was added with very little removed, so this planet ends up far more massive than our Earth.
  spin:
    greenLow: Spot on.  The system "angular momentum" is slightly lower than the real one — well within range.
    greenHigh: Spot on.  The system "angular momentum" is slightly higher than the real one — well within range.
    amberLow: A bit low.  This planet is spinning a bit slowly, or not enough material is flying around in orbit to evolve into the system we see today.
    amberHigh: A bit high.  This planet is spinning a bit fast, or too much material is flying around in orbit to match the system we see today.
    redLow: Far too low.  This impact gave the planet hardly any spin, with not much material in orbit — unlike our fairly fast-spinning and high-orbiting early Earth and Moon.
    redHigh: Far too high.  This impact drove the planet to spin super fast, with massive amounts of material flying around in orbit.

cosmos:
  stellar_fraction:
    greenLow: Very close.  Your universe locked just a slightly smaller fraction of its mass into stars than ours.  In our Universe roughly 0.79% of the mass ended up locked inside stars.
    greenHigh: Very close.  Your universe locked just a slightly larger fraction of its mass into stars than ours.  In our Universe roughly 0.79% of the mass ended up locked inside stars.
    amberLow: A bit low.  Your universe turned less of its raw material into stars, leaving it a bit darker and emptier.  In our Universe roughly 0.79% of the mass ended up locked inside stars.
    amberHigh: A bit high.  Your universe was a bit more efficient at forging gas into stars than our own.  In our Universe roughly 0.79% of the mass ended up locked inside stars.
    redLow: Far too low.  Your universe struggled to form stars — most of the mass is still drifting around as gas.  In our Universe roughly 0.79% of the mass ended up locked inside stars.
    redHigh: Far too high.  Your universe is bursting with stars — it converted far more mass into starlight than ours.  In our Universe roughly 0.79% of the mass ended up locked inside stars.
  average_temperature_kelvin:
    greenLow: Very close.  The gas in your universe is just a shade cooler than in ours.  In our Universe the average gas temperature is roughly 902,000 K.
    greenHigh: Very close.  The gas in your universe is just a shade warmer than in ours.  In our Universe the average gas temperature is roughly 902,000 K.
    amberLow: A bit cool.  Your gas is cooler than expected — less energetic feedback from black holes and supernovae heating things up.  In our Universe the average gas temperature is roughly 902,000 K.
    amberHigh: A bit hot.  Your gas is warmer than average — more energetic black holes and stars are heating up the cosmos.  In our Universe the average gas temperature is roughly 902,000 K.
    redLow: Far too cool.  The gas in your universe is very cold — there is barely any energetic feedback happening at all.  In our Universe the average gas temperature is roughly 902,000 K.
    redHigh: Far too hot.  The gas is scorching — black holes and stars are pumping so much energy that normal galaxy growth is disrupted.  In our Universe the average gas temperature is roughly 902,000 K.
  nhalos:
    greenLow: Very close.  Your universe built just a fraction fewer galaxy-sized dark matter halos than ours.  In our Universe roughly 1,600 galaxy halos form in this volume.
    greenHigh: Very close.  Your universe built just a fraction more galaxy-sized dark matter halos than ours.  In our Universe roughly 1,600 galaxy halos form in this volume.
    amberLow: A bit low.  Fewer galaxy-sized dark matter clumps formed — your universe needed a bit more time or stronger gravity to pull them together.  In our Universe roughly 1,600 galaxy halos form in this volume.
    amberHigh: A bit high.  More galaxy-sized dark matter clumps popped up than in ours — structure formation was a little more eager.  In our Universe roughly 1,600 galaxy halos form in this volume.
    redLow: Far too low.  Very few galaxy halos managed to form — structures barely clumped together.  In our Universe roughly 1,600 galaxy halos form in this volume.
    redHigh: Far too high.  Galaxy halos are everywhere — your universe is absolutely teeming with dark matter structures.  In our Universe roughly 1,600 galaxy halos form in this volume.

# Unused! Galaxy uses a scavenger hunt checklist instead of similarity bars
galaxy:
  crowding:
    greenLow: Very close.  Your galaxy lives in a neighbourhood just a little sparser than the Milky Way's.
    greenHigh: Very close.  Your galaxy lives in a neighbourhood just a little busier than the Milky Way's.
    amberLow: A bit sparse.  Your galaxy has fewer neighbours than the Milky Way — it may not experience many mergers.
    amberHigh: A bit crowded.  Your galaxy has more neighbours than the Milky Way — it may experience more frequent interactions.
    redLow: Far too sparse.  Your galaxy is almost completely isolated — it will have very few encounters with other galaxies.
    redHigh: Far too crowded.  Your galaxy is in an extremely dense environment — it will be constantly interacting with other galaxies.
  mass_rank:
    greenLow: Very close.  Your galaxy is just a touch dimmer, on average, than the Milky Way.
    greenHigh: Very close.  Your galaxy is just a touch brighter, on average, than the Milky Way.
    amberLow: A bit dim.  Your galaxy is noticeably fainter than the Milky Way — it probably has fewer stars.
    amberHigh: A bit bright.  Your galaxy is noticeably more luminous than the Milky Way — it likely has more stars.
    redLow: Far too dim.  Your galaxy is unusually faint — it may be a small dwarf galaxy.
    redHigh: Far too bright.  Your galaxy is exceptionally luminous — it rivals the brightest galaxies in the Universe.
`,gi=(()=>{const n=nt(Qo),e={};for(const t of Object.values(n))for(const[s,i]of Object.entries(t))e[s]=i;return e})(),Cn="#4CD98A",Es="#E8951C",pa="#D7372A",ga=.2,ya=.5,yi=2;function ba(n){const e=Math.abs(n-1);return e<=ga?{word:"On target",colour:Cn}:e<=ya?{word:n>1?"Too high":"Too low",colour:Es}:{word:n>1?"Way too high":"Way too low",colour:pa}}function Zo(n){const e=Math.abs(n-1),t=n>=1;return e<=ga?t?"greenHigh":"greenLow":e<=ya?t?"amberHigh":"amberLow":t?"redHigh":"redLow"}function el(n){return Math.min(Math.max(n,0),yi)/yi*100}function tl(n){return n>=85?{word:"Almost perfect",colour:Cn}:n>=65?{word:"Really close",colour:Cn}:n>=45?{word:"Getting there",colour:Es}:n>=25?{word:"Not quite",colour:Es}:{word:"Way off - try again",colour:pa}}function nl(n,e,t){var r,o;const s=Zo(t),i=((r=gi[n])==null?void 0:r[s])??((o=gi[e])==null?void 0:o[s]);return i||(ba(t).colour===Cn?`${e} is very close to the target value for this simulation.`:t<1?`${e} is below the target value for this simulation.`:`${e} is above the target value for this simulation.`)}function sl(n,e,t){return n.metadata.results.map(s=>{var u;const i=il(s,n,e,t);if(i===null)return null;const a=i/Math.max(s.target,1e-9),r=Is((u=t==null?void 0:t.summaryMetrics[s.id])==null?void 0:u.value)??i,o=al(s,n,t),l=nl(s.id,o,a),c=Be(va(String(r),s),s.unit);return{id:s.id,label:o,value:a,rawValue:i,formattedValue:c,detail:l}}).filter(s=>s!==null)}function il(n,e,t,s){var c,u;const i=n.id,a=e.parameters.find(f=>f.id===i);if(a)return t[i]??a.fallbackValue;const r=Is((c=s==null?void 0:s.summaryMetrics[`${i}_bar`])==null?void 0:c.value);if(r!==null)return r;const o=Is((u=s==null?void 0:s.summaryMetrics[i])==null?void 0:u.value);if(o!==null)return o;const l=s==null?void 0:s.parameterValues[i];return typeof l=="number"&&Number.isFinite(l)?l:null}function al(n,e,t){var i,a;const s=n.id;return n.label??((i=e.parameters.find(r=>r.id===s))==null?void 0:i.label)??((a=t==null?void 0:t.summaryMetrics[s])==null?void 0:a.label)??s}function Is(n){if(n===void 0)return null;const e=Number(n);return Number.isFinite(e)?e:null}function rl(n){if(n.length===0)return 0;const e=n.reduce((t,s)=>t+Math.max(0,1-Math.abs(s.value-1)),0);return Math.round(e/n.length*100)}function ol(n,e){const t=document.createElement("section");t.className="overlay overlay--summary",t.hidden=!0,t.classList.add("is-hidden");let s;const i=document.createElement("div");i.className="summary-overlay";const a=document.createElement("div"),r=document.createElement("div");a.className="summary-overlay__header",r.className="summary-overlay__content";const o=document.createElement("p");o.className="summary-overlay__title",o.textContent="Run Summary";const l=document.createElement("p");l.className="summary-overlay__hint",l.textContent="Select any card for more details",a.appendChild(o),a.appendChild(l);const c=document.createElement("div");c.className="summary-overlay__actions";const u=document.createElement("button");u.className="summary-overlay__button",u.type="button",u.innerHTML='<span class="long-label">Continue Visualising</span><span class="short-label">Continue</span>';const f=document.createElement("button"),p=document.createElement("button"),m=document.createElement("button");f.className="summary-overlay__button summary-overlay__button--primary",f.type="button",f.innerHTML='<span class="long-label">New Parameters</span><span class="short-label">New</span>',p.className="summary-overlay__button",p.type="button",p.textContent="Gallery",m.className="summary-overlay__button",m.type="button",m.textContent="Home",m.hidden=!e.showHome,u.addEventListener("click",e.onReplay),f.addEventListener("click",e.onParameters),p.addEventListener("click",e.onGallery),m.addEventListener("click",e.onHome),c.appendChild(f),c.appendChild(u),c.appendChild(p),c.appendChild(m),i.appendChild(a),i.appendChild(r),i.appendChild(c),t.appendChild(i);const y=document.createElement("div");y.className="sci-modal is-hidden",y.innerHTML=`
    <div class="sci-modal__card">
      <button class="sci-modal__close" type="button" aria-label="Close">&#10005;</button>
      <div class="sci-modal__title"></div>
      <div class="sci-modal__verdict"></div>
      <div class="sci-modal__body"></div>
    </div>
  `,t.appendChild(y),n.appendChild(t);const h=y.querySelector(".sci-modal__title"),g=y.querySelector(".sci-modal__verdict"),S=y.querySelector(".sci-modal__body"),_=y.querySelector(".sci-modal__close"),E=new Set;let k=!1,N=null,I=null;function T(x){const D=ba(x.value);h.textContent=x.label,g.textContent=D.word,g.style.color=D.colour,g.hidden=!1,S.textContent=x.detail,y.classList.remove("is-hidden")}function b(x,D){h.textContent=x,g.hidden=!0,S.textContent=D,y.classList.remove("is-hidden")}function O(){y.classList.add("is-hidden")}_.addEventListener("click",O),y.addEventListener("click",x=>{x.target===y&&O()}),t.addEventListener("click",x=>{x.target===t&&e.onReplay()});function q(x,D){const H=document.createElement("div");H.className=`${x.className} panel`,H.innerHTML=`<p class="sci-section__title">${x.title}</p>`;const j=document.createElement("div"),se=x.singleRow?Math.max(1,x.stats.length):Math.max(1,Math.min(x.stats.length,x.maxColumns));j.className="metric-grid",x.singleRow&&j.classList.add("metric-grid--single-row"),j.style.setProperty("--summary-grid-columns",String(se)),j.style.setProperty("--summary-grid-max-width",`${x.maxWidthRem}rem`);for(const re of x.stats){const L=ll(re,D),F=document.createElement("div"),J=document.createElement("span"),be=document.createElement("span");F.className="res-card",J.className="res-card__label",J.textContent=L.label,be.className="res-card__value",be.textContent=L.value,F.appendChild(J),F.appendChild(be),re.description&&(F.classList.add("res-card--has-info"),F.addEventListener("click",()=>{b(L.label,re.description)})),j.appendChild(F)}return H.appendChild(j),H}return{show(){s&&(window.clearTimeout(s),s=void 0),t.hidden=!1,t.classList.remove("is-hidden"),t.classList.remove("is-visible"),t.offsetWidth,requestAnimationFrame(()=>{t.classList.add("is-visible")})},hide(){t.classList.remove("is-visible"),s=window.setTimeout(()=>{t.hidden=!0,t.classList.add("is-hidden"),s=void 0,k&&(E.clear(),k=!1)},Jo.HIDE_AFTER_MS)},resetGalaxyChecklist(){var x;E.clear(),k=!1,I=N;for(const D of r.querySelectorAll(".galaxy-summary__check")){D.classList.remove("is-found");const H=D.querySelector(".galaxy-summary__check-box");H&&(H.textContent="")}(x=r.querySelector(".galaxy-summary__done"))==null||x.remove()},setHomeVisible(x){m.hidden=!x},update(x,D,H,j,se,re){var A,B,P,G,fe,Ne;r.innerHTML="",O();const L=Go(x,D,H,j),F=x.metadata.summaryStats,J=sl(x,D,j),be=new Set(J.map(z=>z.id));let oe;if(J.length>0)oe=rl(J);else{const z=((A=L.similarityScore)==null?void 0:A.value)??"0/100";oe=parseInt(z,10)||0}const ve=tl(oe),we=document.createElement("div"),ge=document.createElement("div"),le=document.createElement("div");we.className="sci-top",ge.className="summary-main-column",le.className="summary-side-column";const ie=document.createElement("div");ie.className="sci-hero panel",se?(ie.classList.add("sci-hero--thumbnail"),ie.innerHTML=`<img class="sci-hero__thumbnail" src="${se}" alt="Final frame of simulation" />`):ie.innerHTML=`
          <div class="sci-hero__score">
            <span class="sci-hero__num">${oe}</span><span class="sci-hero__outof">/100</span>
          </div>
          <div class="sci-hero__reaction" style="color:${ve.colour}">${ve.word}</div>
          <div class="sci-hero__gauge">
            <div class="sci-hero__gauge-fill" style="width:${oe}%; background:${ve.colour}; box-shadow:0 0 12px ${ve.colour}"></div>
          </div>
        `,ge.appendChild(ie);const de=F.filter(z=>(z.section??"resources")==="resources"&&!J.some(Y=>Y.id===String(z.id))&&z.id!=="similarityScore"),C=F.filter(z=>z.section==="simulationStats"&&!be.has(String(z.id)));de.length>0&&le.appendChild(q({title:"Resources Used",className:"res-section",stats:de,maxColumns:3,maxWidthRem:48},L)),C.length>0&&le.appendChild(q({title:"Simulation Stats",className:"res-section",stats:C,maxColumns:C.length,maxWidthRem:48,singleRow:!0},L)),we.appendChild(ge),le.childElementCount>0&&we.appendChild(le),r.appendChild(we);const v=x.metadata.morphologyChecklist;if(v&&v.length>0){const z=((P=(B=j==null?void 0:j.summaryMetrics)==null?void 0:B.morphology)==null?void 0:P.value)??null,Y=(z==null?void 0:z.toLowerCase())??null,W=new Set(v.map(K=>K.id));N=re??null,Y&&W.has(Y)&&N!==I&&E.add(Y),N!==I&&(I=null);const Q=document.createElement("div");Q.className="sci-bottom-row";const Z=document.createElement("div");Z.style.cssText="display:flex; flex-direction:column; gap:1.25rem;",Z.appendChild(bi(x,D,b));const te=((G=v.find(K=>K.id===Y))==null?void 0:G.label)??z;if(te){const K=document.createElement("div");K.className="sci-section panel param-section";const ye=document.createElement("p");ye.className="sci-section__title",ye.textContent="Galaxy Morphology";const Le=document.createElement("div");Le.className="res-card res-card--has-info";const Je=document.createElement("span");Je.className="res-card__value",Je.textContent=te,Le.appendChild(Je),Le.addEventListener("click",()=>{var yt;return b("Galaxy Morphology",((yt=v.find(bt=>bt.id===(z??"").toLowerCase()))==null?void 0:yt.description)??`This galaxy is classified as "${te}".`)}),K.appendChild(ye),K.appendChild(Le),Z.appendChild(K)}Q.appendChild(Z);const U=document.createElement("div");U.style.cssText="flex:1; display:flex; flex-direction:column; gap:1.25rem; min-width:0; min-height:0;";const ce=((Ne=(fe=j==null?void 0:j.summaryMetrics)==null?void 0:fe.description)==null?void 0:Ne.value)??null;if(ce){const K=document.createElement("div");K.className="sci-section panel",K.style.cssText="flex:0 1 auto; min-width:0;";const ye=document.createElement("p");ye.className="sci-section__title",ye.textContent="About This Galaxy";const Le=document.createElement("p");Le.className="galaxy-summary__desc-text",Le.textContent=ce,K.appendChild(ye),K.appendChild(Le),U.appendChild(K)}const Oe=document.createElement("div");Oe.className="sci-section panel",Oe.style.cssText="flex:1; min-height:0;";const ze=document.createElement("p");ze.className="sci-section__title",ze.textContent="Morphology Scavenger Hunt";const $e=document.createElement("div");$e.className="galaxy-summary__checklist",$e.style.cssText="flex:1; align-items:center;";const De=v.every(K=>E.has(K.id));for(const K of v){const ye=document.createElement("div");ye.className="galaxy-summary__check",E.has(K.id)&&ye.classList.add("is-found"),ye.innerHTML=`
            <span class="galaxy-summary__check-box">
              ${E.has(K.id)?"✓":""}
            </span>
            <span class="galaxy-summary__check-label">${K.label}</span>
          `,K.hint&&(ye.classList.add("res-card--has-info"),ye.addEventListener("click",()=>b(K.label,K.hint))),$e.appendChild(ye)}if(Oe.appendChild(ze),Oe.appendChild($e),De){k=!0;const K=document.createElement("div");K.className="galaxy-summary__done",K.textContent="★ You've discovered all of the galaxy types. Well done! ★",Oe.appendChild(K)}U.appendChild(Oe),Q.appendChild(U),r.appendChild(Q)}else if(J.length>0){const z=document.createElement("div");z.className="sci-bottom-row",z.appendChild(bi(x,D,b));const Y=document.createElement("div"),W=document.createElement("div"),Q=document.createElement("p"),Z=document.createElement("p");Y.className="sci-section panel",W.className="sci-section__header",Q.className="sci-section__title",Q.textContent="Similarity Results",Z.className="sci-section__hint",Z.textContent="Select any bar for details",W.appendChild(Q),W.appendChild(Z);const te=document.createElement("div");te.className="sci-bars";for(const U of J){const ce=document.createElement("div");ce.className="sci-bar",ce.innerHTML=`
            <div class="sci-bar__name">${U.label}</div>
            <div class="sci-track">
              <div class="sci-pointer" style="left:${el(U.value)}%">
                <div class="sci-pointer__needle"></div>
                <div class="sci-pointer__node"></div>
              </div>
            </div>
            <div class="sci-bar__value">${U.formattedValue}</div>
          `,ce.addEventListener("click",()=>T(U)),te.appendChild(ce)}Y.appendChild(W),Y.appendChild(te),z.appendChild(Y),r.appendChild(z)}}}}function ll(n,e){const t=e[n.id]??{label:n.id,value:"--"},s=t.value!=="--"?t.value:"--",i=cl(s,n);if(i)return{label:n.label??t.label,value:i};const a=va(s,n);return{label:n.label??t.label,value:Be(a,n.unit)}}function bi(n,e,t){const s=document.createElement("div");s.className="sci-section panel param-section",s.innerHTML='<p class="sci-section__title">Input Parameters</p>';const i=document.createElement("div");i.className="param-cards";for(const a of n.parameters){const r=e[a.id]??a.fallbackValue,o=a.displayUnit??a.unit,l=document.createElement("div"),c=document.createElement("span"),u=document.createElement("span");l.className="res-card",a.description&&t&&(l.classList.add("res-card--has-info"),l.addEventListener("click",()=>t(a.label,a.description))),c.className="res-card__label",c.textContent=a.label,u.className="res-card__value";const f=a.displayFormat==="qualitative"&&a.qualiLabels?a.qualiLabels[Math.round(r)]??"--":mt(r,a.step,{scale:a.valueScale,format:a.displayFormat,significantFigures:a.displaySignificantFigures});u.textContent=Be(f,o),l.appendChild(c),l.appendChild(u),i.appendChild(l)}return s.appendChild(i),s}function cl(n,e){if(e.id!=="carbonBurnt"||n==="--")return null;const t=Number(n);return Number.isFinite(t)?Math.abs(t)<1?Be(Nn(n,{scale:(e.valueScale??1)*1e3,mode:"float",precision:1}),"g CO2"):Be(Nn(n,{scale:e.valueScale,mode:"float",precision:e.precision??2}),e.unit):Be(n,e.unit)}function va(n,e){if(n==="--")return n;if(e.displayFormat==="scientific"||e.displayFormat==="compact"||e.displayFormat==="float")return Nn(n,{scale:e.valueScale,mode:e.displayFormat,precision:e.precision});if(e.displayFormat==="integer")return Nn(n,{scale:e.valueScale,mode:"integer"});const t=Number(n);if(!Number.isFinite(t))return n;const s=e.valueScale??1,i=t*s;return Vn(i)}function ul(n,e){const t=document.createElement("div");return t.className="view-switcher is-hidden",n.appendChild(t),{update(s,i){if(t.innerHTML="",s.length<=1){t.classList.add("is-hidden");return}t.classList.remove("is-hidden");for(const a of s){const r=document.createElement("div");r.className="view-switcher__row";const o=document.createElement("button");o.className="view-switcher__button",o.type="button",o.dataset.viewId=a.id,o.classList.toggle("is-active",a.id===i),o.setAttribute("aria-pressed",String(a.id===i)),o.setAttribute("aria-label",a.label??a.id);const l=dl(a.icon);if(l){const u=document.createElement("span");u.className="view-switcher__icon",u.setAttribute("aria-hidden","true"),u.appendChild(l),o.appendChild(u)}const c=document.createElement("span");if(c.className="view-switcher__label",c.textContent=a.label??a.id,o.appendChild(c),o.addEventListener("click",u=>{u.stopPropagation(),e.onSelect(a.id)}),r.appendChild(o),a.description){const u=document.createElement("button");u.className="view-switcher__info",u.type="button",u.setAttribute("aria-label",`Info about ${a.label??a.id}`),u.appendChild(fl()),u.addEventListener("click",f=>{f.stopPropagation(),e.onInfo(a.id,a.label??a.id,a.description??"")}),r.appendChild(u)}t.appendChild(r)}},hide(){t.innerHTML="",t.classList.add("is-hidden")}}}function dl(n){switch(n){case"icon_houdini":return Re(`
        <rect x="4.5" y="8" width="9.8" height="8" rx="1.2"></rect>
        <path d="M14.3 10.1 19.5 7.3v9.4l-5.2-2.8Z"></path>
        <circle cx="8" cy="7" r="1.4"></circle>
        <circle cx="11.3" cy="7" r="1.4"></circle>
      `);case"icon_material":return Re(`
        <path d="M12 4.6a7.4 7.4 0 1 0 7.4 7.4"></path>
        <path d="M12 12V4.6"></path>
        <path d="M12 12h7.4"></path>
        <path d="M12 8.8a3.2 3.2 0 0 1 3.2 3.2"></path>
        <path d="M12 12V8.8"></path>
        <path d="M12 12h3.2"></path>
      `);case"icon_temperature":return Re(`
        <path d="M10.8 6.2a2.2 2.2 0 0 1 4.4 0v7.1a4.2 4.2 0 1 1-4.4 0Z"></path>
        <path d="M13 8.3v7.1"></path>
        <circle cx="13" cy="17.5" r="1.6" fill="currentColor" stroke="none"></circle>
      `);case"icon_pressure":return Re(`
        <path d="M5.2 16a6.8 6.8 0 1 1 13.6 0"></path>
        <path d="M12 9.2v2"></path>
        <path d="M8.2 10.8 9.4 12"></path>
        <path d="M15.8 10.8 14.6 12"></path>
        <path d="M12 16 16.4 11.8"></path>
        <circle cx="12" cy="16" r="1.2" fill="currentColor" stroke="none"></circle>
      `);case"dark-matter":return Re(`
        <circle cx="12" cy="12" r="6.5"></circle>
        <ellipse cx="12" cy="12" rx="10" ry="4.2"></ellipse>
        <circle cx="6" cy="12" r="1.1" fill="currentColor" stroke="none"></circle>
        <circle cx="18" cy="12" r="1.1" fill="currentColor" stroke="none"></circle>
        <circle cx="12" cy="7.2" r="1.1" fill="currentColor" stroke="none"></circle>
      `);case"gas-density":return Re(`
        <path d="M6 14c0-3.6 2.7-6.2 6-6.2 2.1 0 4 .9 5.1 2.5 2.5.2 4.4 2.1 4.4 4.6 0 2.7-2.1 4.7-4.9 4.7H10.2C7.7 19.6 6 17.4 6 14Z"></path>
        <path d="M9.2 13.6h5.6"></path>
        <path d="M8.5 16.2h7.8"></path>
      `);case"gas-temperature":return Re(`
        <path d="M12 5.2a2.2 2.2 0 0 1 2.2 2.2v7.2a4 4 0 1 1-4.4 0V7.4A2.2 2.2 0 0 1 12 5.2Z"></path>
        <path d="M12 10v6.6"></path>
        <circle cx="12" cy="18" r="1.6" fill="currentColor" stroke="none"></circle>
      `);case"metals-stars":return Re(`
        <rect x="4.8" y="4.8" width="14.4" height="14.4"></rect>
        <path d="m12 8.2 1.25 2.55 2.82.41-2.04 1.98.48 2.8L12 14.63 9.49 15.94l.48-2.8-2.04-1.98 2.82-.41L12 8.2Z"></path>
        <path d="M7.2 7.2h2.5"></path>
        <path d="M14.3 16.8h2.5"></path>
      `);case"hubble-space-telescope":return Re(`
        <path d="M12 4.5v5.2"></path>
        <path d="M8.2 7.1 15.8 7.1"></path>
        <path d="M10.1 9.7h3.8v6.3h-3.8z"></path>
        <path d="M7.2 16 16.8 16"></path>
        <path d="M9.1 16 7 19.5"></path>
        <path d="M14.9 16 17 19.5"></path>
        <path d="M6.3 19.5h11.4"></path>
      `);case"turntable":return Re(`
        <ellipse cx="12" cy="17.2" rx="7.6" ry="1.8"></ellipse>
        <path d="M12 6.2v6.4"></path>
        <path d="m12 6.2-2.6 2"></path>
        <path d="m12 6.2 2.6 2"></path>
        <path d="M12 12.6l-2.6-2"></path>
        <path d="M12 12.6l2.6-2"></path>
      `);case"large-scale-structure":return Re(`
        <circle cx="6" cy="7" r="1.4"></circle>
        <circle cx="18" cy="6" r="1.2"></circle>
        <circle cx="12" cy="12" r="1.5"></circle>
        <circle cx="7.5" cy="17" r="1.2"></circle>
        <circle cx="17.5" cy="18" r="1.4"></circle>
        <path d="M7.1 7.7 10.9 11"></path>
        <path d="M13.4 11 16.9 6.9"></path>
        <path d="M11.3 13.3 8.3 16"></path>
        <path d="M13.1 13.5 16.4 16.9"></path>
        <path d="M8.8 17.2 16.2 17.8"></path>
      `);case"line-trace":return Re(`
        <path d="M3.5 14.5h3l2.2-5 2.8 9 2.4-6 1.8 2.5H20.5"></path>
        <path d="M3.5 19.5h17"></path>
        <circle cx="8.7" cy="9.5" r="0.9" fill="currentColor" stroke="none"></circle>
        <circle cx="11.5" cy="18.5" r="0.9" fill="currentColor" stroke="none"></circle>
      `);default:return null}}function Re(n){const e=document.createElementNS("http://www.w3.org/2000/svg","svg");return e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("fill","none"),e.setAttribute("stroke","currentColor"),e.setAttribute("stroke-width","1.5"),e.setAttribute("stroke-linecap","round"),e.setAttribute("stroke-linejoin","round"),e.innerHTML=n,e}function fl(){return Re(`
    <circle cx="12" cy="12" r="10"></circle>
    <path d="M12 16.5v-6"></path>
    <circle cx="12" cy="8.5" r="1.1" fill="currentColor" stroke="none"></circle>
  `)}const hl=`# Credits source-of-truth.
#
# Schema:
# - top-level is a YAML list
# - each list item is one credit entry
# - each entry must contain:
#     - \`text\` (required):  the exact text that must appear in the credits
#     - \`url\` (optional):   a URL that makes the entry a clickable link
#     - \`header\` (optional): when true renders as a section heading

- text: App Authors
  header: true

- text: Lead Developer - Dr Will Roper (University of Sussex / Syzygy Labs)
  url: https://willjroper.github.io/

- text: The Universe Makers Team
  url: https://universe-makers.github.io/about.html

- text: Simulations and Visualisations
  header: true

- text: All simulations performed with SWIFT
  url: https://swift.strw.leidenuniv.nl/

- text: Forward modelling done with Synthesizer
  url: https://synthesizer-project.github.io/synthesizer/#

- text: Sonifications developed with STRAUSS (Trayford et al. 2025)
  url: https://strauss.readthedocs.io/en/latest/

- text: 'Moon formation simulations by Jacob Kegerreis, Ella Buxton, Harrison Davies, Vince Eke, Callum Mosley'

- text: 'Galaxy formation simulations by Kyle Oman, Diego Dado, Isabel Santos, James Trayford, Owen Jessop, Will Roper, + The COLIBRE Team'

- text: 'Large scale structure simulations by Will Roper, Daniele Sorini, Isabel Santos, Owen Jessop, Sarah Johnston, + The FLAMINGO Team'

- text: Supercomputer
  header: true

- text: COSMA (Durham University)
  url: https://www.durham.ac.uk/departments/academic/physics/cosma/

- text: Partner Institutions
  header: true

- text: University of Sussex
  url: https://www.sussex.ac.uk/

- text: Institute for Computational Cosmology, Durham University
  url: https://www.icc.dur.ac.uk/

- text: Durham Centre for Extragalactic Astronomy (CEA)
  url: https://www.dur.ac.uk/research/directory/research-centres/cea/

- text: Imperial College London
  url: https://www.imperial.ac.uk/

- text: University of Portsmouth
  url: https://www.port.ac.uk/

- text: The Royal Society — Summer Science Exhibition 2026
  url: https://royalsociety.org/

- text: Image Credits
  header: true

- text: 'Milky Way: ESO / S. Brunier'
  url: https://www.eso.org/

- text: 'COLIBRE: The COLIBRE Team (Schaye et al. 2026)'
  url: https://colibre.strw.leidenuniv.nl/team.html

- text: 'FLAMINGO: The FLAMINGO Team (Schaye et al. 2023)'
  url: https://flamingo.strw.leidenuniv.nl/team.html

- text: 'Moon Formation: Jacob Kegerreis, NASA Ames'
  url: https://www.youtube.com/@jkeger_et_al

- text: 'Large scale structure & cluster simulation: Stuart McAlpine'

- text: Funding
  header: true

- text: We would like to thank the Ogden Trust, the Royal Society, and Durham University for their generous funding that made this project possible.

- text: Licensing
  header: true

- text: UniverseEngine is released under the GNU General Public License v3.0
  url: https://www.gnu.org/licenses/gpl-3.0.en.html

- text: COLIBRE and FLAMINGO content is licensed under CC BY 4.0
  url: https://creativecommons.org/licenses/by/4.0/
`;function ml(){const n=nt(hl);if(!Array.isArray(n))return[];const e=[];for(const t of n){if(!t||typeof t!="object")continue;const s=t.text;if(typeof s!="string"||s.trim().length===0)continue;const i={text:s},a=t.url;typeof a=="string"&&a.trim().length>0&&(i.url=a);const r=t.logo;typeof r=="string"&&r.trim().length>0&&(i.logo=r),t.header===!0&&(i.header=!0),e.push(i)}return e}function pl(n,e,t,s){const i=document.createElement("div");i.className="parameter-editor",n.appendChild(i);let a=e,r={...t};function o(u,f){a=u,r=f?{...f}:gl(u),i.innerHTML="";const p=document.createElement("div");p.className="parameter-editor__heading",p.innerHTML=`
      <p class="parameter-editor__eyebrow">Parameter matrix</p>
      <h2 class="parameter-editor__title">${u.label} Controls</h2>
    `,i.appendChild(p);const m=document.createElement("div");m.className="param-info-modal is-hidden",m.innerHTML=`
      <div class="sci-modal__card">
        <button class="sci-modal__close" type="button" aria-label="Close">✕</button>
        <div class="sci-modal__title"></div>
        <div class="sci-modal__body"></div>
      </div>
    `,i.appendChild(m);const y=m.querySelector(".sci-modal__title"),h=m.querySelector(".sci-modal__body"),g=m.querySelector(".sci-modal__close");function S(k,N){y.textContent=k,h.textContent=N,m.classList.remove("is-hidden")}function _(){m.classList.add("is-hidden")}g.addEventListener("click",_),m.addEventListener("click",k=>{k.target===m&&_()});const E=document.createElement("div");E.className="parameter-editor__list";for(const k of u.parameters)E.appendChild(l(k,S));i.appendChild(E),c()}function l(u,f){const p=document.createElement("div");p.className="res-card param-card";const m=document.createElement("div");m.className="param-card__header";const y=document.createElement("span");y.className="res-card__label",y.textContent=u.label;const h=u.displayUnit??u.unit,g=u.displayFormat==="qualitative"&&u.qualiLabels&&u.qualiLabels.length>0,S=document.createElement("span");if(S.className="param-card__range",g){const I=u.qualiLabels;S.textContent=`${I[0]} – ${I[I.length-1]}`}else S.textContent=`${Be(mt(u.min,u.step,{scale:u.valueScale,format:u.displayFormat,significantFigures:u.displaySignificantFigures}),h)} – ${Be(mt(u.max,u.step,{scale:u.valueScale,format:u.displayFormat,significantFigures:u.displaySignificantFigures}),h)}`;m.appendChild(y),m.appendChild(S);const _=document.createElement("input");_.className="param-card__slider",_.type="range";const E=r[u.id]??u.fallbackValue;if(g){const I=u.qualiLabels.length;_.min="0",_.max=String(I-1),_.step="any",_.value=String(Math.round(E))}else{const I=u.logScale?Math.log10(u.min):u.min,T=u.logScale?Math.log10(u.max):u.max;_.min=String(I),_.max=String(T),_.step=u.logScale?"0.001":String(u.step),_.value=String(u.logScale?Math.log10(Math.max(E,Number.MIN_VALUE)):E)}_.setAttribute("aria-label",u.label);const k=document.createElement("span");k.className="res-card__value";function N(I){if(g){const T=Math.round(I),b=u.qualiLabels;r[u.id]=T,_.style.setProperty("--fill",`${wn(I,0,b.length-1)}%`),k.textContent=b[T]??String(T)}else{const T=u.logScale?10**I:I;r[u.id]=T,_.value=String(I),_.style.setProperty("--fill",`${wn(I,parseFloat(_.min),parseFloat(_.max))}%`),k.textContent=Be(mt(T,u.step,{scale:u.valueScale,format:u.displayFormat,significantFigures:u.displaySignificantFigures}),h)}c()}if(_.addEventListener("input",()=>{N(parseFloat(_.value))}),_.addEventListener("pointerdown",I=>I.stopPropagation()),_.addEventListener("click",I=>I.stopPropagation()),g){const I=Math.round(E),T=u.qualiLabels;_.style.setProperty("--fill",`${wn(I,0,T.length-1)}%`),k.textContent=T[I]??String(I)}else{const I=u.logScale?Math.log10(Math.max(E,Number.MIN_VALUE)):E;_.style.setProperty("--fill",`${wn(I,parseFloat(_.min),parseFloat(_.max))}%`),k.textContent=Be(mt(E,u.step,{scale:u.valueScale,format:u.displayFormat,significantFigures:u.displaySignificantFigures}),h)}if(u.description){p.classList.add("res-card--has-info"),p.setAttribute("title",u.description);const I=document.createElement("span");I.className="param-card__info-btn",I.setAttribute("aria-label","Parameter description"),I.textContent="ⓘ",m.appendChild(I),p.addEventListener("click",()=>{f(u.label,u.description)})}return p.appendChild(m),p.appendChild(_),p.appendChild(k),p}function c(){s({...r})}return o(e,t),{setSimClass(u,f){o(u,f)},setValues(u){o(a,u)},getValues(){return{...r}}}}function gl(n){return Object.fromEntries(n.parameters.map(e=>[e.id,e.fallbackValue]))}function wn(n,e,t){return t===e?0:(n-e)/(t-e)*100}const wa="universe-engine-advanced-settings",yl="RSSSE26UM_Engine";function An(){return{lockedScaleId:null,manifestSource:"online",verboseLogging:!1,hiddenScaleIds:[],audioMutedByDefault:!0,defaultAudioVolume:.75,lockFullscreen:!1}}function bl(n){const e=localStorage.getItem(wa);if(!e)return An();try{const t=JSON.parse(e);return _a(t,n)}catch{return An()}}function vl(n,e){const t=_a(n,e);return localStorage.setItem(wa,JSON.stringify({lockedScaleId:t.lockedScaleId,manifestSource:t.manifestSource,verboseLogging:t.verboseLogging,hiddenScaleIds:t.hiddenScaleIds,audioMutedByDefault:t.audioMutedByDefault,defaultAudioVolume:t.defaultAudioVolume,lockFullscreen:t.lockFullscreen})),t}function _a(n,e){const t=An(),s=new Set(e),i=n.manifestSource==="online"||n.manifestSource==="local"?n.manifestSource:t.manifestSource,a=typeof n.lockedScaleId=="string"&&s.has(n.lockedScaleId)?n.lockedScaleId:null,r=Array.isArray(n.hiddenScaleIds)?n.hiddenScaleIds.filter((l,c,u)=>typeof l=="string"&&s.has(l)&&u.indexOf(l)===c&&l!==a):t.hiddenScaleIds,o=wl(typeof n.defaultAudioVolume=="number"?n.defaultAudioVolume:t.defaultAudioVolume);return!a&&r.length>=e.length&&e.length>0&&r.pop(),{lockedScaleId:a,manifestSource:i,verboseLogging:!!n.verboseLogging,hiddenScaleIds:r,audioMutedByDefault:!!n.audioMutedByDefault,defaultAudioVolume:o,lockFullscreen:!!n.lockFullscreen}}function wl(n){return Number.isFinite(n)?Math.max(0,Math.min(1,n)):An().defaultAudioVolume}function _l(n,e){if(n.lockedScaleId)return[n.lockedScaleId];const t=new Set(n.hiddenScaleIds),s=e.filter(i=>!t.has(i));return s.length>0?s:e.slice(0,1)}function Sl(n,e){const t=document.createElement("section");t.className="overlay overlay--config",t.hidden=!0,t.classList.add("is-hidden");const s=document.createElement("div");s.className="config-overlay";const i=document.createElement("div");i.className="config-overlay__shell";const a=document.createElement("div");a.className="config-overlay__media",a.dataset.simClass=e.simClass.id;const r=document.createElement("img");r.className="config-overlay__media-image",r.src=e.simClass.placeholderImage,r.alt=`${e.simClass.label} preview`,a.innerHTML=`
    <div class="config-overlay__media-copy">
      <h1 class="config-overlay__headline">Universe 
 Engine</h1>
      <p class="config-overlay__media-subtitle"></p>
    </div>
  `,a.prepend(r);const o=a.querySelector(".config-overlay__media-subtitle"),l=document.createElement("img");l.className="config-overlay__chartermark",l.src=ae("assets/credits/des9400-chartermark.webp"),l.alt="DES9400 SSE 2026 Chartermark",l.decoding="async",a.appendChild(l);const c=document.createElement("div");c.className="config-overlay__controls",c.dataset.view=e.initialView??"parameters";const u=document.createElement("div");u.className="config-overlay__header";const f=document.createElement("div");f.className="config-overlay__title-block",f.innerHTML=`
    <p class="config-overlay__eyebrow"></p>
    <h2 class="config-overlay__title"></h2>
    <p class="config-overlay__subtitle"></p>
  `;const p=f.querySelector(".config-overlay__eyebrow"),m=f.querySelector(".config-overlay__title"),y=f.querySelector(".config-overlay__subtitle"),h=document.createElement("button");h.className="config-overlay__close",h.type="button",h.setAttribute("aria-label","Back"),h.textContent="←",u.appendChild(f),u.appendChild(h);const g=document.createElement("section");g.className="config-overlay__section config-overlay__section--grow",g.dataset.section="parameters";const S=document.createElement("div");g.appendChild(S);const _=document.createElement("section");_.className="config-overlay__section config-overlay__section--grow",_.dataset.section="settings";const E=document.createElement("div");E.className="config-overlay__settings-block",E.innerHTML=`
    <p class="config-overlay__eyebrow">Theme settings</p>
    <p class="config-overlay__settings-copy">Theme only for this pass. Choose the interface era here, and set the default audio behavior for views that support sonification.</p>
  `;const k=document.createElement("section");k.className="config-overlay__settings-group config-overlay__settings-block",k.innerHTML=`
    <p class="config-overlay__eyebrow">Galaxy checklist</p>
    <p class="config-overlay__settings-copy">Clear the galaxy scavenger-hunt progress and uncheck every morphology box for this session.</p>
  `;const N=document.createElement("button");N.className="advanced-settings__access",N.type="button",N.textContent="Reset Galaxy Checkboxes",N.addEventListener("click",()=>{e.onResetGalaxyChecklist()}),k.appendChild(N),_.appendChild(E),_.prepend(k);const I=document.createElement("section");I.className="audio-settings config-overlay__settings-block",I.innerHTML=`
    <p class="config-overlay__eyebrow">Audio defaults</p>
    <p class="config-overlay__settings-copy">These defaults apply when a run opens an audio-enabled view. You can still change them from the playback controls.</p>
  `;const T=document.createElement("label");T.className="advanced-settings__field advanced-settings__field--inline";const b=document.createElement("input"),O=document.createElement("span");b.type="checkbox",b.className="advanced-settings__checkbox",O.innerHTML=`
    <span class="advanced-settings__label">Mute audio by default</span>
    <span class="advanced-settings__help">Start audio-enabled views muted until the visitor chooses to listen.</span>
  `,T.appendChild(b),T.appendChild(O),I.appendChild(T);const q=document.createElement("label");q.className="advanced-settings__field",q.innerHTML=`
    <span class="advanced-settings__label">Default audio volume</span>
    <span class="advanced-settings__help">Set the starting playback level for sonified runs.</span>
  `;const x=document.createElement("input"),D=document.createElement("span");x.type="range",x.min="0",x.max="100",x.step="1",x.className="audio-settings__slider",D.className="audio-settings__value",q.appendChild(x),q.appendChild(D),I.appendChild(q),_.appendChild(I);const H=document.createElement("section");H.className="advanced-settings config-overlay__settings-block",H.dataset.state="closed",H.innerHTML=`
    <div class="advanced-settings__header">
      <p class="config-overlay__eyebrow">Advanced settings</p>
      <p class="config-overlay__settings-copy">Password-gated controls for scale locking, asset source selection, logging, and scale visibility.</p>
    </div>
  `;const j=document.createElement("button");j.className="advanced-settings__access",j.type="button",j.textContent="Advanced Settings",H.appendChild(j);const se=document.createElement("div");se.className="advanced-settings__auth";const re=document.createElement("input");re.className="advanced-settings__password",re.type="password",re.placeholder="Enter password",re.autocomplete="off";const L=document.createElement("button");L.className="advanced-settings__unlock",L.type="button",L.textContent="Unlock";const F=document.createElement("p");F.className="advanced-settings__message",se.appendChild(re),se.appendChild(L),se.appendChild(F),H.appendChild(se);const J=document.createElement("div");J.className="advanced-settings__form";const be=document.createElement("label");be.className="advanced-settings__field",be.innerHTML=`
    <span class="advanced-settings__label">Scale lock</span>
    <span class="advanced-settings__help">Lock the app to one scale and hide the Home action.</span>
  `;const oe=document.createElement("select");oe.className="advanced-settings__select",oe.appendChild(new Option("None",""));for(const R of e.availableScales)oe.appendChild(new Option(R.label,R.id));be.appendChild(oe),J.appendChild(be);const ve=document.createElement("div");ve.className="advanced-settings__field",ve.innerHTML=`
    <span class="advanced-settings__label">Video source</span>
    <span class="advanced-settings__help">Local uses public/assets. Online uses the future Cloudflare-backed manifest.</span>
  `;const we=document.createElement("div");we.className="advanced-settings__options";const ge=document.createElement("label"),le=document.createElement("input");ge.className="advanced-settings__choice",le.type="radio",le.name="manifest-source",le.value="local",ge.appendChild(le),ge.append("Local manifest");const ie=document.createElement("label"),de=document.createElement("input");ie.className="advanced-settings__choice",de.type="radio",de.name="manifest-source",de.value="online",ie.appendChild(de),ie.append("Online manifest"),we.appendChild(ge),we.appendChild(ie),ve.appendChild(we),J.appendChild(ve);const C=document.createElement("label");C.className="advanced-settings__field advanced-settings__field--inline";const v=document.createElement("input"),A=document.createElement("span");v.type="checkbox",v.className="advanced-settings__checkbox",A.innerHTML=`
    <span class="advanced-settings__label">Verbose logging</span>
    <span class="advanced-settings__help">Adds parameter, manifest, and run-selection logs to the console.</span>
  `,C.appendChild(v),C.appendChild(A),J.appendChild(C);const B=document.createElement("label");B.className="advanced-settings__field advanced-settings__field--inline";const P=document.createElement("input"),G=document.createElement("span");P.type="checkbox",P.className="advanced-settings__checkbox",G.innerHTML=`
    <span class="advanced-settings__label">Lock fullscreen</span>
    <span class="advanced-settings__help">Remove the Fullscreen option from the burger menu to keep the app locked to fullscreen.</span>
  `,B.appendChild(P),B.appendChild(G),J.appendChild(B);const fe=document.createElement("div");fe.className="advanced-settings__field",fe.innerHTML=`
    <span class="advanced-settings__label">Visible scales</span>
    <span class="advanced-settings__help">Hide scales from the landing screen without changing their data.</span>
  `;const Ne=document.createElement("div");Ne.className="advanced-settings__options";const z=new Map;for(const R of e.availableScales){const ee=document.createElement("label"),Ce=document.createElement("input");ee.className="advanced-settings__choice",Ce.type="checkbox",Ce.value=R.id,z.set(R.id,Ce),ee.appendChild(Ce),ee.append(`Show ${R.label}`),Ne.appendChild(ee)}fe.appendChild(Ne),J.appendChild(fe),H.appendChild(J),_.appendChild(H);const Y=document.createElement("section");Y.className="config-overlay__section config-overlay__section--grow",Y.dataset.section="credits",Y.innerHTML=`
    <div class="credits-list" data-credits></div>
  `;const W=Y.querySelector("[data-credits]"),Q=ml();if(W.innerHTML="",Q.length===0){const R=document.createElement("div");R.className="credits-list__entry",R.textContent="To be credited...",W.appendChild(R)}else for(const R of Q)if(R.header){const ee=document.createElement("div");ee.className="credits-list__heading",ee.textContent=R.text,W.appendChild(ee)}else{const ee=document.createElement("div");ee.className="credits-list__entry";const Ce=document.createElement("span");if(Ce.className="credits-list__text",R.url){const Ae=document.createElement("a");Ae.className="credits-list__link",Ae.href=R.url,Ae.target="_blank",Ae.rel="noopener noreferrer",Ae.textContent=R.text,Ce.appendChild(Ae)}else Ce.textContent=R.text;ee.appendChild(Ce),W.appendChild(ee)}const Z=document.createElement("div");Z.className="config-overlay__footer";const te=document.createElement("button");te.className="run-button",te.type="button",te.textContent="Run",Z.appendChild(te),c.appendChild(u),c.appendChild(g),c.appendChild(_),c.appendChild(Y),c.appendChild(Z),i.appendChild(a),i.appendChild(c),s.appendChild(i),t.appendChild(s),n.appendChild(t);let U=zt(e.advancedSettings),ce="closed",Oe=!e.advancedSettings.lockedScaleId;const ze=pl(S,e.simClass,e.values,e.onValuesChange),$e=Eo(E,e.theme,e.onThemeChange);h.addEventListener("click",e.onClose),j.addEventListener("click",()=>{if(ce==="open"){Le("closed");return}Le("auth"),re.focus()}),L.addEventListener("click",ye),re.addEventListener("keydown",R=>{R.key==="Enter"&&ye()}),oe.addEventListener("change",()=>{U.lockedScaleId=oe.value||null,K()}),le.addEventListener("change",()=>{le.checked&&(U.manifestSource="local")}),de.addEventListener("change",()=>{de.checked&&(U.manifestSource="online")}),v.addEventListener("change",()=>{U.verboseLogging=v.checked}),b.addEventListener("change",()=>{U.audioMutedByDefault=b.checked}),x.addEventListener("input",()=>{U.defaultAudioVolume=Number(x.value)/100,bt()}),P.addEventListener("change",()=>{U.lockFullscreen=P.checked});for(const[R,ee]of z.entries())ee.addEventListener("change",()=>{if(Array.from(z.entries()).filter(([,Ae])=>Ae.checked).map(([Ae])=>Ae).length===0&&!U.lockedScaleId){ee.checked=!0;return}U.hiddenScaleIds=Array.from(z.keys()).filter(Ae=>{var He;return!((He=z.get(Ae))!=null&&He.checked)&&Ae!==U.lockedScaleId}),K()}),R===U.lockedScaleId&&(ee.disabled=!0);De(e.initialView??"parameters"),K(),Vt(Oe);function De(R){c.dataset.view=R,R==="parameters"?(p.textContent=e.simClass.label,m.textContent="Shape Your Simulation",y.textContent=e.simClass.parameterSubtitle??"Adjust the parameters, inspect the setup, and press 'Run' when you're ready.",o.textContent=e.simClass.label,o.hidden=!1,r.src=e.simClass.placeholderImage,r.alt=`${e.simClass.label} preview`):R==="settings"?(p.textContent="Interface",m.textContent="Adjust The Control Room",y.textContent="Change the interface theme and manage exhibit-level options for this installation.",o.textContent="",o.hidden=!0,r.src=ae("assets/Cluster_Stuart.webp"),r.alt="Galaxy cluster simulation preview"):(p.textContent="References",m.textContent="Project Sources And Attribution",y.textContent="Review the datasets, imagery, and supporting materials behind this experience.",o.textContent="",o.hidden=!0,r.src=ae("assets/synthetic_hst_pretty_galaxy.webp"),r.alt="Synthetic galaxy image preview"),R==="settings"?te.textContent="Apply":te.textContent="Run Simulation",Z.hidden=R==="credits",vt()}function K(){oe.value=U.lockedScaleId??"",le.checked=U.manifestSource==="local",de.checked=U.manifestSource==="online",v.checked=U.verboseLogging,b.checked=U.audioMutedByDefault,P.checked=U.lockFullscreen,x.value=String(Math.round(U.defaultAudioVolume*100)),bt();for(const[R,ee]of z.entries()){const Ce=U.lockedScaleId===R;ee.checked=Ce||!U.hiddenScaleIds.includes(R),ee.disabled=Ce}}function ye(){if(re.value!==yl){F.textContent="Incorrect password";return}re.value="",F.textContent="",Le("open")}function Le(R){ce=R,H.dataset.state=R,j.textContent=R==="open"?"Hide Advanced Settings":"Advanced Settings",R!=="auth"&&(F.textContent="")}function Je(){re.value="",F.textContent="",Le("closed")}function yt(){U=zt(e.advancedSettings),K()}function bt(){D.textContent=`${Math.round(Number(x.value))}%`}function vt(){const R=c.dataset.view,ee=R==="settings"||R==="credits"||Oe;h.hidden=!ee,h.classList.toggle("is-hidden",!ee),h.setAttribute("aria-label",R==="parameters"?"Back":"Close"),h.textContent=R==="parameters"?"←":"×"}function Vt(R){Oe=R,vt()}return te.addEventListener("click",()=>{if(c.dataset.view==="settings"){e.onApplySettings(zt(U));return}e.onRun()}),{show(){t.hidden=!1,t.classList.remove("is-hidden")},hide(){t.hidden=!0,t.classList.add("is-hidden"),yt(),Je()},setSimulation(R,ee){e.simClass=R,a.dataset.simClass=R.id,ze.setSimClass(R,ee),c.dataset.view==="parameters"&&(r.src=R.placeholderImage,r.alt=`${R.label} preview`,De("parameters"))},setTheme(R){$e.setActive(R)},setView(R){De(R),R!=="settings"&&Je()},setAdvancedSettings(R){e.advancedSettings=zt(R),U=zt(R),K(),Je()},setBackVisible:Vt}}function zt(n){return{lockedScaleId:n.lockedScaleId,manifestSource:n.manifestSource,verboseLogging:n.verboseLogging,hiddenScaleIds:[...n.hiddenScaleIds],audioMutedByDefault:n.audioMutedByDefault,defaultAudioVolume:n.defaultAudioVolume,lockFullscreen:n.lockFullscreen}}function kl(n){const{TYPING_MS_PER_CHAR:e,MIN_TERMINAL_TIME_MS:t,FINAL_PAUSE_MS:s}=ks,i=document.createElement("section");i.className="overlay overlay--initializing",i.hidden=!0,i.classList.add("is-hidden");const a=document.createElement("div");a.className="terminal";const r=document.createElement("div");r.className="terminal__header",r.innerHTML=`
    <div class="terminal__header-left">
      <span class="terminal__dot"></span>
      <span class="terminal__header-label">UNIVERSE_ENGINE_v9.5.1</span>
    </div>
  `;const o=document.createElement("div");o.className="terminal__log",a.appendChild(r),a.appendChild(o),i.appendChild(a),n.appendChild(i);let l=[],c=0;function u(){for(const y of l)window.clearTimeout(y);l=[]}function f(y,h){return new Promise(g=>{const S=window.setTimeout(()=>{h===c&&g()},Math.max(0,y));l.push(S)})}async function p(y,h){const g=document.createElement("div");g.className="terminal__line";const S=m();g.appendChild(S),o.appendChild(g);for(let _=0;_<y.length;_+=1){if(h!==c)return;const E=y[_];g.insertBefore(document.createTextNode(E),S),o.scrollTop=o.scrollHeight,await f(e,h)}S.remove()}function m(){const y=document.createElement("span");return y.className="terminal__cursor",y.textContent="█",y}return{async show(y,h,g,S){u(),c+=1;const _=c;i.hidden=!1,i.classList.remove("is-hidden");const E=performance.now(),k=(S==null?void 0:S.minTerminalTimeMs)??t;let N=!g,I=[...y];g&&g.then(()=>{N=!0});let T=0;for(;_===c;){I.length===0&&(I=[...y]);const O=Math.floor(Math.random()*I.length),[q]=I.splice(O,1),x=`${vi(T)} ${q.text}`;if(T+=1,await p(x,_),_!==c)return;if(performance.now()-E>=k&&N)break}if(_!==c)return;const b=document.createElement("div");b.className="terminal__line terminal__line--syncing",b.textContent=`${vi(T)} STARTING SIMULATION...`,o.appendChild(b),o.scrollTop=o.scrollHeight,await f(s,_),_===c&&h()},hide(){u(),c+=1,i.hidden=!0,i.classList.add("is-hidden"),o.innerHTML=""}}}function vi(n){const e=Math.max(0,Math.floor(n)),t=Math.floor(e/3600),s=Math.floor(e%3600/60),i=e%60;return`[${ls(t)}:${ls(s)}:${ls(i)}]`}function ls(n){return String(n).padStart(2,"0")}function El(n,e){const t=document.createElement("button");t.className="display-button",t.type="button",t.innerHTML="<span></span><span></span><span></span>",t.setAttribute("aria-label","Open configuration overlay"),n.appendChild(t);const s=document.createElement("div");s.className="display-menu";const i=document.createElement("div");i.className="display-menu__header",i.textContent="Menu",s.appendChild(i);const a=u("Home",()=>{p(),e.onHome()}),r=u("Select Parameters",()=>{p(),e.onParameters()});s.appendChild(a),s.appendChild(r);const o=u("Gallery",()=>{p(),e.onGallery()});s.appendChild(o),s.appendChild(u("Settings",()=>{p(),e.onViewSelected("settings")})),s.appendChild(u("Credits",()=>{p(),e.onViewSelected("credits")})),s.appendChild(f("More Info","https://universemakers.org/"));const l=u("Fullscreen",()=>{var y;p(),document.fullscreenElement?document.exitFullscreen():(y=document.getElementById("app"))==null||y.requestFullscreen()});l.classList.add("display-menu__fullscreen"),s.appendChild(l),n.appendChild(s);function c(){const y=l.querySelector(".display-menu__item-label");y&&(y.textContent=document.fullscreenElement?"Exit Fullscreen":"Fullscreen");const h=document.getElementById("app");h&&h.classList.toggle("is-fullscreen",!!document.fullscreenElement)}return document.addEventListener("fullscreenchange",c),t.addEventListener("click",()=>{n.classList.toggle("open")}),document.addEventListener("click",y=>{n.contains(y.target)||p()}),m(e.showHome??!0),{close:p,setHomeVisible:m,setGalleryPlural(y){const h=o.querySelector(".display-menu__item-label");h&&(h.textContent=y?"Galleries":"Gallery")},setFullscreenVisible(y){l.hidden=!y,l.classList.toggle("is-hidden",!y)}};function u(y,h){const g=document.createElement("button");return g.className="display-menu__item",g.type="button",g.innerHTML=`
      <span class="display-menu__item-mark"></span>
      <span class="display-menu__item-label">${y}</span>
    `,g.addEventListener("click",h),g}function f(y,h){const g=document.createElement("a");return g.className="display-menu__item",g.href=h,g.innerHTML=`
      <span class="display-menu__item-mark"></span>
      <span class="display-menu__item-label">${y}</span>
    `,g}function p(){n.classList.remove("open")}function m(y){a.hidden=!y,a.classList.toggle("is-hidden",!y),r.hidden=y,r.classList.toggle("is-hidden",y)}}const Sa="universe-engine-playback-speed",Il=new Set([.25,.5,1,2]);function Ll(){const n=localStorage.getItem(Sa),e=n?Number(n):NaN;return Il.has(e)?e:1}function Nl(n){localStorage.setItem(Sa,String(n))}async function Jt(n){try{await n.play()}catch{n.setMuted(!0);try{await n.play()}catch{}}}function Cl(){let n=0;return{start(){return n+=1,n},invalidate(){n+=1},isCurrent(e){return e===n}}}const Al=`# Initialization terminal script for the Planetary simulation family.
#
# Each entry is a single line that may be selected randomly at runtime.

- 'INIT_EARTH :: loading continental crusts and oceanic crusts into memory'
- 'INIT_EARTH :: making the Earth soft centred like a very hot chocolate truffle'
- 'INIT_EARTH :: checking that the mantle is molten enough to be dramatic'
- 'INIT_EARTH :: minding its own business'
- 'INIT_EARTH :: winning the goldilocks zone lottery'
- 'INIT_EARTH :: expressing equations of state in a way that makes sense to the computer'
- 'INIT_IMPACTOR :: selecting one large rock with terrible intentions'
- 'INIT_IMPACTOR :: solving for a collision nobody involved will enjoy'
- 'INIT_IMPACTOR :: setting up proto-planet pinball'
- 'INIT_IMPACTOR :: checking if catastrophic failure counts as satellite formation'
- 'INIT_IMPACTOR :: sending Bruce Willis and a really big bomb to the rescue'
- 'INIT_MATERIAL :: solving problems in multi-material simulations just to slam things together'
- 'INIT_MATERIAL :: preparing to mix iron, rock, and magma in a planetary cocktail'
- 'INIT_ORBIT :: aligning the crosshairs with Earth'
- "INIT_ORBIT :: emulating Moonfall, Hollywood's finest achievement"
- 'INIT_ORBIT :: turning orbital mechanics into a countdown to regret'
- 'INIT_ORBIT :: checking that all trajectories intersect in the least peaceful way possible'
- 'INIT_ORBIT :: playing the best crossover album ever, Collision Course'
- 'PREPARE_COMP :: filling RAM to the brim'
- 'PREPARE_COMP :: funding a bigger supercomputer'
- 'PREPARE_COMP :: making computer go brrr'
- 'PREPARE_COMP :: solving the three-body problem (ish)'
- 'PREPARE_COMP :: optimising for oddly specific hardware configurations that may not exist in 2 years'
- 'PREPARE_COMP :: asking the AI overlords to stop using our hardware for cryptocurrency mining'
- 'PREPARE_COMP :: spending bitcoin before the bubble bursts'
- 'VISUAL_PIPELINE :: how liquid should planets be really?'
- "VISUAL_PIPELINE :: taking artistic license with Earth's surface"
- 'VISUAL_PIPELINE :: making sure the impact looks suitably apocalyptic'
- 'VISUAL_PIPELINE :: colour-grading the magma to something tasteful'
- 'VISUAL_PIPELINE :: rendering one heroic plume of molten bad decisions'
- 'VISUAL_PIPELINE :: making planetary destruction look oddly publication-ready'
- 'INIT_FUNDING :: trying to secure future funding for the sciences while funding gets cut'
`,Tl=`# Initialization terminal script for the Galaxy simulation family.
#
# Each entry is a single line that may be selected randomly at runtime.

- 'INIT_STELLAR_POP :: spiralling arms into existence'
- 'INIT_STELLAR_POP :: assembling a galaxy one mildly unstable stellar population at a time'
- 'INIT_STELLAR_POP :: ending runaway star formation for good with supernovae'
- 'INIT_STELLAR_POP :: blowing gas back out before the stars get any ideas'
- 'INIT_STELLAR_POP :: weaponising stellar evolution against future stellar evolution'
- 'INIT_STELLAR_POP :: hide Population III stars really really really well'
- 'INIT_STELLAR_POP :: pairing up most stars into binaries, because they are lonely otherwise'
- 'INIT_BLACK_HOLE :: regulating self-regulation mechanisms'
- 'INIT_BLACK_HOLE :: placing one supermassive liability at the galactic center'
- 'INIT_BLACK_HOLE :: making sure the black hole is fed enough to be a problem for the galaxy'
- 'INIT_BLACK_HOLE :: giving supermassive black holes galaxy killing powers'
- 'INIT_BLACK_HOLE :: following the unified AGN model to the letter'
- 'INIT_BLACK_HOLE :: deviating from the unified AGN model, why should physicists understand everything'
- 'INIT_GAS :: following complex cooling channels to ensure simulations are extremely expensive'
- 'INIT_GAS :: reminding baryons they are not actually collisionless'
- 'INIT_GAS :: letting the interstellar medium become a multi-phase mess of gas, dust and radiation'
- 'INIT_GAS :: classifying all elements as metals, astrophysics is complicated enough without chemistry'
- 'INIT_HALO :: wrapping the visible galaxy in a dark matter support group'
- 'INIT_HALO :: shaping the invisible mass budget into something rotationally persuasive'
- 'INIT_HALO :: hiding most of the mass where telescopes will complain about it'
- 'INIT_HALO :: why is it rotating like that?'
- 'INIT_HALO :: following an NFW profile, so that Navarro, Frenk and White can write a paper'
- 'INIT_EVOLUTION :: setting up some future mergers just when we start to get structure'
- 'INIT_EVOLUTION :: making sure the galaxy has a few close encounters with its neighbours'
- 'INIT_EVOLUTION :: defining the point a globular cluster becomes a dwarf galaxy'
- 'PREPARE_COMP :: filling RAM to the brim'
- 'PREPARE_COMP :: funding a bigger supercomputer'
- 'PREPARE_COMP :: solving the three-body problem (ish)'
- 'PREPARE_COMP :: optimising for oddly specific hardware configurations that will not exist in 2 years'
- 'PREPARE_COMP :: asking the AI overlords to stop using our hardware for cryptocurrency mining'
- 'PREPARE_COMP :: spending bitcoin before the bubble bursts'
- 'PREPARE_COMP :: making time run 10 quadrillion times faster'
- 'PREPARE_COMP :: finding the edge of a galaxy... actually how do you define that?'
- 'VISUAL_PIPELINE :: rendering dust lanes to look like Andromeda'
- 'VISUAL_PIPELINE :: asking Michael Bay for advice on rendering explosions'
- 'VISUAL_PIPELINE :: painting nebulae with suspiciously cinematic restraint'
- 'VISUAL_PIPELINE :: counting photons until the end of time'
- 'VISUAL_PIPELINE :: reticulating splines'
- 'VISUAL_PIPELINE :: accidentally making the Universe left-handed'
- 'VISUAL_PIPELINE :: tracing rays from across light-years to your screen'
- 'VISUAL_PIPELINE :: buying more GPUs'
- 'INIT_FUNDING :: trying to secure future funding for the sciences while funding gets cut'
`,Ml=`# Initialization terminal script for the Cosmos simulation family.
#
# Each entry is a single line that may be selected randomly at runtime.

- 'INIT_PHYSICAL_LAWS :: fixing the speed of light'
- 'INIT_PHYSICAL_LAWS :: finding the planck scale and trying not to look directly at it'
- 'INIT_PHYSICAL_LAWS :: removing understandability from quantum mechanics'
- 'INIT_PHYSICAL_LAWS :: bending spacetime to eventually drop apples'
- 'INIT_PHYSICAL_LAWS :: making the cosmological constant small but nonzero, just to mess with everyone'
- 'INIT_PHYSICAL_LAWS :: making time run 10 quadrillion times faster'
- 'INIT_PHYSICAL_LAWS :: considering whether to bother with cosmic scale magnetic fields'
- 'INIT_PHYSICAL_LAWS :: looking beyond the standard model of particle physics for inspiration'
- 'INIT_COSMOS :: finding the edge of the observable universe, give or take a few billion light-years'
- "INIT_COSMOS :: hiding dark matter's existence"
- 'INIT_COSMOS :: leaving inflation as an exercise for the reader'
- 'INIT_COSMOS :: adding astrophysicists with a few good questions about inflation'
- 'INIT_COSMOS :: founding the restaurant at the end of the universe'
- 'INIT_COSMOS :: the answer is 42'
- 'INIT_MATTER :: taking away photon masses'
- 'INIT_MATTER :: charging protons to their full potential'
- 'INIT_MATTER :: holding nuclei together with neutrons and a prayer (i.e. the strong force)'
- 'INIT_MATTER :: making neutrino masses flakey'
- 'INIT_MATTER :: making neutrinos unsure about their own identity'
- 'INIT_MATTER :: assembling some matter into astrophysicists to create simulations'
- 'INIT_MATTER :: coupling to the Higgs field to fund the LHC'
- 'INIT_DENSITY_FIELD :: ironing out spacetime variations'
- 'INIT_DENSITY_FIELD :: forming primordial black holes (or are we?)'
- 'INIT_DENSITY_FIELD :: generalising elements as metals, astrophysics is hard enough without chemistry'
- 'INIT_DENSITY_FIELD :: seeding tiny quantum fluctuations at the beginning of time'
- 'INIT_MULTIVERSE :: making sure the multiverse is big enough to contain all possible universes'
- 'INIT_FUNDING :: trying to secure future funding for the sciences while funding gets cut'
- 'PREPARE_COMP :: filling RAM to the brim'
- 'PREPARE_COMP :: funding a bigger supercomputer'
- 'PREPARE_COMP :: making computer go brrr'
- 'PREPARE_COMP :: solving the three-body problem (ish)'
- 'PREPARE_COMP :: optimising for oddly specific hardware configurations that may not exist in 2 years'
- 'PREPARE_COMP :: asking the AI overlords to stop using our hardware for cryptocurrency mining'
- 'PREPARE_COMP :: spending bitcoin before the bubble bursts'
- 'VISUAL_PIPELINE :: colouring dark matter purple'
- 'VISUAL_PIPELINE :: counting pixels one-by-one'
- 'VISUAL_PIPELINE :: making sure the universe looks like a screensaver from 2002'
- 'VISUAL_PIPELINE :: tracing rays from the big bang to your screen'
- 'VISUAL_PIPELINE :: DLSSing the universe into existence'
- 'VISUAL_PIPELINE :: setting the graphics settings to high'
`,Ol={planetary:Al,galaxy:Tl,cosmos:Ml};function xl(n){return nt(Ol[n.id]).map(t=>({text:t}))}function an(n,e,t,s){if(e.length===0)return 0;const i=s?e.filter(r=>s.has(r.id)):e;return i.length===0?0:i.reduce((r,o)=>{var f;const l=t[o.id]??o.fallbackValue,c=((f=n.parameters)==null?void 0:f[o.id])??o.fallbackValue,u=Math.max(o.max-o.min,1e-9);return r+Math.abs(l-c)/u},0)/i.length}function Pl(n,e,t){if(n.length===0)return null;const s=new Set(e.filter(u=>u.primary!==!1).map(u=>u.id)),i=new Set(e.filter(u=>u.primary===!1).map(u=>u.id));if(!e.some(u=>u.primary===!1))return cs(n,e,t);const r=cs(n,e,t,s);if(!r)return null;const o=an(r,e,t,s),l=1e-6,c=n.filter(u=>{const f=an(u,e,t,s);return Math.abs(f-o)<=l});return cs(c,e,t,i)}function cs(n,e,t,s){if(n.length===0)return null;let i=n[0],a=an(i,e,t,s);for(const r of n.slice(1)){const o=an(r,e,t,s);o<a&&(i=r,a=o)}return i}function Rl(n){return n.replace(/\.mp4($|\?)/,".yaml$1")}async function $l(n){try{const e=await at(n);if(!e.ok)return null;const t=await e.text(),s=nt(t),i=Ct(s.wallclockSeconds),a=Ct(s.computeUsed),r=Ct(s.memoryUsed),o=Ct(s.carbonBurnt),l=Ct(s.particlesUpdated),c=await Fl(n),u=Ul(s.summaryMetrics);return i===null||a===null||r===null||o===null||l===null?null:{wallclockSeconds:i,computeUsed:a,memoryUsed:r,carbonBurnt:o,particlesUpdated:l,parameterValues:c,summaryMetrics:u}}catch{return null}}async function Fl(n){try{const e=await at(Bl(n));if(!e.ok)return{};const t=await e.text(),s=nt(t);return Vl(s)}catch{return{}}}function Bl(n){return n.replace(/run_summary\.yaml($|\?)/,"parameters.yaml$1")}function Ct(n){const e=typeof n=="number"?n:Number(n);return Number.isFinite(e)?e:null}function Ul(n){if(!n||typeof n!="object")return{};const e=n,t={};for(const[s,i]of Object.entries(e)){if(!i||typeof i!="object")continue;const a=i,r=typeof a.label=="string"?a.label:s,o=a.value;o!=null&&(t[s]={label:r,value:String(o)})}return t}function Vl(n){if(!n||typeof n!="object")return{};const e={};for(const[t,s]of Object.entries(n)){const i=Ct(s);i!==null&&(e[t]=i)}return e}const ka="[UniverseEngine]";let Ea=!1;function wi(n){Ea=n}function Ia(){return Ea}function Ee(n,e){Ia()&&console.info(ka,n,e??"")}function Xe(n,e){Ia()&&console.warn(ka,n,e??"")}const Dl={local:"assets/local-manifest.json",online:ma};function Hl(n="local"){let e=n;const t=new Map,s=new Map,i=async a=>{const r=await Ls(e,t,s);return r.runs.filter(o=>o.simulationId===a).map(o=>jl(e,r,o,s)).filter(o=>o!==null)};return{getSource(){return e},setSource(a){t.delete(a),s.delete(a),No(),e=a,Ee("Manifest source updated",{source:a})},async preloadActiveManifest(){await Ls(e,t,s)},listRuns:i,async getRunById(a,r){return(await i(a)).find(l=>l.runId===r)??null},async findNearestVideo(a,r,o){const l=await Wl(e,t,s,a,r,o);if(l)return l;const c=Na(a);return Xe("Falling back to placeholder assets",{simClassId:a,source:e,fallbackUrl:c}),{url:c,liveDataUrl:Kl(a),summaryUrl:Rl(c)}}}}function jl(n,e,t,s){const i=t.defaultView??Object.keys(t.views)[0],a=i?t.views[i]:void 0;if(!i||!a)return null;const r=t.thumbnailPath?ql(n,e.primaryBase,t.thumbnailPath):null,o=n==="online"&&t.thumbnailPath&&e.backupBase?La(e.backupBase,t.thumbnailPath):null;return{url:Qe(n,a,s),liveDataUrl:Qe(n,t.liveDataPath,s),summaryUrl:Qe(n,t.summaryPath,s),audioUrl:t.audioPath?Qe(n,t.audioPath,s):void 0,views:Object.fromEntries(Object.entries(t.views).map(([l,c])=>[l,Qe(n,c,s)])),viewId:i,runId:t.runId,simulationId:t.simulationId,parameters:{...t.parameters??{}},thumbnailUrl:r,thumbnailFallbackUrl:o}}function ql(n,e,t){return n==="local"?ae(t):e?La(e,t):Ge(t)}function La(n,e){return`${n.replace(/\/+$/,"")}/${e.replace(/^\/+/,"")}`}function Na(n){switch(n){case"planetary":return ae("assets/planet_test.mp4");case"galaxy":return ae("assets/galaxy_test.mp4");case"cosmos":return ae("assets/cosmo_test.mp4");default:return ae("assets/galaxy_test.mp4")}}function Kl(n){switch(n){case"planetary":return ae("assets/planet_test_planetary_stats.csv");case"galaxy":return ae("assets/galaxy_test_galaxy_stats.csv");case"cosmos":return ae("assets/cosmo_test_cosmos_stats.csv");default:return ae("assets/galaxy_test_galaxy_stats.csv")}}async function Ls(n,e,t){const s=e.get(n);if(s)return s;const i=Dl[n],a=(n==="online"?Gl(i):fetch(ae(i),{cache:"no-store"}).then(async r=>{if(!r.ok)throw new Error(`Failed to load manifest: ${i}`);return Ee("Loaded manifest",{source:n,manifestPath:i}),await r.json()})).then(r=>(t.set(n,Yl()),r)).catch(r=>(t.delete(n),Xe("Manifest unavailable",{source:n,manifestPath:i,error:r instanceof Error?r.message:String(r)}),{version:1,runs:[]}));return e.set(n,a),a}async function Gl(n){const e=[n,os];for(const t of e)try{const s=await fetch(t,{cache:"no-store"});if(!s.ok)continue;const i=await s.json(),a=i.primaryBase??_i(ma),r=i.backupBase??_i(os);return Lo(a,r),t===os&&Co("backup"),Ee("Loaded manifest",{source:"online",manifestPath:t,primaryBase:a,backupBase:r}),i}catch{continue}throw new Error(`Failed to load manifest: ${n}`)}async function Wl(n,e,t,s,i,a){const o=(await Ls(n,e,t)).runs.filter(p=>p.simulationId===s);if(o.length===0)return Xe("No manifest runs found for simulation",{simClassId:s,source:n}),null;const l=Pl(o,i,a);if(!l)return null;const c=an(l,i,a),u=l.defaultView??Object.keys(l.views)[0],f=l.views[u];return f?(Ee("Selected manifest-backed run",{simClassId:s,source:n,runId:l.runId,selectedValues:a,distance:c,viewId:u}),{url:Qe(n,f,t),liveDataUrl:Qe(n,l.liveDataPath,t),summaryUrl:Qe(n,l.summaryPath,t),audioUrl:l.audioPath?Qe(n,l.audioPath,t):void 0,viewId:u,runId:l.runId,views:Object.fromEntries(Object.entries(l.views).map(([p,m])=>[p,Qe(n,m,t)]))}):null}function Qe(n,e,t){const s=n==="local"?ae(e):Ge(e),i=t.get(n);return i?la(s,"_manifest",i):s}function Yl(){return`${Date.now()}`}function _i(n){const e=new URL(n);return`${e.protocol}//${e.host}`}const Zt={mode:"time",frames:[]};async function zl(n){const e=await at(n);if(!e.ok)throw new Error(`Failed to load live stats CSV: ${n}`);const t=await e.text();return Ql(t)}function Jl(n,e,t=0){if(n.mode==="row")return Zl(n.frames,e,t);const s=n.frames;if(s.length===0)return{};if(e<=s[0].t)return{...s[0].values};const i=s[s.length-1];if(e>=i.t)return{...i.values};const a=Xl(s,e),r=s[Math.max(0,a-1)],o=s[Math.min(s.length-1,a)],l=(e-r.t)/Math.max(o.t-r.t,1e-9);return ec(r.values,o.values,l)}function Xl(n,e){let t=1,s=n.length-1;for(;t<s;){const i=Math.floor((t+s)/2);n[i].t<=e?t=i+1:s=i}return t}function Ql(n){const e=n.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);if(e.length<2)return Zt;const t=us(e[0]);return t[0]==="t"?{mode:"time",frames:e.slice(1).map(s=>{const i=us(s),a={};for(let r=1;r<t.length;r+=1)a[t[r]]=i[r]??"";return{t:parseFloat(i[0]??"0")||0,values:a}})}:{mode:"row",frames:e.slice(1).map((s,i)=>{const a=us(s),r={};for(let o=0;o<t.length;o+=1)r[t[o]]=a[o]??"";return{t:i,values:r}})}}function Zl(n,e,t){if(n.length===0)return{};if(!Number.isFinite(t)||t<=0)return{...n[0].values};const s=Math.max(0,Math.min(1,e/t)),i=Math.round(s*(n.length-1));return{...n[i].values}}function us(n){const e=[];let t="",s=!1;for(let i=0;i<n.length;i+=1){const a=n[i];if(a==='"'){s=!s;continue}if(a===","&&!s){e.push(t),t="";continue}t+=a}return e.push(t),e}function ec(n,e,t){const s=new Set([...Object.keys(n),...Object.keys(e)]),i={};for(const a of s){const r=n[a]??"",o=e[a]??r,l=parseFloat(r),c=parseFloat(o);if(Number.isFinite(l)&&Number.isFinite(c)){const u=l+(c-l)*t;i[a]=tc(u);continue}i[a]=t<.5?r:o}return i}function tc(n){return n.toFixed(2).replace(new RegExp("\\.0+$|(?<=\\..*?)0+$","g"),"").replace(/\.$/,"")}function nc(n){sc(Xo,n)}function sc(n,e){const t=JSON.stringify(e);fetch(n,{method:"POST",headers:{"Content-Type":"application/json"},body:t,keepalive:!0}).then(s=>{s.ok?Ee("Run selection tracked",{simulationId:e.simulationId}):Xe("Run selection tracking rejected",{simulationId:e.simulationId,status:s.status})}).catch(s=>{if(Xe("Run selection tracking failed, falling back to sendBeacon",{simulationId:e.simulationId,error:s instanceof Error?s.message:String(s)}),navigator.sendBeacon){const i=new Blob([t],{type:"text/plain"});navigator.sendBeacon(n,i)}})}function ic(n,e){const t=[...e.filter(s=>s.primary!==!1),...e.filter(s=>s.primary===!1)];return[...n].sort((s,i)=>{for(const a of t){const r=(s.parameters[a.id]??Number.POSITIVE_INFINITY)-(i.parameters[a.id]??Number.POSITIVE_INFINITY);if(r!==0)return r}return s.runId.localeCompare(i.runId)})}function ac(n){if(n<=0)return[];const e=[{q:0,r:0}];for(let t=1;e.length<n;t+=1){const s=rc(t),i=n-e.length;i>=s.length?e.push(...s):e.push(...oc(s.length).slice(0,i).map(a=>s[a]))}return e}function rc(n){const e=[{q:1,r:0},{q:0,r:1},{q:-1,r:1},{q:-1,r:0},{q:0,r:-1},{q:1,r:-1}],t=[];let s={q:0,r:-n};for(const i of e)for(let a=0;a<n;a+=1)t.push(s),s={q:s.q+i.q,r:s.r+i.r};return t}function oc(n){if(n<=0)return[];const e=[0],t=[{start:0,steps:n}];for(;t.length>0&&e.length<n;){t.sort((o,l)=>l.steps-o.steps||o.start-l.start);const s=t.shift();if(!s||s.steps<=1)continue;const i=Math.floor(s.steps/2),a=s.steps-i,r=(s.start+i)%n;e.push(r),i>1&&t.push({start:s.start,steps:i}),a>1&&t.push({start:r,steps:a})}return e}const ds=208,fs=180,Nt=180;function lc(n,e){const t=ic(e,n.parameters),s=ac(t.length);if(t.length===0)return{nodes:[],stageWidth:ds+Nt*2,stageHeight:fs+Nt*2};const i=s.map(({q:l,r:c})=>({x:l*ds*.75,y:(c+l*.5)*fs})),a=Math.min(...i.map(({x:l})=>l)),r=Math.min(...i.map(({y:l})=>l)),o=t.map((l,c)=>({runId:l.runId,label:cc(n.parameters,l.parameters)||l.runId,thumbnailUrl:l.thumbnailUrl,thumbnailFallbackUrl:l.thumbnailFallbackUrl,placeholderUrl:n.placeholderImage,revealOrder:c,x:i[c].x-a+Nt,y:i[c].y-r+Nt,width:ds,height:fs}));return{nodes:o,stageWidth:Math.max(...o.map(l=>l.x+l.width))+Nt,stageHeight:Math.max(...o.map(l=>l.y+l.height))+Nt}}function cc(n,e){return n.filter(t=>Number.isFinite(e[t.id])).map(t=>{const s=e[t.id],i=t.displayFormat==="qualitative"&&t.qualiLabels?t.qualiLabels[Math.round(s)]??"--":Be(mt(s,t.step,{scale:t.valueScale,format:t.displayFormat,significantFigures:t.displaySignificantFigures}),t.displayUnit??t.unit);return`${t.label} ${i}`}).join(" · ")}const hs=2.2,ms=.88,Si=48,uc=8,dc=16,fc=8,hc=3e3;function mc(n,e){const t=document.createElement("section"),s=document.createElement("div"),i=document.createElement("div"),a=document.createElement("h2"),r=document.createElement("div"),o=document.createElement("p"),l=document.createElement("p"),c=document.createElement("button"),u=document.createElement("div"),f=document.createElement("div"),p=document.createElement("div");t.className="overlay overlay--gallery is-hidden",t.hidden=!0,t.tabIndex=-1,t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.setAttribute("aria-label","Simulation run gallery"),s.className="gallery-overlay",i.className="gallery-overlay__header",a.className="gallery-overlay__title",r.className="gallery-overlay__meta",o.className="gallery-overlay__progress",l.className="gallery-overlay__readout",l.setAttribute("aria-live","polite"),c.className="gallery-overlay__close",c.type="button",c.setAttribute("aria-label","Close gallery"),c.textContent="×",u.className="gallery-overlay__viewport",f.className="gallery-overlay__stage",p.className="gallery-overlay__empty is-hidden",p.innerHTML=`
    <p class="gallery-overlay__empty-title">No runs in the gallery yet</p>
    <p class="gallery-overlay__empty-copy">Runs will appear when thumbnails are available.</p>
  `,r.append(o,l),i.append(a,r,c),u.appendChild(f),s.append(i,u,p),t.appendChild(s),n.appendChild(t);let m={stageWidth:0,stageHeight:0},y=0,h=ms,g=0,S=0,_=null;const E=new Map;let k=0,N=0,I=0,T=0,b=0,O=null,q=0,x=ms,D=0,H=0;const j=new Set;let se=null;c.addEventListener("click",e.onClose),t.addEventListener("click",v=>{v.target===t&&e.onClose()}),t.addEventListener("keydown",v=>{v.key==="Escape"?e.onClose():v.key==="Tab"&&be(v)});const re=v=>{const A=v.target.closest(".gallery-overlay__node");A&&(l.textContent=A.getAttribute("aria-label")??"")};return f.addEventListener("pointerover",re),f.addEventListener("focusin",re),f.addEventListener("pointerleave",()=>{l.textContent=""}),u.addEventListener("pointerdown",v=>{var A;if(O=((A=v.target.closest(".gallery-overlay__node"))==null?void 0:A.dataset.runId)??null,E.set(v.pointerId,{x:v.clientX,y:v.clientY}),u.setPointerCapture(v.pointerId),E.size>=2){_=null,O=null,u.classList.add("is-dragging"),we();return}_=v.pointerId,k=v.clientX,N=v.clientY,I=g,T=S,b=0,u.classList.add("is-dragging")}),u.addEventListener("pointermove",v=>{if(E.has(v.pointerId)&&E.set(v.pointerId,{x:v.clientX,y:v.clientY}),E.size>=2){ge();return}if(v.pointerId!==_)return;const A=v.clientX-k,B=v.clientY-N;b=Math.max(b,Math.hypot(A,B)),g=I+A,S=T+B,de(),C()}),u.addEventListener("pointerup",v=>oe(v,!0)),u.addEventListener("pointercancel",v=>oe(v,!1)),u.addEventListener("wheel",v=>{v.preventDefault();const A=u.getBoundingClientRect(),B=v.clientX-A.left,P=v.clientY-A.top,G=(B-g)/h,fe=(P-S)/h,Ne=v.deltaY<0?1.05:.96;h=_n(h*Ne,ie(),hs),g=B-G*h,S=P-fe*h,de(),C()},{passive:!1}),window.addEventListener("resize",()=>{t.hidden||le()}),{show(){t.hidden&&(se=document.activeElement instanceof HTMLElement?document.activeElement:null),t.hidden=!1,t.classList.remove("is-hidden"),requestAnimationFrame(le),t.focus()},hide(){y+=1,ve(),t.hidden=!0,t.classList.add("is-hidden"),se!=null&&se.isConnected&&se.focus(),se=null},isVisible(){return!t.hidden},update(v,A,B){const P=A.nodes.length>0&&!j.has(v.id);A.nodes.length>0&&j.add(v.id),m=A,a.textContent=`${v.label} Gallery`;const G=A.nodes.filter(fe=>B.has(fe.runId)).length;o.textContent=A.nodes.length>0?`${G} / ${A.nodes.length} explored`:"",l.textContent="",f.style.width=`${A.stageWidth}px`,f.style.height=`${A.stageHeight}px`,p.classList.toggle("is-hidden",A.nodes.length>0),u.classList.toggle("is-hidden",A.nodes.length===0),L(A,B,P,v.id==="cosmos"?fc:dc)}};function L(v,A,B,P){const G=++y,fe=[...v.nodes].sort((Y,W)=>Y.revealOrder-W.revealOrder),Ne=[];f.replaceChildren();const z=fe.map(Y=>{const W=document.createElement("button"),Q=document.createElement("span"),Z=document.createElement("img");return W.className=`gallery-overlay__node is-pending${B?"":" gallery-overlay__node--no-reveal-animation"}`,W.type="button",W.tabIndex=-1,W.dataset.runId=Y.runId,W.setAttribute("aria-label",Y.label),W.classList.toggle("is-lit",A.has(Y.runId)),W.style.left=`${Y.x}px`,W.style.top=`${Y.y}px`,W.style.width=`${Y.width}px`,W.style.height=`${Y.height}px`,W.addEventListener("click",te=>{te.detail===0&&e.onSelectRun(Y.runId)}),Q.className="gallery-overlay__node-media",Z.className="gallery-overlay__node-image",Z.alt="",Z.decoding="async",Z.draggable=!1,Q.appendChild(Z),W.appendChild(Q),f.appendChild(W),Ne.push(W),pc(Z,[Y.thumbnailUrl,Y.thumbnailFallbackUrl,Y.placeholderUrl])});B?F(G,Ne,z,P):z.forEach((Y,W)=>{Y.then(()=>{G===y&&J(Ne[W])})})}async function F(v,A,B,P){for(let G=0;G<A.length;G+=1){if(await Promise.race([B[G],ki(hc)]),v!==y||t.hidden)return;J(A[G]),await ki(P)}}function J(v){v.classList.remove("is-pending"),v.tabIndex=0}function be(v){const A=[c,...f.querySelectorAll(".gallery-overlay__node:not(.is-pending)")],B=A[0],P=A[A.length-1],G=document.activeElement;v.shiftKey&&(G===B||G===t)?(v.preventDefault(),P.focus()):!v.shiftKey&&G===P&&(v.preventDefault(),B.focus())}function oe(v,A){if(!E.has(v.pointerId))return;const B=A&&E.size===1&&b<=uc?O:null;if(E.delete(v.pointerId),u.hasPointerCapture(v.pointerId)&&u.releasePointerCapture(v.pointerId),E.size===1){const[P,G]=[...E.entries()][0];_=P,k=G.x,N=G.y,I=g,T=S,b=0}else _=null,O=null,u.classList.remove("is-dragging");B&&e.onSelectRun(B)}function ve(){for(const v of E.keys())u.hasPointerCapture(v)&&u.releasePointerCapture(v);E.clear(),_=null,O=null,u.classList.remove("is-dragging")}function we(){const[v,A]=[...E.values()];if(!v||!A)return;q=Math.hypot(A.x-v.x,A.y-v.y),x=h;const B=u.getBoundingClientRect(),P=(v.x+A.x)/2-B.left,G=(v.y+A.y)/2-B.top;D=(P-g)/h,H=(G-S)/h}function ge(){const[v,A]=[...E.values()];if(!v||!A||q<=0)return;const B=u.getBoundingClientRect(),P=(v.x+A.x)/2-B.left,G=(v.y+A.y)/2-B.top,fe=Math.hypot(A.x-v.x,A.y-v.y);h=_n(x*(fe/q),ie(),hs),g=P-D*h,S=G-H*h,b=Math.max(b,Math.abs(fe-q)),de(),C()}function le(){t.hidden||(h=ie(),g=(u.clientWidth-m.stageWidth*h)/2,S=(u.clientHeight-m.stageHeight*h)/2,C())}function ie(){return m.stageWidth<=0||m.stageHeight<=0?ms:Math.min(hs,Math.max(.1,Math.min((u.clientWidth-Si*2)/m.stageWidth,(u.clientHeight-Si*2)/m.stageHeight)))}function de(){const v=(u.clientWidth-m.stageWidth*h)/2,A=(u.clientHeight-m.stageHeight*h)/2,B=Math.max(120,(m.stageWidth*h-u.clientWidth)/2+120),P=Math.max(120,(m.stageHeight*h-u.clientHeight)/2+120);g=_n(g,v-B,v+B),S=_n(S,A-P,A+P)}function C(){f.style.transform=`translate(${g}px, ${S}px) scale(${h})`}}async function pc(n,e){const t=[...new Set(e.filter(Boolean))];for(const s of t)try{await gc(n,s);return}catch{continue}}function gc(n,e){return new Promise((t,s)=>{const i=()=>{r(),n.decode().catch(()=>{}).then(t)},a=()=>{r(),s(new Error(`Failed to load gallery image: ${e}`))},r=()=>{n.removeEventListener("load",i),n.removeEventListener("error",a)};n.addEventListener("load",i,{once:!0}),n.addEventListener("error",a,{once:!0}),n.src=e,n.complete&&(n.naturalWidth>0?i():a())})}function ki(n){return new Promise(e=>window.setTimeout(e,n))}function _n(n,e,t){return Math.min(Math.max(n,e),t)}const yc={planetary:"Explore giant impacts and the many possible collision outcomes.",galaxy:"Explore galaxies across different masses and environments.",cosmos:"Explore universes with different physical laws."};function bc(n,e,t,s){const i=document.createElement("section"),a=document.createElement("div"),r=document.createElement("button"),o=document.createElement("div");i.className="overlay overlay--gallery-selector is-hidden",i.hidden=!0,i.tabIndex=-1,i.setAttribute("role","dialog"),i.setAttribute("aria-modal","true"),i.setAttribute("aria-label","Choose a gallery"),a.className="entry-overlay gallery-selector-overlay",a.innerHTML=`
    <p class="entry-overlay__eyebrow">Universe Engine</p>
    <h1 class="entry-overlay__title">Choose a gallery</h1>
  `,r.className="gallery-overlay__close gallery-selector-overlay__close",r.type="button",r.setAttribute("aria-label","Close gallery selection"),r.textContent="×",o.className="entry-overlay__actions",a.append(o,r),i.appendChild(a),n.appendChild(i);function l(c){o.replaceChildren();for(const u of c){const f=document.createElement("button");f.className="entry-overlay__button",f.type="button",f.innerHTML=`
        <span class="entry-overlay__button-label">${u.label}</span>
        <span class="entry-overlay__button-description">${yc[u.id]??"Explore this simulation gallery."}</span>
      `,f.addEventListener("click",()=>t(u)),o.appendChild(f)}}return l(e),r.addEventListener("click",s),i.addEventListener("click",c=>{c.target===i&&s()}),i.addEventListener("keydown",c=>{c.key==="Escape"&&s()}),{show(){i.hidden=!1,i.classList.remove("is-hidden"),i.focus()},hide(){i.hidden=!0,i.classList.add("is-hidden")},setSimulationClasses:l}}const vc="universe-engine-gallery-progress:";function wc(n){return Ca(n).completedRunIds}function _c(n,e){const t=new Set(Ca(n).completedRunIds);t.add(e);const s=[...t].sort();try{localStorage.setItem(Aa(n),JSON.stringify({completedRunIds:s}))}catch{}return s}function Ca(n){try{const e=localStorage.getItem(Aa(n)),t=e?JSON.parse(e):{};return{completedRunIds:Array.isArray(t.completedRunIds)?t.completedRunIds.filter(s=>typeof s=="string"):[]}}catch{return{completedRunIds:[]}}}function Aa(n){return`${vc}${n}`}const Ei=50*1024*1024,Sc=8,kc=6e3,Ec=8e3,Ic=7e3,Lc=1200,Nc=250,Cc="(max-width: 768px), (max-height: 450px)",Ac="(hover: none), (pointer: coarse)",Tc=2e3,Mc=250,Oc=1,xc=1500,ps={galaxy:"tron",planetary:"matrix",cosmos:"hal"};function Pc(n){const e=Lt.map(d=>d.id);let t=bl(e),s=Qs(t);const i=Hl(t.manifestSource),a=Cl(),r=window.matchMedia(Cc),o=window.matchMedia(Ac);wi(t.verboseLogging),t.manifestSource==="online"&&i.preloadActiveManifest();let l=Zs(t.lockedScaleId)??s[0]??Lt[0],c=t.lockedScaleId?ps[l.id]:ko(),u=!1,f=0,p=!1,m=!1,y=!1,h=0,g=l,S=null,_=null,E=!1,k=t.audioMutedByDefault,N=t.defaultAudioVolume,I=0;const T=new Set;let b=null,O=0,q=Zt,x=null,D=0,H=!r.matches,j=!1;const se=Object.fromEntries(Lt.map(d=>[d.id,ja(d)]));ss(c);const re=Na(l.id),L=To(n,re),F=document.createElement("audio");F.preload="auto",F.hidden=!0,F.setAttribute("playsinline","true"),F.muted=k,F.volume=N,n.appendChild(F);const J=document.createElement("div");J.className="display-chrome",J.classList.add("is-hidden"),n.appendChild(J);const be=document.createElement("div");be.className="orientation-overlay",be.innerHTML=`
    <div class="orientation-overlay__card" role="status" aria-live="polite">
      <div class="orientation-overlay__icon" aria-hidden="true"></div>
      <p class="orientation-overlay__title">Please rotate to landscape</p>
      <p class="orientation-overlay__copy">Portrait mode is not supported.</p>
    </div>
  `,n.appendChild(be);const oe=document.createElement("div");oe.className="swift-logo",oe.innerHTML=`
    <img
      class="swift-logo__image"
      src="${ae("assets/credits/swift-logo.webp")}"
      alt="SWIFT"
      decoding="async"
    />
    <img
      class="swift-logo__image-compact"
      src="${ae("assets/credits/swift-logo-compact.webp")}"
      alt="SWIFT"
      decoding="async"
    />
  `,n.appendChild(oe);const ve=document.createElement("div");ve.className="synth-logo is-hidden",ve.innerHTML=`
    <img
      class="synth-logo__image"
      src="${ae("assets/credits/synthesizer_banner.webp")}"
      alt="Synthesizer"
      decoding="async"
    />
    <img
      class="synth-logo__image-compact"
      src="${ae("assets/credits/synthesizer_banner_compact.webp")}"
      alt="Synthesizer"
      decoding="async"
    />
  `,n.appendChild(ve);const we=document.createElement("img");we.className="app-partner-logo",we.src=ae("assets/dirac-hpc-white.webp"),we.alt="DIRAC HPC",we.decoding="async",n.appendChild(we);const ge=document.createElement("div");ge.className="display-chrome__top-left is-hidden",n.appendChild(ge);const le=El(ge,{onHome(){Wn()},onParameters(){jt("parameters")},onGallery(){n.dataset.mode==="entry"?ot.show():Dn()},onViewSelected(d){if(d==="credits"){jt("credits");return}jt(d)},showHome:!t.lockedScaleId});le.setFullscreenVisible(!t.lockFullscreen);const ie=document.createElement("div");ie.className="display-chrome__left-center",J.appendChild(ie);const de=ul(ie,{onSelect(d){Ws(d)},onInfo(d,w,M){v.textContent=w,A.textContent=M,C.classList.add("is-visible")}}),C=document.createElement("div");C.className="view-info-overlay",C.innerHTML=`
    <div class="view-info-overlay__card">
      <button class="view-info-overlay__close" type="button" aria-label="Close">&times;</button>
      <h3 class="view-info-overlay__title"></h3>
      <p class="view-info-overlay__text"></p>
    </div>
  `,n.appendChild(C);const v=C.querySelector(".view-info-overlay__title"),A=C.querySelector(".view-info-overlay__text"),B=C.querySelector(".view-info-overlay__close");C.addEventListener("click",d=>{d.target===C&&C.classList.remove("is-visible")}),B.addEventListener("click",()=>{C.classList.remove("is-visible")});const P=document.createElement("div");P.className="display-chrome__top-center is-hidden",J.appendChild(P);const G=document.createElement("div");G.className="display-chrome__top-right",J.appendChild(G);const fe=$o(G);function Ne(){H=!r.matches,ut(G,H),H&&(st(O),x&&q.frames.length===0&&D>0&&Ys(x,D))}Ne(),r.addEventListener("change",Ne);const z=document.createElement("div");z.className="display-chrome__center-status",z.innerHTML=`
    <div class="display-chrome__center-status-inner">
      <p class="display-chrome__center-kicker">Simulation Active</p>
      <h2 class="display-chrome__center-title">DISPLAY_STATE</h2>
      <div class="display-chrome__center-dots"><span></span><span></span><span></span></div>
    </div>
  `,J.appendChild(z);const Y=Ll();L.setPlaybackRate(Y);const W=document.createElement("div");W.className="display-chrome__bottom",J.appendChild(W);const Q=Oo(W,{onChange(d){yt(d)},onTogglePlay:Ks,onAudioToggle:Fa,onSpeedChange:Ba,onSummaryClick:$a,onScrubStart(){Ce(),Je()},onScrubEnd(){Ae(),L.isPaused()||Le()},initialSpeed:Y});Q.setPlaying(!L.isPaused()),Q.setAudioVisible(!1),Q.setMuted(k),F.addEventListener("loadedmetadata",()=>{F.playbackRate=L.getPlaybackRate(),Kt({force:!0}),Pe()});let Z=null,te=null,U=null,ce=!1,Oe=!1,ze=0,$e=!1,De=null,K=0,ye=Number.NEGATIVE_INFINITY;function Le(){if(Z!==null)return;function d(){const w=L.getPlaybackFraction();Q.setPosition(w),L.isPaused()?Z=null:Z=requestAnimationFrame(d)}Z=requestAnimationFrame(d)}function Je(){Z!==null&&(cancelAnimationFrame(Z),Z=null)}function yt(d){te=d,U===null&&(U=requestAnimationFrame(()=>{if(U=null,te===null)return;const w=te;te=null,L.seekToFraction(w)}))}function bt(){if(te===null)return;U!==null&&(cancelAnimationFrame(U),U=null);const d=te;te=null,L.seekToFraction(d)}function vt(){De!==null&&(window.clearTimeout(De),De=null)}function Vt(){if(!(b!=null&&b.views))return[];const d=St(l,b);return Object.entries(b.views).filter(([w])=>w!==d).map(([,w])=>Ge(w)).filter(Boolean)}function R(){vt(),L.suspendPrewarming()}function ee(d=Lc){vt(),!(ce||L.isPaused())&&(De=window.setTimeout(()=>{De=null,!(ce||L.isPaused())&&(L.resumePrewarming(),L.prewarmSources(Vt()))},Math.max(0,d)))}function Ce(){ce||(ze+=1,$e=!1,Oe=!L.isPaused(),ce=!0,K=0,R(),L.pause(),Pe())}async function Ae(){if(!ce)return;const d=++ze;ce=!1,K=0,bt(),await L.waitForSeekSettled(Mc),d===ze&&(Kt({force:!0}),O=L.getCurrentTimeSeconds(),st(O),Oe&&($e=!0,Jt(L)),ee(),Pe({forceAudioSync:!1}))}L.onPlayStateChange(d=>{if(Q.setPlaying(!d),d?(Je(),R()):(Le(),ee(0)),!d&&$e){$e=!1;return}Pe()}),L.onTimeUpdate(d=>{if(O=d*L.getDurationSeconds(),ce){const w=performance.now();if(w-K<Nc)return;K=w}st(O),!ce&&Kt()});const He=document.createElement("div");He.className="overlay-layer",n.appendChild(He);const wt=ha();wt.infoButton.classList.add("is-hidden"),wt.infoButton.hidden=!0,n.appendChild(wt.infoButton),n.appendChild(wt.infoModal);const un=mc(He,{onClose:Hs,onSelectRun(d){Ta(d)}}),Se=ol(He,{onReplay:Ra,onParameters:()=>jt("parameters"),onGallery:()=>void Dn(!0),onHome:Wn,showHome:!t.lockedScaleId});L.onEnded(()=>{u=!0,f+=1,b!=null&&b.runId&&_c(l.id,b.runId);const d=L.captureFrame();Se.update(l,xe(),L.getDurationSeconds(),S,d,f),Se.show(),Pe()});async function Dn(d=!1,w=l,M=!1){const $=++h,X=w;p=d,m=M,g=X,un.isVisible()||(y=!L.isPaused()),L.pause(),d&&Se.hide();const ue=await i.listRuns(X.id);if($!==h)return;const _e=lc(X,ue),kt=new Set(wc(X.id));un.update(X,_e,kt),un.show()}function Hs(){h+=1,un.hide(),p&&u&&Se.show(),m&&ot.show(),y&&Jt(L),p=!1,m=!1,y=!1}async function Ta(d){const w=g,M=await i.getRunById(w.id,d);if(!M){Xe("Gallery run is no longer available",{simulationId:w.id,runId:d});return}Kn(w);const $={...xe()};for(const X of w.parameters){const ue=M.parameters[X.id];Number.isFinite(ue)&&($[X.id]=ue)}se[w.id]=$,ke.setSimulation(w,$),p=!1,m=!1,y=!1,ot.hide(),Hs(),Se.hide(),await Gs(M)}const Hn=Ko(He,s,d=>{Kn(d),jt("parameters")}),ot=bc(He,s,d=>{ot.hide(),Dn(!1,d,!0)},()=>ot.hide()),ke=Sl(He,{simClass:l,values:xe(),theme:c,advancedSettings:t,availableScales:Lt,onValuesChange:Oa,onThemeChange:Gn,onRun:()=>{Ee("Parameters submitted — starting run",{simClassId:l.id}),Gs().catch(d=>{Xe("Run failed to start",{simClassId:l.id,error:d instanceof Error?d.message:String(d)})})},onResetGalaxyChecklist:()=>{Se.resetGalaxyChecklist()},onApplySettings:xa,onClose:Pa,initialView:"parameters"});ke.setBackVisible(!t.lockedScaleId);const jn=kl(He);Q.setPosition(0),st(),Se.hide();const lt=new WeakMap,je=d=>{const w=lt.get(d);w&&(clearTimeout(w),lt.delete(d)),d.classList.remove("side-collapsed")},Dt=d=>{const w=lt.get(d);w&&clearTimeout(w),lt.set(d,setTimeout(()=>{d.classList.add("side-collapsed"),lt.delete(d)},Tc))},dn=d=>{const w=lt.get(d);w&&(clearTimeout(w),lt.delete(d)),d.classList.add("side-collapsed")},qn=(d,w)=>{const M=w.isCollapsible??(()=>!0);d.addEventListener("mouseenter",()=>je(d)),d.addEventListener("mouseleave",()=>{if(!M()){je(d);return}Dt(d)}),d.addEventListener("focusin",()=>je(d)),d.addEventListener("focusout",$=>{if(!d.contains($.relatedTarget)){if(!M()){je(d);return}Dt(d)}}),d.addEventListener("click",()=>{if(!M()){je(d);return}if(d.classList.contains("side-collapsed")){je(d),Dt(d);return}w.toggleOnClick?dn(d):Dt(d)}),M()?dn(d):je(d)};function Ma(){return o.matches}qn(ge,{toggleOnClick:!0,isCollapsible:()=>n.dataset.mode==="display"}),qn(ie,{toggleOnClick:!0}),qn(W,{toggleOnClick:!1,isCollapsible:()=>!1});let Ht=0,_t=null,fn=0;const js=()=>{_t!==null&&(cancelAnimationFrame(_t),_t=null)},qs=()=>{if(_t!==null)return;fn=L.getPlaybackFraction();const d=()=>{if(Ht===0){js();return}const M=12*(1/60)/Math.max(L.getDurationSeconds(),1);fn=Math.max(0,Math.min(1,fn+Ht*M)),L.seekToFraction(fn),_t=requestAnimationFrame(d)};_t=requestAnimationFrame(d)};document.addEventListener("keydown",d=>{if(n.dataset.mode==="display"&&!(d.target instanceof HTMLInputElement||d.target instanceof HTMLTextAreaElement))switch(d.key){case"Escape":d.preventDefault(),C.classList.contains("is-visible")?C.classList.remove("is-visible"):Wn();break;case" ":d.preventDefault(),Ks();break;case"ArrowLeft":d.preventDefault(),je(W),Ht=-1,qs();break;case"ArrowRight":d.preventDefault(),je(W),Ht=1,qs();break;case"ArrowUp":case"ArrowDown":{if(d.preventDefault(),je(ie),Dt(ie),!(b!=null&&b.views)||Object.keys(b.views).length<=1)break;const w=l.views.filter(ue=>{var _e;return((_e=b==null?void 0:b.views)==null?void 0:_e[ue.id])!==void 0});if(w.length<=1)break;const M=b.viewId??St(l,b),$=w.findIndex(ue=>ue.id===M),X=d.key==="ArrowUp"?($-1+w.length)%w.length:($+1)%w.length;Ws(w[X].id);break}}}),document.addEventListener("keyup",d=>{(d.key==="ArrowLeft"||d.key==="ArrowRight")&&(Ht=0,js())}),L.hideMedia(),L.pause(),ct(t.lockedScaleId?"config":"entry");function Kn(d){d.id===l.id&&j||(l=d,zn(),Gn(ps[d.id]),ke.setSimulation(l,xe()),Q.setPosition(0),st(),hn(),Yn())}function Oa(d){se[l.id]={...d},Ee("Parameter values updated",{simClassId:l.id,values:se[l.id]}),st()}function Gn(d){c=d,ss(d),ke.setTheme(d)}function jt(d){d==="parameters"&&(L.hideMedia(),L.pause(),L.clearSource(),ke.setSimulation(l,xe())),ke.setView(d),ct("config")}function xa(d){if(er(d),j){Se.hide(),ct("display");return}ke.setSimulation(l,xe()),ke.setView("parameters")}function Pa(){if(Se.hide(),!j&&t.lockedScaleId){ke.setSimulation(l,xe()),ke.setView("parameters");return}ct(j?"display":"entry")}function Wn(){t.lockedScaleId||(Ee("Returning to home screen",{simClassId:l.id}),zn(),j=!1,L.hideMedia(),ct("entry"))}function Ra(){u=!1,Se.hide(),L.getPlaybackFraction()>=.999&&(L.resetPlayback(),Kt({force:!0})),Jt(L),Pe()}function $a(){u=!0,f+=1,L.pause();const d=S?L.captureFrame():null;Se.update(l,xe(),L.getDurationSeconds(),S,d,f),Se.show(),Pe()}function Ks(){L.isPaused()?Jt(L):L.pause()}function Fa(){k=!k,Pe()}function Ba(d){L.setPlaybackRate(d),F.playbackRate=d,Nl(d),Q.setSpeed(d)}async function Gs(d){const w=xe(),M=a.start();D=M,Ee("Run requested",{simClassId:l.id,values:w,manifestSource:i.getSource()});const $=d??await i.findNearestVideo(l.id,l.parameters,w);if(!a.isCurrent(M))return;zn({preserveRunRequest:!0}),b=$;const X=St(l,$),ue=Ao(i.getSource());nc({simulationId:l.id,parameters:w,manifestSource:i.getSource(),matchedRunId:$.runId,assetHostMode:ue.mode,assetHostBase:ue.base});const _e=Wa($,X)??$.url,kt=Object.entries($.views??{}).filter(([qe])=>qe!==X).map(([,qe])=>qe);x=$.liveDataUrl,Ys($.liveDataUrl,M),Ka($.summaryUrl,M),za($.summaryUrl,M,$.audioUrl),L.setMuted(!0),hn(X),qt(),ct("initializing");const Gt=Ua(_e);L.resumePrewarming(),L.prewarmSources(kt);const mn=(async()=>{const qe=await Gt;a.isCurrent(M)&&(Ee(`Prepared active video source: ${qe.ownedObjectUrl?"FULL-FETCH":"PROGRESSIVE"}`,{selectedViewUrl:_e,waitsForBuffer:qe.shouldWaitForBuffer}),L.setSource(qe.src,{ownedObjectUrl:qe.ownedObjectUrl}),L.pause(),await L.waitForLoadedData(Ec),a.isCurrent(M)&&qe.shouldWaitForBuffer&&await L.waitForBufferedAhead(Sc,kc))})();await new Promise(qe=>{jn.show(xl(l),qe,mn,{minTerminalTimeMs:Qa()})}),a.isCurrent(M)&&(j=!0,L.showMedia(),Jt(L),ct("display"),Pe())}async function Ua(d){const w=Ge(d),M=await Va(d);if(M!==null&&M>0&&M<=Ei){Ee("Downloading active video behind loading overlay",{videoUrl:w,contentLength:M});try{const $=await at(d);if(!$.ok)throw new Error(`Failed to download active video: ${w}`);const X=await $.blob();return Ee(`Active video full fetch complete: ${X.size} bytes`,{videoUrl:Ge(d),blobType:X.type}),{src:URL.createObjectURL(X),ownedObjectUrl:!0,shouldWaitForBuffer:!1}}catch($){Xe(`Full-fetch FAILED; falling back to progressive: ${$ instanceof Error?$.message:String($)}`,{videoUrl:d})}}return M!==null?Ee("Active video exceeds full-fetch threshold; using progressive load",{videoUrl:d,contentLength:M,fullFetchMaxBytes:Ei}):Ee("Could not determine active video size; using progressive load",{videoUrl:d}),Ee("Using progressive active video load",{videoUrl:d}),{src:Ge(d),ownedObjectUrl:!1,shouldWaitForBuffer:!0}}async function Va(d){try{const w=await at(d,{headers:{Range:"bytes=0-0"}});Ee("Probed active video size with range request",{videoUrl:d,ok:w.ok,status:w.status,contentLength:w.headers.get("Content-Length"),contentRange:w.headers.get("Content-Range")});const M=Ha(w.headers.get("Content-Length"));if(M!==null)return M;const $=Da(w.headers.get("Content-Range"));return $!==null?$:null}catch(w){return Xe("Could not probe active video size",{videoUrl:d,error:w instanceof Error?w.message:String(w)}),null}}function Da(d){if(!d)return null;const w=d.match(/bytes\s+\d+-\d+\/(\d+)/i);if(!w)return null;const M=Number(w[1]);return Number.isFinite(M)&&M>0?M:null}function Ha(d){if(!d)return null;const w=Number(d);return Number.isFinite(w)?w:null}function ct(d){if(n.dataset.mode=d,le.setGalleryPlural(d==="entry"),ot.hide(),d==="entry"?document.documentElement.setAttribute("data-theme","glass"):d==="display"&&ss(c),ut(J,d==="display"||d==="config"),ut(oe,d==="display"||d==="entry"),ut(ge,d==="entry"||d==="config"||d==="display"),ut(wt.infoButton,d==="config"&&!!t.lockedScaleId),(d!=="config"||!t.lockedScaleId)&&wt.close(),d!=="display"?je(ge):dn(ge),d==="entry"&&!t.lockedScaleId?Hn.show():Hn.hide(),d==="config"?(jn.hide(),ke.setSimulation(l,xe()),ke.show()):ke.hide(),d!=="display")Se.hide(),de.hide(),P.classList.add("is-hidden"),P.innerHTML="";else if(u){const M=L.captureFrame();Se.update(l,xe(),L.getDurationSeconds(),S,M,f),Se.show()}else hn();!j||d==="initializing"?(L.hideMedia(),d==="initializing"&&L.pause()):L.showMedia(),d!=="initializing"&&jn.hide(),Yn(),Pe()}function Yn(){if(n.dataset.mode==="entry"){ut(ve,!0);return}const d=n.dataset.mode==="display",w=l.id==="galaxy";ut(ve,d&&w)}function st(d=0){if(!H)return;const w=Jl(q,d,L.getDurationSeconds()),M=Ga(l,S,d,L.getDurationSeconds());fe.update(l,xe(),{...w,...M})}function hn(d){const w=l.views.filter(X=>{var ue;return((ue=b==null?void 0:b.views)==null?void 0:ue[X.id])!==void 0});if(w.length<=1){de.hide(),P.classList.add("is-hidden");return}const M=d??St(l,b),$=w.find(X=>X.id===M);de.update(w,M),$?(P.classList.remove("is-hidden"),P.innerHTML=`<span class="viewport-title">${$.label??$.id}</span>`):P.classList.add("is-hidden")}function zn(d={}){d.preserveRunRequest||(a.invalidate(),D=0),q=Zt,x=null,u=!1,S=null,b=null,O=0,ce=!1,Oe=!1,ze+=1,$e=!1,te=null,vt(),U!==null&&(cancelAnimationFrame(U),U=null),Se.hide(),de.hide(),P.classList.add("is-hidden"),P.innerHTML="",L.pause(),F.pause(),L.clearPrewarmedSources(),L.resetPlayback(),Q.setPosition(0),Xs()}function Ws(d){if(Ma()&&dn(ie),!(b!=null&&b.views)||d===St(l,b))return;const w=Ge(b.views[d]);if(!w)return;b.viewId=d;const M=!L.isPaused()&&!u,$=u?0:L.getPlaybackFraction();u=!1,Se.hide(),L.setSource(w,{seekFraction:$,autoplay:M}),L.prewarmSources(Vt()),M&&!ce?ee():R(),hn(d),qt(),Pe(),C.classList.remove("is-visible"),Yn()}function xe(){return{...se[l.id]}}function ja(d){return Object.fromEntries(d.parameters.map(w=>[w.id,qa(w)]))}function qa(d){if(d.logScale){const ue=Math.log10(d.min),_e=Math.log10(d.max);return 10**(ue+Math.random()*(_e-ue))}const w=Math.max(0,Math.round((d.max-d.min)/d.step)),M=Math.floor(Math.random()*(w+1)),$=d.min+M*d.step,X=fa(d.step);return Number($.toFixed(X))}async function Ys(d,w){if(!H){q=Zt;return}let M=Zt;try{M=await zl(d)}catch($){Xe("Failed to load live stats",{url:d,error:$ instanceof Error?$.message:String($)})}a.isCurrent(w)&&(q=M,st())}async function Ka(d,w){const M=await $l(d);a.isCurrent(w)&&(S=M,st(O))}function Ga(d,w,M,$){if(!w||!Number.isFinite($)||$<=0)return{};const X=Math.max(0,Math.min(1,M/$)),ue={};for(const _e of d.metadata.liveStats){if(!_e.live||!_e.fromVideo||!_e.scaleWithTime)continue;const kt=_e.videoKey??_e.id,Gt=w[kt];if(typeof Gt!="number"||!Number.isFinite(Gt))continue;const mn=Gt*X;ue[_e.id]=_e.integer?String(Math.floor(mn)):String(mn)}return ue}function ut(d,w){d.hidden=!w,d.classList.toggle("is-hidden",!w)}function St(d,w){return w!=null&&w.views?w.viewId??Object.keys(w.views)[0]:w==null?void 0:w.viewId}function Wa(d,w){return!w||!d.views?null:d.views[w]??null}function zs(){const d=St(l,b);return d?l.views.some(w=>w.id===d&&w.audio):!1}function Ya(d,w){return w||d.replace(/run_summary\.yaml($|\?)/,"audio_track.wav$1")}async function za(d,w,M){const $=Ya(d,M),X=Ge($);if(T.has(X)){Js(X);return}const ue=++I,_e=await Ja($);if(!(!a.isCurrent(w)||ue!==I)){if(!_e){Xs();return}T.add(X),Js(X)}}function Js(d){_=d,E=!0,F.playbackRate=L.getPlaybackRate(),F.src!==_&&(F.pause(),F.src=_,F.load()),qt(),Pe()}async function Ja(d){try{if((await at(d,{method:"HEAD"})).ok)return!0}catch{}try{return(await at(d,{headers:{Range:"bytes=0-0"}})).ok}catch{return!1}}function Xs(){I+=1,_=null,E=!1,F.pause(),F.removeAttribute("src"),F.load(),qt()}function Xa(){k=t.audioMutedByDefault,N=t.defaultAudioVolume,F.muted=k,F.volume=N,Q.setMuted(k)}function qt(){Q.setAudioVisible(zs()&&E&&!!_),Q.setMuted(k)}function Kt(d={}){if(!E||!Number.isFinite(F.duration)||F.duration<=0)return;const w=d.force??!1,M=Math.max(0,Math.min(F.duration,L.getCurrentTimeSeconds())),$=Math.abs(F.currentTime-M);if(!w&&$<=(d.driftThresholdSeconds??Oc))return;const X=performance.now();!w&&X-ye<xc||(F.currentTime=M,ye=X)}function Pe(d={}){const w=zs()&&E&&!!_;if(qt(),F.muted=k,F.volume=N,F.playbackRate=L.getPlaybackRate(),!w){F.pause();return}if(Kt({force:d.forceAudioSync??F.paused}),n.dataset.mode!=="display"||L.isPaused()||u||ce){F.pause();return}F.play().catch(()=>{k=!0,F.muted=!0,Q.setMuted(!0)})}function Qs(d){const w=new Set(_l(d,e));return Lt.filter(M=>w.has(M.id))}function Zs(d){return d?Lt.find(w=>w.id===d)??null:null}function Qa(){return i.getSource()!=="local"?ks.MIN_TERMINAL_TIME_MS:Za(ks.MIN_TERMINAL_TIME_MS,Ic)}function Za(d,w){const M=Math.ceil(Math.min(d,w)),$=Math.floor(Math.max(d,w));return Math.floor(Math.random()*($-M+1))+M}function er(d){const w=l.id,M=t.manifestSource;t=vl(d,e),wi(t.verboseLogging),s=Qs(t),i.setSource(t.manifestSource),t.manifestSource==="online"&&i.preloadActiveManifest(),le.setHomeVisible(!t.lockedScaleId),le.setFullscreenVisible(!t.lockFullscreen),Se.setHomeVisible(!t.lockedScaleId),Hn.setSimulationClasses(s),ot.setSimulationClasses(s),ke.setAdvancedSettings(t),ke.setBackVisible(!t.lockedScaleId),Ee("Advanced settings updated",t),Xa(),Pe(),M!==t.manifestSource&&(b=null);const $=Zs(t.lockedScaleId);$&&(Kn($),$.id!==w&&(j=!1,L.hideMedia(),ke.setView("parameters")),j||(Gn(ps[$.id]),ke.setSimulation(l,xe())))}}function Rc(){const n=document.getElementById("app");if(!n)throw new Error("App mount element not found.");Pc(n)}Rc();
//# sourceMappingURL=main-rLCew2M7.js.map
