/* 由 scripts/build-preview.mjs 生成。请勿直接编辑。 */
window.__PREVIEW_MODULES__ = {
"libs/fflate.js": function(module, exports, require) {
!function(f){typeof module!='undefined'&&typeof exports=='object'?module.exports=f():typeof define!='undefined'&&define.amd?define(f):(typeof self!='undefined'?self:this).fflate=f()}(function(){var _e={};"use strict";var t=(typeof module!='undefined'&&typeof exports=='object'?function(_f){"use strict";var e,t=";var __w=require('worker_threads');__w.parentPort.on('message',function(m){onmessage({data:m})}),postMessage=function(m,t){__w.parentPort.postMessage(m,t)},close=process.exit;self=global";try{e=require("worker_threads").Worker}catch(e){}exports.default=e?function(r,n,o,a,s){var u=!1,i=new e(r+t,{eval:!0}).on("error",(function(e){return s(e,null)})).on("message",(function(e){return s(null,e)})).on("exit",(function(e){e&&!u&&s(Error("exited with code "+e),null)}));return i.postMessage(o,a),i.terminate=function(){return u=!0,e.prototype.terminate.call(i)},i}:function(e,t,r,n,o){setImmediate((function(){return o(Error("async operations unsupported - update to Node 12+ (or Node 10-11 with the --experimental-worker CLI flag)"),null)}));var a=function(){};return{terminate:a,postMessage:a}};return _f}:function(_f){"use strict";var e={};_f.default=function(r,t,s,a,n){var o=new Worker(e[t]||(e[t]=URL.createObjectURL(new Blob([r+';addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})'],{type:"text/javascript"}))));return o.onmessage=function(e){var r=e.data,t=r.$e$;if(t){var s=Error(t[0]);s.code=t[1],s.stack=t[2],n(s,null)}else n(null,r)},o.postMessage(s,a),o};return _f})({}),n=Uint8Array,r=Uint16Array,e=Int32Array,i=new n([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),o=new n([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),s=new n([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),a=function(t,n){for(var i=new r(31),o=0;o<31;++o)i[o]=n+=1<<t[o-1];var s=new e(i[30]);for(o=1;o<30;++o)for(var a=i[o];a<i[o+1];++a)s[a]=a-i[o]<<5|o;return{b:i,r:s}},u=a(i,2),h=u.b,f=u.r;h[28]=258,f[258]=28;for(var l=a(o,0),c=l.b,p=l.r,v=new r(32768),d=0;d<32768;++d){var g=(43690&d)>>1|(21845&d)<<1;v[d]=((65280&(g=(61680&(g=(52428&g)>>2|(13107&g)<<2))>>4|(3855&g)<<4))>>8|(255&g)<<8)>>1}var y=function(t,n,e){for(var i=t.length,o=0,s=new r(n);o<i;++o)t[o]&&++s[t[o]-1];var a,u=new r(n);for(o=1;o<n;++o)u[o]=u[o-1]+s[o-1]<<1;if(e){a=new r(1<<n);var h=15-n;for(o=0;o<i;++o)if(t[o])for(var f=o<<4|t[o],l=n-t[o],c=u[t[o]-1]++<<l,p=c|(1<<l)-1;c<=p;++c)a[v[c]>>h]=f}else for(a=new r(i),o=0;o<i;++o)t[o]&&(a[o]=v[u[t[o]-1]++]>>15-t[o]);return a},m=new n(288);for(d=0;d<144;++d)m[d]=8;for(d=144;d<256;++d)m[d]=9;for(d=256;d<280;++d)m[d]=7;for(d=280;d<288;++d)m[d]=8;var b=new n(32);for(d=0;d<32;++d)b[d]=5;var w=y(m,9,0),x=y(m,9,1),z=y(b,5,0),k=y(b,5,1),M=function(t){for(var n=t[0],r=1;r<t.length;++r)t[r]>n&&(n=t[r]);return n},S=function(t,n,r){var e=n/8|0;return(t[e]|t[e+1]<<8)>>(7&n)&r},A=function(t,n){var r=n/8|0;return(t[r]|t[r+1]<<8|t[r+2]<<16)>>(7&n)},T=function(t){return(t+7)/8|0},D=function(t,r,e){return(null==r||r<0)&&(r=0),(null==e||e>t.length)&&(e=t.length),new n(t.subarray(r,e))};_e.FlateErrorCode={UnexpectedEOF:0,InvalidBlockType:1,InvalidLengthLiteral:2,InvalidDistance:3,StreamFinished:4,NoStreamHandler:5,InvalidHeader:6,NoCallback:7,InvalidUTF8:8,ExtraFieldTooLong:9,InvalidDate:10,FilenameTooLong:11,StreamFinishing:12,InvalidZipData:13,UnknownCompressionMethod:14};var C=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],I=function(t,n,r){var e=Error(n||C[t]);if(e.code=t,Error.captureStackTrace&&Error.captureStackTrace(e,I),!r)throw e;return e},U=function(t,r,e,a){var u=t.length,f=a?a.length:0;if(!u||r.f&&!r.l)return e||new n(0);var l=!e,p=l||2!=r.i,v=r.i;l&&(e=new n(3*u));var d=function(t){var r=e.length;if(t>r){var i=new n(Math.max(2*r,t));i.set(e),e=i}},g=r.f||0,m=r.p||0,b=r.b||0,w=r.l,z=r.d,C=r.m,U=r.n,F=8*u;do{if(!w){g=S(t,m,1);var E=S(t,m+1,3);if(m+=3,!E){var Z=t[(J=T(m)+4)-4]|t[J-3]<<8,q=J+Z;if(q>u){v&&I(0);break}p&&d(b+Z),e.set(t.subarray(J,q),b),r.b=b+=Z,r.p=m=8*q,r.f=g;continue}if(1==E)w=x,z=k,C=9,U=5;else if(2==E){var O=S(t,m,31)+257,G=S(t,m+10,15)+4,L=O+S(t,m+5,31)+1;m+=14;for(var H=new n(L),j=new n(19),N=0;N<G;++N)j[s[N]]=S(t,m+3*N,7);m+=3*G;var P=M(j),B=(1<<P)-1,Y=y(j,P,1);for(N=0;N<L;){var J,K=Y[S(t,m,B)];if(m+=15&K,(J=K>>4)<16)H[N++]=J;else{var Q=0,R=0;for(16==J?(R=3+S(t,m,3),m+=2,Q=H[N-1]):17==J?(R=3+S(t,m,7),m+=3):18==J&&(R=11+S(t,m,127),m+=7);R--;)H[N++]=Q}}var V=H.subarray(0,O),W=H.subarray(O);C=M(V),U=M(W),w=y(V,C,1),z=y(W,U,1)}else I(1);if(m>F){v&&I(0);break}}p&&d(b+131072);for(var X=(1<<C)-1,$=(1<<U)-1,_=m;;_=m){var tt=(Q=w[A(t,m)&X])>>4;if((m+=15&Q)>F){v&&I(0);break}if(Q||I(2),tt<256)e[b++]=tt;else{if(256==tt){_=m,w=null;break}var nt=tt-254;tt>264&&(nt=S(t,m,(1<<(it=i[N=tt-257]))-1)+h[N],m+=it);var rt=z[A(t,m)&$],et=rt>>4;if(rt||I(3),m+=15&rt,W=c[et],et>3){var it=o[et];W+=A(t,m)&(1<<it)-1,m+=it}if(m>F){v&&I(0);break}p&&d(b+131072);var ot=b+nt;if(b<W){var st=f-W,at=Math.min(W,ot);for(st+b<0&&I(3);b<at;++b)e[b]=a[st+b]}for(;b<ot;++b)e[b]=e[b-W]}}r.l=w,r.p=_,r.b=b,r.f=g,w&&(g=1,r.m=C,r.d=z,r.n=U)}while(!g);return b!=e.length&&l?D(e,0,b):e.subarray(0,b)},F=function(t,n,r){var e=n/8|0;t[e]|=r<<=7&n,t[e+1]|=r>>8},E=function(t,n,r){var e=n/8|0;t[e]|=r<<=7&n,t[e+1]|=r>>8,t[e+2]|=r>>16},Z=function(t,e){for(var i=[],o=0;o<t.length;++o)t[o]&&i.push({s:o,f:t[o]});var s=i.length,a=i.slice();if(!s)return{t:N,l:0};if(1==s){var u=new n(i[0].s+1);return u[i[0].s]=1,{t:u,l:1}}i.sort((function(t,n){return t.f-n.f})),i.push({s:-1,f:25001});var h=i[0],f=i[1],l=0,c=1,p=2;for(i[0]={s:-1,f:h.f+f.f,l:h,r:f};c!=s-1;)h=i[i[l].f<i[p].f?l++:p++],f=i[l!=c&&i[l].f<i[p].f?l++:p++],i[c++]={s:-1,f:h.f+f.f,l:h,r:f};var v=a[0].s;for(o=1;o<s;++o)a[o].s>v&&(v=a[o].s);var d=new r(v+1),g=q(i[c-1],d,0);if(g>e){o=0;var y=0,m=g-e,b=1<<m;for(a.sort((function(t,n){return d[n.s]-d[t.s]||t.f-n.f}));o<s;++o){var w=a[o].s;if(!(d[w]>e))break;y+=b-(1<<g-d[w]),d[w]=e}for(y>>=m;y>0;){var x=a[o].s;d[x]<e?y-=1<<e-d[x]++-1:++o}for(;o>=0&&y;--o){var z=a[o].s;d[z]==e&&(--d[z],++y)}g=e}return{t:new n(d),l:g}},q=function(t,n,r){return-1==t.s?Math.max(q(t.l,n,r+1),q(t.r,n,r+1)):n[t.s]=r},O=function(t){for(var n=t.length;n&&!t[--n];);for(var e=new r(++n),i=0,o=t[0],s=1,a=function(t){e[i++]=t},u=1;u<=n;++u)if(t[u]==o&&u!=n)++s;else{if(!o&&s>2){for(;s>138;s-=138)a(32754);s>2&&(a(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(a(o),--s;s>6;s-=6)a(8304);s>2&&(a(s-3<<5|8208),s=0)}for(;s--;)a(o);s=1,o=t[u]}return{c:e.subarray(0,i),n:n}},G=function(t,n){for(var r=0,e=0;e<n.length;++e)r+=t[e]*n[e];return r},L=function(t,n,r){var e=r.length,i=T(n+2);t[i]=255&e,t[i+1]=e>>8,t[i+2]=255^t[i],t[i+3]=255^t[i+1];for(var o=0;o<e;++o)t[i+o+4]=r[o];return 8*(i+4+e)},H=function(t,n,e,a,u,h,f,l,c,p,v){F(n,v++,e),++u[256];for(var d=Z(u,15),g=d.t,x=d.l,k=Z(h,15),M=k.t,S=k.l,A=O(g),T=A.c,D=A.n,C=O(M),I=C.c,U=C.n,q=new r(19),H=0;H<T.length;++H)++q[31&T[H]];for(H=0;H<I.length;++H)++q[31&I[H]];for(var j=Z(q,7),N=j.t,P=j.l,B=19;B>4&&!N[s[B-1]];--B);var Y,J,K,Q,R=p+5<<3,V=G(u,m)+G(h,b)+f,W=G(u,g)+G(h,M)+f+14+3*B+G(q,N)+2*q[16]+3*q[17]+7*q[18];if(c>=0&&R<=V&&R<=W)return L(n,v,t.subarray(c,c+p));if(F(n,v,1+(W<V)),v+=2,W<V){Y=y(g,x,0),J=g,K=y(M,S,0),Q=M;var X=y(N,P,0);for(F(n,v,D-257),F(n,v+5,U-1),F(n,v+10,B-4),v+=14,H=0;H<B;++H)F(n,v+3*H,N[s[H]]);v+=3*B;for(var $=[T,I],_=0;_<2;++_){var tt=$[_];for(H=0;H<tt.length;++H)F(n,v,X[rt=31&tt[H]]),v+=N[rt],rt>15&&(F(n,v,tt[H]>>5&127),v+=tt[H]>>12)}}else Y=w,J=m,K=z,Q=b;for(H=0;H<l;++H){var nt=a[H];if(nt>255){var rt;E(n,v,Y[257+(rt=nt>>18&31)]),v+=J[rt+257],rt>7&&(F(n,v,nt>>23&31),v+=i[rt]);var et=31&nt;E(n,v,K[et]),v+=Q[et],et>3&&(E(n,v,nt>>5&8191),v+=o[et])}else E(n,v,Y[nt]),v+=J[nt]}return E(n,v,Y[256]),v+J[256]},j=new e([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),N=new n(0),P=function(t,s,a,u,h,l){var c=l.z||t.length,v=new n(u+c+5*(1+Math.ceil(c/7e3))+h),d=v.subarray(u,v.length-h),g=l.l,y=7&(l.r||0);if(s){y&&(d[0]=l.r>>3);for(var m=j[s-1],b=m>>13,w=8191&m,x=(1<<a)-1,z=l.p||new r(32768),k=l.h||new r(x+1),M=Math.ceil(a/3),S=2*M,A=function(n){return(t[n]^t[n+1]<<M^t[n+2]<<S)&x},C=new e(25e3),I=new r(288),U=new r(32),F=0,E=0,Z=l.i||0,q=0,O=l.w||0,G=0;Z+2<c;++Z){var N=A(Z),P=32767&Z,B=k[N];if(z[P]=B,k[N]=P,O<=Z){var Y=c-Z;if((F>7e3||q>24576)&&(Y>423||!g)){y=H(t,d,0,C,I,U,E,q,G,Z-G,y),q=F=E=0,G=Z;for(var J=0;J<286;++J)I[J]=0;for(J=0;J<30;++J)U[J]=0}var K=2,Q=0,R=w,V=P-B&32767;if(Y>2&&N==A(Z-V))for(var W=Math.min(b,Y)-1,X=Math.min(32767,Z),$=Math.min(258,Y);V<=X&&--R&&P!=B;){if(t[Z+K]==t[Z+K-V]){for(var _=0;_<$&&t[Z+_]==t[Z+_-V];++_);if(_>K){if(K=_,Q=V,_>W)break;var tt=Math.min(V,_-2),nt=0;for(J=0;J<tt;++J){var rt=Z-V+J&32767,et=rt-z[rt]&32767;et>nt&&(nt=et,B=rt)}}}V+=(P=B)-(B=z[P])&32767}if(Q){C[q++]=268435456|f[K]<<18|p[Q];var it=31&f[K],ot=31&p[Q];E+=i[it]+o[ot],++I[257+it],++U[ot],O=Z+K,++F}else C[q++]=t[Z],++I[t[Z]]}}for(Z=Math.max(Z,O);Z<c;++Z)C[q++]=t[Z],++I[t[Z]];y=H(t,d,g,C,I,U,E,q,G,Z-G,y),g||(l.r=7&y|d[y/8|0]<<3,y-=7,l.h=k,l.p=z,l.i=Z,l.w=O)}else{for(Z=l.w||0;Z<c+g;Z+=65535){var st=Z+65535;st>=c&&(d[y/8|0]=g,st=c),y=L(d,y+1,t.subarray(Z,st))}l.i=c}return D(v,0,u+T(y)+h)},B=function(){for(var t=new Int32Array(256),n=0;n<256;++n){for(var r=n,e=9;--e;)r=(1&r&&-306674912)^r>>>1;t[n]=r}return t}(),Y=function(){var t=-1;return{p:function(n){for(var r=t,e=0;e<n.length;++e)r=B[255&r^n[e]]^r>>>8;t=r},d:function(){return~t}}},J=function(){var t=1,n=0;return{p:function(r){for(var e=t,i=n,o=0|r.length,s=0;s!=o;){for(var a=Math.min(s+2655,o);s<a;++s)i+=e+=r[s];e=(65535&e)+15*(e>>16),i=(65535&i)+15*(i>>16)}t=e,n=i},d:function(){return(255&(t%=65521))<<24|(65280&t)<<8|(255&(n%=65521))<<8|n>>8}}},K=function(t,r,e,i,o){if(!o&&(o={l:1},r.dictionary)){var s=r.dictionary.subarray(-32768),a=new n(s.length+t.length);a.set(s),a.set(t,s.length),t=a,o.w=s.length}return P(t,null==r.level?6:r.level,null==r.mem?o.l?Math.ceil(1.5*Math.max(8,Math.min(13,Math.log(t.length)))):20:12+r.mem,e,i,o)},Q=function(t,n){var r={};for(var e in t)r[e]=t[e];for(var e in n)r[e]=n[e];return r},R=function(t,n,r){for(var e=t(),i=""+t,o=i.slice(i.indexOf("[")+1,i.lastIndexOf("]")).replace(/\s+/g,"").split(","),s=0;s<e.length;++s){var a=e[s],u=o[s];if("function"==typeof a){n+=";"+u+"=";var h=""+a;if(a.prototype)if(-1!=h.indexOf("[native code]")){var f=h.indexOf(" ",8)+1;n+=h.slice(f,h.indexOf("(",f))}else for(var l in n+=h,a.prototype)n+=";"+u+".prototype."+l+"="+a.prototype[l];else n+=h}else r[u]=a}return n},V=[],W=function(t){var n=[];for(var r in t)t[r].buffer&&n.push((t[r]=new t[r].constructor(t[r])).buffer);return n},X=function(n,r,e,i){if(!V[e]){for(var o="",s={},a=n.length-1,u=0;u<a;++u)o=R(n[u],o,s);V[e]={c:R(n[a],o,s),e:s}}var h=Q({},V[e].e);return(0,t.default)(V[e].c+";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];onmessage="+r+"}",e,h,W(h),i)},$=function(){return[n,r,e,i,o,s,h,c,x,k,v,C,y,M,S,A,T,D,I,U,Tt,it,ot]},_=function(){return[n,r,e,i,o,s,f,p,w,m,z,b,v,j,N,y,F,E,Z,q,O,G,L,H,T,D,P,K,kt,it]},tt=function(){return[pt,gt,ct,Y,B]},nt=function(){return[vt,dt]},rt=function(){return[yt,ct,J]},et=function(){return[mt]},it=function(t){return postMessage(t,[t.buffer])},ot=function(t){return t&&{out:t.size&&new n(t.size),dictionary:t.dictionary}},st=function(t,n,r,e,i,o){var s=X(r,e,i,(function(t,n){s.terminate(),o(t,n)}));return s.postMessage([t,n],n.consume?[t.buffer]:[]),function(){s.terminate()}},at=function(t){return t.ondata=function(t,n){return postMessage([t,n],[t.buffer])},function(n){n.data.length?(t.push(n.data[0],n.data[1]),postMessage([n.data[0].length])):t.flush()}},ut=function(t,n,r,e,i,o,s){var a,u=X(t,e,i,(function(t,r){t?(u.terminate(),n.ondata.call(n,t)):Array.isArray(r)?1==r.length?(n.queuedSize-=r[0],n.ondrain&&n.ondrain(r[0])):(r[1]&&u.terminate(),n.ondata.call(n,t,r[0],r[1])):s(r)}));u.postMessage(r),n.queuedSize=0,n.push=function(t,r){n.ondata||I(5),a&&n.ondata(I(4,0,1),null,!!r),n.queuedSize+=t.length,u.postMessage([t,a=r],[t.buffer])},n.terminate=function(){u.terminate()},o&&(n.flush=function(){u.postMessage([])})},ht=function(t,n){return t[n]|t[n+1]<<8},ft=function(t,n){return(t[n]|t[n+1]<<8|t[n+2]<<16|t[n+3]<<24)>>>0},lt=function(t,n){return ft(t,n)+4294967296*ft(t,n+4)},ct=function(t,n,r){for(;r;++n)t[n]=r,r>>>=8},pt=function(t,n){var r=n.filename;if(t[0]=31,t[1]=139,t[2]=8,t[8]=n.level<2?4:9==n.level?2:0,t[9]=3,0!=n.mtime&&ct(t,4,Math.floor(new Date(n.mtime||Date.now())/1e3)),r){t[3]=8;for(var e=0;e<=r.length;++e)t[e+10]=r.charCodeAt(e)}},vt=function(t){31==t[0]&&139==t[1]&&8==t[2]||I(6,"invalid gzip data");var n=t[3],r=10;4&n&&(r+=2+(t[10]|t[11]<<8));for(var e=(n>>3&1)+(n>>4&1);e>0;e-=!t[r++]);return r+(2&n)},dt=function(t){var n=t.length;return(t[n-4]|t[n-3]<<8|t[n-2]<<16|t[n-1]<<24)>>>0},gt=function(t){return 10+(t.filename?t.filename.length+1:0)},yt=function(t,n){var r=n.level,e=0==r?0:r<6?1:9==r?3:2;if(t[0]=120,t[1]=e<<6|(n.dictionary&&32),t[1]|=31-(t[0]<<8|t[1])%31,n.dictionary){var i=J();i.p(n.dictionary),ct(t,2,i.d())}},mt=function(t,n){return(8!=(15&t[0])||t[0]>>4>7||(t[0]<<8|t[1])%31)&&I(6,"invalid zlib data"),(t[1]>>5&1)==+!n&&I(6,"invalid zlib data: "+(32&t[1]?"need":"unexpected")+" dictionary"),2+(t[1]>>3&4)};function bt(t,n){return"function"==typeof t&&(n=t,t={}),this.ondata=n,t}var wt=function(){function t(t,r){if("function"==typeof t&&(r=t,t={}),this.ondata=r,this.o=t||{},this.s={l:0,i:32768,w:32768,z:32768},this.b=new n(98304),this.o.dictionary){var e=this.o.dictionary.subarray(-32768);this.b.set(e,32768-e.length),this.s.i=32768-e.length}}return t.prototype.p=function(t,n){this.ondata(K(t,this.o,0,0,this.s),n)},t.prototype.push=function(t,r){this.ondata||I(5),this.s.l&&I(4);var e=t.length+this.s.z;if(e>this.b.length){if(e>2*this.b.length-32768){var i=new n(-32768&e);i.set(this.b.subarray(0,this.s.z)),this.b=i}var o=this.b.length-this.s.z;this.b.set(t.subarray(0,o),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(t.subarray(o),32768),this.s.z=t.length-o+32768,this.s.i=32766,this.s.w=32768}else this.b.set(t,this.s.z),this.s.z+=t.length;this.s.l=1&r,(this.s.z>this.s.w+8191||r)&&(this.p(this.b,r||!1),this.s.w=this.s.i,this.s.i-=2)},t.prototype.flush=function(){this.ondata||I(5),this.s.l&&I(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2},t}();_e.Deflate=wt;var xt=function(){return function(t,n){ut([_,function(){return[at,wt]}],this,bt.call(this,t,n),(function(t){var n=new wt(t.data);onmessage=at(n)}),6,1)}}();function zt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),st(t,n,[_],(function(t){return it(kt(t.data[0],t.data[1]))}),0,r)}function kt(t,n){return K(t,n||{},0,0)}_e.AsyncDeflate=xt,_e.deflate=zt,_e.deflateSync=kt;var Mt=function(){function t(t,r){"function"==typeof t&&(r=t,t={}),this.ondata=r;var e=t&&t.dictionary&&t.dictionary.subarray(-32768);this.s={i:0,b:e?e.length:0},this.o=new n(32768),this.p=new n(0),e&&this.o.set(e)}return t.prototype.e=function(t){if(this.ondata||I(5),this.d&&I(4),this.p.length){if(t.length){var r=new n(this.p.length+t.length);r.set(this.p),r.set(t,this.p.length),this.p=r}}else this.p=t},t.prototype.c=function(t){this.s.i=+(this.d=t||!1);var n=this.s.b,r=U(this.p,this.s,this.o);this.ondata(D(r,n,this.s.b),this.d),this.o=D(r,this.s.b-32768),this.s.b=this.o.length,this.p=D(this.p,this.s.p/8|0),this.s.p&=7},t.prototype.push=function(t,n){this.e(t),this.c(n)},t}();_e.Inflate=Mt;var St=function(){return function(t,n){ut([$,function(){return[at,Mt]}],this,bt.call(this,t,n),(function(t){var n=new Mt(t.data);onmessage=at(n)}),7,0)}}();function At(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),st(t,n,[$],(function(t){return it(Tt(t.data[0],ot(t.data[1])))}),1,r)}function Tt(t,n){return U(t,{i:2},n&&n.out,n&&n.dictionary)}_e.AsyncInflate=St,_e.inflate=At,_e.inflateSync=Tt;var Dt=function(){function t(t,n){this.c=Y(),this.l=0,this.v=1,wt.call(this,t,n)}return t.prototype.push=function(t,n){this.c.p(t),this.l+=t.length,wt.prototype.push.call(this,t,n)},t.prototype.p=function(t,n){var r=K(t,this.o,this.v&&gt(this.o),n&&8,this.s);this.v&&(pt(r,this.o),this.v=0),n&&(ct(r,r.length-8,this.c.d()),ct(r,r.length-4,this.l)),this.ondata(r,n)},t.prototype.flush=function(){wt.prototype.flush.call(this)},t}();_e.Gzip=Dt,_e.Compress=Dt;var Ct=function(){return function(t,n){ut([_,tt,function(){return[at,wt,Dt]}],this,bt.call(this,t,n),(function(t){var n=new Dt(t.data);onmessage=at(n)}),8,1)}}();function It(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),st(t,n,[_,tt,function(){return[Ut]}],(function(t){return it(Ut(t.data[0],t.data[1]))}),2,r)}function Ut(t,n){n||(n={});var r=Y(),e=t.length;r.p(t);var i=K(t,n,gt(n),8),o=i.length;return pt(i,n),ct(i,o-8,r.d()),ct(i,o-4,e),i}_e.AsyncGzip=Ct,_e.AsyncCompress=Ct,_e.gzip=It,_e.compress=It,_e.gzipSync=Ut,_e.compressSync=Ut;var Ft=function(){function t(t,n){this.v=1,this.r=0,Mt.call(this,t,n)}return t.prototype.push=function(t,r){if(Mt.prototype.e.call(this,t),this.r+=t.length,this.v){var e=this.p.subarray(this.v-1),i=e.length>3?vt(e):4;if(i>e.length){if(!r)return}else this.v>1&&this.onmember&&this.onmember(this.r-e.length);this.p=e.subarray(i),this.v=0}Mt.prototype.c.call(this,r),!this.s.f||this.s.l||r||(this.v=T(this.s.p)+9,this.s={i:0},this.o=new n(0),this.push(new n(0),r))},t}();_e.Gunzip=Ft;var Et=function(){return function(t,n){var r=this;ut([$,nt,function(){return[at,Mt,Ft]}],this,bt.call(this,t,n),(function(t){var n=new Ft(t.data);n.onmember=function(t){return postMessage(t)},onmessage=at(n)}),9,0,(function(t){return r.onmember&&r.onmember(t)}))}}();function Zt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),st(t,n,[$,nt,function(){return[qt]}],(function(t){return it(qt(t.data[0],t.data[1]))}),3,r)}function qt(t,r){var e=vt(t);return e+8>t.length&&I(6,"invalid gzip data"),U(t.subarray(e,-8),{i:2},r&&r.out||new n(dt(t)),r&&r.dictionary)}_e.AsyncGunzip=Et,_e.gunzip=Zt,_e.gunzipSync=qt;var Ot=function(){function t(t,n){this.c=J(),this.v=1,wt.call(this,t,n)}return t.prototype.push=function(t,n){this.c.p(t),wt.prototype.push.call(this,t,n)},t.prototype.p=function(t,n){var r=K(t,this.o,this.v&&(this.o.dictionary?6:2),n&&4,this.s);this.v&&(yt(r,this.o),this.v=0),n&&ct(r,r.length-4,this.c.d()),this.ondata(r,n)},t.prototype.flush=function(){wt.prototype.flush.call(this)},t}();_e.Zlib=Ot;var Gt=function(){return function(t,n){ut([_,rt,function(){return[at,wt,Ot]}],this,bt.call(this,t,n),(function(t){var n=new Ot(t.data);onmessage=at(n)}),10,1)}}();function Lt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),st(t,n,[_,rt,function(){return[Ht]}],(function(t){return it(Ht(t.data[0],t.data[1]))}),4,r)}function Ht(t,n){n||(n={});var r=J();r.p(t);var e=K(t,n,n.dictionary?6:2,4);return yt(e,n),ct(e,e.length-4,r.d()),e}_e.AsyncZlib=Gt,_e.zlib=Lt,_e.zlibSync=Ht;var jt=function(){function t(t,n){Mt.call(this,t,n),this.v=t&&t.dictionary?2:1}return t.prototype.push=function(t,n){if(Mt.prototype.e.call(this,t),this.v){if(this.p.length<6&&!n)return;this.p=this.p.subarray(mt(this.p,this.v-1)),this.v=0}n&&(this.p.length<4&&I(6,"invalid zlib data"),this.p=this.p.subarray(0,-4)),Mt.prototype.c.call(this,n)},t}();_e.Unzlib=jt;var Nt=function(){return function(t,n){ut([$,et,function(){return[at,Mt,jt]}],this,bt.call(this,t,n),(function(t){var n=new jt(t.data);onmessage=at(n)}),11,0)}}();function Pt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),st(t,n,[$,et,function(){return[Bt]}],(function(t){return it(Bt(t.data[0],ot(t.data[1])))}),5,r)}function Bt(t,n){return U(t.subarray(mt(t,n&&n.dictionary),-4),{i:2},n&&n.out,n&&n.dictionary)}_e.AsyncUnzlib=Nt,_e.unzlib=Pt,_e.unzlibSync=Bt;var Yt=function(){function t(t,n){this.o=bt.call(this,t,n)||{},this.G=Ft,this.I=Mt,this.Z=jt}return t.prototype.i=function(){var t=this;this.s.ondata=function(n,r){t.ondata(n,r)}},t.prototype.push=function(t,r){if(this.ondata||I(5),this.s)this.s.push(t,r);else{if(this.p&&this.p.length){var e=new n(this.p.length+t.length);e.set(this.p),e.set(t,this.p.length)}else this.p=t;this.p.length>2&&(this.s=31==this.p[0]&&139==this.p[1]&&8==this.p[2]?new this.G(this.o):8!=(15&this.p[0])||this.p[0]>>4>7||(this.p[0]<<8|this.p[1])%31?new this.I(this.o):new this.Z(this.o),this.i(),this.s.push(this.p,r),this.p=null)}},t}();_e.Decompress=Yt;var Jt=function(){function t(t,n){Yt.call(this,t,n),this.queuedSize=0,this.G=Et,this.I=St,this.Z=Nt}return t.prototype.i=function(){var t=this;this.s.ondata=function(n,r,e){t.ondata(n,r,e)},this.s.ondrain=function(n){t.queuedSize-=n,t.ondrain&&t.ondrain(n)}},t.prototype.push=function(t,n){this.queuedSize+=t.length,Yt.prototype.push.call(this,t,n)},t}();function Kt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),31==t[0]&&139==t[1]&&8==t[2]?Zt(t,n,r):8!=(15&t[0])||t[0]>>4>7||(t[0]<<8|t[1])%31?At(t,n,r):Pt(t,n,r)}function Qt(t,n){return 31==t[0]&&139==t[1]&&8==t[2]?qt(t,n):8!=(15&t[0])||t[0]>>4>7||(t[0]<<8|t[1])%31?Tt(t,n):Bt(t,n)}_e.AsyncDecompress=Jt,_e.decompress=Kt,_e.decompressSync=Qt;var Rt=function(t,r,e,i){for(var o in t){var s=t[o],a=r+o,u=i;Array.isArray(s)&&(u=Q(i,s[1]),s=s[0]),s instanceof n?e[a]=[s,u]:(e[a+="/"]=[new n(0),u],Rt(s,a,e,i))}},Vt="undefined"!=typeof TextEncoder&&new TextEncoder,Wt="undefined"!=typeof TextDecoder&&new TextDecoder,Xt=0;try{Wt.decode(N,{stream:!0}),Xt=1}catch(t){}var $t=function(t){for(var n="",r=0;;){var e=t[r++],i=(e>127)+(e>223)+(e>239);if(r+i>t.length)return{s:n,r:D(t,r-1)};i?3==i?(e=((15&e)<<18|(63&t[r++])<<12|(63&t[r++])<<6|63&t[r++])-65536,n+=String.fromCharCode(55296|e>>10,56320|1023&e)):n+=String.fromCharCode(1&i?(31&e)<<6|63&t[r++]:(15&e)<<12|(63&t[r++])<<6|63&t[r++]):n+=String.fromCharCode(e)}},_t=function(){function t(t){this.ondata=t,Xt?this.t=new TextDecoder:this.p=N}return t.prototype.push=function(t,r){if(this.ondata||I(5),r=!!r,this.t)return this.ondata(this.t.decode(t,{stream:!0}),r),void(r&&(this.t.decode().length&&I(8),this.t=null));this.p||I(4);var e=new n(this.p.length+t.length);e.set(this.p),e.set(t,this.p.length);var i=$t(e),o=i.s,s=i.r;r?(s.length&&I(8),this.p=null):this.p=s,this.ondata(o,r)},t}();_e.DecodeUTF8=_t;var tn=function(){function t(t){this.ondata=t}return t.prototype.push=function(t,n){this.ondata||I(5),this.d&&I(4),this.ondata(nn(t),this.d=n||!1)},t}();function nn(t,r){if(r){for(var e=new n(t.length),i=0;i<t.length;++i)e[i]=t.charCodeAt(i);return e}if(Vt)return Vt.encode(t);var o=t.length,s=new n(t.length+(t.length>>1)),a=0,u=function(t){s[a++]=t};for(i=0;i<o;++i){if(a+5>s.length){var h=new n(a+8+(o-i<<1));h.set(s),s=h}var f=t.charCodeAt(i);f<128||r?u(f):f<2048?(u(192|f>>6),u(128|63&f)):f>55295&&f<57344?(u(240|(f=65536+(1047552&f)|1023&t.charCodeAt(++i))>>18),u(128|f>>12&63),u(128|f>>6&63),u(128|63&f)):(u(224|f>>12),u(128|f>>6&63),u(128|63&f))}return D(s,0,a)}function rn(t,n){if(n){for(var r="",e=0;e<t.length;e+=16384)r+=String.fromCharCode.apply(null,t.subarray(e,e+16384));return r}if(Wt)return Wt.decode(t);var i=$t(t),o=i.s;return(r=i.r).length&&I(8),o}_e.EncodeUTF8=tn,_e.strToU8=nn,_e.strFromU8=rn;var en=function(t){return 1==t?3:t<6?2:9==t?1:0},on=function(t,n){return n+30+ht(t,n+26)+ht(t,n+28)},sn=function(t,n,r){var e=ht(t,n+28),i=rn(t.subarray(n+46,n+46+e),!(2048&ht(t,n+8))),o=n+46+e,s=ft(t,n+20),a=r&&4294967295==s?an(t,o):[s,ft(t,n+24),ft(t,n+42)],u=a[0],h=a[1],f=a[2];return[ht(t,n+10),u,h,i,o+ht(t,n+30)+ht(t,n+32),f]},an=function(t,n){for(;1!=ht(t,n);n+=4+ht(t,n+2));return[lt(t,n+12),lt(t,n+4),lt(t,n+20)]},un=function(t){var n=0;if(t)for(var r in t){var e=t[r].length;e>65535&&I(9),n+=e+4}return n},hn=function(t,n,r,e,i,o,s,a){var u=e.length,h=r.extra,f=a&&a.length,l=un(h);ct(t,n,null!=s?33639248:67324752),n+=4,null!=s&&(t[n++]=20,t[n++]=r.os),t[n]=20,n+=2,t[n++]=r.flag<<1|(o<0&&8),t[n++]=i&&8,t[n++]=255&r.compression,t[n++]=r.compression>>8;var c=new Date(null==r.mtime?Date.now():r.mtime),p=c.getFullYear()-1980;if((p<0||p>119)&&I(10),ct(t,n,p<<25|c.getMonth()+1<<21|c.getDate()<<16|c.getHours()<<11|c.getMinutes()<<5|c.getSeconds()>>1),n+=4,-1!=o&&(ct(t,n,r.crc),ct(t,n+4,o<0?-o-2:o),ct(t,n+8,r.size)),ct(t,n+12,u),ct(t,n+14,l),n+=16,null!=s&&(ct(t,n,f),ct(t,n+6,r.attrs),ct(t,n+10,s),n+=14),t.set(e,n),n+=u,l)for(var v in h){var d=h[v],g=d.length;ct(t,n,+v),ct(t,n+2,g),t.set(d,n+4),n+=4+g}return f&&(t.set(a,n),n+=f),n},fn=function(t,n,r,e,i){ct(t,n,101010256),ct(t,n+8,r),ct(t,n+10,r),ct(t,n+12,e),ct(t,n+16,i)},ln=function(){function t(t){this.filename=t,this.c=Y(),this.size=0,this.compression=0}return t.prototype.process=function(t,n){this.ondata(null,t,n)},t.prototype.push=function(t,n){this.ondata||I(5),this.c.p(t),this.size+=t.length,n&&(this.crc=this.c.d()),this.process(t,n||!1)},t}();_e.ZipPassThrough=ln;var cn=function(){function t(t,n){var r=this;n||(n={}),ln.call(this,t),this.d=new wt(n,(function(t,n){r.ondata(null,t,n)})),this.compression=8,this.flag=en(n.level)}return t.prototype.process=function(t,n){try{this.d.push(t,n)}catch(t){this.ondata(t,null,n)}},t.prototype.push=function(t,n){ln.prototype.push.call(this,t,n)},t}();_e.ZipDeflate=cn;var pn=function(){function t(t,n){var r=this;n||(n={}),ln.call(this,t),this.d=new xt(n,(function(t,n,e){r.ondata(t,n,e)})),this.compression=8,this.flag=en(n.level),this.terminate=this.d.terminate}return t.prototype.process=function(t,n){this.d.push(t,n)},t.prototype.push=function(t,n){ln.prototype.push.call(this,t,n)},t}();_e.AsyncZipDeflate=pn;var vn=function(){function t(t){this.ondata=t,this.u=[],this.d=1}return t.prototype.add=function(t){var r=this;if(this.ondata||I(5),2&this.d)this.ondata(I(4+8*(1&this.d),0,1),null,!1);else{var e=nn(t.filename),i=e.length,o=t.comment,s=o&&nn(o),a=i!=t.filename.length||s&&o.length!=s.length,u=i+un(t.extra)+30;i>65535&&this.ondata(I(11,0,1),null,!1);var h=new n(u);hn(h,0,t,e,a,-1);var f=[h],l=function(){for(var t=0,n=f;t<n.length;t++)r.ondata(null,n[t],!1);f=[]},c=this.d;this.d=0;var p=this.u.length,v=Q(t,{f:e,u:a,o:s,t:function(){t.terminate&&t.terminate()},r:function(){if(l(),c){var t=r.u[p+1];t?t.r():r.d=1}c=1}}),d=0;t.ondata=function(e,i,o){if(e)r.ondata(e,i,o),r.terminate();else if(d+=i.length,f.push(i),o){var s=new n(16);ct(s,0,134695760),ct(s,4,t.crc),ct(s,8,d),ct(s,12,t.size),f.push(s),v.c=d,v.b=u+d+16,v.crc=t.crc,v.size=t.size,c&&v.r(),c=1}else c&&l()},this.u.push(v)}},t.prototype.end=function(){var t=this;2&this.d?this.ondata(I(4+8*(1&this.d),0,1),null,!0):(this.d?this.e():this.u.push({r:function(){1&t.d&&(t.u.splice(-1,1),t.e())},t:function(){}}),this.d=3)},t.prototype.e=function(){for(var t=0,r=0,e=0,i=0,o=this.u;i<o.length;i++)e+=46+(h=o[i]).f.length+un(h.extra)+(h.o?h.o.length:0);for(var s=new n(e+22),a=0,u=this.u;a<u.length;a++){var h;hn(s,t,h=u[a],h.f,h.u,-h.c-2,r,h.o),t+=46+h.f.length+un(h.extra)+(h.o?h.o.length:0),r+=h.b}fn(s,t,this.u.length,e,r),this.ondata(null,s,!0),this.d=2},t.prototype.terminate=function(){for(var t=0,n=this.u;t<n.length;t++)n[t].t();this.d=2},t}();function dn(t,r,e){e||(e=r,r={}),"function"!=typeof e&&I(7);var i={};Rt(t,"",i,r);var o=Object.keys(i),s=o.length,a=0,u=0,h=s,f=Array(s),l=[],c=function(){for(var t=0;t<l.length;++t)l[t]()},p=function(t,n){xn((function(){e(t,n)}))};xn((function(){p=e}));var v=function(){var t=new n(u+22),r=a,e=u-a;u=0;for(var i=0;i<h;++i){var o=f[i];try{var s=o.c.length;hn(t,u,o,o.f,o.u,s);var l=30+o.f.length+un(o.extra),c=u+l;t.set(o.c,c),hn(t,a,o,o.f,o.u,s,u,o.m),a+=16+l+(o.m?o.m.length:0),u=c+s}catch(t){return p(t,null)}}fn(t,a,f.length,e,r),p(null,t)};s||v();for(var d=function(t){var n=o[t],r=i[n],e=r[0],h=r[1],d=Y(),g=e.length;d.p(e);var y=nn(n),m=y.length,b=h.comment,w=b&&nn(b),x=w&&w.length,z=un(h.extra),k=0==h.level?0:8,M=function(r,e){if(r)c(),p(r,null);else{var i=e.length;f[t]=Q(h,{size:g,crc:d.d(),c:e,f:y,m:w,u:m!=n.length||w&&b.length!=x,compression:k}),a+=30+m+z+i,u+=76+2*(m+z)+(x||0)+i,--s||v()}};if(m>65535&&M(I(11,0,1),null),k)if(g<16e4)try{M(null,kt(e,h))}catch(t){M(t,null)}else l.push(zt(e,h,M));else M(null,e)},g=0;g<h;++g)d(g);return c}function gn(t,r){r||(r={});var e={},i=[];Rt(t,"",e,r);var o=0,s=0;for(var a in e){var u=e[a],h=u[0],f=u[1],l=0==f.level?0:8,c=(M=nn(a)).length,p=f.comment,v=p&&nn(p),d=v&&v.length,g=un(f.extra);c>65535&&I(11);var y=l?kt(h,f):h,m=y.length,b=Y();b.p(h),i.push(Q(f,{size:h.length,crc:b.d(),c:y,f:M,m:v,u:c!=a.length||v&&p.length!=d,o:o,compression:l})),o+=30+c+g+m,s+=76+2*(c+g)+(d||0)+m}for(var w=new n(s+22),x=o,z=s-o,k=0;k<i.length;++k){var M;hn(w,(M=i[k]).o,M,M.f,M.u,M.c.length);var S=30+M.f.length+un(M.extra);w.set(M.c,M.o+S),hn(w,o,M,M.f,M.u,M.c.length,M.o,M.m),o+=16+S+(M.m?M.m.length:0)}return fn(w,o,i.length,z,x),w}_e.Zip=vn,_e.zip=dn,_e.zipSync=gn;var yn=function(){function t(){}return t.prototype.push=function(t,n){this.ondata(null,t,n)},t.compression=0,t}();_e.UnzipPassThrough=yn;var mn=function(){function t(){var t=this;this.i=new Mt((function(n,r){t.ondata(null,n,r)}))}return t.prototype.push=function(t,n){try{this.i.push(t,n)}catch(t){this.ondata(t,null,n)}},t.compression=8,t}();_e.UnzipInflate=mn;var bn=function(){function t(t,n){var r=this;n<32e4?this.i=new Mt((function(t,n){r.ondata(null,t,n)})):(this.i=new St((function(t,n,e){r.ondata(t,n,e)})),this.terminate=this.i.terminate)}return t.prototype.push=function(t,n){this.i.terminate&&(t=D(t,0)),this.i.push(t,n)},t.compression=8,t}();_e.AsyncUnzipInflate=bn;var wn=function(){function t(t){this.onfile=t,this.k=[],this.o={0:yn},this.p=N}return t.prototype.push=function(t,r){var e=this;if(this.onfile||I(5),this.p||I(4),this.c>0){var i=Math.min(this.c,t.length),o=t.subarray(0,i);if(this.c-=i,this.d?this.d.push(o,!this.c):this.k[0].push(o),(t=t.subarray(i)).length)return this.push(t,r)}else{var s=0,a=0,u=void 0,h=void 0;this.p.length?t.length?((h=new n(this.p.length+t.length)).set(this.p),h.set(t,this.p.length)):h=this.p:h=t;for(var f=h.length,l=this.c,c=l&&this.d,p=function(){var t,n=ft(h,a);if(67324752==n){s=1,u=a,v.d=null,v.c=0;var r=ht(h,a+6),i=ht(h,a+8),o=2048&r,c=8&r,p=ht(h,a+26),d=ht(h,a+28);if(f>a+30+p+d){var g=[];v.k.unshift(g),s=2;var y,m=ft(h,a+18),b=ft(h,a+22),w=rn(h.subarray(a+30,a+=30+p),!o);4294967295==m?(t=c?[-2]:an(h,a),m=t[0],b=t[1]):c&&(m=-1),a+=d,v.c=m;var x={name:w,compression:i,start:function(){if(x.ondata||I(5),m){var t=e.o[i];t||x.ondata(I(14,"unknown compression type "+i,1),null,!1),(y=m<0?new t(w):new t(w,m,b)).ondata=function(t,n,r){x.ondata(t,n,r)};for(var n=0,r=g;n<r.length;n++)y.push(r[n],!1);e.k[0]==g&&e.c?e.d=y:y.push(N,!0)}else x.ondata(null,N,!0)},terminate:function(){y&&y.terminate&&y.terminate()}};m>=0&&(x.size=m,x.originalSize=b),v.onfile(x)}return"break"}if(l){if(134695760==n)return u=a+=12+(-2==l&&8),s=3,v.c=0,"break";if(33639248==n)return u=a-=4,s=3,v.c=0,"break"}},v=this;a<f-4&&"break"!==p();++a);if(this.p=N,l<0){var d=h.subarray(0,s?u-12-(-2==l&&8)-(134695760==ft(h,u-16)&&4):a);c?c.push(d,!!s):this.k[+(2==s)].push(d)}if(2&s)return this.push(h.subarray(a),r);this.p=h.subarray(a)}r&&(this.c&&I(13),this.p=null)},t.prototype.register=function(t){this.o[t.compression]=t},t}();_e.Unzip=wn;var xn="function"==typeof queueMicrotask?queueMicrotask:"function"==typeof setTimeout?setTimeout:function(t){t()};function zn(t,r,e){e||(e=r,r={}),"function"!=typeof e&&I(7);var i=[],o=function(){for(var t=0;t<i.length;++t)i[t]()},s={},a=function(t,n){xn((function(){e(t,n)}))};xn((function(){a=e}));for(var u=t.length-22;101010256!=ft(t,u);--u)if(!u||t.length-u>65558)return a(I(13,0,1),null),o;var h=ht(t,u+8);if(h){var f=h,l=ft(t,u+16),c=4294967295==l||65535==f;if(c){var p=ft(t,u-12);(c=101075792==ft(t,p))&&(f=h=ft(t,p+32),l=ft(t,p+48))}for(var v=r&&r.filter,d=function(r){var e=sn(t,l,c),u=e[0],f=e[1],p=e[2],d=e[3],g=e[4],y=on(t,e[5]);l=g;var m=function(t,n){t?(o(),a(t,null)):(n&&(s[d]=n),--h||a(null,s))};if(!v||v({name:d,size:f,originalSize:p,compression:u}))if(u)if(8==u){var b=t.subarray(y,y+f);if(p<524288||f>.8*p)try{m(null,Tt(b,{out:new n(p)}))}catch(t){m(t,null)}else i.push(At(b,{size:p},m))}else m(I(14,"unknown compression type "+u,1),null);else m(null,D(t,y,y+f));else m(null,null)},g=0;g<f;++g)d()}else a(null,{});return o}function kn(t,r){for(var e={},i=t.length-22;101010256!=ft(t,i);--i)(!i||t.length-i>65558)&&I(13);var o=ht(t,i+8);if(!o)return{};var s=ft(t,i+16),a=4294967295==s||65535==o;if(a){var u=ft(t,i-12);(a=101075792==ft(t,u))&&(o=ft(t,u+32),s=ft(t,u+48))}for(var h=r&&r.filter,f=0;f<o;++f){var l=sn(t,s,a),c=l[0],p=l[1],v=l[2],d=l[3],g=l[4],y=on(t,l[5]);s=g,h&&!h({name:d,size:p,originalSize:v,compression:c})||(c?8==c?e[d]=Tt(t.subarray(y,y+p),{out:new n(v)}):I(14,"unknown compression type "+c):e[d]=D(t,y,y+p))}return e}_e.unzip=zn,_e.unzipSync=kn;return _e});
},
"pages/bills/bills.js": function(module, exports, require) {
const store = require('../../utils/store.js');
const fmt = require('../../utils/format.js');
const present = require('../../utils/present.js');

Page({
  data: {
    ready: false,
    hasData: false,
    months: [],
    totalDays: 0,
    pendingCount: 0,
    totalExpense: '¥0.00',
    totalIncome: '¥0.00'
  },

  onShow() {
    this.load();
  },

  load() {
    const today = fmt.chinaTodayString();
    const days = store.getDays();
    let totalExpenseCents = 0;
    let totalIncomeCents = 0;
    let pendingCount = 0;
    const monthMap = {};
    const months = [];
    days.forEach((raw) => {
      const day = present.decorateSummary(raw, today);
      totalExpenseCents += raw.expenseCents || 0;
      totalIncomeCents += raw.incomeCents || 0;
      pendingCount += raw.pendingCount || 0;
      const key = raw.date.slice(0, 7);
      if (!monthMap[key]) {
        monthMap[key] = { key, label: fmt.monthLabel(key), days: [], count: 0, txCount: 0 };
        months.push(monthMap[key]);
      }
      monthMap[key].days.push(day);
      monthMap[key].count++;
      monthMap[key].txCount += raw.count || 0;
    });
    this.setData({
      ready: true,
      hasData: days.length > 0,
      months,
      totalDays: days.length,
      pendingCount,
      totalExpense: fmt.formatCurrency(totalExpenseCents),
      totalIncome: fmt.formatCurrency(totalIncomeCents)
    });
  },

  goDay(e) {
    const date = e.currentTarget.dataset.date;
    if (!date) return;
    wx.navigateTo({ url: '/pages/day/day?date=' + encodeURIComponent(date) });
  },

  goImport() {
    wx.switchTab({ url: '/pages/import/import' });
  },

  goExport() {
    wx.navigateTo({ url: '/pages/export/export' });
  }
});

},
"pages/categories/categories.js": function(module, exports, require) {
const store = require('../../utils/store.js');
const present = require('../../utils/present.js');
const { PALETTE, CATEGORY_ICONS } = require('../../utils/constants.js');

Page({
  data: {
    ready: false,
    categories: [],
    usedCount: 0,
    palette: PALETTE,
    icons: CATEGORY_ICONS,
    sheetOpen: false,
    editing: false,
    sheetTitle: '新建分类',
    saving: false,
    error: '',
    form: { id: '', name: '', icon: '🍜', color: 'coral' }
  },

  onShow() {
    this.load();
  },

  load() {
    const categories = store.getCategories();
    const usage = store.getCategoryUsage();
    let usedCount = 0;
    Object.keys(usage).forEach((key) => { usedCount += usage[key]; });
    const decorated = present.decorateCategories(categories, usage).map((cat, index) => Object.assign({}, cat, {
      _canUp: index > 0,
      _canDown: index < categories.length - 1
    }));
    this.setData({ ready: true, categories: decorated, usedCount });
  },

  openNew() {
    this._saving = false;
    this.setData({
      sheetOpen: true,
      editing: false,
      sheetTitle: '新建分类',
      saving: false,
      error: '',
      form: { id: '', name: '', icon: '🍜', color: 'coral' }
    });
  },

  openEdit(e) {
    const id = e.currentTarget.dataset.id;
    const cat = store.getCategories().filter((item) => item.id === id)[0];
    if (!cat) return;
    this._saving = false;
    this.setData({
      sheetOpen: true,
      editing: true,
      sheetTitle: '编辑分类',
      saving: false,
      error: '',
      form: { id: cat.id, name: cat.name, icon: cat.icon, color: cat.color }
    });
  },

  closeSheet() {
    if (this._saving) return;
    this.setData({ sheetOpen: false, error: '' });
  },

  noop() {},

  onNameInput(e) {
    this.setData({ 'form.name': e.detail.value, error: '' });
  },

  onPickIcon(e) {
    this.setData({ 'form.icon': e.currentTarget.dataset.icon });
  },

  onPickColor(e) {
    this.setData({ 'form.color': e.currentTarget.dataset.color });
  },

  onSave() {
    if (this._saving) return;
    const form = this.data.form;
    const editing = this.data.editing;
    this._saving = true;
    this.setData({ saving: true, error: '' });
    try {
      if (editing) {
        store.updateCategory(form.id, { name: form.name, icon: form.icon, color: form.color });
      } else {
        store.addCategory({ name: form.name, icon: form.icon, color: form.color });
      }
      this._saving = false;
      this.setData({ saving: false, sheetOpen: false });
      this.load();
      wx.showToast({ title: editing ? '修改已保存' : '新分类已创建', icon: 'success' });
    } catch (err) {
      this._saving = false;
      this.setData({ saving: false, error: (err && err.userMessage) || '保存失败，请再试一次' });
    }
  },

  onDelete() {
    if (!this.data.editing || this._saving) return;
    const form = this.data.form;
    const current = this.data.categories.filter((item) => item.id === form.id)[0];
    const used = current ? current._usage : 0;
    const content = used > 0
      ? '已有 ' + used + ' 笔账单归在「' + form.name + '」。删除后它们会回到“待分类”，需要重新归类。'
      : '删除后无法恢复。其他分类和账单不受影响。';
    wx.showModal({
      title: '删除「' + form.name + '」？',
      content,
      confirmText: '删除',
      confirmColor: '#B55237',
      cancelText: '再想想',
      success: (res) => {
        if (!res.confirm) return;
        try {
          const result = store.deleteCategory(form.id);
          this._saving = false;
          this.setData({ saving: false, sheetOpen: false });
          this.load();
          wx.showToast({
            title: result.resetCount ? result.resetCount + ' 笔回到待分类' : '分类已删除',
            icon: 'none'
          });
        } catch (err) {
          this.setData({ error: (err && err.userMessage) || '删除失败，请再试一次' });
        }
      }
    });
  },

  move(e) {
    const id = e.currentTarget.dataset.id;
    const offset = Number(e.currentTarget.dataset.dir);
    if (!id || !offset) return;
    if (store.moveCategory(id, offset)) this.load();
  }
});

},
"pages/day/day.js": function(module, exports, require) {
const store = require('../../utils/store.js');
const fmt = require('../../utils/format.js');
const present = require('../../utils/present.js');

Page({
  data: {
    ready: false,
    date: '',
    summary: null,
    transactions: [],
    hasPending: false,
    pendingCount: 0,
    isEmpty: false
  },

  onLoad(options) {
    this._date = decodeURIComponent((options && options.date) || '');
    wx.setNavigationBarTitle({ title: '账单明细' });
  },

  onShow() {
    this.load();
  },

  load() {
    const date = this._date;
    if (!date || fmt.parseDateOnly(date) === null) {
      this.setData({ ready: true, isEmpty: true });
      return;
    }
    const today = fmt.chinaTodayString();
    const raw = store.getDay(date);
    const summaryRaw = store.getSummary(date);
    if (!raw.length || !summaryRaw) {
      wx.setNavigationBarTitle({ title: fmt.dateTitle(date, today) + '的账单' });
      this.setData({
        ready: true,
        date,
        summary: null,
        transactions: [],
        hasPending: false,
        pendingCount: 0,
        isEmpty: true
      });
      return;
    }
    const categories = store.getCategories();
    const summary = present.decorateSummary(summaryRaw, today);
    wx.setNavigationBarTitle({ title: summary._dateTitle + '的账单' });
    this.setData({
      ready: true,
      date,
      summary,
      transactions: raw.map((tx) => present.decorateTransaction(tx, categories, today)),
      hasPending: summary.pendingCount > 0,
      pendingCount: summary.pendingCount,
      isEmpty: false
    });
  },

  startReview() {
    if (this.data.isEmpty) return;
    wx.navigateTo({
      url: '/pages/review/review?date=' + encodeURIComponent(this.data.date) + '&from=day'
    });
  },

  editReview() {
    if (this.data.isEmpty) return;
    wx.navigateTo({
      url: '/pages/review/review?date=' + encodeURIComponent(this.data.date) + '&mode=edit&from=day'
    });
  },

  onTapTx(e) {
    const id = e.currentTarget.dataset.id;
    const tx = this.data.transactions.filter((item) => item.id === id)[0];
    if (!tx) return;
    const base = '/pages/review/review?date=' + encodeURIComponent(this.data.date) +
      '&from=day&id=' + encodeURIComponent(id);
    if (tx._isPending) {
      wx.navigateTo({ url: base });
    } else {
      wx.navigateTo({ url: base + '&mode=edit' });
    }
  },

  goImport() {
    wx.switchTab({ url: '/pages/import/import' });
  },

  goHome() {
    wx.switchTab({ url: '/pages/home/home' });
  }
});

},
"pages/export/export.js": function(module, exports, require) {
const store = require('../../utils/store.js');
const xlsx = require('../../utils/xlsx.js');

const SCOPE_TITLES = {
  all: '全部账单',
  classified: '仅已分类',
  pending: '仅待分类'
};

Page({
  data: {
    ready: false,
    hasData: false,
    totalCount: 0,
    classifiedCount: 0,
    pendingCount: 0,
    dayCount: 0,
    scopes: [],
    selectedScope: 'all',
    selectedCount: 0,
    canExport: false,
    exporting: false,
    canShare: false,
    fileName: xlsx.FILE_NAME
  },

  onLoad() {
    this._exporting = false;
    this.setData({
      canShare: typeof wx.shareFileMessage === 'function',
      fileName: xlsx.FILE_NAME
    });
  },

  onShow() {
    this.load();
  },

  load() {
    try {
      const days = store.getDays();
      let all = [];
      days.forEach((day) => { all = all.concat(store.getDay(day.date)); });
      this._all = all;
      this._categories = store.getCategories();
      const classified = all.filter((tx) => tx.categoryId);
      const pending = all.filter((tx) => !tx.categoryId);
      const scopes = [
        {
          id: 'all',
          title: '全部账单',
          desc: '含待分类，一笔都不落',
          count: all.length,
          enabled: all.length > 0
        },
        {
          id: 'classified',
          title: '仅已分类',
          desc: '只要已经选好分类的',
          count: classified.length,
          enabled: classified.length > 0
        },
        {
          id: 'pending',
          title: '仅待分类',
          desc: '把还没分好的单独带走',
          count: pending.length,
          enabled: pending.length > 0
        }
      ];
      let selected = this.data.selectedScope || 'all';
      const chosen = scopes.filter((item) => item.id === selected)[0];
      if (!chosen || !chosen.enabled) selected = 'all';
      const chosenNow = scopes.filter((item) => item.id === selected)[0];
      this.setData({
        ready: true,
        hasData: all.length > 0,
        totalCount: all.length,
        classifiedCount: classified.length,
        pendingCount: pending.length,
        dayCount: days.length,
        scopes,
        selectedScope: selected,
        selectedCount: chosenNow ? chosenNow.count : 0,
        canExport: !!chosenNow && chosenNow.count > 0 && !this._exporting
      });
    } catch (err) {
      console.error('导出页读取本地数据失败', err);
      this.setData({ ready: true, hasData: false });
      wx.showToast({ title: '本地数据读取失败', icon: 'none' });
    }
  },

  onSelectScope(e) {
    if (this._exporting) return;
    const id = e.currentTarget.dataset.id;
    const scope = this.data.scopes.filter((item) => item.id === id)[0];
    if (!scope) return;
    if (!scope.enabled) {
      wx.showToast({ title: '这个范围里还没有账单', icon: 'none' });
      return;
    }
    this.setData({
      selectedScope: id,
      selectedCount: scope.count,
      canExport: scope.count > 0
    });
  },

  _listForScope(scope) {
    const all = this._all || [];
    if (scope === 'classified') return all.filter((tx) => tx.categoryId);
    if (scope === 'pending') return all.filter((tx) => !tx.categoryId);
    return all.slice();
  },

  _scopeLabel(scope) {
    return SCOPE_TITLES[scope] || '全部账单';
  },

  _finishRun() {
    this._exporting = false;
    wx.hideLoading();
    this.setData({
      exporting: false,
      canExport: this.data.selectedCount > 0
    });
  },

  _runExport() {
    const scope = this.data.selectedScope;
    const list = this._listForScope(scope);
    if (!list.length) {
      return Promise.reject({ userMessage: '请选择一个有账单的导出范围。' });
    }
    this._exporting = true;
    this.setData({ exporting: true, canExport: false });
    wx.showLoading({ title: '正在生成表格…', mask: true });
    return new Promise((resolve, reject) => {
      let built;
      try {
        built = xlsx.buildClassifiedWorkbook(list, this._categories || [], {
          generatedAt: Date.now(),
          scopeLabel: this._scopeLabel(scope)
        });
      } catch (err) {
        reject(err);
        return;
      }
      try {
        const bytes = built.bytes;
        const data = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
        const base = wx.env && wx.env.USER_DATA_PATH ? wx.env.USER_DATA_PATH : '';
        const filePath = base + '/' + built.fileName;
        wx.getFileSystemManager().writeFile({
          filePath,
          data,
          success: () => resolve({ filePath, out: built }),
          fail: (err) => {
            console.error('写入导出文件失败', err);
            reject({ userMessage: '没有把文件写到本机，可能是本机存储空间不足。请清理一些小程序缓存后再试。' });
          }
        });
      } catch (err) {
        reject(err);
      }
    }).then((result) => {
      this._finishRun();
      return result;
    }, (err) => {
      this._finishRun();
      throw err;
    });
  },

  _failMessage(err) {
    if (err && err.userMessage) return err.userMessage;
    return '生成或保存表格时遇到了问题，请稍后再试。';
  },

  _showExportError(err) {
    console.error('导出分类账单失败', err);
    wx.showModal({
      title: '没有导出成功',
      content: this._failMessage(err),
      showCancel: false,
      confirmText: '知道了'
    });
  },

  _showOpenError() {
    wx.showModal({
      title: '文件已生成，但没能打开预览',
      content: this.data.canShare
        ? '表格已经保存在本机。请关闭这个提示后，点“直接发送到微信聊天”，发给自己再用电脑 Excel 或手机 WPS 打开。'
        : '表格已经保存到本机文件里，但当前微信版本没能打开预览。请更新微信后再试。',
      showCancel: false,
      confirmText: '知道了'
    });
  },

  exportAndOpen() {
    if (this._exporting || !this.data.canExport) return;
    this._runExport().then((result) => {
      if (typeof wx.openDocument !== 'function') {
        this._showOpenError();
        return;
      }
      wx.openDocument({
        filePath: result.filePath,
        fileType: 'xlsx',
        showMenu: true,
        fail: (err) => {
          console.error('打开导出文件失败', err);
          this._showOpenError();
        }
      });
    }).catch((err) => this._showExportError(err));
  },

  shareToChat() {
    if (this._exporting || !this.data.canExport) return;
    if (typeof wx.shareFileMessage !== 'function') {
      wx.showModal({
        title: '当前微信版本不支持直接转发',
        content: '请点“导出并打开 .xlsx”，打开后点右上角 … 转发到聊天或保存。',
        showCancel: false,
        confirmText: '知道了'
      });
      return;
    }
    this._runExport().then((result) => {
      wx.shareFileMessage({
        filePath: result.filePath,
        fileName: result.out.fileName,
        success: () => {
          wx.showToast({ title: '已打开发送面板', icon: 'none' });
        },
        fail: (err) => {
          if (err && /cancel/i.test(err.errMsg || '')) return;
          console.error('直接转发导出文件失败', err);
          this._showExportError({
            userMessage: '没有打开发送面板，可以改用“导出并打开 .xlsx”，再从右上角 … 转发或保存。'
          });
        }
      });
    }).catch((err) => this._showExportError(err));
  },

  goImport() {
    wx.switchTab({ url: '/pages/import/import' });
  }
});

},
"pages/home/home.js": function(module, exports, require) {
const store = require('../../utils/store.js');
const fmt = require('../../utils/format.js');
const present = require('../../utils/present.js');

Page({
  data: {
    ready: false,
    today: '',
    dateHeadline: '',
    greeting: '',
    hasData: false,
    hasPending: false,
    heroTitle: '',
    heroSub: '',
    pendingCount: 0,
    pendingCentsText: '¥0.00',
    todayHasData: false,
    todayDecor: null,
    recentDays: [],
    latestDay: null,
    totalDays: 0
  },

  onShow() {
    this.load();
  },

  load() {
    try {
      const today = fmt.chinaTodayString();
      const todayParts = fmt.parseDateOnly(today);
      const days = store.getDays();
      const pending = store.totalPending();
      const todayDecor = present.decorateSummary(store.getSummary(today), today);
      const recentDays = days.slice(0, 4).map((day) => present.decorateSummary(day, today));
      const hasPending = pending.count > 0;
      let heroTitle = '';
      let heroSub = '';
      if (hasPending) {
        heroTitle = '账单，等你分一分';
        if (todayDecor && todayDecor.pendingCount > 0) {
          heroSub = '今天先来。不用急着一次做完，一笔一笔选就好。';
        } else if (recentDays.length) {
          heroSub = '从最近导入的 ' + recentDays[0]._dateTitle + ' 开始，一笔一笔选。';
        }
      } else {
        heroTitle = '每一笔，都有了去处。';
        heroSub = '今天和以前导入的账单，全部归类完成。';
      }
      this.setData({
        ready: true,
        today,
        dateHeadline: todayParts.m + '月' + todayParts.d + '日 · ' + fmt.weekdayOf(today),
        greeting: fmt.greeting(),
        hasData: days.length > 0,
        hasPending,
        heroTitle,
        heroSub,
        pendingCount: pending.count,
        pendingCentsText: fmt.formatCurrency(pending.cents),
        todayHasData: !!todayDecor,
        todayDecor,
        recentDays,
        latestDay: recentDays[0] || null,
        totalDays: days.length
      });
    } catch (err) {
      console.error(err);
      this.setData({ ready: true });
      wx.showToast({ title: '本地数据读取失败', icon: 'none' });
      return;
    }

    const app = getApp();
    const pendingCount = this.data.pendingCount;
    if (pendingCount > 0 && store.getSetting('autoReviewOnOpen') && !app.globalData.autoReviewShown) {
      app.globalData.autoReviewShown = true;
      wx.navigateTo({ url: '/pages/review/review' });
    }
  },

  goReview() {
    const app = getApp();
    app.globalData.autoReviewShown = true;
    wx.navigateTo({ url: '/pages/review/review' });
  },

  goImport() {
    wx.switchTab({ url: '/pages/import/import' });
  },

  goBills() {
    wx.switchTab({ url: '/pages/bills/bills' });
  },

  goDay(e) {
    const date = e.currentTarget.dataset.date;
    if (!date) return;
    wx.navigateTo({ url: '/pages/day/day?date=' + encodeURIComponent(date) });
  }
});

},
"pages/import/import.js": function(module, exports, require) {
const store = require('../../utils/store.js');
const present = require('../../utils/present.js');
const { parseBillFile } = require('../../utils/parse.js');

Page({
  data: {
    ready: false,
    importing: false,
    autoReview: true,
    history: [],
    hasHistory: false,
    dayCount: 0,
    storedCount: 0,
    pendingCount: 0
  },

  onShow() {
    this.load();
  },

  load() {
    const days = store.getDays();
    let storedCount = 0;
    days.forEach((day) => { storedCount += day.count || 0; });
    const history = store.getImportHistory().map(present.decorateImport);
    this.setData({
      ready: true,
      autoReview: !!store.getSetting('autoReviewOnOpen'),
      history,
      hasHistory: history.length > 0,
      dayCount: days.length,
      storedCount,
      pendingCount: store.totalPending().count
    });
  },

  onAutoChange(e) {
    const enabled = !!e.detail.value;
    store.setSetting('autoReviewOnOpen', enabled);
    this.setData({ autoReview: enabled });
    wx.showToast({
      title: enabled ? '打开时会自动接着问' : '打开时不再自动进入',
      icon: 'none'
    });
  },

  chooseBill() {
    if (this._reading) return;
    wx.chooseMessageFile({
      count: 1,
      type: 'file',
      success: (res) => {
        const file = res.tempFiles && res.tempFiles[0];
        if (file) this.importFile(file);
      },
      fail: (err) => {
        if (err && /cancel/.test(err.errMsg || '')) return;
        wx.showToast({ title: '没有选到文件，请再试一次', icon: 'none' });
      }
    });
  },

  importFile(file) {
    const name = file.name || '微信支付账单';
    const path = file.path || file.tempFilePath;
    if (!path) {
      wx.showToast({ title: '没有拿到文件，请重新选择', icon: 'none' });
      return;
    }
    if (Number(file.size) > 20 * 1024 * 1024) {
      wx.showModal({
        title: '文件有点大',
        content: '请选择 20MB 以内的微信支付个人账单文件。通常一份账单只有几百 KB 到几 MB。',
        showCancel: false,
        confirmText: '知道了'
      });
      return;
    }
    this._reading = true;
    this.setData({ importing: true });
    wx.showLoading({ title: '正在读账单…', mask: true });
    try {
      const bytes = wx.getFileSystemManager().readFileSync(path);
      const parsed = parseBillFile({ bytes, fileName: name });
      const report = store.importParsed(parsed, { name, size: file.size });
      wx.hideLoading();
      this._reading = false;
      this.setData({ importing: false });
      this.load();
      // 文件刚刚读完，用户已经看到了结果；本次会话不再由首页重复拉进分类。
      getApp().globalData.autoReviewShown = true;
      this.showReport(report);
    } catch (err) {
      wx.hideLoading();
      this._reading = false;
      this.setData({ importing: false });
      this.showImportError(err);
    }
  },

  showImportError(err) {
    console.error('导入账单失败', err);
    const message = (err && (err.userMessage || err.message)) || '没有读懂这份文件。请确认它是微信支付“用于个人对账”导出的原始 .xlsx 或 .csv 文件。';
    wx.showModal({
      title: '这份账单没读进来',
      content: message,
      showCancel: false,
      confirmText: '知道了'
    });
  },

  showReport(report) {
    const lines = [];
    lines.push('读取 ' + report.transactionCount + ' 笔交易。');
    lines.push('账单日期：' + report.fromDate + ' 至 ' + report.toDate + '。');
    if (report.addedCount > 0) lines.push('新增 ' + report.addedCount + ' 笔，等待你逐笔分类。');
    else lines.push('没有新增记录，已经在库里的账单不会重复记账。');
    if (report.existingCount > 0 && report.addedCount > 0) {
      lines.push('另有 ' + report.existingCount + ' 笔以前导入过，分类结果保持不变。');
    } else if (report.existingCount > 0 && report.addedCount === 0) {
      lines.push('已存在的分类结果保持不变。');
    }
    if (report.invalidCount > 0) lines.push('跳过 ' + report.invalidCount + ' 行无法识别或重复的内容。');
    const hasPending = report.pendingTotalAfter > 0;
    wx.showModal({
      title: '账单读进来了',
      content: lines.join('\n'),
      showCancel: hasPending,
      confirmText: hasPending ? '开始分类' : '好的',
      cancelText: '稍后',
      confirmColor: '#1B6B56',
      success: (res) => {
        if (hasPending && res.confirm) {
          wx.navigateTo({ url: '/pages/review/review' });
        }
      }
    });
  },

  clearData() {
    if (this.data.storedCount === 0) {
      wx.showToast({ title: '还没有账单记录', icon: 'none' });
      return;
    }
    wx.showModal({
      title: '清空本机账单记录？',
      content: '将删除本机保存的 ' + this.data.storedCount + ' 笔账单及其分类结果，自定义分类目录会保留。此操作无法撤销。',
      confirmText: '清空',
      confirmColor: '#B55237',
      cancelText: '取消',
      success: (res) => {
        if (!res.confirm) return;
        try {
          const result = store.clearTransactions();
          getApp().globalData.autoReviewShown = true;
          this.load();
          wx.showToast({ title: '已清空 ' + result.removedCount + ' 笔', icon: 'none' });
        } catch (err) {
          console.error(err);
          wx.showToast({ title: '清空失败，请再试一次', icon: 'none' });
        }
      }
    });
  },

  goExport() {
    wx.navigateTo({ url: '/pages/export/export' });
  }
});

},
"pages/review/review.js": function(module, exports, require) {
const store = require('../../utils/store.js');
const fmt = require('../../utils/format.js');
const present = require('../../utils/present.js');

Page({
  data: {
    ready: false,
    completed: false,
    isEdit: false,
    categories: [],
    current: null,
    index: 0,
    total: 0,
    progressPercent: 0,
    pickedId: '',
    busy: false,
    scopeLabel: '',
    remaining: 0,
    changedCount: 0,
    completionEyebrow: '',
    completionTitle: '',
    completionCopy: '',
    primaryLabel: ''
  },

  onLoad(options) {
    const opts = options || {};
    this._edit = opts.mode === 'edit';
    this._fromDay = opts.from === 'day';
    this._date = opts.date ? decodeURIComponent(opts.date) : '';
    const startId = opts.id ? decodeURIComponent(opts.id) : '';
    this._timer = null;
    this._busy = false;
    this._touched = {};
    this._touchedCount = 0;
    this._categories = store.getCategories();
    wx.setNavigationBarTitle({ title: this._edit ? '修改分类' : '逐笔分类' });

    let queue;
    if (this._edit) queue = this._date ? store.getDay(this._date).slice() : [];
    else if (this._date) queue = store.getPending(this._date);
    else queue = store.getPending();
    this._queue = queue;
    this._index = 0;
    if (startId) {
      const found = queue.findIndex((tx) => tx.id === startId);
      if (found >= 0) this._index = found;
    }

    const today = fmt.chinaTodayString();
    let scopeLabel = '全部待分类';
    if (this._edit) scopeLabel = '修改分类';
    else if (this._date) scopeLabel = fmt.dateTitle(this._date, today) + '的待分类';
    this.setData({
      categories: this._categories,
      isEdit: this._edit,
      scopeLabel
    });
    if (!queue.length) {
      this._finish();
    } else {
      this._renderCurrent();
    }
  },

  onUnload() {
    if (this._timer) clearTimeout(this._timer);
    this._timer = null;
  },

  _scrollTop() {
    wx.pageScrollTo({ scrollTop: 0, duration: 0, fail() {} });
  },

  _renderCurrent() {
    this._busy = false;
    const raw = this._queue[this._index];
    const current = present.decorateTransaction(raw, this._categories, fmt.chinaTodayString());
    this.setData({
      ready: true,
      completed: false,
      current,
      index: this._index + 1,
      total: this._queue.length,
      progressPercent: Math.round(((this._index + 1) / this._queue.length) * 100),
      pickedId: '',
      busy: false
    });
    this._scrollTop();
  },

  onChooseCategory(e) {
    if (this._busy || this.data.completed) return;
    const categoryId = e.currentTarget.dataset.id;
    const category = this._categories.filter((item) => item.id === categoryId)[0];
    const raw = this._queue[this._index];
    if (!category || !raw) return;
    this._busy = true;
    let saved;
    try {
      saved = store.classifyTransaction(raw.tradeDate, raw.id, categoryId);
    } catch (err) {
      this._busy = false;
      wx.showToast({ title: (err && err.userMessage) || '保存失败，请再试一次', icon: 'none' });
      return;
    }
    Object.assign(raw, saved);
    if (!this._touched[raw.id]) {
      this._touched[raw.id] = true;
      this._touchedCount++;
    }
    // 先让被选中的分类亮一下，再自动翻到下一笔；这个短暂停顿也避免连点误触下一笔。
    this.setData({
      busy: true,
      pickedId: categoryId,
      current: present.decorateTransaction(raw, this._categories, fmt.chinaTodayString())
    });
    this._timer = setTimeout(() => {
      this._timer = null;
      if (this._index + 1 < this._queue.length) {
        this._index++;
        this._renderCurrent();
      } else {
        this._finish();
      }
    }, 230);
  },

  onSkip() {
    if (this._busy || this.data.completed) return;
    if (this._index + 1 < this._queue.length) {
      this._index++;
      this._renderCurrent();
    } else {
      this._finish();
    }
  },

  onPrev() {
    if (this._busy || this.data.completed || this._index <= 0) return;
    this._index--;
    this._renderCurrent();
  },

  _finish() {
    if (this._timer) clearTimeout(this._timer);
    this._timer = null;
    this._busy = false;
    const isEdit = this._edit;
    const remaining = isEdit ? 0 : (this._date ? store.getPending(this._date).length : store.getPending().length);
    const touched = this._touchedCount;
    let eyebrow = 'ALL CLEAR';
    let title = '';
    let copy = '';
    let primaryLabel = '';
    if (isEdit) {
      if (!this._queue.length) {
        eyebrow = 'OOPS';
        title = '没有找到这笔账单。';
        copy = '它可能已经被清空了，返回明细看看吧。';
      } else if (touched > 0) {
        eyebrow = 'UPDATED';
        title = '改好了。';
        copy = '新的分类已经保存在本机。';
      } else {
        eyebrow = 'ALL SET';
        title = '没有改动。';
        copy = '每一笔都保持原来的分类。';
      }
      primaryLabel = '返回明细';
    } else if (remaining === 0) {
      eyebrow = 'ALL CLEAR';
      if (this._queue.length === 0) {
        title = '没有待分类的账单。';
        copy = '今天的、以前的，每一笔都已经有了去处。';
      } else {
        title = this._date ? '这一天的账，理清了。' : '每一笔，都有了去处。';
        copy = '你为 ' + touched + ' 笔账单选了分类。';
      }
      primaryLabel = this._fromDay ? '返回明细' : '回到今日';
    } else {
      eyebrow = 'TAKE A BREATH';
      title = '这一轮，先到这儿。';
      copy = '已确认 ' + touched + ' 笔，还有 ' + remaining + ' 笔等你回来。';
      primaryLabel = this._fromDay ? '返回明细' : '先回今日';
    }
    this.setData({
      ready: true,
      completed: true,
      current: null,
      busy: false,
      pickedId: '',
      remaining,
      changedCount: touched,
      completionEyebrow: eyebrow,
      completionTitle: title,
      completionCopy: copy,
      primaryLabel
    });
    this._scrollTop();
  },

  continueRemaining() {
    if (this._busy) return;
    this._queue = this._date ? store.getPending(this._date) : store.getPending();
    this._index = 0;
    this._touched = {};
    this._touchedCount = 0;
    if (!this._queue.length) {
      this._finish();
      return;
    }
    this._renderCurrent();
  },

  onLater() {
    if (this._busy) return;
    this._leave();
  },

  goBack() {
    if (this._busy) return;
    this._leave();
  },

  _leave() {
    if (this._fromDay || this._edit) {
      const pages = getCurrentPages();
      if (pages.length > 1) {
        wx.navigateBack({ delta: 1 });
        return;
      }
    }
    wx.switchTab({ url: '/pages/home/home' });
  }
});

},
"utils/constants.js": function(module, exports, require) {
const APP_NAME = '一笔一问';

// 颜色只在 WXSS 里以 tone-* 类的形式出现。新增色调时两处要一起改。
const PALETTE = [
  { id: 'coral', name: '珊瑚' },
  { id: 'amber', name: '琥珀' },
  { id: 'moss', name: '苔绿' },
  { id: 'teal', name: '青绿' },
  { id: 'sky', name: '天青' },
  { id: 'iris', name: '鸢尾' },
  { id: 'rose', name: '蔷薇' },
  { id: 'slate', name: '岩灰' }
];

const DEFAULT_CATEGORIES = [
  { id: 'cat_food', name: '餐饮', icon: '🍜', color: 'coral' },
  { id: 'cat_transit', name: '交通出行', icon: '🚇', color: 'sky' },
  { id: 'cat_daily', name: '日常购物', icon: '🛒', color: 'amber' },
  { id: 'cat_home', name: '居家账单', icon: '🏠', color: 'moss' },
  { id: 'cat_fun', name: '休闲娱乐', icon: '🎮', color: 'iris' },
  { id: 'cat_health', name: '健康', icon: '💊', color: 'teal' },
  { id: 'cat_social', name: '人情往来', icon: '🎁', color: 'rose' },
  { id: 'cat_other', name: '其他', icon: '📦', color: 'slate' }
];

const CATEGORY_ICONS = [
  '🍜', '🍔', '☕', '🧋', '🥗', '🛒', '🧺', '👕',
  '🚇', '🚕', '🚗', '⛽', '✈️', '🏠', '💡', '📱',
  '🎮', '🎬', '🎵', '📚', '💊', '🏥', '🎁', '🐱',
  '👶', '💰', '💼', '📦', '✏️', '🏷️', '🍎', '❤️'
];

const STORAGE_KEYS = {
  meta: 'ybyw_meta_v1',
  index: 'ybyw_days_v1',
  imports: 'ybyw_imports_v1',
  dayPrefix: 'ybyw_day_v1_'
};

const DEFAULT_SETTINGS = {
  autoReviewOnOpen: true
};

module.exports = {
  APP_NAME,
  PALETTE,
  DEFAULT_CATEGORIES,
  CATEGORY_ICONS,
  STORAGE_KEYS,
  DEFAULT_SETTINGS
};

},
"utils/format.js": function(module, exports, require) {
function pad2(n) {
  return n < 10 ? '0' + n : '' + n;
}

function thousands(whole) {
  return String(whole).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// 金额始终用“分”的整数运算，避免浮点误差。
function yuanNumber(cents) {
  const abs = Math.abs(Math.round(Number(cents) || 0));
  return thousands(Math.floor(abs / 100)) + '.' + pad2(abs % 100);
}

function formatCurrency(cents) {
  return '¥' + yuanNumber(cents);
}

function formatSignedCurrency(cents, direction) {
  const sign = direction === 'expense' ? '−' : direction === 'income' ? '+' : '';
  return sign + '¥' + yuanNumber(cents);
}

// 解析账单中的金额文本，如 “¥1,234.50”“￥23.5”“23.50”。
// 返回整数分；无法解析时返回 null。
function parseYuanToCents(input) {
  let s = input === null || input === undefined ? '' : String(input).trim();
  if (!s) return null;
  s = s.replace(/[¥￥,\s]/g, '').replace(/^\+/, '');
  let negative = false;
  if (s.charAt(0) === '-' || s.charAt(0) === '−') {
    negative = true;
    s = s.slice(1);
  }
  if (!/^\d+(?:\.\d+)?$/.test(s)) return null;
  const parts = s.split('.');
  const whole = parseInt(parts[0], 10);
  let fraction = parts[1] || '';
  fraction = (fraction + '00').slice(0, 2);
  const cents = whole * 100 + parseInt(fraction || '0', 10);
  if (!Number.isFinite(cents)) return null;
  return negative ? -cents : cents;
}

function normalizeDirection(raw) {
  const value = String(raw === null || raw === undefined ? '' : raw).trim();
  if (value === '支出') return 'expense';
  if (value === '收入') return 'income';
  return 'neutral';
}

function directionLabel(direction) {
  if (direction === 'expense') return '支出';
  if (direction === 'income') return '收入';
  return '不计收支';
}

function parseDateOnly(dateStr) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateStr || ''));
  if (!match) return null;
  const y = parseInt(match[1], 10);
  const m = parseInt(match[2], 10);
  const d = parseInt(match[3], 10);
  const ts = Date.UTC(y, m - 1, d);
  const dt = new Date(ts);
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) return null;
  return { y, m, d, ts };
}

