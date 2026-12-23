/* Nok site: ONE script for every page (loaded with defer). */

/* ===== carousel library (Embla) ===== */
!function(n,t){"object"==typeof exports&&"undefined"!=typeof module?module.exports=t():"function"==typeof define&&define.amd?define(t):(n="undefined"!=typeof globalThis?globalThis:n||self).EmblaCarousel=t()}(this,(function(){"use strict";function n(n){return"number"==typeof n}function t(n){return"string"==typeof n}function e(n){return"boolean"==typeof n}function r(n){return"[object Object]"===Object.prototype.toString.call(n)}function o(n){return Math.abs(n)}function i(n){return Math.sign(n)}function c(n,t){return o(n-t)}function u(n){return f(n).map(Number)}function s(n){return n[a(n)]}function a(n){return Math.max(0,n.length-1)}function d(n,t){return t===a(n)}function l(n,t=0){return Array.from(Array(n),((n,e)=>t+e))}function f(n){return Object.keys(n)}function p(n,t){return[n,t].reduce(((n,t)=>(f(t).forEach((e=>{const o=n[e],i=t[e],c=r(o)&&r(i);n[e]=c?p(o,i):i})),n)),{})}function m(n,t){return void 0!==t.MouseEvent&&n instanceof t.MouseEvent}function g(){let n=[];const t={add:function(e,r,o,i={passive:!0}){let c;if("addEventListener"in e)e.addEventListener(r,o,i),c=()=>e.removeEventListener(r,o,i);else{const n=e;n.addListener(o),c=()=>n.removeListener(o)}return n.push(c),t},clear:function(){n=n.filter((n=>n()))}};return t}function h(n,t,e,r){const o=g(),i=1e3/60;let c=null,u=0,s=0;function a(n){if(!s)return;c||(c=n);const o=n-c;for(c=n,u+=o;u>=i;)e(i),u-=i;r(u/i),s&&t.requestAnimationFrame(a)}function d(){t.cancelAnimationFrame(s),c=null,u=0,s=0}return{init:function(){o.add(n,"visibilitychange",(()=>{n.hidden&&(c=null,u=0)}))},destroy:function(){d(),o.clear()},start:function(){s||(s=t.requestAnimationFrame(a))},stop:d,update:()=>e(i),render:r}}function x(n=0,t=0){const e=o(n-t);function r(t){return t<n}function i(n){return n>t}function c(n){return r(n)||i(n)}return{length:e,max:t,min:n,constrain:function(e){return c(e)?r(e)?n:t:e},reachedAny:c,reachedMax:i,reachedMin:r,removeOffset:function(n){return e?n-e*Math.ceil((n-t)/e):n}}}function y(n,t,e){const{constrain:r}=x(0,n),i=n+1;let c=u(t);function u(n){return e?o((i+n)%i):r(n)}function s(){return c}function a(){return y(n,s(),e)}const d={get:s,set:function(n){return c=u(n),d},add:function(n){return a().set(s()+n)},clone:a};return d}function v(n,t,r,u,s,a,d,l,f,p,h,y,v,b,S,w,E,L,D){const{cross:I,direction:A}=n,F=["INPUT","SELECT","TEXTAREA"],M={passive:!1},T=g(),O=g(),P=x(50,225).constrain(b.measure(20)),z={mouse:300,touch:400},H={mouse:500,touch:600},k=S?43:25;let V=!1,B=0,C=0,N=!1,R=!1,j=!1,G=!1;function q(n){if(!m(n,u)&&n.touches.length>=2)return U(n);const t=a.readPoint(n),e=a.readPoint(n,I),r=c(t,B),o=c(e,C);if(!R&&!G){if(!n.cancelable)return U(n);if(R=r>o,!R)return U(n)}const i=a.pointerMove(n);r>w&&(j=!0),p.useFriction(.3).useDuration(.75),l.start(),s.add(A(i)),n.preventDefault()}function U(n){const t=h.byDistance(0,!1).index!==y.get(),e=a.pointerUp(n)*(S?H:z)[G?"mouse":"touch"],r=function(n,t){const e=y.add(-1*i(n)),r=h.byDistance(n,!S).distance;return S||o(n)<P?r:E&&t?.5*r:h.byIndex(e.get(),0).distance}(A(e),t),u=function(n,t){if(0===n||0===t)return 0;if(o(n)<=o(t))return 0;const e=c(o(n),o(t));return o(e/n)}(e,r),s=k-10*u,d=L+u/50;R=!1,N=!1,O.clear(),p.useDuration(s).useFriction(d),f.distance(r,!S),G=!1,v.emit("pointerUp")}function W(n){j&&(n.stopPropagation(),n.preventDefault(),j=!1)}return{init:function(n){if(!D)return;function o(o){(e(D)||D(n,o))&&function(n){const e=m(n,u);if(G=e,j=S&&e&&!n.buttons&&V,V=c(s.get(),d.get())>=2,e&&0!==n.button)return;if(function(n){const t=n.nodeName||"";return F.includes(t)}(n.target))return;N=!0,a.pointerDown(n),p.useFriction(0).useDuration(0),s.set(d),function(){const n=G?r:t;O.add(n,"touchmove",q,M).add(n,"touchend",U).add(n,"mousemove",q,M).add(n,"mouseup",U)}(),B=a.readPoint(n),C=a.readPoint(n,I),v.emit("pointerDown")}(o)}const i=t;T.add(i,"dragstart",(n=>n.preventDefault()),M).add(i,"touchmove",(()=>{}),M).add(i,"touchend",(()=>{})).add(i,"touchstart",o).add(i,"mousedown",o).add(i,"touchcancel",U).add(i,"contextmenu",U).add(i,"click",W,!0)},destroy:function(){T.clear(),O.clear()},pointerDown:function(){return N}}}function b(n,t){let e,r;function i(n){return n.timeStamp}function c(e,r){const o="client"+("x"===(r||n.scroll)?"X":"Y");return(m(e,t)?e:e.touches[0])[o]}return{pointerDown:function(n){return e=n,r=n,c(n)},pointerMove:function(n){const t=c(n)-c(r),o=i(n)-i(e)>170;return r=n,o&&(e=n),t},pointerUp:function(n){if(!e||!r)return 0;const t=c(r)-c(e),u=i(n)-i(e),s=i(n)-i(r)>170,a=t/u;return u&&!s&&o(a)>.1?a:0},readPoint:c}}function S(n,t,r,i,c,u,s){const a=[n].concat(i);let d,l,f=[],p=!1;function m(n){return c.measureSize(s.measure(n))}return{init:function(c){u&&(l=m(n),f=i.map(m),d=new ResizeObserver((r=>{(e(u)||u(c,r))&&function(e){for(const r of e){if(p)return;const e=r.target===n,u=i.indexOf(r.target),s=e?l:f[u];if(o(m(e?n:i[u])-s)>=.5){c.reInit(),t.emit("resize");break}}}(r)})),r.requestAnimationFrame((()=>{a.forEach((n=>d.observe(n)))})))},destroy:function(){p=!0,d&&d.disconnect()}}}function w(n,t,e,r,i){const c=i.measure(10),u=i.measure(50),s=x(.1,.99);let a=!1;function d(){return!a&&(!!n.reachedAny(e.get())&&!!n.reachedAny(t.get()))}return{shouldConstrain:d,constrain:function(i){if(!d())return;const a=n.reachedMin(t.get())?"min":"max",l=o(n[a]-t.get()),f=e.get()-t.get(),p=s.constrain(l/u);e.subtract(f*p),!i&&o(f)<c&&(e.set(n.constrain(e.get())),r.useDuration(25).useBaseFriction())},toggleActive:function(n){a=!n}}}function E(n,t,e,r){const o=t.min+.1,i=t.max+.1,{reachedMin:c,reachedMax:u}=x(o,i);return{loop:function(t){if(!function(n){return 1===n?u(e.get()):-1===n&&c(e.get())}(t))return;const o=n*(-1*t);r.forEach((n=>n.add(o)))}}}function L(n,t,e,r,c){const{reachedAny:u,removeOffset:a,constrain:d}=r;function l(n){return n.concat().sort(((n,t)=>o(n)-o(t)))[0]}function f(t,r){const o=[t,t+e,t-e];if(!n)return t;if(!r)return l(o);const c=o.filter((n=>i(n)===r));return c.length?l(c):s(o)-e}return{byDistance:function(e,r){const i=c.get()+e,{index:s,distance:l}=function(e){const r=n?a(e):d(e),i=t.map(((n,t)=>({diff:f(n-r,0),index:t}))).sort(((n,t)=>o(n.diff)-o(t.diff))),{index:c}=i[0];return{index:c,distance:r}}(i),p=!n&&u(i);return!r||p?{index:s,distance:e}:{index:s,distance:e+f(t[s]-l,0)}},byIndex:function(n,e){return{index:n,distance:f(t[n]-c.get(),e)}},shortcut:f}}function D(t,r,o,i,c,u,s,a){const d={passive:!0,capture:!0};let l=0;function f(n){"Tab"===n.code&&(l=(new Date).getTime())}return{init:function(p){a&&(u.add(document,"keydown",f,!1),r.forEach(((r,f)=>{u.add(r,"focus",(r=>{(e(a)||a(p,r))&&function(e){if((new Date).getTime()-l>10)return;s.emit("slideFocusStart"),t.scrollLeft=0;const r=o.findIndex((n=>n.includes(e)));n(r)&&(c.useDuration(0),i.index(r,0),s.emit("slideFocus"))}(f)}),d)})))}}}function I(t){let e=t;function r(t){return n(t)?t:t.get()}return{get:function(){return e},set:function(n){e=r(n)},add:function(n){e+=r(n)},subtract:function(n){e-=r(n)}}}function A(n,t){const e="x"===n.scroll?function(n){return`translate3d(${n}px,0px,0px)`}:function(n){return`translate3d(0px,${n}px,0px)`},r=t.style;let o=!1;return{clear:function(){o||(r.transform="",t.getAttribute("style")||t.removeAttribute("style"))},to:function(t){o||(r.transform=e(n.direction(t)))},toggleActive:function(n){o=!n}}}function F(n,t,e,r,o,i,c,s,a){const d=.5,l=u(o),f=u(o).reverse(),p=function(){const n=c[0];return h(g(f,n),e,!1)}().concat(function(){const n=t-c[0]-1;return h(g(l,n),-e,!0)}());function m(n,t){return n.reduce(((n,t)=>n-o[t]),t)}function g(n,t){return n.reduce(((n,e)=>m(n,t)>0?n.concat([e]):n),[])}function h(o,c,u){const l=function(n){return i.map(((e,o)=>({start:e-r[o]+d+n,end:e+t-d+n})))}(c);return o.map((t=>{const r=u?0:-e,o=u?e:0,i=u?"end":"start",c=l[t][i];return{index:t,loopPoint:c,slideLocation:I(-1),translate:A(n,a[t]),target:()=>s.get()>c?r:o}}))}return{canLoop:function(){return p.every((({index:n})=>m(l.filter((t=>t!==n)),t)<=.1))},clear:function(){p.forEach((n=>n.translate.clear()))},loop:function(){p.forEach((n=>{const{target:t,translate:e,slideLocation:r}=n,o=t();o!==r.get()&&(e.to(o),r.set(o))}))},loopPoints:p}}function M(n,t,r){let o,i=!1;return{init:function(c){r&&(o=new MutationObserver((n=>{i||(e(r)||r(c,n))&&function(n){for(const e of n)if("childList"===e.type){c.reInit(),t.emit("slidesChanged");break}}(n)})),o.observe(n,{childList:!0}))},destroy:function(){o&&o.disconnect(),i=!0}}}function T(n,t,e,r){const o={};let i,c=null,u=null,s=!1;return{init:function(){i=new IntersectionObserver((n=>{s||(n.forEach((n=>{const e=t.indexOf(n.target);o[e]=n})),c=null,u=null,e.emit("slidesInView"))}),{root:n.parentElement,threshold:r}),t.forEach((n=>i.observe(n)))},destroy:function(){i&&i.disconnect(),s=!0},get:function(n=!0){if(n&&c)return c;if(!n&&u)return u;const t=function(n){return f(o).reduce(((t,e)=>{const r=parseInt(e),{isIntersecting:i}=o[r];return(n&&i||!n&&!i)&&t.push(r),t}),[])}(n);return n&&(c=t),n||(u=t),t}}}function O(t,e,r,i,c,d,l,f,p){const{startEdge:m,endEdge:g,direction:h}=t,x=n(r);return{groupSlides:function(n){return x?function(n,t){return u(n).filter((n=>n%t==0)).map((e=>n.slice(e,e+t)))}(n,r):function(n){return n.length?u(n).reduce(((t,r,u)=>{const x=s(t)||0,y=0===x,v=r===a(n),b=c[m]-d[x][m],S=c[m]-d[r][g],w=!i&&y?h(l):0,E=o(S-(!i&&v?h(f):0)-(b+w));return u&&E>e+p&&t.push(r),v&&t.push(n.length),t}),[]).map(((t,e,r)=>{const o=Math.max(r[e-1]||0);return n.slice(o,t)})):[]}(n)}}}function P(n,e,r,f,p,m,P){const{align:z,axis:H,direction:k,startIndex:V,loop:B,duration:C,dragFree:N,dragThreshold:R,inViewThreshold:j,slidesToScroll:G,skipSnaps:q,containScroll:U,watchResize:W,watchSlides:$,watchDrag:Q,watchFocus:X}=m,Y={measure:function(n){const{offsetTop:t,offsetLeft:e,offsetWidth:r,offsetHeight:o}=n;return{top:t,right:e+r,bottom:t+o,left:e,width:r,height:o}}},J=Y.measure(e),K=r.map(Y.measure),Z=function(n,t){const e="rtl"===t,r="y"===n,o=!r&&e?-1:1;return{scroll:r?"y":"x",cross:r?"x":"y",startEdge:r?"top":e?"right":"left",endEdge:r?"bottom":e?"left":"right",measureSize:function(n){const{height:t,width:e}=n;return r?t:e},direction:function(n){return n*o}}}(H,k),_=Z.measureSize(J),nn=function(n){return{measure:function(t){return n*(t/100)}}}(_),tn=function(n,e){const r={start:function(){return 0},center:function(n){return o(n)/2},end:o};function o(n){return e-n}return{measure:function(o,i){return t(n)?r[n](o):n(e,o,i)}}}(z,_),en=!B&&!!U,rn=B||!!U,{slideSizes:on,slideSizesWithGaps:cn,startGap:un,endGap:sn}=function(n,t,e,r,i,c){const{measureSize:u,startEdge:a,endEdge:l}=n,f=e[0]&&i,p=function(){if(!f)return 0;const n=e[0];return o(t[a]-n[a])}(),m=function(){if(!f)return 0;const n=c.getComputedStyle(s(r));return parseFloat(n.getPropertyValue(`margin-${l}`))}(),g=e.map(u),h=e.map(((n,t,e)=>{const r=!t,o=d(e,t);return r?g[t]+p:o?g[t]+m:e[t+1][a]-n[a]})).map(o);return{slideSizes:g,slideSizesWithGaps:h,startGap:p,endGap:m}}(Z,J,K,r,rn,p),an=O(Z,_,G,B,J,K,un,sn,2),{snaps:dn,snapsAligned:ln}=function(n,t,e,r,i){const{startEdge:c,endEdge:u}=n,{groupSlides:a}=i,d=a(r).map((n=>s(n)[u]-n[0][c])).map(o).map(t.measure),l=r.map((n=>e[c]-n[c])).map((n=>-o(n))),f=a(l).map((n=>n[0])).map(((n,t)=>n+d[t]));return{snaps:l,snapsAligned:f}}(Z,tn,J,K,an),fn=-s(dn)+s(cn),{snapsContained:pn,scrollContainLimit:mn}=function(n,t,e,r,o){const i=x(-t+n,0),u=e.map(((n,t)=>{const{min:r,max:o}=i,c=i.constrain(n),u=!t,s=d(e,t);return u?o:s||l(r,c)?r:l(o,c)?o:c})).map((n=>parseFloat(n.toFixed(3)))),a=function(){const n=u[0],t=s(u);return x(u.lastIndexOf(n),u.indexOf(t)+1)}();function l(n,t){return c(n,t)<1}return{snapsContained:function(){if(t<=n+o)return[i.max];if("keepSnaps"===r)return u;const{min:e,max:c}=a;return u.slice(e,c)}(),scrollContainLimit:a}}(_,fn,ln,U,2),gn=en?pn:ln,{limit:hn}=function(n,t,e){const r=t[0];return{limit:x(e?r-n:s(t),r)}}(fn,gn,B),xn=y(a(gn),V,B),yn=xn.clone(),vn=u(r),bn=h(f,p,(n=>(({dragHandler:n,scrollBody:t,scrollBounds:e,options:{loop:r}},o)=>{r||e.constrain(n.pointerDown()),t.seek(o)})(Hn,n)),(n=>(({scrollBody:n,translate:t,location:e,offsetLocation:r,scrollLooper:o,slideLooper:i,dragHandler:c,animation:u,eventHandler:s,scrollBounds:a,options:{loop:d}},l)=>{const f=n.settled(),p=!a.shouldConstrain(),m=d?f:f&&p;m&&!c.pointerDown()&&(u.stop(),s.emit("settle")),m||s.emit("scroll");const g=e.get()*l+En.get()*(1-l);r.set(g),d&&(o.loop(n.direction()),i.loop()),t.to(r.get())})(Hn,n))),Sn=gn[xn.get()],wn=I(Sn),En=I(Sn),Ln=I(Sn),Dn=I(Sn),In=function(n,t,e,r,c,u){let s=0,a=0,d=c,l=u,f=n.get(),p=0;function m(n){return d=n,h}function g(n){return l=n,h}const h={direction:function(){return a},duration:function(){return d},velocity:function(){return s},seek:function(t){const o=t/1e3,c=d*o,u=r.get()-n.get();let m=0;return d?(e.set(n),s+=u/c,s*=l,f+=s,n.add(s*o),m=f-p):(s=0,e.set(r),n.set(r),m=u),a=i(m),p=f,h},settled:function(){return o(r.get()-t.get())<.001},useBaseFriction:function(){return g(u)},useBaseDuration:function(){return m(c)},useFriction:g,useDuration:m};return h}(wn,Ln,En,Dn,C,.68),An=L(B,gn,fn,hn,Dn),Fn=function(n,t,e,r,o,i,c){function u(o){const u=o.distance,s=o.index!==t.get();i.add(u),u&&(r.duration()?n.start():(n.update(),n.render(1),n.update())),s&&(e.set(t.get()),t.set(o.index),c.emit("select"))}return{distance:function(n,t){u(o.byDistance(n,t))},index:function(n,e){const r=t.clone().set(n);u(o.byIndex(r.get(),e))}}}(bn,xn,yn,In,An,Dn,P),Mn=function(n){const{max:t,length:e}=n;return{get:function(n){return e?(n-t)/-e:0}}}(hn),Tn=g(),On=T(e,r,P,j),{slideRegistry:Pn}=function(n,t,e,r,o,i){const{groupSlides:c}=o,{min:u,max:f}=r;return{slideRegistry:function(){const r=c(i),o=!n||"keepSnaps"===t;return 1===e.length?[i]:o?r:r.slice(u,f).map(((n,t,e)=>{const r=!t,o=d(e,t);return r?l(s(e[0])+1):o?l(a(i)-s(e)[0]+1,s(e)[0]):n}))}()}}(en,U,gn,mn,an,vn),zn=D(n,r,Pn,Fn,In,Tn,P,X),Hn={ownerDocument:f,ownerWindow:p,eventHandler:P,containerRect:J,slideRects:K,animation:bn,axis:Z,dragHandler:v(Z,n,f,p,Dn,b(Z,p),wn,bn,Fn,In,An,xn,P,nn,N,R,q,.68,Q),eventStore:Tn,percentOfView:nn,index:xn,indexPrevious:yn,limit:hn,location:wn,offsetLocation:Ln,previousLocation:En,options:m,resizeHandler:S(e,P,p,r,Z,W,Y),scrollBody:In,scrollBounds:w(hn,Ln,Dn,In,nn),scrollLooper:E(fn,hn,Ln,[wn,Ln,En,Dn]),scrollProgress:Mn,scrollSnapList:gn.map(Mn.get),scrollSnaps:gn,scrollTarget:An,scrollTo:Fn,slideLooper:F(Z,_,fn,on,cn,dn,gn,Ln,r),slideFocus:zn,slidesHandler:M(e,P,$),slidesInView:On,slideIndexes:vn,slideRegistry:Pn,slidesToScroll:an,target:Dn,translate:A(Z,e)};return Hn}const z={align:"center",axis:"x",container:null,slides:null,containScroll:"trimSnaps",direction:"ltr",slidesToScroll:1,inViewThreshold:0,breakpoints:{},dragFree:!1,dragThreshold:10,loop:!1,skipSnaps:!1,duration:25,startIndex:0,active:!0,watchDrag:!0,watchResize:!0,watchSlides:!0,watchFocus:!0};function H(n){function t(n,t){return p(n,t||{})}const e={mergeOptions:t,optionsAtMedia:function(e){const r=e.breakpoints||{},o=f(r).filter((t=>n.matchMedia(t).matches)).map((n=>r[n])).reduce(((n,e)=>t(n,e)),{});return t(e,o)},optionsMediaQueries:function(t){return t.map((n=>f(n.breakpoints||{}))).reduce(((n,t)=>n.concat(t)),[]).map(n.matchMedia)}};return e}function k(n,e,r){const o=n.ownerDocument,i=o.defaultView,c=H(i),u=function(n){let t=[];return{init:function(e,r){return t=r.filter((({options:t})=>!1!==n.optionsAtMedia(t).active)),t.forEach((t=>t.init(e,n))),r.reduce(((n,t)=>Object.assign(n,{[t.name]:t})),{})},destroy:function(){t=t.filter((n=>n.destroy()))}}}(c),s=g(),a=function(){let n,t={};function e(n){return t[n]||[]}const r={init:function(t){n=t},emit:function(t){return e(t).forEach((e=>e(n,t))),r},off:function(n,o){return t[n]=e(n).filter((n=>n!==o)),r},on:function(n,o){return t[n]=e(n).concat([o]),r},clear:function(){t={}}};return r}(),{mergeOptions:d,optionsAtMedia:l,optionsMediaQueries:f}=c,{on:p,off:m,emit:h}=a,x=F;let y,v,b,S,w=!1,E=d(z,k.globalOptions),L=d(E),D=[];function I(t){const e=P(n,b,S,o,i,t,a);if(t.loop&&!e.slideLooper.canLoop()){return I(Object.assign({},t,{loop:!1}))}return e}function A(e,r){w||(E=d(E,e),L=l(E),D=r||D,function(){const{container:e,slides:r}=L,o=t(e)?n.querySelector(e):e;b=o||n.children[0];const i=t(r)?b.querySelectorAll(r):r;S=[].slice.call(i||b.children)}(),y=I(L),f([E,...D.map((({options:n})=>n))]).forEach((n=>s.add(n,"change",F))),L.active&&(y.translate.to(y.location.get()),y.animation.init(),y.slidesInView.init(),y.slideFocus.init(V),y.eventHandler.init(V),y.resizeHandler.init(V),y.slidesHandler.init(V),y.options.loop&&y.slideLooper.loop(),b.offsetParent&&S.length&&y.dragHandler.init(V),v=u.init(V,D)))}function F(n,t){const e=O();M(),A(d({startIndex:e},n),t),a.emit("reInit")}function M(){y.dragHandler.destroy(),y.eventStore.clear(),y.translate.clear(),y.slideLooper.clear(),y.resizeHandler.destroy(),y.slidesHandler.destroy(),y.slidesInView.destroy(),y.animation.destroy(),u.destroy(),s.clear()}function T(n,t,e){L.active&&!w&&(y.scrollBody.useBaseFriction().useDuration(!0===t?0:L.duration),y.scrollTo.index(n,e||0))}function O(){return y.index.get()}const V={canScrollNext:function(){return y.index.add(1).get()!==O()},canScrollPrev:function(){return y.index.add(-1).get()!==O()},containerNode:function(){return b},internalEngine:function(){return y},destroy:function(){w||(w=!0,s.clear(),M(),a.emit("destroy"),a.clear())},off:m,on:p,emit:h,plugins:function(){return v},previousScrollSnap:function(){return y.indexPrevious.get()},reInit:x,rootNode:function(){return n},scrollNext:function(n){T(y.index.add(1).get(),n,-1)},scrollPrev:function(n){T(y.index.add(-1).get(),n,1)},scrollProgress:function(){return y.scrollProgress.get(y.location.get())},scrollSnapList:function(){return y.scrollSnapList},scrollTo:T,selectedScrollSnap:O,slideNodes:function(){return S},slidesInView:function(){return y.slidesInView.get()},slidesNotInView:function(){return y.slidesInView.get(!1)}};return A(e,r),setTimeout((()=>a.emit("init")),0),V}return k.globalOptions=void 0,k}));

