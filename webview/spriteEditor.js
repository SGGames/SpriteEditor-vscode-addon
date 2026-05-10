/*! For license information please see spriteEditor.js.LICENSE.txt */
(()=>{"use strict";const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),s=new WeakMap;class a{constructor(t,e,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const i=this.t;if(e&&void 0===t){const e=void 0!==i&&1===i.length;e&&(t=s.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&s.set(i,t))}return t}toString(){return this.cssText}}const o=(t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new a(s,t,i)},n=(i,s)=>{if(e)i.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of s){const s=document.createElement("style"),a=t.litNonce;void 0!==a&&s.setAttribute("nonce",a),s.textContent=e.cssText,i.appendChild(s)}},r=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new a("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:l,defineProperty:d,getOwnPropertyDescriptor:h,getOwnPropertyNames:c,getOwnPropertySymbols:p,getPrototypeOf:u}=Object,m=globalThis,g=m.trustedTypes,v=g?g.emptyScript:"",f=m.reactiveElementPolyfillSupport,b=(t,e)=>t,y={toAttribute(t,e){switch(e){case Boolean:t=t?v:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},x=(t,e)=>!l(t,e),$={attribute:!0,type:String,converter:y,reflect:!1,useDefault:!1,hasChanged:x};Symbol.metadata??=Symbol("metadata"),m.litPropertyMetadata??=new WeakMap;class w extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=$){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&d(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:a}=h(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const o=s?.call(this);a?.call(this,e),this.requestUpdate(t,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??$}static _$Ei(){if(this.hasOwnProperty(b("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(b("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b("properties"))){const t=this.properties,e=[...c(t),...p(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(r(t))}else void 0!==t&&e.push(r(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return n(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const a=(void 0!==i.converter?.toAttribute?i.converter:y).toAttribute(e,i.type);this._$Em=t,null==a?this.removeAttribute(s):this.setAttribute(s,a),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),a="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:y;this._$Em=s;const o=a.fromAttribute(e,t.type);this[s]=o??this._$Ej?.get(s)??o,this._$Em=null}}requestUpdate(t,e,i){if(void 0!==t){const s=this.constructor,a=this[t];if(i??=s.getPropertyOptions(t),!((i.hasChanged??x)(a,e)||i.useDefault&&i.reflect&&a===this._$Ej?.get(t)&&!this.hasAttribute(s._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:a},o){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==a||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}}w.elementStyles=[],w.shadowRootOptions={mode:"open"},w[b("elementProperties")]=new Map,w[b("finalized")]=new Map,f?.({ReactiveElement:w}),(m.reactiveElementVersions??=[]).push("2.1.1");const _=globalThis,k=_.trustedTypes,M=k?k.createPolicy("lit-html",{createHTML:t=>t}):void 0,S="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,C="?"+E,D=`<${C}>`,N=document,A=()=>N.createComment(""),U=t=>null===t||"object"!=typeof t&&"function"!=typeof t,I=Array.isArray,P="[ \t\n\f\r]",z=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,O=/-->/g,F=/>/g,R=RegExp(`>|${P}(?:([^\\s"'>=/]+)(${P}*=${P}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),H=/'/g,q=/"/g,T=/^(?:script|style|textarea|title)$/i,W=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),L=W(1),G=(W(2),W(3),Symbol.for("lit-noChange")),B=Symbol.for("lit-nothing"),j=new WeakMap,K=N.createTreeWalker(N,129);function V(t,e){if(!I(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==M?M.createHTML(e):e}const X=(t,e)=>{const i=t.length-1,s=[];let a,o=2===e?"<svg>":3===e?"<math>":"",n=z;for(let e=0;e<i;e++){const i=t[e];let r,l,d=-1,h=0;for(;h<i.length&&(n.lastIndex=h,l=n.exec(i),null!==l);)h=n.lastIndex,n===z?"!--"===l[1]?n=O:void 0!==l[1]?n=F:void 0!==l[2]?(T.test(l[2])&&(a=RegExp("</"+l[2],"g")),n=R):void 0!==l[3]&&(n=R):n===R?">"===l[0]?(n=a??z,d=-1):void 0===l[1]?d=-2:(d=n.lastIndex-l[2].length,r=l[1],n=void 0===l[3]?R:'"'===l[3]?q:H):n===q||n===H?n=R:n===O||n===F?n=z:(n=R,a=void 0);const c=n===R&&t[e+1].startsWith("/>")?" ":"";o+=n===z?i+D:d>=0?(s.push(r),i.slice(0,d)+S+i.slice(d)+E+c):i+E+(-2===d?e:c)}return[V(t,o+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class Y{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let a=0,o=0;const n=t.length-1,r=this.parts,[l,d]=X(t,e);if(this.el=Y.createElement(l,i),K.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=K.nextNode())&&r.length<n;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(S)){const e=d[o++],i=s.getAttribute(t).split(E),n=/([.?@])?(.*)/.exec(e);r.push({type:1,index:a,name:n[2],strings:i,ctor:"."===n[1]?et:"?"===n[1]?it:"@"===n[1]?st:tt}),s.removeAttribute(t)}else t.startsWith(E)&&(r.push({type:6,index:a}),s.removeAttribute(t));if(T.test(s.tagName)){const t=s.textContent.split(E),e=t.length-1;if(e>0){s.textContent=k?k.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],A()),K.nextNode(),r.push({type:2,index:++a});s.append(t[e],A())}}}else if(8===s.nodeType)if(s.data===C)r.push({type:2,index:a});else{let t=-1;for(;-1!==(t=s.data.indexOf(E,t+1));)r.push({type:7,index:a}),t+=E.length-1}a++}}static createElement(t,e){const i=N.createElement("template");return i.innerHTML=t,i}}function Z(t,e,i=t,s){if(e===G)return e;let a=void 0!==s?i._$Co?.[s]:i._$Cl;const o=U(e)?void 0:e._$litDirective$;return a?.constructor!==o&&(a?._$AO?.(!1),void 0===o?a=void 0:(a=new o(t),a._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=a:i._$Cl=a),void 0!==a&&(e=Z(t,a._$AS(t,e.values),a,s)),e}class J{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??N).importNode(e,!0);K.currentNode=s;let a=K.nextNode(),o=0,n=0,r=i[0];for(;void 0!==r;){if(o===r.index){let e;2===r.type?e=new Q(a,a.nextSibling,this,t):1===r.type?e=new r.ctor(a,r.name,r.strings,this,t):6===r.type&&(e=new at(a,this,t)),this._$AV.push(e),r=i[++n]}o!==r?.index&&(a=K.nextNode(),o++)}return K.currentNode=N,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class Q{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=B,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Z(this,t,e),U(t)?t===B||null==t||""===t?(this._$AH!==B&&this._$AR(),this._$AH=B):t!==this._$AH&&t!==G&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>I(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==B&&U(this._$AH)?this._$AA.nextSibling.data=t:this.T(N.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=Y.createElement(V(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new J(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=j.get(t.strings);return void 0===e&&j.set(t.strings,e=new Y(t)),e}k(t){I(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const a of t)s===e.length?e.push(i=new Q(this.O(A()),this.O(A()),this,this.options)):i=e[s],i._$AI(a),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=t.nextSibling;t.remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class tt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,a){this.type=1,this._$AH=B,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=a,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=B}_$AI(t,e=this,i,s){const a=this.strings;let o=!1;if(void 0===a)t=Z(this,t,e,0),o=!U(t)||t!==this._$AH&&t!==G,o&&(this._$AH=t);else{const s=t;let n,r;for(t=a[0],n=0;n<a.length-1;n++)r=Z(this,s[i+n],e,n),r===G&&(r=this._$AH[n]),o||=!U(r)||r!==this._$AH[n],r===B?t=B:t!==B&&(t+=(r??"")+a[n+1]),this._$AH[n]=r}o&&!s&&this.j(t)}j(t){t===B?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class et extends tt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===B?void 0:t}}class it extends tt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==B)}}class st extends tt{constructor(t,e,i,s,a){super(t,e,i,s,a),this.type=5}_$AI(t,e=this){if((t=Z(this,t,e,0)??B)===G)return;const i=this._$AH,s=t===B&&i!==B||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,a=t!==B&&(i===B||s);s&&this.element.removeEventListener(this.name,this,i),a&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class at{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Z(this,t)}}const ot=_.litHtmlPolyfillSupport;ot?.(Y,Q),(_.litHtmlVersions??=[]).push("3.3.1");const nt=globalThis;class rt extends w{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let a=s._$litPart$;if(void 0===a){const t=i?.renderBefore??null;s._$litPart$=a=new Q(e.insertBefore(A(),t),t,void 0,i??{})}return a._$AI(t),a})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return G}}rt._$litElement$=!0,rt.finalized=!0,nt.litElementHydrateSupport?.({LitElement:rt});const lt=nt.litElementPolyfillSupport;lt?.({LitElement:rt}),(nt.litElementVersions??=[]).push("4.2.1");class dt extends rt{constructor(){super(...arguments),this.multiCount=0,this.zoom=1,this.rectangleSelectEnabled=!1,this.handMode=!1,this.transformMode=!1,this.guidelineToolMode=!1,this.guidelineAddMode="both",this.createMode=!1,this.selectMenuOpen=!1,this.guidelineMenuOpen=!1,this.duplicateMenuOpen=!1,this.duplicateMargin=0}toggleSelectMenu(t){t.stopPropagation(),this.selectMenuOpen=!this.selectMenuOpen,this.selectMenuOpen&&(this.guidelineMenuOpen=!1),this.requestUpdate()}toggleGuidelineMenu(t){t.stopPropagation(),this.guidelineMenuOpen=!this.guidelineMenuOpen,this.guidelineMenuOpen&&(this.selectMenuOpen=!1,this.duplicateMenuOpen=!1),this.requestUpdate()}toggleDuplicateMenu(t){t.stopPropagation(),this.duplicateMenuOpen=!this.duplicateMenuOpen,this.duplicateMenuOpen&&(this.selectMenuOpen=!1,this.guidelineMenuOpen=!1),this.requestUpdate()}dispatchDuplicate(t,e){this.dispatchEvent(new CustomEvent("duplicate-frame",{detail:{mode:t,direction:e,margin:this.duplicateMargin}})),this.closeMenus()}closeMenus(){(this.selectMenuOpen||this.guidelineMenuOpen||this.duplicateMenuOpen)&&(this.selectMenuOpen=!1,this.guidelineMenuOpen=!1,this.duplicateMenuOpen=!1,this.requestUpdate())}render(){return L`
      <div class="rows" @click=${()=>this.closeMenus()}>
        <div class="row">
          <div class="group">
            <button @click=${()=>this.dispatchEvent(new CustomEvent("undo"))}>↶</button>
            <button @click=${()=>this.dispatchEvent(new CustomEvent("redo"))}>↷</button>
          </div>
          <div class="group">
            <button title="Zoom Out (Ctrl+−)" @click=${()=>this.dispatchEvent(new CustomEvent("zoom-out"))}>−</button>
            <span class="zoom-label">${Math.round(100*this.zoom)}%</span>
            <button title="Zoom In (Ctrl+=)" @click=${()=>this.dispatchEvent(new CustomEvent("zoom-in"))}>+</button>
            <button title="Reset to 100% (Ctrl+0)" @click=${()=>this.dispatchEvent(new CustomEvent("zoom-reset"))}>1:1</button>
            <button title="Fit to View" @click=${()=>this.dispatchEvent(new CustomEvent("zoom-fit"))}>⊡</button>
          </div>
          <div class="group">
            <button title="Save (Ctrl+S)" @click=${()=>this.dispatchEvent(new CustomEvent("save"))}>💾 Save</button>
            <button title="Export frames" @click=${()=>this.dispatchEvent(new CustomEvent("open-export-dialog"))}>📤 Export</button>
          </div>
          <div class="group">
            <button title="Add frame" @click=${()=>this.dispatchEvent(new CustomEvent("add-frame"))}>➕</button>
            <button title="Delete selected frame" @click=${()=>this.dispatchEvent(new CustomEvent("delete-frame"))}>🗑️</button>
            <div class="split" @click=${t=>t.stopPropagation()}>
              <button class="main" title="Duplicate selected frame in place" @click=${()=>this.dispatchDuplicate("inplace")}>📄</button>
              <button class="caret" title="Duplicate options" @click=${t=>this.toggleDuplicateMenu(t)}>▾</button>
              ${this.duplicateMenuOpen?L`<div class="menu">
                <button @click=${()=>this.dispatchDuplicate("inplace")}>In Place</button>
                <button @click=${()=>this.dispatchDuplicate("direction","left")}>Left</button>
                <button @click=${()=>this.dispatchDuplicate("direction","right")}>Right</button>
                <button @click=${()=>this.dispatchDuplicate("direction","up")}>Up</button>
                <button @click=${()=>this.dispatchDuplicate("direction","down")}>Down</button>
                <div style="display:flex;align-items:center;gap:8px;padding:6px 8px;border-top:1px solid var(--vscode-editorWidget-border);margin-top:2px;">
                  <label style="font-size:12px;color:var(--vscode-descriptionForeground);">Margin</label>
                  <input type="number" style="width:78px;" .value=${String(this.duplicateMargin)} @input=${t=>{this.duplicateMargin=parseInt(t.target.value||"0",10)||0}}>
                </div>
              </div>`:B}
            </div>
          </div>
          <div class="spacer"></div>
          <div class="group">
            <button title="Settings" @click=${()=>this.dispatchEvent(new CustomEvent("open-settings"))}>⚙️ Settings</button>
            <button title="Help" @click=${()=>this.dispatchEvent(new CustomEvent("open-help"))}>❓ Help</button>
          </div>
        </div>

        <div class="row">
          <div class="group">
          <button title="Create Mode: draw new frames on canvas" class=${this.createMode?"active":""} @click=${()=>this.dispatchEvent(new CustomEvent("toggle-create-mode"))}>✏️ Create</button>
            <button title="Toggle mode" class=${this.handMode?"active":""} @click=${()=>this.dispatchEvent(new CustomEvent("mode-toggle"))}>✋</button>
            <button title="Transform mode: move/rotate/scale selected frames" class=${this.transformMode?"active":""} @click=${()=>this.dispatchEvent(new CustomEvent("toggle-transform-mode"))}>🧭 Transform</button>
            ${this.multiCount>1?L`<button title="Batch rename selected frames" @click=${()=>this.dispatchEvent(new CustomEvent("open-batch-rename"))}>🏷 Rename</button>`:B}
            <div class="split" @click=${t=>t.stopPropagation()}>
              <button title="Guideline tool: left click add guide, right click remove nearest" class="main ${this.guidelineToolMode?"active":""}" @click=${()=>this.dispatchEvent(new CustomEvent("toggle-guideline-tool"))}>📏 Guideline</button>
              <button class="caret" title="Guideline options" @click=${t=>this.toggleGuidelineMenu(t)}>▾</button>
              ${this.guidelineMenuOpen?L`<div class="menu">
                  <button class=${"x"===this.guidelineAddMode?"checked":""} @click=${()=>{this.dispatchEvent(new CustomEvent("set-guideline-add-mode",{detail:"x"})),this.closeMenus()}}>Add X line</button>
                  <button class=${"y"===this.guidelineAddMode?"checked":""} @click=${()=>{this.dispatchEvent(new CustomEvent("set-guideline-add-mode",{detail:"y"})),this.closeMenus()}}>Add Y line</button>
                  <button class=${"both"===this.guidelineAddMode?"checked":""} @click=${()=>{this.dispatchEvent(new CustomEvent("set-guideline-add-mode",{detail:"both"})),this.closeMenus()}}>Both</button>
                </div>`:B}
            </div>
            <div class="split" @click=${t=>t.stopPropagation()}>
              <button title="Toggle rectangle multi-select" class="main ${this.rectangleSelectEnabled?"active":""}" @click=${()=>this.dispatchEvent(new CustomEvent("toggle-rect-select"))}>▭ Select tool</button>
              <button class="caret" title="Selection options" @click=${t=>this.toggleSelectMenu(t)}>▾</button>
              ${this.selectMenuOpen?L`<div class="menu">
                  <button @click=${()=>{this.dispatchEvent(new CustomEvent("select-all")),this.closeMenus()}}>Select all</button>
                  <button @click=${()=>{this.dispatchEvent(new CustomEvent("deselect-all")),this.closeMenus()}}>Deselect all</button>
                </div>`:B}
            </div>
            
          </div>
          <div class="group">
            <button title="Scale to fit PNG" @click=${()=>this.dispatchEvent(new CustomEvent("scale-to-png"))}>📐 Scale</button>
            <button title="Unpack frames to PNG files" @click=${()=>this.dispatchEvent(new CustomEvent("open-unpack-dialog"))}>🗂️ Unpack</button>
            <button title="Split image into grid frames" @click=${()=>this.dispatchEvent(new CustomEvent("open-split-dialog"))}>🧩 Split/Grid</button>
            <button title="Image edit tools" @click=${()=>this.dispatchEvent(new CustomEvent("open-edit-dialog"))}>🧪 Edit Image</button>
          </div>
          <div class="spacer"></div>
          ${this.multiCount>1?L`<div class="group">
              <label>Align:</label>
              <button title="Align Left" aria-label="Align Left" @click=${()=>this.dispatchEvent(new CustomEvent("align",{detail:"left"}))}>↤</button>
              <button title="Align Horizontal Center" aria-label="Align Horizontal Center" @click=${()=>this.dispatchEvent(new CustomEvent("align",{detail:"center"}))}>↔</button>
              <button title="Align Right" aria-label="Align Right" @click=${()=>this.dispatchEvent(new CustomEvent("align",{detail:"right"}))}>↦</button>
              <button title="Align Top" aria-label="Align Top" @click=${()=>this.dispatchEvent(new CustomEvent("align",{detail:"top"}))}>↥</button>
              <button title="Align Vertical Center" aria-label="Align Vertical Center" @click=${()=>this.dispatchEvent(new CustomEvent("align",{detail:"middle"}))}>↕</button>
              <button title="Align Bottom" aria-label="Align Bottom" @click=${()=>this.dispatchEvent(new CustomEvent("align",{detail:"bottom"}))}>↧</button>
            </div>`:B}
        </div>
      </div>
    `}}dt.properties={multiCount:{type:Number},rectangleSelectEnabled:{type:Boolean},handMode:{type:Boolean},transformMode:{type:Boolean},guidelineToolMode:{type:Boolean},guidelineAddMode:{type:String},createMode:{type:Boolean},zoom:{type:Number}},dt.styles=o`
    :host {
      display:block;
      padding:6px 8px;
      background:var(--vscode-toolbar-background, var(--vscode-editor-background));
      border-bottom:1px solid var(--vscode-editorGroup-border);
      font-size:13px;
    }
    .rows {
      display:flex;
      flex-direction:column;
      gap:6px;
    }
    .row {
      display:flex;
      align-items:center;
      min-width:0;
      gap:8px;
    }
    .group {
      display:inline-flex;
      gap:6px;
      align-items:center;
    }
    .spacer { flex:1 1 auto; min-width:0; }
    button {
      padding:4px 6px;
      border:1px solid var(--vscode-editorWidget-border);
      background:var(--vscode-editor-background);
      color:var(--vscode-editor-foreground);
      border-radius:3px;
      cursor:pointer;
      font-size:inherit;
    }
    button:hover { background:var(--vscode-button-hoverBackground); }
    /* Active toggles use a light-blue tint */
    button.active {
      background: rgba(0,122,204,0.18);
      border-color: rgba(0,122,204,0.35);
    }
    .split {
      position: relative;
      display: inline-flex;
      align-items: stretch;
    }
    .split .main {
      border-top-right-radius: 0;
      border-bottom-right-radius: 0;
      border-right: none;
    }
    .split .caret {
      border-top-left-radius: 0;
      border-bottom-left-radius: 0;
      min-width: 20px;
      padding: 0 6px;
      font-size: 11px;
      line-height: 1;
    }
    .menu {
      position: absolute;
      top: calc(100% + 4px);
      right: 0;
      min-width: 150px;
      background: var(--vscode-editor-background);
      border: 1px solid var(--vscode-editorWidget-border);
      border-radius: 4px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.35);
      z-index: 30;
      padding: 4px;
      display: grid;
      gap: 2px;
    }
    .menu button {
      text-align: left;
      border: 1px solid transparent;
      background: transparent;
      border-radius: 3px;
      padding: 6px 8px;
      min-height: 28px;
    }
    .menu button:hover {
      background: var(--vscode-list-hoverBackground, rgba(127,127,127,0.14));
      border-color: var(--vscode-editorWidget-border);
    }
    .menu button.checked::before {
      content: '✓ ';
      color: var(--vscode-textLink-foreground, #4da3ff);
      font-weight: 700;
    }
    .zoom-label {
      display: inline-block;
      min-width: 40px;
      text-align: center;
      font-size: 12px;
      color: var(--vscode-descriptionForeground);
      user-select: none;
    }
  `,customElements.define("editor-toolbar",dt);class ht extends rt{constructor(){super(...arguments),this.selectedName=null,this.hoveredName=null,this.selectedNames=[],this.renamingName=null,this.renamingValue=null,this.searchText="",this.selectedIndex=-1,this.frames={}}render(){const t=Object.keys(this.frames||{}),e=this.searchText?t.filter(t=>t.toLowerCase().includes(this.searchText.toLowerCase())):t;return L`
      <div class="panel" tabindex="0" @keydown=${this.onKeyDown} @focus=${()=>this.onFocus()}>
        <div class="panel-top">
          <div class="panel-title">Frames</div>
          <div class="count-chip">${e.length}</div>
        </div>
        <ul class="list">
          ${e.map((t,e)=>{var i,s,a,o,n,r,l,d;return L`
            <li
              class="${this.selectedNames.includes(t)?"selected":t===this.hoveredName?"hover":""} ${(null===(s=null===(i=this.frames)||void 0===i?void 0:i[t])||void 0===s?void 0:s.locked)?"locked":""} ${(null===(o=null===(a=this.frames)||void 0===a?void 0:a[t])||void 0===o?void 0:o.hidden)?"hidden":""}"
              @click=${e=>this.onClick(t,e)}
              @dblclick=${()=>this.onDblClick(t)}
              title="${this._frameTitle(t)}"
              data-index="${e}"
            >
              <div class="row">
                <div class="name">
                  ${this.renamingName===t?L`<input class="rename-input" id="rename" .value=${this.renamingValue||t} @keydown=${e=>this.onRenameKey(e,t)} @blur=${()=>this.commitRename(t)} />`:this._trimName(t)}
                </div>
                <div class="actions">
                  ${(null===(r=null===(n=this.frames)||void 0===n?void 0:n[t])||void 0===r?void 0:r.hidden)?L`<button class="icon-button" title="Show frame" @click=${e=>{e.stopPropagation(),this.dispatchEvent(new CustomEvent("toggle-visibility",{detail:t}))}}>👁‍🗨</button>`:L`<button class="icon-button" title="Hide frame" @click=${e=>{e.stopPropagation(),this.dispatchEvent(new CustomEvent("toggle-visibility",{detail:t}))}}>👁</button>`}
                  ${(null===(d=null===(l=this.frames)||void 0===l?void 0:l[t])||void 0===d?void 0:d.locked)?L`<button class="icon-button" title="Unlock frame" @click=${e=>{e.stopPropagation(),this.dispatchEvent(new CustomEvent("toggle-lock",{detail:t}))}}>🔓</button>`:L`<button class="icon-button" title="Lock frame" @click=${e=>{e.stopPropagation(),this.dispatchEvent(new CustomEvent("toggle-lock",{detail:t}))}}>🔒</button>`}
                </div>
              </div>
            </li>
          `})}
        </ul>
      </div>
    `}_frameTitle(t){var e,i;try{const s=null===(i=null===(e=this.frames)||void 0===e?void 0:e[t])||void 0===i?void 0:i.frame;if(s)return`${t} — ${s.w}x${s.h} @ ${s.x},${s.y}`}catch(t){}return t}_trimName(t){return t?t.length>80?`${t.slice(0,77)}...`:t:""}onClick(t,e){var i,s,a;const o=Number(null!==(a=null===(s=null===(i=e.currentTarget)||void 0===i?void 0:i.dataset)||void 0===s?void 0:s.index)&&void 0!==a?a:-1);isNaN(o)||(this.selectedIndex=o),this.dispatchEvent(new CustomEvent("select-frame",{detail:{name:t,ctrl:e.ctrlKey||e.metaKey,shift:e.shiftKey}}))}onDblClick(t){this.renamingName=t,this.renamingValue=t,this.requestUpdate(),setTimeout(()=>{var t;const e=null===(t=this.shadowRoot)||void 0===t?void 0:t.getElementById("rename");e&&(e.focus(),e.select())},50)}onRenameKey(t,e){"Enter"===t.key?this.commitRename(e):"Escape"===t.key&&this.cancelRename()}commitRename(t){var e;const i=null===(e=this.shadowRoot)||void 0===e?void 0:e.getElementById("rename");if(!i)return this.renamingName=null,this.renamingValue=null,void this.requestUpdate();const s=i.value.trim();this.renamingName=null,this.renamingValue=null,s&&s!==t&&this.dispatchEvent(new CustomEvent("rename-frame",{detail:{oldName:t,newName:s}})),this.requestUpdate()}cancelRename(){this.renamingName=null,this.renamingValue=null,this.requestUpdate()}onFocus(){const t=Object.keys(this.frames||{});if(this.selectedName){const e=t.indexOf(this.selectedName);this.selectedIndex=e}else t.length&&(this.selectedIndex=0)}onKeyDown(t){const e=Object.keys(this.frames||{}),i=this.searchText?e.filter(t=>t.toLowerCase().includes(this.searchText.toLowerCase())):e;if(i.length)if("ArrowDown"===t.key){t.preventDefault(),this.selectedIndex=Math.min(i.length-1,this.selectedIndex+1);const e=i[this.selectedIndex];this.dispatchEvent(new CustomEvent("select-frame",{detail:e})),this.requestUpdate()}else if("ArrowUp"===t.key){t.preventDefault(),this.selectedIndex=Math.max(0,this.selectedIndex-1);const e=i[this.selectedIndex];this.dispatchEvent(new CustomEvent("select-frame",{detail:e})),this.requestUpdate()}else if("Enter"===t.key){const t=i[this.selectedIndex];this.dispatchEvent(new CustomEvent("select-frame",{detail:t}))}else if("Delete"===t.key){const t=i[this.selectedIndex];this.dispatchEvent(new CustomEvent("delete-frame",{detail:t}))}else if("F2"===t.key){const t=i[this.selectedIndex];this.renamingName=t,this.renamingValue=t,this.requestUpdate(),setTimeout(()=>{var t;const e=null===(t=this.shadowRoot)||void 0===t?void 0:t.getElementById("rename");e&&(e.focus(),e.select())},50)}}}ht.properties={frames:{type:Object},selectedName:{type:String},hoveredName:{type:String},selectedNames:{type:Array},searchText:{type:String}},ht.styles=o`
    :host {
      display: block;
      height: 100%;
      min-height: 0;
      overflow: hidden;
      box-sizing: border-box;
    }
    .panel {
      height: 100%;
      min-height: 0;
      display: flex;
      flex-direction: column;
      padding: 8px;
      box-sizing: border-box;
      gap: 8px;
    }
    .panel-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex: 0 0 auto;
    }
    .panel-title {
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.02em;
      text-transform: uppercase;
      color: var(--vscode-descriptionForeground);
    }
    .count-chip {
      display: inline-flex;
      align-items: center;
      padding: 4px 8px;
      border-radius: 999px;
      border: 1px solid var(--vscode-editorWidget-border);
      background: var(--vscode-badge-background, rgba(127,127,127,0.12));
      color: var(--vscode-badge-foreground, var(--vscode-foreground));
      font-size: 11px;
    }
    .list {
      list-style: none;
      padding: 0;
      margin: 0;
      flex: 1 1 auto;
      min-height: 0;
      overflow: auto;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    li {
      padding: 3px 6px;
      cursor: pointer;
      border-radius: 6px;
      border: 1px solid transparent;
      background: transparent;
    }
    li.selected {
      background: rgba(0,122,204,0.12);
      border-color: rgba(0,122,204,0.22);
    }
    li.hover { background: rgba(255,170,0,0.08); }
    li.locked { opacity: 0.7; }
    li.hidden { opacity: 0.45; }
    .row {
      display: flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
    }
    .name {
      min-width: 0;
      flex: 1 1 auto;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: 12px;
    }
    .actions {
      margin-left: auto;
      display: inline-flex;
      align-items: center;
      justify-content: flex-end;
      gap: 4px;
      flex: 0 0 auto;
    }
    .icon-button {
      width: 20px;
      height: 20px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: 5px;
      border: 1px solid transparent;
      background: transparent;
      color: inherit;
      cursor: pointer;
      padding: 0;
      flex: 0 0 auto;
    }
    .icon-button:hover {
      background: rgba(127,127,127,0.14);
      border-color: var(--vscode-editorWidget-border);
    }
    .rename-input {
      width: 100%;
      min-width: 0;
      box-sizing: border-box;
      border: 1px solid var(--vscode-input-border, var(--vscode-editorWidget-border));
      background: var(--vscode-input-background);
      color: var(--vscode-input-foreground);
      border-radius: 6px;
      padding: 4px 6px;
      min-height: 24px;
      font-size: 12px;
    }
  `,customElements.define("outline-panel",ht);class ct extends rt{constructor(){super(...arguments),this.frame=null,this.selectedNames=[],this.frames={},this.createMode=!1,this.createPattern="frame_<auto_inc>",this._focusRequested=!1,this._previewImage=null,this._animationMode=!1,this._animationPlaying=!1,this._animationSpeed="1",this._animationFrameIndex=0,this._animationSource="selected",this._animationPattern=""}render(){const t=this.createMode?L`
      <div class="create-card">
        <div class="create-head">
          <strong>✏️ Create Mode</strong>
          <span class="hint">Auto naming</span>
        </div>
        <label class="subtle" style="display:block;margin-bottom:4px;">New name pattern</label>
        <input class="create-input" .value=${this.createPattern}
          @input=${t=>this.dispatchEvent(new CustomEvent("update-create-pattern",{detail:t.target.value,bubbles:!0,composed:!0}))}>
        <div class="hint" style="margin-top:6px;">Use &lt;auto_inc&gt; for the running index, for example <strong>frame_&lt;auto_inc&gt;</strong>.</div>
      </div>`:B;if(0===this.selectedNames.length)return L`
        <div class="panel">
          ${t}
          <div class="empty-card">
            <div class="empty-icon">🧩</div>
            <h3 class="section-title">Frame Properties</h3>
            <div>No frame selected</div>
            <div class="subtle">Select a frame on the canvas or in the outline to inspect and edit it.</div>
          </div>
        </div>
      `;if(this.selectedNames.length>1)return L`
        <div class="panel">
          ${t}
          <h3 class="section-title">Frame Properties</h3>
          ${this.renderPreviewCard()}
          <div class="multi-card">
            <div class="card-head">
              <strong>🧱 Multi Selection</strong>
              <span class="subtle">${this.selectedNames.length} frames</span>
            </div>
            <div class="subtle">Only values you enter will be applied to all selected frames.</div>
            <form @submit=${this.applyChanges}>
              <div class="field-grid">
                <div class="field">
                  <label for="x">↔️ X</label>
                  <input id="x" type="number" .value=${this._commonValue("x")||""}>
                </div>
                <div class="field">
                  <label for="y">↕️ Y</label>
                  <input id="y" type="number" .value=${this._commonValue("y")||""}>
                </div>
                <div class="field">
                  <label for="w">📏 Width</label>
                  <input id="w" type="number" .value=${this._commonValue("w")||""}>
                </div>
                <div class="field">
                  <label for="h">📐 Height</label>
                  <input id="h" type="number" .value=${this._commonValue("h")||""}>
                </div>
              </div>
              <div class="actions">
                <button class="primary-button" type="submit">✨ Apply To Selection</button>
              </div>
            </form>
          </div>
        </div>
      `;if(!this.frame)return L`
        <div class="panel">
          ${t}
          <div class="empty-card">
            <div class="empty-icon">🧩</div>
            <h3 class="section-title">Frame Properties</h3>
            <div>No frame data available</div>
          </div>
        </div>
      `;const e=this.frame.frame;return L`
      <div class="panel">
        ${t}
        <h3 class="section-title">Frame Properties</h3>
        ${this.renderPreviewCard()}
        <div class="form-card">
          <div class="card-head">
            <strong>🧾 Values</strong>
            <span class="subtle">Edit and apply</span>
          </div>
          <form @submit=${this.applyChanges}>
            <div class="field-grid">
              <div class="field full">
                <label for="name">🏷️ Name</label>
                <input id="name" .value=${this.frame.name||""}>
              </div>
              <div class="field">
                <label for="x">↔️ X</label>
                <input id="x" type="number" .value=${e.x}>
              </div>
              <div class="field">
                <label for="y">↕️ Y</label>
                <input id="y" type="number" .value=${e.y}>
              </div>
              <div class="field">
                <label for="w">📏 Width</label>
                <input id="w" type="number" .value=${e.w}>
              </div>
              <div class="field">
                <label for="h">📐 Height</label>
                <input id="h" type="number" .value=${e.h}>
              </div>
            </div>
            <div class="actions">
              <button class="primary-button" type="submit">💾 Apply Changes</button>
            </div>
          </form>
        </div>
      </div>
    `}renderPreviewCard(){var t;const e=this.getCurrentPreviewFrame(),i=this.getAnimationFrames(),s=parseFloat(this._animationSpeed)||1;return L`
      <div class="preview-card">
        <div class="card-head">
          <strong>🖼️ Preview</strong>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="subtle">${(null==e?void 0:e.name)||(null===(t=this.frame)||void 0===t?void 0:t.name)||"Unnamed frame"}</span>
            <button @click=${()=>this.toggleAnimationMode()}>
              ${this._animationMode?"Animation: On":"Animation: Off"}
            </button>
          </div>
        </div>
        <div class="preview-stage">
          <canvas id="previewCanvas" class="preview-canvas" width="160" height="160"></canvas>
        </div>
        <div class="preview-stats">
          ${e?L`
            <span class="stat-chip">📍 ${e.frame.x}, ${e.frame.y}</span>
            <span class="stat-chip">📐 ${e.frame.w} × ${e.frame.h}</span>
          `:B}
          ${this.imageWidth&&this.imageHeight?L`<span class="stat-chip">🗂️ ${this.imageWidth} × ${this.imageHeight}</span>`:B}
        </div>

        ${this._animationMode?L`
          <div style="display:grid;gap:8px;">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <label class="subtle">Frames:</label>
              <select .value=${this._animationSource} @change=${t=>this.onAnimationSourceChange(t.target.value)}>
                <option value="selected">Current Selected Frames</option>
                <option value="pattern">By Name Pattern</option>
              </select>
              ${"pattern"===this._animationSource?L`
                <input
                  style="min-width:160px;"
                  placeholder="Pattern: run_*"
                  .value=${this._animationPattern}
                  @input=${t=>this.onAnimationPatternChange(t.target.value)}
                >
              `:B}
              <span class="subtle">${i.length} frame(s)</span>
            </div>

            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;border-top:1px solid var(--vscode-editorWidget-border);padding-top:8px;">
              <button @click=${()=>this.togglePlayPause()} ?disabled=${i.length<=1}>${this._animationPlaying?"⏸ Pause":"▶ Play"}</button>
              <button @click=${()=>this.stopAnimation()}>⏹ Stop</button>
              <label class="subtle">Speed</label>
              <select .value=${this._animationSpeed} @change=${t=>this.onSpeedChange(t.target.value)}>
                <option value="0.25">0.25x</option>
                <option value="0.5">0.5x</option>
                <option value="1">1x</option>
                <option value="1.5">1.5x</option>
                <option value="2">2x</option>
                <option value="3">3x</option>
              </select>
              <input
                style="flex:1 1 auto;min-width:120px;"
                type="range"
                min="0"
                .max=${String(Math.max(0,i.length-1))}
                .value=${String(Math.min(this._animationFrameIndex,Math.max(0,i.length-1)))}
                @input=${t=>this.onSliderChange(parseInt(t.target.value,10)||0)}
              >
              <span class="subtle">${Math.min(this._animationFrameIndex+1,Math.max(1,i.length))}/${Math.max(1,i.length)}</span>
              <span class="subtle">${s.toFixed(s%1==0?0:2)}x</span>
            </div>
          </div>
        `:B}
      </div>
    `}applyChanges(t){var e,i,s;if(t.preventDefault(),0!==this.selectedNames.length)if(this.selectedNames.length>1){const t=this.shadowRoot.getElementById("x"),s=this.shadowRoot.getElementById("y"),a=this.shadowRoot.getElementById("w"),o=this.shadowRoot.getElementById("h"),n=[];for(const r of this.selectedNames){const l=null===(i=null===(e=this.frames)||void 0===e?void 0:e[r])||void 0===i?void 0:i.frame;if(l){const e={...l};""!==t.value&&(e.x=parseInt(t.value)||l.x),""!==s.value&&(e.y=parseInt(s.value)||l.y),""!==a.value&&(e.w=parseInt(a.value)||l.w),""!==o.value&&(e.h=parseInt(o.value)||l.h),n.push({oldName:r,name:r,frame:e})}}for(const t of n)this.dispatchEvent(new CustomEvent("apply-frame",{detail:t}))}else{const t=this.shadowRoot.getElementById("name"),e=this.shadowRoot.getElementById("x"),i=this.shadowRoot.getElementById("y"),a=this.shadowRoot.getElementById("w"),o=this.shadowRoot.getElementById("h"),n={oldName:null===(s=this.frame)||void 0===s?void 0:s.name,name:t.value,frame:{x:parseInt(e.value)||0,y:parseInt(i.value)||0,w:parseInt(a.value)||1,h:parseInt(o.value)||1}};this.dispatchEvent(new CustomEvent("apply-frame",{detail:n}))}}focusName(){const t=this.shadowRoot.getElementById("name");return t?(t.focus(),t.select(),!0):(this._focusRequested=!0,this.requestUpdate(),!1)}updated(){if(this._focusRequested){this._focusRequested=!1;const t=this.shadowRoot.getElementById("name");t&&(t.focus(),t.select())}this.drawPreview(),this.syncAnimationPlayback()}disconnectedCallback(){super.disconnectedCallback(),this.clearAnimationTimer()}_commonValue(t){if(!this.selectedNames.length)return null;const e=this.selectedNames.map(t=>{var e,i;return null===(i=null===(e=this.frames)||void 0===e?void 0:e[t])||void 0===i?void 0:i.frame}).filter(t=>t);if(!e.length)return null;const i=e[0][t];return e.every(e=>e[t]===i)?i:null}async drawPreview(){var t;const e=null===(t=this.shadowRoot)||void 0===t?void 0:t.getElementById("previewCanvas"),i=this.getCurrentPreviewFrame(),s=null==i?void 0:i.frame;if(!e||!s)return;const a=e.getContext("2d");if(a)if(a.clearRect(0,0,e.width,e.height),a.fillStyle="rgba(127,127,127,0.08)",a.fillRect(0,0,e.width,e.height),this.imageUri)try{const t=await this.getPreviewImage();if(!t||!t.naturalWidth||!t.naturalHeight)return void this.drawPreviewFallback(a,e,s);const o=Math.max(0,Math.floor(s.x||0)),n=Math.max(0,Math.floor(s.y||0)),r=Math.max(1,Math.min(Math.floor(s.w||1),t.naturalWidth-o)),l=Math.max(1,Math.min(Math.floor(s.h||1),t.naturalHeight-n)),d=Math.min((e.width-16)/r,(e.height-16)/l),h=Math.max(1,Math.floor(r*d)),c=Math.max(1,Math.floor(l*d)),p=Math.floor((e.width-h)/2),u=Math.floor((e.height-c)/2);if(a.imageSmoothingEnabled=!1,a.drawImage(t,o,n,r,l,p,u,h,c),a.strokeStyle="rgba(255,255,255,0.4)",a.strokeRect(p+.5,u+.5,h-1,c-1),this._animationMode){a.fillStyle="rgba(0,0,0,0.5)",a.fillRect(4,4,Math.min(e.width-8,92),20),a.fillStyle="#ffffff",a.font="11px sans-serif";const t=this.getAnimationFrames(),s=Math.max(1,t.length),o=Math.min(this._animationFrameIndex+1,s);a.fillText(`${i.name} (${o}/${s})`,8,18)}}catch{this.drawPreviewFallback(a,e,s)}else this.drawPreviewFallback(a,e,s)}getCurrentPreviewFrame(){var t,e,i,s;if(this._animationMode){const i=this.getAnimationFrames();return i.length?i[Math.max(0,Math.min(this._animationFrameIndex,i.length-1))]:(null===(t=this.frame)||void 0===t?void 0:t.name)&&(null===(e=this.frame)||void 0===e?void 0:e.frame)?{name:this.frame.name,frame:this.frame.frame}:null}return(null===(i=this.frame)||void 0===i?void 0:i.name)&&(null===(s=this.frame)||void 0===s?void 0:s.frame)?{name:this.frame.name,frame:this.frame.frame}:null}getAnimationFrames(){var t,e;const i=Object.entries(this.frames||{}).map(([t,e])=>({name:t,frame:null==e?void 0:e.frame,hidden:!!(null==e?void 0:e.hidden),locked:!!(null==e?void 0:e.locked)})).filter(t=>!!t.frame&&!t.hidden);let s;if("selected"===this._animationSource){const a=new Set(this.selectedNames||[]);s=i.filter(t=>a.has(t.name)).map(t=>({name:t.name,frame:t.frame})),!s.length&&(null===(t=this.frame)||void 0===t?void 0:t.name)&&(null===(e=this.frame)||void 0===e?void 0:e.frame)&&(s=[{name:this.frame.name,frame:this.frame.frame}])}else{const t=this.createPatternRegex(this._animationPattern.trim());s=i.filter(e=>t.test(e.name)).map(t=>({name:t.name,frame:t.frame}))}return s.sort((t,e)=>t.name.localeCompare(e.name,void 0,{numeric:!0,sensitivity:"base"})),s}createPatternRegex(t){if(!t)return/.*/;const e=t.replace(/[.+^${}()|[\]\\]/g,"\\$&").replace(/\*/g,".*").replace(/\?/g,".");return new RegExp(`^${e}$`,"i")}toggleAnimationMode(){this._animationMode=!this._animationMode,this._animationMode?(this._animationFrameIndex=0,this.syncAnimationPlayback()):this.stopAnimation(),this.requestUpdate()}onAnimationSourceChange(t){this._animationSource=t,this._animationFrameIndex=0,this.syncAnimationPlayback(),this.requestUpdate()}onAnimationPatternChange(t){this._animationPattern=t,this._animationFrameIndex=0,this.syncAnimationPlayback(),this.requestUpdate()}togglePlayPause(){if(this.getAnimationFrames().length<=1)return this._animationPlaying=!1,this.clearAnimationTimer(),void this.requestUpdate();this._animationPlaying=!this._animationPlaying,this.syncAnimationPlayback(),this.requestUpdate()}stopAnimation(){this._animationPlaying=!1,this._animationFrameIndex=0,this.clearAnimationTimer(),this.requestUpdate()}onSpeedChange(t){this._animationSpeed=t,this.syncAnimationPlayback(),this.requestUpdate()}onSliderChange(t){this._animationFrameIndex=t,this.requestUpdate()}syncAnimationPlayback(){const t=this.getAnimationFrames().length;if(!this._animationMode||!this._animationPlaying||t<=1)return this.clearAnimationTimer(),void(this._animationFrameIndex=Math.max(0,Math.min(this._animationFrameIndex,Math.max(0,t-1))));const e=Math.max(.1,parseFloat(this._animationSpeed)||1),i=Math.max(16,Math.floor(1e3/(8*e))),s=this._animationTimerInterval;void 0!==this._animationTimer&&s===i||(this.clearAnimationTimer(),this._animationTimerInterval=i,this._animationTimer=window.setInterval(()=>{const t=this.getAnimationFrames();!this._animationPlaying||t.length<=1?this.clearAnimationTimer():(this._animationFrameIndex=(this._animationFrameIndex+1)%t.length,this.requestUpdate())},i))}clearAnimationTimer(){void 0!==this._animationTimer&&(clearInterval(this._animationTimer),this._animationTimer=void 0)}drawPreviewFallback(t,e,i){const s=Math.max(1,Number(i.w)||1),a=Math.max(1,Number(i.h)||1),o=Math.min((e.width-24)/s,(e.height-24)/a),n=Math.max(1,Math.floor(s*o)),r=Math.max(1,Math.floor(a*o)),l=Math.floor((e.width-n)/2),d=Math.floor((e.height-r)/2);t.fillStyle="rgba(0,122,204,0.16)",t.fillRect(l,d,n,r),t.strokeStyle="#007acc",t.lineWidth=2,t.strokeRect(l+.5,d+.5,n-1,r-1)}async getPreviewImage(){if(!this.imageUri)return null;if(this._previewImage&&this._previewImageSrc===this.imageUri)return this._previewImage;const t=new Image;return t.src=this.imageUri,await new Promise(e=>{t.onload=()=>e(!0),t.onerror=()=>e(!1)}),this._previewImage=t,this._previewImageSrc=this.imageUri,t}}function pt(t,e){var i;if(!t||!(null==e?void 0:e.length))return null;let s=1/0,a=1/0,o=-1/0,n=-1/0;for(const r of e){const e=null===(i=t[r])||void 0===i?void 0:i.frame;e&&(s=Math.min(s,e.x),a=Math.min(a,e.y),o=Math.max(o,e.x+e.w),n=Math.max(n,e.y+e.h))}return isFinite(s)?{left:s,top:a,right:o,bottom:n}:null}function ut(t){const e=(t.left+t.right)/2,i=(t.top+t.bottom)/2;return[{name:"nw",x:t.left,y:t.top},{name:"n",x:e,y:t.top},{name:"ne",x:t.right,y:t.top},{name:"e",x:t.right,y:i},{name:"se",x:t.right,y:t.bottom},{name:"s",x:e,y:t.bottom},{name:"sw",x:t.left,y:t.bottom},{name:"w",x:t.left,y:i}]}function mt(t,e,i){for(const s of ut(i))if(Math.abs(t-s.x)<8&&Math.abs(e-s.y)<8)return s.name;return null}function gt(t){return{x:(t.left+t.right)/2,y:t.top-24}}function vt(t,e,i){const s=Math.cos(i),a=Math.sin(i),o=t.x-e.x,n=t.y-e.y;return{x:e.x+o*s-n*a,y:e.y+o*a+n*s}}function ft(t,e,i){const s=[{name:"nw",x:i.x,y:i.y},{name:"n",x:i.x+i.w/2,y:i.y},{name:"ne",x:i.x+i.w,y:i.y},{name:"e",x:i.x+i.w,y:i.y+i.h/2},{name:"se",x:i.x+i.w,y:i.y+i.h},{name:"s",x:i.x+i.w/2,y:i.y+i.h},{name:"sw",x:i.x,y:i.y+i.h},{name:"w",x:i.x,y:i.y+i.h/2}];for(const i of s)if(Math.abs(t-i.x)<10&&Math.abs(e-i.y)<10)return i.name;return null}ct.properties={frame:{type:Object},selectedNames:{type:Array},frames:{type:Object},imageUri:{type:String},imageWidth:{type:Number},imageHeight:{type:Number},createMode:{type:Boolean},createPattern:{type:String}},ct.styles=o`
    :host {
      display: block;
      padding: 12px;
      width: 300px;
      box-sizing: border-box;
      color: var(--vscode-foreground);
    }
    .panel {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .section-title {
      margin: 0;
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.02em;
      text-transform: uppercase;
      color: var(--vscode-descriptionForeground);
    }
    .create-card,
    .preview-card,
    .form-card,
    .multi-card,
    .empty-card {
      border: 1px solid var(--vscode-editorWidget-border);
      border-radius: 8px;
      background: color-mix(in srgb, var(--vscode-editor-background) 92%, white 8%);
      padding: 12px;
      box-sizing: border-box;
    }
    .create-card {
      background: rgba(0, 204, 68, 0.08);
    }
    .create-head,
    .card-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 10px;
    }
    .create-head strong,
    .card-head strong {
      font-size: 14px;
    }
    .hint,
    .subtle,
    .meta-line {
      font-size: 12px;
      color: var(--vscode-descriptionForeground);
    }
    .create-input,
    .field input {
      width: 100%;
      box-sizing: border-box;
      border: 1px solid var(--vscode-input-border, var(--vscode-editorWidget-border));
      background: var(--vscode-input-background);
      color: var(--vscode-input-foreground);
      border-radius: 6px;
      padding: 8px 10px;
      min-height: 34px;
    }
    .preview-card {
      display: grid;
      gap: 10px;
    }
    .preview-stage {
      min-height: 128px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid var(--vscode-editorWidget-border);
      border-radius: 8px;
      background:
        linear-gradient(45deg, rgba(255,255,255,0.04) 25%, transparent 25%, transparent 75%, rgba(255,255,255,0.04) 75%),
        linear-gradient(45deg, rgba(255,255,255,0.04) 25%, transparent 25%, transparent 75%, rgba(255,255,255,0.04) 75%),
        var(--vscode-editor-background);
      background-size: 16px 16px;
      background-position: 0 0, 8px 8px;
      overflow: hidden;
    }
    .preview-canvas {
      max-width: 100%;
      max-height: 160px;
      image-rendering: pixelated;
      image-rendering: crisp-edges;
    }
    .preview-stats {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .stat-chip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 9px;
      border-radius: 999px;
      border: 1px solid var(--vscode-editorWidget-border);
      background: var(--vscode-badge-background, rgba(127,127,127,0.12));
      color: var(--vscode-badge-foreground, var(--vscode-foreground));
      font-size: 12px;
    }
    .form-card,
    .multi-card {
      display: grid;
      gap: 12px;
    }
    .field-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }
    .field {
      display: grid;
      gap: 6px;
    }
    .field.full {
      grid-column: 1 / -1;
    }
    .field label {
      font-size: 12px;
      font-weight: 600;
      color: var(--vscode-descriptionForeground);
    }
    .actions {
      display: flex;
      justify-content: flex-end;
    }
    .primary-button {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      border: 1px solid color-mix(in srgb, var(--vscode-button-background) 70%, black 30%);
      border-radius: 8px;
      background: var(--vscode-button-background);
      color: var(--vscode-button-foreground);
      min-height: 36px;
      padding: 0 14px;
      cursor: pointer;
      font-weight: 600;
    }
    .primary-button:hover {
      background: var(--vscode-button-hoverBackground);
    }
    .empty-card {
      display: grid;
      gap: 6px;
      text-align: center;
      justify-items: center;
      padding-block: 20px;
    }
    .empty-icon {
      font-size: 24px;
    }
  `,customElements.define("properties-panel",ct);class bt extends rt{constructor(){super(...arguments),this.data=null,this.selectedName=null,this.selectedNames=[],this.rectangleSelectEnabled=!1,this.createMode=!1,this.transformMode=!1,this.showGrid=!0,this.showGuideline=!1,this.gridSize=20,this.backgroundColor="#1e1e1e",this.guidelineToolMode=!1,this.guidelineAddMode="both",this.clearGuidelinesNonce=0,this.zoom=1,this.lastClearGuidelinesNonce=0,this.vGuides=[],this.hGuides=[],this.mouseX=0,this.mouseY=0,this.dragStart=null,this.isDragging=!1,this.dragMode="select",this.createRectPreview=null,this.resizeHandle=null,this.rotationCenter=null,this.rotateStartAngle=0,this.hoveredName=null,this.img=null,this.groupBoxInitial=null,this.initialFramesSnapshot={},this.changedFrames=new Set}render(){const t=Math.max(4,this.gridSize||20)*this.zoom,e=this.backgroundColor||"#1e1e1e",i=this.showGrid?`background-color:${e};background-image:linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px);background-size:${t}px ${t}px, ${t}px ${t}px;`:`background-color:${e};background-image:none;`;return L`<div class="viewport" style="${i}"><canvas id="cv"></canvas></div>`}firstUpdated(){this.canvas=this.shadowRoot.getElementById("cv"),this.ctx=this.canvas.getContext("2d"),this.canvas.addEventListener("mousedown",this.onMouseDown.bind(this)),this.canvas.addEventListener("mousemove",this.onMouseMove.bind(this)),this.canvas.addEventListener("mouseup",this.onMouseUp.bind(this)),this.canvas.addEventListener("mouseleave",this.onMouseLeave.bind(this)),this.canvas.addEventListener("contextmenu",t=>{this.guidelineToolMode&&t.preventDefault()}),this.shadowRoot.querySelector(".viewport").addEventListener("wheel",this.onWheel.bind(this),{passive:!1}),this.draw()}async draw(){var t,e,i,s,a,o,n,r,l;if(!this.canvas||!this.ctx)return;const d=this.canvas,h=(null===(t=this.img)||void 0===t?void 0:t.naturalWidth)||(null===(s=null===(i=null===(e=this.data)||void 0===e?void 0:e.meta)||void 0===i?void 0:i.size)||void 0===s?void 0:s.w)||this.clientWidth,c=(null===(a=this.img)||void 0===a?void 0:a.naturalHeight)||(null===(r=null===(n=null===(o=this.data)||void 0===o?void 0:o.meta)||void 0===n?void 0:n.size)||void 0===r?void 0:r.h)||this.clientHeight;d.width=Math.round(h*this.zoom),d.height=Math.round(c*this.zoom),this.ctx.clearRect(0,0,d.width,d.height),this.ctx.save(),this.ctx.scale(this.zoom,this.zoom);const p=1/this.zoom;if(this.imageUri&&(this.img||(this.img=new Image,this.img.src=this.imageUri,await new Promise(t=>{this.img.onload=t,this.img.onerror=t})),this.img&&this.ctx.drawImage(this.img,0,0)),this.data&&this.data.frames){for(const[t,e]of Object.entries(this.data.frames)){const i=e;if(i.hidden)continue;const s=i.frame;i.locked?(this.ctx.setLineDash([]),this.ctx.strokeStyle="#888",this.ctx.lineWidth=2*p):this.selectedNames.includes(t)?(this.ctx.setLineDash([]),this.ctx.strokeStyle="#ff8800",this.ctx.lineWidth=3*p):t===this.hoveredName?(this.ctx.setLineDash([6*p,4*p]),this.ctx.strokeStyle="#ffaa00",this.ctx.lineWidth=2*p):(this.ctx.setLineDash([]),this.ctx.strokeStyle="#007acc",this.ctx.lineWidth=2*p),this.ctx.strokeRect(s.x,s.y,s.w,s.h)}if(this.selectedNames&&this.selectedNames.length){const t=pt(null===(l=this.data)||void 0===l?void 0:l.frames,this.selectedNames);if(t){this.ctx.setLineDash([4*p,4*p]),this.ctx.strokeStyle="#ff8800",this.ctx.lineWidth=1.5*p,this.ctx.strokeRect(t.left,t.top,t.right-t.left,t.bottom-t.top);const e=6*p,i=ut(t);for(const t of i)this.ctx.setLineDash([]),this.ctx.fillStyle="#fff",this.ctx.strokeStyle="#ff8800",this.ctx.lineWidth=1*p,this.ctx.beginPath(),this.ctx.rect(t.x-e,t.y-e,2*e,2*e),this.ctx.fill(),this.ctx.stroke();if(this.transformMode){const e=gt(t);this.ctx.beginPath(),this.ctx.fillStyle="#fff",this.ctx.strokeStyle="#ff8800",this.ctx.lineWidth=1.5*p,this.ctx.arc(e.x,e.y,6*p,0,2*Math.PI),this.ctx.fill(),this.ctx.stroke(),this.ctx.beginPath(),this.ctx.moveTo((t.left+t.right)/2,t.top),this.ctx.lineTo(e.x,e.y),this.ctx.strokeStyle="#ff8800",this.ctx.stroke()}}}this.ctx.setLineDash([])}if(this.isDragging&&"select"===this.dragMode&&this.dragStart){const t=this.dragStart.x,e=this.dragStart.y,i=this.mouseX,s=this.mouseY,a=Math.min(t,i),o=Math.min(e,s),n=Math.abs(i-t),r=Math.abs(s-e);this.ctx.setLineDash([4*p,4*p]),this.ctx.strokeStyle="#00aa00",this.ctx.lineWidth=1.5*p,this.ctx.strokeRect(a,o,n,r)}if(this.createMode&&this.createRectPreview){const t=this.createRectPreview;this.ctx.setLineDash([4*p,4*p]),this.ctx.strokeStyle="#00cc44",this.ctx.lineWidth=2*p,this.ctx.fillStyle="rgba(0, 204, 68, 0.12)",this.ctx.fillRect(t.x,t.y,t.w,t.h),this.ctx.strokeRect(t.x,t.y,t.w,t.h),this.ctx.setLineDash([])}if(this.showGuideline){for(const t of this.vGuides)this.ctx.setLineDash([4*p,4*p]),this.ctx.strokeStyle="rgba(0,255,255,0.45)",this.ctx.lineWidth=1*p,this.ctx.beginPath(),this.ctx.moveTo(t,0),this.ctx.lineTo(t,c),this.ctx.stroke();for(const t of this.hGuides)this.ctx.setLineDash([4*p,4*p]),this.ctx.strokeStyle="rgba(0,255,255,0.45)",this.ctx.lineWidth=1*p,this.ctx.beginPath(),this.ctx.moveTo(0,t),this.ctx.lineTo(h,t),this.ctx.stroke();this.ctx.setLineDash([4*p,4*p]),this.ctx.strokeStyle="rgba(255,255,255,0.25)",this.ctx.lineWidth=1*p,this.ctx.beginPath(),this.ctx.moveTo(this.mouseX,0),this.ctx.lineTo(this.mouseX,c),this.ctx.moveTo(0,this.mouseY),this.ctx.lineTo(h,this.mouseY),this.ctx.stroke(),this.ctx.setLineDash([])}this.ctx.restore(),this.canvas&&(this.createMode?this.canvas.style.cursor="crosshair":this.transformMode?this.canvas.style.cursor="grab":this.guidelineToolMode?this.canvas.style.cursor="crosshair":this.canvas.style.cursor="")}onMouseMove(t){var e;if(!this.canvas)return;const i=this.canvas.getBoundingClientRect(),s=Math.round((t.clientX-i.left)/this.zoom),a=Math.round((t.clientY-i.top)/this.zoom);if(this.mouseX=s,this.mouseY=a,this.dragStart&&!this.isDragging){const t=Math.abs(s-this.dragStart.x),e=Math.abs(a-this.dragStart.y);(t>3||e>3)&&(this.isDragging=!0)}if("create"===this.dragMode&&this.isDragging&&this.dragStart){const t=this.dragStart.x,e=this.dragStart.y;return this.createRectPreview={x:Math.min(t,s),y:Math.min(e,a),w:Math.abs(s-t),h:Math.abs(a-e)},void this.requestUpdate()}if(this.data&&this.data.frames)if(this.isDragging&&"select"===this.dragMode)this.requestUpdate();else{if(this.rectangleSelectEnabled)return;if(this.isDragging&&"rotate"===this.dragMode){if(!this.dragStart||!this.rotationCenter)return;const t=this.rotationCenter,e=Math.atan2(a-t.y,s-t.x)-this.rotateStartAngle;for(const i of this.selectedNames){const s=this.initialFramesSnapshot[i];if(!s)continue;const a=[{x:s.x,y:s.y},{x:s.x+s.w,y:s.y},{x:s.x+s.w,y:s.y+s.h},{x:s.x,y:s.y+s.h}].map(i=>vt(i,t,e)),o=a.map(t=>t.x),n=a.map(t=>t.y),r=Math.min(...o),l=Math.max(...o),d=Math.min(...n),h=Math.max(...n),c=this.data.frames[i].frame;c.x=Math.round(r),c.y=Math.round(d),c.w=Math.max(1,Math.round(l-r)),c.h=Math.max(1,Math.round(h-d)),this.changedFrames.add(i)}this.requestUpdate()}else if(!this.isDragging||"move"!==this.dragMode&&"resize"!==this.dragMode){if(this.rectangleSelectEnabled)return;if(this.transformMode)return;const t=Object.keys(this.data.frames||{});let e=null;for(let i=t.length-1;i>=0;i--){const o=t[i],n=this.data.frames[o];if(!n||n.hidden)continue;if(n.locked)continue;const r=n.frame;if(s>=r.x&&s<=r.x+r.w&&a>=r.y&&a<=r.y+r.h){e=o;break}}e!==this.hoveredName&&(this.hoveredName=e,this.dispatchEvent(new CustomEvent("hover-frame",{detail:e})),this.requestUpdate())}else{if(!this.dragStart)return;const t=s-this.dragStart.x,i=a-this.dragStart.y;if(this.selectedNames.length>1){if("move"===this.dragMode)for(const e of this.selectedNames){const s=this.data.frames[e].frame,a=this.initialFramesSnapshot[e];s.x=a.x+t,s.y=a.y+i,this.changedFrames.add(e)}else if("resize"===this.dragMode&&this.groupBoxInitial&&this.resizeHandle){const e=this.groupBoxInitial,s=e.right-e.left,a=e.bottom-e.top;let o=1,n=1;switch(this.resizeHandle){case"nw":o=(s-t)/s,n=(a-i)/a;break;case"n":n=(a-i)/a;break;case"ne":o=(s+t)/s,n=(a-i)/a;break;case"e":o=(s+t)/s;break;case"se":o=(s+t)/s,n=(a+i)/a;break;case"s":n=(a+i)/a;break;case"sw":o=(s-t)/s,n=(a+i)/a;break;case"w":o=(s-t)/s}(!isFinite(o)||o<=0)&&(o=.01),(!isFinite(n)||n<=0)&&(n=.01);const r=e.left,l=e.top;for(const t of this.selectedNames){const e=this.initialFramesSnapshot[t],i=r+(e.x-r)*o,s=l+(e.y-l)*n,a=Math.max(1,Math.round(e.w*o)),d=Math.max(1,Math.round(e.h*n)),h=this.data.frames[t].frame;h.x=Math.round(i),h.y=Math.round(s),h.w=a,h.h=d,this.changedFrames.add(t)}}}else{const s=this.selectedNames[0],a=null===(e=this.data.frames[s])||void 0===e?void 0:e.frame;if(a)if("move"===this.dragMode){const e=this.initialFramesSnapshot[s]||{x:a.x,y:a.y};a.x=e.x+t,a.y=e.y+i,this.changedFrames.add(s)}else if("resize"===this.dragMode&&this.resizeHandle){const e=this.initialFramesSnapshot[s]||{x:a.x,y:a.y,w:a.w,h:a.h};switch(this.resizeHandle){case"nw":a.x=e.x+t,a.y=e.y+i,a.w=e.w-t,a.h=e.h-i;break;case"n":a.y=e.y+i,a.h=e.h-i;break;case"ne":a.y=e.y+i,a.w=e.w+t,a.h=e.h-i;break;case"e":a.w=e.w+t;break;case"se":a.w=e.w+t,a.h=e.h+i;break;case"s":a.h=e.h+i;break;case"sw":a.x=e.x+t,a.w=e.w-t,a.h=e.h+i;break;case"w":a.x=e.x+t,a.w=e.w-t}a.w<1&&(a.w=1),a.h<1&&(a.h=1),this.changedFrames.add(s)}}this.requestUpdate()}}}onMouseLeave(){if(this.rectangleSelectEnabled)return this.hoveredName=null,void this.requestUpdate();this.hoveredName&&(this.hoveredName=null,this.dispatchEvent(new CustomEvent("hover-frame",{detail:null})),this.requestUpdate())}onClick(t){if(!this.canvas||!this.data||!this.data.frames)return;if(this.transformMode)return;const e=this.canvas.getBoundingClientRect(),i=Math.round((t.clientX-e.left)/this.zoom),s=Math.round((t.clientY-e.top)/this.zoom),a=Object.keys(this.data.frames||{});for(let e=a.length-1;e>=0;e--){const o=a[e],n=this.data.frames[o];if(!n||n.hidden)continue;if(n.locked)continue;const r=n.frame;if(i>=r.x&&i<=r.x+r.w&&s>=r.y&&s<=r.y+r.h)return void this.dispatchEvent(new CustomEvent("select-frame",{detail:{name:o,ctrl:t.ctrlKey||t.metaKey,shift:t.shiftKey}}))}}onMouseDown(t){var e,i;if(!this.canvas)return;const s=this.canvas.getBoundingClientRect(),a=Math.round((t.clientX-s.left)/this.zoom),o=Math.round((t.clientY-s.top)/this.zoom);if(this.guidelineToolMode)return t.preventDefault(),2===t.button?this.removeNearestGuide(a,o):0===t.button&&("x"===this.guidelineAddMode?this.vGuides.push(a):"y"===this.guidelineAddMode||t.shiftKey?this.hGuides.push(o):this.vGuides.push(a)),void this.requestUpdate();if(this.createMode)return this.dragStart={x:a,y:o},this.isDragging=!1,this.dragMode="create",void(this.createRectPreview=null);if(!this.data||!this.data.frames)return;if(this.dragStart={x:a,y:o},this.isDragging=!1,this.transformMode){const t=pt(null===(e=this.data)||void 0===e?void 0:e.frames,this.selectedNames);if(!t||!this.selectedNames.length)return;const i=gt(t);if(Math.abs(a-i.x)<=10&&Math.abs(o-i.y)<=10){this.dragMode="rotate",this.rotationCenter={x:(t.left+t.right)/2,y:(t.top+t.bottom)/2},this.rotateStartAngle=Math.atan2(o-this.rotationCenter.y,a-this.rotationCenter.x),this.initialFramesSnapshot={};for(const t of this.selectedNames)this.initialFramesSnapshot[t]={...this.data.frames[t].frame};return}if(a>=t.left&&a<=t.right&&o>=t.top&&o<=t.bottom){const e=mt(a,o,t);if(e){this.resizeHandle=e,this.dragMode="resize",this.groupBoxInitial={left:t.left,top:t.top,right:t.right,bottom:t.bottom},this.initialFramesSnapshot={};for(const t of this.selectedNames)this.initialFramesSnapshot[t]={...this.data.frames[t].frame}}else{this.dragMode="move",this.initialFramesSnapshot={};for(const t of this.selectedNames)this.initialFramesSnapshot[t]={...this.data.frames[t].frame}}}return}if(this.rectangleSelectEnabled)return void(this.dragMode="select");const n=Object.keys(this.data.frames||{});let r=!1;const l=pt(null===(i=this.data)||void 0===i?void 0:i.frames,this.selectedNames);if(l&&this.selectedNames.length>1&&a>=l.left&&a<=l.right&&o>=l.top&&o<=l.bottom){r=!0;const t=mt(a,o,l);if(t){this.resizeHandle=t,this.dragMode="resize",this.groupBoxInitial={left:l.left,top:l.top,right:l.right,bottom:l.bottom},this.initialFramesSnapshot={};for(const t of this.selectedNames)this.initialFramesSnapshot[t]={...this.data.frames[t].frame}}else{this.dragMode="move",this.initialFramesSnapshot={};for(const t of this.selectedNames)this.initialFramesSnapshot[t]={...this.data.frames[t].frame}}}else for(const t of n){const e=this.data.frames[t];if(!e||e.hidden)continue;const i=e.frame;if(a>=i.x&&a<=i.x+i.w&&o>=i.y&&o<=i.y+i.h){if(e.locked)continue;r=!0,1===this.selectedNames.length&&this.selectedNames[0]===t?(this.resizeHandle=ft(a,o,i),this.dragMode=this.resizeHandle?"resize":"move","move"!==this.dragMode&&"resize"!==this.dragMode||(this.initialFramesSnapshot={},this.initialFramesSnapshot[t]={...i})):this.dragMode="select";break}}r||t.ctrlKey||t.shiftKey||(this.dragMode="select")}onMouseUp(t){if(!this.dragStart)return;const e=this.canvas.getBoundingClientRect(),i=Math.round((t.clientX-e.left)/this.zoom),s=Math.round((t.clientY-e.top)/this.zoom);if("create"===this.dragMode){const t=this.createRectPreview;return this.createRectPreview=null,this.dragStart=null,this.isDragging=!1,this.dragMode="select",t&&t.w>4&&t.h>4&&this.dispatchEvent(new CustomEvent("create-frame",{detail:{x:Math.round(t.x),y:Math.round(t.y),w:Math.round(t.w),h:Math.round(t.h)}})),void this.requestUpdate()}if("select"===this.dragMode&&this.isDragging){const t=Math.min(this.dragStart.x,i),e=Math.max(this.dragStart.x,i),a=Math.min(this.dragStart.y,s),o=Math.max(this.dragStart.y,s),n=[];for(const[i,s]of Object.entries(this.data.frames)){const r=s.frame,l=s;l.hidden||l.locked||r.x<e&&r.x+r.w>t&&r.y<o&&r.y+r.h>a&&n.push(i)}this.dispatchEvent(new CustomEvent("select-frame",{detail:{names:n,ctrl:!1,shift:!1}}))}else this.isDragging||this.rectangleSelectEnabled||this.transformMode||this.onClick(t);if(this.dragStart=null,this.isDragging=!1,this.changedFrames.size){for(const t of Array.from(this.changedFrames)){const e=this.data.frames[t].frame;this.dispatchEvent(new CustomEvent("apply-frame",{detail:{oldName:t,name:t,frame:{x:e.x,y:e.y,w:e.w,h:e.h}}}))}this.changedFrames.clear()}this.resizeHandle=null,this.dragMode="select",this.groupBoxInitial=null,this.rotationCenter=null,this.initialFramesSnapshot={},this.requestUpdate()}onWheel(t){if(!t.ctrlKey)return;t.preventDefault();const e=this.shadowRoot.querySelector(".viewport"),i=e.getBoundingClientRect(),s=t.clientX-i.left,a=t.clientY-i.top,o=this.zoom,n=t.deltaY>0?.9:1.1;this.zoom=Math.max(.1,Math.min(4,this.zoom*n));const r=(e.scrollLeft+s)/o,l=(e.scrollTop+a)/o;requestAnimationFrame(()=>{e.scrollLeft=r*this.zoom-s,e.scrollTop=l*this.zoom-a}),this.dispatchEvent(new CustomEvent("zoom-change",{detail:this.zoom,bubbles:!0,composed:!0})),this.requestUpdate()}removeNearestGuide(t,e){let i=null;this.vGuides.forEach((e,s)=>{const a=Math.abs(e-t);(!i||a<i.d)&&(i={axis:"x",idx:s,d:a})}),this.hGuides.forEach((t,s)=>{const a=Math.abs(t-e);(!i||a<i.d)&&(i={axis:"y",idx:s,d:a})}),i&&i.d<=12&&("x"===i.axis?this.vGuides.splice(i.idx,1):this.hGuides.splice(i.idx,1))}updated(){this.clearGuidelinesNonce!==this.lastClearGuidelinesNonce&&(this.vGuides=[],this.hGuides=[],this.lastClearGuidelinesNonce=this.clearGuidelinesNonce),this.draw()}}bt.properties={data:{type:Object},imageUri:{type:String},selectedName:{type:String},selectedNames:{type:Array},rectangleSelectEnabled:{type:Boolean},createMode:{type:Boolean},transformMode:{type:Boolean},showGrid:{type:Boolean},showGuideline:{type:Boolean},gridSize:{type:Number},backgroundColor:{type:String},guidelineToolMode:{type:Boolean},guidelineAddMode:{type:String},clearGuidelinesNonce:{type:Number},zoom:{type:Number}},bt.styles=o`
    :host { display:block; flex:1; }
    .viewport {
      width:100%;
      height:100%;
      overflow:auto;
      background-color: var(--vscode-editor-background);
      /* subtle grid */
      background-image: linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px);
      background-size: 20px 20px, 20px 20px;
    }
    canvas { display:block; background: transparent; }
  `,customElements.define("sprite-canvas",bt);class yt extends rt{constructor(){super(...arguments),this.open=!1,this.img=null,this.rotation=0,this.cropStart=null,this.cropRect=null,this.brightness=0,this.contrast=0}connectedCallback(){super.connectedCallback(),window.addEventListener("open-image-editor",t=>{this.src=t.detail.uri,this.name=t.detail.name,this.open=!0,this.updateComplete.then(()=>this._initCanvas())})}render(){return this.open?L`
      <div class="overlay">
        <div class="panel">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <div><strong>Image Editor</strong> ${this.name||""}</div>
            <div>
              <button @click=${()=>this._close()}>Close</button>
            </div>
          </div>
          <canvas id="editor-canvas"></canvas>
          <div class="controls">
            <button @click=${()=>this._rotate(90)}>Rotate 90</button>
            <button @click=${()=>this._resetTransform()}>Reset</button>
            <label>Brightness</label>
            <input type="range" min="-100" max="100" .value=${String(this.brightness)} @input=${t=>{this.brightness=parseInt(t.target.value),this._applyFilters()}}>
            <label>Contrast</label>
            <input type="range" min="-100" max="100" .value=${String(this.contrast)} @input=${t=>{this.contrast=parseInt(t.target.value),this._applyFilters()}}>
            <button @click=${()=>this._startCrop()}>Crop</button>
            <button @click=${()=>this._applyCrop()}>Apply Crop</button>
            <button @click=${()=>this._save()}>Save</button>
          </div>
        </div>
      </div>
    `:L``}async _initCanvas(){this.canvas=this.shadowRoot.getElementById("editor-canvas"),this.ctx=this.canvas.getContext("2d"),this.src&&(this.img=new Image,this.img.crossOrigin="anonymous",this.img.src=this.src,await new Promise(t=>{this.img.onload=t,this.img.onerror=t}),this.img&&(this.canvas.width=this.img.naturalWidth,this.canvas.height=this.img.naturalHeight,this._drawImage(),this.canvas.addEventListener("mousedown",this._onMouseDown.bind(this)),this.canvas.addEventListener("mousemove",this._onMouseMove.bind(this)),this.canvas.addEventListener("mouseup",this._onMouseUp.bind(this))))}_drawImage(){if(!this.canvas||!this.ctx||!this.img)return;const t=this.canvas,e=this.ctx;e.save(),e.clearRect(0,0,t.width,t.height),e.drawImage(this.img,0,0),e.restore(),this._applyFilters()}_applyFilters(){if(!this.canvas||!this.ctx)return;const t=this.ctx,e=this.canvas,i=t.getImageData(0,0,e.width,e.height),s=i.data,a=this.brightness,o=this.contrast,n=259*(o+255)/(255*(259-o));for(let t=0;t<s.length;t+=4){let e=s[t],i=s[t+1],o=s[t+2];e+=a,i+=a,o+=a,e=n*(e-128)+128,i=n*(i-128)+128,o=n*(o-128)+128,s[t]=Math.max(0,Math.min(255,e)),s[t+1]=Math.max(0,Math.min(255,i)),s[t+2]=Math.max(0,Math.min(255,o))}t.putImageData(i,0,0),this.cropRect&&(t.strokeStyle="#ff8800",t.lineWidth=2,t.setLineDash([6,4]),t.strokeRect(this.cropRect.x,this.cropRect.y,this.cropRect.w,this.cropRect.h),t.setLineDash([]))}_rotate(t){if(!this.canvas||!this.img)return;this.rotation=(this.rotation+t)%360;const e=document.createElement("canvas"),i=this.img.naturalWidth,s=this.img.naturalHeight;this.rotation%180!=0?(e.width=s,e.height=i):(e.width=i,e.height=s);const a=e.getContext("2d");a.save(),a.translate(e.width/2,e.height/2),a.rotate(this.rotation*Math.PI/180),a.drawImage(this.img,-i/2,-s/2),a.restore();const o=e.toDataURL("image/png");this.img=new Image,this.img.src=o,this.img.onload=()=>{this.canvas.width=this.img.naturalWidth,this.canvas.height=this.img.naturalHeight,this._drawImage()}}_resetTransform(){this.rotation=0,this.brightness=0,this.contrast=0,this.cropRect=null,this._drawImage()}_startCrop(){this.cropRect=null}_onMouseDown(t){if(!this.canvas)return;const e=this.canvas.getBoundingClientRect();this.cropStart={x:Math.round(t.clientX-e.left),y:Math.round(t.clientY-e.top)},this.cropRect=null}_onMouseMove(t){if(!this.canvas||!this.cropStart)return;const e=this.canvas.getBoundingClientRect(),i=Math.round(t.clientX-e.left),s=Math.round(t.clientY-e.top),a=Math.min(this.cropStart.x,i),o=Math.min(this.cropStart.y,s),n=Math.abs(i-this.cropStart.x),r=Math.abs(s-this.cropStart.y);this.cropRect={x:a,y:o,w:n,h:r},this._drawImage()}_onMouseUp(){this.cropStart=null}_applyCrop(){if(!this.cropRect||!this.canvas||!this.ctx)return;const t=document.createElement("canvas");t.width=this.cropRect.w,t.height=this.cropRect.h,t.getContext("2d").drawImage(this.canvas,this.cropRect.x,this.cropRect.y,this.cropRect.w,this.cropRect.h,0,0,this.cropRect.w,this.cropRect.h);const e=t.toDataURL("image/png");this.img=new Image,this.img.src=e,this.img.onload=()=>{this.canvas.width=this.img.naturalWidth,this.canvas.height=this.img.naturalHeight,this._drawImage()},this.cropRect=null}_save(){if(!this.canvas)return;const t=this.canvas.toDataURL("image/png");window.acquireVsCodeApi().postMessage({type:"saveEditedImage",dataUrl:t,name:this.name})}_close(){this.open=!1}}yt.properties={open:{type:Boolean},src:{type:String},name:{type:String}},yt.styles=o`
    :host { position:relative; display:block; }
    .overlay { position:fixed; left:0;top:0;right:0;bottom:0; display:flex; align-items:center; justify-content:center; background:rgba(0,0,0,0.6); z-index:10000; }
    .panel { background:var(--vscode-editor-background); padding:12px; border-radius:6px; box-shadow:0 6px 24px rgba(0,0,0,0.6); min-width:600px; max-width:90%; max-height:90%; overflow:auto; }
    canvas { border:1px solid var(--vscode-editorWidget-border); display:block; margin-bottom:8px; }
    .controls { display:flex; gap:8px; align-items:center; margin-bottom:8px; }
  `,customElements.define("image-editor",yt);const xt=o`
  :host { display: contents; }
  .dialog-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
  }
  .dialog {
    background: var(--vscode-editor-background);
    border: 1px solid var(--vscode-editorWidget-border);
    border-radius: 8px;
    box-shadow: 0 8px 24px rgba(0,0,0,0.4);
    min-width: 320px;
    max-width: 90vw;
    max-height: 90vh;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }
  .dialog-header {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 16px;
    border-bottom: 1px solid var(--vscode-editorWidget-border);
    background: color-mix(in srgb, var(--vscode-sideBar-background, var(--vscode-editor-background)) 92%, black 8%);
  }
  .dialog-title { font-size: 13px; font-weight: 700; }
  .dialog-close {
    width: 26px; height: 26px;
    border: 1px solid transparent; border-radius: 6px;
    background: transparent; color: var(--vscode-foreground);
    cursor: pointer; font-size: 20px; line-height: 24px; padding: 0;
    display: inline-flex; align-items: center; justify-content: center;
  }
  .dialog-close:hover {
    background: rgba(127,127,127,0.14);
    border-color: var(--vscode-editorWidget-border);
  }
  .dialog-content {
    flex: 1 1 auto; min-height: 0; overflow: auto; padding: 16px;
  }
  .dialog-footer {
    flex: 0 0 auto; display: flex; gap: 8px; justify-content: flex-end;
    padding: 12px 16px; border-top: 1px solid var(--vscode-editorWidget-border);
    background: color-mix(in srgb, var(--vscode-sideBar-background, var(--vscode-editor-background)) 90%, white 10%);
  }
  .tab-bar {
    display: flex;
    gap: 0;
    flex-wrap: wrap;
    margin-bottom: 14px;
    border-bottom: 1px solid var(--vscode-editorWidget-border);
  }
  .tab-btn {
    position: relative;
    padding: 6px 14px;
    background: transparent;
    border: none;
    border-bottom: 2px solid transparent;
    margin-bottom: -1px;
    color: var(--vscode-foreground);
    opacity: 0.65;
    font-size: 12px;
    cursor: pointer;
    border-radius: 4px 4px 0 0;
    transition: opacity 0.15s, background 0.15s;
    white-space: nowrap;
  }
  .tab-btn:hover {
    opacity: 1;
    background: rgba(127,127,127,0.10);
  }
  .tab-btn.active {
    opacity: 1;
    font-weight: 600;
    border-bottom-color: var(--vscode-focusBorder, var(--vscode-button-background, #007acc));
    color: var(--vscode-foreground);
  }
`;class $t extends rt{constructor(){super(...arguments),this.open=!1,this.format="json",this._format="json",this._keyHandler=t=>{"Escape"===t.key&&this.open&&this._close()}}updated(t){(t.has("open")&&this.open||t.has("format"))&&this.format&&(this._format=this.format)}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._keyHandler)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._keyHandler)}render(){return this.open?L`
      <div class="dialog-overlay" @click=${()=>this._close()}>
        <div class="dialog" @click=${t=>t.stopPropagation()}>
          <div class="dialog-header">
            <span class="dialog-title">Export Frames</span>
            <button class="dialog-close" @click=${()=>this._close()}>&times;</button>
          </div>
          <div class="dialog-content">
            <div style="margin-bottom:12px;">
              <label style="display:block;margin-bottom:6px;">Format</label>
              <select .value=${this._format} @change=${t=>{this._format=t.target.value}}>
                <option value="json">JSON (Pixi/Phaser)</option>
                <option value="plist">Plist (Cocos2d)</option>
                <option value="libgdx">LibGDX Atlas</option>
                <option value="custom">Custom</option>
              </select>
            </div>
          </div>
          <div class="dialog-footer">
            <button @click=${()=>this._close()}>Cancel</button>
            <button @click=${()=>this._save()}>Save</button>
          </div>
        </div>
      </div>`:B}_close(){this.dispatchEvent(new CustomEvent("dialog-close"))}_save(){this.dispatchEvent(new CustomEvent("export-save",{detail:this._format})),this._close()}}$t.properties={open:{type:Boolean},format:{type:String},_format:{attribute:!1}},$t.styles=xt,customElements.define("export-dialog",$t);class wt extends rt{constructor(){super(...arguments),this.open=!1,this.metaW=0,this.metaH=0,this.pngW=0,this.pngH=0,this._targetW=0,this._targetH=0,this._keyHandler=t=>{"Escape"===t.key&&this.open&&this._close()}}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._keyHandler)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._keyHandler)}updated(t){t.has("open")&&this.open&&(this._targetW=this.pngW||this.metaW,this._targetH=this.pngH||this.metaH)}render(){return this.open?L`
      <div class="dialog-overlay" @click=${()=>this._close()}>
        <div class="dialog" @click=${t=>t.stopPropagation()}>
          <div class="dialog-header">
            <span class="dialog-title">Scale to PNG Size</span>
            <button class="dialog-close" @click=${()=>this._close()}>&times;</button>
          </div>
          <form @submit=${t=>{t.preventDefault(),this._apply()}}>
            <div class="dialog-content">
              <div style="margin-bottom:8px;">Atlas(meta): ${this.metaW}×${this.metaH} — PNG: ${this.pngW||"?"}×${this.pngH||"?"}</div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;align-items:center;">
                <label>New width:</label>
                <input type="number" .value=${String(this._targetW)} @input=${t=>{this._targetW=parseInt(t.target.value)||0}}>
                <label>New height:</label>
                <input type="number" .value=${String(this._targetH)} @input=${t=>{this._targetH=parseInt(t.target.value)||0}}>
              </div>
            </div>
            <div class="dialog-footer">
              <button type="button" @click=${()=>this._close()}>Cancel</button>
              <button type="submit">Scale</button>
            </div>
          </form>
        </div>
      </div>`:B}_close(){this.dispatchEvent(new CustomEvent("dialog-close"))}_apply(){this._targetW&&this._targetH?(this.dispatchEvent(new CustomEvent("scale-apply",{detail:{newWidth:this._targetW,newHeight:this._targetH}})),this._close()):alert("Please enter valid width and height values.")}}wt.properties={open:{type:Boolean},metaW:{type:Number},metaH:{type:Number},pngW:{type:Number},pngH:{type:Number},_targetW:{attribute:!1},_targetH:{attribute:!1}},wt.styles=xt,customElements.define("scale-dialog",wt);class _t extends rt{constructor(){super(...arguments),this.open=!1,this._keyHandler=t=>{"Escape"===t.key&&this.open&&this._close()}}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._keyHandler)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._keyHandler)}render(){return this.open?L`
      <div class="dialog-overlay" @click=${()=>this._close()}>
        <div class="dialog" @click=${t=>t.stopPropagation()}>
          <div class="dialog-header">
            <span class="dialog-title">Sprite Editor — Help</span>
            <button class="dialog-close" @click=${()=>this._close()}>&times;</button>
          </div>
          <div class="dialog-content">
            <div style="margin-bottom:8px;">Author: Sgg Studio</div>
            <div style="margin-bottom:8px;">Quick tips:</div>
            <ul style="margin-top:0;margin-bottom:12px;padding-left:20px;">
              <li>Use the toolbar to add/duplicate/delete frames and to export or unpack images.</li>
              <li>Use rectangle-select mode (▭) for multi-selection.</li>
              <li>Use the Image Tools panel to convert or smart-resize the source PNG.</li>
            </ul>
          </div>
          <div class="dialog-footer">
            <button @click=${()=>this._close()}>Close</button>
          </div>
        </div>
      </div>`:B}_close(){this.dispatchEvent(new CustomEvent("dialog-close"))}}_t.properties={open:{type:Boolean}},_t.styles=xt,customElements.define("help-dialog",_t);class kt extends rt{constructor(){super(...arguments),this.open=!1,this.folderUri="",this._pattern="{name}.png",this._keyHandler=t=>{"Escape"===t.key&&this.open&&this._close()}}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._keyHandler)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._keyHandler)}render(){return this.open?L`
      <div class="dialog-overlay" @click=${()=>this._close()}>
        <div class="dialog" @click=${t=>t.stopPropagation()}>
          <div class="dialog-header">
            <span class="dialog-title">Unpack Frames to PNG</span>
            <button class="dialog-close" @click=${()=>this._close()}>&times;</button>
          </div>
          <div class="dialog-content">
            <div style="margin-bottom:8px;">
              <label style="display:block;margin-bottom:6px;">Target folder</label>
              <div style="display:flex;gap:8px;align-items:center;">
                <input style="flex:1;" .value=${this.folderUri} readonly>
                <button @click=${()=>this.dispatchEvent(new CustomEvent("pick-folder"))}>Choose...</button>
              </div>
            </div>
            <div style="margin-bottom:8px;">
              <label style="display:block;margin-bottom:6px;">Filename pattern</label>
              <input style="width:100%;box-sizing:border-box;" .value=${this._pattern} @input=${t=>{this._pattern=t.target.value}}>
              <div style="font-size:12px;color:var(--vscode-descriptionForeground);margin-top:6px;">Use {name} for frame name</div>
            </div>
          </div>
          <div class="dialog-footer">
            <button @click=${()=>this._close()}>Cancel</button>
            <button @click=${()=>this._confirm()}>Unpack</button>
          </div>
        </div>
      </div>`:B}_close(){this.dispatchEvent(new CustomEvent("dialog-close"))}_confirm(){this.dispatchEvent(new CustomEvent("unpack-confirm",{detail:{folderUri:this.folderUri,pattern:this._pattern}})),this._close()}}kt.properties={open:{type:Boolean},folderUri:{type:String},_pattern:{attribute:!1}},kt.styles=xt,customElements.define("unpack-dialog",kt);class Mt extends rt{constructor(){super(...arguments),this.open=!1,this._pattern="frame_<index>",this._mode="cell",this._cellW=64,this._cellH=64,this._rows=4,this._cols=4,this._count=0,this._startIndex=0,this._keyHandler=t=>{"Escape"===t.key&&this.open&&this._close()}}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._keyHandler)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._keyHandler)}render(){return this.open?L`
      <div class="dialog-overlay" @click=${()=>this._close()}>
        <div class="dialog" @click=${t=>t.stopPropagation()}>
          <div class="dialog-header">
            <span class="dialog-title">Split / Grid</span>
            <button class="dialog-close" @click=${()=>this._close()}>&times;</button>
          </div>
          <div class="dialog-content">
            <div style="display:grid;grid-template-columns:120px 1fr;gap:8px;align-items:center;">
              <label>Name pattern</label>
              <input .value=${this._pattern} @input=${t=>{this._pattern=t.target.value}}>
              <label>Mode</label>
              <select .value=${this._mode} @change=${t=>{this._mode=t.target.value,this.requestUpdate()}}>
                <option value="cell">Cell size</option>
                <option value="grid">Rows / Cols</option>
              </select>
              ${"cell"===this._mode?L`
                <label>Cell width</label><input type="number" min="1" .value=${String(this._cellW)} @input=${t=>{this._cellW=parseInt(t.target.value||"0")||1}}>
                <label>Cell height</label><input type="number" min="1" .value=${String(this._cellH)} @input=${t=>{this._cellH=parseInt(t.target.value||"0")||1}}>
              `:L`
                <label>Rows</label><input type="number" min="1" .value=${String(this._rows)} @input=${t=>{this._rows=parseInt(t.target.value||"0")||1}}>
                <label>Cols</label><input type="number" min="1" .value=${String(this._cols)} @input=${t=>{this._cols=parseInt(t.target.value||"0")||1}}>
              `}
              <label>Count (0=all)</label>
              <input type="number" min="0" .value=${String(this._count)} @input=${t=>{this._count=parseInt(t.target.value||"0")||0}}>
              <label>Start index</label>
              <input type="number" min="0" .value=${String(this._startIndex)} @input=${t=>{this._startIndex=parseInt(t.target.value||"0")||0}}>
            </div>
            <div style="font-size:12px;color:var(--vscode-descriptionForeground);margin-top:8px;">Pattern tokens: &lt;index&gt;, &lt;row&gt;, &lt;col&gt;, &lt;auto_inc&gt;</div>
          </div>
          <div class="dialog-footer">
            <button @click=${()=>this._close()}>Cancel</button>
            <button @click=${()=>this._apply()}>Split</button>
          </div>
        </div>
      </div>`:B}_close(){this.dispatchEvent(new CustomEvent("dialog-close"))}_apply(){this.dispatchEvent(new CustomEvent("split-apply",{detail:{pattern:this._pattern,mode:this._mode,cellW:this._cellW,cellH:this._cellH,rows:this._rows,cols:this._cols,count:this._count,startIndex:this._startIndex}})),this._close()}}Mt.properties={open:{type:Boolean},_pattern:{attribute:!1},_mode:{attribute:!1},_cellW:{attribute:!1},_cellH:{attribute:!1},_rows:{attribute:!1},_cols:{attribute:!1},_count:{attribute:!1},_startIndex:{attribute:!1}},Mt.styles=xt,customElements.define("split-dialog",Mt);class St extends rt{constructor(){super(...arguments),this.open=!1,this.exportFormat="json",this.showGuideline=!0,this.showGrid=!0,this.gridSize=20,this.backgroundColor="#1e1e1e",this.undoMaxSteps=50,this._tab="storage",this._path="",this._keyHandler=t=>{"Escape"===t.key&&this.open&&this._close()}}updated(t){var e;if(t.has("open")&&this.open){const t=null!==(e=this.settingsPath)&&void 0!==e?e:"";this._path=t}}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._keyHandler)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._keyHandler)}_emit(t,e){this.dispatchEvent(new CustomEvent("settings-change",{detail:{key:t,value:e}}))}render(){return this.open?L`
      <div class="dialog-overlay" @click=${()=>this._close()}>
        <div class="dialog" @click=${t=>t.stopPropagation()}>
          <div class="dialog-header">
            <span class="dialog-title">Settings</span>
            <button class="dialog-close" @click=${()=>this._close()}>&times;</button>
          </div>
          <div class="dialog-content">
            <div class="tab-bar">
              <button class="tab-btn ${"storage"===this._tab?"active":""}" @click=${()=>{this._tab="storage",this.requestUpdate()}}>Settings Storage</button>
              <button class="tab-btn ${"grid"===this._tab?"active":""}" @click=${()=>{this._tab="grid",this.requestUpdate()}}>Grid &amp; Guide</button>
              <button class="tab-btn ${"undo"===this._tab?"active":""}" @click=${()=>{this._tab="undo",this.requestUpdate()}}>Undo/Redo</button>
              <button class="tab-btn ${"export"===this._tab?"active":""}" @click=${()=>{this._tab="export",this.requestUpdate()}}>Export Format</button>
            </div>

            ${"storage"===this._tab?L`
              <div style="display:grid;grid-template-columns:160px 1fr;gap:8px;align-items:center;">
                <label>Settings file</label>
                <input .value=${this._path} @input=${t=>{this._path=t.target.value}} placeholder="SpriteEditor.Settings.json">
              </div>
              <div style="display:flex;gap:8px;justify-content:flex-start;margin-top:12px;">
                <button @click=${()=>this.dispatchEvent(new CustomEvent("load-defaults"))}>Load defaults</button>
                <button @click=${()=>this.dispatchEvent(new CustomEvent("save-defaults"))}>Save defaults</button>
                <button @click=${()=>this.dispatchEvent(new CustomEvent("load-file",{detail:this._path}))}>Load file...</button>
                <button @click=${()=>this.dispatchEvent(new CustomEvent("save-file",{detail:this._path}))}>Save file...</button>
              </div>
            `:B}

            ${"grid"===this._tab?L`
              <div style="display:grid;grid-template-columns:160px 1fr;gap:8px;align-items:center;">
                <label>Show guideline</label>
                <div style="display:flex;align-items:center;gap:8px;">
                  <input type="checkbox" .checked=${this.showGuideline} @change=${t=>this._emit("showGuideline",!!t.target.checked)}>
                  <button @click=${()=>this.dispatchEvent(new CustomEvent("clear-guidelines"))}>Clear all guidelines</button>
                </div>

                <label>Show grid</label>
                <div style="display:flex;align-items:center;gap:8px;">
                  <input type="checkbox" .checked=${this.showGrid} @change=${t=>this._emit("showGrid",!!t.target.checked)}>
                  <label style="min-width:unset;">Size</label>
                  <input type="number" min="4" max="256" style="width:80px;" .value=${String(this.gridSize)}
                    @input=${t=>this._emit("gridSize",Math.max(4,Math.min(256,parseInt(t.target.value||"20")||20)))}>
                </div>

                <label>Background color</label>
                <div style="display:flex;align-items:center;gap:8px;">
                  <input type="color" .value=${this.backgroundColor} @input=${t=>this._emit("backgroundColor",t.target.value)}>
                  <input .value=${this.backgroundColor} @input=${t=>{t.target.value&&this._emit("backgroundColor",t.target.value)}}>
                </div>
              </div>
            `:B}

            ${"undo"===this._tab?L`
              <div style="display:grid;grid-template-columns:160px 1fr;gap:8px;align-items:center;">
                <label>Undo max steps</label>
                <input type="number" min="5" max="500" .value=${String(this.undoMaxSteps)}
                  @input=${t=>this._emit("undoMaxSteps",Math.max(5,Math.min(500,parseInt(t.target.value||"50")||50)))}>
              </div>
            `:B}

            ${"export"===this._tab?L`
              <div style="display:grid;grid-template-columns:160px 1fr;gap:8px;align-items:center;">
                <label>Default export format</label>
                <select .value=${this.exportFormat} @change=${t=>this._emit("exportFormat",t.target.value)}>
                  <option value="json">JSON (Pixi/Phaser)</option>
                  <option value="plist">Plist (Cocos2d)</option>
                  <option value="libgdx">LibGDX Atlas</option>
                  <option value="custom">Custom</option>
                </select>
              </div>
            `:B}
          </div>
          <div class="dialog-footer">
            <button @click=${()=>this._close()}>Close</button>
          </div>
        </div>
      </div>`:B}_close(){this.dispatchEvent(new CustomEvent("dialog-close"))}}St.properties={open:{type:Boolean},exportFormat:{type:String},showGuideline:{type:Boolean},showGrid:{type:Boolean},gridSize:{type:Number},backgroundColor:{type:String},undoMaxSteps:{type:Number},_tab:{attribute:!1},_path:{attribute:!1}},St.styles=xt,customElements.define("settings-dialog",St);class Et extends rt{constructor(){super(...arguments),this.open=!1,this._format="png",this._keyHandler=t=>{"Escape"===t.key&&this.open&&this._close()}}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._keyHandler)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._keyHandler)}render(){return this.open?L`
      <div class="dialog-overlay" @click=${()=>this._close()}>
        <div class="dialog" @click=${t=>t.stopPropagation()}>
          <div class="dialog-header">
            <span class="dialog-title">Convert Format</span>
            <button class="dialog-close" @click=${()=>this._close()}>&times;</button>
          </div>
          <div class="dialog-content">
            <div style="display:grid;grid-template-columns:1fr;gap:8px;">
              <label><input type="radio" name="convertFmt" value="png" .checked=${"png"===this._format} @change=${()=>{this._format="png"}}> PNG</label>
              <label><input type="radio" name="convertFmt" value="jpg" .checked=${"jpg"===this._format} @change=${()=>{this._format="jpg"}}> JPG</label>
              <label><input type="radio" name="convertFmt" value="webp" .checked=${"webp"===this._format} @change=${()=>{this._format="webp"}}> WebP</label>
            </div>
          </div>
          <div class="dialog-footer">
            <button @click=${()=>this._close()}>Cancel</button>
            <button @click=${()=>this._apply()}>Convert...</button>
          </div>
        </div>
      </div>`:B}_close(){this.dispatchEvent(new CustomEvent("dialog-close"))}_apply(){this.dispatchEvent(new CustomEvent("convert-apply",{detail:this._format})),this._close()}}Et.properties={open:{type:Boolean},_format:{attribute:!1}},Et.styles=xt,customElements.define("convert-dialog",Et);class Ct extends rt{constructor(){super(...arguments),this.open=!1,this._mode="50",this._customSpec="",this._keyHandler=t=>{"Escape"===t.key&&this.open&&this._close()}}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._keyHandler)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._keyHandler)}render(){return this.open?L`
      <div class="dialog-overlay" @click=${()=>this._close()}>
        <div class="dialog" @click=${t=>t.stopPropagation()}>
          <div class="dialog-header">
            <span class="dialog-title">Smart Resize</span>
            <button class="dialog-close" @click=${()=>this._close()}>&times;</button>
          </div>
          <div class="dialog-content">
            <div style="display:grid;grid-template-columns:1fr;gap:8px;">
              <label><input type="radio" name="resizeMode" value="25" .checked=${"25"===this._mode} @change=${()=>{this._mode="25"}}> 25%</label>
              <label><input type="radio" name="resizeMode" value="50" .checked=${"50"===this._mode} @change=${()=>{this._mode="50"}}> 50%</label>
              <label><input type="radio" name="resizeMode" value="75" .checked=${"75"===this._mode} @change=${()=>{this._mode="75"}}> 75%</label>
              <label><input type="radio" name="resizeMode" value="custom" .checked=${"custom"===this._mode} @change=${()=>{this._mode="custom",this.requestUpdate()}}> Custom</label>
              ${"custom"===this._mode?L`
                <input .value=${this._customSpec} placeholder="800x600 or max:1024" @input=${t=>{this._customSpec=t.target.value}}>
              `:B}
            </div>
          </div>
          <div class="dialog-footer">
            <button @click=${()=>this._close()}>Cancel</button>
            <button @click=${()=>this._apply()}>Resize...</button>
          </div>
        </div>
      </div>`:B}_close(){this.dispatchEvent(new CustomEvent("dialog-close"))}_apply(){this.dispatchEvent(new CustomEvent("resize-apply",{detail:{mode:this._mode,customSpec:this._customSpec}})),this._close()}}Ct.properties={open:{type:Boolean},_mode:{attribute:!1},_customSpec:{attribute:!1}},Ct.styles=xt,customElements.define("resize-dialog",Ct);class Dt extends rt{constructor(){super(...arguments),this.open=!1,this._keyHandler=t=>{"Escape"===t.key&&this.open&&this._close()}}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._keyHandler)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._keyHandler)}render(){return this.open?L`
      <div class="dialog-overlay" @click=${()=>this._close()}>
        <div class="dialog" @click=${t=>t.stopPropagation()}>
          <div class="dialog-header">
            <span class="dialog-title">Image Edit</span>
            <button class="dialog-close" @click=${()=>this._close()}>&times;</button>
          </div>
          <div class="dialog-content">
            <div style="display:grid;grid-template-columns:1fr;gap:8px;">
              <button @click=${()=>{this.dispatchEvent(new CustomEvent("open-image-editor")),this._close()}}>Open Image Editor</button>
              <button @click=${()=>{this.dispatchEvent(new CustomEvent("open-convert-dialog")),this._close()}}>Convert Image...</button>
              <button @click=${()=>{this.dispatchEvent(new CustomEvent("open-resize-dialog")),this._close()}}>Smart Resize...</button>
              <button @click=${()=>{this.dispatchEvent(new CustomEvent("open-chroma-key")),this._close()}}>Chroma Key...</button>
            </div>
          </div>
          <div class="dialog-footer">
            <button @click=${()=>this._close()}>Close</button>
          </div>
        </div>
      </div>`:B}_close(){this.dispatchEvent(new CustomEvent("dialog-close"))}}Dt.properties={open:{type:Boolean}},Dt.styles=xt,customElements.define("edit-dialog",Dt);class Nt extends rt{constructor(){super(...arguments),this.open=!1,this.imageUri="",this.imageName="",this._color="#00ff00",this._threshold=15,this._feather=10,this._despill=50,this._border=0,this._keyHandler=t=>{"Escape"===t.key&&this.open&&this._close()}}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._keyHandler)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._keyHandler)}render(){return this.open?L`
      <div class="dialog-overlay" @click=${()=>this._close()}>
        <div class="dialog" @click=${t=>t.stopPropagation()}>
          <div class="dialog-header">
            <span class="dialog-title">Chroma Key Removal</span>
            <button class="dialog-close" @click=${()=>this._close()}>&times;</button>
          </div>
          <div class="dialog-content">
            <div style="display:grid;grid-template-columns:140px 1fr;gap:10px 12px;align-items:center;">
              <label>Key color:</label>
              <input type="color" .value=${this._color} @input=${t=>{this._color=t.target.value,this.requestUpdate()}}>
              <label>Threshold (${this._threshold}%):</label>
              <input type="range" min="0" max="100" .value=${String(this._threshold)} @input=${t=>{this._threshold=+t.target.value,this.requestUpdate()}}>
              <label>Feather (${this._feather}%):</label>
              <input type="range" min="0" max="100" .value=${String(this._feather)} @input=${t=>{this._feather=+t.target.value,this.requestUpdate()}}>
              <label>Despill (${this._despill}%):</label>
              <input type="range" min="0" max="100" .value=${String(this._despill)} @input=${t=>{this._despill=+t.target.value,this.requestUpdate()}}>
              <label>Border (${this._border}px):</label>
              <input type="range" min="0" max="20" .value=${String(this._border)} @input=${t=>{this._border=+t.target.value,this.requestUpdate()}}>
            </div>
            <div style="font-size:12px;color:var(--vscode-descriptionForeground);margin-top:12px;">Result saved as a new file alongside the original image.</div>
          </div>
          <div class="dialog-footer">
            <button @click=${()=>this._close()}>Cancel</button>
            <button @click=${()=>this._apply()}>Apply &amp; Save</button>
          </div>
        </div>
      </div>`:B}_close(){this.dispatchEvent(new CustomEvent("dialog-close"))}async _apply(){if(!this.imageUri)return;const t=new Image;t.crossOrigin="anonymous",t.src=this.imageUri,await new Promise(e=>{t.onload=e,t.onerror=e});const e=t.naturalWidth,i=t.naturalHeight;if(!e||!i)return;const s=document.createElement("canvas");s.width=e,s.height=i;const a=s.getContext("2d");a.drawImage(t,0,0);const o=a.getImageData(0,0,e,i),n=o.data,r=this._color.replace("#",""),l=parseInt(r.substring(0,2),16),d=parseInt(r.substring(2,4),16),h=parseInt(r.substring(4,6),16),c=Math.sqrt(195075),p=this._threshold/100*c,u=this._feather/100*c,m=this._despill/100;for(let t=0;t<n.length;t+=4){if(0===n[t+3])continue;const e=n[t],i=n[t+1],s=n[t+2],a=Math.sqrt((e-l)**2+(i-d)**2+(s-h)**2);if(a<p?n[t+3]=0:u>0&&a<p+u&&(n[t+3]=Math.round((a-p)/u*n[t+3])),m>0&&d>=l&&d>=h&&i>e&&i>s){const a=i-Math.max(e,s),o=Math.round(a*m);n[t+1]=Math.max(0,i-o),n[t]=Math.min(255,e+Math.round(.3*o)),n[t+2]=Math.min(255,s+Math.round(.3*o))}}if(a.putImageData(o,0,0),this._border>0){const t=a.getImageData(0,0,e,i);this._erodeAlpha(t,e,i,this._border),a.putImageData(t,0,0)}const g=s.toDataURL("image/png"),v=(this.imageName||"image.png").replace(/(\.[^.]+)?$/,"_chroma.png");this.dispatchEvent(new CustomEvent("chroma-save",{detail:{dataUrl:g,resultName:v}})),this._close()}_erodeAlpha(t,e,i,s){const a=new Uint8ClampedArray(t.data),o=new Uint8Array(e*i),n=t.data;for(let t=0;t<e*i;t++)o[t]=a[4*t+3];const r=new Uint8Array(e*i);for(let t=0;t<i;t++)for(let i=0;i<e;i++){let a=255;const n=Math.max(0,i-s),l=Math.min(e-1,i+s);for(let i=n;i<=l;i++)o[t*e+i]<a&&(a=o[t*e+i]);r[t*e+i]=a}for(let t=0;t<i;t++)for(let a=0;a<e;a++){let o=255;const l=Math.max(0,t-s),d=Math.min(i-1,t+s);for(let t=l;t<=d;t++)r[t*e+a]<o&&(o=r[t*e+a]);n[4*(t*e+a)+3]=o}}}Nt.properties={open:{type:Boolean},imageUri:{type:String},imageName:{type:String},_color:{attribute:!1},_threshold:{attribute:!1},_feather:{attribute:!1},_despill:{attribute:!1},_border:{attribute:!1}},Nt.styles=xt,customElements.define("chroma-key-dialog",Nt);class At extends rt{constructor(){super(...arguments),this.open=!1,this.count=0,this._template="<name>_<index>",this._startIndex=0,this._keyHandler=t=>{"Escape"===t.key&&this.open&&this._close()}}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._keyHandler)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._keyHandler)}render(){return this.open?L`
      <div class="dialog-overlay" @click=${()=>this._close()}>
        <div class="dialog" @click=${t=>t.stopPropagation()}>
          <div class="dialog-header">
            <span class="dialog-title">Batch Rename</span>
            <button class="dialog-close" @click=${()=>this._close()}>&times;</button>
          </div>
          <div class="dialog-content">
            <div style="display:grid;grid-template-columns:160px 1fr;gap:8px;align-items:center;">
              <label>Selected frames</label>
              <div>${this.count}</div>

              <label>Name template</label>
              <input .value=${this._template} @input=${t=>{this._template=t.target.value}} placeholder="<name>_<index>">

              <label>Start index</label>
              <input type="number" .value=${String(this._startIndex)} @input=${t=>{this._startIndex=parseInt(t.target.value||"0",10)||0}}>
            </div>
            <div style="margin-top:10px;font-size:12px;color:var(--vscode-descriptionForeground);">
              Tokens: <strong>&lt;name&gt;</strong> original name, <strong>&lt;index&gt;</strong> running number.
            </div>
          </div>
          <div class="dialog-footer">
            <button @click=${()=>this._close()}>Cancel</button>
            <button @click=${()=>this._apply()} ?disabled=${this.count<2}>Apply</button>
          </div>
        </div>
      </div>
    `:B}_close(){this.dispatchEvent(new CustomEvent("dialog-close"))}_apply(){this.dispatchEvent(new CustomEvent("batch-rename-apply",{detail:{template:this._template||"<name>_<index>",startIndex:this._startIndex}})),this._close()}}At.properties={open:{type:Boolean},count:{type:Number},_template:{attribute:!1},_startIndex:{attribute:!1}},At.styles=xt,customElements.define("batch-rename-dialog",At);class Ut extends rt{constructor(){super(),this.vscode=acquireVsCodeApi(),this.spriteData=null,this.selectedName=null,this.selectedFrame=null,this.selectedNames=[],this.scaleDialogOpen=!1,this.metaImageW=0,this.metaImageH=0,this.pngImageW=0,this.pngImageH=0,this.unpackDialogOpen=!1,this.history=[],this.historyIndex=-1,this.rectangleSelectEnabled=!1,this.handMode=!1,this.transformMode=!1,this.guidelineToolMode=!1,this.guidelineAddMode="both",this.exportDialogOpen=!1,this.exportFormat="json",this.helpDialogOpen=!1,this.createMode=!1,this.createPattern="frame_<auto_inc>",this.createAutoInc=0,this.chromaKeyDialogOpen=!1,this.settingsDialogOpen=!1,this.settingsPath="",this.showGuideline=!0,this.showGrid=!0,this.gridSize=20,this.backgroundColor="#1e1e1e",this.undoMaxSteps=50,this.clearGuidelinesNonce=0,this.splitDialogOpen=!1,this.convertDialogOpen=!1,this.resizeDialogOpen=!1,this.editDialogOpen=!1,this.batchRenameDialogOpen=!1,this.outlineSearchText="",this.leftPanelWidth=240,this.rightPanelWidth=340,this.leftPanelCollapsed=!1,this.rightPanelCollapsed=!1,this.resizingSide=null,this.resizeStartX=0,this.resizeStartWidth=0,this.zoomLevel=1,window.addEventListener("message",this.onMessage.bind(this)),window.addEventListener("keydown",t=>{(t.ctrlKey||t.metaKey)&&"s"===t.key&&(t.preventDefault(),this.onSave()),(t.ctrlKey||t.metaKey)&&("="===t.key||"+"===t.key?(t.preventDefault(),this.onZoomIn()):"-"===t.key?(t.preventDefault(),this.onZoomOut()):"0"===t.key&&(t.preventDefault(),this.onZoomReset()))}),window.addEventListener("mousemove",t=>this.onGlobalMouseMove(t)),window.addEventListener("mouseup",()=>this.onGlobalMouseUp()),window.addEventListener("open-chroma-key",()=>{this.chromaKeyDialogOpen=!0,this.requestUpdate()})}onOutlineSearch(t){this.outlineSearchText=t.target.value,this.requestUpdate()}onModeToggle(){this.handMode=!this.handMode,this.handMode&&(this.createMode=!1,this.transformMode=!1,this.guidelineToolMode=!1),this.requestUpdate()}onZoomIn(){this.zoomLevel=Math.min(4,1.25*this.zoomLevel),this.requestUpdate()}onZoomOut(){this.zoomLevel=Math.max(.1,this.zoomLevel/1.25),this.requestUpdate()}onZoomReset(){this.zoomLevel=1,this.requestUpdate()}onZoomChange(t){this.zoomLevel=t.detail,this.requestUpdate()}onZoomFit(){var t;const e=null===(t=this.shadowRoot)||void 0===t?void 0:t.querySelector(".canvas-container"),i=this.pngImageW||this.metaImageW,s=this.pngImageH||this.metaImageH;if(!e||!i||!s)return;const a=(e.clientWidth-20)/i,o=(e.clientHeight-20)/s;this.zoomLevel=Math.max(.1,Math.min(4,Math.min(a,o))),this.requestUpdate()}render(){var t,e,i,s;return L`
      <div id="app">
        <editor-toolbar .multiCount=${this.selectedNames.length} .rectangleSelectEnabled=${this.rectangleSelectEnabled} .handMode=${this.handMode} .transformMode=${this.transformMode} .guidelineToolMode=${this.guidelineToolMode} .guidelineAddMode=${this.guidelineAddMode} .createMode=${this.createMode} @toggle-rect-select=${()=>this.onToggleRectSelect()} @toggle-transform-mode=${()=>this.onToggleTransformMode()} @toggle-guideline-tool=${()=>this.onToggleGuidelineTool()} @set-guideline-add-mode=${t=>{this.guidelineAddMode=t.detail,this.requestUpdate()}} @toggle-create-mode=${()=>this.onToggleCreateMode()} @save=${()=>this.onSave()} @add-frame="${this.onAddFrame}" @delete-frame="${this.onDeleteFrame}" @duplicate-frame="${this.onDuplicateFrame}" @undo="${this.onUndo}" @redo="${this.onRedo}" @align=${t=>this.onAlign(t)} @open-export-dialog=${()=>this.onOpenExportDialog()} @open-unpack-dialog=${()=>this.onOpenUnpackDialog()} @open-split-dialog=${()=>this.onOpenSplitDialog()} @open-convert-dialog=${()=>this.onOpenConvertDialog()} @open-resize-dialog=${()=>this.onOpenResizeDialog()} @open-edit-dialog=${()=>this.onOpenEditDialog()} @open-batch-rename=${()=>{this.batchRenameDialogOpen=!0,this.requestUpdate()}} @open-settings=${()=>this.onOpenSettingsDialog()} @open-help=${()=>{this.helpDialogOpen=!0,this.requestUpdate()}} @scale-to-png=${()=>this.onOpenScaleDialog()} @select-all=${()=>this.onSelectAll()} @deselect-all=${()=>this.onDeselectAll()} @mode-toggle=${()=>this.onModeToggle()} .zoom=${this.zoomLevel} @zoom-in=${()=>this.onZoomIn()} @zoom-out=${()=>this.onZoomOut()} @zoom-reset=${()=>this.onZoomReset()} @zoom-fit=${()=>this.onZoomFit()}></editor-toolbar>
        <div id="editor-container">
          <div class="sidebar left ${this.leftPanelCollapsed?"collapsed":""}" style="flex: 0 0 ${this.leftPanelCollapsed?34:this.leftPanelWidth}px;">
            <div class="sidebar-header">
              ${this.leftPanelCollapsed?B:L`<span class="sidebar-title">File Structure</span>`}
              <button class="sidebar-toggle" title="${this.leftPanelCollapsed?"Show frames panel":"Hide frames panel"}" @click=${()=>this.toggleLeftPanel()}>
                ${this.leftPanelCollapsed?"»":"«"}
              </button>
            </div>
            ${this.leftPanelCollapsed?B:L`
              <div style="padding: 4px 8px; border-bottom: 1px solid var(--vscode-editorWidget-border);">
                <input type="search" placeholder="Search frames..." .value=${this.outlineSearchText} @input=${this.onOutlineSearch} style="width: 100%; box-sizing: border-box;">
              </div>
              <div class="sidebar-content">
                <outline-panel .frames=${(null===(t=this.spriteData)||void 0===t?void 0:t.frames)||{}} .selectedName=${this.selectedName} .selectedNames=${this.selectedNames} .searchText=${this.outlineSearchText} @select-frame=${this.onOutlineSelect} @rename-frame=${this.onOutlineRename} @delete-frame=${t=>this.onDeleteFromOutline(t)} @toggle-lock=${t=>this.onToggleLock(t)} @toggle-visibility=${t=>this.onToggleVisibility(t)}></outline-panel>
              </div>
            `}
          </div>
          <div class="splitter ${this.leftPanelCollapsed?"disabled":""} ${"left"===this.resizingSide?"active":""}" @mousedown=${t=>this.onResizeStart("left",t)}></div>
          
          <div class="canvas-container">
            <sprite-canvas .data=${this.spriteData} .imageUri=${this.imageUri} .selectedName=${this.selectedName} .selectedNames=${this.selectedNames} .rectangleSelectEnabled=${this.rectangleSelectEnabled} .createMode=${this.createMode} .transformMode=${this.transformMode} .guidelineToolMode=${this.guidelineToolMode} .guidelineAddMode=${this.guidelineAddMode} .showGrid=${this.showGrid} .gridSize=${this.gridSize} .backgroundColor=${this.backgroundColor} .showGuideline=${this.showGuideline} .clearGuidelinesNonce=${this.clearGuidelinesNonce} @select-frame=${this.onCanvasSelect} @hover-frame=${t=>{this.handleHover(t.detail)}} @apply-frame=${this.onApplyFrame} @create-frame=${t=>this.onCreateFrame(t)} .zoom=${this.zoomLevel} @zoom-change=${t=>this.onZoomChange(t)}></sprite-canvas>
          </div>
          <div class="splitter ${this.rightPanelCollapsed?"disabled":""} ${"right"===this.resizingSide?"active":""}" @mousedown=${t=>this.onResizeStart("right",t)}></div>
          <div class="sidebar right ${this.rightPanelCollapsed?"collapsed":""}" style="flex: 0 0 ${this.rightPanelCollapsed?34:this.rightPanelWidth}px;">
            <div class="sidebar-header">
              <button class="sidebar-toggle" title="${this.rightPanelCollapsed?"Show inspector panel":"Hide inspector panel"}" @click=${()=>this.toggleRightPanel()}>
                ${this.rightPanelCollapsed?"«":"»"}
              </button>
              ${this.rightPanelCollapsed?B:L`<span class="sidebar-title">Inspector</span>`}
            </div>
            ${this.rightPanelCollapsed?B:L`
              <div class="sidebar-content right-stack">
                <properties-panel .frame=${this.selectedFrame} .frames=${(null===(e=this.spriteData)||void 0===e?void 0:e.frames)||{}} .selectedNames=${this.selectedNames} .imageUri=${this.imageUri} .imageWidth=${this.pngImageW} .imageHeight=${this.pngImageH} .createMode=${this.createMode} .createPattern=${this.createPattern} @apply-frame=${this.onApplyFrame} @update-create-pattern=${t=>{this.createPattern=t.detail,this.requestUpdate()}}></properties-panel>
              </div>
            `}
          </div>
        </div>
        <export-dialog .open=${this.exportDialogOpen} .format=${this.exportFormat}
          @dialog-close=${()=>{this.exportDialogOpen=!1,this.requestUpdate()}}
          @export-save=${t=>{this.exportFormat=t.detail,this.vscode.postMessage({type:"export",format:t.detail}),this.exportDialogOpen=!1,this.requestUpdate()}}
        ></export-dialog>
        <scale-dialog .open=${this.scaleDialogOpen} .metaW=${this.metaImageW} .metaH=${this.metaImageH} .pngW=${this.pngImageW} .pngH=${this.pngImageH}
          @dialog-close=${()=>{this.scaleDialogOpen=!1,this.requestUpdate()}}
          @scale-apply=${t=>this.onScaleApply(t.detail)}
        ></scale-dialog>
        <help-dialog .open=${this.helpDialogOpen}
          @dialog-close=${()=>{this.helpDialogOpen=!1,this.requestUpdate()}}
        ></help-dialog>
        <unpack-dialog .open=${this.unpackDialogOpen} .folderUri=${this.unpackFolder||""}
          @dialog-close=${()=>{this.unpackDialogOpen=!1,this.requestUpdate()}}
          @pick-folder=${()=>this.vscode.postMessage({type:"pickFolder"})}
          @unpack-confirm=${t=>this.onUnpackConfirm(t.detail)}
        ></unpack-dialog>
        <split-dialog .open=${this.splitDialogOpen}
          @dialog-close=${()=>{this.splitDialogOpen=!1,this.requestUpdate()}}
          @split-apply=${t=>this.onSplitApply(t.detail)}
        ></split-dialog>
        <settings-dialog .open=${this.settingsDialogOpen}
          .exportFormat=${this.exportFormat}
          .showGuideline=${this.showGuideline} .showGrid=${this.showGrid}
          .gridSize=${this.gridSize} .backgroundColor=${this.backgroundColor} .undoMaxSteps=${this.undoMaxSteps}
          @dialog-close=${()=>{this.settingsDialogOpen=!1,this.requestUpdate()}}
          @settings-change=${t=>{const{key:e,value:i}=t.detail;this[e]=i,this.requestUpdate()}}
          @load-defaults=${()=>this.onSettingsLoadDefaults()}
          @save-defaults=${()=>this.onSettingsSaveDefaults()}
          @load-file=${t=>{t.detail&&(this.settingsPath=t.detail),this.vscode.postMessage({type:"loadSettings",path:this.settingsPath})}}
          @save-file=${t=>{t.detail&&(this.settingsPath=t.detail),this.vscode.postMessage({type:"saveSettings",path:this.settingsPath,data:this.currentSettings()})}}
          @clear-guidelines=${()=>this.onClearAllGuidelines()}
        ></settings-dialog>
        <convert-dialog .open=${this.convertDialogOpen}
          @dialog-close=${()=>{this.convertDialogOpen=!1,this.requestUpdate()}}
          @convert-apply=${t=>{var e,i;this.vscode.postMessage({type:"convertImage",format:t.detail,uri:this.imageUri,name:(null===(i=null===(e=this.spriteData)||void 0===e?void 0:e.meta)||void 0===i?void 0:i.image)||""}),this.convertDialogOpen=!1,this.requestUpdate()}}
        ></convert-dialog>
        <resize-dialog .open=${this.resizeDialogOpen}
          @dialog-close=${()=>{this.resizeDialogOpen=!1,this.requestUpdate()}}
          @resize-apply=${t=>this.onResizeApply(t.detail)}
        ></resize-dialog>
        <edit-dialog .open=${this.editDialogOpen}
          @dialog-close=${()=>{this.editDialogOpen=!1,this.requestUpdate()}}
          @open-image-editor=${()=>{var t,e;window.dispatchEvent(new CustomEvent("open-image-editor",{detail:{uri:this.imageUri,name:(null===(e=null===(t=this.spriteData)||void 0===t?void 0:t.meta)||void 0===e?void 0:e.image)||""}})),this.editDialogOpen=!1,this.requestUpdate()}}
          @open-convert-dialog=${()=>{this.editDialogOpen=!1,this.convertDialogOpen=!0,this.requestUpdate()}}
          @open-resize-dialog=${()=>{this.editDialogOpen=!1,this.resizeDialogOpen=!0,this.requestUpdate()}}
          @open-chroma-key=${()=>{this.editDialogOpen=!1,this.chromaKeyDialogOpen=!0,this.requestUpdate()}}
        ></edit-dialog>
        <batch-rename-dialog .open=${this.batchRenameDialogOpen} .count=${this.selectedNames.length}
          @dialog-close=${()=>{this.batchRenameDialogOpen=!1,this.requestUpdate()}}
          @batch-rename-apply=${t=>this.onBatchRenameApply(t.detail)}
        ></batch-rename-dialog>
        <image-editor></image-editor>
      </div>
      <chroma-key-dialog .open=${this.chromaKeyDialogOpen}
        .imageUri=${this.imageUri||""} .imageName=${(null===(s=null===(i=this.spriteData)||void 0===i?void 0:i.meta)||void 0===s?void 0:s.image)||""}
        @dialog-close=${()=>{this.chromaKeyDialogOpen=!1,this.requestUpdate()}}
        @chroma-save=${t=>{this.vscode.postMessage({type:"saveEditedImage",dataUrl:t.detail.dataUrl,name:t.detail.resultName}),this.chromaKeyDialogOpen=!1,this.requestUpdate()}}
      ></chroma-key-dialog>
    `}onToggleRectSelect(){this.rectangleSelectEnabled=!this.rectangleSelectEnabled,this.rectangleSelectEnabled&&(this.createMode=!1,this.transformMode=!1,this.guidelineToolMode=!1),this.requestUpdate()}onToggleTransformMode(){this.transformMode=!this.transformMode,this.transformMode&&(this.rectangleSelectEnabled=!1,this.createMode=!1,this.handMode=!1,this.guidelineToolMode=!1),this.requestUpdate()}onToggleGuidelineTool(){this.guidelineToolMode=!this.guidelineToolMode,this.guidelineToolMode&&(this.rectangleSelectEnabled=!1,this.createMode=!1,this.handMode=!1,this.transformMode=!1),this.requestUpdate()}toggleLeftPanel(){this.leftPanelCollapsed=!this.leftPanelCollapsed,this.requestUpdate()}toggleRightPanel(){this.rightPanelCollapsed=!this.rightPanelCollapsed,this.requestUpdate()}onResizeStart(t,e){"left"===t&&this.leftPanelCollapsed||"right"===t&&this.rightPanelCollapsed||(e.preventDefault(),this.resizingSide=t,this.resizeStartX=e.clientX,this.resizeStartWidth="left"===t?this.leftPanelWidth:this.rightPanelWidth)}onGlobalMouseMove(t){if(!this.resizingSide)return;const e=t.clientX-this.resizeStartX;"left"===this.resizingSide?this.leftPanelWidth=Math.max(160,Math.min(520,this.resizeStartWidth+e)):this.rightPanelWidth=Math.max(260,Math.min(560,this.resizeStartWidth-e)),this.requestUpdate()}onGlobalMouseUp(){this.resizingSide&&(this.resizingSide=null,this.requestUpdate())}onToggleCreateMode(){this.createMode=!this.createMode,this.createMode&&(this.rectangleSelectEnabled=!1,this.handMode=!1,this.transformMode=!1,this.guidelineToolMode=!1),this.requestUpdate()}onCreateFrame(t){const{x:e,y:i,w:s,h:a}=t.detail;if(!this.spriteData)return;this.spriteData.frames||(this.spriteData.frames={});const o=this._generateFrameName();this.pushHistory(),this.spriteData.frames[o]={frame:{x:e,y:i,w:s,h:a}},this.selectedName=o,this.selectedNames=[o],this.selectedFrame=this.makeSelectedFrame(o),this.vscode.postMessage({type:"updateDocument",data:this.spriteData}),this.requestUpdate()}_generateFrameName(){var t,e;const i=this.createPattern||"frame_<auto_inc>";let s=i.replace("<auto_inc>",String(this.createAutoInc));for(;null===(e=null===(t=this.spriteData)||void 0===t?void 0:t.frames)||void 0===e?void 0:e[s];)this.createAutoInc++,s=i.replace("<auto_inc>",String(this.createAutoInc));return this.createAutoInc++,s}onMessage(t){var e,i,s,a,o,n,r;const l=t.data;if("update"!==l.type)return"folderPicked"===l.type?(this.unpackFolder=l.folderUri,void this.requestUpdate()):"settingsLoaded"===l.type?(l.path&&(this.settingsPath=l.path),this.applySettings(l.data||{}),void this.requestUpdate()):"settingsSaved"===l.type?(l.path&&(this.settingsPath=l.path),void this.requestUpdate()):void 0;if(this.spriteData=l.data,this.imageUri=l.imageUri,this.metaImageW=(null===(s=null===(i=null===(e=this.spriteData)||void 0===e?void 0:e.meta)||void 0===i?void 0:i.size)||void 0===s?void 0:s.w)||0,this.metaImageH=(null===(n=null===(o=null===(a=this.spriteData)||void 0===a?void 0:a.meta)||void 0===o?void 0:o.size)||void 0===n?void 0:n.h)||0,"number"==typeof l.imageWidth&&l.imageWidth>0&&(this.pngImageW=l.imageWidth,this.pngImageH=l.imageHeight,!(null===(r=this.spriteData)||void 0===r?void 0:r.meta)||this.spriteData.meta.size&&this.spriteData.meta.size.w===l.imageWidth&&this.spriteData.meta.size.h===l.imageHeight||(this.spriteData.meta.size={w:l.imageWidth,h:l.imageHeight},this.metaImageW=l.imageWidth,this.metaImageH=l.imageHeight,this.vscode.postMessage({type:"updateDocument",data:this.spriteData}))),0===this.history.length){const t=JSON.stringify(this.spriteData);this.history=[t],this.historyIndex=0}this.requestUpdate()}onSave(){this.spriteData&&this.vscode.postMessage({type:"updateDocument",data:this.spriteData})}onAddFrame(){this.vscode.postMessage({type:"addFrame"})}onExport(t){this.vscode.postMessage({type:"export",format:t.detail})}onOutlineSelect(t){var e,i,s;const a=t.detail;let o,n=!1,r=!1;"string"==typeof a?o=a:(o=a.name,n=!!a.ctrl,r=!!a.shift),(null===(s=null===(i=null===(e=this.spriteData)||void 0===e?void 0:e.frames)||void 0===i?void 0:i[o])||void 0===s?void 0:s.locked)||this.applySelectionFromEvent(o,{ctrl:n,shift:r})}handleHover(t){var e;const i=null===(e=this.shadowRoot)||void 0===e?void 0:e.querySelector("outline-panel");i&&(i.hoveredName=t)}async onDeleteFrame(){this.selectedName&&this.vscode.postMessage({type:"deleteFrameRequest",name:this.selectedName})}async onDuplicateFrame(t){if(!this.selectedName||!this.spriteData||!this.spriteData.frames)return;let e=`${this.selectedName}_copy`,i=1;for(;this.spriteData.frames[e];)e=`${this.selectedName}_copy${i++}`;const s=this.spriteData.frames[this.selectedName].frame,a=null==t?void 0:t.detail,o=(null==a?void 0:a.mode)||"inplace",n=null==a?void 0:a.direction,r=Math.max(0,Number((null==a?void 0:a.margin)||0)),l={...s};"direction"===o&&n&&("left"===n?l.x=s.x-s.w-r:"right"===n?l.x=s.x+s.w+r:"up"===n?l.y=s.y-s.h-r:"down"===n&&(l.y=s.y+s.h+r)),this.pushHistory(),this.spriteData.frames[e]={frame:l},this.selectedName=e,this.selectedFrame=this.makeSelectedFrame(e),this.vscode.postMessage({type:"updateDocument",data:this.spriteData}),this.requestUpdate()}onUndo(){this.historyIndex>0&&(this.historyIndex--,this.spriteData=JSON.parse(this.history[this.historyIndex]),this.selectedName=null,this.selectedFrame=null,this.vscode.postMessage({type:"updateDocument",data:this.spriteData}),this.requestUpdate())}onRedo(){this.historyIndex<this.history.length-1&&(this.historyIndex++,this.spriteData=JSON.parse(this.history[this.historyIndex]),this.selectedName=null,this.selectedFrame=null,this.vscode.postMessage({type:"updateDocument",data:this.spriteData}),this.requestUpdate())}onCanvasSelect(t){if(this.transformMode)return;const e=t.detail;if(e&&Array.isArray(e.names))return this.selectedNames=e.names,this.selectedName=this.selectedNames.length?this.selectedNames[this.selectedNames.length-1]:null,this.selectedFrame=this.makeSelectedFrame(this.selectedName||void 0),void this.requestUpdate();this.applySelectionFromEvent(e.name,{ctrl:!!e.ctrl,shift:!!e.shift})}onSelectAll(){var t;!this.transformMode&&(null===(t=this.spriteData)||void 0===t?void 0:t.frames)&&(this.selectedNames=Object.keys(this.spriteData.frames).filter(t=>!this.spriteData.frames[t].locked&&!this.spriteData.frames[t].hidden),this.selectedName=this.selectedNames.length?this.selectedNames[this.selectedNames.length-1]:null,this.selectedFrame=this.makeSelectedFrame(this.selectedName||void 0),this.requestUpdate())}onDeselectAll(){this.transformMode||(this.selectedNames=[],this.selectedName=null,this.selectedFrame=null,this.requestUpdate())}applySelectionFromEvent(t,e){var i,s;if(this.transformMode)return;const a=Object.keys((null===(i=this.spriteData)||void 0===i?void 0:i.frames)||{}).filter(t=>{var e,i,s;return!(null===(s=null===(i=null===(e=this.spriteData)||void 0===e?void 0:e.frames)||void 0===i?void 0:i[t])||void 0===s?void 0:s.locked)});if(e.shift&&this.selectedNames.length){const e=this.selectedNames[this.selectedNames.length-1],i=a.indexOf(e),s=a.indexOf(t);if(i>=0&&s>=0){const[t,e]=i<s?[i,s]:[s,i];this.selectedNames=a.slice(t,e+1)}else this.selectedNames=[t]}else if(e.ctrl){const e=this.selectedNames.indexOf(t);e>=0?this.selectedNames.splice(e,1):(null===(s=this.spriteData.frames[t])||void 0===s?void 0:s.locked)||this.selectedNames.push(t)}else this.selectedNames=[t];this.selectedName=this.selectedNames.length?this.selectedNames[this.selectedNames.length-1]:null,this.selectedFrame=this.makeSelectedFrame(this.selectedName||void 0),this.requestUpdate()}onDeleteFromOutline(t){const e=t.detail;e&&(this.selectedName=e,this.selectedFrame=this.makeSelectedFrame(e),this.vscode.postMessage({type:"deleteFrameRequest",name:e}))}onToggleLock(t){var e;const i=t.detail;if(i&&(null===(e=this.spriteData)||void 0===e?void 0:e.frames)){if(this.spriteData.frames[i].locked=!this.spriteData.frames[i].locked,this.spriteData.frames[i].locked){const t=this.selectedNames.indexOf(i);t>=0&&this.selectedNames.splice(t,1),this.selectedName===i&&(this.selectedName=this.selectedNames[this.selectedNames.length-1]||null,this.selectedFrame=this.makeSelectedFrame(this.selectedName))}this.requestUpdate()}}onToggleVisibility(t){var e;const i=t.detail;if(i&&(null===(e=this.spriteData)||void 0===e?void 0:e.frames)){if(this.spriteData.frames[i].hidden=!this.spriteData.frames[i].hidden,this.spriteData.frames[i].hidden){const t=this.selectedNames.indexOf(i);t>=0&&this.selectedNames.splice(t,1),this.selectedName===i&&(this.selectedName=this.selectedNames[this.selectedNames.length-1]||null,this.selectedFrame=this.makeSelectedFrame(this.selectedName))}this.requestUpdate()}}makeSelectedFrame(t){var e;if(!t||!(null===(e=this.spriteData)||void 0===e?void 0:e.frames))return null;const i=this.spriteData.frames[t];return i?{name:t,frame:i.frame}:null}onApplyFrame(t){var e,i;const s=t.detail,a=s.oldName||(null===(e=this.selectedFrame)||void 0===e?void 0:e.name)||null,o=s.name;if(null===(i=this.spriteData)||void 0===i?void 0:i.frames){if(this.pushHistory(),a&&a!==o){const t=this.spriteData.frames[a];delete this.spriteData.frames[a],this.spriteData.frames[o]=t}this.spriteData.frames[o]&&(this.spriteData.frames[o].frame=s.frame),this.selectedName=o,this.selectedFrame=this.makeSelectedFrame(this.selectedName),this.vscode.postMessage({type:"applyEditRequest",payload:s}),this.requestUpdate()}}onOutlineRename(t){var e,i;const s=t.detail;if(!(null==s?void 0:s.oldName)||!(null==s?void 0:s.newName)||!(null===(i=null===(e=this.spriteData)||void 0===e?void 0:e.frames)||void 0===i?void 0:i[s.oldName]))return;const a=s.oldName;let o=s.newName.trim();if(!o)return;o!==a&&this.spriteData.frames[o]&&(o=this.uniqueFrameName(o)),this.pushHistory();const n=this.spriteData.frames[a];delete this.spriteData.frames[a],this.spriteData.frames[o]=n,this.selectedNames=this.selectedNames.map(t=>t===a?o:t),this.selectedName=o,this.selectedFrame=this.makeSelectedFrame(o),this.vscode.postMessage({type:"updateDocument",data:this.spriteData}),this.requestUpdate()}onBatchRenameApply(t){var e;if(!(null===(e=this.spriteData)||void 0===e?void 0:e.frames)||this.selectedNames.length<2)return;const i=((null==t?void 0:t.template)||"<name>_<index>").trim()||"<name>_<index>",s=Number((null==t?void 0:t.startIndex)||0),a=this.selectedNames.filter(t=>!!this.spriteData.frames[t]);if(!a.length)return;const o=new Set(a),n=new Set(Object.keys(this.spriteData.frames).filter(t=>!o.has(t))),r=[],l=[];for(let t=0;t<a.length;t++){const e=a[t],o=this.spriteData.frames[e];let d=i.replace(/<name>/g,e).replace(/<index>/g,String(s+t)).trim();for(d||(d=e);n.has(d);)d=this.uniqueFrameName(d,n);n.add(d),r.push(d),l.push({oldName:e,newName:d,entry:o})}this.pushHistory();const d={};for(const[t,e]of Object.entries(this.spriteData.frames))o.has(t)||(d[t]=e);for(const t of l)d[t.newName]=t.entry;this.spriteData.frames=d,this.selectedNames=r,this.selectedName=r.length?r[r.length-1]:null,this.selectedFrame=this.makeSelectedFrame(this.selectedName||void 0),this.batchRenameDialogOpen=!1,this.vscode.postMessage({type:"updateDocument",data:this.spriteData}),this.requestUpdate()}pushHistory(){try{const t=JSON.stringify(this.spriteData||{});this.historyIndex<this.history.length-1&&(this.history=this.history.slice(0,this.historyIndex+1)),this.history.push(t),this.historyIndex=this.history.length-1,this.history.length>this.undoMaxSteps&&this.history.shift()}catch{}}onOpenExportDialog(){this.exportDialogOpen=!0,this.requestUpdate()}onOpenSplitDialog(){this.splitDialogOpen=!0,this.requestUpdate()}onOpenConvertDialog(){this.convertDialogOpen=!0,this.requestUpdate()}onOpenResizeDialog(){this.resizeDialogOpen=!0,this.requestUpdate()}onOpenEditDialog(){this.editDialogOpen=!0,this.requestUpdate()}onOpenSettingsDialog(){this.settingsDialogOpen=!0,this.requestUpdate()}onSplitApply(t){if(!this.spriteData)return;this.spriteData.frames||(this.spriteData.frames={});const e=this.pngImageW||this.metaImageW,i=this.pngImageH||this.metaImageH;if(!e||!i)return void alert("Image dimensions are not available for split.");const{pattern:s,mode:a,count:o,startIndex:n}=t;let r,l,d,h;"cell"===a?(d=Math.max(1,t.cellW),h=Math.max(1,t.cellH),r=Math.max(1,Math.floor(e/d)),l=Math.max(1,Math.floor(i/h))):(r=Math.max(1,t.cols),l=Math.max(1,t.rows),d=Math.max(1,Math.floor(e/r)),h=Math.max(1,Math.floor(i/l)));const c=o>0?o:l*r;let p=0;this.pushHistory();t:for(let t=0;t<l;t++)for(let a=0;a<r;a++){if(p>=c)break t;const o=a*d,r=t*h,l=Math.min(d,e-o),u=Math.min(h,i-r);if(l<=0||u<=0)continue;const m=this.uniqueFrameName(this._renderSplitName(s,n+p,t,a));this.spriteData.frames[m]={frame:{x:o,y:r,w:l,h:u}},p++}p>0&&this.vscode.postMessage({type:"updateDocument",data:this.spriteData}),this.splitDialogOpen=!1,this.requestUpdate()}_renderSplitName(t,e,i,s){return(t||"frame_<index>").replace(/<index>/g,String(e)).replace(/<auto_inc>/g,String(e)).replace(/<row>/g,String(i)).replace(/<col>/g,String(s))}onResizeApply(t){if("custom"===t.mode){const e=t.customSpec.trim();e&&this.vscode.postMessage({type:"smartResizeCustom",spec:e})}else{const e="25"===t.mode?.25:"50"===t.mode?.5:.75;this.vscode.postMessage({type:"smartResize",factor:e})}this.resizeDialogOpen=!1,this.requestUpdate()}uniqueFrameName(t,e){var i,s;if(!e&&!(null===(s=null===(i=this.spriteData)||void 0===i?void 0:i.frames)||void 0===s?void 0:s[t]))return t;if(e&&!e.has(t))return t;let a=1;for(;e&&e.has(`${t}_${a}`)||!e&&this.spriteData.frames[`${t}_${a}`];)a++;return`${t}_${a}`}onSettingsLoadDefaults(){try{const t=localStorage.getItem("SpriteEditor.Settings.defaults");t&&this.applySettings(JSON.parse(t))}catch{}this.requestUpdate()}onSettingsSaveDefaults(){localStorage.setItem("SpriteEditor.Settings.defaults",JSON.stringify(this.currentSettings())),this.requestUpdate()}currentSettings(){return{showGuideline:this.showGuideline,showGrid:this.showGrid,gridSize:this.gridSize,backgroundColor:this.backgroundColor,undoMaxSteps:this.undoMaxSteps,exportFormat:this.exportFormat}}applySettings(t){"boolean"==typeof(null==t?void 0:t.showGuideline)&&(this.showGuideline=t.showGuideline),"boolean"==typeof(null==t?void 0:t.showGrid)&&(this.showGrid=t.showGrid),"number"==typeof(null==t?void 0:t.gridSize)&&(this.gridSize=Math.max(4,Math.min(256,Math.round(t.gridSize)))),"string"==typeof(null==t?void 0:t.backgroundColor)&&t.backgroundColor.trim()&&(this.backgroundColor=t.backgroundColor),"number"==typeof(null==t?void 0:t.undoMaxSteps)&&(this.undoMaxSteps=Math.max(5,Math.min(500,Math.round(t.undoMaxSteps)))),"string"==typeof(null==t?void 0:t.exportFormat)&&t.exportFormat.trim()&&(this.exportFormat=t.exportFormat)}onClearAllGuidelines(){this.clearGuidelinesNonce++,this.requestUpdate()}onAlign(t){var e,i,s;const a=t.detail;if(!(null===(e=this.spriteData)||void 0===e?void 0:e.frames)||this.selectedNames.length<2)return;this.pushHistory();let o=1/0,n=-1/0,r=1/0,l=-1/0;for(const t of this.selectedNames){const e=null===(i=this.spriteData.frames[t])||void 0===i?void 0:i.frame;e&&(o=Math.min(o,e.x),n=Math.max(n,e.x+e.w),r=Math.min(r,e.y),l=Math.max(l,e.y+e.h))}const d=(o+n)/2,h=(r+l)/2;for(const t of this.selectedNames){const e=null===(s=this.spriteData.frames[t])||void 0===s?void 0:s.frame;if(e)switch(a){case"left":e.x=o;break;case"center":e.x=d-e.w/2;break;case"right":e.x=n-e.w;break;case"top":e.y=r;break;case"middle":e.y=h-e.h/2;break;case"bottom":e.y=l-e.h}}this.vscode.postMessage({type:"updateDocument",data:this.spriteData}),this.requestUpdate()}onOpenUnpackDialog(){this.unpackDialogOpen=!0,this.requestUpdate()}async onUnpackConfirm(t){var e;if(!(null===(e=this.spriteData)||void 0===e?void 0:e.frames)||!this.imageUri)return this.unpackDialogOpen=!1,void this.requestUpdate();const i=new Image;i.crossOrigin="anonymous",i.src=this.imageUri,await new Promise(t=>{i.onload=t,i.onerror=t});const s=[],a=document.createElement("canvas"),o=a.getContext("2d");for(const[t,e]of Object.entries(this.spriteData.frames)){const n=e.frame;a.width=Math.max(1,n.w),a.height=Math.max(1,n.h),o.clearRect(0,0,a.width,a.height),o.drawImage(i,n.x,n.y,n.w,n.h,0,0,n.w,n.h),s.push({name:t,dataUrl:a.toDataURL("image/png")})}this.vscode.postMessage({type:"unpackFrames",files:s,folderUri:t.folderUri,pattern:t.pattern}),this.unpackDialogOpen=!1,this.requestUpdate()}onOpenScaleDialog(){var t,e,i,s,a,o;if(this.metaImageW=(null===(i=null===(e=null===(t=this.spriteData)||void 0===t?void 0:t.meta)||void 0===e?void 0:e.size)||void 0===i?void 0:i.w)||0,this.metaImageH=(null===(o=null===(a=null===(s=this.spriteData)||void 0===s?void 0:s.meta)||void 0===a?void 0:a.size)||void 0===o?void 0:o.h)||0,this.imageUri){const t=new Image;t.onload=()=>{this.pngImageW=t.naturalWidth||this.pngImageW,this.pngImageH=t.naturalHeight||this.pngImageH,this.requestUpdate()},t.src=this.imageUri}this.scaleDialogOpen=!0,this.requestUpdate()}onScaleApply(t){var e;const{newWidth:i,newHeight:s}=t;if(!(null===(e=this.spriteData)||void 0===e?void 0:e.frames))return void alert("No sprite data available to scale.");const a=this.metaImageW||this.pngImageW||0,o=this.metaImageH||this.pngImageH||0;if(!a||!o)return void alert("Source (atlas meta) dimensions are not available.");this.pushHistory();const n=i/a,r=s/o;for(const t in this.spriteData.frames){const e=this.spriteData.frames[t].frame;e.x=Math.round(e.x*n),e.y=Math.round(e.y*r),e.w=Math.round(e.w*n),e.h=Math.round(e.h*r)}this.vscode.postMessage({type:"updateDocument",data:this.spriteData}),this.vscode.postMessage({type:"scaleFrames",newWidth:i,newHeight:s,scaleX:n,scaleY:r}),this.scaleDialogOpen=!1,this.requestUpdate()}}Ut.styles=o`
    :host { display:block; height:100%; box-sizing:border-box; }
    #app { height:100%; display:flex; flex-direction:column; min-height:0; }
    editor-toolbar {
      flex: 0 0 auto;
      position: sticky;
      top: 0;
      z-index: 40;
      background: var(--vscode-toolbar-background, var(--vscode-editor-background));
    }
    /* Editor container fills remaining space (no document scrollbar) */
    #editor-container { flex:1 1 auto; display:flex; min-height:0; }
    .sidebar {
      display: flex;
      flex-direction: column;
      min-height: 0;
      background: color-mix(in srgb, var(--vscode-sideBar-background, var(--vscode-editor-background)) 88%, white 12%);
      overflow: hidden;
    }
    .sidebar.left {
      border-right: 1px solid var(--vscode-editorGroup-border);
      box-shadow: inset -1px 0 0 rgba(0,0,0,0.03);
    }
    .sidebar.right {
      border-left: 1px solid var(--vscode-editorGroup-border);
      box-shadow: inset 1px 0 0 rgba(0,0,0,0.03);
    }
    .sidebar.collapsed {
      flex: 0 0 34px !important;
      width: 34px !important;
    }
    .sidebar-header {
      flex: 0 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 8px 6px;
      border-bottom: 1px solid var(--vscode-editorWidget-border);
      background: color-mix(in srgb, var(--vscode-sideBar-background, var(--vscode-editor-background)) 92%, black 8%);
    }
    .sidebar.collapsed .sidebar-header {
      padding: 8px 4px;
      justify-content: center;
    }
    .sidebar-title {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--vscode-descriptionForeground);
      white-space: nowrap;
    }
    .sidebar-toggle {
      width: 24px;
      height: 24px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 1px solid transparent;
      border-radius: 6px;
      background: transparent;
      color: var(--vscode-foreground);
      cursor: pointer;
      padding: 0;
    }
    .sidebar-toggle:hover {
      background: rgba(127,127,127,0.14);
      border-color: var(--vscode-editorWidget-border);
    }
    .sidebar-content {
      flex: 1 1 auto;
      min-height: 0;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }
    .right-stack {
      flex: 1 1 auto;
      min-height: 0;
      overflow: auto;
      display: flex;
      flex-direction: column;
    }
    .splitter {
      flex: 0 0 6px;
      cursor: col-resize;
      position: relative;
      background: transparent;
    }
    .splitter::before {
      content: '';
      position: absolute;
      inset: 0 2px;
      background: transparent;
      transition: background 120ms ease;
    }
    .splitter:hover::before,
    .splitter.active::before {
      background: rgba(0,122,204,0.28);
    }
    .splitter.disabled {
      cursor: default;
      pointer-events: none;
    }
    .canvas-container { flex:1 1 auto; min-width:0; min-height:0; overflow:auto; }
    sprite-canvas { display:block; width:100%; height:auto; }
    outline-panel,
    properties-panel { width: 100%; }
  `,customElements.define("sprite-editor-app",Ut);const It=document.createElement("sprite-editor-app");document.body.appendChild(It)})();