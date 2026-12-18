(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Cc="180",Xh=0,ul=1,qh=2,Lu=1,Du=2,Xn=3,di=0,Pe=1,we=2,li=0,fs=1,xs=2,hl=3,fl=4,Yh=5,Ri=100,jh=101,$h=102,Zh=103,Jh=104,Kh=200,Qh=201,tf=202,ef=203,La=204,Da=205,nf=206,sf=207,rf=208,of=209,af=210,cf=211,lf=212,uf=213,hf=214,Ia=0,Ua=1,Na=2,_s=3,Fa=4,za=5,Oa=6,Ba=7,Iu=0,ff=1,df=2,ui=0,pf=1,mf=2,gf=3,vf=4,xf=5,_f=6,yf=7,Uu=300,ys=301,Ms=302,vo=303,ka=304,Po=306,rr=1e3,Li=1001,Va=1002,on=1003,Mf=1004,wr=1005,mn=1006,Ho=1007,Di=1008,Nu=1008,Fn=1009,Fu=1010,zu=1011,or=1012,Pc=1013,Fi=1014,En=1015,gi=1016,Lc=1017,Dc=1018,ar=1020,Ou=35902,Bu=35899,ku=1021,Vu=1022,gn=1023,cr=1026,lr=1027,Ic=1028,Uc=1029,Hu=1030,Nc=1031,Fc=1033,ao=33776,co=33777,lo=33778,uo=33779,Ha=35840,Ga=35841,Wa=35842,Xa=35843,qa=36196,Ya=37492,ja=37496,$a=37808,Za=37809,Ja=37810,Ka=37811,Qa=37812,tc=37813,ec=37814,nc=37815,ic=37816,sc=37817,rc=37818,oc=37819,ac=37820,cc=37821,lc=36492,uc=36494,hc=36495,fc=36283,dc=36284,pc=36285,mc=36286,Sf=3200,Gu=3201,Wu=0,bf=1,ai="",sn="srgb",Ss="srgb-linear",xo="linear",fe="srgb",Xi=7680,dl=519,wf=512,Ef=513,Tf=514,Xu=515,Af=516,Rf=517,Cf=518,Pf=519,pl=35044,Lf=35048,ml="300 es",Un=2e3,_o=2001;class Ls{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let gl=1234567;const Ks=Math.PI/180,bs=180/Math.PI;function Oi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function zc(i,t){return(i%t+t)%t}function Df(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function If(i,t,e){return i!==t?(e-i)/(t-i):0}function Qs(i,t,e){return(1-e)*i+e*t}function Uf(i,t,e,n){return Qs(i,t,1-Math.exp(-e*n))}function Nf(i,t=1){return t-Math.abs(zc(i,t*2)-t)}function Ff(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function zf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Of(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Bf(i,t){return i+Math.random()*(t-i)}function kf(i){return i*(.5-Math.random())}function Vf(i){i!==void 0&&(gl=i);let t=gl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hf(i){return i*Ks}function Gf(i){return i*bs}function Wf(i){return(i&i-1)===0&&i!==0}function Xf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yf(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),p=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*h,l*p,a*c);break;case"YZY":i.set(l*p,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*p,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ls(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function We(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Jt={DEG2RAD:Ks,RAD2DEG:bs,generateUUID:Oi,clamp:ne,euclideanModulo:zc,mapLinear:Df,inverseLerp:If,lerp:Qs,damp:Uf,pingpong:Nf,smoothstep:Ff,smootherstep:zf,randInt:Of,randFloat:Bf,randFloatSpread:kf,seededRandom:Vf,degToRad:Hf,radToDeg:Gf,isPowerOfTwo:Wf,ceilPowerOfTwo:Xf,floorPowerOfTwo:qf,setQuaternionFromProperEuler:Yf,normalize:We,denormalize:ls};class pt{constructor(t=0,e=0){pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ds{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const p=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=p,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(h!==v||l!==p||c!==d||u!==g){let m=1-a;const f=l*p+c*d+u*g+h*v,y=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){const b=Math.sqrt(_),w=Math.atan2(b,f*y);m=Math.sin(m*w)/b,a=Math.sin(a*w)/b}const x=a*y;if(l=l*m+p*x,c=c*m+d*x,u=u*m+g*x,h=h*m+v*x,m===1-a){const b=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=b,c*=b,u*=b,h*=b}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],p=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+u*h+l*d-c*p,t[e+1]=l*g+u*p+c*h-a*d,t[e+2]=c*g+u*d+a*p-l*h,t[e+3]=u*g-a*h-l*p-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),p=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*u*h+c*d*g,this._y=c*d*h-p*u*g,this._z=c*u*g+p*d*h,this._w=c*u*h-p*d*g;break;case"YXZ":this._x=p*u*h+c*d*g,this._y=c*d*h-p*u*g,this._z=c*u*g-p*d*h,this._w=c*u*h+p*d*g;break;case"ZXY":this._x=p*u*h-c*d*g,this._y=c*d*h+p*u*g,this._z=c*u*g+p*d*h,this._w=c*u*h-p*d*g;break;case"ZYX":this._x=p*u*h-c*d*g,this._y=c*d*h+p*u*g,this._z=c*u*g-p*d*h,this._w=c*u*h+p*d*g;break;case"YZX":this._x=p*u*h+c*d*g,this._y=c*d*h+p*u*g,this._z=c*u*g-p*d*h,this._w=c*u*h-p*d*g;break;case"XZY":this._x=p*u*h-c*d*g,this._y=c*d*h-p*u*g,this._z=c*u*g+p*d*h,this._w=c*u*h+p*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],p=n+a+h;if(p>0){const d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,p=Math.sin(e*u)/c;return this._w=o*h+this._w*p,this._x=n*h+this._x*p,this._y=s*h+this._y*p,this._z=r*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Go.copy(this).projectOnVector(t),this.sub(Go)}reflect(t){return this.sub(Go.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Go=new I,vl=new Ds;class Qt{constructor(t,e,n,s,r,o,a,l,c){Qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],p=n[2],d=n[5],g=n[8],v=s[0],m=s[3],f=s[6],y=s[1],_=s[4],x=s[7],b=s[2],w=s[5],T=s[8];return r[0]=o*v+a*y+l*b,r[3]=o*m+a*_+l*w,r[6]=o*f+a*x+l*T,r[1]=c*v+u*y+h*b,r[4]=c*m+u*_+h*w,r[7]=c*f+u*x+h*T,r[2]=p*v+d*y+g*b,r[5]=p*m+d*_+g*w,r[8]=p*f+d*x+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,p=a*l-u*r,d=c*r-o*l,g=e*h+n*p+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(s*c-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=p*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Wo.makeScale(t,e)),this}rotate(t){return this.premultiply(Wo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Wo=new Qt;function qu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function yo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jf(){const i=yo("canvas");return i.style.display="block",i}const xl={};function ur(i){i in xl||(xl[i]=!0,console.warn(i))}function $f(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const _l=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yl=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zf(){const i={enabled:!0,workingColorSpace:Ss,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===fe&&(s.r=Zn(s.r),s.g=Zn(s.g),s.b=Zn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fe&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ai?xo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ur("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ur("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ss]:{primaries:t,whitePoint:n,transfer:xo,toXYZ:_l,fromXYZ:yl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:_l,fromXYZ:yl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}const oe=Zf();function Zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let qi;class Jf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{qi===void 0&&(qi=yo("canvas")),qi.width=t.width,qi.height=t.height;const s=qi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=qi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=yo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zn(e[n]/255)*255):e[n]=Zn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Kf=0;class Oc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Xo(s[o].image)):r.push(Xo(s[o]))}else r=Xo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Xo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Qf=0;const qo=new I;class Ve extends Ls{constructor(t=Ve.DEFAULT_IMAGE,e=Ve.DEFAULT_MAPPING,n=Li,s=Li,r=mn,o=Di,a=gn,l=Fn,c=Ve.DEFAULT_ANISOTROPY,u=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Oi(),this.name="",this.source=new Oc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(qo).x}get height(){return this.source.getSize(qo).y}get depth(){return this.source.getSize(qo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rr:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case Va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rr:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case Va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=Uu;Ve.DEFAULT_ANISOTROPY=1;class ae{constructor(t=0,e=0,n=0,s=1){ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],p=l[1],d=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(u-p)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,x=(d+1)/2,b=(f+1)/2,w=(u+p)/4,T=(h+v)/4,R=(g+m)/4;return _>x&&_>b?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=T/n):x>b?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=R/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=T/r,s=R/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(p-u)*(p-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-v)/y,this.z=(p-u)/y,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class td extends Ls{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Ve(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Oc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rn extends td{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Yu extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ed extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bi{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_n):_n.fromBufferAttribute(r,o),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Er.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Er.copy(n.boundingBox)),Er.applyMatrix4(t.matrixWorld),this.union(Er)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Os),Tr.subVectors(this.max,Os),Yi.subVectors(t.a,Os),ji.subVectors(t.b,Os),$i.subVectors(t.c,Os),Qn.subVectors(ji,Yi),ti.subVectors($i,ji),yi.subVectors(Yi,$i);let e=[0,-Qn.z,Qn.y,0,-ti.z,ti.y,0,-yi.z,yi.y,Qn.z,0,-Qn.x,ti.z,0,-ti.x,yi.z,0,-yi.x,-Qn.y,Qn.x,0,-ti.y,ti.x,0,-yi.y,yi.x,0];return!Yo(e,Yi,ji,$i,Tr)||(e=[1,0,0,0,1,0,0,0,1],!Yo(e,Yi,ji,$i,Tr))?!1:(Ar.crossVectors(Qn,ti),e=[Ar.x,Ar.y,Ar.z],Yo(e,Yi,ji,$i,Tr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Bn=[new I,new I,new I,new I,new I,new I,new I,new I],_n=new I,Er=new Bi,Yi=new I,ji=new I,$i=new I,Qn=new I,ti=new I,yi=new I,Os=new I,Tr=new I,Ar=new I,Mi=new I;function Yo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Mi.fromArray(i,r);const a=s.x*Math.abs(Mi.x)+s.y*Math.abs(Mi.y)+s.z*Math.abs(Mi.z),l=t.dot(Mi),c=e.dot(Mi),u=n.dot(Mi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const nd=new Bi,Bs=new I,jo=new I;class ki{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):nd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bs.subVectors(t,this.center);const e=Bs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Bs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bs.copy(t.center).add(jo)),this.expandByPoint(Bs.copy(t.center).sub(jo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const kn=new I,$o=new I,Rr=new I,ei=new I,Zo=new I,Cr=new I,Jo=new I;class Bc{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(kn.copy(this.origin).addScaledVector(this.direction,e),kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$o.copy(t).add(e).multiplyScalar(.5),Rr.copy(e).sub(t).normalize(),ei.copy(this.origin).sub($o);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Rr),a=ei.dot(this.direction),l=-ei.dot(Rr),c=ei.lengthSq(),u=Math.abs(1-o*o);let h,p,d,g;if(u>0)if(h=o*l-a,p=o*a-l,g=r*u,h>=0)if(p>=-g)if(p<=g){const v=1/u;h*=v,p*=v,d=h*(h+o*p+2*a)+p*(o*h+p+2*l)+c}else p=r,h=Math.max(0,-(o*p+a)),d=-h*h+p*(p+2*l)+c;else p=-r,h=Math.max(0,-(o*p+a)),d=-h*h+p*(p+2*l)+c;else p<=-g?(h=Math.max(0,-(-o*r+a)),p=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+p*(p+2*l)+c):p<=g?(h=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+c):(h=Math.max(0,-(o*r+a)),p=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+p*(p+2*l)+c);else p=o>0?-r:r,h=Math.max(0,-(o*p+a)),d=-h*h+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy($o).addScaledVector(Rr,p),d}intersectSphere(t,e){kn.subVectors(t.center,this.origin);const n=kn.dot(this.direction),s=kn.dot(kn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),u>=0?(r=(t.min.y-p.y)*u,o=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,o=(t.min.y-p.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-p.z)*h,l=(t.max.z-p.z)*h):(a=(t.max.z-p.z)*h,l=(t.min.z-p.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,kn)!==null}intersectTriangle(t,e,n,s,r){Zo.subVectors(e,t),Cr.subVectors(n,t),Jo.crossVectors(Zo,Cr);let o=this.direction.dot(Jo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ei.subVectors(this.origin,t);const l=a*this.direction.dot(Cr.crossVectors(ei,Cr));if(l<0)return null;const c=a*this.direction.dot(Zo.cross(ei));if(c<0||l+c>o)return null;const u=-a*ei.dot(Jo);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class se{constructor(t,e,n,s,r,o,a,l,c,u,h,p,d,g,v,m){se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,p,d,g,v,m)}set(t,e,n,s,r,o,a,l,c,u,h,p,d,g,v,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=p,f[3]=d,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new se().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Zi.setFromMatrixColumn(t,0).length(),r=1/Zi.setFromMatrixColumn(t,1).length(),o=1/Zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const p=o*u,d=o*h,g=a*u,v=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+g*c,e[5]=p-v*c,e[9]=-a*l,e[2]=v-p*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){const p=l*u,d=l*h,g=c*u,v=c*h;e[0]=p+v*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=v+p*a,e[10]=o*l}else if(t.order==="ZXY"){const p=l*u,d=l*h,g=c*u,v=c*h;e[0]=p-v*a,e[4]=-o*h,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=v-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const p=o*u,d=o*h,g=a*u,v=a*h;e[0]=l*u,e[4]=g*c-d,e[8]=p*c+v,e[1]=l*h,e[5]=v*c+p,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const p=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*u,e[4]=v-p*h,e[8]=g*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*h+g,e[10]=p-v*h}else if(t.order==="XZY"){const p=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=p*h+v,e[5]=o*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=a*u,e[10]=v*h+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(id,t,sd)}lookAt(t,e,n){const s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),ni.crossVectors(n,en),ni.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),ni.crossVectors(n,en)),ni.normalize(),Pr.crossVectors(en,ni),s[0]=ni.x,s[4]=Pr.x,s[8]=en.x,s[1]=ni.y,s[5]=Pr.y,s[9]=en.y,s[2]=ni.z,s[6]=Pr.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],p=n[9],d=n[13],g=n[2],v=n[6],m=n[10],f=n[14],y=n[3],_=n[7],x=n[11],b=n[15],w=s[0],T=s[4],R=s[8],M=s[12],S=s[1],C=s[5],U=s[9],F=s[13],N=s[2],O=s[6],G=s[10],Z=s[14],V=s[3],Y=s[7],W=s[11],L=s[15];return r[0]=o*w+a*S+l*N+c*V,r[4]=o*T+a*C+l*O+c*Y,r[8]=o*R+a*U+l*G+c*W,r[12]=o*M+a*F+l*Z+c*L,r[1]=u*w+h*S+p*N+d*V,r[5]=u*T+h*C+p*O+d*Y,r[9]=u*R+h*U+p*G+d*W,r[13]=u*M+h*F+p*Z+d*L,r[2]=g*w+v*S+m*N+f*V,r[6]=g*T+v*C+m*O+f*Y,r[10]=g*R+v*U+m*G+f*W,r[14]=g*M+v*F+m*Z+f*L,r[3]=y*w+_*S+x*N+b*V,r[7]=y*T+_*C+x*O+b*Y,r[11]=y*R+_*U+x*G+b*W,r[15]=y*M+_*F+x*Z+b*L,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],p=t[10],d=t[14],g=t[3],v=t[7],m=t[11],f=t[15];return g*(+r*l*h-s*c*h-r*a*p+n*c*p+s*a*d-n*l*d)+v*(+e*l*d-e*c*p+r*o*p-s*o*d+s*c*u-r*l*u)+m*(+e*c*h-e*a*d-r*o*h+n*o*d+r*a*u-n*c*u)+f*(-s*a*u-e*l*h+e*a*p+s*o*h-n*o*p+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],p=t[10],d=t[11],g=t[12],v=t[13],m=t[14],f=t[15],y=h*m*c-v*p*c+v*l*d-a*m*d-h*l*f+a*p*f,_=g*p*c-u*m*c-g*l*d+o*m*d+u*l*f-o*p*f,x=u*v*c-g*h*c+g*a*d-o*v*d-u*a*f+o*h*f,b=g*h*l-u*v*l-g*a*p+o*v*p+u*a*m-o*h*m,w=e*y+n*_+s*x+r*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return t[0]=y*T,t[1]=(v*p*r-h*m*r-v*s*d+n*m*d+h*s*f-n*p*f)*T,t[2]=(a*m*r-v*l*r+v*s*c-n*m*c-a*s*f+n*l*f)*T,t[3]=(h*l*r-a*p*r-h*s*c+n*p*c+a*s*d-n*l*d)*T,t[4]=_*T,t[5]=(u*m*r-g*p*r+g*s*d-e*m*d-u*s*f+e*p*f)*T,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*f-e*l*f)*T,t[7]=(o*p*r-u*l*r+u*s*c-e*p*c-o*s*d+e*l*d)*T,t[8]=x*T,t[9]=(g*h*r-u*v*r-g*n*d+e*v*d+u*n*f-e*h*f)*T,t[10]=(o*v*r-g*a*r+g*n*c-e*v*c-o*n*f+e*a*f)*T,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*d-e*a*d)*T,t[12]=b*T,t[13]=(u*v*s-g*h*s+g*n*p-e*v*p-u*n*m+e*h*m)*T,t[14]=(g*a*s-o*v*s-g*n*l+e*v*l+o*n*m-e*a*m)*T,t[15]=(o*h*s-u*a*s+u*n*l-e*h*l-o*n*p+e*a*p)*T,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,p=r*c,d=r*u,g=r*h,v=o*u,m=o*h,f=a*h,y=l*c,_=l*u,x=l*h,b=n.x,w=n.y,T=n.z;return s[0]=(1-(v+f))*b,s[1]=(d+x)*b,s[2]=(g-_)*b,s[3]=0,s[4]=(d-x)*w,s[5]=(1-(p+f))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(g+_)*T,s[9]=(m-y)*T,s[10]=(1-(p+v))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Zi.set(s[0],s[1],s[2]).length();const o=Zi.set(s[4],s[5],s[6]).length(),a=Zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],yn.copy(this);const c=1/r,u=1/o,h=1/a;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=u,yn.elements[5]*=u,yn.elements[6]*=u,yn.elements[8]*=h,yn.elements[9]*=h,yn.elements[10]*=h,e.setFromRotationMatrix(yn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Un,l=!1){const c=this.elements,u=2*r/(e-t),h=2*r/(n-s),p=(e+t)/(e-t),d=(n+s)/(n-s);let g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===Un)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===_o)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Un,l=!1){const c=this.elements,u=2/(e-t),h=2/(n-s),p=-(e+t)/(e-t),d=-(n+s)/(n-s);let g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===Un)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===_o)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Zi=new I,yn=new se,id=new I(0,0,0),sd=new I(1,1,1),ni=new I,Pr=new I,en=new I,Ml=new se,Sl=new Ds;class vn{constructor(t=0,e=0,n=0,s=vn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ml.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ml,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sl.setFromEuler(this),this.setFromQuaternion(Sl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vn.DEFAULT_ORDER="XYZ";class ju{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let rd=0;const bl=new I,Ji=new Ds,Vn=new se,Lr=new I,ks=new I,od=new I,ad=new Ds,wl=new I(1,0,0),El=new I(0,1,0),Tl=new I(0,0,1),Al={type:"added"},cd={type:"removed"},Ki={type:"childadded",child:null},Ko={type:"childremoved",child:null};class me extends Ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=me.DEFAULT_UP.clone();const t=new I,e=new vn,n=new Ds,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new Qt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ju,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.premultiply(Ji),this}rotateX(t){return this.rotateOnAxis(wl,t)}rotateY(t){return this.rotateOnAxis(El,t)}rotateZ(t){return this.rotateOnAxis(Tl,t)}translateOnAxis(t,e){return bl.copy(t).applyQuaternion(this.quaternion),this.position.add(bl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wl,t)}translateY(t){return this.translateOnAxis(El,t)}translateZ(t){return this.translateOnAxis(Tl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Lr.copy(t):Lr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(ks,Lr,this.up):Vn.lookAt(Lr,ks,this.up),this.quaternion.setFromRotationMatrix(Vn),s&&(Vn.extractRotation(s.matrixWorld),Ji.setFromRotationMatrix(Vn),this.quaternion.premultiply(Ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Al),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cd),Ko.child=t,this.dispatchEvent(Ko),Ko.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Al),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,t,od),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,ad,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),p=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}me.DEFAULT_UP=new I(0,1,0);me.DEFAULT_MATRIX_AUTO_UPDATE=!0;me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mn=new I,Hn=new I,Qo=new I,Gn=new I,Qi=new I,ts=new I,Rl=new I,ta=new I,ea=new I,na=new I,ia=new ae,sa=new ae,ra=new ae;class wn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Mn.subVectors(t,e),s.cross(Mn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Mn.subVectors(s,e),Hn.subVectors(n,e),Qo.subVectors(t,e);const o=Mn.dot(Mn),a=Mn.dot(Hn),l=Mn.dot(Qo),c=Hn.dot(Hn),u=Hn.dot(Qo),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const p=1/h,d=(c*l-a*u)*p,g=(o*u-a*l)*p;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gn.x),l.addScaledVector(o,Gn.y),l.addScaledVector(a,Gn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ia.setScalar(0),sa.setScalar(0),ra.setScalar(0),ia.fromBufferAttribute(t,e),sa.fromBufferAttribute(t,n),ra.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ia,r.x),o.addScaledVector(sa,r.y),o.addScaledVector(ra,r.z),o}static isFrontFacing(t,e,n,s){return Mn.subVectors(n,e),Hn.subVectors(t,e),Mn.cross(Hn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),Mn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return wn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return wn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return wn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return wn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return wn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Qi.subVectors(s,n),ts.subVectors(r,n),ta.subVectors(t,n);const l=Qi.dot(ta),c=ts.dot(ta);if(l<=0&&c<=0)return e.copy(n);ea.subVectors(t,s);const u=Qi.dot(ea),h=ts.dot(ea);if(u>=0&&h<=u)return e.copy(s);const p=l*h-u*c;if(p<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Qi,o);na.subVectors(t,r);const d=Qi.dot(na),g=ts.dot(na);if(g>=0&&d<=g)return e.copy(r);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(ts,a);const m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Rl.subVectors(r,s),a=(h-u)/(h-u+(d-g)),e.copy(s).addScaledVector(Rl,a);const f=1/(m+v+p);return o=v*f,a=p*f,e.copy(n).addScaledVector(Qi,o).addScaledVector(ts,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const $u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function oa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class qt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=zc(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=oa(o,r,t+1/3),this.g=oa(o,r,t),this.b=oa(o,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=sn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){const n=$u[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return oe.workingToColorSpace(ze.copy(this),t),Math.round(ne(ze.r*255,0,255))*65536+Math.round(ne(ze.g*255,0,255))*256+Math.round(ne(ze.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(ze.copy(this),e);const n=ze.r,s=ze.g,r=ze.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=sn){oe.workingToColorSpace(ze.copy(this),t);const e=ze.r,n=ze.g,s=ze.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(Dr);const n=Qs(ii.h,Dr.h,e),s=Qs(ii.s,Dr.s,e),r=Qs(ii.l,Dr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ze=new qt;qt.NAMES=$u;let ld=0;class Vi extends Ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=fs,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=La,this.blendDst=Da,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fs&&(n.blending=this.blending),this.side!==di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==La&&(n.blendSrc=this.blendSrc),this.blendDst!==Da&&(n.blendDst=this.blendDst),this.blendEquation!==Ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ne extends Vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Iu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Te=new I,Ir=new pt;let ud=0;class He{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ud++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=pl,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ir.fromBufferAttribute(this,e),Ir.applyMatrix3(t),this.setXY(e,Ir.x,Ir.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ls(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=We(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ls(e,this.array)),e}setX(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ls(e,this.array)),e}setY(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ls(e,this.array)),e}setZ(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ls(e,this.array)),e}setW(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),n=We(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),n=We(n,this.array),s=We(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),n=We(n,this.array),s=We(s,this.array),r=We(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==pl&&(t.usage=this.usage),t}}class Zu extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ju extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ht extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}}let hd=0;const hn=new se,aa=new me,es=new I,nn=new Bi,Vs=new Bi,Ie=new I;class ce extends Ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qu(t)?Ju:Zu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,n){return hn.makeTranslation(t,e,n),this.applyMatrix4(hn),this}scale(t,e,n){return hn.makeScale(t,e,n),this.applyMatrix4(hn),this}lookAt(t){return aa.lookAt(t),aa.updateMatrix(),this.applyMatrix4(aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ht(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Vs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ie.addVectors(nn.min,Vs.min),nn.expandByPoint(Ie),Ie.addVectors(nn.max,Vs.max),nn.expandByPoint(Ie)):(nn.expandByPoint(Vs.min),nn.expandByPoint(Vs.max))}nn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ie.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ie));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ie.fromBufferAttribute(a,c),l&&(es.fromBufferAttribute(t,c),Ie.add(es)),s=Math.max(s,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new I,l[R]=new I;const c=new I,u=new I,h=new I,p=new pt,d=new pt,g=new pt,v=new I,m=new I;function f(R,M,S){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,S),p.fromBufferAttribute(r,R),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,S),u.sub(c),h.sub(c),d.sub(p),g.sub(p);const C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(C),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(C),a[R].add(v),a[M].add(v),a[S].add(v),l[R].add(m),l[M].add(m),l[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,M=y.length;R<M;++R){const S=y[R],C=S.start,U=S.count;for(let F=C,N=C+U;F<N;F+=3)f(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const _=new I,x=new I,b=new I,w=new I;function T(R){b.fromBufferAttribute(s,R),w.copy(b);const M=a[R];_.copy(M),_.sub(b.multiplyScalar(b.dot(M))).normalize(),x.crossVectors(w,M);const C=x.dot(l[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,C)}for(let R=0,M=y.length;R<M;++R){const S=y[R],C=S.start,U=S.count;for(let F=C,N=C+U;F<N;F+=3)T(t.getX(F+0)),T(t.getX(F+1)),T(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);const s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,u=new I,h=new I;if(t)for(let p=0,d=t.count;p<d;p+=3){const g=t.getX(p+0),v=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,p=new c.constructor(l.length*u);let d=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*u;for(let f=0;f<u;f++)p[g++]=c[d++]}return new He(p,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ce,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const p=c[u],d=t(p,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,p=c.length;h<p;h++){const d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let p=0,d=h.length;p<d;p++)u.push(h[p].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Cl=new se,Si=new Bc,Ur=new ki,Pl=new I,Nr=new I,Fr=new I,zr=new I,ca=new I,Or=new I,Ll=new I,Br=new I;class It extends me{constructor(t=new ce,e=new Ne){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Or.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(ca.fromBufferAttribute(h,t),o?Or.addScaledVector(ca,u):Or.addScaledVector(ca.sub(e),u))}e.add(Or)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(r),Si.copy(t.ray).recast(t.near),!(Ur.containsPoint(Si.origin)===!1&&(Si.intersectSphere(Ur,Pl)===null||Si.origin.distanceToSquared(Pl)>(t.far-t.near)**2))&&(Cl.copy(r).invert(),Si.copy(t.ray).applyMatrix4(Cl),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Si)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){const m=p[g],f=o[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=y,b=_;x<b;x+=3){const w=a.getX(x),T=a.getX(x+1),R=a.getX(x+2);s=kr(this,f,t,n,c,u,h,w,T,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,f=v;m<f;m+=3){const y=a.getX(m),_=a.getX(m+1),x=a.getX(m+2);s=kr(this,o,t,n,c,u,h,y,_,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){const m=p[g],f=o[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=y,b=_;x<b;x+=3){const w=x,T=x+1,R=x+2;s=kr(this,f,t,n,c,u,h,w,T,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,f=v;m<f;m+=3){const y=m,_=m+1,x=m+2;s=kr(this,o,t,n,c,u,h,y,_,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function fd(i,t,e,n,s,r,o,a){let l;if(t.side===Pe?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===di,a),l===null)return null;Br.copy(a),Br.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Br);return c<e.near||c>e.far?null:{distance:c,point:Br.clone(),object:i}}function kr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Nr),i.getVertexPosition(l,Fr),i.getVertexPosition(c,zr);const u=fd(i,t,e,n,Nr,Fr,zr,Ll);if(u){const h=new I;wn.getBarycoord(Ll,Nr,Fr,zr,h),s&&(u.uv=wn.getInterpolatedAttribute(s,a,l,c,h,new pt)),r&&(u.uv1=wn.getInterpolatedAttribute(r,a,l,c,h,new pt)),o&&(u.normal=wn.getInterpolatedAttribute(o,a,l,c,h,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const p={a,b:l,c,normal:new I,materialIndex:0};wn.getNormal(Nr,Fr,zr,p.normal),u.face=p,u.barycoord=h}return u}class Ce extends ce{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let p=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(u,3)),this.setAttribute("uv",new Ht(h,2));function g(v,m,f,y,_,x,b,w,T,R,M){const S=x/T,C=b/R,U=x/2,F=b/2,N=w/2,O=T+1,G=R+1;let Z=0,V=0;const Y=new I;for(let W=0;W<G;W++){const L=W*C-F;for(let z=0;z<O;z++){const $=z*S-U;Y[v]=$*y,Y[m]=L*_,Y[f]=N,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[m]=0,Y[f]=w>0?1:-1,u.push(Y.x,Y.y,Y.z),h.push(z/T),h.push(1-W/R),Z+=1}}for(let W=0;W<R;W++)for(let L=0;L<T;L++){const z=p+L+O*W,$=p+L+O*(W+1),it=p+(L+1)+O*(W+1),et=p+(L+1)+O*W;l.push(z,$,et),l.push($,it,et),V+=6}a.addGroup(d,V,M),d+=V,p+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ce(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ws(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function qe(i){const t={};for(let e=0;e<i.length;e++){const n=ws(i[e]);for(const s in n)t[s]=n[s]}return t}function dd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ku(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const Qu={clone:ws,merge:qe};var pd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ue extends Vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pd,this.fragmentShader=md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=dd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class th extends me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const si=new I,Dl=new pt,Il=new pt;class Ye extends th{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=bs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ks*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bs*2*Math.atan(Math.tan(Ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(si.x,si.y).multiplyScalar(-t/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-t/si.z)}getViewSize(t,e){return this.getViewBounds(t,Dl,Il),e.subVectors(Il,Dl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ks*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ns=-90,is=1;class gd extends me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ye(ns,is,t,e);s.layers=this.layers,this.add(s);const r=new Ye(ns,is,t,e);r.layers=this.layers,this.add(r);const o=new Ye(ns,is,t,e);o.layers=this.layers,this.add(o);const a=new Ye(ns,is,t,e);a.layers=this.layers,this.add(a);const l=new Ye(ns,is,t,e);l.layers=this.layers,this.add(l);const c=new Ye(ns,is,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===_o)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,p,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class eh extends Ve{constructor(t=[],e=ys,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class vd extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new eh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ce(5,5,5),r=new ue({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pe,blending:li});r.uniforms.tEquirect.value=e;const o=new It(s,r),a=e.minFilter;return e.minFilter===Di&&(e.minFilter=mn),new gd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Yn extends me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xd={type:"move"};class la{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&p>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Yn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Mo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new qt(t),this.density=e}clone(){return new Mo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class So extends me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Lo extends Ve{constructor(t=null,e=1,n=1,s,r,o,a,l,c=on,u=on,h,p){super(null,o,a,l,c,u,s,r,h,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Es extends He{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ss=new se,Ul=new se,Vr=[],Nl=new Bi,_d=new se,Hs=new It,Gs=new ki;class hi extends It{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Es(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_d)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),Nl.copy(t.boundingBox).applyMatrix4(ss),this.boundingBox.union(Nl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),Gs.copy(t.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(Gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Hs.geometry=this.geometry,Hs.material=this.material,Hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(n),t.ray.intersectsSphere(Gs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ss),Ul.multiplyMatrices(n,ss),Hs.matrixWorld=Ul,Hs.raycast(t,Vr);for(let o=0,a=Vr.length;o<a;o++){const l=Vr[o];l.instanceId=r,l.object=this,e.push(l)}Vr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Es(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lo(new Float32Array(s*this.count),s,this.count,Ic,En));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ua=new I,yd=new I,Md=new Qt;class bn{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ua.subVectors(n,e).cross(yd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ua),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Md.getNormalMatrix(t),s=this.coplanarPoint(ua).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const bi=new ki,Sd=new pt(.5,.5),Hr=new I;class kc{constructor(t=new bn,e=new bn,n=new bn,s=new bn,r=new bn,o=new bn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],p=r[6],d=r[7],g=r[8],v=r[9],m=r[10],f=r[11],y=r[12],_=r[13],x=r[14],b=r[15];if(s[0].setComponents(c-o,d-u,f-g,b-y).normalize(),s[1].setComponents(c+o,d+u,f+g,b+y).normalize(),s[2].setComponents(c+a,d+h,f+v,b+_).normalize(),s[3].setComponents(c-a,d-h,f-v,b-_).normalize(),n)s[4].setComponents(l,p,m,x).normalize(),s[5].setComponents(c-l,d-p,f-m,b-x).normalize();else if(s[4].setComponents(c-l,d-p,f-m,b-x).normalize(),e===Un)s[5].setComponents(c+l,d+p,f+m,b+x).normalize();else if(e===_o)s[5].setComponents(l,p,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(t){bi.center.set(0,0,0);const e=Sd.distanceTo(t.center);return bi.radius=.7071067811865476+e,bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Hr.x=s.normal.x>0?t.max.x:t.min.x,Hr.y=s.normal.y>0?t.max.y:t.min.y,Hr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Hr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class bd extends Vi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const bo=new I,wo=new I,Fl=new se,Ws=new Bc,Gr=new ki,ha=new I,zl=new I;class wd extends me{constructor(t=new ce,e=new bd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)bo.fromBufferAttribute(e,s-1),wo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=bo.distanceTo(wo);t.setAttribute("lineDistance",new Ht(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(s),Gr.radius+=r,t.ray.intersectsSphere(Gr)===!1)return;Fl.copy(s).invert(),Ws.copy(t.ray).applyMatrix4(Fl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=c){const f=u.getX(v),y=u.getX(v+1),_=Wr(this,t,Ws,l,f,y,v);_&&e.push(_)}if(this.isLineLoop){const v=u.getX(g-1),m=u.getX(d),f=Wr(this,t,Ws,l,v,m,g-1);f&&e.push(f)}}else{const d=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=c){const f=Wr(this,t,Ws,l,v,v+1,v);f&&e.push(f)}if(this.isLineLoop){const v=Wr(this,t,Ws,l,g-1,d,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Wr(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(bo.fromBufferAttribute(a,s),wo.fromBufferAttribute(a,r),e.distanceSqToSegment(bo,wo,ha,zl)>n)return;ha.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ha);if(!(c<t.near||c>t.far))return{distance:c,point:zl.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}class Vc extends Vi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ol=new se,gc=new Bc,Xr=new ki,qr=new I;class Hi extends me{constructor(t=new ce,e=new Vc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(s),Xr.radius+=r,t.ray.intersectsSphere(Xr)===!1)return;Ol.copy(s).invert(),gc.copy(t.ray).applyMatrix4(Ol);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const p=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=p,v=d;g<v;g++){const m=c.getX(g);qr.fromBufferAttribute(h,m),Bl(qr,m,l,s,t,e,this)}}else{const p=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=p,v=d;g<v;g++)qr.fromBufferAttribute(h,g),Bl(qr,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Bl(i,t,e,n,s,r,o){const a=gc.distanceSqToPoint(i);if(a<e){const l=new I;gc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class nh extends Ve{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Hc extends Ve{constructor(t,e,n=Fi,s,r,o,a=on,l=on,c,u=cr,h=1){if(u!==cr&&u!==lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:t,height:e,depth:h};super(p,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Oc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ih extends Ve{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class pi extends ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new I,u=new pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,p=3;h<=e;h++,p+=3){const d=n+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[p]/t+1)/2,u.y=(o[p+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ht(o,3)),this.setAttribute("normal",new Ht(a,3)),this.setAttribute("uv",new Ht(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class jn extends ce{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],p=[],d=[];let g=0;const v=[],m=n/2;let f=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Ht(h,3)),this.setAttribute("normal",new Ht(p,3)),this.setAttribute("uv",new Ht(d,2));function y(){const x=new I,b=new I;let w=0;const T=(e-t)/n;for(let R=0;R<=r;R++){const M=[],S=R/r,C=S*(e-t)+t;for(let U=0;U<=s;U++){const F=U/s,N=F*l+a,O=Math.sin(N),G=Math.cos(N);b.x=C*O,b.y=-S*n+m,b.z=C*G,h.push(b.x,b.y,b.z),x.set(O,T,G).normalize(),p.push(x.x,x.y,x.z),d.push(F,1-S),M.push(g++)}v.push(M)}for(let R=0;R<s;R++)for(let M=0;M<r;M++){const S=v[M][R],C=v[M+1][R],U=v[M+1][R+1],F=v[M][R+1];(t>0||M!==0)&&(u.push(S,C,F),w+=3),(e>0||M!==r-1)&&(u.push(C,U,F),w+=3)}c.addGroup(f,w,0),f+=w}function _(x){const b=g,w=new pt,T=new I;let R=0;const M=x===!0?t:e,S=x===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,m*S,0),p.push(0,S,0),d.push(.5,.5),g++;const C=g;for(let U=0;U<=s;U++){const N=U/s*l+a,O=Math.cos(N),G=Math.sin(N);T.x=M*G,T.y=m*S,T.z=M*O,h.push(T.x,T.y,T.z),p.push(0,S,0),w.x=O*.5+.5,w.y=G*.5*S+.5,d.push(w.x,w.y),g++}for(let U=0;U<s;U++){const F=b+U,N=C+U;x===!0?u.push(N,N+1,F):u.push(N+1,N,F),R+=3}c.addGroup(f,R,x===!0?1:2),f+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Gc extends ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Ht(r,3)),this.setAttribute("normal",new Ht(r.slice(),3)),this.setAttribute("uv",new Ht(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const _=new I,x=new I,b=new I;for(let w=0;w<e.length;w+=3)d(e[w+0],_),d(e[w+1],x),d(e[w+2],b),l(_,x,b,y)}function l(y,_,x,b){const w=b+1,T=[];for(let R=0;R<=w;R++){T[R]=[];const M=y.clone().lerp(x,R/w),S=_.clone().lerp(x,R/w),C=w-R;for(let U=0;U<=C;U++)U===0&&R===w?T[R][U]=M:T[R][U]=M.clone().lerp(S,U/C)}for(let R=0;R<w;R++)for(let M=0;M<2*(w-R)-1;M++){const S=Math.floor(M/2);M%2===0?(p(T[R][S+1]),p(T[R+1][S]),p(T[R][S])):(p(T[R][S+1]),p(T[R+1][S+1]),p(T[R+1][S]))}}function c(y){const _=new I;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(y),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function u(){const y=new I;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];const x=m(y)/2/Math.PI+.5,b=f(y)/Math.PI+.5;o.push(x,1-b)}g(),h()}function h(){for(let y=0;y<o.length;y+=6){const _=o[y+0],x=o[y+2],b=o[y+4],w=Math.max(_,x,b),T=Math.min(_,x,b);w>.9&&T<.1&&(_<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function d(y,_){const x=y*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function g(){const y=new I,_=new I,x=new I,b=new I,w=new pt,T=new pt,R=new pt;for(let M=0,S=0;M<r.length;M+=9,S+=6){y.set(r[M+0],r[M+1],r[M+2]),_.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),w.set(o[S+0],o[S+1]),T.set(o[S+2],o[S+3]),R.set(o[S+4],o[S+5]),b.copy(y).add(_).add(x).divideScalar(3);const C=m(b);v(w,S+0,y,C),v(T,S+2,_,C),v(R,S+4,x,C)}}function v(y,_,x,b){b<0&&y.x===1&&(o[_]=y.x-1),x.x===0&&x.z===0&&(o[_]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gc(t.vertices,t.indices,t.radius,t.details)}}class zn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const u=n[s],p=n[s+1]-u,d=(o-u)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new pt:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new I,s=[],r=[],o=[],a=new I,l=new se;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ne(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ne(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Wc extends zn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new pt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*u-d*h+this.aX,c=p*h+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ed extends Wc{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Xc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let p=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;p*=u,d*=u,s(o,a,p,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Yr=new I,fa=new Xc,da=new Xc,pa=new Xc;class qc extends zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Yr.subVectors(s[0],s[1]).add(s[0]),c=Yr);const h=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Yr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Yr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(u),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),fa.initNonuniformCatmullRom(c.x,h.x,p.x,u.x,g,v,m),da.initNonuniformCatmullRom(c.y,h.y,p.y,u.y,g,v,m),pa.initNonuniformCatmullRom(c.z,h.z,p.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(fa.initCatmullRom(c.x,h.x,p.x,u.x,this.tension),da.initCatmullRom(c.y,h.y,p.y,u.y,this.tension),pa.initCatmullRom(c.z,h.z,p.z,u.z,this.tension));return n.set(fa.calc(l),da.calc(l),pa.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function kl(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Td(i,t){const e=1-i;return e*e*t}function Ad(i,t){return 2*(1-i)*i*t}function Rd(i,t){return i*i*t}function tr(i,t,e,n){return Td(i,t)+Ad(i,e)+Rd(i,n)}function Cd(i,t){const e=1-i;return e*e*e*t}function Pd(i,t){const e=1-i;return 3*e*e*i*t}function Ld(i,t){return 3*(1-i)*i*i*t}function Dd(i,t){return i*i*i*t}function er(i,t,e,n,s){return Cd(i,t)+Pd(i,e)+Ld(i,n)+Dd(i,s)}class sh extends zn{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(er(t,s.x,r.x,o.x,a.x),er(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class vc extends zn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(er(t,s.x,r.x,o.x,a.x),er(t,s.y,r.y,o.y,a.y),er(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class rh extends zn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Id extends zn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class oh extends zn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(tr(t,s.x,r.x,o.x),tr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ud extends zn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(tr(t,s.x,r.x,o.x),tr(t,s.y,r.y,o.y),tr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ah extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(kl(a,l.x,c.x,u.x,h.x),kl(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new pt().fromArray(s))}return this}}var xc=Object.freeze({__proto__:null,ArcCurve:Ed,CatmullRomCurve3:qc,CubicBezierCurve:sh,CubicBezierCurve3:vc,EllipseCurve:Wc,LineCurve:rh,LineCurve3:Id,QuadraticBezierCurve:oh,QuadraticBezierCurve3:Ud,SplineCurve:ah});class Nd extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new xc[s.type]().fromJSON(s))}return this}}class Eo extends Nd{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new rh(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new oh(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new sh(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new ah(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new Wc(t,e,n,s,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ts extends Eo{constructor(t){super(t),this.uuid=Oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Eo().fromJSON(s))}return this}}function Fd(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=ch(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Vd(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let p=e;p<s;p+=e){const d=i[p],g=i[p+1];d<a&&(a=d),g<l&&(l=g),d>u&&(u=d),g>h&&(h=g)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return hr(r,o,e,a,l,c,0),o}function ch(i,t,e,n,s){let r;if(s===Kd(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Vl(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Vl(o/n|0,i[o],i[o+1],r);return r&&As(r,r.next)&&(dr(r),r=r.next),r}function zi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(As(e,e.next)||Se(e.prev,e,e.next)===0)){if(dr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function hr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&qd(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Od(i,n,s,r):zd(i)){t.push(l.i,i.i,c.i),dr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Bd(zi(i),t),hr(i,t,e,n,s,r,2)):o===2&&kd(i,t,e,n,s,r):hr(zi(i),t,e,n,s,r,1);break}}}function zd(i){const t=i.prev,e=i,n=i.next;if(Se(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),p=Math.max(s,r,o),d=Math.max(a,l,c);let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=p&&g.y>=h&&g.y<=d&&Zs(s,a,r,l,o,c,g.x,g.y)&&Se(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Od(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Se(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,p=o.y,d=Math.min(a,l,c),g=Math.min(u,h,p),v=Math.max(a,l,c),m=Math.max(u,h,p),f=_c(d,g,t,e,n),y=_c(v,m,t,e,n);let _=i.prevZ,x=i.nextZ;for(;_&&_.z>=f&&x&&x.z<=y;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Zs(a,u,l,h,c,p,_.x,_.y)&&Se(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Zs(a,u,l,h,c,p,x.x,x.y)&&Se(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=f;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Zs(a,u,l,h,c,p,_.x,_.y)&&Se(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Zs(a,u,l,h,c,p,x.x,x.y)&&Se(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Bd(i,t){let e=i;do{const n=e.prev,s=e.next.next;!As(n,s)&&uh(n,e,e.next,s)&&fr(n,s)&&fr(s,n)&&(t.push(n.i,e.i,s.i),dr(e),dr(e.next),e=i=s),e=e.next}while(e!==i);return zi(e)}function kd(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$d(o,a)){let l=hh(o,a);o=zi(o,o.next),l=zi(l,l.next),hr(o,t,e,n,s,r,0),hr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Vd(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=ch(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(jd(c))}s.sort(Hd);for(let r=0;r<s.length;r++)e=Gd(s[r],e);return e}function Hd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Gd(i,t){const e=Wd(i,t);if(!e)return t;const n=hh(e,i);return zi(n,n.next),zi(e,e.next)}function Wd(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(As(i,e))return e;do{if(As(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&lh(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const h=Math.abs(s-e.y)/(n-e.x);fr(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&Xd(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function Xd(i,t){return Se(i.prev,i,t.prev)<0&&Se(t.next,i,i.next)<0}function qd(i,t,e,n){let s=i;do s.z===0&&(s.z=_c(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Yd(s)}function Yd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function _c(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function jd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function lh(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Zs(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&lh(i,t,e,n,s,r,o,a)}function $d(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Zd(i,t)&&(fr(i,t)&&fr(t,i)&&Jd(i,t)&&(Se(i.prev,i,t.prev)||Se(i,t.prev,t))||As(i,t)&&Se(i.prev,i,i.next)>0&&Se(t.prev,t,t.next)>0)}function Se(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function As(i,t){return i.x===t.x&&i.y===t.y}function uh(i,t,e,n){const s=$r(Se(i,t,e)),r=$r(Se(i,t,n)),o=$r(Se(e,n,i)),a=$r(Se(e,n,t));return!!(s!==r&&o!==a||s===0&&jr(i,e,t)||r===0&&jr(i,n,t)||o===0&&jr(e,i,n)||a===0&&jr(e,t,n))}function jr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function $r(i){return i>0?1:i<0?-1:0}function Zd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&uh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function fr(i,t){return Se(i.prev,i,i.next)<0?Se(i,t,i.next)>=0&&Se(i,i.prev,t)>=0:Se(i,t,i.prev)<0||Se(i,i.next,t)<0}function Jd(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function hh(i,t){const e=yc(i.i,i.x,i.y),n=yc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Vl(i,t,e,n){const s=yc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function dr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Kd(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Qd{static triangulate(t,e,n=2){return Fd(t,e,n)}}class $n{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return $n.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Hl(t),Gl(n,t);let o=t.length;e.forEach(Hl);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Gl(n,e[l]);const a=Qd.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Hl(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Gl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class vr extends ce{constructor(t=new Ts([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new Ht(s,3)),this.setAttribute("uv",new Ht(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:tp;let _,x=!1,b,w,T,R;f&&(_=f.getSpacedPoints(u),x=!0,p=!1,b=f.computeFrenetFrames(u,!1),w=new I,T=new I,R=new I),p||(m=0,d=0,g=0,v=0);const M=a.extractPoints(c);let S=M.shape;const C=M.holes;if(!$n.isClockWise(S)){S=S.reverse();for(let rt=0,Q=C.length;rt<Q;rt++){const tt=C[rt];$n.isClockWise(tt)&&(C[rt]=tt.reverse())}}function F(rt){const tt=10000000000000001e-36;let ot=rt[0];for(let xt=1;xt<=rt.length;xt++){const ft=xt%rt.length,yt=rt[ft],$t=yt.x-ot.x,jt=yt.y-ot.y,P=$t*$t+jt*jt,E=Math.max(Math.abs(yt.x),Math.abs(yt.y),Math.abs(ot.x),Math.abs(ot.y)),j=tt*E*E;if(P<=j){rt.splice(ft,1),xt--;continue}ot=yt}}F(S),C.forEach(F);const N=C.length,O=S;for(let rt=0;rt<N;rt++){const Q=C[rt];S=S.concat(Q)}function G(rt,Q,tt){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(Q,tt)}const Z=S.length;function V(rt,Q,tt){let ot,xt,ft;const yt=rt.x-Q.x,$t=rt.y-Q.y,jt=tt.x-rt.x,P=tt.y-rt.y,E=yt*yt+$t*$t,j=yt*P-$t*jt;if(Math.abs(j)>Number.EPSILON){const nt=Math.sqrt(E),dt=Math.sqrt(jt*jt+P*P),at=Q.x-$t/nt,Ot=Q.y+yt/nt,Mt=tt.x-P/dt,Nt=tt.y+jt/dt,Ft=((Mt-at)*P-(Nt-Ot)*jt)/(yt*P-$t*jt);ot=at+yt*Ft-rt.x,xt=Ot+$t*Ft-rt.y;const mt=ot*ot+xt*xt;if(mt<=2)return new pt(ot,xt);ft=Math.sqrt(mt/2)}else{let nt=!1;yt>Number.EPSILON?jt>Number.EPSILON&&(nt=!0):yt<-Number.EPSILON?jt<-Number.EPSILON&&(nt=!0):Math.sign($t)===Math.sign(P)&&(nt=!0),nt?(ot=-$t,xt=yt,ft=Math.sqrt(E)):(ot=yt,xt=$t,ft=Math.sqrt(E/2))}return new pt(ot/ft,xt/ft)}const Y=[];for(let rt=0,Q=O.length,tt=Q-1,ot=rt+1;rt<Q;rt++,tt++,ot++)tt===Q&&(tt=0),ot===Q&&(ot=0),Y[rt]=V(O[rt],O[tt],O[ot]);const W=[];let L,z=Y.concat();for(let rt=0,Q=N;rt<Q;rt++){const tt=C[rt];L=[];for(let ot=0,xt=tt.length,ft=xt-1,yt=ot+1;ot<xt;ot++,ft++,yt++)ft===xt&&(ft=0),yt===xt&&(yt=0),L[ot]=V(tt[ot],tt[ft],tt[yt]);W.push(L),z=z.concat(L)}let $;if(m===0)$=$n.triangulateShape(O,C);else{const rt=[],Q=[];for(let tt=0;tt<m;tt++){const ot=tt/m,xt=d*Math.cos(ot*Math.PI/2),ft=g*Math.sin(ot*Math.PI/2)+v;for(let yt=0,$t=O.length;yt<$t;yt++){const jt=G(O[yt],Y[yt],ft);ut(jt.x,jt.y,-xt),ot===0&&rt.push(jt)}for(let yt=0,$t=N;yt<$t;yt++){const jt=C[yt];L=W[yt];const P=[];for(let E=0,j=jt.length;E<j;E++){const nt=G(jt[E],L[E],ft);ut(nt.x,nt.y,-xt),ot===0&&P.push(nt)}ot===0&&Q.push(P)}}$=$n.triangulateShape(rt,Q)}const it=$.length,et=g+v;for(let rt=0;rt<Z;rt++){const Q=p?G(S[rt],z[rt],et):S[rt];x?(T.copy(b.normals[0]).multiplyScalar(Q.x),w.copy(b.binormals[0]).multiplyScalar(Q.y),R.copy(_[0]).add(T).add(w),ut(R.x,R.y,R.z)):ut(Q.x,Q.y,0)}for(let rt=1;rt<=u;rt++)for(let Q=0;Q<Z;Q++){const tt=p?G(S[Q],z[Q],et):S[Q];x?(T.copy(b.normals[rt]).multiplyScalar(tt.x),w.copy(b.binormals[rt]).multiplyScalar(tt.y),R.copy(_[rt]).add(T).add(w),ut(R.x,R.y,R.z)):ut(tt.x,tt.y,h/u*rt)}for(let rt=m-1;rt>=0;rt--){const Q=rt/m,tt=d*Math.cos(Q*Math.PI/2),ot=g*Math.sin(Q*Math.PI/2)+v;for(let xt=0,ft=O.length;xt<ft;xt++){const yt=G(O[xt],Y[xt],ot);ut(yt.x,yt.y,h+tt)}for(let xt=0,ft=C.length;xt<ft;xt++){const yt=C[xt];L=W[xt];for(let $t=0,jt=yt.length;$t<jt;$t++){const P=G(yt[$t],L[$t],ot);x?ut(P.x,P.y+_[u-1].y,_[u-1].x+tt):ut(P.x,P.y,h+tt)}}}B(),H();function B(){const rt=s.length/3;if(p){let Q=0,tt=Z*Q;for(let ot=0;ot<it;ot++){const xt=$[ot];ct(xt[2]+tt,xt[1]+tt,xt[0]+tt)}Q=u+m*2,tt=Z*Q;for(let ot=0;ot<it;ot++){const xt=$[ot];ct(xt[0]+tt,xt[1]+tt,xt[2]+tt)}}else{for(let Q=0;Q<it;Q++){const tt=$[Q];ct(tt[2],tt[1],tt[0])}for(let Q=0;Q<it;Q++){const tt=$[Q];ct(tt[0]+Z*u,tt[1]+Z*u,tt[2]+Z*u)}}n.addGroup(rt,s.length/3-rt,0)}function H(){const rt=s.length/3;let Q=0;st(O,Q),Q+=O.length;for(let tt=0,ot=C.length;tt<ot;tt++){const xt=C[tt];st(xt,Q),Q+=xt.length}n.addGroup(rt,s.length/3-rt,1)}function st(rt,Q){let tt=rt.length;for(;--tt>=0;){const ot=tt;let xt=tt-1;xt<0&&(xt=rt.length-1);for(let ft=0,yt=u+m*2;ft<yt;ft++){const $t=Z*ft,jt=Z*(ft+1),P=Q+ot+$t,E=Q+xt+$t,j=Q+xt+jt,nt=Q+ot+jt;Pt(P,E,j,nt)}}}function ut(rt,Q,tt){l.push(rt),l.push(Q),l.push(tt)}function ct(rt,Q,tt){Ct(rt),Ct(Q),Ct(tt);const ot=s.length/3,xt=y.generateTopUV(n,s,ot-3,ot-2,ot-1);D(xt[0]),D(xt[1]),D(xt[2])}function Pt(rt,Q,tt,ot){Ct(rt),Ct(Q),Ct(ot),Ct(Q),Ct(tt),Ct(ot);const xt=s.length/3,ft=y.generateSideWallUV(n,s,xt-6,xt-3,xt-2,xt-1);D(ft[0]),D(ft[1]),D(ft[3]),D(ft[1]),D(ft[2]),D(ft[3])}function Ct(rt){s.push(l[rt*3+0]),s.push(l[rt*3+1]),s.push(l[rt*3+2])}function D(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ep(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new xc[s.type]().fromJSON(s)),new vr(n,t.options)}}const tp={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new pt(r,o),new pt(a,l),new pt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],p=t[s*3],d=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new pt(o,1-l),new pt(c,1-h),new pt(p,1-g),new pt(v,1-f)]:[new pt(a,1-l),new pt(u,1-h),new pt(d,1-g),new pt(m,1-f)]}};function ep(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Yc extends Gc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Yc(t.radius,t.detail)}}class Rs extends ce{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ne(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/e,h=new I,p=new pt,d=new I,g=new I,v=new I;let m=0,f=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,d.x=f*1,d.y=-m,d.z=f*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,d.x=f*1,d.y=-m,d.z=f*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let y=0;y<=e;y++){const _=n+y*u*s,x=Math.sin(_),b=Math.cos(_);for(let w=0;w<=t.length-1;w++){h.x=t[w].x*x,h.y=t[w].y,h.z=t[w].x*b,o.push(h.x,h.y,h.z),p.x=y/e,p.y=w/(t.length-1),a.push(p.x,p.y);const T=l[3*w+0]*x,R=l[3*w+1],M=l[3*w+0]*b;c.push(T,R,M)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){const x=_+y*t.length,b=x,w=x+t.length,T=x+t.length+1,R=x+1;r.push(b,w,R),r.push(T,R,w)}this.setIndex(r),this.setAttribute("position",new Ht(o,3)),this.setAttribute("uv",new Ht(a,2)),this.setAttribute("normal",new Ht(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rs(t.points,t.segments,t.phiStart,t.phiLength)}}class xn extends ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,p=e/l,d=[],g=[],v=[],m=[];for(let f=0;f<u;f++){const y=f*p-o;for(let _=0;_<c;_++){const x=_*h-r;g.push(x,-y,0),v.push(0,0,1),m.push(_/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<a;y++){const _=y+c*f,x=y+c*(f+1),b=y+1+c*(f+1),w=y+1+c*f;d.push(_,x,w),d.push(x,b,w)}this.setIndex(d),this.setAttribute("position",new Ht(g,3)),this.setAttribute("normal",new Ht(v,3)),this.setAttribute("uv",new Ht(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Tn extends ce{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],u=[];let h=t;const p=(e-t)/s,d=new I,g=new pt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const f=r+m/n*o;d.x=h*Math.cos(f),d.y=h*Math.sin(f),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,u.push(g.x,g.y)}h+=p}for(let v=0;v<s;v++){const m=v*(n+1);for(let f=0;f<n;f++){const y=f+m,_=y,x=y+n+1,b=y+n+2,w=y+1;a.push(_,x,w),a.push(x,b,w)}}this.setIndex(a),this.setAttribute("position",new Ht(l,3)),this.setAttribute("normal",new Ht(c,3)),this.setAttribute("uv",new Ht(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tn(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class jc extends ce{constructor(t=new Ts([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ht(s,3)),this.setAttribute("normal",new Ht(r,3)),this.setAttribute("uv",new Ht(o,2));function c(u){const h=s.length/3,p=u.extractPoints(e);let d=p.shape;const g=p.holes;$n.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,f=g.length;m<f;m++){const y=g[m];$n.isClockWise(y)===!0&&(g[m]=y.reverse())}const v=$n.triangulateShape(d,g);for(let m=0,f=g.length;m<f;m++){const y=g[m];d=d.concat(y)}for(let m=0,f=d.length;m<f;m++){const y=d[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,f=v.length;m<f;m++){const y=v[m],_=y[0]+h,x=y[1]+h,b=y[2]+h;n.push(_,x,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return np(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new jc(n,t.curveSegments)}}function np(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class xr extends ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new I,p=new I,d=[],g=[],v=[],m=[];for(let f=0;f<=n;f++){const y=[],_=f/n;let x=0;f===0&&o===0?x=.5/e:f===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){const w=b/e;h.x=-t*Math.cos(s+w*r)*Math.sin(o+_*a),h.y=t*Math.cos(o+_*a),h.z=t*Math.sin(s+w*r)*Math.sin(o+_*a),g.push(h.x,h.y,h.z),p.copy(h).normalize(),v.push(p.x,p.y,p.z),m.push(w+x,1-_),y.push(c++)}u.push(y)}for(let f=0;f<n;f++)for(let y=0;y<e;y++){const _=u[f][y+1],x=u[f][y],b=u[f+1][y],w=u[f+1][y+1];(f!==0||o>0)&&d.push(_,x,w),(f!==n-1||l<Math.PI)&&d.push(x,b,w)}this.setIndex(d),this.setAttribute("position",new Ht(g,3)),this.setAttribute("normal",new Ht(v,3)),this.setAttribute("uv",new Ht(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Do extends ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],u=new I,h=new I,p=new I;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const v=g/s*r,m=d/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(v),h.y=(t+e*Math.cos(m))*Math.sin(v),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),p.subVectors(h,u).normalize(),l.push(p.x,p.y,p.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const v=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,f=(s+1)*(d-1)+g,y=(s+1)*d+g;o.push(v,m,y),o.push(m,f,y)}this.setIndex(o),this.setAttribute("position",new Ht(a,3)),this.setAttribute("normal",new Ht(l,3)),this.setAttribute("uv",new Ht(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Do(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Be extends Vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wu,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class fh extends Vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ip extends Vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Cs extends me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class $c extends Cs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ma=new se,Wl=new I,Xl=new I;class Zc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kc,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Wl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wl),Xl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xl),e.updateMatrixWorld(),ma.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ma,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ma)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class sp extends Zc{constructor(){super(new Ye(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=bs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class rp extends Cs{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new sp}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const ql=new se,Xs=new I,ga=new I;class op extends Zc{constructor(){super(new Ye(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pt(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Xs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Xs),ga.copy(n.position),ga.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ga),n.updateMatrixWorld(),s.makeTranslation(-Xs.x,-Xs.y,-Xs.z),ql.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ql,n.coordinateSystem,n.reversedDepth)}}class rn extends Cs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new op}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Jc extends th{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class ap extends Zc{constructor(){super(new Jc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class dh extends Cs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.shadow=new ap}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Kc extends ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class cp extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Yl(i,t,e,n){const s=lp(n);switch(e){case ku:return i*t;case Ic:return i*t/s.components*s.byteLength;case Uc:return i*t/s.components*s.byteLength;case Hu:return i*t*2/s.components*s.byteLength;case Nc:return i*t*2/s.components*s.byteLength;case Vu:return i*t*3/s.components*s.byteLength;case gn:return i*t*4/s.components*s.byteLength;case Fc:return i*t*4/s.components*s.byteLength;case ao:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case lo:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ga:case Xa:return Math.max(i,16)*Math.max(t,8)/4;case Ha:case Wa:return Math.max(i,8)*Math.max(t,8)/2;case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case tc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ec:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case nc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case oc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ac:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case cc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case lc:case uc:case hc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case fc:case dc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case pc:case mc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function lp(i){switch(i){case Fn:case Fu:return{byteLength:1,components:1};case or:case zu:case gi:return{byteLength:2,components:1};case Lc:case Dc:return{byteLength:2,components:4};case Fi:case Pc:case En:return{byteLength:4,components:1};case Ou:case Bu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cc);function ph(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function up(i){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,h=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<h.length;d++){const g=h[p],v=h[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,h[p]=v)}h.length=p+1;for(let d=0,g=h.length;d<g;d++){const v=h[d];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var hp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,dp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,xp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_p=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,yp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,wp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ep=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Up=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Np=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Fp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Op=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Wp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,qp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,jp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$p=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,i0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,s0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,l0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,u0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,h0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,f0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,y0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,M0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,A0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,C0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,I0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,U0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,k0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,j0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,$0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Z0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,K0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,im=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,sm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,rm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,lm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const um=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,vm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,xm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,_m=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Em=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Am=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Cm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Lm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Dm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Im=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Um=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Nm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Om=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Bm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,km=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Hm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Gm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ee={alphahash_fragment:hp,alphahash_pars_fragment:fp,alphamap_fragment:dp,alphamap_pars_fragment:pp,alphatest_fragment:mp,alphatest_pars_fragment:gp,aomap_fragment:vp,aomap_pars_fragment:xp,batching_pars_vertex:_p,batching_vertex:yp,begin_vertex:Mp,beginnormal_vertex:Sp,bsdfs:bp,iridescence_fragment:wp,bumpmap_pars_fragment:Ep,clipping_planes_fragment:Tp,clipping_planes_pars_fragment:Ap,clipping_planes_pars_vertex:Rp,clipping_planes_vertex:Cp,color_fragment:Pp,color_pars_fragment:Lp,color_pars_vertex:Dp,color_vertex:Ip,common:Up,cube_uv_reflection_fragment:Np,defaultnormal_vertex:Fp,displacementmap_pars_vertex:zp,displacementmap_vertex:Op,emissivemap_fragment:Bp,emissivemap_pars_fragment:kp,colorspace_fragment:Vp,colorspace_pars_fragment:Hp,envmap_fragment:Gp,envmap_common_pars_fragment:Wp,envmap_pars_fragment:Xp,envmap_pars_vertex:qp,envmap_physical_pars_fragment:i0,envmap_vertex:Yp,fog_vertex:jp,fog_pars_vertex:$p,fog_fragment:Zp,fog_pars_fragment:Jp,gradientmap_pars_fragment:Kp,lightmap_pars_fragment:Qp,lights_lambert_fragment:t0,lights_lambert_pars_fragment:e0,lights_pars_begin:n0,lights_toon_fragment:s0,lights_toon_pars_fragment:r0,lights_phong_fragment:o0,lights_phong_pars_fragment:a0,lights_physical_fragment:c0,lights_physical_pars_fragment:l0,lights_fragment_begin:u0,lights_fragment_maps:h0,lights_fragment_end:f0,logdepthbuf_fragment:d0,logdepthbuf_pars_fragment:p0,logdepthbuf_pars_vertex:m0,logdepthbuf_vertex:g0,map_fragment:v0,map_pars_fragment:x0,map_particle_fragment:_0,map_particle_pars_fragment:y0,metalnessmap_fragment:M0,metalnessmap_pars_fragment:S0,morphinstance_vertex:b0,morphcolor_vertex:w0,morphnormal_vertex:E0,morphtarget_pars_vertex:T0,morphtarget_vertex:A0,normal_fragment_begin:R0,normal_fragment_maps:C0,normal_pars_fragment:P0,normal_pars_vertex:L0,normal_vertex:D0,normalmap_pars_fragment:I0,clearcoat_normal_fragment_begin:U0,clearcoat_normal_fragment_maps:N0,clearcoat_pars_fragment:F0,iridescence_pars_fragment:z0,opaque_fragment:O0,packing:B0,premultiplied_alpha_fragment:k0,project_vertex:V0,dithering_fragment:H0,dithering_pars_fragment:G0,roughnessmap_fragment:W0,roughnessmap_pars_fragment:X0,shadowmap_pars_fragment:q0,shadowmap_pars_vertex:Y0,shadowmap_vertex:j0,shadowmask_pars_fragment:$0,skinbase_vertex:Z0,skinning_pars_vertex:J0,skinning_vertex:K0,skinnormal_vertex:Q0,specularmap_fragment:tm,specularmap_pars_fragment:em,tonemapping_fragment:nm,tonemapping_pars_fragment:im,transmission_fragment:sm,transmission_pars_fragment:rm,uv_pars_fragment:om,uv_pars_vertex:am,uv_vertex:cm,worldpos_vertex:lm,background_vert:um,background_frag:hm,backgroundCube_vert:fm,backgroundCube_frag:dm,cube_vert:pm,cube_frag:mm,depth_vert:gm,depth_frag:vm,distanceRGBA_vert:xm,distanceRGBA_frag:_m,equirect_vert:ym,equirect_frag:Mm,linedashed_vert:Sm,linedashed_frag:bm,meshbasic_vert:wm,meshbasic_frag:Em,meshlambert_vert:Tm,meshlambert_frag:Am,meshmatcap_vert:Rm,meshmatcap_frag:Cm,meshnormal_vert:Pm,meshnormal_frag:Lm,meshphong_vert:Dm,meshphong_frag:Im,meshphysical_vert:Um,meshphysical_frag:Nm,meshtoon_vert:Fm,meshtoon_frag:zm,points_vert:Om,points_frag:Bm,shadow_vert:km,shadow_frag:Vm,sprite_vert:Hm,sprite_frag:Gm},Et={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},In={basic:{uniforms:qe([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:qe([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new qt(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:qe([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:qe([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:qe([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new qt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:qe([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:qe([Et.points,Et.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:qe([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:qe([Et.common,Et.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:qe([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:qe([Et.sprite,Et.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:qe([Et.common,Et.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:qe([Et.lights,Et.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};In.physical={uniforms:qe([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};const Zr={r:0,b:0,g:0},wi=new vn,Wm=new se;function Xm(i,t,e,n,s,r,o){const a=new qt(0);let l=r===!0?0:1,c,u,h=null,p=0,d=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?e:t).get(x)),x}function v(_){let x=!1;const b=g(_);b===null?f(a,l):b&&b.isColor&&(f(b,1),x=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,x){const b=g(x);b&&(b.isCubeTexture||b.mapping===Po)?(u===void 0&&(u=new It(new Ce(1,1,1),new ue({name:"BackgroundCubeMaterial",uniforms:ws(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Pe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),wi.copy(x.backgroundRotation),wi.x*=-1,wi.y*=-1,wi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Wm.makeRotationFromEuler(wi)),u.material.toneMapped=oe.getTransfer(b.colorSpace)!==fe,(h!==b||p!==b.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=b,p=b.version,d=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new It(new xn(2,2),new ue({name:"BackgroundMaterial",uniforms:ws(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=oe.getTransfer(b.colorSpace)!==fe,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||p!==b.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,p=b.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function f(_,x){_.getRGB(Zr,Ku(i)),n.buffers.color.setClear(Zr.r,Zr.g,Zr.b,x,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),l=x,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,f(a,l)},render:v,addToRenderList:m,dispose:y}}function qm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let r=s,o=!1;function a(S,C,U,F,N){let O=!1;const G=h(F,U,C);r!==G&&(r=G,c(r.object)),O=d(S,F,U,N),O&&g(S,F,U,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,x(S,C,U,F),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,C,U){const F=U.wireframe===!0;let N=n[S.id];N===void 0&&(N={},n[S.id]=N);let O=N[C.id];O===void 0&&(O={},N[C.id]=O);let G=O[F];return G===void 0&&(G=p(l()),O[F]=G),G}function p(S){const C=[],U=[],F=[];for(let N=0;N<e;N++)C[N]=0,U[N]=0,F[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:F,object:S,attributes:{},index:null}}function d(S,C,U,F){const N=r.attributes,O=C.attributes;let G=0;const Z=U.getAttributes();for(const V in Z)if(Z[V].location>=0){const W=N[V];let L=O[V];if(L===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(L=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(L=S.instanceColor)),W===void 0||W.attribute!==L||L&&W.data!==L.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function g(S,C,U,F){const N={},O=C.attributes;let G=0;const Z=U.getAttributes();for(const V in Z)if(Z[V].location>=0){let W=O[V];W===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(W=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(W=S.instanceColor));const L={};L.attribute=W,W&&W.data&&(L.data=W.data),N[V]=L,G++}r.attributes=N,r.attributesNum=G,r.index=F}function v(){const S=r.newAttributes;for(let C=0,U=S.length;C<U;C++)S[C]=0}function m(S){f(S,0)}function f(S,C){const U=r.newAttributes,F=r.enabledAttributes,N=r.attributeDivisors;U[S]=1,F[S]===0&&(i.enableVertexAttribArray(S),F[S]=1),N[S]!==C&&(i.vertexAttribDivisor(S,C),N[S]=C)}function y(){const S=r.newAttributes,C=r.enabledAttributes;for(let U=0,F=C.length;U<F;U++)C[U]!==S[U]&&(i.disableVertexAttribArray(U),C[U]=0)}function _(S,C,U,F,N,O,G){G===!0?i.vertexAttribIPointer(S,C,U,N,O):i.vertexAttribPointer(S,C,U,F,N,O)}function x(S,C,U,F){v();const N=F.attributes,O=U.getAttributes(),G=C.defaultAttributeValues;for(const Z in O){const V=O[Z];if(V.location>=0){let Y=N[Z];if(Y===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(Y=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(Y=S.instanceColor)),Y!==void 0){const W=Y.normalized,L=Y.itemSize,z=t.get(Y);if(z===void 0)continue;const $=z.buffer,it=z.type,et=z.bytesPerElement,B=it===i.INT||it===i.UNSIGNED_INT||Y.gpuType===Pc;if(Y.isInterleavedBufferAttribute){const H=Y.data,st=H.stride,ut=Y.offset;if(H.isInstancedInterleavedBuffer){for(let ct=0;ct<V.locationSize;ct++)f(V.location+ct,H.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ct=0;ct<V.locationSize;ct++)m(V.location+ct);i.bindBuffer(i.ARRAY_BUFFER,$);for(let ct=0;ct<V.locationSize;ct++)_(V.location+ct,L/V.locationSize,it,W,st*et,(ut+L/V.locationSize*ct)*et,B)}else{if(Y.isInstancedBufferAttribute){for(let H=0;H<V.locationSize;H++)f(V.location+H,Y.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let H=0;H<V.locationSize;H++)m(V.location+H);i.bindBuffer(i.ARRAY_BUFFER,$);for(let H=0;H<V.locationSize;H++)_(V.location+H,L/V.locationSize,it,W,L*et,L/V.locationSize*H*et,B)}}else if(G!==void 0){const W=G[Z];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(V.location,W);break;case 3:i.vertexAttrib3fv(V.location,W);break;case 4:i.vertexAttrib4fv(V.location,W);break;default:i.vertexAttrib1fv(V.location,W)}}}}y()}function b(){R();for(const S in n){const C=n[S];for(const U in C){const F=C[U];for(const N in F)u(F[N].object),delete F[N];delete C[U]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;const C=n[S.id];for(const U in C){const F=C[U];for(const N in F)u(F[N].object),delete F[N];delete C[U]}delete n[S.id]}function T(S){for(const C in n){const U=n[C];if(U[S.id]===void 0)continue;const F=U[S.id];for(const N in F)u(F[N].object),delete F[N];delete U[S.id]}}function R(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Ym(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,n,1)}function l(c,u,h,p){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],p[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,p,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*p[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function jm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==gn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const R=T===gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Fn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==En&&!R)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:b,maxSamples:w}}function $m(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new bn,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){const d=h.length!==0||p||n!==0||s;return s=p,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){e=u(h,p,0)},this.setState=function(h,p,d){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,f=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{const y=r?0:n,_=y*4;let x=f.clippingState||null;l.value=x,x=u(g,p,_,d);for(let b=0;b!==_;++b)x[b]=e[b];f.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,p,d,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const f=d+v*4,y=p.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let _=0,x=d;_!==v;++_,x+=4)o.copy(h[_]).applyMatrix4(y,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Zm(i){let t=new WeakMap;function e(o,a){return a===vo?o.mapping=ys:a===ka&&(o.mapping=Ms),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===vo||a===ka)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new vd(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const us=4,jl=[.125,.215,.35,.446,.526,.582],Ci=20,va=new Jc,$l=new qt;let xa=null,_a=0,ya=0,Ma=!1;const Ai=(1+Math.sqrt(5))/2,rs=1/Ai,Zl=[new I(-Ai,rs,0),new I(Ai,rs,0),new I(-rs,0,Ai),new I(rs,0,Ai),new I(0,Ai,-rs),new I(0,Ai,rs),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Jm=new I;class Jl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Jm}=r;xa=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),ya=this._renderer.getActiveMipmapLevel(),Ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ql(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xa,_a,ya),this._renderer.xr.enabled=Ma,t.scissorTest=!1,Jr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ys||t.mapping===Ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xa=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),ya=this._renderer.getActiveMipmapLevel(),Ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:gi,format:gn,colorSpace:Ss,depthBuffer:!1},s=Kl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Km(r)),this._blurMaterial=Qm(r,t,e)}return s}_compileMaterial(t){const e=new It(this._lodPlanes[0],t);this._renderer.compile(e,va)}_sceneToCubeUV(t,e,n,s,r){const l=new Ye(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,d=h.toneMapping;h.getClearColor($l),h.toneMapping=ui,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const v=new Ne({name:"PMREM.Background",side:Pe,depthWrite:!1,depthTest:!1}),m=new It(new Ce,v);let f=!1;const y=t.background;y?y.isColor&&(v.color.copy(y),t.background=null,f=!0):(v.color.copy($l),f=!0);for(let _=0;_<6;_++){const x=_%3;x===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[_],r.y,r.z)):x===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[_]));const b=this._cubeSize;Jr(s,x*b,_>2?b:0,b,b),h.setRenderTarget(s),f&&h.render(m,l),h.render(t,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=p,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ys||t.mapping===Ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=tu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ql());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new It(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Jr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,va)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zl[(s-r-1)%Zl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new It(this._lodPlanes[s],c),p=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ci-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):Ci;m>Ci&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ci}`);const f=[];let y=0;for(let T=0;T<Ci;++T){const R=T/v,M=Math.exp(-R*R/2);f.push(M),T===0?y+=M:T<m&&(y+=2*M)}for(let T=0;T<f.length;T++)f[T]=f[T]/y;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:_}=this;p.dTheta.value=g,p.mipInt.value=_-n;const x=this._sizeLods[s],b=3*x*(s>_-us?s-_+us:0),w=4*(this._cubeSize-x);Jr(e,b,w,3*x,2*x),l.setRenderTarget(e),l.render(h,va)}}function Km(i){const t=[],e=[],n=[];let s=i;const r=i-us+1+jl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-us?l=jl[o-i+us-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,p=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,v=3,m=2,f=1,y=new Float32Array(v*g*d),_=new Float32Array(m*g*d),x=new Float32Array(f*g*d);for(let w=0;w<d;w++){const T=w%3*2/3-1,R=w>2?0:-1,M=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];y.set(M,v*g*w),_.set(p,m*g*w);const S=[w,w,w,w,w,w];x.set(S,f*g*w)}const b=new ce;b.setAttribute("position",new He(y,v)),b.setAttribute("uv",new He(_,m)),b.setAttribute("faceIndex",new He(x,f)),t.push(b),s>us&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Kl(i,t,e){const n=new Rn(i,t,e);return n.texture.mapping=Po,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Qm(i,t,e){const n=new Float32Array(Ci),s=new I(0,1,0);return new ue({name:"SphericalGaussianBlur",defines:{n:Ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function Ql(){return new ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function tu(){return new ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function Qc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function t1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===vo||l===ka,u=l===ys||l===Ms;if(c||u){let h=t.get(a);const p=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Jl(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Jl(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function e1(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ur("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function n1(i,t,e,n){const s={},r=new WeakMap;function o(h){const p=h.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id];const d=r.get(p);d&&(t.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(h,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(h){const p=h.attributes;for(const d in p)t.update(p[d],i.ARRAY_BUFFER)}function c(h){const p=[],d=h.index,g=h.attributes.position;let v=0;if(d!==null){const y=d.array;v=d.version;for(let _=0,x=y.length;_<x;_+=3){const b=y[_+0],w=y[_+1],T=y[_+2];p.push(b,w,w,T,T,b)}}else if(g!==void 0){const y=g.array;v=g.version;for(let _=0,x=y.length/3-1;_<x;_+=3){const b=_+0,w=_+1,T=_+2;p.push(b,w,w,T,T,b)}}else return;const m=new(qu(p)?Ju:Zu)(p,1);m.version=v;const f=r.get(h);f&&t.remove(f),r.set(h,m)}function u(h){const p=r.get(h);if(p){const d=h.index;d!==null&&p.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function i1(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*o),e.update(d,n,1)}function c(p,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,p*o,g),e.update(d,n,g))}function u(p,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,g);let m=0;for(let f=0;f<g;f++)m+=d[f];e.update(m,n,1)}function h(p,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)c(p[f]/o,d[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,v,0,g);let f=0;for(let y=0;y<g;y++)f+=d[y]*v[y];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function s1(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function r1(i,t,e){const n=new WeakMap,s=new ae;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let p=n.get(a);if(p===void 0||p.count!==h){let M=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",M)};p!==void 0&&p.texture.dispose();const d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let _=0;d===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let x=a.attributes.position.count*_,b=1;x>t.maxTextureSize&&(b=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const w=new Float32Array(x*b*4*h),T=new Yu(w,x,b,h);T.type=En,T.needsUpdate=!0;const R=_*4;for(let S=0;S<h;S++){const C=m[S],U=f[S],F=y[S],N=x*b*4*S;for(let O=0;O<C.count;O++){const G=O*R;d===!0&&(s.fromBufferAttribute(C,O),w[N+G+0]=s.x,w[N+G+1]=s.y,w[N+G+2]=s.z,w[N+G+3]=0),g===!0&&(s.fromBufferAttribute(U,O),w[N+G+4]=s.x,w[N+G+5]=s.y,w[N+G+6]=s.z,w[N+G+7]=0),v===!0&&(s.fromBufferAttribute(F,O),w[N+G+8]=s.x,w[N+G+9]=s.y,w[N+G+10]=s.z,w[N+G+11]=F.itemSize===4?s.w:1)}}p={count:h,texture:T,size:new pt(x,b)},n.set(a,p),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];const g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function o1(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const mh=new Ve,eu=new Hc(1,1),gh=new Yu,vh=new ed,xh=new eh,nu=[],iu=[],su=new Float32Array(16),ru=new Float32Array(9),ou=new Float32Array(4);function Is(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=nu[s];if(r===void 0&&(r=new Float32Array(s),nu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function De(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Io(i,t){let e=iu[t];e===void 0&&(e=new Int32Array(t),iu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function a1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function c1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2fv(this.addr,t),De(e,t)}}function l1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;i.uniform3fv(this.addr,t),De(e,t)}}function u1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4fv(this.addr,t),De(e,t)}}function h1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;ou.set(n),i.uniformMatrix2fv(this.addr,!1,ou),De(e,n)}}function f1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;ru.set(n),i.uniformMatrix3fv(this.addr,!1,ru),De(e,n)}}function d1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;su.set(n),i.uniformMatrix4fv(this.addr,!1,su),De(e,n)}}function p1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function m1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2iv(this.addr,t),De(e,t)}}function g1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3iv(this.addr,t),De(e,t)}}function v1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4iv(this.addr,t),De(e,t)}}function x1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2uiv(this.addr,t),De(e,t)}}function y1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3uiv(this.addr,t),De(e,t)}}function M1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4uiv(this.addr,t),De(e,t)}}function S1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(eu.compareFunction=Xu,r=eu):r=mh,e.setTexture2D(t||r,s)}function b1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vh,s)}function w1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||xh,s)}function E1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gh,s)}function T1(i){switch(i){case 5126:return a1;case 35664:return c1;case 35665:return l1;case 35666:return u1;case 35674:return h1;case 35675:return f1;case 35676:return d1;case 5124:case 35670:return p1;case 35667:case 35671:return m1;case 35668:case 35672:return g1;case 35669:case 35673:return v1;case 5125:return x1;case 36294:return _1;case 36295:return y1;case 36296:return M1;case 35678:case 36198:case 36298:case 36306:case 35682:return S1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return w1;case 36289:case 36303:case 36311:case 36292:return E1}}function A1(i,t){i.uniform1fv(this.addr,t)}function R1(i,t){const e=Is(t,this.size,2);i.uniform2fv(this.addr,e)}function C1(i,t){const e=Is(t,this.size,3);i.uniform3fv(this.addr,e)}function P1(i,t){const e=Is(t,this.size,4);i.uniform4fv(this.addr,e)}function L1(i,t){const e=Is(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function D1(i,t){const e=Is(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function I1(i,t){const e=Is(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function U1(i,t){i.uniform1iv(this.addr,t)}function N1(i,t){i.uniform2iv(this.addr,t)}function F1(i,t){i.uniform3iv(this.addr,t)}function z1(i,t){i.uniform4iv(this.addr,t)}function O1(i,t){i.uniform1uiv(this.addr,t)}function B1(i,t){i.uniform2uiv(this.addr,t)}function k1(i,t){i.uniform3uiv(this.addr,t)}function V1(i,t){i.uniform4uiv(this.addr,t)}function H1(i,t,e){const n=this.cache,s=t.length,r=Io(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||mh,r[o])}function G1(i,t,e){const n=this.cache,s=t.length,r=Io(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||vh,r[o])}function W1(i,t,e){const n=this.cache,s=t.length,r=Io(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||xh,r[o])}function X1(i,t,e){const n=this.cache,s=t.length,r=Io(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||gh,r[o])}function q1(i){switch(i){case 5126:return A1;case 35664:return R1;case 35665:return C1;case 35666:return P1;case 35674:return L1;case 35675:return D1;case 35676:return I1;case 5124:case 35670:return U1;case 35667:case 35671:return N1;case 35668:case 35672:return F1;case 35669:case 35673:return z1;case 5125:return O1;case 36294:return B1;case 36295:return k1;case 36296:return V1;case 35678:case 36198:case 36298:case 36306:case 35682:return H1;case 35679:case 36299:case 36307:return G1;case 35680:case 36300:case 36308:case 36293:return W1;case 36289:case 36303:case 36311:case 36292:return X1}}class Y1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=T1(e.type)}}class j1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=q1(e.type)}}class $1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Sa=/(\w+)(\])?(\[|\.)?/g;function au(i,t){i.seq.push(t),i.map[t.id]=t}function Z1(i,t,e){const n=i.name,s=n.length;for(Sa.lastIndex=0;;){const r=Sa.exec(n),o=Sa.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){au(e,c===void 0?new Y1(a,i,t):new j1(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new $1(a),au(e,h)),e=h}}}class ho{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Z1(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function cu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const J1=37297;let K1=0;function Q1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const lu=new Qt;function tg(i){oe._getMatrix(lu,oe.workingColorSpace,i);const t=`mat3( ${lu.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case xo:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function uu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Q1(i.getShaderSource(t),a)}else return r}function eg(i,t){const e=tg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ng(i,t){let e;switch(t){case pf:e="Linear";break;case mf:e="Reinhard";break;case gf:e="Cineon";break;case vf:e="ACESFilmic";break;case _f:e="AgX";break;case yf:e="Neutral";break;case xf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Kr=new I;function ig(){oe.getLuminanceCoefficients(Kr);const i=Kr.x.toFixed(4),t=Kr.y.toFixed(4),e=Kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Js).join(`
`)}function rg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function og(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Js(i){return i!==""}function hu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mc(i){return i.replace(ag,lg)}const cg=new Map;function lg(i,t){let e=ee[t];if(e===void 0){const n=cg.get(t);if(n!==void 0)e=ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Mc(e)}const ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function du(i){return i.replace(ug,hg)}function hg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function fg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Lu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Du?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xn&&(t="SHADOWMAP_TYPE_VSM"),t}function dg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ys:case Ms:t="ENVMAP_TYPE_CUBE";break;case Po:t="ENVMAP_TYPE_CUBE_UV";break}return t}function pg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ms&&(t="ENVMAP_MODE_REFRACTION"),t}function mg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Iu:t="ENVMAP_BLENDING_MULTIPLY";break;case ff:t="ENVMAP_BLENDING_MIX";break;case df:t="ENVMAP_BLENDING_ADD";break}return t}function gg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function vg(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=fg(e),c=dg(e),u=pg(e),h=mg(e),p=gg(e),d=sg(e),g=rg(r),v=s.createProgram();let m,f,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Js).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Js).join(`
`),f.length>0&&(f+=`
`)):(m=[pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),f=[pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?ee.tonemapping_pars_fragment:"",e.toneMapping!==ui?ng("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,eg("linearToOutputTexel",e.outputColorSpace),ig(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Js).join(`
`)),o=Mc(o),o=hu(o,e),o=fu(o,e),a=Mc(a),a=hu(a,e),a=fu(a,e),o=du(o),a=du(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===ml?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ml?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const _=y+m+o,x=y+f+a,b=cu(s,s.VERTEX_SHADER,_),w=cu(s,s.FRAGMENT_SHADER,x);s.attachShader(v,b),s.attachShader(v,w),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(C){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(v)||"",F=s.getShaderInfoLog(b)||"",N=s.getShaderInfoLog(w)||"",O=U.trim(),G=F.trim(),Z=N.trim();let V=!0,Y=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,b,w);else{const W=uu(s,b,"vertex"),L=uu(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+W+`
`+L)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(G===""||Z==="")&&(Y=!1);Y&&(C.diagnostics={runnable:V,programLog:O,vertexShader:{log:G,prefix:m},fragmentShader:{log:Z,prefix:f}})}s.deleteShader(b),s.deleteShader(w),R=new ho(s,v),M=og(s,v)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,J1)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=K1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=w,this}let xg=0;class _g{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new yg(t),e.set(t,n)),n}}class yg{constructor(t){this.id=xg++,this.code=t,this.usedTimes=0}}function Mg(i,t,e,n,s,r,o){const a=new ju,l=new _g,c=new Set,u=[],h=s.logarithmicDepthBuffer,p=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,S,C,U,F){const N=U.fog,O=F.geometry,G=M.isMeshStandardMaterial?U.environment:null,Z=(M.isMeshStandardMaterial?e:t).get(M.envMap||G),V=Z&&Z.mapping===Po?Z.image.height:null,Y=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const W=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,L=W!==void 0?W.length:0;let z=0;O.morphAttributes.position!==void 0&&(z=1),O.morphAttributes.normal!==void 0&&(z=2),O.morphAttributes.color!==void 0&&(z=3);let $,it,et,B;if(Y){const le=In[Y];$=le.vertexShader,it=le.fragmentShader}else $=M.vertexShader,it=M.fragmentShader,l.update(M),et=l.getVertexShaderID(M),B=l.getFragmentShaderID(M);const H=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),ut=F.isInstancedMesh===!0,ct=F.isBatchedMesh===!0,Pt=!!M.map,Ct=!!M.matcap,D=!!Z,rt=!!M.aoMap,Q=!!M.lightMap,tt=!!M.bumpMap,ot=!!M.normalMap,xt=!!M.displacementMap,ft=!!M.emissiveMap,yt=!!M.metalnessMap,$t=!!M.roughnessMap,jt=M.anisotropy>0,P=M.clearcoat>0,E=M.dispersion>0,j=M.iridescence>0,nt=M.sheen>0,dt=M.transmission>0,at=jt&&!!M.anisotropyMap,Ot=P&&!!M.clearcoatMap,Mt=P&&!!M.clearcoatNormalMap,Nt=P&&!!M.clearcoatRoughnessMap,Ft=j&&!!M.iridescenceMap,mt=j&&!!M.iridescenceThicknessMap,Rt=nt&&!!M.sheenColorMap,Xt=nt&&!!M.sheenRoughnessMap,kt=!!M.specularMap,Tt=!!M.specularColorMap,Kt=!!M.specularIntensityMap,k=dt&&!!M.transmissionMap,_t=dt&&!!M.thicknessMap,bt=!!M.gradientMap,Dt=!!M.alphaMap,gt=M.alphaTest>0,lt=!!M.alphaHash,zt=!!M.extensions;let Zt=ui;M.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Zt=i.toneMapping);const pe={shaderID:Y,shaderType:M.type,shaderName:M.name,vertexShader:$,fragmentShader:it,defines:M.defines,customVertexShaderID:et,customFragmentShaderID:B,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:ct,batchingColor:ct&&F._colorsTexture!==null,instancing:ut,instancingColor:ut&&F.instanceColor!==null,instancingMorph:ut&&F.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Ss,alphaToCoverage:!!M.alphaToCoverage,map:Pt,matcap:Ct,envMap:D,envMapMode:D&&Z.mapping,envMapCubeUVHeight:V,aoMap:rt,lightMap:Q,bumpMap:tt,normalMap:ot,displacementMap:p&&xt,emissiveMap:ft,normalMapObjectSpace:ot&&M.normalMapType===bf,normalMapTangentSpace:ot&&M.normalMapType===Wu,metalnessMap:yt,roughnessMap:$t,anisotropy:jt,anisotropyMap:at,clearcoat:P,clearcoatMap:Ot,clearcoatNormalMap:Mt,clearcoatRoughnessMap:Nt,dispersion:E,iridescence:j,iridescenceMap:Ft,iridescenceThicknessMap:mt,sheen:nt,sheenColorMap:Rt,sheenRoughnessMap:Xt,specularMap:kt,specularColorMap:Tt,specularIntensityMap:Kt,transmission:dt,transmissionMap:k,thicknessMap:_t,gradientMap:bt,opaque:M.transparent===!1&&M.blending===fs&&M.alphaToCoverage===!1,alphaMap:Dt,alphaTest:gt,alphaHash:lt,combine:M.combine,mapUv:Pt&&v(M.map.channel),aoMapUv:rt&&v(M.aoMap.channel),lightMapUv:Q&&v(M.lightMap.channel),bumpMapUv:tt&&v(M.bumpMap.channel),normalMapUv:ot&&v(M.normalMap.channel),displacementMapUv:xt&&v(M.displacementMap.channel),emissiveMapUv:ft&&v(M.emissiveMap.channel),metalnessMapUv:yt&&v(M.metalnessMap.channel),roughnessMapUv:$t&&v(M.roughnessMap.channel),anisotropyMapUv:at&&v(M.anisotropyMap.channel),clearcoatMapUv:Ot&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&v(M.sheenRoughnessMap.channel),specularMapUv:kt&&v(M.specularMap.channel),specularColorMapUv:Tt&&v(M.specularColorMap.channel),specularIntensityMapUv:Kt&&v(M.specularIntensityMap.channel),transmissionMapUv:k&&v(M.transmissionMap.channel),thicknessMapUv:_t&&v(M.thicknessMap.channel),alphaMapUv:Dt&&v(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ot||jt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!O.attributes.uv&&(Pt||Dt),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:st,skinning:F.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:z,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Zt,decodeVideoTexture:Pt&&M.map.isVideoTexture===!0&&oe.getTransfer(M.map.colorSpace)===fe,decodeVideoTextureEmissive:ft&&M.emissiveMap.isVideoTexture===!0&&oe.getTransfer(M.emissiveMap.colorSpace)===fe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===we,flipSided:M.side===Pe,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:zt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&M.extensions.multiDraw===!0||ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return pe.vertexUv1s=c.has(1),pe.vertexUv2s=c.has(2),pe.vertexUv3s=c.has(3),c.clear(),pe}function f(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const C in M.defines)S.push(C),S.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(y(S,M),_(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function y(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function _(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){const S=g[M.type];let C;if(S){const U=In[S];C=Qu.clone(U.uniforms)}else C=M.uniforms;return C}function b(M,S){let C;for(let U=0,F=u.length;U<F;U++){const N=u[U];if(N.cacheKey===S){C=N,++C.usedTimes;break}}return C===void 0&&(C=new vg(i,S,M,r),u.push(C)),C}function w(M){if(--M.usedTimes===0){const S=u.indexOf(M);u[S]=u[u.length-1],u.pop(),M.destroy()}}function T(M){l.remove(M)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:b,releaseProgram:w,releaseShaderCache:T,programs:u,dispose:R}}function Sg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function bg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function mu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,p,d,g,v,m){let f=i[t];return f===void 0?(f={id:h.id,object:h,geometry:p,material:d,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[t]=f):(f.id=h.id,f.object=h,f.geometry=p,f.material=d,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=v,f.group=m),t++,f}function a(h,p,d,g,v,m){const f=o(h,p,d,g,v,m);d.transmission>0?n.push(f):d.transparent===!0?s.push(f):e.push(f)}function l(h,p,d,g,v,m){const f=o(h,p,d,g,v,m);d.transmission>0?n.unshift(f):d.transparent===!0?s.unshift(f):e.unshift(f)}function c(h,p){e.length>1&&e.sort(h||bg),n.length>1&&n.sort(p||mu),s.length>1&&s.sort(p||mu)}function u(){for(let h=t,p=i.length;h<p;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function wg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new gu,i.set(n,[o])):s>=r.length?(o=new gu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Eg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new qt};break;case"SpotLight":e={position:new I,direction:new I,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function Tg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Ag=0;function Rg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Cg(i){const t=new Eg,e=Tg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const s=new I,r=new se,o=new se;function a(c){let u=0,h=0,p=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,v=0,m=0,f=0,y=0,_=0,x=0,b=0,w=0,T=0;c.sort(Rg);for(let M=0,S=c.length;M<S;M++){const C=c[M],U=C.color,F=C.intensity,N=C.distance,O=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=U.r*F,h+=U.g*F,p+=U.b*F;else if(C.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(C.sh.coefficients[G],F);T++}else if(C.isDirectionalLight){const G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Z=C.shadow,V=e.get(C);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=C.shadow.matrix,y++}n.directional[d]=G,d++}else if(C.isSpotLight){const G=t.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(U).multiplyScalar(F),G.distance=N,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,n.spot[v]=G;const Z=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,Z.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[v]=Z.matrix,C.castShadow){const V=e.get(C);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=O,x++}v++}else if(C.isRectAreaLight){const G=t.get(C);G.color.copy(U).multiplyScalar(F),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=G,m++}else if(C.isPointLight){const G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){const Z=C.shadow,V=e.get(C);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,V.shadowCameraNear=Z.camera.near,V.shadowCameraFar=Z.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=C.shadow.matrix,_++}n.point[g]=G,g++}else if(C.isHemisphereLight){const G=t.get(C);G.skyColor.copy(C.color).multiplyScalar(F),G.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[f]=G,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=p;const R=n.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==f||R.numDirectionalShadows!==y||R.numPointShadows!==_||R.numSpotShadows!==x||R.numSpotMaps!==b||R.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+b-w,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,R.directionalLength=d,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=f,R.numDirectionalShadows=y,R.numPointShadows=_,R.numSpotShadows=x,R.numSpotMaps=b,R.numLightProbes=T,n.version=Ag++)}function l(c,u){let h=0,p=0,d=0,g=0,v=0;const m=u.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){const _=c[f];if(_.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(_.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(_.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){const x=n.point[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),p++}else if(_.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function vu(i){const t=new Cg(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Pg(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new vu(i),t.set(s,[a])):r>=o.length?(a=new vu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Lg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Ig(i,t,e){let n=new kc;const s=new pt,r=new pt,o=new ae,a=new fh({depthPacking:Gu}),l=new ip,c={},u=e.maxTextureSize,h={[di]:Pe,[Pe]:di,[we]:we},p=new ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Lg,fragmentShader:Dg}),d=p.clone();d.defines.HORIZONTAL_PASS=1;const g=new ce;g.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new It(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lu;let f=this.type;this.render=function(w,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const M=i.getRenderTarget(),S=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),U=i.state;U.setBlending(li),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const F=f!==Xn&&this.type===Xn,N=f===Xn&&this.type!==Xn;for(let O=0,G=w.length;O<G;O++){const Z=w[O],V=Z.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const Y=V.getFrameExtents();if(s.multiply(Y),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,V.mapSize.y=r.y)),V.map===null||F===!0||N===!0){const L=this.type!==Xn?{minFilter:on,magFilter:on}:{};V.map!==null&&V.map.dispose(),V.map=new Rn(s.x,s.y,L),V.map.texture.name=Z.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const W=V.getViewportCount();for(let L=0;L<W;L++){const z=V.getViewport(L);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),U.viewport(o),V.updateMatrices(Z,L),n=V.getFrustum(),x(T,R,V.camera,Z,this.type)}V.isPointLightShadow!==!0&&this.type===Xn&&y(V,R),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(M,S,C)};function y(w,T){const R=t.update(v);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Rn(s.x,s.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(T,null,R,p,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(T,null,R,d,v,null)}function _(w,T,R,M){let S=null;const C=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)S=C;else if(S=R.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const U=S.uuid,F=T.uuid;let N=c[U];N===void 0&&(N={},c[U]=N);let O=N[F];O===void 0&&(O=S.clone(),N[F]=O,T.addEventListener("dispose",b)),S=O}if(S.visible=T.visible,S.wireframe=T.wireframe,M===Xn?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:h[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const U=i.properties.get(S);U.light=R}return S}function x(w,T,R,M,S){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===Xn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const F=t.update(w),N=w.material;if(Array.isArray(N)){const O=F.groups;for(let G=0,Z=O.length;G<Z;G++){const V=O[G],Y=N[V.materialIndex];if(Y&&Y.visible){const W=_(w,Y,M,S);w.onBeforeShadow(i,w,T,R,F,W,V),i.renderBufferDirect(R,null,F,W,w,V),w.onAfterShadow(i,w,T,R,F,W,V)}}}else if(N.visible){const O=_(w,N,M,S);w.onBeforeShadow(i,w,T,R,F,O,null),i.renderBufferDirect(R,null,F,O,w,null),w.onAfterShadow(i,w,T,R,F,O,null)}}const U=w.children;for(let F=0,N=U.length;F<N;F++)x(U[F],T,R,M,S)}function b(w){w.target.removeEventListener("dispose",b);for(const R in c){const M=c[R],S=w.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}const Ug={[Ia]:Ua,[Na]:Oa,[Fa]:Ba,[_s]:za,[Ua]:Ia,[Oa]:Na,[Ba]:Fa,[za]:_s};function Ng(i,t){function e(){let k=!1;const _t=new ae;let bt=null;const Dt=new ae(0,0,0,0);return{setMask:function(gt){bt!==gt&&!k&&(i.colorMask(gt,gt,gt,gt),bt=gt)},setLocked:function(gt){k=gt},setClear:function(gt,lt,zt,Zt,pe){pe===!0&&(gt*=Zt,lt*=Zt,zt*=Zt),_t.set(gt,lt,zt,Zt),Dt.equals(_t)===!1&&(i.clearColor(gt,lt,zt,Zt),Dt.copy(_t))},reset:function(){k=!1,bt=null,Dt.set(-1,0,0,0)}}}function n(){let k=!1,_t=!1,bt=null,Dt=null,gt=null;return{setReversed:function(lt){if(_t!==lt){const zt=t.get("EXT_clip_control");lt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),_t=lt;const Zt=gt;gt=null,this.setClear(Zt)}},getReversed:function(){return _t},setTest:function(lt){lt?H(i.DEPTH_TEST):st(i.DEPTH_TEST)},setMask:function(lt){bt!==lt&&!k&&(i.depthMask(lt),bt=lt)},setFunc:function(lt){if(_t&&(lt=Ug[lt]),Dt!==lt){switch(lt){case Ia:i.depthFunc(i.NEVER);break;case Ua:i.depthFunc(i.ALWAYS);break;case Na:i.depthFunc(i.LESS);break;case _s:i.depthFunc(i.LEQUAL);break;case Fa:i.depthFunc(i.EQUAL);break;case za:i.depthFunc(i.GEQUAL);break;case Oa:i.depthFunc(i.GREATER);break;case Ba:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Dt=lt}},setLocked:function(lt){k=lt},setClear:function(lt){gt!==lt&&(_t&&(lt=1-lt),i.clearDepth(lt),gt=lt)},reset:function(){k=!1,bt=null,Dt=null,gt=null,_t=!1}}}function s(){let k=!1,_t=null,bt=null,Dt=null,gt=null,lt=null,zt=null,Zt=null,pe=null;return{setTest:function(le){k||(le?H(i.STENCIL_TEST):st(i.STENCIL_TEST))},setMask:function(le){_t!==le&&!k&&(i.stencilMask(le),_t=le)},setFunc:function(le,On,Cn){(bt!==le||Dt!==On||gt!==Cn)&&(i.stencilFunc(le,On,Cn),bt=le,Dt=On,gt=Cn)},setOp:function(le,On,Cn){(lt!==le||zt!==On||Zt!==Cn)&&(i.stencilOp(le,On,Cn),lt=le,zt=On,Zt=Cn)},setLocked:function(le){k=le},setClear:function(le){pe!==le&&(i.clearStencil(le),pe=le)},reset:function(){k=!1,_t=null,bt=null,Dt=null,gt=null,lt=null,zt=null,Zt=null,pe=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},p=new WeakMap,d=[],g=null,v=!1,m=null,f=null,y=null,_=null,x=null,b=null,w=null,T=new qt(0,0,0),R=0,M=!1,S=null,C=null,U=null,F=null,N=null;const O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,Z=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=Z>=1):V.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=Z>=2);let Y=null,W={};const L=i.getParameter(i.SCISSOR_BOX),z=i.getParameter(i.VIEWPORT),$=new ae().fromArray(L),it=new ae().fromArray(z);function et(k,_t,bt,Dt){const gt=new Uint8Array(4),lt=i.createTexture();i.bindTexture(k,lt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<bt;zt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,Dt,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(_t+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return lt}const B={};B[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),B[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),B[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(i.DEPTH_TEST),o.setFunc(_s),tt(!1),ot(ul),H(i.CULL_FACE),rt(li);function H(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function st(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function ut(k,_t){return h[k]!==_t?(i.bindFramebuffer(k,_t),h[k]=_t,k===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=_t),k===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function ct(k,_t){let bt=d,Dt=!1;if(k){bt=p.get(_t),bt===void 0&&(bt=[],p.set(_t,bt));const gt=k.textures;if(bt.length!==gt.length||bt[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,zt=gt.length;lt<zt;lt++)bt[lt]=i.COLOR_ATTACHMENT0+lt;bt.length=gt.length,Dt=!0}}else bt[0]!==i.BACK&&(bt[0]=i.BACK,Dt=!0);Dt&&i.drawBuffers(bt)}function Pt(k){return g!==k?(i.useProgram(k),g=k,!0):!1}const Ct={[Ri]:i.FUNC_ADD,[jh]:i.FUNC_SUBTRACT,[$h]:i.FUNC_REVERSE_SUBTRACT};Ct[Zh]=i.MIN,Ct[Jh]=i.MAX;const D={[Kh]:i.ZERO,[Qh]:i.ONE,[tf]:i.SRC_COLOR,[La]:i.SRC_ALPHA,[af]:i.SRC_ALPHA_SATURATE,[rf]:i.DST_COLOR,[nf]:i.DST_ALPHA,[ef]:i.ONE_MINUS_SRC_COLOR,[Da]:i.ONE_MINUS_SRC_ALPHA,[of]:i.ONE_MINUS_DST_COLOR,[sf]:i.ONE_MINUS_DST_ALPHA,[cf]:i.CONSTANT_COLOR,[lf]:i.ONE_MINUS_CONSTANT_COLOR,[uf]:i.CONSTANT_ALPHA,[hf]:i.ONE_MINUS_CONSTANT_ALPHA};function rt(k,_t,bt,Dt,gt,lt,zt,Zt,pe,le){if(k===li){v===!0&&(st(i.BLEND),v=!1);return}if(v===!1&&(H(i.BLEND),v=!0),k!==Yh){if(k!==m||le!==M){if((f!==Ri||x!==Ri)&&(i.blendEquation(i.FUNC_ADD),f=Ri,x=Ri),le)switch(k){case fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xs:i.blendFunc(i.ONE,i.ONE);break;case hl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}y=null,_=null,b=null,w=null,T.set(0,0,0),R=0,m=k,M=le}return}gt=gt||_t,lt=lt||bt,zt=zt||Dt,(_t!==f||gt!==x)&&(i.blendEquationSeparate(Ct[_t],Ct[gt]),f=_t,x=gt),(bt!==y||Dt!==_||lt!==b||zt!==w)&&(i.blendFuncSeparate(D[bt],D[Dt],D[lt],D[zt]),y=bt,_=Dt,b=lt,w=zt),(Zt.equals(T)===!1||pe!==R)&&(i.blendColor(Zt.r,Zt.g,Zt.b,pe),T.copy(Zt),R=pe),m=k,M=!1}function Q(k,_t){k.side===we?st(i.CULL_FACE):H(i.CULL_FACE);let bt=k.side===Pe;_t&&(bt=!bt),tt(bt),k.blending===fs&&k.transparent===!1?rt(li):rt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const Dt=k.stencilWrite;a.setTest(Dt),Dt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ft(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):st(i.SAMPLE_ALPHA_TO_COVERAGE)}function tt(k){S!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),S=k)}function ot(k){k!==Xh?(H(i.CULL_FACE),k!==C&&(k===ul?i.cullFace(i.BACK):k===qh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):st(i.CULL_FACE),C=k}function xt(k){k!==U&&(G&&i.lineWidth(k),U=k)}function ft(k,_t,bt){k?(H(i.POLYGON_OFFSET_FILL),(F!==_t||N!==bt)&&(i.polygonOffset(_t,bt),F=_t,N=bt)):st(i.POLYGON_OFFSET_FILL)}function yt(k){k?H(i.SCISSOR_TEST):st(i.SCISSOR_TEST)}function $t(k){k===void 0&&(k=i.TEXTURE0+O-1),Y!==k&&(i.activeTexture(k),Y=k)}function jt(k,_t,bt){bt===void 0&&(Y===null?bt=i.TEXTURE0+O-1:bt=Y);let Dt=W[bt];Dt===void 0&&(Dt={type:void 0,texture:void 0},W[bt]=Dt),(Dt.type!==k||Dt.texture!==_t)&&(Y!==bt&&(i.activeTexture(bt),Y=bt),i.bindTexture(k,_t||B[k]),Dt.type=k,Dt.texture=_t)}function P(){const k=W[Y];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function j(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function nt(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function dt(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function at(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ot(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Mt(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Nt(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ft(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function mt(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Rt(k){$.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),$.copy(k))}function Xt(k){it.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),it.copy(k))}function kt(k,_t){let bt=c.get(_t);bt===void 0&&(bt=new WeakMap,c.set(_t,bt));let Dt=bt.get(k);Dt===void 0&&(Dt=i.getUniformBlockIndex(_t,k.name),bt.set(k,Dt))}function Tt(k,_t){const Dt=c.get(_t).get(k);l.get(_t)!==Dt&&(i.uniformBlockBinding(_t,Dt,k.__bindingPointIndex),l.set(_t,Dt))}function Kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Y=null,W={},h={},p=new WeakMap,d=[],g=null,v=!1,m=null,f=null,y=null,_=null,x=null,b=null,w=null,T=new qt(0,0,0),R=0,M=!1,S=null,C=null,U=null,F=null,N=null,$.set(0,0,i.canvas.width,i.canvas.height),it.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:H,disable:st,bindFramebuffer:ut,drawBuffers:ct,useProgram:Pt,setBlending:rt,setMaterial:Q,setFlipSided:tt,setCullFace:ot,setLineWidth:xt,setPolygonOffset:ft,setScissorTest:yt,activeTexture:$t,bindTexture:jt,unbindTexture:P,compressedTexImage2D:E,compressedTexImage3D:j,texImage2D:Ft,texImage3D:mt,updateUBOMapping:kt,uniformBlockBinding:Tt,texStorage2D:Mt,texStorage3D:Nt,texSubImage2D:nt,texSubImage3D:dt,compressedTexSubImage2D:at,compressedTexSubImage3D:Ot,scissor:Rt,viewport:Xt,reset:Kt}}function Fg(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,u=new WeakMap;let h;const p=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return d?new OffscreenCanvas(P,E):yo("canvas")}function v(P,E,j){let nt=1;const dt=jt(P);if((dt.width>j||dt.height>j)&&(nt=j/Math.max(dt.width,dt.height)),nt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const at=Math.floor(nt*dt.width),Ot=Math.floor(nt*dt.height);h===void 0&&(h=g(at,Ot));const Mt=E?g(at,Ot):h;return Mt.width=at,Mt.height=Ot,Mt.getContext("2d").drawImage(P,0,0,at,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+at+"x"+Ot+")."),Mt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),P;return P}function m(P){return P.generateMipmaps}function f(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(P,E,j,nt,dt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let at=E;if(E===i.RED&&(j===i.FLOAT&&(at=i.R32F),j===i.HALF_FLOAT&&(at=i.R16F),j===i.UNSIGNED_BYTE&&(at=i.R8)),E===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.R8UI),j===i.UNSIGNED_SHORT&&(at=i.R16UI),j===i.UNSIGNED_INT&&(at=i.R32UI),j===i.BYTE&&(at=i.R8I),j===i.SHORT&&(at=i.R16I),j===i.INT&&(at=i.R32I)),E===i.RG&&(j===i.FLOAT&&(at=i.RG32F),j===i.HALF_FLOAT&&(at=i.RG16F),j===i.UNSIGNED_BYTE&&(at=i.RG8)),E===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.RG8UI),j===i.UNSIGNED_SHORT&&(at=i.RG16UI),j===i.UNSIGNED_INT&&(at=i.RG32UI),j===i.BYTE&&(at=i.RG8I),j===i.SHORT&&(at=i.RG16I),j===i.INT&&(at=i.RG32I)),E===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.RGB8UI),j===i.UNSIGNED_SHORT&&(at=i.RGB16UI),j===i.UNSIGNED_INT&&(at=i.RGB32UI),j===i.BYTE&&(at=i.RGB8I),j===i.SHORT&&(at=i.RGB16I),j===i.INT&&(at=i.RGB32I)),E===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),j===i.UNSIGNED_INT&&(at=i.RGBA32UI),j===i.BYTE&&(at=i.RGBA8I),j===i.SHORT&&(at=i.RGBA16I),j===i.INT&&(at=i.RGBA32I)),E===i.RGB&&(j===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),E===i.RGBA){const Ot=dt?xo:oe.getTransfer(nt);j===i.FLOAT&&(at=i.RGBA32F),j===i.HALF_FLOAT&&(at=i.RGBA16F),j===i.UNSIGNED_BYTE&&(at=Ot===fe?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function x(P,E){let j;return P?E===null||E===Fi||E===ar?j=i.DEPTH24_STENCIL8:E===En?j=i.DEPTH32F_STENCIL8:E===or&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Fi||E===ar?j=i.DEPTH_COMPONENT24:E===En?j=i.DEPTH_COMPONENT32F:E===or&&(j=i.DEPTH_COMPONENT16),j}function b(P,E){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==on&&P.minFilter!==mn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function w(P){const E=P.target;E.removeEventListener("dispose",w),R(E),E.isVideoTexture&&u.delete(E)}function T(P){const E=P.target;E.removeEventListener("dispose",T),S(E)}function R(P){const E=n.get(P);if(E.__webglInit===void 0)return;const j=P.source,nt=p.get(j);if(nt){const dt=nt[E.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&M(P),Object.keys(nt).length===0&&p.delete(j)}n.remove(P)}function M(P){const E=n.get(P);i.deleteTexture(E.__webglTexture);const j=P.source,nt=p.get(j);delete nt[E.__cacheKey],o.memory.textures--}function S(P){const E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(E.__webglFramebuffer[nt]))for(let dt=0;dt<E.__webglFramebuffer[nt].length;dt++)i.deleteFramebuffer(E.__webglFramebuffer[nt][dt]);else i.deleteFramebuffer(E.__webglFramebuffer[nt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[nt])}else{if(Array.isArray(E.__webglFramebuffer))for(let nt=0;nt<E.__webglFramebuffer.length;nt++)i.deleteFramebuffer(E.__webglFramebuffer[nt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let nt=0;nt<E.__webglColorRenderbuffer.length;nt++)E.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[nt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const j=P.textures;for(let nt=0,dt=j.length;nt<dt;nt++){const at=n.get(j[nt]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),o.memory.textures--),n.remove(j[nt])}n.remove(P)}let C=0;function U(){C=0}function F(){const P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function N(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function O(P,E){const j=n.get(P);if(P.isVideoTexture&&yt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&j.__version!==P.version){const nt=P.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(j,P,E);return}}else P.isExternalTexture&&(j.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+E)}function G(P,E){const j=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){B(j,P,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+E)}function Z(P,E){const j=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){B(j,P,E);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+E)}function V(P,E){const j=n.get(P);if(P.version>0&&j.__version!==P.version){H(j,P,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+E)}const Y={[rr]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[Va]:i.MIRRORED_REPEAT},W={[on]:i.NEAREST,[Mf]:i.NEAREST_MIPMAP_NEAREST,[wr]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Ho]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},L={[wf]:i.NEVER,[Pf]:i.ALWAYS,[Ef]:i.LESS,[Xu]:i.LEQUAL,[Tf]:i.EQUAL,[Cf]:i.GEQUAL,[Af]:i.GREATER,[Rf]:i.NOTEQUAL};function z(P,E){if(E.type===En&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===mn||E.magFilter===Ho||E.magFilter===wr||E.magFilter===Di||E.minFilter===mn||E.minFilter===Ho||E.minFilter===wr||E.minFilter===Di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Y[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Y[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Y[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,W[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,W[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,L[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===on||E.minFilter!==wr&&E.minFilter!==Di||E.type===En&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function $(P,E){let j=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",w));const nt=E.source;let dt=p.get(nt);dt===void 0&&(dt={},p.set(nt,dt));const at=N(E);if(at!==P.__cacheKey){dt[at]===void 0&&(dt[at]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),dt[at].usedTimes++;const Ot=dt[P.__cacheKey];Ot!==void 0&&(dt[P.__cacheKey].usedTimes--,Ot.usedTimes===0&&M(E)),P.__cacheKey=at,P.__webglTexture=dt[at].texture}return j}function it(P,E,j){return Math.floor(Math.floor(P/j)/E)}function et(P,E,j,nt){const at=P.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,j,nt,E.data);else{at.sort((mt,Rt)=>mt.start-Rt.start);let Ot=0;for(let mt=1;mt<at.length;mt++){const Rt=at[Ot],Xt=at[mt],kt=Rt.start+Rt.count,Tt=it(Xt.start,E.width,4),Kt=it(Rt.start,E.width,4);Xt.start<=kt+1&&Tt===Kt&&it(Xt.start+Xt.count-1,E.width,4)===Tt?Rt.count=Math.max(Rt.count,Xt.start+Xt.count-Rt.start):(++Ot,at[Ot]=Xt)}at.length=Ot+1;const Mt=i.getParameter(i.UNPACK_ROW_LENGTH),Nt=i.getParameter(i.UNPACK_SKIP_PIXELS),Ft=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let mt=0,Rt=at.length;mt<Rt;mt++){const Xt=at[mt],kt=Math.floor(Xt.start/4),Tt=Math.ceil(Xt.count/4),Kt=kt%E.width,k=Math.floor(kt/E.width),_t=Tt,bt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),e.texSubImage2D(i.TEXTURE_2D,0,Kt,k,_t,bt,j,nt,E.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Mt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ft)}}function B(P,E,j){let nt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(nt=i.TEXTURE_3D);const dt=$(P,E),at=E.source;e.bindTexture(nt,P.__webglTexture,i.TEXTURE0+j);const Ot=n.get(at);if(at.version!==Ot.__version||dt===!0){e.activeTexture(i.TEXTURE0+j);const Mt=oe.getPrimaries(oe.workingColorSpace),Nt=E.colorSpace===ai?null:oe.getPrimaries(E.colorSpace),Ft=E.colorSpace===ai||Mt===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let mt=v(E.image,!1,s.maxTextureSize);mt=$t(E,mt);const Rt=r.convert(E.format,E.colorSpace),Xt=r.convert(E.type);let kt=_(E.internalFormat,Rt,Xt,E.colorSpace,E.isVideoTexture);z(nt,E);let Tt;const Kt=E.mipmaps,k=E.isVideoTexture!==!0,_t=Ot.__version===void 0||dt===!0,bt=at.dataReady,Dt=b(E,mt);if(E.isDepthTexture)kt=x(E.format===lr,E.type),_t&&(k?e.texStorage2D(i.TEXTURE_2D,1,kt,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,kt,mt.width,mt.height,0,Rt,Xt,null));else if(E.isDataTexture)if(Kt.length>0){k&&_t&&e.texStorage2D(i.TEXTURE_2D,Dt,kt,Kt[0].width,Kt[0].height);for(let gt=0,lt=Kt.length;gt<lt;gt++)Tt=Kt[gt],k?bt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Tt.width,Tt.height,Rt,Xt,Tt.data):e.texImage2D(i.TEXTURE_2D,gt,kt,Tt.width,Tt.height,0,Rt,Xt,Tt.data);E.generateMipmaps=!1}else k?(_t&&e.texStorage2D(i.TEXTURE_2D,Dt,kt,mt.width,mt.height),bt&&et(E,mt,Rt,Xt)):e.texImage2D(i.TEXTURE_2D,0,kt,mt.width,mt.height,0,Rt,Xt,mt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){k&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,kt,Kt[0].width,Kt[0].height,mt.depth);for(let gt=0,lt=Kt.length;gt<lt;gt++)if(Tt=Kt[gt],E.format!==gn)if(Rt!==null)if(k){if(bt)if(E.layerUpdates.size>0){const zt=Yl(Tt.width,Tt.height,E.format,E.type);for(const Zt of E.layerUpdates){const pe=Tt.data.subarray(Zt*zt/Tt.data.BYTES_PER_ELEMENT,(Zt+1)*zt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,Zt,Tt.width,Tt.height,1,Rt,pe)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,Tt.width,Tt.height,mt.depth,Rt,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,kt,Tt.width,Tt.height,mt.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,Tt.width,Tt.height,mt.depth,Rt,Xt,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,kt,Tt.width,Tt.height,mt.depth,0,Rt,Xt,Tt.data)}else{k&&_t&&e.texStorage2D(i.TEXTURE_2D,Dt,kt,Kt[0].width,Kt[0].height);for(let gt=0,lt=Kt.length;gt<lt;gt++)Tt=Kt[gt],E.format!==gn?Rt!==null?k?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,Tt.width,Tt.height,Rt,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,kt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?bt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Tt.width,Tt.height,Rt,Xt,Tt.data):e.texImage2D(i.TEXTURE_2D,gt,kt,Tt.width,Tt.height,0,Rt,Xt,Tt.data)}else if(E.isDataArrayTexture)if(k){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,kt,mt.width,mt.height,mt.depth),bt)if(E.layerUpdates.size>0){const gt=Yl(mt.width,mt.height,E.format,E.type);for(const lt of E.layerUpdates){const zt=mt.data.subarray(lt*gt/mt.data.BYTES_PER_ELEMENT,(lt+1)*gt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,mt.width,mt.height,1,Rt,Xt,zt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Rt,Xt,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,mt.width,mt.height,mt.depth,0,Rt,Xt,mt.data);else if(E.isData3DTexture)k?(_t&&e.texStorage3D(i.TEXTURE_3D,Dt,kt,mt.width,mt.height,mt.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Rt,Xt,mt.data)):e.texImage3D(i.TEXTURE_3D,0,kt,mt.width,mt.height,mt.depth,0,Rt,Xt,mt.data);else if(E.isFramebufferTexture){if(_t)if(k)e.texStorage2D(i.TEXTURE_2D,Dt,kt,mt.width,mt.height);else{let gt=mt.width,lt=mt.height;for(let zt=0;zt<Dt;zt++)e.texImage2D(i.TEXTURE_2D,zt,kt,gt,lt,0,Rt,Xt,null),gt>>=1,lt>>=1}}else if(Kt.length>0){if(k&&_t){const gt=jt(Kt[0]);e.texStorage2D(i.TEXTURE_2D,Dt,kt,gt.width,gt.height)}for(let gt=0,lt=Kt.length;gt<lt;gt++)Tt=Kt[gt],k?bt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Rt,Xt,Tt):e.texImage2D(i.TEXTURE_2D,gt,kt,Rt,Xt,Tt);E.generateMipmaps=!1}else if(k){if(_t){const gt=jt(mt);e.texStorage2D(i.TEXTURE_2D,Dt,kt,gt.width,gt.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,Xt,mt)}else e.texImage2D(i.TEXTURE_2D,0,kt,Rt,Xt,mt);m(E)&&f(nt),Ot.__version=at.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function H(P,E,j){if(E.image.length!==6)return;const nt=$(P,E),dt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+j);const at=n.get(dt);if(dt.version!==at.__version||nt===!0){e.activeTexture(i.TEXTURE0+j);const Ot=oe.getPrimaries(oe.workingColorSpace),Mt=E.colorSpace===ai?null:oe.getPrimaries(E.colorSpace),Nt=E.colorSpace===ai||Ot===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);const Ft=E.isCompressedTexture||E.image[0].isCompressedTexture,mt=E.image[0]&&E.image[0].isDataTexture,Rt=[];for(let lt=0;lt<6;lt++)!Ft&&!mt?Rt[lt]=v(E.image[lt],!0,s.maxCubemapSize):Rt[lt]=mt?E.image[lt].image:E.image[lt],Rt[lt]=$t(E,Rt[lt]);const Xt=Rt[0],kt=r.convert(E.format,E.colorSpace),Tt=r.convert(E.type),Kt=_(E.internalFormat,kt,Tt,E.colorSpace),k=E.isVideoTexture!==!0,_t=at.__version===void 0||nt===!0,bt=dt.dataReady;let Dt=b(E,Xt);z(i.TEXTURE_CUBE_MAP,E);let gt;if(Ft){k&&_t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,Kt,Xt.width,Xt.height);for(let lt=0;lt<6;lt++){gt=Rt[lt].mipmaps;for(let zt=0;zt<gt.length;zt++){const Zt=gt[zt];E.format!==gn?kt!==null?k?bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt,0,0,Zt.width,Zt.height,kt,Zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt,Kt,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt,0,0,Zt.width,Zt.height,kt,Tt,Zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt,Kt,Zt.width,Zt.height,0,kt,Tt,Zt.data)}}}else{if(gt=E.mipmaps,k&&_t){gt.length>0&&Dt++;const lt=jt(Rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,Kt,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(mt){k?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Rt[lt].width,Rt[lt].height,kt,Tt,Rt[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Kt,Rt[lt].width,Rt[lt].height,0,kt,Tt,Rt[lt].data);for(let zt=0;zt<gt.length;zt++){const pe=gt[zt].image[lt].image;k?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt+1,0,0,pe.width,pe.height,kt,Tt,pe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt+1,Kt,pe.width,pe.height,0,kt,Tt,pe.data)}}else{k?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,kt,Tt,Rt[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Kt,kt,Tt,Rt[lt]);for(let zt=0;zt<gt.length;zt++){const Zt=gt[zt];k?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt+1,0,0,kt,Tt,Zt.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt+1,Kt,kt,Tt,Zt.image[lt])}}}m(E)&&f(i.TEXTURE_CUBE_MAP),at.__version=dt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function st(P,E,j,nt,dt,at){const Ot=r.convert(j.format,j.colorSpace),Mt=r.convert(j.type),Nt=_(j.internalFormat,Ot,Mt,j.colorSpace),Ft=n.get(E),mt=n.get(j);if(mt.__renderTarget=E,!Ft.__hasExternalTextures){const Rt=Math.max(1,E.width>>at),Xt=Math.max(1,E.height>>at);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,at,Nt,Rt,Xt,E.depth,0,Ot,Mt,null):e.texImage2D(dt,at,Nt,Rt,Xt,0,Ot,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),ft(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,dt,mt.__webglTexture,0,xt(E)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,dt,mt.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(P,E,j){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){const nt=E.depthTexture,dt=nt&&nt.isDepthTexture?nt.type:null,at=x(E.stencilBuffer,dt),Ot=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=xt(E);ft(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,at,E.width,E.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,at,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,at,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ot,i.RENDERBUFFER,P)}else{const nt=E.textures;for(let dt=0;dt<nt.length;dt++){const at=nt[dt],Ot=r.convert(at.format,at.colorSpace),Mt=r.convert(at.type),Nt=_(at.internalFormat,Ot,Mt,at.colorSpace),Ft=xt(E);j&&ft(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,Nt,E.width,E.height):ft(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft,Nt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ct(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=n.get(E.depthTexture);nt.__renderTarget=E,(!nt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),O(E.depthTexture,0);const dt=nt.__webglTexture,at=xt(E);if(E.depthTexture.format===cr)ft(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0);else if(E.depthTexture.format===lr)ft(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function Pt(P){const E=n.get(P),j=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const nt=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),nt){const dt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,nt.removeEventListener("dispose",dt)};nt.addEventListener("dispose",dt),E.__depthDisposeCallback=dt}E.__boundDepthTexture=nt}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");const nt=P.texture.mipmaps;nt&&nt.length>0?ct(E.__webglFramebuffer[0],P):ct(E.__webglFramebuffer,P)}else if(j){E.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[nt]),E.__webglDepthbuffer[nt]===void 0)E.__webglDepthbuffer[nt]=i.createRenderbuffer(),ut(E.__webglDepthbuffer[nt],P,!1);else{const dt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=E.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,at)}}else{const nt=P.texture.mipmaps;if(nt&&nt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ut(E.__webglDepthbuffer,P,!1);else{const dt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,at)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(P,E,j){const nt=n.get(P);E!==void 0&&st(nt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&Pt(P)}function D(P){const E=P.texture,j=n.get(P),nt=n.get(E);P.addEventListener("dispose",T);const dt=P.textures,at=P.isWebGLCubeRenderTarget===!0,Ot=dt.length>1;if(Ot||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=E.version,o.memory.textures++),at){j.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(E.mipmaps&&E.mipmaps.length>0){j.__webglFramebuffer[Mt]=[];for(let Nt=0;Nt<E.mipmaps.length;Nt++)j.__webglFramebuffer[Mt][Nt]=i.createFramebuffer()}else j.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){j.__webglFramebuffer=[];for(let Mt=0;Mt<E.mipmaps.length;Mt++)j.__webglFramebuffer[Mt]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Ot)for(let Mt=0,Nt=dt.length;Mt<Nt;Mt++){const Ft=n.get(dt[Mt]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&ft(P)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Mt=0;Mt<dt.length;Mt++){const Nt=dt[Mt];j.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[Mt]);const Ft=r.convert(Nt.format,Nt.colorSpace),mt=r.convert(Nt.type),Rt=_(Nt.internalFormat,Ft,mt,Nt.colorSpace,P.isXRRenderTarget===!0),Xt=xt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,Rt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,j.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(j.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),z(i.TEXTURE_CUBE_MAP,E);for(let Mt=0;Mt<6;Mt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Nt=0;Nt<E.mipmaps.length;Nt++)st(j.__webglFramebuffer[Mt][Nt],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Nt);else st(j.__webglFramebuffer[Mt],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);m(E)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let Mt=0,Nt=dt.length;Mt<Nt;Mt++){const Ft=dt[Mt],mt=n.get(Ft);let Rt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Rt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Rt,mt.__webglTexture),z(Rt,Ft),st(j.__webglFramebuffer,P,Ft,i.COLOR_ATTACHMENT0+Mt,Rt,0),m(Ft)&&f(Rt)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Mt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,nt.__webglTexture),z(Mt,E),E.mipmaps&&E.mipmaps.length>0)for(let Nt=0;Nt<E.mipmaps.length;Nt++)st(j.__webglFramebuffer[Nt],P,E,i.COLOR_ATTACHMENT0,Mt,Nt);else st(j.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,Mt,0);m(E)&&f(Mt),e.unbindTexture()}P.depthBuffer&&Pt(P)}function rt(P){const E=P.textures;for(let j=0,nt=E.length;j<nt;j++){const dt=E[j];if(m(dt)){const at=y(P),Ot=n.get(dt).__webglTexture;e.bindTexture(at,Ot),f(at),e.unbindTexture()}}}const Q=[],tt=[];function ot(P){if(P.samples>0){if(ft(P)===!1){const E=P.textures,j=P.width,nt=P.height;let dt=i.COLOR_BUFFER_BIT;const at=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=n.get(P),Mt=E.length>1;if(Mt)for(let Ft=0;Ft<E.length;Ft++)e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer);const Nt=P.texture.mipmaps;Nt&&Nt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Ft=0;Ft<E.length;Ft++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Ft]);const mt=n.get(E[Ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,mt,0)}i.blitFramebuffer(0,0,j,nt,0,0,j,nt,dt,i.NEAREST),l===!0&&(Q.length=0,tt.length=0,Q.push(i.COLOR_ATTACHMENT0+Ft),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Q.push(at),tt.push(at),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,tt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let Ft=0;Ft<E.length;Ft++){e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Ft]);const mt=n.get(E[Ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function xt(P){return Math.min(s.maxSamples,P.samples)}function ft(P){const E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function yt(P){const E=o.render.frame;u.get(P)!==E&&(u.set(P,E),P.update())}function $t(P,E){const j=P.colorSpace,nt=P.format,dt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||j!==Ss&&j!==ai&&(oe.getTransfer(j)===fe?(nt!==gn||dt!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),E}function jt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=U,this.setTexture2D=O,this.setTexture2DArray=G,this.setTexture3D=Z,this.setTextureCube=V,this.rebindTextures=Ct,this.setupRenderTarget=D,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=ft}function zg(i,t){function e(n,s=ai){let r;const o=oe.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===Lc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ou)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fu)return i.BYTE;if(n===zu)return i.SHORT;if(n===or)return i.UNSIGNED_SHORT;if(n===Pc)return i.INT;if(n===Fi)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===gi)return i.HALF_FLOAT;if(n===ku)return i.ALPHA;if(n===Vu)return i.RGB;if(n===gn)return i.RGBA;if(n===cr)return i.DEPTH_COMPONENT;if(n===lr)return i.DEPTH_STENCIL;if(n===Ic)return i.RED;if(n===Uc)return i.RED_INTEGER;if(n===Hu)return i.RG;if(n===Nc)return i.RG_INTEGER;if(n===Fc)return i.RGBA_INTEGER;if(n===ao||n===co||n===lo||n===uo)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ha||n===Ga||n===Wa||n===Xa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qa||n===Ya||n===ja)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qa||n===Ya)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ja)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$a||n===Za||n===Ja||n===Ka||n===Qa||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$a)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Za)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ja)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ka)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qa)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ec)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ic)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ac)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lc||n===uc||n===hc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===lc)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fc||n===dc||n===pc||n===mc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Og=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class kg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new ih(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ue({vertexShader:Og,fragmentShader:Bg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new It(new xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Vg extends Ls{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,p=null,d=null,g=null;const v=typeof XRWebGLBinding<"u",m=new kg,f={},y=e.getContextAttributes();let _=null,x=null;const b=[],w=[],T=new pt;let R=null;const M=new Ye;M.viewport=new ae;const S=new Ye;S.viewport=new ae;const C=[M,S],U=new cp;let F=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let H=b[B];return H===void 0&&(H=new la,b[B]=H),H.getTargetRaySpace()},this.getControllerGrip=function(B){let H=b[B];return H===void 0&&(H=new la,b[B]=H),H.getGripSpace()},this.getHand=function(B){let H=b[B];return H===void 0&&(H=new la,b[B]=H),H.getHandSpace()};function O(B){const H=w.indexOf(B.inputSource);if(H===-1)return;const st=b[H];st!==void 0&&(st.update(B.inputSource,B.frame,c||o),st.dispatchEvent({type:B.type,data:B.inputSource}))}function G(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Z);for(let B=0;B<b.length;B++){const H=w[B];H!==null&&(w[B]=null,b[B].disconnect(H))}F=null,N=null,m.reset();for(const B in f)delete f[B];t.setRenderTarget(_),d=null,p=null,h=null,s=null,x=null,et.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Z),y.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,ut=null,ct=null;y.depth&&(ct=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=y.stencil?lr:cr,ut=y.stencil?ar:Fi);const Pt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};h=this.getBinding(),p=h.createProjectionLayer(Pt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),x=new Rn(p.textureWidth,p.textureHeight,{format:gn,type:Fn,depthTexture:new Hc(p.textureWidth,p.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const st={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Rn(d.framebufferWidth,d.framebufferHeight,{format:gn,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),et.setContext(s),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(B){for(let H=0;H<B.removed.length;H++){const st=B.removed[H],ut=w.indexOf(st);ut>=0&&(w[ut]=null,b[ut].disconnect(st))}for(let H=0;H<B.added.length;H++){const st=B.added[H];let ut=w.indexOf(st);if(ut===-1){for(let Pt=0;Pt<b.length;Pt++)if(Pt>=w.length){w.push(st),ut=Pt;break}else if(w[Pt]===null){w[Pt]=st,ut=Pt;break}if(ut===-1)break}const ct=b[ut];ct&&ct.connect(st)}}const V=new I,Y=new I;function W(B,H,st){V.setFromMatrixPosition(H.matrixWorld),Y.setFromMatrixPosition(st.matrixWorld);const ut=V.distanceTo(Y),ct=H.projectionMatrix.elements,Pt=st.projectionMatrix.elements,Ct=ct[14]/(ct[10]-1),D=ct[14]/(ct[10]+1),rt=(ct[9]+1)/ct[5],Q=(ct[9]-1)/ct[5],tt=(ct[8]-1)/ct[0],ot=(Pt[8]+1)/Pt[0],xt=Ct*tt,ft=Ct*ot,yt=ut/(-tt+ot),$t=yt*-tt;if(H.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX($t),B.translateZ(yt),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),ct[10]===-1)B.projectionMatrix.copy(H.projectionMatrix),B.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{const jt=Ct+yt,P=D+yt,E=xt-$t,j=ft+(ut-$t),nt=rt*D/P*jt,dt=Q*D/P*jt;B.projectionMatrix.makePerspective(E,j,nt,dt,jt,P),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function L(B,H){H===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(H.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let H=B.near,st=B.far;m.texture!==null&&(m.depthNear>0&&(H=m.depthNear),m.depthFar>0&&(st=m.depthFar)),U.near=S.near=M.near=H,U.far=S.far=M.far=st,(F!==U.near||N!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),F=U.near,N=U.far),U.layers.mask=B.layers.mask|6,M.layers.mask=U.layers.mask&3,S.layers.mask=U.layers.mask&5;const ut=B.parent,ct=U.cameras;L(U,ut);for(let Pt=0;Pt<ct.length;Pt++)L(ct[Pt],ut);ct.length===2?W(U,M,S):U.projectionMatrix.copy(M.projectionMatrix),z(B,U,ut)};function z(B,H,st){st===null?B.matrix.copy(H.matrixWorld):(B.matrix.copy(st.matrixWorld),B.matrix.invert(),B.matrix.multiply(H.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(H.projectionMatrix),B.projectionMatrixInverse.copy(H.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=bs*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(B){l=B,p!==null&&(p.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(B){return f[B]};let $=null;function it(B,H){if(u=H.getViewerPose(c||o),g=H,u!==null){const st=u.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let ut=!1;st.length!==U.cameras.length&&(U.cameras.length=0,ut=!0);for(let D=0;D<st.length;D++){const rt=st[D];let Q=null;if(d!==null)Q=d.getViewport(rt);else{const ot=h.getViewSubImage(p,rt);Q=ot.viewport,D===0&&(t.setRenderTargetTextures(x,ot.colorTexture,ot.depthStencilTexture),t.setRenderTarget(x))}let tt=C[D];tt===void 0&&(tt=new Ye,tt.layers.enable(D),tt.viewport=new ae,C[D]=tt),tt.matrix.fromArray(rt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(rt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Q.x,Q.y,Q.width,Q.height),D===0&&(U.matrix.copy(tt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ut===!0&&U.cameras.push(tt)}const ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const D=h.getDepthInformation(st[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(ct&&ct.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let D=0;D<st.length;D++){const rt=st[D].camera;if(rt){let Q=f[rt];Q||(Q=new ih,f[rt]=Q);const tt=h.getCameraImage(rt);Q.sourceTexture=tt}}}}for(let st=0;st<b.length;st++){const ut=w[st],ct=b[st];ut!==null&&ct!==void 0&&ct.update(ut,H,c||o)}$&&$(B,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),g=null}const et=new ph;et.setAnimationLoop(it),this.setAnimationLoop=function(B){$=B},this.dispose=function(){}}}const Ei=new vn,Hg=new se;function Gg(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Ku(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,y,_,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),h(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),p(m,f),f.isMeshPhysicalMaterial&&d(m,f,x)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,y,_):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Pe&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Pe&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const y=t.get(f),_=y.envMap,x=y.envMapRotation;_&&(m.envMap.value=_,Ei.copy(x),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),m.envMapRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(Ei)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,_){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=_*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function d(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Pe&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const y=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wg(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){const x=_.program;n.uniformBlockBinding(y,x)}function c(y,_){let x=s[y.id];x===void 0&&(g(y),x=u(y),s[y.id]=x,y.addEventListener("dispose",m));const b=_.program;n.updateUBOMapping(y,b);const w=t.render.frame;r[y.id]!==w&&(p(y),r[y.id]=w)}function u(y){const _=h();y.__bindingPointIndex=_;const x=i.createBuffer(),b=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){const _=s[y.id],x=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,T=x.length;w<T;w++){const R=Array.isArray(x[w])?x[w]:[x[w]];for(let M=0,S=R.length;M<S;M++){const C=R[M];if(d(C,w,M,b)===!0){const U=C.__offset,F=Array.isArray(C.value)?C.value:[C.value];let N=0;for(let O=0;O<F.length;O++){const G=F[O],Z=v(G);typeof G=="number"||typeof G=="boolean"?(C.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,U+N,C.__data)):G.isMatrix3?(C.__data[0]=G.elements[0],C.__data[1]=G.elements[1],C.__data[2]=G.elements[2],C.__data[3]=0,C.__data[4]=G.elements[3],C.__data[5]=G.elements[4],C.__data[6]=G.elements[5],C.__data[7]=0,C.__data[8]=G.elements[6],C.__data[9]=G.elements[7],C.__data[10]=G.elements[8],C.__data[11]=0):(G.toArray(C.__data,N),N+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,x,b){const w=y.value,T=_+"_"+x;if(b[T]===void 0)return typeof w=="number"||typeof w=="boolean"?b[T]=w:b[T]=w.clone(),!0;{const R=b[T];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return b[T]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function g(y){const _=y.uniforms;let x=0;const b=16;for(let T=0,R=_.length;T<R;T++){const M=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,C=M.length;S<C;S++){const U=M[S],F=Array.isArray(U.value)?U.value:[U.value];for(let N=0,O=F.length;N<O;N++){const G=F[N],Z=v(G),V=x%b,Y=V%Z.boundary,W=V+Y;x+=Y,W!==0&&b-W<Z.storage&&(x+=b-W),U.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=Z.storage}}}const w=x%b;return w>0&&(x+=b-w),y.__size=x,y.__cache={},this}function v(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){const _=y.target;_.removeEventListener("dispose",m);const x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(const y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}class Xg{constructor(t={}){const{canvas:e=jf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,f=null;const y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let b=!1;this._outputColorSpace=sn;let w=0,T=0,R=null,M=-1,S=null;const C=new ae,U=new ae;let F=null;const N=new qt(0);let O=0,G=e.width,Z=e.height,V=1,Y=null,W=null;const L=new ae(0,0,G,Z),z=new ae(0,0,G,Z);let $=!1;const it=new kc;let et=!1,B=!1;const H=new se,st=new I,ut=new ae,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Pt=!1;function Ct(){return R===null?V:1}let D=n;function rt(A,X){return e.getContext(A,X)}try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Cc}`),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),D===null){const X="webgl2";if(D=rt(X,A),D===null)throw rt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Q,tt,ot,xt,ft,yt,$t,jt,P,E,j,nt,dt,at,Ot,Mt,Nt,Ft,mt,Rt,Xt,kt,Tt,Kt;function k(){Q=new e1(D),Q.init(),kt=new zg(D,Q),tt=new jm(D,Q,t,kt),ot=new Ng(D,Q),tt.reversedDepthBuffer&&p&&ot.buffers.depth.setReversed(!0),xt=new s1(D),ft=new Sg,yt=new Fg(D,Q,ot,ft,tt,kt,xt),$t=new Zm(x),jt=new t1(x),P=new up(D),Tt=new qm(D,P),E=new n1(D,P,xt,Tt),j=new o1(D,E,P,xt),mt=new r1(D,tt,yt),Mt=new $m(ft),nt=new Mg(x,$t,jt,Q,tt,Tt,Mt),dt=new Gg(x,ft),at=new wg,Ot=new Pg(Q),Ft=new Xm(x,$t,jt,ot,j,d,l),Nt=new Ig(x,j,tt),Kt=new Wg(D,xt,tt,ot),Rt=new Ym(D,Q,xt),Xt=new i1(D,Q,xt),xt.programs=nt.programs,x.capabilities=tt,x.extensions=Q,x.properties=ft,x.renderLists=at,x.shadowMap=Nt,x.state=ot,x.info=xt}k();const _t=new Vg(x,D);this.xr=_t,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const A=Q.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Q.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(A){A!==void 0&&(V=A,this.setSize(G,Z,!1))},this.getSize=function(A){return A.set(G,Z)},this.setSize=function(A,X,J=!0){if(_t.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=A,Z=X,e.width=Math.floor(A*V),e.height=Math.floor(X*V),J===!0&&(e.style.width=A+"px",e.style.height=X+"px"),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(G*V,Z*V).floor()},this.setDrawingBufferSize=function(A,X,J){G=A,Z=X,V=J,e.width=Math.floor(A*J),e.height=Math.floor(X*J),this.setViewport(0,0,A,X)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(L)},this.setViewport=function(A,X,J,K){A.isVector4?L.set(A.x,A.y,A.z,A.w):L.set(A,X,J,K),ot.viewport(C.copy(L).multiplyScalar(V).round())},this.getScissor=function(A){return A.copy(z)},this.setScissor=function(A,X,J,K){A.isVector4?z.set(A.x,A.y,A.z,A.w):z.set(A,X,J,K),ot.scissor(U.copy(z).multiplyScalar(V).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(A){ot.setScissorTest($=A)},this.setOpaqueSort=function(A){Y=A},this.setTransparentSort=function(A){W=A},this.getClearColor=function(A){return A.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,J=!0){let K=0;if(A){let q=!1;if(R!==null){const vt=R.texture.format;q=vt===Fc||vt===Nc||vt===Uc}if(q){const vt=R.texture.type,At=vt===Fn||vt===Fi||vt===or||vt===ar||vt===Lc||vt===Dc,Ut=Ft.getClearColor(),Lt=Ft.getClearAlpha(),Wt=Ut.r,Yt=Ut.g,Vt=Ut.b;At?(g[0]=Wt,g[1]=Yt,g[2]=Vt,g[3]=Lt,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=Wt,v[1]=Yt,v[2]=Vt,v[3]=Lt,D.clearBufferiv(D.COLOR,0,v))}else K|=D.COLOR_BUFFER_BIT}X&&(K|=D.DEPTH_BUFFER_BIT),J&&(K|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Ft.dispose(),at.dispose(),Ot.dispose(),ft.dispose(),$t.dispose(),jt.dispose(),j.dispose(),Tt.dispose(),Kt.dispose(),nt.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",Cn),_t.removeEventListener("sessionend",sl),xi.stop()};function bt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const A=xt.autoReset,X=Nt.enabled,J=Nt.autoUpdate,K=Nt.needsUpdate,q=Nt.type;k(),xt.autoReset=A,Nt.enabled=X,Nt.autoUpdate=J,Nt.needsUpdate=K,Nt.type=q}function gt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function lt(A){const X=A.target;X.removeEventListener("dispose",lt),zt(X)}function zt(A){Zt(A),ft.remove(A)}function Zt(A){const X=ft.get(A).programs;X!==void 0&&(X.forEach(function(J){nt.releaseProgram(J)}),A.isShaderMaterial&&nt.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,J,K,q,vt){X===null&&(X=ct);const At=q.isMesh&&q.matrixWorld.determinant()<0,Ut=Bh(A,X,J,K,q);ot.setMaterial(K,At);let Lt=J.index,Wt=1;if(K.wireframe===!0){if(Lt=E.getWireframeAttribute(J),Lt===void 0)return;Wt=2}const Yt=J.drawRange,Vt=J.attributes.position;let ie=Yt.start*Wt,he=(Yt.start+Yt.count)*Wt;vt!==null&&(ie=Math.max(ie,vt.start*Wt),he=Math.min(he,(vt.start+vt.count)*Wt)),Lt!==null?(ie=Math.max(ie,0),he=Math.min(he,Lt.count)):Vt!=null&&(ie=Math.max(ie,0),he=Math.min(he,Vt.count));const be=he-ie;if(be<0||be===1/0)return;Tt.setup(q,K,Ut,J,Lt);let ge,de=Rt;if(Lt!==null&&(ge=P.get(Lt),de=Xt,de.setIndex(ge)),q.isMesh)K.wireframe===!0?(ot.setLineWidth(K.wireframeLinewidth*Ct()),de.setMode(D.LINES)):de.setMode(D.TRIANGLES);else if(q.isLine){let Gt=K.linewidth;Gt===void 0&&(Gt=1),ot.setLineWidth(Gt*Ct()),q.isLineSegments?de.setMode(D.LINES):q.isLineLoop?de.setMode(D.LINE_LOOP):de.setMode(D.LINE_STRIP)}else q.isPoints?de.setMode(D.POINTS):q.isSprite&&de.setMode(D.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)ur("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))de.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Gt=q._multiDrawStarts,_e=q._multiDrawCounts,re=q._multiDrawCount,Qe=Lt?P.get(Lt).bytesPerElement:1,Wi=ft.get(K).currentProgram.getUniforms();for(let tn=0;tn<re;tn++)Wi.setValue(D,"_gl_DrawID",tn),de.render(Gt[tn]/Qe,_e[tn])}else if(q.isInstancedMesh)de.renderInstances(ie,be,q.count);else if(J.isInstancedBufferGeometry){const Gt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,_e=Math.min(J.instanceCount,Gt);de.renderInstances(ie,be,_e)}else de.render(ie,be)};function pe(A,X,J){A.transparent===!0&&A.side===we&&A.forceSinglePass===!1?(A.side=Pe,A.needsUpdate=!0,br(A,X,J),A.side=di,A.needsUpdate=!0,br(A,X,J),A.side=we):br(A,X,J)}this.compile=function(A,X,J=null){J===null&&(J=A),f=Ot.get(J),f.init(X),_.push(f),J.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(f.pushLight(q),q.castShadow&&f.pushShadow(q))}),A!==J&&A.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(f.pushLight(q),q.castShadow&&f.pushShadow(q))}),f.setupLights();const K=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const vt=q.material;if(vt)if(Array.isArray(vt))for(let At=0;At<vt.length;At++){const Ut=vt[At];pe(Ut,J,q),K.add(Ut)}else pe(vt,J,q),K.add(vt)}),f=_.pop(),K},this.compileAsync=function(A,X,J=null){const K=this.compile(A,X,J);return new Promise(q=>{function vt(){if(K.forEach(function(At){ft.get(At).currentProgram.isReady()&&K.delete(At)}),K.size===0){q(A);return}setTimeout(vt,10)}Q.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let le=null;function On(A){le&&le(A)}function Cn(){xi.stop()}function sl(){xi.start()}const xi=new ph;xi.setAnimationLoop(On),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(A){le=A,_t.setAnimationLoop(A),A===null?xi.stop():xi.start()},_t.addEventListener("sessionstart",Cn),_t.addEventListener("sessionend",sl),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(X),X=_t.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,X,R),f=Ot.get(A,_.length),f.init(X),_.push(f),H.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),it.setFromProjectionMatrix(H,Un,X.reversedDepth),B=this.localClippingEnabled,et=Mt.init(this.clippingPlanes,B),m=at.get(A,y.length),m.init(),y.push(m),_t.enabled===!0&&_t.isPresenting===!0){const vt=x.xr.getDepthSensingMesh();vt!==null&&ko(vt,X,-1/0,x.sortObjects)}ko(A,X,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(Y,W),Pt=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,Pt&&Ft.addToRenderList(m,A),this.info.render.frame++,et===!0&&Mt.beginShadows();const J=f.state.shadowsArray;Nt.render(J,A,X),et===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=m.opaque,q=m.transmissive;if(f.setupLights(),X.isArrayCamera){const vt=X.cameras;if(q.length>0)for(let At=0,Ut=vt.length;At<Ut;At++){const Lt=vt[At];ol(K,q,A,Lt)}Pt&&Ft.render(A);for(let At=0,Ut=vt.length;At<Ut;At++){const Lt=vt[At];rl(m,A,Lt,Lt.viewport)}}else q.length>0&&ol(K,q,A,X),Pt&&Ft.render(A),rl(m,A,X);R!==null&&T===0&&(yt.updateMultisampleRenderTarget(R),yt.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(x,A,X),Tt.resetDefaultState(),M=-1,S=null,_.pop(),_.length>0?(f=_[_.length-1],et===!0&&Mt.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function ko(A,X,J,K){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)f.pushLight(A),A.castShadow&&f.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||it.intersectsSprite(A)){K&&ut.setFromMatrixPosition(A.matrixWorld).applyMatrix4(H);const At=j.update(A),Ut=A.material;Ut.visible&&m.push(A,At,Ut,J,ut.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||it.intersectsObject(A))){const At=j.update(A),Ut=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ut.copy(A.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),ut.copy(At.boundingSphere.center)),ut.applyMatrix4(A.matrixWorld).applyMatrix4(H)),Array.isArray(Ut)){const Lt=At.groups;for(let Wt=0,Yt=Lt.length;Wt<Yt;Wt++){const Vt=Lt[Wt],ie=Ut[Vt.materialIndex];ie&&ie.visible&&m.push(A,At,ie,J,ut.z,Vt)}}else Ut.visible&&m.push(A,At,Ut,J,ut.z,null)}}const vt=A.children;for(let At=0,Ut=vt.length;At<Ut;At++)ko(vt[At],X,J,K)}function rl(A,X,J,K){const q=A.opaque,vt=A.transmissive,At=A.transparent;f.setupLightsView(J),et===!0&&Mt.setGlobalState(x.clippingPlanes,J),K&&ot.viewport(C.copy(K)),q.length>0&&Sr(q,X,J),vt.length>0&&Sr(vt,X,J),At.length>0&&Sr(At,X,J),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function ol(A,X,J,K){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[K.id]===void 0&&(f.state.transmissionRenderTarget[K.id]=new Rn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?gi:Fn,minFilter:Di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const vt=f.state.transmissionRenderTarget[K.id],At=K.viewport||C;vt.setSize(At.z*x.transmissionResolutionScale,At.w*x.transmissionResolutionScale);const Ut=x.getRenderTarget(),Lt=x.getActiveCubeFace(),Wt=x.getActiveMipmapLevel();x.setRenderTarget(vt),x.getClearColor(N),O=x.getClearAlpha(),O<1&&x.setClearColor(16777215,.5),x.clear(),Pt&&Ft.render(J);const Yt=x.toneMapping;x.toneMapping=ui;const Vt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),f.setupLightsView(K),et===!0&&Mt.setGlobalState(x.clippingPlanes,K),Sr(A,J,K),yt.updateMultisampleRenderTarget(vt),yt.updateRenderTargetMipmap(vt),Q.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let he=0,be=X.length;he<be;he++){const ge=X[he],de=ge.object,Gt=ge.geometry,_e=ge.material,re=ge.group;if(_e.side===we&&de.layers.test(K.layers)){const Qe=_e.side;_e.side=Pe,_e.needsUpdate=!0,al(de,J,K,Gt,_e,re),_e.side=Qe,_e.needsUpdate=!0,ie=!0}}ie===!0&&(yt.updateMultisampleRenderTarget(vt),yt.updateRenderTargetMipmap(vt))}x.setRenderTarget(Ut,Lt,Wt),x.setClearColor(N,O),Vt!==void 0&&(K.viewport=Vt),x.toneMapping=Yt}function Sr(A,X,J){const K=X.isScene===!0?X.overrideMaterial:null;for(let q=0,vt=A.length;q<vt;q++){const At=A[q],Ut=At.object,Lt=At.geometry,Wt=At.group;let Yt=At.material;Yt.allowOverride===!0&&K!==null&&(Yt=K),Ut.layers.test(J.layers)&&al(Ut,X,J,Lt,Yt,Wt)}}function al(A,X,J,K,q,vt){A.onBeforeRender(x,X,J,K,q,vt),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(x,X,J,K,A,vt),q.transparent===!0&&q.side===we&&q.forceSinglePass===!1?(q.side=Pe,q.needsUpdate=!0,x.renderBufferDirect(J,X,K,q,A,vt),q.side=di,q.needsUpdate=!0,x.renderBufferDirect(J,X,K,q,A,vt),q.side=we):x.renderBufferDirect(J,X,K,q,A,vt),A.onAfterRender(x,X,J,K,q,vt)}function br(A,X,J){X.isScene!==!0&&(X=ct);const K=ft.get(A),q=f.state.lights,vt=f.state.shadowsArray,At=q.state.version,Ut=nt.getParameters(A,q.state,vt,X,J),Lt=nt.getProgramCacheKey(Ut);let Wt=K.programs;K.environment=A.isMeshStandardMaterial?X.environment:null,K.fog=X.fog,K.envMap=(A.isMeshStandardMaterial?jt:$t).get(A.envMap||K.environment),K.envMapRotation=K.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,Wt===void 0&&(A.addEventListener("dispose",lt),Wt=new Map,K.programs=Wt);let Yt=Wt.get(Lt);if(Yt!==void 0){if(K.currentProgram===Yt&&K.lightsStateVersion===At)return ll(A,Ut),Yt}else Ut.uniforms=nt.getUniforms(A),A.onBeforeCompile(Ut,x),Yt=nt.acquireProgram(Ut,Lt),Wt.set(Lt,Yt),K.uniforms=Ut.uniforms;const Vt=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Vt.clippingPlanes=Mt.uniform),ll(A,Ut),K.needsLights=Vh(A),K.lightsStateVersion=At,K.needsLights&&(Vt.ambientLightColor.value=q.state.ambient,Vt.lightProbe.value=q.state.probe,Vt.directionalLights.value=q.state.directional,Vt.directionalLightShadows.value=q.state.directionalShadow,Vt.spotLights.value=q.state.spot,Vt.spotLightShadows.value=q.state.spotShadow,Vt.rectAreaLights.value=q.state.rectArea,Vt.ltc_1.value=q.state.rectAreaLTC1,Vt.ltc_2.value=q.state.rectAreaLTC2,Vt.pointLights.value=q.state.point,Vt.pointLightShadows.value=q.state.pointShadow,Vt.hemisphereLights.value=q.state.hemi,Vt.directionalShadowMap.value=q.state.directionalShadowMap,Vt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Vt.spotShadowMap.value=q.state.spotShadowMap,Vt.spotLightMatrix.value=q.state.spotLightMatrix,Vt.spotLightMap.value=q.state.spotLightMap,Vt.pointShadowMap.value=q.state.pointShadowMap,Vt.pointShadowMatrix.value=q.state.pointShadowMatrix),K.currentProgram=Yt,K.uniformsList=null,Yt}function cl(A){if(A.uniformsList===null){const X=A.currentProgram.getUniforms();A.uniformsList=ho.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function ll(A,X){const J=ft.get(A);J.outputColorSpace=X.outputColorSpace,J.batching=X.batching,J.batchingColor=X.batchingColor,J.instancing=X.instancing,J.instancingColor=X.instancingColor,J.instancingMorph=X.instancingMorph,J.skinning=X.skinning,J.morphTargets=X.morphTargets,J.morphNormals=X.morphNormals,J.morphColors=X.morphColors,J.morphTargetsCount=X.morphTargetsCount,J.numClippingPlanes=X.numClippingPlanes,J.numIntersection=X.numClipIntersection,J.vertexAlphas=X.vertexAlphas,J.vertexTangents=X.vertexTangents,J.toneMapping=X.toneMapping}function Bh(A,X,J,K,q){X.isScene!==!0&&(X=ct),yt.resetTextureUnits();const vt=X.fog,At=K.isMeshStandardMaterial?X.environment:null,Ut=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ss,Lt=(K.isMeshStandardMaterial?jt:$t).get(K.envMap||At),Wt=K.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Yt=!!J.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Vt=!!J.morphAttributes.position,ie=!!J.morphAttributes.normal,he=!!J.morphAttributes.color;let be=ui;K.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(be=x.toneMapping);const ge=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,de=ge!==void 0?ge.length:0,Gt=ft.get(K),_e=f.state.lights;if(et===!0&&(B===!0||A!==S)){const Ge=A===S&&K.id===M;Mt.setState(K,A,Ge)}let re=!1;K.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==_e.state.version||Gt.outputColorSpace!==Ut||q.isBatchedMesh&&Gt.batching===!1||!q.isBatchedMesh&&Gt.batching===!0||q.isBatchedMesh&&Gt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Gt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Gt.instancing===!1||!q.isInstancedMesh&&Gt.instancing===!0||q.isSkinnedMesh&&Gt.skinning===!1||!q.isSkinnedMesh&&Gt.skinning===!0||q.isInstancedMesh&&Gt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Gt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Gt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Gt.instancingMorph===!1&&q.morphTexture!==null||Gt.envMap!==Lt||K.fog===!0&&Gt.fog!==vt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==Mt.numPlanes||Gt.numIntersection!==Mt.numIntersection)||Gt.vertexAlphas!==Wt||Gt.vertexTangents!==Yt||Gt.morphTargets!==Vt||Gt.morphNormals!==ie||Gt.morphColors!==he||Gt.toneMapping!==be||Gt.morphTargetsCount!==de)&&(re=!0):(re=!0,Gt.__version=K.version);let Qe=Gt.currentProgram;re===!0&&(Qe=br(K,X,q));let Wi=!1,tn=!1,zs=!1;const ye=Qe.getUniforms(),ln=Gt.uniforms;if(ot.useProgram(Qe.program)&&(Wi=!0,tn=!0,zs=!0),K.id!==M&&(M=K.id,tn=!0),Wi||S!==A){ot.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ye.setValue(D,"projectionMatrix",A.projectionMatrix),ye.setValue(D,"viewMatrix",A.matrixWorldInverse);const $e=ye.map.cameraPosition;$e!==void 0&&$e.setValue(D,st.setFromMatrixPosition(A.matrixWorld)),tt.logarithmicDepthBuffer&&ye.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&ye.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,tn=!0,zs=!0)}if(q.isSkinnedMesh){ye.setOptional(D,q,"bindMatrix"),ye.setOptional(D,q,"bindMatrixInverse");const Ge=q.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),ye.setValue(D,"boneTexture",Ge.boneTexture,yt))}q.isBatchedMesh&&(ye.setOptional(D,q,"batchingTexture"),ye.setValue(D,"batchingTexture",q._matricesTexture,yt),ye.setOptional(D,q,"batchingIdTexture"),ye.setValue(D,"batchingIdTexture",q._indirectTexture,yt),ye.setOptional(D,q,"batchingColorTexture"),q._colorsTexture!==null&&ye.setValue(D,"batchingColorTexture",q._colorsTexture,yt));const un=J.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&mt.update(q,J,Qe),(tn||Gt.receiveShadow!==q.receiveShadow)&&(Gt.receiveShadow=q.receiveShadow,ye.setValue(D,"receiveShadow",q.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(ln.envMap.value=Lt,ln.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&X.environment!==null&&(ln.envMapIntensity.value=X.environmentIntensity),tn&&(ye.setValue(D,"toneMappingExposure",x.toneMappingExposure),Gt.needsLights&&kh(ln,zs),vt&&K.fog===!0&&dt.refreshFogUniforms(ln,vt),dt.refreshMaterialUniforms(ln,K,V,Z,f.state.transmissionRenderTarget[A.id]),ho.upload(D,cl(Gt),ln,yt)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ho.upload(D,cl(Gt),ln,yt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&ye.setValue(D,"center",q.center),ye.setValue(D,"modelViewMatrix",q.modelViewMatrix),ye.setValue(D,"normalMatrix",q.normalMatrix),ye.setValue(D,"modelMatrix",q.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const Ge=K.uniformsGroups;for(let $e=0,Vo=Ge.length;$e<Vo;$e++){const _i=Ge[$e];Kt.update(_i,Qe),Kt.bind(_i,Qe)}}return Qe}function kh(A,X){A.ambientLightColor.needsUpdate=X,A.lightProbe.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function Vh(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,X,J){const K=ft.get(A);K.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),ft.get(A.texture).__webglTexture=X,ft.get(A.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:J,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,X){const J=ft.get(A);J.__webglFramebuffer=X,J.__useDefaultFramebuffer=X===void 0};const Hh=D.createFramebuffer();this.setRenderTarget=function(A,X=0,J=0){R=A,w=X,T=J;let K=!0,q=null,vt=!1,At=!1;if(A){const Lt=ft.get(A);if(Lt.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(D.FRAMEBUFFER,null),K=!1;else if(Lt.__webglFramebuffer===void 0)yt.setupRenderTarget(A);else if(Lt.__hasExternalTextures)yt.rebindTextures(A,ft.get(A.texture).__webglTexture,ft.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Vt=A.depthTexture;if(Lt.__boundDepthTexture!==Vt){if(Vt!==null&&ft.has(Vt)&&(A.width!==Vt.image.width||A.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");yt.setupDepthRenderbuffer(A)}}const Wt=A.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(At=!0);const Yt=ft.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Yt[X])?q=Yt[X][J]:q=Yt[X],vt=!0):A.samples>0&&yt.useMultisampledRTT(A)===!1?q=ft.get(A).__webglMultisampledFramebuffer:Array.isArray(Yt)?q=Yt[J]:q=Yt,C.copy(A.viewport),U.copy(A.scissor),F=A.scissorTest}else C.copy(L).multiplyScalar(V).floor(),U.copy(z).multiplyScalar(V).floor(),F=$;if(J!==0&&(q=Hh),ot.bindFramebuffer(D.FRAMEBUFFER,q)&&K&&ot.drawBuffers(A,q),ot.viewport(C),ot.scissor(U),ot.setScissorTest(F),vt){const Lt=ft.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+X,Lt.__webglTexture,J)}else if(At){const Lt=X;for(let Wt=0;Wt<A.textures.length;Wt++){const Yt=ft.get(A.textures[Wt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Wt,Yt.__webglTexture,J,Lt)}}else if(A!==null&&J!==0){const Lt=ft.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Lt.__webglTexture,J)}M=-1},this.readRenderTargetPixels=function(A,X,J,K,q,vt,At,Ut=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=ft.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(Lt=Lt[At]),Lt){ot.bindFramebuffer(D.FRAMEBUFFER,Lt);try{const Wt=A.textures[Ut],Yt=Wt.format,Vt=Wt.type;if(!tt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-K&&J>=0&&J<=A.height-q&&(A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ut),D.readPixels(X,J,K,q,kt.convert(Yt),kt.convert(Vt),vt))}finally{const Wt=R!==null?ft.get(R).__webglFramebuffer:null;ot.bindFramebuffer(D.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(A,X,J,K,q,vt,At,Ut=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=ft.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(Lt=Lt[At]),Lt)if(X>=0&&X<=A.width-K&&J>=0&&J<=A.height-q){ot.bindFramebuffer(D.FRAMEBUFFER,Lt);const Wt=A.textures[Ut],Yt=Wt.format,Vt=Wt.type;if(!tt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ie=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ie),D.bufferData(D.PIXEL_PACK_BUFFER,vt.byteLength,D.STREAM_READ),A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ut),D.readPixels(X,J,K,q,kt.convert(Yt),kt.convert(Vt),0);const he=R!==null?ft.get(R).__webglFramebuffer:null;ot.bindFramebuffer(D.FRAMEBUFFER,he);const be=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await $f(D,be,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ie),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,vt),D.deleteBuffer(ie),D.deleteSync(be),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,X=null,J=0){const K=Math.pow(2,-J),q=Math.floor(A.image.width*K),vt=Math.floor(A.image.height*K),At=X!==null?X.x:0,Ut=X!==null?X.y:0;yt.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,J,0,0,At,Ut,q,vt),ot.unbindTexture()};const Gh=D.createFramebuffer(),Wh=D.createFramebuffer();this.copyTextureToTexture=function(A,X,J=null,K=null,q=0,vt=null){vt===null&&(q!==0?(ur("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),vt=q,q=0):vt=0);let At,Ut,Lt,Wt,Yt,Vt,ie,he,be;const ge=A.isCompressedTexture?A.mipmaps[vt]:A.image;if(J!==null)At=J.max.x-J.min.x,Ut=J.max.y-J.min.y,Lt=J.isBox3?J.max.z-J.min.z:1,Wt=J.min.x,Yt=J.min.y,Vt=J.isBox3?J.min.z:0;else{const un=Math.pow(2,-q);At=Math.floor(ge.width*un),Ut=Math.floor(ge.height*un),A.isDataArrayTexture?Lt=ge.depth:A.isData3DTexture?Lt=Math.floor(ge.depth*un):Lt=1,Wt=0,Yt=0,Vt=0}K!==null?(ie=K.x,he=K.y,be=K.z):(ie=0,he=0,be=0);const de=kt.convert(X.format),Gt=kt.convert(X.type);let _e;X.isData3DTexture?(yt.setTexture3D(X,0),_e=D.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(yt.setTexture2DArray(X,0),_e=D.TEXTURE_2D_ARRAY):(yt.setTexture2D(X,0),_e=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,X.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,X.unpackAlignment);const re=D.getParameter(D.UNPACK_ROW_LENGTH),Qe=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Wi=D.getParameter(D.UNPACK_SKIP_PIXELS),tn=D.getParameter(D.UNPACK_SKIP_ROWS),zs=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ge.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ge.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Wt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Yt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Vt);const ye=A.isDataArrayTexture||A.isData3DTexture,ln=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){const un=ft.get(A),Ge=ft.get(X),$e=ft.get(un.__renderTarget),Vo=ft.get(Ge.__renderTarget);ot.bindFramebuffer(D.READ_FRAMEBUFFER,$e.__webglFramebuffer),ot.bindFramebuffer(D.DRAW_FRAMEBUFFER,Vo.__webglFramebuffer);for(let _i=0;_i<Lt;_i++)ye&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ft.get(A).__webglTexture,q,Vt+_i),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ft.get(X).__webglTexture,vt,be+_i)),D.blitFramebuffer(Wt,Yt,At,Ut,ie,he,At,Ut,D.DEPTH_BUFFER_BIT,D.NEAREST);ot.bindFramebuffer(D.READ_FRAMEBUFFER,null),ot.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||ft.has(A)){const un=ft.get(A),Ge=ft.get(X);ot.bindFramebuffer(D.READ_FRAMEBUFFER,Gh),ot.bindFramebuffer(D.DRAW_FRAMEBUFFER,Wh);for(let $e=0;$e<Lt;$e++)ye?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,un.__webglTexture,q,Vt+$e):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,un.__webglTexture,q),ln?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ge.__webglTexture,vt,be+$e):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ge.__webglTexture,vt),q!==0?D.blitFramebuffer(Wt,Yt,At,Ut,ie,he,At,Ut,D.COLOR_BUFFER_BIT,D.NEAREST):ln?D.copyTexSubImage3D(_e,vt,ie,he,be+$e,Wt,Yt,At,Ut):D.copyTexSubImage2D(_e,vt,ie,he,Wt,Yt,At,Ut);ot.bindFramebuffer(D.READ_FRAMEBUFFER,null),ot.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ln?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(_e,vt,ie,he,be,At,Ut,Lt,de,Gt,ge.data):X.isCompressedArrayTexture?D.compressedTexSubImage3D(_e,vt,ie,he,be,At,Ut,Lt,de,ge.data):D.texSubImage3D(_e,vt,ie,he,be,At,Ut,Lt,de,Gt,ge):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,vt,ie,he,At,Ut,de,Gt,ge.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,vt,ie,he,ge.width,ge.height,de,ge.data):D.texSubImage2D(D.TEXTURE_2D,vt,ie,he,At,Ut,de,Gt,ge);D.pixelStorei(D.UNPACK_ROW_LENGTH,re),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Qe),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Wi),D.pixelStorei(D.UNPACK_SKIP_ROWS,tn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,zs),vt===0&&X.generateMipmaps&&D.generateMipmap(_e),ot.unbindTexture()},this.initRenderTarget=function(A){ft.get(A).__webglFramebuffer===void 0&&yt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?yt.setTextureCube(A,0):A.isData3DTexture?yt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?yt.setTexture2DArray(A,0):yt.setTexture2D(A,0),ot.unbindTexture()},this.resetState=function(){w=0,T=0,R=null,ot.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}let fo=-1,Qr;const nr=new Map;function _h(i){if(fo!==i&&(fo=i,Qr?.terminate(),nr.clear(),!(typeof Worker>"u")))try{const t=new Worker(new URL("/assets/atelier.worker-C05P8fOC.js",import.meta.url),{type:"module"});Qr=t,t.onmessage=({data:e})=>{Qr!==t||i!==fo||(nr.set(e.model,e),nr.size===2&&(t.terminate(),Qr=void 0))},t.onerror=()=>t.terminate(),t.postMessage(i)}catch{}}function yh(i,t,e){const n=fo===t&&nr.get(i);if(!n)return e(t);const s=new ce;for(const{name:r,array:o,size:a}of n.channels)s.setAttribute(r,new He(o,a));return s.setIndex(new He(n.index,1)),s}function qg(){return nr.get("whale")?.wave}function Mh(i,t){const e=[.031,.022,.016,.013][t],n=.1,s=9.62,r=2.19,o=Math.ceil(1.77/e),a=Math.ceil(2.37/e),l=Math.ceil(1.33/e),c=o*a,u=c*l,h=new Float32Array(u).fill(1);function p([f,y,_,x],[b,w,T,R],M,S=1){const C=Math.max(x,R)+M+e*4,U=b-f,F=w-y,N=(T-_)/S,O=1/(U*U+F*F+N*N),G=(it,et,B)=>Math.max(0,Math.floor((Math.min(it,et)-C-B)/e)),Z=(it,et,B,H)=>Math.min(H,Math.ceil((Math.max(it,et)+C-B)/e)),V=G(f,b,n),Y=G(y,w,s),W=G(_,T,r),L=Z(f,b,n,o),z=Z(y,w,s,a),$=Z(_,T,r,l);for(let it=W;it<$;it++)for(let et=Y;et<z;et++){const B=s+et*e-y,H=(r+it*e-_)/S;let st=it*c+et*o+V;for(let ut=V;ut<L;ut++,st++){const ct=n+ut*e-f,Pt=Math.min(1,Math.max(0,(ct*U+B*F+H*N)*O)),Ct=Math.hypot(ct-Pt*U,B-Pt*F,H-Pt*N)-x-Pt*(R-x),D=h[st],rt=Math.max(0,M-Math.abs(D-Ct));h[st]=Math.min(D,Ct)-rt*rt*.25/M}}}p([1.322,10.015,2.94,.202],[1.151,10.341,2.985,.267],.061,.774),p([1.151,10.34,2.985,.261],[1.039,10.536,3.015,.279],.095,.604),p([.802,10.51,2.987,.142],[1.207,10.68,3.013,.148],.107,.88),p([1.22,10.266,2.913,.16],[1.44,10.482,2.783,.118],.096),p([1.44,10.482,2.783,.118],[1.469,10.71,2.669,.094],.034),p([1.469,10.71,2.669,.094],[1.417,10.88,2.577,.086],.027),p([1.417,10.88,2.577,.086],[1.304,11.002,2.53,.078],.017);for(let f=0;f<4;f++){const y=.67+.169*f,_=10.626+.072*f,x=3.03-.027*Math.abs(f-1.35),b=[.485,.709,.847,.818][f],w=[.069,.078,.086,.083][f],T=(f-1.5)*.078-.28,R=[-.515,-.456,-.39,-.234][f],M=[y,_,x,w*1.17],S=[y+T*.48,_+b*.509,x+R*.091,w*1.014],C=[y+T*.805,_+b*.785,x+R*.5,w*.867],U=[y+T,_+b,x+R,w*.76];p([y*.73+.451,10.356,3.029,.105],M,.086),p(M,[y+T*.283,_+b*.34,x+R*.041,w*.88],.049),p([y+T*.283,_+b*.34,x+R*.041,w*.871],S,.012),p(S,C,.017,.94),p(C,U,.012,.96)}const d=new Int32Array(u).fill(-1),g=[1,o,c],v=[0,1,o,o+1,c,c+1,c+o,c+o+1],m=i.faces;for(let f=1;f<l-2;f++)for(let y=1;y<a-2;y++)for(let _=1;_<o-2;_++){const x=_+y*o+f*c;if(Math.abs(h[x])>e*3.6)continue;let b=0,w=0,T=0,R=0,M=0,S=0,C=0;for(let N=0;N<8;N++){const O=x+v[N],G=h[O];for(let Z=0;Z<3;Z++)if(!(N&1<<Z)){const V=O+g[Z],Y=h[V];if(G<0==Y<0)continue;const W=G/(G-Y);w+=(N&1)+(Z===0?W:0),T+=(N>>1&1)+(Z===1?W:0),R+=(N>>2)+(Z===2?W:0),M+=(h[O+1]-h[O-1])*(1-W)+(h[V+1]-h[V-1])*W,S+=(h[O+o]-h[O-o])*(1-W)+(h[V+o]-h[V-o])*W,C+=(h[O+c]-h[O-c])*(1-W)+(h[V+c]-h[V-c])*W,b++}}if(!b)continue;const U=d[x]=i.positions.length/3,F=Math.hypot(M,S,C)||1;i.positions.push(n+e*(_+w/b),s+e*(y+T/b),r+e*(f+R/b)),i.normals.push(M/F,S/F,C/F),i.origins.push(0,12,1,.4),i.shades.push(1,1);for(let N=0;N<3;N++){const O=h[x]<0;if(h[x+g[N]]<0===O)continue;const G=g[(N+(O?1:2))%3],Z=g[(N+(O?2:1))%3],V=d[x-G],Y=d[x-Z],W=d[x-G-Z];V>=0&&Y>=0&&W>=0&&m.push(U,V,W,W,Y,U)}}}const Yg=Object.freeze(Object.defineProperty({__proto__:null,carveHand:Mh},Symbol.toStringTag,{value:"Module"})),ke=[["entrance","THE LAST STONE","重力的遗迹",22.5,22.5,32,14],["silver","SILVER CONSCIOUSNESS","银色意识",22,25,22,20],["ocean","THE VERTICAL OCEAN","垂直海洋",25,38,40,14],["staircase","THE IMPOSSIBLE STAIRCASE","不可能的阶梯",24,27,33,14],["liquid","LIQUID LIFE","液态生命",22,24,29,12],["rain","REVERSE RAIN","逆行之雨",22,25,46,16],["sculpture","THE FRACTURED SELF","破碎的人",21,26,32,38],["universe","THE EVENT HORIZON","宇宙之门",33,40,68,0],["secret","THE WEIGHT OF LIGHT","光的重量",16,16,20,0]],Sn=[0];for(let i=1;i<8;i++)Sn.push(Sn[i-1]-ke[i-1][4]-ke[i-1][6]-ke[i][4]);Sn.push(0);const vi={speed:1,exposure:[1.02,.94,.89,.91,.97,1.12,.94,.94,1.04],grain:.013,basalt:3749430,shadow:[512,1024,2048,4096],reflection:[384,640,1100,1640],scale:[.64,.84,1,1.25]};function Ke(i){return()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296}const{sin:Me,cos:Nn,abs:tl,exp:jg,PI:Sh}=Math,el=2*Sh,Ui=I,Ni=Jt.smoothstep,wt=(i,t)=>jg(-i*i/(t*t));function ps(i,t){const e=i.length-1,n=Math.min(e-1e-6,Math.max(0,t*e)),s=Math.floor(n),r=n-s,o=i[Math.max(s-1,0)],a=i[s],l=i[s+1],c=i[Math.min(s+2,e)];function u(h){const p=o[h],d=a[h],g=l[h],v=c[h];return d+.5*r*(g-p+r*(2*p-5*d+4*g-v+r*(3*(d-g)+v-p)))}return[u(0),u(1),u(2),u(3),u(4)]}const bh=new vn(.473,-.089,-.156,"YXZ"),$g=new Ds().setFromEuler(bh).invert();function Zg(i){const{x:t,y:e,z:n}=i.clone().sub(Eh).applyQuaternion($g).divideScalar(1.041);if(n<.24)return .88;const s=tl(t),r=(s-.313)/.159,o=Math.max(0,1-r*r),a=e+.044+.022*o-.019*r+t*.015,l=e+.592-.008*wt(s-.063,.045)+.019*(s/.254)**2;return(1-(.25*wt(e,.135)*wt(r,1.29)+.55*wt(a,.016)*wt(r*r,.83)+.09*wt(a-.092,.035)*wt(r,.98)+.57*wt(s-.099,.042)*wt(e+.382-.165*(s-.1),.025)+.51*wt(l,.017)*wt((s/.215)**2,.98)+.21*wt(s-.203,.038)*wt(e+.611,.044)))*(.79+.21*Ni(n,.28,.81))*(1-.17*Ni(e,.42,1.04))}function wh(i,t){const e=i*el,n=e-.54*Me(e),[s,r,o,a,l]=ps(Kg,t),c=s+a*Me(n),u=tl(c),h=Nn(n);let p=o+l*h;if(h>0){const d=r-.143+1.04*(u-.36)**2,g=(u-.313)/.159,v=Math.max(0,1-g*g),m=r+.044+.022*v-.019*g+c*.015,f=wt(g,1.11),y=r+.592-.008*wt(u-.063,.045)+.019*(u/.254)**2;let _=.108*wt(u-.47,.242)*wt(r+.021,.59);_+=.05*wt(d+.018*Nn(8*c),.099)*wt(u-.31,.247),_-=.084*wt(r-.004,.19)*wt(u-.31,.214),_-=.043*wt(u-.57,.089)*wt(r-.06,.116),_+=.078*f*wt(m-.036,.128),_-=.008*f*wt(m-.101-.012*v,.038),_+=.005*f*wt(m+.04,.065),_-=.009*wt(g,.93)*wt(m,.017),_-=.008*wt(u-.154,.034)*wt(r+.065,.028),_+=.055*wt(r+.229,.244)*wt(u-.399,.252),_-=.013*wt(u-.486,.165)*wt(r+.451,.172),_+=(.163-.084*r)*wt(u,.098)*wt(r+.129,.256),_+=.104*wt(u,.083)*wt(r+.312,.078),_+=.035*wt(u,.033)*wt(r+.395,.045),_+=.079*wt(u-.111,.06)*wt(r+.348,.051),_-=.032*wt(u-.099,.036)*wt(r+.383-.165*(u-.1),.021),_-=.013*wt(u-.166,.022)*wt(r+.345,.058),_+=.016*wt(u-.046,.029)*wt(r+.47,.063),_-=.015*wt(u-.172+.398*(r+.417),.029)*wt(r+.484,.109),_+=.042*wt(y-.042,.048)*wt(u,.193),_+=.053*wt(y+.047,.046)*wt(u,.186),_-=.012*wt(y,.017)*wt(u,.206),_-=.012*wt(u-.205,.036)*wt(r+.609,.036),_-=.019*wt(r+.708,.054)*wt(u,.172),_+=.085*wt(r+.82,.133)*wt(u,.236),p+=_*Ni(h,.05,.5)}return Jg(c,r,p)}const Eh=new Ui(.058,13.121,1.104),Jg=(i,t,e)=>new Ui(i,t,e).multiplyScalar(1.041).applyEuler(bh).add(Eh),Kg=[[0,-1.015,.51,.004,.005],[0,-.977,.51,.174,.186],[0,-.91,.398,.313,.316],[0,-.81,.288,.433,.452],[0,-.7,.205,.514,.575],[0,-.6,.145,.556,.674],[0,-.49,.092,.593,.742],[0,-.39,.028,.624,.815],[0,-.26,-.026,.665,.895],[0,-.13,-.05,.688,.937],[0,0,-.07,.687,.969],[0,.111,-.08,.68,.985],[0,.24,-.085,.7,.961],[0,.39,-.088,.712,.932],[0,.54,-.095,.701,.892],[0,.709,-.094,.645,.808],[0,.858,-.09,.534,.68],[0,.989,-.08,.39,.5],[0,1.078,-.08,.208,.27],[0,1.11,-.084,.003,.004]],Qg=[[0,.02,.05,2.06,1.65],[-.04,.25,.04,1.88,1.58],[-.16,.91,.08,1.78,1.5],[-.21,1.94,.09,1.64,1.41],[-.29,3.04,.05,1.58,1.36],[-.32,4.02,0,1.57,1.31],[-.33,5.14,-.086,1.57,1.24],[-.32,6.23,-.12,1.52,1.2],[-.31,7.1,-.13,1.5,1.15],[-.21,7.9,-.14,1.37,1.11],[-.16,8.64,-.13,1.26,.966],[-.11,9.32,-.05,1.39,1.01],[-.07,10,.13,1.58,1.07],[0,10.78,.22,1.78,1.08],[.06,11.36,.27,1.99,1.04],[.08,11.72,.27,1.91,.98],[.08,11.97,.29,1.31,.81],[.08,12.09,.36,.68,.62],[.08,12.1,.38,.38,.36]];function tv(i,t){const e=i*el,n=Nn(e),s=Me(e),[r,o,a,l,c]=ps(Qg,t),u=Ni(o,5,10),h=e+.034*o+.09*Me(3*e+.31*o)+.16*u*s+.075*n*Nn(o*.92),p=.163*Me(11*h)+.075*Nn(18*h+1.41)+.045*Me(25*h+1.5),d=wt(o-4,.98)*wt(s+.34,.48)*Math.max(n,0),g=.1*Me(7*e+o*.35)+.058*Me(14*e-o*.4),v=o-10.17+1.35*s+.51*n+.19*Me(e*2+o*.5),m=v+.13*Me(e*2+v*.71),f=(.21*wt(m-.78,.2)+.21*wt(m-.19,.206)+.14*wt(m+.43,.28)+.14*wt(m+1.15,.31)+.17*wt(m+1.76,.24))*(.55+.45*n),y=Math.max(-n,0),_=o-3.9-2.34*s*s-.92*s-.32*Me(2*e+o*.33),x=wt(_,.56)*.222-.095*wt(_+.53,.19)+.21*wt(_+1.33,.41)+.152*wt(_-1.23,.31),b=wt(o-1,.88)*(.25+.38*y),w=.271*wt(o-5,2.3)*Ni(s,-.16,.92),T=.24*wt(o-8.2-3.45*s*s+.4*s,.32)+.28*wt(o-9.7-2*s*s,.42),R=p*(1-u*.89)*(1-.95*d)+g*(1-u)+f*u+n*n*.64*x+b+w+y*T;return new Ui(r+s*(l+R)-.23*wt(o-6,1.43),o+.18*u*s-.36*u*n+Ni(1-o,0,1)*.058*(1+Me(9*e)),a+n*(c+R+u*(.14+.07*Me(e*5)))+.238*d+.16*u*s)}function ri(i,t=0,e=new Ui(0,0,1)){return(n,s)=>{const r=el*n,[o,a,l,c,u]=ps(i,s),h=ps(i,s-.003),p=ps(i,s+.003),d=new Ui(p[0]-h[0],p[1]-h[1],p[2]-h[2]).normalize(),g=d.clone().cross(e).normalize(),v=g.clone().cross(d),m=1+t*(.085*Me(6*r+s*2.19+Nn(s*5.4))+.037*Me(13*r+s)+.071*Me(18*s+Nn(r)*3.7)+.044*Nn(31*s+Me(r*2.4)));return new Ui(o,a,l).addScaledVector(g,Math.max(.003,c)*Me(r)*m).addScaledVector(v,Math.max(.003,u)*Nn(r)*m)}}class ev{constructor(t){this.quality=t}quality;positions=[];normals=[];faces=[];origins=[];shades=[];random=Ke(231);surface(t,e,n,s,r=0,o=1){const a=this.random;this.quality===0&&(e=Math.ceil(e*.78),n=Math.ceil(n*.78));const l=[];for(let f=0;f<n;f++)for(let y=0;y<e;y++)l.push({x:y+.07+a()*.86,y:f+.07+a()*.86});const c=o===2?4:2,u=e*c,h=n*c,p=[],d=[];for(let f=0;f<=h;f++)for(let y=0;y<u;y++)p.push(t(y/u,f/h));for(let f=0;f<=h;f++)for(let y=0;y<u;y++){const _=f*u+y,x=p[y===u-1?_+1-u:_+1].clone().sub(p[y===0?_-1+u:_-1]),b=p[f===h?_:_+u].clone().sub(p[f===0?_:_-u]);d.push(x.cross(b).normalize())}function g(f,y,_){f=(f*c+u)%u,y=Jt.clamp(y*c,0,h-1e-6);const x=Math.floor(f),b=Math.floor(y),w=b*u+x,T=w+(x===u-1?1-u:1);return _[w].clone().lerp(_[T],f-x).lerp(_[w+u].clone().lerp(_[T+u],f-x),y-b)}const v=o===2&&this.quality>0?2:1,m=v;for(let f=0;f<n;f++)for(let y=0;y<e;y++){const _=l[f*e+y],{x,y:b}=_;let w=[{x:x-2,y:Math.max(0,b-2)},{x:x+2,y:Math.max(0,b-2)},{x:x+2,y:Math.min(n,b+2)},{x:x-2,y:Math.min(n,b+2)}];for(let L=Math.max(0,f-2);L<=Math.min(f+2,n-1);L++)for(let z=y-2;z<=y+2;z++){if(z===y&&L===f)continue;const $=l[L*e+(z+e)%e],it=$.x-x+(z<0?-e:z>=e?e:0),et=$.y-b,B=.5*(it*it+et*et),H=[];let st=w[w.length-1],ut=(st.x-x)*it+(st.y-b)*et-B;for(const ct of w){const Pt=(ct.x-x)*it+(ct.y-b)*et-B;if(ut>0!=Pt>0){const Ct=ut/(ut-Pt);H.push({x:st.x+Ct*(ct.x-st.x),y:st.y+Ct*(ct.y-st.y)})}Pt<=0&&H.push(ct),st=ct,ut=Pt}w=H}const T=g(x,b,p),R=g(x,b,d).normalize(),M=.979+a()*.032,S=a(),C=s*(.58+a()*.73),U=.9998,F=(L,z,$)=>{const it=this.positions.length/3;return this.positions.push(L.x,L.y,L.z),this.normals.push(z.x,z.y,z.z),this.origins.push(T.x,T.y,T.z,S),this.shades.push($*M,3),it},N=F(T,R,1),O=[],G=[],Z=w.length*v,V=g(x+e*.5,b,p).sub(T).normalize(),Y=T.clone().addScaledVector(V,C);for(let L=1;L<=m;L++){const z=N+1+(L-1)*Z;for(let $=0;$<Z;$++){const it=Math.floor($/v),et=w[it],B=w[(it+1)%w.length],H=$%v/v,st=L*U/m,ut=x+(et.x-x+H*(B.x-et.x))*st,ct=b+(et.y-b+H*(B.y-et.y))*st,Pt=g(ut,ct,p),Ct=g(ut,ct,d).normalize(),D=F(Pt,Ct,L===m?.997:1),rt=z+($+1)%Z;L===1?this.faces.push(N,D,rt):this.faces.push(D-Z,D,rt,rt,rt-Z,D-Z),L===m&&(O.push(Pt),G.push(Pt.clone().lerp(T,.125).addScaledVector(V,C)))}}const W=F(Y,R.clone().negate(),.46);for(let L=0;L<Z;L++){const z=(L+1)%Z,$=O[L],it=O[z],et=G[L],B=G[z],H=et.clone().sub($).cross(it.clone().sub($)).normalize(),st=F($,H,.65);F(et,H,.52),F(B,H,.52),F(it,H,.65),this.faces.push(st,st+1,st+2,st,st+2,st+3,W,st+2,st+1)}}}solid(t,e,n,s=0){const r=[.56,.8,1,1.1][this.quality];e=Math.ceil(e*r),n=Math.ceil(n*r);const o=this.positions.length/3,a=[];for(let l=0;l<=n;l++)for(let c=0;c<e;c++)a.push(t(c/e,l/n));for(let l=0;l<=n;l++)for(let c=0;c<e;c++){const u=c+l*e,h=c===e-1?u+1-e:u+1,p=a[h].clone().sub(a[c===0?u+e-1:u-1]),d=a[l===n?u:u+e].clone().sub(a[l===0?u:u-e]),g=p.cross(d).normalize(),v=a[u];this.positions.push(v.x,v.y,v.z),this.normals.push(g.x,g.y,g.z),this.origins.push(0,12,1,.4),this.shades.push(t===wh?Zg(v):1,s),l<n&&this.faces.push(o+u,o+h,o+u+e,o+u+e,o+h,o+h+e)}}mantle(){const t=[[.038,14.29,2.138,1.007,10.05],[.022,14.377,1.922,1.057,9.795],[-.012,14.36,1.63,1.061,9.58],[.004,14.281,1.3,1.12,9.442],[.037,14.254,.95,1.157,9.367],[.056,14.157,.569,1.16,9.54],[.085,13.974,.254,1.154,9.315],[.116,13.662,-.011,1.23,9.26],[.13,13.176,-.274,1.085,10.31],[.14,12.432,-.444,.827,11.257],[.14,11.825,-.578,.063,11.68]],e=[62,78,112,134][this.quality],n=[34,42,50,64][this.quality],s=(a,l,c)=>{const[u,h,p,d,g]=ps(t,l),v=a*2-1,m=tl(v),f=Math.min(1,m*2.31),y=Math.max(0,(m-.4329)/.5671),_=Me(f*Sh*.5),x=f*f*(.836+.164*f),b=_*_*Ni(m,.08,.72),w=.084*Me(l*17+v*2.4)+.049*Me(l*34-1.6*v)+.021*Nn(l*56+v*4),T=(d+c*.06)*_+.666*y**1.22-.243*v*y+b*(w+.086*v),R=h+.064*c-.985*x-(h-g-.985)*y-.117*v+.034*Me(l*16+m*3);return new Ui(u+Math.sign(v)*T,R,p-.123*v-.137*_*_-.266*y+.122*y*Me(14*l+v)+.06*y*v)},r=this.positions.length/3,o=(e+1)*(n+1);for(let a=0;a<2;a++)for(let l=0;l<=n;l++)for(let c=0;c<=e;c++){const u=c/e,h=l/n,p=1-2*a,d=s(u,h,p),g=s(u+.001,h,p).sub(s(u-.001,h,p)).cross(s(u,h+.001,p).sub(s(u,h-.001,p))).normalize().multiplyScalar(p);this.positions.push(d.x,d.y,d.z),this.normals.push(g.x,g.y,g.z),this.origins.push(0,12,1,.4),this.shades.push(a?.31:1.09,2);const v=r+a*o+l*(e+1)+c,m=v+e+1;if(l<n&&c<e&&(a===0?this.faces.push(v,v+1,m,m,v+1,m+1):this.faces.push(v,m,v+1,m,m+1,v+1)),a===0){const f=(y,_)=>this.faces.push(y,y+o,_,_,y+o,_+o);!l&&c<e&&f(v,v+1),l===n&&c<e&&f(v+1,v),!c&&l<n&&f(m,v),c===e&&l<n&&f(v,m)}}}geometry(){const t=new ce;return t.setAttribute("position",new Ht(this.positions,3)),t.setAttribute("normal",new Ht(this.normals,3)),t.setAttribute("origin",new Ht(this.origins,4)),t.setAttribute("shade",new Ht(this.shades,2)),t.setIndex(this.faces),t}}function Th(i){const t=new ev(i);t.surface(tv,46,36,.32,0,2),t.solid(ri([[-.04,11.24,.27,.73,.7],[0,11.68,.36,.68,.65],[.03,12.1,.52,.55,.58],[.03,12.47,.65,.51,.56],[.09,13.03,.87,.55,.56]]),48,32),t.solid(wh,244,204),t.mantle(),t.surface(ri([[2.04,7.65,1.18,.08,.12],[2.13,7.89,1.38,.56,.65],[2.18,8.33,1.37,.72,.89],[2.22,9.05,1.13,.589,.79],[2.18,10.14,.84,.545,.763],[2.04,11.12,.68,.74,.81],[1.82,11.66,.57,.615,.69],[1.51,11.92,.48,.34,.33],[1.22,11.97,.45,.07,.09]],1),19,14,.17,0,2),t.surface(ri([[-1.63,7.07,.82,.19,.15],[-1.82,7.43,.97,.65,.7],[-1.86,8.11,.99,.79,.94],[-1.96,8.99,.72,.61,.87],[-1.99,10.05,.48,.57,.79],[-1.93,10.91,.41,.621,.643],[-1.74,11.38,.39,.53,.56],[-1.23,11.59,.3,.31,.35],[-.65,11.56,.27,.12,.15]],1.05),18,13,.205,0,2),t.surface(ri([[-2.27,8,.99,.22,.35],[-1.94,7.96,1.25,.69,.66],[-1.44,7.82,1.56,.76,.67],[-.81,7.62,1.68,.7,.65],[-.23,7.55,1.74,.61,.56],[.36,7.65,1.74,.59,.515],[.67,7.72,1.77,.52,.46],[.77,7.77,1.74,.11,.22]],1),16,12,.166,0,2),t.solid(ri([[.42,7.7,1.78,.22,.195],[.88,7.73,1.82,.228,.197],[1.18,7.69,1.85,.25,.314],[1.58,7.67,1.88,.259,.354],[1.77,7.69,1.88,.177,.304],[1.89,7.71,1.81,.047,.197]]),28,32,0);for(let e=0;e<4;e++){const n=1.65+e*.165,s=[.53,.67,.71,.61][e];t.solid(ri([[1.63,7.65,n,.085,.084],[1.86,7.7,n,.089,.081],[1.7+.79*s,7.82,n+.14,.077,.075],[1.73+s,8,n+.22,.071,.071],[1.73+s,8.095,n+.28,.013,.013]]),28,32,0)}return t.solid(ri([[1.18,7.77,2.07,.128,.108],[1.33,7.89,2.186,.123,.112],[1.55,8.03,2.3,.11,.085],[1.72,8.19,2.37,.08,.073],[1.77,8.22,2.37,.009,.006]]),28,32,0),t.solid(ri([[2.09,8.16,1.83,.07,.1],[2.08,8.29,1.94,.395,.367],[1.94,8.68,2.24,.429,.413],[1.75,9.08,2.55,.389,.37],[1.55,9.47,2.76,.31,.304],[1.38,9.85,2.884,.257,.27],[1.29,10.12,2.97,.247,.217],[1.25,10.22,2.99,.161,.131]]),28,32,1),Mh(t,i),t.geometry()}const nv=Object.freeze(Object.defineProperty({__proto__:null,createFigure:Th},Symbol.toStringTag,{value:"Module"})),Ah=Math.sqrt(3),iv=.5*(Ah-1),qs=(3-Ah)/6,sv=1/3,Pn=1/6,ir=i=>Math.floor(i)|0,xu=new Float64Array([1,1,-1,1,1,-1,-1,-1,1,0,-1,0,1,0,-1,0,0,1,0,-1,0,1,0,-1]),ba=new Float64Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]);function rv(i=Math.random){const t=Ch(i),e=new Float64Array(t).map(s=>xu[s%12*2]),n=new Float64Array(t).map(s=>xu[s%12*2+1]);return function(r,o){let a=0,l=0,c=0;const u=(r+o)*iv,h=ir(r+u),p=ir(o+u),d=(h+p)*qs,g=h-d,v=p-d,m=r-g,f=o-v;let y,_;m>f?(y=1,_=0):(y=0,_=1);const x=m-y+qs,b=f-_+qs,w=m-1+2*qs,T=f-1+2*qs,R=h&255,M=p&255;let S=.5-m*m-f*f;if(S>=0){const F=R+t[M],N=e[F],O=n[F];S*=S,a=S*S*(N*m+O*f)}let C=.5-x*x-b*b;if(C>=0){const F=R+y+t[M+_],N=e[F],O=n[F];C*=C,l=C*C*(N*x+O*b)}let U=.5-w*w-T*T;if(U>=0){const F=R+1+t[M+1],N=e[F],O=n[F];U*=U,c=U*U*(N*w+O*T)}return 70*(a+l+c)}}function Rh(i=Math.random){const t=Ch(i),e=new Float64Array(t).map(r=>ba[r%12*3]),n=new Float64Array(t).map(r=>ba[r%12*3+1]),s=new Float64Array(t).map(r=>ba[r%12*3+2]);return function(o,a,l){let c,u,h,p;const d=(o+a+l)*sv,g=ir(o+d),v=ir(a+d),m=ir(l+d),f=(g+v+m)*Pn,y=g-f,_=v-f,x=m-f,b=o-y,w=a-_,T=l-x;let R,M,S,C,U,F;b>=w?w>=T?(R=1,M=0,S=0,C=1,U=1,F=0):b>=T?(R=1,M=0,S=0,C=1,U=0,F=1):(R=0,M=0,S=1,C=1,U=0,F=1):w<T?(R=0,M=0,S=1,C=0,U=1,F=1):b<T?(R=0,M=1,S=0,C=0,U=1,F=1):(R=0,M=1,S=0,C=1,U=1,F=0);const N=b-R+Pn,O=w-M+Pn,G=T-S+Pn,Z=b-C+2*Pn,V=w-U+2*Pn,Y=T-F+2*Pn,W=b-1+3*Pn,L=w-1+3*Pn,z=T-1+3*Pn,$=g&255,it=v&255,et=m&255;let B=.6-b*b-w*w-T*T;if(B<0)c=0;else{const ct=$+t[it+t[et]];B*=B,c=B*B*(e[ct]*b+n[ct]*w+s[ct]*T)}let H=.6-N*N-O*O-G*G;if(H<0)u=0;else{const ct=$+R+t[it+M+t[et+S]];H*=H,u=H*H*(e[ct]*N+n[ct]*O+s[ct]*G)}let st=.6-Z*Z-V*V-Y*Y;if(st<0)h=0;else{const ct=$+C+t[it+U+t[et+F]];st*=st,h=st*st*(e[ct]*Z+n[ct]*V+s[ct]*Y)}let ut=.6-W*W-L*L-z*z;if(ut<0)p=0;else{const ct=$+1+t[it+1+t[et+1]];ut*=ut,p=ut*ut*(e[ct]*W+n[ct]*L+s[ct]*z)}return 32*(c+u+h+p)}}function Ch(i){const e=new Uint8Array(512);for(let n=0;n<512/2;n++)e[n]=n;for(let n=0;n<512/2-1;n++){const s=n+~~(i()*(256-n)),r=e[n];e[n]=e[s],e[s]=r}for(let n=256;n<512;n++)e[n]=e[n-256];return e}function ov(){const t=new Uint8Array(1048576),e=Ke(10),n=rv(e);for(let r=0;r<512;r++)for(let o=0;o<512;o++){let a=function(h,p=1){let d=l*h,g=c*h*p;return(n(d,g)*(1-l)+n(d-h,g)*l)*(1-c)+(n(d,g-h*p)*(1-l)+n(d-h,g-h*p)*l)*c};const l=o/512,c=r/512,u=(o+r*512)*4;t[u]=124+a(4)*52+a(11)*29+a(25)*22+a(60)*18+a(127)*17,t[u+1]=130+a(35,.13)*45+a(192,.125)*24,t[u+2]=e()<.015?4:80+e()*150,t[u+3]=255}const s=new Lo(t,512,512);return s.wrapS=s.wrapT=rr,s.generateMipmaps=!0,s.magFilter=mn,s.minFilter=Nu,s.needsUpdate=!0,s}const Us=ov();function po(i,t=!1){const e=new Be({color:i,roughness:t?.54:.84});return e.customProgramCacheKey=()=>t?"paving":"cement",e.onBeforeCompile=n=>{n.uniforms.stone={value:Us},n.vertexShader=`varying vec3 cp; varying vec3 cn;
`+n.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
   cp=(modelMatrix*vec4(transformed,1.)).xyz; cn=mat3(modelMatrix)*normal;`),n.fragmentShader=`varying vec3 cp; varying vec3 cn; uniform sampler2D stone;
`+n.fragmentShader.replace("#include <map_fragment>",`
   vec3 ac=abs(normalize(cn));
   vec2 st=ac.y>.7?cp.xz:vec2(ac.z>.707?cp.x:cp.z,cp.y);
   vec3 agg=texture2D(stone,st*.318).rgb;
   vec3 fine=texture2D(stone,st*1.14).rgb;
   float cloud=texture2D(stone,st*.063).r;
   float bleach=texture2D(stone,st*vec2(.101,.016)+vec2(0.,cloud*.08)).g;
   float porosity=texture2D(stone,st*.75+cloud*.019).b;
   vec2 spacing=${t?"vec2(2.4,2.4)":"vec2(2.4,1.2)"};
   vec2 cell=(st+vec2(1.2,0.))/spacing;
   vec2 edge=(.5-abs(fract(cell)-.5))*spacing;
   float seam=min(edge.x,edge.y);
   float width=max(.001,length(fwidth(st))*.39);
   float lightness=1.+dot(agg-.5,vec3(.29,.14,.19))+dot(fine-.5,vec3(.15,.04,.24))+(cloud-.5)*.43;
   lightness+=.065*(fract(sin(dot(floor(cell),vec2(21.37,57.19)))*145.51)-.5);
   lightness-=.68*(1.-smoothstep(.0,.006+width,seam))*.019/(.019+width);
   lightness+=.11*(1.-smoothstep(.0,.004+width,abs(seam-.009)))*.01/(width+.01);
   ${t?"":`
    vec2 uv=fract(cell*2.)-.5;
    uv.y=fract(cell.y+.5)-.5;
    uv.y=abs(uv.y)-.226;
    float bolt=length(uv*1.2);
    lightness-=(.6-.25*uv.y/.02)*(1.-smoothstep(.016-width,.021+width,bolt))*.021/(width+.021);
    lightness-=.18*exp(-bolt*26.);
    lightness*=.71+.29*smoothstep(0.,.8,abs(cp.y));
   `}
   float aggregate=(agg.r-.5)*.44+(bleach-.5)*.4+(cloud-.5)*.21;
   float pores=1.-smoothstep(.06,.36,porosity);
   diffuseColor.rgb*=max(.08,lightness+.28*aggregate-.38*pores)*mix(vec3(.925,.975,1.04),vec3(1.08,1.022,.955),clamp(aggregate*2.7+.5,0.,1.));
   diffuseColor.rgb*=mix(.48,1.,smoothstep(0.,.12+.16*cloud,abs(cp.y))+0.)+(ac.y>.9&&abs(cp.y)<.015?.52:0.);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
           float relief=(agg.r*.55+fine.b*.24+.14*bleach-.78*pores)*.00125;
           vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
           vec3 slope=(cross(dy,normal)*dFdx(relief)+cross(normal,dx)*dFdy(relief));
           normal=normalize(normal+clamp(slope/(length(cross(dx,dy))+1e-8),-.15,.15));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
   roughnessFactor=clamp(roughnessFactor+.28*(agg.r-.5)+.14*(cloud-.5),.08,1.);`)},e}function av(){const e=new Float32Array(524288);for(let s=0;s<256;s++)for(let r=0;r<512;r++){const o=r/512,a=s/256,l=(r+512*s)*4;let c=.012+Math.pow(Math.max(0,a-.48)*2,2)*.67;a>.48&&a<.51&&(c=.36);for(const[u,h,p,d,g]of[[.1,.66,.072,.14,4],[.42,.7,.018,.2,7],[.51,.7,.009,.2,3],[.74,.58,.08,.022,4],[.88,.72,.022,.17,2],[.5,.91,.5,.035,5],[.22,.3,.14,.08,.09]])Math.abs(o-u)<p&&Math.abs(a-h)<d&&(c=g);e.set([c*(a>.58?1:.89),c*.99,c*(a>.58?.93:1.08),1],l)}const n=new Lo(e,512,256,gn,En);return n.mapping=vo,n.needsUpdate=!0,n}function _u(i,t){const e=t*i.d,n=t<0?ke[i.id][6]*.64:.04,s=i.fogData.color.clone().multiplyScalar([.076,.12,.082,.109,.21,.49,.13,.31][i.id]),r=new ue({transparent:!0,depthWrite:!1,side:we,uniforms:{offset:{value:n},air:{value:s}},vertexShader:`uniform float offset; varying vec2 st; varying float distanceZ;
    void main(){st=uv; distanceZ=(modelMatrix[3].z-cameraPosition.z)*${t}.0-offset;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform vec3 air; varying vec2 st; varying float distanceZ;
      void main(){
        float far=smoothstep(1.3,8.92,distanceZ);
        if(far<.002)discard;
        float reveal=pow(abs(st.x-.5)*2.,10.)*.011;
        float ground=.035*exp(-st.y*23.);
        float falloff=.36+.72*(1.-st.y)+.15*st.x;
        gl_FragColor=vec4(air*falloff+vec3(.0027,.0032,.0038)+reveal+ground+.002*st.x,far);
      }`}),o=new It(new xn(5.04,5.02),r);o.position.set(0,2.5,e+t*n),o.renderOrder=-2,i.scene.add(o);const a=i.concrete([7695971,3553341,6383461,13815751,4406843,6843502,3749945,2566446][i.id]),l=new Be({color:5457981,metalness:.63,roughness:.42}),c=i.id===0?1.02:.6;for(const u of[-1,1])i.box(2.66*u,2.5,e-c*t,.32,5,c*2,a,.018),i.box(2.52*u,2.5,e-(c*2+.009)*t,.05,5,.027,l,.005),i.block(2.66*u,e-c*t,.32,2*c);i.box(0,5.15,e-c*t,5.64,.3,2*c,a,.018)}const cv=[16767918,9423065,15267071,16376525,11586008,16504498,13294581,16772567];function Ph(i,t,e=!1){const n=e?7:i.id,s=e?22.48:-i.d,r=e?1:-1,o=s+r*t*.5,a=e?1.62:2.5,l=e?4:5,c=new qt(cv[n]),u=n===6,h=[.29,.14,.47,.28,.21,.21,.033,.18][n],p=n%2===0?1:-1,d=e?2:[2,3,1,3,2,1,3][n],g=t/d,v=u?2565669:[7630179,5527384,11974581,7894899,6446936,6380112,2237219,7104611][n],m=x=>{const b=po(v,x),w=b.onBeforeCompile;return b.customProgramCacheKey=()=>(x?"walklight":"sidewash")+d%2,b.onBeforeCompile=function(T,R){w.call(this,T,R),T.uniforms.port={value:new ae(i.scene.position.z+o,g,a*p,l)},T.uniforms.tint={value:c.clone().multiplyScalar(h)},T.fragmentShader=`uniform vec4 port;uniform vec3 tint;
`+T.fragmentShader.replace("#include <opaque_fragment>",`
        float axis=cp.x*sign(port.z);
        float span=abs(port.z)-axis;
        float a=cp.z-port.x;
        float lengthZ=port.y;
        float height=port.w;
        float phase=a/lengthZ;
        // Each slit has a sloping penumbra and a reflected pool on the pavement.
        float along=(phase+${d%2===0?"0.0":"0.5"})*lengthZ;
        float d=abs(mod(along+.21*span+.14*cp.y-.14*height+.5*lengthZ,lengthZ)-.5*lengthZ);
        float blur=.09+.12*(height-cp.y+span);
        float light=1.-smoothstep(.26,.41+blur,d);
        float wash=exp(-.38*span)*(.47*exp(-d)+light*(.63+.081*cp.y));
        wash+=exp(-abs(cp.y-.12)*5.4-d*1.45)*.11;
        outgoingLight=outgoingLight*.57+(tint*(wash+.019)+vec3(.0035,.004,.0042))*
           max(.1,lightness)*(.7+.56*agg.r)*(.37+.63*smoothstep(.0,.18,abs(cp.y)+ac.y));
        #include <opaque_fragment>`)},b},f=m(!1),y=m(!0);for(const x of[-1,1])i.box((a+.29)*x,l/2,o,.58,l,t,f),i.box((a-.017)*x,.059,o,.037,.118,t,2631460,.006);i.box(0,-.21,o,a*2,.42,t,y),i.box(0,l+.25,o,a*2,.5,t,f);const _=new Ne({color:c.clone().multiplyScalar(h*5)});for(let x=0;x<d;x++){const b=s+r*g*(x+.5);i.box(p*(a-.28),l-.033,b,.53,.05,.61,_).castShadow=!1;for(const w of[-1,1])i.box(p*(a-.076),l*.5,b+w*.38,.15,l,.122,f,.012),i.box(p*(a-.333),l-.124,b+w*.38,.666,.24,.12,f,.012);if((n===2||n===4||n===7)&&i.box(-p*(a-.06),l/2,b-.57,.12,l,1.41,f,.018),n===1||n===3||n===5)for(let w=0;w<4;w++)i.box(0,l-.23,b+.52+w*.29,a*2,.46,.082,f,.012)}}const Uo=i=>i;function Lh(i,t){const e=Uo("B"),n=e==="A",s=e==="C",r=new I(...s?[1,-.38,-.41]:[.39,1,.31]).normalize(),o=n?[-2,2]:s?[-2,-.37,-.22,.41,2]:[-2,-.49,-.39,.21,.56,2],a=n?[0]:s?[-.13,-.06,.03,.145]:[-.095,-.048,0,.122,.15],l=Rh(Ke(3274)),c=[],u=[],h=[],p=[5,9,14,21][i],d=new I;for(let v=0;v<a.length;v++){const m=a[v],f=t.map(([y,_,x,b])=>new bn(new I(y,_,x),-b).normalize());f.push(new bn(r.clone().negate(),o[v]),new bn(r.clone(),-o[v+1]));for(const y of f){const _=y.normal,x=[];for(let M=0;M<f.length;M++)for(let S=M+1;S<f.length;S++){const C=f[M].normal,U=f[S].normal,F=new I().crossVectors(C,U),N=_.dot(F);Math.abs(N)<1e-5||(F.multiplyScalar(-y.constant).addScaledVector(d.crossVectors(U,_),-f[M].constant).addScaledVector(d.crossVectors(_,C),-f[S].constant).divideScalar(N),f.every(O=>O.distanceToPoint(F)<1e-5)&&x.every(O=>O.distanceToSquared(F)>1e-9)&&x.push(F))}if(x.length<3)continue;const b=x.reduce((M,S)=>M.add(S),new I).divideScalar(x.length),w=x[0].clone().sub(b).normalize(),T=_.clone().cross(w),R=M=>(d.subVectors(M,b),Math.atan2(d.dot(T),d.dot(w)));x.sort((M,S)=>R(M)-R(S));for(let M=0;M<x.length;M++){const S=x[M],C=x[(M+1)%x.length];for(let U=0;U<=p;U++)for(let F=0;F<=p-U;F++){d.copy(b).multiplyScalar(1-(U+F)/p).addScaledVector(S,U/p).addScaledVector(C,F/p);const{x:N,y:O,z:G}=d,Z=.36*N+O+.32*G,V=l(N*2,Z*2.8,G*2),Y=Math.tanh(70*(Z-.1+.08*V)),W=.024*V+.013*l(N*6,Z*13,G*6)-.012*Math.abs(l(N*17,31*Z,G*17)),L=.018*l(N*1.7,O*3.5,G*2)-.021*Y+.008*l(N*13,Z*18,G*8);d.multiplyScalar(1+W).addScaledVector(r,m+L),d.x+=.07*Y+.03*V+.075*O,d.y+=.035*V+.023*l(N*3,Z*11,G*2),d.z+=.041*V-.025*Y;const z=c.length/3;if(c.push(d.x*(n?.69:1.1),d.y*(n?1.14:.887),d.z*(n?.8:.9)),u.push(m*r.x,m*r.y,m*r.z),U+F<p){const $=z+p-U+1;h.push(z,$,z+1),U+F<p-1&&h.push(z+1,$,$+1)}}}}}const g=new ce;return g.setAttribute("position",new Ht(c,3)),g.setIndex(h),g.computeVertexNormals(),g.center(),g.computeBoundingBox(),g.morphTargetsRelative=!0,g.morphAttributes.position=[new Ht(u,3)],g}const lv=Object.freeze(Object.defineProperty({__proto__:null,fault:Lh},Symbol.toStringTag,{value:"Module"})),Dh=[[0,1,.14,.96],[.17,-1,.12,.87],[1,.35,-.18,.97],[-1,-.26,.34,1.05],[.22,.08,1,.94],[-.08,.13,-1,.94],[-.7,.59,.39,.94],[.82,-.65,.07,1.1],[-.62,-.58,-.72,.97],[.68,.44,.73,1.05],[-.71,.3,-.8,.98],[.69,.39,-.79,1],[.02,-.54,.84,.94],[.56,-.38,-.81,.94],[-.54,.87,-.23,.96],[.43,.82,-.23,.91],[-.64,-.44,.76,1.02],[.74,-.38,.69,.97],[.11,.64,.87,.98],[0,-.85,-.6,1]];function To(i,t=0){const e=new Yc(1,i),n=e.attributes.position,s=Rh(Ke(390+t)),r=new I;for(let o=0;o<n.count;o++){r.fromBufferAttribute(n,o);const{x:a,y:l,z:c}=r;let u=1.28;for(const[_,x,b,w]of Dh){const T=a*_+l*x+c*b;T>.001&&(u=Math.min(u,w/T))}const h=l+.32*a-.17*c,p=s(a*1.6,h*3.7,c*1.6),d=s(a*3.3,h*4.8,c*3.3);let g=.047*p+.028*d,v=.024,m=7;for(let _=0;_<5;_++){const x=s((a+.024*p)*m,(h*1.63+.056*d)*m,c*m);g+=v*(.68*x-.6*Math.abs(x)),v*=.59,m*=1.99}const f=h*4.4+.19*d,y=Math.tanh(8*Math.sin(f*2.1));g+=.026*y-.051*Math.exp(-26*Math.abs(Math.sin(f*2.1))),r.multiplyScalar(u+g),r.y=r.y*.99-.11*a,r.x*=1.1,r.z*=.974,n.setXYZ(o,r.x,r.y,r.z)}if(e.computeVertexNormals(),i>8){const o=e.attributes.normal,a=new Map,l=c=>Math.round(n.getX(c)*16e3)*2**32+Math.round(n.getY(c)*16e3)*65536+Math.round(n.getZ(c)*16e3);for(let c=0;c<n.count;c++){const u=l(c);a.has(u)||a.set(u,new I),a.get(u).add(r.fromBufferAttribute(o,c))}for(const c of a.values())c.normalize();for(let c=0;c<n.count;c++)r.fromBufferAttribute(o,c).lerp(a.get(l(c)),.955).normalize(),o.setXYZ(c,r.x,r.y,r.z)}return e.computeBoundingBox(),e.center(),e}function pr(){const i=new Be({color:vi.basalt,roughness:.67,metalness:.16});return i.onBeforeCompile=t=>{t.uniforms.stone={value:Us},t.vertexShader=`varying vec3 raw;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
raw=position;`),t.fragmentShader=`uniform sampler2D stone;
    varying vec3 raw;
    float mineral(vec3 v){
      vec3 a=texture2D(stone,v.xy).rgb;
      vec3 b=texture2D(stone,v.yz).rgb;
      vec3 c=texture2D(stone,v.zx+v.y*.34).rgb;
      return (a.r+b.r+c.r)*.667+(a.b+b.b+c.b-1.5)*.26;
    }
`+t.fragmentShader.replace("#include <map_fragment>",`
     vec3 p=raw*vec3(1.5,1.85,1.7);
     p.y+=p.x*.32+p.z*.24;
     float rock=mineral(p*.45),sand=mineral(p*2.5);
     float joint=p.y*5.9+mineral(p*.13)*1.11+rock*.14;
     float ore=abs(sin(joint))*.68+abs(sin(p.x*5.8+p.z*7.4+p.y*1.2+rock*.36))*.26;
     float vein=abs(sin((p.y+.026*rock)*26.+mineral(p*.13)*4.));
     float crack=(1.-smoothstep(.0,.13,vein))*smoothstep(.85,1.25,rock);
     // Broken bedding and inclusions remain visible on the directly lit shoulder.
     float chip=mineral(p*6.89);
     float bed=raw.y+.36*raw.x+.31*raw.z+.046*(rock-1.)+.013*(sand-1.);
     float veinlet=abs(bed-.11+.065*(mineral(p*.19)-1.));
     float inclusion=(1.-smoothstep(.0009,.006+fwidth(bed)*.46,veinlet))*smoothstep(.76,1.09,chip);
     float grit=abs(sand-1.)*.61+abs(chip-1.)*.91;
     float seam=1.-smoothstep(.006,.067,ore+grit*.13-.091);
     float glint=smoothstep(1.39,1.75,sand)*smoothstep(.99,1.39,chip);
     diffuseColor.rgb*=max(.05,.805+(rock-1.)*1.91+(sand-1.)*1.29-grit*.41-crack*.69-seam*.41)*mix(.12,1.,smoothstep(.05,.18,ore))+glint*.47;
     diffuseColor.rgb+=vec3(.171,.139,.092)*(inclusion+.018*rock);
    `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
     roughnessFactor=clamp(.72+(rock-1.)*.41-glint*.56,.14,.96);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      vec3 vx=dFdx(-vViewPosition),vy=dFdy(-vViewPosition);
      float ht=.0047*(rock+.86*sand-crack*.58-.27*seam)+.0017*chip;
      normal=normalize(normal+clamp((cross(vy,normal)*dFdx(ht)+cross(normal,vx)*dFdy(ht))/(length(cross(vx,vy))+.0000001),-.3,.3));`)},i}function No(i){const t=Lh(i,Dh),e=pr(),n=new It(t,e);return n.castShadow=n.receiveShadow=!0,n}const uv=Object.freeze(Object.defineProperty({__proto__:null,basalt:To,monolith:No,rockMaterial:pr},Symbol.toStringTag,{value:"Module"})),os=Math.PI*2;function hv(i){const{scene:t,q:e}=i,n=Ke(95);i.fog(9604742,.0055,.118),i.light(12178163,15849659,.264,16773853,8.3,[-26.25,60,13.875]);const s=i.concrete(9013121),r=new It(new jn(22.44,22.44,.116,160,1,!0),new Be({color:4538424,side:Pe,roughness:.66}));r.position.y=30.95,t.add(r);const o=i.concrete(10065292,!0),a=new It(new Tn(2.51,23,192),o);a.rotation.x=-Math.PI/2,a.receiveShadow=!0,t.add(a);const l=64,c=os/l,u=45*Math.tan(Math.PI/l);for(let W=0;W<l;W++){let L=W*c,z=Math.sin(L),$=Math.cos(L),it=Math.abs(z)<.14;const et=it?$>0?4:5:0,B=i.box(23.05*z,16+et/2,23.05*$,u+.137,32-et,1.1,s,.023);if(B.rotation.y=L,!it){const H=i.box(22.5*z,.105,22.5*$,u,.21,.13,4802112);H.rotation.y=L}}const h=i.concrete(6052179),p=new It(new Rs([[22.68,5.47],[20.98,5.47],[20.93,5.51],[20.93,5.71],[21.04,5.73],[21.04,5.82],[20.93,5.82],[20.93,17.18],[20.96,17.22],[22.65,17.22]].map(([W,L])=>new pt(W,L)),192),i.concrete(9013120));p.material.side=we,p.castShadow=p.receiveShadow=!0,t.add(p);const d=new It(new jn(21.035,21.035,.087,192,1,!0),h);d.material.side=we,d.position.y=5.774,t.add(d);for(const W of[-1,1]){const L=W>0?1.62:2.5;for(const z of[-1,1])i.box(z*(L+3.6)/2,W>0?2:2.5,W*22.59,3.6-L,W>0?4:5,1.06,s,.026)}Ph(i,18.2,!0),i.box(0,2,40.92,4,4,.8,s);const g=new Ts;g.absarc(0,0,24,0,os,!1);const v=new Eo;v.absarc(-11,-6,6.5,0,os,!0),g.holes.push(v);const m=new It(new vr(g,{depth:1.15,bevelEnabled:!1,curveSegments:96}),s);m.rotation.x=-Math.PI/2,m.position.y=32,m.castShadow=m.receiveShadow=!0,t.add(m);const f=new It(new pi(10,100),new Ne({color:new qt(6,5.7,5.2),side:we}));f.rotation.x=Math.PI/2,f.position.set(-11,33.25,6),t.add(f);const y=new It(new jn(6.485,6.485,1.55,128,1,!0),new Be({color:12367270,roughness:.52,side:Pe}));y.position.set(-11,32.4,6),y.receiveShadow=!0,t.add(y);for(const[W,L,z,$,it,et]of[[-11,6,31.55,6.51,7.22,.46],[-11,6,31.39,6.67,6.96,.19],[0,0,30.14,21.68,22.62,.78],[0,0,30.98,21.86,22.59,.23]]){const B=[[$,z],[it,z],[it,z+et],[$,z+et],[$,z]];t.add(new It(new Rs(B.map(([H,st])=>new pt(H,st)),192),h).translateX(W).translateZ(L))}const _=i.pool(0,.045,0,30,30,2571072,14.9),x=new It(new Tn(14.92,15.12,200),new Be({color:5854281,metalness:.74,roughness:.45}));x.rotation.x=-Math.PI/2,x.position.y=.025,t.add(x);const b=No(e);b.scale.setScalar(3.82),b.position.set(-.72,5.78,.29),t.add(b);const w=new rn(16769718,26,32,1.7);w.position.set(-8.6,4.2,-17.6),t.add(w);const T=new rn(12966629,44,34,1.8);T.position.set(-11,7,8),t.add(T);const R=new rn(11787242,11,12,1.62);R.position.set(1,.38,2),t.add(R);const M=new me,S=[96,175,350,510][e],C=new hi(To(5,2),pr(),S);C.castShadow=C.receiveShadow=!0,C.frustumCulled=!1,t.add(C);const U=Array.from({length:S},(W,L)=>[n()*os,4.15+Math.pow(n(),1.45)*5.2,(n()-.5)*2.7,.014+Math.pow(n(),6)*.255,n()*5]),F=Array.from({length:7},(W,L)=>{const z=new It(To(12,L),pr());z.scale.setScalar(.32+n()*.19),t.add(z);const $=new It(new Do(.935,.026,7,69),new Ne({color:new qt(2.3,.85,.26)}));return $.rotation.x=1.34,z.add($),z}),N=new ce,O=new Float32Array((e+1)*1270*3);for(let W=0;W<O.length;W+=3){const L=n()*31,z=n()*os,$=n()*6.38;O[W]=3-L*.4375+Math.cos(z)*$,O[W+1]=L,O[W+2]=-1.4+L*.23125+Math.sin(z)*$}N.setAttribute("position",new He(O,3));const G=new Hi(N,new Vc({size:.013,depthWrite:!1,transparent:!0,color:16770493,opacity:.132,blending:xs}));t.add(G);let Z=0,V;function Y(){V=new Yn,t.add(V),_.geometry.dispose(),_.geometry=new Tn(2.52,14.9,192);const W=new It(new pi(2.55,128),new Ne({color:new qt(4,4,4)}));W.rotation.x=-Math.PI/2,W.position.y=-3,V.add(W);const L=new It(new jn(2.54,1.96,3.2,128,1,!0),new Be({side:we,color:4802115}));L.position.y=-1.52,V.add(L);const z=new rn(16771792,17,5);z.position.y=-1.46,V.add(z);for(let $=0;$<8;$++){const it=new It(new Tn(2.33-$*.073,2.57-$*.073,112),new Ne({color:new qt().setScalar(.42*Math.exp(-.48*$))}));it.rotation.x=-Math.PI/2,it.position.y=.069-$*.37,V.add(it)}}return{shots:[[0,1.65,24,0,4,0,53],[13.2,1.25,15.7,-1,5.2,1,57],[-6,1.6,8,0,5,0,68],[-4.25,8.9,4,0,6,0,61],[15,1.25,11,-4,10,-3,82]],update(W){const{t:L,p:z}=W,$=1-Jt.smoothstep(Math.hypot(z.x,z.z),3,14);Z=W.dt>0&&!W.tour?Jt.damp(Z,$,2.7,W.dt):$;const it=Z;b.rotation.y=.37+L*.016+it*.15,b.morphTargetInfluences[0]=it*.38+.13*(1+Math.sin(.28*L)),b.position.y=5.93+Math.sin(L*.34)*.165,G.position.y=.19*Math.sin(L*.29),G.position.x=.23*Math.sin(L*.41),U.forEach(([et,B,H,st,ut],ct)=>{et+=L*(ut*.004-.007),H=5.78+H*(ct%7?.61:2.4)-B*(Math.cos(et)*.32+Math.sin(et)*.23)+.74*Math.sin(et*2+L*.29),B+=Jt.smoothstep(it,ut*.086,.99)*(1+ut*.42),H=Math.max(2.38,H),ct%8===0&&(B*=.37,H=(L*.34+ut)%3,st*=Math.sin(Math.PI*H/3),st*=.17),Math.abs(H-5.8)>3&&(B*=.86),M.position.set(Math.cos(et)*B,H+Math.sin(ut+L*.42)*.21,Math.sin(et)*B),M.rotation.set(et,ut+.05*L,ut),W.tour&&(st*=.34+.66*Jt.smoothstep(M.position.distanceTo(z),1.7,5)),M.scale.set(st*(1+.12*ut),st*(.6+.08*ut),st*.93),M.updateMatrix(),C.setMatrixAt(ct,M.matrix)}),C.instanceMatrix.needsUpdate=!0,F.forEach((et,B)=>{const H=B*os/7+L*.024;et.position.set(Math.cos(H)*7.1,3.36+.87*Math.sin(H*3+L*.24),Math.sin(H)*7.1),et.rotation.z=H,et.children[0].visible=B<W.count,et.material.emissive.setHex(16748860).multiplyScalar(B<W.count?.083+.034*Math.sin(L*1.74+B):0)}),W.count>=7&&!V&&Y(),V&&(V.visible=W.count>=7)},hint:W=>W.count>=7&&Math.hypot(W.p.x,W.p.z)<3.6?"E　走入水下的光　/　DESCEND":""}}const fv=Object.freeze(Object.defineProperty({__proto__:null,default:hv},Symbol.toStringTag,{value:"Module"})),Re=I,mr=Math.PI*2,{sin:xe,cos:Ue,pow:Pi}=Math,{smoothstep:Ln,damp:dv}=Jt,pv=`
uniform vec3 drawTo;
uniform float t, unfurl, tension;
varying vec3 vP,vN,vEye;
void main(){
  vec3 p=position;
  vec3 n=normal;
  #ifdef USE_INSTANCING
    mat3 basis=mat3(instanceMatrix);
    // A pendant narrows toward its attachment. Transport the analytic
    // normal by the inverse transpose of the local radial deformation.
    float aspect=length(basis[1])/max(.00001,length(basis[0]));
    float taper=.05+.34*smoothstep(1.03,2.51,aspect);
    float width=1.-taper*position.y;
    n.y+=dot(p.xz,n.xz)*taper/width;
    n.xz/=width;
    p.xz*=width;
    p=(instanceMatrix*vec4(p,1.)).xyz;
    n=normalize(basis*(n/max(vec3(.0000001),vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2])))));
  #endif
  float h=smoothstep(.0,7.,p.y);
  vec3 track=drawTo-p;
  float influence=exp(-.024*dot(track.xz,track.xz)-.003*track.y*track.y)*smoothstep(.9,4.6,length(p.xz));
  float flow=sin(p.y*1.1-t*.94+sin(p.x*1.13+p.z));
  float load=smoothstep(3.,11.,p.y);
  float pulse=sin(.47*t-.29*p.y+.34*p.z);
  p+=track*((.086+.114*tension)*influence);
  p.y+=load*load*(.31*pulse-.16*tension);
  p.xz+=load*.33*vec2(pulse,sin(.29*t+.28*p.x));
  p.y+=h*(.118*sin(.33*p.x+t*.38)+.045*flow);
  p.xz+=h*vec2(sin(p.y*.6+t*.36),cos(p.y*.57-t*.27))*.17;
  p.xz*=1.+.036*flow*(1.-h);
  p.y*=mix(1.,.56+.44*unfurl,smoothstep(0.,12.,p.y));
  p.xz*=mix(1.,.74+.26*unfurl,h);
  vN=n;
  vP=p;
  vec4 world=modelMatrix*vec4(p,1.);
  vEye=cameraPosition-world.xyz;
  gl_Position=projectionMatrix*viewMatrix*world;
}`,mv=`
varying vec3 vP,vN,vEye;
uniform float t;
vec3 chamber(vec3 p,vec3 d){
  float b=dot(d.xz,p.xz), a=dot(d.xz,d.xz);
  float wall=(sqrt(max(0.,b*b+a*(400.-dot(p.xz,p.xz))))-b)/max(a,.0001);
  vec3 hit=p+wall*d;
  float phi=atan(hit.x,hit.z);
  float far=max(.0,1.-abs(hit.y-13.)/16.);
  // Two broad key apertures and a narrow warm return. Their directions
  // remain fixed to the room as the surface and the eye move independently.
  float curtain=pow(.5+.5*cos(3.*phi+.71),5.);
  float key=smoothstep(.64,.99,cos(phi+1.93));
  float flag=smoothstep(.76,.99,cos(phi-1.26));
  float rim=smoothstep(.979,.999,cos(phi-.24));
  vec3 hue=mix(vec3(.51,.68,.82),vec3(1.,.86,.67),smoothstep(-1.,1.,sin(phi)));
  float u=smoothstep(-2.,7.,hit.y)*(1.-smoothstep(15.,26.,hit.y));
  vec3 c=hue*(.018+.034*curtain+(.14*curtain+.85*flag)*u);
  c+=vec3(.84,.92,.99)*key*(.15+2.14*far*far)+vec3(1.,.81,.55)*rim*u*.8;
  if(hit.y>25.){
    float r=length(p.xz+d.xz*(25.-p.y)/max(d.y,.001));
    c=vec3(1.,.965,.89)*(.018+2.6*(1.-smoothstep(4.8,6.2,r))+.47*exp(-pow(abs(r-10.)*.63,2.)));
  }
  if(hit.y<.0){
    float r=length(p.xz-d.xz*p.y/min(d.y,-.001));
    c=vec3(.043,.05,.06)+hue*(.09*curtain+.2*exp(-pow(abs(r-12.)*1.24,2.)))*smoothstep(3.,12.,r);
  }
  c+=vec3(.066,.071,.08)*exp(-9.*abs(d.y-.06));
  return c;
}
void main(){
  vec3 n=normalize(vN), eye=normalize(vEye);
  vec3 p=vP;
  vec3 ripple=sin(p.yzx*3.+p.zxy*1.05-vec3(.48,.33,.2)*t);
  n=normalize(n+.025*ripple+.006*sin(ripple*2.+p*3.));
  vec3 r=reflect(-eye,n);
  float footprint=smoothstep(.15,1.2,length(fwidth(n)));
  float rim=pow(clamp(1.-dot(n,eye),.0,1.),3.);
  float micro=pow(max(dot(r,normalize(vec3(-.58,.67,.32))),0.),10.);
  vec3 c=chamber(p,r);
  c*=mix(vec3(.84,.9,1.02),vec3(1.,.97,.9),.5+.5*sin(p.y*.47));
  c+=vec3(.27,.26,.23)*rim+vec3(.66,.74,.81)*micro;
  float crown=smoothstep(3.,12.,p.y);
  c*=mix(vec3(.89,.88,.81),vec3(.88,.93,1.),crown)*(.4+.6*smoothstep(.0,.57,p.y));
  c*=.76+.21*sin(p.x*.39+.8+p.y*.26);
  c+=vec3(.018,.024,.037)*pow(1.-abs(n.y),6.)*(1.-smoothstep(.2,4.,length(p.xz)));
  c=mix(c,vec3(.267,.296,.314),footprint*.68);
  gl_FragColor=vec4(mix(c,vec3(.06,.068,.076),smoothstep(14.,58.,length(vEye))*.48),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function gv(i,t){const e=[],n=[],s=[],r=Ke(152),o=(h,p,d)=>new Re(h*Ue(p),d,h*xe(p)),a=(...h)=>new qc(h);function l(h,p,d,g=1,v=0){const m=Math.max(12,Math.ceil(h.getLength()*[2.8,4,5,6][i.q])),f=[8,10,12,16][i.q]*d,y=h.computeFrenetFrames(m,!1),_=new Re,x=new Re;for(let R=0;R<=m;R++){const M=R/m,S=n.length/3;h.getPointAt(M,_);for(let C=0;C<f;C++){const U=mr*C/f,F=d===1?.13+.87*Ln(M,0,.16):1,N=p(M)*F*(1+.022*d*xe(3*U+7*M)+.036*xe(4*U-9*M)),O=N*Ue(U),G=N*xe(U)*g,Z=M*v;x.copy(_).addScaledVector(y.normals[R],O*Ue(Z)-G*xe(Z)).addScaledVector(y.binormals[R],O*xe(Z)+G*Ue(Z)),n.push(x.x,x.y,x.z);const V=S+C,Y=S+(C+1)%f;R>0&&s.push(V-f,Y-f,V,Y-f,Y,V)}}const b=h.getPointAt(1),w=h.getTangentAt(1),T=n.length/3-f;for(let R=1;R<=4;R++){const M=R*Math.PI/8;for(let S=0;S<f;S++){const C=T+R*f,U=C+S,F=C+(S+1)%f;_.fromArray(n,(T+S)*3).lerp(b,1-Ue(M)).addScaledVector(w,p(1)*xe(M)),n.push(_.x,_.y,_.z),s.push(U-f,F-f,U,F-f,F,U)}}return e.push(h.getPointAt(1)),h}const c=[[3.1,11.3,10.1,3.2],[3.78,9.7,9.7,1.4],[2.42,8.5,9.86,4.2],[4.66,7.68,14.3,.1],[1.48,6.1,12.43,2.5],[-.73,10.92,14.22,3.4],[.16,11.5,13.21,2.87],[.8,8.81,13.82,3.45],[-.38,7.78,18.17,2.77],[2.46,4.9,17.68,.7]];for(const[h,[p,d,g,v]]of c.entries()){const m=h*mr/c.length,f=.33+.27*r(),y=l(a(o(4.1+1.68*r(),m-1.02,-.78),o(1.7,m-.46,.62),o(1.14,m+.21,2.45).add(new Re(-.43,0,.1)),o(.59,m+.83,4.26).add(new Re(.07,0,-.23)),o(1.26,p-.81,g*.63).add(new Re(.32,0,-.54)),o(d*.55,p-.53,g-.49),o(d*.89,p-.14,g-.23),o(d,p,g-v)),_=>.023+f*Pi(1-_,1.14)+.16*Math.exp(-Pi((_-.38)*6,2)),2,.8,2.5);for(let _=0;_<5;_++){const x=.46+.093*_,b=y.getPointAt(x),w=y.getTangentAt(x),T=p+(_%2?1:-1)*(.53+.71*r()),R=1.41+(1.04-x)*6*r(),M=.78+r()*3.37,S=b.clone().add(o(R,T,1.32-r()*3.64));S.y=Math.max(4.67,S.y);const C=l(new vc(b,b.clone().addScaledVector(w,1.8).add(new Re(0,M*.24,0)),b.clone().add(o(R,T,M)),S),U=>.019+.21*Pi(1-U,1.33),1,.76,1.24);for(let U=0;U<3;U++){const F=.36+U*.22,N=C.getPointAt(F),O=T+(U%2?1.31:-1)*r(),G=N.clone().add(o(.72+1.54*r(),O,1.46-r()*4.24));if(G.y=Math.max(3.71,G.y),_%2===0&&U===1||h%3===1&&U===2)continue;const Z=.016+.006*Ue(7.7*O);l(new vc(N,N.clone().addScaledVector(C.getTangentAt(F),.55+.28*xe(1.4*O)),G.clone().lerp(N,.12).add(new Re(.39*xe(O*7),.94+.41*Ue(h*2+_),.34*Ue(O*5))),G),V=>Z+.071*Pi(1-V,1.8)+.013*Math.exp(-Pi((V-.966)*23,2)),1)}}}const u=new ce;return u.setAttribute("position",new Ht(n,3)),u.setIndex(s),u.computeVertexNormals(),i.scene.add(new It(u,t)),e}function vv(i){i.shell({wall:4670788,floor:4933957,ceiling:2239023}),i.light(13953023,7898777,.39,16772818,.6,[-8,28,8]),i.fog(5987158,.018,.22),i.pool(0,.022,0,27,27,1515555,13.5);const t=i.concrete(6446934),e=new Be({color:10323041,metalness:.76,roughness:.31}),n=new Ne({color:new qt(3.8,3.33,2.64)}),s=new ue({uniforms:{grain:{value:Us}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
    uniform sampler2D grain;
    varying vec3 v;
    void main(){
      float h=v.y+9.55;
      vec3 pores=texture2D(grain,v.xy*.122).rgb;
      vec3 flakes=texture2D(grain,v.xy*vec2(1.13,.197)).rgb;
      float wet=texture2D(grain,v.xy*vec2(.098,.023)).g;
      vec3 color=vec3(.019,.026,.034);
      float rim=clamp(v.x*.125+.5,0.,1.);
      color+=vec3(.1,.13,.138)*exp(-.3*h)*(1.+.33*rim);
      color+=vec3(.095,.078,.05)*exp(-.37*(19.1-h))*rim;
      color*=.83+.26*(pores.x-.5)+.34*(wet-.5)+.14*flakes.y+.09*flakes.z;
      color*=.41+.59*smoothstep(-.01,.27,v.z+.505);
      color*=.86+.14*rim;
      gl_FragColor=vec4(color,1.);
    }`});function r(a,l,c,u){const h=new It(new Tn(l,c,192),u);h.rotation.x=a>1?Math.PI/2:-Math.PI/2,h.position.y=a,i.scene.add(h)}function o(a,l,c,u){const h=new Be({color:u,side:Pe,roughness:.73}),p=new It(new jn(l,l,c,160,1,!0),h);p.position.y=a+c*.5,i.scene.add(p)}o(25,6,3.8,13415571),r(28.78,0,6,n),r(25,6,20.5,t),r(25,20.51,33,t),r(.024,13.5,13.57,e),r(.016,13.59,13.92,t),r(.019,13.93,13.96,e);for(const[a,l,c,u,h]of[[-4,22,-5,16770244,427],[7,4,-13,16768173,194],[-8,5,10,12702953,167]]){const p=new rn(u,h,28,2);p.position.set(a,l,c),i.scene.add(p)}for(let a=0;a<16;a++){const l=mr*a/16,c=Ue(l),u=xe(l),h=(p,d,g,v,m,f,y=.022)=>{const _=i.box(-p*u,d,p*c,g,v,m,f,y);return _.rotation.y=-l,_};a%8!==0&&(h(19,15.45,7.29,19.1,1.01,s,.047),h(19.25,5.75,7.2,.44,.97,t,.013),h(19.2,5.706,7.24,.058,1.28,e,.012),h(19.09,2.89,7.17,5.39,1.17,t,.053),h(19.13,.188,7.15,.095,1.19,e,.011),h(19.17,.078,7.15,.17,1.08,t),i.block(-19*u,19*c,Math.abs(7.17*c)+1.18,Math.abs(7.17*u)+1.18))}}function xv(i){vv(i);const t={t:{value:0},tension:{value:0},drawTo:{value:new Re},unfurl:{value:1}},e=new ue({uniforms:t,vertexShader:pv,fragmentShader:mv,side:we}),n=gv(i,e),s=Ke(412);for(let b=0;b<62;b++){const w=b*2.39996,T=5.15+7*s();n.push(new Re(T*Ue(w),.03,T*xe(w)))}const r=new hi(new xr(1,[9,12,17,21][i.q],[7,10,13,16][i.q]),e,n.length*3);r.frustumCulled=!1,r.instanceMatrix.setUsage(Lf),i.scene.add(r);const o=n.map(b=>({origin:b,r:.035+.134*Pi(s(),2.27),phase:s()*mr,speed:.24+s()*.3,angle:s()*mr,pos:b.clone(),v:new Re})),a=new me,l=new Re,c=new Re,u=new Re,h=new Re(1,0,0),p=new Re,d=new Re(0,1,0),g=new Re,v=new Re,m=new Re;let f=0,y=0,_=-1/0,x=-99;return{shots:[[0,1.65,23,0,9.4,0,64],[-1.45,5.85,21.8,0,9.55,0,63],[6,1.72,7,-2,6,0,69],[2.8,1.51,4.38,-.51,2.26,0,43],[-11.5,11,12,1,7,-1,73]],enter(){_=NaN,y=0,f=0,x=-99},leave(){y=0,f=0,m.set(0,0,0);for(const b of o)b.v.setScalar(0),b.pos.copy(b.origin)},hint:b=>!b.done&&Math.hypot(b.p.x,b.p.z)<14?"按住 E　/　牵引液滴":"",walk(b){if(Math.hypot(b.x,b.z)<2.75){const T=Math.atan2(b.z,b.x);b.x=2.75*Ue(T),b.z=2.75*xe(T)}return!1},update(b){const{p:w,t:T,dt:R}=b;Number.isNaN(_)&&(_=T,v.copy(w));const M=b.active&&b.held&&Math.hypot(w.x,w.z)<14;f=M?f+R:0,M&&!b.done&&f>1.06&&b.discover();const S=1-Math.exp(-R*3);b.tour?y=Ln(T,5,8)*(1-Ln(T,10,13)):y=dv(y,M?1:0,2.78,R),b.active&&y>.12&&T-x>.59&&(b.sound(284+Math.round(1.5*(1+xe(T*1.6)))*71,1.8,.016,l),x=T),t.t.value=T,t.unfurl.value=b.tour?Ln(T,1,6):Ln(T-_,0,6),t.tension.value=y,b.tour||R===0?t.drawTo.value.copy(w):t.drawTo.value.lerp(w,S),l.copy(w).addScaledVector(b.dir,b.tour?3.48:2.65);const C=u.crossVectors(b.dir,d);C.lengthSq()>1e-6&&h.copy(C).normalize(),p.crossVectors(h,b.dir).normalize(),l.y=Math.max(.6,l.y),R>0&&m.lerp(u.subVectors(w,v).multiplyScalar(1/R).clampLength(0,4),S),v.copy(w);const U=Math.min(.055,R);let F=0;for(const N of o){const O=N.phase+T*N.speed,G=N.origin.y>.08,Z=(G?-1:1)*(G?1.77+.76*Ue(N.phase):4.16)*Pi(.5+.5*xe(O),1.47),V=1-Ln(N.origin.distanceTo(l),5,13),Y=1-Ln(N.origin.distanceTo(w),2,9),W=N.r,L=y*V*(1-.18*(1-V)*xe(N.phase));g.copy(N.origin),g.y=Math.max(.13,g.y+Z),g.x+=.11*xe(O*.91)*Z,g.z+=.13*Ue(O*1.8)*Z,g.addScaledVector(m,.17*Y);const z=N.angle+.353*T+.46*xe(.52*T-N.phase),$=.93+.28*xe(O)+.16*xe(3*z+T*.27);c.copy(l).addScaledVector(h,1.26*$*Ue(z)).addScaledVector(p,$*(xe(z)*.84+Ue(z)*.31)).addScaledVector(b.dir,.67*xe(z*2+O)),c.y=Math.max(.17,c.y),c.lerp(g,1-L),b.tour||R===0&&N.pos.equals(N.origin)?N.pos.copy(c):(N.v.addScaledVector(u.subVectors(c,N.pos),U*22).multiplyScalar(Math.exp(-U*4.7)),N.pos.addScaledVector(N.v,U));const it=Ln(N.pos.distanceTo(w),.64,1.57);if(it===0)continue;a.position.copy(N.pos);const et=.085*wa(2*O)+.53*wa(O*1.64)*L+Math.min(1.22,N.v.length()*.154)+.64*(1-Ln(Math.abs(Z),0,4*W)),B=W/Math.sqrt(1+et);a.scale.set(B,W*(1+et),B).multiplyScalar(it),u.set(.29*L*Ue(z),G?1:-1,.31*L*xe(z)).addScaledVector(N.v,-.17),u.lengthSq()>.001?a.quaternion.setFromUnitVectors(d,u.normalize()):a.quaternion.identity(),a.updateMatrix(),r.setMatrixAt(F++,a.matrix),a.position.add(u.set(Ue(O),.17,xe(O)).multiplyScalar(W*2.59*(1+xe(2*O)))),a.scale.setScalar(it*W*(.26+.27*wa(O))),a.updateMatrix(),r.setMatrixAt(F++,a.matrix),u.subVectors(N.origin,N.pos);const H=u.length(),st=W*.68*(1-Ln(H,W,5.2*W));st<.001||H<.001||it<1||(a.position.copy(N.pos).lerp(N.origin,.5),a.scale.set(st,.55*H,st),H>1e-4&&a.quaternion.setFromUnitVectors(d,u.normalize()),a.updateMatrix(),r.setMatrixAt(F++,a.matrix))}r.count=F,r.instanceMatrix.needsUpdate=!0}}}function wa(i){return Math.abs(Math.sin(i))}const _v=Object.freeze(Object.defineProperty({__proto__:null,default:xv},Symbol.toStringTag,{value:"Module"}));function yv(){const e=Ke(177),n=new Uint8Array(256*256*4),s=new Float32Array(256*256),r=Array.from({length:22},(o,a)=>{const l=e()*2*Math.PI,c=1.9+a*.41,u=Math.round(Math.cos(l)*c),h=Math.round(Math.sin(l)*c),p=e()*6,d=1/Math.pow(c,1.39),g=new Float32Array(768),v=new Float32Array(768),m=new Float32Array(768);for(let f=0;f<768;f++){const y=f*2*Math.PI/768+p,_=Math.cos(y)*d;g[f]=Math.sin(y)*d,v[f]=u*_,m[f]=h*_}return{u,v:h,wave:g,gx:v,gy:m}});for(let o=0;o<768;o++)for(let a=0;a<768;a++){let l=0,c=0,u=0;for(const{u:_,v:x,wave:b,gx:w,gy:T}of r){const R=(a*_+o*x+24576)%768;l+=b[R],c+=w[R],u+=T[R]}const h=a/3+c*4.28+256,p=o/3+u*4.28+256,d=Math.floor(h),g=Math.floor(p),v=h-d,m=p-g,f=(d+1)%256,y=(g+1)%256;if(s[g%256*256+d%256]+=(1-v)*(1-m),s[g%256*256+f]+=v*(1-m),s[y*256+d%256]+=(1-v)*m,s[y*256+f]+=v*m,a%3===0&&o%3===0){const _=4*(a/3+o/3*256);n[_+1]=Jt.clamp(128+l*114,0,255),n[_+2]=Jt.clamp(128+c*41,0,255),n[_+3]=Jt.clamp(128+u*41,0,255)}}for(let o=0;o<s.length;o++)n[o*4]=Math.min(255,Math.pow(s[o]/9,1.21)*43);return n}function Mv(i=yv()){const e=new Lo(i,256,256);return e.wrapS=e.wrapT=rr,e.generateMipmaps=!0,e.minFilter=Nu,e.magFilter=mn,e.needsUpdate=!0,e}const Fo=`
uniform float t, origin;
uniform sampler2D ripple;
vec3 local(vec3 wp){return wp-vec3(0.,0.,origin);}
float lace(vec2 uv){
 vec4 drift=texture2D(ripple,uv*.45+t*.011);
 float s=texture2D(ripple,uv+.08*(drift.ba-.5)+vec2(.028,.006)*t).r;
 float g=texture2D(ripple,uv.yx*1.51+.07*(drift.ab-.5)-.019*t).r;
 return min(1.36,s+.61*g);
}
float beams(vec3 p){
 vec2 q=p.xz*.026+vec2(.003,-.016)*(p.y-20.);
 float a=texture2D(ripple,q*.67+vec2(.006,.009)*t).g;
 float b=texture2D(ripple,q*.79-t*.005).g;
 float c=texture2D(ripple,vec2(.18*q.x,1.84*q.y)+t*.005).g;
 float veil=texture2D(ripple,q*.72+vec2(-.021,.003)*t).r;
 return pow(max(0.,.42*a+.31*b+.27*c),3.)*2.46+veil*.29;
}
vec3 scatter(vec3 p){
 float lift=clamp((p.y+1.)/36.,0.,1.);
 float axis=p.z-.46*(18.-p.y)+3.2-.5*sin(t*.2);
 float light=beams(p)*(.15+1.93*exp(-.019*axis*axis));
 vec3 deep=vec3(.001,.007,.019);
 vec3 mid=vec3(.003,.059,.127);
 vec3 surface=vec3(.38,.72,.76);
 vec3 ocean=mix(deep,mid,smoothstep(.02,.66,lift));
 ocean=mix(ocean,surface,pow(lift,4.25));
 return ocean*(.55+1.06*light)+vec3(.144,.31,.36)*light*(.14+.86*lift);
}
`,Sv=`
varying vec3 pos;
${Fo}
void main(){
 vec3 p=local(pos);
 vec3 eye=local(cameraPosition), ray=normalize(p-eye);
 float distanceToSurface=max(0.,(4.-eye.x)/max(ray.x,.001));
 float reach=distance(eye,p);
 distanceToSurface=min(reach,distanceToSurface);
 vec3 medium=vec3(0.);
 float glare=0.;
 for(int i=0;i<SAMPLES;i++){
   float w=(float(i)+.5)/float(SAMPLES);
   vec3 at=mix(eye+ray*distanceToSurface,p,w);
   medium+=scatter(at);
   glare+=beams(at)*smoothstep(4.,30.,at.y);
 }
 medium/=float(SAMPLES);
 float y=clamp((p.y-10.)/25.,0.,1.);
 vec3 farLight=mix(vec3(.001,.008,.022),vec3(.039,.214,.304),y);
 vec3 color=medium*.78+farLight*.41+vec3(.41,.35,.25)*glare/float(SAMPLES);
 if(p.y>26.){
   vec2 st=p.xz*.082;
   float glisten=lace(st+texture2D(ripple,st*.26+t*.012).ab*.093);
   color+=vec3(.13,.28,.31)*(.5+glisten)*smoothstep(26.,39.,p.y);
 }
 gl_FragColor=vec4(color,1.);
}`,bv=`
varying vec3 pos, objectP, norm;
varying vec2 pigment;
${Fo}
void main(){
 vec3 p=local(pos);
 vec3 n=normalize(norm);
 vec3 eye=normalize(cameraPosition-pos);
 if(dot(n,eye)<0.)n=-n;
 vec2 uv=(objectP.yz+objectP.x*vec2(.3,.41))*.28;
 vec4 fleck=texture2D(ripple,uv);
 float mottling=texture2D(ripple,uv*.37).g-.5;
 float grain=texture2D(ripple,uv*3.).g;
 float scars=smoothstep(.66,.85,fleck.r)*(.22+.79*grain);
 float barnacles=texture2D(ripple,uv*6.+fleck.gb*.046).g;
 scars+=.32*smoothstep(.67,.81,barnacles)*smoothstep(.49,.63,fleck.g);
 float white=clamp(pigment.x+.22*mottling+.07*fleck.g,0.,1.);
 vec3 skin=mix(vec3(.021,.042,.062),vec3(.55,.70,.72),white*white);
 skin+=vec3(.078,.17,.22)*(.058*grain+.37*scars+.09*fleck.g+.16*mottling);
 vec3 sun=normalize(vec3(-.48,1.,.3));
 float lambert=max(0.,dot(n,sun));
 float back=max(0.,dot(n,normalize(vec3(-.21,-.8,-.27))));
 float fresnel=pow(max(0.,1.-dot(eye,n)),3.);
 float highlights=pow(max(0.,dot(reflect(-sun,n),eye)),19.);
 float caustic=lace(p.xz*.133+p.y*.048+vec2(.042,.017)*t);
 float sunlight=(.50+beams(p))*(.465+caustic*.82);
 vec3 light=vec3(.31,.635,.742)*(.20+.19*back+lambert*sunlight);
 vec3 color=skin*light+vec3(.321,.75,.773)*sunlight*(.15*highlights+.18*fresnel*(.34+lambert)+.066*lambert*lambert);
 color*=pigment.y;
 float submerged=max(0.,(p.x-4.)/max(.27,-eye.x));
 vec3 trans=exp(-submerged*vec3(.093,.048,.036));
 float vanish=smoothstep(13.,25.,p.x);
 vec3 mist=scatter(p+eye*(.16*submerged))*.58;
 color=mix(mist,color,trans*(1.-vanish));
 gl_FragColor=vec4(color,1.);
}`,wv=`
uniform float t;
uniform vec3 watcher,whale;
varying vec3 pos,face,localPosition;
varying vec4 projected;
void main(){
 // Round the whole solid before shaping its lower current. Shared vertices of
 // the six faces move together, including the submerged corners seen from below.
 vec3 c=clamp(position,vec3(6.5,2.7,-32.5),vec3(21.5,32.5,32.5));
 vec3 p=c+2.5*normalize(position-c);
 float fold=exp(-.0048*(p.z-4.)*(p.z-4.));
 float foot=1.-smoothstep(.25,14.,p.y);
 float lift=4.24*smoothstep(7.,35.,abs(p.z-5.));
 p.y+=foot*(1.53+lift+.27*cos(.225*p.z+t*.29)+.32*fold+.096*sin(.72*p.z+.51*p.x+t*.33));
 float curl=smoothstep(10.,34.,p.y)*(.78+.21*cos(.095*p.z+t*.16));
 p.x-=curl*9.;
 p.x+=1.88*sin(.14*p.z+.17*t)*smoothstep(6.,16.,p.y);
 p.z*=.98-.08*(1.-smoothstep(.25,22.,p.y));
 p.y-=curl*3.4*clamp(-p.x*.12,0.,1.);
 p.x-=foot*fold*.45+.18*sin(.18*p.z+t*.36+p.y*.22);
 float l=length(p.yz-watcher.yz);
 float close=1.-smoothstep(.1,4.,abs(watcher.x-4.));
 float bulge=exp(-.52*l*l)*close;
 float pressure=exp(-.028*dot(p.yz-whale.yz,p.yz-whale.yz))*(1.-smoothstep(13.,23.,whale.x));
 float surge=.104*sin(.49*p.z+.33*p.y+t*.71)+.048*sin(.72*p.y-.26*p.z-t*.66)+.022*sin(p.z*1.82+t*.76);
 float ripple=.049*sin(l*5.-t*2.65)*close*exp(-l*.51)+.13*pressure*sin(l*1.39-t*1.4);
 p.x+=surge-.44*bulge-.36*pressure+ripple;
 p.y+=.035*cos(p.z*.93+t*1.13);
 p.z+=.062*sin(p.y*1.36-t*.89);
 localPosition=p;
 face=normal;
 pos=(modelMatrix*vec4(p,1.)).xyz;
 projected=projectionMatrix*viewMatrix*vec4(pos,1.);
 gl_Position=projected;
}`,Ev=`
uniform sampler2D recess;
varying vec3 pos, face,localPosition;
varying vec4 projected;
${Fo}
void main(){
 vec3 eye=normalize(cameraPosition-pos);
 vec3 p=local(pos);
 vec2 plane=p.zy+p.x*vec2(.47,-.78);
 vec4 flow=texture2D(ripple,plane*.073+vec2(.022,-.013)*t);
 vec4 flow2=texture2D(ripple,plane*.159+.06*flow.ba+vec2(-.017,.021)*t);
 vec4 micro=texture2D(ripple,plane*.53-.071*flow2.ab+vec2(-.028,-.017)*t);
 vec2 perturb=(flow.ba-.5)*.096+(flow2.ab-.5)*.051+(micro.ba-.5)*.017;
 vec3 n=normalize(cross(dFdx(pos),dFdy(pos)));
 n=normalize(n+vec3(perturb.x*.18,perturb.y,perturb.x));
 float fresnel=.021+.74*pow(1.-clamp(dot(eye,n),0.,1.),3.);
 vec2 uv=projected.xy/projected.w*.5+.5;
 vec2 offset=(mat3(viewMatrix)*(n+vec3(1.,0.,0.))).xy;
 vec2 bend=(offset*.024+perturb*.018)*smoothstep(.0,.042,min(min(uv.x,uv.y),1.-max(uv.x,uv.y)));
 vec3 transmitted=texture2D(recess,clamp(uv+bend,.001,.999)).rgb;
 vec3 reflected=reflect(-eye,n);
 vec3 mirror=vec3(.007,.025,.029)+vec3(.10,.22,.24)*pow(max(0.,1.-abs(reflected.y+.17)),8.);
 float bloom=pow(max(0.,dot(reflected,normalize(vec3(-.46,.8,-.21)))),44.);
 mirror+=vec3(.27,.48,.48)*bloom;
 vec3 color=mix(transmitted,mirror,fresnel);
 float belly=smoothstep(.03,.88,-n.y);
 float skim=pow(1.-clamp(dot(eye,n),0.,1.),4.);
 vec3 glass=vec3(.021,.12,.17)*(.24+.5*flow.g+.71*flow.r*flow.r);
 color+=glass*belly*.54+vec3(.19,.56,.57)*skim*(.14+.9*flow.g);
 color+=vec3(.023,.085,.091)*max(0.,-n.y)*pow(smoothstep(.2,.76,flow2.r),3.);
 color+=vec3(.016,.071,.061)*smoothstep(.7,.92,micro.r)*flow.g*flow2.g*fresnel;
 gl_FragColor=vec4(color,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;function Ih(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ce;let c=0;for(let u=0;u<i.length;++u){const h=i[u];let p=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(e){let u=0;const h=[];for(let p=0;p<i.length;++p){const d=i[p].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[p].attributes.position.count}l.setIndex(h)}for(const u in r){const h=yu(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let p=0;p<h;++p){const d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][p]);const g=yu(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function yu(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const o=new t(r),a=new He(o,e,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const h=l/e;for(let p=0,d=u.count;p<d;p++)for(let g=0;g<e;g++){const v=u.getComponent(p,g);a.setComponent(p+h,g,v)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}const{sin:Ze,cos:fn,pow:Mu,PI:Sc,max:Ea,exp:Tv}=Math,as=i=>Tv(-i*i);function to(i,t){let e=1;for(;e<i.length-1&&t>i[e][0];)e++;const n=e-1,s=i[e][0]-i[n][0],r=Jt.clamp((t-i[n][0])/s,0,1);return[1,2,3,4].map(o=>{const a=(d,g)=>(i[g][o]-i[d][o])/(i[g][0]-i[d][0]),l=a(n,e),c=n===0?l:a(n-1,n),u=e===i.length-1?l:a(e,e+1),h=l*c>0?2*l*c/(l+c):0,p=l*u>0?2*l*u/(l+u):0;return Jt.lerp(i[n][o],i[e][o],r*r*(3-2*r))+r*(1-r)*s*((1-r)*h-r*p)})}function Ys(i,t,e){const n=new ce,s=[],r=[],o=[];for(let a=0;a<=i;a++)for(let l=0;l<t;l++){const c=e(a/i,l/t*2*Sc);if(s.push(c.x,c.y,c.z),r.push(c.chalk,c.occlude??1),a===i)continue;const u=a*t+l,h=a*t+(l+1)%t;o.push(u,h,h+t,u,h+t,u+t)}return n.setAttribute("position",new Ht(s,3)),n.setAttribute("uv",new Ht(r,2)),n.setIndex(o),n.computeVertexNormals(),n}function Av(i){const t=Ke(822),e=[.56,.77,1,1.28][i],n=[[-12.8,.01,.02,.02,.11],[-12,.61,.26,.21,.09],[-10.4,.44,.67,.71,.02],[-9,.52,.96,.95,-.12],[-7,.89,1.28,1.19,-.04],[-5.3,1.25,1.63,1.38,.07],[-4.3,1.48,1.92,1.64,.09],[-1.2,2.14,2.39,2.19,.08],[1.8,2.55,2.56,2.51,.05],[3.9,2.72,2.49,2.48,.05],[5.5,2.64,2.17,2.32,.12],[6.4,2.58,1.77,2.22,.11],[7.4,2.4,1.26,2.07,.13],[9,1.97,.97,1.66,.12],[10.4,1.51,.89,1.15,.1],[11.45,.94,.76,.77,.12],[11.85,.51,.52,.58,.14],[12.05,.15,.15,.16,.16],[12.08,.01,.01,.01,.15]],s=(c,u)=>{const[h,p,d,g]=to(n,c),v=fn(u),m=Ze(u),f=Jt.smoothstep(c,5,8),y=(m-(.06+.34*as((c-8.75)/1.86)))*Ea(p,.72),_=Jt.smoothstep(c,5.65,6.18)*as(y/.048),x=Jt.smoothstep(c,6,6.4)*as((y+.129)/.101),b=Jt.smoothstep(c,-2,4)*(1-Jt.smoothstep(c,10,12))*(1-Jt.smoothstep(m,-.28,.012)),w=Mu(.5+.5*fn(u*86+Ze(c)*.22),3)*b,T=.052*as(v/.118)*Jt.smoothstep(m,.62,1)*f,R=.26*as((c-5.48)/.31)*as((m-.026)/.132),M=1+x*.032-.049*_-w*.014-.021*R,S=v*h*M*(1+.104*f*Ea(-m,0)),C=(m>0?p:d)*m*M+g+T,U=Jt.smoothstep(-m+.1*Ze(c*1.1+u*8)+.038*Ze(20*u),.22,.92);return{x:S,y:C,z:c,chalk:.85*U,occlude:1-_*.99-w*.45-R}},r=[];r[0]=Ys(Math.floor(188*e),Math.floor(192*e),(c,u)=>s(-12.8+c*24.88,u));const o=(c,u,h,p,d,g,v,m)=>{r.push(Ys(8,12,(f,y)=>({x:c+p*fn(y)*Ze(f*Sc),y:u+d*Ze(y)*Ze(f*Sc),z:h+g*(.001+f*.998-.5)*2,chalk:v,occlude:m})))};for(const c of[-1,1]){const u=[[0,1.62,1.48,.34,-.03],[.37,1.39,2.08,.37,0],[1.52,.93,2.17,.33,.09],[3.42,-.19,2.52,.19,.12],[4.48,-1.38,2.81,.105,.28],[5.26,-2.94,2.96,.012,.55]];r.push(Ys(70,24,(p,d)=>{const g=p*5.26,[v,m,f,y]=to(u,g);return{x:c*g,y:y+f*Ze(d)*(1+.45*fn(d)),z:-11.7+(v+m)*.5*fn(d)+(v-m)*.5+.034*Ze(g*26)*(1-fn(d)),chalk:.93*Jt.smoothstep(-Ze(d),0,.57)*(1-p*.65)}}));const h=[[0,1.12,1.1,.65,-.33],[.19,1.15,.95,.58,-.85],[.48,.95,1.03,.32,-2.38],[.7,.72,.74,.22,-3.64],[.89,.39,.41,.1,-4.12],[1,.001,.001,.001,-4.16]];r.push(Ys(98,28,(p,d)=>{const[g,v,m,f]=to(h,p),y=.139*Mu(.5+.5*Ze(67*p+3*p*p),1.6)*(1-p)*Ea(fn(d),0),_=3.59-2.92*p-2.56*p*p+(g+v)*.5*fn(d)+(g-v)*.5+y;return{x:c*(1.99+5.51*p-.99*p*p+.08*(1-p)*fn(d)),y:f+m*Ze(d)-.47*g*p*fn(d),z:_,chalk:.13+.78*Jt.smoothstep(p+.18*fn(d)-.26*Ze(d),.24,.73),occlude:.66+.34*p}})),o(c*2.585,.16,5.55,.087,.19,.39,0,.26),o(c*2.63,.17,5.55,.108,.113,.14,0,.055),o(c*2.714,.2,5.603,.024,.022,.025,1,.95),o(c*2.57,.31,5.56,.149,.084,.43,.06,.73);for(let p=0;p<14;p++){const d=7.38+.313*p,g=.68+.082*t(),v=s(d,g),m=.075+t()*.056;o(c*v.x,v.y-.022,d,m,m*.88,m*1.7,.08,1)}for(let p=0;p<18;p++){const d=9+.16*p,g=s(d,-.36+.25*t()),v=.029+t()*.061;o(g.x*c,g.y,d,v,v*.82,v*1.15,.36,.95)}}const a=[[0,1.6,1.2,.39,0],[.43,.49,.71,.21,-.17],[.7,.26,.37,.137,-.46],[1,.001,.001,.001,-1.11]];r.push(Ys(32,24,(c,u)=>{const[h,p,d,g]=to(a,c);return{x:d*Ze(u),y:1.62+1.46*c,z:-4.38+g+(h+p)*.5*fn(u)+(h-p)*.5,chalk:.02}}));const l=Ih(r);for(const c of r)c.dispose();return l}const Rv=`
uniform float t;
varying vec3 pos, objectP, norm;
varying vec2 pigment;
void main(){
 vec3 p=position;
 float behind=clamp((8.-p.z)/20.,0.,1.2);
 float phase=1.11*t-behind*3.65;
 float amplitude=.065+1.64*behind*behind*behind;
 float dy=(-4.92*behind*behind*sin(phase)+amplitude*3.65*cos(phase))*.05;
 float yaw=.31*sin(.69*t+behind*3.3);
 p.y+=amplitude*sin(phase)-.024*p.z;
 p.z-=dy*p.y;
 p.x+=yaw*behind;
 float span=smoothstep(2.35,6.5,abs(p.x)) * smoothstep(-6.,-2.,p.z);
 float sweep=.72+.32*sin(.31*t);
 p.y+=sin(.91*t)*p.x*p.x*.018 + span*sweep*sin(.61*t+.19*p.x);
 p.z+=span*.35*cos(.61*t+.19*p.x);
 norm=normalize(mat3(modelMatrix)*vec3(normal.x-.036*p.x*sin(.91*t)*normal.y,normal.y+dy*normal.z,normal.z-dy*normal.y));
 objectP=position; pigment=uv;
 pos=(modelMatrix*vec4(p,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`;function Cv(i,t){const e=Ke(441),n=new ce,s=new Float32Array([3600,7600,14300,21400][i]*3);for(let o=0;o<s.length;o+=3)s.set([4.23+e()*18,e()*34,e()*69-34.5],o);return n.setAttribute("position",new He(s,3)),new Hi(n,new ue({uniforms:{t},transparent:!0,depthWrite:!1,blending:xs,vertexShader:`
   uniform float t;
   varying float bubble,alpha;
   void main(){
     vec3 p=position;
     float seed=fract(position.y*3.81);
     bubble=step(.978,seed);
     p.y=mod(p.y+t*(.052+.072*seed+bubble*.7),34.);
     p.x+=.19*cos(.41*t+p.y);
     p.z+=.36*sin(.57*t+p.x)+.18*sin(t*.27+p.y);
     vec4 mv=modelViewMatrix*vec4(p,1.);
     gl_Position=projectionMatrix*mv;
     gl_PointSize=clamp((10.+seed*16.+bubble*27.)/max(.1,-mv.z),1.,18.);
     alpha=(.058+seed*.47)*smoothstep(0.,.5,p.y)*(1.-smoothstep(15.,25.,p.x));
   }`,fragmentShader:`
   varying float bubble,alpha;
   void main(){
     float d=length(gl_PointCoord-.5)*2.;
     float value=mix(1.-smoothstep(0.,1.,d),smoothstep(.37,.81,d)*(1.-smoothstep(.82,1.,d)),bubble);
     gl_FragColor=vec4(.34,.74,.78,alpha*value);
   }`}))}function Pv(i){const t=Ke(553),e=new Kc;e.setAttribute("position",new Ht([0,0,.56,0,.131,.23,0,.05,-.28,0,-.11,.16,0,-.026,-.28,0,.16,-.53,0,-.14,-.53,.062,0,.07,-.062,0,.07],3)),e.setIndex([0,1,7,1,2,7,2,4,7,4,3,7,3,0,7,0,8,1,1,8,2,2,8,4,4,8,3,3,8,0,2,5,6,4,2,6]);const n=new Float32Array(4*475);for(let r=0;r<n.length;r+=4){const o=t()*6.283,a=Math.sqrt(t()),l=r<n.length*.61;n.set([18+a*Math.cos(o)*4,(l?21.55:7.6)+a*Math.sin(o)*(l?1.41:1.1),(l?-22:14)+t()*(l?21:15),.22+t()*.64],r)}e.setAttribute("fish",new Es(n,4)),e.instanceCount=n.length/4;const s=new It(e,new ue({uniforms:{t:i},side:we,vertexShader:`
     uniform float t;
     attribute vec4 fish;
     varying float mask;
     void main(){
       vec3 p=position*fish.w;
       p.x+=.14*sin(t*6.+fish.z+position.z*6.)*(1.-smoothstep(-.6,.1,position.z));
       p.z=fish.y>10.?p.z:-p.z;
       float s=mod(fish.z+43.+(fish.y>10.?1.:-1.)*(t-8.)*.83,72.)-36.;
       p.z+=s;
       p.y+=fish.y+1.76*sin(.26*s-.27*t)+.56*cos(.84*t+fish.x);
       p.x+=fish.x+2.*sin(.18*s+t*.15);
       mask=(.37+.67*(p.x-12.)/12.)*(p.y>10.?1.:.3);
       gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
     }`,fragmentShader:`
     varying float mask;
     void main(){gl_FragColor=vec4(vec3(.031,.158,.172)*mask,1.);}`}));return s.frustumCulled=!1,s}function Lv(i){const t=Mv(qg()),e={value:0},n={value:i.scene.position.z},s={value:t},r={value:new I(12,9,0)},o={value:new I},a={t:e,origin:n,ripple:s,whale:r,watcher:o};function l(x,b=!1){const w=i.concrete(x,b),T=w.onBeforeCompile.bind(w);return w.onBeforeCompile=(R,M)=>{T(R,M),Object.assign(R.uniforms,a),R.fragmentShader=Fo+R.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 shore=local(cp);
      float aperture=exp(-.075*(shore.x+17.)*(shore.x+17.))*smoothstep(.65,1.4,abs(mod(shore.z+5.25,10.5)-5.25));
      outgoingLight+=vec3(.046,.068,.08)*aperture*max(0.,cn.y);
      vec2 causticUV=vec2(shore.z,shore.x)+vec2(.16,.71)*shore.y;
      if(abs(cn.z)>.5)causticUV=shore.xy;
      float highlights=lace(causticUV*vec2(.104,.059)+.027*(agg.rg-.5));
      float tide=beams(shore+vec3(0.,7.,0.));
      float falloff=exp(-abs(shore.x-3.)*.12)*(1.-smoothstep(28.,39.,abs(shore.z)));
      outgoingLight+=vec3(.032,.17,.178)*(.02+.71*highlights*highlights+.19*tide)*(.044+.956*falloff)*(.45+.95*tide)*max(.23,lightness);
      float current=3.9-3.6*exp(-.0048*pow(abs(shore.z-4.),2.))+.57*cos(.225*shore.z+.29*t);
      float caustic=exp(-.18*abs(shore.x-current))*smoothstep(-36.,-25.,-abs(shore.z));
      outgoingLight+=vec3(.018,.093,.109)*caustic*(.26+.74*tide)*smoothstep(.15,.96,cn.y);
      outgoingLight+=vec3(.022,.08,.074)*smoothstep(1.,12.,shore.x)*exp(-.61*shore.y)*(.12+highlights);
      outgoingLight+=vec3(.014,.028,.032)*pow(max(0.,cn.x),2.)*(.38+tide)*exp(-abs(shore.y-6.)*.15);
      #include <opaque_fragment>`)},w.customProgramCacheKey=()=>b?"caustics-floor":"caustics-wall",w}const c=l(7697263),u=l(2372410,!0);i.shell({wall:c,ceiling:2369576,floor:u}),i.light(11850464,4617601,.41,9947869,.89,[12,32,13]),i.fog(1124147,.011,.13);for(let x=-3;x<=3;x++)i.box(-18.9,17.65,x*10.5,5.7,35.3,1.78,c,.05),i.box(-15.87,5.69,x*10.5,1.18,11.38,1.14,c,.035),i.box(-15.22,5.69,x*10.5,1.18,11.38,.62,c,.035),i.block(-18.25,x*10.5,7.25,1.78);for(const x of[-1,1])i.box(-24.94,8.65,x*16.25,.12,1.27,32.5,new Ne({color:8557714}),.014);for(let x=0;x<6;x++){const b=-26.25+x*10.5;i.box(-20.74,.26,b,1.52,.52,8.74,c,.033),i.block(-20.74,b,1.52,8.74),i.box(-20.85,2.24,b,1.11,3.6,8.74,c,.018),i.block(-20.85,b,1.11,8.74),i.box(-20.74,6.67,b,1.52,2.49,8.74,c,.032),i.box(-20.77,4.14,b,1.29,.22,8.74,u,.015),i.box(-20.06,.27,b,.69,.54,8.74,c,.017),i.block(-20.06,b,.69,8.74);for(const w of[-1,1])i.box(-15.51,10.84,b+w*4.58,2,1.16,.6,c,.032)}for(let x=-3;x<=3;x++)i.box(-15.07,.13,10.5*x,1.04,.26,.87,u,.027),i.box(-14.8,20.55,x*10.5,2.72,14.23,1.34,c,.042),i.box(-14.8,31.47,x*10.5,2.72,7.82,1.34,c,.042);i.box(-18,35.8,0,14,1.08,76,c,.05),i.box(-17.35,11.85,0,15.3,.94,76,c,.04),i.box(-16.94,12.85,0,14.46,1.2,76,c,.033),i.block(14,0,21.9,76);const h=new So;h.position.z=n.value;const p=new It(new Ce(44,36,76),new ue({uniforms:a,defines:{SAMPLES:[2,3,5,7][i.q]},side:Pe,vertexShader:`varying vec3 pos;void main(){
     pos=(modelMatrix*vec4(position,1.)).xyz;
     gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,fragmentShader:Sv}));p.position.set(10,17.8,0);const d=new It(yh("whale",i.q,Av),new ue({uniforms:a,vertexShader:Rv,fragmentShader:bv,side:we}));h.add(p,d,Pv(e),Cv(i.q,e));const g=new Rn(4,4,{type:gi}),v=[56,100,168,232][i.q],m=new It(new Ce(20,34.8,70,Math.floor(v*.39),v,2*v),new ue({uniforms:{...a,recess:{value:g.texture}},vertexShader:wv,fragmentShader:Ev}));m.geometry.translate(14,17.6,0),i.scene.userData.volume=h,m.onBeforeRender=(x,b,w)=>{const T=x.getRenderTarget(),R=x.domElement.width,M=x.domElement.height,S=Math.min([.58,.76,.92,1][i.q],3170/R,2200/M);g.setSize(Math.max(1,Math.floor(R*S)),Math.max(1,Math.floor(M*S))),x.setRenderTarget(g),x.render(h,w),x.setRenderTarget(T)},i.scene.add(m);let f=0,y=!1;const _=new I;return{shots:[[-1,1.65,34,8,7,4,62],[-14.4,1.86,6.7,11,8,0,48],[-4.5,2,8,11,8,3,67],[1.26,9.12,7.47,11,9.4,5.3,37],[-12.5,1.2,-27,4,9,2,60]],update(x){e.value=x.t,o.value.copy(x.p);const b=((x.t-8)*1.58+4400+44)%88-44,w=b/35;if(r.value.set(11.75+w*w*18,10.08+.87*Math.sin(x.t*.32)+w*3,b),d.position.copy(r.value),d.rotation.set(.05*Math.sin(.44*x.t),-.13+.64*w,.036*Math.sin(.43*x.t)),!x.active)return;const T=x.p.x>1.36&&Math.abs(x.p.z)<34.5,R=_.subVectors(r.value,x.p).normalize().dot(x.dir)>.73&&Math.abs(b)<27;R||T?f+=x.dt:f=Math.max(0,f-x.dt*.44),!x.done&&!x.tour&&(T&&f>.58||f>4)&&x.discover(),!y&&(T||R&&f>1.7)&&(x.sound(119,3.6,.026,r.value),x.sound(175.9,4.5,.012,r.value),y=!0)},leave(){f=0,y=!1},dispose(){g.dispose(),t.dispose(),h.traverse(x=>{(x instanceof It||x instanceof Hi)&&(x.geometry.dispose(),x.material.dispose())})}}}const Dv=Object.freeze(Object.defineProperty({__proto__:null,default:Lv},Symbol.toStringTag,{value:"Module"})),Iv=`
attribute vec4 seed;
attribute float lost;
uniform float t, startAt, releaseAt, rate;
uniform vec2 center;
varying vec2 uvDrop;
varying vec3 state;
float ramp(float a){ a=max(0.,a);return a-.29*(1.-exp(-a/.29)); }
void main(){
  float distanceFromCenter=distance(seed.xy,center);
  float zone=1.-smoothstep(9.,15.,distanceFromCenter);
  float stop=t-startAt,release=t-releaseAt-distanceFromCenter*.086;
  float velocity=1.-zone*(exp(-max(release,0.)/.29)-exp(-max(stop,0.)/.29));
  float clock=t-lost-zone*(ramp(stop)-ramp(release));
  float period=4.2+seed.w*3.4;
  float phase=fract(seed.z+clock/period);
  float rise=max(0.,phase-.066)*1.071;
  float y=45.*rise*rise;
  float radius=.0025+.0064*pow(seed.w,3.)+.012*(1.-velocity);
  float neck=smoothstep(.0,.05,phase)*(1.-smoothstep(.058,.088,phase));
  float base=.036+neck*radius*1.47;
  vec3 p=vec3(seed.x,base+y,seed.y);
  p.xz+=vec2(sin(clock*.79+p.x*.24),cos(phase*4.+p.z*.09))*.029*sqrt(y);
  vec4 world=modelMatrix*vec4(p,1.);
  vec3 eye=cameraPosition-world.xyz;
  float depth=length(eye);
  float width=(radius+neck*.004)*rate;
  float halfW=max(width,depth*.00055);
  float halfH=halfW*(1.+.82*neck)+velocity*min(.16,.29*rise);
  vec3 right=normalize(vec3(eye.z,.00001,-eye.x));
  vec3 up=normalize(cross(eye,right));
  vec3 offset=position.x*right*halfW+position.y*up*halfH;
  gl_Position=projectionMatrix*viewMatrix*(world+vec4(offset,0.));
  uvDrop=position.xy;
  float alpha=smoothstep(.28,1.14,depth)*(1.-smoothstep(11.,39.,depth))*smoothstep(0.,.036,phase);
  float cut=p.x-.125*p.y + .23*p.z + .42*sin(.48*p.z+.21*t);
  float backlit=.19+3.11*exp(-.52*cut*cut)+.85*exp(-.4*(cut-7.)*(cut-7.));
  alpha*=mix(backlit,1.47,(1.-velocity));
  state=vec3(alpha*width/halfW,clamp(halfW/halfH,.0,1.),seed.w);
}`,Uv=`
varying vec2 uvDrop;
varying vec3 state;
void main(){
  float r=dot(uvDrop,uvDrop);
  if(r>=1.)discard;
  float nz=sqrt(1.-r);
  vec3 n=vec3(uvDrop,nz);
  float edge=pow(1.-nz,2.);
  float key=pow(max(dot(n,normalize(vec3(-.58,.69,.44))),0.),22.);
  float catchlight=smoothstep(.41,.48,-n.y)*smoothstep(.3,.7,nz);
  float shade=.078+.09*n.y+.92*edge+key*4.24+catchlight*1.87;
  float gleam=exp(-35.*pow(abs(n.y-.46),2.));
  float wet=.135+.56*state.z+.73*gleam;
  vec3 color=vec3(.78,.87,.96)*mix(wet,shade,smoothstep(.09,.54,state.y));
  float alpha=state.x*(.078+.17*state.z+.56*state.y)*smoothstep(0.,.76,nz);
  gl_FragColor=vec4(color,alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function cs(i,t){const e=i.concrete(t),n=e.onBeforeCompile;return e.customProgramCacheKey=()=>"rain-wet",e.onBeforeCompile=(s,r)=>{n.call(e,s,r),s.fragmentShader=s.fragmentShader.replace("#include <roughnessmap_fragment>",`
      float waterline=(1.-smoothstep(.05,4.5,cp.y+agg.g*1.7+cloud*.95));
      vec2 cut=vec2(abs(cn.x)>.7?cp.z:cp.x,cp.y);
      float trickle=texture2D(stone,cut*vec2(.44,.014)+vec2(.041*bleach,.0)).r;
      float wetness=smoothstep(.44,.63,trickle)*smoothstep(.31,.64,bleach);
      float soak=clamp(.72*waterline+.87*(.57-agg.g)+.55*(.62-cloud)+.30*wetness,.0,.97);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.24,.33,.37),soak);
      #include <roughnessmap_fragment>
      roughnessFactor=mix(.78,.32,soak);
      float tide=cp.y-.32-.071*(cloud-.5)-.036*(agg.r-.5);
      diffuseColor.rgb*=.48+.52*smoothstep(-.03,.03,tide);
      diffuseColor.rgb+=vec3(.034,.039,.04)*exp(-abs(tide)*41.);`)},e}function Nv(i){const t=cs(i,8422536),e=cs(i,4278091),n=cs(i,5593951);i.shell({wall:t,floor:4936280,ceiling:!1}),i.fog(10202812,.0158,.086),i.light(13560831,9015192,.47,16773847,2.31,[-8,48,-14]);const s=i.pool(0,.035,0,44,50,2108467,void 0,!0);for(const M of[-1,1]){for(const S of[-1,0,1]){const C=M*19.6,U=S*16.57;i.box(C,22.6,U,4.8,45.2,13.32,n,.043),i.block(C,U,4.8,13.32)}i.box(M*16.08,6,-3,2.45,1.2,42,e,.04),i.box(M*16.15,6.68,-3,2.59,.17,42,t,.025);for(const S of[-1,1]){const C=M*10.42,U=S*23.87;i.box(C,24.5,U,11,43,2.25,e,.035),i.box(C,2.94,U,11,.13,2.25,n,.01)}}i.box(-10.84,18,-6,2.87,36,23,n,.066);for(const M of[-1,1])for(let S=0;S<2;S++){const C=21.9*M,U=8.272*(2*S-1);i.box(C,21.1,U,.21,41,1.31,new Ne({color:12703193}))}i.box(-10.84,36.13,-6,2.92,.23,23.18,e,.016),i.block(-10.84,-6,2.87,23),i.box(11.4,12,11,2,24,11,e,.053),i.block(11.4,11,2,11);for(const M of[-1,1])i.box(8.28+.68*M,.155,-4,.077,.312,8.2,e,.014),i.box(8.28+.68*M,.319,-4,.095,.035,8.2,n,.008);i.box(8.28,20.5,-4,1.36,41,8.2,t,.052),i.block(8.28,-4,1.36,8.2);const r=new Ts;r.moveTo(-13,0),r.lineTo(-7.2,0),r.absarc(0,0,7.2,Math.PI,0,!0),r.lineTo(14,0),r.lineTo(14,21),r.lineTo(-13,21),r.closePath();const o=new It(new vr(r,{depth:2.91,curveSegments:56,bevelThickness:.028,bevelSize:.028,bevelSegments:2}),cs(i,3357246));o.position.z=-14.6,o.castShadow=o.receiveShadow=!0,i.scene.add(o);const a=cs(i,10060652);for(let M=0;M<6;M++){const S=7.09-M*.15,C=new It(new jn(S,S,.48,128,1,!0,Math.PI/2,Math.PI),a);C.rotation.x=Math.PI/2,C.position.z=-11.93-M*.477,a.side=we,C.castShadow=C.receiveShadow=!0,i.scene.add(C);const U=new It(new Tn(S,S+.16,128,1,0,Math.PI),a);if(U.position.z=C.position.z+.24,i.scene.add(U),M===5){const F=new It(new Tn(S,7.21,128,1,0,Math.PI),a);F.position.z=C.position.z-.24,i.scene.add(F)}}for(const M of[-1,1])i.block(10.5*M,-13.15,7.24,3.02),i.box(M*9.35,9.9,-22.57,13.5,19.8,.33,t),i.block(M*9.35,-23.55,13.7,2.9);const l=cs(i,13028813);l.emissive.setHex(11379343),i.box(0,14.04,-22.23,18.6,17.98,.24,l).castShadow=!1;for(const M of[-1,1])i.box(M*5.9,2.525,-22.23,6.8,5.05,.24,l).castShadow=!1;for(const M of[-1,1])i.box(M*2.64,2.46,-21.74,.28,4.92,.76,n,.019),i.block(M*2.64,-21.74,.28,.76);i.box(0,5.13,-21.74,5.56,.42,.76,n,.019);const c=l.onBeforeCompile;l.customProgramCacheKey=()=>"rain-apse",l.onBeforeCompile=(M,S)=>{c.call(l,M,S),M.fragmentShader=M.fragmentShader.replace("#include <opaque_fragment>",`
    float sunPatch=cp.x*.85+cp.y*.67;
    float veil=smoothstep(.7,1.45,sunPatch)*(1.-smoothstep(6.,6.53,sunPatch));
    outgoingLight*=.36+veil*.89+smoothstep(.0,5.,cp.y)*.28;
    outgoingLight+=vec3(.25,.18,.12)*exp(-cp.y*1.26)*(.48+trickle);
    #include <opaque_fragment>`)};const u=new ue({uniforms:{clouds:{value:Us}},vertexShader:"varying vec2 st; void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st; uniform sampler2D clouds;
    void main(){
      float cloudsA=texture2D(clouds,st*.7).r;
      float cloudsB=texture2D(clouds,st*1.83).r;
      gl_FragColor=vec4(vec3(1.02,1.19,1.34)*(.55+.41*cloudsA+.19*cloudsB+1.48*st.y),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`});i.box(0,46.51,0,54,1,60,u).castShadow=!1;const h=Ke(8148),p=[17800,35500,68800,101e3][i.q],d=new Float32Array(p*4),g=new Es(new Float32Array(p),1);for(let M=0;M<p;M++)d.set([h()*34-17,h()*49.8-24.9,h(),h()],M*4);const v=new Kc;v.setAttribute("position",new Ht([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),v.setIndex([0,1,2,0,2,3]),v.instanceCount=p,v.setAttribute("seed",new Es(d,4)),v.setAttribute("lost",g);const m={center:{value:new pt},startAt:{value:1e7},releaseAt:{value:1e7},t:{value:0},rate:{value:[1.41,1.16,1,.86][i.q]}},f=new ue({uniforms:m,vertexShader:Iv,fragmentShader:Uv,transparent:!0,depthWrite:!1}),y=new It(v,f);y.frustumCulled=!1,y.renderOrder=3,i.scene.add(y);let _=!1,x=-1;const b=m.center.value,w=M=>M<=0?0:M-.29*(1-Math.exp(-M/.29));function T(M){if(!(m.startAt.value>M)){for(let S=0;S<p;S++){const C=Math.hypot(d[S*4]-b.x,d[S*4+1]-b.y);if(C>15)continue;const U=w(M-m.startAt.value)-w(M-m.releaseAt.value-C*.086);g.array[S]+=U*(1-Jt.smoothstep(C,9,15))}g.needsUpdate=!0}}const R=s.material;return R.uniforms.rainStart=m.startAt,R.uniforms.rainRelease=m.releaseAt,R.uniforms.rainPoint={value:new pt},R.fragmentShader=`uniform vec2 rainPoint;uniform float rainStart,rainRelease;
`+R.fragmentShader.replace("jit*.34","jit*.66").replace("n=n*1.32","n=n*2.29").replace("dir*ripple*5.9","dir*ripple*7.46").replace("float fr=.37+.53","float fr=.39+.54").replace("float age=fract(time*.52+rng);",`float range=distance(p,rainPoint);
    float age0=max(0.,time-rainStart),age1=max(0.,time-rainRelease-range*.086);
    float shift=age0-age1+.29*(exp(-age0/.29)-exp(-age1/.29));
    float age=fract((time-shift*(1.-smoothstep(9.,15.,range)))*.52+rng);`),{shots:[[0,1.65,23.6,0,5.2,-4,62],[-1.7,1.32,4.8,0,1.16,-12,54],[3,1.24,4,-1,1.72,-11,54],[-3,.24,3,-2,.12,0,38],[6.4,.53,-12,-6.6,11,8,71]],hint:M=>M.done?"":"按住 E　/　留住这场雨",leave(){_=!1,m.startAt.value=m.releaseAt.value=1e7,x=-1},update(M){const{p:S,t:C}=M;if(m.t.value=C,M.tour)m.startAt.value=4.75,m.releaseAt.value=10.22,b.set(0,2);else{const U=M.active&&M.held;if(U&&!_&&(T(C),m.startAt.value=C,m.releaseAt.value=1e7,b.set(S.x,S.z),M.sound(123,2.2,.025,S)),!U&&_&&(m.releaseAt.value=C,M.sound(220,1.87,.019,S)),U&&!M.done&&C-m.startAt.value>1.5&&M.discover(),M.active&&C>x){const F=C*.8;M.sound(550+265*Math.sin(1.8*C),.24,U?.002:.009,new I(S.x+2*Math.sin(F),.16,S.z+2*Math.cos(F))),x=C+.39+.42*(1+Math.sin(2.43*C))}_=U}R.uniforms.rainPoint.value.set(b.x,b.y+i.scene.position.z)}}}const Fv=Object.freeze(Object.defineProperty({__proto__:null,default:Nv},Symbol.toStringTag,{value:"Module"})),{sin:zv,cos:Ov,PI:Ao}=Math,Bv=2*Ao,sr=I,Ta=Jt.smoothstep,kv=`
attribute vec4 origin;
attribute vec2 shade;
uniform float pulse, clock;
uniform vec3 witness;
varying float patina;
varying vec3 stonePoint;
mat3 spinChip(vec3 a,float angle){
 float c=cos(angle),s=sin(angle),b=1.-c;
 return mat3(
  c+b*a.x*a.x,b*a.y*a.x+s*a.z,b*a.z*a.x-s*a.y,
  b*a.x*a.y-s*a.z,c+b*a.y*a.y,b*a.z*a.y+s*a.x,
  b*a.x*a.z+s*a.y,b*a.y*a.z-s*a.x,c+b*a.z*a.z);
}
`,Vv=`
vec3 delta=vec3(0.); mat3 turn=mat3(1.);
if(shade.y==3.) {
float key=origin.w;
vec3 relative=origin.xyz-witness;
float distanceToBody=length(relative*vec3(1.,.79,1.));
float front=pulse*11.8-distanceToBody+key*1.6-smoothstep(7.,12.,origin.y)*2.35;

 // Open two irregular seams from the sides. A continuous central section
 // holds together until the wave has travelled through the outer drapery.
 vec3 gaze=normalize(vec3(-witness.x,.001,-witness.z));
 vec3 wing=vec3(-gaze.z,0.,gaze.x);
 float lateral=dot(origin.xyz,wing);
 float seam=lateral+.32*sin(origin.y*1.8+origin.z*.91);
 float edge=smoothstep(.44,1.84,abs(seam));
 front-= (1.-edge)*(.86+4.2*smoothstep(2.,9.,origin.y))+2.31*(1.-key);
// Preserve the core in the observer's sightline and let the mass at
 // the hem open into two continuous streams rather than a radial burst.
 float rim=smoothstep(.34,1.83,abs(seam));
 float release=smoothstep(-.6,4.7,front)*smoothstep(.0,.62,pulse);
 release*=smoothstep(.11,.49,key)*rim*(.46+.54*smoothstep(-1.,1.,dot(origin.xyz,-gaze)));
 release*=.73+.27*smoothstep(3.1,7.7,origin.y);
float lag=1.+.11*sin(front*1.1)*exp(-max(0.,front)*.18);
float a=key*311.61;
float phase=clock*.31+a;
vec3 axis=normalize(vec3(cos(a),sin(a*1.7),sin(a)));
// A fault separates the mass borne on the left shoulder.
float line=origin.y+.92*origin.x+sin(origin.z*2.6+origin.y*.6)*.57;
float fracture=exp(-pow(abs(line-8.4)*.73,2.));
float ambient=(.98*fracture+.028)*smoothstep(.58,.986,key);
ambient*=smoothstep(.36,2.,abs(origin.x))*smoothstep(.0,.75,origin.y);
ambient*=.72+.24*sin(phase);

float wind=release*lag*(.12+.88*smoothstep(.09,.82,key+.13*edge));
turn=spinChip(axis,wind*(1.35+.81*sin(phase))+ambient*.8);
delta=normalize(vec3(origin.x,.2,origin.z))*ambient*(4.48+sin(phase*.93));
 delta.y+=ambient*(1.7+sin(phase*.87));
vec3 vector=normalize(.34*axis+wing*tanh(3.*seam)*1.72+.61*vec3(0,1,0)+.52*gaze);
vec3 offset=vector*(.3+key*key*3.56)+vec3(cos(phase),.72*sin(phase)+1.8,sin(phase))*.72;
if(key<.007 && origin.y<6. && rim>.6){
 wind=release*lag;
 float r=2.6+.44*sin(phase);
 vec3 halo=witness+vec3(cos(phase)*r,1.4+.87*cos(phase*2.)+.15*origin.y,sin(phase)*r);
 offset=halo-origin.xyz;
}
// Preserve a clear hand span at the eye even on the return swing.
 vec3 farPoint=origin.xyz+offset*wind+delta-witness;
 float clearance=smoothstep(.46,1.63,length(farPoint));
 delta+=offset*wind;
 delta+=normalize(farPoint+vec3(.001))*(1.-clearance)*1.18*wind;
delta.y=max(delta.y,-origin.y+.17*release);
}
// The elbow is the fixed point of a single slow gesture.
vec3 elbow=vec3(2.08,8.29,1.94);
float bend=(shade.y==1.?1.:0.)*(.5+.5*sin(clock*.33));
mat3 lift=spinChip(normalize(vec3(-1.,0.,.2)),.257*bend);
vec3 home=elbow+lift*(origin.xyz-elbow);
turn=turn*lift;
patina=shade.y>=2.?-shade.x:shade.x;
stonePoint=position;
`;function Hv(i){const t=yh("figure",i.q,Th),e={clock:{value:0},pulse:{value:0},witness:{value:new sr(0,2,15)},stone:{value:Us}},n=new Be({color:14735564,roughness:.68}),s=new fh({depthPacking:Gu});for(const o of[n,s])o.customProgramCacheKey=()=>o===s?"lostDepth":"lostMarble",o.onBeforeCompile=a=>{Object.assign(a.uniforms,e),a.vertexShader=kv+a.vertexShader.replace("void main() {",`void main() {
`+Vv).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=turn*objectNormal;`).replace("#include <begin_vertex>","vec3 transformed=home+turn*(position-origin.xyz)+delta;"),o!==s&&(a.fragmentShader=`varying float patina; varying vec3 stonePoint; uniform sampler2D stone;
`+a.fragmentShader.replace("#include <map_fragment>",`
     vec2 uv=stonePoint.xy+stonePoint.z*vec2(.61,-.39);
     vec3 grit=texture2D(stone,uv*.507).rgb;
     float vein=sin(dot(stonePoint,vec3(6.,-2.,3.))+grit.x*3.);
     float dust=texture2D(stone,uv*2.).b;
     if(patina<0.) diffuseColor.rgb*=vec3(.759,.764,.773);
     diffuseColor.rgb*=abs(patina)*(.936+.52*(grit.x-.5)+.315*(dust-.5)-.136*smoothstep(.91,1.,vein));
    `))};const r=new It(t,n);return r.frustumCulled=!1,r.castShadow=r.receiveShadow=!0,r.customDepthMaterial=s,i.scene.add(r),{uniform:e,depth:s}}function Gv(i,t,e){const n=e.clone().lerp(t,.5),s=t.clone().sub(e).normalize(),r=[18,28,42,56][i.q],o=t.distanceTo(e),a=new ue({transparent:!0,blending:xs,depthWrite:!1,side:we,uniforms:{invCount:{value:1/r}},vertexShader:`
   varying vec2 tex; varying float fall;
   void main(){
    tex=uv*2.-1.;
    vec4 p=instanceMatrix*vec4(position,1.);
    fall=smoothstep(-3.,8.,p.y);
    gl_Position=projectionMatrix*modelViewMatrix*p;
   }`,fragmentShader:`
   varying vec2 tex; varying float fall;
   uniform float invCount;
   void main(){
    float t=length(tex);
    float glow=exp(-t*t*7.)*.56+.44*(1.-smoothstep(.39,.92,t));
    gl_FragColor=vec4(vec3(.96,.73,.47),glow*invCount*fall*1.49);
   }`}),l=new hi(new xn(1,1),a,r),c=new me;c.rotation.x=-Ao/2;for(let g=0;g<r;g++){const v=g/r;c.position.y=(v-.5)*o,c.scale.setScalar(3+(1-v)*11),c.updateMatrix(),l.setMatrixAt(g,c.matrix)}l.position.copy(n),l.quaternion.setFromUnitVectors(new sr(0,1,0),s),i.scene.add(l);const u=new ce,h=Ke(37),p=[];for(let g=0;g<550*(i.q+1);g++){const v=h(),m=h()*Bv,f=(4-3*v)*Math.sqrt(h());p.push(f*Ov(m),(v-.5)*o,f*zv(m))}u.setAttribute("position",new Ht(p,3));const d=new Hi(u,new Vc({size:.015,color:16244665,transparent:!0,opacity:.44,depthWrite:!1}));return d.position.copy(l.position),d.quaternion.copy(l.quaternion),i.scene.add(d),d}function Wv(i){i.shell({wall:4539722,ceiling:4538946,floor:3421239}),i.fog(1581872,.021,.09);const t=i.concrete(5262924),e=i.concrete(2566447),n=i.concrete(6643543);for(const _ of[-1,1]){for(let b=0;b<6;b++){const w=_*(11.7+b*1.3),T=-15+b*6.7;i.box(w,16.21,T,2.4,31.58,4.9,t,.032),i.box(w,.232,T,2.22,.376,4.62,e),i.box(w,.069,T,2.53,.136,5.07,n,.016),i.box(w,.401,T,2.336,.032,4.856,n,.006),i.box(w-_*.69,16.21,T+2.58,.46,31.58,.29,n,.024),i.box(w+_*.39,16.21,T+2.65,.71,31.58,.42,e),i.block(w,T+.205,2.4,5.31)}i.box(_*9,16,-18,9,32,4,t),i.block(_*9,-18,9,4);const x=new rn(13223360,_>0?97:54,33,2);x.position.set(_*6.7,11.6,-6.8),i.scene.add(x)}i.box(0,19.24,-18.14,9,25.52,3.72,t,.04),i.box(0,6.424,-18.14,9,.112,3.71,e);const s=new sr(-8.3,31.88,13.2),r=new sr(.09,11.67,1.44),o=r.clone().lerp(s,-r.y/(s.y-r.y)),a=new It(new pi(1.32,64),new Ne({color:new qt(8,6,3)}));a.position.copy(s),a.rotation.x=Ao/2;const l=new It(new Rs([new pt(1.297,0),new pt(1.392,-.16),new pt(2.227,-1.083),new pt(2.228,-1.149),new pt(2.651,-1.149),new pt(2.667,-1.106),new pt(2.812,.15)],80),t);l.position.copy(s),i.scene.add(l);const c=new rn(16768952,45,13,2);c.position.copy(s).y-=2.7,i.scene.add(c);const u=new rp(16771016,2420,46,.28,.61,2);u.position.copy(s),u.target.position.copy(r),u.castShadow=i.q>0,u.shadow.mapSize.setScalar([512,1024,2048,2048][i.q]),u.shadow.camera.near=6,u.shadow.camera.far=43,u.shadow.normalBias=.016,u.shadow.bias=-12e-5;const h=new $c(11847126,9923921,.286),p=new rn(16574924,14.6,15,1.9);p.position.set(2.09,10.19,5.28),i.scene.add(a,u,u.target,h,p);const d=Gv(i,s,o),{uniform:g,depth:v}=Hv(i);let m=0,f=0;const y=new It(new xn(8,7),new ue({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 pos; void main(){pos=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 pos; void main(){float r=length(pos+vec2(.04,.04));gl_FragColor=vec4(.002,.002,.003,.8*(1.-smoothstep(.35,.79,r)));}"}));return y.rotation.x=-Ao/2,y.position.y=.009,i.scene.add(y),i.block(0,0,4.92,4.79),{shots:[[0,1.65,24.4,0,7.2,0,40],[-7.6,5.9,17.4,0,7.6,0,49],[-3.8,2.6,6.8,.6,9.25,1,60],[-2.28,11.64,5.02,.3,12.3,1.85,46],[-9.1,7.6,19.5,1,9,0,59]],update(_){g.clock.value=_.t;const x=Math.hypot(_.p.x,_.p.z),b=1-Ta(x,3.5,11)+.21*Ta(x,5.7,7.8)*(1-Ta(x,7.8,10.8)),w=Math.min(_.dt,.055);m+=(b-g.pulse.value)*w*6.5,m*=Math.exp(-w*4.05),g.pulse.value+=m*w,g.witness.value.lerp(_.p,1-Math.exp(-w*3.5)),_.active&&!_.done&&(f=b>.41?f+_.dt:0,f>1.4&&(_.sound(94,2,.055,new sr(0,9,1)),_.discover())),d.rotateY(_.dt*.044)},leave(){f=0,g.pulse.value=0,m=0},dispose(){v.dispose()}}}const Xv=Object.freeze(Object.defineProperty({__proto__:null,default:Wv},Symbol.toStringTag,{value:"Module"}));function qv(i){i.fog(16776956,.035,.17),i.light(14871807,15785159,.77,16773080,4.1,[-5,7,-2]);const t=new ue({side:Pe,vertexShader:`varying vec3 direction;
      void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 direction;
    void main(){
      vec3 d=normalize(direction);
      float key=smoothstep(-1.,1.,dot(d,normalize(vec3(-.57,.4,-.77))));
      gl_FragColor=vec4(mix(vec3(.68,.72,.79),vec3(1.75,1.66,1.5),key),1.);
    }`}),e=new It(new xr(76,48,32),t);i.scene.add(e);const n=new It(new pi(66,128),new ue({vertexShader:"varying vec3 w; void main(){w=vec3(modelMatrix*vec4(position,1.));gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`uniform float rest;varying vec3 w;void main(){
       vec3 d=normalize(w-cameraPosition);
       float key=smoothstep(-1.,1.,dot(d,normalize(vec3(-.57,.4,-.77))));
       vec3 sky=mix(vec3(.68,.72,.79),vec3(1.75,1.66,1.5),key);
       float foot=exp(-.034*dot(w.xz,w.xz));
       float r=length(w.xz);
       // Pool of diffuse light from the off-centre opening. Warm penumbra at
       // the witness, cool bounced light around the perimeter of the room.
       float sun=length(w.xz-vec2(-2.55,1.1));
       float fall=smoothstep(3.39,4.52,sun);
       float halo=exp(-pow(abs(sun-3.71)*1.43,2.));
       sky*=mix(vec3(1.06,.997,.935),vec3(.69,.75,.84),fall);
       float line=abs(r-1.39);
       float width=max(.004,fwidth(r));
       float cut=(1.-smoothstep(.0,width,min(abs(r-4.4),line)))*.004/width;
       float wave=rest<0.?0.:exp(-abs(r-1.67*rest)*9.-rest*.63);
       cut+=.79*wave;
       sky*=.87+.13*dot(d,normalize(vec3(-.6,.2,.6)));
       sky=mix(sky,vec3(1.14,1.19,1.29),smoothstep(6.,23.,r));
       gl_FragColor=vec4(mix(sky,mix(vec3(1.28,1.245,1.16),vec3(.58,.628,.704),fall)+.066*halo,foot)-cut*.31,1.);
     }`}));n.rotation.x=-Math.PI/2,i.scene.add(n);const s=Uo("C");for(let v=0;v<(s==="A"?1:s==="B"?5:13);v++){const m=new ue({side:we,uniforms:{depth:{value:v}},vertexShader:`varying vec3 pt;
        void main(){pt=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);}`,fragmentShader:`varying vec3 pt;
      uniform float depth;
      void main(){
        float h=pt.y;
        vec2 dir=normalize(pt.xz);
        float s=dot(dir,normalize(vec2(.75,.55)));
        float b=.81+.35*cos(s*3.+depth*.53)+.045*depth;
        float shade=.81+.48*smoothstep(.05,5.,h)-.32*smoothstep(14.,19.5,h);
        vec3 plaster=mix(vec3(.69,.75,.87),vec3(1.,.956,.88),smoothstep(-1.,.5,s))*shade;
        gl_FragColor=vec4(mix(vec3(1.14,1.19,1.29),plaster*(b+.28+.6*exp(-abs(h-.1)*.33)),smoothstep(.3,4.95,h)),1.);
      }`}),f=24+v*.91,y=s==="A"?5.42:s==="B"?3.92:1.37,_=new It(new jn(f-2.4,f,20,144,1,!0,v*2.4+.45,y),m);_.position.y=10.25+v*.18,i.scene.add(_)}const r=new It(new Tn(10.6,36,192,1),new Ne({color:new qt(.82,.85,.9),side:we,fog:!1}));r.rotation.x=Math.PI/2,r.position.set(-3,19.5,1),i.scene.add(r);const o=No(i.q);o.material.fog=!1,o.scale.setScalar(.084),o.position.y=1.39,i.scene.add(o);const a=document.createElement("canvas");a.width=a.height=192;const l=a.getContext("2d"),c=l.createRadialGradient(96,96,0,96,96,96);c.addColorStop(0,"#100f0d"),c.addColorStop(1,"#100f0d00"),l.fillStyle=c,l.fillRect(0,0,192,192);const u=new Ne({transparent:!0,map:new nh(a),depthWrite:!1}),h=new It(new xn(1,1),u);h.rotation.x=-Math.PI/2,h.position.y=.004,i.scene.add(h);const p={value:-1};n.material.uniforms.rest=p;let d=-1,g=!1;return{enter(){d=-1,g=!1},shots:[[0,1.65,6,0,1.39,0,45],[.2,1.55,1.7,0,1.35,0,33],[.2,1.65,.83,0,1.4,0,42],[.03,1.42,.29,0,1.39,0,43],[-1,1.42,2,0,.8,0,57]],update(v){v.click&&d<0&&Math.hypot(v.p.x,v.p.z)<2.5&&(d=v.t);const m=v.tour?Math.max(0,v.t-6):d<0?0:Math.max(0,v.t-d),f=-o.geometry.boundingBox.min.y*o.scale.y,y=Math.max(0,m-1.64);p.value=m-1.64,o.position.y=1.39-(1.39-f)*Math.min(1,(m/1.64)**2)+.012*Math.sin(Math.min(1,y/.19)*Math.PI),e.position.copy(v.p),o.morphTargetInfluences[0]=(.21+.095*Math.sin(.28*(v.t-m)))*(1-Jt.smoothstep(m,.12,1.48)),o.rotation.y=.37+(v.t-m)*.016,m>1.64&&!g&&(g=!0,v.sound(124,.39,.046),v.sound(610,.11,.012),v.discover()),u.opacity=.58+.58*Math.exp(-o.position.y*5),h.scale.setScalar(.271+o.position.y*.481),h.position.x=o.position.y*.115,h.position.z=o.position.y*.037},hint:v=>d<0?Math.hypot(v.p.x,v.p.z)<2.5?"E　松手　/　RELEASE":"靠近石头　/　APPROACH":v.t-d>3?"E　回到序厅　/　RETURN":""}}const Yv=Object.freeze(Object.defineProperty({__proto__:null,default:qv},Symbol.toStringTag,{value:"Module"})),jv=`
attribute vec4 strand;
uniform float t, sizeScale, rest, struck;
uniform vec3 observer, impulse;
varying vec2 disk;
varying vec3 centre, vpos;
varying float radius, energy, sky;
mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
void main(){
 float a=strand.x+t*.079+.18*sin(.31*t)+.057*sin(strand.y*2.+t*.73);
 // Retain sheets at distance without locking the close-up to a lattice.
 float drift=sin(a*11.+strand.y*3.+t*.41);
 a+=strand.z*(.009+.008*drift)+.006*(strand.w-.5);
 float b=strand.y-.33*t+.044*(strand.w-.5)+.048*strand.z*drift;
 float phase=3.*a-t*.69;
 float wave=sin(phase);
 float neck=exp(3.1*(cos(2.*a+t*.45)-1.));
 float breath=sin(.43*t);
 float swell=1.+.068*breath-.22*neck+.06*cos(phase*2.);
 float twist=2.*a+.27*t+.6*wave;
 vec3 root=vec3((9.65+sin(phase)*.82)*cos(a),3.11*sin(a)+1.57*sin(2.*a+.22*t)-.97*cos(a+.3),4.08*sin(2.*a-.21*t)+1.2*sin(a));
 vec2 crossSection=vec2(2.91*cos(b),1.39*sin(b))*swell;
 crossSection+=vec2(.36*sin(4.*b+phase),.52*cos(2.*b-phase));
 crossSection=turn(twist)*crossSection*(1.+.13*strand.z+pow(max(strand.z,0.),14.)*.45);
 vec3 radial=vec3(cos(a),sin(a),0.);
 vec3 q=root+radial*crossSection.x+vec3(0.,0.,crossSection.y);
 float tail=strand.z*strand.z*strand.z;
 float driftPhase=a*2.+.52*t+.2*strand.z;
 float slip=sin(b+phase+t*.23);
 #ifdef HELIX
   float x=cos(a),axis=4.7*x-.34*t+sin(b)*.85;
   float w=3.2+1.6*sin(a)+crossSection.y;
   q=vec3(10.*x+crossSection.x,cos(axis)*w+x*1.9,sin(axis)*w+3.4*sin(a));
 #elif defined(CANOPY)
   vec2 cut=turn(.34*sin(.41*t)+a*2.)*vec2(3.2*cos(b),sin(b));
   float fold=.57*sin(3.*a+.28*t)+.33*cos(4.*a+.34*t);
   q=vec3(8.*cos(a),3.8*sin(a)+1.1*cos(a),6.1*sin(2.*a+.3*t));
   q.xy+=vec2(cos(a),sin(a))*(fold*2.+cut.x);
   q.z+=cut.y+1.8*cos(b)*sin(driftPhase);
 #else
   float signY=sign(sin(a));
   float wing=cos(a);
   float rib=pow(abs(sin(a)),.55);
   float curl=sin(wing*3.3+.4*t+1.24*signY+.65*sin(b)+.06*strand.z);
   float pinch=mix(.15,1.,smoothstep(.03,.78,abs(wing+.4*sin(t*.33))));
   q=vec3(10.55*wing+1.04*cos(b+wave)+.5*strand.z,2.25*wing+rib*signY*(1.48+3.04*pinch),5.48*sin(a*2.+.31*t));
   q.y+=curl*1.92+cos(b)*(.75+pinch*.59)+.73*sin(driftPhase)+1.37*sin(3.*a+.26*t);
   q.x+=1.82*signY*rib*cos(wing*1.27+.37*t);
   q.z+=sin(b)*2.22+1.8*curl-1.;
 #endif
 q+=tail*vec3(cos(3.*b),sin(b),slip)*(.39+pow(abs(tail),4.)*1.24);
 // Visibility of the skylights across the fold, approximated by its local
 // elliptical normal. The interior of the flock catches much less light.
 vec2 gradient=turn(twist)*vec2(.49*cos(b),sin(b));
 vec3 normalAtFold=normalize(radial*gradient.x+vec3(0.,0.,gradient.y));
 float exposed=dot(normalAtFold,normalize(vec3(-.48,.91,.29)));
 float crest=smoothstep(-.49,.94,exposed);
 sky=(.033+1.35*crest*crest)*(.25+.81*smoothstep(-.96,.75,strand.z));
 sky*=.23+.87*smoothstep(-8.,6.,q.z+1.9*sin(4.*a));
 sky+=.041*pow(.5+.5*sin(7.*a-b+t*.55),4.);
 q*=vec3(1.+.09*breath,.97,1.0);
 q.xz=turn(.37*sin(t*.12))*q.xz;
 q.y=6.91+q.y*.87;
 float tide=smoothstep(-.65,1.,sin(t*.44+.34*q.x));
 q.y+=.52*tide;
 q.xz*=1.-.084*tide;
 q.y=.38+sqrt((q.y-.38)*(q.y-.38)+.03);
 // The wave packet travels at a fixed speed across the whole sculpture.
 float age=t-struck;
 vec3 diff=q-impulse;
 float path=length(diff)-5.6*age;
 float packet=exp(-.3*path*path)*smoothstep(0.,.14,age)*(1.-smoothstep(3.,6.,age));
 q+=diff/(.001+length(diff))*(packet*(1.87+strand.z*.44));
 energy=packet*.84+pow(.5+.5*cos(4.*b+7.*a-t*2.5),17.)*pow(.5+.5*cos(phase-.86*t),7.);
 // The observer peels away only the outer lamina. Preserve the large silhouette.
 float catchment=smoothstep(.0,.46,rest-.42*strand.y/6.283)*smoothstep(.908,.979,strand.w)*(1.-smoothstep(12.,17.,length(observer.xz)));
 float orbit=2.*b+a+.44*strand.z;
 vec3 satellite=observer+vec3(3.62*cos(orbit),.39*sin(2.*orbit+t)+.38*strand.z-.21,3.62*sin(orbit));
 q=mix(q,satellite,catchment)+vec3(0.,sin(orbit),cos(orbit))*2.*sin(catchment*3.14159);
 sky=mix(sky,.91,catchment);
 vec3 toEye=q-observer;
 float dist=length(toEye);
 q+=normalize(toEye+vec3(.0001))*max(0.,2.7-dist)*.86;
 q.y=max(.19,q.y);
 radius=(.038+.043*strand.w+.009*strand.z)*sizeScale*(1.-.19*catchment);
 centre=(modelMatrix*vec4(q,1.)).xyz;
 vpos=(viewMatrix*vec4(centre,1.)).xyz;
 // Camera-facing impostors. Reconstruct the spherical surface and depth per pixel.
 vec3 outward=normalize(-vpos);
 vec3 right=normalize(cross(vec3(0.,1.,0.),outward));
 vec3 up=cross(outward,right);
 disk=position.xy;
 gl_Position=projectionMatrix*vec4(vpos+(right*disk.x+up*disk.y)*radius,1.);
}`,$v=`
uniform mat4 projectionMatrix, modelMatrix;
varying vec2 disk;
varying vec3 centre, vpos;
varying float radius, energy, sky;
float pane(vec2 uv,vec2 halfSize,float blur){
 vec2 edge=abs(uv)-halfSize;
 return 1.-smoothstep(-blur,blur,max(edge.x,edge.y));
}
void main(){
 float d=dot(disk,disk);
 if(d>1.)discard;
 float nz=sqrt(1.-d);
 vec3 outward=normalize(-vpos);
 vec3 right=normalize(cross(vec3(0.,1.,0.),outward));
 vec3 up=cross(outward,right);
 vec3 n=outward*nz+right*disk.x+up*disk.y;
 vec4 hit=projectionMatrix*vec4(vpos+radius*n,1.);
 gl_FragDepth=hit.z/hit.w*.5+.5;
 vec3 R=reflect(-outward,n)*mat3(viewMatrix);
 vec3 N=n*mat3(viewMatrix);
 vec3 p=centre-modelMatrix[3].xyz;
 float softness=clamp(.095*length(vpos),.09,3.1);
 // Parallax-correct reflections of the four skylights and the floor's virtual image.
 vec2 above=p.xz+(19.95*sign(R.y)-p.y)*R.xz/max(.0001,abs(R.y))*sign(R.y);
 vec2 uv=abs(above)-vec2(7.45,7.8);
 float panel=pane(uv,vec2(5.4,6.7),softness);
 vec2 side=p.yz+R.yz*(21.7-sign(R.x)*p.x)/max(.001,abs(R.x));
 float strip=pane(vec2(side.x-9.,abs(side.y)-9.),vec2(8.5,2.8),softness);
 float env=.014+.2*max(R.y,0.)+.09*max(-R.y,0.)+.29*exp(-abs(R.y-.062)*11.);
 env+=panel*(R.y>0.?4.36:.58)+strip*1.97;
 // Area-light prefilter for sub-pixel highlights.
 float soft=pow(max(0.,dot(R,normalize(vec3(-.46,.8,.16)))),5.);
 env+=soft*.37;
 float occ=.75+.23*N.y+.11*nz;
 vec3 color=vec3(.94,.974,1.02)*env*occ*sky;
 color+=vec3(.76,.83,.98)*(.22*pow(1.-nz,3.)+.025+.102*energy)*sqrt(sky);
 color+=vec3(1.,.86,.61)*energy*(.098+.76*panel);
 gl_FragColor=vec4(mix(color,vec3(.022,.032,.041),smoothstep(16.,57.,length(vpos))*.5),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;function Zv(i){i.shell({wall:3751234,floor:1316893,ceiling:1382428}),i.light(14214399,9933971,.41,16774889,1.42,[-11,27,6]),i.fog(3751752,.011,.26),i.pool(0,.015,0,44,50,1120028);const t=new ue({vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;void main(){
      float edge=max(abs(v.x)/5.4,abs(v.z)/6.7);
      float l=.08+.66*(1.-smoothstep(.12,1.,edge));
      gl_FragColor=vec4(vec3(.91,.94,1.)*l,1.);
    }`}),e=new hi(new Ce(11,.59,.087),i.concrete(3488320),44),n=new se;let s=0;i.scene.add(e);for(const f of[-1,1]){const y=new rn(f===1?13822463:16244416,143,23);y.position.set(f*13,6,-18),i.scene.add(y)}const r=new Ne({color:new qt(.21,.254,.29)}),o=i.concrete(3751234);for(const f of[-1,1]){for(const y of[-1,1]){for(let _=0;_<11;_++)n.makeRotationX(-.02).setPosition(7.45*f,19.53,7.8*y+1.276*(_-5)),e.setMatrixAt(s++,n);i.box(7.45*f,20.95,7.8*y,11.3,1.95,13.9,o,.05).castShadow=!1,i.box(7.45*f,19.95,7.8*y,10.8,.06,13.4,t).castShadow=!1,i.box(21.93*f,9,9*y,.05,17,5.6,r).castShadow=!1}for(const y of[-1,1])for(let _=0;_<6;_++){const x=i.box(20.7*f,9.3,(6.9+.9*_)*y,1.62,18.6,.085,o,.022);x.rotation.y=f*y*.39}for(const y of[-19,-5.95,0,5.95,19]){const _=Math.abs(y)>10?12:Math.abs(y)>1?1.5:9,x=19.7*f;if(Math.abs(y)===19)for(let b=0;b<5;b++)i.box(17.72*f,11,y-5.4+2.7*b,.36,22,.21,o,.032);i.box(x,11,y,3.6,22,_,o,.054),i.block(x,y,3.6,_)}for(const y of[-1,1]){const _=9*y;i.box(18.51*f,10.35,_,1.3,20.7,3.5,o,.03),i.block(18.51*f,_,1.3,3.5)}}const a=[8700,15700,32600,49600][i.q],l=Ke(7301),c=new Kc;c.setAttribute("position",new Ht([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),c.setIndex([0,1,2,0,2,3]);const u=new Float32Array(4*a);for(let f=0;f<a;f++){const y=2*Math.PI*(f+.37*l())/a,_=2*Math.PI*(f*.61803398875%1+.004*l());u.set([y,_,l()*2-1,l()],4*f)}c.setAttribute("strand",new Es(u,4)),c.instanceCount=a;const h={t:{value:0},sizeScale:{value:[1.52,1.22,1,.84][i.q]},rest:{value:0},observer:{value:new I},impulse:{value:new I},struck:{value:-100}},p=new It(c,new ue({defines:{[{A:"HELIX",B:"CANOPY",C:"WINGS"}[Uo("C")]]:1},uniforms:h,vertexShader:jv,fragmentShader:$v}));p.frustumCulled=!1,i.scene.add(p);const d=new I(0,6.3,0),g=new I;let v=-3,m=!1;return{shots:[[0,1.65,23,0,6,0,57],[4.1,4.1,22.7,0,6.9,0,52],[4,2,8,-1,6.1,0,66],[-9.5,7.1,6.8,-5,6.3,0,31],[15,1.1,-13,-2,6.3,1,63]],update(f){const{p:y,t:_,active:x,tour:b}=f;h.observer.value.copy(y),h.t.value=_;const w=Math.hypot(y.x,y.z),T=x&&w<14&&f.idle>1.1;if(h.rest.value=b?Jt.smoothstep(_,8.6,11.1)*(1-Jt.smoothstep(_,11.35,14.4)):Jt.damp(h.rest.value,T?1:0,1.25,f.dt),!!x){if(b)h.struck.value=5.6,h.impulse.value.set(-6,5,2);else if(f.click){const R=h.impulse.value,M=Math.max(1.6,g.subVectors(d,y).dot(f.dir)-3);R.copy(y).addScaledVector(f.dir,M),h.struck.value=_,!f.done&&w<18&&f.discover()}(f.click||!m&&T||b&&_>=5.6&&_<5.8)&&_-v>.3&&(v=_,f.sound(436,1.5,.024,h.impulse.value),f.sound(659,1.85,.017,d)),!b&&!f.done&&T&&f.idle>3&&f.discover(),m=T}},leave(){h.rest.value=0,h.struck.value=-100,m=!1,v=-3},hint:f=>!f.done&&Math.hypot(f.p.x,f.p.z)<18?"轻触鼠标  /  唤起波动　　或静立片刻":""}}const Jv=Object.freeze(Object.defineProperty({__proto__:null,default:Zv},Symbol.toStringTag,{value:"Module"})),Xe=Math.PI,Dn=Xe*2,St=Dn/144,eo=.12,Ti=7,no=I;function Kv(i){i.shell({wall:13421252,floor:!1,ceiling:!1}),i.light(12508159,16438447,.53,16771269,4.2,[29,44,13]),i.fog(11980257,.0145,.114);const t=new Ne({color:new qt(2.4,3.3,4.2)});i.box(0,34,0,55,.5,60,t).castShadow=!1;const e=i.concrete(14868180),n=i.concrete(11245444),s=i.concrete(14077890,!0),r=i.concrete(9078142),o=new Ts;o.moveTo(-24,-27),o.lineTo(24,-27),o.lineTo(24,27),o.lineTo(-24,27),o.closePath();const a=new Eo;a.absarc(-Ti,0,8.6,0,120*St,!1),a.absarc(-Ti,0,5.4,120*St,0,!0),a.closePath(),o.holes.push(a);const l=new It(new jc(o,128),s);l.rotation.x=-Xe/2,l.receiveShadow=!0,i.scene.add(l);const c=new Map;function u(L,z){c.has(z)||c.set(z,[]),c.get(z).push(L.index?L.toNonIndexed():L)}function h(L,z,$,it,et,B,H,st=0){const ut=[],ct=[],Pt=Math.max(1,Math.ceil(($-z)*32)),Ct=(Q,tt,ot)=>new no(tt*Math.cos(z+($-z)*Q/Pt)-Ti,ot+st*Q/Pt,-tt*Math.sin(z+($-z)*Q/Pt));function D(Q,tt,ot,xt){for(const ft of[Q,tt,ot,Q,ot,xt])ut.push(ft.x,ft.y,ft.z),ct.push(ft.x,ft.y)}for(let Q=0;Q<Pt;Q++){const tt=Q+1;D(Ct(Q,it,H),Ct(Q,et,H),Ct(tt,et,H),Ct(tt,it,H)),D(Ct(Q,it,B),Ct(tt,it,B),Ct(tt,et,B),Ct(Q,et,B)),D(Ct(Q,et,B),Ct(tt,et,B),Ct(tt,et,H),Ct(Q,et,H)),D(Ct(Q,it,B),Ct(Q,it,H),Ct(tt,it,H),Ct(tt,it,B))}D(Ct(0,it,B),Ct(0,et,B),Ct(0,et,H),Ct(0,it,H)),D(Ct(Pt,it,B),Ct(Pt,it,H),Ct(Pt,et,H),Ct(Pt,et,B));const rt=new ce;rt.setAttribute("position",new Ht(ut,3)),rt.setAttribute("uv",new Ht(ct,2)),rt.computeVertexNormals(),u(rt,L)}const p=new Be({color:8872518,roughness:.48,metalness:.58});h(e,0,Dn,5.12,6,-16,.81),h(e,-.24,73*St,5.12,6,.81,13.1),h(n,0,Dn,2.18,2.92,0,13.1);for(let L=0;L<3;L++){const z=(75+L*20)*St;h(e,z,z+3.5*St,4.4,6,.81,12.6)}h(e,73*St,Dn-.24,2.6,6,12.6,13.1);for(let L=0;L<88;L++){const z=(68+L)*St;h(s,z,z+St,2.84,4.39,11.73-L*.124,12.08-L*.124)}h(n,68*St,156*St,2.88,4.3,11.2,11.78,-.124*88),h(r,68*St,156*St,4.29,4.35,11.24,11.35,-.124*88),h(s,73*St,Dn-.24,4.36,6.06,.81,.855),h(r,73*St,Dn-.24,5.88,6.06,12.38,12.51),h(e,0,Dn,5.62,6.12,12.5,12.68),h(s,71*St,120*St,7.94,8.65,.58,.64),h(r,0,Dn,5.15,6.04,13.1,13.22),h(n,St,71*St,8,8.53,-15,12.75);for(let L=0;L<14;L++){const z=(1+L*5)*St;h(e,z,z+4.51*St,8.51,8.61,0,12.62),h(p,z+4.51*St,z+5*St,8.5,8.546,0,12.73)}h(r,St,71*St,8.51,8.58,.01,.18),h(e,St,71*St,8.53,8.68,12.52,12.63);for(let L=0;L<59;L++){const z=(6+L)*St,$=4.05+L*.105;h(s,z,z+St,8.55,9.94,$,$+.32)}h(n,6*St,65*St,8.56,9.78,4.23,4.67,59*.105),h(e,6*St,65*St,9.74,9.91,4.37,4.87,59*.105),h(r,6*St,65*St,9.85,9.92,4.38,4.445,59*.105),h(e,3*St,6*St,8.55,9.94,4.05,4.66),h(e,65*St,68*St,8.55,9.94,10.14,10.83),h(n,3*St,4*St,8.59,9.89,4.64,12.69),h(n,67*St,68*St,8.59,9.89,10.8,12.69),h(s,3*St,68*St,8.59,9.95,12.62,12.76),h(e,.82*St,1.02*St,7.992,8.612,.01,12.75),h(e,.98*St,1.85*St,5.99,8.02,3.54,12.6),h(r,.95*St,1.84*St,5.94,8.08,3.5,3.59);for(const L of[0,-14.4])for(let z=0;z<7;z++){const $=(2+10*z)*St;h(p,$,$+10*St,7.884,7.959,L+1.12+1.2*z,L+1.192+1.2*z,1.2),h(p,$,$+.23*St,7.912,8.01,L+1.02+1.2*z,L+1.135+1.2*z)}h(e,1*St,71*St,8,8.67,12.75,12.89),h(e,1*St,71*St,5.9,8,12.16,12.75),h(n,71*St,120*St,8,8.6,-15,.58);const d=new Be({color:13288889,emissive:5326908}),g=new Ne({color:new qt(3,2.8,2.5)});for(const L of[0,-144]){h(d,(L+1)*St,(L+71)*St,5.97,8.03,(L===0?0:-14.4)+3.54,(L===0?0:-14.4)+3.77,70*eo);for(let z=4;z<70;z+=8){const $=(L===0?0:-14.4)+eo*z;h(g,z*St,(z+.15)*St,6,8,$+3.35,$+3.45),h(r,(z+.15)*St,(z+.64)*St,6,8,$+3.35,$+3.56)}}for(let L=-142;L<71;L++){if(L>=-24&&L<0)continue;const z=(L+1+(L<0?24:0))*eo;h(n,L*St,(L+1)*St,5.97,8.03,z-.33,z-.043),h(s,(L-.054)*St,(L+1)*St,5.97,8.03,z-.043,z)}for(let L=0;L<106;L++){const z=(72+L)*St,$=6+L*.116;h(e,z,z+St,6,8.55,$-.32,$)}h(n,72*St,178*St,5.97,8.55,4.99,5.86,.116*106),h(e,72*St,178*St,8.5,8.65,5.02,6.28,.116*106),h(r,72*St,178*St,8.43,8.61,4.9,5.02,.116*106),h(s,72*St,178*St,8.45,8.7,6.28,6.35,.116*106);function v(L,z,$,it,et,B,H=0,st=e){const ut=it*.393,ct=new Ts;ct.moveTo(-it/2,0),ct.lineTo(-ut,0),ct.absarc(0,et-ut-.84,ut,Xe,0,!0),ct.lineTo(ut,0),ct.lineTo(it/2,0),ct.lineTo(it/2,et),ct.lineTo(-it/2,et),ct.closePath();const Pt=new vr(ct,{depth:B,bevelEnabled:!0,bevelSegments:1,bevelSize:.022,bevelThickness:.022,curveSegments:28});if(Pt.translate(0,0,-B*.5).rotateY(H).translate(L,$,z),u(Pt,st),$===0)for(const Ct of[-1,1]){const D=(it*.5+ut)*.5*Ct,rt=it*.5-ut;i.block(L+Math.cos(H)*D,z-Math.sin(H)*D,H?B:rt,H?rt:B)}}for(let L=-2;L<=2;L++)v(L*8,-18,0,8,10,2.8),v(L*8,-18,10,8,10,2.8,0,n),v(L*8,-18,20,8,10,2.8),v(-19,L*8,0,8,15,2.4,Xe/2),v(-19,L*8,15,8,12,2.4,Xe/2,n),v(19,L*8,0,8,11,1.7,Xe/2),v(19,L*8,11,8,17,1.7,Xe/2),v(L*8,21,11,8,17,2);function m(L,z,$,it=0){const[et,B,H]=L,[st,ut,ct]=z,Pt=st-et,Ct=ct-H,D=Math.hypot(Pt,Ct),rt=(ut-B)*(it===Xe?-1:1),Q=Math.atan2(-Ct,Pt),tt=Math.round(D/.34),ot=new se().makeRotationY(Q).multiply(new se().makeRotationX(it)).setPosition(et,B,H);for(let ft=0;ft<tt;ft++){const yt=new Ce(D/tt+.002,Math.abs(rt/tt)+.15,$);u(yt.translate((ft+.5)*D/tt,(ft+.5)*rt/tt-.075,0).applyMatrix4(ot),s)}for(const ft of[-1,1]){const yt=new Ce(Math.hypot(D,rt),.115,.112);u(yt.rotateZ(Math.atan2(rt,D)).translate(D*.5,rt*.5-.63,ft*($*.5-.067)).applyMatrix4(ot),e)}const xt=new Ce(Math.hypot(D,rt),.6,$-.14);u(xt.rotateZ(Math.atan2(rt,D)).translate(D*.5,rt*.5-.443,0).applyMatrix4(ot),n)}m([-19,15,-5],[4,25,-5],3.25),m([4,25,-5],[4,20,-18],3.25),m([11,10,-18],[11,18,-.5],3.8),m([11,18,1],[11,11,17],3.8),m([-19,15,14],[-2,22,14],3),m([-2,22,14],[11,27,14],3,Xe),m([4,25,-5],[19,31,-5],3,Xe),m([-7,13.1,-1],[-7,20,-18],3),m([-15.3,6,0],[-15.3,10,-12],2.65);const f=new no(-6.36,18.24,-7.23),y=new no(11,18,.25),_=f.distanceTo(y),x=y.clone().sub(f).normalize(),b=x.clone().cross(new no(0,1,0)).normalize(),w=b.clone().cross(x);for(let L=0;L<54;L++){const z=(L+.5)/54,$=Xe*Jt.smoothstep(z,.11,.89),it=w.clone().applyAxisAngle(x,$),et=b.clone().applyAxisAngle(x,$),B=new se().makeBasis(x,it,et).setPosition(f.clone().lerp(y,z));u(new Ce(_/54+.01,.28,2.51).translate(0,-.14,0).applyMatrix4(B),s),u(new Ce(_/54+.027,.59,2.36).translate(0,-.533,0).applyMatrix4(B),n)}m([-19,15,4.3],[-12,18.2,4.3],2.65,Xe/2),i.box(-15.58,14.69,8.37,7.4,.62,2.51,n,.03),i.box(-15.58,14.956,8.37,7.49,.09,2.6,e,.012);for(const[L,z,$,it,et]of[[-6.36,18.24,-7.23,2.7,2.52],[-15,6,0,4,3],[-15.3,10,-14,2.9,5.5],[11,27.6,14,3.3,3.5],[15.3,27.6,14,6.3,3.5],[19,31.6,-5,4,3.3],[21.5,31.6,-5,4.8,3.3],[-12,15,7.5,2.82,2.7],[4,25,-5,3.3,3.3],[11,18,.25,3.8,2.3],[11,11,19,5,6],[-2,22,14,3,3],[0,11,20.6,41,4],[0,10,-18,42,4.6],[0,20,-18,42,4.6],[0,30,-18,42,4.6],[-18.8,15,0,4,42],[18.8,11,0,4,42]])i.box(L,z-.37,$,it,.54,et,n,.031),u(new Ce(it+.12,.1,et+.12).translate(L,z-.05,$),e),u(new Ce(it-.19,.145,et-.19).translate(L,z-.711,$),r);for(const L of[-16,-8,0,8,16])for(const z of[0,10,20]){const $=new Tn(3.151,3.307,64,1,0,Xe);u($.translate(L,z+6.016,-16.573),s)}for(const L of[-1,1])for(let z=-2;z<=2;z++){const $=8*z,it=L*19,et=L===1?1.79:2.49;for(const B of[-1,1]){const H=$+B*3.55;u(new Ce(et,.173,.92).translate(it,.09,H),r),u(new Ce(et+.065,.08,.96).translate(it,.216,H),n)}}for(const[L,z]of c){const $=new It(Ih(z),L);$.castShadow=$.receiveShadow=!0,i.scene.add($),z.forEach(it=>it.dispose())}c.clear();const T=new Yn,R=new Be({color:1513495,roughness:.91});function M(L,z,$,it){const et=new Yn,B=[],H=[];for(const[ct,[Pt,Ct,D,rt]]of it.entries())for(let Q=0;Q<16;Q++){const tt=Q*Xe/8;B.push(Ct*Math.sin(tt),Pt,rt+D*Math.cos(tt));const ot=16*ct+Q,xt=ct*16+(Q+1)%16;ct&&H.push(ot-16,xt-16,ot,ot,xt-16,xt)}const st=new ce;st.setAttribute("position",new Ht(B,3)),st.setIndex(H),st.computeVertexNormals();const ut=new It(st,R);return ut.castShadow=!0,et.position.set(z,$,0),et.add(ut),L.add(et),et}const S=M(T,0,.91,[[-.28,.001,.001,0],[-.279,.215,.152,-.027],[-.15,.203,.14,-.017],[.11,.156,.11,0],[.37,.19,.133,.012],[.48,.21,.121,.019],[.51,.189,.115,.018],[.57,.086,.088,.033],[.6,.06,.059,.053],[.65,.05,.05,.055]]),C=M(S,0,.55,[[.047,.044,.046,.077],[.063,.055,.074,.092],[.116,.084,.099,.081],[.13,.084,.106,.082],[.173,.09,.106,.07],[.226,.083,.093,.067],[.262,.055,.067,.062],[.274,.001,.001,.057]]),U=[-1,1].map(L=>{const z=M(T,L*.088,.91,[[-.47,.047,.049,.012],[-.42,.067,.072,.008],[-.28,.074,.082,0],[.02,.085,.098,0]]),$=M(z,0,-.418,[[-.424,.042,.051,-.012],[-.36,.049,.056,-.01],[-.14,.063,.075,-.017],[0,.066,.07,.008],[.047,.059,.065,.012]]),it=M($,0,-.409,[[-.083,.054,.138,.059],[-.052,.061,.142,.054],[-.024,.057,.117,.036],[.014,.046,.059,-.012],[.04,.045,.054,-.01]]),et=M(S,L*.19,.456,[[-.673,.003,.006,.125],[-.641,.026,.043,.112],[-.536,.039,.046,.085],[-.53,.054,.055,.089],[-.31,.055,.064,-.01],[-.14,.065,.076,0],[-.004,.067,.081,.006],[.052,.032,.054,.01],[.06,.001,.001,.01]]);return et.rotation.z=L*.061,{thigh:z,calf:$,foot:it,arm:et}});T.scale.setScalar(1.11),i.scene.add(T);const F=new I;let N=0,O=NaN,G=.3,Z=0,V=!1;const Y=L=>Math.hypot(L.x+Ti,L.z),W=L=>(Math.atan2(-L.z,L.x+Ti)+Dn)%Dn/St;return{shots:[[0,1.65,24,-4,9,-2,61],[7,8,16.5,-5,11,-2,73],[3.4,2.2,4,-3.5,3,-5,60],[.1,1.35,.55,-.75,1.2,-2.1,62],[-14,17.5,18,1,9,-9,67]],walk(L,z){const $=Y(L),it=Y(z),et=W(L),B=W(z);let H=$;const st=it<8.28&&(B<120||it<8.01),ut=et>=120;if(st&&!ut?H=Jt.clamp($,6.27,7.74):ut?H=Math.max($,6.3):(et<.85||et>119.15)&&it<8.56?H=Jt.clamp($,6.27,7.74):H=Math.max($,8.86),H!==$){const ct=Math.atan2(L.z,L.x+Ti);L.x=Math.cos(ct)*H-Ti,L.z=Math.sin(ct)*H}return H>8||ut?!1:(L.y=1.65+(et>=36?et-120:et)*eo+.045,et>10&&et<38&&(V=!0),!0)},hint:L=>!L.done&&L.p.z>0&&L.p.z<14?"沿左侧圆塔拾级而上":"",update(L){L.active&&V&&!L.done&&L.discover();const z=L.moving?1:0,$=6.6*Math.sin(L.p.x*.14+L.p.z*.078),it=Number.isNaN(O)?0:$-O;O=$,N=Jt.damp(N,z,10,L.dt),Z+=L.dt*N*5.4;const et=Math.abs(it)>1e-4&&z?Math.sign(it)*1.31:Math.atan2(L.dir.x,L.dir.z);G+=Math.atan2(Math.sin(et-G),Math.cos(et-G))*(1-Math.exp(-7*L.dt)),T.rotation.y=G,C.rotation.y=.33*Math.sin(Math.atan2(L.dir.x,L.dir.z)-G),S.rotation.y=.091*N*Math.cos(Z),S.rotation.x=.022+.011*Math.sin(.83*L.t)+.038*N;let B=1/0;for(const[H,{thigh:st,calf:ut,foot:ct,arm:Pt}]of U.entries()){const Ct=Z+H*Xe,D=.64*N*Math.pow(.5+.5*Math.cos(Ct),2);st.rotation.x=-.34*N*Math.sin(Ct)-.44*D,ut.rotation.x=D,Pt.rotation.x=.293*N*Math.sin(Ct)-.05,ct.rotation.x=-(st.rotation.x+ut.rotation.x),F.set(0,-.083,0).applyQuaternion(ct.quaternion).add(ct.position).applyQuaternion(ut.quaternion).add(ut.position).applyQuaternion(st.quaternion).add(st.position),B=Math.min(B,F.y)}T.position.set($,10-B*T.scale.y,-16.05)}}}const Qv=Object.freeze(Object.defineProperty({__proto__:null,default:Kv},Symbol.toStringTag,{value:"Module"})),tx=`
uniform float clock,inside,proximity;
uniform vec3 eye;
varying vec3 ray;
mat2 spin(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
float hash(vec2 p){
 vec3 h=fract(p.xyx*vec3(.1031,.1030,.0973));
 h+=dot(h,h.yzx+33.33);
 return fract((h.x+h.y)*h.z);
}
float n(vec2 p){
 vec2 i=floor(p), u=fract(p); u=u*u*(3.-2.*u);
 return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);
}
float cloud(vec2 p){
 float k=0.,a=.55;
 for(int i=0;i<OCT;i++){
  k+=a*n(p); p=mat2(1.83,1.17,-1.17,1.83)*p+31.8; a*=.51;
 }
 return k;
}
void main(){
 vec3 d=normalize(ray);
 vec2 local=(eye.xy+d.xy*eye.z/max(.0001,-d.z)-vec2(0.,16.3))/15.36;
 float r=length(local)*(1.-inside);
 vec2 warp=local*(.14+.25*proximity)*r*r*(1.-inside)*smoothstep(.08,3.,eye.z);
 d.xy+=warp/(1.+r*r)*max(.0,-d.z);
 d=normalize(d);
 float t=clock*.021;
 vec2 farUV=d.xy*2.4+vec2(d.z,-d.z*.7)+vec2(t*.16,0.);
 float gas=cloud(farUV*2.8);
 float mist=cloud(farUV*6.+gas*2.);
 vec3 col=vec3(.002,.003,.007)+vec3(.13,.23,.33)*pow(gas,4.)*(.3+mist);
 vec2 g=(eye.xy-vec2(0.,21.6)+d.xy*(eye.z+39.)/max(.05,-d.z))*.030;
 #ifdef ECLIPSE
 g=spin(-.78)*g;
 #elif defined(DRIFT)
 g=spin(.26)*g;
 g.x-=.43;
 g.y*=2.2;
 #else
 g=spin(-.39)*g;
 #endif
 g.y*=2.35;
 float l=length(g);
 if(l<2.5 && d.z<-.015){
  vec2 s=spin(3.6*log(l+.23)-t)*g;
  float w=cloud(6.*s+5.+t*.05);
  float arms=pow(.5+.5*sin(3.*atan(s.y,s.x)+w*4.),1.4);
  float detail=cloud(s*22.+2.*w);
  float filament=cloud(s*58.+detail*1.8);
  float a=(arms+.28)*pow(detail*1.23,3.)*pow(filament*2.,2.);
  vec3 amber=mix(vec3(.93,.65,.37),vec3(.28,.51,.77),smoothstep(.38,.99,l+detail-.38));
  vec3 stars=amber*(.13+w*w+a*2.6)*exp(-l*2.7);
  stars+=vec3(1.,.72,.4)*(.013/(.0004+l*l)+.07*exp(-abs(g.y)*14.)/(.05+l));
  // Filaments occlude the core, rather than add light.
  float veil=cloud(vec2(g.x*4.,g.y*6.)+eye.xy*.025+2.*w);
  float gap=g.y+.15+.16*(w-.5)+.16*sin(g.x*4.);
  stars*=exp(-6.*smoothstep(.32,.72,veil+.14*detail)*exp(-abs(gap)*9.));
  col+=stars*(1.-smoothstep(1.3,2.5,l))*smoothstep(.015,.12,-d.z);
 }
 #ifndef DRIFT
 // Finite foreground moon and its prominence, occluding the inner arm.
 #ifdef ECLIPSE
 vec2 moon=vec2(-4.,20.);
 float radius=12.8;
 #else
 vec2 moon=vec2(12.7,10.6);
 float radius=6.98;
 #endif
 vec3 offset=vec3(moon,-15.)-eye;
 float reach=dot(offset,d);
 vec3 miss=reach*d-offset;
 float limb=length(miss)/radius-1.;
 float occult=smoothstep(.1,2.,reach);
 vec3 norm=normalize(miss-d*sqrt(max(0.,radius*radius-dot(miss,miss)))+vec3(.00001));
 vec3 source=normalize(vec3(-moon+vec2(0.,21.6),-14.));
 float sun=max(0.,dot(normalize(miss+.0001),source));
 float corona=pow(sun,4.);
 float grain=.5*cloud(norm.xy*3.6+norm.z+t*.32)+.5*cloud(norm.yz*7.+t*.29);
 float haze=cloud(norm.xz*15.+grain*1.7+norm.y);
 float grit=cloud(norm.zy*35.+vec2(haze,grain)*1.1);
 float diffuse=smoothstep(-.06,.48,dot(source,norm));
 vec3 umbra=vec3(.002,.003,.005)+vec3(.19,.166,.122)*exp(-abs(limb)*7.)*corona;
 umbra+=vec3(.54,.43,.33)*diffuse*pow(grain*.68+haze*.41+grit*.22,2.);
 umbra+=vec3(.018,.025,.033)*pow(grain*1.34,2.)*(1.-abs(dot(d,norm)));
 col=mix(col,umbra,occult*(1.-smoothstep(-.003,.001,limb)));
 col+=occult*vec3(.82,.73,.61)*corona*(exp(-abs(limb)*147.)+.24*exp(-abs(limb)*19.));
 #endif
 col+=vec3(.74,.81,1.)*exp(-abs(1.-r)*75.)*(.08+.16*abs(local.y));
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;function ex(i){let t=664;function e(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296}const n=i.scene.children.length,s=i.concrete(2106153,!0),r=s.onBeforeCompile;s.customProgramCacheKey=()=>"meridian",s.onBeforeCompile=function(Y,W){r.call(this,Y,W),Y.uniforms.meridian={value:i.scene.position.z},Y.fragmentShader=`uniform float meridian;
`+Y.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 ray=normalize(cp-cameraPosition);
    float travel=(meridian-cp.z)/(abs(ray.z)>.0001?ray.z:.0001);
    vec2 image=cp.xy+ray.xy*vec2(1.,-1.)*travel;
    image+=clamp(travel,0.,40.)*(agg.rg-.5)*.47;
    float rim=length(image-vec2(0.,16.3));
    float haze=smoothstep(.0,1.,travel)*(1.-smoothstep(33.,53.,travel))*(.26+.74*pow(1.-abs(ray.y),3.));
    float arc=exp(-abs(rim-15.36)*1.47);
    vec3 reflection=vec3(.215,.143,.08)*arc+vec3(.068,.108,.167)*(1.-smoothstep(9.,18.,rim));
    outgoingLight+=reflection*haze*max(.05,lightness)*(1.-.5*pores);
    #include <opaque_fragment>`)},i.shell({wall:2698289,floor:s,ceiling:1316119}),i.fog(857120,.014,.14),i.light(14412543,7563616,.34,14081771,.97,[-25,42,-8]);const o=i.concrete(3883079),a=i.concrete(1316637),l=i.concrete(4277840);for(const Y of[-1,1]){for(let W=0;W<10;W++){const L=Y*(22+W*.95),z=32-W*7.35;i.box(L,34,z,1.3,68,5.3,o,.055),i.box(L+Y*.87,34,z-2.3,.5,68,3.45,a),i.box(L-Y*.39,34,z+2.72,.21,68,.22,l,.018),i.block(L+Y*.24,z-.6,1.82,6.9)}i.box(Y*19,32,-19,8,64,13,o),i.block(Y*19,-19,8,13)}i.box(0,32,-29,48,64,3,o),i.block(0,-29,48,3);for(const Y of[-1,1]){const W=new rn(Y===1?11847901:14798261,380,48,1.92);W.position.set(Y*19,29,-8),i.scene.add(W)}const c=new rn(14148863,740,60,1.95);c.position.set(-2,17,-5),i.scene.add(c);const u=new rn(16768425,19,21,2);u.position.set(0,4,0),i.scene.add(u);const h=new Yn;h.position.y=16.3,i.scene.add(h);const p=new Be({color:5262666,metalness:.83,roughness:.39}),d=new Be({color:11638650,metalness:.76,roughness:.21}),g=new Be({color:7295273,emissive:16770244,emissiveIntensity:.32});((Y,W)=>{const L=new Rs(Y.map(([$,it])=>new pt($,it)),i.q<1?160:384),z=new It(L,W);z.rotation.x=Math.PI/2,h.add(z)})([[15.28,-.7],[16,-.7],[16.065,-.58],[16.065,.4],[15.97,.57],[15.92,.58],[15.53,.58],[15.48,.56],[15.28,.2],[15.28,-.7]],p);for(const[Y,W,L,z]of[[15.3,.25,.022,g],[15.46,.54,.014,d],[15.56,.58,.012,d],[15.9,.58,.019,d],[16.05,.44,.014,g]])h.add(new It(new Do(Y,L,5,320),z).translateZ(W));const m=new hi(new Ce(.015,1,.012),d,960),f=new me;for(let Y=0;Y<m.count;Y++){const W=Y*Math.PI/480;f.position.set(-Math.sin(W)*15.75,Math.cos(W)*15.75,.586),f.rotation.z=W,f.scale.y=Y%20?.023:.15,f.updateMatrix(),m.setMatrixAt(Y,f.matrix)}h.add(m);const y=To([2,3,5,6][i.q],6).scale(1,.78,.82),_=new hi(y,pr(),[85,180,360,620][i.q]);_.frustumCulled=!1;const x=new hi(new xn(1,1).rotateX(-Math.PI/2),new ue({depthWrite:!1,transparent:!0,vertexShader:`varying vec2 disc;varying float opacity;
   void main(){
    disc=uv-.5;
    opacity=instanceMatrix[1].y;
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
   }`,fragmentShader:`varying vec2 disc;varying float opacity;
   void main(){gl_FragColor=vec4(0.,0.,0.,opacity*exp(-18.*dot(disc,disc)));}`}),_.count);x.frustumCulled=!1;const b=Array.from({length:_.count},()=>({x:(e()<.5?-1:1)*(2.7+e()*16),z:e()**2*16+1,y:e()**3*20,s:.03+e()**5*.57,a:e()*6.28}));i.scene.add(_,x);const w=i.scene.children.slice(n),T={clock:{value:0},eye:{value:new I},inside:{value:0},proximity:{value:0},origin:{value:new I}},R={A:"ECLIPSE",B:"DRIFT",C:"SELENE"}[Uo("C")],M=new ue({uniforms:T,side:we,defines:{[R]:1,OCT:[4,5,6,7][i.q]},vertexShader:`uniform vec3 origin; varying vec3 ray;
   void main(){
    vec4 v=modelViewMatrix*vec4(position,1.);
    ray=vec3(vec4(v.xyz,0.)*viewMatrix);
    gl_Position=projectionMatrix*v;
   }`,fragmentShader:tx}),S=new It(new pi(15.34,256),M);S.position.y=16.3;const C=new It(new xr(124,32,32),M);i.scene.add(S,C);const U=new ce,F=[],N=[];for(let Y=0;Y<[6500,14e3,3e4,55e3][i.q];Y++){const W=e()*6.2832,L=e()*92+6,z=e()**.65*L*1.8;F.push(Math.cos(W)*z,Math.sin(W)*z,-L),N.push(e()**10,e())}U.setAttribute("position",new Ht(F,3)),U.setAttribute("traits",new Ht(N,2));const O=new Hi(U,new ue({uniforms:T,defines:{[R]:1},transparent:!0,blending:xs,depthWrite:!1,vertexShader:`
   attribute vec2 traits;
   uniform vec3 eye;
   uniform float inside,clock,proximity;
   varying vec3 glow;
   void main(){
    float a=clock*.005;
    vec3 p=vec3(mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy+vec2(0,18),position.z);
    vec3 d=p-eye;
    vec2 q=eye.xy-d.xy*eye.z/min(d.z,-.001)-vec2(0.,16.3);
    #ifndef DRIFT
      #ifdef ECLIPSE
        vec2 moon=vec2(-4.,20.); float rad=12.8;
      #else
        vec2 moon=vec2(12.7,10.6); float rad=6.98;
      #endif
      vec2 local=q/15.36;
      float k=length(local)*(1.-inside);
      vec2 bend=local*(.14+.25*proximity)*k*k*(1.-inside)*smoothstep(.08,3.,eye.z)/(1.+k*k);
      vec3 v=normalize(d+vec3(bend*max(0.,-d.z),0.));
      vec3 rel=vec3(moon,-15.)-eye;
      float along=dot(rel,v);
      float cover=smoothstep(.1,2.,along)*(1.-smoothstep(.992,1.005,length(along*v-rel)/rad));
    #endif
    if(inside<.5 && length(q)>15.24){gl_Position=vec4(2.,2.,2.,1.); gl_PointSize=0.;return;}
    glow=mix(vec3(.49,.69,1.),vec3(1.,.73,.42),traits.y)*(.32+traits.x*3.)*smoothstep(1.,5.,length(d))*(1.-smoothstep(-16.,-6.,p.z)*.93);
    #ifndef DRIFT
    glow*=1.-cover;
    #endif
    vec3 pt=mix(vec3(q+vec2(0.,16.3),.002),eye+96.*d/max(.001,length(d)),inside);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(pt,1.);
    gl_PointSize=clamp((2.+traits.x*8.)*32./length(d),1.,13.);
   }`,fragmentShader:`varying vec3 glow;
  void main(){
   float r=length(gl_PointCoord-.5);
   gl_FragColor=vec4(glow,exp(-r*10.)+.45*exp(-r*r*60.));
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}));O.frustumCulled=!1,i.scene.add(O);const G=Jt.smoothstep,Z=Y=>Math.hypot(Y.x,Y.z);let V=0;return{shots:[[0,1.65,38,0,14,0,54],[-4.8,3.6,31,0,15.4,0,62],[3,6,13,0,14,0,70],[12,7,3,12,6,0,59],[18,14,27,-2,17,0,64]],walk(Y,W){return Y.y=1.65+5.8*(1-G(Z(Y),1,21)),Math.abs(Y.z)<1&&(Math.hypot(Y.x,Y.y-16.3)>14.4||Math.abs(Y.x)>9)&&(Y.z=W.z>=0?1:-1),!0},update(Y){const W=Y.p.z<=.08;for(const z of w)z.visible=!W;S.visible=!W,C.visible=W,C.position.copy(Y.p),T.inside.value=W?1:0,T.clock.value=Y.t,T.eye.value.copy(Y.p);const L=1-G(Z(Y.p),3,26);if(T.proximity.value=L,Y.active&&!Y.done&&Y.p.z<6&&Math.abs(Y.p.x)<7&&Y.discover(),!W){V=Y.dt===0?L:Jt.damp(V,L,2,Y.dt),h.rotation.z=Y.t*.0024;for(let z=0;z<b.length;z++){const $=b[z],it=Y.t*.24+$.a;f.scale.setScalar($.s),f.position.set($.x+V*Math.sin(it),$.s*.742+V*($.y+1+.8*Math.cos(it)),$.z+V*Math.cos(it)),f.rotation.set(V*Math.sin(it)*.96,$.a+Math.cos(it)*.71*V,V*Math.sin(.5*it)*1.64);const et=$.s*1.28+.54,B=f.position.distanceTo(Y.p);B<et&&f.scale.multiplyScalar(Math.max(0,(B-.22)/et)),f.updateMatrix(),_.setMatrixAt(z,f.matrix);const H=Math.max(0,f.position.y-$.s*.742),st=$.s*3.8+Math.min(H,$.s)*1.9;f.position.y=.008,f.rotation.set(0,$.a,0),f.scale.set(st,.92*Math.exp(-H*2/$.s),st*.9),f.updateMatrix(),x.setMatrixAt(z,f.matrix)}_.instanceMatrix.needsUpdate=!0,x.instanceMatrix.needsUpdate=!0}}}}const nx=Object.freeze(Object.defineProperty({__proto__:null,default:ex},Symbol.toStringTag,{value:"Module"})),js=new I;function dn(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;js.copy(t),js[n]=0,js.normalize();const c=.5*o/(o+a),u=1-js.angleTo(i)/l;return Math.sign(js[e])===1?u*c:a/(o+a)+c+c*(1-u)}class nl extends Ce{constructor(t=1,e=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new I,c=new I,u=new I(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,v=new I,m=.5/o;for(let f=0,y=0;f<h.length;f+=3,y+=2)switch(l.fromArray(h,f),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[f+0]=u.x*Math.sign(l.x)+c.x*r,h[f+1]=u.y*Math.sign(l.y)+c.y*r,h[f+2]=u.z*Math.sign(l.z)+c.z*r,p[f+0]=c.x,p[f+1]=c.y,p[f+2]=c.z,Math.floor(f/g)){case 0:v.set(1,0,0),d[y+0]=dn(v,c,"z","y",r,n),d[y+1]=1-dn(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[y+0]=1-dn(v,c,"z","y",r,n),d[y+1]=1-dn(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[y+0]=1-dn(v,c,"x","z",r,t),d[y+1]=dn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[y+0]=1-dn(v,c,"x","z",r,t),d[y+1]=1-dn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[y+0]=1-dn(v,c,"x","y",r,t),d[y+1]=1-dn(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[y+0]=dn(v,c,"x","y",r,t),d[y+1]=1-dn(v,c,"y","x",r,e);break}}static fromJSON(t){return new nl(t.width,t.height,t.depth,t.segments,t.radius)}}class zo extends It{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Ye;const n=this,s=e.color!==void 0?new qt(e.color):new qt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,l=e.shader||zo.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,u=new bn,h=new I,p=new I,d=new I,g=new se,v=new I(0,0,-1),m=new ae,f=new I,y=new I,_=new ae,x=new se,b=this.camera,w=new Rn(r,o,{samples:c,type:gi}),T=new ue({name:l.name!==void 0?l.name:"unspecified",uniforms:Qu.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});T.uniforms.tDiffuse.value=w.texture,T.uniforms.color.value=s,T.uniforms.textureMatrix.value=x,this.material=T,this.onBeforeRender=function(R,M,S){if(p.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(S.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),f.subVectors(p,d),f.dot(h)>0===!0&&this.forceUpdate===!1)return;f.reflect(h).negate(),f.add(p),g.extractRotation(S.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(d),y.subVectors(p,v),y.reflect(h).negate(),y.add(p),b.position.copy(f),b.up.set(0,1,0),b.up.applyMatrix4(g),b.up.reflect(h),b.lookAt(y),b.far=S.far,b.updateMatrixWorld(),b.projectionMatrix.copy(S.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(b.projectionMatrix),x.multiply(b.matrixWorldInverse),x.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,p),u.applyMatrix4(b.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const U=b.projectionMatrix;_.x=(Math.sign(m.x)+U.elements[8])/U.elements[0],_.y=(Math.sign(m.y)+U.elements[9])/U.elements[5],_.z=-1,_.w=(1+U.elements[10])/U.elements[14],m.multiplyScalar(2/m.dot(_)),U.elements[2]=m.x,U.elements[6]=m.y,U.elements[10]=m.z+1-a,U.elements[14]=m.w,n.visible=!1;const F=R.getRenderTarget(),N=R.xr.enabled,O=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(w),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(M,b),R.xr.enabled=N,R.shadowMap.autoUpdate=O,R.setRenderTarget(F);const G=S.viewport;G!==void 0&&R.state.viewport(G),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()}}}zo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function ix(i,t,e,n,s,r,o,a,l=!1){const c=vi.reflection[i],u=new zo(a?new pi(a,192):new xn(s,r),{color:o,textureWidth:c,textureHeight:Math.round(c*.68),multisample:0,clipBias:1e-4});u.rotation.x=-Math.PI/2,u.position.set(t,e,n);const h=u.material;h.uniforms.stone={value:Us},h.uniforms.time={value:0};const p=Array.from({length:8},()=>new I(0,0,-30));h.uniforms.wave={value:p},h.vertexShader=`varying vec3 vW;
`+h.vertexShader.replace("vUv =","vW=(modelMatrix*vec4(position,1.)).xyz; vUv ="),h.fragmentShader=`varying vec3 vW; varying vec4 vUv;uniform vec3 color,wave[8];uniform sampler2D tDiffuse,stone;uniform float time;
 void main(){
   vec2 p=vW.xz,uv=vUv.xy/vUv.w;
   vec2 n=texture2D(stone,p*vec2(.061,.14)+time*.007).rg-.5;
   n+=.58*(texture2D(stone,p.yx*.267-time*.012).rg-.5);
   float crest=0.;
   for(int i=0;i<8;i++){
     vec2 v=p-wave[i].xy;float a=max(0.,time-wave[i].z);
     float delta=length(v)-a*1.64;
     float k=cos(18.*delta)*exp(-abs(delta)*3.-a*.76)*smoothstep(.0,.15,a);
     n+=v/(.01+length(v))*k*1.46;crest+=k;
   }
   ${l?`vec2 field=mat2(.86,.51,-.51,.86)*p*1.39;
   vec2 cell=floor(field);float rng=fract(sin(dot(cell,vec2(12.57,39.04)))*3215.);
   vec2 jit=vec2(fract(12.51*rng),fract(6.37*rng))-.5;
   vec2 dir=fract(field)-.5-jit*.34;
   float rad=length(dir);float age=fract(time*.52+rng);
   float u=rad-age*(.38+.16*rng);
   float envelope=exp(-abs(u)*17.)*(1.-smoothstep(.23,.34,rad))*smoothstep(.0,.053,age);
   float filterWidth=max(.0001,fwidth(rad));
   float ripple=sin(84.*u)*envelope*(1.-smoothstep(.018,.085,filterWidth));
   n=n*1.32+dir*ripple*5.9;crest+=ripple*(.61+.91*rng);`:""}
   vec3 eye=normalize(cameraPosition-vW);
   vec3 ref=texture2D(tDiffuse,clamp(uv+n*vec2(.007,.016),.001,.999)).rgb;
   float fr=.37+.53*pow(1.-abs(eye.y),3.);
   ${a===14.9?`float sun=1.-smoothstep(5.,6.9,length(p-vec2(3.,-1.4)+n*.57));
    float shade=smoothstep(2.78,5.18,length(p-vec2(1.83,-1.05)+n*.6));
    float lines=pow(max(.0,.44+1.24*n.y+.23*n.x),3.);
    ref+=vec3(.5,.419,.26)*sun*(.042+lines)*shade;
    ref*=mix(.53,1.,shade);
    ref+=vec3(.44,.39,.28)*max(0.,lines-.06)*shade*sun;`:""}
   gl_FragColor=vec4(mix(color*(1.+crest*.29),ref*vec3(.91,.96,.99),fr)+max(crest,0.)*.052,1.);
 }`;let d=-1,g=0;return u.userData.tick=v=>{h.uniforms.time.value=v.t,v.t-d>(l?.38:1.7)&&(l?v.moving:v.p.length()<12)&&(d=v.t,p[g++%8].set(v.p.x,v.p.z+u.parent.position.z,v.t))},u}const sx=Object.assign({"../exhibitions/carving.ts":nv,"../exhibitions/entrance.ts":fv,"../exhibitions/fault.ts":lv,"../exhibitions/hand.ts":Yg,"../exhibitions/liquid.ts":_v,"../exhibitions/ocean.ts":Dv,"../exhibitions/rain.ts":Fv,"../exhibitions/rock.ts":uv,"../exhibitions/sculpture.ts":Xv,"../exhibitions/secret.ts":Yv,"../exhibitions/silver.ts":Jv,"../exhibitions/staircase.ts":Qv,"../exhibitions/universe.ts":nx});class rx{constructor(t,e){this.id=t,this.q=e;const[n,,,s,r,o]=ke[t];this.w=s,this.d=r,this.h=o,this.scene.position.z=Sn[t],this.exhibit=sx["../exhibitions/"+n+".ts"].default(this),t>0&&t<8&&_u(this,1),t<7&&_u(this,-1),t<7&&this.passage(ke[t][6]),this.scene.traverse(a=>{a instanceof Cs&&(this.lights.push(a),a.userData.baseIntensity=a.intensity)})}id;q;scene=new Yn;w;d;h;blocks=[];fogData=new Mo(8617588,.013);env=.48;exhibit;pools=[];materials=new Map;lights=[];concrete=po;block(t,e,n,s){this.blocks.push([t,e,n/2,s/2])}fog(t,e,n=.48){this.fogData=new Mo(t,e),this.env=n}pool(...t){const e=ix(this.q,...t);return this.pools.push(e),this.scene.add(e),e}box(t,e,n,s,r,o,a,l=0){typeof a=="number"&&(this.materials.has(a)||this.materials.set(a,po(a)),a=this.materials.get(a));const c=new It(l?new nl(s,r,o,1,l):new Ce(s,r,o),a);return c.position.set(t,e,n),c.castShadow=c.receiveShadow=!0,this.scene.add(c),c}light(t,e,n,s,r,o){const a=new dh(s,r);a.position.set(...o),a.castShadow=this.q>0;const l=this.id===0?43:Math.max(this.w,this.d)*.94;Object.assign(a.shadow.camera,{left:-l,right:l,bottom:-l,top:l,near:.05,far:a.position.length()+100}),a.shadow.camera.updateProjectionMatrix(),a.shadow.mapSize.setScalar(vi.shadow[this.q]),a.shadow.normalBias=.032,a.shadow.bias=-16e-5,a.shadow.radius=3,this.scene.add(a,a.target,new $c(t,e,n))}shell({wall:t=11315617,floor:e=8420984,ceiling:n=t,sides:s=!0}={}){const{w:r,d:o,h:a,id:l}=this;e!==!1&&(this.box(0,-.2,0,r*2,.4,o*2,typeof e=="number"?po(e,!0):e).castShadow=!1),n!==!1&&(this.box(0,a+.3,0,r*2,.6,o*2,n).castShadow=!1);for(const c of[-1,1]){if(s&&(this.box(c*(r+.5),a/2,0,1,a,2*o+2,t).castShadow=!1),c===-1&&l>=7||l===8){this.box(0,a/2,c*(o+.5),2*r,a,1,t).castShadow=!1;continue}for(const u of[-1,1])this.box(u*(r+2.5)/2,a/2,c*(o+.5),r-2.5,a,1,t,.025).castShadow=!1;this.box(0,(a+5)/2,c*(o+.5),5,a-5,1,t).castShadow=!1}}passage(t){Ph(this,t);const e=document.createElement("canvas");e.width=1024,e.height=256;const n=e.getContext("2d");n.fillStyle=this.id===3?"#252729":"#e5e1d3",n.font="148px Arial",n.fillText("0"+(this.id+1),20,179),n.font="46px Arial",n.fillText(ke[this.id+1][1],230,115),n.font="32px Microsoft YaHei",n.fillText(ke[this.id+1][2],230,175);const s=new nh(e);s.colorSpace=sn;const r=new It(new xn(2.66,.665),new Ne({map:s,transparent:!0,opacity:.7,depthWrite:!1}));r.position.set(4.48,1.67,-this.d+(this.id===0?.99:.082)),this.scene.add(r)}destroy(){this.exhibit.dispose?.(),this.pools.forEach(t=>t.dispose()),this.scene.traverse(t=>{if(t instanceof It||t instanceof Hi||t instanceof wd){t.geometry.dispose();for(const e of[t.material].flat())e.map?.isCanvasTexture&&e.map.dispose(),e.dispose();t instanceof hi&&t.dispose()}else t instanceof Cs&&t.dispose()}),this.scene.removeFromParent()}}const fi=Jt.clamp,Ae=Jt.smoothstep;class ox{constructor(t,e){this.view=t,this.audio=e}view;audio;halls=new Map;id=-1;q=2;marks=new Set(JSON.parse(localStorage.mlgMarks||"[]"));pos=new I;dir=new I;velocity=new I;frame;walking=0;idle=0;held=!1;click=!1;time=8;freeze=!1;final=!1;onFind=t=>{};get current(){return this.halls.get(this.id)}get(t){if(!this.halls.has(t)){const e=new rx(t,this.q);this.halls.set(t,e),this.view.scene.add(e.scene),e.scene.visible=!1}return this.halls.get(t)}clear(){for(const t of this.halls.values())t.destroy();this.halls.clear(),this.id=-1}select(t){if(t!==this.id){this.current?.exhibit.leave?.(),t===8&&(this.final=!1),this.id=t,this.get(t).exhibit.enter?.();for(const[e,n]of this.halls)e!==0&&(Math.abs(e-t)>1||e===8&&t!==8)&&(n.destroy(),this.halls.delete(e))}}go(t,e){this.select(t),this.velocity.setScalar(0),this.idle=0,this.click=this.held=!1;const n=e||this.current.exhibit.shots[0];this.pos.set(n[0],n[1],n[2]);const s=this.view.camera;s.position.copy(this.pos),s.lookAt(n[3],n[4],n[5]),s.fov=n[6],s.updateProjectionMatrix()}step(t,e){const n=this.pos,s=n.clone(),r=this.current,o=this.id,a=r.d;s.x+=t,s.z+=e;for(const l of[1,-1]){const c=o===0&&l>0?1.29:2.12;s.z*l>a-.34&&(n.z*l>a-.34&&(s.x=fi(s.x,-c,c)),(Math.abs(s.x)>c||o===8||o===7&&l===-1)&&(s.z=l*(a-.34)))}if(o===0){if(s.z=Math.min(s.z,40.13),Math.abs(s.x)>1.29&&s.z>0||Math.abs(s.x)>2.12&&s.z<0){const l=Math.min(1,22.04/Math.hypot(s.x,s.z));s.x*=l,s.z*=l}}else s.x=fi(s.x,-r.w+.38,r.w-.38);for(const[l,c,u,h]of r.blocks)Math.abs(s.x-l)<u+.34&&Math.abs(s.z-c)<h+.34&&(Math.abs(n.x-l)>=u+.34?s.x=n.x:s.z=n.z);if(r.exhibit.walk?.(s,n)||(s.y=1.65),o===8&&Math.hypot(s.x,s.z)<.39&&(s.x=n.x,s.z=n.z),o===0&&this.marks.size===7&&Math.hypot(s.x,s.z)<2.45){const l=2.45/Math.max(.001,Math.hypot(s.x,s.z));s.x*=l,s.z*=l}this.walking+=Math.hypot(s.x-n.x,s.z-n.z),n.copy(s),o<7&&s.z<-a-ke[o][6]/2&&(n.z+=Sn[o]-Sn[o+1],this.select(o+1)),o>0&&o<8&&s.z>a+ke[o-1][6]/2&&(n.z+=Sn[o]-Sn[o-1],this.select(o-1))}preview=new WeakMap;viewed=new WeakSet;prepare(t,e){if(e){let c=this.preview.get(t);if(c||this.preview.set(t,c=new WeakSet),c.has(e))return;c.add(e)}else{if(this.viewed.has(t))return;this.viewed.add(t)}const{renderer:n,camera:s,scene:r,rt:o}=this.view,a=new So;a.fog=t.fogData,a.environment=r.environment,a.children.push(...t.scene.children),e&&a.children.push(...e.scene.children);const l=n.getRenderTarget();n.setRenderTarget(o);try{n.compile(a,s),!e&&t.scene.userData.volume&&n.compile(t.scene.userData.volume,s),a.traverse(c=>{if(c instanceof It||c instanceof Hi)for(const u of[c.material].flat())u.needsUpdate=!0})}finally{n.setRenderTarget(l),a.children.length=0}}update(t,e=!1,n=!1){const{id:s,view:r,marks:o,pos:a}=this,l=r.scene,c=r.camera,u=this.current;c.position.copy(a),c.position.z+=Sn[s],c.getWorldDirection(this.dir);const h=a.z<0?s+1:s-1,p=u.d-Math.abs(a.z);if(t>0&&s<8&&s>=0){const f=e||this.velocity.z<-.001?s+1:this.velocity.z>.001?s-1:-1;if(f>=0&&f<8&&Math.abs(a.z)<u.d+.1){const y=this.get(f);this.viewed.has(y)?e||this.prepare(u,y):this.prepare(y)}}const d=!e&&h>=0&&h<8&&s<8&&p<9&&!(s===7&&a.z<0)?this.get(h):null,g=d?.5*(1-Ae(p,-ke[Math.min(s,h)][6]*.5,3)):0;for(const[m,f]of this.halls){if(f.scene.visible=m===s||f===d,!f.scene.visible)continue;const y=m===s,x={p:y?a:a.clone().add(new I(0,0,Sn[s]-Sn[m])),dir:this.dir,t:this.time,dt:t,moving:this.velocity.length()>.13||e,idle:this.idle,held:y&&this.held,click:y&&this.click,active:y,tour:e,done:o.has(m),count:o.size,discover:()=>{!y||e||n||(m===8?this.final=!0:m>0&&!o.has(m)&&(o.add(m),localStorage.mlgMarks=JSON.stringify([...o]),this.audio.ping(220+m*22,2.5,.032),this.onFind(m)))},sound:(b,w,T,R)=>{y&&!n&&this.audio.ping(b,w,T,R)}};y&&(this.frame=x),f.exhibit.update(x);for(const b of f.pools)b.visible=y,b.userData.tick(x);for(const b of f.lights)(b instanceof $c||b instanceof dh)&&(b.intensity=b.userData.baseIntensity*(y?1-g:g))}const v=u.fogData.clone();d&&(v.color.lerp(d.fogData.color,g),v.density=Jt.lerp(v.density,d.fogData.density,g)),l.fog=v,l.background=v.color,l.environmentIntensity=Jt.lerp(u.env,d?.env??u.env,g),r.u.beam.value=s===0?1-Ae(a.z,22.5,25):0,r.u.expv.value=vi.exposure[s],this.click=!1}}class ax{renderer=new Xg({powerPreference:"high-performance",antialias:!1});scene=new So;camera=new Ye(58,1,.055,280);flat=new So;ortho=new Jc(-1,1,1,-1,0,2);rt=new Rn(10,10,{type:gi,depthTexture:new Hc(10,10)});captureEdit=!1;hasEdit=!1;edit=new Rn(1,1,{depthBuffer:!1});u={lastShot:{value:this.edit.texture},blend:{value:0},beam:{value:1},eye:{value:this.camera.position},ray:{value:new se},film:{value:this.rt.texture},depth:{value:this.rt.depthTexture},px:{value:new pt},expv:{value:1},focus:{value:9},iris:{value:0},ao:{value:1},grain:{value:vi.grain},fade:{value:0}};constructor(){const{renderer:t,scene:e}=this;t.shadowMap.enabled=!0,t.shadowMap.type=Du,t.info.autoReset=!1,document.body.prepend(t.domElement),e.environment=av(),this.flat.add(new It(new xn(2,2),new ue({uniforms:this.u,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D lastShot;uniform float blend;uniform vec3 eye;uniform mat4 ray;uniform float beam;varying vec2 v;uniform sampler2D film,depth;uniform vec2 px;uniform float expv,focus,iris,ao,grain,fade;
   float meter(vec2 q){return .055*280./(280.-texture2D(depth,q).r*279.945);}
   float shade(float z,float b){float d=z-b;return smoothstep(.013,.16,d)*(1.-smoothstep(.25,1.4,d));}
   void main(){
    vec2 a=v-.5;float z=meter(v),occ=0.;
    float rnd=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
    vec2 r=vec2(cos(rnd*6.28),sin(rnd*6.28));mat2 turn=mat2(-.737,.676,-.676,-.737);
    vec3 c=texture2D(film,v).rgb;
    if(ao>.0){
     for(int i=0;i<7;i++){
      r=turn*r;
      vec2 l=r*px/px.y*min(.024,.032*(float(i)+1.)/z);
      float zm=meter(v-l),zp=meter(v+l);
      occ+=max(0.,shade(z,zm)+shade(z,zp)-.82*(shade(zm,z)+shade(zp,z)));
     }
    }
    float coc=iris*min(.035,abs(1./focus-1./z)*.057);
    if(coc>.0002){
     for(int i=0;i<24;i++){r=turn*r;c+=texture2D(film,v+r*px/px.y*coc*sqrt((float(i)+1.)/24.)).rgb;}
     c/=25.;
    }
    if(beam>.0){
     vec3 dir=mat3(ray)*vec3(v*2.-1.,1.);
     vec2 sl=vec2(.4375,-.23125),p=eye.xz+eye.y*sl-vec2(3.,-1.4);
     vec2 d=dir.xz+dir.y*sl;
     float aa=dot(d,d)+.000001,b=dot(p,d),dl=0.;
     for(int i=0;i<6;i++){
      float rad=5.46+float(i)*.39;
      float disc=b*b-aa*(dot(p,p)-rad*rad);
      if(disc>0.){
       float t=max(0.,(-b-sqrt(disc))/aa),e=min(z,(-b+sqrt(disc))/aa);
       float y=eye.y+dir.y*(e+t)*.5;
       dl+=max(0.,e-t)*(.00084+.0056*pow(clamp(y/32.,0.,1.),1.45));
      }
     }
     c+=vec3(1.,.915,.747)*dl*length(dir)*beam*mix(.16,1.13,smoothstep(1.,7.,length((eye+dir*z)-vec3(0.,5.84,0.))));
    }
    c*=expv*(1.-dot(a,a)*.42)*exp(-occ*.083*ao);
    c=max(c,vec3(0.));c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);
    c=pow(clamp(c,0.,1.),vec3(.46));
    c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,.958);
    c+=vec3(.006,.012,.017)*(1.-c)+grain*(rnd-.5);
    if(blend>0.) c=mix(c,texture2D(lastShot,v).rgb,blend);gl_FragColor=vec4(c*(1.-fade),1.);
   }`})))}size(t,e,n){t=Math.round(t),e=Math.round(e),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix();const s=n>1&&t*e<6e6?Math.min(n===3?4:2,this.renderer.capabilities.maxSamples):0;this.rt.samples!==s&&(this.rt.dispose(),this.rt.samples=s),(t!==this.rt.width||e!==this.rt.height)&&(this.edit.setSize(t,e),this.hasEdit=!1,this.u.blend.value=0),this.rt.setSize(t,e),this.u.px.value.set(1/t,1/e),this.u.ao.value=n>0?1:0}render(){const t=this.renderer;t.info.reset(),t.setRenderTarget(this.rt),t.render(this.scene,this.camera),this.u.ray.value.makeScale(1/this.camera.projectionMatrix.elements[0],1/this.camera.projectionMatrix.elements[5],-1).premultiply(this.camera.matrixWorld),t.setRenderTarget(null),t.render(this.flat,this.ortho),this.captureEdit&&(this.u.lastShot.value=null,t.setRenderTarget(this.edit),t.render(this.flat,this.ortho),t.setRenderTarget(null),this.u.lastShot.value=this.edit.texture,this.hasEdit=!0,this.captureEdit=!1)}}class cx{ctx;master;air;score;low;sub;hiss;wind;bus;stereo;next=0;step=0;pos=new I;dir=new I;vol=[.58,.7,.54];muted=!1;start(){if(this.ctx){this.ctx.resume().catch(()=>{});return}const t=this.ctx=new AudioContext,e=()=>t.createGain();this.master=e(),this.master.gain.value=0,this.master.connect(t.createDynamicsCompressor()).connect(t.destination),this.air=e(),this.score=e(),this.air.connect(this.master),this.score.connect(this.master),this.bus=e(),this.bus.connect(this.air);const n=(a,l=!1)=>{const c=t.createBuffer(2,Math.round(t.sampleRate*a),t.sampleRate);for(let u=0;u<2;u++){const h=c.getChannelData(u);for(let p=0;p<h.length;p++)h[p]=(2*Math.random()-1)*(l?Math.pow(1-p/h.length,3):1)}return c},s=t.createConvolver();s.buffer=n(3.95,!0);const r=e();r.gain.value=.54,this.bus.connect(r).connect(s).connect(this.air);const o=t.createBufferSource();o.buffer=n(8),o.loop=!0,this.wind=e(),this.hiss=t.createBiquadFilter(),this.hiss.type="lowpass",this.stereo=t.createStereoPanner(),this.wind.gain.value=0,o.connect(this.hiss).connect(this.wind).connect(this.stereo).connect(this.bus),o.start(),this.sub=e(),this.sub.gain.value=0,this.low=t.createOscillator(),this.low.frequency.value=43,this.low.connect(this.sub).connect(this.bus),this.low.start();for(const a of[82.41,123.47,164.93,247.06]){const l=t.createOscillator(),c=e(),u=t.createOscillator(),h=e();c.gain.value=.014,h.gain.value=.013,u.frequency.value=.032+a*1e-4,u.connect(h).connect(c.gain),u.start(),l.frequency.value=a,l.connect(c).connect(this.score),l.start()}}pan(t){const e=t.clone().sub(this.pos);return Jt.clamp((this.dir.x*e.z-this.dir.z*e.x)/(e.length()+1),-1,1)}ping(t,e,n=.032,s,r=!1,o=t*.96){const a=this.ctx;if(!a)return;const l=a.createOscillator(),c=a.createGain(),u=a.createStereoPanner(),h=a.currentTime;u.pan.value=s?this.pan(s):0,c.gain.value=1e-5,c.gain.setValueAtTime(1e-5,h),c.gain.exponentialRampToValueAtTime(Math.max(2e-5,n/(1+(s?.distanceTo(this.pos)??0)*.072)),h+(r?.84*e:Math.min(.016,e*.2))),c.gain.exponentialRampToValueAtTime(1e-5,h+e),l.frequency.setValueAtTime(t,h),l.frequency.exponentialRampToValueAtTime(o,h+e),l.connect(c).connect(u).connect(this.bus),l.start(),l.stop(h+e+.02)}update(t,e,n,s,r,o){const a=this.ctx;if(!a)return;this.pos.copy(e),this.dir.copy(n);const l=a.currentTime,c=Math.random,u=1-Jt.smoothstep(Math.hypot(e.x,e.z),3,23),h=t===5&&r,p=(d,g,v=.58)=>d.setTargetAtTime(g,l,v);if(p(this.master.gain,this.muted?0:this.vol[0]*o,.12),p(this.air.gain,this.vol[1],.1),p(this.score.gain,t===8||t===7||h?0:this.vol[2]),p(this.low.frequency,[43,65,35,82,49,55,41,33,59][t],1.9),p(this.sub.gain,(t===8?.009:.047+u*.066)*(.83+.17*Math.cos(1.13*l))),p(this.hiss.frequency,[210,680,395,330,183,2200,580,95,120][t]),p(this.wind.gain,(h?.012:[.11,.046,.34,.055,.12,.19,.042,.06,.006][t])*(.86+.14*Math.sin(l*.44))),p(this.stereo.pan,this.pan(new I(t===2?8:0,4,0))),s-this.step>.87){this.step=s;const d=.077*(t===7?1-u:1);this.ping(106+c()*19,.29,d,void 0,!1,37),this.ping(233+c()*85,.098,d*.33),t===3&&this.ping(140,.61,.055,new I(-8,5,4)),(t===5||t===0&&u>.38)&&this.ping(405,.26,.031,void 0,!1,820)}if(l>this.next){const d=new I(14*c()-7,2,c()*15-8);this.next=l+1+c()*2,t===2&&(this.ping(130,4,.17,d,!0,52),this.ping(260,5,.05,d,!0,96),this.next=l+7+c()*7),(t===1||t===4)&&this.ping((t===1?448:278)*(1+Math.floor(c()*3)),1.45,.029,d,t===4),t===5&&!r&&(this.ping(800+c()*330,.23,.048,d,!0,410),this.next=l+.08+c()*.22),t===6&&this.ping(92+c()*52,.8,.035,d,!0),t===7&&(this.ping(67,.61,.094,void 0,!1,29),this.next=l+1.18)}}}const bc=[[[[15,.73,11],[11.6,1,13],[7,2,12],[3.7,4.4,10.7],[.7,5.1,8.1]],[[-4.4,10,-3],[-1,5,0],[-1.1,4.94,0],[-.7,5.8,0]],76,54],[[[-6.1,4.6,20],[-2,3.1,16],[1,2.75,9],[2,2.35,2],[6,3.5,-10.9]],[[-.2,6.5,.2],[2.1,6.8,.8],[1,5.7,-4],[-3,5.1,-4],[-4,6,1]],59,69],[[[-10.5,.68,-19],[-11,1.5,-11],[-10.5,2,-3],[-7.2,3.8,5],[-2.55,6.4,10.4]],[[7.5,9,-2],[10,8.7,1],[12,9.2,3],[11.5,10.4,11.5]],68,46],[[[2.7,1.55,5.1],[4.1,2,7.7],[5.7,5.2,11.1],[6.5,9,15],[5.8,15.3,15.4]],[[-2,2.7,-3],[-4,6.3,-2],[-6.2,10.4,-1],[-3.6,13.65,-2]],53,71],[[[-6.3,2.45,16.76],[-4,2.12,14.93],[1.8,2.05,9.84],[6,3.7,9.36],[9.8,7.7,12.8]],[[0,9.8,0],[0,8.7,0],[1,5.9,0],[0,8.4,.5]],65,72],[[[-2.6,.58,5.1],[-1.7,.87,4.8],[-.7,1.65,4],[.04,2.5,1],[.84,3,-3]],[[-1.7,.52,-8],[0,1,-14],[0,2,-11],[-2.6,16.5,-10]],42,68],[[[-5.6,8,9.62],[-4.5,9.4,8.2],[-3.45,8.7,9],[.1,6.3,12],[5.6,3.1,17.1]],[[.15,10.76,1.65],[.5,11.14,1.4],[.24,9.95,1],[0,7.6,0]],41,53],[[[-12,.82,35.1],[-7.3,2.4,31],[-2.4,4.15,24],[.6,7,12],[0,7.45,0]],[[.8,13.1,0],[.9,15.5,0],[.5,12,-2],[0,13,-35]],60,75]],Su=bc.map(i=>i.slice(0,2).map(t=>new qc(t.map(e=>new I(...e))))),bu=140,lx=i=>i*i*(3-2*i);class ux{constructor(t){this.w=t}w;time=0;paused=!1;travel=!1;start=new I;rock=No(2);lamp=new rn(16772309,170,34,1.8);begin(){this.w.view.hasEdit=!1,this.time=0,this.paused=this.travel=!1,this.frame(0)}frame(t){this.time=t;const e=this.w,n=t%14/14,s=Math.floor(t/14);if(t>=128){const u=t-128,h=Ae(u,0,4.92),p=Ae(u,6.2,8.63),d=Ae(u,8.25,12),g=1.39-1.305*Math.min(1,(Math.max(0,u-6)/1.64)**2),v=[.48-.79*h+.39*p,1.366-.72*h-.436*p,.48+1.62*h-1.32*p+.62*d,0,g-.564*h*(1-Ae(u,5.8,7.59))+.039*p,0,31+24*h-11*p];e.go(8,v),e.time=u,e.view.u.iris.value=.18*(1-h),e.view.u.focus.value=Math.hypot(v[0],v[1]-g,v[2]),e.view.u.blend.value=e.view.hasEdit?1-Ae(u,0,.89):0;return}if(s>=8){this.travel||(e.go(7,[0,7.45,0,0,13,-35,75]),this.cross()),this.passage(t-112,!0);return}const r=.19*n+.81*lx(n),o=Su[s][0].getPoint(r),a=Su[s][1].getPoint(r),l=Jt.lerp(bc[s][2],bc[s][3],r);e.go(s,[o.x,o.y,o.z,a.x,a.y,a.z,l]),e.time=n*14+2,e.held=e.time>5&&e.time<12,e.click=e.time>=5.6&&e.time<5.67;const c=e.view.u;c.iris.value=[.58,.41,.65,.29,.46,.53,.31,.48][s]*(1-Ae(n,0,.53)),c.focus.value=Jt.lerp([9,4,8,5,6,1.8,3.6,11][s],o.distanceTo(a),Ae(n,0,.46)),e.view.captureEdit=s<7&&n>.986,c.blend.value=s>0&&e.view.hasEdit?1-Ae(n,0,.041):0}cross(){this.travel=!0,this.start.copy(this.w.pos),this.start.z=0,this.w.current.scene.add(this.rock,this.lamp),this.rock.scale.setScalar(3.78)}end(){this.rock.removeFromParent(),this.lamp.removeFromParent(),this.travel=!1,this.w.view.u.blend.value=0,this.w.view.u.fade.value=this.w.view.u.iris.value=0}passage(t,e=!1){const n=this.w,s=n.view.camera,r=n.view.u,o=Ae(t,0,6),a=Ae(t,6,12),l=Ae(t,11.9,16);if(n.time=16+t,n.view.captureEdit=t>11.66&&t<11.9||e&&t>15.78,t<11.9){n.select(7),n.pos.set(this.start.x*(1-o)+Math.sin(t*.59)*o*5*(1-a),this.start.y+8*o-3*a,-19*o-5*a);const c=new I(18*Math.sin(t*.54)*o*(1-a),13+o*9-10*a,-35-12*a);s.position.copy(n.pos),s.lookAt(c),s.rotateZ(.135*Math.sin(t*.71)*o*(1-a)),this.rock.position.set(0,12.45,-52+20.5*Ae(t,4.9,11.8)),this.rock.rotation.y=.37+n.time*.016+.105,this.rock.morphTargetInfluences[0]=.344+.13*(1+Math.sin(.28*n.time)),this.rock.visible=t>3,this.rock.scale.setScalar(3.78*Ae(t,3,6)),this.lamp.position.copy(this.rock.position).add(new I(-5.4,7,4.9)),this.lamp.intensity=246*Ae(t,4.2,10.6),s.fov=75+22*o-45*a,s.updateProjectionMatrix()}else{this.rock.removeFromParent(),this.lamp.removeFromParent();const c=[-.72+(e?10.8:.72)*l,6.07-4.42*l,7.79+(e?7.3:10.21)*l,-.72+(e?0:.72)*l,6.07-1.12*l,.29*(1-l),52+6*l];n.go(0,c)}r.blend.value=t>=11.9&&n.view.hasEdit?1-Ae(t,11.9,12.38):0,r.fade.value=0,r.iris.value=0}}const te=i=>document.getElementById(i),Ii=(i,t=24)=>'<svg width="'+t+'" height="'+t+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">'+i+"</svg>",hx=Ii('<path d="M2 12H22M15 5L22 12 15 19"/>',20),fx='<svg viewBox="0 0 60 60" fill="none" stroke="currentColor" stroke-width="1.35">'+Array.from({length:7},(i,t)=>'<ellipse cx="30" cy="'+(18+t*4)+'" rx="26" ry="'+(13-Math.abs(t-3)*1.6)+'"/>').join("")+"</svg>",Aa=(i,t,e,n)=>`<button id="${i}"><i>${n}</i><strong>${t}</strong><span>${e}</span><b>${hx}</b></button>`,Wn=(i,t,e,n,s,r=1)=>`<label>${t}<input type="range" id="${i}" min="${n}" max="${s}" step="${r}" value="${e}"><output></output></label>`,io=(i,t,e,n=0)=>`<label>${t}<select id="${i}">${e.map((s,r)=>"<option "+(n===r?"selected":"")+">"+s+"</option>").join("")}</select></label>`,so=(i,t,e=!1)=>`<label>${t}<input id="${i}" type="checkbox" ${e?"checked":""}></label>`,dx=Ii('<path d="M5 5L19 19M5 19L19 5"/>'),wu=Ii('<path d="M3 9V4H9 M15 4H21V9M3 15V20H9M15 20H21V15"/>',22);document.body.insertAdjacentHTML("beforeend",`
<div id="home">
 <header><div id="brand">${fx}</div><div class="tools"><button id="audio" aria-label="声音" title="声音">${Ii('<path d="M2 10V14M7 6V18M12 2V22M17 7V17M22 9V15"/>',22)}</button><button id="full" aria-label="全屏" title="全屏">${wu}</button></div></header>
 <section>
  <h1>MUSEUM OF<br>LOST GRAVITY</h1>
  <p>失去重力的博物馆</p>
  <nav>
   ${Aa("enter","ENTER THE MUSEUM","进入展览",Ii('<path d="M4 21H20M7 21V3H17V21M10 21V7H17"/>',19))}
   ${Aa("cinema","CINEMATIC TOUR","电影漫游",Ii('<path d="M5 3L20 12 5 21Z"/>',18))}
   ${Aa("settings","SETTINGS","设置",Ii('<path d="M1 6H6M10 6H23M1 18H14M18 18H23"/><circle cx="8" cy="6" r="2.5"/><circle cx="16" cy="18" r="2.5"/>',18))}
  </nav>
 </section>
 <footer><span>INTERACTIVE ART EXHIBITION</span><span class="legend"><em></em>00　 THE LAST STONE <small>重力的遗迹</small></span></footer>
</div>
<div id="hud" hidden>
 <div id="title"></div><div id="hint"></div><div id="keys">W A S D　移动　　 鼠标　观察　　 M　地图　　 F　摄影　　 Esc　暂停</div>
 <div id="quote" hidden>Perhaps gravity is the memory of belonging.<br><small>也许，重力是万物对归宿的记忆。</small></div>
</div>
<div id="tour" hidden><button id="play">Ⅱ　暂停</button><span id="clock"></span><button id="stop">退出漫游　×</button></div>
<div id="skip" hidden>Space　跳过穿越</div>
<div id="grid" hidden></div>
<aside id="photo" hidden>
 <h2>CAMERA <small>摄影</small></h2>
 ${io("format","画幅",["16:9","21:9","9:16","4:5","1:1"])}
 ${Wn("lens","视角 °",52,18,98)}
 ${Wn("ev","曝光 EV",0,-3,3,.1)}
 ${Wn("iris","景深强度",0,0,2,.05)}
 ${Wn("focus","对焦 m",8,.2,55,.1)}
 ${io("guides","构图",["无","三分","中心","黄金分割"])}
 ${so("frozen","冻结时间与装置")}
 ${io("pixels","长边",["2048 px","3840 px"])}
 <button class="primary" id="capture">EXPORT PNG　导出照片</button>
 <p>拖动观察　WASD 平移　Q / E 升降<br>H 隐藏面板　P 拍摄　F 返回</p>
</aside>
<div id="shade" hidden>
 <aside id="panel">
 <button id="close" aria-label="返回">${dx}</button>
 <div id="map" hidden>
 <h2>FLOOR PLAN <small>导览</small></h2>
 <p>选择展厅直接前往　/　数字键 0 – 7</p>
 <div id="route"></div>
 <p id="progress"></p>
 </div>
 <div id="options">
 <h2 id="optTitle">SETTINGS <small>设置</small></h2>
 ${io("quality","画质",["Low","Medium","High","Ultra"],2)}
 ${so("dynamic","动态分辨率",!0)}
 ${Wn("sens","鼠标灵敏度",1,.2,3,.1)}
 ${Wn("fov","行走视角 °",64,40,92)}
 ${so("bob","行走起伏",!0)}
 ${so("comfort","舒适模式")}
 ${Wn("master","主音量",58,0,100)}
 ${Wn("air","环境",70,0,100)}
 ${Wn("score","音乐",54,0,100)}
 <button id="screen">切换全屏　${wu}</button>
 <p>WASD 移动　 Shift 加速　 E / 左键 互动<br>F 摄影　 M 导览　 H 界面　 R 复位　 I 性能</p>
 <button class="primary" id="back">返回</button>
 <button id="quit">回到首页</button>
 </div>
 </aside>
</div>
<pre id="debug" hidden></pre><div id="white"></div><div id="notice" hidden></div>
`);function px(i,t,e){te("route").innerHTML=ke.slice(0,8).map((n,s)=>`<button class="${i===s?"here":""}"><i>0${s}</i><strong>${n[1]}</strong><span>${n[2]}</span><b>${t.has(s)?"●":"○"}</b></button>`).join(""),Array.from(te("route").children).forEach((n,s)=>n.addEventListener("click",()=>e(s))),te("progress").textContent="已点亮 "+t.size+" / 7　"+(t.size===7?"回到序厅水池中央":"○ 未发现　 ● 已发现")}const Ps=i=>te(i),qn=i=>+Ps(i).value,_r=i=>te(i).selectedIndex,Je=(i,t)=>te(i).hidden=!t;for(const i of document.querySelectorAll("input[type=range]")){const t=()=>i.nextElementSibling.textContent=i.value;i.addEventListener("input",t),t()}let Eu=0;function ms(i){clearTimeout(Eu),te("notice").textContent=i,Je("notice",!0),Eu=window.setTimeout(()=>Je("notice",!1),2800)}const ve=new ax,An=new cx,ht=new ox(ve,An),je=new ux(ht),Ee=ve.camera,mi=ve.renderer.domElement,Ns=new Set;Ee.rotation.order="YXZ";let Bt="home",an="",pn=!1,wc=!1,Oo=!1,mo=!1,Oe=0,hs=0,gs=0,ci=1,Ec=performance.now(),ro=60,Ra=0,$s=0,Tu=0,Au=-1,Ca=0,Tc=0,Bo=!1,go=0,gr=-1;const Ru=new Set,Cu=new I,Ro=new vn,Pa=new I,Uh=new I,vs=i=>Ps(i).checked,mx=["quality","dynamic","sens","fov","comfort","bob","master","air","score"],oo=JSON.parse(localStorage.mlgSettings||"{}");for(const i of mx){const t=Ps(i),e=t.type==="checkbox"?"checked":"value";oo[i]!=null&&(t[e]=oo[i],t.dispatchEvent(new Event("input"))),t.addEventListener("input",()=>{oo[i]=t[e],localStorage.mlgSettings=JSON.stringify(oo)})}ht.q=_r("quality");_h(ht.q);function Kn(){let i=innerWidth,t=innerHeight;const e=Bt==="photo";if(e){const r=[1.7777777777777777,2.3333333333333335,.5625,.8,1][_r("format")];i=Math.min(i,t*r),t=i/r}for(const r of[mi,te("grid")])r.style.width=i+"px",r.style.height=t+"px";const n=vi.scale[ht.q]*Math.min(devicePixelRatio,1.6)*(e?1:ci),s=Math.min(n,4096/Math.max(i,t));ve.size(i*s,t*s,ht.q)}window.addEventListener("resize",Kn);function gx(){const i=te("grid"),t=[[],[33.333,66.667],[50],[38.2,61.8]][_r("guides")];i.innerHTML=t.map(e=>'<i style="height:1px;width:100%;top:'+e+'%"></i><i style="height:100%;width:1px;left:'+e+'%"></i>').join("")}te("format").onchange=Kn;te("guides").onchange=gx;te("quality").onchange=()=>{const i=ht.id;ht.clear(),ht.q=_r("quality"),_h(ht.q),ht.select(i),ht.update(0,!1,!0),ci=1,Kn()};te("dynamic").onchange=()=>{ci=1,Kn()};function vx(){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>ms("当前浏览器无法全屏"))}te("full").onclick=te("screen").onclick=vx;te("audio").onclick=()=>{An.start(),An.muted=!An.muted,te("audio").classList.toggle("off",An.muted)};function Gi(){gr=-1,Ns.clear(),Bo=Oo=ht.click=ht.held=!1,ht.velocity.setScalar(0)}function Fs(){Bt!=="walk"&&Bt!=="intro"&&Bt!=="dive"&&Bt!=="cross"||document.pointerLockElement||mi.requestPointerLock()?.catch(()=>{document.pointerLockElement||ms("点击画面锁定鼠标，或按住拖动观察")})}function cn(){const i=!!an,t=Bt==="walk";te("home").classList.toggle("away",Bt!=="home"),Je("hud",t&&!i&&!pn),Je("shade",i),Je("options",an!=="map"),Je("map",an==="map"),Je("quit",Bt!=="home"),te("back").textContent=Bt==="home"?"返回首页":"继续探索　/　RESUME",te("optTitle").innerHTML=Bt==="home"?"SETTINGS <small>设置</small>":"PAUSED <small>暂停</small>",Je("photo",Bt==="photo"&&!pn),Je("grid",Bt==="photo"&&!pn),Je("tour",Bt==="film"&&!pn),Je("skip",Bt==="cross"&&!pn),Je("debug",wc&&!pn),te("play").textContent=je.paused?"▷　继续":"Ⅱ　暂停"}function Jn(i=""){Gi(),an=i,i?(document.exitPointerLock(),i==="map"&&px(ht.id,ht.marks,Co)):Fs(),cn()}te("settings").onclick=()=>Jn("settings");te("close").onclick=te("back").onclick=()=>Jn();te("shade").onclick=i=>{i.target===te("shade")&&Jn()};function yr(){je.end(),an="",Bt="home",te("white").style.opacity="0",pn=!1,document.exitPointerLock(),Gi(),ht.go(0),ht.time=8,Oe=0,ve.u.fade.value=0,ve.u.iris.value=0,Kn(),cn()}function Mr(){hs=Ee.rotation.y,gs=Ee.rotation.x}function Co(i){Bt="walk",te("white").style.opacity="0",je.end(),pn=!1,Oe=0,ht.go(i),i||(ht.pos.set(0,1.65,19),Ee.rotation.set(.16,0,0)),Mr(),Kn(),Jn()}te("quit").onclick=yr;function Nh(){An.start(),Bt="intro",Oe=0,Tc=7,ve.captureEdit=!0,ve.render(),Fs(),cn()}te("enter").onclick=Nh;te("cinema").onclick=()=>{An.start(),Bt="film",pn=!1,Oe=0,je.begin(),cn()};function il(){je.paused=!je.paused,cn()}te("play").onclick=il;te("stop").onclick=yr;function Pu(){Gi(),Bt==="photo"?(Bt="walk",ht.pos.copy(Cu),Ee.rotation.copy(Ro),Mr(),Fs(),ve.u.iris.value=0):(Bt="photo",Cu.copy(ht.pos),Ro.copy(Ee.rotation),document.exitPointerLock(),Ps("lens").value=String(Ee.fov),Ps("lens").dispatchEvent(new Event("input"))),pn=!1,Kn(),cn()}function Fh(){const i=Ee.aspect,t=Math.min(ve.renderer.capabilities.maxTextureSize,Math.sqrt(95e5*Math.max(i,1/i))),e=Math.min(_r("pixels")?3840:2048,t),n=Math.round(e*Math.min(i,1)),s=Math.round(e/Math.max(1,i));try{if(ve.size(n,s,ht.q),ve.render(),ve.renderer.getContext().isContextLost())throw Error();mi.toBlob(r=>{if(!r){ms("无法生成底片，请降低分辨率");return}const o=document.createElement("a");o.href=URL.createObjectURL(r),o.download="MLG_"+ke[ht.id][0]+"_"+Date.now()+".png",o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),6e3),ms("PNG　"+n+" × "+s)})}catch{ms("显存不足，请尝试 2K")}finally{Kn()}}te("capture").onclick=Fh;function zh(){je.end(),Bt="walk",ht.go(0,[0,1.65,18,0,4.95,0,58]),Mr(),Gi(),Fs(),cn()}function Oh(){Bt!=="walk"||an||(ht.click=!0,ht.id===8&&!ht.final&&Math.hypot(ht.pos.x,ht.pos.z)<2.5&&gr<0&&(gr=ht.time),(ht.id===0&&ht.marks.size===7&&Math.hypot(ht.pos.x,ht.pos.z)<3.65||ht.id===8&&ht.final)&&(Bt="dive",Oe=0,go=ht.id,Uh.copy(ht.pos),Ro.copy(Ee.rotation),Gi(),cn()))}ht.onFind=()=>ms("序厅石心亮起　·　"+ht.marks.size+" / 7");window.addEventListener("keydown",i=>{if(i.repeat)return;const t=i.code;if(an){(t==="Escape"||t==="KeyM"&&an==="map")&&Jn();return}if(t==="KeyI"&&(wc=!wc,cn()),t==="KeyH"&&Bt!=="home"&&(pn=!pn,cn()),Bt==="home"){t==="Enter"&&document.activeElement===document.body&&Nh();return}if(Bt==="film"){t==="Space"&&(i.preventDefault(),il()),t==="Escape"&&yr();return}if(Bt==="cross"){(t==="Space"||t==="Escape")&&zh();return}if(Bt==="photo")(t==="KeyF"||t==="Escape")&&Pu(),t==="KeyP"&&Fh();else if(Bt==="walk"){if(t==="Escape"){Jn("pause");return}if(t==="KeyM"){Jn("map");return}if(t==="KeyF"){Pu();return}if(t==="KeyE"&&Oh(),t==="KeyR"){Co(ht.id);return}if(/^Digit[0-7]$/.test(t)){Co(+t.at(-1));return}}Ns.add(t)});window.onkeyup=i=>Ns.delete(i.code);mi.onmousedown=i=>{i.button===0&&!an&&(Oo=!0,Bt==="walk"&&(Fs(),Bo=!0,Oh()))};window.onmouseup=()=>{Oo=Bo=!1};window.onmousemove=i=>{if(an||Bt!=="walk"&&Bt!=="photo"||!document.pointerLockElement&&!Oo)return;const t=.00188*qn("sens")*(vs("comfort")?.72:1);hs-=i.movementX*t,gs=fi(gs-i.movementY*t,-1.54,1.54)};document.onpointerlockchange=()=>{!document.pointerLockElement&&!an&&(Bt==="walk"||Bt==="intro")&&Jn("pause")};window.onblur=()=>{Gi(),Bt==="walk"||Bt==="intro"||Bt==="cross"||Bt==="photo"||Bt==="dive"?Jn("pause"):Bt==="film"&&!je.paused&&il(),An.ctx?.suspend().catch(()=>{})};window.onfocus=()=>An.ctx?.resume().catch(()=>{});const oi=i=>Ns.has(i)?1:0;function xx(i){const t=Bt==="photo",e=oi("KeyD")-oi("KeyA"),n=oi("KeyS")-oi("KeyW"),s=oi("ShiftLeft")||oi("ShiftRight")?6.5:2.85;if(Pa.set(e,t?oi("KeyE")-oi("KeyQ"):0,n).normalize().multiplyScalar(s),ht.id===8&&!t&&gr>=0&&!vs("comfort")){const o=(ht.time-gr)/1.64;if(o<1.24){const a=1-Math.exp(-i*6.5),l=Math.atan2(ht.pos.x,ht.pos.z)-hs;hs+=Math.atan2(Math.sin(l),Math.cos(l))*a,gs=Jt.lerp(gs,Math.atan2(-.26-1.23*Math.min(1,o*o),Math.hypot(ht.pos.x,ht.pos.z)),a)}}Ee.rotation.set(gs,hs,0),Pa.applyAxisAngle(me.DEFAULT_UP,hs),ht.velocity.lerp(Pa,1-Math.exp(-i*11));const r=Math.max(1,Math.ceil(i*60));if(t)ht.pos.addScaledVector(ht.velocity,i),ht.pos.y=fi(ht.pos.y,.14,ht.current.h-.2),ht.pos.x=fi(ht.pos.x,-ht.current.w+.2,ht.current.w-.2),ht.pos.z=fi(ht.pos.z,ht.id===7?.45:-ht.current.d+.2,ht.current.d+(ht.id===0?18:2));else{for(let o=0;o<r;o++)ht.step(ht.velocity.x*i/r,ht.velocity.z*i/r);ht.held=Bo||Ns.has("KeyE"),ht.id===7&&ht.pos.z<=0&&(je.cross(),Bt="cross",Oe=0,Gi(),cn())}ht.idle=ht.velocity.length()<.13?ht.idle+i:0,Ee.fov=qn(t?"lens":"fov"),Ee.updateProjectionMatrix()}function _x(i){const t=innerWidth/innerHeight<1,e=.848+.052*Math.sin(i*.137),n=20.4+.6*Math.cos(i*.105),s=t?new I(0,.8,0):new I(-7.7,6,5.35),r=Ee.aspect;ht.pos.set(n*Math.sin(e),2.2+.31*Math.cos(.23*i),n*Math.cos(e)),Ee.position.copy(ht.pos),Ee.lookAt(s),Ee.fov=t?75:fi(2*Math.atan(1.02/r)*180/Math.PI,39,74),Ee.updateProjectionMatrix()}function yx(){const i=Ae(Oe,0,2.35),t=1-(1-i)**1.5;ht.pos.set(.17*(1-i),1.65,40-1.4*t),ve.u.blend.value=ve.hasEdit?1-Ae(Oe,.02,1.18):0,Ee.rotation.set(.045+.018*(1-i),.004*(1-i),0),Ee.fov=qn("fov")+3*(1-i),Ee.updateProjectionMatrix(),i===1&&(Bt="walk",Mr(),cn())}function Mx(){const i=Ae(Oe,0,1.5);te("white").style.opacity=String(Math.sin(i*Math.PI)**2),i<.5?go||(ht.pos.copy(Uh).multiplyScalar(1-i*1.9),ht.pos.y=1.65-i*2.7,Ee.rotation.x=Ro.x*(1-2*i)-i*2.8):ht.id===go&&(go?ht.go(0,[0,1.65,10,0,5.8,0,64]):(ht.final=!1,ht.go(8,[0,1.65,4.2,0,1.33,0,48])),Mr()),i>=1&&(Bt="walk",cn(),Fs())}function Sx(i){const t=ht.id;Au!==t&&(Au=t,Ca=Ru.has(t)?0:4,Ru.add(t),te("title").innerHTML=(t===8?"∞":"0"+t)+"　"+ke[t][1]+"<small>"+ke[t][2]+"</small>"),Ca-=i,Tc-=i,te("title").style.opacity=Ca>0?"1":"0";const e=ht.current.exhibit.hint?.(ht.frame)||"";te("hint").textContent=e,Je("keys",!e&&Tc>0),Je("quote",t===8&&ht.final),te("hud").style.color=t===8||t===3?"#25241f":"#fff"}function Ac(i){const t=!!an||Bt==="film"&&je.paused;if(!t){Oe+=i;const e=Bt==="photo"&&vs("frozen");if(e||(ht.time+=i*vi.speed),Bt==="home")_x(Oe);else if(Bt==="intro")yx();else if(Bt==="dive")Mx();else if(Bt==="film"){if(Oe>=bu){yr();return}je.frame(Oe),te("clock").textContent=Math.floor(Oe)+" / "+bu+" s"}else Bt==="cross"?Oe>=16?zh():je.passage(Oe):xx(i);ht.update(e?0:i,Bt==="film",Bt!=="walk"),Bt==="walk"&&(vs("bob")&&!vs("comfort")&&(Ee.position.y+=Math.sin(ht.walking*3.64)*.012*Math.min(1,ht.velocity.length()*.4)),Sx(i)),Bt==="photo"&&(ve.u.expv.value*=2**qn("ev"),ve.u.iris.value=qn("iris"),ve.u.focus.value=qn("focus"))}An.vol=[qn("master"),qn("air"),qn("score")].map(e=>e/100),An.update(ht.id,ht.pos,ht.dir,ht.walking,ht.held,t?.08:Bt==="cross"?.12:1),ve.render()}function Rc(i){if(mo)return;$s||($s=i);const t=fi((i-Ec)/1e3,0,.1);if(Ec=i,Ac(t),Ra++,i-$s>1e3){ro=1e3*Ra/(i-$s),$s=i,Ra=0;const e=ve.renderer.info;if(te("debug").textContent=ro.toFixed(1)+" FPS　"+e.render.calls+" calls　"+e.render.triangles.toLocaleString()+` △
`+ke[ht.id][1]+"　"+mi.width+" × "+mi.height+`
`+Ps("quality").value+" · shadow "+(ht.q?vi.shadow[ht.q]:"off")+" · "+e.memory.geometries+" geo · "+e.memory.textures+" tex",vs("dynamic")&&!an&&Bt!=="photo"&&i-Tu>2800){const n=ro<38?Math.max(.62,ci-.12):ro>57?Math.min(1,ci+.07):ci;n!==ci&&(ci=n,Kn(),Tu=i)}}requestAnimationFrame(Rc)}yr();new URLSearchParams(location.search).has("qa")?(mo=!0,Object.assign(window,{w:ht,view:ve,film:je,tick:Ac,keys:Ns,jump:Co,getMode:()=>Bt,run:()=>{mo&&(mo=!1,Ec=performance.now(),requestAnimationFrame(Rc))},test:(i=0,t=1,e=8)=>{const n=typeof t=="number"?ht.get(i).exhibit.shots[t]:t;return ve.u.blend.value=0,ht.go(i,n),ht.time=e,ht.update(0,!1,!0),i===4&&(ht.time+=7,ht.update(0,!1,!0)),ve.render(),ve.render(),mi.toDataURL("image/jpeg",.97)},movie:i=>(i===0?je.begin():je.frame(i),ht.update(1/30,!0,!0),ve.render(),mi.toDataURL("image/jpeg",.96))}),Ac(0)):requestAnimationFrame(Rc);