/* ===== smooth scroll to 5 reasons ===== */
(function(){
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href="/#why"]'), el=document.getElementById('why');
  if(!a||!el||matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  e.preventDefault();
  const root=document.documentElement, from=scrollY, bar=document.querySelector('.top').offsetHeight;
  const dist=el.getBoundingClientRect().top-bar, start=performance.now();
  root.style.scrollBehavior='auto';
  requestAnimationFrame(function step(now){
    const p=Math.min(Math.max((now-start)/1400,0),1), k=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
    scrollTo(0,from+dist*k);
    if(p<1) requestAnimationFrame(step); else root.style.scrollBehavior='';
  });
});
})();

/* ===== Things-to-do slider ===== */
(function(){
document.querySelectorAll('.acts').forEach(box=>{
  if(!window.EmblaCarousel) return;
  const track=box.querySelector('.track'), row=document.createElement('div');
  row.className='row'; row.append(...track.children); track.append(row);
  const inset=()=>box.querySelector('h2').getBoundingClientRect().left;
  const place=()=>box.style.setProperty('--inset',inset()+'px'); place();
  const slider=EmblaCarousel(track,{align:()=>inset(),containScroll:'trimSnaps',slidesToScroll:'auto',loop:false,duration:45});
  const prev=box.querySelector('.prev'), next=box.querySelector('.next');
  const arrows=()=>{prev.disabled=!slider.canScrollPrev();next.disabled=!slider.canScrollNext()};
  prev.onclick=()=>slider.scrollPrev(); next.onclick=()=>slider.scrollNext();
  slider.on('select',arrows).on('reInit',arrows); arrows();
  const again=()=>{place();slider.reInit()};
  addEventListener('load',again); addEventListener('resize',again); document.fonts.ready.then(again);
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    box.classList.add('wait');
    [...row.children].forEach((c,i)=>c.style.transitionDelay=i%8*.12+'s');
    new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){box.classList.remove('wait');o.disconnect()}},{threshold:.2}).observe(box);
  }
});
})();

