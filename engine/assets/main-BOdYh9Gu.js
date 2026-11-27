(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function t(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(i){if(i.ep)return;i.ep=!0;const a=t(i);fetch(i.href,a)}})();const Ns=Symbol.for("yaml.alias"),gs=Symbol.for("yaml.document"),rt=Symbol.for("yaml.map"),Ii=Symbol.for("yaml.pair"),Ze=Symbol.for("yaml.scalar"),$t=Symbol.for("yaml.seq"),Ve=Symbol.for("yaml.node.type"),gt=n=>!!n&&typeof n=="object"&&n[Ve]===Ns,Mn=n=>!!n&&typeof n=="object"&&n[Ve]===gs,rn=n=>!!n&&typeof n=="object"&&n[Ve]===rt,pe=n=>!!n&&typeof n=="object"&&n[Ve]===Ii,ae=n=>!!n&&typeof n=="object"&&n[Ve]===Ze,on=n=>!!n&&typeof n=="object"&&n[Ve]===$t;function he(n){if(n&&typeof n=="object")switch(n[Ve]){case rt:case $t:return!0}return!1}function me(n){if(n&&typeof n=="object")switch(n[Ve]){case Ns:case rt:case Ze:case $t:return!0}return!1}const Li=n=>(ae(n)||he(n))&&!!n.anchor,dt=Symbol("break visit"),tr=Symbol("skip children"),en=Symbol("remove node");function Ft(n,e){const t=nr(e);Mn(n)?At(null,n.contents,t,Object.freeze([n]))===en&&(n.contents=null):At(null,n,t,Object.freeze([]))}Ft.BREAK=dt;Ft.SKIP=tr;Ft.REMOVE=en;function At(n,e,t,s){const i=sr(n,e,t,s);if(me(i)||pe(i))return ir(n,s,i),At(n,i,t,s);if(typeof i!="symbol"){if(he(e)){s=Object.freeze(s.concat(e));for(let a=0;a<e.items.length;++a){const r=At(a,e.items[a],t,s);if(typeof r=="number")a=r-1;else{if(r===dt)return dt;r===en&&(e.items.splice(a,1),a-=1)}}}else if(pe(e)){s=Object.freeze(s.concat(e));const a=At("key",e.key,t,s);if(a===dt)return dt;a===en&&(e.key=null);const r=At("value",e.value,t,s);if(r===dt)return dt;r===en&&(e.value=null)}}return i}function nr(n){return typeof n=="object"&&(n.Collection||n.Node||n.Value)?Object.assign({Alias:n.Node,Map:n.Node,Scalar:n.Node,Seq:n.Node},n.Value&&{Map:n.Value,Scalar:n.Value,Seq:n.Value},n.Collection&&{Map:n.Collection,Seq:n.Collection},n):n}function sr(n,e,t,s){var i,a,r,o,l;if(typeof t=="function")return t(n,e,s);if(rn(e))return(i=t.Map)==null?void 0:i.call(t,n,e,s);if(on(e))return(a=t.Seq)==null?void 0:a.call(t,n,e,s);if(pe(e))return(r=t.Pair)==null?void 0:r.call(t,n,e,s);if(ae(e))return(o=t.Scalar)==null?void 0:o.call(t,n,e,s);if(gt(e))return(l=t.Alias)==null?void 0:l.call(t,n,e,s)}function ir(n,e,t){const s=e[e.length-1];if(he(s))s.items[n]=t;else if(pe(s))n==="key"?s.key=t:s.value=t;else if(Mn(s))s.contents=t;else{const i=gt(s)?"alias":"scalar";throw new Error(`Cannot replace node with ${i} parent`)}}const ar={"!":"%21",",":"%2C","[":"%5B","]":"%5D","{":"%7B","}":"%7D"},rr=n=>n.replace(/[!,[\]{}]/g,e=>ar[e]);class Me{constructor(e,t){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},Me.defaultYaml,e),this.tags=Object.assign({},Me.defaultTags,t)}clone(){const e=new Me(this.yaml,this.tags);return e.docStart=this.docStart,e}atDocument(){const e=new Me(this.yaml,this.tags);switch(this.yaml.version){case"1.1":this.atNextDocument=!0;break;case"1.2":this.atNextDocument=!1,this.yaml={explicit:Me.defaultYaml.explicit,version:"1.2"},this.tags=Object.assign({},Me.defaultTags);break}return e}add(e,t){this.atNextDocument&&(this.yaml={explicit:Me.defaultYaml.explicit,version:"1.1"},this.tags=Object.assign({},Me.defaultTags),this.atNextDocument=!1);const s=e.trim().split(/[ \t]+/),i=s.shift();switch(i){case"%TAG":{if(s.length!==2&&(t(0,"%TAG directive should contain exactly two parts"),s.length<2))return!1;const[a,r]=s;return this.tags[a]=r,!0}case"%YAML":{if(this.yaml.explicit=!0,s.length!==1)return t(0,"%YAML directive should contain exactly one part"),!1;const[a]=s;if(a==="1.1"||a==="1.2")return this.yaml.version=a,!0;{const r=/^\d+\.\d+$/.test(a);return t(6,`Unsupported YAML version ${a}`,r),!1}}default:return t(0,`Unknown directive ${i}`,!0),!1}}tagName(e,t){if(e==="!")return"!";if(e[0]!=="!")return t(`Not a valid tag: ${e}`),null;if(e[1]==="<"){const r=e.slice(2,-1);return r==="!"||r==="!!"?(t(`Verbatim tags aren't resolved, so ${e} is invalid.`),null):(e[e.length-1]!==">"&&t("Verbatim tags must end with a >"),r)}const[,s,i]=e.match(/^(.*!)([^!]*)$/s);i||t(`The ${e} tag has no suffix`);const a=this.tags[s];if(a)try{return a+decodeURIComponent(i)}catch(r){return t(String(r)),null}return s==="!"?e:(t(`Could not resolve tag: ${e}`),null)}tagString(e){for(const[t,s]of Object.entries(this.tags))if(e.startsWith(s))return t+rr(e.substring(s.length));return e[0]==="!"?e:`!<${e}>`}toString(e){const t=this.yaml.explicit?[`%YAML ${this.yaml.version||"1.2"}`]:[],s=Object.entries(this.tags);let i;if(e&&s.length>0&&me(e.contents)){const a={};Ft(e.contents,(r,o)=>{me(o)&&o.tag&&(a[o.tag]=!0)}),i=Object.keys(a)}else i=[];for(const[a,r]of s)a==="!!"&&r==="tag:yaml.org,2002:"||(!e||i.some(o=>o.startsWith(r)))&&t.push(`%TAG ${a} ${r}`);return t.join(`
`)}}Me.defaultYaml={explicit:!1,version:"1.2"};Me.defaultTags={"!!":"tag:yaml.org,2002:"};function Ni(n){if(/[\x00-\x19\s,[\]{}]/.test(n)){const t=`Anchor must not contain whitespace or control characters: ${JSON.stringify(n)}`;throw new Error(t)}return!0}function Ci(n){const e=new Set;return Ft(n,{Value(t,s){s.anchor&&e.add(s.anchor)}}),e}function Ai(n,e){for(let t=1;;++t){const s=`${n}${t}`;if(!e.has(s))return s}}function or(n,e){const t=[],s=new Map;let i=null;return{onAnchor:a=>{t.push(a),i??(i=Ci(n));const r=Ai(e,i);return i.add(r),r},setAnchors:()=>{for(const a of t){const r=s.get(a);if(typeof r=="object"&&r.anchor&&(ae(r.node)||he(r.node)))r.node.anchor=r.anchor;else{const o=new Error("Failed to resolve repeated object (this should not happen)");throw o.source=a,o}}},sourceObjects:s}}function Tt(n,e,t,s){if(s&&typeof s=="object")if(Array.isArray(s))for(let i=0,a=s.length;i<a;++i){const r=s[i],o=Tt(n,s,String(i),r);o===void 0?delete s[i]:o!==r&&(s[i]=o)}else if(s instanceof Map)for(const i of Array.from(s.keys())){const a=s.get(i),r=Tt(n,s,i,a);r===void 0?s.delete(i):r!==a&&s.set(i,r)}else if(s instanceof Set)for(const i of Array.from(s)){const a=Tt(n,s,i,i);a===void 0?s.delete(i):a!==i&&(s.delete(i),s.add(a))}else for(const[i,a]of Object.entries(s)){const r=Tt(n,s,i,a);r===void 0?delete s[i]:r!==a&&(s[i]=r)}return n.call(e,t,s)}function Ue(n,e,t){if(Array.isArray(n))return n.map((s,i)=>Ue(s,String(i),t));if(n&&typeof n.toJSON=="function"){if(!t||!Li(n))return n.toJSON(e,t);const s={aliasCount:0,count:1,res:void 0};t.anchors.set(n,s),t.onCreate=a=>{s.res=a,delete t.onCreate};const i=n.toJSON(e,t);return t.onCreate&&t.onCreate(i),i}return typeof n=="bigint"&&!(t!=null&&t.keep)?Number(n):n}class Cs{constructor(e){Object.defineProperty(this,Ve,{value:e})}clone(){const e=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(e.range=this.range.slice()),e}toJS(e,{mapAsMap:t,maxAliasCount:s,onAnchor:i,reviver:a}={}){if(!Mn(e))throw new TypeError("A document argument is required");const r={anchors:new Map,doc:e,keep:!0,mapAsMap:t===!0,mapKeyWarned:!1,maxAliasCount:typeof s=="number"?s:100},o=Ue(this,"",r);if(typeof i=="function")for(const{count:l,res:c}of r.anchors.values())i(c,l);return typeof a=="function"?Tt(a,{"":o},"",o):o}}class As extends Cs{constructor(e){super(Ns),this.source=e,Object.defineProperty(this,"tag",{set(){throw new Error("Alias nodes cannot have tags")}})}resolve(e,t){let s;t!=null&&t.aliasResolveCache?s=t.aliasResolveCache:(s=[],Ft(e,{Node:(a,r)=>{(gt(r)||Li(r))&&s.push(r)}}),t&&(t.aliasResolveCache=s));let i;for(const a of s){if(a===this)break;a.anchor===this.source&&(i=a)}return i}toJSON(e,t){if(!t)return{source:this.source};const{anchors:s,doc:i,maxAliasCount:a}=t,r=this.resolve(i,t);if(!r){const l=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new ReferenceError(l)}let o=s.get(r);if(o||(Ue(r,null,t),o=s.get(r)),(o==null?void 0:o.res)===void 0){const l="This should not happen: Alias anchor was not resolved?";throw new ReferenceError(l)}if(a>=0&&(o.count+=1,o.aliasCount===0&&(o.aliasCount=kn(i,r,s)),o.count*o.aliasCount>a)){const l="Excessive alias count indicates a resource exhaustion attack";throw new ReferenceError(l)}return o.res}toString(e,t,s){const i=`*${this.source}`;if(e){if(Ni(this.source),e.options.verifyAliasOrder&&!e.anchors.has(this.source)){const a=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new Error(a)}if(e.implicitKey)return`${i} `}return i}}function kn(n,e,t){if(gt(e)){const s=e.resolve(n),i=t&&s&&t.get(s);return i?i.count*i.aliasCount:0}else if(he(e)){let s=0;for(const i of e.items){const a=kn(n,i,t);a>s&&(s=a)}return s}else if(pe(e)){const s=kn(n,e.key,t),i=kn(n,e.value,t);return Math.max(s,i)}return 1}const Ti=n=>!n||typeof n!="function"&&typeof n!="object";class H extends Cs{constructor(e){super(Ze),this.value=e}toJSON(e,t){return t!=null&&t.keep?this.value:Ue(this.value,e,t)}toString(){return String(this.value)}}H.BLOCK_FOLDED="BLOCK_FOLDED";H.BLOCK_LITERAL="BLOCK_LITERAL";H.PLAIN="PLAIN";H.QUOTE_DOUBLE="QUOTE_DOUBLE";H.QUOTE_SINGLE="QUOTE_SINGLE";const lr="tag:yaml.org,2002:";function cr(n,e,t){if(e){const s=t.filter(a=>a.tag===e),i=s.find(a=>!a.format)??s[0];if(!i)throw new Error(`Tag ${e} not found`);return i}return t.find(s=>{var i;return((i=s.identify)==null?void 0:i.call(s,n))&&!s.format})}function nn(n,e,t){var d,h,g;if(Mn(n)&&(n=n.contents),me(n))return n;if(pe(n)){const y=(h=(d=t.schema[rt]).createNode)==null?void 0:h.call(d,t.schema,null,t);return y.items.push(n),y}(n instanceof String||n instanceof Number||n instanceof Boolean||typeof BigInt<"u"&&n instanceof BigInt)&&(n=n.valueOf());const{aliasDuplicateObjects:s,onAnchor:i,onTagObj:a,schema:r,sourceObjects:o}=t;let l;if(s&&n&&typeof n=="object"){if(l=o.get(n),l)return l.anchor??(l.anchor=i(n)),new As(l.anchor);l={anchor:null,node:null},o.set(n,l)}e!=null&&e.startsWith("!!")&&(e=lr+e.slice(2));let c=cr(n,e,r.tags);if(!c){if(n&&typeof n.toJSON=="function"&&(n=n.toJSON()),!n||typeof n!="object"){const y=new H(n);return l&&(l.node=y),y}c=n instanceof Map?r[rt]:Symbol.iterator in Object(n)?r[$t]:r[rt]}a&&(a(c),delete t.onTagObj);const u=c!=null&&c.createNode?c.createNode(t.schema,n,t):typeof((g=c==null?void 0:c.nodeClass)==null?void 0:g.from)=="function"?c.nodeClass.from(t.schema,n,t):new H(n);return e?u.tag=e:c.default||(u.tag=c.tag),l&&(l.node=u),u}function Ln(n,e,t){let s=t;for(let i=e.length-1;i>=0;--i){const a=e[i];if(typeof a=="number"&&Number.isInteger(a)&&a>=0){const r=[];r[a]=s,s=r}else s=new Map([[a,s]])}return nn(s,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw new Error("This should not happen, please report a bug.")},schema:n,sourceObjects:new Map})}const Xt=n=>n==null||typeof n=="object"&&!!n[Symbol.iterator]().next().done;class Mi extends Cs{constructor(e,t){super(e),Object.defineProperty(this,"schema",{value:t,configurable:!0,enumerable:!1,writable:!0})}clone(e){const t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return e&&(t.schema=e),t.items=t.items.map(s=>me(s)||pe(s)?s.clone(e):s),this.range&&(t.range=this.range.slice()),t}addIn(e,t){if(Xt(e))this.add(t);else{const[s,...i]=e,a=this.get(s,!0);if(he(a))a.addIn(i,t);else if(a===void 0&&this.schema)this.set(s,Ln(this.schema,i,t));else throw new Error(`Expected YAML collection at ${s}. Remaining path: ${i}`)}}deleteIn(e){const[t,...s]=e;if(s.length===0)return this.delete(t);const i=this.get(t,!0);if(he(i))return i.deleteIn(s);throw new Error(`Expected YAML collection at ${t}. Remaining path: ${s}`)}getIn(e,t){const[s,...i]=e,a=this.get(s,!0);return i.length===0?!t&&ae(a)?a.value:a:he(a)?a.getIn(i,t):void 0}hasAllNullValues(e){return this.items.every(t=>{if(!pe(t))return!1;const s=t.value;return s==null||e&&ae(s)&&s.value==null&&!s.commentBefore&&!s.comment&&!s.tag})}hasIn(e){const[t,...s]=e;if(s.length===0)return this.has(t);const i=this.get(t,!0);return he(i)?i.hasIn(s):!1}setIn(e,t){const[s,...i]=e;if(i.length===0)this.set(s,t);else{const a=this.get(s,!0);if(he(a))a.setIn(i,t);else if(a===void 0&&this.schema)this.set(s,Ln(this.schema,i,t));else throw new Error(`Expected YAML collection at ${s}. Remaining path: ${i}`)}}}const ur=n=>n.replace(/^(?!$)(?: $)?/gm,"#");function et(n,e){return/^\n+$/.test(n)?n.substring(1):e?n.replace(/^(?! *$)/gm,e):n}const ft=(n,e,t)=>n.endsWith(`
`)?et(t,e):t.includes(`
`)?`
`+et(t,e):(n.endsWith(" ")?"":" ")+t,Oi="flow",ys="block",En="quoted";function On(n,e,t="flow",{indentAtStart:s,lineWidth:i=80,minContentWidth:a=20,onFold:r,onOverflow:o}={}){if(!i||i<0)return n;i<a&&(a=0);const l=Math.max(1+a,1+i-e.length);if(n.length<=l)return n;const c=[],u={};let d=i-e.length;typeof s=="number"&&(s>i-Math.max(2,a)?c.push(0):d=i-s);let h,g,y=!1,m=-1,p=-1,k=-1;t===ys&&(m=ei(n,m,e.length),m!==-1&&(d=m+l));for(let I;I=n[m+=1];){if(t===En&&I==="\\"){switch(p=m,n[m+1]){case"x":m+=3;break;case"u":m+=5;break;case"U":m+=9;break;default:m+=1}k=m}if(I===`
`)t===ys&&(m=ei(n,m,e.length)),d=m+e.length+l,h=void 0;else{if(I===" "&&g&&g!==" "&&g!==`
`&&g!=="	"){const _=n[m+1];_&&_!==" "&&_!==`
`&&_!=="	"&&(h=m)}if(m>=d)if(h)c.push(h),d=h+l,h=void 0;else if(t===En){for(;g===" "||g==="	";)g=I,I=n[m+=1],y=!0;const _=m>k+1?m-2:p-1;if(u[_])return n;c.push(_),u[_]=!0,d=_+l,h=void 0}else y=!0}g=I}if(y&&o&&o(),c.length===0)return n;r&&r();let v=n.slice(0,c[0]);for(let I=0;I<c.length;++I){const _=c[I],N=c[I+1]||n.length;_===0?v=`
${e}${n.slice(0,N)}`:(t===En&&u[_]&&(v+=`${n[_]}\\`),v+=`
${e}${n.slice(_+1,N)}`)}return v}function ei(n,e,t){let s=e,i=e+1,a=n[i];for(;a===" "||a==="	";)if(e<i+t)a=n[++e];else{do a=n[++e];while(a&&a!==`
`);s=e,i=e+1,a=n[i]}return s}const xn=(n,e)=>({indentAtStart:e?n.indent.length:n.indentAtStart,lineWidth:n.options.lineWidth,minContentWidth:n.options.minContentWidth}),Pn=n=>/^(%|---|\.\.\.)/m.test(n);function dr(n,e,t){if(!e||e<0)return!1;const s=e-t,i=n.length;if(i<=s)return!1;for(let a=0,r=0;a<i;++a)if(n[a]===`
`){if(a-r>s)return!0;if(r=a+1,i-r<=s)return!1}return!0}function tn(n,e){const t=JSON.stringify(n);if(e.options.doubleQuotedAsJSON)return t;const{implicitKey:s}=e,i=e.options.doubleQuotedMinMultiLineLength,a=e.indent||(Pn(n)?"  ":"");let r="",o=0;for(let l=0,c=t[l];c;c=t[++l])if(c===" "&&t[l+1]==="\\"&&t[l+2]==="n"&&(r+=t.slice(o,l)+"\\ ",l+=1,o=l,c="\\"),c==="\\")switch(t[l+1]){case"u":{r+=t.slice(o,l);const u=t.substr(l+2,4);switch(u){case"0000":r+="\\0";break;case"0007":r+="\\a";break;case"000b":r+="\\v";break;case"001b":r+="\\e";break;case"0085":r+="\\N";break;case"00a0":r+="\\_";break;case"2028":r+="\\L";break;case"2029":r+="\\P";break;default:u.substr(0,2)==="00"?r+="\\x"+u.substr(2):r+=t.substr(l,6)}l+=5,o=l+1}break;case"n":if(s||t[l+2]==='"'||t.length<i)l+=1;else{for(r+=t.slice(o,l)+`

`;t[l+2]==="\\"&&t[l+3]==="n"&&t[l+4]!=='"';)r+=`
`,l+=2;r+=a,t[l+2]===" "&&(r+="\\"),l+=1,o=l+1}break;default:l+=1}return r=o?r+t.slice(o):t,s?r:On(r,a,En,xn(e,!1))}function bs(n,e){if(e.options.singleQuote===!1||e.implicitKey&&n.includes(`
`)||/[ \t]\n|\n[ \t]/.test(n))return tn(n,e);const t=e.indent||(Pn(n)?"  ":""),s="'"+n.replace(/'/g,"''").replace(/\n+/g,`$&
${t}`)+"'";return e.implicitKey?s:On(s,t,Oi,xn(e,!1))}function Mt(n,e){const{singleQuote:t}=e.options;let s;if(t===!1)s=tn;else{const i=n.includes('"'),a=n.includes("'");i&&!a?s=bs:a&&!i?s=tn:s=t?bs:tn}return s(n,e)}let vs;try{vs=new RegExp(`(^|(?<!
))
+(?!
|$)`,"g")}catch{vs=/\n+(?!\n|$)/g}function In({comment:n,type:e,value:t},s,i,a){const{blockQuote:r,commentString:o,lineWidth:l}=s.options;if(!r||/\n[\t ]+$/.test(t))return Mt(t,s);const c=s.indent||(s.forceBlockIndent||Pn(t)?"  ":""),u=r==="literal"?!0:r==="folded"||e===H.BLOCK_FOLDED?!1:e===H.BLOCK_LITERAL?!0:!dr(t,l,c.length);if(!t)return u?`|
`:`>
`;let d,h;for(h=t.length;h>0;--h){const N=t[h-1];if(N!==`
`&&N!=="	"&&N!==" ")break}let g=t.substring(h);const y=g.indexOf(`
`);y===-1?d="-":t===g||y!==g.length-1?(d="+",a&&a()):d="",g&&(t=t.slice(0,-g.length),g[g.length-1]===`
`&&(g=g.slice(0,-1)),g=g.replace(vs,`$&${c}`));let m=!1,p,k=-1;for(p=0;p<t.length;++p){const N=t[p];if(N===" ")m=!0;else if(N===`
`)k=p;else break}let v=t.substring(0,k<p?k+1:p);v&&(t=t.substring(v.length),v=v.replace(/\n+/g,`$&${c}`));let _=(m?c?"2":"1":"")+d;if(n&&(_+=" "+o(n.replace(/ ?[\r\n]+/g," ")),i&&i()),!u){const N=t.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,"$1$2").replace(/\n+/g,`$&${c}`);let L=!1;const A=xn(s,!0);r!=="folded"&&e!==H.BLOCK_FOLDED&&(A.onOverflow=()=>{L=!0});const b=On(`${v}${N}${g}`,c,ys,A);if(!L)return`>${_}
${c}${b}`}return t=t.replace(/\n+/g,`$&${c}`),`|${_}
${c}${v}${t}${g}`}function fr(n,e,t,s){const{type:i,value:a}=n,{actualString:r,implicitKey:o,indent:l,indentStep:c,inFlow:u}=e;if(o&&a.includes(`
`)||u&&/[[\]{},]/.test(a))return Mt(a,e);if(/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(a))return o||u||!a.includes(`
`)?Mt(a,e):In(n,e,t,s);if(!o&&!u&&i!==H.PLAIN&&a.includes(`
`))return In(n,e,t,s);if(Pn(a)){if(l==="")return e.forceBlockIndent=!0,In(n,e,t,s);if(o&&l===c)return Mt(a,e)}const d=a.replace(/\n+/g,`$&
${l}`);if(r){const h=m=>{var p;return m.default&&m.tag!=="tag:yaml.org,2002:str"&&((p=m.test)==null?void 0:p.test(d))},{compat:g,tags:y}=e.doc.schema;if(y.some(h)||g!=null&&g.some(h))return Mt(a,e)}return o?d:On(d,l,Oi,xn(e,!1))}function Ts(n,e,t,s){const{implicitKey:i,inFlow:a}=e,r=typeof n.value=="string"?n:Object.assign({},n,{value:String(n.value)});let{type:o}=n;o!==H.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(r.value)&&(o=H.QUOTE_DOUBLE);const l=u=>{switch(u){case H.BLOCK_FOLDED:case H.BLOCK_LITERAL:return i||a?Mt(r.value,e):In(r,e,t,s);case H.QUOTE_DOUBLE:return tn(r.value,e);case H.QUOTE_SINGLE:return bs(r.value,e);case H.PLAIN:return fr(r,e,t,s);default:return null}};let c=l(o);if(c===null){const{defaultKeyType:u,defaultStringType:d}=e.options,h=i&&u||d;if(c=l(h),c===null)throw new Error(`Unsupported default string type ${h}`)}return c}function xi(n,e){const t=Object.assign({blockQuote:!0,commentString:ur,defaultKeyType:null,defaultStringType:"PLAIN",directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:"false",flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:"null",simpleKeys:!1,singleQuote:null,trailingComma:!1,trueStr:"true",verifyAliasOrder:!0},n.schema.toStringOptions,e);let s;switch(t.collectionStyle){case"block":s=!1;break;case"flow":s=!0;break;default:s=null}return{anchors:new Set,doc:n,flowCollectionPadding:t.flowCollectionPadding?" ":"",indent:"",indentStep:typeof t.indent=="number"?" ".repeat(t.indent):"  ",inFlow:s,options:t}}function hr(n,e){var i;if(e.tag){const a=n.filter(r=>r.tag===e.tag);if(a.length>0)return a.find(r=>r.format===e.format)??a[0]}let t,s;if(ae(e)){s=e.value;let a=n.filter(r=>{var o;return(o=r.identify)==null?void 0:o.call(r,s)});if(a.length>1){const r=a.filter(o=>o.test);r.length>0&&(a=r)}t=a.find(r=>r.format===e.format)??a.find(r=>!r.format)}else s=e,t=n.find(a=>a.nodeClass&&s instanceof a.nodeClass);if(!t){const a=((i=s==null?void 0:s.constructor)==null?void 0:i.name)??(s===null?"null":typeof s);throw new Error(`Tag not resolved for ${a} value`)}return t}function mr(n,e,{anchors:t,doc:s}){if(!s.directives)return"";const i=[],a=(ae(n)||he(n))&&n.anchor;a&&Ni(a)&&(t.add(a),i.push(`&${a}`));const r=n.tag??(e.default?null:e.tag);return r&&i.push(s.directives.tagString(r)),i.join(" ")}function Pt(n,e,t,s){var l;if(pe(n))return n.toString(e,t,s);if(gt(n)){if(e.doc.directives)return n.toString(e);if((l=e.resolvedAliases)!=null&&l.has(n))throw new TypeError("Cannot stringify circular structure without alias nodes");e.resolvedAliases?e.resolvedAliases.add(n):e.resolvedAliases=new Set([n]),n=n.resolve(e.doc)}let i;const a=me(n)?n:e.doc.createNode(n,{onTagObj:c=>i=c});i??(i=hr(e.doc.schema.tags,a));const r=mr(a,i,e);r.length>0&&(e.indentAtStart=(e.indentAtStart??0)+r.length+1);const o=typeof i.stringify=="function"?i.stringify(a,e,t,s):ae(a)?Ts(a,e,t,s):a.toString(e,t,s);return r?ae(a)||o[0]==="{"||o[0]==="["?`${r} ${o}`:`${r}
${e.indent}${o}`:o}function pr({key:n,value:e},t,s,i){const{allNullValues:a,doc:r,indent:o,indentStep:l,options:{commentString:c,indentSeq:u,simpleKeys:d}}=t;let h=me(n)&&n.comment||null;if(d){if(h)throw new Error("With simple keys, key nodes cannot have comments");if(he(n)||!me(n)&&typeof n=="object"){const A="With simple keys, collection cannot be used as a key value";throw new Error(A)}}let g=!d&&(!n||h&&e==null&&!t.inFlow||he(n)||(ae(n)?n.type===H.BLOCK_FOLDED||n.type===H.BLOCK_LITERAL:typeof n=="object"));t=Object.assign({},t,{allNullValues:!1,implicitKey:!g&&(d||!a),indent:o+l});let y=!1,m=!1,p=Pt(n,t,()=>y=!0,()=>m=!0);if(!g&&!t.inFlow&&p.length>1024){if(d)throw new Error("With simple keys, single line scalar must not span more than 1024 characters");g=!0}if(t.inFlow){if(a||e==null)return y&&s&&s(),p===""?"?":g?`? ${p}`:p}else if(a&&!d||e==null&&g)return p=`? ${p}`,h&&!y?p+=ft(p,t.indent,c(h)):m&&i&&i(),p;y&&(h=null),g?(h&&(p+=ft(p,t.indent,c(h))),p=`? ${p}
${o}:`):(p=`${p}:`,h&&(p+=ft(p,t.indent,c(h))));let k,v,I;me(e)?(k=!!e.spaceBefore,v=e.commentBefore,I=e.comment):(k=!1,v=null,I=null,e&&typeof e=="object"&&(e=r.createNode(e))),t.implicitKey=!1,!g&&!h&&ae(e)&&(t.indentAtStart=p.length+1),m=!1,!u&&l.length>=2&&!t.inFlow&&!g&&on(e)&&!e.flow&&!e.tag&&!e.anchor&&(t.indent=t.indent.substring(2));let _=!1;const N=Pt(e,t,()=>_=!0,()=>m=!0);let L=" ";if(h||k||v){if(L=k?`
`:"",v){const A=c(v);L+=`
${et(A,t.indent)}`}N===""&&!t.inFlow?L===`
`&&I&&(L=`

`):L+=`
${t.indent}`}else if(!g&&he(e)){const A=N[0],b=N.indexOf(`
`),M=b!==-1,G=t.inFlow??e.flow??e.items.length===0;if(M||!G){let x=!1;if(M&&(A==="&"||A==="!")){let j=N.indexOf(" ");A==="&"&&j!==-1&&j<b&&N[j+1]==="!"&&(j=N.indexOf(" ",j+1)),(j===-1||b<j)&&(x=!0)}x||(L=`
${t.indent}`)}}else(N===""||N[0]===`
`)&&(L="");return p+=L+N,t.inFlow?_&&s&&s():I&&!_?p+=ft(p,t.indent,c(I)):m&&i&&i(),p}function Pi(n,e){(n==="debug"||n==="warn")&&console.warn(e)}const pn="<<",tt={identify:n=>n===pn||typeof n=="symbol"&&n.description===pn,default:"key",tag:"tag:yaml.org,2002:merge",test:/^<<$/,resolve:()=>Object.assign(new H(Symbol(pn)),{addToJSMap:Ri}),stringify:()=>pn},gr=(n,e)=>(tt.identify(e)||ae(e)&&(!e.type||e.type===H.PLAIN)&&tt.identify(e.value))&&(n==null?void 0:n.doc.schema.tags.some(t=>t.tag===tt.tag&&t.default));function Ri(n,e,t){if(t=n&&gt(t)?t.resolve(n.doc):t,on(t))for(const s of t.items)Xn(n,e,s);else if(Array.isArray(t))for(const s of t)Xn(n,e,s);else Xn(n,e,t)}function Xn(n,e,t){const s=n&&gt(t)?t.resolve(n.doc):t;if(!rn(s))throw new Error("Merge sources must be maps or map aliases");const i=s.toJSON(null,n,Map);for(const[a,r]of i)e instanceof Map?e.has(a)||e.set(a,r):e instanceof Set?e.add(a):Object.prototype.hasOwnProperty.call(e,a)||Object.defineProperty(e,a,{value:r,writable:!0,enumerable:!0,configurable:!0});return e}function $i(n,e,{key:t,value:s}){if(me(t)&&t.addToJSMap)t.addToJSMap(n,e,s);else if(gr(n,t))Ri(n,e,s);else{const i=Ue(t,"",n);if(e instanceof Map)e.set(i,Ue(s,i,n));else if(e instanceof Set)e.add(i);else{const a=yr(t,i,n),r=Ue(s,a,n);a in e?Object.defineProperty(e,a,{value:r,writable:!0,enumerable:!0,configurable:!0}):e[a]=r}}return e}function yr(n,e,t){if(e===null)return"";if(typeof e!="object")return String(e);if(me(n)&&(t!=null&&t.doc)){const s=xi(t.doc,{});s.anchors=new Set;for(const a of t.anchors.keys())s.anchors.add(a.anchor);s.inFlow=!0,s.inStringifyKey=!0;const i=n.toString(s);if(!t.mapKeyWarned){let a=JSON.stringify(i);a.length>40&&(a=a.substring(0,36)+'..."'),Pi(t.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${a}. Set mapAsMap: true to use object keys.`),t.mapKeyWarned=!0}return i}return JSON.stringify(e)}function Ms(n,e,t){const s=nn(n,void 0,t),i=nn(e,void 0,t);return new Oe(s,i)}class Oe{constructor(e,t=null){Object.defineProperty(this,Ve,{value:Ii}),this.key=e,this.value=t}clone(e){let{key:t,value:s}=this;return me(t)&&(t=t.clone(e)),me(s)&&(s=s.clone(e)),new Oe(t,s)}toJSON(e,t){const s=t!=null&&t.mapAsMap?new Map:{};return $i(t,s,this)}toString(e,t,s){return e!=null&&e.doc?pr(this,e,t,s):JSON.stringify(this)}}function Fi(n,e,t){return(e.inFlow??n.flow?vr:br)(n,e,t)}function br({comment:n,items:e},t,{blockItemPrefix:s,flowChars:i,itemIndent:a,onChompKeep:r,onComment:o}){const{indent:l,options:{commentString:c}}=t,u=Object.assign({},t,{indent:a,type:null});let d=!1;const h=[];for(let y=0;y<e.length;++y){const m=e[y];let p=null;if(me(m))!d&&m.spaceBefore&&h.push(""),Nn(t,h,m.commentBefore,d),m.comment&&(p=m.comment);else if(pe(m)){const v=me(m.key)?m.key:null;v&&(!d&&v.spaceBefore&&h.push(""),Nn(t,h,v.commentBefore,d))}d=!1;let k=Pt(m,u,()=>p=null,()=>d=!0);p&&(k+=ft(k,a,c(p))),d&&p&&(d=!1),h.push(s+k)}let g;if(h.length===0)g=i.start+i.end;else{g=h[0];for(let y=1;y<h.length;++y){const m=h[y];g+=m?`
${l}${m}`:`
`}}return n?(g+=`
`+et(c(n),l),o&&o()):d&&r&&r(),g}function vr({items:n},e,{flowChars:t,itemIndent:s}){const{indent:i,indentStep:a,flowCollectionPadding:r,options:{commentString:o}}=e;s+=a;const l=Object.assign({},e,{indent:s,inFlow:!0,type:null});let c=!1,u=0;const d=[];for(let y=0;y<n.length;++y){const m=n[y];let p=null;if(me(m))m.spaceBefore&&d.push(""),Nn(e,d,m.commentBefore,!1),m.comment&&(p=m.comment);else if(pe(m)){const v=me(m.key)?m.key:null;v&&(v.spaceBefore&&d.push(""),Nn(e,d,v.commentBefore,!1),v.comment&&(c=!0));const I=me(m.value)?m.value:null;I?(I.comment&&(p=I.comment),I.commentBefore&&(c=!0)):m.value==null&&(v!=null&&v.comment)&&(p=v.comment)}p&&(c=!0);let k=Pt(m,l,()=>p=null);c||(c=d.length>u||k.includes(`
`)),y<n.length-1?k+=",":e.options.trailingComma&&(e.options.lineWidth>0&&(c||(c=d.reduce((v,I)=>v+I.length+2,2)+(k.length+2)>e.options.lineWidth)),c&&(k+=",")),p&&(k+=ft(k,s,o(p))),d.push(k),u=d.length}const{start:h,end:g}=t;if(d.length===0)return h+g;if(!c){const y=d.reduce((m,p)=>m+p.length+2,2);c=e.options.lineWidth>0&&y>e.options.lineWidth}if(c){let y=h;for(const m of d)y+=m?`
${a}${i}${m}`:`
`;return`${y}
${i}${g}`}else return`${h}${r}${d.join(" ")}${r}${g}`}function Nn({indent:n,options:{commentString:e}},t,s,i){if(s&&i&&(s=s.replace(/^\n+/,"")),s){const a=et(e(s),n);t.push(a.trimStart())}}function ht(n,e){const t=ae(e)?e.value:e;for(const s of n)if(pe(s)&&(s.key===e||s.key===t||ae(s.key)&&s.key.value===t))return s}class Fe extends Mi{static get tagName(){return"tag:yaml.org,2002:map"}constructor(e){super(rt,e),this.items=[]}static from(e,t,s){const{keepUndefined:i,replacer:a}=s,r=new this(e),o=(l,c)=>{if(typeof a=="function")c=a.call(t,l,c);else if(Array.isArray(a)&&!a.includes(l))return;(c!==void 0||i)&&r.items.push(Ms(l,c,s))};if(t instanceof Map)for(const[l,c]of t)o(l,c);else if(t&&typeof t=="object")for(const l of Object.keys(t))o(l,t[l]);return typeof e.sortMapEntries=="function"&&r.items.sort(e.sortMapEntries),r}add(e,t){var r;let s;pe(e)?s=e:!e||typeof e!="object"||!("key"in e)?s=new Oe(e,e==null?void 0:e.value):s=new Oe(e.key,e.value);const i=ht(this.items,s.key),a=(r=this.schema)==null?void 0:r.sortMapEntries;if(i){if(!t)throw new Error(`Key ${s.key} already set`);ae(i.value)&&Ti(s.value)?i.value.value=s.value:i.value=s.value}else if(a){const o=this.items.findIndex(l=>a(s,l)<0);o===-1?this.items.push(s):this.items.splice(o,0,s)}else this.items.push(s)}delete(e){const t=ht(this.items,e);return t?this.items.splice(this.items.indexOf(t),1).length>0:!1}get(e,t){const s=ht(this.items,e),i=s==null?void 0:s.value;return(!t&&ae(i)?i.value:i)??void 0}has(e){return!!ht(this.items,e)}set(e,t){this.add(new Oe(e,t),!0)}toJSON(e,t,s){const i=s?new s:t!=null&&t.mapAsMap?new Map:{};t!=null&&t.onCreate&&t.onCreate(i);for(const a of this.items)$i(t,i,a);return i}toString(e,t,s){if(!e)return JSON.stringify(this);for(const i of this.items)if(!pe(i))throw new Error(`Map items must all be pairs; found ${JSON.stringify(i)} instead`);return!e.allNullValues&&this.hasAllNullValues(!1)&&(e=Object.assign({},e,{allNullValues:!0})),Fi(this,e,{blockItemPrefix:"",flowChars:{start:"{",end:"}"},itemIndent:e.indent||"",onChompKeep:s,onComment:t})}}const Bt={collection:"map",default:!0,nodeClass:Fe,tag:"tag:yaml.org,2002:map",resolve(n,e){return rn(n)||e("Expected a mapping for this tag"),n},createNode:(n,e,t)=>Fe.from(n,e,t)};class pt extends Mi{static get tagName(){return"tag:yaml.org,2002:seq"}constructor(e){super($t,e),this.items=[]}add(e){this.items.push(e)}delete(e){const t=gn(e);return typeof t!="number"?!1:this.items.splice(t,1).length>0}get(e,t){const s=gn(e);if(typeof s!="number")return;const i=this.items[s];return!t&&ae(i)?i.value:i}has(e){const t=gn(e);return typeof t=="number"&&t<this.items.length}set(e,t){const s=gn(e);if(typeof s!="number")throw new Error(`Expected a valid index, not ${e}.`);const i=this.items[s];ae(i)&&Ti(t)?i.value=t:this.items[s]=t}toJSON(e,t){const s=[];t!=null&&t.onCreate&&t.onCreate(s);let i=0;for(const a of this.items)s.push(Ue(a,String(i++),t));return s}toString(e,t,s){return e?Fi(this,e,{blockItemPrefix:"- ",flowChars:{start:"[",end:"]"},itemIndent:(e.indent||"")+"  ",onChompKeep:s,onComment:t}):JSON.stringify(this)}static from(e,t,s){const{replacer:i}=s,a=new this(e);if(t&&Symbol.iterator in Object(t)){let r=0;for(let o of t){if(typeof i=="function"){const l=t instanceof Set?o:String(r++);o=i.call(t,l,o)}a.items.push(nn(o,void 0,s))}}return a}}function gn(n){let e=ae(n)?n.value:n;return e&&typeof e=="string"&&(e=Number(e)),typeof e=="number"&&Number.isInteger(e)&&e>=0?e:null}const Ut={collection:"seq",default:!0,nodeClass:pt,tag:"tag:yaml.org,2002:seq",resolve(n,e){return on(n)||e("Expected a sequence for this tag"),n},createNode:(n,e,t)=>pt.from(n,e,t)},Rn={identify:n=>typeof n=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:n=>n,stringify(n,e,t,s){return e=Object.assign({actualString:!0},e),Ts(n,e,t,s)}},$n={identify:n=>n==null,createNode:()=>new H(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new H(null),stringify:({source:n},e)=>typeof n=="string"&&$n.test.test(n)?n:e.options.nullStr},Os={identify:n=>typeof n=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:n=>new H(n[0]==="t"||n[0]==="T"),stringify({source:n,value:e},t){if(n&&Os.test.test(n)){const s=n[0]==="t"||n[0]==="T";if(e===s)return n}return e?t.options.trueStr:t.options.falseStr}};function Ye({format:n,minFractionDigits:e,tag:t,value:s}){if(typeof s=="bigint")return String(s);const i=typeof s=="number"?s:Number(s);if(!isFinite(i))return isNaN(i)?".nan":i<0?"-.inf":".inf";let a=Object.is(s,-0)?"-0":JSON.stringify(s);if(!n&&e&&(!t||t==="tag:yaml.org,2002:float")&&/^\d/.test(a)){let r=a.indexOf(".");r<0&&(r=a.length,a+=".");let o=e-(a.length-r-1);for(;o-- >0;)a+="0"}return a}const Bi={identify:n=>typeof n=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:n=>n.slice(-3).toLowerCase()==="nan"?NaN:n[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:Ye},Ui={identify:n=>typeof n=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:n=>parseFloat(n),stringify(n){const e=Number(n.value);return isFinite(e)?e.toExponential():Ye(n)}},Vi={identify:n=>typeof n=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(n){const e=new H(parseFloat(n)),t=n.indexOf(".");return t!==-1&&n[n.length-1]==="0"&&(e.minFractionDigits=n.length-t-1),e},stringify:Ye},Fn=n=>typeof n=="bigint"||Number.isInteger(n),xs=(n,e,t,{intAsBigInt:s})=>s?BigInt(n):parseInt(n.substring(e),t);function Di(n,e,t){const{value:s}=n;return Fn(s)&&s>=0?t+s.toString(e):Ye(n)}const Hi={identify:n=>Fn(n)&&n>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^0o[0-7]+$/,resolve:(n,e,t)=>xs(n,2,8,t),stringify:n=>Di(n,8,"0o")},ji={identify:Fn,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9]+$/,resolve:(n,e,t)=>xs(n,0,10,t),stringify:Ye},qi={identify:n=>Fn(n)&&n>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^0x[0-9a-fA-F]+$/,resolve:(n,e,t)=>xs(n,2,16,t),stringify:n=>Di(n,16,"0x")},wr=[Bt,Ut,Rn,$n,Os,Hi,ji,qi,Bi,Ui,Vi];function ti(n){return typeof n=="bigint"||Number.isInteger(n)}const yn=({value:n})=>JSON.stringify(n),_r=[{identify:n=>typeof n=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:n=>n,stringify:yn},{identify:n=>n==null,createNode:()=>new H(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^null$/,resolve:()=>null,stringify:yn},{identify:n=>typeof n=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^true$|^false$/,resolve:n=>n==="true",stringify:yn},{identify:ti,default:!0,tag:"tag:yaml.org,2002:int",test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(n,e,{intAsBigInt:t})=>t?BigInt(n):parseInt(n,10),stringify:({value:n})=>ti(n)?n.toString():JSON.stringify(n)},{identify:n=>typeof n=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:n=>parseFloat(n),stringify:yn}],Sr={default:!0,tag:"",test:/^/,resolve(n,e){return e(`Unresolved plain scalar ${JSON.stringify(n)}`),n}},kr=[Bt,Ut].concat(_r,Sr),Ps={identify:n=>n instanceof Uint8Array,default:!1,tag:"tag:yaml.org,2002:binary",resolve(n,e){if(typeof atob=="function"){const t=atob(n.replace(/[\n\r]/g,"")),s=new Uint8Array(t.length);for(let i=0;i<t.length;++i)s[i]=t.charCodeAt(i);return s}else return e("This environment does not support reading binary tags; either Buffer or atob is required"),n},stringify({comment:n,type:e,value:t},s,i,a){if(!t)return"";const r=t;let o;if(typeof btoa=="function"){let l="";for(let c=0;c<r.length;++c)l+=String.fromCharCode(r[c]);o=btoa(l)}else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");if(e??(e=H.BLOCK_LITERAL),e!==H.QUOTE_DOUBLE){const l=Math.max(s.options.lineWidth-s.indent.length,s.options.minContentWidth),c=Math.ceil(o.length/l),u=new Array(c);for(let d=0,h=0;d<c;++d,h+=l)u[d]=o.substr(h,l);o=u.join(e===H.BLOCK_LITERAL?`
`:" ")}return Ts({comment:n,type:e,value:o},s,i,a)}};function Ki(n,e){if(on(n))for(let t=0;t<n.items.length;++t){let s=n.items[t];if(!pe(s)){if(rn(s)){s.items.length>1&&e("Each pair must have its own sequence indicator");const i=s.items[0]||new Oe(new H(null));if(s.commentBefore&&(i.key.commentBefore=i.key.commentBefore?`${s.commentBefore}
${i.key.commentBefore}`:s.commentBefore),s.comment){const a=i.value??i.key;a.comment=a.comment?`${s.comment}
${a.comment}`:s.comment}s=i}n.items[t]=pe(s)?s:new Oe(s)}}else e("Expected a sequence for this tag");return n}function Gi(n,e,t){const{replacer:s}=t,i=new pt(n);i.tag="tag:yaml.org,2002:pairs";let a=0;if(e&&Symbol.iterator in Object(e))for(let r of e){typeof s=="function"&&(r=s.call(e,String(a++),r));let o,l;if(Array.isArray(r))if(r.length===2)o=r[0],l=r[1];else throw new TypeError(`Expected [key, value] tuple: ${r}`);else if(r&&r instanceof Object){const c=Object.keys(r);if(c.length===1)o=c[0],l=r[o];else throw new TypeError(`Expected tuple with one key, not ${c.length} keys`)}else o=r;i.items.push(Ms(o,l,t))}return i}const Rs={collection:"seq",default:!1,tag:"tag:yaml.org,2002:pairs",resolve:Ki,createNode:Gi};class Ot extends pt{constructor(){super(),this.add=Fe.prototype.add.bind(this),this.delete=Fe.prototype.delete.bind(this),this.get=Fe.prototype.get.bind(this),this.has=Fe.prototype.has.bind(this),this.set=Fe.prototype.set.bind(this),this.tag=Ot.tag}toJSON(e,t){if(!t)return super.toJSON(e);const s=new Map;t!=null&&t.onCreate&&t.onCreate(s);for(const i of this.items){let a,r;if(pe(i)?(a=Ue(i.key,"",t),r=Ue(i.value,a,t)):a=Ue(i,"",t),s.has(a))throw new Error("Ordered maps must not include duplicate keys");s.set(a,r)}return s}static from(e,t,s){const i=Gi(e,t,s),a=new this;return a.items=i.items,a}}Ot.tag="tag:yaml.org,2002:omap";const $s={collection:"seq",identify:n=>n instanceof Map,nodeClass:Ot,default:!1,tag:"tag:yaml.org,2002:omap",resolve(n,e){const t=Ki(n,e),s=[];for(const{key:i}of t.items)ae(i)&&(s.includes(i.value)?e(`Ordered maps must not include duplicate keys: ${i.value}`):s.push(i.value));return Object.assign(new Ot,t)},createNode:(n,e,t)=>Ot.from(n,e,t)};function Wi({value:n,source:e},t){return e&&(n?Yi:zi).test.test(e)?e:n?t.options.trueStr:t.options.falseStr}const Yi={identify:n=>n===!0,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new H(!0),stringify:Wi},zi={identify:n=>n===!1,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new H(!1),stringify:Wi},Er={identify:n=>typeof n=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:n=>n.slice(-3).toLowerCase()==="nan"?NaN:n[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:Ye},Ir={identify:n=>typeof n=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:n=>parseFloat(n.replace(/_/g,"")),stringify(n){const e=Number(n.value);return isFinite(e)?e.toExponential():Ye(n)}},Lr={identify:n=>typeof n=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(n){const e=new H(parseFloat(n.replace(/_/g,""))),t=n.indexOf(".");if(t!==-1){const s=n.substring(t+1).replace(/_/g,"");s[s.length-1]==="0"&&(e.minFractionDigits=s.length)}return e},stringify:Ye},ln=n=>typeof n=="bigint"||Number.isInteger(n);function Bn(n,e,t,{intAsBigInt:s}){const i=n[0];if((i==="-"||i==="+")&&(e+=1),n=n.substring(e).replace(/_/g,""),s){switch(t){case 2:n=`0b${n}`;break;case 8:n=`0o${n}`;break;case 16:n=`0x${n}`;break}const r=BigInt(n);return i==="-"?BigInt(-1)*r:r}const a=parseInt(n,t);return i==="-"?-1*a:a}function Fs(n,e,t){const{value:s}=n;if(ln(s)){const i=s.toString(e);return s<0?"-"+t+i.substr(1):t+i}return Ye(n)}const Nr={identify:ln,default:!0,tag:"tag:yaml.org,2002:int",format:"BIN",test:/^[-+]?0b[0-1_]+$/,resolve:(n,e,t)=>Bn(n,2,2,t),stringify:n=>Fs(n,2,"0b")},Cr={identify:ln,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^[-+]?0[0-7_]+$/,resolve:(n,e,t)=>Bn(n,1,8,t),stringify:n=>Fs(n,8,"0")},Ar={identify:ln,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9][0-9_]*$/,resolve:(n,e,t)=>Bn(n,0,10,t),stringify:Ye},Tr={identify:ln,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(n,e,t)=>Bn(n,2,16,t),stringify:n=>Fs(n,16,"0x")};class xt extends Fe{constructor(e){super(e),this.tag=xt.tag}add(e){let t;pe(e)?t=e:e&&typeof e=="object"&&"key"in e&&"value"in e&&e.value===null?t=new Oe(e.key,null):t=new Oe(e,null),ht(this.items,t.key)||this.items.push(t)}get(e,t){const s=ht(this.items,e);return!t&&pe(s)?ae(s.key)?s.key.value:s.key:s}set(e,t){if(typeof t!="boolean")throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);const s=ht(this.items,e);s&&!t?this.items.splice(this.items.indexOf(s),1):!s&&t&&this.items.push(new Oe(e))}toJSON(e,t){return super.toJSON(e,t,Set)}toString(e,t,s){if(!e)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},e,{allNullValues:!0}),t,s);throw new Error("Set items must all have null values")}static from(e,t,s){const{replacer:i}=s,a=new this(e);if(t&&Symbol.iterator in Object(t))for(let r of t)typeof i=="function"&&(r=i.call(t,r,r)),a.items.push(Ms(r,null,s));return a}}xt.tag="tag:yaml.org,2002:set";const Bs={collection:"map",identify:n=>n instanceof Set,nodeClass:xt,default:!1,tag:"tag:yaml.org,2002:set",createNode:(n,e,t)=>xt.from(n,e,t),resolve(n,e){if(rn(n)){if(n.hasAllNullValues(!0))return Object.assign(new xt,n);e("Set items must all have null values")}else e("Expected a mapping for this tag");return n}};function Us(n,e){const t=n[0],s=t==="-"||t==="+"?n.substring(1):n,i=r=>e?BigInt(r):Number(r),a=s.replace(/_/g,"").split(":").reduce((r,o)=>r*i(60)+i(o),i(0));return t==="-"?i(-1)*a:a}function Ji(n){let{value:e}=n,t=r=>r;if(typeof e=="bigint")t=r=>BigInt(r);else if(isNaN(e)||!isFinite(e))return Ye(n);let s="";e<0&&(s="-",e*=t(-1));const i=t(60),a=[e%i];return e<60?a.unshift(0):(e=(e-a[0])/i,a.unshift(e%i),e>=60&&(e=(e-a[0])/i,a.unshift(e))),s+a.map(r=>String(r).padStart(2,"0")).join(":").replace(/000000\d*$/,"")}const Xi={identify:n=>typeof n=="bigint"||Number.isInteger(n),default:!0,tag:"tag:yaml.org,2002:int",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(n,e,{intAsBigInt:t})=>Us(n,t),stringify:Ji},Qi={identify:n=>typeof n=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:n=>Us(n,!1),stringify:Ji},Un={identify:n=>n instanceof Date,default:!0,tag:"tag:yaml.org,2002:timestamp",test:RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),resolve(n){const e=n.match(Un.test);if(!e)throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");const[,t,s,i,a,r,o]=e.map(Number),l=e[7]?Number((e[7]+"00").substr(1,3)):0;let c=Date.UTC(t,s-1,i,a||0,r||0,o||0,l);const u=e[8];if(u&&u!=="Z"){let d=Us(u,!1);Math.abs(d)<30&&(d*=60),c-=6e4*d}return new Date(c)},stringify:({value:n})=>(n==null?void 0:n.toISOString().replace(/(T00:00:00)?\.000Z$/,""))??""},ni=[Bt,Ut,Rn,$n,Yi,zi,Nr,Cr,Ar,Tr,Er,Ir,Lr,Ps,tt,$s,Rs,Bs,Xi,Qi,Un],si=new Map([["core",wr],["failsafe",[Bt,Ut,Rn]],["json",kr],["yaml11",ni],["yaml-1.1",ni]]),ii={binary:Ps,bool:Os,float:Vi,floatExp:Ui,floatNaN:Bi,floatTime:Qi,int:ji,intHex:qi,intOct:Hi,intTime:Xi,map:Bt,merge:tt,null:$n,omap:$s,pairs:Rs,seq:Ut,set:Bs,timestamp:Un},Mr={"tag:yaml.org,2002:binary":Ps,"tag:yaml.org,2002:merge":tt,"tag:yaml.org,2002:omap":$s,"tag:yaml.org,2002:pairs":Rs,"tag:yaml.org,2002:set":Bs,"tag:yaml.org,2002:timestamp":Un};function Qn(n,e,t){const s=si.get(e);if(s&&!n)return t&&!s.includes(tt)?s.concat(tt):s.slice();let i=s;if(!i)if(Array.isArray(n))i=[];else{const a=Array.from(si.keys()).filter(r=>r!=="yaml11").map(r=>JSON.stringify(r)).join(", ");throw new Error(`Unknown schema "${e}"; use one of ${a} or define customTags array`)}if(Array.isArray(n))for(const a of n)i=i.concat(a);else typeof n=="function"&&(i=n(i.slice()));return t&&(i=i.concat(tt)),i.reduce((a,r)=>{const o=typeof r=="string"?ii[r]:r;if(!o){const l=JSON.stringify(r),c=Object.keys(ii).map(u=>JSON.stringify(u)).join(", ");throw new Error(`Unknown custom tag ${l}; use one of ${c}`)}return a.includes(o)||a.push(o),a},[])}const Or=(n,e)=>n.key<e.key?-1:n.key>e.key?1:0;class Vs{constructor({compat:e,customTags:t,merge:s,resolveKnownTags:i,schema:a,sortMapEntries:r,toStringDefaults:o}){this.compat=Array.isArray(e)?Qn(e,"compat"):e?Qn(null,e):null,this.name=typeof a=="string"&&a||"core",this.knownTags=i?Mr:{},this.tags=Qn(t,this.name,s),this.toStringOptions=o??null,Object.defineProperty(this,rt,{value:Bt}),Object.defineProperty(this,Ze,{value:Rn}),Object.defineProperty(this,$t,{value:Ut}),this.sortMapEntries=typeof r=="function"?r:r===!0?Or:null}clone(){const e=Object.create(Vs.prototype,Object.getOwnPropertyDescriptors(this));return e.tags=this.tags.slice(),e}}function xr(n,e){var l;const t=[];let s=e.directives===!0;if(e.directives!==!1&&n.directives){const c=n.directives.toString(n);c?(t.push(c),s=!0):n.directives.docStart&&(s=!0)}s&&t.push("---");const i=xi(n,e),{commentString:a}=i.options;if(n.commentBefore){t.length!==1&&t.unshift("");const c=a(n.commentBefore);t.unshift(et(c,""))}let r=!1,o=null;if(n.contents){if(me(n.contents)){if(n.contents.spaceBefore&&s&&t.push(""),n.contents.commentBefore){const d=a(n.contents.commentBefore);t.push(et(d,""))}i.forceBlockIndent=!!n.comment,o=n.contents.comment}const c=o?void 0:()=>r=!0;let u=Pt(n.contents,i,()=>o=null,c);o&&(u+=ft(u,"",a(o))),(u[0]==="|"||u[0]===">")&&t[t.length-1]==="---"?t[t.length-1]=`--- ${u}`:t.push(u)}else t.push(Pt(n.contents,i));if((l=n.directives)!=null&&l.docEnd)if(n.comment){const c=a(n.comment);c.includes(`
`)?(t.push("..."),t.push(et(c,""))):t.push(`... ${c}`)}else t.push("...");else{let c=n.comment;c&&r&&(c=c.replace(/^\n+/,"")),c&&((!r||o)&&t[t.length-1]!==""&&t.push(""),t.push(et(a(c),"")))}return t.join(`
`)+`
`}class Vn{constructor(e,t,s){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,Ve,{value:gs});let i=null;typeof t=="function"||Array.isArray(t)?i=t:s===void 0&&t&&(s=t,t=void 0);const a=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:"warn",prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:"1.2"},s);this.options=a;let{version:r}=a;s!=null&&s._directives?(this.directives=s._directives.atDocument(),this.directives.yaml.explicit&&(r=this.directives.yaml.version)):this.directives=new Me({version:r}),this.setSchema(r,s),this.contents=e===void 0?null:this.createNode(e,i,s)}clone(){const e=Object.create(Vn.prototype,{[Ve]:{value:gs}});return e.commentBefore=this.commentBefore,e.comment=this.comment,e.errors=this.errors.slice(),e.warnings=this.warnings.slice(),e.options=Object.assign({},this.options),this.directives&&(e.directives=this.directives.clone()),e.schema=this.schema.clone(),e.contents=me(this.contents)?this.contents.clone(e.schema):this.contents,this.range&&(e.range=this.range.slice()),e}add(e){Et(this.contents)&&this.contents.add(e)}addIn(e,t){Et(this.contents)&&this.contents.addIn(e,t)}createAlias(e,t){if(!e.anchor){const s=Ci(this);e.anchor=!t||s.has(t)?Ai(t||"a",s):t}return new As(e.anchor)}createNode(e,t,s){let i;if(typeof t=="function")e=t.call({"":e},"",e),i=t;else if(Array.isArray(t)){const p=v=>typeof v=="number"||v instanceof String||v instanceof Number,k=t.filter(p).map(String);k.length>0&&(t=t.concat(k)),i=t}else s===void 0&&t&&(s=t,t=void 0);const{aliasDuplicateObjects:a,anchorPrefix:r,flow:o,keepUndefined:l,onTagObj:c,tag:u}=s??{},{onAnchor:d,setAnchors:h,sourceObjects:g}=or(this,r||"a"),y={aliasDuplicateObjects:a??!0,keepUndefined:l??!1,onAnchor:d,onTagObj:c,replacer:i,schema:this.schema,sourceObjects:g},m=nn(e,u,y);return o&&he(m)&&(m.flow=!0),h(),m}createPair(e,t,s={}){const i=this.createNode(e,null,s),a=this.createNode(t,null,s);return new Oe(i,a)}delete(e){return Et(this.contents)?this.contents.delete(e):!1}deleteIn(e){return Xt(e)?this.contents==null?!1:(this.contents=null,!0):Et(this.contents)?this.contents.deleteIn(e):!1}get(e,t){return he(this.contents)?this.contents.get(e,t):void 0}getIn(e,t){return Xt(e)?!t&&ae(this.contents)?this.contents.value:this.contents:he(this.contents)?this.contents.getIn(e,t):void 0}has(e){return he(this.contents)?this.contents.has(e):!1}hasIn(e){return Xt(e)?this.contents!==void 0:he(this.contents)?this.contents.hasIn(e):!1}set(e,t){this.contents==null?this.contents=Ln(this.schema,[e],t):Et(this.contents)&&this.contents.set(e,t)}setIn(e,t){Xt(e)?this.contents=t:this.contents==null?this.contents=Ln(this.schema,Array.from(e),t):Et(this.contents)&&this.contents.setIn(e,t)}setSchema(e,t={}){typeof e=="number"&&(e=String(e));let s;switch(e){case"1.1":this.directives?this.directives.yaml.version="1.1":this.directives=new Me({version:"1.1"}),s={resolveKnownTags:!1,schema:"yaml-1.1"};break;case"1.2":case"next":this.directives?this.directives.yaml.version=e:this.directives=new Me({version:e}),s={resolveKnownTags:!0,schema:"core"};break;case null:this.directives&&delete this.directives,s=null;break;default:{const i=JSON.stringify(e);throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${i}`)}}if(t.schema instanceof Object)this.schema=t.schema;else if(s)this.schema=new Vs(Object.assign(s,t));else throw new Error("With a null YAML version, the { schema: Schema } option is required")}toJS({json:e,jsonArg:t,mapAsMap:s,maxAliasCount:i,onAnchor:a,reviver:r}={}){const o={anchors:new Map,doc:this,keep:!e,mapAsMap:s===!0,mapKeyWarned:!1,maxAliasCount:typeof i=="number"?i:100},l=Ue(this.contents,t??"",o);if(typeof a=="function")for(const{count:c,res:u}of o.anchors.values())a(u,c);return typeof r=="function"?Tt(r,{"":l},"",l):l}toJSON(e,t){return this.toJS({json:!0,jsonArg:e,mapAsMap:!1,onAnchor:t})}toString(e={}){if(this.errors.length>0)throw new Error("Document with errors cannot be stringified");if("indent"in e&&(!Number.isInteger(e.indent)||Number(e.indent)<=0)){const t=JSON.stringify(e.indent);throw new Error(`"indent" option must be a positive integer, not ${t}`)}return xr(this,e)}}function Et(n){if(he(n))return!0;throw new Error("Expected a YAML collection as document contents")}class Zi extends Error{constructor(e,t,s,i){super(),this.name=e,this.code=s,this.message=i,this.pos=t}}class Qt extends Zi{constructor(e,t,s){super("YAMLParseError",e,t,s)}}class Pr extends Zi{constructor(e,t,s){super("YAMLWarning",e,t,s)}}const ai=(n,e)=>t=>{if(t.pos[0]===-1)return;t.linePos=t.pos.map(o=>e.linePos(o));const{line:s,col:i}=t.linePos[0];t.message+=` at line ${s}, column ${i}`;let a=i-1,r=n.substring(e.lineStarts[s-1],e.lineStarts[s]).replace(/[\n\r]+$/,"");if(a>=60&&r.length>80){const o=Math.min(a-39,r.length-79);r="…"+r.substring(o),a-=o-1}if(r.length>80&&(r=r.substring(0,79)+"…"),s>1&&/^ *$/.test(r.substring(0,a))){let o=n.substring(e.lineStarts[s-2],e.lineStarts[s-1]);o.length>80&&(o=o.substring(0,79)+`…
`),r=o+r}if(/[^ ]/.test(r)){let o=1;const l=t.linePos[1];(l==null?void 0:l.line)===s&&l.col>i&&(o=Math.max(1,Math.min(l.col-i,80-a)));const c=" ".repeat(a)+"^".repeat(o);t.message+=`:

${r}
${c}
`}};function Rt(n,{flow:e,indicator:t,next:s,offset:i,onError:a,parentIndent:r,startOnNewline:o}){let l=!1,c=o,u=o,d="",h="",g=!1,y=!1,m=null,p=null,k=null,v=null,I=null,_=null,N=null;for(const b of n)switch(y&&(b.type!=="space"&&b.type!=="newline"&&b.type!=="comma"&&a(b.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),y=!1),m&&(c&&b.type!=="comment"&&b.type!=="newline"&&a(m,"TAB_AS_INDENT","Tabs are not allowed as indentation"),m=null),b.type){case"space":!e&&(t!=="doc-start"||(s==null?void 0:s.type)!=="flow-collection")&&b.source.includes("	")&&(m=b),u=!0;break;case"comment":{u||a(b,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");const M=b.source.substring(1)||" ";d?d+=h+M:d=M,h="",c=!1;break}case"newline":c?d?d+=b.source:(!_||t!=="seq-item-ind")&&(l=!0):h+=b.source,c=!0,g=!0,(p||k)&&(v=b),u=!0;break;case"anchor":p&&a(b,"MULTIPLE_ANCHORS","A node can have at most one anchor"),b.source.endsWith(":")&&a(b.offset+b.source.length-1,"BAD_ALIAS","Anchor ending in : is ambiguous",!0),p=b,N??(N=b.offset),c=!1,u=!1,y=!0;break;case"tag":{k&&a(b,"MULTIPLE_TAGS","A node can have at most one tag"),k=b,N??(N=b.offset),c=!1,u=!1,y=!0;break}case t:(p||k)&&a(b,"BAD_PROP_ORDER",`Anchors and tags must be after the ${b.source} indicator`),_&&a(b,"UNEXPECTED_TOKEN",`Unexpected ${b.source} in ${e??"collection"}`),_=b,c=t==="seq-item-ind"||t==="explicit-key-ind",u=!1;break;case"comma":if(e){I&&a(b,"UNEXPECTED_TOKEN",`Unexpected , in ${e}`),I=b,c=!1,u=!1;break}default:a(b,"UNEXPECTED_TOKEN",`Unexpected ${b.type} token`),c=!1,u=!1}const L=n[n.length-1],A=L?L.offset+L.source.length:i;return y&&s&&s.type!=="space"&&s.type!=="newline"&&s.type!=="comma"&&(s.type!=="scalar"||s.source!=="")&&a(s.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),m&&(c&&m.indent<=r||(s==null?void 0:s.type)==="block-map"||(s==null?void 0:s.type)==="block-seq")&&a(m,"TAB_AS_INDENT","Tabs are not allowed as indentation"),{comma:I,found:_,spaceBefore:l,comment:d,hasNewline:g,anchor:p,tag:k,newlineAfterProp:v,end:A,start:N??A}}function sn(n){if(!n)return null;switch(n.type){case"alias":case"scalar":case"double-quoted-scalar":case"single-quoted-scalar":if(n.source.includes(`
`))return!0;if(n.end){for(const e of n.end)if(e.type==="newline")return!0}return!1;case"flow-collection":for(const e of n.items){for(const t of e.start)if(t.type==="newline")return!0;if(e.sep){for(const t of e.sep)if(t.type==="newline")return!0}if(sn(e.key)||sn(e.value))return!0}return!1;default:return!0}}function ws(n,e,t){if((e==null?void 0:e.type)==="flow-collection"){const s=e.end[0];s.indent===n&&(s.source==="]"||s.source==="}")&&sn(e)&&t(s,"BAD_INDENT","Flow end indicator should be more indented than parent",!0)}}function ea(n,e,t){const{uniqueKeys:s}=n.options;if(s===!1)return!1;const i=typeof s=="function"?s:(a,r)=>a===r||ae(a)&&ae(r)&&a.value===r.value;return e.some(a=>i(a.key,t))}const ri="All mapping items must start at the same column";function Rr({composeNode:n,composeEmptyNode:e},t,s,i,a){var u;const r=(a==null?void 0:a.nodeClass)??Fe,o=new r(t.schema);t.atRoot&&(t.atRoot=!1);let l=s.offset,c=null;for(const d of s.items){const{start:h,key:g,sep:y,value:m}=d,p=Rt(h,{indicator:"explicit-key-ind",next:g??(y==null?void 0:y[0]),offset:l,onError:i,parentIndent:s.indent,startOnNewline:!0}),k=!p.found;if(k){if(g&&(g.type==="block-seq"?i(l,"BLOCK_AS_IMPLICIT_KEY","A block sequence may not be used as an implicit map key"):"indent"in g&&g.indent!==s.indent&&i(l,"BAD_INDENT",ri)),!p.anchor&&!p.tag&&!y){c=p.end,p.comment&&(o.comment?o.comment+=`
`+p.comment:o.comment=p.comment);continue}(p.newlineAfterProp||sn(g))&&i(g??h[h.length-1],"MULTILINE_IMPLICIT_KEY","Implicit keys need to be on a single line")}else((u=p.found)==null?void 0:u.indent)!==s.indent&&i(l,"BAD_INDENT",ri);t.atKey=!0;const v=p.end,I=g?n(t,g,p,i):e(t,v,h,null,p,i);t.schema.compat&&ws(s.indent,g,i),t.atKey=!1,ea(t,o.items,I)&&i(v,"DUPLICATE_KEY","Map keys must be unique");const _=Rt(y??[],{indicator:"map-value-ind",next:m,offset:I.range[2],onError:i,parentIndent:s.indent,startOnNewline:!g||g.type==="block-scalar"});if(l=_.end,_.found){k&&((m==null?void 0:m.type)==="block-map"&&!_.hasNewline&&i(l,"BLOCK_AS_IMPLICIT_KEY","Nested mappings are not allowed in compact mappings"),t.options.strict&&p.start<_.found.offset-1024&&i(I.range,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));const N=m?n(t,m,_,i):e(t,l,y,null,_,i);t.schema.compat&&ws(s.indent,m,i),l=N.range[2];const L=new Oe(I,N);t.options.keepSourceTokens&&(L.srcToken=d),o.items.push(L)}else{k&&i(I.range,"MISSING_CHAR","Implicit map keys need to be followed by map values"),_.comment&&(I.comment?I.comment+=`
`+_.comment:I.comment=_.comment);const N=new Oe(I);t.options.keepSourceTokens&&(N.srcToken=d),o.items.push(N)}}return c&&c<l&&i(c,"IMPOSSIBLE","Map comment with trailing content"),o.range=[s.offset,l,c??l],o}function $r({composeNode:n,composeEmptyNode:e},t,s,i,a){const r=(a==null?void 0:a.nodeClass)??pt,o=new r(t.schema);t.atRoot&&(t.atRoot=!1),t.atKey&&(t.atKey=!1);let l=s.offset,c=null;for(const{start:u,value:d}of s.items){const h=Rt(u,{indicator:"seq-item-ind",next:d,offset:l,onError:i,parentIndent:s.indent,startOnNewline:!0});if(!h.found)if(h.anchor||h.tag||d)(d==null?void 0:d.type)==="block-seq"?i(h.end,"BAD_INDENT","All sequence items must start at the same column"):i(l,"MISSING_CHAR","Sequence item without - indicator");else{c=h.end,h.comment&&(o.comment=h.comment);continue}const g=d?n(t,d,h,i):e(t,h.end,u,null,h,i);t.schema.compat&&ws(s.indent,d,i),l=g.range[2],o.items.push(g)}return o.range=[s.offset,l,c??l],o}function cn(n,e,t,s){let i="";if(n){let a=!1,r="";for(const o of n){const{source:l,type:c}=o;switch(c){case"space":a=!0;break;case"comment":{t&&!a&&s(o,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");const u=l.substring(1)||" ";i?i+=r+u:i=u,r="";break}case"newline":i&&(r+=l),a=!0;break;default:s(o,"UNEXPECTED_TOKEN",`Unexpected ${c} at node end`)}e+=l.length}}return{comment:i,offset:e}}const Zn="Block collections are not allowed within flow collections",es=n=>n&&(n.type==="block-map"||n.type==="block-seq");function Fr({composeNode:n,composeEmptyNode:e},t,s,i,a){var p;const r=s.start.source==="{",o=r?"flow map":"flow sequence",l=(a==null?void 0:a.nodeClass)??(r?Fe:pt),c=new l(t.schema);c.flow=!0;const u=t.atRoot;u&&(t.atRoot=!1),t.atKey&&(t.atKey=!1);let d=s.offset+s.start.source.length;for(let k=0;k<s.items.length;++k){const v=s.items[k],{start:I,key:_,sep:N,value:L}=v,A=Rt(I,{flow:o,indicator:"explicit-key-ind",next:_??(N==null?void 0:N[0]),offset:d,onError:i,parentIndent:s.indent,startOnNewline:!1});if(!A.found){if(!A.anchor&&!A.tag&&!N&&!L){k===0&&A.comma?i(A.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${o}`):k<s.items.length-1&&i(A.start,"UNEXPECTED_TOKEN",`Unexpected empty item in ${o}`),A.comment&&(c.comment?c.comment+=`
`+A.comment:c.comment=A.comment),d=A.end;continue}!r&&t.options.strict&&sn(_)&&i(_,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line")}if(k===0)A.comma&&i(A.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${o}`);else if(A.comma||i(A.start,"MISSING_CHAR",`Missing , between ${o} items`),A.comment){let b="";e:for(const M of I)switch(M.type){case"comma":case"space":break;case"comment":b=M.source.substring(1);break e;default:break e}if(b){let M=c.items[c.items.length-1];pe(M)&&(M=M.value??M.key),M.comment?M.comment+=`
`+b:M.comment=b,A.comment=A.comment.substring(b.length+1)}}if(!r&&!N&&!A.found){const b=L?n(t,L,A,i):e(t,A.end,N,null,A,i);c.items.push(b),d=b.range[2],es(L)&&i(b.range,"BLOCK_IN_FLOW",Zn)}else{t.atKey=!0;const b=A.end,M=_?n(t,_,A,i):e(t,b,I,null,A,i);es(_)&&i(M.range,"BLOCK_IN_FLOW",Zn),t.atKey=!1;const G=Rt(N??[],{flow:o,indicator:"map-value-ind",next:L,offset:M.range[2],onError:i,parentIndent:s.indent,startOnNewline:!1});if(G.found){if(!r&&!A.found&&t.options.strict){if(N)for(const q of N){if(q===G.found)break;if(q.type==="newline"){i(q,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line");break}}A.start<G.found.offset-1024&&i(G.found,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit flow sequence key")}}else L&&("source"in L&&((p=L.source)==null?void 0:p[0])===":"?i(L,"MISSING_CHAR",`Missing space after : in ${o}`):i(G.start,"MISSING_CHAR",`Missing , or : between ${o} items`));const x=L?n(t,L,G,i):G.found?e(t,G.end,N,null,G,i):null;x?es(L)&&i(x.range,"BLOCK_IN_FLOW",Zn):G.comment&&(M.comment?M.comment+=`
`+G.comment:M.comment=G.comment);const j=new Oe(M,x);if(t.options.keepSourceTokens&&(j.srcToken=v),r){const q=c;ea(t,q.items,M)&&i(b,"DUPLICATE_KEY","Map keys must be unique"),q.items.push(j)}else{const q=new Fe(t.schema);q.flow=!0,q.items.push(j);const K=(x??M).range;q.range=[M.range[0],K[1],K[2]],c.items.push(q)}d=x?x.range[2]:G.end}}const h=r?"}":"]",[g,...y]=s.end;let m=d;if((g==null?void 0:g.source)===h)m=g.offset+g.source.length;else{const k=o[0].toUpperCase()+o.substring(1),v=u?`${k} must end with a ${h}`:`${k} in block collection must be sufficiently indented and end with a ${h}`;i(d,u?"MISSING_CHAR":"BAD_INDENT",v),g&&g.source.length!==1&&y.unshift(g)}if(y.length>0){const k=cn(y,m,t.options.strict,i);k.comment&&(c.comment?c.comment+=`
`+k.comment:c.comment=k.comment),c.range=[s.offset,m,k.offset]}else c.range=[s.offset,m,m];return c}function ts(n,e,t,s,i,a){const r=t.type==="block-map"?Rr(n,e,t,s,a):t.type==="block-seq"?$r(n,e,t,s,a):Fr(n,e,t,s,a),o=r.constructor;return i==="!"||i===o.tagName?(r.tag=o.tagName,r):(i&&(r.tag=i),r)}function Br(n,e,t,s,i){var h;const a=s.tag,r=a?e.directives.tagName(a.source,g=>i(a,"TAG_RESOLVE_FAILED",g)):null;if(t.type==="block-seq"){const{anchor:g,newlineAfterProp:y}=s,m=g&&a?g.offset>a.offset?g:a:g??a;m&&(!y||y.offset<m.offset)&&i(m,"MISSING_CHAR","Missing newline after block sequence props")}const o=t.type==="block-map"?"map":t.type==="block-seq"?"seq":t.start.source==="{"?"map":"seq";if(!a||!r||r==="!"||r===Fe.tagName&&o==="map"||r===pt.tagName&&o==="seq")return ts(n,e,t,i,r);let l=e.schema.tags.find(g=>g.tag===r&&g.collection===o);if(!l){const g=e.schema.knownTags[r];if((g==null?void 0:g.collection)===o)e.schema.tags.push(Object.assign({},g,{default:!1})),l=g;else return g?i(a,"BAD_COLLECTION_TYPE",`${g.tag} used for ${o} collection, but expects ${g.collection??"scalar"}`,!0):i(a,"TAG_RESOLVE_FAILED",`Unresolved tag: ${r}`,!0),ts(n,e,t,i,r)}const c=ts(n,e,t,i,r,l),u=((h=l.resolve)==null?void 0:h.call(l,c,g=>i(a,"TAG_RESOLVE_FAILED",g),e.options))??c,d=me(u)?u:new H(u);return d.range=c.range,d.tag=r,l!=null&&l.format&&(d.format=l.format),d}function Ur(n,e,t){const s=e.offset,i=Vr(e,n.options.strict,t);if(!i)return{value:"",type:null,comment:"",range:[s,s,s]};const a=i.mode===">"?H.BLOCK_FOLDED:H.BLOCK_LITERAL,r=e.source?Dr(e.source):[];let o=r.length;for(let m=r.length-1;m>=0;--m){const p=r[m][1];if(p===""||p==="\r")o=m;else break}if(o===0){const m=i.chomp==="+"&&r.length>0?`
`.repeat(Math.max(1,r.length-1)):"";let p=s+i.length;return e.source&&(p+=e.source.length),{value:m,type:a,comment:i.comment,range:[s,p,p]}}let l=e.indent+i.indent,c=e.offset+i.length,u=0;for(let m=0;m<o;++m){const[p,k]=r[m];if(k===""||k==="\r")i.indent===0&&p.length>l&&(l=p.length);else{p.length<l&&t(c+p.length,"MISSING_CHAR","Block scalars with more-indented leading empty lines must use an explicit indentation indicator"),i.indent===0&&(l=p.length),u=m,l===0&&!n.atRoot&&t(c,"BAD_INDENT","Block scalar values in collections must be indented");break}c+=p.length+k.length+1}for(let m=r.length-1;m>=o;--m)r[m][0].length>l&&(o=m+1);let d="",h="",g=!1;for(let m=0;m<u;++m)d+=r[m][0].slice(l)+`
`;for(let m=u;m<o;++m){let[p,k]=r[m];c+=p.length+k.length+1;const v=k[k.length-1]==="\r";if(v&&(k=k.slice(0,-1)),k&&p.length<l){const _=`Block scalar lines must not be less indented than their ${i.indent?"explicit indentation indicator":"first line"}`;t(c-k.length-(v?2:1),"BAD_INDENT",_),p=""}a===H.BLOCK_LITERAL?(d+=h+p.slice(l)+k,h=`
`):p.length>l||k[0]==="	"?(h===" "?h=`
`:!g&&h===`
`&&(h=`

`),d+=h+p.slice(l)+k,h=`
`,g=!0):k===""?h===`
`?d+=`
`:h=`
`:(d+=h+k,h=" ",g=!1)}switch(i.chomp){case"-":break;case"+":for(let m=o;m<r.length;++m)d+=`
`+r[m][0].slice(l);d[d.length-1]!==`
`&&(d+=`
`);break;default:d+=`
`}const y=s+i.length+e.source.length;return{value:d,type:a,comment:i.comment,range:[s,y,y]}}function Vr({offset:n,props:e},t,s){if(e[0].type!=="block-scalar-header")return s(e[0],"IMPOSSIBLE","Block scalar header not found"),null;const{source:i}=e[0],a=i[0];let r=0,o="",l=-1;for(let h=1;h<i.length;++h){const g=i[h];if(!o&&(g==="-"||g==="+"))o=g;else{const y=Number(g);!r&&y?r=y:l===-1&&(l=n+h)}}l!==-1&&s(l,"UNEXPECTED_TOKEN",`Block scalar header includes extra characters: ${i}`);let c=!1,u="",d=i.length;for(let h=1;h<e.length;++h){const g=e[h];switch(g.type){case"space":c=!0;case"newline":d+=g.source.length;break;case"comment":t&&!c&&s(g,"MISSING_CHAR","Comments must be separated from other tokens by white space characters"),d+=g.source.length,u=g.source.substring(1);break;case"error":s(g,"UNEXPECTED_TOKEN",g.message),d+=g.source.length;break;default:{const y=`Unexpected token in block scalar header: ${g.type}`;s(g,"UNEXPECTED_TOKEN",y);const m=g.source;m&&typeof m=="string"&&(d+=m.length)}}}return{mode:a,indent:r,chomp:o,comment:u,length:d}}function Dr(n){const e=n.split(/\n( *)/),t=e[0],s=t.match(/^( *)/),a=[s!=null&&s[1]?[s[1],t.slice(s[1].length)]:["",t]];for(let r=1;r<e.length;r+=2)a.push([e[r],e[r+1]]);return a}function Hr(n,e,t){const{offset:s,type:i,source:a,end:r}=n;let o,l;const c=(h,g,y)=>t(s+h,g,y);switch(i){case"scalar":o=H.PLAIN,l=jr(a,c);break;case"single-quoted-scalar":o=H.QUOTE_SINGLE,l=qr(a,c);break;case"double-quoted-scalar":o=H.QUOTE_DOUBLE,l=Kr(a,c);break;default:return t(n,"UNEXPECTED_TOKEN",`Expected a flow scalar value, but found: ${i}`),{value:"",type:null,comment:"",range:[s,s+a.length,s+a.length]}}const u=s+a.length,d=cn(r,u,e,t);return{value:l,type:o,comment:d.comment,range:[s,u,d.offset]}}function jr(n,e){let t="";switch(n[0]){case"	":t="a tab character";break;case",":t="flow indicator character ,";break;case"%":t="directive indicator character %";break;case"|":case">":{t=`block scalar indicator ${n[0]}`;break}case"@":case"`":{t=`reserved character ${n[0]}`;break}}return t&&e(0,"BAD_SCALAR_START",`Plain value cannot start with ${t}`),ta(n)}function qr(n,e){return(n[n.length-1]!=="'"||n.length===1)&&e(n.length,"MISSING_CHAR","Missing closing 'quote"),ta(n.slice(1,-1)).replace(/''/g,"'")}function ta(n){let e,t;try{e=new RegExp(`(.*?)(?<![ 	])[ 	]*\r?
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
`,r:"\r",t:"	",v:"\v",N:"",_:" ",L:"\u2028",P:"\u2029"," ":" ",'"':'"',"/":"/","\\":"\\","	":"	"};function Yr(n,e,t,s){const i=n.substr(e,t),r=i.length===t&&/^[0-9a-fA-F]+$/.test(i)?parseInt(i,16):NaN;if(isNaN(r)){const o=n.substr(e-2,t+2);return s(e-2,"BAD_DQ_ESCAPE",`Invalid escape sequence ${o}`),o}return String.fromCodePoint(r)}function na(n,e,t,s){const{value:i,type:a,comment:r,range:o}=e.type==="block-scalar"?Ur(n,e,s):Hr(e,n.options.strict,s),l=t?n.directives.tagName(t.source,d=>s(t,"TAG_RESOLVE_FAILED",d)):null;let c;n.options.stringKeys&&n.atKey?c=n.schema[Ze]:l?c=zr(n.schema,i,l,t,s):e.type==="scalar"?c=Jr(n,i,e,s):c=n.schema[Ze];let u;try{const d=c.resolve(i,h=>s(t??e,"TAG_RESOLVE_FAILED",h),n.options);u=ae(d)?d:new H(d)}catch(d){const h=d instanceof Error?d.message:String(d);s(t??e,"TAG_RESOLVE_FAILED",h),u=new H(i)}return u.range=o,u.source=i,a&&(u.type=a),l&&(u.tag=l),c.format&&(u.format=c.format),r&&(u.comment=r),u}function zr(n,e,t,s,i){var o;if(t==="!")return n[Ze];const a=[];for(const l of n.tags)if(!l.collection&&l.tag===t)if(l.default&&l.test)a.push(l);else return l;for(const l of a)if((o=l.test)!=null&&o.test(e))return l;const r=n.knownTags[t];return r&&!r.collection?(n.tags.push(Object.assign({},r,{default:!1,test:void 0})),r):(i(s,"TAG_RESOLVE_FAILED",`Unresolved tag: ${t}`,t!=="tag:yaml.org,2002:str"),n[Ze])}function Jr({atKey:n,directives:e,schema:t},s,i,a){const r=t.tags.find(o=>{var l;return(o.default===!0||n&&o.default==="key")&&((l=o.test)==null?void 0:l.test(s))})||t[Ze];if(t.compat){const o=t.compat.find(l=>{var c;return l.default&&((c=l.test)==null?void 0:c.test(s))})??t[Ze];if(r.tag!==o.tag){const l=e.tagString(r.tag),c=e.tagString(o.tag),u=`Value may be parsed as either ${l} or ${c}`;a(i,"TAG_RESOLVE_FAILED",u,!0)}}return r}function Xr(n,e,t){if(e){t??(t=e.length);for(let s=t-1;s>=0;--s){let i=e[s];switch(i.type){case"space":case"comment":case"newline":n-=i.source.length;continue}for(i=e[++s];(i==null?void 0:i.type)==="space";)n+=i.source.length,i=e[++s];break}}return n}const Qr={composeNode:sa,composeEmptyNode:Ds};function sa(n,e,t,s){const i=n.atKey,{spaceBefore:a,comment:r,anchor:o,tag:l}=t;let c,u=!0;switch(e.type){case"alias":c=Zr(n,e,s),(o||l)&&s(e,"ALIAS_PROPS","An alias node must not specify any properties");break;case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"block-scalar":c=na(n,e,l,s),o&&(c.anchor=o.source.substring(1));break;case"block-map":case"block-seq":case"flow-collection":try{c=Br(Qr,n,e,t,s),o&&(c.anchor=o.source.substring(1))}catch(d){const h=d instanceof Error?d.message:String(d);s(e,"RESOURCE_EXHAUSTION",h)}break;default:{const d=e.type==="error"?e.message:`Unsupported token (type: ${e.type})`;s(e,"UNEXPECTED_TOKEN",d),u=!1}}return c??(c=Ds(n,e.offset,void 0,null,t,s)),o&&c.anchor===""&&s(o,"BAD_ALIAS","Anchor cannot be an empty string"),i&&n.options.stringKeys&&(!ae(c)||typeof c.value!="string"||c.tag&&c.tag!=="tag:yaml.org,2002:str")&&s(l??e,"NON_STRING_KEY","With stringKeys, all keys must be strings"),a&&(c.spaceBefore=!0),r&&(e.type==="scalar"&&e.source===""?c.comment=r:c.commentBefore=r),n.options.keepSourceTokens&&u&&(c.srcToken=e),c}function Ds(n,e,t,s,{spaceBefore:i,comment:a,anchor:r,tag:o,end:l},c){const u={type:"scalar",offset:Xr(e,t,s),indent:-1,source:""},d=na(n,u,o,c);return r&&(d.anchor=r.source.substring(1),d.anchor===""&&c(r,"BAD_ALIAS","Anchor cannot be an empty string")),i&&(d.spaceBefore=!0),a&&(d.comment=a,d.range[2]=l),d}function Zr({options:n},{offset:e,source:t,end:s},i){const a=new As(t.substring(1));a.source===""&&i(e,"BAD_ALIAS","Alias cannot be an empty string"),a.source.endsWith(":")&&i(e+t.length-1,"BAD_ALIAS","Alias ending in : is ambiguous",!0);const r=e+t.length,o=cn(s,r,n.strict,i);return a.range=[e,r,o.offset],o.comment&&(a.comment=o.comment),a}function eo(n,e,{offset:t,start:s,value:i,end:a},r){const o=Object.assign({_directives:e},n),l=new Vn(void 0,o),c={atKey:!1,atRoot:!0,directives:l.directives,options:l.options,schema:l.schema},u=Rt(s,{indicator:"doc-start",next:i??(a==null?void 0:a[0]),offset:t,onError:r,parentIndent:0,startOnNewline:!0});u.found&&(l.directives.docStart=!0,i&&(i.type==="block-map"||i.type==="block-seq")&&!u.hasNewline&&r(u.end,"MISSING_CHAR","Block collection cannot start on same line with directives-end marker")),l.contents=i?sa(c,i,u,r):Ds(c,u.end,s,null,u,r);const d=l.contents.range[2],h=cn(a,d,!1,r);return h.comment&&(l.comment=h.comment),l.range=[t,d,h.offset],l}function Wt(n){if(typeof n=="number")return[n,n+1];if(Array.isArray(n))return n.length===2?n:[n[0],n[1]];const{offset:e,source:t}=n;return[e,e+(typeof t=="string"?t.length:1)]}function oi(n){var i;let e="",t=!1,s=!1;for(let a=0;a<n.length;++a){const r=n[a];switch(r[0]){case"#":e+=(e===""?"":s?`

`:`
`)+(r.substring(1)||" "),t=!0,s=!1;break;case"%":((i=n[a+1])==null?void 0:i[0])!=="#"&&(a+=1),t=!1;break;default:t||(s=!0),t=!1}}return{comment:e,afterEmptyLine:s}}class to{constructor(e={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(t,s,i,a)=>{const r=Wt(t);a?this.warnings.push(new Pr(r,s,i)):this.errors.push(new Qt(r,s,i))},this.directives=new Me({version:e.version||"1.2"}),this.options=e}decorate(e,t){const{comment:s,afterEmptyLine:i}=oi(this.prelude);if(s){const a=e.contents;if(t)e.comment=e.comment?`${e.comment}
${s}`:s;else if(i||e.directives.docStart||!a)e.commentBefore=s;else if(he(a)&&!a.flow&&a.items.length>0){let r=a.items[0];pe(r)&&(r=r.key);const o=r.commentBefore;r.commentBefore=o?`${s}
${o}`:s}else{const r=a.commentBefore;a.commentBefore=r?`${s}
${r}`:s}}t?(Array.prototype.push.apply(e.errors,this.errors),Array.prototype.push.apply(e.warnings,this.warnings)):(e.errors=this.errors,e.warnings=this.warnings),this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:oi(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(e,t=!1,s=-1){for(const i of e)yield*this.next(i);yield*this.end(t,s)}*next(e){switch(e.type){case"directive":this.directives.add(e.source,(t,s,i)=>{const a=Wt(e);a[0]+=t,this.onError(a,"BAD_DIRECTIVE",s,i)}),this.prelude.push(e.source),this.atDirectives=!0;break;case"document":{const t=eo(this.options,this.directives,e,this.onError);this.atDirectives&&!t.directives.docStart&&this.onError(e,"MISSING_CHAR","Missing directives-end/doc-start indicator line"),this.decorate(t,!1),this.doc&&(yield this.doc),this.doc=t,this.atDirectives=!1;break}case"byte-order-mark":case"space":break;case"comment":case"newline":this.prelude.push(e.source);break;case"error":{const t=e.source?`${e.message}: ${JSON.stringify(e.source)}`:e.message,s=new Qt(Wt(e),"UNEXPECTED_TOKEN",t);this.atDirectives||!this.doc?this.errors.push(s):this.doc.errors.push(s);break}case"doc-end":{if(!this.doc){const s="Unexpected doc-end without preceding document";this.errors.push(new Qt(Wt(e),"UNEXPECTED_TOKEN",s));break}this.doc.directives.docEnd=!0;const t=cn(e.end,e.offset+e.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),t.comment){const s=this.doc.comment;this.doc.comment=s?`${s}
${t.comment}`:t.comment}this.doc.range[2]=t.offset;break}default:this.errors.push(new Qt(Wt(e),"UNEXPECTED_TOKEN",`Unsupported token ${e.type}`))}}*end(e=!1,t=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(e){const s=Object.assign({_directives:this.directives},this.options),i=new Vn(void 0,s);this.atDirectives&&this.onError(t,"MISSING_CHAR","Missing directives-end indicator line"),i.range=[0,t,t],this.decorate(i,!1),yield i}}}const ia="\uFEFF",aa="",ra="",_s="";function no(n){switch(n){case ia:return"byte-order-mark";case aa:return"doc-mode";case ra:return"flow-error-end";case _s:return"scalar";case"---":return"doc-start";case"...":return"doc-end";case"":case`
`:case`\r
`:return"newline";case"-":return"seq-item-ind";case"?":return"explicit-key-ind";case":":return"map-value-ind";case"{":return"flow-map-start";case"}":return"flow-map-end";case"[":return"flow-seq-start";case"]":return"flow-seq-end";case",":return"comma"}switch(n[0]){case" ":case"	":return"space";case"#":return"comment";case"%":return"directive-line";case"*":return"alias";case"&":return"anchor";case"!":return"tag";case"'":return"single-quoted-scalar";case'"':return"double-quoted-scalar";case"|":case">":return"block-scalar-header"}return null}function Ke(n){switch(n){case void 0:case" ":case`
`:case"\r":case"	":return!0;default:return!1}}const li=new Set("0123456789ABCDEFabcdef"),so=new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"),bn=new Set(",[]{}"),io=new Set(` ,[]{}
\r	`),ns=n=>!n||io.has(n);class ao{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer="",this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(e,t=!1){if(e){if(typeof e!="string")throw TypeError("source is not a string");this.buffer=this.buffer?this.buffer+e:e,this.lineEndPos=null}this.atEnd=!t;let s=this.next??"stream";for(;s&&(t||this.hasChars(1));)s=yield*this.parseNext(s)}atLineEnd(){let e=this.pos,t=this.buffer[e];for(;t===" "||t==="	";)t=this.buffer[++e];return!t||t==="#"||t===`
`?!0:t==="\r"?this.buffer[e+1]===`
`:!1}charAt(e){return this.buffer[this.pos+e]}continueScalar(e){let t=this.buffer[e];if(this.indentNext>0){let s=0;for(;t===" ";)t=this.buffer[++s+e];if(t==="\r"){const i=this.buffer[s+e+1];if(i===`
`||!i&&!this.atEnd)return e+s+1}return t===`
`||s>=this.indentNext||!t&&!this.atEnd?e+s:-1}if(t==="-"||t==="."){const s=this.buffer.substr(e,3);if((s==="---"||s==="...")&&Ke(this.buffer[e+3]))return-1}return e}getLine(){let e=this.lineEndPos;return(typeof e!="number"||e!==-1&&e<this.pos)&&(e=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=e),e===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[e-1]==="\r"&&(e-=1),this.buffer.substring(this.pos,e))}hasChars(e){return this.pos+e<=this.buffer.length}setNext(e){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=e,null}peek(e){return this.buffer.substr(this.pos,e)}*parseNext(e){switch(e){case"stream":return yield*this.parseStream();case"line-start":return yield*this.parseLineStart();case"block-start":return yield*this.parseBlockStart();case"doc":return yield*this.parseDocument();case"flow":return yield*this.parseFlowCollection();case"quoted-scalar":return yield*this.parseQuotedScalar();case"block-scalar":return yield*this.parseBlockScalar();case"plain-scalar":return yield*this.parsePlainScalar()}}*parseStream(){let e=this.getLine();if(e===null)return this.setNext("stream");if(e[0]===ia&&(yield*this.pushCount(1),e=e.substring(1)),e[0]==="%"){let t=e.length,s=e.indexOf("#");for(;s!==-1;){const a=e[s-1];if(a===" "||a==="	"){t=s-1;break}else s=e.indexOf("#",s+1)}for(;;){const a=e[t-1];if(a===" "||a==="	")t-=1;else break}const i=(yield*this.pushCount(t))+(yield*this.pushSpaces(!0));return yield*this.pushCount(e.length-i),this.pushNewline(),"stream"}if(this.atLineEnd()){const t=yield*this.pushSpaces(!0);return yield*this.pushCount(e.length-t),yield*this.pushNewline(),"stream"}return yield aa,yield*this.parseLineStart()}*parseLineStart(){const e=this.charAt(0);if(!e&&!this.atEnd)return this.setNext("line-start");if(e==="-"||e==="."){if(!this.atEnd&&!this.hasChars(4))return this.setNext("line-start");const t=this.peek(3);if((t==="---"||t==="...")&&Ke(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,t==="---"?"doc":"stream"}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!Ke(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){const[e,t]=this.peek(2);if(!t&&!this.atEnd)return this.setNext("block-start");if((e==="-"||e==="?"||e===":")&&Ke(t)){const s=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=s,yield*this.parseBlockStart()}return"doc"}*parseDocument(){yield*this.pushSpaces(!0);const e=this.getLine();if(e===null)return this.setNext("doc");let t=yield*this.pushIndicators();switch(e[t]){case"#":yield*this.pushCount(e.length-t);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,"flow";case"}":case"]":return yield*this.pushCount(1),"doc";case"*":return yield*this.pushUntil(ns),"doc";case'"':case"'":return yield*this.parseQuotedScalar();case"|":case">":return t+=yield*this.parseBlockScalarHeader(),t+=yield*this.pushSpaces(!0),yield*this.pushCount(e.length-t),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let e,t,s=-1;do e=yield*this.pushNewline(),e>0?(t=yield*this.pushSpaces(!1),this.indentValue=s=t):t=0,t+=yield*this.pushSpaces(!0);while(e+t>0);const i=this.getLine();if(i===null)return this.setNext("flow");if((s!==-1&&s<this.indentNext&&i[0]!=="#"||s===0&&(i.startsWith("---")||i.startsWith("..."))&&Ke(i[3]))&&!(s===this.indentNext-1&&this.flowLevel===1&&(i[0]==="]"||i[0]==="}")))return this.flowLevel=0,yield ra,yield*this.parseLineStart();let a=0;for(;i[a]===",";)a+=yield*this.pushCount(1),a+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(a+=yield*this.pushIndicators(),i[a]){case void 0:return"flow";case"#":return yield*this.pushCount(i.length-a),"flow";case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,"flow";case"}":case"]":return yield*this.pushCount(1),this.flowKey=!0,this.flowLevel-=1,this.flowLevel?"flow":"doc";case"*":return yield*this.pushUntil(ns),"flow";case'"':case"'":return this.flowKey=!0,yield*this.parseQuotedScalar();case":":{const r=this.charAt(1);if(this.flowKey||Ke(r)||r===",")return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),"flow"}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){const e=this.charAt(0);let t=this.buffer.indexOf(e,this.pos+1);if(e==="'")for(;t!==-1&&this.buffer[t+1]==="'";)t=this.buffer.indexOf("'",t+2);else for(;t!==-1;){let a=0;for(;this.buffer[t-1-a]==="\\";)a+=1;if(a%2===0)break;t=this.buffer.indexOf('"',t+1)}const s=this.buffer.substring(0,t);let i=s.indexOf(`
`,this.pos);if(i!==-1){for(;i!==-1;){const a=this.continueScalar(i+1);if(a===-1)break;i=s.indexOf(`
`,a)}i!==-1&&(t=i-(s[i-1]==="\r"?2:1))}if(t===-1){if(!this.atEnd)return this.setNext("quoted-scalar");t=this.buffer.length}return yield*this.pushToIndex(t+1,!1),this.flowLevel?"flow":"doc"}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let e=this.pos;for(;;){const t=this.buffer[++e];if(t==="+")this.blockScalarKeep=!0;else if(t>"0"&&t<="9")this.blockScalarIndent=Number(t)-1;else if(t!=="-")break}return yield*this.pushUntil(t=>Ke(t)||t==="#")}*parseBlockScalar(){let e=this.pos-1,t=0,s;e:for(let a=this.pos;s=this.buffer[a];++a)switch(s){case" ":t+=1;break;case`
`:e=a,t=0;break;case"\r":{const r=this.buffer[a+1];if(!r&&!this.atEnd)return this.setNext("block-scalar");if(r===`
`)break}default:break e}if(!s&&!this.atEnd)return this.setNext("block-scalar");if(t>=this.indentNext){this.blockScalarIndent===-1?this.indentNext=t:this.indentNext=this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{const a=this.continueScalar(e+1);if(a===-1)break;e=this.buffer.indexOf(`
`,a)}while(e!==-1);if(e===-1){if(!this.atEnd)return this.setNext("block-scalar");e=this.buffer.length}}let i=e+1;for(s=this.buffer[i];s===" ";)s=this.buffer[++i];if(s==="	"){for(;s==="	"||s===" "||s==="\r"||s===`
`;)s=this.buffer[++i];e=i-1}else if(!this.blockScalarKeep)do{let a=e-1,r=this.buffer[a];r==="\r"&&(r=this.buffer[--a]);const o=a;for(;r===" ";)r=this.buffer[--a];if(r===`
`&&a>=this.pos&&a+1+t>o)e=a;else break}while(!0);return yield _s,yield*this.pushToIndex(e+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){const e=this.flowLevel>0;let t=this.pos-1,s=this.pos-1,i;for(;i=this.buffer[++s];)if(i===":"){const a=this.buffer[s+1];if(Ke(a)||e&&bn.has(a))break;t=s}else if(Ke(i)){let a=this.buffer[s+1];if(i==="\r"&&(a===`
`?(s+=1,i=`
`,a=this.buffer[s+1]):t=s),a==="#"||e&&bn.has(a))break;if(i===`
`){const r=this.continueScalar(s+1);if(r===-1)break;s=Math.max(s,r-2)}}else{if(e&&bn.has(i))break;t=s}return!i&&!this.atEnd?this.setNext("plain-scalar"):(yield _s,yield*this.pushToIndex(t+1,!0),e?"flow":"doc")}*pushCount(e){return e>0?(yield this.buffer.substr(this.pos,e),this.pos+=e,e):0}*pushToIndex(e,t){const s=this.buffer.slice(this.pos,e);return s?(yield s,this.pos+=s.length,s.length):(t&&(yield""),0)}*pushIndicators(){switch(this.charAt(0)){case"!":return(yield*this.pushTag())+(yield*this.pushSpaces(!0))+(yield*this.pushIndicators());case"&":return(yield*this.pushUntil(ns))+(yield*this.pushSpaces(!0))+(yield*this.pushIndicators());case"-":case"?":case":":{const e=this.flowLevel>0,t=this.charAt(1);if(Ke(t)||e&&bn.has(t))return e?this.flowKey&&(this.flowKey=!1):this.indentNext=this.indentValue+1,(yield*this.pushCount(1))+(yield*this.pushSpaces(!0))+(yield*this.pushIndicators())}}return 0}*pushTag(){if(this.charAt(1)==="<"){let e=this.pos+2,t=this.buffer[e];for(;!Ke(t)&&t!==">";)t=this.buffer[++e];return yield*this.pushToIndex(t===">"?e+1:e,!1)}else{let e=this.pos+1,t=this.buffer[e];for(;t;)if(so.has(t))t=this.buffer[++e];else if(t==="%"&&li.has(this.buffer[e+1])&&li.has(this.buffer[e+2]))t=this.buffer[e+=3];else break;return yield*this.pushToIndex(e,!1)}}*pushNewline(){const e=this.buffer[this.pos];return e===`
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
`;function oe(n){if(/^[a-z]+:\/\//i.test(n)||n.startsWith("data:")||n.startsWith("blob:"))return n;const e="/engine/",t=e.endsWith("/")?e:`${e}/`,s=n.startsWith("/")?n.slice(1):n;return`${t}${s}`}function la(n,e,t){const s=n.indexOf("#"),i=s>=0?n.slice(0,s):n,a=s>=0?n.slice(s):"",r=new RegExp(`([?&])${po(e)}=[^&#]*`);if(r.test(i))return`${i.replace(r,`$1${e}=${encodeURIComponent(t)}`)}${a}`;const o=i.includes("?")?"&":"?";return`${i}${o}${e}=${encodeURIComponent(t)}${a}`}function po(n){return n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}const go=nt(uo),yo=nt(fo),ss=nt(ho),bo=nt(mo),Lt=Object.entries(go).map(([n,e])=>{var r,o,l;const t=vo(ss[n]),s=(((r=ss[n])==null?void 0:r.results)??[]).map(wo),i=((o=bo[n])==null?void 0:o.liveStats)??[],a=yo[n]??{};return{id:n,label:e.label,placeholderImage:oe(e.placeholderImage),parameterSubtitle:e.parameterSubtitle,metadata:{results:s,summaryStats:t.map(Ss),liveStats:i.map(Ss),morphologyChecklist:(l=ss[n])==null?void 0:l.morphologyChecklist},parameters:Object.entries(a).map(([c,u])=>{const d=u.quali_labels,h=d!==void 0&&d.length>0,g=h?0:u.min,y=h?d.length-1:u.max,m=h?1:u.step??_o(u.min,u.max),p=h?Math.floor(d.length/2):u.log_scale?Math.sqrt(u.min*u.max):So(u.min,u.max);return{id:c,label:u.label,unit:u.unit??"",min:g,max:y,step:m,fallbackValue:p,description:u.description,valueScale:u.value_scale,displayUnit:u.display_unit,displayFormat:u.display_format,displaySignificantFigures:u.display_significant_figures,logScale:u.log_scale,qualiLabels:d,primary:u.primary??!0}}),views:(e.views??[]).map(c=>({id:c.id,label:c.label,icon:c.icon,audio:c.audio??!1,description:c.description}))}});function vo(n){if(!n)return[];const e=[];for(const t of n.resources??[])e.push({...t,section:"resources"});for(const t of n.simulationStats??[])e.push({...t,section:"simulationStats"});return n.similarityScore&&e.push({id:"similarityScore",value:n.similarityScore.value}),e}function Ss(n){return{id:n.id,label:n.label,section:n.section,value:n.value,unit:n.unit,description:n.description,live:n.live??!1,liveKey:n.live_key,fromVideo:n.from_video??!1,videoKey:n.video_key,scaleWithTime:n.scale_with_time??!1,integer:n.integer??!1,valueScale:n.value_scale,displayFormat:n.display_format,precision:n.precision}}function wo(n){return{...Ss(n),target:n.target}}function _o(n,e){const s=Math.max(e-n,1e-9)/100,i=10**Math.floor(Math.log10(s)),a=s/i;let r=1;return a<=1?r=1:a<=2?r=2:a<=5?r=5:r=10,r*i}function So(n,e){return n+(e-n)/2}const ca="universe-engine-theme",ua=[{id:"glass",label:"Glass",icon:"[ ]"},{id:"matrix",label:"Matrix",icon:"[#]"},{id:"hal",label:"HAL 9000",icon:"( )"},{id:"nostromo",label:"Nostromo",icon:"[=]"},{id:"tron",label:"Tron",icon:"<>"}];function ko(){const n=localStorage.getItem(ca);return Io(n)?n:"glass"}function is(n){document.documentElement.setAttribute("data-theme",n),localStorage.setItem(ca,n)}function Eo(n,e,t){const s=document.createElement("div");s.className="theme-picker";const i=new Map;for(const r of ua){const o=document.createElement("button");o.className="theme-picker__option",o.type="button",o.innerHTML=`
      <span class="theme-picker__icon">${r.icon}</span>
      <span class="theme-picker__label">${r.label}</span>
    `,o.addEventListener("click",()=>{a(r.id),t(r.id)}),s.appendChild(o),i.set(r.id,o)}n.appendChild(s),a(e);function a(r){for(const[o,l]of i.entries()){const c=o===r;l.classList.toggle("active",c),l.setAttribute("aria-pressed",String(c))}}return{setActive:a}}function Io(n){return ua.some(e=>e.id===n)}let Le=null,We="primary";function Lo(n,e=null){Le={primaryBase:n.replace(/\/+$/,""),backupBase:e?e.replace(/\/+$/,""):null}}function No(){Le=null,We="primary"}function Co(n){We=n}function Ao(n){return n==="local"?{mode:"local",base:null}:Le?{mode:We,base:da()}:{mode:"primary",base:null}}function Ge(n){if(!Le)return n;const e=da();if(!e)return n;if(/^https?:\/\//i.test(n)){const t=new URL(n);return!fi(t,Le.primaryBase)&&(!Le.backupBase||!fi(t,Le.backupBase))?n:hi(e,`${t.pathname}${t.search}${t.hash}`)}return hi(e,n)}async function at(n,e){const t=Ge(n),s=!!(Le!=null&&Le.backupBase)&&We==="primary";try{const i=await fetch(t,e);if(i.ok||!s)return i;const a=await di(n,e);return a.ok&&(We="backup"),a}catch(i){if(!s)throw i;const a=await di(n,e);return a.ok&&(We="backup"),a}}function da(){return Le?We==="backup"&&Le.backupBase?Le.backupBase:Le.primaryBase:null}async function di(n,e){if(!(Le!=null&&Le.backupBase))throw new Error("Backup asset host is not configured.");const t=We;We="backup";try{const s=await fetch(Ge(n),e);return s.ok||(We=t),s}catch(s){throw We=t,s}}function fi(n,e){const t=new URL(e);return n.origin===t.origin}function hi(n,e){return`${n}${e.startsWith("/")?"":"/"}${e}`}function To(n,e){const t=document.createElement("div");t.className="viewport";const s=document.createElement("video");s.className="viewport__media is-empty",s.crossOrigin="anonymous",s.src=e,s.loop=!1,s.muted=!0,s.playsInline=!0,s.preload="auto",s.setAttribute("aria-label","Simulation output"),t.appendChild(s),n.appendChild(t);let i,a,r,o=new Set,l=!1;const c=new Map,u=new Map,d=new Map;let h=null,g=null;const y=document.createElement("canvas"),m=y.getContext("2d");s.addEventListener("play",()=>r==null?void 0:r(!1)),s.addEventListener("pause",()=>r==null?void 0:r(!0)),s.addEventListener("ended",()=>r==null?void 0:r(!0)),s.addEventListener("timeupdate",()=>{!i||!Number.isFinite(s.duration)||s.duration<=0||i(s.currentTime/s.duration)}),s.addEventListener("ended",()=>{a==null||a()});let p=s.playbackRate;function k(){h&&(URL.revokeObjectURL(h),h=null)}function v(C,$={}){const z=u.get(C);z&&(u.delete(C),$={...$,ownedObjectUrl:!0},C=z),s.classList.add("fade-out"),window.setTimeout(()=>{if(s.src.endsWith(C)){s.classList.remove("fade-out");return}const Q=s.muted,w=$.seekFraction;k(),g=null,h=$.ownedObjectUrl?C:null,s.src=C,s.load(),s.onloadeddata=()=>{if(s.muted=Q,w!==void 0&&Number.isFinite(s.duration)&&s.duration>0){const O=Math.max(0,Math.min(.999,w));s.currentTime=O*s.duration}else s.currentTime=0;s.playbackRate=p,s.classList.remove("fade-out"),$.autoplay&&s.play().catch(()=>{})}},120)}function I(C){s.muted=C}async function _(){await s.play()}function N(){s.pause()}function L(){s.classList.add("is-empty")}function A(){s.removeAttribute("src"),s.load(),g=null}function b(){s.classList.remove("is-empty")}function M(C){if(!Number.isFinite(s.duration)||s.duration<=0)return;const $=Math.max(0,Math.min(1,C));s.currentTime=$*s.duration}function G(){s.currentTime=0,i==null||i(0)}function x(C=8e3){return s.readyState>=HTMLMediaElement.HAVE_CURRENT_DATA?Promise.resolve():new Promise($=>{const z=()=>{w(),$()},Q=window.setTimeout(()=>{w(),$()},Math.max(0,C));function w(){window.clearTimeout(Q),s.removeEventListener("loadeddata",z)}s.addEventListener("loadeddata",z,{once:!0})})}function j(C,$=8e3){const z=Math.max(0,C);return z===0||K(z)?Promise.resolve():new Promise(Q=>{const w=()=>{K(z)&&(V(),Q())},O=window.setTimeout(()=>{V(),Q()},Math.max(0,$));function V(){window.clearTimeout(O),s.removeEventListener("progress",w),s.removeEventListener("canplay",w),s.removeEventListener("loadeddata",w)}s.addEventListener("progress",w),s.addEventListener("canplay",w),s.addEventListener("loadeddata",w),w()})}function q(C=250){return!s.seeking&&s.readyState>=HTMLMediaElement.HAVE_CURRENT_DATA?Promise.resolve():new Promise($=>{const z=()=>{s.seeking||s.readyState<HTMLMediaElement.HAVE_CURRENT_DATA||(w(),$())},Q=window.setTimeout(()=>{w(),$()},Math.max(0,C));function w(){window.clearTimeout(Q),s.removeEventListener("seeked",z),s.removeEventListener("canplay",z),s.removeEventListener("loadeddata",z)}s.addEventListener("seeked",z),s.addEventListener("canplay",z),s.addEventListener("loadeddata",z),z()})}function K(C){const $=s.currentTime;for(let z=0;z<s.buffered.length;z+=1){const Q=s.buffered.start(z),w=s.buffered.end(z);if(!($<Q||$>w))return w-$>=C}return!1}function ge(C){o=new Set(C.filter(Boolean).filter($=>$!==s.currentSrc)),l||F()}function ie(){l=!0,X(),ve()}function E(){if(!l){F();return}l=!1,F()}function F(){for(const[C,$]of c.entries())o.has(C)||($.removeAttribute("src"),$.load(),c.delete(C));for(const[C,$]of d.entries())o.has(C)||($.abort(),d.delete(C));for(const C of o){if(!c.has(C)){const $=document.createElement("video");$.preload="auto",$.crossOrigin="anonymous",$.muted=!0,$.playsInline=!0,$.src=Ge(C),$.load(),c.set(C,$)}u.has(C)||d.has(C)||le(C)}}function X(){for(const C of c.values())C.removeAttribute("src"),C.load();c.clear()}function ve(){for(const C of d.values())C.abort();d.clear()}function le(C){const $=new AbortController;d.set(C,$);const z=la(C,"_",`${Date.now()}`);at(z,{signal:$.signal}).then(async Q=>{if(!Q.ok)return;const w=await Q.blob();o.has(C)&&u.set(C,URL.createObjectURL(w))}).catch(Q=>{Q instanceof DOMException&&Q.name}).finally(()=>{d.get(C)===$&&d.delete(C)})}function we(){o.clear(),l=!1,X(),ve();for(const C of u.values())URL.revokeObjectURL(C);u.clear()}function ye(C){return u.get(C)??null}function fe(){if(!(!m||s.readyState<2||s.videoWidth===0||s.videoHeight===0)){y.width=s.videoWidth,y.height=s.videoHeight;try{m.drawImage(s,0,0,y.width,y.height),g=y.toDataURL("image/jpeg",.85)}catch{g=null}}}function ce(){return fe(),g}function ue(C){i=C}function _e(C){a=C}return{setSource:v,setMuted:I,play:_,pause:N,hideMedia:L,clearSource:A,showMedia:b,seekToFraction:M,resetPlayback:G,waitForLoadedData:x,waitForBufferedAhead:j,waitForSeekSettled:q,onTimeUpdate:ue,onEnded:_e,getDurationSeconds:()=>Number.isFinite(s.duration)?s.duration:0,getCurrentTimeSeconds:()=>Number.isFinite(s.currentTime)?s.currentTime:0,getPlaybackFraction:()=>!Number.isFinite(s.duration)||s.duration<=0?0:s.currentTime/s.duration,isPaused:()=>s.paused,setPlaybackRate:C=>{p=C,s.playbackRate=C},getPlaybackRate:()=>p,onPlayStateChange:C=>{r=C},getElement:()=>t,prewarmSources:ge,suspendPrewarming:ie,resumePrewarming:E,clearPrewarmedSources:we,getPrewarmedBlobUrl:ye,captureFrame:ce}}const Mo=[.25,.5,1,2];function Oo(n,e={}){const{onChange:t,onTogglePlay:s,onSpeedChange:i,onSummaryClick:a,onAudioToggle:r,onScrubStart:o,onScrubEnd:l,initialSpeed:c=1}=e,u=document.createElement("div");let d=!1;u.className="timeline";const h=document.createElement("div");h.className="timeline__bar-row";const g=document.createElement("div");g.className="timeline__audio is-hidden";const y=document.createElement("button");y.className="timeline__audio-btn",y.type="button",y.setAttribute("aria-label","Toggle audio mute"),y.innerHTML=xo(),y.addEventListener("click",()=>r==null?void 0:r()),g.appendChild(y);const m=document.createElement("button");m.className="timeline__play-btn",m.type="button",m.setAttribute("aria-label","Toggle playback"),m.addEventListener("click",()=>s==null?void 0:s());const p=document.createElement("input");p.className="timeline__slider",p.type="range",p.min="0",p.max="1000",p.step="1",p.value="0",p.style.setProperty("--fill","0%"),p.setAttribute("aria-label","Simulation time");const k=document.createElement("div");k.className="timeline__speed";const v=document.createElement("button");v.className="timeline__speed-btn",v.type="button",v.setAttribute("aria-label","Playback speed"),v.addEventListener("click",()=>{k.classList.toggle("open")});const I=document.createElement("div");I.className="timeline__speed-menu";for(const b of Mo){const M=document.createElement("button");M.className="timeline__speed-option",M.type="button",M.textContent=as(b),M.addEventListener("click",()=>{k.classList.remove("open"),i==null||i(b)}),I.appendChild(M)}k.appendChild(v),k.appendChild(I);const _=document.createElement("button");_.className="timeline__summary-btn",_.type="button",_.setAttribute("aria-label","View run summary"),_.textContent="ⓘ",_.addEventListener("click",()=>a==null?void 0:a()),h.appendChild(g),h.appendChild(m),h.appendChild(p),h.appendChild(k),h.appendChild(_);let N=null,L=null;return p.addEventListener("input",()=>{const b=parseInt(p.value,10)/1e3;p.style.setProperty("--fill",`${b*100}%`),N=b,L===null&&(L=requestAnimationFrame(()=>{if(L=null,N===null)return;const M=N;N=null,t==null||t(M)}))}),p.addEventListener("pointerdown",()=>{d||(d=!0,o==null||o())}),p.addEventListener("pointerup",()=>{d&&(d=!1,l==null||l())}),p.addEventListener("change",()=>{d&&(d=!1,l==null||l())}),document.addEventListener("click",b=>{k.contains(b.target)||k.classList.remove("open")}),u.appendChild(h),n.appendChild(u),A(c),{setPosition(b){const M=Math.max(0,Math.min(1,b));p.value=String(Math.round(M*1e3)),p.style.setProperty("--fill",`${M*100}%`)},setPlaying(b){m.textContent=b?"❚❚︎":"▶︎",m.classList.toggle("is-paused",!b),m.setAttribute("aria-label",b?"Pause":"Play")},setSpeed(b){A(b)},setAudioVisible(b){g.hidden=!b,g.classList.toggle("is-hidden",!b)},setMuted(b){y.classList.toggle("is-muted",b),y.setAttribute("aria-label",b?"Unmute audio":"Mute audio")}};function A(b){v.textContent=as(b);for(const M of I.children)M.classList.toggle("is-active",M.textContent===as(b))}}function as(n){return`x${n}`}function xo(){return`
    <svg class="timeline__audio-icon" viewBox="0 0 24 24" fill="none"
         stroke="currentColor" stroke-width="1.5"
         stroke-linecap="round" stroke-linejoin="round"
         aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path class="timeline__audio-waves" d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path class="timeline__audio-waves" d="M19.07 4.93a10 10 0 0 1 0 14.14" />
      <line class="timeline__audio-mute-x" x1="3" y1="3" x2="21" y2="21"
            stroke="currentColor" stroke-width="2" />
    </svg>`}function Po(n,e){const t=Math.min(fa(e),2);return n.toFixed(t)}function Be(n,e){return e?`${n} ${e}`:n}function Dn(n){const e=Math.abs(n),t=n<0?"−":"";return Number.isFinite(n)?e<1e3?Yt(n):e<1e6?`${t}${Yt(n/1e3)}k`:e<1e9?`${t}${Yt(n/1e6)}M`:e<1e12?`${t}${Yt(n/1e9)}B`:`${t}${Yt(n/1e12)}T`:String(n)}function Yt(n){return n.toFixed(1).replace(new RegExp("\\.0+$|(?<=\\..*?)0+$","g"),"").replace(/\.$/,"")}function Ro(n,e={}){const t=n.trim();if(t.length===0)return n;const s=Number(t);if(!Number.isFinite(s))return n;const i=s*(e.scale??1);return e.integer?Math.max(0,Math.round(i)).toLocaleString(void 0):i.toFixed(2).replace(new RegExp("\\.0+$|(?<=\\..*?)0+$","g"),"").replace(/\.$/,"")}function Cn(n,e={}){const t=n.trim();if(t.length===0)return n;const s=Number(t);if(!Number.isFinite(s))return n;const i=e.mode??"float",a=s*(e.scale??1);if(i==="integer")return Math.round(a).toLocaleString(void 0);if(i==="scientific"||i==="compact")return Dn(a);const r=Math.max(0,e.precision??2);return a.toFixed(r).replace(new RegExp("\\.0+$|(?<=\\..*?)0+$","g"),"").replace(/\.$/,"")}function mt(n,e,t={}){const s=t.scale??1,i=n*s,a=e*s;return t.format==="qualitative"?String(Math.round(n)):t.format==="compact"||t.format==="scientific"?Dn(i):Po(i,a)}function fa(n){const e=String(n),t=e.indexOf(".");return t===-1?0:e.length-t-1}function $o(n){const e=document.createElement("aside");e.className="data-panel";const t=document.createElement("div");return t.className="data-panel__metrics",e.appendChild(t),n.appendChild(e),{update(s,i,a={}){t.innerHTML="";const r=Fo(s,i,a);for(const o of s.metadata.liveStats){const l=Uo(o,r),c=document.createElement("div");c.className="data-panel__metric",c.innerHTML=`
          <span class="data-panel__metric-label">${l.label}</span>
          <span class="data-panel__metric-value">${l.value}</span>
        `,t.appendChild(c)}}}}function Fo(n,e,t){const s=Object.fromEntries(n.parameters.map(a=>[a.id,{label:a.label,value:a.displayFormat==="qualitative"&&a.qualiLabels?a.qualiLabels[Math.round(e[a.id]??a.fallbackValue)]??"--":mt(e[a.id]??a.fallbackValue,a.step,{scale:a.valueScale,format:a.displayFormat,significantFigures:a.displaySignificantFigures})}])),i={scale:{label:"Scale",value:n.label},parameters:{label:"Parameters",value:String(n.parameters.length)}};return{...s,...i,...Object.fromEntries(Object.entries(t).map(([a,r])=>[a,{label:Bo(a),value:r}]))}}function Bo(n){return n.replace(/_/g," ").replace(/([a-z0-9])([A-Z])/g,"$1 $2")}function Uo(n,e){const t=e[n.id]??{label:n.id,value:"--"},s=n.liveKey??n.id,i=e[s],a=Vo((i==null?void 0:i.value)??t.value??"--",n,!!i);return{label:n.label??(i==null?void 0:i.label)??t.label,value:Be(a,n.unit)}}function Vo(n,e,t){if(n==="--")return n;const s=Number(n);if(!Number.isFinite(s))return n;const i=e.valueScale??1,a=s*i;return typeof e.precision=="number"&&!e.integer?a.toFixed(Math.max(0,e.precision)):t?e.integer?Dn(Math.round(a)):Do(a):e.integer?Math.max(0,Math.round(a)).toLocaleString(void 0):Ro(n,{integer:e.integer})}function Do(n){const e=Math.abs(n),t=n<0?"−":"";return e<1e3?n.toFixed(2):e<1e6?`${t}${(e/1e3).toFixed(2)}k`:e<1e9?`${t}${(e/1e6).toFixed(2)}M`:e<1e12?`${t}${(e/1e9).toFixed(2)}B`:`${t}${(e/1e12).toFixed(2)}T`}function ha(){const n=oe("assets/2-McAlpine.webp"),e=document.createElement("div"),t=document.createElement("button");t.className="view-switcher__info entry-overlay__info-button",t.type="button",t.setAttribute("aria-label","About this experience"),t.appendChild(jo()),e.className="sci-modal is-hidden",e.innerHTML=`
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
  `)}const qo={planetary:"Smash a planet into the early Earth.  Can you make the Moon?",cosmos:"Take control of the fundamental laws of the Universe",galaxy:"Explore the boundless diversity of galaxies in the Universe"};function Ko(n,e,t){const s=oe("assets/banner-1600.webp"),i=[`${oe("assets/banner-960.webp")} 960w`,`${oe("assets/banner-1600.webp")} 1600w`].join(", "),a=document.createElement("section");a.className="overlay overlay--entry",a.hidden=!0,a.classList.add("is-hidden");const r=document.createElement("div");r.className="entry-overlay",r.innerHTML=`
    <div class="entry-overlay__banner-frame" aria-hidden="true">
      <img class="entry-overlay__banner" src="${s}" srcset="${i}" sizes="(max-width: 640px) 100vw, 38rem" width="1600" height="381" alt="" loading="eager" fetchpriority="high" decoding="async" />
    </div>
    <p class="entry-overlay__eyebrow">Universe Engine</p>
    <h1 class="entry-overlay__title">Choose a cosmic scale</h1>
  `;const o=document.createElement("div");o.className="entry-overlay__actions";function l(h){o.innerHTML="";for(const g of h){const y=document.createElement("button");y.className="entry-overlay__button",y.type="button";const m=qo[g.id]??"Explore this simulation scale.";y.innerHTML=`
        <span class="entry-overlay__button-label">${g.label}</span>
        <span class="entry-overlay__button-description">${m}</span>
      `,y.addEventListener("click",()=>t(g)),o.appendChild(y)}}l(e);const{infoButton:c,infoModal:u,close:d}=ha();return r.appendChild(o),a.appendChild(r),a.appendChild(c),a.appendChild(u),n.appendChild(a),{show(){a.hidden=!1,a.classList.remove("is-hidden")},hide(){d(),a.hidden=!0,a.classList.add("is-hidden")},setSimulationClasses(h){l(h)}}}function Go(n,e,t,s){const i=Object.fromEntries(n.metadata.results.map(_=>[_.id,_.target])),a=n.metadata.results.map(_=>{const N=os(n,e,s,_.id);return N===null?null:{id:_.id,value:N,target:_.target}}).filter(_=>_!==null),r=n.parameters.filter(_=>i[_.id]!==void 0).map(_=>{const N=e[_.id]??_.fallbackValue,L=i[_.id]??_.fallbackValue;return Math.abs(N-L)/Math.max(_.max-_.min,1e-9)}),o=r.reduce((_,N)=>_+N,0)/Math.max(r.length,1),l=zo(a),c=((s==null?void 0:s.carbonBurnt)??.8+o*4.2).toFixed(2),u=(s==null?void 0:s.computeUsed)??18+o*46,d=(s==null?void 0:s.memoryUsed)??12+o*84,h=`${rs(u,1)} CPU-hrs
${rs(d,1)} GB`,g=String(n.parameters.length),y=`${(o*100).toFixed(1)}%`,m=String(n.parameters.length+6),p="Present",k=Yo((s==null?void 0:s.wallclockSeconds)??t),v=mi(pi(os(n,e,s,"moon_iron"))),I=mi(pi(os(n,e,s,"proto_earth_in_moon")));return{scale:{label:"Scale",value:n.label},parameters:{label:"Parameters",value:g},runtime:{label:"Total Runtime",value:k},similarityScore:{label:"Similarity Score",value:`${l}/100`},bestFitDelta:{label:"Best-Fit Delta",value:y},carbonBurnt:{label:"Carbon Burnt",value:c},computeUsed:{label:"Compute Used",value:h},memoryUsed:{label:"Memory Used",value:rs(d,1)},simulationVolume:{label:"Simulation Volume",value:`25³ Mpc³
81.5M³ ly³`},particlesUpdated:{label:"Particle updates",value:s?Wo(s.particlesUpdated):"--"},moon_iron_percent:{label:"Iron in Moon",value:v},proto_earth_in_moon_percent:{label:"Proto-Earth in Moon",value:I},audioTrack:{label:"Audio Track",value:p},terminalLines:{label:"Terminal Lines",value:m},...Object.fromEntries(Object.entries((s==null?void 0:s.summaryMetrics)??{}).map(([_,N])=>[_,{label:N.label,value:N.value}]))}}function Wo(n){return String(Math.max(0,n))}function Yo(n){return(Math.max(0,n)/3600).toFixed(2).replace(new RegExp("\\.0+$|(?<=\\..*?)0+$","g"),"").replace(/\.$/,"")}function rs(n,e){return n.toFixed(e).replace(new RegExp("\\.0+$|(?<=\\..*?)0+$","g"),"").replace(/\.$/,"")}function os(n,e,t,s){var l,c;const i=n.parameters.find(u=>u.id===s);if(i)return e[s]??i.fallbackValue;const a=(l=t==null?void 0:t.summaryMetrics[`${s}_bar`])==null?void 0:l.value;if(a!==void 0){const u=Number(a);if(Number.isFinite(u))return u}const r=(c=t==null?void 0:t.summaryMetrics[s])==null?void 0:c.value;if(r!==void 0){const u=Number(r);if(Number.isFinite(u))return u}const o=t==null?void 0:t.parameterValues[s];return typeof o=="number"&&Number.isFinite(o)?o:null}function mi(n){return n===null?"--":n.toFixed(1)}function pi(n){return n===null?null:Math.max(0,(1-Math.abs(n-1))*100)}function zo(n){if(n.length===0)return 0;const e=n.reduce((t,s)=>t+Math.max(0,1-Math.abs(s.value/Math.max(s.target,1e-9)-1)),0);return Math.round(e/n.length*100)}const ks={TYPING_MS_PER_CHAR:3.5,MIN_TERMINAL_TIME_MS:3e3,FINAL_PAUSE_MS:500},Jo={HIDE_AFTER_MS:980},ma="https://media.universemakers.org/engine/run-manifest.json",ls="https://pub-e00201311979473b8a30e279dcc56838.r2.dev/engine/run-manifest.json",Xo="https://api.universemakers.org/api/track-run",Qo=`# Target messages for scientific bar detail popups, shown when a bar is tapped.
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
`,gi=(()=>{const n=nt(Qo),e={};for(const t of Object.values(n))for(const[s,i]of Object.entries(t))e[s]=i;return e})(),An="#4CD98A",Es="#E8951C",pa="#D7372A",ga=.2,ya=.5,yi=2;function ba(n){const e=Math.abs(n-1);return e<=ga?{word:"On target",colour:An}:e<=ya?{word:n>1?"Too high":"Too low",colour:Es}:{word:n>1?"Way too high":"Way too low",colour:pa}}function Zo(n){const e=Math.abs(n-1),t=n>=1;return e<=ga?t?"greenHigh":"greenLow":e<=ya?t?"amberHigh":"amberLow":t?"redHigh":"redLow"}function el(n){return Math.min(Math.max(n,0),yi)/yi*100}function tl(n){return n>=85?{word:"Almost perfect",colour:An}:n>=65?{word:"Really close",colour:An}:n>=45?{word:"Getting there",colour:Es}:n>=25?{word:"Not quite",colour:Es}:{word:"Way off - try again",colour:pa}}function nl(n,e,t){var r,o;const s=Zo(t),i=((r=gi[n])==null?void 0:r[s])??((o=gi[e])==null?void 0:o[s]);return i||(ba(t).colour===An?`${e} is very close to the target value for this simulation.`:t<1?`${e} is below the target value for this simulation.`:`${e} is above the target value for this simulation.`)}function sl(n,e,t){return n.metadata.results.map(s=>{var u;const i=il(s,n,e,t);if(i===null)return null;const a=i/Math.max(s.target,1e-9),r=Is((u=t==null?void 0:t.summaryMetrics[s.id])==null?void 0:u.value)??i,o=al(s,n,t),l=nl(s.id,o,a),c=Be(va(String(r),s),s.unit);return{id:s.id,label:o,value:a,rawValue:i,formattedValue:c,detail:l}}).filter(s=>s!==null)}function il(n,e,t,s){var c,u;const i=n.id,a=e.parameters.find(d=>d.id===i);if(a)return t[i]??a.fallbackValue;const r=Is((c=s==null?void 0:s.summaryMetrics[`${i}_bar`])==null?void 0:c.value);if(r!==null)return r;const o=Is((u=s==null?void 0:s.summaryMetrics[i])==null?void 0:u.value);if(o!==null)return o;const l=s==null?void 0:s.parameterValues[i];return typeof l=="number"&&Number.isFinite(l)?l:null}function al(n,e,t){var i,a;const s=n.id;return n.label??((i=e.parameters.find(r=>r.id===s))==null?void 0:i.label)??((a=t==null?void 0:t.summaryMetrics[s])==null?void 0:a.label)??s}function Is(n){if(n===void 0)return null;const e=Number(n);return Number.isFinite(e)?e:null}function rl(n){if(n.length===0)return 0;const e=n.reduce((t,s)=>t+Math.max(0,1-Math.abs(s.value-1)),0);return Math.round(e/n.length*100)}function ol(n,e){const t=document.createElement("section");t.className="overlay overlay--summary",t.hidden=!0,t.classList.add("is-hidden");let s;const i=document.createElement("div");i.className="summary-overlay";const a=document.createElement("div"),r=document.createElement("div");a.className="summary-overlay__header",r.className="summary-overlay__content";const o=document.createElement("p");o.className="summary-overlay__title",o.textContent="Run Summary";const l=document.createElement("p");l.className="summary-overlay__hint",l.textContent="Select any card for more details",a.appendChild(o),a.appendChild(l);const c=document.createElement("div");c.className="summary-overlay__actions";const u=document.createElement("button");u.className="summary-overlay__button",u.type="button",u.innerHTML='<span class="long-label">Continue Visualising</span><span class="short-label">Continue</span>';const d=document.createElement("button"),h=document.createElement("button"),g=document.createElement("button");d.className="summary-overlay__button summary-overlay__button--primary",d.type="button",d.innerHTML='<span class="long-label">New Parameters</span><span class="short-label">New</span>',h.className="summary-overlay__button",h.type="button",h.textContent="Gallery",g.className="summary-overlay__button",g.type="button",g.textContent="Home",g.hidden=!e.showHome,u.addEventListener("click",e.onReplay),d.addEventListener("click",e.onParameters),h.addEventListener("click",e.onGallery),g.addEventListener("click",e.onHome),c.appendChild(d),c.appendChild(u),c.appendChild(h),c.appendChild(g),i.appendChild(a),i.appendChild(r),i.appendChild(c),t.appendChild(i);const y=document.createElement("div");y.className="sci-modal is-hidden",y.innerHTML=`
    <div class="sci-modal__card">
      <button class="sci-modal__close" type="button" aria-label="Close">&#10005;</button>
      <div class="sci-modal__title"></div>
      <div class="sci-modal__verdict"></div>
      <div class="sci-modal__body"></div>
    </div>
  `,t.appendChild(y),n.appendChild(t);const m=y.querySelector(".sci-modal__title"),p=y.querySelector(".sci-modal__verdict"),k=y.querySelector(".sci-modal__body"),v=y.querySelector(".sci-modal__close"),I=new Set;let _=!1,N=null,L=null;function A(x){const j=ba(x.value);m.textContent=x.label,p.textContent=j.word,p.style.color=j.colour,p.hidden=!1,k.textContent=x.detail,y.classList.remove("is-hidden")}function b(x,j){m.textContent=x,p.hidden=!0,k.textContent=j,y.classList.remove("is-hidden")}function M(){y.classList.add("is-hidden")}v.addEventListener("click",M),y.addEventListener("click",x=>{x.target===y&&M()}),t.addEventListener("click",x=>{x.target===t&&e.onReplay()});function G(x,j){const q=document.createElement("div");q.className=`${x.className} panel`,q.innerHTML=`<p class="sci-section__title">${x.title}</p>`;const K=document.createElement("div"),ge=x.singleRow?Math.max(1,x.stats.length):Math.max(1,Math.min(x.stats.length,x.maxColumns));K.className="metric-grid",x.singleRow&&K.classList.add("metric-grid--single-row"),K.style.setProperty("--summary-grid-columns",String(ge)),K.style.setProperty("--summary-grid-max-width",`${x.maxWidthRem}rem`);for(const ie of x.stats){const E=ll(ie,j),F=document.createElement("div"),X=document.createElement("span"),ve=document.createElement("span");F.className="res-card",X.className="res-card__label",X.textContent=E.label,ve.className="res-card__value",ve.textContent=E.value,F.appendChild(X),F.appendChild(ve),ie.description&&(F.classList.add("res-card--has-info"),F.addEventListener("click",()=>{b(E.label,ie.description)})),K.appendChild(F)}return q.appendChild(K),q}return{show(){s&&(window.clearTimeout(s),s=void 0),t.hidden=!1,t.classList.remove("is-hidden"),t.classList.remove("is-visible"),t.offsetWidth,requestAnimationFrame(()=>{t.classList.add("is-visible")})},hide(){t.classList.remove("is-visible"),s=window.setTimeout(()=>{t.hidden=!0,t.classList.add("is-hidden"),s=void 0,_&&(I.clear(),_=!1)},Jo.HIDE_AFTER_MS)},resetGalaxyChecklist(){var x;I.clear(),_=!1,L=N;for(const j of r.querySelectorAll(".galaxy-summary__check")){j.classList.remove("is-found");const q=j.querySelector(".galaxy-summary__check-box");q&&(q.textContent="")}(x=r.querySelector(".galaxy-summary__done"))==null||x.remove()},setHomeVisible(x){g.hidden=!x},update(x,j,q,K,ge,ie){var z,Q,w,O,V,Z;r.innerHTML="",M();const E=Go(x,j,q,K),F=x.metadata.summaryStats,X=sl(x,j,K),ve=new Set(X.map(B=>B.id));let le;if(X.length>0)le=rl(X);else{const B=((z=E.similarityScore)==null?void 0:z.value)??"0/100";le=parseInt(B,10)||0}const we=tl(le),ye=document.createElement("div"),fe=document.createElement("div"),ce=document.createElement("div");ye.className="sci-top",fe.className="summary-main-column",ce.className="summary-side-column";const ue=document.createElement("div");ue.className="sci-hero panel",ge?(ue.classList.add("sci-hero--thumbnail"),ue.innerHTML=`<img class="sci-hero__thumbnail" src="${ge}" alt="Final frame of simulation" />`):ue.innerHTML=`
          <div class="sci-hero__score">
            <span class="sci-hero__num">${le}</span><span class="sci-hero__outof">/100</span>
          </div>
          <div class="sci-hero__reaction" style="color:${we.colour}">${we.word}</div>
          <div class="sci-hero__gauge">
            <div class="sci-hero__gauge-fill" style="width:${le}%; background:${we.colour}; box-shadow:0 0 12px ${we.colour}"></div>
          </div>
        `,fe.appendChild(ue);const _e=F.filter(B=>(B.section??"resources")==="resources"&&!X.some(ee=>ee.id===String(B.id))&&B.id!=="similarityScore"),C=F.filter(B=>B.section==="simulationStats"&&!ve.has(String(B.id)));_e.length>0&&ce.appendChild(G({title:"Resources Used",className:"res-section",stats:_e,maxColumns:3,maxWidthRem:48},E)),C.length>0&&ce.appendChild(G({title:"Simulation Stats",className:"res-section",stats:C,maxColumns:C.length,maxWidthRem:48,singleRow:!0},E)),ye.appendChild(fe),ce.childElementCount>0&&ye.appendChild(ce),r.appendChild(ye);const $=x.metadata.morphologyChecklist;if($&&$.length>0){const B=((w=(Q=K==null?void 0:K.summaryMetrics)==null?void 0:Q.morphology)==null?void 0:w.value)??null,ee=(B==null?void 0:B.toLowerCase())??null,re=new Set($.map(W=>W.id));N=ie??null,ee&&re.has(ee)&&N!==L&&I.add(ee),N!==L&&(L=null);const ne=document.createElement("div");ne.className="sci-bottom-row";const Y=document.createElement("div");Y.style.cssText="display:flex; flex-direction:column; gap:1.25rem;",Y.appendChild(bi(x,j,b));const D=((O=$.find(W=>W.id===ee))==null?void 0:O.label)??B;if(D){const W=document.createElement("div");W.className="sci-section panel param-section";const be=document.createElement("p");be.className="sci-section__title",be.textContent="Galaxy Morphology";const Ce=document.createElement("div");Ce.className="res-card res-card--has-info";const Je=document.createElement("span");Je.className="res-card__value",Je.textContent=D,Ce.appendChild(Je),Ce.addEventListener("click",()=>{var yt;return b("Galaxy Morphology",((yt=$.find(bt=>bt.id===(B??"").toLowerCase()))==null?void 0:yt.description)??`This galaxy is classified as "${D}".`)}),W.appendChild(be),W.appendChild(Ce),Y.appendChild(W)}ne.appendChild(Y);const U=document.createElement("div");U.style.cssText="flex:1; display:flex; flex-direction:column; gap:1.25rem; min-width:0; min-height:0;";const te=((Z=(V=K==null?void 0:K.summaryMetrics)==null?void 0:V.description)==null?void 0:Z.value)??null;if(te){const W=document.createElement("div");W.className="sci-section panel",W.style.cssText="flex:0 1 auto; min-width:0;";const be=document.createElement("p");be.className="sci-section__title",be.textContent="About This Galaxy";const Ce=document.createElement("p");Ce.className="galaxy-summary__desc-text",Ce.textContent=te,W.appendChild(be),W.appendChild(Ce),U.appendChild(W)}const Ne=document.createElement("div");Ne.className="sci-section panel",Ne.style.cssText="flex:1; min-height:0;";const ze=document.createElement("p");ze.className="sci-section__title",ze.textContent="Morphology Scavenger Hunt";const $e=document.createElement("div");$e.className="galaxy-summary__checklist",$e.style.cssText="flex:1; align-items:center;";const De=$.every(W=>I.has(W.id));for(const W of $){const be=document.createElement("div");be.className="galaxy-summary__check",I.has(W.id)&&be.classList.add("is-found"),be.innerHTML=`
            <span class="galaxy-summary__check-box">
              ${I.has(W.id)?"✓":""}
            </span>
            <span class="galaxy-summary__check-label">${W.label}</span>
          `,W.hint&&(be.classList.add("res-card--has-info"),be.addEventListener("click",()=>b(W.label,W.hint))),$e.appendChild(be)}if(Ne.appendChild(ze),Ne.appendChild($e),De){_=!0;const W=document.createElement("div");W.className="galaxy-summary__done",W.textContent="★ You've discovered all of the galaxy types. Well done! ★",Ne.appendChild(W)}U.appendChild(Ne),ne.appendChild(U),r.appendChild(ne)}else if(X.length>0){const B=document.createElement("div");B.className="sci-bottom-row",B.appendChild(bi(x,j,b));const ee=document.createElement("div"),re=document.createElement("div"),ne=document.createElement("p"),Y=document.createElement("p");ee.className="sci-section panel",re.className="sci-section__header",ne.className="sci-section__title",ne.textContent="Similarity Results",Y.className="sci-section__hint",Y.textContent="Select any bar for details",re.appendChild(ne),re.appendChild(Y);const D=document.createElement("div");D.className="sci-bars";for(const U of X){const te=document.createElement("div");te.className="sci-bar",te.innerHTML=`
            <div class="sci-bar__name">${U.label}</div>
            <div class="sci-track">
              <div class="sci-pointer" style="left:${el(U.value)}%">
                <div class="sci-pointer__needle"></div>
                <div class="sci-pointer__node"></div>
              </div>
            </div>
            <div class="sci-bar__value">${U.formattedValue}</div>
          `,te.addEventListener("click",()=>A(U)),D.appendChild(te)}ee.appendChild(re),ee.appendChild(D),B.appendChild(ee),r.appendChild(B)}}}}function ll(n,e){const t=e[n.id]??{label:n.id,value:"--"},s=t.value!=="--"?t.value:"--",i=cl(s,n);if(i)return{label:n.label??t.label,value:i};const a=va(s,n);return{label:n.label??t.label,value:Be(a,n.unit)}}function bi(n,e,t){const s=document.createElement("div");s.className="sci-section panel param-section",s.innerHTML='<p class="sci-section__title">Input Parameters</p>';const i=document.createElement("div");i.className="param-cards";for(const a of n.parameters){const r=e[a.id]??a.fallbackValue,o=a.displayUnit??a.unit,l=document.createElement("div"),c=document.createElement("span"),u=document.createElement("span");l.className="res-card",a.description&&t&&(l.classList.add("res-card--has-info"),l.addEventListener("click",()=>t(a.label,a.description))),c.className="res-card__label",c.textContent=a.label,u.className="res-card__value";const d=a.displayFormat==="qualitative"&&a.qualiLabels?a.qualiLabels[Math.round(r)]??"--":mt(r,a.step,{scale:a.valueScale,format:a.displayFormat,significantFigures:a.displaySignificantFigures});u.textContent=Be(d,o),l.appendChild(c),l.appendChild(u),i.appendChild(l)}return s.appendChild(i),s}function cl(n,e){if(e.id!=="carbonBurnt"||n==="--")return null;const t=Number(n);return Number.isFinite(t)?Math.abs(t)<1?Be(Cn(n,{scale:(e.valueScale??1)*1e3,mode:"float",precision:1}),"g CO2"):Be(Cn(n,{scale:e.valueScale,mode:"float",precision:e.precision??2}),e.unit):Be(n,e.unit)}function va(n,e){if(n==="--")return n;if(e.displayFormat==="scientific"||e.displayFormat==="compact"||e.displayFormat==="float")return Cn(n,{scale:e.valueScale,mode:e.displayFormat,precision:e.precision});if(e.displayFormat==="integer")return Cn(n,{scale:e.valueScale,mode:"integer"});const t=Number(n);if(!Number.isFinite(t))return n;const s=e.valueScale??1,i=t*s;return Dn(i)}function ul(n,e){const t=document.createElement("div");return t.className="view-switcher is-hidden",n.appendChild(t),{update(s,i){if(t.innerHTML="",s.length<=1){t.classList.add("is-hidden");return}t.classList.remove("is-hidden");for(const a of s){const r=document.createElement("div");r.className="view-switcher__row";const o=document.createElement("button");o.className="view-switcher__button",o.type="button",o.dataset.viewId=a.id,o.classList.toggle("is-active",a.id===i),o.setAttribute("aria-pressed",String(a.id===i)),o.setAttribute("aria-label",a.label??a.id);const l=dl(a.icon);if(l){const u=document.createElement("span");u.className="view-switcher__icon",u.setAttribute("aria-hidden","true"),u.appendChild(l),o.appendChild(u)}const c=document.createElement("span");if(c.className="view-switcher__label",c.textContent=a.label??a.id,o.appendChild(c),o.addEventListener("click",u=>{u.stopPropagation(),e.onSelect(a.id)}),r.appendChild(o),a.description){const u=document.createElement("button");u.className="view-switcher__info",u.type="button",u.setAttribute("aria-label",`Info about ${a.label??a.id}`),u.appendChild(fl()),u.addEventListener("click",d=>{d.stopPropagation(),e.onInfo(a.id,a.label??a.id,a.description??"")}),r.appendChild(u)}t.appendChild(r)}},hide(){t.innerHTML="",t.classList.add("is-hidden")}}}function dl(n){switch(n){case"icon_houdini":return Re(`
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
`;function ml(){const n=nt(hl);if(!Array.isArray(n))return[];const e=[];for(const t of n){if(!t||typeof t!="object")continue;const s=t.text;if(typeof s!="string"||s.trim().length===0)continue;const i={text:s},a=t.url;typeof a=="string"&&a.trim().length>0&&(i.url=a);const r=t.logo;typeof r=="string"&&r.trim().length>0&&(i.logo=r),t.header===!0&&(i.header=!0),e.push(i)}return e}function pl(n,e,t,s){const i=document.createElement("div");i.className="parameter-editor",n.appendChild(i);let a=e,r={...t};function o(u,d){a=u,r=d?{...d}:gl(u),i.innerHTML="";const h=document.createElement("div");h.className="parameter-editor__heading",h.innerHTML=`
      <p class="parameter-editor__eyebrow">Parameter matrix</p>
      <h2 class="parameter-editor__title">${u.label} Controls</h2>
    `,i.appendChild(h);const g=document.createElement("div");g.className="param-info-modal is-hidden",g.innerHTML=`
      <div class="sci-modal__card">
        <button class="sci-modal__close" type="button" aria-label="Close">✕</button>
        <div class="sci-modal__title"></div>
        <div class="sci-modal__body"></div>
      </div>
    `,i.appendChild(g);const y=g.querySelector(".sci-modal__title"),m=g.querySelector(".sci-modal__body"),p=g.querySelector(".sci-modal__close");function k(_,N){y.textContent=_,m.textContent=N,g.classList.remove("is-hidden")}function v(){g.classList.add("is-hidden")}p.addEventListener("click",v),g.addEventListener("click",_=>{_.target===g&&v()});const I=document.createElement("div");I.className="parameter-editor__list";for(const _ of u.parameters)I.appendChild(l(_,k));i.appendChild(I),c()}function l(u,d){const h=document.createElement("div");h.className="res-card param-card";const g=document.createElement("div");g.className="param-card__header";const y=document.createElement("span");y.className="res-card__label",y.textContent=u.label;const m=u.displayUnit??u.unit,p=u.displayFormat==="qualitative"&&u.qualiLabels&&u.qualiLabels.length>0,k=document.createElement("span");if(k.className="param-card__range",p){const L=u.qualiLabels;k.textContent=`${L[0]} – ${L[L.length-1]}`}else k.textContent=`${Be(mt(u.min,u.step,{scale:u.valueScale,format:u.displayFormat,significantFigures:u.displaySignificantFigures}),m)} – ${Be(mt(u.max,u.step,{scale:u.valueScale,format:u.displayFormat,significantFigures:u.displaySignificantFigures}),m)}`;g.appendChild(y),g.appendChild(k);const v=document.createElement("input");v.className="param-card__slider",v.type="range";const I=r[u.id]??u.fallbackValue;if(p){const L=u.qualiLabels.length;v.min="0",v.max=String(L-1),v.step="any",v.value=String(Math.round(I))}else{const L=u.logScale?Math.log10(u.min):u.min,A=u.logScale?Math.log10(u.max):u.max;v.min=String(L),v.max=String(A),v.step=u.logScale?"0.001":String(u.step),v.value=String(u.logScale?Math.log10(Math.max(I,Number.MIN_VALUE)):I)}v.setAttribute("aria-label",u.label);const _=document.createElement("span");_.className="res-card__value";function N(L){if(p){const A=Math.round(L),b=u.qualiLabels;r[u.id]=A,v.style.setProperty("--fill",`${wn(L,0,b.length-1)}%`),_.textContent=b[A]??String(A)}else{const A=u.logScale?10**L:L;r[u.id]=A,v.value=String(L),v.style.setProperty("--fill",`${wn(L,parseFloat(v.min),parseFloat(v.max))}%`),_.textContent=Be(mt(A,u.step,{scale:u.valueScale,format:u.displayFormat,significantFigures:u.displaySignificantFigures}),m)}c()}if(v.addEventListener("input",()=>{N(parseFloat(v.value))}),v.addEventListener("pointerdown",L=>L.stopPropagation()),v.addEventListener("click",L=>L.stopPropagation()),p){const L=Math.round(I),A=u.qualiLabels;v.style.setProperty("--fill",`${wn(L,0,A.length-1)}%`),_.textContent=A[L]??String(L)}else{const L=u.logScale?Math.log10(Math.max(I,Number.MIN_VALUE)):I;v.style.setProperty("--fill",`${wn(L,parseFloat(v.min),parseFloat(v.max))}%`),_.textContent=Be(mt(I,u.step,{scale:u.valueScale,format:u.displayFormat,significantFigures:u.displaySignificantFigures}),m)}if(u.description){h.classList.add("res-card--has-info"),h.setAttribute("title",u.description);const L=document.createElement("span");L.className="param-card__info-btn",L.setAttribute("aria-label","Parameter description"),L.textContent="ⓘ",g.appendChild(L),h.addEventListener("click",()=>{d(u.label,u.description)})}return h.appendChild(g),h.appendChild(v),h.appendChild(_),h}function c(){s({...r})}return o(e,t),{setSimClass(u,d){o(u,d)},setValues(u){o(a,u)},getValues(){return{...r}}}}function gl(n){return Object.fromEntries(n.parameters.map(e=>[e.id,e.fallbackValue]))}function wn(n,e,t){return t===e?0:(n-e)/(t-e)*100}const wa="universe-engine-advanced-settings",yl="RSSSE26UM_Engine";function Tn(){return{lockedScaleId:null,manifestSource:"online",verboseLogging:!1,hiddenScaleIds:[],audioMutedByDefault:!0,defaultAudioVolume:.75,lockFullscreen:!1}}function bl(n){const e=localStorage.getItem(wa);if(!e)return Tn();try{const t=JSON.parse(e);return _a(t,n)}catch{return Tn()}}function vl(n,e){const t=_a(n,e);return localStorage.setItem(wa,JSON.stringify({lockedScaleId:t.lockedScaleId,manifestSource:t.manifestSource,verboseLogging:t.verboseLogging,hiddenScaleIds:t.hiddenScaleIds,audioMutedByDefault:t.audioMutedByDefault,defaultAudioVolume:t.defaultAudioVolume,lockFullscreen:t.lockFullscreen})),t}function _a(n,e){const t=Tn(),s=new Set(e),i=n.manifestSource==="online"||n.manifestSource==="local"?n.manifestSource:t.manifestSource,a=typeof n.lockedScaleId=="string"&&s.has(n.lockedScaleId)?n.lockedScaleId:null,r=Array.isArray(n.hiddenScaleIds)?n.hiddenScaleIds.filter((l,c,u)=>typeof l=="string"&&s.has(l)&&u.indexOf(l)===c&&l!==a):t.hiddenScaleIds,o=wl(typeof n.defaultAudioVolume=="number"?n.defaultAudioVolume:t.defaultAudioVolume);return!a&&r.length>=e.length&&e.length>0&&r.pop(),{lockedScaleId:a,manifestSource:i,verboseLogging:!!n.verboseLogging,hiddenScaleIds:r,audioMutedByDefault:!!n.audioMutedByDefault,defaultAudioVolume:o,lockFullscreen:!!n.lockFullscreen}}function wl(n){return Number.isFinite(n)?Math.max(0,Math.min(1,n)):Tn().defaultAudioVolume}function _l(n,e){if(n.lockedScaleId)return[n.lockedScaleId];const t=new Set(n.hiddenScaleIds),s=e.filter(i=>!t.has(i));return s.length>0?s:e.slice(0,1)}function Sl(n,e){const t=document.createElement("section");t.className="overlay overlay--config",t.hidden=!0,t.classList.add("is-hidden");const s=document.createElement("div");s.className="config-overlay";const i=document.createElement("div");i.className="config-overlay__shell";const a=document.createElement("div");a.className="config-overlay__media",a.dataset.simClass=e.simClass.id;const r=document.createElement("img");r.className="config-overlay__media-image",r.src=e.simClass.placeholderImage,r.alt=`${e.simClass.label} preview`,a.innerHTML=`
    <div class="config-overlay__media-copy">
      <h1 class="config-overlay__headline">Universe 
 Engine</h1>
      <p class="config-overlay__media-subtitle"></p>
    </div>
  `,a.prepend(r);const o=a.querySelector(".config-overlay__media-subtitle"),l=document.createElement("img");l.className="config-overlay__chartermark",l.src=oe("assets/credits/des9400-chartermark.webp"),l.alt="DES9400 SSE 2026 Chartermark",l.decoding="async",a.appendChild(l);const c=document.createElement("div");c.className="config-overlay__controls",c.dataset.view=e.initialView??"parameters";const u=document.createElement("div");u.className="config-overlay__header";const d=document.createElement("div");d.className="config-overlay__title-block",d.innerHTML=`
    <p class="config-overlay__eyebrow"></p>
    <h2 class="config-overlay__title"></h2>
    <p class="config-overlay__subtitle"></p>
  `;const h=d.querySelector(".config-overlay__eyebrow"),g=d.querySelector(".config-overlay__title"),y=d.querySelector(".config-overlay__subtitle"),m=document.createElement("button");m.className="config-overlay__close",m.type="button",m.setAttribute("aria-label","Back"),m.textContent="←",u.appendChild(d),u.appendChild(m);const p=document.createElement("section");p.className="config-overlay__section config-overlay__section--grow",p.dataset.section="parameters";const k=document.createElement("div");p.appendChild(k);const v=document.createElement("section");v.className="config-overlay__section config-overlay__section--grow",v.dataset.section="settings";const I=document.createElement("div");I.className="config-overlay__settings-block",I.innerHTML=`
    <p class="config-overlay__eyebrow">Theme settings</p>
    <p class="config-overlay__settings-copy">Theme only for this pass. Choose the interface era here, and set the default audio behavior for views that support sonification.</p>
  `;const _=document.createElement("section");_.className="config-overlay__settings-group config-overlay__settings-block",_.innerHTML=`
    <p class="config-overlay__eyebrow">Galaxy checklist</p>
    <p class="config-overlay__settings-copy">Clear the galaxy scavenger-hunt progress and uncheck every morphology box for this session.</p>
  `;const N=document.createElement("button");N.className="advanced-settings__access",N.type="button",N.textContent="Reset Galaxy Checkboxes",N.addEventListener("click",()=>{e.onResetGalaxyChecklist()}),_.appendChild(N),v.appendChild(I),v.prepend(_);const L=document.createElement("section");L.className="audio-settings config-overlay__settings-block",L.innerHTML=`
    <p class="config-overlay__eyebrow">Audio defaults</p>
    <p class="config-overlay__settings-copy">These defaults apply when a run opens an audio-enabled view. You can still change them from the playback controls.</p>
  `;const A=document.createElement("label");A.className="advanced-settings__field advanced-settings__field--inline";const b=document.createElement("input"),M=document.createElement("span");b.type="checkbox",b.className="advanced-settings__checkbox",M.innerHTML=`
    <span class="advanced-settings__label">Mute audio by default</span>
    <span class="advanced-settings__help">Start audio-enabled views muted until the visitor chooses to listen.</span>
  `,A.appendChild(b),A.appendChild(M),L.appendChild(A);const G=document.createElement("label");G.className="advanced-settings__field",G.innerHTML=`
    <span class="advanced-settings__label">Default audio volume</span>
    <span class="advanced-settings__help">Set the starting playback level for sonified runs.</span>
  `;const x=document.createElement("input"),j=document.createElement("span");x.type="range",x.min="0",x.max="100",x.step="1",x.className="audio-settings__slider",j.className="audio-settings__value",G.appendChild(x),G.appendChild(j),L.appendChild(G),v.appendChild(L);const q=document.createElement("section");q.className="advanced-settings config-overlay__settings-block",q.dataset.state="closed",q.innerHTML=`
    <div class="advanced-settings__header">
      <p class="config-overlay__eyebrow">Advanced settings</p>
      <p class="config-overlay__settings-copy">Password-gated controls for scale locking, asset source selection, logging, and scale visibility.</p>
    </div>
  `;const K=document.createElement("button");K.className="advanced-settings__access",K.type="button",K.textContent="Advanced Settings",q.appendChild(K);const ge=document.createElement("div");ge.className="advanced-settings__auth";const ie=document.createElement("input");ie.className="advanced-settings__password",ie.type="password",ie.placeholder="Enter password",ie.autocomplete="off";const E=document.createElement("button");E.className="advanced-settings__unlock",E.type="button",E.textContent="Unlock";const F=document.createElement("p");F.className="advanced-settings__message",ge.appendChild(ie),ge.appendChild(E),ge.appendChild(F),q.appendChild(ge);const X=document.createElement("div");X.className="advanced-settings__form";const ve=document.createElement("label");ve.className="advanced-settings__field",ve.innerHTML=`
    <span class="advanced-settings__label">Scale lock</span>
    <span class="advanced-settings__help">Lock the app to one scale and hide the Home action.</span>
  `;const le=document.createElement("select");le.className="advanced-settings__select",le.appendChild(new Option("None",""));for(const P of e.availableScales)le.appendChild(new Option(P.label,P.id));ve.appendChild(le),X.appendChild(ve);const we=document.createElement("div");we.className="advanced-settings__field",we.innerHTML=`
    <span class="advanced-settings__label">Video source</span>
    <span class="advanced-settings__help">Local uses public/assets. Online uses the future Cloudflare-backed manifest.</span>
  `;const ye=document.createElement("div");ye.className="advanced-settings__options";const fe=document.createElement("label"),ce=document.createElement("input");fe.className="advanced-settings__choice",ce.type="radio",ce.name="manifest-source",ce.value="local",fe.appendChild(ce),fe.append("Local manifest");const ue=document.createElement("label"),_e=document.createElement("input");ue.className="advanced-settings__choice",_e.type="radio",_e.name="manifest-source",_e.value="online",ue.appendChild(_e),ue.append("Online manifest"),ye.appendChild(fe),ye.appendChild(ue),we.appendChild(ye),X.appendChild(we);const C=document.createElement("label");C.className="advanced-settings__field advanced-settings__field--inline";const $=document.createElement("input"),z=document.createElement("span");$.type="checkbox",$.className="advanced-settings__checkbox",z.innerHTML=`
    <span class="advanced-settings__label">Verbose logging</span>
    <span class="advanced-settings__help">Adds parameter, manifest, and run-selection logs to the console.</span>
  `,C.appendChild($),C.appendChild(z),X.appendChild(C);const Q=document.createElement("label");Q.className="advanced-settings__field advanced-settings__field--inline";const w=document.createElement("input"),O=document.createElement("span");w.type="checkbox",w.className="advanced-settings__checkbox",O.innerHTML=`
    <span class="advanced-settings__label">Lock fullscreen</span>
    <span class="advanced-settings__help">Remove the Fullscreen option from the burger menu to keep the app locked to fullscreen.</span>
  `,Q.appendChild(w),Q.appendChild(O),X.appendChild(Q);const V=document.createElement("div");V.className="advanced-settings__field",V.innerHTML=`
    <span class="advanced-settings__label">Visible scales</span>
    <span class="advanced-settings__help">Hide scales from the landing screen without changing their data.</span>
  `;const Z=document.createElement("div");Z.className="advanced-settings__options";const B=new Map;for(const P of e.availableScales){const se=document.createElement("label"),Ae=document.createElement("input");se.className="advanced-settings__choice",Ae.type="checkbox",Ae.value=P.id,B.set(P.id,Ae),se.appendChild(Ae),se.append(`Show ${P.label}`),Z.appendChild(se)}V.appendChild(Z),X.appendChild(V),q.appendChild(X),v.appendChild(q);const ee=document.createElement("section");ee.className="config-overlay__section config-overlay__section--grow",ee.dataset.section="credits",ee.innerHTML=`
    <div class="credits-list" data-credits></div>
  `;const re=ee.querySelector("[data-credits]"),ne=ml();if(re.innerHTML="",ne.length===0){const P=document.createElement("div");P.className="credits-list__entry",P.textContent="To be credited...",re.appendChild(P)}else for(const P of ne)if(P.header){const se=document.createElement("div");se.className="credits-list__heading",se.textContent=P.text,re.appendChild(se)}else{const se=document.createElement("div");se.className="credits-list__entry";const Ae=document.createElement("span");if(Ae.className="credits-list__text",P.url){const Te=document.createElement("a");Te.className="credits-list__link",Te.href=P.url,Te.target="_blank",Te.rel="noopener noreferrer",Te.textContent=P.text,Ae.appendChild(Te)}else Ae.textContent=P.text;se.appendChild(Ae),re.appendChild(se)}const Y=document.createElement("div");Y.className="config-overlay__footer";const D=document.createElement("button");D.className="run-button",D.type="button",D.textContent="Run",Y.appendChild(D),c.appendChild(u),c.appendChild(p),c.appendChild(v),c.appendChild(ee),c.appendChild(Y),i.appendChild(a),i.appendChild(c),s.appendChild(i),t.appendChild(s),n.appendChild(t);let U=zt(e.advancedSettings),te="closed",Ne=!e.advancedSettings.lockedScaleId;const ze=pl(k,e.simClass,e.values,e.onValuesChange),$e=Eo(I,e.theme,e.onThemeChange);m.addEventListener("click",e.onClose),K.addEventListener("click",()=>{if(te==="open"){Ce("closed");return}Ce("auth"),ie.focus()}),E.addEventListener("click",be),ie.addEventListener("keydown",P=>{P.key==="Enter"&&be()}),le.addEventListener("change",()=>{U.lockedScaleId=le.value||null,W()}),ce.addEventListener("change",()=>{ce.checked&&(U.manifestSource="local")}),_e.addEventListener("change",()=>{_e.checked&&(U.manifestSource="online")}),$.addEventListener("change",()=>{U.verboseLogging=$.checked}),b.addEventListener("change",()=>{U.audioMutedByDefault=b.checked}),x.addEventListener("input",()=>{U.defaultAudioVolume=Number(x.value)/100,bt()}),w.addEventListener("change",()=>{U.lockFullscreen=w.checked});for(const[P,se]of B.entries())se.addEventListener("change",()=>{if(Array.from(B.entries()).filter(([,Te])=>Te.checked).map(([Te])=>Te).length===0&&!U.lockedScaleId){se.checked=!0;return}U.hiddenScaleIds=Array.from(B.keys()).filter(Te=>{var He;return!((He=B.get(Te))!=null&&He.checked)&&Te!==U.lockedScaleId}),W()}),P===U.lockedScaleId&&(se.disabled=!0);De(e.initialView??"parameters"),W(),Vt(Ne);function De(P){c.dataset.view=P,P==="parameters"?(h.textContent=e.simClass.label,g.textContent="Shape Your Simulation",y.textContent=e.simClass.parameterSubtitle??"Adjust the parameters, inspect the setup, and press 'Run' when you're ready.",o.textContent=e.simClass.label,o.hidden=!1,r.src=e.simClass.placeholderImage,r.alt=`${e.simClass.label} preview`):P==="settings"?(h.textContent="Interface",g.textContent="Adjust The Control Room",y.textContent="Change the interface theme and manage exhibit-level options for this installation.",o.textContent="",o.hidden=!0,r.src=oe("assets/Cluster_Stuart.webp"),r.alt="Galaxy cluster simulation preview"):(h.textContent="References",g.textContent="Project Sources And Attribution",y.textContent="Review the datasets, imagery, and supporting materials behind this experience.",o.textContent="",o.hidden=!0,r.src=oe("assets/synthetic_hst_pretty_galaxy.webp"),r.alt="Synthetic galaxy image preview"),P==="settings"?D.textContent="Apply":D.textContent="Run Simulation",Y.hidden=P==="credits",vt()}function W(){le.value=U.lockedScaleId??"",ce.checked=U.manifestSource==="local",_e.checked=U.manifestSource==="online",$.checked=U.verboseLogging,b.checked=U.audioMutedByDefault,w.checked=U.lockFullscreen,x.value=String(Math.round(U.defaultAudioVolume*100)),bt();for(const[P,se]of B.entries()){const Ae=U.lockedScaleId===P;se.checked=Ae||!U.hiddenScaleIds.includes(P),se.disabled=Ae}}function be(){if(ie.value!==yl){F.textContent="Incorrect password";return}ie.value="",F.textContent="",Ce("open")}function Ce(P){te=P,q.dataset.state=P,K.textContent=P==="open"?"Hide Advanced Settings":"Advanced Settings",P!=="auth"&&(F.textContent="")}function Je(){ie.value="",F.textContent="",Ce("closed")}function yt(){U=zt(e.advancedSettings),W()}function bt(){j.textContent=`${Math.round(Number(x.value))}%`}function vt(){const P=c.dataset.view,se=P==="settings"||P==="credits"||Ne;m.hidden=!se,m.classList.toggle("is-hidden",!se),m.setAttribute("aria-label",P==="parameters"?"Back":"Close"),m.textContent=P==="parameters"?"←":"×"}function Vt(P){Ne=P,vt()}return D.addEventListener("click",()=>{if(c.dataset.view==="settings"){e.onApplySettings(zt(U));return}e.onRun()}),{show(){t.hidden=!1,t.classList.remove("is-hidden")},hide(){t.hidden=!0,t.classList.add("is-hidden"),yt(),Je()},setSimulation(P,se){e.simClass=P,a.dataset.simClass=P.id,ze.setSimClass(P,se),c.dataset.view==="parameters"&&(r.src=P.placeholderImage,r.alt=`${P.label} preview`,De("parameters"))},setTheme(P){$e.setActive(P)},setView(P){De(P),P!=="settings"&&Je()},setAdvancedSettings(P){e.advancedSettings=zt(P),U=zt(P),W(),Je()},setBackVisible:Vt}}function zt(n){return{lockedScaleId:n.lockedScaleId,manifestSource:n.manifestSource,verboseLogging:n.verboseLogging,hiddenScaleIds:[...n.hiddenScaleIds],audioMutedByDefault:n.audioMutedByDefault,defaultAudioVolume:n.defaultAudioVolume,lockFullscreen:n.lockFullscreen}}function kl(n){const{TYPING_MS_PER_CHAR:e,MIN_TERMINAL_TIME_MS:t,FINAL_PAUSE_MS:s}=ks,i=document.createElement("section");i.className="overlay overlay--initializing",i.hidden=!0,i.classList.add("is-hidden");const a=document.createElement("div");a.className="terminal";const r=document.createElement("div");r.className="terminal__header",r.innerHTML=`
    <div class="terminal__header-left">
      <span class="terminal__dot"></span>
      <span class="terminal__header-label">UNIVERSE_ENGINE_v9.5.1</span>
    </div>
  `;const o=document.createElement("div");o.className="terminal__log",a.appendChild(r),a.appendChild(o),i.appendChild(a),n.appendChild(i);let l=[],c=0;function u(){for(const y of l)window.clearTimeout(y);l=[]}function d(y,m){return new Promise(p=>{const k=window.setTimeout(()=>{m===c&&p()},Math.max(0,y));l.push(k)})}async function h(y,m){const p=document.createElement("div");p.className="terminal__line";const k=g();p.appendChild(k),o.appendChild(p);for(let v=0;v<y.length;v+=1){if(m!==c)return;const I=y[v];p.insertBefore(document.createTextNode(I),k),o.scrollTop=o.scrollHeight,await d(e,m)}k.remove()}function g(){const y=document.createElement("span");return y.className="terminal__cursor",y.textContent="█",y}return{async show(y,m,p,k){u(),c+=1;const v=c;i.hidden=!1,i.classList.remove("is-hidden");const I=performance.now(),_=(k==null?void 0:k.minTerminalTimeMs)??t;let N=!p,L=[...y];p&&p.then(()=>{N=!0});let A=0;for(;v===c;){L.length===0&&(L=[...y]);const M=Math.floor(Math.random()*L.length),[G]=L.splice(M,1),x=`${vi(A)} ${G.text}`;if(A+=1,await h(x,v),v!==c)return;if(performance.now()-I>=_&&N)break}if(v!==c)return;const b=document.createElement("div");b.className="terminal__line terminal__line--syncing",b.textContent=`${vi(A)} STARTING SIMULATION...`,o.appendChild(b),o.scrollTop=o.scrollHeight,await d(s,v),v===c&&m()},hide(){u(),c+=1,i.hidden=!0,i.classList.add("is-hidden"),o.innerHTML=""}}}function vi(n){const e=Math.max(0,Math.floor(n)),t=Math.floor(e/3600),s=Math.floor(e%3600/60),i=e%60;return`[${cs(t)}:${cs(s)}:${cs(i)}]`}function cs(n){return String(n).padStart(2,"0")}function El(n,e){const t=document.createElement("button");t.className="display-button",t.type="button",t.innerHTML="<span></span><span></span><span></span>",t.setAttribute("aria-label","Open configuration overlay"),n.appendChild(t);const s=document.createElement("div");s.className="display-menu";const i=document.createElement("div");i.className="display-menu__header",i.textContent="Menu",s.appendChild(i);const a=u("Home",()=>{h(),e.onHome()}),r=u("Select Parameters",()=>{h(),e.onParameters()});s.appendChild(a),s.appendChild(r);const o=u("Gallery",()=>{h(),e.onGallery()});s.appendChild(o),s.appendChild(u("Settings",()=>{h(),e.onViewSelected("settings")})),s.appendChild(u("Credits",()=>{h(),e.onViewSelected("credits")})),s.appendChild(d("More Info","https://universemakers.org/"));const l=u("Fullscreen",()=>{var y;h(),document.fullscreenElement?document.exitFullscreen():(y=document.getElementById("app"))==null||y.requestFullscreen()});l.classList.add("display-menu__fullscreen"),s.appendChild(l),n.appendChild(s);function c(){const y=l.querySelector(".display-menu__item-label");y&&(y.textContent=document.fullscreenElement?"Exit Fullscreen":"Fullscreen");const m=document.getElementById("app");m&&m.classList.toggle("is-fullscreen",!!document.fullscreenElement)}return document.addEventListener("fullscreenchange",c),t.addEventListener("click",()=>{n.classList.toggle("open")}),document.addEventListener("click",y=>{n.contains(y.target)||h()}),g(e.showHome??!0),{close:h,setHomeVisible:g,setGalleryPlural(y){const m=o.querySelector(".display-menu__item-label");m&&(m.textContent=y?"Galleries":"Gallery")},setFullscreenVisible(y){l.hidden=!y,l.classList.toggle("is-hidden",!y)}};function u(y,m){const p=document.createElement("button");return p.className="display-menu__item",p.type="button",p.innerHTML=`
      <span class="display-menu__item-mark"></span>
      <span class="display-menu__item-label">${y}</span>
    `,p.addEventListener("click",m),p}function d(y,m){const p=document.createElement("a");return p.className="display-menu__item",p.href=m,p.innerHTML=`
      <span class="display-menu__item-mark"></span>
      <span class="display-menu__item-label">${y}</span>
    `,p}function h(){n.classList.remove("open")}function g(y){a.hidden=!y,a.classList.toggle("is-hidden",!y),r.hidden=y,r.classList.toggle("is-hidden",y)}}const Sa="universe-engine-playback-speed",Il=new Set([.25,.5,1,2]);function Ll(){const n=localStorage.getItem(Sa),e=n?Number(n):NaN;return Il.has(e)?e:1}function Nl(n){localStorage.setItem(Sa,String(n))}async function Jt(n){try{await n.play()}catch{n.setMuted(!0);try{await n.play()}catch{}}}function Cl(){let n=0;return{start(){return n+=1,n},invalidate(){n+=1},isCurrent(e){return e===n}}}const Al=`# Initialization terminal script for the Planetary simulation family.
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
`,Ol={planetary:Al,galaxy:Tl,cosmos:Ml};function xl(n){return nt(Ol[n.id]).map(t=>({text:t}))}function an(n,e,t,s){if(e.length===0)return 0;const i=s?e.filter(r=>s.has(r.id)):e;return i.length===0?0:i.reduce((r,o)=>{var d;const l=t[o.id]??o.fallbackValue,c=((d=n.parameters)==null?void 0:d[o.id])??o.fallbackValue,u=Math.max(o.max-o.min,1e-9);return r+Math.abs(l-c)/u},0)/i.length}function Pl(n,e,t){if(n.length===0)return null;const s=new Set(e.filter(u=>u.primary!==!1).map(u=>u.id)),i=new Set(e.filter(u=>u.primary===!1).map(u=>u.id));if(!e.some(u=>u.primary===!1))return us(n,e,t);const r=us(n,e,t,s);if(!r)return null;const o=an(r,e,t,s),l=1e-6,c=n.filter(u=>{const d=an(u,e,t,s);return Math.abs(d-o)<=l});return us(c,e,t,i)}function us(n,e,t,s){if(n.length===0)return null;let i=n[0],a=an(i,e,t,s);for(const r of n.slice(1)){const o=an(r,e,t,s);o<a&&(i=r,a=o)}return i}function Rl(n){return n.replace(/\.mp4($|\?)/,".yaml$1")}async function $l(n){try{const e=await at(n);if(!e.ok)return null;const t=await e.text(),s=nt(t),i=Ct(s.wallclockSeconds),a=Ct(s.computeUsed),r=Ct(s.memoryUsed),o=Ct(s.carbonBurnt),l=Ct(s.particlesUpdated),c=await Fl(n),u=Ul(s.summaryMetrics);return i===null||a===null||r===null||o===null||l===null?null:{wallclockSeconds:i,computeUsed:a,memoryUsed:r,carbonBurnt:o,particlesUpdated:l,parameterValues:c,summaryMetrics:u}}catch{return null}}async function Fl(n){try{const e=await at(Bl(n));if(!e.ok)return{};const t=await e.text(),s=nt(t);return Vl(s)}catch{return{}}}function Bl(n){return n.replace(/run_summary\.yaml($|\?)/,"parameters.yaml$1")}function Ct(n){const e=typeof n=="number"?n:Number(n);return Number.isFinite(e)?e:null}function Ul(n){if(!n||typeof n!="object")return{};const e=n,t={};for(const[s,i]of Object.entries(e)){if(!i||typeof i!="object")continue;const a=i,r=typeof a.label=="string"?a.label:s,o=a.value;o!=null&&(t[s]={label:r,value:String(o)})}return t}function Vl(n){if(!n||typeof n!="object")return{};const e={};for(const[t,s]of Object.entries(n)){const i=Ct(s);i!==null&&(e[t]=i)}return e}const ka="[UniverseEngine]";let Ea=!1;function wi(n){Ea=n}function Ia(){return Ea}function Ie(n,e){Ia()&&console.info(ka,n,e??"")}function Xe(n,e){Ia()&&console.warn(ka,n,e??"")}const Dl={local:"assets/local-manifest.json",online:ma};function Hl(n="local"){let e=n;const t=new Map,s=new Map,i=async a=>{const r=await Ls(e,t,s);return r.runs.filter(o=>o.simulationId===a).map(o=>jl(e,r,o,s)).filter(o=>o!==null)};return{getSource(){return e},setSource(a){t.delete(a),s.delete(a),No(),e=a,Ie("Manifest source updated",{source:a})},async preloadActiveManifest(){await Ls(e,t,s)},listRuns:i,async getRunById(a,r){return(await i(a)).find(l=>l.runId===r)??null},async findNearestVideo(a,r,o){const l=await Wl(e,t,s,a,r,o);if(l)return l;const c=Na(a);return Xe("Falling back to placeholder assets",{simClassId:a,source:e,fallbackUrl:c}),{url:c,liveDataUrl:Kl(a),summaryUrl:Rl(c)}}}}function jl(n,e,t,s){const i=t.defaultView??Object.keys(t.views)[0],a=i?t.views[i]:void 0;if(!i||!a)return null;const r=t.thumbnailPath?ql(n,e.primaryBase,t.thumbnailPath):null,o=n==="online"&&t.thumbnailPath&&e.backupBase?La(e.backupBase,t.thumbnailPath):null;return{url:Qe(n,a,s),liveDataUrl:Qe(n,t.liveDataPath,s),summaryUrl:Qe(n,t.summaryPath,s),audioUrl:t.audioPath?Qe(n,t.audioPath,s):void 0,views:Object.fromEntries(Object.entries(t.views).map(([l,c])=>[l,Qe(n,c,s)])),viewId:i,runId:t.runId,simulationId:t.simulationId,parameters:{...t.parameters??{}},thumbnailUrl:r,thumbnailFallbackUrl:o}}function ql(n,e,t){return n==="local"?oe(t):e?La(e,t):Ge(t)}function La(n,e){return`${n.replace(/\/+$/,"")}/${e.replace(/^\/+/,"")}`}function Na(n){switch(n){case"planetary":return oe("assets/planet_test.mp4");case"galaxy":return oe("assets/galaxy_test.mp4");case"cosmos":return oe("assets/cosmo_test.mp4");default:return oe("assets/galaxy_test.mp4")}}function Kl(n){switch(n){case"planetary":return oe("assets/planet_test_planetary_stats.csv");case"galaxy":return oe("assets/galaxy_test_galaxy_stats.csv");case"cosmos":return oe("assets/cosmo_test_cosmos_stats.csv");default:return oe("assets/galaxy_test_galaxy_stats.csv")}}async function Ls(n,e,t){const s=e.get(n);if(s)return s;const i=Dl[n],a=(n==="online"?Gl(i):fetch(oe(i),{cache:"no-store"}).then(async r=>{if(!r.ok)throw new Error(`Failed to load manifest: ${i}`);return Ie("Loaded manifest",{source:n,manifestPath:i}),await r.json()})).then(r=>(t.set(n,Yl()),r)).catch(r=>(t.delete(n),Xe("Manifest unavailable",{source:n,manifestPath:i,error:r instanceof Error?r.message:String(r)}),{version:1,runs:[]}));return e.set(n,a),a}async function Gl(n){const e=[n,ls];for(const t of e)try{const s=await fetch(t,{cache:"no-store"});if(!s.ok)continue;const i=await s.json(),a=i.primaryBase??_i(ma),r=i.backupBase??_i(ls);return Lo(a,r),t===ls&&Co("backup"),Ie("Loaded manifest",{source:"online",manifestPath:t,primaryBase:a,backupBase:r}),i}catch{continue}throw new Error(`Failed to load manifest: ${n}`)}async function Wl(n,e,t,s,i,a){const o=(await Ls(n,e,t)).runs.filter(h=>h.simulationId===s);if(o.length===0)return Xe("No manifest runs found for simulation",{simClassId:s,source:n}),null;const l=Pl(o,i,a);if(!l)return null;const c=an(l,i,a),u=l.defaultView??Object.keys(l.views)[0],d=l.views[u];return d?(Ie("Selected manifest-backed run",{simClassId:s,source:n,runId:l.runId,selectedValues:a,distance:c,viewId:u}),{url:Qe(n,d,t),liveDataUrl:Qe(n,l.liveDataPath,t),summaryUrl:Qe(n,l.summaryPath,t),audioUrl:l.audioPath?Qe(n,l.audioPath,t):void 0,viewId:u,runId:l.runId,views:Object.fromEntries(Object.entries(l.views).map(([h,g])=>[h,Qe(n,g,t)]))}):null}function Qe(n,e,t){const s=n==="local"?oe(e):Ge(e),i=t.get(n);return i?la(s,"_manifest",i):s}function Yl(){return`${Date.now()}`}function _i(n){const e=new URL(n);return`${e.protocol}//${e.host}`}const Zt={mode:"time",frames:[]};async function zl(n){const e=await at(n);if(!e.ok)throw new Error(`Failed to load live stats CSV: ${n}`);const t=await e.text();return Ql(t)}function Jl(n,e,t=0){if(n.mode==="row")return Zl(n.frames,e,t);const s=n.frames;if(s.length===0)return{};if(e<=s[0].t)return{...s[0].values};const i=s[s.length-1];if(e>=i.t)return{...i.values};const a=Xl(s,e),r=s[Math.max(0,a-1)],o=s[Math.min(s.length-1,a)],l=(e-r.t)/Math.max(o.t-r.t,1e-9);return ec(r.values,o.values,l)}function Xl(n,e){let t=1,s=n.length-1;for(;t<s;){const i=Math.floor((t+s)/2);n[i].t<=e?t=i+1:s=i}return t}function Ql(n){const e=n.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);if(e.length<2)return Zt;const t=ds(e[0]);return t[0]==="t"?{mode:"time",frames:e.slice(1).map(s=>{const i=ds(s),a={};for(let r=1;r<t.length;r+=1)a[t[r]]=i[r]??"";return{t:parseFloat(i[0]??"0")||0,values:a}})}:{mode:"row",frames:e.slice(1).map((s,i)=>{const a=ds(s),r={};for(let o=0;o<t.length;o+=1)r[t[o]]=a[o]??"";return{t:i,values:r}})}}function Zl(n,e,t){if(n.length===0)return{};if(!Number.isFinite(t)||t<=0)return{...n[0].values};const s=Math.max(0,Math.min(1,e/t)),i=Math.round(s*(n.length-1));return{...n[i].values}}function ds(n){const e=[];let t="",s=!1;for(let i=0;i<n.length;i+=1){const a=n[i];if(a==='"'){s=!s;continue}if(a===","&&!s){e.push(t),t="";continue}t+=a}return e.push(t),e}function ec(n,e,t){const s=new Set([...Object.keys(n),...Object.keys(e)]),i={};for(const a of s){const r=n[a]??"",o=e[a]??r,l=parseFloat(r),c=parseFloat(o);if(Number.isFinite(l)&&Number.isFinite(c)){const u=l+(c-l)*t;i[a]=tc(u);continue}i[a]=t<.5?r:o}return i}function tc(n){return n.toFixed(2).replace(new RegExp("\\.0+$|(?<=\\..*?)0+$","g"),"").replace(/\.$/,"")}function nc(n){sc(Xo,n)}function sc(n,e){const t=JSON.stringify(e);fetch(n,{method:"POST",headers:{"Content-Type":"application/json"},body:t,keepalive:!0}).then(s=>{s.ok?Ie("Run selection tracked",{simulationId:e.simulationId}):Xe("Run selection tracking rejected",{simulationId:e.simulationId,status:s.status})}).catch(s=>{if(Xe("Run selection tracking failed, falling back to sendBeacon",{simulationId:e.simulationId,error:s instanceof Error?s.message:String(s)}),navigator.sendBeacon){const i=new Blob([t],{type:"text/plain"});navigator.sendBeacon(n,i)}})}function ic(n,e){const t=[...e.filter(s=>s.primary!==!1),...e.filter(s=>s.primary===!1)];return[...n].sort((s,i)=>{for(const a of t){const r=(s.parameters[a.id]??Number.POSITIVE_INFINITY)-(i.parameters[a.id]??Number.POSITIVE_INFINITY);if(r!==0)return r}return s.runId.localeCompare(i.runId)})}function ac(n){if(n<=0)return[];const e=[{q:0,r:0}];for(let t=1;e.length<n;t+=1){const s=rc(t),i=n-e.length;i>=s.length?e.push(...s):e.push(...oc(s.length).slice(0,i).map(a=>s[a]))}return e}function rc(n){const e=[{q:1,r:0},{q:0,r:1},{q:-1,r:1},{q:-1,r:0},{q:0,r:-1},{q:1,r:-1}],t=[];let s={q:0,r:-n};for(const i of e)for(let a=0;a<n;a+=1)t.push(s),s={q:s.q+i.q,r:s.r+i.r};return t}function oc(n){if(n<=0)return[];const e=[0],t=[{start:0,steps:n}];for(;t.length>0&&e.length<n;){t.sort((o,l)=>l.steps-o.steps||o.start-l.start);const s=t.shift();if(!s||s.steps<=1)continue;const i=Math.floor(s.steps/2),a=s.steps-i,r=(s.start+i)%n;e.push(r),i>1&&t.push({start:s.start,steps:i}),a>1&&t.push({start:r,steps:a})}return e}const fs=208,hs=180,Nt=180;function lc(n,e){const t=ic(e,n.parameters),s=ac(t.length);if(t.length===0)return{nodes:[],stageWidth:fs+Nt*2,stageHeight:hs+Nt*2};const i=s.map(({q:l,r:c})=>({x:l*fs*.75,y:(c+l*.5)*hs})),a=Math.min(...i.map(({x:l})=>l)),r=Math.min(...i.map(({y:l})=>l)),o=t.map((l,c)=>({runId:l.runId,label:cc(n.parameters,l.parameters)||l.runId,thumbnailUrl:l.thumbnailUrl,thumbnailFallbackUrl:l.thumbnailFallbackUrl,placeholderUrl:n.placeholderImage,revealOrder:c,x:i[c].x-a+Nt,y:i[c].y-r+Nt,width:fs,height:hs}));return{nodes:o,stageWidth:Math.max(...o.map(l=>l.x+l.width))+Nt,stageHeight:Math.max(...o.map(l=>l.y+l.height))+Nt}}function cc(n,e){return n.filter(t=>Number.isFinite(e[t.id])).map(t=>{const s=e[t.id],i=t.displayFormat==="qualitative"&&t.qualiLabels?t.qualiLabels[Math.round(s)]??"--":Be(mt(s,t.step,{scale:t.valueScale,format:t.displayFormat,significantFigures:t.displaySignificantFigures}),t.displayUnit??t.unit);return`${t.label} ${i}`}).join(" · ")}const _n=2.2,ms=.88,Si=48,uc=8,dc=16,fc=8,hc=3e3,mc="(pointer: coarse), (width <= 768px), (height <= 450px)",pc=52;function gc(n,e){const t=document.createElement("section"),s=document.createElement("div"),i=document.createElement("div"),a=document.createElement("h2"),r=document.createElement("div"),o=document.createElement("p"),l=document.createElement("p"),c=document.createElement("button"),u=document.createElement("button"),d=document.createElement("div"),h=document.createElement("div"),g=document.createElement("div");t.className="overlay overlay--gallery is-hidden",t.hidden=!0,t.tabIndex=-1,t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.setAttribute("aria-label","Simulation run gallery"),s.className="gallery-overlay",i.className="gallery-overlay__header",a.className="gallery-overlay__title",r.className="gallery-overlay__meta",o.className="gallery-overlay__progress",l.className="gallery-overlay__readout",l.setAttribute("aria-live","polite"),c.className="gallery-overlay__play is-hidden",c.type="button",c.textContent="Play",u.className="gallery-overlay__close",u.type="button",u.setAttribute("aria-label","Close gallery"),u.textContent="×",d.className="gallery-overlay__viewport",h.className="gallery-overlay__stage",g.className="gallery-overlay__empty is-hidden",g.innerHTML=`
    <p class="gallery-overlay__empty-title">No runs in the gallery yet</p>
    <p class="gallery-overlay__empty-copy">Runs will appear when thumbnails are available.</p>
  `,r.append(o,l,c),i.append(a,r,u),d.appendChild(h),s.append(i,d,g),t.appendChild(s),n.appendChild(t);let y={nodes:[],stageWidth:0,stageHeight:0},m=0,p=ms,k=0,v=0,I=null;const _=new Map;let N=0,L=0,A=0,b=0,M=0,G=null,x=0,j=ms,q=0,K=0;const ge=new Set;let ie=null,E=null;u.addEventListener("click",e.onClose),t.addEventListener("click",w=>{w.target===t&&e.onClose()}),t.addEventListener("keydown",w=>{w.key==="Escape"?e.onClose():w.key==="Tab"&&we(w)});const F=w=>{const O=w.target.closest(".gallery-overlay__node");O&&(l.textContent=O.getAttribute("aria-label")??"")};return h.addEventListener("pointerover",F),h.addEventListener("focusin",F),h.addEventListener("pointerleave",()=>{l.textContent=(E==null?void 0:E.getAttribute("aria-label"))??""}),c.addEventListener("click",()=>{E!=null&&E.dataset.runId&&e.onSelectRun(E.dataset.runId)}),d.addEventListener("pointerdown",w=>{var O;if(G=((O=w.target.closest(".gallery-overlay__node"))==null?void 0:O.dataset.runId)??null,_.set(w.pointerId,{x:w.clientX,y:w.clientY}),d.setPointerCapture(w.pointerId),_.size>=2){I=null,G=null,d.classList.add("is-dragging"),ue();return}I=w.pointerId,N=w.clientX,L=w.clientY,A=k,b=v,M=0,d.classList.add("is-dragging")}),d.addEventListener("pointermove",w=>{if(_.has(w.pointerId)&&_.set(w.pointerId,{x:w.clientX,y:w.clientY}),_.size>=2){_e();return}if(w.pointerId!==I)return;const O=w.clientX-N,V=w.clientY-L;M=Math.max(M,Math.hypot(O,V)),k=A+O,v=b+V,z(),Q()}),d.addEventListener("pointerup",w=>ye(w,!0)),d.addEventListener("pointercancel",w=>ye(w,!1)),d.addEventListener("wheel",w=>{w.preventDefault();const O=d.getBoundingClientRect(),V=w.clientX-O.left,Z=w.clientY-O.top,B=(V-k)/p,ee=(Z-v)/p,re=w.deltaY<0?1.05:.96;p=Sn(p*re,$(),_n),k=V-B*p,v=Z-ee*p,z(),Q()},{passive:!1}),window.addEventListener("resize",()=>{t.hidden||C()}),{show(){t.hidden&&(ie=document.activeElement instanceof HTMLElement?document.activeElement:null),t.hidden=!1,t.classList.remove("is-hidden"),requestAnimationFrame(C),t.focus()},hide(){m+=1,ce(),t.hidden=!0,t.classList.add("is-hidden"),ie!=null&&ie.isConnected&&ie.focus(),ie=null},isVisible(){return!t.hidden},update(w,O,V){const Z=O.nodes.length>0&&!ge.has(w.id);O.nodes.length>0&&ge.add(w.id),y=O,a.textContent=`${w.label} Gallery`;const B=O.nodes.filter(ee=>V.has(ee.runId)).length;o.textContent=O.nodes.length>0?`${B} / ${O.nodes.length} explored`:"",l.textContent="",fe(null),h.style.width=`${O.stageWidth}px`,h.style.height=`${O.stageHeight}px`,g.classList.toggle("is-hidden",O.nodes.length>0),d.classList.toggle("is-hidden",O.nodes.length===0),X(O,V,Z,w.id==="cosmos"?fc:dc)}};function X(w,O,V,Z){const B=++m,ee=[...w.nodes].sort((Y,D)=>Y.revealOrder-D.revealOrder),re=[];h.replaceChildren();const ne=ee.map(Y=>{const D=document.createElement("button"),U=document.createElement("span"),te=document.createElement("img");return D.className=`gallery-overlay__node is-pending${V?"":" gallery-overlay__node--no-reveal-animation"}`,D.type="button",D.tabIndex=-1,D.dataset.runId=Y.runId,D.setAttribute("aria-label",Y.label),D.classList.toggle("is-lit",O.has(Y.runId)),D.style.left=`${Y.x}px`,D.style.top=`${Y.y}px`,D.style.width=`${Y.width}px`,D.style.height=`${Y.height}px`,D.addEventListener("click",Ne=>{Ne.detail===0&&e.onSelectRun(Y.runId)}),U.className="gallery-overlay__node-media",te.className="gallery-overlay__node-image",te.alt="",te.decoding="async",te.draggable=!1,U.appendChild(te),D.appendChild(U),h.appendChild(D),re.push(D),yc(te,[Y.thumbnailUrl,Y.thumbnailFallbackUrl,Y.placeholderUrl])});V?ve(B,re,ne,Z):ne.forEach((Y,D)=>{Y.then(()=>{B===m&&le(re[D])})})}async function ve(w,O,V,Z){for(let B=0;B<O.length;B+=1){if(await Promise.race([V[B],ki(hc)]),w!==m||t.hidden)return;le(O[B]),await ki(Z)}}function le(w){w.classList.remove("is-pending"),w.tabIndex=0}function we(w){const O=[u,...c.classList.contains("is-hidden")?[]:[c],...h.querySelectorAll(".gallery-overlay__node:not(.is-pending)")],V=O[0],Z=O[O.length-1],B=document.activeElement;w.shiftKey&&(B===V||B===t)?(w.preventDefault(),Z.focus()):!w.shiftKey&&B===Z&&(w.preventDefault(),V.focus())}function ye(w,O){if(!_.has(w.pointerId))return;const V=O&&_.size===1&&M<=uc?G:null;if(_.delete(w.pointerId),d.hasPointerCapture(w.pointerId)&&d.releasePointerCapture(w.pointerId),_.size===1){const[Z,B]=[..._.entries()][0];I=Z,N=B.x,L=B.y,A=k,b=v,M=0}else I=null,G=null,d.classList.remove("is-dragging");V&&(w.pointerType==="mouse"||(E==null?void 0:E.dataset.runId)===V?e.onSelectRun(V):fe(h.querySelector(`.gallery-overlay__node[data-run-id="${CSS.escape(V)}"]`)))}function fe(w){E==null||E.classList.remove("is-selected"),E=w,w==null||w.classList.add("is-selected"),l.textContent=(w==null?void 0:w.getAttribute("aria-label"))??"",c.classList.toggle("is-hidden",!w)}function ce(){for(const w of _.keys())d.hasPointerCapture(w)&&d.releasePointerCapture(w);_.clear(),I=null,G=null,d.classList.remove("is-dragging")}function ue(){const[w,O]=[..._.values()];if(!w||!O)return;x=Math.hypot(O.x-w.x,O.y-w.y),j=p;const V=d.getBoundingClientRect(),Z=(w.x+O.x)/2-V.left,B=(w.y+O.y)/2-V.top;q=(Z-k)/p,K=(B-v)/p}function _e(){const[w,O]=[..._.values()];if(!w||!O||x<=0)return;const V=d.getBoundingClientRect(),Z=(w.x+O.x)/2-V.left,B=(w.y+O.y)/2-V.top,ee=Math.hypot(O.x-w.x,O.y-w.y);p=Sn(j*(ee/x),$(),_n),k=Z-q*p,v=B-K*p,M=Math.max(M,Math.abs(ee-x)),z(),Q()}function C(){var O;if(t.hidden)return;p=$();const w=(O=y.nodes[0])==null?void 0:O.width;w&&window.matchMedia(mc).matches&&(p=Math.min(_n,Math.max(p,pc/w))),k=(d.clientWidth-y.stageWidth*p)/2,v=(d.clientHeight-y.stageHeight*p)/2,Q()}function $(){return y.stageWidth<=0||y.stageHeight<=0?ms:Math.min(_n,Math.max(.1,Math.min((d.clientWidth-Si*2)/y.stageWidth,(d.clientHeight-Si*2)/y.stageHeight)))}function z(){const w=(d.clientWidth-y.stageWidth*p)/2,O=(d.clientHeight-y.stageHeight*p)/2,V=Math.max(120,(y.stageWidth*p-d.clientWidth)/2+120),Z=Math.max(120,(y.stageHeight*p-d.clientHeight)/2+120);k=Sn(k,w-V,w+V),v=Sn(v,O-Z,O+Z)}function Q(){h.style.transform=`translate(${k}px, ${v}px) scale(${p})`}}async function yc(n,e){const t=[...new Set(e.filter(Boolean))];for(const s of t)try{await bc(n,s);return}catch{continue}}function bc(n,e){return new Promise((t,s)=>{const i=()=>{r(),n.decode().catch(()=>{}).then(t)},a=()=>{r(),s(new Error(`Failed to load gallery image: ${e}`))},r=()=>{n.removeEventListener("load",i),n.removeEventListener("error",a)};n.addEventListener("load",i,{once:!0}),n.addEventListener("error",a,{once:!0}),n.src=e,n.complete&&(n.naturalWidth>0?i():a())})}function ki(n){return new Promise(e=>window.setTimeout(e,n))}function Sn(n,e,t){return Math.min(Math.max(n,e),t)}const vc={planetary:"Explore giant impacts and the many possible collision outcomes.",galaxy:"Explore galaxies across different masses and environments.",cosmos:"Explore universes with different physical laws."};function wc(n,e,t,s){const i=document.createElement("section"),a=document.createElement("div"),r=document.createElement("button"),o=document.createElement("div");i.className="overlay overlay--gallery-selector is-hidden",i.hidden=!0,i.tabIndex=-1,i.setAttribute("role","dialog"),i.setAttribute("aria-modal","true"),i.setAttribute("aria-label","Choose a gallery"),a.className="entry-overlay gallery-selector-overlay",a.innerHTML=`
    <p class="entry-overlay__eyebrow">Universe Engine</p>
    <h1 class="entry-overlay__title">Choose a gallery</h1>
  `,r.className="gallery-overlay__close gallery-selector-overlay__close",r.type="button",r.setAttribute("aria-label","Close gallery selection"),r.textContent="×",o.className="entry-overlay__actions",a.append(o,r),i.appendChild(a),n.appendChild(i);function l(c){o.replaceChildren();for(const u of c){const d=document.createElement("button");d.className="entry-overlay__button",d.type="button",d.innerHTML=`
        <span class="entry-overlay__button-label">${u.label}</span>
        <span class="entry-overlay__button-description">${vc[u.id]??"Explore this simulation gallery."}</span>
      `,d.addEventListener("click",()=>t(u)),o.appendChild(d)}}return l(e),r.addEventListener("click",s),i.addEventListener("click",c=>{c.target===i&&s()}),i.addEventListener("keydown",c=>{c.key==="Escape"&&s()}),{show(){i.hidden=!1,i.classList.remove("is-hidden"),i.focus()},hide(){i.hidden=!0,i.classList.add("is-hidden")},setSimulationClasses:l}}const _c="universe-engine-gallery-progress:";function Sc(n){return Ca(n).completedRunIds}function kc(n,e){const t=new Set(Ca(n).completedRunIds);t.add(e);const s=[...t].sort();try{localStorage.setItem(Aa(n),JSON.stringify({completedRunIds:s}))}catch{}return s}function Ca(n){try{const e=localStorage.getItem(Aa(n)),t=e?JSON.parse(e):{};return{completedRunIds:Array.isArray(t.completedRunIds)?t.completedRunIds.filter(s=>typeof s=="string"):[]}}catch{return{completedRunIds:[]}}}function Aa(n){return`${_c}${n}`}const Ei=50*1024*1024,Ec=8,Ic=6e3,Lc=8e3,Nc=7e3,Cc=1200,Ac=250,Tc="(max-width: 768px), (max-height: 450px)",Mc="(hover: none), (pointer: coarse)",Oc=2e3,xc=250,Pc=1,Rc=1500,ps={galaxy:"tron",planetary:"matrix",cosmos:"hal"};function $c(n){const e=Lt.map(f=>f.id);let t=bl(e),s=Qs(t);const i=Hl(t.manifestSource),a=Cl(),r=window.matchMedia(Tc),o=window.matchMedia(Mc);wi(t.verboseLogging),t.manifestSource==="online"&&i.preloadActiveManifest();let l=Zs(t.lockedScaleId)??s[0]??Lt[0],c=t.lockedScaleId?ps[l.id]:ko(),u=!1,d=0,h=!1,g=!1,y=!1,m=0,p=l,k=null,v=null,I=!1,_=t.audioMutedByDefault,N=t.defaultAudioVolume,L=0;const A=new Set;let b=null,M=0,G=Zt,x=null,j=0,q=!r.matches,K=!1;const ge=Object.fromEntries(Lt.map(f=>[f.id,ja(f)]));is(c);const ie=Na(l.id),E=To(n,ie),F=document.createElement("audio");F.preload="auto",F.hidden=!0,F.setAttribute("playsinline","true"),F.muted=_,F.volume=N,n.appendChild(F);const X=document.createElement("div");X.className="display-chrome",X.classList.add("is-hidden"),n.appendChild(X);const ve=document.createElement("div");ve.className="orientation-overlay",ve.innerHTML=`
    <div class="orientation-overlay__card" role="status" aria-live="polite">
      <div class="orientation-overlay__icon" aria-hidden="true"></div>
      <p class="orientation-overlay__title">Please rotate to landscape</p>
      <p class="orientation-overlay__copy">Portrait mode is not supported.</p>
    </div>
  `,n.appendChild(ve);const le=document.createElement("div");le.className="swift-logo",le.innerHTML=`
    <img
      class="swift-logo__image"
      src="${oe("assets/credits/swift-logo.webp")}"
      alt="SWIFT"
      decoding="async"
    />
    <img
      class="swift-logo__image-compact"
      src="${oe("assets/credits/swift-logo-compact.webp")}"
      alt="SWIFT"
      decoding="async"
    />
  `,n.appendChild(le);const we=document.createElement("div");we.className="synth-logo is-hidden",we.innerHTML=`
    <img
      class="synth-logo__image"
      src="${oe("assets/credits/synthesizer_banner.webp")}"
      alt="Synthesizer"
      decoding="async"
    />
    <img
      class="synth-logo__image-compact"
      src="${oe("assets/credits/synthesizer_banner_compact.webp")}"
      alt="Synthesizer"
      decoding="async"
    />
  `,n.appendChild(we);const ye=document.createElement("img");ye.className="app-partner-logo",ye.src=oe("assets/dirac-hpc-white.webp"),ye.alt="DIRAC HPC",ye.decoding="async",n.appendChild(ye);const fe=document.createElement("div");fe.className="display-chrome__top-left is-hidden",n.appendChild(fe);const ce=El(fe,{onHome(){Yn()},onParameters(){jt("parameters")},onGallery(){n.dataset.mode==="entry"?ot.show():Hn()},onViewSelected(f){if(f==="credits"){jt("credits");return}jt(f)},showHome:!t.lockedScaleId});ce.setFullscreenVisible(!t.lockFullscreen);const ue=document.createElement("div");ue.className="display-chrome__left-center",X.appendChild(ue);const _e=ul(ue,{onSelect(f){Ws(f)},onInfo(f,S,T){$.textContent=S,z.textContent=T,C.classList.add("is-visible")}}),C=document.createElement("div");C.className="view-info-overlay",C.innerHTML=`
    <div class="view-info-overlay__card">
      <button class="view-info-overlay__close" type="button" aria-label="Close">&times;</button>
      <h3 class="view-info-overlay__title"></h3>
      <p class="view-info-overlay__text"></p>
    </div>
  `,n.appendChild(C);const $=C.querySelector(".view-info-overlay__title"),z=C.querySelector(".view-info-overlay__text"),Q=C.querySelector(".view-info-overlay__close");C.addEventListener("click",f=>{f.target===C&&C.classList.remove("is-visible")}),Q.addEventListener("click",()=>{C.classList.remove("is-visible")});const w=document.createElement("div");w.className="display-chrome__top-center is-hidden",X.appendChild(w);const O=document.createElement("div");O.className="display-chrome__top-right",X.appendChild(O);const V=$o(O);function Z(){q=!r.matches,ut(O,q),q&&(st(M),x&&G.frames.length===0&&j>0&&Ys(x,j))}Z(),r.addEventListener("change",Z);const B=document.createElement("div");B.className="display-chrome__center-status",B.innerHTML=`
    <div class="display-chrome__center-status-inner">
      <p class="display-chrome__center-kicker">Simulation Active</p>
      <h2 class="display-chrome__center-title">DISPLAY_STATE</h2>
      <div class="display-chrome__center-dots"><span></span><span></span><span></span></div>
    </div>
  `,X.appendChild(B);const ee=Ll();E.setPlaybackRate(ee);const re=document.createElement("div");re.className="display-chrome__bottom",X.appendChild(re);const ne=Oo(re,{onChange(f){yt(f)},onTogglePlay:Ks,onAudioToggle:Fa,onSpeedChange:Ba,onSummaryClick:$a,onScrubStart(){Ae(),Je()},onScrubEnd(){Te(),E.isPaused()||Ce()},initialSpeed:ee});ne.setPlaying(!E.isPaused()),ne.setAudioVisible(!1),ne.setMuted(_),F.addEventListener("loadedmetadata",()=>{F.playbackRate=E.getPlaybackRate(),Kt({force:!0}),Pe()});let Y=null,D=null,U=null,te=!1,Ne=!1,ze=0,$e=!1,De=null,W=0,be=Number.NEGATIVE_INFINITY;function Ce(){if(Y!==null)return;function f(){const S=E.getPlaybackFraction();ne.setPosition(S),E.isPaused()?Y=null:Y=requestAnimationFrame(f)}Y=requestAnimationFrame(f)}function Je(){Y!==null&&(cancelAnimationFrame(Y),Y=null)}function yt(f){D=f,U===null&&(U=requestAnimationFrame(()=>{if(U=null,D===null)return;const S=D;D=null,E.seekToFraction(S)}))}function bt(){if(D===null)return;U!==null&&(cancelAnimationFrame(U),U=null);const f=D;D=null,E.seekToFraction(f)}function vt(){De!==null&&(window.clearTimeout(De),De=null)}function Vt(){if(!(b!=null&&b.views))return[];const f=St(l,b);return Object.entries(b.views).filter(([S])=>S!==f).map(([,S])=>Ge(S)).filter(Boolean)}function P(){vt(),E.suspendPrewarming()}function se(f=Cc){vt(),!(te||E.isPaused())&&(De=window.setTimeout(()=>{De=null,!(te||E.isPaused())&&(E.resumePrewarming(),E.prewarmSources(Vt()))},Math.max(0,f)))}function Ae(){te||(ze+=1,$e=!1,Ne=!E.isPaused(),te=!0,W=0,P(),E.pause(),Pe())}async function Te(){if(!te)return;const f=++ze;te=!1,W=0,bt(),await E.waitForSeekSettled(xc),f===ze&&(Kt({force:!0}),M=E.getCurrentTimeSeconds(),st(M),Ne&&($e=!0,Jt(E)),se(),Pe({forceAudioSync:!1}))}E.onPlayStateChange(f=>{if(ne.setPlaying(!f),f?(Je(),P()):(Ce(),se(0)),!f&&$e){$e=!1;return}Pe()}),E.onTimeUpdate(f=>{if(M=f*E.getDurationSeconds(),te){const S=performance.now();if(S-W<Ac)return;W=S}st(M),!te&&Kt()});const He=document.createElement("div");He.className="overlay-layer",n.appendChild(He);const wt=ha();wt.infoButton.classList.add("is-hidden"),wt.infoButton.hidden=!0,n.appendChild(wt.infoButton),n.appendChild(wt.infoModal);const un=gc(He,{onClose:Hs,onSelectRun(f){Ta(f)}}),ke=ol(He,{onReplay:Ra,onParameters:()=>jt("parameters"),onGallery:()=>void Hn(!0),onHome:Yn,showHome:!t.lockedScaleId});E.onEnded(()=>{u=!0,d+=1,b!=null&&b.runId&&kc(l.id,b.runId);const f=E.captureFrame();ke.update(l,xe(),E.getDurationSeconds(),k,f,d),ke.show(),Pe()});async function Hn(f=!1,S=l,T=!1){const R=++m,J=S;h=f,g=T,p=J,un.isVisible()||(y=!E.isPaused()),E.pause(),f&&ke.hide();const de=await i.listRuns(J.id);if(R!==m)return;const Se=lc(J,de),kt=new Set(Sc(J.id));un.update(J,Se,kt),un.show()}function Hs(){m+=1,un.hide(),h&&u&&ke.show(),g&&ot.show(),y&&Jt(E),h=!1,g=!1,y=!1}async function Ta(f){const S=p,T=await i.getRunById(S.id,f);if(!T){Xe("Gallery run is no longer available",{simulationId:S.id,runId:f});return}Gn(S);const R={...xe()};for(const J of S.parameters){const de=T.parameters[J.id];Number.isFinite(de)&&(R[J.id]=de)}ge[S.id]=R,Ee.setSimulation(S,R),h=!1,g=!1,y=!1,ot.hide(),Hs(),ke.hide(),await Gs(T)}const jn=Ko(He,s,f=>{Gn(f),jt("parameters")}),ot=wc(He,s,f=>{ot.hide(),Hn(!1,f,!0)},()=>ot.hide()),Ee=Sl(He,{simClass:l,values:xe(),theme:c,advancedSettings:t,availableScales:Lt,onValuesChange:Oa,onThemeChange:Wn,onRun:()=>{Ie("Parameters submitted — starting run",{simClassId:l.id}),Gs().catch(f=>{Xe("Run failed to start",{simClassId:l.id,error:f instanceof Error?f.message:String(f)})})},onResetGalaxyChecklist:()=>{ke.resetGalaxyChecklist()},onApplySettings:xa,onClose:Pa,initialView:"parameters"});Ee.setBackVisible(!t.lockedScaleId);const qn=kl(He);ne.setPosition(0),st(),ke.hide();const lt=new WeakMap,je=f=>{const S=lt.get(f);S&&(clearTimeout(S),lt.delete(f)),f.classList.remove("side-collapsed")},Dt=f=>{const S=lt.get(f);S&&clearTimeout(S),lt.set(f,setTimeout(()=>{f.classList.add("side-collapsed"),lt.delete(f)},Oc))},dn=f=>{const S=lt.get(f);S&&(clearTimeout(S),lt.delete(f)),f.classList.add("side-collapsed")},Kn=(f,S)=>{const T=S.isCollapsible??(()=>!0);f.addEventListener("mouseenter",()=>je(f)),f.addEventListener("mouseleave",()=>{if(!T()){je(f);return}Dt(f)}),f.addEventListener("focusin",()=>je(f)),f.addEventListener("focusout",R=>{if(!f.contains(R.relatedTarget)){if(!T()){je(f);return}Dt(f)}}),f.addEventListener("click",()=>{if(!T()){je(f);return}if(f.classList.contains("side-collapsed")){je(f),Dt(f);return}S.toggleOnClick?dn(f):Dt(f)}),T()?dn(f):je(f)};function Ma(){return o.matches}Kn(fe,{toggleOnClick:!0,isCollapsible:()=>n.dataset.mode==="display"}),Kn(ue,{toggleOnClick:!0}),Kn(re,{toggleOnClick:!1,isCollapsible:()=>!1});let Ht=0,_t=null,fn=0;const js=()=>{_t!==null&&(cancelAnimationFrame(_t),_t=null)},qs=()=>{if(_t!==null)return;fn=E.getPlaybackFraction();const f=()=>{if(Ht===0){js();return}const T=12*(1/60)/Math.max(E.getDurationSeconds(),1);fn=Math.max(0,Math.min(1,fn+Ht*T)),E.seekToFraction(fn),_t=requestAnimationFrame(f)};_t=requestAnimationFrame(f)};document.addEventListener("keydown",f=>{if(n.dataset.mode==="display"&&!(f.target instanceof HTMLInputElement||f.target instanceof HTMLTextAreaElement))switch(f.key){case"Escape":f.preventDefault(),C.classList.contains("is-visible")?C.classList.remove("is-visible"):Yn();break;case" ":f.preventDefault(),Ks();break;case"ArrowLeft":f.preventDefault(),je(re),Ht=-1,qs();break;case"ArrowRight":f.preventDefault(),je(re),Ht=1,qs();break;case"ArrowUp":case"ArrowDown":{if(f.preventDefault(),je(ue),Dt(ue),!(b!=null&&b.views)||Object.keys(b.views).length<=1)break;const S=l.views.filter(de=>{var Se;return((Se=b==null?void 0:b.views)==null?void 0:Se[de.id])!==void 0});if(S.length<=1)break;const T=b.viewId??St(l,b),R=S.findIndex(de=>de.id===T),J=f.key==="ArrowUp"?(R-1+S.length)%S.length:(R+1)%S.length;Ws(S[J].id);break}}}),document.addEventListener("keyup",f=>{(f.key==="ArrowLeft"||f.key==="ArrowRight")&&(Ht=0,js())}),E.hideMedia(),E.pause(),ct(t.lockedScaleId?"config":"entry");function Gn(f){f.id===l.id&&K||(l=f,Jn(),Wn(ps[f.id]),Ee.setSimulation(l,xe()),ne.setPosition(0),st(),hn(),zn())}function Oa(f){ge[l.id]={...f},Ie("Parameter values updated",{simClassId:l.id,values:ge[l.id]}),st()}function Wn(f){c=f,is(f),Ee.setTheme(f)}function jt(f){f==="parameters"&&(E.hideMedia(),E.pause(),E.clearSource(),Ee.setSimulation(l,xe())),Ee.setView(f),ct("config")}function xa(f){if(er(f),K){ke.hide(),ct("display");return}Ee.setSimulation(l,xe()),Ee.setView("parameters")}function Pa(){if(ke.hide(),!K&&t.lockedScaleId){Ee.setSimulation(l,xe()),Ee.setView("parameters");return}ct(K?"display":"entry")}function Yn(){t.lockedScaleId||(Ie("Returning to home screen",{simClassId:l.id}),Jn(),K=!1,E.hideMedia(),ct("entry"))}function Ra(){u=!1,ke.hide(),E.getPlaybackFraction()>=.999&&(E.resetPlayback(),Kt({force:!0})),Jt(E),Pe()}function $a(){u=!0,d+=1,E.pause();const f=k?E.captureFrame():null;ke.update(l,xe(),E.getDurationSeconds(),k,f,d),ke.show(),Pe()}function Ks(){E.isPaused()?Jt(E):E.pause()}function Fa(){_=!_,Pe()}function Ba(f){E.setPlaybackRate(f),F.playbackRate=f,Nl(f),ne.setSpeed(f)}async function Gs(f){const S=xe(),T=a.start();j=T,Ie("Run requested",{simClassId:l.id,values:S,manifestSource:i.getSource()});const R=f??await i.findNearestVideo(l.id,l.parameters,S);if(!a.isCurrent(T))return;Jn({preserveRunRequest:!0}),b=R;const J=St(l,R),de=Ao(i.getSource());nc({simulationId:l.id,parameters:S,manifestSource:i.getSource(),matchedRunId:R.runId,assetHostMode:de.mode,assetHostBase:de.base});const Se=Wa(R,J)??R.url,kt=Object.entries(R.views??{}).filter(([qe])=>qe!==J).map(([,qe])=>qe);x=R.liveDataUrl,Ys(R.liveDataUrl,T),Ka(R.summaryUrl,T),za(R.summaryUrl,T,R.audioUrl),E.setMuted(!0),hn(J),qt(),ct("initializing");const Gt=Ua(Se);E.resumePrewarming(),E.prewarmSources(kt);const mn=(async()=>{const qe=await Gt;a.isCurrent(T)&&(Ie(`Prepared active video source: ${qe.ownedObjectUrl?"FULL-FETCH":"PROGRESSIVE"}`,{selectedViewUrl:Se,waitsForBuffer:qe.shouldWaitForBuffer}),E.setSource(qe.src,{ownedObjectUrl:qe.ownedObjectUrl}),E.pause(),await E.waitForLoadedData(Lc),a.isCurrent(T)&&qe.shouldWaitForBuffer&&await E.waitForBufferedAhead(Ec,Ic))})();await new Promise(qe=>{qn.show(xl(l),qe,mn,{minTerminalTimeMs:Qa()})}),a.isCurrent(T)&&(K=!0,E.showMedia(),Jt(E),ct("display"),Pe())}async function Ua(f){const S=Ge(f),T=await Va(f);if(T!==null&&T>0&&T<=Ei){Ie("Downloading active video behind loading overlay",{videoUrl:S,contentLength:T});try{const R=await at(f);if(!R.ok)throw new Error(`Failed to download active video: ${S}`);const J=await R.blob();return Ie(`Active video full fetch complete: ${J.size} bytes`,{videoUrl:Ge(f),blobType:J.type}),{src:URL.createObjectURL(J),ownedObjectUrl:!0,shouldWaitForBuffer:!1}}catch(R){Xe(`Full-fetch FAILED; falling back to progressive: ${R instanceof Error?R.message:String(R)}`,{videoUrl:f})}}return T!==null?Ie("Active video exceeds full-fetch threshold; using progressive load",{videoUrl:f,contentLength:T,fullFetchMaxBytes:Ei}):Ie("Could not determine active video size; using progressive load",{videoUrl:f}),Ie("Using progressive active video load",{videoUrl:f}),{src:Ge(f),ownedObjectUrl:!1,shouldWaitForBuffer:!0}}async function Va(f){try{const S=await at(f,{headers:{Range:"bytes=0-0"}});Ie("Probed active video size with range request",{videoUrl:f,ok:S.ok,status:S.status,contentLength:S.headers.get("Content-Length"),contentRange:S.headers.get("Content-Range")});const T=Ha(S.headers.get("Content-Length"));if(T!==null)return T;const R=Da(S.headers.get("Content-Range"));return R!==null?R:null}catch(S){return Xe("Could not probe active video size",{videoUrl:f,error:S instanceof Error?S.message:String(S)}),null}}function Da(f){if(!f)return null;const S=f.match(/bytes\s+\d+-\d+\/(\d+)/i);if(!S)return null;const T=Number(S[1]);return Number.isFinite(T)&&T>0?T:null}function Ha(f){if(!f)return null;const S=Number(f);return Number.isFinite(S)?S:null}function ct(f){if(n.dataset.mode=f,ce.setGalleryPlural(f==="entry"),ot.hide(),f==="entry"?document.documentElement.setAttribute("data-theme","glass"):f==="display"&&is(c),ut(X,f==="display"||f==="config"),ut(le,f==="display"||f==="entry"),ut(fe,f==="entry"||f==="config"||f==="display"),ut(wt.infoButton,f==="config"&&!!t.lockedScaleId),(f!=="config"||!t.lockedScaleId)&&wt.close(),f!=="display"?je(fe):dn(fe),f==="entry"&&!t.lockedScaleId?jn.show():jn.hide(),f==="config"?(qn.hide(),Ee.setSimulation(l,xe()),Ee.show()):Ee.hide(),f!=="display")ke.hide(),_e.hide(),w.classList.add("is-hidden"),w.innerHTML="";else if(u){const T=E.captureFrame();ke.update(l,xe(),E.getDurationSeconds(),k,T,d),ke.show()}else hn();!K||f==="initializing"?(E.hideMedia(),f==="initializing"&&E.pause()):E.showMedia(),f!=="initializing"&&qn.hide(),zn(),Pe()}function zn(){if(n.dataset.mode==="entry"){ut(we,!0);return}const f=n.dataset.mode==="display",S=l.id==="galaxy";ut(we,f&&S)}function st(f=0){if(!q)return;const S=Jl(G,f,E.getDurationSeconds()),T=Ga(l,k,f,E.getDurationSeconds());V.update(l,xe(),{...S,...T})}function hn(f){const S=l.views.filter(J=>{var de;return((de=b==null?void 0:b.views)==null?void 0:de[J.id])!==void 0});if(S.length<=1){_e.hide(),w.classList.add("is-hidden");return}const T=f??St(l,b),R=S.find(J=>J.id===T);_e.update(S,T),R?(w.classList.remove("is-hidden"),w.innerHTML=`<span class="viewport-title">${R.label??R.id}</span>`):w.classList.add("is-hidden")}function Jn(f={}){f.preserveRunRequest||(a.invalidate(),j=0),G=Zt,x=null,u=!1,k=null,b=null,M=0,te=!1,Ne=!1,ze+=1,$e=!1,D=null,vt(),U!==null&&(cancelAnimationFrame(U),U=null),ke.hide(),_e.hide(),w.classList.add("is-hidden"),w.innerHTML="",E.pause(),F.pause(),E.clearPrewarmedSources(),E.resetPlayback(),ne.setPosition(0),Xs()}function Ws(f){if(Ma()&&dn(ue),!(b!=null&&b.views)||f===St(l,b))return;const S=Ge(b.views[f]);if(!S)return;b.viewId=f;const T=!E.isPaused()&&!u,R=u?0:E.getPlaybackFraction();u=!1,ke.hide(),E.setSource(S,{seekFraction:R,autoplay:T}),E.prewarmSources(Vt()),T&&!te?se():P(),hn(f),qt(),Pe(),C.classList.remove("is-visible"),zn()}function xe(){return{...ge[l.id]}}function ja(f){return Object.fromEntries(f.parameters.map(S=>[S.id,qa(S)]))}function qa(f){if(f.logScale){const de=Math.log10(f.min),Se=Math.log10(f.max);return 10**(de+Math.random()*(Se-de))}const S=Math.max(0,Math.round((f.max-f.min)/f.step)),T=Math.floor(Math.random()*(S+1)),R=f.min+T*f.step,J=fa(f.step);return Number(R.toFixed(J))}async function Ys(f,S){if(!q){G=Zt;return}let T=Zt;try{T=await zl(f)}catch(R){Xe("Failed to load live stats",{url:f,error:R instanceof Error?R.message:String(R)})}a.isCurrent(S)&&(G=T,st())}async function Ka(f,S){const T=await $l(f);a.isCurrent(S)&&(k=T,st(M))}function Ga(f,S,T,R){if(!S||!Number.isFinite(R)||R<=0)return{};const J=Math.max(0,Math.min(1,T/R)),de={};for(const Se of f.metadata.liveStats){if(!Se.live||!Se.fromVideo||!Se.scaleWithTime)continue;const kt=Se.videoKey??Se.id,Gt=S[kt];if(typeof Gt!="number"||!Number.isFinite(Gt))continue;const mn=Gt*J;de[Se.id]=Se.integer?String(Math.floor(mn)):String(mn)}return de}function ut(f,S){f.hidden=!S,f.classList.toggle("is-hidden",!S)}function St(f,S){return S!=null&&S.views?S.viewId??Object.keys(S.views)[0]:S==null?void 0:S.viewId}function Wa(f,S){return!S||!f.views?null:f.views[S]??null}function zs(){const f=St(l,b);return f?l.views.some(S=>S.id===f&&S.audio):!1}function Ya(f,S){return S||f.replace(/run_summary\.yaml($|\?)/,"audio_track.wav$1")}async function za(f,S,T){const R=Ya(f,T),J=Ge(R);if(A.has(J)){Js(J);return}const de=++L,Se=await Ja(R);if(!(!a.isCurrent(S)||de!==L)){if(!Se){Xs();return}A.add(J),Js(J)}}function Js(f){v=f,I=!0,F.playbackRate=E.getPlaybackRate(),F.src!==v&&(F.pause(),F.src=v,F.load()),qt(),Pe()}async function Ja(f){try{if((await at(f,{method:"HEAD"})).ok)return!0}catch{}try{return(await at(f,{headers:{Range:"bytes=0-0"}})).ok}catch{return!1}}function Xs(){L+=1,v=null,I=!1,F.pause(),F.removeAttribute("src"),F.load(),qt()}function Xa(){_=t.audioMutedByDefault,N=t.defaultAudioVolume,F.muted=_,F.volume=N,ne.setMuted(_)}function qt(){ne.setAudioVisible(zs()&&I&&!!v),ne.setMuted(_)}function Kt(f={}){if(!I||!Number.isFinite(F.duration)||F.duration<=0)return;const S=f.force??!1,T=Math.max(0,Math.min(F.duration,E.getCurrentTimeSeconds())),R=Math.abs(F.currentTime-T);if(!S&&R<=(f.driftThresholdSeconds??Pc))return;const J=performance.now();!S&&J-be<Rc||(F.currentTime=T,be=J)}function Pe(f={}){const S=zs()&&I&&!!v;if(qt(),F.muted=_,F.volume=N,F.playbackRate=E.getPlaybackRate(),!S){F.pause();return}if(Kt({force:f.forceAudioSync??F.paused}),n.dataset.mode!=="display"||E.isPaused()||u||te){F.pause();return}F.play().catch(()=>{_=!0,F.muted=!0,ne.setMuted(!0)})}function Qs(f){const S=new Set(_l(f,e));return Lt.filter(T=>S.has(T.id))}function Zs(f){return f?Lt.find(S=>S.id===f)??null:null}function Qa(){return i.getSource()!=="local"?ks.MIN_TERMINAL_TIME_MS:Za(ks.MIN_TERMINAL_TIME_MS,Nc)}function Za(f,S){const T=Math.ceil(Math.min(f,S)),R=Math.floor(Math.max(f,S));return Math.floor(Math.random()*(R-T+1))+T}function er(f){const S=l.id,T=t.manifestSource;t=vl(f,e),wi(t.verboseLogging),s=Qs(t),i.setSource(t.manifestSource),t.manifestSource==="online"&&i.preloadActiveManifest(),ce.setHomeVisible(!t.lockedScaleId),ce.setFullscreenVisible(!t.lockFullscreen),ke.setHomeVisible(!t.lockedScaleId),jn.setSimulationClasses(s),ot.setSimulationClasses(s),Ee.setAdvancedSettings(t),Ee.setBackVisible(!t.lockedScaleId),Ie("Advanced settings updated",t),Xa(),Pe(),T!==t.manifestSource&&(b=null);const R=Zs(t.lockedScaleId);R&&(Gn(R),R.id!==S&&(K=!1,E.hideMedia(),Ee.setView("parameters")),K||(Wn(ps[R.id]),Ee.setSimulation(l,xe())))}}function Fc(){const n=document.getElementById("app");if(!n)throw new Error("App mount element not found.");$c(n)}Fc();
//# sourceMappingURL=main-BOdYh9Gu.js.map