function weekdayOf(dateStr) {
  const p = parseDateOnly(dateStr);
  if (!p) return '';
  return ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][new Date(p.ts).getUTCDay()];
}

// 微信支付个人账单里的交易时间已经是北京时间，按字面日期分组即可。
function chinaTodayString(nowMs) {
  const ms = nowMs === undefined ? Date.now() : nowMs;
  return new Date(ms + 8 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

function chinaHour(nowMs) {
  const ms = nowMs === undefined ? Date.now() : nowMs;
  return parseInt(new Date(ms + 8 * 60 * 60 * 1000).toISOString().slice(11, 13), 10);
}

function greeting(nowMs) {
  const h = chinaHour(nowMs);
  if (h < 6) return '夜深了';
  if (h < 11) return '早上好';
  if (h < 14) return '中午好';
  if (h < 18) return '下午好';
  return '晚上好';
}

function dayDiff(dateStr, baseDateStr) {
  const a = parseDateOnly(dateStr);
  const b = parseDateOnly(baseDateStr);
  if (!a || !b) return null;
  return Math.round((b.ts - a.ts) / 86400000);
}

function dateTitle(dateStr, todayStr) {
  const p = parseDateOnly(dateStr);
  if (!p) return dateStr || '';
  const today = todayStr || chinaTodayString();
  const diff = dayDiff(dateStr, today);
  if (diff === 0) return '今天';
  if (diff === 1) return '昨天';
  if (diff === 2) return '前天';
  const t = parseDateOnly(today);
  const prefix = t && t.y !== p.y ? p.y + '年' : '';
  return prefix + p.m + '月' + p.d + '日';
}

function dateWithWeekday(dateStr, todayStr) {
  const p = parseDateOnly(dateStr);
  if (!p) return dateStr || '';
  return dateTitle(dateStr, todayStr) + ' · ' + weekdayOf(dateStr);
}

function fullDateLabel(dateStr) {
  const p = parseDateOnly(dateStr);
  if (!p) return dateStr || '';
  return p.y + '年' + p.m + '月' + p.d + '日 ' + weekdayOf(dateStr);
}

function monthLabel(monthStr) {
  const m = /^(\d{4})-(\d{2})$/.exec(String(monthStr || ''));
  if (!m) return monthStr || '';
  return m[1] + '年' + parseInt(m[2], 10) + '月';
}

function shortTime(timeStr) {
  const m = /(\d{2}):(\d{2})/.exec(String(timeStr || ''));
  return m ? m[1] + ':' + m[2] : '';
}

// ISO 时间转成北京时间显示（用于“导入于 …”）。
function chinaDateTime(isoString) {
  const ms = Date.parse(isoString);
  if (!Number.isFinite(ms)) return '';
  const d = new Date(ms + 8 * 60 * 60 * 1000);
  return d.getUTCFullYear() + '-' + pad2(d.getUTCMonth() + 1) + '-' + pad2(d.getUTCDate()) +
    ' ' + pad2(d.getUTCHours()) + ':' + pad2(d.getUTCMinutes());
}

function maskNumber(value) {
  const s = String(value || '');
  if (s.length <= 8) return s;
  return s.slice(0, 4) + ' ···· ' + s.slice(-4);
}

function transactionTitle(tx) {
  const clean = (v) => {
    const s = String(v || '').trim();
    return s && s !== '/' && s !== '-' ? s : '';
  };
  return clean(tx && tx.counterparty) || clean(tx && tx.goods) || clean(tx && tx.type) || '未命名交易';
}

function transactionSubtitle(tx) {
  const title = transactionTitle(tx);
  const goods = String(tx.goods || '').trim();
  const type = String(tx.type || '').trim();
  const item = goods && goods !== '/' && goods !== title ? goods : '';
  if (item) return item;
  if (type && type !== title) return type;
  return '微信支付账单';
}

function validNote(note) {
  const s = String(note || '').trim();
  return s && s !== '/' && s !== '-' ? s : '';
}

module.exports = {
  pad2,
  yuanNumber,
  formatCurrency,
  formatSignedCurrency,
  parseYuanToCents,
  normalizeDirection,
  directionLabel,
  parseDateOnly,
  weekdayOf,
  chinaTodayString,
  chinaHour,
  greeting,
  dayDiff,
  dateTitle,
  dateWithWeekday,
  fullDateLabel,
  monthLabel,
  shortTime,
  chinaDateTime,
  maskNumber,
  transactionTitle,
  transactionSubtitle,
  validNote
};

},
"utils/parse.js": function(module, exports, require) {
const fflate = require('../libs/fflate.js');
const { parseYuanToCents, normalizeDirection, pad2 } = require('./format.js');

class BillParseError extends Error {
  constructor(code, message) {
    super(message);
    this.name = 'BillParseError';
    this.code = code;
  }
}

const REQUIRED_HEADERS = ['交易时间', '交易类型', '收/支', '金额'];

function normalizeHeader(value) {
  return String(value === null || value === undefined ? '' : value)
    .replace(/\uFEFF/g, '')
    .replace(/\s+/g, '')
    .replace(/（/g, '(')
    .replace(/）/g, ')')
    .replace(/／/g, '/');
}

function headerToField(header) {
  const h = normalizeHeader(header);
  if (h === '交易时间') return 'tradeTime';
  if (h === '交易类型') return 'type';
  if (h === '交易对方') return 'counterparty';
  if (h === '商品' || h === '商品说明') return 'goods';
  if (h === '收/支' || h === '收支') return 'directionRaw';
  if (h === '金额(元)' || h === '金额' || h === '金额（元）') return 'amountRaw';
  if (h === '支付方式' || h === '收/付款方式') return 'payMethod';
  if (h === '当前状态' || h === '交易状态') return 'status';
  if (h === '交易单号' || h === '交易订单号') return 'transactionNo';
  if (h === '商户单号' || h === '商家订单号') return 'merchantNo';
  if (h === '备注') return 'note';
  return '';
}

function decodeXmlText(s) {
  let value = String(s === null || s === undefined ? '' : s);
  value = value.replace(/&(#x[0-9a-fA-F]+|#\d+|lt|gt|amp|quot|apos);/g, (whole, entity) => {
    if (entity === 'lt') return '<';
    if (entity === 'gt') return '>';
    if (entity === 'amp') return '&';
    if (entity === 'quot') return '"';
    if (entity === 'apos') return "'";
    if (entity.charAt(1) === 'x') {
      const code = parseInt(entity.slice(2), 16);
      return code > 0 ? String.fromCodePoint(code) : '';
    }
    const code = parseInt(entity.slice(1), 10);
    return code > 0 ? String.fromCodePoint(code) : '';
  });
  // Excel 对部分控制字符会用 _x000D_ 这类转义。
  value = value.replace(/_x([0-9A-Fa-f]{4})_/g, (whole, hex) => String.fromCharCode(parseInt(hex, 16)));
  return value;
}

function attrOf(attrText, name) {
  const re = new RegExp('(?:^|\\s)' + name + '="([^"]*)"');
  const m = re.exec(attrText || '');
  return m ? decodeXmlText(m[1]) : '';
}

// 把 <t> 节点中的文字拼起来，兼容 sharedStrings 的富文本分段。
function textRuns(xml) {
  let text = '';
  const re = /<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/g;
  let m;
  while ((m = re.exec(xml))) text += decodeXmlText(m[1]);
  return text;
}

function columnIndex(cellRef) {
  const letters = /^([A-Za-z]+)/.exec(cellRef || '');
  if (!letters) return 0;
  let n = 0;
  for (let i = 0; i < letters[1].length; i++) {
    n = n * 26 + letters[1].toUpperCase().charCodeAt(i) - 64;
  }
  return n - 1;
}

function parseSharedStrings(xml) {
  const out = [];
  if (!xml) return out;
  const re = /<si(?:\s[^>]*)?>([\s\S]*?)<\/si>/g;
  let m;
  while ((m = re.exec(xml))) {
    // rPh 是注音，不属于单元格正文。
    const cleaned = m[1].replace(/<rPh(?:\s[^>]*)?>[\s\S]*?<\/rPh>/g, '');
    out.push(textRuns(cleaned));
  }
  return out;
}

function parseSheet(xml, shared) {
  const rows = [];
  const rowRe = /<row(?:\s[^>]*)?>([\s\S]*?)<\/row>/g;
  let rowMatch;
  while ((rowMatch = rowRe.exec(xml))) {
    const row = [];
    const cellRe = /<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g;
    let cellMatch;
    while ((cellMatch = cellRe.exec(rowMatch[1]))) {
      const attrs = cellMatch[1] || '';
      const inner = cellMatch[2] || '';
      const ref = attrOf(attrs, 'r');
      const type = attrOf(attrs, 't');
      let value = '';
      if (type === 'inlineStr') {
        value = textRuns(inner);
      } else {
        const v = /<v(?:\s[^>]*)?>([\s\S]*?)<\/v>/.exec(inner);
        const raw = v ? decodeXmlText(v[1]) : '';
        if (type === 's') {
          const index = parseInt(raw, 10);
          value = Number.isFinite(index) && shared[index] !== undefined ? shared[index] : '';
        } else if (type === 'e') {
          value = '';
        } else {
          value = raw;
        }
      }
      const col = ref ? columnIndex(ref) : row.length;
      if (col < 100) row[col] = value;
    }
    if (row.some((v) => String(v === undefined || v === null ? '' : v).trim() !== '')) rows.push(row);
  }
  return rows;
}

function excelSerialToTime(serial) {
  const ms = Math.round((serial - 25569) * 86400 * 1000);
  // 25569 是 1970-01-01 相对 Excel 1900 日期系统的序列号。
  const d = new Date(ms);
  if (!Number.isFinite(d.getTime())) return null;
  return d.getUTCFullYear() + '-' + pad2(d.getUTCMonth() + 1) + '-' + pad2(d.getUTCDate()) +
    ' ' + pad2(d.getUTCHours()) + ':' + pad2(d.getUTCMinutes()) + ':' + pad2(d.getUTCSeconds());
}

function normalizeTradeTime(value) {
  let s = String(value === null || value === undefined ? '' : value).trim();
  if (!s) return null;
  if (/^\d+(?:\.\d+)?$/.test(s)) {
    const serial = parseFloat(s);
    if (serial > 20000 && serial < 80000) s = excelSerialToTime(serial) || s;
  }
  const m = /^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})(?:[ T]+(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?)?/.exec(s);
  if (!m) return null;
  const y = parseInt(m[1], 10);
  const mo = parseInt(m[2], 10);
  const d = parseInt(m[3], 10);
  const hh = parseInt(m[4] || '0', 10);
  const mi = parseInt(m[5] || '0', 10);
  const ss = parseInt(m[6] || '0', 10);
  if (mo < 1 || mo > 12 || d < 1 || d > 31 || hh > 23 || mi > 59 || ss > 59) return null;
  const check = new Date(Date.UTC(y, mo - 1, d));
  if (check.getUTCFullYear() !== y || check.getUTCMonth() !== mo - 1 || check.getUTCDate() !== d) return null;
  return y + '-' + pad2(mo) + '-' + pad2(d) + ' ' + pad2(hh) + ':' + pad2(mi) + ':' + pad2(ss);
}

// 稳定的小哈希（非加密用途），用于给每行生成去重 id。
function hashString(str) {
  let h1 = 0xdeadbeef ^ str.length;
  let h2 = 0x41c6ce57 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (h2 >>> 0).toString(36) + (h1 >>> 0).toString(36);
}

function rowId(tx) {
  const txnNo = String(tx.transactionNo || '').trim();
  // 当前状态不参与 id：订单从“支付成功”变成“已退款”等状态时，仍应更新同一笔记录。
  // 时间、收支方向、金额、交易类型足以区分同一交易单号下的原支付与退款等不同流水。
  const parts = [tx.tradeTime, tx.directionRaw, tx.amountCents, tx.type].join('|');
  if (txnNo) return 'wx_' + txnNo + '_' + hashString(parts).slice(0, 9);
  return 'wx_h_' + hashString([parts, tx.counterparty, tx.goods, tx.payMethod, tx.note].join('|'));
}

function findHeader(rows) {
  const scanTo = Math.min(rows.length, 80);
  for (let r = 0; r < scanTo; r++) {
    const row = rows[r] || [];
    const map = {};
    let matched = 0;
    for (let c = 0; c < row.length; c++) {
      const field = headerToField(row[c]);
      if (field && map[field] === undefined) {
        map[field] = c;
        matched++;
      }
    }
    const hasAll = REQUIRED_HEADERS.every((name) => {
      if (name === '收/支') return map.directionRaw !== undefined;
      if (name === '金额') return map.amountRaw !== undefined;
      return map[headerToField(name)] !== undefined;
    });
    if (hasAll && matched >= 6) return { rowIndex: r, columns: map };
  }
  return null;
}

function normalizedRows(rows) {
  const found = findHeader(rows);
  if (!found) {
    throw new BillParseError(
      'HEADER_NOT_FOUND',
      '没有在这份文件里找到微信支付个人账单的表头。请确认选择的是“用于个人对账”导出的 .xlsx 或 .csv 文件。'
    );
  }
  const cols = found.columns;
  const warnings = [];
  const transactions = [];
  const seen = {};
  for (let r = found.rowIndex + 1; r < rows.length; r++) {
    const row = rows[r] || [];
    const get = (field) => {
      const c = cols[field];
      if (c === undefined) return '';
      const value = row[c];
      return String(value === null || value === undefined ? '' : value).trim();
    };
    const rawTime = get('tradeTime');
    // 汇总行、页脚和空行：没有合法交易时间就跳过，不当作错误数据。
    if (!rawTime || !/\d{4}/.test(rawTime)) continue;
    const tradeTime = normalizeTradeTime(rawTime);
    if (!tradeTime) {
      warnings.push({ row: r + 1, reason: '交易时间无法识别' });
      continue;
    }
    const cents = parseYuanToCents(get('amountRaw'));
    if (cents === null) {
      warnings.push({ row: r + 1, reason: '金额无法识别' });
      continue;
    }
    const tx = {
      tradeTime,
      tradeDate: tradeTime.slice(0, 10),
      type: get('type'),
      counterparty: get('counterparty'),
      goods: get('goods'),
      directionRaw: get('directionRaw'),
      direction: normalizeDirection(get('directionRaw')),
      amountCents: Math.abs(cents),
      payMethod: get('payMethod'),
      status: get('status'),
      transactionNo: get('transactionNo'),
      merchantNo: get('merchantNo'),
      note: get('note')
    };
    tx.id = rowId(tx);
    if (seen[tx.id]) {
      warnings.push({ row: r + 1, reason: '文件内重复的一笔，已忽略' });
      continue;
    }
    seen[tx.id] = true;
    transactions.push(tx);
  }
  if (!transactions.length) {
    throw new BillParseError(
      'NO_VALID_ROWS',
      '找到了表头，但没有读到有效的交易记录。请确认这份账单包含所选时间段的交易。'
    );
  }
  return {
    transactions,
    warnings,
    range: {
      fromDate: transactions[transactions.length - 1].tradeDate,
      toDate: transactions[0].tradeDate
    }
  };
}

function parseCsvText(text) {
  // 微信 CSV 是 UTF-8；Excel 另存为 CSV 时可能带 BOM。
  let s = String(text === null || text === undefined ? '' : text).replace(/^\uFEFF/, '');
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;
  for (let i = 0; i < s.length; i++) {
    const ch = s.charAt(i);
    if (inQuotes) {
      if (ch === '"') {
        if (s.charAt(i + 1) === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && s.charAt(i + 1) === '\n') i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  if (field !== '' || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

function parseXlsxBytes(bytes) {
  let files;
  try {
    files = fflate.unzipSync(bytes, {
      filter(file) {
        return /^xl\/(?:workbook\.xml|sharedStrings\.xml|_rels\/workbook\.xml\.rels|worksheets\/sheet\d+\.xml)$/.test(file.name);
      }
    });
  } catch (err) {
    throw new BillParseError(
      'UNREADABLE_XLSX',
      '这个 Excel 文件打不开。请使用微信支付下发的原始 .xlsx 文件；如果是邮箱收到的带密码压缩包，请先在电脑上解压，再把 .xlsx 发给自己后导入。'
    );
  }
  const shared = files['xl/sharedStrings.xml']
    ? parseSharedStrings(fflate.strFromU8(files['xl/sharedStrings.xml']))
    : [];
  const sheetNames = Object.keys(files)
    .filter((name) => /^xl\/worksheets\/sheet\d+\.xml$/.test(name))
    .sort((a, b) => parseInt(a.match(/sheet(\d+)/)[1], 10) - parseInt(b.match(/sheet(\d+)/)[1], 10));
  if (!sheetNames.length) {
    throw new BillParseError('UNREADABLE_XLSX', 'Excel 文件里没有找到工作表，请换一份原始账单文件重试。');
  }
  let lastError = null;
  for (let i = 0; i < sheetNames.length; i++) {
    const rows = parseSheet(fflate.strFromU8(files[sheetNames[i]]), shared);
    if (findHeader(rows)) return rows;
  }
  try {
    return parseSheet(fflate.strFromU8(files[sheetNames[0]]), shared);
  } catch (err) {
    lastError = err;
  }
  throw lastError || new BillParseError('UNREADABLE_XLSX', 'Excel 文件无法解析，请换一份原始账单文件重试。');
}

function toUint8Array(input) {
  if (input instanceof Uint8Array) return input;
  if (input instanceof ArrayBuffer) return new Uint8Array(input);
  if (input && input.buffer instanceof ArrayBuffer) {
    return new Uint8Array(input.buffer, input.byteOffset || 0, input.byteLength);
  }
  throw new BillParseError('BAD_INPUT', '没有收到可读取的账单文件。');
}

/**
 * 读取用户选中的微信支付个人账单文件。
 * @param {{bytes: ArrayBuffer|Uint8Array, fileName: string}} input
 * @returns {{transactions: Array, warnings: Array, range: {fromDate:string,toDate:string}, fileType:string}}
 */
function parseBillFile(input) {
  const bytes = toUint8Array(input.bytes);
  const fileName = String(input.fileName || '');
  const lower = fileName.toLowerCase();
  if (lower.endsWith('.zip')) {
    throw new BillParseError(
      'ZIP_NOT_SUPPORTED',
      '这是压缩包，小程序不读取带密码的压缩包。请先在电脑上解压，把里面的 .xlsx 或 .csv 文件发给自己后再选择。'
    );
  }
  if (lower.endsWith('.xls')) {
    throw new BillParseError(
      'XLS_NOT_SUPPORTED',
      '暂不支持旧版 .xls。请选择微信支付公众号下发的原始 .xlsx 文件，或在电脑 Excel 中另存为 .xlsx 后再导入。'
    );
  }
  const isZipMagic = bytes.length > 3 && bytes[0] === 0x50 && bytes[1] === 0x4b && bytes[2] === 0x03 && bytes[3] === 0x04;
  if (lower.endsWith('.xlsx') || isZipMagic) {
    const rows = parseXlsxBytes(bytes);
    const result = normalizedRows(rows);
    result.fileType = 'xlsx';
    return result;
  }
  if (lower.endsWith('.csv') || lower.endsWith('.txt')) {
    let text;
    try {
      text = fflate.strFromU8(bytes);
    } catch (err) {
      text = '';
    }
    if (!text) {
      throw new BillParseError('UNREADABLE_CSV', 'CSV 文件编码无法识别，请优先使用微信支付公众号下发的原始 Excel 文件。');
    }
    const result = normalizedRows(parseCsvText(text));
    result.fileType = 'csv';
    return result;
  }
  throw new BillParseError(
    'UNSUPPORTED_FILE',
    '只支持微信支付“用于个人对账”的 .xlsx 或 .csv 账单文件。请重新从聊天记录里选择正确的文件。'
  );
}

module.exports = {
  BillParseError,
  parseBillFile,
  parseCsvText,
  parseSheet,
  parseSharedStrings,
  parseXlsxBytes,
  normalizedRows,
  normalizeTradeTime,
  normalizeHeader,
  decodeXmlText,
  hashString,
  rowId,
  excelSerialToTime
};

},
"utils/present.js": function(module, exports, require) {
const {
  formatCurrency,
  formatSignedCurrency,
  yuanNumber,
  directionLabel,
  dateTitle,
  dateWithWeekday,
  fullDateLabel,
  shortTime,
  maskNumber,
  transactionTitle,
  transactionSubtitle,
  validNote,
  weekdayOf,
  chinaTodayString
} = require('./format.js');

function categoryMap(categories) {
  const map = {};
  for (let i = 0; i < (categories || []).length; i++) map[categories[i].id] = categories[i];
  return map;
}

function decorateTransaction(tx, categories, todayStr) {
  const today = todayStr || chinaTodayString();
  const map = categoryMap(categories);
  const category = tx.categoryId && map[tx.categoryId] ? map[tx.categoryId] : null;
  const sign = tx.direction === 'expense' ? '−' : tx.direction === 'income' ? '+' : '';
  return Object.assign({}, tx, {
    _title: transactionTitle(tx),
    _subtitle: transactionSubtitle(tx),
    _amount: formatSignedCurrency(tx.amountCents, tx.direction),
    _amountAbs: '¥' + yuanNumber(tx.amountCents),
    _amountNumber: yuanNumber(tx.amountCents),
    _sign: sign,
    _directionLabel: directionLabel(tx.direction),
    _time: shortTime(tx.tradeTime),
    _dateLabel: dateTitle(tx.tradeDate, today),
    _dateWithWeekday: dateWithWeekday(tx.tradeDate, today),
    _fullDateLabel: fullDateLabel(tx.tradeDate),
    _weekday: weekdayOf(tx.tradeDate),
    _category: category,
    _categoryName: category ? category.name : '待分类',
    _categoryIcon: category ? category.icon : '?',
    _categoryColor: category ? category.color : 'slate',
    _isPending: !category,
    _note: validNote(tx.note),
    _maskedNo: maskNumber(tx.transactionNo),
    _typeLabel: tx.type || '未提供交易类型',
    _payMethod: tx.payMethod && tx.payMethod !== '/' ? tx.payMethod : '未提供',
    _status: tx.status && tx.status !== '/' ? tx.status : '未提供',
    _isRefund: /退款/.test(String(tx.status || ''))
  });
}

function decorateSummary(summary, todayStr) {
  if (!summary) return null;
  const date = summary.date;
  const detail = {
    _dateTitle: dateTitle(date, todayStr),
    _dateWithWeekday: dateWithWeekday(date, todayStr),
    _fullDateLabel: fullDateLabel(date),
    _weekday: weekdayOf(date),
    _dayNumber: parseInt(String(date).slice(8, 10), 10),
    _monthDay: parseInt(String(date).slice(5, 7), 10) + '月' + parseInt(String(date).slice(8, 10), 10) + '日',
    _expense: formatCurrency(summary.expenseCents),
    _income: formatCurrency(summary.incomeCents),
    _neutral: formatCurrency(summary.neutralCents || 0),
    _pendingAmount: formatCurrency(summary.pendingCents || 0),
    _count: summary.count,
    _pendingCount: summary.pendingCount,
    _classifiedCount: summary.count - summary.pendingCount,
    _progress: summary.count ? Math.round(((summary.count - summary.pendingCount) / summary.count) * 100) : 0,
    _isComplete: summary.pendingCount === 0
  };
  return Object.assign({}, summary, detail);
}

function decorateCategories(categories, usage) {
  return (categories || []).map((cat) => Object.assign({}, cat, {
    _usage: (usage && usage[cat.id]) || 0
  }));
}

function decorateImport(record) {
  const imported = new Date(record.importedAt);
  let time = '';
  if (Number.isFinite(imported.getTime())) {
    const d = new Date(imported.getTime() + 8 * 60 * 60 * 1000);
    const pad = (n) => (n < 10 ? '0' + n : '' + n);
    time = d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()) +
      ' ' + pad(d.getUTCHours()) + ':' + pad(d.getUTCMinutes());
  }
  const range = record.fromDate && record.toDate
    ? (record.fromDate === record.toDate ? record.fromDate : record.fromDate + ' 至 ' + record.toDate)
    : '';
  return Object.assign({}, record, { _time: time, _range: range });
}

module.exports = {
  categoryMap,
  decorateTransaction,
  decorateSummary,
  decorateCategories,
  decorateImport
};

},
"utils/store.js": function(module, exports, require) {
const { STORAGE_KEYS, DEFAULT_CATEGORIES, DEFAULT_SETTINGS, PALETTE } = require('./constants.js');
const { parseDateOnly } = require('./format.js');

function storage() {
  if (typeof wx === 'undefined' || !wx.getStorageSync) {
    throw new Error('当前环境无法访问微信本地存储');
  }
  return wx;
}

function readRaw(key, fallback) {
  try {
    const value = storage().getStorageSync(key);
    if (value === '' || value === undefined || value === null) return fallback;
    return value;
  } catch (err) {
    return fallback;
  }
}

function writeRaw(key, value) {
  storage().setStorageSync(key, value);
}

function removeRaw(key) {
  const api = storage();
  if (typeof api.removeStorageSync === 'function') api.removeStorageSync(key);
  else api.setStorageSync(key, '');
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function nowIso() {
  return new Date().toISOString();
}

function makeId(prefix) {
  return prefix + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
}

function defaultMeta() {
  return {
    version: 1,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    categories: clone(DEFAULT_CATEGORIES),
    settings: clone(DEFAULT_SETTINGS)
  };
}

function normalizeMeta(meta) {
  let changed = false;
  if (!meta || meta.version !== 1 || !Array.isArray(meta.categories)) {
    return { meta: defaultMeta(), changed: true };
  }
  if (!meta.settings || typeof meta.settings !== 'object') {
    meta.settings = {};
    changed = true;
  }
  Object.keys(DEFAULT_SETTINGS).forEach((key) => {
    if (meta.settings[key] === undefined) {
      meta.settings[key] = DEFAULT_SETTINGS[key];
      changed = true;
    }
  });
  const paletteKeys = PALETTE.map((c) => c.id);
  meta.categories = meta.categories.map((cat) => {
    const next = Object.assign({}, cat);
    if (!next.icon) next.icon = '🏷️';
    if (paletteKeys.indexOf(next.color) === -1) next.color = 'slate';
    return next;
  });
  if (!meta.categories.length) {
    meta.categories = clone(DEFAULT_CATEGORIES);
    changed = true;
  }
  return { meta, changed };
}

function ensureMeta() {
  const raw = readRaw(STORAGE_KEYS.meta, null);
  const normalized = normalizeMeta(raw);
  if (normalized.changed) writeRaw(STORAGE_KEYS.meta, normalized.meta);
  return normalized.meta;
}

function saveMeta(meta) {
  meta.updatedAt = nowIso();
  writeRaw(STORAGE_KEYS.meta, meta);
  return meta;
}

function getMeta() {
  return ensureMeta();
}

function getCategories() {
  return ensureMeta().categories.slice();
}

function categoryById(id, categories) {
  const list = categories || getCategories();
  for (let i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
  return null;
}

function getSetting(key) {
  const meta = ensureMeta();
  return meta.settings[key];
}

function setSetting(key, value) {
  const meta = ensureMeta();
  meta.settings[key] = value;
  saveMeta(meta);
  return value;
}

function validateCategoryName(name, categories, exceptId) {
  const clean = String(name === null || name === undefined ? '' : name).trim();
  if (!clean) return { ok: false, message: '给分类起个名字吧' };
  if (Array.from(clean).length > 12) return { ok: false, message: '分类名称最多 12 个字' };
  if (/[\r\n\t]/.test(clean)) return { ok: false, message: '分类名称不能包含换行' };
  const duplicate = categories.some((c) => c.id !== exceptId && c.name === clean);
  if (duplicate) return { ok: false, message: '已经有同名分类了' };
  return { ok: true, name: clean };
}

function addCategory(patch) {
  const meta = ensureMeta();
  const checked = validateCategoryName(patch && patch.name, meta.categories, null);
  if (!checked.ok) {
    const err = new Error(checked.message);
    err.userMessage = checked.message;
    throw err;
  }
  const paletteKeys = PALETTE.map((c) => c.id);
  const category = {
    id: makeId('cat'),
    name: checked.name,
    icon: String((patch && patch.icon) || '🏷️').slice(0, 8),
    color: paletteKeys.indexOf(patch && patch.color) !== -1 ? patch.color : 'slate'
  };
  meta.categories.push(category);
  saveMeta(meta);
  return category;
}

function updateCategory(id, patch) {
  const meta = ensureMeta();
  const current = meta.categories.filter((c) => c.id === id)[0];
  if (!current) {
    const err = new Error('分类不存在，可能已经被删除');
    err.userMessage = err.message;
    throw err;
  }
  const next = Object.assign({}, current, patch || {});
  const checked = validateCategoryName(next.name, meta.categories, id);
  if (!checked.ok) {
    const err = new Error(checked.message);
    err.userMessage = checked.message;
    throw err;
  }
  const paletteKeys = PALETTE.map((c) => c.id);
  current.name = checked.name;
  if (patch && patch.icon) current.icon = String(patch.icon).slice(0, 8);
  if (patch && paletteKeys.indexOf(patch.color) !== -1) current.color = patch.color;
  saveMeta(meta);
  return current;
}

function moveCategory(id, offset) {
  const meta = ensureMeta();
  const index = meta.categories.findIndex((c) => c.id === id);
  if (index === -1) return false;
  const target = index + offset;
  if (target < 0 || target >= meta.categories.length) return false;
  const tmp = meta.categories[index];
  meta.categories[index] = meta.categories[target];
  meta.categories[target] = tmp;
  saveMeta(meta);
  return true;
}

function dayKey(date) {
  return STORAGE_KEYS.dayPrefix + date;
}

function safeDate(date) {
  return /^\d{4}-\d{2}-\d{2}$/.test(String(date || '')) && parseDateOnly(date) !== null;
}

function readIndex() {
  const index = readRaw(STORAGE_KEYS.index, {});
  return index && typeof index === 'object' && !Array.isArray(index) ? index : {};
}

function writeIndex(index) {
  writeRaw(STORAGE_KEYS.index, index);
}

function getDay(date) {
  if (!safeDate(date)) return [];
  const list = readRaw(dayKey(date), []);
  return Array.isArray(list) ? list : [];
}

function sortDay(list) {
  return list.sort((a, b) => {
    if (a.tradeTime !== b.tradeTime) return a.tradeTime < b.tradeTime ? -1 : 1;
    return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
  });
}

function summarize(date, list) {
  let expenseCents = 0;
  let incomeCents = 0;
  let neutralCents = 0;
  let pendingCount = 0;
  let pendingCents = 0;
  for (let i = 0; i < list.length; i++) {
    const tx = list[i];
    if (tx.direction === 'expense') expenseCents += tx.amountCents;
    else if (tx.direction === 'income') incomeCents += tx.amountCents;
    else neutralCents += tx.amountCents;
    if (!tx.categoryId) {
      pendingCount++;
      pendingCents += tx.amountCents;
    }
  }
  return {
    date,
    count: list.length,
    expenseCents,
    incomeCents,
    neutralCents,
    pendingCount,
    pendingCents,
    updatedAt: nowIso()
  };
}

function writeDay(date, list) {
  const index = readIndex();
  const sorted = sortDay(list.slice());
  writeRaw(dayKey(date), sorted);
  index[date] = summarize(date, sorted);
  writeIndex(index);
  return index[date];
}

function getDays() {
  const index = readIndex();
  return Object.keys(index)
    .map((date) => index[date])
    .filter((s) => s && s.count > 0)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

function getSummary(date) {
  if (!safeDate(date)) return null;
  const index = readIndex();
  if (index[date]) return index[date];
  const list = getDay(date);
  return list.length ? summarize(date, list) : null;
}

function totalPending() {
  const days = getDays();
  let count = 0;
  let cents = 0;
  for (let i = 0; i < days.length; i++) {
    count += days[i].pendingCount || 0;
    cents += days[i].pendingCents || 0;
  }
  return { count, cents };
}

function getPending(date) {
  if (date) return getDay(date).filter((tx) => !tx.categoryId);
  const days = getDays();
  const queue = [];
  for (let i = 0; i < days.length; i++) {
    if (!days[i].pendingCount) continue;
    const list = getDay(days[i].date);
    for (let k = 0; k < list.length; k++) {
      if (!list[k].categoryId) queue.push(list[k]);
    }
  }
  return queue;
}

function findTransaction(id) {
  const days = getDays();
  for (let i = 0; i < days.length; i++) {
    const list = getDay(days[i].date);
    for (let k = 0; k < list.length; k++) {
      if (list[k].id === id) return { tx: list[k], date: days[i].date };
    }
  }
  return null;
}

function classifyTransaction(date, id, categoryId) {
  const list = getDay(date);
  const category = categoryById(categoryId);
  if (!category) {
    const err = new Error('这个分类已经不存在了，请换一个分类');
    err.userMessage = err.message;
    throw err;
  }
  let target = null;
  for (let i = 0; i < list.length; i++) {
    if (list[i].id === id) {
      target = list[i];
      break;
    }
  }
  if (!target) {
    const err = new Error('没有找到这笔账单，可能已经被清空');
    err.userMessage = err.message;
    throw err;
  }
  target.categoryId = category.id;
  target.classifiedAt = nowIso();
  target.classifiedBy = 'manual';
  writeDay(date, list);
  return target;
}

function getCategoryUsage() {
  const usage = {};
  const days = getDays();
  for (let i = 0; i < days.length; i++) {
    const list = getDay(days[i].date);
    for (let k = 0; k < list.length; k++) {
      const id = list[k].categoryId;
      if (id) usage[id] = (usage[id] || 0) + 1;
    }
  }
  return usage;
}

function deleteCategory(id) {
  const meta = ensureMeta();
  const exists = meta.categories.some((c) => c.id === id);
  if (!exists) return { removed: false, resetCount: 0 };
  if (meta.categories.length <= 1) {
    const err = new Error('至少保留一个分类，才能继续逐笔归类');
    err.userMessage = err.message;
    throw err;
  }
  let resetCount = 0;
  const days = getDays();
  for (let i = 0; i < days.length; i++) {
    const list = getDay(days[i].date);
    let changed = false;
    for (let k = 0; k < list.length; k++) {
      if (list[k].categoryId === id) {
        list[k].categoryId = null;
        list[k].classifiedAt = null;
        list[k].classifiedBy = null;
        changed = true;
        resetCount++;
      }
    }
    if (changed) writeDay(days[i].date, list);
  }
  meta.categories = meta.categories.filter((c) => c.id !== id);
  saveMeta(meta);
  return { removed: true, resetCount };
}

function normalizeFileName(name) {
  const parts = String(name || '微信支付账单').split(/[\\/]/);
  return parts[parts.length - 1].slice(0, 120) || '微信支付账单';
}

function getImportHistory() {
  const list = readRaw(STORAGE_KEYS.imports, []);
  return Array.isArray(list) ? list : [];
}

function importParsed(parsed, fileInfo) {
  const transactions = parsed && Array.isArray(parsed.transactions) ? parsed.transactions : [];
  if (!transactions.length) {
    const err = new Error('没有可导入的交易记录');
    err.userMessage = err.message;
    throw err;
  }
  const importedAt = nowIso();
  const batchId = makeId('imp');
  const byDate = {};
  for (let i = 0; i < transactions.length; i++) {
    const tx = transactions[i];
    if (!safeDate(tx.tradeDate)) continue;
    if (!byDate[tx.tradeDate]) byDate[tx.tradeDate] = [];
    byDate[tx.tradeDate].push(tx);
  }
  const index = readIndex();
  const dates = Object.keys(byDate).sort();
  let addedCount = 0;
  let existingCount = 0;
  let addedPendingCount = 0;
  const addedDates = [];
  for (let i = 0; i < dates.length; i++) {
    const date = dates[i];
    const oldList = getDay(date);
    const positions = {};
    for (let k = 0; k < oldList.length; k++) positions[oldList[k].id] = k;
    let addedForDay = 0;
    const incoming = byDate[date];
    for (let k = 0; k < incoming.length; k++) {
      const incomingTx = incoming[k];
      if (positions[incomingTx.id] !== undefined) {
        const pos = positions[incomingTx.id];
        const old = oldList[pos];
        const merged = Object.assign({}, old, incomingTx);
        // 重新导入只会刷新账单原文，不会改动用户此前分好的类。
        merged.categoryId = old.categoryId || null;
        merged.classifiedAt = old.classifiedAt || null;
        merged.classifiedBy = old.classifiedBy || null;
        merged.firstImportedAt = old.firstImportedAt || importedAt;
        merged.importBatchId = old.importBatchId || batchId;
        merged.lastImportedAt = importedAt;
        oldList[pos] = merged;
        existingCount++;
      } else {
        oldList.push(Object.assign({}, incomingTx, {
          categoryId: null,
          classifiedAt: null,
          classifiedBy: null,
          firstImportedAt: importedAt,
          lastImportedAt: importedAt,
          importBatchId: batchId
        }));
        addedCount++;
        addedForDay++;
        addedPendingCount++;
      }
    }
    const sorted = sortDay(oldList);
    writeRaw(dayKey(date), sorted);
    index[date] = summarize(date, sorted);
    if (addedForDay > 0) addedDates.push(date);
  }
  writeIndex(index);
  const incomingDates = Object.keys(byDate).sort();
  const report = {
    id: batchId,
    fileName: normalizeFileName(fileInfo && fileInfo.name),
    fileSize: Number(fileInfo && fileInfo.size) || 0,
    fileType: parsed.fileType || '',
    importedAt,
    transactionCount: transactions.length,
    addedCount,
    existingCount,
    addedPendingCount,
    addedDates,
    invalidCount: (parsed.warnings || []).length,
    warningSamples: (parsed.warnings || []).slice(0, 5),
    fromDate: incomingDates[0] || (parsed.range && parsed.range.fromDate) || '',
    toDate: incomingDates[incomingDates.length - 1] || (parsed.range && parsed.range.toDate) || ''
  };
  const history = getImportHistory();
  history.unshift({
    id: report.id,
    fileName: report.fileName,
    importedAt: report.importedAt,
    transactionCount: report.transactionCount,
    addedCount: report.addedCount,
    existingCount: report.existingCount,
    invalidCount: report.invalidCount,
    fromDate: report.fromDate,
    toDate: report.toDate
  });
  writeRaw(STORAGE_KEYS.imports, history.slice(0, 12));
  report.pendingTotalAfter = totalPending().count;
  return report;
}

function clearTransactions() {
  const index = readIndex();
  const dates = Object.keys(index);
  let removedCount = 0;
  for (let i = 0; i < dates.length; i++) {
    removedCount += (index[dates[i]] && index[dates[i]].count) || 0;
    removeRaw(dayKey(dates[i]));
  }
  // 若存在索引之外的残留日期数据，一并按 key 前缀清理。
  const api = storage();
  if (typeof api.getStorageInfoSync === 'function') {
    try {
      const info = api.getStorageInfoSync();
      const keys = (info && info.keys) || [];
      for (let i = 0; i < keys.length; i++) {
        if (keys[i].indexOf(STORAGE_KEYS.dayPrefix) === 0) removeRaw(keys[i]);
      }
    } catch (err) {
      // 索引中的日期已经清理，这里失败不影响主要数据。
    }
  }
  writeIndex({});
  writeRaw(STORAGE_KEYS.imports, []);
  return { removedDays: dates.length, removedCount };
}

module.exports = {
  ensureMeta,
  getMeta,
  getCategories,
  categoryById,
  getSetting,
  setSetting,
  validateCategoryName,
  addCategory,
  updateCategory,
  moveCategory,
  deleteCategory,
  getCategoryUsage,
  getDay,
  getDays,
  getSummary,
  totalPending,
  getPending,
  findTransaction,
  classifyTransaction,
  importParsed,
  getImportHistory,
  clearTransactions
};

},
"utils/xlsx.js": function(module, exports, require) {
const fflate = require('../libs/fflate.js');
const { directionLabel, chinaDateTime, validNote } = require('./format.js');

// 手工生成最小但规范的 OOXML 工作簿；不依赖第三方表格库。
// 字符串全部用 inlineStr 写入（不会被当作公式执行），金额是真正的数值单元格。
const STYLE = {
  default: 0,
  header: 1,
  text: 2,
  money: 3,
  integer: 4,
  totalText: 5,
  totalMoney: 6,
  totalInteger: 7,
  title: 8,
  meta: 9,
  center: 10
};

const DETAIL_HEADERS = [
  '交易日期', '交易时间', '交易类型', '交易对方', '商品', '收支', '金额(元)',
  '支付方式', '当前状态', '分类', '备注', '交易单号', '商户单号'
];

const DETAIL_WIDTHS = [12, 10, 14, 22, 30, 10, 14, 18, 18, 16, 28, 32, 24];
const SUMMARY_HEADERS = ['分类', '笔数', '支出(元)', '收入(元)', '不计收支(元)', '收支净额(元)'];
const SUMMARY_WIDTHS = [22, 10, 16, 16, 16, 16];
const FILE_NAME = '一笔一问_分类账单.xlsx';

function cleanField(value) {
  const s = String(value === null || value === undefined ? '' : value).trim();
  if (!s || s === '/' || s === '-') return '';
  return s;
}

function moneyFromCents(cents) {
  return Math.round(Number(cents) || 0) / 100;
}

function sortForExport(list) {
  return list.slice().sort((a, b) => {
    if (a.tradeTime !== b.tradeTime) return a.tradeTime < b.tradeTime ? 1 : -1;
    return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
  });
}

function getDetailData(transactions, categories) {
  const byId = {};
  (categories || []).forEach((cat) => { byId[cat.id] = cat; });
  const sorted = sortForExport(transactions || []);
  const rows = sorted.map((tx) => {
    const cat = tx.categoryId && byId[tx.categoryId] ? byId[tx.categoryId] : null;
    return [
      tx.tradeTime.slice(0, 10),
      tx.tradeTime.slice(11, 19),
      tx.type || '',
      cleanField(tx.counterparty),
      cleanField(tx.goods),
      directionLabel(tx.direction),
      moneyFromCents(tx.amountCents),
      cleanField(tx.payMethod),
      cleanField(tx.status),
      cat ? cat.name : '待分类',
      validNote(tx.note),
      String(tx.transactionNo || ''),
      cleanField(tx.merchantNo)
    ];
  });
  return { headers: DETAIL_HEADERS.slice(), rows, sorted };
}

function getSummaryData(transactions, categories) {
  const list = transactions || [];
  const byId = {};
  (categories || []).forEach((cat) => { byId[cat.id] = cat; });
  const groups = [];
  const groupIndex = {};
  (categories || []).forEach((cat) => {
    groupIndex[cat.id] = groups.length;
    groups.push({
      name: cat.name,
      count: 0,
      expenseCents: 0,
      incomeCents: 0,
      neutralCents: 0
    });
  });
  let pendingIndex = -1;
  let classifiedCount = 0;
  let pendingCount = 0;
  for (let i = 0; i < list.length; i++) {
    const tx = list[i];
    let index;
    if (tx.categoryId && byId[tx.categoryId] && groupIndex[tx.categoryId] !== undefined) {
      index = groupIndex[tx.categoryId];
      classifiedCount++;
    } else {
      if (pendingIndex === -1) {
        pendingIndex = groups.length;
        groups.push({
          name: '待分类',
          count: 0,
          expenseCents: 0,
          incomeCents: 0,
          neutralCents: 0
        });
      }
      index = pendingIndex;
      pendingCount++;
    }
    const group = groups[index];
    group.count++;
    if (tx.direction === 'expense') group.expenseCents += tx.amountCents;
    else if (tx.direction === 'income') group.incomeCents += tx.amountCents;
    else group.neutralCents += tx.amountCents;
  }
  const rows = groups.filter((g) => g.count > 0);
  const totals = {
    name: '合计',
    count: list.length,
    expenseCents: 0,
    incomeCents: 0,
    neutralCents: 0
  };
  rows.forEach((g) => {
    totals.expenseCents += g.expenseCents;
    totals.incomeCents += g.incomeCents;
    totals.neutralCents += g.neutralCents;
  });
  return {
    headers: SUMMARY_HEADERS.slice(),
    rows,
    totals,
    classifiedCount,
    pendingCount
  };
}

function escapeXml(value) {
  let s = String(value === null || value === undefined ? '' : value);
  // XML 1.0 不接受除 tab/LF/CR 之外的控制字符。
  s = s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, ' ');
  if (s.length > 32767) s = s.slice(0, 32767);
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

function textCell(value, style) {
  return { t: 's', v: value === null || value === undefined ? '' : String(value), s: style === undefined ? STYLE.text : style };
}

function numberCell(value, style) {
  return { t: 'n', v: value, s: style === undefined ? STYLE.money : style };
}

function columnLetters(index) {
  let n = index;
  let s = '';
  while (n > 0) {
    const rem = (n - 1) % 26;
    s = String.fromCharCode(65 + rem) + s;
    n = Math.floor((n - 1) / 26);
  }
  return s;
}

function buildSheetXml(sheet) {
  const rows = sheet.rows || [];
  let maxCols = sheet.cols.length;
  rows.forEach((row) => { if (row.cells.length > maxCols) maxCols = row.cells.length; });
  const lastRef = columnLetters(maxCols) + rows.length;
  const cols = sheet.cols.map((width, index) =>
    '<col min="' + (index + 1) + '" max="' + (index + 1) + '" width="' + width + '" customWidth="1"/>'
  ).join('');
  const rowsXml = rows.map((row, r) => {
    const parts = [];
    for (let c = 0; c < row.cells.length; c++) {
      const cell = row.cells[c];
      if (cell === null || cell === undefined) continue;
      const ref = columnLetters(c + 1) + (r + 1);
      if (cell.t === 'n') {
        const raw = (cell.s === STYLE.money || cell.s === STYLE.totalMoney)
          ? Number(cell.v).toFixed(2)
          : String(cell.v);
        parts.push('<c r="' + ref + '" s="' + cell.s + '"><v>' + raw + '</v></c>');
      } else {
        parts.push('<c r="' + ref + '" s="' + cell.s + '" t="inlineStr"><is><t xml:space="preserve">' +
          escapeXml(cell.v) + '</t></is></c>');
      }
    }
    const height = row.height ? ' ht="' + row.height + '" customHeight="1"' : '';
    return '<row r="' + (r + 1) + '"' + height + '>' + parts.join('') + '</row>';
  }).join('');

  let pane = '';
  let selection = '';
  if (sheet.freezeRows > 0) {
    const cell = 'A' + (sheet.freezeRows + 1);
    pane = '<pane ySplit="' + sheet.freezeRows + '" topLeftCell="' + cell + '" activePane="bottomLeft" state="frozen"/>';
    selection = '<selection pane="bottomLeft" activeCell="' + cell + '" sqref="' + cell + '"/>';
  }
  const autoFilter = sheet.autoFilter ? '<autoFilter ref="' + sheet.autoFilter + '"/>' : '';
  let merges = '';
  if (sheet.merges && sheet.merges.length) {
    merges = '<mergeCells count="' + sheet.merges.length + '">' +
      sheet.merges.map((ref) => '<mergeCell ref="' + ref + '"/>').join('') + '</mergeCells>';
  }
  return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
    '<dimension ref="A1:' + lastRef + '"/>' +
    '<sheetViews><sheetView workbookViewId="0" showGridLines="0"' + (sheet.selected ? ' tabSelected="1"' : '') + '>' +
    pane + selection + '</sheetView></sheetViews>' +
    '<sheetFormatPr defaultRowHeight="' + (sheet.defaultRowHeight || 22) + '"/>' +
    '<cols>' + cols + '</cols>' +
    '<sheetData>' + rowsXml + '</sheetData>' +
    autoFilter + merges +
    '<pageMargins left="0.5" right="0.5" top="0.6" bottom="0.6" header="0.3" footer="0.3"/>' +
    '</worksheet>';
}

function stylesXml() {
  return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
    '<numFmts count="1"><numFmt numFmtId="164" formatCode="#,##0.00"/></numFmts>' +
    '<fonts count="5">' +
    '<font><sz val="11"/><color rgb="FF21352C"/><name val="Microsoft YaHei"/><family val="2"/></font>' +
    '<font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Microsoft YaHei"/><family val="2"/></font>' +
    '<font><b/><sz val="11"/><color rgb="FF17392E"/><name val="Microsoft YaHei"/><family val="2"/></font>' +
    '<font><b/><sz val="16"/><color rgb="FF174E3F"/><name val="Microsoft YaHei"/><family val="2"/></font>' +
    '<font><sz val="10"/><color rgb="FF738176"/><name val="Microsoft YaHei"/><family val="2"/></font>' +
    '</fonts>' +
    '<fills count="4">' +
    '<fill><patternFill patternType="none"/></fill>' +
    '<fill><patternFill patternType="gray125"/></fill>' +
    '<fill><patternFill patternType="solid"><fgColor rgb="FF1B6B56"/><bgColor indexed="64"/></patternFill></fill>' +
    '<fill><patternFill patternType="solid"><fgColor rgb="FFE6F0EA"/><bgColor indexed="64"/></patternFill></fill>' +
    '</fills>' +
    '<borders count="2">' +
    '<border><left/><right/><top/><bottom/><diagonal/></border>' +
    '<border><left style="thin"><color rgb="FFD8E2DA"/></left><right style="thin"><color rgb="FFD8E2DA"/></right>' +
    '<top style="thin"><color rgb="FFD8E2DA"/></top><bottom style="thin"><color rgb="FFD8E2DA"/></bottom><diagonal/></border>' +
    '</borders>' +
    '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
    '<cellXfs count="11">' +
    '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>' +
    '<xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>' +
    '<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>' +
    '<xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>' +
    '<xf numFmtId="1" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>' +
    '<xf numFmtId="0" fontId="2" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center"/></xf>' +
    '<xf numFmtId="164" fontId="2" fillId="3" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>' +
    '<xf numFmtId="1" fontId="2" fillId="3" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>' +
    '<xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment vertical="center"/></xf>' +
    '<xf numFmtId="0" fontId="4" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>' +
    '<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>' +
    '</cellXfs>' +
    '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>' +
    '<dxfs count="0"/>' +
    '<tableStyles count="0" defaultTableStyle="TableStyleMedium2" defaultPivotStyle="PivotStyleLight16"/>' +
    '</styleSheet>';
}

function detailSheet(transactions, categories) {
  const data = getDetailData(transactions, categories);
  const rows = [{
    cells: DETAIL_HEADERS.map((header) => textCell(header, STYLE.header)),
    height: 28
  }];
  data.rows.forEach((row) => {
    rows.push({
      cells: [
        textCell(row[0], STYLE.center),
        textCell(row[1], STYLE.center),
        textCell(row[2], STYLE.text),
        textCell(row[3], STYLE.text),
        textCell(row[4], STYLE.text),
        textCell(row[5], STYLE.center),
        numberCell(row[6], STYLE.money),
        textCell(row[7], STYLE.text),
        textCell(row[8], STYLE.text),
        textCell(row[9], STYLE.text),
        textCell(row[10], STYLE.text),
        textCell(row[11], STYLE.text),
        textCell(row[12], STYLE.text)
      ]
    });
  });
  return {
    name: '分类明细',
    rows,
    cols: DETAIL_WIDTHS,
    freezeRows: 1,
    autoFilter: 'A1:M' + rows.length,
    selected: true,
    defaultRowHeight: 23
  };
}

function summarySheet(transactions, categories, options) {
  const data = getSummaryData(transactions, categories);
  const stamp = chinaDateTime(new Date(options.generatedAt).toISOString());
  const scopeLabel = options.scopeLabel || '全部账单';
  const meta1 = '导出时间：' + stamp + '（北京时间）　·　导出范围：' + scopeLabel;
  const dates = Array.from(new Set((transactions || []).map((tx) => tx.tradeDate).filter(Boolean))).sort();
  const rangeText = dates.length
    ? '账单日期：' + dates[0] + (dates.length > 1 ? ' 至 ' + dates[dates.length - 1] : '')
    : '';
  const meta2 = (rangeText ? rangeText + '　·　' : '') + '共 ' + data.totals.count + ' 笔（已分类 ' +
    data.classifiedCount + ' 笔，待分类 ' + data.pendingCount + ' 笔）';
  const rows = [{
    cells: [textCell('一笔一问 · 分类账单汇总', STYLE.title)],
    height: 34
  }, {
    cells: [textCell(meta1, STYLE.meta)],
    height: 22
  }, {
    cells: [textCell(meta2, STYLE.meta)],
    height: 24
  }, {
    cells: SUMMARY_HEADERS.map((header) => textCell(header, STYLE.header)),
    height: 28
  }];
  data.rows.forEach((group) => {
    rows.push({
      cells: [
        textCell(group.name, STYLE.text),
        numberCell(group.count, STYLE.integer),
        numberCell(moneyFromCents(group.expenseCents), STYLE.money),
        numberCell(moneyFromCents(group.incomeCents), STYLE.money),
        numberCell(moneyFromCents(group.neutralCents), STYLE.money),
        numberCell(moneyFromCents(group.incomeCents - group.expenseCents), STYLE.money)
      ]
    });
  });
  const t = data.totals;
  rows.push({
    cells: [
      textCell('合计', STYLE.totalText),
      numberCell(t.count, STYLE.totalInteger),
      numberCell(moneyFromCents(t.expenseCents), STYLE.totalMoney),
      numberCell(moneyFromCents(t.incomeCents), STYLE.totalMoney),
      numberCell(moneyFromCents(t.neutralCents), STYLE.totalMoney),
      numberCell(moneyFromCents(t.incomeCents - t.expenseCents), STYLE.totalMoney)
    ]
  });
  const lastDataRow = 4 + data.rows.length;
  return {
    name: '分类汇总',
    rows,
    cols: SUMMARY_WIDTHS,
    freezeRows: 4,
    autoFilter: 'A4:F' + lastDataRow,
    merges: ['A1:F1', 'A2:F2', 'A3:F3'],
    defaultRowHeight: 23
  };
}

function workbookXml() {
  return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" ' +
    'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
    '<bookViews><workbookView xWindow="0" yWindow="0" windowWidth="26000" windowHeight="12000"/></bookViews>' +
    '<sheets><sheet name="分类明细" sheetId="1" r:id="rId1"/><sheet name="分类汇总" sheetId="2" r:id="rId2"/></sheets>' +
    '<calcPr calcId="191029"/></workbook>';
}

function makeZipFiles(transactions, categories, options) {
  const generatedAt = options.generatedAt || Date.now();
  const local = Object.assign({}, options, { generatedAt });
  const detail = detailSheet(transactions, categories);
  const summary = summarySheet(transactions, categories, local);
  const iso = new Date(generatedAt).toISOString().replace(/\.\d{3}Z$/, 'Z');
  const contentTypes = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
    '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
    '<Default Extension="xml" ContentType="application/xml"/>' +
    '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
    '<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>' +
    '<Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>' +
    '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' +
    '<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>' +
    '<Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>' +
    '</Types>';
  const rels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>' +
    '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>' +
    '<Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/>' +
    '</Relationships>';
  const workbookRels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>' +
    '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/>' +
    '<Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>' +
    '</Relationships>';
  const core = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" ' +
    'xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" ' +
    'xmlns:dcmitype="http://purl.org/dc/dcmitype/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">' +
    '<dc:title>一笔一问 · 分类账单</dc:title><dc:creator>一笔一问</dc:creator><cp:lastModifiedBy>一笔一问</cp:lastModifiedBy>' +
    '<dcterms:created xsi:type="dcterms:W3CDTF">' + iso + '</dcterms:created>' +
    '<dcterms:modified xsi:type="dcterms:W3CDTF">' + iso + '</dcterms:modified></cp:coreProperties>';
  const app = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties" ' +
    'xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes">' +
    '<Application>一笔一问</Application><AppVersion>1.0</AppVersion></Properties>';
  return {
    '[Content_Types].xml': contentTypes,
    '_rels/.rels': rels,
    'docProps/app.xml': app,
    'docProps/core.xml': core,
    'xl/workbook.xml': workbookXml(),
    'xl/_rels/workbook.xml.rels': workbookRels,
    'xl/styles.xml': stylesXml(),
    'xl/worksheets/sheet1.xml': buildSheetXml(detail),
    'xl/worksheets/sheet2.xml': buildSheetXml(summary)
  };
}

/**
 * 生成“一笔一问”分类账单工作簿。
 * @param {Array} transactions 要导出的交易（已经按范围筛好的）
 * @param {Array} categories 当前分类目录
 * @param {{generatedAt?:number, scopeLabel?:string}} options
 * @returns {{bytes:Uint8Array, fileName:string, rowCount:number, summary:object}}
 */
function buildClassifiedWorkbook(transactions, categories, options) {
  const list = transactions || [];
  if (!list.length) {
    const err = new Error('没有可以导出的账单');
    err.userMessage = err.message;
    throw err;
  }
  const opts = options || {};
  const files = makeZipFiles(list, categories || [], opts);
  const zipped = {};
  Object.keys(files).forEach((name) => {
    zipped[name] = fflate.strToU8(files[name]);
  });
  const bytes = fflate.zipSync(zipped, { level: 6 });
  return {
    bytes,
    fileName: FILE_NAME,
    rowCount: list.length,
    summary: getSummaryData(list, categories || [])
  };
}

module.exports = {
  STYLE,
  DETAIL_HEADERS,
  SUMMARY_HEADERS,
  FILE_NAME,
  getDetailData,
  getSummaryData,
  buildClassifiedWorkbook,
  buildSheetXml,
  makeZipFiles,
  escapeXml,
  columnLetters
};

},
};
window.__PREVIEW_ASSETS__ = {"appJson":{"pages":["pages/home/home","pages/bills/bills","pages/categories/categories","pages/import/import","pages/export/export","pages/review/review","pages/day/day"],"window":{"navigationBarBackgroundColor":"#F4F0E6","navigationBarTextStyle":"black","navigationBarTitleText":"一笔一问","backgroundColor":"#F4F0E6","backgroundTextStyle":"light"},"tabBar":{"color":"#90978F","selectedColor":"#1B6B56","backgroundColor":"#FFFCF5","borderStyle":"white","list":[{"pagePath":"pages/home/home","text":"今日","iconPath":"assets/tab-home.png","selectedIconPath":"assets/tab-home-active.png"},{"pagePath":"pages/bills/bills","text":"账单","iconPath":"assets/tab-bills.png","selectedIconPath":"assets/tab-bills-active.png"},{"pagePath":"pages/categories/categories","text":"分类","iconPath":"assets/tab-cats.png","selectedIconPath":"assets/tab-cats-active.png"},{"pagePath":"pages/import/import","text":"导入","iconPath":"assets/tab-import.png","selectedIconPath":"assets/tab-import-active.png"}]},"style":"v2","sitemapLocation":"sitemap.json","lazyCodeLoading":"requiredComponents"},"appWxss":"page {\n  background: #F4F0E6;\n  color: #1B2D26;\n  font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei\", sans-serif;\n  font-size: 28rpx;\n  line-height: 1.55;\n  -webkit-font-smoothing: antialiased;\n}\n\nview, text, button, input, textarea, scroll-view, image {\n  box-sizing: border-box;\n}\n\nbutton {\n  font-family: inherit;\n  line-height: normal;\n}\n\nbutton::after {\n  border: none;\n}\n\n.page {\n  min-height: 100vh;\n  padding: 26rpx 32rpx 72rpx;\n}\n\n.display {\n  font-family: \"Songti SC\", \"STSong\", \"Noto Serif CJK SC\", \"SimSun\", Georgia, serif;\n  font-weight: 700;\n}\n\n.num {\n  font-variant-numeric: tabular-nums;\n  font-feature-settings: \"tnum\";\n}\n\n.eyebrow,\n.section-kicker {\n  color: #8A8F82;\n  font-size: 22rpx;\n  font-weight: 600;\n  letter-spacing: 4rpx;\n  line-height: 1.4;\n}\n\n.section-title {\n  color: #1B2D26;\n  font-size: 38rpx;\n  line-height: 1.3;\n}\n\n.section-head {\n  align-items: center;\n  display: flex;\n  justify-content: space-between;\n  margin-bottom: 22rpx;\n}\n\n.section-link {\n  color: #1B6B56;\n  font-size: 25rpx;\n  font-weight: 600;\n  padding: 12rpx 0 12rpx 24rpx;\n}\n\n.card {\n  background: #FFFCF5;\n  border: 1rpx solid rgba(27, 45, 38, 0.07);\n  border-radius: 36rpx;\n  box-shadow: 0 18rpx 48rpx rgba(52, 43, 22, 0.07);\n}\n\nbutton.btn {\n  align-items: center;\n  border-radius: 999rpx;\n  display: flex;\n  font-size: 29rpx;\n  font-weight: 600;\n  height: 96rpx;\n  justify-content: center;\n  letter-spacing: 1rpx;\n  margin: 0;\n  padding: 0 42rpx;\n  width: auto;\n}\n\nbutton.btn::after {\n  display: none;\n}\n\nbutton.btn-primary {\n  background: #1B6B56;\n  box-shadow: 0 14rpx 28rpx rgba(27, 107, 86, 0.22);\n  color: #FFFDF6;\n}\n\nbutton.btn-primary-hover {\n  background: #145342;\n}\n\nbutton.btn-soft {\n  background: #E3EFE8;\n  color: #185C4A;\n}\n\nbutton.btn-ghost {\n  background: transparent;\n  border: 2rpx solid #DAD4C6;\n  color: #46554D;\n  font-weight: 500;\n}\n\nbutton.btn-block {\n  width: 100%;\n}\n\nbutton.btn-small {\n  font-size: 25rpx;\n  height: 68rpx;\n  padding: 0 28rpx;\n}\n\nbutton.btn[disabled] {\n  box-shadow: none;\n  opacity: 0.38;\n}\n\n.tap-dim {\n  opacity: 0.68;\n}\n\n.tone-coral {\n  background: #FBE8DF;\n  color: #A9482C;\n}\n\n.tone-amber {\n  background: #FAF0D7;\n  color: #84601B;\n}\n\n.tone-moss {\n  background: #EAF1DC;\n  color: #4E692C;\n}\n\n.tone-teal {\n  background: #DDF1EA;\n  color: #176353;\n}\n\n.tone-sky {\n  background: #E0EDF8;\n  color: #2E5E8D;\n}\n\n.tone-iris {\n  background: #ECE8F8;\n  color: #58458D;\n}\n\n.tone-rose {\n  background: #F8E4EB;\n  color: #93425A;\n}\n\n.tone-slate {\n  background: #ECECE4;\n  color: #555F57;\n}\n\n.safe-bottom {\n  height: calc(24rpx + env(safe-area-inset-bottom));\n}\n","pages":{"pages/home/home":{"wxml":"<view class=\"page home\">\n  <view class=\"masthead\">\n    <view class=\"brand\">\n      <view class=\"brand-mark\">\n        <view class=\"brand-mark-ring\"></view>\n        <view class=\"brand-mark-dot\"></view>\n      </view>\n      <text class=\"brand-name display\">一笔一问</text>\n    </view>\n    <view class=\"import-pill\" bindtap=\"goImport\" hover-class=\"tap-dim\">\n      <text class=\"import-plus\">＋</text>\n      <text>导入账单</text>\n    </view>\n  </view>\n\n  <view class=\"hero-intro\">\n    <view class=\"date-line\">{{dateHeadline}}</view>\n    <view class=\"greeting display\">{{greeting}}。</view>\n  </view>\n\n  <block wx:if=\"{{ready && !hasData}}\">\n    <view class=\"welcome card\">\n      <view class=\"welcome-art\">\n        <view class=\"art-orbit art-orbit-one\"></view>\n        <view class=\"art-orbit art-orbit-two\"></view>\n        <view class=\"art-question display\">问</view>\n        <view class=\"art-dot art-dot-one\"></view>\n        <view class=\"art-dot art-dot-two\"></view>\n      </view>\n      <view class=\"eyebrow welcome-eyebrow\">WELCOME</view>\n      <view class=\"welcome-title display\">让每一笔，</view>\n      <view class=\"welcome-title display welcome-title-second\">都被认真想过。</view>\n      <view class=\"welcome-copy\">导入微信支付官方导出的个人账单。我会按天收好，并在你打开小程序时，一笔一笔问你怎么归类。</view>\n      <button class=\"btn btn-primary btn-block welcome-btn\" bindtap=\"goImport\" hover-class=\"btn-primary-hover\">导入第一份账单</button>\n      <view class=\"welcome-foot\">只在本机解析 · 不上传 · 不读取微信</view>\n    </view>\n\n    <view class=\"how card\">\n      <view class=\"section-kicker\">三步开始</view>\n      <view class=\"how-title display\">把账单交给我</view>\n      <view class=\"how-step\">\n        <view class=\"how-num display num\">01</view>\n        <view class=\"how-main\">\n          <view class=\"how-step-title\">在微信里申请导出</view>\n          <view class=\"how-step-copy\">我 → 服务 → 钱包 → 账单 → 右上角 … → 下载账单 → 用于个人对账</view>\n        </view>\n      </view>\n      <view class=\"how-step\">\n        <view class=\"how-num display num\">02</view>\n        <view class=\"how-main\">\n          <view class=\"how-step-title\">把 .xlsx 或 .csv 发给自己</view>\n          <view class=\"how-step-copy\">推荐接收方式选“微信支付”；若从邮箱收到带密码压缩包，请先在电脑解压后再转发。</view>\n        </view>\n      </view>\n      <view class=\"how-step how-step-last\">\n        <view class=\"how-num display num\">03</view>\n        <view class=\"how-main\">\n          <view class=\"how-step-title\">回到这里，选择文件导入</view>\n          <view class=\"how-step-copy\">导入完成后，打开小程序就会开始逐笔询问。分类目录随时可以自己改。</view>\n        </view>\n      </view>\n    </view>\n  </block>\n\n  <block wx:if=\"{{ready && hasData}}\">\n    <view class=\"hero\">\n      <view class=\"hero-glow\"></view>\n      <view class=\"hero-orbit hero-orbit-one\"></view>\n      <view class=\"hero-orbit hero-orbit-two\"></view>\n      <view class=\"hero-orbit hero-orbit-three\"></view>\n      <view class=\"hero-top\">\n        <text class=\"hero-eyebrow\">{{hasPending ? '待你回答' : '已经理清'}}</text>\n        <text class=\"hero-date\">{{todayHasData ? '今日 · ' + todayDecor._count + ' 笔' : '共 ' + totalDays + ' 天记录'}}</text>\n      </view>\n      <view class=\"hero-main\">\n        <view class=\"hero-count-row\" wx:if=\"{{hasPending}}\">\n          <text class=\"hero-count display num\">{{pendingCount}}</text>\n          <text class=\"hero-unit\">笔</text>\n        </view>\n        <view class=\"hero-check\" wx:else>\n          <view class=\"hero-check-inner\">✓</view>\n        </view>\n        <view class=\"hero-title display\">{{heroTitle}}</view>\n        <view class=\"hero-copy\">{{heroSub}}</view>\n      </view>\n      <view class=\"hero-foot\" wx:if=\"{{hasPending}}\">\n        <view class=\"hero-amount\">\n          <text class=\"hero-amount-label\">待分类金额</text>\n          <text class=\"hero-amount-value num\">{{pendingCentsText}}</text>\n        </view>\n        <button class=\"btn hero-btn\" bindtap=\"goReview\" hover-class=\"hero-btn-hover\">开始逐笔分类 <text class=\"hero-arrow\">→</text></button>\n      </view>\n    </view>\n\n    <view class=\"today-card card\" wx:if=\"{{todayHasData}}\">\n      <view class=\"today-head\">\n        <view>\n          <view class=\"section-kicker\">今天的账单</view>\n          <view class=\"today-date\">{{todayDecor._fullDateLabel}}</view>\n        </view>\n        <view class=\"today-seal\">今日</view>\n      </view>\n      <view class=\"today-grid\">\n        <view class=\"stat stat-first\">\n          <view class=\"stat-label\">支出</view>\n          <view class=\"stat-value display num\">{{todayDecor._expense}}</view>\n        </view>\n        <view class=\"stat\">\n          <view class=\"stat-label\">收入</view>\n          <view class=\"stat-value display num stat-income\">{{todayDecor._income}}</view>\n        </view>\n        <view class=\"stat\">\n          <view class=\"stat-label\">待分类</view>\n          <view class=\"stat-value display num {{todayDecor._pendingCount ? 'stat-pending' : 'stat-clear'}}\">{{todayDecor._pendingCount}}</view>\n        </view>\n      </view>\n      <view class=\"today-progress\" wx:if=\"{{todayDecor._pendingCount}}\">\n        <view class=\"today-progress-track\"><view class=\"today-progress-fill\" style=\"width: {{todayDecor._progress}}%;\"></view></view>\n        <text class=\"today-progress-text\">已理清 {{todayDecor._classifiedCount}} / {{todayDecor._count}} 笔</text>\n      </view>\n    </view>\n\n    <view class=\"today-empty card\" wx:elif=\"{{latestDay}}\" bindtap=\"goImport\" hover-class=\"tap-dim\">\n      <view class=\"today-empty-mark\">···</view>\n      <view class=\"today-empty-main\">\n        <view class=\"section-kicker\">今天</view>\n        <view class=\"today-empty-title\">今天还没有导入记录</view>\n        <view class=\"today-empty-copy\">最近的一份是 {{latestDay._dateTitle}}，共 {{latestDay._count}} 笔。</view>\n      </view>\n      <view class=\"today-empty-arrow\">›</view>\n    </view>\n\n    <view class=\"section-head recent-head\">\n      <view class=\"section-title display\">最近的日子</view>\n      <view class=\"section-link\" bindtap=\"goBills\">全部账单 →</view>\n    </view>\n    <view class=\"recent-list card\">\n      <view\n        wx:for=\"{{recentDays}}\"\n        wx:key=\"date\"\n        class=\"day-row\"\n        data-date=\"{{item.date}}\"\n        bindtap=\"goDay\"\n        hover-class=\"row-pressed\"\n      >\n        <view class=\"day-date\">\n          <text class=\"day-num display num\">{{item._dayNumber}}</text>\n          <text class=\"day-week\">{{item._weekday}}</text>\n        </view>\n        <view class=\"day-main\">\n          <view class=\"day-title\">{{item._dateTitle}}<text wx:if=\"{{item._pendingCount}}\" class=\"day-pending-dot\"></text></view>\n          <view class=\"day-meta\">{{item._count}} 笔 · 支出 {{item._expense}}{{item.incomeCents > 0 ? ' · 收入 ' + item._income : ''}}</view>\n        </view>\n        <view class=\"day-side\">\n          <view wx:if=\"{{item._pendingCount}}\" class=\"day-badge day-badge-pending\">待分 {{item._pendingCount}}</view>\n          <view wx:else class=\"day-badge day-badge-done\">已理清</view>\n          <text class=\"day-arrow\">›</text>\n        </view>\n      </view>\n    </view>\n    <view class=\"data-note\">账单只保存在本机微信缓存中，不会上传。</view>\n  </block>\n</view>\n","wxss":".home {\n  padding-top: 20rpx;\n}\n\n.masthead {\n  align-items: center;\n  display: flex;\n  justify-content: space-between;\n}\n\n.brand {\n  align-items: center;\n  display: flex;\n}\n\n.brand-mark {\n  background: #1B6B56;\n  border-radius: 19rpx;\n  height: 58rpx;\n  margin-right: 16rpx;\n  overflow: hidden;\n  position: relative;\n  transform: rotate(-4deg);\n  width: 58rpx;\n}\n\n.brand-mark-ring {\n  border: 3rpx solid #F5D680;\n  border-radius: 50%;\n  height: 32rpx;\n  left: 8rpx;\n  position: absolute;\n  top: 8rpx;\n  width: 32rpx;\n}\n\n.brand-mark-dot {\n  background: #F5D680;\n  border-radius: 50%;\n  height: 10rpx;\n  position: absolute;\n  right: 9rpx;\n  top: 11rpx;\n  width: 10rpx;\n}\n\n.brand-name {\n  color: #18382F;\n  font-size: 34rpx;\n  letter-spacing: 2rpx;\n  line-height: 1;\n}\n\n.import-pill {\n  align-items: center;\n  background: #FFFCF5;\n  border: 1rpx solid #E1D9C9;\n  border-radius: 999rpx;\n  box-shadow: 0 8rpx 22rpx rgba(67, 52, 24, 0.06);\n  color: #1B6B56;\n  display: flex;\n  font-size: 25rpx;\n  font-weight: 600;\n  height: 66rpx;\n  padding: 0 26rpx 0 20rpx;\n}\n\n.import-plus {\n  font-size: 31rpx;\n  font-weight: 400;\n  line-height: 1;\n  margin-right: 6rpx;\n  margin-top: -3rpx;\n}\n\n.hero-intro {\n  margin-top: 44rpx;\n}\n\n.date-line {\n  color: #7B867B;\n  font-size: 25rpx;\n  letter-spacing: 2rpx;\n}\n\n.greeting {\n  color: #18382F;\n  font-size: 58rpx;\n  letter-spacing: 1rpx;\n  line-height: 1.35;\n  margin-top: 4rpx;\n}\n\n/* 欢迎与使用说明 */\n.welcome {\n  margin-top: 32rpx;\n  overflow: hidden;\n  padding: 46rpx 38rpx 36rpx;\n  position: relative;\n}\n\n.welcome-art {\n  background: #E4EFE7;\n  border-radius: 50%;\n  height: 186rpx;\n  margin-bottom: 30rpx;\n  position: relative;\n  width: 186rpx;\n}\n\n.art-orbit {\n  border: 2rpx solid rgba(27, 107, 86, 0.14);\n  border-radius: 50%;\n  position: absolute;\n}\n\n.art-orbit-one {\n  height: 250rpx;\n  left: -32rpx;\n  top: -32rpx;\n  width: 250rpx;\n}\n\n.art-orbit-two {\n  border-color: rgba(27, 107, 86, 0.09);\n  height: 318rpx;\n  left: -66rpx;\n  top: -66rpx;\n  width: 318rpx;\n}\n\n.art-question {\n  color: #1B6B56;\n  font-size: 98rpx;\n  left: 46rpx;\n  line-height: 1;\n  position: absolute;\n  top: 40rpx;\n}\n\n.art-dot {\n  border-radius: 50%;\n  position: absolute;\n}\n\n.art-dot-one {\n  background: #E68A63;\n  height: 24rpx;\n  right: 12rpx;\n  top: 30rpx;\n  width: 24rpx;\n}\n\n.art-dot-two {\n  background: #F2C85B;\n  bottom: 16rpx;\n  height: 18rpx;\n  left: 22rpx;\n  width: 18rpx;\n}\n\n.welcome-eyebrow {\n  color: #9A8063;\n}\n\n.welcome-title {\n  color: #18382F;\n  font-size: 49rpx;\n  letter-spacing: 1rpx;\n  line-height: 1.5;\n  margin-top: 12rpx;\n}\n\n.welcome-title-second {\n  margin-top: 0;\n}\n\n.welcome-copy {\n  color: #67736A;\n  font-size: 28rpx;\n  line-height: 1.8;\n  margin-top: 18rpx;\n}\n\n.welcome-btn {\n  margin-top: 34rpx;\n}\n\n.welcome-foot {\n  color: #9B9D90;\n  font-size: 22rpx;\n  letter-spacing: 1rpx;\n  margin-top: 22rpx;\n  text-align: center;\n}\n\n.how {\n  margin-top: 26rpx;\n  padding: 36rpx 34rpx 12rpx;\n}\n\n.how-title {\n  color: #18382F;\n  font-size: 40rpx;\n  margin-top: 8rpx;\n  margin-bottom: 26rpx;\n}\n\n.how-step {\n  border-top: 1rpx solid #EEE7DA;\n  display: flex;\n  padding: 24rpx 0;\n}\n\n.how-step-last {\n  padding-bottom: 28rpx;\n}\n\n.how-num {\n  color: #D28C63;\n  flex-shrink: 0;\n  font-size: 30rpx;\n  font-style: italic;\n  line-height: 1.5;\n  margin-right: 22rpx;\n  width: 50rpx;\n}\n\n.how-main {\n  flex: 1;\n  min-width: 0;\n}\n\n.how-step-title {\n  color: #233D33;\n  font-size: 28rpx;\n  font-weight: 600;\n}\n\n.how-step-copy {\n  color: #7B8378;\n  font-size: 24rpx;\n  line-height: 1.7;\n  margin-top: 6rpx;\n}\n\n/* 深绿色待办主卡 */\n.hero {\n  background: linear-gradient(140deg, #123F35 0%, #1B6B57 100%);\n  border-radius: 44rpx;\n  box-shadow: 0 24rpx 48rpx rgba(18, 63, 53, 0.22);\n  color: #FFFCF2;\n  margin-top: 34rpx;\n  overflow: hidden;\n  padding: 36rpx 36rpx 34rpx;\n  position: relative;\n}\n\n.hero-glow {\n  background: rgba(245, 214, 128, 0.09);\n  border-radius: 50%;\n  height: 330rpx;\n  position: absolute;\n  right: -70rpx;\n  top: -90rpx;\n  width: 330rpx;\n}\n\n.hero-orbit {\n  border: 1rpx solid rgba(245, 214, 128, 0.16);\n  border-radius: 50%;\n  position: absolute;\n}\n\n.hero-orbit-one {\n  height: 260rpx;\n  right: -32rpx;\n  top: -70rpx;\n  width: 260rpx;\n}\n\n.hero-orbit-two {\n  height: 380rpx;\n  right: -92rpx;\n  top: -130rpx;\n  width: 380rpx;\n}\n\n.hero-orbit-three {\n  border-color: rgba(245, 214, 128, 0.08);\n  bottom: -190rpx;\n  height: 380rpx;\n  left: -180rpx;\n  width: 380rpx;\n}\n\n.hero-top {\n  align-items: center;\n  display: flex;\n  justify-content: space-between;\n  position: relative;\n  z-index: 1;\n}\n\n.hero-eyebrow {\n  color: #F5D680;\n  font-size: 23rpx;\n  font-weight: 600;\n  letter-spacing: 5rpx;\n}\n\n.hero-date {\n  color: rgba(255, 250, 235, 0.6);\n  font-size: 23rpx;\n}\n\n.hero-main {\n  margin-top: 22rpx;\n  position: relative;\n  z-index: 1;\n}\n\n.hero-count-row {\n  align-items: baseline;\n  display: flex;\n  margin-bottom: 2rpx;\n}\n\n.hero-count {\n  color: #FFFCF4;\n  font-size: 152rpx;\n  font-weight: 700;\n  letter-spacing: -6rpx;\n  line-height: 1;\n}\n\n.hero-unit {\n  color: #F5D680;\n  font-size: 29rpx;\n  font-weight: 600;\n  margin-left: 18rpx;\n}\n\n.hero-title {\n  font-size: 44rpx;\n  letter-spacing: 1rpx;\n  line-height: 1.4;\n  margin-top: 8rpx;\n}\n\n.hero-copy {\n  color: rgba(255, 250, 235, 0.64);\n  font-size: 24rpx;\n  line-height: 1.7;\n  margin-top: 12rpx;\n  max-width: 590rpx;\n}\n\n.hero-foot {\n  align-items: center;\n  display: flex;\n  justify-content: space-between;\n  margin-top: 32rpx;\n  position: relative;\n  z-index: 1;\n}\n\n.hero-amount-label {\n  color: rgba(255, 250, 235, 0.55);\n  display: block;\n  font-size: 22rpx;\n  margin-bottom: 4rpx;\n}\n\n.hero-amount-value {\n  color: #F5D680;\n  font-size: 31rpx;\n  font-weight: 600;\n  letter-spacing: 1rpx;\n}\n\nbutton.hero-btn {\n  background: #F5D680;\n  box-shadow: none;\n  color: #17392F;\n  flex-shrink: 0;\n  font-size: 28rpx;\n  font-weight: 700;\n  height: 84rpx;\n  padding: 0 32rpx;\n}\n\nbutton.hero-btn-hover {\n  background: #EAC45F;\n}\n\n.hero-arrow {\n  font-family: Georgia, \"Times New Roman\", serif;\n  font-size: 34rpx;\n  font-weight: 400;\n  line-height: 1;\n  margin-left: 12rpx;\n  margin-top: -2rpx;\n}\n\n.hero-check {\n  align-items: center;\n  background: #F5D680;\n  border-radius: 50%;\n  display: flex;\n  height: 116rpx;\n  justify-content: center;\n  margin-bottom: 10rpx;\n  width: 116rpx;\n}\n\n.hero-check-inner {\n  color: #18382F;\n  font-size: 62rpx;\n  font-weight: 700;\n  line-height: 1;\n}\n\n/* 今日概览 */\n.today-card {\n  margin-top: 26rpx;\n  padding: 32rpx 34rpx 30rpx;\n}\n\n.today-head {\n  align-items: flex-start;\n  display: flex;\n  justify-content: space-between;\n}\n\n.today-date {\n  color: #2C443A;\n  font-size: 29rpx;\n  font-weight: 600;\n  margin-top: 8rpx;\n}\n\n.today-seal {\n  border: 2rpx solid #D99070;\n  border-radius: 12rpx;\n  color: #C5694A;\n  font-family: \"Songti SC\", \"STSong\", serif;\n  font-size: 22rpx;\n  font-weight: 700;\n  letter-spacing: 3rpx;\n  padding: 8rpx 10rpx 8rpx 13rpx;\n  transform: rotate(5deg);\n}\n\n.today-grid {\n  display: flex;\n  margin-top: 30rpx;\n}\n\n.stat {\n  border-left: 1rpx solid #EAE3D6;\n  flex: 1;\n  min-width: 0;\n  padding-left: 26rpx;\n}\n\n.stat-first {\n  border-left: none;\n  padding-left: 0;\n}\n\n.stat-label {\n  color: #8B9186;\n  font-size: 23rpx;\n  letter-spacing: 1rpx;\n}\n\n.stat-value {\n  color: #203A30;\n  font-size: 39rpx;\n  line-height: 1.25;\n  margin-top: 10rpx;\n  white-space: nowrap;\n}\n\n.stat-income {\n  color: #1B6B56;\n}\n\n.stat-pending {\n  color: #C5694A;\n}\n\n.stat-clear {\n  color: #1B6B56;\n}\n\n.today-progress {\n  align-items: center;\n  border-top: 1rpx solid #EEE8DC;\n  display: flex;\n  margin-top: 28rpx;\n  padding-top: 22rpx;\n}\n\n.today-progress-track {\n  background: #EAE5D8;\n  border-radius: 999rpx;\n  flex: 1;\n  height: 10rpx;\n  overflow: hidden;\n}\n\n.today-progress-fill {\n  background: #1B6B56;\n  border-radius: 999rpx;\n  height: 10rpx;\n}\n\n.today-progress-text {\n  color: #858D81;\n  flex-shrink: 0;\n  font-size: 22rpx;\n  margin-left: 20rpx;\n}\n\n.today-empty {\n  align-items: center;\n  display: flex;\n  margin-top: 26rpx;\n  padding: 28rpx 30rpx;\n}\n\n.today-empty-mark {\n  align-items: center;\n  background: #F1EBDD;\n  border-radius: 50%;\n  color: #A59F8D;\n  display: flex;\n  flex-shrink: 0;\n  font-size: 32rpx;\n  height: 84rpx;\n  justify-content: center;\n  letter-spacing: 2rpx;\n  line-height: 1;\n  margin-right: 24rpx;\n  width: 84rpx;\n}\n\n.today-empty-main {\n  flex: 1;\n  min-width: 0;\n}\n\n.today-empty-title {\n  color: #2C443A;\n  font-size: 29rpx;\n  font-weight: 600;\n  margin-top: 6rpx;\n}\n\n.today-empty-copy {\n  color: #8A9286;\n  font-size: 23rpx;\n  margin-top: 4rpx;\n}\n\n.today-empty-arrow,\n.day-arrow {\n  color: #B0B2A5;\n  font-family: Georgia, \"Times New Roman\", serif;\n  font-size: 40rpx;\n  line-height: 1;\n}\n\n/* 最近的日子 */\n.recent-head {\n  margin-bottom: 18rpx;\n  margin-top: 44rpx;\n}\n\n.recent-list {\n  padding: 4rpx 26rpx;\n}\n\n.day-row {\n  align-items: center;\n  border-bottom: 1rpx solid #EEE8DB;\n  display: flex;\n  padding: 25rpx 0;\n}\n\n.day-row:last-child {\n  border-bottom: none;\n}\n\n.row-pressed {\n  opacity: 0.6;\n}\n\n.day-date {\n  align-items: center;\n  background: #F4F0E6;\n  border-radius: 22rpx;\n  display: flex;\n  flex-direction: column;\n  flex-shrink: 0;\n  height: 94rpx;\n  justify-content: center;\n  width: 84rpx;\n}\n\n.day-num {\n  color: #2C443A;\n  font-size: 42rpx;\n  line-height: 1.05;\n}\n\n.day-week {\n  color: #8C9286;\n  font-size: 20rpx;\n  line-height: 1.4;\n  margin-top: 3rpx;\n}\n\n.day-main {\n  flex: 1;\n  min-width: 0;\n  padding: 0 20rpx;\n}\n\n.day-title {\n  align-items: center;\n  color: #2B4238;\n  display: flex;\n  font-size: 29rpx;\n  font-weight: 600;\n}\n\n.day-pending-dot {\n  background: #D86F4D;\n  border-radius: 50%;\n  display: inline-block;\n  height: 11rpx;\n  margin-left: 10rpx;\n  width: 11rpx;\n}\n\n.day-meta {\n  color: #858D81;\n  font-size: 23rpx;\n  margin-top: 6rpx;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.day-side {\n  align-items: center;\n  display: flex;\n  flex-shrink: 0;\n}\n\n.day-badge {\n  border-radius: 999rpx;\n  font-size: 21rpx;\n  font-weight: 600;\n  padding: 7rpx 16rpx;\n  white-space: nowrap;\n}\n\n.day-badge-pending {\n  background: #FBEBE1;\n  color: #A94C30;\n}\n\n.day-badge-done {\n  background: #E5F0E8;\n  color: #1B6B56;\n}\n\n.day-arrow {\n  font-size: 36rpx;\n  margin-left: 8rpx;\n}\n\n.data-note {\n  color: #9C9D91;\n  font-size: 22rpx;\n  line-height: 1.7;\n  margin-top: 34rpx;\n  padding: 0 18rpx;\n  text-align: center;\n}\n","json":{"navigationBarTitleText":" "}},"pages/bills/bills":{"wxml":"<view class=\"page bills\">\n  <view class=\"bills-head\">\n    <view>\n      <view class=\"eyebrow\">ALL BILLS</view>\n      <view class=\"bills-title display\">每一天，都有迹可循。</view>\n    </view>\n    <view class=\"bills-import\" bindtap=\"goImport\" hover-class=\"tap-dim\">＋ 导入</view>\n  </view>\n\n  <block wx:if=\"{{ready && hasData}}\">\n    <view class=\"bills-overview\">\n      <view class=\"overview-orbit\"></view>\n      <view class=\"overview-top\">\n        <text class=\"overview-kicker\">已导入 {{totalDays}} 天</text>\n        <view class=\"overview-pill {{pendingCount > 0 ? 'overview-pill-pending' : ''}}\">{{pendingCount > 0 ? '待分 ' + pendingCount + ' 笔' : '全部已理清'}}</view>\n      </view>\n      <view class=\"overview-stats\">\n        <view class=\"overview-stat overview-stat-first\">\n          <text class=\"overview-label\">累计支出</text>\n          <text class=\"overview-value display num\">{{totalExpense}}</text>\n        </view>\n        <view class=\"overview-stat\">\n          <text class=\"overview-label\">累计收入</text>\n          <text class=\"overview-value overview-value-gold display num\">{{totalIncome}}</text>\n        </view>\n      </view>\n    </view>\n\n    <view class=\"export-entry\" bindtap=\"goExport\" hover-class=\"row-pressed\">\n      <view class=\"export-entry-badge\">XLSX</view>\n      <view class=\"export-entry-main\">\n        <view class=\"export-entry-title\">导出分类账单</view>\n        <view class=\"export-entry-copy\">Excel 工作簿 · 分类明细 + 分类汇总</view>\n      </view>\n      <text class=\"export-entry-arrow\">›</text>\n    </view>\n\n    <view wx:for=\"{{months}}\" wx:key=\"key\" class=\"month-block\">\n      <view class=\"month-head\">\n        <text class=\"month-label display\">{{item.label}}</text>\n        <text class=\"month-meta\">{{item.count}} 天 · {{item.txCount}} 笔</text>\n      </view>\n      <view class=\"month-list card\">\n        <view\n          wx:for=\"{{item.days}}\"\n          wx:for-item=\"day\"\n          wx:key=\"date\"\n          class=\"bill-day\"\n          data-date=\"{{day.date}}\"\n          bindtap=\"goDay\"\n          hover-class=\"row-pressed\"\n        >\n          <view class=\"bill-date\">\n            <text class=\"bill-daynum display num\">{{day._dayNumber}}</text>\n            <text class=\"bill-week\">{{day._weekday}}</text>\n          </view>\n          <view class=\"bill-main\">\n            <view class=\"bill-title\">{{day._dateTitle}}</view>\n            <view class=\"bill-meta\">\n              <text>支出 {{day._expense}}</text>\n              <text class=\"bill-meta-dot\">·</text>\n              <text>{{day._count}} 笔</text>\n            </view>\n          </view>\n          <view class=\"bill-side\">\n            <view class=\"bill-badge {{day._pendingCount ? 'bill-badge-pending' : 'bill-badge-done'}}\">{{day._pendingCount ? '待分 ' + day._pendingCount : '已理清'}}</view>\n            <text class=\"bill-arrow\">›</text>\n          </view>\n        </view>\n      </view>\n    </view>\n    <view class=\"bills-note\">支出、收入按微信支付账单原有字段统计；不计收支的条目也逐笔保留。</view>\n  </block>\n\n  <block wx:if=\"{{ready && !hasData}}\">\n    <view class=\"bills-empty card\">\n      <view class=\"bills-empty-art\">\n        <view class=\"empty-sheet empty-sheet-back\"></view>\n        <view class=\"empty-sheet empty-sheet-front\">\n          <view class=\"empty-line empty-line-long\"></view>\n          <view class=\"empty-line\"></view>\n          <view class=\"empty-line empty-line-short\"></view>\n        </view>\n      </view>\n      <view class=\"eyebrow bills-empty-eyebrow\">EMPTY LEDGER</view>\n      <view class=\"bills-empty-title display\">还没有账单记录。</view>\n      <view class=\"bills-empty-copy\">导入第一份微信支付个人账单后，这里会按月份和日期列出每一天。点开某一天，就能看明细、逐笔分类或修改分类。</view>\n      <button class=\"btn btn-primary btn-block\" bindtap=\"goImport\" hover-class=\"btn-primary-hover\">去导入账单</button>\n    </view>\n  </block>\n</view>\n","wxss":".bills {\n  padding-top: 22rpx;\n}\n\n.bills-head {\n  align-items: flex-start;\n  display: flex;\n  justify-content: space-between;\n  padding: 6rpx 4rpx 0;\n}\n\n.bills-title {\n  color: #18382F;\n  font-size: 48rpx;\n  letter-spacing: 1rpx;\n  line-height: 1.4;\n  margin-top: 10rpx;\n}\n\n.bills-import {\n  background: #FFFCF5;\n  border: 1rpx solid #E1D9C9;\n  border-radius: 999rpx;\n  box-shadow: 0 8rpx 22rpx rgba(67, 52, 24, 0.06);\n  color: #1B6B56;\n  flex-shrink: 0;\n  font-size: 25rpx;\n  font-weight: 600;\n  margin-left: 16rpx;\n  margin-top: 6rpx;\n  padding: 13rpx 26rpx;\n}\n\n.bills-overview {\n  background: linear-gradient(140deg, #123F35 0%, #1C6955 100%);\n  border-radius: 40rpx;\n  box-shadow: 0 22rpx 44rpx rgba(18, 63, 53, 0.2);\n  color: #FFFCF4;\n  margin-top: 34rpx;\n  overflow: hidden;\n  padding: 30rpx 34rpx 34rpx;\n  position: relative;\n}\n\n.overview-orbit {\n  border: 1rpx solid rgba(245, 214, 128, 0.17);\n  border-radius: 50%;\n  height: 320rpx;\n  position: absolute;\n  right: -120rpx;\n  top: -150rpx;\n  width: 320rpx;\n}\n\n.overview-top {\n  align-items: center;\n  display: flex;\n  justify-content: space-between;\n  position: relative;\n  z-index: 1;\n}\n\n.overview-kicker {\n  color: #F5D680;\n  font-size: 23rpx;\n  font-weight: 600;\n  letter-spacing: 3rpx;\n}\n\n.overview-pill {\n  background: rgba(255, 252, 244, 0.11);\n  border: 1rpx solid rgba(255, 252, 244, 0.14);\n  border-radius: 999rpx;\n  color: rgba(255, 252, 244, 0.82);\n  font-size: 22rpx;\n  padding: 7rpx 18rpx;\n}\n\n.overview-pill-pending {\n  background: rgba(245, 214, 128, 0.15);\n  border-color: rgba(245, 214, 128, 0.24);\n  color: #F5D680;\n}\n\n.overview-stats {\n  display: flex;\n  margin-top: 28rpx;\n  position: relative;\n  z-index: 1;\n}\n\n.overview-stat {\n  border-left: 1rpx solid rgba(255, 252, 244, 0.13);\n  flex: 1;\n  min-width: 0;\n  padding-left: 28rpx;\n}\n\n.overview-stat-first {\n  border-left: none;\n  padding-left: 0;\n}\n\n.overview-label {\n  color: rgba(255, 252, 244, 0.55);\n  display: block;\n  font-size: 22rpx;\n}\n\n.overview-value {\n  color: #FFFCF4;\n  display: block;\n  font-size: 49rpx;\n  line-height: 1.3;\n  margin-top: 4rpx;\n  white-space: nowrap;\n}\n\n.overview-value-gold {\n  color: #F5D680;\n}\n\n.export-entry {\n  align-items: center;\n  background: #FFFCF5;\n  border: 1rpx solid rgba(27, 45, 38, 0.07);\n  border-radius: 30rpx;\n  box-shadow: 0 14rpx 32rpx rgba(52, 43, 22, 0.06);\n  display: flex;\n  margin-top: 24rpx;\n  padding: 22rpx 24rpx;\n}\n\n.export-entry-badge {\n  align-items: center;\n  background: #1B6B56;\n  border-radius: 19rpx;\n  color: #F5D680;\n  display: flex;\n  flex-shrink: 0;\n  font-family: Georgia, \"Times New Roman\", serif;\n  font-size: 21rpx;\n  font-weight: 700;\n  height: 72rpx;\n  justify-content: center;\n  letter-spacing: 1rpx;\n  margin-right: 18rpx;\n  transform: rotate(-3deg);\n  width: 82rpx;\n}\n\n.export-entry-main {\n  flex: 1;\n  min-width: 0;\n}\n\n.export-entry-title {\n  color: #2A4237;\n  font-size: 29rpx;\n  font-weight: 600;\n  line-height: 1.4;\n}\n\n.export-entry-copy {\n  color: #8B9388;\n  font-size: 22rpx;\n  line-height: 1.6;\n  margin-top: 4rpx;\n}\n\n.export-entry-arrow {\n  color: #B0B2A5;\n  flex-shrink: 0;\n  font-family: Georgia, \"Times New Roman\", serif;\n  font-size: 38rpx;\n  line-height: 1;\n  margin-left: 12rpx;\n}\n\n.month-block {\n  margin-top: 44rpx;\n}\n\n.month-head {\n  align-items: baseline;\n  display: flex;\n  justify-content: space-between;\n  margin-bottom: 16rpx;\n  padding: 0 6rpx;\n}\n\n.month-label {\n  color: #2A4237;\n  font-size: 35rpx;\n}\n\n.month-meta {\n  color: #8D9589;\n  font-size: 23rpx;\n}\n\n.month-list {\n  padding: 4rpx 26rpx;\n}\n\n.bill-day {\n  align-items: center;\n  border-bottom: 1rpx solid #EEE8DB;\n  display: flex;\n  padding: 25rpx 0;\n}\n\n.bill-day:last-child {\n  border-bottom: none;\n}\n\n.row-pressed {\n  opacity: 0.6;\n}\n\n.bill-date {\n  align-items: center;\n  background: #F4F0E6;\n  border-radius: 22rpx;\n  display: flex;\n  flex-direction: column;\n  flex-shrink: 0;\n  height: 94rpx;\n  justify-content: center;\n  width: 84rpx;\n}\n\n.bill-daynum {\n  color: #2C443A;\n  font-size: 42rpx;\n  line-height: 1.05;\n}\n\n.bill-week {\n  color: #8C9286;\n  font-size: 20rpx;\n  line-height: 1.4;\n  margin-top: 3rpx;\n}\n\n.bill-main {\n  flex: 1;\n  min-width: 0;\n  padding: 0 20rpx;\n}\n\n.bill-title {\n  color: #2B4238;\n  font-size: 29rpx;\n  font-weight: 600;\n}\n\n.bill-meta {\n  color: #858D81;\n  font-size: 23rpx;\n  margin-top: 6rpx;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.bill-meta-dot {\n  margin: 0 9rpx;\n  opacity: 0.65;\n}\n\n.bill-side {\n  align-items: center;\n  display: flex;\n  flex-shrink: 0;\n}\n\n.bill-badge {\n  border-radius: 999rpx;\n  font-size: 21rpx;\n  font-weight: 600;\n  padding: 7rpx 16rpx;\n  white-space: nowrap;\n}\n\n.bill-badge-pending {\n  background: #FBEBE1;\n  color: #A94C30;\n}\n\n.bill-badge-done {\n  background: #E5F0E8;\n  color: #1B6B56;\n}\n\n.bill-arrow {\n  color: #B0B2A5;\n  font-family: Georgia, \"Times New Roman\", serif;\n  font-size: 36rpx;\n  line-height: 1;\n  margin-left: 8rpx;\n}\n\n.bills-note {\n  color: #9C9D91;\n  font-size: 22rpx;\n  line-height: 1.7;\n  margin-top: 34rpx;\n  padding: 0 18rpx;\n  text-align: center;\n}\n\n.bills-empty {\n  margin-top: 40rpx;\n  padding: 54rpx 38rpx 40rpx;\n  text-align: center;\n}\n\n.bills-empty-art {\n  height: 196rpx;\n  margin: 0 auto 28rpx;\n  position: relative;\n  width: 196rpx;\n}\n\n.empty-sheet {\n  border-radius: 18rpx;\n  height: 158rpx;\n  position: absolute;\n  width: 122rpx;\n}\n\n.empty-sheet-back {\n  background: #DDEAE1;\n  left: 22rpx;\n  top: 14rpx;\n  transform: rotate(-12deg);\n}\n\n.empty-sheet-front {\n  background: #FFFDF8;\n  border: 2rpx solid #DED6C7;\n  box-shadow: 0 12rpx 24rpx rgba(61, 48, 23, 0.08);\n  left: 48rpx;\n  padding: 38rpx 18rpx 0;\n  top: 14rpx;\n  transform: rotate(6deg);\n}\n\n.empty-line {\n  background: #E4DED1;\n  border-radius: 999rpx;\n  height: 8rpx;\n  margin-bottom: 16rpx;\n  width: 68%;\n}\n\n.empty-line-long {\n  background: #D59673;\n  width: 88%;\n}\n\n.empty-line-short {\n  width: 42%;\n}\n\n.bills-empty-eyebrow {\n  color: #B37C57;\n}\n\n.bills-empty-title {\n  color: #18382F;\n  font-size: 45rpx;\n  line-height: 1.4;\n  margin-top: 12rpx;\n}\n\n.bills-empty-copy {\n  color: #78847A;\n  font-size: 26rpx;\n  line-height: 1.8;\n  margin: 14rpx 0 34rpx;\n  text-align: left;\n}\n","json":{"navigationBarTitleText":"账单"}},"pages/categories/categories":{"wxml":"<view class=\"page categories\">\n  <view class=\"cat-head\">\n    <view class=\"cat-head-copy\">\n      <view class=\"eyebrow\">MY CATEGORIES</view>\n      <view class=\"cat-title display\">按你的生活来分。</view>\n      <view class=\"cat-intro\">新增、改名、换图标和颜色，或者调整顺序。选择题里会立刻用上新的目录。</view>\n    </view>\n    <view class=\"cat-add\" bindtap=\"openNew\" hover-class=\"tap-dim\">＋ 新建</view>\n  </view>\n\n  <view class=\"cat-summary\">\n    <text class=\"cat-summary-strong\">{{categories.length}}</text>\n    <text> 个分类</text>\n    <text class=\"cat-summary-dot\">·</text>\n    <text>已归类 {{usedCount}} 笔</text>\n  </view>\n\n  <view class=\"cat-list card\" wx:if=\"{{ready}}\">\n    <view\n      wx:for=\"{{categories}}\"\n      wx:key=\"id\"\n      class=\"cat-row\"\n      data-id=\"{{item.id}}\"\n      bindtap=\"openEdit\"\n      hover-class=\"row-pressed\"\n    >\n      <view class=\"cat-icon tone-{{item.color}}\">{{item.icon}}</view>\n      <view class=\"cat-main\">\n        <view class=\"cat-name\">{{item.name}}</view>\n        <view class=\"cat-usage\">{{item._usage ? '已用于 ' + item._usage + ' 笔账单' : '还没有用过'}}</view>\n      </view>\n      <view class=\"cat-order\">\n        <view class=\"order-btn {{item._canUp ? '' : 'is-disabled'}}\" data-id=\"{{item.id}}\" data-dir=\"-1\" catchtap=\"move\">↑</view>\n        <view class=\"order-btn {{item._canDown ? '' : 'is-disabled'}}\" data-id=\"{{item.id}}\" data-dir=\"1\" catchtap=\"move\">↓</view>\n      </view>\n      <text class=\"cat-chevron\">›</text>\n    </view>\n  </view>\n\n  <view class=\"cat-tip\">\n    <view class=\"cat-tip-mark\">i</view>\n    <text>重命名、换颜色不会影响已经分好的账单；删除用过的分类时，里面的账单会回到待分类，不会消失。</text>\n  </view>\n</view>\n\n<view class=\"sheet-mask\" wx:if=\"{{sheetOpen}}\" bindtap=\"closeSheet\">\n  <view class=\"sheet\" catchtap=\"noop\">\n    <view class=\"sheet-handle\"></view>\n    <view class=\"sheet-head\">\n      <view class=\"sheet-title display\">{{sheetTitle}}</view>\n      <view class=\"sheet-close\" bindtap=\"closeSheet\" hover-class=\"tap-dim\">×</view>\n    </view>\n\n    <scroll-view scroll-y class=\"sheet-body\" enhanced show-scrollbar=\"{{false}}\">\n      <view class=\"sheet-label\">分类名称</view>\n      <input\n        class=\"name-input\"\n        value=\"{{form.name}}\"\n        maxlength=\"12\"\n        placeholder=\"例如：咖啡、通勤、养猫\"\n        placeholder-class=\"input-placeholder\"\n        cursor-spacing=\"24\"\n        confirm-type=\"done\"\n        bindinput=\"onNameInput\"\n        bindconfirm=\"onSave\"\n      />\n\n      <view class=\"sheet-label\">选个图标</view>\n      <view class=\"icon-grid\">\n        <view\n          wx:for=\"{{icons}}\"\n          wx:key=\"*this\"\n          class=\"icon-option {{form.icon === item ? 'is-active' : ''}}\"\n          data-icon=\"{{item}}\"\n          bindtap=\"onPickIcon\"\n          hover-class=\"tap-dim\"\n        >{{item}}</view>\n      </view>\n\n      <view class=\"sheet-label\">选个颜色</view>\n      <view class=\"color-grid\">\n        <view\n          wx:for=\"{{palette}}\"\n          wx:key=\"id\"\n          class=\"color-option {{form.color === item.id ? 'is-active' : ''}}\"\n          data-color=\"{{item.id}}\"\n          bindtap=\"onPickColor\"\n        >\n          <view class=\"color-dot swatch-{{item.id}}\"></view>\n          <text class=\"color-name\">{{item.name}}</text>\n        </view>\n      </view>\n\n      <view class=\"sheet-preview\">\n        <text class=\"sheet-preview-label\">预览</text>\n        <view class=\"preview-chip tone-{{form.color}}\">\n          <text class=\"preview-icon\">{{form.icon}}</text>\n          <text class=\"preview-name\">{{form.name || '分类名称'}}</text>\n        </view>\n      </view>\n    </scroll-view>\n\n    <view class=\"sheet-footer\">\n      <view class=\"sheet-error\" wx:if=\"{{error}}\">{{error}}</view>\n      <view class=\"sheet-actions\">\n        <button wx:if=\"{{editing}}\" class=\"btn btn-ghost sheet-delete\" bindtap=\"onDelete\">删除</button>\n        <button class=\"btn btn-primary sheet-save\" bindtap=\"onSave\" loading=\"{{saving}}\" disabled=\"{{saving}}\" hover-class=\"btn-primary-hover\">{{editing ? '保存修改' : '创建分类'}}</button>\n      </view>\n      <view class=\"sheet-safe\"></view>\n    </view>\n  </view>\n</view>\n","wxss":".categories {\n  padding-top: 22rpx;\n}\n\n.cat-head {\n  align-items: flex-start;\n  display: flex;\n  padding: 6rpx 4rpx 0;\n}\n\n.cat-head-copy {\n  flex: 1;\n  min-width: 0;\n}\n\n.cat-title {\n  color: #18382F;\n  font-size: 49rpx;\n  letter-spacing: 1rpx;\n  line-height: 1.4;\n  margin-top: 10rpx;\n}\n\n.cat-intro {\n  color: #7B867B;\n  font-size: 25rpx;\n  line-height: 1.7;\n  margin-top: 12rpx;\n  max-width: 500rpx;\n}\n\n.cat-add {\n  background: #1B6B56;\n  border-radius: 999rpx;\n  box-shadow: 0 12rpx 24rpx rgba(27, 107, 86, 0.22);\n  color: #FFFCF4;\n  flex-shrink: 0;\n  font-size: 25rpx;\n  font-weight: 600;\n  margin-left: 16rpx;\n  margin-top: 8rpx;\n  padding: 17rpx 26rpx;\n}\n\n.cat-summary {\n  color: #7D897F;\n  font-size: 24rpx;\n  margin-top: 30rpx;\n  padding: 0 4rpx;\n}\n\n.cat-summary-strong {\n  color: #C26749;\n  font-family: Georgia, \"Times New Roman\", serif;\n  font-size: 34rpx;\n  font-weight: 700;\n  margin-right: 2rpx;\n}\n\n.cat-summary-dot {\n  margin: 0 12rpx;\n  opacity: 0.6;\n}\n\n.cat-list {\n  margin-top: 18rpx;\n  padding: 4rpx 24rpx;\n}\n\n.cat-row {\n  align-items: center;\n  border-bottom: 1rpx solid #EEE8DB;\n  display: flex;\n  min-height: 110rpx;\n  padding: 20rpx 0;\n}\n\n.cat-row:last-child {\n  border-bottom: none;\n}\n\n.row-pressed {\n  opacity: 0.6;\n}\n\n.cat-icon {\n  align-items: center;\n  border-radius: 26rpx;\n  display: flex;\n  flex-shrink: 0;\n  font-size: 44rpx;\n  height: 82rpx;\n  justify-content: center;\n  line-height: 1;\n  margin-right: 20rpx;\n  width: 82rpx;\n}\n\n.cat-main {\n  flex: 1;\n  min-width: 0;\n}\n\n.cat-name {\n  color: #263E34;\n  font-size: 30rpx;\n  font-weight: 600;\n  line-height: 1.4;\n}\n\n.cat-usage {\n  color: #90978D;\n  font-size: 22rpx;\n  line-height: 1.5;\n  margin-top: 4rpx;\n}\n\n.cat-order {\n  align-items: center;\n  display: flex;\n  margin-left: 8rpx;\n}\n\n.order-btn {\n  align-items: center;\n  background: #F4F0E6;\n  border-radius: 50%;\n  color: #607167;\n  display: flex;\n  font-family: Georgia, \"Times New Roman\", serif;\n  font-size: 26rpx;\n  height: 52rpx;\n  justify-content: center;\n  margin-left: 10rpx;\n  width: 52rpx;\n}\n\n.order-btn.is-disabled {\n  opacity: 0.25;\n}\n\n.cat-chevron {\n  color: #B0B2A5;\n  font-family: Georgia, \"Times New Roman\", serif;\n  font-size: 38rpx;\n  line-height: 1;\n  margin-left: 12rpx;\n}\n\n.cat-tip {\n  align-items: flex-start;\n  color: #92988E;\n  display: flex;\n  font-size: 23rpx;\n  line-height: 1.75;\n  margin-top: 32rpx;\n  padding: 0 16rpx;\n}\n\n.cat-tip-mark {\n  align-items: center;\n  border: 2rpx solid #B7B9AC;\n  border-radius: 50%;\n  color: #989D91;\n  display: flex;\n  flex-shrink: 0;\n  font-family: Georgia, \"Times New Roman\", serif;\n  font-size: 21rpx;\n  font-style: italic;\n  height: 32rpx;\n  justify-content: center;\n  margin-right: 12rpx;\n  margin-top: 5rpx;\n  width: 32rpx;\n}\n\n/* 底部编辑面板 */\n.sheet-mask {\n  background: rgba(22, 35, 29, 0.48);\n  bottom: 0;\n  left: 0;\n  position: fixed;\n  right: 0;\n  top: 0;\n  z-index: 100;\n  animation: mask-in 0.2s ease-out both;\n}\n\n.sheet {\n  animation: sheet-up 0.26s ease-out both;\n  background: #FFFCF5;\n  border-radius: 48rpx 48rpx 0 0;\n  bottom: 0;\n  display: flex;\n  flex-direction: column;\n  left: 0;\n  max-height: 92vh;\n  padding-top: 14rpx;\n  position: fixed;\n  right: 0;\n  z-index: 101;\n}\n\n.sheet-handle {\n  background: #DDD6C8;\n  border-radius: 999rpx;\n  flex-shrink: 0;\n  height: 8rpx;\n  margin: 0 auto;\n  width: 76rpx;\n}\n\n.sheet-head {\n  align-items: center;\n  display: flex;\n  flex-shrink: 0;\n  justify-content: space-between;\n  padding: 18rpx 32rpx 12rpx;\n}\n\n.sheet-title {\n  color: #18382F;\n  font-size: 42rpx;\n  line-height: 1.4;\n}\n\n.sheet-close {\n  align-items: center;\n  background: #F2EDE2;\n  border-radius: 50%;\n  color: #7C877D;\n  display: flex;\n  font-family: Georgia, \"Times New Roman\", serif;\n  font-size: 44rpx;\n  font-weight: 400;\n  height: 62rpx;\n  justify-content: center;\n  line-height: 1;\n  width: 62rpx;\n}\n\n.sheet-body {\n  flex: 1;\n  height: 60vh;\n  max-height: 60vh;\n  padding: 0 32rpx;\n}\n\n.sheet-label {\n  color: #77857A;\n  font-size: 23rpx;\n  font-weight: 600;\n  letter-spacing: 2rpx;\n  margin-bottom: 14rpx;\n  margin-top: 22rpx;\n}\n\n.name-input {\n  background: #F6F1E6;\n  border: 2rpx solid transparent;\n  border-radius: 24rpx;\n  color: #1B2D26;\n  font-size: 30rpx;\n  height: 92rpx;\n  padding: 0 28rpx;\n  width: 100%;\n}\n\n.input-placeholder {\n  color: #A9AA9E;\n}\n\n.icon-grid {\n  display: flex;\n  flex-wrap: wrap;\n  margin-right: -8rpx;\n}\n\n.icon-option {\n  align-items: center;\n  background: #F6F2E8;\n  border: 3rpx solid transparent;\n  border-radius: 24rpx;\n  display: flex;\n  font-size: 38rpx;\n  height: 74rpx;\n  justify-content: center;\n  line-height: 1;\n  margin-bottom: 12rpx;\n  margin-right: 10rpx;\n  width: 72rpx;\n}\n\n.icon-option.is-active {\n  background: #E4EFE8;\n  border-color: #1B6B56;\n}\n\n.color-grid {\n  display: flex;\n  flex-wrap: wrap;\n  margin-right: -8rpx;\n}\n\n.color-option {\n  align-items: center;\n  background: #F6F2E8;\n  border: 3rpx solid transparent;\n  border-radius: 999rpx;\n  display: flex;\n  height: 62rpx;\n  margin-bottom: 12rpx;\n  margin-right: 10rpx;\n  padding: 0 14rpx 0 10rpx;\n  width: calc(25% - 10rpx);\n}\n\n.color-option.is-active {\n  border-color: #1B6B56;\n}\n\n.color-dot {\n  border-radius: 50%;\n  flex-shrink: 0;\n  height: 34rpx;\n  margin-right: 8rpx;\n  width: 34rpx;\n}\n\n.swatch-coral { background: #DF8160; }\n.swatch-amber { background: #D8A340; }\n.swatch-moss { background: #8BA45F; }\n.swatch-teal { background: #3D9B88; }\n.swatch-sky { background: #6396C8; }\n.swatch-iris { background: #8A7ACA; }\n.swatch-rose { background: #CC7F96; }\n.swatch-slate { background: #929B92; }\n\n.color-name {\n  color: #66756B;\n  font-size: 22rpx;\n  white-space: nowrap;\n}\n\n.sheet-preview {\n  align-items: center;\n  border-top: 1rpx solid #EEE7DA;\n  display: flex;\n  margin-top: 18rpx;\n  padding: 24rpx 0 16rpx;\n}\n\n.sheet-preview-label {\n  color: #90978C;\n  font-size: 22rpx;\n  margin-right: 18rpx;\n}\n\n.preview-chip {\n  align-items: center;\n  border-radius: 999rpx;\n  display: inline-flex;\n  max-width: 70%;\n  padding: 10rpx 22rpx 10rpx 12rpx;\n}\n\n.preview-icon {\n  font-size: 29rpx;\n  line-height: 1;\n  margin-right: 8rpx;\n}\n\n.preview-name {\n  font-size: 25rpx;\n  font-weight: 600;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.sheet-footer {\n  background: #FFFCF5;\n  border-top: 1rpx solid #F1EBDF;\n  flex-shrink: 0;\n  padding: 16rpx 32rpx 0;\n}\n\n.sheet-error {\n  color: #B55237;\n  font-size: 24rpx;\n  margin-bottom: 12rpx;\n  text-align: center;\n}\n\n.sheet-actions {\n  display: flex;\n}\n\nbutton.sheet-delete {\n  flex-shrink: 0;\n  margin-right: 18rpx;\n  padding: 0 30rpx;\n}\n\nbutton.sheet-save {\n  flex: 1;\n}\n\n.sheet-safe {\n  height: calc(20rpx + env(safe-area-inset-bottom));\n}\n\n@keyframes mask-in {\n  from { opacity: 0; }\n  to { opacity: 1; }\n}\n\n@keyframes sheet-up {\n  from { transform: translateY(100%); }\n  to { transform: translateY(0); }\n}\n","json":{"navigationBarTitleText":"分类"}},"pages/import/import":{"wxml":"<view class=\"page import-page\">\n  <view class=\"import-head\">\n    <view class=\"eyebrow\">IMPORT BILL</view>\n    <view class=\"import-title display\">把账单带进来，</view>\n    <view class=\"import-title display import-title-second\">我们一笔一笔说。</view>\n    <view class=\"import-copy\">这是手动导入模式。微信没有开放个人账单读取接口，所以由你在微信里导出官方文件，再从这里选择。整个解析过程只在本机完成。</view>\n  </view>\n\n  <view class=\"privacy-strip\">\n    <view class=\"privacy-mark\">✦</view>\n    <text class=\"privacy-text\">不上传账单 · 不索取支付密码 · 不读取聊天内容</text>\n  </view>\n\n  <button\n    class=\"btn btn-primary btn-block import-button\"\n    bindtap=\"chooseBill\"\n    loading=\"{{importing}}\"\n    disabled=\"{{importing}}\"\n    hover-class=\"btn-primary-hover\"\n  >{{importing ? '正在读账单…' : '选择聊天里的账单文件'}}</button>\n  <view class=\"import-button-note\">支持 .xlsx / .csv（单份不超过 20MB），暂不读取带密码的压缩包。</view>\n\n  <view class=\"steps card\">\n    <view class=\"step\">\n      <view class=\"step-num display num\">01</view>\n      <view class=\"step-main\">\n        <view class=\"step-title\">在微信里申请导出</view>\n        <view class=\"step-path\">我 → 服务 → 钱包 → 账单 → 右上角 … → 下载账单 → 用于个人对账</view>\n        <view class=\"step-note\">接收方式选微信支付或邮箱均可；官方说明文件会在 24 小时内下发。微信支付渠道收到后可直接打开，无需解压码。</view>\n      </view>\n    </view>\n    <view class=\"step\">\n      <view class=\"step-num display num\">02</view>\n      <view class=\"step-main\">\n        <view class=\"step-title\">把账单文件发给自己</view>\n        <view class=\"step-note\">把生成的 <text class=\"inline-file\">.xlsx</text>（或旧版 <text class=\"inline-file\">.csv</text>）发给「文件传输助手」。若从邮箱收到带密码的压缩包，请先在电脑解压，再发送里面的 Excel；不要把支付密码或解压码告诉小程序。</view>\n      </view>\n    </view>\n    <view class=\"step step-last\">\n      <view class=\"step-num display num\">03</view>\n      <view class=\"step-main\">\n        <view class=\"step-title\">选择文件，开始逐笔分类</view>\n        <view class=\"step-note\">同一个文件或时间范围重叠的文件可以重复导入：已经有的记录不会重复，已经分好的类也不会被覆盖。</view>\n      </view>\n    </view>\n  </view>\n\n  <view class=\"pref card\" wx:if=\"{{ready}}\">\n    <view class=\"pref-main\">\n      <view class=\"pref-title\">打开时自动逐笔询问</view>\n      <view class=\"pref-sub\">有待分类账单时，打开小程序就会接着问。每笔只选一次就保存，中途退出也不会丢。</view>\n    </view>\n    <switch checked=\"{{autoReview}}\" color=\"#1B6B56\" bindchange=\"onAutoChange\"></switch>\n  </view>\n\n  <view class=\"history card\" wx:if=\"{{hasHistory}}\">\n    <view class=\"history-head\">\n      <view class=\"section-title display\">导入记录</view>\n      <text class=\"history-count\">最近 {{history.length}} 次</text>\n    </view>\n    <view wx:for=\"{{history}}\" wx:key=\"id\" class=\"import-record\">\n      <view class=\"record-mark\">↧</view>\n      <view class=\"record-main\">\n        <view class=\"record-name\">{{item.fileName}}</view>\n        <view class=\"record-meta\">{{item._time}} 导入 · 新增 {{item.addedCount}} 笔{{item.existingCount > 0 ? ' · 已存在 ' + item.existingCount + ' 笔' : ''}}</view>\n        <view class=\"record-range\" wx:if=\"{{item._range}}\">{{item._range}}{{item.invalidCount > 0 ? ' · 跳过 ' + item.invalidCount + ' 行' : ''}}</view>\n      </view>\n    </view>\n  </view>\n\n  <view class=\"data-zone\" wx:if=\"{{ready && storedCount > 0}}\">\n    <view class=\"data-zone-head\">\n      <text class=\"data-zone-title\">本机数据</text>\n      <text class=\"data-zone-meta\">{{dayCount}} 天 · {{storedCount}} 笔 · 待分类 {{pendingCount}} 笔</text>\n    </view>\n    <button class=\"btn btn-soft btn-block export-data-button\" bindtap=\"goExport\" hover-class=\"tap-dim\">导出分类账单（.xlsx）</button>\n    <button class=\"btn btn-ghost btn-block clear-button\" bindtap=\"clearData\" hover-class=\"tap-dim\">清空本机账单记录</button>\n    <view class=\"data-zone-note\">清空只删除账单和分类结果，自定义分类目录会保留。账单仅保存在当前设备的微信缓存中；卸载、换设备或清除小程序缓存会丢失，请保留原始导出文件。</view>\n  </view>\n\n  <view class=\"disclaimer\">一笔一问不是微信官方产品。账单文件由你本人从微信导出；本工具只解析你主动选择的文件。</view>\n</view>\n","wxss":".import-page {\n  padding-top: 22rpx;\n}\n\n.import-head {\n  padding: 6rpx 4rpx 0;\n}\n\n.import-title {\n  color: #18382F;\n  font-size: 51rpx;\n  letter-spacing: 1rpx;\n  line-height: 1.42;\n  margin-top: 10rpx;\n}\n\n.import-title-second {\n  margin-top: 0;\n}\n\n.import-copy {\n  color: #707D72;\n  font-size: 26rpx;\n  line-height: 1.8;\n  margin-top: 18rpx;\n}\n\n.privacy-strip {\n  align-items: center;\n  background: #E5EFE8;\n  border: 1rpx solid rgba(27, 107, 86, 0.08);\n  border-radius: 24rpx;\n  color: #295E4E;\n  display: flex;\n  margin-top: 28rpx;\n  padding: 20rpx 24rpx;\n}\n\n.privacy-mark {\n  color: #C47E4D;\n  font-size: 28rpx;\n  line-height: 1;\n  margin-right: 14rpx;\n}\n\n.privacy-text {\n  font-size: 23rpx;\n  font-weight: 600;\n  letter-spacing: 1rpx;\n  line-height: 1.5;\n}\n\n.steps {\n  margin-top: 26rpx;\n  padding: 12rpx 30rpx 8rpx;\n}\n\n.step {\n  border-bottom: 1rpx solid #EEE7DA;\n  display: flex;\n  padding: 28rpx 0;\n}\n\n.step-last {\n  border-bottom: none;\n}\n\n.step-num {\n  color: #C77D59;\n  flex-shrink: 0;\n  font-size: 31rpx;\n  font-style: italic;\n  line-height: 1.55;\n  margin-right: 20rpx;\n  width: 48rpx;\n}\n\n.step-main {\n  flex: 1;\n  min-width: 0;\n}\n\n.step-title {\n  color: #253E34;\n  font-size: 29rpx;\n  font-weight: 600;\n  line-height: 1.5;\n}\n\n.step-path {\n  background: #F5F1E6;\n  border-radius: 18rpx;\n  color: #4C6256;\n  font-size: 24rpx;\n  line-height: 1.8;\n  margin-top: 12rpx;\n  padding: 16rpx 20rpx;\n}\n\n.step-note {\n  color: #7E897F;\n  font-size: 24rpx;\n  line-height: 1.8;\n  margin-top: 10rpx;\n}\n\n.inline-file {\n  background: #F1ECE0;\n  border-radius: 8rpx;\n  color: #355B4B;\n  font-family: Consolas, Menlo, monospace;\n  font-size: 22rpx;\n  padding: 2rpx 8rpx;\n}\n\n.import-button {\n  margin-top: 30rpx;\n}\n\n.import-button-note {\n  color: #939A8F;\n  font-size: 22rpx;\n  line-height: 1.7;\n  margin-top: 18rpx;\n  padding: 0 12rpx;\n  text-align: center;\n}\n\n.pref {\n  align-items: center;\n  display: flex;\n  justify-content: space-between;\n  margin-top: 30rpx;\n  padding: 28rpx 28rpx;\n}\n\n.pref-main {\n  flex: 1;\n  min-width: 0;\n  margin-right: 16rpx;\n}\n\n.pref-title {\n  color: #263F35;\n  font-size: 28rpx;\n  font-weight: 600;\n}\n\n.pref-sub {\n  color: #8A9388;\n  font-size: 23rpx;\n  line-height: 1.7;\n  margin-top: 6rpx;\n}\n\n.history {\n  margin-top: 26rpx;\n  padding: 30rpx 26rpx 10rpx;\n}\n\n.history-head {\n  align-items: baseline;\n  display: flex;\n  justify-content: space-between;\n  padding: 0 4rpx 12rpx;\n}\n\n.history-count {\n  color: #939B90;\n  font-size: 22rpx;\n}\n\n.import-record {\n  align-items: flex-start;\n  border-top: 1rpx solid #EEE8DB;\n  display: flex;\n  padding: 24rpx 4rpx;\n}\n\n.record-mark {\n  align-items: center;\n  background: #E6F0E9;\n  border-radius: 20rpx;\n  color: #276953;\n  display: flex;\n  flex-shrink: 0;\n  font-family: Georgia, \"Times New Roman\", serif;\n  font-size: 36rpx;\n  height: 70rpx;\n  justify-content: center;\n  line-height: 1;\n  margin-right: 18rpx;\n  width: 70rpx;\n}\n\n.record-main {\n  flex: 1;\n  min-width: 0;\n}\n\n.record-name {\n  color: #31483D;\n  font-size: 27rpx;\n  font-weight: 600;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.record-meta {\n  color: #838D82;\n  font-size: 22rpx;\n  line-height: 1.7;\n  margin-top: 3rpx;\n}\n\n.record-range {\n  color: #9B9F94;\n  font-size: 21rpx;\n  line-height: 1.6;\n}\n\n.data-zone {\n  margin-top: 40rpx;\n  padding: 0 6rpx;\n}\n\n.data-zone-head {\n  align-items: baseline;\n  display: flex;\n  justify-content: space-between;\n  margin-bottom: 16rpx;\n  padding: 0 2rpx;\n}\n\n.data-zone-title {\n  color: #354E42;\n  font-size: 29rpx;\n  font-weight: 600;\n}\n\n.data-zone-meta {\n  color: #8F978C;\n  font-size: 22rpx;\n}\n\nbutton.clear-button {\n  border-color: #DED5C6;\n  color: #6C7167;\n  font-weight: 500;\n}\n\n.export-data-button {\n  margin-bottom: 18rpx;\n}\n\n.data-zone-note {\n  color: #9B9F94;\n  font-size: 22rpx;\n  line-height: 1.75;\n  margin-top: 16rpx;\n  padding: 0 10rpx;\n}\n\n.disclaimer {\n  color: #A4A69A;\n  font-size: 21rpx;\n  line-height: 1.75;\n  margin-top: 42rpx;\n  padding: 0 16rpx;\n  text-align: center;\n}\n","json":{"navigationBarTitleText":"导入"}},"pages/export/export":{"wxml":"<view class=\"page export-page\">\n  <block wx:if=\"{{ready && hasData}}\">\n    <view class=\"export-head\">\n      <view class=\"eyebrow export-eyebrow\">EXPORT TO EXCEL</view>\n      <view class=\"export-title display\">把理好的账，</view>\n      <view class=\"export-title display export-title-second\">带走。</view>\n      <view class=\"export-intro\">生成一份真正的 .xlsx 工作簿。电脑 Excel、手机 WPS 都能打开。</view>\n    </view>\n\n    <view class=\"file-hero\">\n      <view class=\"file-orbit file-orbit-one\"></view>\n      <view class=\"file-orbit file-orbit-two\"></view>\n      <view class=\"file-badge\">\n        <view class=\"file-badge-lines\">\n          <view class=\"file-badge-line file-badge-line-long\"></view>\n          <view class=\"file-badge-line\"></view>\n        </view>\n        <text class=\"file-badge-text\">XLSX</text>\n      </view>\n      <view class=\"file-main\">\n        <view class=\"file-label\">Excel 工作簿</view>\n        <view class=\"file-name\">{{fileName}}</view>\n        <view class=\"file-meta\">2 个工作表 · 分类明细 + 分类汇总</view>\n      </view>\n    </view>\n\n    <view class=\"scope-card card\">\n      <view class=\"scope-head\">\n        <view>\n          <view class=\"section-kicker\">导出范围</view>\n          <view class=\"scope-title display\">想带走哪些账？</view>\n        </view>\n        <view class=\"scope-instock\"><text class=\"scope-instock-num num\">{{totalCount}}</text><text> 笔在库</text></view>\n      </view>\n      <view class=\"scope-list\">\n        <view\n          wx:for=\"{{scopes}}\"\n          wx:key=\"id\"\n          class=\"scope-option {{selectedScope === item.id ? 'is-selected' : ''}} {{item.enabled ? '' : 'is-disabled'}}\"\n          data-id=\"{{item.id}}\"\n          bindtap=\"onSelectScope\"\n          hover-class=\"{{item.enabled ? 'tap-dim' : 'none'}}\"\n        >\n          <view class=\"scope-radio\"><view class=\"scope-radio-dot\"></view></view>\n          <view class=\"scope-main\">\n            <view class=\"scope-name\">{{item.title}}</view>\n            <view class=\"scope-desc\">{{item.desc}}</view>\n          </view>\n          <text class=\"scope-count num\">{{item.count}} 笔</text>\n        </view>\n      </view>\n    </view>\n\n    <view class=\"contents-card card\">\n      <view class=\"section-kicker\">工作簿里有什么</view>\n      <view class=\"sheet-row\">\n        <view class=\"sheet-tag tone-teal\">分类明细</view>\n        <view class=\"sheet-info\">\n          <view class=\"sheet-title\">{{selectedCount}} 行交易明细</view>\n          <view class=\"sheet-desc\">交易日期、时间、类型、对方、商品、收支、金额、支付方式、状态、分类、备注、交易单号、商户单号。</view>\n        </view>\n      </view>\n      <view class=\"sheet-divider\"></view>\n      <view class=\"sheet-row\">\n        <view class=\"sheet-tag tone-amber\">分类汇总</view>\n        <view class=\"sheet-info\">\n          <view class=\"sheet-title\">每个分类的账单小结</view>\n          <view class=\"sheet-desc\">笔数、支出、收入、不计收支、收支净额，最后一行是合计。</view>\n        </view>\n      </view>\n      <view class=\"contents-note\">\n        <view class=\"contents-note-mark\">✓</view>\n        <text>金额是真正的数字单元格，可以在 Excel 里直接求和、筛选、做透视表；文字以 = 开头也会按普通文字保存。</text>\n      </view>\n    </view>\n\n    <view class=\"export-actions\">\n      <button\n        class=\"btn btn-primary btn-block export-primary\"\n        bindtap=\"exportAndOpen\"\n        loading=\"{{exporting}}\"\n        disabled=\"{{!canExport || exporting}}\"\n        hover-class=\"btn-primary-hover\"\n      >{{exporting ? '正在生成表格…' : '导出并打开 .xlsx'}}</button>\n      <view class=\"export-tip\">打开后点右上角 … 可转发到聊天或保存。首次打开可能需要几秒。</view>\n      <button\n        wx:if=\"{{canShare}}\"\n        class=\"btn btn-ghost btn-block export-share\"\n        bindtap=\"shareToChat\"\n        disabled=\"{{!canExport || exporting}}\"\n        hover-class=\"tap-dim\"\n      >直接发送到微信聊天</button>\n      <view wx:else class=\"export-no-share\">当前微信版本不支持从导出页直接转发，请使用上面的“导出并打开 .xlsx”。</view>\n    </view>\n\n    <view class=\"export-privacy\">\n      <view class=\"export-privacy-mark\">↗</view>\n      <view class=\"export-privacy-main\">\n        <view class=\"export-privacy-title\">文件只在本机生成</view>\n        <view class=\"export-privacy-copy\">不上传、不经过服务器。每次导出都会更新本机的《{{fileName}}》，旧的那份会被覆盖；需要多份时，请先把发送出去的文件另存或改名。</view>\n      </view>\n    </view>\n  </block>\n\n  <block wx:if=\"{{ready && !hasData}}\">\n    <view class=\"export-empty card\">\n      <view class=\"export-empty-art\">\n        <view class=\"empty-file empty-file-back\"></view>\n        <view class=\"empty-file empty-file-front\">\n          <view class=\"empty-file-badge\">XLSX</view>\n          <view class=\"empty-file-line empty-file-line-long\"></view>\n          <view class=\"empty-file-line\"></view>\n          <view class=\"empty-file-line empty-file-line-short\"></view>\n        </view>\n      </view>\n      <view class=\"eyebrow export-empty-eyebrow\">NOTHING TO EXPORT YET</view>\n      <view class=\"export-empty-title display\">还没有可以带走的账。</view>\n      <view class=\"export-empty-copy\">先导入一份微信支付个人账单并分好类，再回来导出 Excel。分类结果会跟着账单一起写进工作簿。</view>\n      <button class=\"btn btn-primary btn-block\" bindtap=\"goImport\" hover-class=\"btn-primary-hover\">去导入账单</button>\n    </view>\n  </block>\n</view>\n","wxss":".export-page {\n  padding-top: 22rpx;\n}\n\n.export-head {\n  padding: 6rpx 4rpx 0;\n}\n\n.export-eyebrow {\n  color: #A6795D;\n}\n\n.export-title {\n  color: #18382F;\n  font-size: 54rpx;\n  letter-spacing: 1rpx;\n  line-height: 1.42;\n  margin-top: 10rpx;\n}\n\n.export-title-second {\n  margin-top: 0;\n}\n\n.export-intro {\n  color: #707D72;\n  font-size: 26rpx;\n  line-height: 1.8;\n  margin-top: 16rpx;\n}\n\n.file-hero {\n  align-items: center;\n  background: linear-gradient(140deg, #123F35 0%, #1C6955 100%);\n  border-radius: 40rpx;\n  box-shadow: 0 22rpx 44rpx rgba(18, 63, 53, 0.2);\n  color: #FFFCF4;\n  display: flex;\n  margin-top: 28rpx;\n  overflow: hidden;\n  padding: 32rpx 28rpx;\n  position: relative;\n}\n\n.file-orbit {\n  border: 1rpx solid rgba(245, 214, 128, 0.16);\n  border-radius: 50%;\n  position: absolute;\n}\n\n.file-orbit-one {\n  height: 270rpx;\n  right: -100rpx;\n  top: -120rpx;\n  width: 270rpx;\n}\n\n.file-orbit-two {\n  border-color: rgba(245, 214, 128, 0.08);\n  bottom: -120rpx;\n  height: 260rpx;\n  left: -100rpx;\n  width: 260rpx;\n}\n\n.file-badge {\n  background: #F5D680;\n  border-radius: 20rpx;\n  color: #18382F;\n  flex-shrink: 0;\n  height: 130rpx;\n  margin-right: 24rpx;\n  overflow: hidden;\n  padding: 16rpx 16rpx 12rpx;\n  position: relative;\n  transform: rotate(-4deg);\n  width: 112rpx;\n  z-index: 1;\n}\n\n.file-badge-lines {\n  opacity: 0.52;\n}\n\n.file-badge-line {\n  background: #54735F;\n  border-radius: 999rpx;\n  height: 6rpx;\n  margin-bottom: 8rpx;\n  width: 48rpx;\n}\n\n.file-badge-line-long {\n  width: 70rpx;\n}\n\n.file-badge-text {\n  bottom: 12rpx;\n  font-family: Georgia, \"Times New Roman\", serif;\n  font-size: 29rpx;\n  font-weight: 700;\n  left: 16rpx;\n  letter-spacing: 2rpx;\n  line-height: 1;\n  position: absolute;\n}\n\n.file-main {\n  flex: 1;\n  min-width: 0;\n  position: relative;\n  z-index: 1;\n}\n\n.file-label {\n  color: #F5D680;\n  font-size: 22rpx;\n  font-weight: 600;\n  letter-spacing: 3rpx;\n}\n\n.file-name {\n  color: #FFFCF4;\n  font-size: 31rpx;\n  font-weight: 600;\n  line-height: 1.5;\n  margin-top: 8rpx;\n  overflow-wrap: break-word;\n}\n\n.file-meta {\n  color: rgba(255, 252, 244, 0.58);\n  font-size: 22rpx;\n  line-height: 1.6;\n  margin-top: 6rpx;\n}\n\n.scope-card {\n  margin-top: 26rpx;\n  padding: 30rpx 28rpx 28rpx;\n}\n\n.scope-head {\n  align-items: flex-start;\n  display: flex;\n  justify-content: space-between;\n}\n\n.scope-title {\n  color: #203E33;\n  font-size: 38rpx;\n  line-height: 1.4;\n  margin-top: 6rpx;\n}\n\n.scope-instock {\n  color: #90988D;\n  flex-shrink: 0;\n  font-size: 22rpx;\n  margin-left: 12rpx;\n  margin-top: 10rpx;\n  white-space: nowrap;\n}\n\n.scope-instock-num {\n  color: #C26749;\n  font-family: Georgia, \"Times New Roman\", serif;\n  font-size: 32rpx;\n  font-weight: 700;\n}\n\n.scope-list {\n  margin-top: 22rpx;\n}\n\n.scope-option {\n  align-items: center;\n  background: #FFFDF8;\n  border: 2rpx solid #EBE4D7;\n  border-radius: 28rpx;\n  display: flex;\n  margin-top: 16rpx;\n  padding: 22rpx 20rpx;\n  transition: background 0.15s ease, border-color 0.15s ease;\n}\n\n.scope-option.is-selected {\n  background: #EFF6F1;\n  border-color: #1B6B56;\n  box-shadow: inset 0 0 0 2rpx rgba(27, 107, 86, 0.06);\n}\n\n.scope-option.is-disabled {\n  opacity: 0.4;\n}\n\n.scope-radio {\n  align-items: center;\n  border: 3rpx solid #C8CEC3;\n  border-radius: 50%;\n  display: flex;\n  flex-shrink: 0;\n  height: 38rpx;\n  justify-content: center;\n  margin-right: 18rpx;\n  width: 38rpx;\n}\n\n.is-selected .scope-radio {\n  border-color: #1B6B56;\n}\n\n.scope-radio-dot {\n  background: #1B6B56;\n  border-radius: 50%;\n  height: 20rpx;\n  opacity: 0;\n  transform: scale(0.4);\n  transition: opacity 0.12s ease, transform 0.12s ease;\n  width: 20rpx;\n}\n\n.is-selected .scope-radio-dot {\n  opacity: 1;\n  transform: scale(1);\n}\n\n.scope-main {\n  flex: 1;\n  min-width: 0;\n}\n\n.scope-name {\n  color: #263F35;\n  font-size: 29rpx;\n  font-weight: 600;\n  line-height: 1.4;\n}\n\n.scope-desc {\n  color: #8A9388;\n  font-size: 22rpx;\n  line-height: 1.5;\n  margin-top: 5rpx;\n}\n\n.scope-count {\n  color: #7A877C;\n  flex-shrink: 0;\n  font-size: 24rpx;\n  font-weight: 600;\n  margin-left: 12rpx;\n  white-space: nowrap;\n}\n\n.is-selected .scope-count {\n  color: #1B6B56;\n}\n\n.contents-card {\n  margin-top: 26rpx;\n  padding: 30rpx 30rpx 26rpx;\n}\n\n.sheet-row {\n  align-items: flex-start;\n  display: flex;\n  margin-top: 22rpx;\n}\n\n.sheet-tag {\n  border-radius: 16rpx;\n  flex-shrink: 0;\n  font-size: 22rpx;\n  font-weight: 700;\n  line-height: 1.5;\n  margin-right: 18rpx;\n  padding: 9rpx 0;\n  text-align: center;\n  width: 112rpx;\n}\n\n.sheet-info {\n  flex: 1;\n  min-width: 0;\n}\n\n.sheet-title {\n  color: #2A4137;\n  font-size: 28rpx;\n  font-weight: 600;\n  line-height: 1.5;\n}\n\n.sheet-desc {\n  color: #899287;\n  font-size: 22rpx;\n  line-height: 1.7;\n  margin-top: 4rpx;\n}\n\n.sheet-divider {\n  background: #EEE7DA;\n  height: 1rpx;\n  margin: 22rpx 0 0;\n}\n\n.contents-note {\n  align-items: flex-start;\n  border-top: 1rpx dashed #E2DACD;\n  color: #858F84;\n  display: flex;\n  font-size: 22rpx;\n  line-height: 1.7;\n  margin-top: 24rpx;\n  padding-top: 20rpx;\n}\n\n.contents-note-mark {\n  align-items: center;\n  background: #E3EFE8;\n  border-radius: 50%;\n  color: #1B6B56;\n  display: flex;\n  flex-shrink: 0;\n  font-size: 19rpx;\n  font-weight: 700;\n  height: 34rpx;\n  justify-content: center;\n  line-height: 1;\n  margin-right: 12rpx;\n  margin-top: 4rpx;\n  width: 34rpx;\n}\n\n.export-actions {\n  margin-top: 34rpx;\n}\n\n.export-primary {\n  min-height: 98rpx;\n}\n\n.export-tip {\n  color: #92998E;\n  font-size: 22rpx;\n  line-height: 1.7;\n  margin-top: 14rpx;\n  padding: 0 8rpx;\n  text-align: center;\n}\n\nbutton.export-share {\n  margin-top: 24rpx;\n}\n\n.export-no-share {\n  color: #92998E;\n  font-size: 22rpx;\n  line-height: 1.7;\n  margin-top: 22rpx;\n  padding: 0 12rpx;\n  text-align: center;\n}\n\n.export-privacy {\n  align-items: flex-start;\n  display: flex;\n  margin-top: 30rpx;\n  padding: 0 12rpx;\n}\n\n.export-privacy-mark {\n  align-items: center;\n  border: 2rpx solid #CDBFAA;\n  border-radius: 50%;\n  color: #A5805D;\n  display: flex;\n  flex-shrink: 0;\n  font-family: Georgia, \"Times New Roman\", serif;\n  font-size: 22rpx;\n  height: 38rpx;\n  justify-content: center;\n  line-height: 1;\n  margin-right: 14rpx;\n  margin-top: 3rpx;\n  width: 38rpx;\n}\n\n.export-privacy-main {\n  flex: 1;\n  min-width: 0;\n}\n\n.export-privacy-title {\n  color: #536659;\n  font-size: 25rpx;\n  font-weight: 600;\n  line-height: 1.5;\n}\n\n.export-privacy-copy {\n  color: #979D92;\n  font-size: 22rpx;\n  line-height: 1.75;\n  margin-top: 3rpx;\n}\n\n.export-empty {\n  margin-top: 42rpx;\n  padding: 52rpx 38rpx 40rpx;\n  text-align: center;\n}\n\n.export-empty-art {\n  height: 206rpx;\n  margin: 0 auto 26rpx;\n  position: relative;\n  width: 206rpx;\n}\n\n.empty-file {\n  border-radius: 20rpx;\n  height: 170rpx;\n  position: absolute;\n  width: 128rpx;\n}\n\n.empty-file-back {\n  background: #E3ECDF;\n  left: 20rpx;\n  top: 18rpx;\n  transform: rotate(-11deg);\n}\n\n.empty-file-front {\n  background: #FFFDF8;\n  border: 2rpx solid #DED6C7;\n  box-shadow: 0 12rpx 24rpx rgba(61, 48, 23, 0.08);\n  left: 50rpx;\n  padding: 22rpx 16rpx 0;\n  top: 14rpx;\n  transform: rotate(6deg);\n}\n\n.empty-file-badge {\n  background: #1B6B56;\n  border-radius: 10rpx;\n  color: #F5D680;\n  display: inline-block;\n  font-family: Georgia, \"Times New Roman\", serif;\n  font-size: 20rpx;\n  font-weight: 700;\n  letter-spacing: 1rpx;\n  line-height: 1.4;\n  margin-bottom: 22rpx;\n  padding: 3rpx 10rpx;\n}\n\n.empty-file-line {\n  background: #E4DED1;\n  border-radius: 999rpx;\n  height: 7rpx;\n  margin-bottom: 13rpx;\n  width: 62%;\n}\n\n.empty-file-line-long {\n  background: #D59673;\n  width: 90%;\n}\n\n.empty-file-line-short {\n  width: 40%;\n}\n\n.export-empty-eyebrow {\n  color: #B37C57;\n}\n\n.export-empty-title {\n  color: #18382F;\n  font-size: 43rpx;\n  line-height: 1.45;\n  margin-top: 12rpx;\n}\n\n.export-empty-copy {\n  color: #78847A;\n  font-size: 26rpx;\n  line-height: 1.8;\n  margin: 14rpx 0 34rpx;\n  text-align: left;\n}\n","json":{"navigationBarTitleText":"导出分类账单"}},"pages/review/review":{"wxml":"<view class=\"page review\">\n  <block wx:if=\"{{ready && !completed && current}}\">\n    <view class=\"review-top\">\n      <view class=\"progress-row\">\n        <text class=\"review-step\">第 <text class=\"review-step-num num\">{{index}}</text> / {{total}} 笔</text>\n        <view class=\"review-later\" bindtap=\"onLater\" hover-class=\"tap-dim\">稍后处理</view>\n      </view>\n      <view class=\"progress-track\">\n        <view class=\"progress-fill\" style=\"width: {{progressPercent}}%;\"></view>\n      </view>\n      <view class=\"scope-row\">\n        <text class=\"scope-label\">{{scopeLabel}}</text>\n        <text class=\"scope-dot\">·</text>\n        <text class=\"scope-hint\">{{isEdit ? '重新选择后会保存' : '选完自动到下一笔'}}</text>\n      </view>\n    </view>\n\n    <view class=\"receipt card receipt-{{current.direction}}\">\n      <view class=\"receipt-top\">\n        <view class=\"type-chip\">{{current._typeLabel}}</view>\n        <text class=\"receipt-time\">{{current._dateWithWeekday}} · {{current._time}}</text>\n      </view>\n\n      <view class=\"receipt-merchant display\">{{current._title}}</view>\n      <view class=\"receipt-goods\">{{current._subtitle}}</view>\n\n      <view class=\"receipt-amount amount-{{current.direction}}\">\n        <text class=\"amount-sign\" wx:if=\"{{current._sign}}\">{{current._sign}}</text>\n        <text class=\"amount-currency\">¥</text>\n        <text class=\"amount-number display num\">{{current._amountNumber}}</text>\n      </view>\n      <view class=\"direction-wrap\">\n        <view class=\"direction-pill direction-{{current.direction}}\">{{current._directionLabel}}</view>\n      </view>\n\n      <view class=\"receipt-divider\">\n        <view class=\"notch notch-left\"></view>\n        <view class=\"notch notch-right\"></view>\n      </view>\n\n      <view class=\"receipt-fields\">\n        <view class=\"receipt-field\">\n          <text class=\"field-label\">支付方式</text>\n          <text class=\"field-value\">{{current._payMethod}}</text>\n        </view>\n        <view class=\"receipt-field\">\n          <text class=\"field-label\">当前状态</text>\n          <text class=\"field-value\">{{current._status}}</text>\n        </view>\n        <view class=\"receipt-field receipt-field-wide\">\n          <text class=\"field-label\">交易单号</text>\n          <text class=\"field-value field-value-num num\">{{current._maskedNo}}</text>\n        </view>\n        <view class=\"receipt-field receipt-field-wide\" wx:if=\"{{current._note}}\">\n          <text class=\"field-label\">备注</text>\n          <text class=\"field-value\">{{current._note}}</text>\n        </view>\n      </view>\n    </view>\n\n    <view class=\"ask-block\">\n      <view class=\"ask-title display\">这笔账，归到哪一类？</view>\n      <view class=\"ask-hint\">选一个最接近的。分类不合适，随时去「分类」里自己改。</view>\n    </view>\n\n    <view class=\"category-grid\">\n      <view\n        wx:for=\"{{categories}}\"\n        wx:key=\"id\"\n        class=\"category-option tone-{{item.color}} {{pickedId === item.id ? 'is-picked' : ''}} {{current.categoryId === item.id ? 'is-current' : ''}}\"\n        data-id=\"{{item.id}}\"\n        bindtap=\"onChooseCategory\"\n      >\n        <view class=\"category-emoji\">{{item.icon}}</view>\n        <text class=\"category-name\">{{item.name}}</text>\n        <view class=\"category-check\" wx:if=\"{{current.categoryId === item.id}}\">✓</view>\n      </view>\n    </view>\n\n    <view class=\"review-actions\">\n      <view class=\"action-prev {{index === 1 ? 'is-disabled' : ''}}\" bindtap=\"onPrev\" hover-class=\"{{index === 1 ? 'none' : 'tap-dim'}}\">\n        <text class=\"action-arrow\">←</text>\n        <text>上一笔</text>\n      </view>\n      <view class=\"action-skip\" bindtap=\"onSkip\" hover-class=\"tap-dim\">先跳过这一笔</view>\n    </view>\n    <view class=\"review-footnote\">只选一次就会保存，不需要再点确认。</view>\n  </block>\n\n  <block wx:if=\"{{ready && completed}}\">\n    <view class=\"complete-card card\">\n      <view class=\"complete-art\">\n        <view class=\"complete-orbit complete-orbit-one\"></view>\n        <view class=\"complete-orbit complete-orbit-two\"></view>\n        <view class=\"complete-check\">✓</view>\n        <view class=\"complete-spark complete-spark-one\"></view>\n        <view class=\"complete-spark complete-spark-two\"></view>\n      </view>\n      <view class=\"eyebrow complete-eyebrow\">{{completionEyebrow}}</view>\n      <view class=\"complete-title display\">{{completionTitle}}</view>\n      <view class=\"complete-copy\">{{completionCopy}}</view>\n\n      <view class=\"complete-stats\" wx:if=\"{{!isEdit && total > 0}}\">\n        <view class=\"complete-stat\">\n          <text class=\"complete-stat-num display num\">{{changedCount}}</text>\n          <text class=\"complete-stat-label\">本次已确认</text>\n        </view>\n        <view class=\"complete-stat-line\"></view>\n        <view class=\"complete-stat\">\n          <text class=\"complete-stat-num display num\">{{remaining}}</text>\n          <text class=\"complete-stat-label\">仍需处理</text>\n        </view>\n      </view>\n\n      <button wx:if=\"{{!isEdit && remaining > 0}}\" class=\"btn btn-primary btn-block complete-button\" bindtap=\"continueRemaining\" hover-class=\"btn-primary-hover\">继续分类</button>\n      <button class=\"btn {{!isEdit && remaining > 0 ? 'btn-ghost' : 'btn-primary'}} btn-block complete-button\" bindtap=\"goBack\" hover-class=\"{{!isEdit && remaining > 0 ? 'tap-dim' : 'btn-primary-hover'}}\">{{primaryLabel}}</button>\n      <view class=\"complete-saved\">\n        <view class=\"complete-saved-dot\"></view>\n        <text>{{isEdit ? '修改已写入本机' : '分类已写入本机，重新导入也不会覆盖'}}</text>\n      </view>\n    </view>\n  </block>\n</view>\n","wxss":".review {\n  padding-top: 22rpx;\n}\n\n.review-top {\n  padding: 0 4rpx;\n}\n\n.progress-row {\n  align-items: center;\n  display: flex;\n  justify-content: space-between;\n}\n\n.review-step {\n  color: #40554B;\n  font-size: 26rpx;\n  font-weight: 600;\n  letter-spacing: 1rpx;\n}\n\n.review-step-num {\n  color: #C26749;\n  font-family: Georgia, \"Times New Roman\", serif;\n  font-size: 34rpx;\n  font-weight: 700;\n}\n\n.review-later {\n  color: #758378;\n  font-size: 25rpx;\n  padding: 12rpx 0 12rpx 28rpx;\n}\n\n.progress-track {\n  background: #E4DDCF;\n  border-radius: 999rpx;\n  height: 8rpx;\n  margin-top: 18rpx;\n  overflow: hidden;\n}\n\n.progress-fill {\n  background: linear-gradient(90deg, #C97453 0%, #DDA253 100%);\n  border-radius: 999rpx;\n  height: 8rpx;\n  transition: width 0.2s ease;\n}\n\n.scope-row {\n  align-items: center;\n  color: #8A9286;\n  display: flex;\n  font-size: 23rpx;\n  margin-top: 16rpx;\n}\n\n.scope-label {\n  color: #64756B;\n  font-weight: 600;\n}\n\n.scope-dot {\n  margin: 0 12rpx;\n  opacity: 0.6;\n}\n\n.scope-hint {\n  color: #92998E;\n}\n\n.receipt {\n  border-radius: 42rpx;\n  box-shadow: 0 24rpx 56rpx rgba(55, 44, 20, 0.1);\n  margin-top: 28rpx;\n  padding: 34rpx 34rpx 30rpx;\n  position: relative;\n}\n\n.receipt-top {\n  align-items: center;\n  display: flex;\n  justify-content: space-between;\n}\n\n.type-chip {\n  background: #F1ECE0;\n  border-radius: 999rpx;\n  color: #657168;\n  font-size: 22rpx;\n  font-weight: 600;\n  letter-spacing: 1rpx;\n  padding: 8rpx 20rpx;\n}\n\n.receipt-time {\n  color: #8B9186;\n  font-size: 23rpx;\n}\n\n.receipt-merchant {\n  color: #1A342A;\n  font-size: 43rpx;\n  letter-spacing: 1rpx;\n  line-height: 1.4;\n  margin-top: 30rpx;\n  overflow-wrap: break-word;\n  text-align: center;\n}\n\n.receipt-goods {\n  color: #899187;\n  font-size: 25rpx;\n  margin-top: 6rpx;\n  overflow-wrap: break-word;\n  text-align: center;\n}\n\n.receipt-amount {\n  align-items: baseline;\n  color: #17392E;\n  display: flex;\n  justify-content: center;\n  margin-top: 20rpx;\n  white-space: nowrap;\n}\n\n.amount-sign {\n  color: #C5694A;\n  font-family: Georgia, \"Times New Roman\", serif;\n  font-size: 60rpx;\n  font-weight: 600;\n  line-height: 1;\n  margin-right: 8rpx;\n}\n\n.amount-income .amount-sign {\n  color: #1B6B56;\n}\n\n.amount-currency {\n  font-family: Georgia, \"Times New Roman\", serif;\n  font-size: 42rpx;\n  font-weight: 600;\n  margin-right: 6rpx;\n}\n\n.amount-number {\n  font-size: 94rpx;\n  letter-spacing: -2rpx;\n  line-height: 1;\n}\n\n.direction-wrap {\n  margin-top: 16rpx;\n  text-align: center;\n}\n\n.direction-pill {\n  border-radius: 999rpx;\n  display: inline-block;\n  font-size: 22rpx;\n  font-weight: 600;\n  letter-spacing: 2rpx;\n  padding: 7rpx 22rpx;\n}\n\n.direction-expense {\n  background: #FBEBE1;\n  color: #A94C30;\n}\n\n.direction-income {\n  background: #E3F0E8;\n  color: #1B6B56;\n}\n\n.direction-neutral {\n  background: #ECEBE1;\n  color: #687168;\n}\n\n.receipt-divider {\n  background: #EAE3D5;\n  height: 2rpx;\n  margin: 32rpx -34rpx 26rpx;\n  position: relative;\n}\n\n.notch {\n  background: #F4F0E6;\n  border-radius: 50%;\n  height: 32rpx;\n  position: absolute;\n  top: -15rpx;\n  width: 32rpx;\n}\n\n.notch-left {\n  left: -16rpx;\n}\n\n.notch-right {\n  right: -16rpx;\n}\n\n.receipt-fields {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: space-between;\n}\n\n.receipt-field {\n  margin-bottom: 22rpx;\n  width: 47%;\n}\n\n.receipt-field-wide {\n  width: 100%;\n}\n\n.receipt-field:last-child {\n  margin-bottom: 0;\n}\n\n.field-label {\n  color: #969B8F;\n  display: block;\n  font-size: 22rpx;\n  letter-spacing: 1rpx;\n}\n\n.field-value {\n  color: #3B5147;\n  display: block;\n  font-size: 27rpx;\n  line-height: 1.55;\n  margin-top: 2rpx;\n  overflow-wrap: break-word;\n}\n\n.field-value-num {\n  letter-spacing: 1rpx;\n}\n\n.ask-block {\n  margin: 44rpx 6rpx 26rpx;\n}\n\n.ask-title {\n  color: #18382F;\n  font-size: 43rpx;\n  line-height: 1.35;\n  letter-spacing: 1rpx;\n}\n\n.ask-hint {\n  color: #868F84;\n  font-size: 24rpx;\n  line-height: 1.7;\n  margin-top: 10rpx;\n}\n\n.category-grid {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: space-between;\n}\n\n.category-option {\n  align-items: center;\n  border-radius: 28rpx;\n  display: flex;\n  margin-bottom: 18rpx;\n  min-height: 100rpx;\n  padding: 16rpx 20rpx;\n  position: relative;\n  transition: transform 0.12s ease, box-shadow 0.12s ease;\n  width: calc(50% - 9rpx);\n}\n\n.category-emoji {\n  align-items: center;\n  background: rgba(255, 255, 255, 0.55);\n  border-radius: 50%;\n  display: flex;\n  flex-shrink: 0;\n  font-size: 36rpx;\n  height: 62rpx;\n  justify-content: center;\n  line-height: 1;\n  margin-right: 14rpx;\n  width: 62rpx;\n}\n\n.category-name {\n  flex: 1;\n  font-size: 28rpx;\n  font-weight: 600;\n  line-height: 1.35;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.category-check {\n  align-items: center;\n  background: rgba(255, 255, 255, 0.82);\n  border-radius: 50%;\n  display: flex;\n  flex-shrink: 0;\n  font-size: 22rpx;\n  font-weight: 700;\n  height: 38rpx;\n  justify-content: center;\n  margin-left: 8rpx;\n  width: 38rpx;\n}\n\n.category-option.is-current,\n.category-option.is-picked {\n  box-shadow: inset 0 0 0 4rpx currentColor;\n}\n\n.category-option.is-picked {\n  opacity: 0.8;\n  transform: scale(0.975);\n}\n\n.review-actions {\n  align-items: center;\n  display: flex;\n  justify-content: space-between;\n  margin-top: 14rpx;\n  padding: 0 10rpx;\n}\n\n.action-prev,\n.action-skip {\n  align-items: center;\n  color: #566B60;\n  display: flex;\n  font-size: 27rpx;\n  min-height: 80rpx;\n  padding: 12rpx 6rpx;\n}\n\n.action-skip {\n  color: #8B9389;\n}\n\n.action-prev.is-disabled {\n  opacity: 0.3;\n}\n\n.action-arrow {\n  font-family: Georgia, \"Times New Roman\", serif;\n  font-size: 34rpx;\n  line-height: 1;\n  margin-right: 10rpx;\n}\n\n.review-footnote {\n  color: #A2A69B;\n  font-size: 22rpx;\n  line-height: 1.6;\n  margin-top: 12rpx;\n  padding-bottom: 24rpx;\n  text-align: center;\n}\n\n/* 完成页 */\n.complete-card {\n  margin-top: 28rpx;\n  padding: 56rpx 38rpx 40rpx;\n  text-align: center;\n}\n\n.complete-art {\n  height: 220rpx;\n  margin: 0 auto 22rpx;\n  position: relative;\n  width: 220rpx;\n}\n\n.complete-orbit {\n  border: 2rpx solid rgba(27, 107, 86, 0.11);\n  border-radius: 50%;\n  position: absolute;\n}\n\n.complete-orbit-one {\n  height: 220rpx;\n  left: 0;\n  top: 0;\n  width: 220rpx;\n}\n\n.complete-orbit-two {\n  border-color: rgba(27, 107, 86, 0.07);\n  height: 286rpx;\n  left: -33rpx;\n  top: -33rpx;\n  width: 286rpx;\n}\n\n.complete-check {\n  align-items: center;\n  background: #1B6B56;\n  border-radius: 50%;\n  box-shadow: 0 18rpx 34rpx rgba(27, 107, 86, 0.25);\n  color: #F7D985;\n  display: flex;\n  font-size: 88rpx;\n  font-weight: 700;\n  height: 144rpx;\n  justify-content: center;\n  left: 38rpx;\n  line-height: 1;\n  position: absolute;\n  top: 38rpx;\n  width: 144rpx;\n}\n\n.complete-spark {\n  background: #E18C64;\n  border-radius: 50%;\n  position: absolute;\n}\n\n.complete-spark-one {\n  height: 18rpx;\n  right: 14rpx;\n  top: 30rpx;\n  width: 18rpx;\n}\n\n.complete-spark-two {\n  background: #F0C45A;\n  bottom: 24rpx;\n  height: 14rpx;\n  left: 16rpx;\n  width: 14rpx;\n}\n\n.complete-eyebrow {\n  color: #B37C57;\n}\n\n.complete-title {\n  color: #18382F;\n  font-size: 50rpx;\n  line-height: 1.4;\n  margin-top: 14rpx;\n}\n\n.complete-copy {\n  color: #6D7B71;\n  font-size: 27rpx;\n  line-height: 1.8;\n  margin: 14rpx auto 0;\n  max-width: 550rpx;\n}\n\n.complete-stats {\n  align-items: center;\n  background: #F6F1E5;\n  border-radius: 28rpx;\n  display: flex;\n  justify-content: space-around;\n  margin: 34rpx 0 12rpx;\n  padding: 24rpx 16rpx;\n}\n\n.complete-stat {\n  align-items: center;\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n}\n\n.complete-stat-num {\n  color: #234338;\n  font-size: 53rpx;\n  line-height: 1.2;\n}\n\n.complete-stat-label {\n  color: #899086;\n  font-size: 22rpx;\n  margin-top: 4rpx;\n}\n\n.complete-stat-line {\n  background: #E6DED0;\n  height: 54rpx;\n  width: 1rpx;\n}\n\n.complete-button {\n  margin-top: 24rpx;\n}\n\n.complete-saved {\n  align-items: center;\n  color: #979C90;\n  display: flex;\n  font-size: 22rpx;\n  justify-content: center;\n  line-height: 1.6;\n  margin-top: 26rpx;\n}\n\n.complete-saved-dot {\n  background: #74A38D;\n  border-radius: 50%;\n  flex-shrink: 0;\n  height: 10rpx;\n  margin-right: 10rpx;\n  width: 10rpx;\n}\n","json":{"navigationBarTitleText":"逐笔分类"}},"pages/day/day":{"wxml":"<view class=\"page day-page\">\n  <block wx:if=\"{{ready && !isEmpty && summary}}\">\n    <view class=\"day-head\">\n      <view>\n        <view class=\"eyebrow day-eyebrow\">DAILY LEDGER</view>\n        <view class=\"day-heading display\">{{summary._dateTitle}}</view>\n        <view class=\"day-subhead\">{{summary._fullDateLabel}}</view>\n      </view>\n      <view class=\"day-count-seal\">\n        <text class=\"day-count-num display num\">{{summary._count}}</text>\n        <text class=\"day-count-label\">笔</text>\n      </view>\n    </view>\n\n    <view class=\"day-summary card\">\n      <view class=\"day-summary-row\">\n        <view class=\"day-stat day-stat-first\">\n          <view class=\"day-stat-label\">支出</view>\n          <view class=\"day-stat-value display num\">{{summary._expense}}</view>\n        </view>\n        <view class=\"day-stat\">\n          <view class=\"day-stat-label\">收入</view>\n          <view class=\"day-stat-value day-stat-income display num\">{{summary._income}}</view>\n        </view>\n      </view>\n      <view class=\"day-summary-bottom\">\n        <view class=\"day-progress-main\">\n          <view class=\"day-progress-track\">\n            <view class=\"day-progress-fill {{summary._isComplete ? 'day-progress-fill-done' : ''}}\" style=\"width: {{summary._progress}}%;\"></view>\n          </view>\n          <text class=\"day-progress-text\">{{summary._isComplete ? '全部已归类' : '已归类 ' + summary._classifiedCount + ' / ' + summary._count + ' 笔'}}</text>\n        </view>\n        <button wx:if=\"{{hasPending}}\" class=\"btn btn-primary btn-small day-review-btn\" bindtap=\"startReview\" hover-class=\"btn-primary-hover\">逐笔分类 · {{pendingCount}}</button>\n        <button wx:else class=\"btn btn-soft btn-small day-review-btn\" bindtap=\"editReview\" hover-class=\"tap-dim\">逐笔复查</button>\n      </view>\n    </view>\n\n    <view class=\"section-head day-list-head\">\n      <view class=\"section-title display\">当天的每一笔</view>\n      <text class=\"day-list-hint\">点一笔可修改</text>\n    </view>\n\n    <view class=\"tx-list card\">\n      <view\n        wx:for=\"{{transactions}}\"\n        wx:key=\"id\"\n        class=\"tx-row\"\n        data-id=\"{{item.id}}\"\n        bindtap=\"onTapTx\"\n        hover-class=\"row-pressed\"\n      >\n        <view class=\"tx-time\">{{item._time}}</view>\n        <view class=\"tx-body\">\n          <view class=\"tx-title\">{{item._title}}</view>\n          <view class=\"tx-sub\">{{item._subtitle}} · {{item._payMethod}}</view>\n          <view class=\"tx-refund\" wx:if=\"{{item._isRefund}}\">{{item._status}}</view>\n        </view>\n        <view class=\"tx-right\">\n          <view class=\"tx-amount tx-amount-{{item.direction}} num\">{{item._amount}}</view>\n          <view class=\"tx-cat {{item._isPending ? 'tx-cat-pending' : 'tone-' + item._categoryColor}}\">\n            <text wx:if=\"{{!item._isPending}}\" class=\"tx-cat-icon\">{{item._categoryIcon}}</text>\n            <text>{{item._categoryName}}</text>\n          </view>\n        </view>\n      </view>\n    </view>\n    <view class=\"day-note\">收入、支出、不计收支按微信账单原字段归类。退款也会作为单独一笔保留。</view>\n  </block>\n\n  <block wx:if=\"{{ready && isEmpty}}\">\n    <view class=\"day-empty card\">\n      <view class=\"day-empty-art\">≋</view>\n      <view class=\"day-empty-title display\">这一天没有账单。</view>\n      <view class=\"day-empty-copy\">可能是日期不正确，或者之前的账单记录已被清空。可以回首页，或重新导入账单。</view>\n      <button class=\"btn btn-primary btn-block\" bindtap=\"goHome\">回到今日</button>\n      <button class=\"btn btn-ghost btn-block day-empty-second\" bindtap=\"goImport\">去导入账单</button>\n    </view>\n  </block>\n</view>\n","wxss":".day-page {\n  padding-top: 22rpx;\n}\n\n.day-head {\n  align-items: flex-end;\n  display: flex;\n  justify-content: space-between;\n  padding: 12rpx 4rpx 0;\n}\n\n.day-eyebrow {\n  color: #A6795D;\n}\n\n.day-heading {\n  color: #18382F;\n  font-size: 66rpx;\n  letter-spacing: 1rpx;\n  line-height: 1.25;\n  margin-top: 8rpx;\n}\n\n.day-subhead {\n  color: #808A7F;\n  font-size: 25rpx;\n  margin-top: 4rpx;\n}\n\n.day-count-seal {\n  align-items: baseline;\n  background: #1B6B56;\n  border-radius: 28rpx;\n  color: #FFFCF4;\n  display: flex;\n  margin-bottom: 6rpx;\n  padding: 15rpx 22rpx 13rpx;\n  transform: rotate(3deg);\n}\n\n.day-count-num {\n  color: #F5D680;\n  font-size: 42rpx;\n  line-height: 1;\n}\n\n.day-count-label {\n  font-size: 22rpx;\n  margin-left: 5rpx;\n}\n\n.day-summary {\n  margin-top: 32rpx;\n  padding: 32rpx 32rpx 28rpx;\n}\n\n.day-summary-row {\n  display: flex;\n}\n\n.day-stat {\n  border-left: 1rpx solid #EAE3D6;\n  flex: 1;\n  min-width: 0;\n  padding-left: 28rpx;\n}\n\n.day-stat-first {\n  border-left: none;\n  padding-left: 0;\n}\n\n.day-stat-label {\n  color: #8B9186;\n  font-size: 23rpx;\n  letter-spacing: 1rpx;\n}\n\n.day-stat-value {\n  color: #203A30;\n  font-size: 47rpx;\n  line-height: 1.3;\n  margin-top: 6rpx;\n  white-space: nowrap;\n}\n\n.day-stat-income {\n  color: #1B6B56;\n}\n\n.day-summary-bottom {\n  align-items: center;\n  border-top: 1rpx solid #EEE8DC;\n  display: flex;\n  justify-content: space-between;\n  margin-top: 26rpx;\n  padding-top: 24rpx;\n}\n\n.day-progress-main {\n  flex: 1;\n  min-width: 0;\n  margin-right: 20rpx;\n}\n\n.day-progress-track {\n  background: #EAE5D8;\n  border-radius: 999rpx;\n  height: 10rpx;\n  overflow: hidden;\n}\n\n.day-progress-fill {\n  background: linear-gradient(90deg, #D07A5B 0%, #DDA253 100%);\n  border-radius: 999rpx;\n  height: 10rpx;\n}\n\n.day-progress-fill-done {\n  background: #1B6B56;\n}\n\n.day-progress-text {\n  color: #838C80;\n  display: block;\n  font-size: 22rpx;\n  margin-top: 10rpx;\n}\n\nbutton.day-review-btn {\n  flex-shrink: 0;\n  padding: 0 26rpx;\n}\n\n.day-list-head {\n  margin-bottom: 18rpx;\n  margin-top: 42rpx;\n}\n\n.day-list-hint {\n  color: #979C90;\n  font-size: 22rpx;\n}\n\n.tx-list {\n  padding: 6rpx 24rpx;\n}\n\n.tx-row {\n  align-items: flex-start;\n  border-bottom: 1rpx solid #EEE8DB;\n  display: flex;\n  padding: 28rpx 0;\n}\n\n.tx-row:last-child {\n  border-bottom: none;\n}\n\n.row-pressed {\n  opacity: 0.6;\n}\n\n.tx-time {\n  color: #8C9489;\n  flex-shrink: 0;\n  font-family: Georgia, \"Times New Roman\", serif;\n  font-size: 25rpx;\n  line-height: 1.6;\n  padding-top: 3rpx;\n  width: 82rpx;\n}\n\n.tx-body {\n  flex: 1;\n  min-width: 0;\n  padding: 0 12rpx 0 0;\n}\n\n.tx-title {\n  color: #253D33;\n  font-size: 28rpx;\n  font-weight: 600;\n  line-height: 1.45;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.tx-sub {\n  color: #8B9388;\n  font-size: 22rpx;\n  line-height: 1.55;\n  margin-top: 4rpx;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.tx-refund {\n  background: #FBF0D8;\n  border-radius: 8rpx;\n  color: #956A1F;\n  display: inline-block;\n  font-size: 19rpx;\n  line-height: 1.4;\n  margin-top: 6rpx;\n  padding: 2rpx 10rpx;\n}\n\n.tx-right {\n  align-items: flex-end;\n  display: flex;\n  flex-direction: column;\n  flex-shrink: 0;\n  max-width: 220rpx;\n}\n\n.tx-amount {\n  font-size: 30rpx;\n  font-weight: 600;\n  line-height: 1.5;\n  white-space: nowrap;\n}\n\n.tx-amount-expense {\n  color: #263C32;\n}\n\n.tx-amount-income {\n  color: #1B6B56;\n}\n\n.tx-amount-neutral {\n  color: #858C83;\n}\n\n.tx-cat {\n  align-items: center;\n  border-radius: 999rpx;\n  display: inline-flex;\n  font-size: 21rpx;\n  font-weight: 600;\n  line-height: 1.3;\n  margin-top: 10rpx;\n  max-width: 100%;\n  padding: 6rpx 14rpx;\n  white-space: nowrap;\n}\n\n.tx-cat-pending {\n  background: #FBEBE1;\n  color: #A94C30;\n}\n\n.tx-cat-icon {\n  font-size: 23rpx;\n  margin-right: 5rpx;\n}\n\n.day-note {\n  color: #9A9E92;\n  font-size: 22rpx;\n  line-height: 1.7;\n  margin-top: 30rpx;\n  padding: 0 14rpx;\n  text-align: center;\n}\n\n.day-empty {\n  margin-top: 44rpx;\n  padding: 58rpx 38rpx 42rpx;\n  text-align: center;\n}\n\n.day-empty-art {\n  align-items: center;\n  background: #EBF0E8;\n  border-radius: 50%;\n  color: #6D927F;\n  display: flex;\n  font-family: Georgia, \"Times New Roman\", serif;\n  font-size: 84rpx;\n  height: 152rpx;\n  justify-content: center;\n  line-height: 1;\n  margin: 0 auto 28rpx;\n  width: 152rpx;\n}\n\n.day-empty-title {\n  color: #18382F;\n  font-size: 43rpx;\n  line-height: 1.4;\n}\n\n.day-empty-copy {\n  color: #78847A;\n  font-size: 26rpx;\n  line-height: 1.8;\n  margin: 14rpx 0 34rpx;\n}\n\n.day-empty-second {\n  margin-top: 20rpx;\n}\n","json":{"navigationBarTitleText":"账单明细"}}},"tabIcons":{"assets/tab-home.png":"data:image/png;base64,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","assets/tab-home-active.png":"data:image/png;base64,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","assets/tab-bills.png":"data:image/png;base64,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","assets/tab-bills-active.png":"data:image/png;base64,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","assets/tab-cats.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFEAAABRCAYAAACqj0o2AAAIZElEQVR42u1cTWwbxxX+3szs8keUVLdOCsRGDr6kAA9ugRzyA7gqmiIo0OtugSCXtkhVu0pUS1GBBEbXCzjwwTXVAA5dFjkGBro8tcciReOgToMixwpFDzWKoD44cS3LIrnU7s68HkTKsk1J5EqCSWs/YECB2p355s2bmTdvPgnIkCFDhgwZMmTIkCFDhmGF3M3LzEwA1NTUFK5evQoA1E/xPE9MTU3Jznu8204MC4+B4Xme2It6giCQo85DpW3QdV39zrvvPDExNvFjGD5hjHmK2YAZtNV7BDAJCSL8Twrx52YrDFzX/XcQONJ163pUeVBa4ovVC9+3c4X3bct+SmsNY0z/jQqCkgpRtNaI4ujN0yfna916R43HwGui53liZmbGLFYXX7ZzuT8y81faYTtOkgTGGGituZ+SxImJosgAlC8Wij+Y+t53vnztR6/93fM80c/aNCw8BvZEZiYCofa72tfaJvyntOThOIo1Ecl7j/TXLhF12zVCCCYiAabjr0+//g/P88j3fTPsPDaj70X57EdnJQjc0q2fFEvFw/FanGwiDiIiqeTORcrNAye01pzL5SjR8S8BcLlcplHgkW5j+QidUeHv6kQz6J4XExGYOTTatAkEBvdw+Y3vLUGi1PUWIhJRFDGIX/A8z3ZdNx4JHmmM6Pt+pzV83RhDRETMzEIKgNGSQj0vtfyvZVkUx3HP+RSGIVGJcmz4r0qpY53nyLAhAn316NGjJQC3mZmIiIeZx65CHALMg+uK1notasbXFxYWmv3UsVi9eEcIgU7/CQAY4K06Pcw8BloT7y3sPTYjAuXz+TwzEzOLzudDxfO89d+ljE+HkUcqI24ZK0lpOq7PRNSz+L6//jOIsU94FDwEMmRGzIyYGTHDnhsxDEPar6THsPMYPE6kHscABpdKJb2JGG1D3IBgekQnPIo8UhmR+f7MDzODBCmtda4TVmz7uud5AozCw0kCFpZl0ajxGMiInawGA7hNYiMOE2wYRDQR0drfFquV1fVB5i0GnwEgR0TPxHHcXU54/cyLu3fv3g07pw8edh7pPHEKAj4MAX9SUn27ze2N0WZmKEsdEyT6SamhQ7w7fXTOzikdJ9fm5+fDHZOiw8JjN1kcJroShq1fKaUsrbXpbk5JnBgMuKExMwshkCQJBOG9keKRZnf2fd84gSNPnzz9n0SbN3K5nOhkUBIAZqtzaq/SeT4hIjM+Ma7aYXj+jZNz15zA2XH0h4XHntyxXLx0cSafzy1alqWiOILRZj2fB96mMQIzQwgB27YRJzHiODr/i5/NvZ32juVR80gdK3Uberf6629JOz+rtX4ezIcNmx3rEySYiO4IKT7Ra9H7sz+fv+p5nug3FT+MPFIHnE7gyHrnejEIAnkrvjWxsrKCSUxu+c4KVjA5OYn4VtyanZ1de7CeUeaB3Vycp730DoJAOoEjHwcee3X0oX5v2Lp3IVsEcY8LjwwZMmTIkCEDMqXsQcWwKGWHASOtlN1pltTrdbG0tESYAvARUC6X2XEc02+y9bFXyu5kvO3qCoJA7qUx1aBTeN2Aiy/bOesPzGw1Go0YgKAdLjUe6CgDYCllaaxY+u3F9y5K13WrabMom5MRRKQB6FqtNrmGtReI+Bkh1YTRyV1m+lcOuU9c113Zy6TDyClld5oh56vnD41bY2eY8UPLUkeElBuaRKM14ji5QYTfr8bNc2+demt5L2bAyClle84QXp8hFy5dOFGyxj7L5/NzAI6EYVu3mq2k2WgmrWYrCcO2BnAkn8/Playxzy5cunDCdV3t8e42SbGXSlmt9bLRZllr/VDZ+N7oxuaZ30OhOpAXOo4jffJN5XLlxWKh8KEgcWx1tZEkScKdQVYgKACKiGSSJLy62kgEiWPFQuHDyuXKiz75xnGc/f87lmFUqDIznT17lqvV6qEYa1fAsOIoTohI7bCUqDiKE8u2LAm6Uq1Wv3nz5s2Vftt9bJSyAFCv14Xv+/o31cqZUmn86dXV1W0N+EBHVBRFyfj4+NON1dUzvu/Pl8tlCUDvuxZneJSyTK7r6lqtNsmEV8Mw5BQnMBmGITPh1VqtNum6ru4O6oFQytbrdQEALWo9l8/nn+ysgTSYnocoSRLO5/NPtqj13OZ6D4S0bumJJQIAYVCWQjKBTLoYj4wUkoVBeXO9B0qfyJoPDeqBvTySNR86sCJPkrTMg9xObXGCIknLB86I5S/LvH7kwZI2mhicqi8MFtpoMgJLm+s9EEpZx3EMABS5+Gm73f5CKUWDeiQzs1KK2u32F0Uufrq53n014gAK1a0K741SljgIAjk9Pb1CjA8KhQKliPF0oVAgYnwwPT29EgSBTBNsi31QynLnQrxXMXupUHUcx3ieJ2zkzzUbjc9t21ZgJH3O48S2bdVsND63kT/neZ5I44UjqZR90BsdxxG+7y9XLldeUYS/WLZlRVGUAJC9du3OlNe2bSsQYg1+ZfbUqWXHcSRRujCpf0+cWn+2o1C9b/3pKlRzudzxXM4+vv75YFn/3rbtb2xeFzsKVRCwoVAdMOjWHnti7uTctVYYvmTYXB8fL6nOGqkBJB3vTJhZK6VofLykDJvrrTB8ae7k3DWPPVGvp88ripRK2TWllMCmc3T3XwHsVOI4NveFFoJSK1Q3kiPkmyAI5MLMwseNuPlsu92uALhRKORlcayoxkpjqjhWVIVCXgK40W63K424+ezCzMLHQRBIn9InggfeKbuZ4Eq18tPS2FgtDEM2xmgiEoOcOTuJB0NENDE5Ie/cXj4/N/Pm23sps9susz09Pf1oMtvDqFAdljuWkVbKjuxt32OjUMUQXeAPg1L2kZ/fkSlUM2TIkCFDhgwZMmTIMKz4P8EXqTfA6zDgAAAAAElFTkSuQmCC","assets/tab-cats-active.png":"data:image/png;base64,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","assets/tab-import.png":"data:image/png;base64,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","assets/tab-import-active.png":"data:image/png;base64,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"},"sample":{"name":"微信支付账单_合成示例.xlsx","size":7718,"base64":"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"}};