/* ===== room photo sliders ===== */
(function(){
document.querySelectorAll('.rmslider').forEach(function (box) {
  if (!window.EmblaCarousel) return;
  var view = box.querySelector('.rmview'), ctl = box.querySelector('.rmctl'), prev = box.querySelector('.prev'), next = box.querySelector('.next'), dots = box.querySelector('.rmdots');
  var s = EmblaCarousel(view, { loop: false, duration: 30 });
  function build() {
    var n = s.scrollSnapList().length;
    ctl.hidden = n < 2; dots.replaceChildren();
    for (var i = 0; i < n; i++) (function (i) {
      var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Photo ' + (i + 1));
      b.onclick = function () { s.scrollTo(i); }; dots.append(b);
    })(i);
    upd();
  }
  function upd() {
    prev.disabled = !s.canScrollPrev(); next.disabled = !s.canScrollNext();
    [].forEach.call(dots.children, function (b, i) { b.classList.toggle('on', i === s.selectedScrollSnap()); });
  }
  prev.onclick = function () { s.scrollPrev(); }; next.onclick = function () { s.scrollNext(); };
  s.on('select', upd).on('reInit', build); build();
  addEventListener('load', function () { s.reInit(); });
  addEventListener('resize', function () { s.reInit(); });
});
})();

/* ===== motion ===== */
/* Nok motion: fade-in on scroll, menu change, count-up. Skipped if the visitor prefers reduced motion. */
(function () {
  var d = document, root = d.documentElement;
  var top = d.querySelector('.top');
  function onScroll() { if (top) top.classList.toggle('scrolled', (window.scrollY || 0) > 40); }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

  /* ---- fade-in on scroll ---- */
  var SEL = '.band .in > *, .acts .head, .card, .acts article, .perkgrid > *, .rm .in > *, .rmhead .in > *, .amen .icons li, #why .why2l, #why .why2r > *, .loc2 .lw > *';
  var els = [].slice.call(d.querySelectorAll(SEL)).filter(function (el) { return !el.closest('.hero'); });
  root.classList.add('mo');
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -4% 0px' });
  els.forEach(function (el) {
    var sibs = el.parentElement ? [].indexOf.call(el.parentElement.children, el) : 0;
    el.style.setProperty('--i', Math.min(sibs, 4));
    el.classList.add('rv'); io.observe(el);
  });
  /* safety: never leave anything hidden */
  setTimeout(function () { els.forEach(function (el) { var r = el.getBoundingClientRect(); if (r.top < innerHeight) el.classList.add('in'); }); }, 2500);

  /* ---- count-up for the hero rating (e.g. "★ 4.9") ---- */
  d.querySelectorAll('.hr-n').forEach(function (el) {
    var m = el.textContent.match(/\d+(\.\d+)?/); if (!m) return;
    var to = parseFloat(m[0]), dec = (m[1] || '').length - (m[1] ? 1 : 0);
    var pre = el.textContent.slice(0, m.index), post = el.textContent.slice(m.index + m[0].length);
    var t0 = performance.now(), dur = 1500;
    el.textContent = pre + (0).toFixed(dec) + post;
    (function f(t) {
      var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + (to * e).toFixed(dec) + post;
      if (p < 1) requestAnimationFrame(f);
    })(t0);
  });
})();

/* ===== 5 reasons ===== */
/* 5 REASONS bento:
   - cards fade in as they scroll into view
   - computer: hover a card and it stretches (photo shown in full), the neighbours squeeze
   - phone/tablet: tap a card to open it taller, tap again (or press Esc) to close */
(function () {
  var root = document.querySelector('#why.whyb');
  if (!root) return;
  var head = root.querySelector('.wb-head');
  var cards = [].slice.call(root.querySelectorAll('.wb-card'));
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- scroll-in ---------- */
  function showAll() { if (head) head.classList.add('in'); cards.forEach(function (c) { c.classList.add('in', 'ready'); }); }
  if (reduce || !('IntersectionObserver' in window)) { showAll(); }
  else {
    var io = new IntersectionObserver(function (es) {
      var k = 0;
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target; io.unobserve(el);
        if (el.classList.contains('wb-card')) {
          el.style.setProperty('--e', k);
          setTimeout(function () { el.classList.add('ready'); }, 900 + k * 90);
          k++;
        }
        el.classList.add('in');
      });
    }, { threshold: 0, rootMargin: '0px 0px -6% 0px' });
    if (head) io.observe(head);
    cards.forEach(function (c) { io.observe(c); });
    setTimeout(function () { cards.forEach(function (c) { c.classList.add('ready'); }); }, 6000);
  }

  /* ---------- stretch ---------- */
  var grid = root.querySelector('.wb-grid'), mq = matchMedia('(min-width:1000px)'), touch = matchMedia('(hover:none)'), GAP = 16, cur = null;
  var bento = grid.classList.contains('wb-n5') && cards.length === 5;
  // where each card sits in the 3 x 2 bento: [column, row, tall?]
  var POS = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [2, 0, 1]];
  function ratio(c) { var im = c.querySelector('.wb-bg img'); return im && im.naturalWidth ? im.naturalWidth / im.naturalHeight : 0; }
  function size() { // phone/tablet: how tall a card must be to show its whole photo
    cards.forEach(function (c) {
      var base = c.classList.contains('wb-tall') ? 380 : 290, r = ratio(c);
      c.style.setProperty('--mh', Math.round(r ? Math.max(base, Math.min(c.offsetWidth / r, 620)) : base) + 'px');
    });
  }
  function tracks(i) { // computer: set column / row sizes so card i stretches
    var W = grid.clientWidth - GAP * 2, H = grid.clientHeight - GAP, p = POS[i], r = ratio(cards[i]);
    var rowH = p[2] ? grid.clientHeight : H * .66;
    var w = Math.min(Math.max(r ? rowH * r : W * .46, W * .4), W * .62), other = (W - w) / 2, cols = [other, other, other];
    cols[p[0]] = w;
    // lay the text out at the card's final width straight away, so the words don't rearrange while it grows
    cards[i].style.setProperty('--tw', Math.floor(w - 59) + 'px'); // 59 = left and right padding + border
    var rows = p[2] ? [1, 1] : (p[1] === 0 ? [.66, .34] : [.34, .66]);
    // keep the same scale as the resting layout (1fr 1fr 1fr and 1fr 1fr), or the first hover jumps instead of gliding
    grid.style.setProperty('--cols', cols.map(function (v) { return (v * 3 / W).toFixed(4) + 'fr'; }).join(' '));
    grid.style.setProperty('--rows', rows.map(function (v) { return (v * 2 / (rows[0] + rows[1])).toFixed(4) + 'fr'; }).join(' '));
  }
  function setOn(c) {
    if (cur === c) return;
    if (cur) cur.classList.remove('hov');
    cur = c; if (c) c.classList.add('hov');
    grid.classList.toggle('hasOn', !!c);
    if (bento && mq.matches) {
      if (c) tracks(cards.indexOf(c)); else { grid.style.removeProperty('--cols'); grid.style.removeProperty('--rows'); }
    }
  }
  size(); addEventListener('resize', function () { size(); setOn(null); }); addEventListener('load', size);
  cards.forEach(function (card) {
    var t = 0, im = card.querySelector('.wb-bg img');
    if (im) im.addEventListener('load', size);
    card.setAttribute('tabindex', '0'); card.setAttribute('role', 'button');
    card.addEventListener('dragstart', function (e) { e.preventDefault(); });
    card.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse' && mq.matches && !reduce) { clearTimeout(t); setOn(card); } });
    card.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse' && mq.matches) t = setTimeout(function () { if (cur === card) setOn(null); }, 90); });
    card.addEventListener('focus', function () { setOn(card); });
    card.addEventListener('blur', function () { if (cur === card) setOn(null); });
    card.addEventListener('click', function () { if (!mq.matches || touch.matches) setOn(cur === card ? null : card); });
    card.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOn(cur === card ? null : card); } });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOn(null); });
})();

/* ===== book-direct ticket ===== */
/* Book-direct ticket. Computer: keep the mouse on the stub and it tears slowly, then rips off and opens the booking page.
   Phone: hold a finger on the button. Keyboard: Enter. Without JavaScript the button is a normal link. */
(function () {
  var sec = document.getElementById('direct');
  var tk = sec && sec.querySelector('.tk');
  if (!tk) return;
  var hm = tk.querySelector('.tk-hm'), hs = tk.querySelector('.tk-hs'), sm = tk.querySelector('.tk-sm'), ss = tk.querySelector('.tk-ss'),
      go = tk.querySelector('.tk-go'), bar = tk.querySelector('.tk-bar');
  var mq = matchMedia('(max-width:860px)'), reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var TEAR_MS = 1600, GO_DELAY = 450; // how long the tear takes; wait after the rip before opening the booking page
  var A = [0, 9, 2, 11, 3, 8, 1, 10, 4, 9, 2, 12, 3, 8, 1, 10, 5, 9, 0], N = A.length;
  function cl(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function polys(p, v) { // torn edge: teeth open from the top (computer) or from the left (phone) as p goes 0 to 1
    var e = p * 125, P = A.map(function (a, i) { var y = i * 100 / (N - 1); return [Math.round(a * cl((e - y) / 25)), y.toFixed(1)]; });
    if (!v) return ['0 0,100% 0,' + P.map(function (q) { return 'calc(100% - ' + q[0] + 'px) ' + q[1] + '%'; }).join(',') + ',0 100%',
                    '100% 0,100% 100%,' + P.map(function (q) { return q[0] + 'px ' + q[1] + '%'; }).reverse().join(',')];
    return ['0 0,100% 0,' + P.map(function (q) { return q[1] + '% calc(100% - ' + q[0] + 'px)'; }).reverse().join(',') + ',0 100%',
            P.map(function (q) { return q[1] + '% ' + q[0] + 'px'; }).join(',') + ',100% 100%,0 100%'];
  }
  /* barcode */
  var s = '', x = 0, w = [2, 4, 1, 3, 2, 1, 4, 2, 3, 1, 2, 4, 1, 3, 2, 2, 1, 4, 3, 1, 2, 3, 1, 4, 2, 1, 3, 2];
  w.forEach(function (n, i) { var d = n * 2.4; s += (i % 2 ? ',transparent ' : ',currentColor ') + x + 'px ' + (x + d) + 'px'; x += d; });
  bar.style.background = 'linear-gradient(90deg' + s + ')'; bar.style.width = x + 'px'; bar.style.maxWidth = '100%';
  function render(p, f) {
    var v = mq.matches, q = polys(p, v);
    sm.style.clipPath = 'polygon(' + q[0] + ')'; ss.style.clipPath = 'polygon(' + q[1] + ')';
    go.style.setProperty('--pp', p.toFixed(3));
    if (!v) { hm.style.transform = 'translate(' + (-8 * p) + 'px,' + (2 * p) + 'px) rotate(' + (-1.2 * p) + 'deg)';
              hs.style.transform = 'translate(' + (190 * f) + 'px,' + (70 * f) + 'px) rotate(' + (6 * p + 20 * f) + 'deg)'; }
    else { hm.style.transform = 'translate(0,' + (-3 * p) + 'px)';
           hs.style.transform = 'translate(' + (40 * f) + 'px,' + (220 * f) + 'px) rotate(' + (-2 * p - 12 * f) + 'deg)'; }
    hs.style.opacity = 1 - f;
  }
  var hov = false, armed = true, pressing = false, ripped = false, p = 0, holdP = 0, hintP = 0, hintT = -1, flyT = 0, last = 0, running = false, t0 = 0, touched = false, ptype = 'mouse';
  function kick() { if (!running) { running = true; last = performance.now(); requestAnimationFrame(tick); } }
  function tick(now) {
    var dt = Math.min(50, now - last); last = now; var more = false;
    if (ripped) { flyT = Math.min(1, flyT + dt / (reduce ? 1 : 800)); render(1, flyT * flyT); if (flyT < 1) requestAnimationFrame(tick); else running = false; return; }
    if (hintT >= 0) { hintT += dt; hintP = .2 * Math.sin(Math.PI * Math.min(1, hintT / 1000)); if (hintT >= 1000) { hintT = -1; hintP = 0; } else more = true; }
    if (pressing || hov) { holdP = Math.min(1, holdP + dt / TEAR_MS); p = Math.max(p, holdP); more = true; if (p >= 1) { rip(); return; } }
    else { p += (hintP - p) * (1 - Math.exp(-dt / 110)); if (Math.abs(p - hintP) < .002) p = hintP; else more = true; }
    render(p, 0); if (more) requestAnimationFrame(tick); else running = false;
  }
  function reset() { // the ticket comes back whenever the visitor returns to the page
    ripped = false; pressing = false; hov = false; armed = !hs.matches(':hover'); flyT = 0; p = 0; holdP = 0;
    render(0, 0); tk.classList.remove('back'); void tk.offsetWidth; tk.classList.add('back');
  }
  function rip() {
    if (ripped) return; ripped = true; pressing = false; hov = false; touched = true; p = 1; flyT = 0;
    try { history.replaceState(null, '', location.pathname + location.search + '#direct'); } catch (z) {} // the Back button returns to this section
    setTimeout(function () { location.href = go.href; }, reduce ? 0 : GO_DELAY);
    last = performance.now(); running = true; requestAnimationFrame(tick);
  }
  hs.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse' && !ripped && armed) { hov = true; touched = true; kick(); } });
  hs.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { armed = true; hov = false; if (!pressing) holdP = 0; kick(); } });
  go.addEventListener('pointerdown', function (e) {
    if (e.button !== 0 || ripped) return; ptype = e.pointerType; pressing = true; touched = true; if (!hov) holdP = 0; t0 = performance.now();
    try { go.setPointerCapture(e.pointerId); } catch (z) {} kick();
  });
  function up() { if (!pressing) return; pressing = false; if (!hov) { if (performance.now() - t0 < 250 && ptype !== 'mouse') hintT = 0; holdP = 0; } kick(); }
  go.addEventListener('pointerup', up); go.addEventListener('pointercancel', up);
  go.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  bar.addEventListener('click', function (e) { // the barcode is a link too: same tear, same booking page
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
    e.preventDefault(); rip();
  });
  go.addEventListener('click', function (e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return; // open in new tab etc.: normal link
    e.preventDefault();
    if (e.detail === 0 || ptype === 'mouse') rip(); // keyboard Enter, or a mouse click: go now
  });
  if ('IntersectionObserver' in window && !reduce) { // one small lift of the stub when the ticket scrolls into view
    var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); setTimeout(function () { if (!touched) { hintT = 0; kick(); } }, 500); } }, { threshold: .7 });
    io.observe(tk);
  }
  mq.addEventListener && mq.addEventListener('change', function () { render(ripped ? 1 : p, ripped ? flyT : 0); });
  function toSection() { var r = sec.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) sec.scrollIntoView(); }
  addEventListener('pageshow', function (e) { if (e.persisted || ripped) { reset(); toSection(); } }); // back button: show the ticket again
  if (location.hash === '#direct') addEventListener('load', function () { setTimeout(toSection, 50); }); // back after a full reload
  render(0, 0);
})();

/* header: dark words when a light area is behind it */
(function(){var h=document.querySelector('.top');if(!h)return;
function lightAt(x){var els=document.elementsFromPoint(x,h.offsetHeight/2);
for(var i=0;i<els.length;i++){if(h.contains(els[i]))continue;if(els[i].closest('.hero'))return false;
var c=getComputedStyle(els[i]).backgroundColor.match(/[\d.]+/g);if(c&&(c[3]===undefined||+c[3]>.5))return(.299*c[0]+.587*c[1]+.114*c[2])>160}return true}
function check(){h.classList.toggle('on-light',[.08,.3,.5,.7,.92].every(function(p){return lightAt(innerWidth*p)}))}
addEventListener('scroll',check,{passive:true});addEventListener('resize',check);check()})();
/* WhatsApp + scooter key: rope physics. Hold = that one grows. Tap = open. Drag the key to fling it. */
(function () {
  var box = document.querySelector('.wafloat'); if (!box) return;
  var logo = box.querySelector('.wa-logo'), hang = box.querySelector('.wa-hang'), key = box.querySelector('.wa-key'),
      turtle = box.querySelector('.tg'), ropes = box.querySelectorAll('.wa-rope path');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Feel settings: change these to tune the swing
  var GRAVITY = 1700, FRICTION = .994, SCROLL_PUSH = 20, MAX_PUSH = 1100, BREEZE = 55;

  var caught = false, over = false, s, L, P, Q, drag = null, push = 0, lastScroll = scrollY, last = performance.now(), acc = 0, clock = 0;
  function dot(x, y, w) { return { x: x, y: y, px: x, py: y, w: w }; }
  function setup() { // sizes follow the CSS (smaller on phones)
    s = parseFloat(getComputedStyle(key).width) / 170;
    var r = logo.offsetWidth / 2, rope = (r + 104 * s - 2) / 3, y = 0;
    L = [rope, rope, rope, 110 * s];
    P = [dot(0, 0, 0)];
    L.forEach(function (l, i) { y += l; P.push(dot(0, y, i === 3 ? .25 : 1)); }); // small number = heavy key
    Q = dot(16 * s, P[3].y + 128 * s, 1); // turtle
  }
  function move(p, h, side) {
    var vx = (p.x - p.px) * FRICTION, vy = (p.y - p.py) * FRICTION;
    p.px = p.x; p.py = p.y; p.x += vx + side * h * h; p.y += vy + GRAVITY * h * h;
  }
  function keyAngle() { return Math.atan2(P[3].x - P[4].x, P[4].y - P[3].y); }
  function hinge() { // where the turtle chain is fixed on the ring
    var a = keyAngle(), x = 16 * s, y = 16 * s;
    return { x: P[3].x + x * Math.cos(a) - y * Math.sin(a), y: P[3].y + x * Math.sin(a) + y * Math.cos(a) };
  }
  function step(h) {
    if (caught && !drag) { P.concat(Q).forEach(function (p) { p.px = p.x; p.py = p.y; }); push = 0; return; } // caught: stay still
    clock += h;
    var side = push + Math.sin(clock * 2.1) * BREEZE, i, n;
    for (i = 1; i < 5; i++) move(P[i], h, side);
    for (n = 0; n < 14; n++) {
      if (drag) { P[4].x = drag.x; P[4].y = drag.y; }
      for (i = 0; i < 4; i++) {
        var a = P[i], b = P[i + 1], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1,
            wb = drag && i === 3 ? 0 : b.w, k = (d - L[i]) / d / (a.w + wb || 1);
        a.x += dx * k * a.w; a.y += dy * k * a.w; b.x -= dx * k * wb; b.y -= dy * k * wb;
      }
    }
    move(Q, h, side);
    var H = hinge(), qx = Q.x - H.x, qy = Q.y - H.y, f = 112 * s / (Math.hypot(qx, qy) || 1);
    Q.x = H.x + qx * f; Q.y = H.y + qy * f;
    push *= .94;
  }
  function draw() {
    var a = P[1], b = P[2], c = P[3];
    var d = 'M0 0Q' + a.x + ' ' + a.y + ' ' + (a.x + b.x) / 2 + ' ' + (a.y + b.y) / 2 + 'Q' + b.x + ' ' + b.y + ' ' + c.x + ' ' + c.y;
    ropes[0].setAttribute('d', d); ropes[1].setAttribute('d', d);
    var ang = keyAngle(), H = hinge(), r = logo.offsetWidth / 2;
    hang.style.transform = 'translate(' + (r + c.x) + 'px,' + (r + c.y) + 'px) rotate(' + ang + 'rad)';
    var t = (Math.atan2(H.x - Q.x, Q.y - H.y) - ang) * 180 / Math.PI;
    turtle.setAttribute('transform', 'rotate(' + Math.max(-70, Math.min(70, t)) + ' 76 20)');
  }
  function tick(now) {
    acc += Math.min(.05, (now - last) / 1000); last = now;
    while (acc >= 1 / 120) { step(1 / 120); acc -= 1 / 120; }
    draw(); requestAnimationFrame(tick);
  }
  function shove(v) { push = Math.max(-MAX_PUSH, Math.min(MAX_PUSH, push + v)); }

  setup(); draw();
  addEventListener('resize', function () { setup(); draw(); });
  if (!reduce) {
    requestAnimationFrame(tick);
    addEventListener('scroll', function () { var d = scrollY - lastScroll; lastScroll = scrollY; shove(-d * SCROLL_PUSH); }, { passive: true }); // faster scroll = bigger swing
  }

  function setCaught() { caught = over || hang.classList.contains('held'); hang.classList.toggle('caught', caught); }
  hang.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { over = true; setCaught(); } });
  hang.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { over = false; setCaught(); } });

  // the button travels down the right side together with the scrollbar
  var y = null, target = 0, gliding = false;
  function aim() {
    var head = document.querySelector('header'), h = box.offsetHeight,
        low = Math.max(8, innerHeight - h - 8),
        high = Math.min(low, Math.max(12, head ? head.getBoundingClientRect().bottom + 12 : 12)),
        room = document.documentElement.scrollHeight - innerHeight,
        done = room > 0 ? Math.max(0, Math.min(1, scrollY / room)) : 1;
    target = high + (low - high) * done;
    if (y === null || reduce) { y = target; place(); } else if (!gliding) { gliding = true; requestAnimationFrame(glide); }
  }
  function place() { box.style.top = y + 'px'; box.style.bottom = 'auto'; }
  function glide() {
    y += (target - y) * .12; if (Math.abs(target - y) < .5) y = target;
    place(); if (y !== target) requestAnimationFrame(glide); else gliding = false;
  }
  addEventListener('scroll', aim, { passive: true }); addEventListener('resize', aim); addEventListener('load', aim);
  aim();

  [logo, hang].forEach(function (el) {
    var start = null, block = false;
    el.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) return;
      start = { x: e.clientX, y: e.clientY, t: performance.now(), moved: false }; block = false;
      el.classList.add('held'); setCaught();
      try { el.setPointerCapture(e.pointerId); } catch (z) {}
    });
    el.addEventListener('pointermove', function (e) {
      if (!start || el !== hang || reduce) return;
      if (Math.hypot(e.clientX - start.x, e.clientY - start.y) > 8) start.moved = true;
      if (!start.moved) return;
      var o = logo.parentNode.getBoundingClientRect(), r = logo.offsetWidth / 2,
          x = e.clientX - o.left - r, y = e.clientY - o.top - r,
          f = Math.min(1, (L[0] * 3 + L[3]) / (Math.hypot(x, y) || 1));
      drag = { x: x * f, y: y * f };
    });
    function end() {
      if (!start) return;
      block = start.moved || performance.now() - start.t > 450; // a long hold or a drag is not a tap
      start = null; drag = null; el.classList.remove('held'); setCaught();
    }
    el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
    el.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    el.addEventListener('click', function (e) {
      if (block && e.detail) { e.preventDefault(); block = false; return; }
      var sec = el === hang && document.getElementById('scooters');
      if (sec) { e.preventDefault(); var go = function () { sec.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }; go(); setTimeout(go, 1200); } // twice: photos loading on the way can shift the page
    });
  });
})();
/* ===== Quick answers: open and close ===== */
document.addEventListener('click', e => { const b = e.target.closest('#quick button'); if (b) b.setAttribute('aria-expanded', b.parentNode.classList.toggle('open')); });