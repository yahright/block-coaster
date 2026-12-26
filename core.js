(()=>{var Ef=Object.defineProperty;var Cf=(n,t)=>{for(var e in t)Ef(n,e,{get:t[e],enumerable:!0})};var Rr={diameter:12,loss:.004,friction:.12,density:2.5},Oa=n=>Rr.density*Math.PI*(n/10)**3/6;var yh=0,gl=1,Mh=2;var nr=1,Sh=2,gs=3,xi=0,Je=1,Te=2,Ui=0,xs=1,xl=2,_l=3,vl=4,bh=5;var Fi=100,wh=101,Th=102,Ah=103,Eh=104,Ch=200,Rh=201,Ih=202,Ph=203,yl=204,Ml=205,Lh=206,Dh=207,Nh=208,Uh=209,Fh=210,Oh=211,Bh=212,zh=213,kh=214,no=0,io=1,so=2,rs=3,ro=4,oo=5,ci=6,ao=7,ir=0,Gh=1,Vh=2,Un=0,Sl=1,bl=2,wl=3,Tl=4,Al=5,El=6,Cl=7;var Rl=300,Oi=301,_s=302,No=303,Uo=304,lo=1e3,Cn=1001,co=1002,De=1003,Hh=1004;var sr=1005;var Ye=1006,Fo=1007;var $n=1008;var tn=1009,Il=1010,Pl=1011,vs=1012,Oo=1013,yn=1014,Mn=1015,Sn=1016,Bo=1017,zo=1018,Bi=1020,Ll=35902,Dl=35899,Nl=1021,Ul=1022,bn=1023,Zn=1026,jn=1027,Fl=1028,ko=1029,_i=1030,Go=1031;var Vo=1033,rr=33776,or=33777,ar=33778,lr=33779,Ho=35840,Wo=35841,Xo=35842,qo=35843,Yo=36196,Zo=37492,Jo=37496,Ko=37488,$o=37489,cr=37490,jo=37491,Qo=37808,ta=37809,ea=37810,na=37811,ia=37812,sa=37813,ra=37814,oa=37815,aa=37816,la=37817,ca=37818,ha=37819,ua=37820,fa=37821,da=36492,pa=36494,ma=36495,ga=36283,xa=36284,hr=36285,_a=36286;var Bs=2300,ho=2301,to=2302,rl=2303,ol=2400,al=2401,ll=2402;var Wh=3200;var ur=0,Xh=1,Qn="",qe="srgb",Ci="srgb-linear",zs="linear",me="srgb";var eo=7680;var qh=519,Yh=512,Zh=513,Jh=514,Ol=515,Kh=516,$h=517,Bl=518,zl=519,jh=35044;var kl="300 es",hn=2e3,os=2001;function Rf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function If(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ks(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Qh(){let n=ks("canvas");return n.style.display="block",n}var kc={},as=null;function Gl(...n){let t="THREE."+n.shift();as?as("log",t,...n):console.log(t,...n)}function tu(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function $t(...n){n=tu(n);let t="THREE."+n.shift();if(as)as("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Qt(...n){n=tu(n);let t="THREE."+n.shift();if(as)as("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Us(...n){let t=n.join(" ");t in kc||(kc[t]=!0,$t(...n))}function eu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var nu={[no]:no,[so]:ci,[ro]:ro,[rs]:oo,[io]:io,[ci]:so,[ao]:ao,[oo]:rs},Rn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gc=1234567,Fs=Math.PI/180,ls=180/Math.PI;function ys(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]).toLowerCase()}function ce(n,t,e){return Math.max(t,Math.min(e,n))}function Vl(n,t){return(n%t+t)%t}function Pf(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Lf(n,t,e){return n!==t?(e-n)/(t-n):0}function Os(n,t,e){return(1-e)*n+e*t}function Df(n,t,e,i){return Os(n,t,1-Math.exp(-e*i))}function Nf(n,t=1){return t-Math.abs(Vl(n,t*2)-t)}function Uf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Ff(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Of(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Bf(n,t){return n+Math.random()*(t-n)}function zf(n){return n*(.5-Math.random())}function kf(n){n!==void 0&&(Gc=n);let t=Gc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gf(n){return n*Fs}function Vf(n){return n*ls}function Hf(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Wf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Hl(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xf(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),d=o((t-i)/2),g=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*f,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*m,c*g,a*l);break;case"YXY":n.set(c*g,a*h,c*m,a*l);break;case"ZYZ":n.set(c*m,c*g,a*h,a*l);break;default:$t("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function iu(n,t){if(t.constructor===Float32Array)return n;let e=Wl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function su(n,t){if(t.constructor===Float32Array)return n;let e=Wl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Xl={DEG2RAD:Fs,RAD2DEG:ls,generateUUID:ys,clamp:ce,euclideanModulo:Vl,mapLinear:Pf,inverseLerp:Lf,lerp:Os,damp:Df,pingpong:Nf,smoothstep:Uf,smootherstep:Ff,randInt:Of,randFloat:Bf,randFloatSpread:zf,seededRandom:kf,degToRad:Gf,radToDeg:Vf,isPowerOfTwo:Hf,ceilPowerOfTwo:Wf,floorPowerOfTwo:Hl,setQuaternionFromProperEuler:Xf,normalize:su,denormalize:iu},Jt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],d=r[o+0],g=r[o+1],m=r[o+2],v=r[o+3];if(f!==v||c!==d||l!==g||h!==m){let u=c*d+l*g+h*m+f*v;u<0&&(d=-d,g=-g,m=-m,v=-v,u=-u);let p=1-a;if(u<.9995){let M=Math.acos(u),T=Math.sin(M);p=Math.sin(p*M)/T,a=Math.sin(a*M)/T,c=c*p+d*a,l=l*p+g*a,h=h*p+m*a,f=f*p+v*a}else{c=c*p+d*a,l=l*p+g*a,h=h*p+m*a,f=f*p+v*a;let M=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=M,l*=M,h*=M,f*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[o],d=r[o+1],g=r[o+2],m=r[o+3];return t[e]=a*m+h*f+c*g-l*d,t[e+1]=c*m+h*d+l*f-a*g,t[e+2]=l*m+h*g+a*d-c*f,t[e+3]=h*m-a*f-c*d-l*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(r/2),d=c(i/2),g=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*f+l*g*m,this._y=l*g*f-d*h*m,this._z=l*h*m+d*g*f,this._w=l*h*f-d*g*m;break;case"YXZ":this._x=d*h*f+l*g*m,this._y=l*g*f-d*h*m,this._z=l*h*m-d*g*f,this._w=l*h*f+d*g*m;break;case"ZXY":this._x=d*h*f-l*g*m,this._y=l*g*f+d*h*m,this._z=l*h*m+d*g*f,this._w=l*h*f-d*g*m;break;case"ZYX":this._x=d*h*f-l*g*m,this._y=l*g*f+d*h*m,this._z=l*h*m-d*g*f,this._w=l*h*f+d*g*m;break;case"YZX":this._x=d*h*f+l*g*m,this._y=l*g*f+d*h*m,this._z=l*h*m-d*g*f,this._w=l*h*f-d*g*m;break;case"XZY":this._x=d*h*f-l*g*m,this._y=l*g*f-d*h*m,this._z=l*h*m+d*g*f,this._w=l*h*f+d*g*m;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=i+a+f;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(h-c)*g,this._y=(r-l)*g,this._z=(o-s)*g}else if(i>a&&i>f){let g=2*Math.sqrt(1+i-a-f);this._w=(h-c)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+l)/g}else if(a>f){let g=2*Math.sqrt(1+a-i-f);this._w=(r-l)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(c+h)/g}else{let g=2*Math.sqrt(1+f-i-a);this._w=(o-s)/g,this._x=(r+l)/g,this._y=(c+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*h,this.y=i+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ba.copy(this).projectOnVector(t),this.sub(Ba)}reflect(t){return this.sub(Ba.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ba=new G,Vc=new $e,jt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],d=i[2],g=i[5],m=i[8],v=s[0],u=s[3],p=s[6],M=s[1],T=s[4],_=s[7],w=s[2],b=s[5],x=s[8];return r[0]=o*v+a*M+c*w,r[3]=o*u+a*T+c*b,r[6]=o*p+a*_+c*x,r[1]=l*v+h*M+f*w,r[4]=l*u+h*T+f*b,r[7]=l*p+h*_+f*x,r[2]=d*v+g*M+m*w,r[5]=d*u+g*T+m*b,r[8]=d*p+g*_+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,d=a*c-h*r,g=l*r-o*c,m=e*f+i*d+s*g;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=f*v,t[1]=(s*l-h*i)*v,t[2]=(a*i-s*o)*v,t[3]=d*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=g*v,t[7]=(i*c-l*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Us("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(za.makeScale(t,e)),this}rotate(t){return Us("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(za.makeRotation(-t)),this}translate(t,e){return Us("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(za.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},za=new jt,Hc=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wc=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qf(){let n={enabled:!0,workingColorSpace:Ci,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===me&&(s.r=Yn(s.r),s.g=Yn(s.g),s.b=Yn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?zs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ci]:{primaries:t,whitePoint:i,transfer:zs,toXYZ:Hc,fromXYZ:Wc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:i,transfer:me,toXYZ:Hc,fromXYZ:Wc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),n}var le=qf();function Yn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ss(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Xi,uo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Xi===void 0&&(Xi=ks("canvas")),Xi.width=t.width,Xi.height=t.height;let s=Xi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Xi}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ks("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yn(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Yn(e[i]/255)*255):e[i]=Yn(e[i]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Yf=0,cs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=ys(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ka(s[o].image)):r.push(ka(s[o]))}else r=ka(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ka(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?uo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var Zf=0,Ga=new G,je=class n extends Rn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Cn,s=Cn,r=Ye,o=$n,a=bn,c=tn,l=n.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=ys(),this.name="",this.source=new cs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ga).x}get height(){return this.source.getSize(Ga).y}get depth(){return this.source.getSize(Ga).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case lo:t.x=t.x-Math.floor(t.x);break;case Cn:t.x=t.x<0?0:1;break;case co:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case lo:t.y=t.y-Math.floor(t.y);break;case Cn:t.y=t.y<0?0:1;break;case co:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=Rl;je.DEFAULT_ANISOTROPY=1;var fe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],g=c[5],m=c[9],v=c[2],u=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-v)<.01&&Math.abs(m-u)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+v)<.1&&Math.abs(m+u)<.1&&Math.abs(l+g+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,_=(g+1)/2,w=(p+1)/2,b=(h+d)/4,x=(f+v)/4,S=(m+u)/4;return T>_&&T>w?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=b/i,r=x/i):_>w?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=b/s,r=S/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=x/r,s=S/r),this.set(i,s,r,e),this}let M=Math.sqrt((u-m)*(u-m)+(f-v)*(f-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(u-m)/M,this.y=(f-v)/M,this.z=(d-h)/M,this.w=Math.acos((l+g+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fo=class extends Rn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new je({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new cs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ze=class extends fo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Gs=class extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var po=class extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var se=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,c,l,h,f,d,g,m,v,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,f,d,g,m,v,u)}set(t,e,i,s,r,o,a,c,l,h,f,d,g,m,v,u){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=d,p[3]=g,p[7]=m,p[11]=v,p[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/qi.setFromMatrixColumn(t,0).length(),r=1/qi.setFromMatrixColumn(t,1).length(),o=1/qi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,g=o*f,m=a*h,v=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=g+m*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=m+g*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,g=c*f,m=l*h,v=l*f;e[0]=d+v*a,e[4]=m*a-g,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=g*a-m,e[6]=v+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,g=c*f,m=l*h,v=l*f;e[0]=d-v*a,e[4]=-o*f,e[8]=m+g*a,e[1]=g+m*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,g=o*f,m=a*h,v=a*f;e[0]=c*h,e[4]=m*l-g,e[8]=d*l+v,e[1]=c*f,e[5]=v*l+d,e[9]=g*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,g=o*l,m=a*c,v=a*l;e[0]=c*h,e[4]=v-d*f,e[8]=m*f+g,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=g*f+m,e[10]=d-v*f}else if(t.order==="XZY"){let d=o*c,g=o*l,m=a*c,v=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+v,e[5]=o*h,e[9]=g*f-m,e[2]=m*f-g,e[6]=a*h,e[10]=v*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jf,t,Kf)}lookAt(t,e,i){let s=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),si.crossVectors(i,sn),si.lengthSq()===0&&(Math.abs(i.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),si.crossVectors(i,sn)),si.normalize(),Ir.crossVectors(sn,si),s[0]=si.x,s[4]=Ir.x,s[8]=sn.x,s[1]=si.y,s[5]=Ir.y,s[9]=sn.y,s[2]=si.z,s[6]=Ir.z,s[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],d=i[9],g=i[13],m=i[2],v=i[6],u=i[10],p=i[14],M=i[3],T=i[7],_=i[11],w=i[15],b=s[0],x=s[4],S=s[8],D=s[12],C=s[1],I=s[5],L=s[9],O=s[13],P=s[2],N=s[6],V=s[10],k=s[14],it=s[3],W=s[7],Q=s[11],J=s[15];return r[0]=o*b+a*C+c*P+l*it,r[4]=o*x+a*I+c*N+l*W,r[8]=o*S+a*L+c*V+l*Q,r[12]=o*D+a*O+c*k+l*J,r[1]=h*b+f*C+d*P+g*it,r[5]=h*x+f*I+d*N+g*W,r[9]=h*S+f*L+d*V+g*Q,r[13]=h*D+f*O+d*k+g*J,r[2]=m*b+v*C+u*P+p*it,r[6]=m*x+v*I+u*N+p*W,r[10]=m*S+v*L+u*V+p*Q,r[14]=m*D+v*O+u*k+p*J,r[3]=M*b+T*C+_*P+w*it,r[7]=M*x+T*I+_*N+w*W,r[11]=M*S+T*L+_*V+w*Q,r[15]=M*D+T*O+_*k+w*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],g=t[14],m=t[3],v=t[7],u=t[11],p=t[15],M=c*g-l*d,T=a*g-l*f,_=a*d-c*f,w=o*g-l*h,b=o*d-c*h,x=o*f-a*h;return e*(v*M-u*T+p*_)-i*(m*M-u*w+p*b)+s*(m*T-v*w+p*x)-r*(m*_-v*b+u*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-i*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],g=t[11],m=t[12],v=t[13],u=t[14],p=t[15],M=e*a-i*o,T=e*c-s*o,_=e*l-r*o,w=i*c-s*a,b=i*l-r*a,x=s*l-r*c,S=h*v-f*m,D=h*u-d*m,C=h*p-g*m,I=f*u-d*v,L=f*p-g*v,O=d*p-g*u,P=M*O-T*L+_*I+w*C-b*D+x*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/P;return t[0]=(a*O-c*L+l*I)*N,t[1]=(s*L-i*O-r*I)*N,t[2]=(v*x-u*b+p*w)*N,t[3]=(d*b-f*x-g*w)*N,t[4]=(c*C-o*O-l*D)*N,t[5]=(e*O-s*C+r*D)*N,t[6]=(u*_-m*x-p*T)*N,t[7]=(h*x-d*_+g*T)*N,t[8]=(o*L-a*C+l*S)*N,t[9]=(i*C-e*L-r*S)*N,t[10]=(m*b-v*_+p*M)*N,t[11]=(f*_-h*b-g*M)*N,t[12]=(a*D-o*I-c*S)*N,t[13]=(e*I-i*D+s*S)*N,t[14]=(v*T-m*w-u*M)*N,t[15]=(h*w-f*T+d*M)*N,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,d=r*l,g=r*h,m=r*f,v=o*h,u=o*f,p=a*f,M=c*l,T=c*h,_=c*f,w=i.x,b=i.y,x=i.z;return s[0]=(1-(v+p))*w,s[1]=(g+_)*w,s[2]=(m-T)*w,s[3]=0,s[4]=(g-_)*b,s[5]=(1-(d+p))*b,s[6]=(u+M)*b,s[7]=0,s[8]=(m+T)*x,s[9]=(u-M)*x,s[10]=(1-(d+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=qi.set(s[0],s[1],s[2]).length(),a=qi.set(s[4],s[5],s[6]).length(),c=qi.set(s[8],s[9],s[10]).length();r<0&&(o=-o),xn.copy(this);let l=1/o,h=1/a,f=1/c;return xn.elements[0]*=l,xn.elements[1]*=l,xn.elements[2]*=l,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=f,xn.elements[9]*=f,xn.elements[10]*=f,e.setFromRotationMatrix(xn),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,s,r,o,a=hn,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),g=(i+s)/(i-s),m,v;if(c)m=r/(o-r),v=o*r/(o-r);else if(a===hn)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===os)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=hn,c=!1){let l=this.elements,h=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),g=-(i+s)/(i-s),m,v;if(c)m=1/(o-r),v=o/(o-r);else if(a===hn)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===os)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},qi=new G,xn=new se,Jf=new G(0,0,0),Kf=new G(1,1,1),si=new G,Ir=new G,sn=new G,Xc=new se,qc=new $e,Qe=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ce(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Xc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qc.setFromEuler(this),this.setFromQuaternion(qc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qe.DEFAULT_ORDER="XYZ";var hs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$f=0,Yc=new G,Yi=new $e,Vn=new se,Pr=new G,Rs=new G,jf=new G,Qf=new $e,Zc=new G(1,0,0),Jc=new G(0,1,0),Kc=new G(0,0,1),$c={type:"added"},td={type:"removed"},Zi={type:"childadded",child:null},Va={type:"childremoved",child:null},Fe=class n extends Rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new G,e=new Qe,i=new $e,s=new G(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new jt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.premultiply(Yi),this}rotateX(t){return this.rotateOnAxis(Zc,t)}rotateY(t){return this.rotateOnAxis(Jc,t)}rotateZ(t){return this.rotateOnAxis(Kc,t)}translateOnAxis(t,e){return Yc.copy(t).applyQuaternion(this.quaternion),this.position.add(Yc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zc,t)}translateY(t){return this.translateOnAxis(Jc,t)}translateZ(t){return this.translateOnAxis(Kc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Pr.copy(t):Pr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Rs,Pr,this.up):Vn.lookAt(Pr,Rs,this.up),this.quaternion.setFromRotationMatrix(Vn),s&&(Vn.extractRotation(s.matrixWorld),Yi.setFromRotationMatrix(Vn),this.quaternion.premultiply(Yi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($c),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(td),Va.child=t,this.dispatchEvent(Va),Va.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($c),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,t,jf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,Qf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),g=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),g.length>0&&(i.animations=g),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Fe.DEFAULT_UP=new G(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ve=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},ed={type:"move"},us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let u=e.getJointPose(v,i),p=this._getHandJoint(l,v);u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=u.radius),p.visible=u!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),g=.02,m=.005;l.inputState.pinching&&d>g+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=g-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ed)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ve;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Lr={h:0,s:0,l:0};function Ha(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Vt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=i,le.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=le.workingColorSpace){if(t=Vl(t,1),e=ce(e,0,1),i=ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ha(o,r,t+1/3),this.g=Ha(o,r,t),this.b=Ha(o,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=qe){function i(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let i=ru[t.toLowerCase()];return i!==void 0?this.setHex(i,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return le.workingToColorSpace(Ge.copy(this),t),Math.round(ce(Ge.r*255,0,255))*65536+Math.round(ce(Ge.g*255,0,255))*256+Math.round(ce(Ge.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(Ge.copy(this),e);let i=Ge.r,s=Ge.g,r=Ge.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=qe){le.workingToColorSpace(Ge.copy(this),t);let e=Ge.r,i=Ge.g,s=Ge.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(Lr);let i=Os(ri.h,Lr.h,e),s=Os(ri.s,Lr.s,e),r=Os(ri.l,Lr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new Vt;Vt.NAMES=ru;var Ri=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qe,this.environmentIntensity=1,this.environmentRotation=new Qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},_n=new G,Hn=new G,Wa=new G,Wn=new G,Ji=new G,Ki=new G,jc=new G,Xa=new G,qa=new G,Ya=new G,Za=new fe,Ja=new fe,Ka=new fe,En=class n{constructor(t=new G,e=new G,i=new G){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),_n.subVectors(t,e),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){_n.subVectors(s,e),Hn.subVectors(i,e),Wa.subVectors(t,e);let o=_n.dot(_n),a=_n.dot(Hn),c=_n.dot(Wa),l=Hn.dot(Hn),h=Hn.dot(Wa),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,g=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-g-m,m,g)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Wn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Wn.x),c.addScaledVector(o,Wn.y),c.addScaledVector(a,Wn.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Za.setScalar(0),Ja.setScalar(0),Ka.setScalar(0),Za.fromBufferAttribute(t,e),Ja.fromBufferAttribute(t,i),Ka.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Za,r.x),o.addScaledVector(Ja,r.y),o.addScaledVector(Ka,r.z),o}static isFrontFacing(t,e,i,s){return _n.subVectors(i,e),Hn.subVectors(t,e),_n.cross(Hn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _n.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),_n.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ji.subVectors(s,i),Ki.subVectors(r,i),Xa.subVectors(t,i);let c=Ji.dot(Xa),l=Ki.dot(Xa);if(c<=0&&l<=0)return e.copy(i);qa.subVectors(t,s);let h=Ji.dot(qa),f=Ki.dot(qa);if(h>=0&&f<=h)return e.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(i).addScaledVector(Ji,o);Ya.subVectors(t,r);let g=Ji.dot(Ya),m=Ki.dot(Ya);if(m>=0&&g<=m)return e.copy(r);let v=g*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(i).addScaledVector(Ki,a);let u=h*m-g*f;if(u<=0&&f-h>=0&&g-m>=0)return jc.subVectors(r,s),a=(f-h)/(f-h+(g-m)),e.copy(s).addScaledVector(jc,a);let p=1/(u+v+d);return o=v*p,a=d*p,e.copy(i).addScaledVector(Ji,o).addScaledVector(Ki,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Me=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Dr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Dr.copy(i.boundingBox)),Dr.applyMatrix4(t.matrixWorld),this.union(Dr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Is),Nr.subVectors(this.max,Is),$i.subVectors(t.a,Is),ji.subVectors(t.b,Is),Qi.subVectors(t.c,Is),oi.subVectors(ji,$i),ai.subVectors(Qi,ji),wi.subVectors($i,Qi);let e=[0,-oi.z,oi.y,0,-ai.z,ai.y,0,-wi.z,wi.y,oi.z,0,-oi.x,ai.z,0,-ai.x,wi.z,0,-wi.x,-oi.y,oi.x,0,-ai.y,ai.x,0,-wi.y,wi.x,0];return!$a(e,$i,ji,Qi,Nr)||(e=[1,0,0,0,1,0,0,0,1],!$a(e,$i,ji,Qi,Nr))?!1:(Ur.crossVectors(oi,ai),e=[Ur.x,Ur.y,Ur.z],$a(e,$i,ji,Qi,Nr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xn=[new G,new G,new G,new G,new G,new G,new G,new G],vn=new G,Dr=new Me,$i=new G,ji=new G,Qi=new G,oi=new G,ai=new G,wi=new G,Is=new G,Nr=new G,Ur=new G,Ti=new G;function $a(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ti.fromArray(n,r);let a=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),c=t.dot(Ti),l=e.dot(Ti),h=i.dot(Ti);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ce=new G,Fr=new Jt,nd=0,un=class extends Rn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=jh,this.updateRanges=[],this.gpuType=Mn,this.version=0,this._normalizationScale=t!==void 0?Wl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Fr.fromBufferAttribute(this,e),Fr.applyMatrix3(t),this.setXY(e,Fr.x,Fr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):iu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):su(t,this.array)}};var Vs=class extends un{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Hs=class extends un{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ie=class extends un{constructor(t,e,i){super(new Float32Array(t),e,i)}},id=new Me,Ps=new G,ja=new G,Ii=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):id.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ps.subVectors(t,this.center);let e=Ps.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ps,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ja.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ps.copy(t.center).add(ja)),this.expandByPoint(Ps.copy(t.center).sub(ja))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},sd=0,cn=new se,Qa=new Fe,ts=new G,rn=new Me,Ls=new Me,Le=new G,ge=class n extends Rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rf(t)?Hs:Vs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,i){return cn.makeTranslation(t,e,i),this.applyMatrix4(cn),this}scale(t,e,i){return cn.makeScale(t,e,i),this.applyMatrix4(cn),this}lookAt(t){return Qa.lookAt(t),Qa.updateMatrix(),this.applyMatrix4(Qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ie(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Me);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let i=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ls.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors(rn.min,Ls.min),rn.expandByPoint(Le),Le.addVectors(rn.max,Ls.max),rn.expandByPoint(Le)):(rn.expandByPoint(Ls.min),rn.expandByPoint(Ls.max))}rn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Le.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Le));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Le.fromBufferAttribute(a,l),c&&(ts.fromBufferAttribute(t,l),Le.add(ts)),s=Math.max(s,i.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new un(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let D=0;D<i.count;D++)a[D]=new G,c[D]=new G;let h=new G,f=new G,d=new G,g=new Jt,m=new Jt,v=new Jt,u=new G,p=new G;function M(D,C,I){l[D]=l[C]=l[I]=1,h.fromBufferAttribute(i,D),f.fromBufferAttribute(i,C),d.fromBufferAttribute(i,I),g.fromBufferAttribute(r,D),m.fromBufferAttribute(r,C),v.fromBufferAttribute(r,I),f.sub(h),d.sub(h),m.sub(g),v.sub(g);let L=1/(m.x*v.y-v.x*m.y);isFinite(L)&&(u.copy(f).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(L),p.copy(d).multiplyScalar(m.x).addScaledVector(f,-v.x).multiplyScalar(L),a[D].add(u),a[C].add(u),a[I].add(u),c[D].add(p),c[C].add(p),c[I].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let D=0,C=T.length;D<C;++D){let I=T[D],L=I.start,O=I.count;for(let P=L,N=L+O;P<N;P+=3)M(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let _=new G,w=new G,b=new G,x=new G;function S(D){b.fromBufferAttribute(s,D),x.copy(b);let C=a[D];_.copy(C),_.sub(b.multiplyScalar(b.dot(C))).normalize(),w.crossVectors(x,C);let L=w.dot(c[D])<0?-1:1;o.setXYZW(D,_.x,_.y,_.z,L)}for(let D=0,C=i.count;D<C;++D)l[D]&&S(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,g=i.count;d<g;d++)i.setXYZ(d,0,0,0);let s=new G,r=new G,o=new G,a=new G,c=new G,l=new G,h=new G,f=new G;if(t)for(let d=0,g=t.count;d<g;d+=3){let m=t.getX(d+0),v=t.getX(d+1),u=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,u),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,u),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(u,l.x,l.y,l.z)}else for(let d=0,g=e.count;d<g;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),g=0,m=0;for(let v=0,u=c.length;v<u;v++){a.isInterleavedBufferAttribute?g=c[v]*a.data.stride+a.offset:g=c[v]*h;for(let p=0;p<h;p++)d[m++]=l[g++]}return new un(d,h,f)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],g=t(d,i);c.push(g)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let g=l[f];h.push(g.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,g=f.length;d<g;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var tl=new G,rd=new G,od=new jt,Ke=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=tl.subVectors(i,e).cross(rd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(tl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||od.getNormalMatrix(t),s=this.coplanarPoint(tl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ad=0,In=class extends Rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=xs,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yl,this.blendDst=Ml,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eo,this.stencilZFail=eo,this.stencilZPass=eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ke().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Jt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var qn=new G,el=new G,Or=new G,Br=new G,fs=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){el.copy(t).add(e).multiplyScalar(.5),Or.copy(e).sub(t).normalize(),Br.copy(this.origin).sub(el);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Or),a=Br.dot(this.direction),c=-Br.dot(Or),l=Br.lengthSq(),h=Math.abs(1-o*o),f,d,g,m;if(h>0)if(f=o*c-a,d=o*a-c,m=r*h,f>=0)if(d>=-m)if(d<=m){let v=1/h;f*=v,d*=v,g=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*c)+l;else d<=-m?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),g=-f*f+d*(d+2*c)+l):d<=m?(f=0,d=Math.min(Math.max(-r,-c),r),g=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),g=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(el).addScaledVector(Or,d),g}intersectSphere(t,e){if(t.radius<0)return null;qn.subVectors(t.center,this.origin);let i=qn.dot(this.direction),s=qn.dot(qn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,f=t.x-o.x,d=t.y-o.y,g=t.z-o.z,m=e.x-o.x,v=e.y-o.y,u=e.z-o.z,p=i.x-o.x,M=i.y-o.y,T=i.z-o.z,_=Math.abs(c),w=Math.abs(l),b=Math.abs(h),x,S,D,C,I,L,O,P,N,V,k,it;if(_>=w&&_>=b?(D=c,L=f,N=m,it=p,c>=0?(x=l,S=h,C=d,I=g,O=v,P=u,V=M,k=T):(x=h,S=l,C=g,I=d,O=u,P=v,V=T,k=M)):w>=b?(D=l,L=d,N=v,it=M,l>=0?(x=h,S=c,C=g,I=f,O=u,P=m,V=T,k=p):(x=c,S=h,C=f,I=g,O=m,P=u,V=p,k=T)):(D=h,L=g,N=u,it=T,h>=0?(x=c,S=l,C=f,I=d,O=m,P=v,V=p,k=M):(x=l,S=c,C=d,I=f,O=v,P=m,V=M,k=p)),D===0)return null;let W=x/D,Q=S/D,J=1/D,St=C-W*L,Ct=I-Q*L,lt=O-W*N,yt=P-Q*N,mt=V-W*it,K=k-Q*it,q=mt*yt-K*lt,$=St*K-Ct*mt,dt=lt*Ct-yt*St;if(s){if(q<0||$<0||dt<0)return null}else if((q<0||$<0||dt<0)&&(q>0||$>0||dt>0))return null;let F=q+$+dt;if(F===0)return null;let X=J*(q*L+$*N+dt*it);return(F>0?X<0:X>0)?null:this.at(X/F,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ne=class extends In{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=ir,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Qc=new se,Ai=new fs,zr=new Ii,th=new G,kr=new G,Gr=new G,Vr=new G,nl=new G,Hr=new G,eh=new G,Wr=new G,ue=class extends Fe{constructor(t=new ge,e=new Ne){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Hr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(nl.fromBufferAttribute(f,t),o?Hr.addScaledVector(nl,h):Hr.addScaledVector(nl.sub(e),h))}e.add(Hr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zr.copy(i.boundingSphere),zr.applyMatrix4(r),Ai.copy(t.ray).recast(t.near),!(zr.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(zr,th)===null||Ai.origin.distanceToSquared(th)>(t.far-t.near)**2))&&(Qc.copy(r).invert(),Ai.copy(t.ray).applyMatrix4(Qc),!(i.boundingBox!==null&&Ai.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ai)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){let u=d[m],p=o[u.materialIndex],M=Math.max(u.start,g.start),T=Math.min(a.count,Math.min(u.start+u.count,g.start+g.count));for(let _=M,w=T;_<w;_+=3){let b=a.getX(_),x=a.getX(_+1),S=a.getX(_+2);s=Xr(this,p,t,i,l,h,f,b,x,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let m=Math.max(0,g.start),v=Math.min(a.count,g.start+g.count);for(let u=m,p=v;u<p;u+=3){let M=a.getX(u),T=a.getX(u+1),_=a.getX(u+2);s=Xr(this,o,t,i,l,h,f,M,T,_),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){let u=d[m],p=o[u.materialIndex],M=Math.max(u.start,g.start),T=Math.min(c.count,Math.min(u.start+u.count,g.start+g.count));for(let _=M,w=T;_<w;_+=3){let b=_,x=_+1,S=_+2;s=Xr(this,p,t,i,l,h,f,b,x,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let m=Math.max(0,g.start),v=Math.min(c.count,g.start+g.count);for(let u=m,p=v;u<p;u+=3){let M=u,T=u+1,_=u+2;s=Xr(this,o,t,i,l,h,f,M,T,_),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}}};function ld(n,t,e,i,s,r,o,a){let c;if(t.side===Je?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===xi,a),c===null)return null;Wr.copy(a),Wr.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Wr);return l<e.near||l>e.far?null:{distance:l,point:Wr.clone(),object:n}}function Xr(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,kr),n.getVertexPosition(c,Gr),n.getVertexPosition(l,Vr);let h=ld(n,t,e,i,kr,Gr,Vr,eh);if(h){let f=new G;En.getBarycoord(eh,kr,Gr,Vr,f),s&&(h.uv=En.getInterpolatedAttribute(s,a,c,l,f,new Jt)),r&&(h.uv1=En.getInterpolatedAttribute(r,a,c,l,f,new Jt)),o&&(h.normal=En.getInterpolatedAttribute(o,a,c,l,f,new G),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new G,materialIndex:0};En.getNormal(kr,Gr,Vr,d.normal),h.face=d,h.barycoord=f}return h}var mo=class extends je{constructor(t=null,e=1,i=1,s,r,o,a,c,l=De,h=De,f,d){super(null,o,a,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ei=new Ii,cd=new Jt(.5,.5),qr=new G,Pn=class{constructor(t=new Ke,e=new Ke,i=new Ke,s=new Ke,r=new Ke,o=new Ke){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=hn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],d=r[6],g=r[7],m=r[8],v=r[9],u=r[10],p=r[11],M=r[12],T=r[13],_=r[14],w=r[15];if(s[0].setComponents(l-o,g-h,p-m,w-M).normalize(),s[1].setComponents(l+o,g+h,p+m,w+M).normalize(),s[2].setComponents(l+a,g+f,p+v,w+T).normalize(),s[3].setComponents(l-a,g-f,p-v,w-T).normalize(),i)s[4].setComponents(c,d,u,_).normalize(),s[5].setComponents(l-c,g-d,p-u,w-_).normalize();else if(s[4].setComponents(l-c,g-d,p-u,w-_).normalize(),e===hn)s[5].setComponents(l+c,g+d,p+u,w+_).normalize();else if(e===os)s[5].setComponents(c,d,u,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(t){Ei.center.set(0,0,0);let e=cd.distanceTo(t.center);return Ei.radius=.7071067811865476+e,Ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(qr.x=s.normal.x>0?t.max.x:t.min.x,qr.y=s.normal.y>0?t.max.y:t.min.y,qr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nh=new se,go=class n{constructor(){this.coordinateSystem=hn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];nh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Pn),i[s].setFromProjectionMatrix(nh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Pn),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var fn=class extends In{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},xo=new G,_o=new G,ih=new se,Ds=new fs,Yr=new Ii,il=new G,sh=new G,Ln=class extends Fe{constructor(t=new ge,e=new fn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)xo.fromBufferAttribute(e,s-1),_o.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=xo.distanceTo(_o);t.setAttribute("lineDistance",new ie(i,1))}else $t("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yr.copy(i.boundingSphere),Yr.applyMatrix4(s),Yr.radius+=r,t.ray.intersectsSphere(Yr)===!1)return;ih.copy(s).invert(),Ds.copy(t.ray).applyMatrix4(ih);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let g=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=g,u=m-1;v<u;v+=l){let p=h.getX(v),M=h.getX(v+1),T=Zr(this,t,Ds,c,p,M,v);T&&e.push(T)}if(this.isLineLoop){let v=h.getX(m-1),u=h.getX(g),p=Zr(this,t,Ds,c,v,u,m-1);p&&e.push(p)}}else{let g=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let v=g,u=m-1;v<u;v+=l){let p=Zr(this,t,Ds,c,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){let v=Zr(this,t,Ds,c,m-1,g,m-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zr(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(xo.fromBufferAttribute(a,s),_o.fromBufferAttribute(a,r),e.distanceSqToSegment(xo,_o,il,sh)>i)return;il.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(il);if(!(l<t.near||l>t.far))return{distance:l,point:sh.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var rh=new G,oh=new G,ds=class extends Ln{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)rh.fromBufferAttribute(e,s),oh.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+rh.distanceTo(oh);t.setAttribute("lineDistance",new ie(i,1))}else $t("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ws=class extends je{constructor(t=[],e=Oi,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Jn=class extends je{constructor(t,e,i=yn,s,r,o,a=De,c=De,l,h=Zn,f=1){if(h!==Zn&&h!==jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Xs=class extends Jn{constructor(t,e=yn,i=Oi,s,r,o=De,a=De,c,l=Zn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},qs=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},hi=class n extends ge{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],d=0,g=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(f,2));function m(v,u,p,M,T,_,w,b,x,S,D){let C=_/x,I=w/S,L=_/2,O=w/2,P=b/2,N=x+1,V=S+1,k=0,it=0,W=new G;for(let Q=0;Q<V;Q++){let J=Q*I-O;for(let St=0;St<N;St++){let Ct=St*C-L;W[v]=Ct*M,W[u]=J*T,W[p]=P,l.push(W.x,W.y,W.z),W[v]=0,W[u]=0,W[p]=b>0?1:-1,h.push(W.x,W.y,W.z),f.push(St/x),f.push(1-Q/S),k+=1}}for(let Q=0;Q<S;Q++)for(let J=0;J<x;J++){let St=d+J+N*Q,Ct=d+J+N*(Q+1),lt=d+(J+1)+N*(Q+1),yt=d+(J+1)+N*Q;c.push(St,Ct,yt),c.push(Ct,lt,yt),it+=6}a.addGroup(g,it,D),g+=it,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ui=class n extends ge{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],g=[],m=0,v=[],u=i/2,p=0;M(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ie(f,3)),this.setAttribute("normal",new ie(d,3)),this.setAttribute("uv",new ie(g,2));function M(){let _=new G,w=new G,b=0,x=(e-t)/i;for(let S=0;S<=r;S++){let D=[],C=S/r,I=C*(e-t)+t;for(let L=0;L<=s;L++){let O=L/s,P=O*c+a,N=Math.sin(P),V=Math.cos(P);w.x=I*N,w.y=-C*i+u,w.z=I*V,f.push(w.x,w.y,w.z),_.set(N,x,V).normalize(),d.push(_.x,_.y,_.z),g.push(O,1-C),D.push(m++)}v.push(D)}for(let S=0;S<s;S++)for(let D=0;D<r;D++){let C=v[D][S],I=v[D+1][S],L=v[D+1][S+1],O=v[D][S+1];(t>0||D!==0)&&(h.push(C,I,O),b+=3),(e>0||D!==r-1)&&(h.push(I,L,O),b+=3)}l.addGroup(p,b,0),p+=b}function T(_){let w=m,b=new Jt,x=new G,S=0,D=_===!0?t:e,C=_===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,u*C,0),d.push(0,C,0),g.push(.5,.5),m++;let I=m;for(let L=0;L<=s;L++){let P=L/s*c+a,N=Math.cos(P),V=Math.sin(P);x.x=D*V,x.y=u*C,x.z=D*N,f.push(x.x,x.y,x.z),d.push(0,C,0),b.x=N*.5+.5,b.y=V*.5*C+.5,g.push(b.x,b.y),m++}for(let L=0;L<s;L++){let O=w+L,P=I+L;_===!0?h.push(P,P+1,O):h.push(P+1,P,O),S+=3}l.addGroup(p,S,_===!0?1:2),p+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};function hd(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=ou(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=md(n,t,r,e)),n.length>80*e){a=n[0],c=n[1];let h=a,f=c;for(let d=e;d<s;d+=e){let g=n[d],m=n[d+1];g<a&&(a=g),m<c&&(c=m),g>h&&(h=g),m>f&&(f=m)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return Ys(r,o,e,a,c,l,0),o}function ou(n,t,e,i,s){let r;if(s===Ad(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=ah(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=ah(o/i|0,n[o],n[o+1],r);return r&&ps(r,r.next)&&(Js(r),r=r.next),r}function Pi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ps(e,e.next)||we(e.prev,e,e.next)===0)){if(Js(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ys(n,t,e,i,s,r,o){if(!n)return;!o&&r&&yd(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?fd(n,i,s,r):ud(n)){t.push(c.i,n.i,l.i),Js(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=dd(Pi(n),t),Ys(n,t,e,i,s,r,2)):o===2&&pd(n,t,e,i,s,r):Ys(Pi(n),t,e,i,s,r,1);break}}}function ud(n){let t=n.prev,e=n,i=n.next;if(we(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),f=Math.min(a,c,l),d=Math.max(s,r,o),g=Math.max(a,c,l),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=f&&m.y<=g&&Ns(s,a,r,c,o,l,m.x,m.y)&&we(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function fd(n,t,e,i){let s=n.prev,r=n,o=n.next;if(we(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,d=o.y,g=Math.min(a,c,l),m=Math.min(h,f,d),v=Math.max(a,c,l),u=Math.max(h,f,d),p=cl(g,m,t,e,i),M=cl(v,u,t,e,i),T=n.prevZ,_=n.nextZ;for(;T&&T.z>=p&&_&&_.z<=M;){if(T.x>=g&&T.x<=v&&T.y>=m&&T.y<=u&&T!==s&&T!==o&&Ns(a,h,c,f,l,d,T.x,T.y)&&we(T.prev,T,T.next)>=0||(T=T.prevZ,_.x>=g&&_.x<=v&&_.y>=m&&_.y<=u&&_!==s&&_!==o&&Ns(a,h,c,f,l,d,_.x,_.y)&&we(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;T&&T.z>=p;){if(T.x>=g&&T.x<=v&&T.y>=m&&T.y<=u&&T!==s&&T!==o&&Ns(a,h,c,f,l,d,T.x,T.y)&&we(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;_&&_.z<=M;){if(_.x>=g&&_.x<=v&&_.y>=m&&_.y<=u&&_!==s&&_!==o&&Ns(a,h,c,f,l,d,_.x,_.y)&&we(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function dd(n,t){let e=n;do{let i=e.prev,s=e.next.next;!ps(i,s)&&lu(i,e,e.next,s)&&Zs(i,s)&&Zs(s,i)&&(t.push(i.i,e.i,s.i),Js(e),Js(e.next),e=n=s),e=e.next}while(e!==n);return Pi(e)}function pd(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&bd(o,a)){let c=cu(o,a);o=Pi(o,o.next),c=Pi(c,c.next),Ys(o,t,e,i,s,r,0),Ys(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function md(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=ou(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Sd(l))}s.sort(gd);for(let r=0;r<s.length;r++)e=xd(s[r],e);return e}function gd(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function xd(n,t){let e=_d(n,t);if(!e)return t;let i=cu(e,n);return Pi(i,i.next),Pi(e,e.next)}function _d(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(ps(n,e))return e;do{if(ps(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&au(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);Zs(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&vd(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function vd(n,t){return we(n.prev,n,t.prev)<0&&we(t.next,n,n.next)<0}function yd(n,t,e,i){let s=n;do s.z===0&&(s.z=cl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Md(s)}function Md(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function cl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Sd(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function au(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Ns(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&au(n,t,e,i,s,r,o,a)}function bd(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!wd(n,t)&&(Zs(n,t)&&Zs(t,n)&&Td(n,t)&&(we(n.prev,n,t.prev)||we(n,t.prev,t))||ps(n,t)&&we(n.prev,n,n.next)>0&&we(t.prev,t,t.next)>0)}function we(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ps(n,t){return n.x===t.x&&n.y===t.y}function lu(n,t,e,i){let s=Kr(we(n,t,e)),r=Kr(we(n,t,i)),o=Kr(we(e,i,n)),a=Kr(we(e,i,t));return!!(s!==r&&o!==a||s===0&&Jr(n,e,t)||r===0&&Jr(n,i,t)||o===0&&Jr(e,n,i)||a===0&&Jr(e,t,i))}function Jr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Kr(n){return n>0?1:n<0?-1:0}function wd(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&lu(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Zs(n,t){return we(n.prev,n,n.next)<0?we(n,t,n.next)>=0&&we(n,n.prev,t)>=0:we(n,t,n.prev)<0||we(n,n.next,t)<0}function Td(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function cu(n,t){let e=hl(n.i,n.x,n.y),i=hl(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function ah(n,t,e,i){let s=hl(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Js(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function hl(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ad(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ul=class{static triangulate(t,e,i=2){return hd(t,e,i)}},fi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];lh(t),ch(i,t);let o=t.length;e.forEach(lh);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,ch(i,e[c]);let a=ul.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function lh(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ch(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Li=class n extends ge{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=t/a,d=e/c,g=[],m=[],v=[],u=[];for(let p=0;p<h;p++){let M=p*d-o;for(let T=0;T<l;T++){let _=T*f-r;m.push(_,-M,0),v.push(0,0,1),u.push(T/a),u.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let T=M+l*p,_=M+l*(p+1),w=M+1+l*(p+1),b=M+1+l*p;g.push(T,_,b),g.push(_,w,b)}this.setIndex(g),this.setAttribute("position",new ie(m,3)),this.setAttribute("normal",new ie(v,3)),this.setAttribute("uv",new ie(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ks=class n extends ge{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],f=t,d=(e-t)/s,g=new G,m=new Jt;for(let v=0;v<=s;v++){for(let u=0;u<=i;u++){let p=r+u/i*o;g.x=f*Math.cos(p),g.y=f*Math.sin(p),c.push(g.x,g.y,g.z),l.push(0,0,1),m.x=(g.x/e+1)/2,m.y=(g.y/e+1)/2,h.push(m.x,m.y)}f+=d}for(let v=0;v<s;v++){let u=v*(i+1);for(let p=0;p<i;p++){let M=p+u,T=M,_=M+i+1,w=M+i+2,b=M+1;a.push(T,_,b),a.push(_,w,b)}}this.setIndex(a),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Dn=class n extends ge{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new G,d=new G,g=[],m=[],v=[],u=[];for(let p=0;p<=i;p++){let M=[],T=p/i,_=o+T*a,w=t*Math.cos(_),b=Math.sqrt(t*t-w*w),x=0;p===0&&o===0?x=.5/e:p===i&&c===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let D=S/e,C=s+D*r;f.x=-b*Math.cos(C),f.y=w,f.z=b*Math.sin(C),m.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),u.push(D+x,1-T),M.push(l++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){let T=h[p][M+1],_=h[p][M],w=h[p+1][M],b=h[p+1][M+1];(p!==0||o>0)&&g.push(T,_,b),(p!==i-1||c<Math.PI)&&g.push(_,w,b)}this.setIndex(g),this.setAttribute("position",new ie(m,3)),this.setAttribute("normal",new ie(v,3)),this.setAttribute("uv",new ie(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function zi(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(hh(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(hh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function He(n){let t={};for(let e=0;e<n.length;e++){let i=zi(n[e]);for(let s in i)t[s]=i[s]}return t}function hh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ed(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ql(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var hu={clone:zi,merge:He},Cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends In{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cd,this.fragmentShader=Rd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zi(t.uniforms),this.uniformsGroups=Ed(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Jt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new G().fromArray(s.value);break;case"v4":this.uniforms[i].value=new fe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new se().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},vo=class extends dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var $s=class extends In{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Vt(16777215),this.specular=new Vt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ur,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=ir,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var pn=class extends In{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ur,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=ir,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},yo=class extends In{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Mo=class extends In{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};var js=class extends fn{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function es(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function $r(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var di=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},So=class extends di{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ol,endingEnd:ol}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case al:r=t,a=2*e-i;break;case ll:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case al:o=t,c=2*i-e;break;case ll:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,g=this._weightNext,m=(i-e)/(s-e),v=m*m,u=v*m,p=-d*u+2*d*v-d*m,M=(1+d)*u+(-1.5-2*d)*v+(-.5+d)*m+1,T=(-1-g)*u+(1.5+g)*v+.5*m,_=g*u-g*v;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+M*o[l+w]+T*o[c+w]+_*o[f+w];return r}},bo=class extends di{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*h;return r}},wo=class extends di{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},To=class extends di{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(i-e)/(s-e),v=1-m;for(let u=0;u!==a;++u)r[u]=o[l+u]*v+o[c+u]*m;return r}let d=a*2,g=t-1;for(let m=0;m!==a;++m){let v=o[l+m],u=o[c+m],p=g*d+m*2,M=f[p],T=f[p+1],_=t*d+m*2,w=h[_],b=h[_+1],x=Pd(i,e,M,w,s);r[m]=uu(x,v,T,b,u)}return r}};function uu(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Id(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Pd(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=uu(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let c=Id(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var an=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=es(e,this.TimeBufferType),this.values=es(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:es(t.times,Array),values:es(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),$r(t.settings)&&(i.settings={inTangents:es(t.settings.inTangents,Array),outTangents:es(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new So(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new To(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Bs:e=this.InterpolantFactoryMethodDiscrete;break;case ho:e=this.InterpolantFactoryMethodLinear;break;case to:e=this.InterpolantFactoryMethodSmooth;break;case rl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return $t("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bs;case this.InterpolantFactoryMethodLinear:return ho;case this.InterpolantFactoryMethodSmooth:return to;case this.InterpolantFactoryMethodBezier:return rl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;$r(this.settings)&&(uh(this.settings.inTangents,t),uh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;$r(this.settings)&&(fh(this.settings.inTangents,t),fh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Qt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Qt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&If(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Qt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===to,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*i,d=f-i,g=f+i;for(let m=0;m!==i;++m){let v=e[f+m];if(v!==e[d+m]||v!==e[g+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let g=0;g!==i;++g)e[d+g]=e[f+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,$r(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function uh(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function fh(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=ho;var pi=class extends an{constructor(t,e,i){super(t,e,i)}};pi.prototype.ValueTypeName="bool";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=Bs;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ao=class extends an{constructor(t,e,i,s){super(t,e,i,s)}};Ao.prototype.ValueTypeName="color";var Eo=class extends an{constructor(t,e,i,s){super(t,e,i,s)}};Eo.prototype.ValueTypeName="number";var Co=class extends di{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)$e.slerpFlat(r,0,o,l-a,o,l,c);return r}},Qs=class extends an{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Co(this.times,this.values,this.getValueSize(),t)}};Qs.prototype.ValueTypeName="quaternion";Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var mi=class extends an{constructor(t,e,i){super(t,e,i)}};mi.prototype.ValueTypeName="string";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=Bs;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends an{constructor(t,e,i,s){super(t,e,i,s)}};Ro.prototype.ValueTypeName="vector";var Io=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let g=l[f],m=l[f+1];if(g.global&&(g.lastIndex=0),g.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fu=new Io,Po=class{constructor(t){this.manager=t!==void 0?t:fu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Po.DEFAULT_MATERIAL_NAME="__DEFAULT";var tr=class extends Fe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var sl=new se,dh=new G,ph=new G,Lo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=tn,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pn,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;dh.setFromMatrixPosition(t.matrixWorld),e.position.copy(dh),ph.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ph),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){sl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(sl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===os||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(sl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},jr=new G,Qr=new $e,An=new G,Di=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(jr,Qr,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jr,Qr,An.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(jr,Qr,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jr,Qr,An.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},li=new G,mh=new Jt,gh=new Jt,on=class extends Di{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ls*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ls*2*Math.atan(Math.tan(Fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(li.x,li.y).multiplyScalar(-t/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(li.x,li.y).multiplyScalar(-t/li.z)}getViewSize(t,e){return this.getViewBounds(t,mh,gh),e.subVectors(gh,mh)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fs*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Kn=class extends Di{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fl=class extends Lo{constructor(){super(new Kn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gi=class extends tr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new fl}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},er=class extends tr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var ns=-90,is=1,ms=class extends Fe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(ns,is,t,e);s.layers=this.layers,this.add(s);let r=new on(ns,is,t,e);r.layers=this.layers,this.add(r);let o=new on(ns,is,t,e);o.layers=this.layers,this.add(o);let a=new on(ns,is,t,e);a.layers=this.layers,this.add(a);let c=new on(ns,is,t,e);c.layers=this.layers,this.add(c);let l=new on(ns,is,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===hn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===os)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let u=!1;t.isWebGLRenderer===!0?u=t.state.buffers.depth.getReversed():u=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,g),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Do=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Yl="\\[\\]\\.:\\/",Ld=new RegExp("["+Yl+"]","g"),Zl="[^"+Yl+"]",Dd="[^"+Yl.replace("\\.","")+"]",Nd=/((?:WC+[\/:])*)/.source.replace("WC",Zl),Ud=/(WCOD+)?/.source.replace("WCOD",Dd),Fd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zl),Od=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zl),Bd=new RegExp("^"+Nd+Ud+Fd+Od+"$"),zd=["material","materials","bones","map"],dl=class{constructor(t,e,i){let s=i||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ye=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ld,"")}static parseTrackName(t){let e=Bd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);zd.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=dl;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var __=new Float32Array(1);var xh=new se,Ni=class{constructor(t,e,i=0,s=1/0){this.ray=new fs(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new hs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return xh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xh),this}intersectObject(t,e=!0,i=[]){return pl(t,this,i,e),i.sort(_h),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)pl(t[s],this,i,e);return i.sort(_h),i}};function _h(n,t){return n.distance-t.distance}function pl(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)pl(r[o],t,e,!0)}}var ml=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}},vh=new Jt,Nn=class{constructor(t=new Jt(1/0,1/0),e=new Jt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=vh.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vh).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};function Jl(n,t,e,i){let s=kd(i);switch(e){case Nl:return n*t;case Fl:return n*t/s.components*s.byteLength;case ko:return n*t/s.components*s.byteLength;case _i:return n*t*2/s.components*s.byteLength;case Go:return n*t*2/s.components*s.byteLength;case Ul:return n*t*3/s.components*s.byteLength;case bn:return n*t*4/s.components*s.byteLength;case Vo:return n*t*4/s.components*s.byteLength;case rr:case or:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ar:case lr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wo:case qo:return Math.max(n,16)*Math.max(t,8)/4;case Ho:case Xo:return Math.max(n,8)*Math.max(t,8)/2;case Yo:case Zo:case Ko:case $o:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Jo:case cr:case jo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ta:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ea:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case na:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ia:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case sa:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ra:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case oa:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case aa:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case la:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ca:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ha:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ua:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case fa:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case da:case pa:case ma:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ga:case xa:return Math.ceil(n/4)*Math.ceil(t/4)*8;case hr:case _a:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kd(n){switch(n){case tn:case Il:return{byteLength:1,components:1};case vs:case Pl:case Sn:return{byteLength:2,components:1};case Bo:case zo:return{byteLength:2,components:4};case yn:case Oo:case Mn:return{byteLength:4,components:1};case Ll:case Dl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Nu(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Vd(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let g;if(l instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)g=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?g=n.HALF_FLOAT:g=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)g=n.SHORT;else if(l instanceof Uint32Array)g=n.UNSIGNED_INT;else if(l instanceof Int32Array)g=n.INT;else if(l instanceof Int8Array)g=n.BYTE;else if(l instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:g,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((g,m)=>g.start-m.start);let d=0;for(let g=1;g<f.length;g++){let m=f[d],v=f[g];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,f[d]=v)}f.length=d+1;for(let g=0,m=f.length;g<m;g++){let v=f[g];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Hd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wd=`#ifdef USE_ALPHAHASH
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
#endif`,Xd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jd=`#ifdef USE_AOMAP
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
#endif`,Kd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$d=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,jd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ep=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,np=`#ifdef USE_IRIDESCENCE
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
#endif`,ip=`#ifdef USE_BUMPMAP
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,fp=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,dp=`vec3 transformedNormal = objectNormal;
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
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_p="gl_FragColor = linearToOutputTexel( gl_FragColor );",vp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Mp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ep=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rp=`#ifdef USE_GRADIENTMAP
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
}`,Ip=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dp=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Np=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Op=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,kp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Gp=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$p=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jp=`#if defined( USE_POINTS_UV )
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
#endif`,Qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,em=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sm=`#ifdef USE_MORPHTARGETS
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
#endif`,rm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,am=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,um=`#ifdef USE_NORMALMAP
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
#endif`,fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,_m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Em=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rm=`#ifdef USE_SKINNING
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
#endif`,Im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Lm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Um=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fm=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Om=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hm=`uniform sampler2D t2D;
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`#include <common>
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
}`,Jm=`#if DEPTH_PACKING == 3200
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
}`,Km=`#define DISTANCE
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
}`,$m=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`uniform float scale;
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
}`,eg=`uniform vec3 diffuse;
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
}`,ng=`#include <common>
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
}`,ig=`uniform vec3 diffuse;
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
}`,sg=`#define LAMBERT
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
}`,rg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,og=`#define MATCAP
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
}`,ag=`#define MATCAP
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
}`,lg=`#define NORMAL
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
}`,cg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,hg=`#define PHONG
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
}`,ug=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,fg=`#define STANDARD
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
}`,dg=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,pg=`#define TOON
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
}`,mg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,gg=`uniform float size;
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
}`,xg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,vg=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,yg=`uniform float rotation;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:Hd,alphahash_pars_fragment:Wd,alphamap_fragment:Xd,alphamap_pars_fragment:qd,alphatest_fragment:Yd,alphatest_pars_fragment:Zd,aomap_fragment:Jd,aomap_pars_fragment:Kd,batching_pars_vertex:$d,batching_vertex:jd,begin_vertex:Qd,beginnormal_vertex:tp,bsdfs:ep,iridescence_fragment:np,bumpmap_pars_fragment:ip,clipping_planes_fragment:sp,clipping_planes_pars_fragment:rp,clipping_planes_pars_vertex:op,clipping_planes_vertex:ap,color_fragment:lp,color_pars_fragment:cp,color_pars_vertex:hp,color_vertex:up,common:fp,defaultnormal_vertex:dp,displacementmap_pars_vertex:pp,displacementmap_vertex:mp,emissivemap_fragment:gp,emissivemap_pars_fragment:xp,colorspace_fragment:_p,colorspace_pars_fragment:vp,envmap_fragment:yp,envmap_common_pars_fragment:Mp,envmap_pars_fragment:Sp,envmap_pars_vertex:bp,envmap_physical_pars_fragment:Np,envmap_vertex:wp,fog_vertex:Tp,fog_pars_vertex:Ap,fog_fragment:Ep,fog_pars_fragment:Cp,gradientmap_pars_fragment:Rp,lightmap_pars_fragment:Ip,lights_lambert_fragment:Pp,lights_lambert_pars_fragment:Lp,lights_pars_begin:Dp,lights_toon_fragment:Up,lights_toon_pars_fragment:Fp,lights_phong_fragment:Op,lights_phong_pars_fragment:Bp,lights_physical_fragment:zp,lights_physical_pars_fragment:kp,lights_fragment_begin:Gp,lights_fragment_maps:Vp,lights_fragment_end:Hp,lightprobes_pars_fragment:Wp,logdepthbuf_fragment:Xp,logdepthbuf_pars_fragment:qp,logdepthbuf_pars_vertex:Yp,logdepthbuf_vertex:Zp,map_fragment:Jp,map_pars_fragment:Kp,map_particle_fragment:$p,map_particle_pars_fragment:jp,metalnessmap_fragment:Qp,metalnessmap_pars_fragment:tm,morphinstance_vertex:em,morphcolor_vertex:nm,morphnormal_vertex:im,morphtarget_pars_vertex:sm,morphtarget_vertex:rm,normal_fragment_begin:om,normal_fragment_maps:am,normal_pars_fragment:lm,normal_pars_vertex:cm,normal_vertex:hm,normalmap_pars_fragment:um,clearcoat_normal_fragment_begin:fm,clearcoat_normal_fragment_maps:dm,clearcoat_pars_fragment:pm,iridescence_pars_fragment:mm,opaque_fragment:gm,packing:xm,premultiplied_alpha_fragment:_m,project_vertex:vm,dithering_fragment:ym,dithering_pars_fragment:Mm,roughnessmap_fragment:Sm,roughnessmap_pars_fragment:bm,shadowmap_pars_fragment:wm,shadowmap_pars_vertex:Tm,shadowmap_vertex:Am,shadowmask_pars_fragment:Em,skinbase_vertex:Cm,skinning_pars_vertex:Rm,skinning_vertex:Im,skinnormal_vertex:Pm,specularmap_fragment:Lm,specularmap_pars_fragment:Dm,tonemapping_fragment:Nm,tonemapping_pars_fragment:Um,transmission_fragment:Fm,transmission_pars_fragment:Om,uv_pars_fragment:Bm,uv_pars_vertex:zm,uv_vertex:km,worldpos_vertex:Gm,background_vert:Vm,background_frag:Hm,backgroundCube_vert:Wm,backgroundCube_frag:Xm,cube_vert:qm,cube_frag:Ym,depth_vert:Zm,depth_frag:Jm,distance_vert:Km,distance_frag:$m,equirect_vert:jm,equirect_frag:Qm,linedashed_vert:tg,linedashed_frag:eg,meshbasic_vert:ng,meshbasic_frag:ig,meshlambert_vert:sg,meshlambert_frag:rg,meshmatcap_vert:og,meshmatcap_frag:ag,meshnormal_vert:lg,meshnormal_frag:cg,meshphong_vert:hg,meshphong_frag:ug,meshphysical_vert:fg,meshphysical_frag:dg,meshtoon_vert:pg,meshtoon_frag:mg,points_vert:gg,points_frag:xg,shadow_vert:_g,shadow_frag:vg,sprite_vert:yg,sprite_frag:Mg},kt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},On={basic:{uniforms:He([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:He([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:He([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:He([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:He([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:He([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:He([kt.points,kt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:He([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:He([kt.common,kt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:He([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:He([kt.sprite,kt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:He([kt.common,kt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:He([kt.lights,kt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};On.physical={uniforms:He([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var va={r:0,b:0,g:0},Sg=new se,Uu=new jt;Uu.set(-1,0,0,0,1,0,0,0,1);function bg(n,t,e,i,s,r){let o=new Vt(0),a=s===!0?0:1,c,l,h=null,f=0,d=null;function g(M){let T=M.isScene===!0?M.background:null;if(T&&T.isTexture){let _=M.backgroundBlurriness>0;T=t.get(T,_)}return T}function m(M){let T=!1,_=g(M);_===null?u(o,a):_&&_.isColor&&(u(_,1),T=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(M,T){let _=g(T);_&&_.isCubeTexture?(l===void 0&&(l=new ue(new hi(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:zi(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,b,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Sg.makeRotationFromEuler(T.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Uu),l.material.toneMapped=le.getTransfer(_.colorSpace)!==me,(h!==_||f!==_.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,d=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ue(new Li(2,2),new dn({name:"BackgroundMaterial",uniforms:zi(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=le.getTransfer(_.colorSpace)!==me,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,d=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function u(M,T){M.getRGB(va,ql(n)),e.buffers.color.setClear(va.r,va.g,va.b,T,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,T=1){o.set(M),a=T,u(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,u(o,a)},render:m,addToRenderList:v,dispose:p}}function wg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(I,L,O,P,N){let V=!1,k=f(I,P,O,L);r!==k&&(r=k,l(r.object)),V=g(I,P,O,N),V&&m(I,P,O,N),N!==null&&t.update(N,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,_(I,L,O,P),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return n.createVertexArray()}function l(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function f(I,L,O,P){let N=P.wireframe===!0,V=i[L.id];V===void 0&&(V={},i[L.id]=V);let k=I.isInstancedMesh===!0?I.id:0,it=V[k];it===void 0&&(it={},V[k]=it);let W=it[O.id];W===void 0&&(W={},it[O.id]=W);let Q=W[N];return Q===void 0&&(Q=d(c()),W[N]=Q),Q}function d(I){let L=[],O=[],P=[];for(let N=0;N<e;N++)L[N]=0,O[N]=0,P[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:P,object:I,attributes:{},index:null}}function g(I,L,O,P){let N=r.attributes,V=L.attributes,k=0,it=O.getAttributes();for(let W in it)if(it[W].location>=0){let J=N[W],St=V[W];if(St===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(St=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(St=I.instanceColor)),J===void 0||J.attribute!==St||St&&J.data!==St.data)return!0;k++}return r.attributesNum!==k||r.index!==P}function m(I,L,O,P){let N={},V=L.attributes,k=0,it=O.getAttributes();for(let W in it)if(it[W].location>=0){let J=V[W];J===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(J=I.instanceColor));let St={};St.attribute=J,J&&J.data&&(St.data=J.data),N[W]=St,k++}r.attributes=N,r.attributesNum=k,r.index=P}function v(){let I=r.newAttributes;for(let L=0,O=I.length;L<O;L++)I[L]=0}function u(I){p(I,0)}function p(I,L){let O=r.newAttributes,P=r.enabledAttributes,N=r.attributeDivisors;O[I]=1,P[I]===0&&(n.enableVertexAttribArray(I),P[I]=1),N[I]!==L&&(n.vertexAttribDivisor(I,L),N[I]=L)}function M(){let I=r.newAttributes,L=r.enabledAttributes;for(let O=0,P=L.length;O<P;O++)L[O]!==I[O]&&(n.disableVertexAttribArray(O),L[O]=0)}function T(I,L,O,P,N,V,k){k===!0?n.vertexAttribIPointer(I,L,O,N,V):n.vertexAttribPointer(I,L,O,P,N,V)}function _(I,L,O,P){v();let N=P.attributes,V=O.getAttributes(),k=L.defaultAttributeValues;for(let it in V){let W=V[it];if(W.location>=0){let Q=N[it];if(Q===void 0&&(it==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),it==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor)),Q!==void 0){let J=Q.normalized,St=Q.itemSize,Ct=t.get(Q);if(Ct===void 0)continue;let lt=Ct.buffer,yt=Ct.type,mt=Ct.bytesPerElement,K=yt===n.INT||yt===n.UNSIGNED_INT||Q.gpuType===Oo;if(Q.isInterleavedBufferAttribute){let q=Q.data,$=q.isInterleavedBuffer===!0?q.stride:q.itemSize,dt=Q.offset;if(q.isInstancedInterleavedBuffer||q.isInstancedBufferAttribute){for(let F=0;F<W.locationSize;F++)p(W.location+F,q.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let F=0;F<W.locationSize;F++)u(W.location+F);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let F=0;F<W.locationSize;F++)T(W.location+F,St/W.locationSize,yt,J,$*mt,(dt+St/W.locationSize*F)*mt,K)}else{if(Q.isInstancedBufferAttribute){for(let q=0;q<W.locationSize;q++)p(W.location+q,Q.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let q=0;q<W.locationSize;q++)u(W.location+q);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let q=0;q<W.locationSize;q++)T(W.location+q,St/W.locationSize,yt,J,St*mt,St/W.locationSize*q*mt,K)}}else if(k!==void 0){let J=k[it];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(W.location,J);break;case 3:n.vertexAttrib3fv(W.location,J);break;case 4:n.vertexAttrib4fv(W.location,J);break;default:n.vertexAttrib1fv(W.location,J)}}}}M()}function w(){D();for(let I in i){let L=i[I];for(let O in L){let P=L[O];for(let N in P){let V=P[N];for(let k in V)h(V[k].object),delete V[k];delete P[N]}}delete i[I]}}function b(I){if(i[I.id]===void 0)return;let L=i[I.id];for(let O in L){let P=L[O];for(let N in P){let V=P[N];for(let k in V)h(V[k].object),delete V[k];delete P[N]}}delete i[I.id]}function x(I){for(let L in i){let O=i[L];for(let P in O){let N=O[P];if(N[I.id]===void 0)continue;let V=N[I.id];for(let k in V)h(V[k].object),delete V[k];delete N[I.id]}}}function S(I){for(let L in i){let O=i[L],P=I.isInstancedMesh===!0?I.id:0,N=O[P];if(N!==void 0){for(let V in N){let k=N[V];for(let it in k)h(k[it].object),delete k[it];delete N[V]}delete O[P],Object.keys(O).length===0&&delete i[L]}}}function D(){C(),o=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:u,disableUnusedAttributes:M}}function Tg(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function o(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let d=0;for(let g=0;g<h;g++)d+=l[g];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ag(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==bn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===Sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==tn&&x!==Mn&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&($t("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),u=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:u,maxAttributes:p,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:_,maxSamples:w,samples:b}}function Eg(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Ke,a=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let g=f.length!==0||d||i!==0||s;return s=d,i=f.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,g){let m=f.clippingPlanes,v=f.clipIntersection,u=f.clipShadows,p=n.get(f);if(!s||m===null||m.length===0||r&&!u)r?h(null):l();else{let M=r?0:i,T=M*4,_=p.clippingState||null;c.value=_,_=h(m,d,T,g);for(let w=0;w!==T;++w)_[w]=e[w];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,g,m){let v=f!==null?f.length:0,u=null;if(v!==0){if(u=c.value,m!==!0||u===null){let p=g+v*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(u===null||u.length<p)&&(u=new Float32Array(p));for(let T=0,_=g;T!==v;++T,_+=4)o.copy(f[T]).applyMatrix4(M,a),o.normal.toArray(u,_),u[_+3]=o.constant}c.value=u,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,u}}var pr=class extends Ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ws(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hi(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:zi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Je,blending:Ui});r.uniforms.tEquirect.value=e;let o=new ue(s,r),a=e.minFilter;return e.minFilter===$n&&(e.minFilter=Ye),new ms(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},du=256,Cg=3,Rg=20,Fu=256,Ou=16,Ig=3,Pg=new G,Lg=new Vt,Ma=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ms(1,10,null),this._boxMesh=new ue(new hi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Pg}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,d=c.autoClearColor,g=c.autoClearDepth,m=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(Lg));let u=new ms(i,s,h);return u.position.copy(a),u.update(c,t),c.autoClear=f,c.autoClearColor=d,c.autoClearDepth=g,c.autoClearStencil=m,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(du,Hl(t))}_fromTexture(t,e){t.mapping===Oi||t.mapping===_s?this._setSize(t.image.length===0?du:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=pu(t,!1,!1),i=Math.log2(t)-Cg;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=pu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Oi||t.mapping===_s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Dg(),this._integrationMaterial=Ng());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ou);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Ig)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Fu*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ug());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function pu(n,t,e){return new pr(n,{minFilter:$n,generateMipmaps:t,type:Sn,colorSpace:Ci,depthBuffer:e})}function mr(n,t,e){return new dn({name:n,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:Je,blending:Ui,depthTest:!1,depthWrite:!1})}function Dg(){return mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Fu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ng(){return mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ou}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ug(){return mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function mu(){return mr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function gu(){return mr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Fg(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,g=!1){return d==null?null:g?o(d):r(d)}function r(d){if(d&&d.isTexture){let g=d.mapping;if(g===No||g===Uo)if(t.has(d)){let m=t.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let v=new pr(m.height);return v.fromEquirectangularTexture(n,d),t.set(d,v),d.addEventListener("dispose",l),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,m=g===No||g===Uo,v=g===Oi||g===_s;if(m||v){let u=e.get(d),p=u!==void 0?u.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new Ma(n)),u=m?i.fromEquirectangular(d,u):i.fromCubemap(d,u),u.texture.pmremVersion=d.pmremVersion,e.set(d,u),u.texture;if(u!==void 0)return u.texture;{let M=d.image;return m&&M&&M.height>0||v&&M&&c(M)?(i===null&&(i=new Ma(n)),u=m?i.fromEquirectangular(d):i.fromCubemap(d),u.texture.pmremVersion=d.pmremVersion,e.set(d,u),d.addEventListener("dispose",h),u.texture):null}}}return d}function a(d,g){return g===No?d.mapping=Oi:g===Uo&&(d.mapping=_s),d}function c(d){let g=0,m=6;for(let v=0;v<m;v++)d[v]!==void 0&&g++;return g===m}function l(d){let g=d.target;g.removeEventListener("dispose",l);let m=t.get(g);m!==void 0&&(t.delete(g),m.dispose())}function h(d){let g=d.target;g.removeEventListener("dispose",h);let m=e.get(g);m!==void 0&&(e.delete(g),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Og(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Us("WebGLRenderer: "+i+" extension not supported."),s}}}function Bg(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let u in m.attributes)t.remove(m.attributes[u]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(m){let v=m.attributes;for(let u in v)t.update(v[u],n.ARRAY_BUFFER)}function f(m){let v=m.index,u=m.attributes.position,p=0;if(u===void 0)return;let M=v!==null?v.array.length:u.array.length/3-1,T=u.count>=65535?Hs:Vs,_=new T(Math.ceil(M/3)*6,1),w=_.array;if(v!==null){let x=v.array;p=v.version;for(let S=0,D=0;S<M;S+=3){let C=x[S+0],I=x[S+1],L=x[S+2];w[D++]=C,w[D++]=I,w[D++]=I,w[D++]=L,w[D++]=L,w[D++]=C}}else{p=u.version;for(let x=0,S=0;x<M;x+=3){let D=x+0,C=x+1,I=x+2;w[S++]=D,w[S++]=C,w[S++]=C,w[S++]=I,w[S++]=I,w[S++]=D}}_.version=p;let b=r.get(m);b&&t.remove(b),r.set(m,_)}function d(m){let v=r.get(m);if(v){let u=m.index;u!==null&&v.version<u.version&&f(m)}else f(m);return r.get(m)}function g(){for(let m in s){let v=s[m].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:d,dispose:g}}function zg(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let v=0;for(let u=0;u<g;u++)v+=d[u];e.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function kg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Qt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Gg(n,t,e){let i=new WeakMap,s=new fe;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==f){let D=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let g=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],T=0;g===!0&&(T=1),m===!0&&(T=2),v===!0&&(T=3);let _=a.attributes.position.count*T,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*w*4*f),x=new Gs(b,_,w,f);x.type=Mn,x.needsUpdate=!0;let S=T*4;for(let C=0;C<f;C++){let I=u[C],L=p[C],O=M[C],P=_*w*4*C;for(let N=0;N<I.count;N++){let V=N*S;g===!0&&(s.fromBufferAttribute(I,N),b[P+V+0]=s.x,b[P+V+1]=s.y,b[P+V+2]=s.z,b[P+V+3]=0),m===!0&&(s.fromBufferAttribute(L,N),b[P+V+4]=s.x,b[P+V+5]=s.y,b[P+V+6]=s.z,b[P+V+7]=0),v===!0&&(s.fromBufferAttribute(O,N),b[P+V+8]=s.x,b[P+V+9]=s.y,b[P+V+10]=s.z,b[P+V+11]=O.itemSize===4?s.w:1)}}d={count:f,texture:x,size:new Jt(_,w)},i.set(a,d),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let v=0;v<l.length;v++)g+=l[v];let m=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Vg(n,t,e,i,s){let r=new WeakMap;function o(l){let h=s.render.frame,f=l.geometry,d=t.get(l,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let g=l.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return d}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Hg={[Sl]:"LINEAR_TONE_MAPPING",[bl]:"REINHARD_TONE_MAPPING",[wl]:"CINEON_TONE_MAPPING",[Tl]:"ACES_FILMIC_TONE_MAPPING",[El]:"AGX_TONE_MAPPING",[Cl]:"NEUTRAL_TONE_MAPPING",[Al]:"CUSTOM_TONE_MAPPING"};function Wg(n,t,e,i,s,r){let o=new Ze(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new ge;h.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ie([0,2,0,0,2,0],2));let f=new vo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new ue(h,f),g=new Kn(-1,1,1,-1,0,1),m=null,v=null,u=!1,p,M=null,T=[],_=!1;this.setSize=function(w,b){o.setSize(w,b),a!==null&&a.setSize(w,b),c!==null&&c.setSize(w,b);for(let x=0;x<T.length;x++){let S=T[x];S.setSize&&S.setSize(w,b)}},this.setEffects=function(w){T=w,_=T.length>0&&T[0].isRenderPass===!0;let b=o.width,x=o.height;T.length>0&&a===null&&(a=new Ze(b,x,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),c=new Ze(b,x,{type:Sn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&T.some(D=>D.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&l===null&&(l=new Jn(b,x),r===!0&&(l.format=jn,l.type=Bi)),o.dispose(),o.depthTexture=S?l:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let D=0;D<T.length;D++){let C=T[D];C.setSize&&C.setSize(b,x),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(w,b){if(u||w.toneMapping===Un&&T.length===0)return!1;if(M=b,b!==null){let x=b.width,S=b.height;(o.width!==x||o.height!==S)&&this.setSize(x,S)}return _===!1&&w.setRenderTarget(o),p=w.toneMapping,w.toneMapping=Un,!0},this.hasRenderPass=function(){return _},this.end=function(w,b){w.toneMapping=p,u=!0;let x=o,S=a;for(let D=0;D<T.length;D++){let C=T[D];C.enabled!==!1&&(C.render(w,S,x,b),C.needsSwap!==!1&&(x=S,S=S===a?c:a))}if(m!==w.outputColorSpace||v!==w.toneMapping){m=w.outputColorSpace,v=w.toneMapping,f.defines={},le.getTransfer(m)===me&&(f.defines.SRGB_TRANSFER="");let D=Hg[v];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(M),w.render(d,g),M=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Bu=new je,zu=new Jn(1,1),ku=new Xs(1),Gu=new Gs,Vu=new po,Hu=new Ws,xu=[],_u=[],vu=new Float32Array(16),yu=new Float32Array(9),Mu=new Float32Array(4);function bs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=xu[s];if(r===void 0&&(r=new Float32Array(s),xu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Re(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ie(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Sa(n,t){let e=_u[t];e===void 0&&(e=new Int32Array(t),_u[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Xg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function qg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;n.uniform2fv(this.addr,t),Ie(e,t)}}function Yg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;n.uniform3fv(this.addr,t),Ie(e,t)}}function Zg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;n.uniform4fv(this.addr,t),Ie(e,t)}}function Jg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Re(e,i))return;Mu.set(i),n.uniformMatrix2fv(this.addr,!1,Mu),Ie(e,i)}}function Kg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Re(e,i))return;yu.set(i),n.uniformMatrix3fv(this.addr,!1,yu),Ie(e,i)}}function $g(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Re(e,i))return;vu.set(i),n.uniformMatrix4fv(this.addr,!1,vu),Ie(e,i)}}function jg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Qg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;n.uniform2iv(this.addr,t),Ie(e,t)}}function t0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;n.uniform3iv(this.addr,t),Ie(e,t)}}function e0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;n.uniform4iv(this.addr,t),Ie(e,t)}}function n0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function i0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;n.uniform2uiv(this.addr,t),Ie(e,t)}}function s0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;n.uniform3uiv(this.addr,t),Ie(e,t)}}function r0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;n.uniform4uiv(this.addr,t),Ie(e,t)}}function ba(n){return n.version===0&&(n.compareFunction=zl,n.needsUpdate=!0),n}function o0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ba(zu):r=Bu,e.setTexture2D(t||r,s)}function a0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Vu,s)}function l0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ba(ku):r=Hu,e.setTextureCube(t||r,s)}function c0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Gu,s)}function h0(n){switch(n){case 5126:return Xg;case 35664:return qg;case 35665:return Yg;case 35666:return Zg;case 35674:return Jg;case 35675:return Kg;case 35676:return $g;case 5124:case 35670:return jg;case 35667:case 35671:return Qg;case 35668:case 35672:return t0;case 35669:case 35673:return e0;case 5125:return n0;case 36294:return i0;case 36295:return s0;case 36296:return r0;case 35678:case 36198:case 36298:case 36306:case 35682:return o0;case 35679:case 36299:case 36307:return a0;case 35680:case 36300:case 36308:case 36293:return l0;case 36289:case 36303:case 36311:case 36292:return c0}}function u0(n,t){n.uniform1fv(this.addr,t)}function f0(n,t){let e=bs(t,this.size,2);n.uniform2fv(this.addr,e)}function d0(n,t){let e=bs(t,this.size,3);n.uniform3fv(this.addr,e)}function p0(n,t){let e=bs(t,this.size,4);n.uniform4fv(this.addr,e)}function m0(n,t){let e=bs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function g0(n,t){let e=bs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function x0(n,t){let e=bs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function _0(n,t){n.uniform1iv(this.addr,t)}function v0(n,t){n.uniform2iv(this.addr,t)}function y0(n,t){n.uniform3iv(this.addr,t)}function M0(n,t){n.uniform4iv(this.addr,t)}function S0(n,t){n.uniform1uiv(this.addr,t)}function b0(n,t){n.uniform2uiv(this.addr,t)}function w0(n,t){n.uniform3uiv(this.addr,t)}function T0(n,t){n.uniform4uiv(this.addr,t)}function A0(n,t,e){let i=this.cache,s=t.length,r=Sa(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=ba(zu):o=Bu;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function E0(n,t,e){let i=this.cache,s=t.length,r=Sa(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Vu,r[o])}function C0(n,t,e){let i=this.cache,s=t.length,r=Sa(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=ba(ku):o=Hu;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function R0(n,t,e){let i=this.cache,s=t.length,r=Sa(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Gu,r[o])}function I0(n){switch(n){case 5126:return u0;case 35664:return f0;case 35665:return d0;case 35666:return p0;case 35674:return m0;case 35675:return g0;case 35676:return x0;case 5124:case 35670:return _0;case 35667:case 35671:return v0;case 35668:case 35672:return y0;case 35669:case 35673:return M0;case 5125:return S0;case 36294:return b0;case 36295:return w0;case 36296:return T0;case 35678:case 36198:case 36298:case 36306:case 35682:return A0;case 35679:case 36299:case 36307:return E0;case 35680:case 36300:case 36308:case 36293:return C0;case 36289:case 36303:case 36311:case 36292:return R0}}var jl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=h0(e.type)}},Ql=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=I0(e.type)}},tc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Kl=/(\w+)(\])?(\[|\.)?/g;function Su(n,t){n.seq.push(t),n.map[t.id]=t}function P0(n,t,e){let i=n.name,s=i.length;for(Kl.lastIndex=0;;){let r=Kl.exec(i),o=Kl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Su(e,l===void 0?new jl(a,n,t):new Ql(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new tc(a),Su(e,f)),e=f}}}var Ms=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);P0(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function bu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var L0=37297,D0=0;function N0(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var wu=new jt;function U0(n){le._getMatrix(wu,le.workingColorSpace,n);let t=`mat3( ${wu.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(n)){case zs:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Tu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+N0(n.getShaderSource(t),a)}else return r}function F0(n,t){let e=U0(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var O0={[Sl]:"Linear",[bl]:"Reinhard",[wl]:"Cineon",[Tl]:"ACESFilmic",[El]:"AgX",[Cl]:"Neutral",[Al]:"Custom"};function B0(n,t){let e=O0[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ya=new G;function z0(){le.getLuminanceCoefficients(ya);let n=ya.x.toFixed(4),t=ya.y.toFixed(4),e=ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dr).join(`
`)}function G0(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function V0(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function dr(n){return n!==""}function Au(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Eu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var H0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ec(n){return n.replace(H0,W0)}function W0(n,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ec(e)}var X0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cu(n){return n.replace(X0,q0)}function q0(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ru(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Y0={[nr]:"SHADOWMAP_TYPE_PCF",[gs]:"SHADOWMAP_TYPE_VSM"};function Z0(n){return Y0[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var J0={[_s]:"ENVMAP_MODE_REFRACTION"};function K0(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":J0[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $0={[ir]:"ENVMAP_BLENDING_MULTIPLY",[Gh]:"ENVMAP_BLENDING_MIX",[Vh]:"ENVMAP_BLENDING_ADD"};function j0(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":$0[n.combine]||"ENVMAP_BLENDING_NONE"}function Q0(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Z0(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=K0(e),f=j0(e),d=k0(e),g=G0(r),m=s.createProgram(),v,u,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(dr).join(`
`),v.length>0&&(v+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(dr).join(`
`),u.length>0&&(u+=`
`)):(v=[Ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dr).join(`
`),u=[Ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Un?"#define TONE_MAPPING":"",e.toneMapping!==Un?ne.tonemapping_pars_fragment:"",e.toneMapping!==Un?B0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,F0("linearToOutputTexel",e.outputColorSpace),z0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(dr).join(`
`)),o=ec(o),o=Au(o,e),o=Eu(o,e),a=ec(a),a=Au(a,e),a=Eu(a,e),o=Cu(o),a=Cu(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,u=["#define varying in",e.glslVersion===kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let M=p+v+o,T=p+u+a,_=bu(s,s.VERTEX_SHADER,M),w=bu(s,s.FRAGMENT_SHADER,T);s.attachShader(m,_),s.attachShader(m,w),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(C){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(_)||"",O=s.getShaderInfoLog(w)||"",P=I.trim(),N=L.trim(),V=O.trim(),k=!0,it=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,_,w);else{let W=Tu(s,_,"vertex"),Q=Tu(s,w,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+W+`
`+Q)}else P!==""?$t("WebGLProgram: Program Info Log:",P):(N===""||V==="")&&(it=!1);it&&(C.diagnostics={runnable:k,programLog:P,vertexShader:{log:N,prefix:v},fragmentShader:{log:V,prefix:u}})}s.deleteShader(_),s.deleteShader(w),x=new Ms(s,m),S=V0(s,m)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,L0)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=D0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=w,this}var tx=0,nc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ic(t),e.set(t,i)),i}},ic=class{constructor(t){this.id=tx++,this.code=t,this.usedTimes=0}};function ex(n){return n===_i||n===cr||n===hr}function nx(n,t,e,i,s,r){let o=new hs,a=new nc,c=new Set,l=[],h=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,S,D,C,I,L){let O=C.fog,P=I.geometry,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=t.get(x.envMap||N,V),it=d[x.type],W=i.precision;x.precision!==null&&(W=i.getMaxPrecision(x.precision),W!==x.precision&&$t("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let Q=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,J=Q!==void 0?Q.length:0,St=0;P.morphAttributes.position!==void 0&&(St=1),P.morphAttributes.normal!==void 0&&(St=2),P.morphAttributes.color!==void 0&&(St=3);let Ct,lt,yt,mt;if(it){let Ot=On[it];Ct=Ot.vertexShader,lt=Ot.fragmentShader}else{Ct=x.vertexShader,lt=x.fragmentShader;let Ot=a.getVertexShaderStage(x),re=a.getFragmentShaderStage(x);a.update(x,Ot,re),yt=Ot.id,mt=re.id}let K=n.getRenderTarget(),q=n.state.buffers.depth.getReversed(),$=I.isInstancedMesh===!0,dt=I.isBatchedMesh===!0,F=!!x.map,X=!!x.matcap,Y=!!k,st=Y&&k.isPMREMTexture===!0,pt=!!x.aoMap,bt=!!x.lightMap,Mt=!!x.bumpMap&&x.wireframe===!1,B=!!x.normalMap,Z=!!x.displacementMap,rt=!!x.emissiveMap,tt=!!x.metalnessMap,j=!!x.roughnessMap,et=x.anisotropy>0,R=x.clearcoat>0,_t=x.diffuseRoughness>0,Tt=x.dispersion>0,Rt=x.retroreflectivity>0,at=x.iridescence>0,Pt=x.sheen>0,wt=x.transmission>0,Ut=et&&!!x.anisotropyMap,A=R&&!!x.clearcoatMap,y=R&&!!x.clearcoatNormalMap,z=R&&!!x.clearcoatRoughnessMap,ht=_t&&!!x.diffuseRoughnessMap,ct=at&&!!x.iridescenceMap,At=at&&!!x.iridescenceThicknessMap,It=Pt&&!!x.sheenColorMap,ft=Pt&&!!x.sheenRoughnessMap,gt=!!x.specularMap,Lt=!!x.specularColorMap,U=!!x.specularIntensityMap,vt=wt&&!!x.transmissionMap,xt=wt&&!!x.thicknessMap,Ft=!!x.gradientMap,Dt=!!x.alphaMap,Nt=x.alphaTest>0,Yt=!!x.alphaHash,te=!!x.extensions,Et=Un;x.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Et=n.toneMapping);let Ht=st?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Kt={shaderID:it,shaderType:x.type,shaderName:x.name,vertexShader:Ct,fragmentShader:lt,defines:x.defines,customVertexShaderID:yt,customFragmentShaderID:mt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:dt,batchingColor:dt&&I._colorsTexture!==null,instancing:$,instancingColor:$&&I.instanceColor!==null,instancingMorph:$&&I.morphTexture!==null,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:F,matcap:X,envMap:Y,envMapMode:Y&&k.mapping,envMapPMREM:st,envMapMaxLod:st?Ht.length-1:null,envMapSize:st?Ht[0].width:null,aoMap:pt,lightMap:bt,bumpMap:Mt,normalMap:B,displacementMap:Z,emissiveMap:rt,normalMapObjectSpace:B&&x.normalMapType===Xh,normalMapTangentSpace:B&&x.normalMapType===ur,packedNormalMap:B&&x.normalMapType===ur&&ex(x.normalMap.format),metalnessMap:tt,roughnessMap:j,anisotropy:et,anisotropyMap:Ut,clearcoat:R,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:z,diffuseRoughness:_t,diffuseRoughnessMap:ht,dispersion:Tt,retroreflection:Rt,iridescence:at,iridescenceMap:ct,iridescenceThicknessMap:At,sheen:Pt,sheenColorMap:It,sheenRoughnessMap:ft,specularMap:gt,specularColorMap:Lt,specularIntensityMap:U,transmission:wt,transmissionMap:vt,thicknessMap:xt,gradientMap:Ft,opaque:x.transparent===!1&&x.blending===xs&&x.alphaToCoverage===!1,alphaMap:Dt,alphaTest:Nt,alphaHash:Yt,combine:x.combine,mapUv:F&&g(x.map.channel),aoMapUv:pt&&g(x.aoMap.channel),lightMapUv:bt&&g(x.lightMap.channel),bumpMapUv:Mt&&g(x.bumpMap.channel),normalMapUv:B&&g(x.normalMap.channel),displacementMapUv:Z&&g(x.displacementMap.channel),emissiveMapUv:rt&&g(x.emissiveMap.channel),metalnessMapUv:tt&&g(x.metalnessMap.channel),roughnessMapUv:j&&g(x.roughnessMap.channel),anisotropyMapUv:Ut&&g(x.anisotropyMap.channel),clearcoatMapUv:A&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&g(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&g(x.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:At&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:It&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:ft&&g(x.sheenRoughnessMap.channel),specularMapUv:gt&&g(x.specularMap.channel),specularColorMapUv:Lt&&g(x.specularColorMap.channel),specularIntensityMapUv:U&&g(x.specularIntensityMap.channel),transmissionMapUv:vt&&g(x.transmissionMap.channel),thicknessMapUv:xt&&g(x.thicknessMap.channel),alphaMapUv:Dt&&g(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(B||et),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(F||Dt),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&B===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:q,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:St,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:L.filter(Ot=>Ot.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Et,decodeVideoTexture:F&&x.map.isVideoTexture===!0&&le.getTransfer(x.map.colorSpace)===me,decodeVideoTextureEmissive:rt&&x.emissiveMap.isVideoTexture===!0&&le.getTransfer(x.emissiveMap.colorSpace)===me,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Te,flipSided:x.side===Je,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:te&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&x.extensions.multiDraw===!0||dt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Kt.vertexUv1s=c.has(1),Kt.vertexUv2s=c.has(2),Kt.vertexUv3s=c.has(3),c.clear(),Kt}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)S.push(D),S.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(u(S,x),p(S,x),S.push(n.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function u(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function p(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function M(x){let S=d[x.type],D;if(S){let C=On[S];D=hu.clone(C.uniforms)}else D=x.uniforms;return D}function T(x,S){let D=h.get(S);return D!==void 0?++D.usedTimes:(D=new Q0(n,S,x,s),l.push(D),h.set(S,D)),D}function _(x){if(--x.usedTimes===0){let S=l.indexOf(x);l[S]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function b(){a.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:M,acquireProgram:T,releaseProgram:_,releaseShaderCache:w,programs:l,dispose:b}}function ix(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function sx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Iu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Pu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function a(d,g,m,v,u,p){let M=n[t];return M===void 0?(M={id:d.id,object:d,geometry:g,material:m,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:u,group:p},n[t]=M):(M.id=d.id,M.object=d,M.geometry=g,M.material=m,M.materialVariant=o(d),M.groupOrder=v,M.renderOrder=d.renderOrder,M.z=u,M.group=p),t++,M}function c(d,g,m,v,u,p,M){M.reversedDepth===!0&&(u=-u);let T=a(d,g,m,v,u,p);m.transmission>0?i.push(T):m.transparent===!0?s.push(T):e.push(T)}function l(d,g,m,v,u,p){let M=a(d,g,m,v,u,p);m.transmission>0?i.unshift(M):m.transparent===!0?s.unshift(M):e.unshift(M)}function h(d,g){e.length>1&&e.sort(d||sx),i.length>1&&i.sort(g||Iu),s.length>1&&s.sort(g||Iu)}function f(){for(let d=t,g=n.length;d<g;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function rx(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Pu,n.set(i,[o])):s>=r.length?(o=new Pu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function ox(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Vt};break;case"SpotLight":e={position:new G,direction:new G,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new G,halfWidth:new G,halfHeight:new G};break}return n[t.id]=e,e}}}function ax(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var lx=0;function cx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function hx(n){let t=new ox,e=ax(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new G);let s=new G,r=new se,o=new se;function a(l){let h=0,f=0,d=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let g=0,m=0,v=0,u=0,p=0,M=0,T=0,_=0,w=0,b=0,x=0,S=0,D=0,C=0;l.sort(cx);for(let L=0,O=l.length;L<O;L++){let P=l[L],N=P.color,V=P.intensity,k=P.distance,it=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===_i?it=P.shadow.map.texture:it=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=N.r*V,f+=N.g*V,d+=N.b*V;else if(P.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(P.sh.coefficients[W],V);C++}else if(P.isSunLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Q=P.shadow,J=e.get(P);J.shadowIntensity=Q.intensity,J.shadowBias=Q.bias,J.shadowNormalBias=Q.normalBias,J.shadowRadius=Q.radius,J.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[m]=J,i.sunShadowMap[m]=it;let St=Q.getViewportCount();for(let Ct=0;Ct<St;Ct++)i.sunShadowMatrix[v+Ct]=Q.getMatrix(Ct),i.sunShadowCascade[v+Ct]=Q._cascadeData[Ct];v+=St,m++}i.sun[g]=W,g++}else if(P.isDirectionalLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Q=P.shadow,J=e.get(P);J.shadowIntensity=Q.intensity,J.shadowBias=Q.bias,J.shadowNormalBias=Q.normalBias,J.shadowRadius=Q.radius,J.shadowMapSize=Q.mapSize,i.directionalShadow[u]=J,i.directionalShadowMap[u]=it,i.directionalShadowMatrix[u]=P.shadow.matrix,w++}i.directional[u]=W,u++}else if(P.isSpotLight){let W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(N).multiplyScalar(V),W.distance=k,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,i.spot[M]=W;let Q=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,Q.updateMatrices(P),P.castShadow&&D++),i.spotLightMatrix[M]=Q.matrix,P.castShadow){let J=e.get(P);J.shadowIntensity=Q.intensity,J.shadowBias=Q.bias,J.shadowNormalBias=Q.normalBias,J.shadowRadius=Q.radius,J.shadowMapSize=Q.mapSize,i.spotShadow[M]=J,i.spotShadowMap[M]=it,x++}M++}else if(P.isRectAreaLight){let W=t.get(P);W.color.copy(N).multiplyScalar(V),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),i.rectArea[T]=W,T++}else if(P.isPointLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let Q=P.shadow,J=e.get(P);J.shadowIntensity=Q.intensity,J.shadowBias=Q.bias,J.shadowNormalBias=Q.normalBias,J.shadowRadius=Q.radius,J.shadowMapSize=Q.mapSize,J.shadowCameraNear=Q.camera.near,J.shadowCameraFar=Q.camera.far,i.pointShadow[p]=J,i.pointShadowMap[p]=it,i.pointShadowMatrix[p]=P.shadow.matrix,b++}i.point[p]=W,p++}else if(P.isHemisphereLight){let W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(V),W.groundColor.copy(P.groundColor).multiplyScalar(V),i.hemi[_]=W,_++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=kt.LTC_FLOAT_1,i.rectAreaLTC2=kt.LTC_FLOAT_2):(i.rectAreaLTC1=kt.LTC_HALF_1,i.rectAreaLTC2=kt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let I=i.hash;(I.sunLength!==g||I.directionalLength!==u||I.pointLength!==p||I.spotLength!==M||I.rectAreaLength!==T||I.hemiLength!==_||I.numSunShadows!==m||I.numDirectionalShadows!==w||I.numPointShadows!==b||I.numSpotShadows!==x||I.numSpotMaps!==S||I.numLightProbes!==C)&&(i.sun.length=g,i.directional.length=u,i.spot.length=M,i.rectArea.length=T,i.point.length=p,i.hemi.length=_,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-D,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=C,I.sunLength=g,I.directionalLength=u,I.pointLength=p,I.spotLength=M,I.rectAreaLength=T,I.hemiLength=_,I.numSunShadows=m,I.numDirectionalShadows=w,I.numPointShadows=b,I.numSpotShadows=x,I.numSpotMaps=S,I.numLightProbes=C,i.version=lx++)}function c(l,h){let f=0,d=0,g=0,m=0,v=0,u=0,p=h.matrixWorldInverse;for(let M=0,T=l.length;M<T;M++){let _=l[M];if(_.isSunLight){let w=i.sun[f];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(p),f++}else if(_.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),d++}else if(_.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),m++}else if(_.isRectAreaLight){let w=i.rectArea[v];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),o.identity(),r.copy(_.matrixWorld),r.premultiply(p),o.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){let w=i.point[g];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),g++}else if(_.isHemisphereLight){let w=i.hemi[u];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(p),u++}}}return{setup:a,setupView:c,state:i}}function Lu(n){let t=new hx(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){i.push(f)}function c(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function ux(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Lu(n),t.set(s,[a])):r>=o.length?(a=new Lu(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var fx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,px=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],mx=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Du=new se,fr=new G,$l=new G;function gx(n,t,e){let i=new Pn,s=new Jt,r=new Jt,o=new fe,a=new yo,c=new Mo,l={},h=e.maxTextureSize,f={[xi]:Je,[Je]:xi,[Te]:Te},d=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:fx,fragmentShader:dx}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let m=new ge;m.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ue(m,d),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nr;let p=this.type;this.render=function(b,x,S){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||b.length===0)return;this.type===Sh&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=nr);let D=n.getRenderTarget(),C=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Ui),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let O=p!==this.type;O&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(N=>N.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,N=b.length;P<N;P++){let V=b[P],k=V.shadow;if(k===void 0){$t("WebGLShadowMap:",V,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let it=k.getFrameExtents();s.multiply(it),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,k.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||O===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===gs){if(V.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Ze(s.x,s.y,{format:_i,type:Sn,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),k.map.texture.name=V.name+".shadowMap",k.map.depthTexture=new Jn(s.x,s.y,Mn),k.map.depthTexture.name=V.name+".shadowMapDepth",k.map.depthTexture.format=Zn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=De,k.map.depthTexture.magFilter=De}else V.isPointLight?(k.map=new pr(s.x),k.map.depthTexture=new Xs(s.x,yn)):(k.map=new Ze(s.x,s.y),k.map.depthTexture=new Jn(s.x,s.y,yn)),k.map.depthTexture.name=V.name+".shadowMap",k.map.depthTexture.format=Zn,this.type===nr?(k.map.depthTexture.compareFunction=W?Bl:Ol,k.map.depthTexture.minFilter=Ye,k.map.depthTexture.magFilter=Ye):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=De,k.map.depthTexture.magFilter=De);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let Q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();V.isPointLight!==!0&&k.updateMatrices(V,S);let J=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let St=0;St<Q;St++){let Ct=k.getCamera(St);if(V.isPointLight){let lt=k.camera,yt=k.matrix,mt=V.distance||lt.far;mt!==lt.far&&(lt.far=mt,lt.updateProjectionMatrix()),fr.setFromMatrixPosition(V.matrixWorld),lt.position.copy(fr),$l.copy(lt.position),$l.add(px[St]),lt.up.copy(mx[St]),lt.lookAt($l),lt.updateMatrixWorld(),yt.makeTranslation(-fr.x,-fr.y,-fr.z),Du.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Du,lt.coordinateSystem,lt.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,St),n.clear();else{St===0&&(n.setRenderTarget(k.map),n.clear());let lt=k.getViewport(St);o.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),L.viewport(o)}i=k.getFrustum(St),_(x,S,Ct,V,J,this.type)}k.isPointLightShadow!==!0&&this.type===gs&&M(k,S),k.needsUpdate=!1}p=this.type,u.needsUpdate=!1,n.setRenderTarget(D,C,I)};function M(b,x){let S=t.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,g.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ze(s.x,s.y,{format:_i,type:Sn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(x,null,S,d,v,null),g.uniforms.shadow_pass.value=b.mapPass.texture,g.uniforms.resolution.value.set(b.map.width,b.map.height),g.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(x,null,S,g,v,null)}function T(b,x,S,D){let C=null,I=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)C=I;else if(C=S.isPointLight===!0?c:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=C.uuid,O=x.uuid,P=l[L];P===void 0&&(P={},l[L]=P);let N=P[O];N===void 0&&(N=C.clone(),P[O]=N,x.addEventListener("dispose",w)),C=N}if(C.visible=x.visible,C.wireframe=x.wireframe,D===gs?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:f[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let L=n.properties.get(C);L.light=S}return C}function _(b,x,S,D,C,I){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===gs)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let P=t.update(b),N=b.material;if(Array.isArray(N)){let V=P.groups;for(let k=0,it=V.length;k<it;k++){let W=V[k],Q=N[W.materialIndex];if(Q&&Q.visible){let J=T(b,Q,D,I);b.onBeforeShadow(n,b,x,S,P,J,W),n.renderBufferDirect(S,null,P,J,b,W),b.onAfterShadow(n,b,x,S,P,J,W)}}}else if(N.visible){let V=T(b,N,D,I);b.onBeforeShadow(n,b,x,S,P,V,null),n.renderBufferDirect(S,null,P,V,b,null),b.onAfterShadow(n,b,x,S,P,V,null)}}let O=b.children;for(let P=0,N=O.length;P<N;P++)_(O[P],x,S,D,C,I)}function w(b){b.target.removeEventListener("dispose",w);for(let S in l){let D=l[S],C=b.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function xx(n,t){function e(){let U=!1,vt=new fe,xt=null,Ft=new fe(0,0,0,0);return{setMask:function(Dt){xt!==Dt&&!U&&(n.colorMask(Dt,Dt,Dt,Dt),xt=Dt)},setLocked:function(Dt){U=Dt},setClear:function(Dt,Nt,Yt,te,Et){Et===!0&&(Dt*=te,Nt*=te,Yt*=te),vt.set(Dt,Nt,Yt,te),Ft.equals(vt)===!1&&(n.clearColor(Dt,Nt,Yt,te),Ft.copy(vt))},reset:function(){U=!1,xt=null,Ft.set(-1,0,0,0)}}}function i(){let U=!1,vt=!1,xt=null,Ft=null,Dt=null;return{setReversed:function(Nt){if(vt!==Nt){let Yt=t.get("EXT_clip_control");Nt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),vt=Nt;let te=Dt;Dt=null,this.setClear(te)}},getReversed:function(){return vt},setTest:function(Nt){Nt?q(n.DEPTH_TEST):$(n.DEPTH_TEST)},setMask:function(Nt){xt!==Nt&&!U&&(n.depthMask(Nt),xt=Nt)},setFunc:function(Nt){if(vt&&(Nt=nu[Nt]),Ft!==Nt){switch(Nt){case no:n.depthFunc(n.NEVER);break;case io:n.depthFunc(n.ALWAYS);break;case so:n.depthFunc(n.LESS);break;case rs:n.depthFunc(n.LEQUAL);break;case ro:n.depthFunc(n.EQUAL);break;case oo:n.depthFunc(n.GEQUAL);break;case ci:n.depthFunc(n.GREATER);break;case ao:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ft=Nt}},setLocked:function(Nt){U=Nt},setClear:function(Nt){Dt!==Nt&&(Dt=Nt,vt&&(Nt=1-Nt),n.clearDepth(Nt))},reset:function(){U=!1,xt=null,Ft=null,Dt=null,vt=!1}}}function s(){let U=!1,vt=null,xt=null,Ft=null,Dt=null,Nt=null,Yt=null,te=null,Et=null;return{setTest:function(Ht){U||(Ht?q(n.STENCIL_TEST):$(n.STENCIL_TEST))},setMask:function(Ht){vt!==Ht&&!U&&(n.stencilMask(Ht),vt=Ht)},setFunc:function(Ht,Kt,Ot){(xt!==Ht||Ft!==Kt||Dt!==Ot)&&(n.stencilFunc(Ht,Kt,Ot),xt=Ht,Ft=Kt,Dt=Ot)},setOp:function(Ht,Kt,Ot){(Nt!==Ht||Yt!==Kt||te!==Ot)&&(n.stencilOp(Ht,Kt,Ot),Nt=Ht,Yt=Kt,te=Ot)},setLocked:function(Ht){U=Ht},setClear:function(Ht){Et!==Ht&&(n.clearStencil(Ht),Et=Ht)},reset:function(){U=!1,vt=null,xt=null,Ft=null,Dt=null,Nt=null,Yt=null,te=null,Et=null}}}let r=new e,o=new i,a=new s,c={},l=new WeakMap,h={},f={},d={},g=new WeakMap,m=[],v=null,u=!1,p=null,M=null,T=null,_=null,w=null,b=null,x=null,S=new Vt(0,0,0),D=0,C=!1,I=null,L=null,O=null,P=null,N=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,it=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=it>=1):W.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=it>=2);let Q=null,J={},St=n.getParameter(n.SCISSOR_BOX),Ct=n.getParameter(n.VIEWPORT),lt=new fe().fromArray(St),yt=new fe().fromArray(Ct);function mt(U,vt,xt,Ft){let Dt=new Uint8Array(4),Nt=n.createTexture();n.bindTexture(U,Nt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Yt=0;Yt<xt;Yt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(vt,0,n.RGBA,1,1,Ft,0,n.RGBA,n.UNSIGNED_BYTE,Dt):n.texImage2D(vt+Yt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Dt);return Nt}let K={};K[n.TEXTURE_2D]=mt(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(n.DEPTH_TEST),o.setFunc(rs),Mt(!1),B(gl),q(n.CULL_FACE),pt(Ui);function q(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function $(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function dt(U,vt){return d[U]!==vt?(n.bindFramebuffer(U,vt),d[U]=vt,U===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=vt),U===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=vt),!0):!1}function F(U,vt){let xt=m,Ft=!1;if(U){xt=g.get(vt),xt===void 0&&(xt=[],g.set(vt,xt));let Dt=U.textures;if(xt.length!==Dt.length||xt[0]!==n.COLOR_ATTACHMENT0){for(let Nt=0,Yt=Dt.length;Nt<Yt;Nt++)xt[Nt]=n.COLOR_ATTACHMENT0+Nt;xt.length=Dt.length,Ft=!0}}else xt[0]!==n.BACK&&(xt[0]=n.BACK,Ft=!0);Ft&&n.drawBuffers(xt)}function X(U){return v!==U?(n.useProgram(U),v=U,!0):!1}let Y={[Fi]:n.FUNC_ADD,[wh]:n.FUNC_SUBTRACT,[Th]:n.FUNC_REVERSE_SUBTRACT};Y[Ah]=n.MIN,Y[Eh]=n.MAX;let st={[Ch]:n.ZERO,[Rh]:n.ONE,[Ih]:n.SRC_COLOR,[yl]:n.SRC_ALPHA,[Fh]:n.SRC_ALPHA_SATURATE,[Nh]:n.DST_COLOR,[Lh]:n.DST_ALPHA,[Ph]:n.ONE_MINUS_SRC_COLOR,[Ml]:n.ONE_MINUS_SRC_ALPHA,[Uh]:n.ONE_MINUS_DST_COLOR,[Dh]:n.ONE_MINUS_DST_ALPHA,[Oh]:n.CONSTANT_COLOR,[Bh]:n.ONE_MINUS_CONSTANT_COLOR,[zh]:n.CONSTANT_ALPHA,[kh]:n.ONE_MINUS_CONSTANT_ALPHA};function pt(U,vt,xt,Ft,Dt,Nt,Yt,te,Et,Ht){if(U===Ui){u===!0&&($(n.BLEND),u=!1);return}if(u===!1&&(q(n.BLEND),u=!0),U!==bh){if(U!==p||Ht!==C){if((M!==Fi||w!==Fi)&&(n.blendEquation(n.FUNC_ADD),M=Fi,w=Fi),Ht)switch(U){case xs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xl:n.blendFunc(n.ONE,n.ONE);break;case _l:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qt("WebGLState: Invalid blending: ",U);break}else switch(U){case xs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case _l:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vl:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",U);break}T=null,_=null,b=null,x=null,S.set(0,0,0),D=0,p=U,C=Ht}return}Dt=Dt||vt,Nt=Nt||xt,Yt=Yt||Ft,(vt!==M||Dt!==w)&&(n.blendEquationSeparate(Y[vt],Y[Dt]),M=vt,w=Dt),(xt!==T||Ft!==_||Nt!==b||Yt!==x)&&(n.blendFuncSeparate(st[xt],st[Ft],st[Nt],st[Yt]),T=xt,_=Ft,b=Nt,x=Yt),(te.equals(S)===!1||Et!==D)&&(n.blendColor(te.r,te.g,te.b,Et),S.copy(te),D=Et),p=U,C=!1}function bt(U,vt){U.side===Te?$(n.CULL_FACE):q(n.CULL_FACE);let xt=U.side===Je;vt&&(xt=!xt),Mt(xt),U.blending===xs&&U.transparent===!1?pt(Ui):pt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Ft=U.stencilWrite;a.setTest(Ft),Ft&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),rt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?q(n.SAMPLE_ALPHA_TO_COVERAGE):$(n.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(U){I!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),I=U)}function B(U){U!==yh?(q(n.CULL_FACE),U!==L&&(U===gl?n.cullFace(n.BACK):U===Mh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$(n.CULL_FACE),L=U}function Z(U){U!==O&&(k&&n.lineWidth(U),O=U)}function rt(U,vt,xt){U?(q(n.POLYGON_OFFSET_FILL),(P!==vt||N!==xt)&&(P=vt,N=xt,o.getReversed()&&(vt=-vt,xt=-xt),n.polygonOffset(vt,xt))):$(n.POLYGON_OFFSET_FILL)}function tt(U){U?q(n.SCISSOR_TEST):$(n.SCISSOR_TEST)}function j(U){U===void 0&&(U=n.TEXTURE0+V-1),Q!==U&&(n.activeTexture(U),Q=U)}function et(U,vt,xt){xt===void 0&&(Q===null?xt=n.TEXTURE0+V-1:xt=Q);let Ft=J[xt];Ft===void 0&&(Ft={type:void 0,texture:void 0},J[xt]=Ft),(Ft.type!==U||Ft.texture!==vt)&&(Q!==xt&&(n.activeTexture(xt),Q=xt),n.bindTexture(U,vt||K[U]),Ft.type=U,Ft.texture=vt)}function R(){let U=J[Q];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function _t(){try{n.compressedTexImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function Tt(){try{n.compressedTexImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function Rt(){try{n.texSubImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function at(){try{n.texSubImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function Pt(){try{n.compressedTexSubImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function wt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function Ut(){try{n.texStorage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function A(){try{n.texStorage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function y(){try{n.texImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function z(){try{n.texImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function ht(U){return f[U]!==void 0?f[U]:n.getParameter(U)}function ct(U,vt){f[U]!==vt&&(n.pixelStorei(U,vt),f[U]=vt)}function At(U){lt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),lt.copy(U))}function It(U){yt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),yt.copy(U))}function ft(U,vt){let xt=l.get(vt);xt===void 0&&(xt=new WeakMap,l.set(vt,xt));let Ft=xt.get(U);Ft===void 0&&(Ft=n.getUniformBlockIndex(vt,U.name),n.uniformBlockBinding(vt,Ft,Ft),xt.set(U,Ft))}function gt(U,vt,xt){let Dt=l.get(vt).get(U);c[Dt]!==xt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Dt,xt),c[Dt]=xt)}function Lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},Q=null,J={},d={},c={},g=new WeakMap,m=[],v=null,u=!1,p=null,M=null,T=null,_=null,w=null,b=null,x=null,S=new Vt(0,0,0),D=0,C=!1,I=null,L=null,O=null,P=null,N=null,lt.set(0,0,n.canvas.width,n.canvas.height),yt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:$,bindFramebuffer:dt,drawBuffers:F,useProgram:X,setBlending:pt,setMaterial:bt,setFlipSided:Mt,setCullFace:B,setLineWidth:Z,setPolygonOffset:rt,setScissorTest:tt,activeTexture:j,bindTexture:et,unbindTexture:R,compressedTexImage2D:_t,compressedTexImage3D:Tt,texImage2D:y,texImage3D:z,pixelStorei:ct,getParameter:ht,updateUBOMapping:ft,uniformBlockBinding:gt,texStorage2D:Ut,texStorage3D:A,texSubImage2D:Rt,texSubImage3D:at,compressedTexSubImage2D:Pt,compressedTexSubImage3D:wt,scissor:At,viewport:It,reset:Lt}}function _x(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Jt,h=new WeakMap,f=new Set,d,g=new WeakMap,m=new Set,v=new FinalizationRegistry(A=>m.delete(A)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,y){return u?new OffscreenCanvas(A,y):ks("canvas")}function M(A,y,z){let ht=1,ct=Ut(A);if((ct.width>z||ct.height>z)&&(ht=z/Math.max(ct.width,ct.height)),ht<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let At=Math.floor(ht*ct.width),It=Math.floor(ht*ct.height);d===void 0&&(d=p(At,It));let ft=y?p(At,It):d;return ft.width=At,ft.height=It,ft.getContext("2d").drawImage(A,0,0,At,It),$t("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+At+"x"+It+")."),ft}else return"data"in A&&$t("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),A;return A}function T(A){return A.generateMipmaps}function _(A){n.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(A,y,z,ht,ct,At=!1){if(A!==null){if(n[A]!==void 0)return n[A];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let It;ht&&(It=t.get("EXT_texture_norm16"),It||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ft=y;if(y===n.RED&&(z===n.FLOAT&&(ft=n.R32F),z===n.HALF_FLOAT&&(ft=n.R16F),z===n.UNSIGNED_BYTE&&(ft=n.R8),z===n.UNSIGNED_SHORT&&It&&(ft=It.R16_EXT),z===n.SHORT&&It&&(ft=It.R16_SNORM_EXT)),y===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(ft=n.R8UI),z===n.UNSIGNED_SHORT&&(ft=n.R16UI),z===n.UNSIGNED_INT&&(ft=n.R32UI),z===n.BYTE&&(ft=n.R8I),z===n.SHORT&&(ft=n.R16I),z===n.INT&&(ft=n.R32I)),y===n.RG&&(z===n.FLOAT&&(ft=n.RG32F),z===n.HALF_FLOAT&&(ft=n.RG16F),z===n.UNSIGNED_BYTE&&(ft=n.RG8),z===n.UNSIGNED_SHORT&&It&&(ft=It.RG16_EXT),z===n.SHORT&&It&&(ft=It.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(ft=n.RG8UI),z===n.UNSIGNED_SHORT&&(ft=n.RG16UI),z===n.UNSIGNED_INT&&(ft=n.RG32UI),z===n.BYTE&&(ft=n.RG8I),z===n.SHORT&&(ft=n.RG16I),z===n.INT&&(ft=n.RG32I)),y===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(ft=n.RGB8UI),z===n.UNSIGNED_SHORT&&(ft=n.RGB16UI),z===n.UNSIGNED_INT&&(ft=n.RGB32UI),z===n.BYTE&&(ft=n.RGB8I),z===n.SHORT&&(ft=n.RGB16I),z===n.INT&&(ft=n.RGB32I)),y===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(ft=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(ft=n.RGBA16UI),z===n.UNSIGNED_INT&&(ft=n.RGBA32UI),z===n.BYTE&&(ft=n.RGBA8I),z===n.SHORT&&(ft=n.RGBA16I),z===n.INT&&(ft=n.RGBA32I)),y===n.RGB&&(z===n.UNSIGNED_SHORT&&It&&(ft=It.RGB16_EXT),z===n.SHORT&&It&&(ft=It.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(ft=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(ft=n.R11F_G11F_B10F)),y===n.RGBA){let gt=At?zs:le.getTransfer(ct);z===n.FLOAT&&(ft=n.RGBA32F),z===n.HALF_FLOAT&&(ft=n.RGBA16F),z===n.UNSIGNED_BYTE&&(ft=gt===me?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&It&&(ft=It.RGBA16_EXT),z===n.SHORT&&It&&(ft=It.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(ft=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(ft=n.RGB5_A1)}return(ft===n.R16F||ft===n.R32F||ft===n.RG16F||ft===n.RG32F||ft===n.RGBA16F||ft===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function x(A,y){let z;return A?y===null||y===yn||y===Bi?z=n.DEPTH24_STENCIL8:y===Mn?z=n.DEPTH32F_STENCIL8:y===vs&&(z=n.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===yn||y===Bi?z=n.DEPTH_COMPONENT24:y===Mn?z=n.DEPTH_COMPONENT32F:y===vs&&(z=n.DEPTH_COMPONENT16),z}function S(A,y){return T(A)===!0||A.isFramebufferTexture&&A.minFilter!==De&&A.minFilter!==Ye?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function D(A){let y=new WeakRef(A);i.get(A).__ref=y,m.add(y),v.register(A,y,y)}function C(A){let y=i.get(A).__ref;y!==void 0&&(m.delete(y),v.unregister(y))}function I(A){O(A.target)}function L(A){P(A.target)}function O(A){A.removeEventListener("dispose",I),C(A),V(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&f.delete(A)}function P(A){A.removeEventListener("dispose",L),C(A),it(A)}function N(){for(let A of m){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?P(y):O(y))}m.clear(),f.clear()}function V(A){let y=i.get(A);if(y.__webglInit===void 0)return;let z=A.source,ht=g.get(z);if(ht){let ct=ht[y.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&k(A),Object.keys(ht).length===0&&g.delete(z)}i.remove(A)}function k(A){let y=i.get(A);n.deleteTexture(y.__webglTexture);let z=A.source,ht=g.get(z);delete ht[y.__cacheKey],o.memory.textures--}function it(A){let y=i.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let z=A.depthTexture;if(z&&z.renderTarget===A&&O(z),A.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(y.__webglFramebuffer[ct]))for(let At=0;At<y.__webglFramebuffer[ct].length;At++)n.deleteFramebuffer(y.__webglFramebuffer[ct][At]);else n.deleteFramebuffer(y.__webglFramebuffer[ct]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[ct])}else{if(Array.isArray(y.__webglFramebuffer))for(let ct=0;ct<y.__webglFramebuffer.length;ct++)n.deleteFramebuffer(y.__webglFramebuffer[ct]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ct=0;ct<y.__webglColorRenderbuffer.length;ct++)y.__webglColorRenderbuffer[ct]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[ct]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ht=A.textures;for(let ct=0,At=ht.length;ct<At;ct++){let It=i.get(ht[ct]);It.__webglTexture&&(n.deleteTexture(It.__webglTexture),o.memory.textures--),i.remove(ht[ct])}i.remove(A)}let W=0;function Q(){W=0}function J(){return W}function St(A){W=A}function Ct(){let A=W;return A>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,A}function lt(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function yt(A,y){let z=i.get(A);if(A.isVideoTexture&&Pt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){let ht=A.image;if(ht===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{bt(z,A,y);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+y)}function mt(A,y){let z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){bt(z,A,y);return}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+y)}function K(A,y){let z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){bt(z,A,y);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+y)}function q(A,y){let z=i.get(A);if(A.version>0&&z.__version!==A.version){Mt(z,A,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+y)}let $={[lo]:n.REPEAT,[Cn]:n.CLAMP_TO_EDGE,[co]:n.MIRRORED_REPEAT},dt={[De]:n.NEAREST,[Hh]:n.NEAREST_MIPMAP_NEAREST,[sr]:n.NEAREST_MIPMAP_LINEAR,[Ye]:n.LINEAR,[Fo]:n.LINEAR_MIPMAP_NEAREST,[$n]:n.LINEAR_MIPMAP_LINEAR},F={[Yh]:n.NEVER,[zl]:n.ALWAYS,[Zh]:n.LESS,[Ol]:n.LEQUAL,[Jh]:n.EQUAL,[Bl]:n.GEQUAL,[Kh]:n.GREATER,[$h]:n.NOTEQUAL};function X(A,y){if(y.type===Mn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Ye||y.magFilter===Fo||y.magFilter===sr||y.magFilter===$n||y.minFilter===Ye||y.minFilter===Fo||y.minFilter===sr||y.minFilter===$n)&&$t("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,$[y.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,$[y.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,$[y.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,dt[y.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,dt[y.minFilter]),y.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,F[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===De||y.minFilter!==sr&&y.minFilter!==$n||y.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Y(A,y){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",I),D(y));let ht=y.source,ct=g.get(ht);ct===void 0&&(ct={},g.set(ht,ct));let At=lt(y);if(At!==A.__cacheKey){ct[At]===void 0&&(ct[At]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),ct[At].usedTimes++;let It=ct[A.__cacheKey];It!==void 0&&(ct[A.__cacheKey].usedTimes--,It.usedTimes===0&&k(y)),A.__cacheKey=At,A.__webglTexture=ct[At].texture}return z}function st(A,y,z){return Math.floor(Math.floor(A/z)/y)}function pt(A,y,z,ht){let At=A.updateRanges;if(At.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,z,ht,y.data);else{At.sort((U,vt)=>U.start-vt.start);let It=0;for(let U=1;U<At.length;U++){let vt=At[It],xt=At[U],Ft=vt.start+vt.count,Dt=st(xt.start,y.width,4),Nt=st(vt.start,y.width,4);xt.start<=Ft+1&&Dt===Nt&&st(xt.start+xt.count-1,y.width,4)===Dt?vt.count=Math.max(vt.count,xt.start+xt.count-vt.start):(++It,At[It]=xt)}At.length=It+1;let ft=e.getParameter(n.UNPACK_ROW_LENGTH),gt=e.getParameter(n.UNPACK_SKIP_PIXELS),Lt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let U=0,vt=At.length;U<vt;U++){let xt=At[U],Ft=Math.floor(xt.start/4),Dt=Math.ceil(xt.count/4),Nt=Ft%y.width,Yt=Math.floor(Ft/y.width),te=Dt,Et=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Nt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Yt),e.texSubImage2D(n.TEXTURE_2D,0,Nt,Yt,te,Et,z,ht,y.data)}A.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ft),e.pixelStorei(n.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Lt)}}function bt(A,y,z){let ht=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ht=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ht=n.TEXTURE_3D);let ct=Y(A,y),At=y.source;e.bindTexture(ht,A.__webglTexture,n.TEXTURE0+z);let It=i.get(At);if(At.version!==It.__version||ct===!0){if(e.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let Et=le.getPrimaries(le.workingColorSpace),Ht=y.colorSpace===Qn?null:le.getPrimaries(y.colorSpace),Kt=y.colorSpace===Qn||Et===Ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt)}e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let gt=M(y.image,!1,s.maxTextureSize);gt=wt(y,gt);let Lt=r.convert(y.format,y.colorSpace),U=r.convert(y.type),vt=b(y.internalFormat,Lt,U,y.normalized,y.colorSpace,y.isVideoTexture);X(ht,y);let xt,Ft=y.mipmaps,Dt=y.isVideoTexture!==!0,Nt=It.__version===void 0||ct===!0,Yt=At.dataReady,te=S(y,gt);if(y.isDepthTexture)vt=x(y.format===jn,y.type),Nt&&(Dt?e.texStorage2D(n.TEXTURE_2D,1,vt,gt.width,gt.height):e.texImage2D(n.TEXTURE_2D,0,vt,gt.width,gt.height,0,Lt,U,null));else if(y.isDataTexture)if(Ft.length>0){Dt&&Nt&&e.texStorage2D(n.TEXTURE_2D,te,vt,Ft[0].width,Ft[0].height);for(let Et=0,Ht=Ft.length;Et<Ht;Et++)xt=Ft[Et],Dt?Yt&&e.texSubImage2D(n.TEXTURE_2D,Et,0,0,xt.width,xt.height,Lt,U,xt.data):e.texImage2D(n.TEXTURE_2D,Et,vt,xt.width,xt.height,0,Lt,U,xt.data);y.generateMipmaps=!1}else Dt?(Nt&&e.texStorage2D(n.TEXTURE_2D,te,vt,gt.width,gt.height),Yt&&pt(y,gt,Lt,U)):e.texImage2D(n.TEXTURE_2D,0,vt,gt.width,gt.height,0,Lt,U,gt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Dt&&Nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,te,vt,Ft[0].width,Ft[0].height,gt.depth);for(let Et=0,Ht=Ft.length;Et<Ht;Et++)if(xt=Ft[Et],y.format!==bn)if(Lt!==null)if(Dt){if(Yt)if(y.layerUpdates.size>0){let Kt=Jl(xt.width,xt.height,y.format,y.type);for(let Ot of y.layerUpdates){let re=xt.data.subarray(Ot*Kt/xt.data.BYTES_PER_ELEMENT,(Ot+1)*Kt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Et,0,0,Ot,xt.width,xt.height,1,Lt,re)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Et,0,0,0,xt.width,xt.height,gt.depth,Lt,xt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Et,vt,xt.width,xt.height,gt.depth,0,xt.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?Yt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Et,0,0,0,xt.width,xt.height,gt.depth,Lt,U,xt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Et,vt,xt.width,xt.height,gt.depth,0,Lt,U,xt.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Dt&&Nt&&e.texStorage2D(n.TEXTURE_2D,te,vt,Ft[0].width,Ft[0].height);for(let Et=0,Ht=Ft.length;Et<Ht;Et++)xt=Ft[Et],y.format!==bn?Lt!==null?Dt?Yt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Et,0,0,xt.width,xt.height,Lt,xt.data):e.compressedTexImage2D(n.TEXTURE_2D,Et,vt,xt.width,xt.height,0,xt.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?Yt&&e.texSubImage2D(n.TEXTURE_2D,Et,0,0,xt.width,xt.height,Lt,U,xt.data):e.texImage2D(n.TEXTURE_2D,Et,vt,xt.width,xt.height,0,Lt,U,xt.data)}else if(y.isDataArrayTexture)if(Dt){if(Nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,te,vt,gt.width,gt.height,gt.depth),Yt)if(y.layerUpdates.size>0){let Et=Jl(gt.width,gt.height,y.format,y.type);for(let Ht of y.layerUpdates){let Kt=gt.data.subarray(Ht*Et/gt.data.BYTES_PER_ELEMENT,(Ht+1)*Et/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ht,gt.width,gt.height,1,Lt,U,Kt)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Lt,U,gt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,vt,gt.width,gt.height,gt.depth,0,Lt,U,gt.data);else if(y.isData3DTexture)Dt?(Nt&&e.texStorage3D(n.TEXTURE_3D,te,vt,gt.width,gt.height,gt.depth),Yt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Lt,U,gt.data)):e.texImage3D(n.TEXTURE_3D,0,vt,gt.width,gt.height,gt.depth,0,Lt,U,gt.data);else if(y.isFramebufferTexture){if(Nt)if(Dt)e.texStorage2D(n.TEXTURE_2D,te,vt,gt.width,gt.height);else{let Et=gt.width,Ht=gt.height;for(let Kt=0;Kt<te;Kt++)e.texImage2D(n.TEXTURE_2D,Kt,vt,Et,Ht,0,Lt,U,null),Et>>=1,Ht>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in n){let Et=n.canvas;if(Et.hasAttribute("layoutsubtree")||Et.setAttribute("layoutsubtree","true"),gt.parentNode!==Et){Et.appendChild(gt),f.add(y),Et.onpaint=Ht=>{let Kt=Ht.changedElements;for(let Ot of f)Kt.includes(Ot.image)&&(Ot.needsUpdate=!0)},Et.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,gt);else{let Kt=n.RGBA,Ot=n.RGBA,re=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Kt,Ot,re,gt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ft.length>0){if(Dt&&Nt){let Et=Ut(Ft[0]);e.texStorage2D(n.TEXTURE_2D,te,vt,Et.width,Et.height)}for(let Et=0,Ht=Ft.length;Et<Ht;Et++)xt=Ft[Et],Dt?Yt&&e.texSubImage2D(n.TEXTURE_2D,Et,0,0,Lt,U,xt):e.texImage2D(n.TEXTURE_2D,Et,vt,Lt,U,xt);y.generateMipmaps=!1}else if(Dt){if(Nt){let Et=Ut(gt);e.texStorage2D(n.TEXTURE_2D,te,vt,Et.width,Et.height)}Yt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Lt,U,gt)}else e.texImage2D(n.TEXTURE_2D,0,vt,Lt,U,gt);T(y)&&y.mipmapsAutoUpdate===!0&&_(ht),It.__version=At.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Mt(A,y,z){if(y.image.length!==6)return;let ht=Y(A,y),ct=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+z);let At=i.get(ct);if(ct.version!==At.__version||ht===!0){e.activeTexture(n.TEXTURE0+z);let It=le.getPrimaries(le.workingColorSpace),ft=y.colorSpace===Qn?null:le.getPrimaries(y.colorSpace),gt=y.colorSpace===Qn||It===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Lt=y.isCompressedTexture||y.image[0].isCompressedTexture,U=y.image[0]&&y.image[0].isDataTexture,vt=[];for(let Ot=0;Ot<6;Ot++)!Lt&&!U?vt[Ot]=M(y.image[Ot],!0,s.maxCubemapSize):vt[Ot]=U?y.image[Ot].image:y.image[Ot],vt[Ot]=wt(y,vt[Ot]);let xt=vt[0],Ft=r.convert(y.format,y.colorSpace),Dt=r.convert(y.type),Nt=b(y.internalFormat,Ft,Dt,y.normalized,y.colorSpace),Yt=y.isVideoTexture!==!0,te=At.__version===void 0||ht===!0,Et=ct.dataReady,Ht=S(y,xt);X(n.TEXTURE_CUBE_MAP,y);let Kt;if(y.isDepthTexture){if(Nt=x(y.format===jn,y.type),te)if(Yt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Nt,xt.width,xt.height);else for(let Ot=0;Ot<6;Ot++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Nt,xt.width,xt.height,0,Ft,Dt,null)}else if(Lt){Yt&&te&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ht,Nt,xt.width,xt.height);for(let Ot=0;Ot<6;Ot++){Kt=vt[Ot].mipmaps;for(let re=0;re<Kt.length;re++){let Ae=Kt[re];y.format!==bn?Ft!==null?Yt?Et&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,re,0,0,Ae.width,Ae.height,Ft,Ae.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,re,Nt,Ae.width,Ae.height,0,Ae.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,re,0,0,Ae.width,Ae.height,Ft,Dt,Ae.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,re,Nt,Ae.width,Ae.height,0,Ft,Dt,Ae.data)}}}else{if(Kt=y.mipmaps,Yt&&te){Kt.length>0&&Ht++;let Ot=Ut(vt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ht,Nt,Ot.width,Ot.height)}for(let Ot=0;Ot<6;Ot++)if(U){Yt?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,vt[Ot].width,vt[Ot].height,Ft,Dt,vt[Ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Nt,vt[Ot].width,vt[Ot].height,0,Ft,Dt,vt[Ot].data);for(let re=0;re<Kt.length;re++){let kn=Kt[re].image[Ot].image;Yt?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,re+1,0,0,kn.width,kn.height,Ft,Dt,kn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,re+1,Nt,kn.width,kn.height,0,Ft,Dt,kn.data)}}else{Yt?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,Ft,Dt,vt[Ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Nt,Ft,Dt,vt[Ot]);for(let re=0;re<Kt.length;re++){let Ae=Kt[re];Yt?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,re+1,0,0,Ft,Dt,Ae.image[Ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,re+1,Nt,Ft,Dt,Ae.image[Ot])}}}T(y)&&y.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),At.__version=ct.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function B(A,y,z,ht,ct,At){let It=r.convert(z.format,z.colorSpace),ft=r.convert(z.type),gt=b(z.internalFormat,It,ft,z.normalized,z.colorSpace),Lt=i.get(y),U=i.get(z);if(U.__renderTarget=y,!Lt.__hasExternalTextures){let vt=Math.max(1,y.width>>At),xt=Math.max(1,y.height>>At);ct===n.TEXTURE_3D||ct===n.TEXTURE_2D_ARRAY?e.texImage3D(ct,At,gt,vt,xt,y.depth,0,It,ft,null):e.texImage2D(ct,At,gt,vt,xt,0,It,ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),at(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,ct,U.__webglTexture,0,Rt(y)):(ct===n.TEXTURE_2D||ct>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ht,ct,U.__webglTexture,At),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Z(A,y,z){if(n.bindRenderbuffer(n.RENDERBUFFER,A),y.depthBuffer){let ht=y.depthTexture,ct=ht&&ht.isDepthTexture?ht.type:null,At=x(y.stencilBuffer,ct),It=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;at(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt(y),At,y.width,y.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt(y),At,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,At,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,It,n.RENDERBUFFER,A)}else{let ht=y.textures;for(let ct=0;ct<ht.length;ct++){let At=ht[ct],It=r.convert(At.format,At.colorSpace),ft=r.convert(At.type),gt=b(At.internalFormat,It,ft,At.normalized,At.colorSpace);at(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt(y),gt,y.width,y.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt(y),gt,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,gt,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function rt(A,y,z){let ht=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=i.get(y.depthTexture);ct.__renderTarget=y;let At=ht?y.depthTexture.image[0]:y.depthTexture.image;(!ct.__webglTexture||At.width!==y.width||At.height!==y.height)&&(At.width=y.width,At.height=y.height,y.depthTexture.needsUpdate=!0),ht?q(y.depthTexture,0):yt(y.depthTexture,0);let It=ct.__webglTexture,ft=Rt(y),gt=ht?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,Lt=y.depthTexture.format===jn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===Zn)at(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Lt,gt,It,0,ft):n.framebufferTexture2D(n.FRAMEBUFFER,Lt,gt,It,0);else if(y.depthTexture.format===jn)at(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Lt,gt,It,0,ft):n.framebufferTexture2D(n.FRAMEBUFFER,Lt,gt,It,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(A){let y=i.get(A),z=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let ht=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ht){let ct=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ht.removeEventListener("dispose",ct)};ht.addEventListener("dispose",ct),y.__depthDisposeCallback=ct}y.__boundDepthTexture=ht}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(z)for(let ht=0;ht<6;ht++)rt(y.__webglFramebuffer[ht],A,ht);else A.texture.mipmaps.length>0?rt(y.__webglFramebuffer[0],A,0):rt(y.__webglFramebuffer,A,0);else if(z){y.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[ht]),y.__webglDepthbuffer[ht]===void 0)y.__webglDepthbuffer[ht]=n.createRenderbuffer(),Z(y.__webglDepthbuffer[ht],A,!1);else{let ct=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=y.__webglDepthbuffer[ht];n.bindRenderbuffer(n.RENDERBUFFER,At),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,At)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Z(y.__webglDepthbuffer,A,!1);else{let ct=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,At),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,At)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function j(A,y,z){let ht=i.get(A);y!==void 0&&B(ht.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&tt(A)}function et(A){let y=A.texture,z=i.get(A),ht=i.get(y);A.addEventListener("dispose",L),D(A);let ct=A.textures,At=A.isWebGLCubeRenderTarget===!0,It=ct.length>1;if(It||(ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture()),ht.__version=y.version,o.memory.textures++),At){z.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(y.mipmaps.length>0){z.__webglFramebuffer[ft]=[];for(let gt=0;gt<y.mipmaps.length;gt++)z.__webglFramebuffer[ft][gt]=n.createFramebuffer()}else z.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(y.mipmaps.length>0){z.__webglFramebuffer=[];for(let ft=0;ft<y.mipmaps.length;ft++)z.__webglFramebuffer[ft]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(It)for(let ft=0,gt=ct.length;ft<gt;ft++){let Lt=i.get(ct[ft]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&at(A)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ft=0;ft<ct.length;ft++){let gt=ct[ft];z.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[ft]);let Lt=r.convert(gt.format,gt.colorSpace),U=r.convert(gt.type),vt=b(gt.internalFormat,Lt,U,gt.normalized,gt.colorSpace,A.isXRRenderTarget===!0),xt=Rt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,xt,vt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,z.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Z(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(At){e.bindTexture(n.TEXTURE_CUBE_MAP,ht.__webglTexture),X(n.TEXTURE_CUBE_MAP,y);for(let ft=0;ft<6;ft++)if(y.mipmaps.length>0)for(let gt=0;gt<y.mipmaps.length;gt++)B(z.__webglFramebuffer[ft][gt],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,gt);else B(z.__webglFramebuffer[ft],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);T(y)?_(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(It){for(let ft=0,gt=ct.length;ft<gt;ft++){let Lt=ct[ft],U=i.get(Lt),vt=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(vt=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(vt,U.__webglTexture),X(vt,Lt),B(z.__webglFramebuffer,A,Lt,n.COLOR_ATTACHMENT0+ft,vt,0),T(Lt)&&_(vt)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ft=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,ht.__webglTexture),X(ft,y),y.mipmaps.length>0)for(let gt=0;gt<y.mipmaps.length;gt++)B(z.__webglFramebuffer[gt],A,y,n.COLOR_ATTACHMENT0,ft,gt);else B(z.__webglFramebuffer,A,y,n.COLOR_ATTACHMENT0,ft,0);T(y)?_(ft):y.mipmaps.length>0&&n.texParameteri(ft,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&tt(A)}function R(A){let y=A.textures;for(let z=0,ht=y.length;z<ht;z++){let ct=y[z];if(T(ct)&&ct.mipmapsAutoUpdate===!0){let At=w(A),It=i.get(ct).__webglTexture;e.bindTexture(At,It),_(At),e.unbindTexture()}}}let _t=[];function Tt(A){if(A.samples>0){if(at(A)===!1){let y=A.textures,z=A.width,ht=A.height,ct=n.COLOR_BUFFER_BIT,At=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=i.get(A),ft=y.length>1;if(ft)for(let Lt=0;Lt<y.length;Lt++)e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Lt=0;Lt<y.length;Lt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ct|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ct|=n.STENCIL_BUFFER_BIT)),ft){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,It.__webglColorRenderbuffer[Lt]);let U=i.get(y[Lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,z,ht,0,0,z,ht,ct,n.NEAREST),c===!0&&(_t.length=0,_t.push(n.COLOR_ATTACHMENT0+Lt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&_t.push(At),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_t))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let Lt=0;Lt<y.length;Lt++){e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,It.__webglColorRenderbuffer[Lt]);let U=i.get(y[Lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,U,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Rt(A){return Math.min(s.maxSamples,A.samples)}function at(A){let y=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Pt(A){let y=o.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function wt(A,y){let z=A.colorSpace,ht=A.format,ct=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==Ci&&z!==Qn&&(le.getTransfer(z)===me?(ht!==bn||ct!==tn)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",z)),y}function Ut(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=Ct,this.resetTextureUnits=Q,this.getTextureUnits=J,this.setTextureUnits=St,this.setTexture2D=yt,this.setTexture2DArray=mt,this.setTexture3D=K,this.setTextureCube=q,this.rebindTextures=j,this.setupRenderTarget=et,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=B,this.useMultisampledRTT=at,this.dispose=N}function vx(n,t){function e(i,s=Qn){let r,o=le.getTransfer(s);if(i===tn)return n.UNSIGNED_BYTE;if(i===Bo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===zo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ll)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Dl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Il)return n.BYTE;if(i===Pl)return n.SHORT;if(i===vs)return n.UNSIGNED_SHORT;if(i===Oo)return n.INT;if(i===yn)return n.UNSIGNED_INT;if(i===Mn)return n.FLOAT;if(i===Sn)return n.HALF_FLOAT;if(i===Nl)return n.ALPHA;if(i===Ul)return n.RGB;if(i===bn)return n.RGBA;if(i===Zn)return n.DEPTH_COMPONENT;if(i===jn)return n.DEPTH_STENCIL;if(i===Fl)return n.RED;if(i===ko)return n.RED_INTEGER;if(i===_i)return n.RG;if(i===Go)return n.RG_INTEGER;if(i===Vo)return n.RGBA_INTEGER;if(i===rr||i===or||i===ar||i===lr)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ho||i===Wo||i===Xo||i===qo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ho)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yo||i===Zo||i===Jo||i===Ko||i===$o||i===cr||i===jo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Yo||i===Zo)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Jo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ko)return r.COMPRESSED_R11_EAC;if(i===$o)return r.COMPRESSED_SIGNED_R11_EAC;if(i===cr)return r.COMPRESSED_RG11_EAC;if(i===jo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Qo||i===ta||i===ea||i===na||i===ia||i===sa||i===ra||i===oa||i===aa||i===la||i===ca||i===ha||i===ua||i===fa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Qo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ta)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ea)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===na)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ia)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ra)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===oa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===aa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===la)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ca)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ha)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ua)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===da||i===pa||i===ma)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===da)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ma)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ga||i===xa||i===hr||i===_a)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ga)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_a)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var yx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mx=`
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

}`,sc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new qs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new dn({vertexShader:yx,fragmentShader:Mx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new Li(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rc=class extends Rn{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,g=null,m=null,v=typeof XRWebGLBinding<"u",u=new sc,p={},M=e.getContextAttributes(),T=null,_=null,w=[],b=[],x=new Jt,S=null,D=null,C=new on;C.viewport=new fe;let I=new on;I.viewport=new fe;let L=[C,I],O=new Do,P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let yt=w[lt];return yt===void 0&&(yt=new us,w[lt]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(lt){let yt=w[lt];return yt===void 0&&(yt=new us,w[lt]=yt),yt.getGripSpace()},this.getHand=function(lt){let yt=w[lt];return yt===void 0&&(yt=new us,w[lt]=yt),yt.getHandSpace()};function V(lt){let yt=b.indexOf(lt.inputSource);if(yt===-1)return;let mt=w[yt];mt!==void 0&&(mt.update(lt.inputSource,lt.frame,l||o),mt.dispatchEvent({type:lt.type,data:lt.inputSource}))}function k(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",it);for(let lt=0;lt<w.length;lt++){let yt=b[lt];yt!==null&&(b[lt]=null,w[lt].disconnect(yt))}P=null,N=null,u.reset();for(let lt in p)delete p[lt];if(t.setRenderTarget(T),g=null,d=null,f=null,s=null,_=null,Ct.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),D!==null){let lt=D.camera;lt.fov=D.fov,lt.zoom=D.zoom,lt.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){r=lt,i.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){a=lt,i.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(lt){l=lt},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(lt){if(s=lt,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",k),s.addEventListener("inputsourceschange",it),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,K=null,q=null;M.depth&&(q=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=M.stencil?jn:Zn,K=M.stencil?Bi:yn);let $={colorFormat:e.RGBA8,depthFormat:q,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer($),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Ze(d.textureWidth,d.textureHeight,{format:bn,type:tn,depthTexture:new Jn(d.textureWidth,d.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let mt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),_=new Ze(g.framebufferWidth,g.framebufferHeight,{format:bn,type:tn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ct.setContext(s),Ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function it(lt){for(let yt=0;yt<lt.removed.length;yt++){let mt=lt.removed[yt],K=b.indexOf(mt);K>=0&&(b[K]=null,w[K].disconnect(mt))}for(let yt=0;yt<lt.added.length;yt++){let mt=lt.added[yt],K=b.indexOf(mt);if(K===-1){for(let $=0;$<w.length;$++)if($>=b.length){b.push(mt),K=$;break}else if(b[$]===null){b[$]=mt,K=$;break}if(K===-1)break}let q=w[K];q&&q.connect(mt)}}function W(lt,yt){yt===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(yt.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(s===null)return;let yt=lt.near,mt=lt.far;u.texture!==null&&(u.depthNear>0&&(yt=u.depthNear),u.depthFar>0&&(mt=u.depthFar)),O.near=I.near=C.near=yt,O.far=I.far=C.far=mt,(P!==O.near||N!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),P=O.near,N=O.far),O.layers.mask=lt.layers.mask|6,C.layers.mask=O.layers.mask&-5,I.layers.mask=O.layers.mask&-3;let K=lt.parent,q=O.cameras;W(O,K);for(let $=0;$<q.length;$++)W(q[$],K);O.projectionMatrix.copy(C.projectionMatrix),O.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&lt.isPerspectiveCamera&&(D={camera:lt,fov:lt.fov,zoom:lt.zoom}),Q(lt,O,K)};function Q(lt,yt,mt){mt===null?lt.matrix.copy(yt.matrixWorld):(lt.matrix.copy(mt.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(yt.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(yt.projectionMatrix),lt.projectionMatrixInverse.copy(yt.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=ls*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&g===null))return c},this.setFoveation=function(lt){c=lt,d!==null&&(d.fixedFoveation=lt),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=lt)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(O)},this.getCameraTexture=function(lt){return p[lt]};let J=null;function St(lt,yt){if(h=yt.getViewerPose(l||o),m=yt,h!==null){let mt=h.views;g!==null&&(t.setRenderTargetFramebuffer(_,g.framebuffer),t.setRenderTarget(_));let K=!1;mt.length!==O.cameras.length&&(O.cameras.length=0,K=!0);for(let F=0;F<mt.length;F++){let X=mt[F],Y=null;if(g!==null)Y=g.getViewport(X);else{let pt=f.getViewSubImage(d,X);Y=pt.viewport,F===0&&(t.setRenderTargetTextures(_,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(_))}let st=L[F];st===void 0&&(st=new on,st.layers.enable(F),st.viewport=new fe,L[F]=st),st.matrix.fromArray(X.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(X.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(Y.x,Y.y,Y.width,Y.height),F===0&&(O.matrix.copy(st.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),K===!0&&O.cameras.push(st)}let q=s.enabledFeatures;if(q&&q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let F=f.getDepthInformation(mt[0]);F&&F.isValid&&F.texture&&u.init(F,s.renderState)}if(q&&q.includes("camera-access")&&v){t.state.unbindTexture(),f=i.getBinding();for(let F=0;F<mt.length;F++){let X=mt[F].camera;if(X){let Y=p[X];Y||(Y=new qs,p[X]=Y);let st=f.getCameraImage(X);Y.sourceTexture=st}}}}for(let mt=0;mt<w.length;mt++){let K=b[mt],q=w[mt];K!==null&&q!==void 0&&q.update(K,yt,l||o)}J&&J(lt,yt),yt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:yt}),m=null}let Ct=new Nu;Ct.setAnimationLoop(St),this.setAnimationLoop=function(lt){J=lt},this.dispose=function(){}}},Sx=new se,Wu=new jt;Wu.set(-1,0,0,0,1,0,0,0,1);function bx(n,t){function e(u,p){u.matrixAutoUpdate===!0&&u.updateMatrix(),p.value.copy(u.matrix)}function i(u,p){p.color.getRGB(u.fogColor.value,ql(n)),p.isFog?(u.fogNear.value=p.near,u.fogFar.value=p.far):p.isFogExp2&&(u.fogDensity.value=p.density)}function s(u,p,M,T,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(u,p):p.isMeshLambertMaterial?(r(u,p),p.envMap&&(u.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(u,p),f(u,p)):p.isMeshPhongMaterial?(r(u,p),h(u,p),p.envMap&&(u.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(u,p),d(u,p),p.isMeshPhysicalMaterial&&g(u,p,_)):p.isMeshMatcapMaterial?(r(u,p),m(u,p)):p.isMeshDepthMaterial?r(u,p):p.isMeshDistanceMaterial?(r(u,p),v(u,p)):p.isMeshNormalMaterial?r(u,p):p.isLineBasicMaterial?(o(u,p),p.isLineDashedMaterial&&a(u,p)):p.isPointsMaterial?c(u,p,M,T):p.isSpriteMaterial?l(u,p):p.isShadowMaterial?(u.color.value.copy(p.color),u.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(u,p){u.opacity.value=p.opacity,p.color&&u.diffuse.value.copy(p.color),p.emissive&&u.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(u.map.value=p.map,e(p.map,u.mapTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,e(p.alphaMap,u.alphaMapTransform)),p.bumpMap&&(u.bumpMap.value=p.bumpMap,e(p.bumpMap,u.bumpMapTransform),u.bumpScale.value=p.bumpScale,p.side===Je&&(u.bumpScale.value*=-1)),p.normalMap&&(u.normalMap.value=p.normalMap,e(p.normalMap,u.normalMapTransform),u.normalScale.value.copy(p.normalScale),p.side===Je&&u.normalScale.value.negate()),p.displacementMap&&(u.displacementMap.value=p.displacementMap,e(p.displacementMap,u.displacementMapTransform),u.displacementScale.value=p.displacementScale,u.displacementBias.value=p.displacementBias),p.emissiveMap&&(u.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,u.emissiveMapTransform)),p.specularMap&&(u.specularMap.value=p.specularMap,e(p.specularMap,u.specularMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest);let M=t.get(p),T=M.envMap,_=M.envMapRotation;T&&(u.envMap.value=T,u.envMapRotation.value.setFromMatrix4(Sx.makeRotationFromEuler(_)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(Wu),u.reflectivity.value=p.reflectivity,u.ior.value=p.ior,u.refractionRatio.value=p.refractionRatio),p.lightMap&&(u.lightMap.value=p.lightMap,u.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,u.lightMapTransform)),p.aoMap&&(u.aoMap.value=p.aoMap,u.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,u.aoMapTransform))}function o(u,p){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,p.map&&(u.map.value=p.map,e(p.map,u.mapTransform))}function a(u,p){u.dashSize.value=p.dashSize,u.totalSize.value=p.dashSize+p.gapSize,u.scale.value=p.scale}function c(u,p,M,T){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,u.size.value=p.size*M,u.scale.value=T*.5,p.map&&(u.map.value=p.map,e(p.map,u.uvTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,e(p.alphaMap,u.alphaMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest)}function l(u,p){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,u.rotation.value=p.rotation,p.map&&(u.map.value=p.map,e(p.map,u.mapTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,e(p.alphaMap,u.alphaMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest)}function h(u,p){u.specular.value.copy(p.specular),u.shininess.value=Math.max(p.shininess,1e-4)}function f(u,p){p.gradientMap&&(u.gradientMap.value=p.gradientMap)}function d(u,p){u.metalness.value=p.metalness,p.metalnessMap&&(u.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,u.metalnessMapTransform)),u.roughness.value=p.roughness,p.roughnessMap&&(u.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,u.roughnessMapTransform)),p.envMap&&(u.envMapIntensity.value=p.envMapIntensity)}function g(u,p,M){u.ior.value=p.ior,p.diffuseRoughness>0&&(u.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),p.sheen>0&&(u.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),u.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(u.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,u.sheenColorMapTransform)),p.sheenRoughnessMap&&(u.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,u.sheenRoughnessMapTransform))),p.clearcoat>0&&(u.clearcoat.value=p.clearcoat,u.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(u.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,u.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(u.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Je&&u.clearcoatNormalScale.value.negate())),p.dispersion>0&&(u.dispersion.value=p.dispersion),p.retroreflectivity>0&&(u.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(u.iridescence.value=p.iridescence,u.iridescenceIOR.value=p.iridescenceIOR,u.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(u.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,u.iridescenceMapTransform)),p.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),p.transmission>0&&(u.transmission.value=p.transmission,u.transmissionSamplerMap.value=M.texture,u.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(u.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,u.transmissionMapTransform)),u.thickness.value=p.thickness,p.thicknessMap&&(u.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=p.attenuationDistance,u.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(u.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(u.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=p.specularIntensity,u.specularColor.value.copy(p.specularColor),p.specularColorMap&&(u.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,u.specularColorMapTransform)),p.specularIntensityMap&&(u.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,u.specularIntensityMapTransform))}function m(u,p){p.matcap&&(u.matcap.value=p.matcap)}function v(u,p){let M=t.get(p).light;u.referencePosition.value.setFromMatrixPosition(M.matrixWorld),u.nearDistance.value=M.shadow.camera.near,u.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function wx(n,t,e,i){let s={},r={};function o(M,T){let _=T.program;i.uniformBlockBinding(M,_,s[M.id])}function a(M,T){let _=s[M.id];_===void 0&&(m(M),_=c(M),s[M.id]=_,M.addEventListener("dispose",u));let w=T.program;i.updateUBOMapping(M,w);let b=t.render.frame;r[M.id]!==b&&(l(M),r[M.id]=b)}function c(M){let T=n.createBuffer(),_=M.__size,w=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,_,w),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function l(M){let T=s[M.id],_=M.uniforms,w=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let b=0,x=_.length;b<x;b++){let S=_[b];if(Array.isArray(S))for(let D=0,C=S.length;D<C;D++)h(S[D],b,D,w);else h(S,b,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,T,_,w){if(d(M,T,_,w)===!0){let b=M.__offset,x=M.value;if(Array.isArray(x)){let S=0;for(let D=0;D<x.length;D++){let C=x[D],I=v(C,!0);f(C,M.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,M.__data)}}function f(M,T,_){typeof M=="number"||typeof M=="boolean"?T[_]=M:M.isMatrix3?(T[_]=M.elements[0],T[_+1]=M.elements[1],T[_+2]=M.elements[2],T[_+3]=0,T[_+4]=M.elements[3],T[_+5]=M.elements[4],T[_+6]=M.elements[5],T[_+7]=0,T[_+8]=M.elements[6],T[_+9]=M.elements[7],T[_+10]=M.elements[8],T[_+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-_),_):M.toArray(T,_)}function d(M,T,_,w){let b=M.value,x=T+"_"+_;if(Array.isArray(b)){w[x]===void 0&&(w[x]=[]);let S=w[x],D=!1;for(let C=0;C<b.length;C++)g(b[C],S,C)===!0&&(D=!0);return D}return g(b,w,x)}function g(M,T,_){if(T[_]===void 0)return typeof M=="number"||typeof M=="boolean"?T[_]=M:ArrayBuffer.isView(M)?T[_]=M.slice():T[_]=M.clone(),!0;{let w=T[_];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return T[_]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function m(M){let T=M.uniforms,_=0,w=16;for(let x=0,S=T.length;x<S;x++){let D=Array.isArray(T[x])?T[x]:[T[x]];for(let C=0,I=D.length;C<I;C++){let L=D[C],O=Array.isArray(L.value)?L.value:[L.value],P=Array.isArray(T[x])||Array.isArray(L.value),N=_;for(let k=0,it=O.length;k<it;k++){let W=O[k],Q=v(W,P),J=_%w,St=J%Q.boundary,Ct=J+St;_+=St,Ct!==0&&w-Ct<Q.storage&&(_+=w-Ct),k===0&&(N=_),_+=Q.storage}let V=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new V((_-N)/Float32Array.BYTES_PER_ELEMENT),L.__offset=N}}let b=_%w;return b>0&&(_+=w-b),M.__size=_,M.__cache={},this}function v(M,T){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=16,_.storage=48):M.isMatrix4?(_.boundary=16,_.storage=64):M.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(_.boundary=16,_.storage=M.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function u(M){let T=M.target;T.removeEventListener("dispose",u),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:p}}var Tx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fn=null;function Ax(){return Fn===null&&(Fn=new mo(Tx,16,16,_i,Sn),Fn.name="DFG_LUT",Fn.minFilter=Ye,Fn.magFilter=Ye,Fn.wrapS=Cn,Fn.wrapT=Cn,Fn.generateMipmaps=!1,Fn.needsUpdate=!0),Fn}var Ss=class{constructor(t={}){let{canvas:e=Qh(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:g=tn}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let v=g,u=new Set([Vo,Go,ko]),p=new Set([tn,yn,vs,Bi,Bo,zo]),M=new Uint32Array(4),T=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},w=null,b=null,x=[],S=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,L=null,O=null,P=null,N=null;this._outputColorSpace=qe;let V=0,k=0,it=null,W=-1,Q=null,J=new fe,St=new fe,Ct=null,lt=new Vt(0),yt=0,mt=e.width,K=e.height,q=1,$=null,dt=null,F=new fe(0,0,mt,K),X=new fe(0,0,mt,K),Y=!1,st=new Pn,pt=new go,bt=!1,Mt=!1,B=new se,Z=new G,rt=new fe,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function et(){return it===null?q:1}let R=i;function _t(E,H){return e.getContext(E,H)}let Tt,Rt,at,Pt,wt,Ut,A,y,z,ht,ct,At,It,ft,gt,Lt,U,vt,xt,Ft,Dt,Nt,Yt;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),R===null){let H="webgl2";if(R=_t(H,E),R===null)throw _t(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(E){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),Qt("WebGLRenderer: "+E.message),E}function te(){Tt=new Og(R),Tt.init(),Dt=new vx(R,Tt),Rt=new Ag(R,Tt,t,Dt),at=new xx(R,Tt),Rt.reversedDepthBuffer&&d&&at.buffers.depth.setReversed(!0),O=R.createFramebuffer(),P=R.createFramebuffer(),N=R.createFramebuffer(),Pt=new kg(R),wt=new ix,Ut=new _x(R,Tt,at,wt,Rt,Dt,Pt),A=new Fg(C),y=new Vd(R),Nt=new wg(R,y),z=new Bg(R,y,Pt,Nt),ht=new Vg(R,z,y,Nt,Pt),vt=new Gg(R,Rt,Ut),gt=new Eg(wt),ct=new nx(C,A,Tt,Rt,Nt,gt),At=new bx(C,wt),It=new rx,ft=new ux(Tt),U=new bg(C,A,at,ht,m,c),Lt=new gx(C,ht,Rt),Yt=new wx(R,Pt,Rt,at),xt=new Tg(R,Tt,Pt),Ft=new zg(R,Tt,Pt),Pt.programs=ct.programs,C.capabilities=Rt,C.extensions=Tt,C.properties=wt,C.renderLists=It,C.shadowMap=Lt,C.state=at,C.info=Pt}v!==tn&&(D=new Wg(v,e.width,e.height,a,s,r));let Et=new rc(C,R);this.xr=Et,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let E=Tt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Tt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(E){E!==void 0&&(q=E,this.setSize(mt,K,!1))},this.getSize=function(E){return E.set(mt,K)},this.setSize=function(E,H,ut=!0){if(Et.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}mt=E,K=H,e.width=Math.floor(E*q),e.height=Math.floor(H*q),ut===!0&&(e.style.width=E+"px",e.style.height=H+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(mt*q,K*q).floor()},this.setDrawingBufferSize=function(E,H,ut){mt=E,K=H,q=ut,e.width=Math.floor(E*ut),e.height=Math.floor(H*ut),this.setViewport(0,0,E,H)},this.setEffects=function(E){if(v===tn){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let H=0;H<E.length;H++)if(E[H].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(J)},this.getViewport=function(E){return E.copy(F)},this.setViewport=function(E,H,ut,nt){E.isVector4?F.set(E.x,E.y,E.z,E.w):F.set(E,H,ut,nt),at.viewport(J.copy(F).multiplyScalar(et()).round())},this.getScissor=function(E){return E.copy(X)},this.setScissor=function(E,H,ut,nt){E.isVector4?X.set(E.x,E.y,E.z,E.w):X.set(E,H,ut,nt),at.scissor(St.copy(X).multiplyScalar(et()).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(E){at.setScissorTest(Y=E)},this.setOpaqueSort=function(E){$=E},this.setTransparentSort=function(E){dt=E},this.getClearColor=function(E){return E.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(E=!0,H=!0,ut=!0){let nt=0;if(E){let ot=!1;if(it!==null){let zt=it.texture.format;ot=u.has(zt)}if(ot){let zt=it.texture.type,Wt=p.has(zt),Bt=U.getClearColor(),Gt=U.getClearAlpha(),Zt=Bt.r,ee=Bt.g,oe=Bt.b;Wt?(M[0]=Zt,M[1]=ee,M[2]=oe,M[3]=Gt,R.clearBufferuiv(R.COLOR,0,M)):(T[0]=Zt,T[1]=ee,T[2]=oe,T[3]=Gt,R.clearBufferiv(R.COLOR,0,T))}else nt|=R.COLOR_BUFFER_BIT}H&&(nt|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ut&&(nt|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt!==0&&R.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),L=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),U.dispose(),It.dispose(),ft.dispose(),Ut.dispose(),wt.dispose(),A.dispose(),ht.dispose(),z.dispose(),Nt.dispose(),Yt.dispose(),ct.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",Ic),Et.removeEventListener("sessionend",Pc),Mi.stop()};function Ht(E){E.preventDefault(),Gl("WebGLRenderer: Context Lost."),I=!0}function Kt(){Gl("WebGLRenderer: Context Restored."),I=!1;let E=Pt.autoReset,H=Lt.enabled,ut=Lt.autoUpdate,nt=Lt.needsUpdate,ot=Lt.type;te(),Pt.autoReset=E,Lt.enabled=H,Lt.autoUpdate=ut,Lt.needsUpdate=nt,Lt.type=ot}function Ot(E){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function re(E){let H=E.target;H.removeEventListener("dispose",re),Ae(H)}function Ae(E){kn(E),wt.remove(E)}function kn(E){let H=wt.get(E).programs;H!==void 0&&(H.forEach(function(ut){ct.releaseProgram(ut)}),E.isShaderMaterial&&ct.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,ut,nt,ot,zt){H===null&&(H=tt);let Wt=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,Bt=wf(E,H,ut,nt,ot);at.setMaterial(nt,Wt);let Gt=ut.index,Zt=1;if(nt.wireframe===!0){if(Gt=z.getWireframeAttribute(ut),Gt===void 0)return;Zt=2}let ee=ut.drawRange,oe=ut.attributes.position,Xt=ee.start*Zt,ae=(ee.start+ee.count)*Zt;zt!==null&&(Xt=Math.max(Xt,zt.start*Zt),ae=Math.min(ae,(zt.start+zt.count)*Zt)),Gt!==null?(Xt=Math.max(Xt,0),ae=Math.min(ae,Gt.count)):oe!=null&&(Xt=Math.max(Xt,0),ae=Math.min(ae,oe.count));let Ee=ae-Xt;if(Ee<0||Ee===1/0)return;Nt.setup(ot,nt,Bt,ut,Gt);let ve,xe=xt;if(Gt!==null&&(ve=y.get(Gt),xe=Ft,xe.setIndex(ve)),ot.isMesh)nt.wireframe===!0?(at.setLineWidth(nt.wireframeLinewidth*et()),xe.setMode(R.LINES)):xe.setMode(R.TRIANGLES);else if(ot.isLine){let Be=nt.linewidth;Be===void 0&&(Be=1),at.setLineWidth(Be*et()),ot.isLineSegments?xe.setMode(R.LINES):ot.isLineLoop?xe.setMode(R.LINE_LOOP):xe.setMode(R.LINE_STRIP)}else ot.isPoints?xe.setMode(R.POINTS):ot.isSprite&&xe.setMode(R.TRIANGLES);if(ot.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))xe.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let Be=ot._multiDrawStarts,qt=ot._multiDrawCounts,Xe=ot._multiDrawCount,de=Gt?y.get(Gt).bytesPerElement:1,Si=wt.get(nt).currentProgram.getUniforms();for(let ze=0;ze<Xe;ze++)Si.setValue(R,"_gl_DrawID",ze),xe.render(Be[ze]/de,qt[ze])}else if(ot.isInstancedMesh)xe.renderInstances(Xt,Ee,ot.count);else if(ut.isInstancedBufferGeometry){let Be=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,qt=Math.min(ut.instanceCount,Be);xe.renderInstances(Xt,Ee,qt)}else xe.render(Xt,Ee)};function Rc(E,H,ut,nt){L!==null&&E.isNodeMaterial&&L.setObject(nt,E),bt===!0&&gt.setState(E,ut,!1),E.transparent===!0&&E.side===Te&&E.forceSinglePass===!1?(E.side=Je,E.needsUpdate=!0,Cs(E,H,nt),E.side=xi,E.needsUpdate=!0,Cs(E,H,nt),E.side=Te):Cs(E,H,nt)}this.compile=function(E,H,ut=null){ut===null&&(ut=E),L!==null&&L.renderStart(E,H,ut),b=ft.get(ut),b.init(H),S.push(b),ut.traverseVisible(function(ot){ot.isLight&&ot.layers.test(H.layers)&&(b.pushLight(ot),ot.castShadow&&b.pushShadow(ot))}),E!==ut&&E.traverseVisible(function(ot){ot.isLight&&ot.layers.test(H.layers)&&(b.pushLight(ot),ot.castShadow&&b.pushShadow(ot))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),Mt=this.localClippingEnabled,bt=gt.init(this.clippingPlanes,Mt),bt===!0&&gt.setGlobalState(this.clippingPlanes,H),L!==null&&Lt.render(b.state.shadowsArray,ut,H);let nt=new Set;return E.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let zt=ot.material;if(zt)if(Array.isArray(zt))for(let Wt=0;Wt<zt.length;Wt++){let Bt=zt[Wt];Rc(Bt,ut,H,ot),nt.add(Bt)}else Rc(zt,ut,H,ot),nt.add(zt)}),b=S.pop(),L!==null&&L.renderEnd(),nt},this.compileAsync=function(E,H,ut=null){let nt=this.compile(E,H,ut);return new Promise(ot=>{function zt(){if(nt.forEach(function(Wt){let Gt=wt.get(Wt).currentProgram;(Gt===void 0||Gt.isReady())&&nt.delete(Wt)}),nt.size===0){ot(E);return}setTimeout(zt,10)}Tt.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let Ua=null;function Sf(E){Ua&&Ua(E)}function Ic(){Mi.stop()}function Pc(){Mi.start()}let Mi=new Nu;Mi.setAnimationLoop(Sf),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(E){Ua=E,Et.setAnimationLoop(E),E===null?Mi.stop():Mi.start()},Et.addEventListener("sessionstart",Ic),Et.addEventListener("sessionend",Pc),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(E,H);let ut=Et.enabled===!0&&Et.isPresenting===!0,nt=D!==null&&(it===null||ut)&&D.begin(C,it);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(H),H=Et.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,H,it),b=ft.get(E,S.length),b.init(H),b.state.textureUnits=Ut.getTextureUnits(),S.push(b),B.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?pt.setFromArrayCamera(H):st.setFromProjectionMatrix(B,hn,H.reversedDepth),Mt=this.localClippingEnabled,bt=gt.init(this.clippingPlanes,Mt),w=It.get(E,x.length),w.init(),x.push(w),this.info.render.frame++,Et.enabled===!0&&Et.isPresenting===!0){let Wt=C.xr.getDepthSensingMesh();Wt!==null&&Fa(Wt,H,-1/0,C.sortObjects)}Fa(E,H,0,C.sortObjects),w.finish(),L!==null&&L.updateLights(b.state.lightsArray),C.sortObjects===!0&&w.sort($,dt),j=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,j&&U.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),bt===!0&&gt.beginShadows();let ot=b.state.shadowsArray;if(Lt.render(ot,E,H),bt===!0&&gt.endShadows(),(nt&&D.hasRenderPass())===!1){let Wt=w.opaque,Bt=w.transmissive;if(b.setupLights(),H.isArrayCamera){let Gt=H.cameras;if(Bt.length>0)for(let Zt=0,ee=Gt.length;Zt<ee;Zt++){let oe=Gt[Zt];Dc(Wt,Bt,E,oe)}j&&U.render(E);for(let Zt=0,ee=Gt.length;Zt<ee;Zt++){let oe=Gt[Zt];Lc(w,E,oe,oe.viewport)}}else Bt.length>0&&Dc(Wt,Bt,E,H),j&&U.render(E),Lc(w,E,H)}it!==null&&k===0&&(Ut.updateMultisampleRenderTarget(it),Ut.updateRenderTargetMipmap(it)),nt&&D.end(C),E.isScene===!0&&E.onAfterRender(C,E,H),Nt.resetDefaultState(),W=-1,Q=null,S.pop(),S.length>0?(b=S[S.length-1],Ut.setTextureUnits(b.state.textureUnits),bt===!0&&gt.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,L!==null&&L.renderEnd()};function Fa(E,H,ut,nt){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)ut=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){let Wt=H.isArrayCamera?pt:st;if(!E.frustumCulled||E.intersectsFrustum(Wt)){nt&&rt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(B);let Bt=ht.update(E),Gt=E.material;Gt.visible&&w.push(E,Bt,Gt,ut,rt.z,null,H)}}else if(E.isMesh||E.isLine||E.isPoints){let Wt=H.isArrayCamera?pt:st;if(!E.frustumCulled||E.intersectsFrustum(Wt)){let Bt=ht.update(E),Gt=E.material;if(nt&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),rt.copy(E.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),rt.copy(Bt.boundingSphere.center)),rt.applyMatrix4(E.matrixWorld).applyMatrix4(B)),Array.isArray(Gt)){let Zt=Bt.groups;for(let ee=0,oe=Zt.length;ee<oe;ee++){let Xt=Zt[ee],ae=Gt[Xt.materialIndex];ae&&ae.visible&&w.push(E,Bt,ae,ut,rt.z,Xt,H)}}else Gt.visible&&w.push(E,Bt,Gt,ut,rt.z,null,H)}}}let zt=E.children;for(let Wt=0,Bt=zt.length;Wt<Bt;Wt++)Fa(zt[Wt],H,ut,nt)}function Lc(E,H,ut,nt){let{opaque:ot,transmissive:zt,transparent:Wt}=E;b.setupLightsView(ut),bt===!0&&gt.setGlobalState(C.clippingPlanes,ut),nt&&at.viewport(J.copy(nt)),ot.length>0&&Er(ot,H,ut),zt.length>0&&Er(zt,H,ut),Wt.length>0&&Er(Wt,H,ut),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Dc(E,H,ut,nt){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[nt.id]===void 0){let Xt=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[nt.id]=new Ze(1,1,{generateMipmaps:!0,type:Xt?Sn:tn,minFilter:$n,samples:Math.max(4,Rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let zt=b.state.transmissionRenderTarget[nt.id],Wt=nt.viewport||J;zt.setSize(Wt.z*C.transmissionResolutionScale,Wt.w*C.transmissionResolutionScale);let Bt=C.getRenderTarget(),Gt=C.getActiveCubeFace(),Zt=C.getActiveMipmapLevel();C.setRenderTarget(zt),C.getClearColor(lt),yt=C.getClearAlpha(),yt<1&&C.setClearColor(16777215,.5),C.clear(),j&&U.render(ut);let ee=C.toneMapping;C.toneMapping=Un;let oe=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),b.setupLightsView(nt),bt===!0&&gt.setGlobalState(C.clippingPlanes,nt),Er(E,ut,nt),Ut.updateMultisampleRenderTarget(zt),Ut.updateRenderTargetMipmap(zt),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let ae=0,Ee=H.length;ae<Ee;ae++){let ve=H[ae],{object:xe,geometry:Be,material:qt,group:Xe}=ve;if(qt.side===Te&&xe.layers.test(nt.layers)){let de=qt.side;qt.side=Je,qt.needsUpdate=!0,Nc(xe,ut,nt,Be,qt,Xe),qt.side=de,qt.needsUpdate=!0,Xt=!0}}Xt===!0&&(Ut.updateMultisampleRenderTarget(zt),Ut.updateRenderTargetMipmap(zt))}C.setRenderTarget(Bt,Gt,Zt),C.setClearColor(lt,yt),oe!==void 0&&(nt.viewport=oe),C.toneMapping=ee}function Er(E,H,ut){let nt=H.isScene===!0?H.overrideMaterial:null;for(let ot=0,zt=E.length;ot<zt;ot++){let Wt=E[ot],{object:Bt,geometry:Gt,group:Zt}=Wt,ee=Wt.material;ee.allowOverride===!0&&nt!==null&&(ee=nt),Bt.layers.test(ut.layers)&&Nc(Bt,H,ut,Gt,ee,Zt)}}function Nc(E,H,ut,nt,ot,zt){L!==null&&ot.isNodeMaterial&&L.setObject(E,ot),E.onBeforeRender(C,H,ut,nt,ot,zt),E.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),ot.onBeforeRender(C,H,ut,nt,E,zt),ot.transparent===!0&&ot.side===Te&&ot.forceSinglePass===!1?(ot.side=Je,ot.needsUpdate=!0,C.renderBufferDirect(ut,H,nt,ot,E,zt),ot.side=xi,ot.needsUpdate=!0,C.renderBufferDirect(ut,H,nt,ot,E,zt),ot.side=Te):C.renderBufferDirect(ut,H,nt,ot,E,zt),E.onAfterRender(C,H,ut,nt,ot,zt)}function Uc(E){let H=0;for(let ut of E)ut.texture!==null&&H++;return H}function Cs(E,H,ut){H.isScene!==!0&&(H=tt);let nt=wt.get(E),ot=b.state.lights,zt=b.state.shadowsArray,Wt=ot.state.version,Bt=ct.getParameters(E,ot.state,zt,H,ut,b.state.lightProbeGridArray),Gt=ct.getProgramCacheKey(Bt),Zt=nt.programs;nt.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?H.environment:null,nt.fog=H.fog;let ee=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;nt.envMap=A.get(E.envMap||nt.environment,ee),nt.envMapRotation=nt.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,Zt===void 0&&(E.addEventListener("dispose",re),Zt=new Map,nt.programs=Zt,nt.programVariants=new Map);let oe=Zt.get(Gt);if(oe!==void 0){if(nt.currentProgram===oe&&nt.lightsStateVersion===Wt)return Oc(E,Bt),oe}else Bt.uniforms=ct.getUniforms(E),L!==null&&E.isNodeMaterial&&L.build(E,ut,Bt),E.onBeforeCompile(Bt,C),oe=ct.acquireProgram(Bt,Gt),Zt.set(Gt,oe),nt.uniforms=Bt.uniforms;let Xt=nt.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Xt.clippingPlanes=gt.uniform),Oc(E,Bt),nt.needsLights=Af(E),nt.lightsStateVersion=Wt,nt.needsLights&&(Xt.ambientLightColor.value=ot.state.ambient,Xt.lightProbe.value=ot.state.probe,Xt.sunLights.value=ot.state.sun,Xt.sunLightShadows.value=ot.state.sunShadow,Xt.directionalLights.value=ot.state.directional,Xt.directionalLightShadows.value=ot.state.directionalShadow,Xt.spotLights.value=ot.state.spot,Xt.spotLightShadows.value=ot.state.spotShadow,Xt.rectAreaLights.value=ot.state.rectArea,Xt.ltc_1.value=ot.state.rectAreaLTC1,Xt.ltc_2.value=ot.state.rectAreaLTC2,Xt.pointLights.value=ot.state.point,Xt.pointLightShadows.value=ot.state.pointShadow,Xt.hemisphereLights.value=ot.state.hemi,Xt.sunShadowMatrix.value=ot.state.sunShadowMatrix,Xt.sunShadowCascade.value=ot.state.sunShadowCascade,Xt.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,Xt.spotLightMatrix.value=ot.state.spotLightMatrix,Xt.spotLightMap.value=ot.state.spotLightMap,Xt.pointShadowMatrix.value=ot.state.pointShadowMatrix),nt.numLightProbeGrids=Uc(b.state.lightProbeGridArray),nt.currentProgram=oe,nt.uniformsList=null,oe}function bf(E,H,ut,nt,ot){let zt=wt.get(E),Wt=zt.currentProgram.id+","+nt+","+ot,Bt=zt.programVariants.get(Wt);return Bt===void 0?(Bt=Cs(E,H,ut),zt.programVariants.set(Wt,Bt)):(zt.currentProgram=Bt,zt.uniformsList=null,zt.outputColorSpace=nt,zt.toneMapping=ot),Bt}function Fc(E){if(E.uniformsList===null){let H=E.currentProgram.getUniforms();E.uniformsList=Ms.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function Oc(E,H){let ut=wt.get(E);ut.outputColorSpace=H.outputColorSpace,ut.batching=H.batching,ut.batchingColor=H.batchingColor,ut.instancing=H.instancing,ut.instancingColor=H.instancingColor,ut.instancingMorph=H.instancingMorph,ut.skinning=H.skinning,ut.morphTargets=H.morphTargets,ut.morphNormals=H.morphNormals,ut.morphColors=H.morphColors,ut.morphTargetsCount=H.morphTargetsCount,ut.numClippingPlanes=H.numClippingPlanes,ut.numIntersection=H.numClipIntersection,ut.vertexAlphas=H.vertexAlphas,ut.vertexTangents=H.vertexTangents,ut.toneMapping=H.toneMapping}function wf(E,H,ut,nt,ot){H.isScene!==!0&&(H=tt),Ut.resetTextureUnits();let zt=H.fog,Wt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial?H.environment:null,Bt=it===null?C.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:le.workingColorSpace,Gt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial&&!nt.envMap||nt.isMeshPhongMaterial&&!nt.envMap,Zt=A.get(nt.envMap||Wt,Gt),ee=nt.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,oe=!!ut.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Xt=!!ut.morphAttributes.position,ae=!!ut.morphAttributes.normal,Ee=!!ut.morphAttributes.color,ve=Un;nt.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(ve=C.toneMapping);let xe=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Be=xe!==void 0?xe.length:0,qt=wt.get(nt),Xe=b.state.lights;if(bt===!0&&(Mt===!0||E!==Q)){let be=E===Q&&nt.id===W;gt.setState(nt,E,be)}let de=!1,Si=!1;nt.version===qt.__version?qt.needsLights&&qt.lightsStateVersion!==Xe.state.version||ot.isBatchedMesh&&qt.batching===!1||!ot.isBatchedMesh&&qt.batching===!0||ot.isBatchedMesh&&qt.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&qt.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&qt.instancing===!1||!ot.isInstancedMesh&&qt.instancing===!0||ot.isSkinnedMesh&&qt.skinning===!1||!ot.isSkinnedMesh&&qt.skinning===!0||ot.isInstancedMesh&&qt.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&qt.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&qt.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&qt.instancingMorph===!1&&ot.morphTexture!==null||qt.envMap!==Zt||nt.fog===!0&&qt.fog!==zt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==gt.numPlanes||qt.numIntersection!==gt.numIntersection)||qt.vertexAlphas!==ee||qt.vertexTangents!==oe||qt.morphTargets!==Xt||qt.morphNormals!==ae||qt.morphColors!==Ee||qt.morphTargetsCount!==Be||qt.numLightProbeGrids!==Uc(b.state.lightProbeGridArray)?de=!0:(qt.outputColorSpace!==Bt||qt.toneMapping!==ve)&&(Si=!0):(de=!0,qt.__version=nt.version);let ze=qt.currentProgram;(de===!0||Si===!0)&&(ze=Si===!0?bf(nt,H,ot,Bt,ve):Cs(nt,H,ot),L&&nt.isNodeMaterial&&L.onUpdateProgram(nt,ze,qt));let Cr=!1,ii=!1,bi=!1,he=ze.getUniforms(),Ue=qt.uniforms;if(at.useProgram(ze.program)&&(Cr=!0,ii=!0,bi=!0),nt.id!==W&&(W=nt.id,ii=!0),Cr||Q!==E){at.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),he.setValue(R,"projectionMatrix",E.projectionMatrix),he.setValue(R,"viewMatrix",E.matrixWorldInverse);let Pe=he.map.cameraPosition;Pe!==void 0&&Pe.setValue(R,Z.setFromMatrixPosition(E.matrixWorld)),Rt.logarithmicDepthBuffer&&he.setValue(R,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&he.setValue(R,"isOrthographic",E.isOrthographicCamera===!0),Q!==E&&(Q=E,ii=!0,bi=!0)}if(qt.needsLights&&(Xe.state.sunShadowMap.length>0&&he.setValue(R,"sunShadowMap",Xe.state.sunShadowMap,Ut),Xe.state.directionalShadowMap.length>0&&he.setValue(R,"directionalShadowMap",Xe.state.directionalShadowMap,Ut),Xe.state.spotShadowMap.length>0&&he.setValue(R,"spotShadowMap",Xe.state.spotShadowMap,Ut),Xe.state.pointShadowMap.length>0&&he.setValue(R,"pointShadowMap",Xe.state.pointShadowMap,Ut)),ot.isSkinnedMesh){he.setOptional(R,ot,"bindMatrix"),he.setOptional(R,ot,"bindMatrixInverse");let be=ot.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),he.setValue(R,"boneTexture",be.boneTexture,Ut))}ot.isBatchedMesh&&(he.setOptional(R,ot,"batchingTexture"),he.setValue(R,"batchingTexture",ot._matricesTexture,Ut),he.setOptional(R,ot,"batchingIdTexture"),he.setValue(R,"batchingIdTexture",ot._indirectTexture,Ut),he.setOptional(R,ot,"batchingColorTexture"),ot._colorsTexture!==null&&he.setValue(R,"batchingColorTexture",ot._colorsTexture,Ut));let gn=ut.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&vt.update(ot,ut,ze),(ii||qt.receiveShadow!==ot.receiveShadow)&&(qt.receiveShadow=ot.receiveShadow,he.setValue(R,"receiveShadow",ot.receiveShadow)),(nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial)&&nt.envMap===null&&H.environment!==null&&(Ue.envMapIntensity.value=H.environmentIntensity),Ue.dfgLUT!==void 0&&(Ue.dfgLUT.value=Ax()),ii){if(he.setValue(R,"toneMappingExposure",C.toneMappingExposure),qt.needsLights&&Tf(Ue,bi),zt&&nt.fog===!0&&At.refreshFogUniforms(Ue,zt),At.refreshMaterialUniforms(Ue,nt,q,K,b.state.transmissionRenderTarget[E.id]),qt.needsLights&&qt.numLightProbeGrids>0){let be=_,Pe=0;for(let Gn of b.state.lightProbeGridArray)Gn.texture!==null&&(be.textures[Pe]=Gn.texture,be.min[Pe]=Gn.boundingBox.min,be.max[Pe]=Gn.boundingBox.max,be.resolution[Pe]=Gn.resolution,Pe++);for(let Gn in be)be[Gn].length=Pe;Ue.probesSH.value=be.textures,Ue.probesMin.value=be.min,Ue.probesMax.value=be.max,Ue.probesResolution.value=be.resolution}Ms.upload(R,Fc(qt),Ue,Ut)}if(nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Ms.upload(R,Fc(qt),Ue,Ut),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&he.setValue(R,"center",ot.center),he.setValue(R,"modelViewMatrix",ot.modelViewMatrix),he.setValue(R,"normalMatrix",ot.normalMatrix),he.setValue(R,"modelMatrix",ot.matrixWorld),nt.uniformsGroups!==void 0){let be=nt.uniformsGroups;for(let Pe=0,Gn=be.length;Pe<Gn;Pe++){let zc=be[Pe];Yt.update(zc,ze),Yt.bind(zc,ze)}}return ze}function Tf(E,H){E.ambientLightColor.needsUpdate=H,E.lightProbe.needsUpdate=H,E.sunLights.needsUpdate=H,E.sunLightShadows.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function Af(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(E,H,ut){let nt=wt.get(E);nt.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),wt.get(E.texture).__webglTexture=H,wt.get(E.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:ut,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,H){let ut=wt.get(E);ut.__webglFramebuffer=H,ut.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(E,H=0,ut=0){it=E,V=H,k=ut;let nt=null,ot=!1,zt=!1;if(E){let Bt=wt.get(E);if(Bt.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(R.FRAMEBUFFER,Bt.__webglFramebuffer),J.copy(E.viewport),St.copy(E.scissor),Ct=E.scissorTest,at.viewport(J),at.scissor(St),at.setScissorTest(Ct),W=-1;return}else if(Bt.__webglFramebuffer===void 0)Ut.setupRenderTarget(E);else if(Bt.__hasExternalTextures)Ut.rebindTextures(E,wt.get(E.texture).__webglTexture,wt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ee=E.depthTexture;if(Bt.__boundDepthTexture!==ee){if(ee!==null&&wt.has(ee)&&(E.width!==ee.image.width||E.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ut.setupDepthRenderbuffer(E)}}let Gt=E.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(zt=!0);let Zt=wt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Zt[H])?nt=Zt[H][ut]:nt=Zt[H],ot=!0):E.samples>0&&Ut.useMultisampledRTT(E)===!1?nt=wt.get(E).__webglMultisampledFramebuffer:Array.isArray(Zt)?nt=Zt[ut]:nt=Zt,J.copy(E.viewport),St.copy(E.scissor),Ct=E.scissorTest}else J.copy(F).multiplyScalar(q).floor(),St.copy(X).multiplyScalar(q).floor(),Ct=Y;if(ut!==0&&(nt=O),at.bindFramebuffer(R.FRAMEBUFFER,nt)&&at.drawBuffers(E,nt),at.viewport(J),at.scissor(St),at.setScissorTest(Ct),ot){let Bt=wt.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+H,Bt.__webglTexture,ut)}else if(zt){let Bt=H;for(let Gt=0;Gt<E.textures.length;Gt++){let Zt=wt.get(E.textures[Gt]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Gt,Zt.__webglTexture,ut,Bt)}}else if(E!==null&&ut!==0){let Bt=wt.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Bt.__webglTexture,ut)}W=-1};function Bc(E){let H=wt.get(E);return(H.__readFormat!==E.format||H.__readType!==E.type)&&(H.__readFormat=E.format,H.__readType=E.type,H.__formatReadable=Rt.textureFormatReadable(E.format),H.__typeReadable=Rt.textureTypeReadable(E.type)),H}this.readRenderTargetPixels=function(E,H,ut,nt,ot,zt,Wt,Bt=0){if(!(E&&E.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Wt!==void 0&&(Gt=Gt[Wt],Array.isArray(Gt)&&(Gt=Gt[0])),Gt){at.bindFramebuffer(R.FRAMEBUFFER,Gt);try{let Zt=E.textures[Bt],ee=Zt.format,oe=Zt.type;E.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Bt);let Xt=Bc(Zt);if(Xt.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xt.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-nt&&ut>=0&&ut<=E.height-ot&&R.readPixels(H,ut,nt,ot,Dt.convert(ee),Dt.convert(oe),zt)}finally{let Zt=it!==null?wt.get(it).__webglFramebuffer:null;at.bindFramebuffer(R.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(E,H,ut,nt,ot,zt,Wt,Bt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Wt!==void 0&&(Gt=Gt[Wt],Array.isArray(Gt)&&(Gt=Gt[0])),Gt)if(H>=0&&H<=E.width-nt&&ut>=0&&ut<=E.height-ot){at.bindFramebuffer(R.FRAMEBUFFER,Gt);let Zt=E.textures[Bt],ee=Zt.format,oe=Zt.type;E.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Bt);let Xt=Bc(Zt);if(Xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ae),R.bufferData(R.PIXEL_PACK_BUFFER,zt.byteLength,R.STREAM_READ),R.readPixels(H,ut,nt,ot,Dt.convert(ee),Dt.convert(oe),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let Ee=it!==null?wt.get(it).__webglFramebuffer:null;at.bindFramebuffer(R.FRAMEBUFFER,Ee);let ve=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await eu(R,ve,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ae),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,zt),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(ae),R.deleteSync(ve),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,H=null,ut=0){let nt=Math.pow(2,-ut),ot=Math.floor(E.image.width*nt),zt=Math.floor(E.image.height*nt),Wt=H!==null?H.x:0,Bt=H!==null?H.y:0;Ut.setTexture2D(E,0),R.copyTexSubImage2D(R.TEXTURE_2D,ut,0,0,Wt,Bt,ot,zt),at.unbindTexture()},this.copyTextureToTexture=function(E,H,ut=null,nt=null,ot=0,zt=0){let Wt,Bt,Gt,Zt,ee,oe,Xt,ae,Ee,ve=E.isCompressedTexture?E.mipmaps[zt]:E.image;if(ut!==null)Wt=ut.max.x-ut.min.x,Bt=ut.max.y-ut.min.y,Gt=ut.isBox3?ut.max.z-ut.min.z:1,Zt=ut.min.x,ee=ut.min.y,oe=ut.isBox3?ut.min.z:0;else{let he=Math.pow(2,-ot);Wt=Math.floor(ve.width*he),Bt=Math.floor(ve.height*he),E.isDataArrayTexture?Gt=ve.depth:E.isData3DTexture?Gt=Math.floor(ve.depth*he):Gt=1,Zt=0,ee=0,oe=0}nt!==null?(Xt=nt.x,ae=nt.y,Ee=nt.z):(Xt=0,ae=0,Ee=0);let xe=Dt.convert(H.format),Be=Dt.convert(H.type),qt;H.isData3DTexture?(Ut.setTexture3D(H,0),qt=R.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ut.setTexture2DArray(H,0),qt=R.TEXTURE_2D_ARRAY):(Ut.setTexture2D(H,0),qt=R.TEXTURE_2D),at.activeTexture(R.TEXTURE0),at.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,H.flipY),at.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),at.pixelStorei(R.UNPACK_ALIGNMENT,H.unpackAlignment);let Xe=at.getParameter(R.UNPACK_ROW_LENGTH),de=at.getParameter(R.UNPACK_IMAGE_HEIGHT),Si=at.getParameter(R.UNPACK_SKIP_PIXELS),ze=at.getParameter(R.UNPACK_SKIP_ROWS),Cr=at.getParameter(R.UNPACK_SKIP_IMAGES);at.pixelStorei(R.UNPACK_ROW_LENGTH,ve.width),at.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ve.height),at.pixelStorei(R.UNPACK_SKIP_PIXELS,Zt),at.pixelStorei(R.UNPACK_SKIP_ROWS,ee),at.pixelStorei(R.UNPACK_SKIP_IMAGES,oe);let ii=E.isDataArrayTexture||E.isData3DTexture,bi=H.isDataArrayTexture||H.isData3DTexture;if(E.isDepthTexture){let he=wt.get(E),Ue=wt.get(H),gn=wt.get(he.__renderTarget),be=wt.get(Ue.__renderTarget);at.bindFramebuffer(R.READ_FRAMEBUFFER,gn.__webglFramebuffer),at.bindFramebuffer(R.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Pe=0;Pe<Gt;Pe++)ii&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,wt.get(E).__webglTexture,ot,oe+Pe),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,wt.get(H).__webglTexture,zt,Ee+Pe)),R.blitFramebuffer(Zt,ee,Zt+Wt,ee+Bt,Xt,ae,Xt+Wt,ae+Bt,R.DEPTH_BUFFER_BIT,R.NEAREST);at.bindFramebuffer(R.READ_FRAMEBUFFER,null),at.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(ot!==0||E.isRenderTargetTexture||wt.has(E)){let he=wt.get(E),Ue=wt.get(H);at.bindFramebuffer(R.READ_FRAMEBUFFER,P),at.bindFramebuffer(R.DRAW_FRAMEBUFFER,N);for(let gn=0;gn<Gt;gn++)ii?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,he.__webglTexture,ot,oe+gn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,he.__webglTexture,ot),bi?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ue.__webglTexture,zt,Ee+gn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ue.__webglTexture,zt),ot!==0?R.blitFramebuffer(Zt,ee,Zt+Wt,ee+Bt,Xt,ae,Xt+Wt,ae+Bt,R.COLOR_BUFFER_BIT,R.NEAREST):bi?R.copyTexSubImage3D(qt,zt,Xt,ae,Ee+gn,Zt,ee,Wt,Bt):R.copyTexSubImage2D(qt,zt,Xt,ae,Zt,ee,Wt,Bt);at.bindFramebuffer(R.READ_FRAMEBUFFER,null),at.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else bi?E.isDataTexture||E.isData3DTexture?R.texSubImage3D(qt,zt,Xt,ae,Ee,Wt,Bt,Gt,xe,Be,ve.data):H.isCompressedArrayTexture?R.compressedTexSubImage3D(qt,zt,Xt,ae,Ee,Wt,Bt,Gt,xe,ve.data):R.texSubImage3D(qt,zt,Xt,ae,Ee,Wt,Bt,Gt,xe,Be,ve):E.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,zt,Xt,ae,Wt,Bt,xe,Be,ve.data):E.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,zt,Xt,ae,ve.width,ve.height,xe,ve.data):R.texSubImage2D(R.TEXTURE_2D,zt,Xt,ae,Wt,Bt,xe,Be,ve);at.pixelStorei(R.UNPACK_ROW_LENGTH,Xe),at.pixelStorei(R.UNPACK_IMAGE_HEIGHT,de),at.pixelStorei(R.UNPACK_SKIP_PIXELS,Si),at.pixelStorei(R.UNPACK_SKIP_ROWS,ze),at.pixelStorei(R.UNPACK_SKIP_IMAGES,Cr),zt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&R.generateMipmap(qt),at.unbindTexture()},this.initRenderTarget=function(E){wt.get(E).__webglFramebuffer===void 0&&Ut.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ut.setTextureCube(E,0):E.isData3DTexture?Ut.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ut.setTexture2DArray(E,0):Ut.setTexture2D(E,0),at.unbindTexture()},this.resetState=function(){V=0,k=0,it=null,at.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var ki=n=>Math.min(.73,n-.49);function gr(n,t,e=0){if(n==="B")return[e,1+4*t];if(n==="A"){let r=t*Math.PI;return[2-(2-e)*Math.cos(r),(2-e)*Math.sin(r)]}let i=n==="C"?1:-1,s=t*Math.PI/2;return[2*i-(2*i-e)*Math.cos(s),1+(2-i*e)*Math.sin(s)]}var Ex={A:[0,-1],B:[0,1],C:[1,0],D:[-1,0]};function vi(n,t,e,i){if(n==="A")return[t?4-e:e,1-i];let[s,r]=gr(n,t,e),[o,a]=t?Ex[n]:[0,-1];return[s+o*i,r+a*i]}function oc(n,t){let e=n==="A"?Math.max(0,Math.min(1,(t-.14)/.72)):t;return e*e*(3-2*e)}function wa(n,t){let i=ki(t),s=.115,r=.354,o=[],a=[],c=[],l=[],h=1,f=S=>(o.push(...S),c.push(h,h,h),o.length/3-1);function d(S,D){for(let C=1;C<S.length;C++)a.push(S[C-1],D[C-1],S[C],S[C],D[C-1],D[C])}let g=(S,D)=>d(S.map(f),D.map(f));function m(S,D,C){let I=[S,...D].flat().map(O=>f(C(...O))),L=O=>O.map(P=>new Jt(...P));for(let O of fi.triangulateShape(L(S),D.map(L)))a.push(...O.map(P=>I[P]))}let v=(S,D)=>Array.from({length:33},(C,I)=>{let L=I*Math.PI/32;return[-S*Math.cos(L),t-D*Math.sin(L)]}),u=[[-.982,t],...v(i,i),[.982,t]],p=v(.982,i+s),M=n==="A",T=M?120:48,_=M?T/6:0;function w(S,D){let C=S/T,I=t*(1-oc(n,C));return D.map(([L,O])=>{let[P,N]=gr(n,C,L);return[P,I+O,N]})}function b(S,D){let C;for(let I=D;I<=T-D;I++){let L=w(I,S).map(f);C&&d(C,L),C=L}}b(u,0),b(p,_);for(let S of[0,1]){let D=S?0:t,C=(N,V,k)=>{let[it,W]=vi(n,S,N,k);return[it,D+V,W]},I=N=>(V,k)=>C(V,k,N),L=N=>(V,k)=>C(V,N,k);if(M){let k=function(it,W){let Q=W.map(([yt,mt])=>C(yt,N(yt),mt));g(it,Q);let J=C(W[0][0],0,W[0][1]),St=C(W.at(-1)[0],0,W.at(-1)[1]),Ct=Q.map(f),lt=f(J);for(let yt=1;yt<Ct.length;yt++)a.push(lt,Ct[yt-1],Ct[yt]);a.push(lt,Ct.at(-1),f(St))},N=it=>r+.006+.155*t*(it/.982)**6,V=S?T-_:_;for(let it of[-.982,.982]){let W=[],Q=[];for(let J=0;J<=_;J++)W.push(w(S?T-J:J,[[it,t]])[0]),Q.push([it,1-J/_]);k(W,Q)}k(w(V,p),p.map(([it])=>[it,0])),m([...u,[.982,N(.982)],[.982,0],[-.982,0],[-.982,N(.982)]],[],I(1))}else{g(u.map(N=>I(0)(...N)),u.map(N=>I(1)(...N)));for(let N of[-.982,.982])g([C(N,0,0),C(N,t,0)],[C(N,0,1),C(N,t,1)]);for(let N of[0,1])m([...N?u:p,[.982,0],[-.982,0]],[],I(N))}let O=[-1,1].map(N=>{let V=[[.04,.09],[.89,.1],[.89,.9],[.04,.91]];for(let k=0;k<=12;k++){let it=Math.PI*k/12;V.push([.04+.094*Math.sin(it),.5+.115*Math.cos(it)])}return V.map(([k,it])=>[N*k,it])});m([[-.982,0],[.982,0],[.982,1],[-.982,1]],O,L(0));let P=a.length;for(let N of O){let V=[...N,N[0]];g(V.map(k=>L(0)(...k)),V.map(k=>L(r)(...k))),h=.32,m(N,[],L(r)),h=1}l.push([P,a.length])}let x=new ge;return x.userData.sockets=l,x.setAttribute("position",new ie(o,3)),x.setAttribute("color",new ie(c,3)),x.setIndex(a),x.computeVertexNormals(),x}function ac(n){return(n.turn??{S:0,E:1,N:2,W:3}[n.dir]??(n.k==="E"?3:0))*Math.PI/2}function Ta(n){let t=new Map;return n.map((e,i)=>{let{x:s,z:r,y:o,w:a,d:c,h:l,k:h}=e,f=[],d=[],g=ac(e),m=Math.round(Math.sin(g)),v=Math.round(Math.cos(g));function u(p,M,T=0){let _=[s+v*p+m*M,o+T,r-m*p+v*M];d.push({pos:_,below:t.get(_.join())})}if(a)for(let p=0;p<a;p++)for(let M=0;M<c;M++){let T=[s+p+.5,o,r+M+.5];if(d.push({pos:T,below:t.get(T.join())}),"FKL".includes(h)){let _=[T[0],o+l,T[2]];f.push(_),t.set(_.join(),i)}}else if(h==="E")for(let p of[-.5,.5]){for(let M of[-1.5,1.5])u(p,M),u(M,p);u(2+p,-2.5,1)}else for(let p of[0,1])for(let M of[-.5,.5]){let[T,_]=vi(h,p,M,.5);u(Math.round(T*2)/2,Math.round(_*2)/2,p?0:2)}return{pins:f,holes:d,mates:d.filter(p=>p.below!==void 0)}})}var yi=.315,Xu=.34;function Ts(n,t,e){return n.position.set(t.x+t.w/2,t.y*e,t.z+t.d/2),n.rotation.y=ac(t),n.updateMatrix(),n}function Gi({k:n,w:t,d:e},i,s=!1){if("ABCD".includes(n))return wa(n,i*2);let r=[],o=[],a=[],c=[],l=[],h=[];function f(C){l.push([C,a.length])}let d=(C,I)=>Array.from({length:C+1},(L,O)=>I(O/C)),g=(C,I=1)=>C.map(L=>(r.push(...L),o.push(I,I,I),r.length/3-1));function m(C,I){for(let L=1;L<C.length;L++)a.push(C[L-1],I[L-1],C[L],C[L],I[L-1],I[L])}function v(C,I=1){let L;for(let O of C){let P=g(O,I);L&&m(L,P),L=P}}function u(C,I,L,O=1){let P=[C,...I],N=g(P.flat().map(([it,W])=>[it,L,W]),O),[V,...k]=P.map(it=>it.map(W=>new Jt(...W)));for(let it of fi.triangulateShape(V,k))a.push(...it.map(W=>N[W]))}function p(C,I,L,O=1){for(let P=0;P<C.length;P++){let N=[C[P],C[(P+1)%C.length]];v([I,L].map(V=>N.map(([k,it])=>[k,V,it])),O)}}let M=(C,I,L,O)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([P,N])=>[C+P*L/2,I+N*O/2]),T=(C,I,L)=>d(24,O=>[C+L*Math.cos(O*Math.PI*2),I+L*Math.sin(O*Math.PI*2)]).slice(0,-1);function _(C,I){v(C.map(([L,O])=>[...L,L[0]].map(([P,N])=>[P,O,N])),I)}function w(C,I,L,O,P,N,V=1){let k=M(C,I,L,O);p(k,P,N,V),u(k,[],P,V),u(k,[],N,V)}function b(C,I,L,O,P,N){n==="F"&&h.push({x:C,z:I,r:L-O});let V=T(C,I,L-O),k=T(C,I,L);_([[V,P],[V,N]],.68),_([[k,P],[k,N]],1);for(let it of[P,N])u(k,[V],it)}function x(C,I,L,O,P,N=!1){let V=([Q,J])=>L?[C+Q,I+J]:[C+J,I+Q],k=M(0,0,1.968,.968).map(V),it=[-1,1].map(Q=>[[.038,-.398],[.9,-.398],[.9,.398],[.038,.398],...d(12,J=>[.038+.102*Math.sin(Math.PI*J),.132*Math.cos(Math.PI*J)])].map(([J,St])=>V([Q*J,St])));p(k,O,P),u(k,it,O);let W=a.length;for(let Q of it)p(Q,O,P-.08,.89),u(Q,[],P-.08,.38);f(W),N?S(k,[-.5,.5].map(Q=>V([Q,0])),P):u(k,[],P)}function S(C,I,L){let O=I.map(([P,N])=>T(P,N,Xu));u(C,O,L),I.forEach(([P,N],V)=>{let k=r.length/3,it=T(P,N,Xu-.024);_([[O[V],L],[O[V],L+yi-.024]],.73),_([[O[V],L+yi-.024],[it,L+yi]],.9);let W=r.length/3;u(it,[],L+yi,.86),c.push({x:P,z:N,start:k,cap:W,end:r.length/3})})}if((n==="K"||n==="L")&&x(0,0,t===2,0,i*(n==="K"?2:1),!0),n==="F"){let C=M(0,0,t-.032,e-.032),I=M(0,0,t-.2,e-.2);p(C,0,i),u(C,[I],0);let L=a.length;p(I,0,i-.09),u(I,[],i-.09,.52),f(L);let O=[];for(let N=0;N<t;N++)for(let V=0;V<e;V++)O.push([N-(t-1)/2,V-(e-1)/2]);S(C,O,i);let P=a.length;for(let N=-2;N<=2;N++)for(let V of[-1,1])b(t===6?N:V,t===6?V:N,.36,.075,0,i-.09);w(0,0,t===6?5.8:.08,t===6?.08:5.8,0,i-.09),f(P)}if("GHIJ".includes(n)){let W=function(J,St,Ct,lt,yt){let mt=M(J,St,Ct,lt);u(mt,[],yt);for(let K=0;K<4;K++){let[q,$]=mt[K],[dt,F]=mt[(K+1)%4],X=d(10,Y=>O(q+(dt-q)*Y,$+(F-$)*Y,!0));v([X,X.map(([Y,,st])=>[Y,yt,st])])}},C=i*2,I=ki(C),L=.984,O=(J,St,Ct=!1)=>{let lt=n==="I"?Math.min(Math.abs(J),Math.abs(St)):n==="J"?Math.abs(St):n==="H"?Math.hypot(Math.max(J,0),St):Math.abs(Math.hypot(J+1,St-1)-1),yt=Ct?I+.09:I,mt=C-Math.sqrt(Math.max(0,yt*yt-lt*lt));return[J,Ct?Math.min(mt,C-.11):mt,St]},P=[-L,...d(32,J=>-I*Math.cos(J*Math.PI)),L],N=P.map(J=>P.map(St=>O(St,J)));v(N);for(let J of[N[0],N.at(-1),N.map(St=>St[0]),N.map(St=>St.at(-1))])v([J,J.map(([St,,Ct])=>[St,0,Ct])]);let V=d(24,J=>1.8*(J-.5)),k=V.map(J=>V.map(St=>O(St,J,!0))),it=a.length;v(k,.63);for(let J of[k[0],k.at(-1),k.map(St=>St[0]),k.map(St=>St.at(-1))])v([J,J.map(([St,,Ct])=>[St,0,Ct])],.82);u(M(0,0,2*L,2*L),[M(0,0,1.8,1.8)],0);let Q=.286;h.push({x:0,z:0,r:Q});for(let J of[.36,Q]){let St=T(0,0,J),Ct=[...St,St[0]].map(([lt,yt])=>O(lt,yt,!0));v([Ct,Ct.map(([lt,,yt])=>[lt,0,yt])],J===.36?1:.7)}u(T(0,0,.36),[T(0,0,Q)],0);for(let J of[-1,1]){W(J*.63,0,.54,.073,0),W(0,J*.63,.073,.54,0);for(let St of[-.5,.5])W(St,J*.88,.054,.04,.025),W(J*.88,St,.04,.054,.025)}f(it)}if(n==="E"){let V=function(F,X,Y,st=80,pt=1){let bt=d(st,Mt=>{let B=F+(X-F)*Mt;return Y(Mt).map(([Z,rt])=>[Z*Math.cos(B),rt,Z*Math.sin(B)])});for(let Mt=1;Mt<bt[0].length;Mt++)v(bt.map(B=>[B[Mt-1],B[Mt]]),pt);if(X-F<Math.PI*2)for(let Mt of[0,st]){let B=Y(Mt/st).slice(0,-1).map(rt=>new Jt(...rt)),Z=g(bt[Mt],pt);for(let rt of fi.triangulateShape(B,[]))a.push(...rt.map(tt=>Z[tt]))}},lt=function(F){let X=J(F),Y=St(F),st=X-J(F+1),pt=Math.max(0,(X-N)/st),bt=[[0,0],[.74,.17],[.87,.35],[1,1]];return bt.map(([Mt,B])=>{if(Mt<=pt)return[X-st*Mt,Y-I*B/W];let Z=bt.findIndex(([R])=>R>pt),[rt,tt]=bt[Z-1],[j,et]=bt[Z];return[N,Y-I*(tt+(et-tt)*(pt-rt)/(j-rt))/W]})},C=3*i-ki(2*i),I=Math.min(.46,(C-.45)*.65),L=C-I-.045,O=o.length;for(let F of[-1,1])x(0,F*1.5,!0,0,L),x(F*1.5,0,!1,0,L);let P=o.length;if(x(2,-2.5,!0,i,C-.074),s){let F=new Vt(3055251),X=new Vt(15487782);for(let Y=O;Y<o.length;Y+=3){let st=Y<P?F:X;o[Y]*=st.r,o[Y+1]*=st.g,o[Y+2]*=st.b}}let N=.87;b(0,0,1,1-N,.04,L);let k=2*Math.PI,it=2.984,W=2.1875,Q=192,J=F=>N+(W-F)*(.76-.08*F),St=F=>C-I*F/W,Ct=F=>it-1.03*F*(1-Math.exp(-F*14)),yt=d(Q*W,F=>{let X=W*F,Y=X*k,st=lt(X);return[...st,...st.slice().reverse().map(([bt,Mt])=>[bt,Mt-.092]),st[0]].map(([bt,Mt])=>[bt*Math.cos(Y),Mt,bt*Math.sin(Y)])}),mt=[.84,.55,.32,.42,.65,.65,.65,.55];for(let F=1;F<=mt.length;F++){let X=F===4?yt.slice(Q*(W-1)):F===8?yt.slice(0,Q+1):yt;v(X.map(Y=>[Y[F-1],Y[F]]),mt[F-1])}for(let F=Q*(W-1);F<Q*W;F++){let X=[yt[F][4],yt[F+1][4]];v([X,X.map(([Y,,st])=>[Y,L-.08,st])],.5)}for(let F of[-1,1])w(F*1.28,0,.24,.55,L-.03,L+.11),w(0,F*1.28,.55,.24,L-.03,L+.11);let K=165,q=.235,$=d(K,F=>{let X=F*K/Q,Y=Ct(X),st=St(X)-.09,pt=C+.84;return[[Y,st],[Y,pt],[Y-q,pt],[Y-q,st],[Y,st]].map(([bt,Mt])=>[bt*Math.cos(X*k),Mt,bt*Math.sin(X*k)])});$.push($.at(-1).map(([,F],X)=>[X===2||X===3?1.12:1.34,X===1||X===2?F:C-.09,-it])),$.unshift($[0].map(([F,X])=>[F,X,-it]));for(let F=1;F<=4;F++)v($.map(X=>[X[F-1],X[F]]),F===2?.68:.76);for(let F of[0,$.length-1])v([$[F].slice(0,2),$[F].slice(2,4).reverse()]);for(let F of[0,24,48,72,96,120,K-6])V(k*F/Q,k*(F+6)/Q,X=>{let Y=(F+6*X)/Q,st=J(Y),pt=Ct(Y)-.1,bt=St(Y);return[[st-.02,bt-.09],[st-.02,bt],[pt,bt],[pt,bt-.09],[st-.02,bt-.09]]},6);let dt=[[1.016,-it],[it,-it],[it,0]];for(let F=Q;F>=K;F--){let X=F/Q;dt.push([J(X)*Math.cos(X*k),J(X)*Math.sin(X*k)])}dt.push([1.016,-1.56]),u(dt,[],C,.89),u(dt,[],C-.09),p(dt,C-.09,C)}let D=new ge;return c.length&&(D.userData.studs=c),l.length&&(D.userData.sockets=l),h.length&&(D.userData.bores=h),D.setAttribute("position",new ie(r,3)),D.setAttribute("color",new ie(o,3)),D.setIndex(a),D.computeVertexNormals(),D}var qu={diameter:15,loss:.002,friction:.1,seconds:30},Cx=[315,314,301,282,274,256,255,187,160,156,152,94,93,92,91,23],Yu=[316,...Cx.slice(0,-1)];function Zu(n,t,e){let{frames:i,r:s}=t.result,r=n.children.filter(T=>T.userData.unit!==void 0),o=xr(s,e);n.add(o);let a=new ge().setFromPoints(i.map(T=>new G(...T.p))),c=new Ln(a,new fn({color:16739082,depthTest:!1,transparent:!0,opacity:.8}));c.renderOrder=3,n.add(c);let l=new Ve,h=new Dn(.068,8,6),f=new Ne({color:16746290,depthTest:!1,transparent:!0,opacity:.92}),d;for(let T of i){let _=new G(...T.p);if(d&&d.distanceTo(_)<.43)continue;let w=new ue(h,f);w.position.copy(_),w.userData.time=T.t,w.renderOrder=3,l.add(w),d=_}n.add(l);let g=new G,m=new G,v=new $e,u=t.result.start===187?t.plan[186]:null,p=u?i.find(T=>T.p[1]<u.y*t.unit)?.t:void 0,M=i.map((T,_)=>{let w=Math.max(0,_-19),b=Math.min(i.length-1,_+19);g.set(0,0,0);for(let S=w;S<=b;S++)g.add(m.fromArray(i[S].p));let x=g.clone().multiplyScalar(1/(1+b-w));if(u){let S=p===void 0?0:Math.min(1,Math.max(0,(T.t-p)/.35));x.lerp(m.set(u.x,u.y*t.unit+1,u.z),1-S*S*(3-2*S))}return x});return T=>{let _=Math.min(i.length-1,Math.floor(t.time*120)),w=Math.min(i.length-1,_+1),b=i[_],x=i[w],S=Math.min(1,(t.time-b.t)/(x.t-b.t||1));o.position.fromArray(b.p).lerp(m.fromArray(x.p),S),o.quaternion.fromArray(b.q).slerp(v.fromArray(x.q),S),a.setDrawRange(0,_+1);for(let D of l.children)D.visible=D.userData.time<t.time&&D.position.distanceToSquared(o.position)>s*s;for(let D of r){let C=t.plan[D.userData.unit];D.visible=!t.follow||C.y*t.unit<o.position.y+1.3}t.follow&&T.copy(M[_]).lerp(M[w],S)}}function xr(n,t){let e=new Dn(n,40,28);if(!t)return new ue(e,new $s({color:16742418}));let i=new dn({transparent:!0,vertexShader:`
   varying vec3 local, eye;
   void main(){
    local=normal;
    eye=normalMatrix*normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:`
   varying vec3 local, eye;
   void main(){
    vec3 n=normalize(eye);
    float rim=pow(1.-max(n.z,0.),2.);
    float band=abs(local.y+.42*sin(3.*local.x+1.25*local.z));
    float swirl=1.-smoothstep(.17,.30,band);
    vec3 amber=mix(vec3(.55,.055,.008),vec3(1.,.50,.035),smoothstep(-.48,.5,-n.y));
    vec3 c=mix(amber,vec3(1.,.12,.006),swirl);
    c=mix(c,vec3(.05,.012,.005),sqrt(rim)*.92);
    c+=vec3(1.,.94,.77)*(2.*pow(max(0.,dot(n,normalize(vec3(-.42,.61,.78)))),60.)
       +.85*pow(max(0.,dot(n,normalize(vec3(.42,-.78,.45)))),30.)+.16*rim);
    gl_FragColor=vec4(c,clamp(.68+.31*swirl+rim+c.g*.26,0.,1.));
    #include <colorspace_fragment>
   }`}),s=new ue(e,i);s.renderOrder=5;let r=new ue(e,new Ne({color:16746275,depthFunc:ci,depthWrite:!1,transparent:!0,opacity:.57}));return r.renderOrder=4,s.add(r),s}var lc=class{constructor(){this.id=0,this.object=null,this.z=0,this.renderOrder=0}},_r=class{constructor(){this.id=0,this.v1=new ti,this.v2=new ti,this.v3=new ti,this.normalModel=new G,this.vertexNormalsModel=[new G,new G,new G],this.vertexNormalsLength=0,this.color=new Vt,this.material=null,this.uvs=[new Jt,new Jt,new Jt],this.z=0,this.renderOrder=0}},ti=class{constructor(){this.position=new G,this.positionWorld=new G,this.positionScreen=new fe,this.visible=!0}copy(t){this.positionWorld.copy(t.positionWorld),this.positionScreen.copy(t.positionScreen)}},vr=class{constructor(){this.id=0,this.v1=new ti,this.v2=new ti,this.vertexColors=[new Vt,new Vt],this.material=null,this.z=0,this.renderOrder=0}},yr=class{constructor(){this.id=0,this.object=null,this.x=0,this.y=0,this.z=0,this.rotation=0,this.scale=new Jt,this.material=null,this.renderOrder=0}},Aa=class{constructor(){let t,e,i=0,s,r,o=0,a,c,l=0,h,f,d=0,g,m,v=0,u,p=[],M=[],T={objects:[],lights:[],elements:[]},_=new G,w=new fe,b=new Me(new G(-1,-1,-1),new G(1,1,1)),x=new Me,S=new Array(3),D=new se,C=new se,I=new se,L=new Pn,O=[],P=[],N=[],V=[],k=[],it=[],W=new fe,Q=new fe,J=new fe,St=[],Ct=[null,null,null],lt=[{sign:1},{sign:-1}];function yt(){let B=[],Z=[],rt=[],tt=null,j=new jt;function et(y){tt=y,j.getNormalMatrix(tt.matrixWorld),B.length=0,Z.length=0,rt.length=0}function R(y){let z=y.position,ht=y.positionWorld,ct=y.positionScreen;ht.copy(z).applyMatrix4(u),ct.copy(ht).applyMatrix4(C);let At=1/ct.w;ct.x*=At,ct.y*=At,ct.z*=At,y.visible=ct.x>=-1&&ct.x<=1&&ct.y>=-1&&ct.y<=1&&ct.z>=-1&&ct.z<=1}function _t(y,z,ht){s=F(),s.position.set(y,z,ht),R(s)}function Tt(y,z,ht){B.push(y,z,ht)}function Rt(y,z,ht){Z.push(y,z,ht)}function at(y,z){rt.push(y,z)}function Pt(y,z,ht){return y.visible===!0||z.visible===!0||ht.visible===!0?!0:(S[0]=y.positionScreen,S[1]=z.positionScreen,S[2]=ht.positionScreen,b.intersectsBox(x.setFromPoints(S)))}function wt(y,z,ht){return(ht.positionScreen.x-y.positionScreen.x)*(z.positionScreen.y-y.positionScreen.y)-(ht.positionScreen.y-y.positionScreen.y)*(z.positionScreen.x-y.positionScreen.x)<0}function Ut(y,z){let ht=P[y],ct=P[z];ht.positionScreen.copy(ht.position).applyMatrix4(I),ct.positionScreen.copy(ct.position).applyMatrix4(I),Mt(ht.positionScreen,ct.positionScreen)===!0&&(ht.positionScreen.multiplyScalar(1/ht.positionScreen.w),ct.positionScreen.multiplyScalar(1/ct.positionScreen.w),h=Y(),h.id=tt.id,h.v1.copy(ht),h.v2.copy(ct),h.z=Math.max(ht.positionScreen.z,ct.positionScreen.z),h.renderOrder=tt.renderOrder,h.material=tt.material,tt.material.vertexColors&&(h.vertexColors[0].fromArray(Z,y*3),h.vertexColors[1].fromArray(Z,z*3)),T.elements.push(h))}function A(y,z,ht,ct){let At=P[y],It=P[z],ft=P[ht],gt=At.positionScreen.w,Lt=It.positionScreen.w,U=ft.positionScreen.w,vt=gt*(At.positionScreen.z+1),xt=Lt*(It.positionScreen.z+1),Ft=U*(ft.positionScreen.z+1),Dt=gt*(1-At.positionScreen.z),Nt=Lt*(1-It.positionScreen.z),Yt=U*(1-ft.positionScreen.z);if(vt<0&&xt<0&&Ft<0||Dt<0&&Nt<0&&Yt<0)return;if(vt>=0&&xt>=0&&Ft>=0&&Dt>=0&&Nt>=0&&Yt>=0){if(Pt(At,It,ft)===!1)return;if(ct.side===Te||wt(At,It,ft)===!0){a=X(),a.id=tt.id,a.v1.copy(At),a.v2.copy(It),a.v3.copy(ft),a.z=(At.positionScreen.z+It.positionScreen.z+ft.positionScreen.z)/3,a.renderOrder=tt.renderOrder,_.subVectors(ft.position,It.position),w.subVectors(At.position,It.position),_.cross(w),a.normalModel.copy(_),a.normalModel.applyMatrix3(j).normalize();for(let Et=0;Et<3;Et++){let Ht=a.vertexNormalsModel[Et];Ht.fromArray(B,arguments[Et]*3),Ht.applyMatrix3(j).normalize(),a.uvs[Et].fromArray(rt,arguments[Et]*2)}a.vertexNormalsLength=3,a.material=ct,ct.vertexColors&&a.color.fromArray(Z,y*3),T.elements.push(a)}return}W.set(At.positionScreen.x*gt,At.positionScreen.y*gt,At.positionScreen.z*gt,gt),Q.set(It.positionScreen.x*Lt,It.positionScreen.y*Lt,It.positionScreen.z*Lt,Lt),J.set(ft.positionScreen.x*U,ft.positionScreen.y*U,ft.positionScreen.z*U,U),Ct[0]=W,Ct[1]=Q,Ct[2]=J;let te=bt(Ct);if(!(te<3)){for(let Et=0;Et<te;Et++){let Ht=p[Et],Kt=St[Et];Kt||(Kt=new ti,St[Et]=Kt);let Ot=1/Ht.w;Kt.positionScreen.set(Ht.x*Ot,Ht.y*Ot,Ht.z*Ot,1),Kt.positionWorld.copy(At.positionWorld),Kt.visible=!0}for(let Et=1;Et<te-1;Et++){let Ht=St[0],Kt=St[Et],Ot=St[Et+1];if(ct.side===Te||wt(Ht,Kt,Ot)===!0){a=X(),a.id=tt.id,a.v1.copy(Ht),a.v2.copy(Kt),a.v3.copy(Ot),a.z=(Ht.positionScreen.z+Kt.positionScreen.z+Ot.positionScreen.z)/3,a.renderOrder=tt.renderOrder,_.subVectors(ft.position,It.position),w.subVectors(At.position,It.position),_.cross(w),a.normalModel.copy(_),a.normalModel.applyMatrix3(j).normalize();for(let re=0;re<3;re++){let Ae=a.vertexNormalsModel[re];Ae.fromArray(B,arguments[re]*3),Ae.applyMatrix3(j).normalize(),a.uvs[re].fromArray(rt,arguments[re]*2)}a.vertexNormalsLength=3,a.material=ct,ct.vertexColors&&a.color.fromArray(Z,y*3),T.elements.push(a)}}}}return{setObject:et,projectVertex:R,checkTriangleVisibility:Pt,checkBackfaceCulling:wt,pushVertex:_t,pushNormal:Tt,pushColor:Rt,pushUv:at,pushLine:Ut,pushTriangle:A}}let mt=new yt;function K(B){if(B.visible===!1)return;if(B.isLight)T.lights.push(B);else if(B.isMesh||B.isLine||B.isPoints){if(B.material.visible===!1||B.frustumCulled===!0&&L.intersectsObject(B)===!1)return;q(B)}else if(B.isSprite){if(B.material.visible===!1||B.frustumCulled===!0&&L.intersectsSprite(B)===!1)return;q(B)}let Z=B.children;for(let rt=0,tt=Z.length;rt<tt;rt++)K(Z[rt])}function q(B){t=dt(),t.id=B.id,t.object=B,_.setFromMatrixPosition(B.matrixWorld),_.applyMatrix4(C),t.z=_.z,t.renderOrder=B.renderOrder,T.objects.push(t)}this.projectScene=function(B,Z,rt,tt){c=0,f=0,m=0,T.elements.length=0,B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),D.copy(Z.matrixWorldInverse),C.multiplyMatrices(Z.projectionMatrix,D),L.setFromProjectionMatrix(C),e=0,T.objects.length=0,T.lights.length=0,K(B),rt===!0&&T.objects.sort(pt);let j=T.objects;for(let et=0,R=j.length;et<R;et++){let _t=j[et].object,Tt=_t.geometry;if(mt.setObject(_t),u=_t.matrixWorld,r=0,_t.isMesh){let Rt=_t.material,at=Array.isArray(Rt),Pt=Tt.attributes,wt=Tt.groups;if(Pt.position===void 0)continue;let Ut=Pt.position.array;for(let A=0,y=Ut.length;A<y;A+=3){let z=Ut[A],ht=Ut[A+1],ct=Ut[A+2],At=Tt.morphAttributes.position;if(At!==void 0){let It=Tt.morphTargetsRelative,ft=_t.morphTargetInfluences;for(let gt=0,Lt=At.length;gt<Lt;gt++){let U=ft[gt];if(U===0)continue;let vt=At[gt];It?(z+=vt.getX(A/3)*U,ht+=vt.getY(A/3)*U,ct+=vt.getZ(A/3)*U):(z+=(vt.getX(A/3)-Ut[A])*U,ht+=(vt.getY(A/3)-Ut[A+1])*U,ct+=(vt.getZ(A/3)-Ut[A+2])*U)}}mt.pushVertex(z,ht,ct)}if(Pt.normal!==void 0){let A=Pt.normal.array;for(let y=0,z=A.length;y<z;y+=3)mt.pushNormal(A[y],A[y+1],A[y+2])}if(Pt.color!==void 0){let A=Pt.color.array;for(let y=0,z=A.length;y<z;y+=3)mt.pushColor(A[y],A[y+1],A[y+2])}if(Pt.uv!==void 0){let A=Pt.uv.array;for(let y=0,z=A.length;y<z;y+=2)mt.pushUv(A[y],A[y+1])}if(Tt.index!==null){let A=Tt.index.array;if(wt.length>0)for(let y=0;y<wt.length;y++){let z=wt[y];if(Rt=at===!0?_t.material[z.materialIndex]:_t.material,Rt!==void 0)for(let ht=z.start,ct=z.start+z.count;ht<ct;ht+=3)mt.pushTriangle(A[ht],A[ht+1],A[ht+2],Rt)}else for(let y=0,z=A.length;y<z;y+=3)mt.pushTriangle(A[y],A[y+1],A[y+2],Rt)}else if(wt.length>0)for(let A=0;A<wt.length;A++){let y=wt[A];if(Rt=at===!0?_t.material[y.materialIndex]:_t.material,Rt!==void 0)for(let z=y.start,ht=y.start+y.count;z<ht;z+=3)mt.pushTriangle(z,z+1,z+2,Rt)}else for(let A=0,y=Ut.length/3;A<y;A+=3)mt.pushTriangle(A,A+1,A+2,Rt)}else if(_t.isLine){I.multiplyMatrices(C,u);let Rt=Tt.attributes;if(Rt.position!==void 0){let at=Rt.position.array;for(let Pt=0,wt=at.length;Pt<wt;Pt+=3)mt.pushVertex(at[Pt],at[Pt+1],at[Pt+2]);if(Rt.color!==void 0){let Pt=Rt.color.array;for(let wt=0,Ut=Pt.length;wt<Ut;wt+=3)mt.pushColor(Pt[wt],Pt[wt+1],Pt[wt+2])}if(Tt.index!==null){let Pt=Tt.index.array;for(let wt=0,Ut=Pt.length;wt<Ut;wt+=2)mt.pushLine(Pt[wt],Pt[wt+1])}else{let Pt=_t.isLineSegments?2:1;for(let wt=0,Ut=at.length/3-1;wt<Ut;wt+=Pt)mt.pushLine(wt,wt+1)}}}else if(_t.isPoints){I.multiplyMatrices(C,u);let Rt=Tt.attributes;if(Rt.position!==void 0){let at=Rt.position.array;for(let Pt=0,wt=at.length;Pt<wt;Pt+=3)w.set(at[Pt],at[Pt+1],at[Pt+2],1),w.applyMatrix4(I),$(w,_t,Z)}}else _t.isSprite&&(_t.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,_t.matrixWorld),w.set(u.elements[12],u.elements[13],u.elements[14],1),w.applyMatrix4(C),$(w,_t,Z))}return tt===!0&&T.elements.sort(pt),T};function $(B,Z,rt){let tt=1/B.w;B.z*=tt,B.z>=-1&&B.z<=1&&(g=st(),g.id=Z.id,g.x=B.x*tt,g.y=B.y*tt,g.z=B.z,g.renderOrder=Z.renderOrder,g.object=Z,g.rotation=Z.rotation,g.scale.x=Z.scale.x*Math.abs(g.x-(B.x+rt.projectionMatrix.elements[0])/(B.w+rt.projectionMatrix.elements[12])),g.scale.y=Z.scale.y*Math.abs(g.y-(B.y+rt.projectionMatrix.elements[5])/(B.w+rt.projectionMatrix.elements[13])),g.material=Z.material,T.elements.push(g))}function dt(){if(e===i){let B=new lc;return O.push(B),i++,e++,B}return O[e++]}function F(){if(r===o){let B=new ti;return P.push(B),o++,r++,B}return P[r++]}function X(){if(c===l){let B=new _r;return N.push(B),l++,c++,B}return N[c++]}function Y(){if(f===d){let B=new vr;return V.push(B),d++,f++,B}return V[f++]}function st(){if(m===v){let B=new yr;return k.push(B),v++,m++,B}return k[m++]}function pt(B,Z){return B.renderOrder!==Z.renderOrder?B.renderOrder-Z.renderOrder:B.z!==Z.z?Z.z-B.z:B.id!==Z.id?B.id-Z.id:0}function bt(B){p[0]=B[0],p[1]=B[1],p[2]=B[2];let Z=3,rt=0;for(let tt=0;tt<lt.length;tt++){let j=lt[tt];if(rt=0,Z===0)break;for(let R=0;R<Z;R++){let _t=p[R],Tt=p[(R+1)%Z],Rt=j.sign*_t.z+_t.w,at=j.sign*Tt.z+Tt.w,Pt=Rt>=0,wt=at>=0;if(Pt&&wt)M[rt++]=_t;else if(Pt&&!wt){M[rt++]=_t;let Ut=Rt/(Rt-at),A=it[rt];A||(A=new fe,it[rt]=A),A.lerpVectors(_t,Tt,Ut),M[rt++]=A}else if(!Pt&&wt){let Ut=Rt/(Rt-at),A=it[rt];A||(A=new fe,it[rt]=A),A.lerpVectors(_t,Tt,Ut),M[rt++]=A}}let et=p;p=M,M=et,Z=rt}return Z}function Mt(B,Z){let rt=0,tt=1,j=B.z+B.w,et=Z.z+Z.w,R=-B.z+B.w,_t=-Z.z+Z.w;return j>=0&&et>=0&&R>=0&&_t>=0?!0:j<0&&et<0||R<0&&_t<0?!1:(j<0?rt=Math.max(rt,j/(j-et)):et<0&&(tt=Math.min(tt,j/(j-et))),R<0?rt=Math.max(rt,R/(R-_t)):_t<0&&(tt=Math.min(tt,R/(R-_t))),tt<rt?!1:(B.lerp(Z,rt),Z.lerp(B,1-tt),!0))}}};var Vi=class{constructor(){let t,e,i,s,r,o,a,c,l,h,f,d=0,g=0,m=0,v=null,u=1,p,M,T=this,_=new Nn,w=new Nn,b=new Vt,x=new Vt,S=new Vt,D=new Vt,C=new Vt,I=new Vt,L=new G,O=new G,P=new G,N=new G,V=new jt,k=new se,it=new se,W=[],Q=[],J=[],St=new Aa,Ct=document.createElementNS("http://www.w3.org/2000/svg","svg");this.domElement=Ct,this.autoClear=!0,this.sortObjects=!0,this.sortElements=!0,this.overdraw=.5,this.outputColorSpace=qe,this.info={render:{vertices:0,faces:0}},this.setQuality=function(B){switch(B){case"high":u=1;break;case"low":u=0;break}},this.setClearColor=function(B){I.set(B)},this.setPixelRatio=function(){},this.setSize=function(B,Z){s=B,r=Z,o=s/2,a=r/2,Ct.setAttribute("viewBox",-o+" "+-a+" "+s+" "+r),Ct.setAttribute("width",s),Ct.setAttribute("height",r),_.min.set(-o,-a),_.max.set(o,a)},this.getSize=function(){return{width:s,height:r}},this.setPrecision=function(B){v=B};function lt(){for(d=0;Ct.childNodes.length>0;)Ct.removeChild(Ct.childNodes[0])}function yt(B){return v!==null?B.toFixed(v):B}function mt(B,Z){let rt=B.data.renderOrder!==void 0?B.data.renderOrder:0,tt=Z.data.renderOrder!==void 0?Z.data.renderOrder:0;if(rt!==tt)return rt-tt;{let j=B.data.z!==void 0?B.data.z:0;return(Z.data.z!==void 0?Z.data.z:0)-j}}this.clear=function(){lt(),Ct.style.backgroundColor=I.getStyle(T.outputColorSpace)},this.render=function(B,Z){if(!(Z instanceof Di)){console.error("THREE.SVGRenderer.render: camera is not an instance of Camera.");return}let rt=B.background;rt&&rt.isColor?(lt(),Ct.style.backgroundColor=rt.getStyle(T.outputColorSpace)):this.autoClear===!0&&this.clear(),T.info.render.vertices=0,T.info.render.faces=0,k.copy(Z.matrixWorldInverse),it.multiplyMatrices(Z.projectionMatrix,k),t=St.projectScene(B,Z,this.sortObjects,this.sortElements),e=t.elements,i=t.lights,V.getNormalMatrix(Z.matrixWorldInverse),K(i),m=0;for(let tt=0,j=e.length;tt<j;tt++){let et=e[tt],R=et.material;R===void 0||R.opacity===0||Mt(m++,"element",et,R)}g=0,B.traverseVisible(function(tt){if(tt.isSVGObject){if(L.setFromMatrixPosition(tt.matrixWorld),L.applyMatrix4(it),L.z<-1||L.z>1)return;let j=L.x*o,et=-L.y*a,R=bt(g++);R.node=tt.node,R.x=j,R.y=et,R.z=L.z,R.renderOrder=tt.renderOrder,Mt(m++,"svgObject",R,null)}}),J.length=m,this.sortElements&&g>0&&J.sort(mt),p="",M="";for(let tt=0;tt<m;tt++){let j=J[tt];if(j.type==="svgObject"){st();let et=j.data,R=et.node;R.setAttribute("transform","translate("+et.x+","+et.y+")"),Ct.appendChild(R)}else{let et=j.data,R=j.material;w.makeEmpty(),et instanceof yr?(c=et,c.x*=o,c.y*=-a,$(c,et,R)):et instanceof vr?(c=et.v1,l=et.v2,c.positionScreen.x*=o,c.positionScreen.y*=-a,l.positionScreen.x*=o,l.positionScreen.y*=-a,w.setFromPoints([c.positionScreen,l.positionScreen]),_.intersectsBox(w)===!0&&dt(c,l,R)):et instanceof _r&&(c=et.v1,l=et.v2,h=et.v3,c.positionScreen.x*=o,c.positionScreen.y*=-a,l.positionScreen.x*=o,l.positionScreen.y*=-a,h.positionScreen.x*=o,h.positionScreen.y*=-a,this.overdraw>0&&(X(c.positionScreen,l.positionScreen,this.overdraw),X(l.positionScreen,h.positionScreen,this.overdraw),X(h.positionScreen,c.positionScreen,this.overdraw)),w.setFromPoints([c.positionScreen,l.positionScreen,h.positionScreen]),_.intersectsBox(w)===!0&&F(c,l,h,et,R))}}st()};function K(B){S.setRGB(0,0,0),D.setRGB(0,0,0),C.setRGB(0,0,0);for(let Z=0,rt=B.length;Z<rt;Z++){let tt=B[Z],j=tt.color;tt.isAmbientLight?(S.r+=j.r,S.g+=j.g,S.b+=j.b):tt.isDirectionalLight?(D.r+=j.r,D.g+=j.g,D.b+=j.b):tt.isPointLight&&(C.r+=j.r,C.g+=j.g,C.b+=j.b)}}function q(B,Z,rt,tt){for(let j=0,et=B.length;j<et;j++){let R=B[j],_t=R.color;if(R.isDirectionalLight){let Tt=L.setFromMatrixPosition(R.matrixWorld).sub(O.setFromMatrixPosition(R.target.matrixWorld)).normalize(),Rt=rt.dot(Tt);if(Rt<=0)continue;Rt*=R.intensity,tt.r+=_t.r*Rt,tt.g+=_t.g*Rt,tt.b+=_t.b*Rt}else if(R.isPointLight){let Tt=L.setFromMatrixPosition(R.matrixWorld),Rt=rt.dot(L.subVectors(Tt,Z).normalize());if(Rt<=0||(Rt*=R.distance==0?1:1-Math.min(Z.distanceTo(Tt)/R.distance,1),Rt==0))continue;Rt*=R.intensity,tt.r+=_t.r*Rt,tt.g+=_t.g*Rt,tt.b+=_t.b*Rt}}}function $(B,Z,rt){let tt=Z.scale.x*o,j=Z.scale.y*a;rt.isPointsMaterial&&(tt*=rt.size,j*=rt.size);let et="M"+yt(B.x-tt*.5)+","+yt(B.y-j*.5)+"h"+yt(tt)+"v"+yt(j)+"h"+yt(-tt)+"z",R="";(rt.isSpriteMaterial||rt.isPointsMaterial)&&(R="fill:"+rt.color.getStyle(T.outputColorSpace)+";fill-opacity:"+rt.opacity),Y(R,et)}function dt(B,Z,rt){let tt="M"+yt(B.positionScreen.x)+","+yt(B.positionScreen.y)+"L"+yt(Z.positionScreen.x)+","+yt(Z.positionScreen.y);if(rt.isLineBasicMaterial){let j="fill:none;stroke:"+rt.color.getStyle(T.outputColorSpace)+";stroke-opacity:"+rt.opacity+";stroke-width:"+rt.linewidth+";stroke-linecap:"+rt.linecap;rt.isLineDashedMaterial&&(j=j+";stroke-dasharray:"+rt.dashSize+","+rt.gapSize),Y(j,tt)}}function F(B,Z,rt,tt,j){T.info.render.vertices+=3,T.info.render.faces++;let et="M"+yt(B.positionScreen.x)+","+yt(B.positionScreen.y)+"L"+yt(Z.positionScreen.x)+","+yt(Z.positionScreen.y)+"L"+yt(rt.positionScreen.x)+","+yt(rt.positionScreen.y)+"z",R="";j.isMeshBasicMaterial?(b.copy(j.color),j.vertexColors&&b.multiply(tt.color)):j.isMeshLambertMaterial||j.isMeshPhongMaterial||j.isMeshStandardMaterial?(x.copy(j.color),j.vertexColors&&x.multiply(tt.color),b.copy(S),P.copy(B.positionWorld).add(Z.positionWorld).add(rt.positionWorld).divideScalar(3),q(i,P,tt.normalModel,b),b.multiply(x).add(j.emissive)):j.isMeshNormalMaterial&&(N.copy(tt.normalModel).applyMatrix3(V).normalize(),b.setRGB(N.x,N.y,N.z).multiplyScalar(.5).addScalar(.5)),j.wireframe?R="fill:none;stroke:"+b.getStyle(T.outputColorSpace)+";stroke-opacity:"+j.opacity+";stroke-width:"+j.wireframeLinewidth+";stroke-linecap:"+j.wireframeLinecap+";stroke-linejoin:"+j.wireframeLinejoin:R="fill:"+b.getStyle(T.outputColorSpace)+";fill-opacity:"+j.opacity,Y(R,et)}function X(B,Z,rt){let tt=Z.x-B.x,j=Z.y-B.y,et=tt*tt+j*j;if(et===0)return;let R=rt/Math.sqrt(et);tt*=R,j*=R,Z.x+=tt,Z.y+=j,B.x-=tt,B.y-=j}function Y(B,Z){M===B?p+=Z:(st(),M=B,p=Z)}function st(){p&&(f=pt(d++),f.setAttribute("d",p),f.setAttribute("style",M),Ct.appendChild(f)),p="",M=""}function pt(B){let Z=W[B];return Z===void 0&&(Z=document.createElementNS("http://www.w3.org/2000/svg","path"),u==0&&Z.setAttribute("shape-rendering","crispEdges"),W[B]=Z),Z}function bt(B){let Z=Q[B];return Z===void 0&&(Z={node:null,x:0,y:0,z:0,renderOrder:0},Q[B]=Z),Z}function Mt(B,Z,rt,tt){let j=J[B];return j===void 0?(j={type:Z,data:rt,material:tt},J[B]=j,j):(j.type=Z,j.data=rt,j.material=tt,j)}}};var Ea=class extends ge{constructor(t=new ue,e=new G,i=new Qe,s=new G(1,1,1)){super();let r=[],o=[],a=[],c=new G,l=new jt().getNormalMatrix(t.matrixWorld),h=new se;h.makeRotationFromEuler(i),h.setPosition(e);let f=new se;f.copy(h).invert(),d(),this.setAttribute("position",new ie(r,3)),this.setAttribute("uv",new ie(a,2)),o.length>0&&this.setAttribute("normal",new ie(o,3));function d(){let u=[],p=new G,M=new G,T=t.geometry,_=T.attributes.position,w=T.attributes.normal;if(T.index!==null){let b=T.index;for(let x=0;x<b.count;x++)p.fromBufferAttribute(_,b.getX(x)),w?(M.fromBufferAttribute(w,b.getX(x)),g(u,p,M)):g(u,p)}else{if(_===void 0)return;for(let b=0;b<_.count;b++)p.fromBufferAttribute(_,b),w?(M.fromBufferAttribute(w,b),g(u,p,M)):g(u,p)}u=m(u,c.set(1,0,0)),u=m(u,c.set(-1,0,0)),u=m(u,c.set(0,1,0)),u=m(u,c.set(0,-1,0)),u=m(u,c.set(0,0,1)),u=m(u,c.set(0,0,-1));for(let b=0;b<u.length;b++){let x=u[b];a.push(.5+x.position.x/s.x,.5+x.position.y/s.y),x.position.applyMatrix4(h),r.push(x.position.x,x.position.y,x.position.z),x.normal!==null&&o.push(x.normal.x,x.normal.y,x.normal.z)}}function g(u,p,M=null){p.applyMatrix4(t.matrixWorld),p.applyMatrix4(f),M?(M.applyNormalMatrix(l),u.push(new Mr(p.clone(),M.clone()))):u.push(new Mr(p.clone()))}function m(u,p){let M=[],T=.5*Math.abs(s.dot(p));for(let _=0;_<u.length;_+=3){let w=0,b,x,S,D,C=u[_+0].position.dot(p)-T,I=u[_+1].position.dot(p)-T,L=u[_+2].position.dot(p)-T,O=C>0,P=I>0,N=L>0;switch(w=(O?1:0)+(P?1:0)+(N?1:0),w){case 0:{M.push(u[_]),M.push(u[_+1]),M.push(u[_+2]);break}case 1:{if(O&&(b=u[_+1],x=u[_+2],S=v(u[_],b,p,T),D=v(u[_],x,p,T)),P){b=u[_],x=u[_+2],S=v(u[_+1],b,p,T),D=v(u[_+1],x,p,T),M.push(S),M.push(x.clone()),M.push(b.clone()),M.push(x.clone()),M.push(S.clone()),M.push(D);break}N&&(b=u[_],x=u[_+1],S=v(u[_+2],b,p,T),D=v(u[_+2],x,p,T)),M.push(b.clone()),M.push(x.clone()),M.push(S),M.push(D),M.push(S.clone()),M.push(x.clone());break}case 2:{O||(b=u[_].clone(),x=v(b,u[_+1],p,T),S=v(b,u[_+2],p,T),M.push(b),M.push(x),M.push(S)),P||(b=u[_+1].clone(),x=v(b,u[_+2],p,T),S=v(b,u[_],p,T),M.push(b),M.push(x),M.push(S)),N||(b=u[_+2].clone(),x=v(b,u[_],p,T),S=v(b,u[_+1],p,T),M.push(b),M.push(x),M.push(S));break}case 3:break}}return M}function v(u,p,M,T){let _=u.position.dot(M)-T,w=p.position.dot(M)-T,b=_/(_-w),x=new G(u.position.x+b*(p.position.x-u.position.x),u.position.y+b*(p.position.y-u.position.y),u.position.z+b*(p.position.z-u.position.z)),S=null;return u.normal!==null&&p.normal!==null&&(S=new G(u.normal.x+b*(p.normal.x-u.normal.x),u.normal.y+b*(p.normal.y-u.normal.y),u.normal.z+b*(p.normal.z-u.normal.z))),new Mr(x,S)}}},Mr=class{constructor(t,e=null){this.position=t,this.normal=e}clone(){let t=this.position.clone(),e=this.normal!==null?this.normal.clone():null;return new this.constructor(t,e)}};function cc({render:n,cam:t,renderer:e,scene:i,W:s}){let r=new G;n.loadTrial=({frames:o,r:a})=>{let c=xr(a,e.isWebGLRenderer),l=new Ln(new ge().setFromPoints(o.map(d=>new G(...d.p))),new fn({color:15023632,transparent:!0,depthTest:!1,opacity:.9})),h=new ue(new Ks(1,1.18,48),new Ne({color:1263577,depthTest:!1,transparent:!0}));h.renderOrder=6,i.add(l,c,h);let f=new $e;n.trialFrame=d=>{let g=Math.min(Math.floor(d*120),o.length-1),m=o[g],v=o[g+1]||m,u=Math.min(1,(d-m.t)/(v.t-m.t||1));c.position.fromArray(m.p).lerp(r.fromArray(v.p),u),c.quaternion.fromArray(m.q).slerp(f.fromArray(v.q),u),l.geometry.setDrawRange(0,g+1),h.position.copy(c.position),h.quaternion.copy(t.quaternion),h.scale.setScalar(Math.max(a*1.18,8*(t.right-t.left)/s)),e.render(i,t)}}}var ei=null;function Ju({render:n,objects:t,cam:e,renderer:i,scene:s,h:r,W:o,H:a,options:c}){let l=c.overlay;if(!l)return;let h=Math.min(devicePixelRatio,2),f=l.getContext("2d");l.width=Math.round(o*h),l.height=Math.round(a*h),f.setTransform(h,0,0,h,0,0);let d=new G,g=(K,q,$)=>(d.set(K,$*r,q).project(e),[(d.x+1)*o/2,(1-d.y)*a/2]);n.project=g,cc({render:n,cam:e,renderer:i,scene:s,W:o});let m={hover:"#009dbe",selected:"#164ae0",bad:"#d02236",ok:"#007459",missing:"#ad5100"};function v(K){let q=new Nn;for(let{obj:$}of t)if(K.has($.userData.id)){$.updateMatrixWorld();let dt=$.geometry.boundingBox;for(let F of[dt.min.x,dt.max.x])for(let X of[dt.min.y,dt.max.y])for(let Y of[dt.min.z,dt.max.z])d.set(F,X,Y).applyMatrix4($.matrixWorld).project(e),q.expandByPoint(new Jt((d.x+1)*o/2,(1-d.y)*a/2))}return q.isEmpty()?null:q}n.bounds=v,n.portrait=(K,q)=>{let $=t.find(B=>B.obj.userData.id===K)?.obj;if(!$||!i.isWebGLRenderer)return!1;ei||(ei={renderer:new Ss({antialias:!0,alpha:!0}),scene:new Ri,cam:new Kn(-1,1,1,-1,.1,200),mesh:new ue(void 0,new pn({side:Te,vertexColors:!0}))},ei.scene.add(ei.mesh,...s.children.filter(B=>B.isLight).map(B=>B.clone())));let{mesh:dt,cam:F}=ei,X=q.width,Y=q.height;dt.geometry=$.geometry,dt.geometry.boundingSphere||dt.geometry.computeBoundingSphere(),dt.material.color.copy($.userData.own||$.material.color),dt.quaternion.copy($.quaternion),dt.position.set(0,0,0),dt.updateMatrixWorld();let{center:st,radius:pt}=dt.geometry.boundingSphere,bt=pt*1.02;d.copy(st).applyQuaternion(dt.quaternion),F.quaternion.copy(e.quaternion),F.position.set(0,0,60).applyQuaternion(F.quaternion).add(d),F.left=-bt*Math.max(1,X/Y),F.right=-F.left,F.top=bt*Math.max(1,Y/X),F.bottom=-F.top,F.updateProjectionMatrix(),F.updateMatrixWorld(),ei.renderer.setSize(X,Y,!1),ei.renderer.render(ei.scene,F);let Mt=q.getContext("2d");return Mt.clearRect(0,0,X,Y),Mt.drawImage(ei.renderer.domElement,0,0),!0},n.colors=()=>t.map(({obj:K})=>K.userData.id+":"+K.material.color.getHexString()).join(" "),n.middle=K=>{let q=new Me;for(let{obj:$}of t)K.has($.userData.id)&&q.expandByObject($);return q.getCenter(new G)},n.focus=(K,q)=>{let $=v(K);if(!$)return q;let{x:dt,y:F}=$.getCenter(new Jt),X=$.getSize(new Jt),Y=Math.max(.35,Math.min(20,q*.65*Math.min(o/X.x,a/X.y))),st=c.pan;return st[0]=(st[0]+(dt-o/2)*2/a)*Y/q,st[1]=(st[1]-(F-a/2)*2/a)*Y/q,Y};let u=document.createElement("canvas"),p=u.getContext("2d");u.width=l.width,u.height=l.height;function M(K){let q=K.geometry.attributes.position,$=new se().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(K.matrixWorld),dt=new Float32Array(q.count*2);for(let F=0;F<q.count;F++)d.fromBufferAttribute(q,F).applyMatrix4($),dt[2*F]=(d.x+1)*o/2,dt[2*F+1]=(1-d.y)*a/2;return dt}n.startWindow=()=>{let K=t.filter(({obj:X})=>X.visible).map(({obj:X})=>{let Y=M(X),st=new Nn;for(let pt=0;pt<Y.length;pt+=2)st.expandByPoint(d.set(Y[pt],Y[pt+1],0));return{id:X.userData.id,xy:Y,box:st,index:X.geometry.index.array}}),q=new Nn,$=new Me,dt=new En;function F({xy:X,index:Y}){function st(pt,bt){return pt.set(X[2*bt],X[2*bt+1],0)}for(let pt=0;pt<Y.length;pt+=3)if(st(dt.a,Y[pt]),st(dt.b,Y[pt+1]),st(dt.c,Y[pt+2]),$.intersectsTriangle(dt))return!0;return!1}return(X,Y,st)=>{q.makeEmpty().expandByPoint(X).expandByPoint(Y),$.min.set(q.min.x,q.min.y,-1),$.max.set(q.max.x,q.max.y,1);let pt=new Set(st);for(let bt of K)(q.containsBox(bt.box)||Y.x<X.x&&q.intersectsBox(bt.box)&&F(bt))&&pt.add(bt.id);return pt}};let T=()=>[...e.matrixWorld.elements,e.left,e.right,e.top,e.bottom].join(),_=null;function w(K){let q=T()+"|"+[...K].join();if(_?.key===q)return _;let $=l.width,dt=l.height,F=_?.pixels||new Uint8Array($*dt*4),X=new Ze($,dt),Y=new Set(t.map(Mt=>Mt.obj)),st=s.children.filter(Mt=>Mt.visible&&!Mt.isLight&&(!Y.has(Mt)||K.has(Mt.userData.id))),pt=t.map(({obj:Mt})=>Mt.material);for(let Mt of st)Mt.visible=!1;for(let{obj:Mt}of t){let B=Mt.userData.id;Mt.userData.flat||(Mt.userData.flat=new Ne({side:Te}),Mt.userData.flat.color.setRGB((B&255)/255,(B>>8&255)/255,1,Ci)),Mt.material=Mt.userData.flat}try{i.setRenderTarget(X),i.clear(),i.render(s,e),i.readRenderTargetPixels(X,0,0,$,dt,F)}finally{i.setRenderTarget(null),X.dispose();for(let[Mt,{obj:B}]of t.entries())B.material=pt[Mt];for(let Mt of st)Mt.visible=!0}return _={key:q,pixels:F,at:(Mt,B)=>{let Z=((dt-1-B)*$+Mt)*4;return F[Z+2]>127?F[Z]+F[Z+1]*256:0}}}function b(K,q,$){let dt=Math.max(0,Math.floor(q.min.x*h)),F=Math.max(0,Math.floor(q.min.y*h)),X=Math.min(u.width,Math.ceil(q.max.x*h))-dt,Y=Math.min(u.height,Math.ceil(q.max.y*h))-F;if(X<=0||Y<=0)return!0;let{at:st}=w($),pt=p.createImageData(X,Y),bt=0;for(let Mt=0;Mt<Y;Mt++)for(let B=0;B<X;B++)st(dt+B,F+Mt)===K&&(pt.data[(Mt*X+B)*4+3]=255,bt++);return bt<12*h*h?!1:(p.setTransform(1,0,0,1,0,0),p.clearRect(0,0,u.width,u.height),p.putImageData(pt,dt,F),p.setTransform(h,0,0,h,0,0),!0)}function x(K,q){let $=!i.isWebGLRenderer,dt=K.map(F=>({...F,id:F.obj.userData.id,box:v(new Set([F.obj.userData.id]))})).filter(F=>F.box);if(!$)for(let{obj:F,id:X,box:Y,color:st}of dt){let pt=st===m.selected;if(!pt&&b(X,Y,q))continue;let bt=pt?"#5c93ff":st;I(F,bt),L(Y,bt,1.2,.75)}for(let{obj:F,id:X,box:Y,color:st,width:pt}of dt){if($)I(F,st);else if(!b(X,Y,q)){C++;continue}L(Y,st,pt)}}let S=document.createElement("canvas"),D=S.getContext("2d");S.width=l.width,S.height=l.height,D.setTransform(h,0,0,h,0,0);let C=0;function I(K,q){let $=new Path2D,dt=K.geometry.index.array,F=M(K);for(let X=0;X<dt.length;X+=3){let Y=dt[X]*2,st=dt[X+1]*2,pt=dt[X+2]*2,bt=F[Y],Mt=F[Y+1],B=F[st],Z=F[st+1],rt=F[pt],tt=F[pt+1],j=(B-bt)*(tt-Mt)-(Z-Mt)*(rt-bt);j&&($.moveTo(bt,Mt),j>0?($.lineTo(B,Z),$.lineTo(rt,tt)):($.lineTo(rt,tt),$.lineTo(B,Z)),$.closePath())}p.setTransform(h,0,0,h,0,0),p.clearRect(0,0,o,a),p.fillStyle=q,p.fill($)}function L(K,q,$,dt=1){let F=Math.max(0,Math.floor(K.min.x-8)),X=Math.max(0,Math.floor(K.min.y-8)),Y=Math.min(o,Math.ceil(K.max.x+8))-F,st=Math.min(a,Math.ceil(K.max.y+8))-X;if(Y<=0||st<=0)return;let pt=dt<1?D:f;dt<1&&pt.clearRect(F,X,Y,st);let bt=(Mt,B)=>pt.drawImage(u,F*h,X*h,Y*h,st*h,F+Mt,X+B,Y,st);for(let Mt of[$+1.6,$]){p.globalCompositeOperation="source-in",p.fillStyle=Mt===$?q:"#fff",p.fillRect(F,X,Y,st),p.globalCompositeOperation="source-over";for(let B=0;B<Math.PI*2;B+=.38)bt(Math.cos(B)*Mt,Math.sin(B)*Mt)}pt.globalCompositeOperation="destination-out",bt(0,0),pt.globalCompositeOperation="source-over",dt<1&&(f.globalAlpha=dt,f.drawImage(S,F*h,X*h,Y*h,st*h,F,X,Y,st),f.globalAlpha=1)}function O(K,q,$,dt=[]){f.beginPath();for(let F of K)f.lineTo(...F);f.strokeStyle=q,f.lineWidth=$,f.setLineDash(dt),f.stroke(),f.setLineDash([])}function P(K,q,$,dt,F="#fff"){f.font="bold 13px system-ui",f.textAlign="center",f.textBaseline="middle";let X=f.measureText($).width+16;K=Math.max(X/2+3,Math.min(o-X/2-3,K)),q=Math.max(15,Math.min(a-15,q)),f.beginPath(),f.roundRect(K-X/2,q-12,X,24,9),f.fillStyle=dt,f.fill(),f.lineWidth=2,f.strokeStyle="#fff",f.stroke(),f.fillStyle=F,f.fillText($,K,q)}function N({groups:K,arrow:q,invalid:$,snapped:dt}){let F=o/(e.right-e.left),X=Math.min(9,Math.max(3,F*.26));if(q.length){let st=q.map(([tt,j,et])=>g(tt,j,et+1.6)),[pt,bt]=st.at(-1),[Mt,B]=st.at(-3),Z=Math.atan2(bt-B,pt-Mt),rt=[-1,1].map(tt=>[pt-9*Math.cos(Z+tt*.6),bt-9*Math.sin(Z+tt*.6)]);for(let[tt,j]of[["#fff",6],[$?m.bad:"#1143a2",3]])O(st,tt,j),O([rt[0],[pt,bt],rt[1]],tt,j)}let Y=[];for(let st of K){let pt=$?m.bad:st.supported?m.ok:m.missing,bt=st.points.map(rt=>g(rt.x,rt.z,st.y));for(let[rt,tt]of st.points.entries()){let j=bt[rt],et=$?m.bad:tt.ok?m.ok:m.missing;if(st.y&&!tt.ok&&O([j,g(tt.x,tt.z,0)],et,1.6,[4,4]),f.beginPath(),f.ellipse(...j,X,Math.max(2.8,X*Math.abs(e.matrixWorld.elements[9])),0,0,Math.PI*2),f.fillStyle=$?"#ffced1":tt.ok?"#9effd8":"#ffd28a",f.fill(),f.strokeStyle="#fff",f.lineWidth=4,f.stroke(),f.strokeStyle=et,f.lineWidth=1.8,f.stroke(),$)for(let R of[-1,1])O([[j[0]-4,j[1]+R*4],[j[0]+4,j[1]-R*4]],et,1.7)}let Mt=bt.reduce((rt,tt)=>rt[1]<tt[1]?rt:tt),B=Y.length?1:-1,Z=[Mt[0]+B*32,Mt[1]-32];Y.length&&Math.abs(Y[0][0]-Z[0])<65&&Math.abs(Y[0][1]-Z[1])<28&&(Z[1]=Mt[1]+34),O([Mt,Z],pt,1.4),Y.push([...Z,($?"\xD7":st.supported?"\u2713":"!")+" "+st.y,pt])}for(let st of Y)P(...st);l.dataset.guide=$?"blocked":K.every(st=>st.supported)?"ok":"missing",l.dataset.snapped=dt}let V=l.owner={},k=2,it=null,W="",Q=0;function J(){let K=Math.floor(o/k),q=Math.floor(a/k),$=new Map;if(!i.isWebGLRenderer){for(let{obj:X}of t)if(X.visible){let Y=v(new Set([X.userData.id])).getCenter(new Jt);$.set(X.userData.id,{x:Y.x,y:Y.y,size:400})}return $}let dt=w(new Set),F=X=>dt.at(Math.floor((X%K+.5)*k*h),Math.floor((Math.floor(X/K)+.5)*k*h));for(let X=0;X<K*q;X++){let Y=F(X);if(!Y)continue;$.has(Y)||$.set(Y,{x:0,y:0,size:0,near:1/0});let st=$.get(Y);st.x+=X%K,st.y+=Math.floor(X/K),st.size++}for(let X of $.values())X.mx=X.x/X.size,X.my=X.y/X.size;for(let X=0;X<K*q;X++){let Y=$.get(F(X));if(!Y)continue;let st=X%K,pt=Math.floor(X/K),bt=(st-Y.mx)**2+(pt-Y.my)**2;bt<Y.near&&Object.assign(Y,{near:bt,x:(st+.5)*k,y:(pt+.5)*k})}for(let X of $.values())X.size*=k*k;return $}function St(K,{all:q,kinds:$,kindOf:dt,colors:F}){let X=T();if(W!==X){clearTimeout(Q),l.dataset.numbers="",Q=setTimeout(()=>{l.owner!==V||!c.numbers?.()||(it=J(),W=T(),n.feedback({...mt,force:!0}))},120);return}f.font="700 11px Arial",f.textAlign="center",f.textBaseline="middle";let Y=[],st=bt=>K.has(bt)?1:0,pt=[...it].filter(([bt])=>q||$.has(dt(bt)));for(let[bt,Mt]of pt.sort((B,Z)=>st(Z[0])-st(B[0])||Z[1].size-B[1].size)){let B=f.measureText(bt).width+6;if(!st(bt)&&Mt.size<70||Y.some(tt=>Math.abs(tt.x-Mt.x)<(tt.w+B)/2&&Math.abs(tt.y-Mt.y)<14))continue;Y.push({x:Mt.x,y:Mt.y,w:B}),f.beginPath(),f.roundRect(Mt.x-B/2,Mt.y-7,B,14,4);let Z=F[dt(bt)],rt="LDAG".includes(dt(bt));f.fillStyle=Z,f.fill(),f.lineWidth=K.has(bt)?2:1,f.strokeStyle=K.has(bt)?m.selected:"#fff",f.stroke(),f.fillStyle=rt?"#12313c":"#fff",f.fillText(bt,Mt.x,Mt.y+.5)}l.dataset.numbers=Y.length}function Ct({list:K,colors:q,kindOf:$,named:dt}){let F=new Map,X=(pt,bt)=>w(new Set).at(Math.floor(pt*h),Math.floor(bt*h));for(let pt of K){if(i.isWebGLRenderer&&X(...g(pt.x,pt.z,pt.y))!==(pt.up?pt.below:pt.above))continue;let bt=[pt.up,dt&&pt.other,pt.y].join();(F.get(bt)||F.set(bt,{...pt,cells:[]}).get(bt)).cells.push(pt)}let Y=[...F.values()];for(let pt of Y.sort((bt,Mt)=>bt.up-Mt.up||bt.y-Mt.y)){let bt=new Set(pt.cells.map(rt=>rt.x+","+rt.z)),Mt=new Path2D,B=new Path2D;pt.color=dt?q[$(pt.other)]:"#ff4f9a";for(let{x:rt,z:tt}of pt.cells){let j=(R,_t)=>g(rt+R/2,tt+_t/2,pt.y),et=[[-1,-1],[1,-1],[1,1],[-1,1]].map(R=>j(...R));et.forEach((R,_t)=>_t?Mt.lineTo(...R):Mt.moveTo(...R)),Mt.closePath();for(let[R,[_t,Tt]]of[[0,-1],[1,0],[0,1],[-1,0]].entries())bt.has(rt+_t+","+(tt+Tt))||(B.moveTo(...et[R]),B.lineTo(...et[(R+1)%4]))}let Z=rt=>pt.cells.reduce((tt,j)=>tt+j[rt],0)/pt.cells.length;pt.at=g(Z("x"),Z("z"),pt.y),f.globalAlpha=pt.up?.72:.3,f.fillStyle=pt.color,f.fill(Mt),f.globalAlpha=1,f.setLineDash(pt.up?[]:[5,4]);for(let[rt,tt]of[["#fff",4.5],[pt.color,2]])f.strokeStyle=rt,f.lineWidth=tt,f.stroke(B);f.setLineDash([]),f.globalAlpha=1}let st=[];if(dt)for(let pt of Y){let[bt,Mt]=pt.at,B=([rt,tt])=>rt>24&&rt<o-24&&tt>14&&tt<a-14&&!st.some(j=>Math.abs(j[0]-rt)<48&&Math.abs(j[1]-tt)<26),Z=(pt.up?[[bt,Mt]]:[40,66,92].flatMap(rt=>[0,-44,44].map(tt=>[bt+tt,Mt+rt]))).find(B);Z&&(st.push(Z),pt.up||O([[bt,Mt],Z],pt.color,1.6),P(...Z,(pt.up?"\u2191":"\u2193")+pt.other,pt.color,"LDAG".includes($(pt.other))?"#12313c":"#fff"))}l.dataset.joints=K.length,l.dataset.partners=st.length}let lt=new Vt("#c3cbc8"),yt="",mt=null;n.feedback=({selected:K,hover:q=0,erase:$=!1,fade:dt=[],preview:F=null,transform:X=null,windowing:Y=!1,force:st=!1})=>{let pt=JSON.stringify([[...K],q,$,dt,F?.part,F?.invalid,F?.snapped,X?.center,X?.turns,X?.invalid,Y]);if(!st&&pt===yt)return;yt=pt,mt={selected:K,hover:q,erase:$,fade:dt,preview:F,transform:X,windowing:Y},f.clearRect(0,0,o,a),f.lineJoin=f.lineCap="round",l.dataset.hover=q,l.dataset.guide="",l.dataset.snapped="false",l.dataset.blocked=!!X?.invalid,l.dataset.faded=dt.length;let bt=!1,Mt=!Y&&t.every(({obj:j})=>!j.visible||K.has(j.userData.id))&&c.pivot?.();for(let{obj:j}of t){let et=j.userData.id,R=K.has(et),_t=!K.size||Mt?"":R?"lit":"gray";if((j.userData.look||"")!==_t){let Rt=j.userData.own??=j.material.color.clone();j.material.color.copy(Rt),_t==="gray"&&j.material.color.lerp(lt,.78),j.userData.look=_t,bt=!0}let Tt=dt.includes(et);j.material.transparent!==Tt&&(bt=!0,j.material.transparent=Tt,j.material.opacity=Tt?.16:1,j.material.depthWrite=!Tt)}bt&&i.render(s,e);let B=new Set(dt.filter(j=>!K.has(j)&&j!==q));C=0,x(t.flatMap(({obj:j})=>{let et=j.userData.id;return!Y&&K.has(et)&&c.framed?.()?[{obj:j,color:m.selected,width:3.4}]:et===q&&($||!K.has(et))?[{obj:j,color:$?m.bad:m.hover,width:2.4}]:[]}),B),l.dataset.buried=C;let Z=c.numbers?.();Z&&!Y&&!X?St(K,Z):l.dataset.numbers="";let rt=c.joints?.();l.dataset.joints="",rt&&!Y&&!X&&Ct(rt);let tt=v(K);if(tt&&!rt&&P(tt.max.x+14,tt.min.y-12,"\u2713 "+K.size,m.selected),$&&q){let j=v(new Set([q]));j&&P(j.max.x+12,j.min.y-8,"\xD7",m.bad)}if(F&&N(F),X){let{center:j,invalid:et,group:R}=X,[_t,Tt]=g(j.x,j.z,j.y),Rt=et?m.bad:m.selected;if(l.dataset.guide=et?"blocked":dt.length?"move":"paste",j.y){let at=g(j.x,j.z,0);O([[_t,Tt],at],"#fff",4),O([[_t,Tt],at],Rt,2,[4,3]),O([[at[0]-5,at[1]],[at[0]+5,at[1]]],Rt,2)}for(let[at,Pt]of[["#fff",5],[Rt,2]])O([[_t-10,Tt],[_t+10,Tt]],at,Pt),O([[_t,Tt-10],[_t,Tt+10]],at,Pt);P(_t+54,Tt+23,(et?"\xD7 ":"\u2713 ")+R.length+"   \u2195 "+j.y+"   "+X.turns*90+"\xB0",Rt)}}}var Ku={K:2193792,L:11651907,F:6467186,A:3561905,B:2582461,C:15095868,D:16167215,E:12748615,G:1413997,H:15238693,I:3499694,J:5483978};function Rx(n,t){let e=n.geometry,i=e.userData.studs.filter(h=>t.some(f=>f.x===n.position.x+h.x&&f.z===n.position.z+h.z)),s=e.clone();s.userData={shared:!1},n.geometry=s;let r=s.attributes.color,o=n.material.color.clone();n.material.color.set(16777215);let a=e.attributes.color;for(let h=0;h<r.count;h++){let f=a.getX(h);r.setXYZ(h,o.r*f,o.g*f,o.b*f)}let c=new Vt(16755991),l=new Vt(15754258);return h=>{for(let f of i)for(let d=f.start;d<f.end;d++){let g=h?d<f.cap?l:c:o,m=a.getX(d);r.setXYZ(d,g.r*m,g.g*m,g.b*m)}r.needsUpdate=!0}}function Ix(n,t,e){let i=n.geometry,s=new ge,r=[];for(let[T,_]of i.userData.sockets)for(let w=T;w<_;w++)r.push(i.index.getX(w));s.setIndex(r),s.setAttribute("position",i.attributes.position),s.setAttribute("normal",i.attributes.normal);let o=new pn({side:Te,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),a=new Vt(16761938),c=new Vt(12338949),l=new Vt(9516806),h=i.userData.bores||[],f=new Vt(16751392),d=new Vt(15165449),g=new Vt,m=new ue(s,o),v=n.matrix.clone().invert(),u=new G(.9,2*e+.02,.9),p=new Qe,M=new Ve;for(let T of t){let _=T.clone().applyMatrix4(v);_.y+=e;let w=new Ea(m,_,p,u),{position:b,normal:x}=w.attributes,S=new un(new Float32Array(b.count*3),3);for(let C=0;C<b.count;C++){let I=Xl.clamp((b.getY(C)-_.y+e)/e,0,1),L=Math.abs(x.getY(C));h.some(({x:P,z:N,r:V})=>Math.hypot(b.getX(C)-P,b.getZ(C)-N)<=V+1e-5)?g.copy(l):g.lerpColors(f,d,I),g.lerp(I<.1?a:c,L),S.setXYZ(C,g.r,g.g,g.b)}w.setAttribute("color",S);let D=new ue(w,o);D.raycast=()=>{},M.add(D)}return n.add(M),M.visible=!1,T=>{M.visible=T}}function Px(n,t,{w:e=19,d:i=28}={}){let s=new Ve,r=[],o=[];for(let c=0;c<=e;c++)(c%5&&c!==e?r:o).push(c,0,0,c,0,i);for(let c=0;c<=i;c++)(c%5&&c!==i?r:o).push(0,0,c,e,0,c);for(let c of[r,o]){let l=new ge;l.setAttribute("position",new ie(c,3));let h=new fn({color:6984862,transparent:!0,depthWrite:!1,opacity:c===o?.44:.24});s.add(new ds(l,h))}let a=[];for(let c of n)for(let{pos:[l,h,f]}of t[c-1].holes){if(h!==0)continue;let d=l-.47,g=l+.47,m=f-.47,v=f+.47;a.push(d,0,m,d,0,v,g,0,v,d,0,m,g,0,v,g,0,m)}if(a.length){let c=new ge;c.setAttribute("position",new ie(a,3)),s.add(new ue(c,new Ne({color:16744479})))}return s.position.y=-.015,s}function $u({scene:n,cam:t,renderer:e,el:i,shapes:s,W:r,H:o},a){let{plan:c,dim:l,frame:h,sequence:f,progress:d,sample:g}=a,m=l.thin/l.pitch,v=h.final,u=a.page,p=u||f[d-1]||{ids:[]},M=new Set(v&&d?p.ids:h.ids),T=u?[...u.context,...u.ids]:v?f.slice(0,d||f.length).flatMap(et=>et.ids):h.ids,_=!u&&v&&d>f.length,w=new Set(T),b=u?.down?-1:1,x=[],S=new Me,D=Ta(c),C=[],I=new Map,L=new Map;if(v&&d&&!_&&u?.type!=="where"&&u?.type!=="done")for(let et of u?.down?u.context:M)for(let{pos:[R,_t,Tt],below:Rt}of D[et-1].mates){let at=Rt+1;if(!w.has(at)||M.has(at)===M.has(et))continue;let Pt=new G(R,_t*m,Tt);C.push(Pt),I.has(at)||I.set(at,[]),I.get(at).push(Pt),L.has(et)||L.set(et,[]),L.get(et).push(Pt)}let O=[],P=new gi(16775405,1.6);P.position.set(-5,-9,2),n.add(P);let N=T.map(et=>c[et-1]).find(et=>et.k==="F");function V(et){if(v||g)return 0;let R=et.y-N.y;if(!R)return 0;let _t=!"KL".includes(et.k);return Math.sign(R)*(2.2+Math.abs(R)*.31+(_t?2.1:0))}function k(et){let R=["guide",et.k,et.w,et.d,m].join("/");if(!s.has(R)){let _t=Gi(et,m);_t.userData.shared=!0,_t.computeBoundingBox(),s.set(R,_t)}return s.get(R)}for(let et of T){let R=c[et-1],_t=v&&!_&&!M.has(et),Tt=_t?11716300:Ku[R.k],Rt=new pn({color:Tt,side:Te,vertexColors:!0}),at=Ts(new ue(k(R),Rt),R,m);!_t&&!g&&(R.k==="K"&&Math.floor(R.y/2)%2&&Rt.color.multiplyScalar(.7),"ABCD".includes(R.k)&&et%2&&Rt.color.multiplyScalar(.78),R.k==="L"&&R.y%2&&Rt.color.multiplyScalar(.82)),at.updateMatrix();let Pt=at.geometry.boundingBox.clone().applyMatrix4(at.matrix);M.has(et)&&S.union(Pt),I.has(et)&&O.push(Rx(at,I.get(et))),L.has(et)&&O.push(Ix(at,L.get(et),m)),at.userData.id=et,x.push({obj:at,box:Pt,y:at.position.y,shift:V(R),previous:_t,brick:!!R.w}),n.add(at)}let it=0,W=null,Q=null,J=a.ground,St=null;if(J){St=new ue(new Li(J.w,J.d),new Ne({color:15331302})),St.rotation.x=-Math.PI/2,St.position.set(J.w/2,-.03,J.d/2),n.add(St);let et=[];for(let _t=0;_t<=J.w;_t++)et.push(_t,-.02,0,_t,-.02,J.d);for(let _t=0;_t<=J.d;_t++)et.push(0,-.02,_t,J.w,-.02,_t);let R=new ge;R.setAttribute("position",new ie(et,3)),n.add(new ds(R,new fn({color:12832708})))}let Ct=new Ne({color:14835740}),lt=new Dn(.13,12,8),yt=new ui(.045,.045,.2,8),mt=document.createElement("div");mt.className="assemblyOverlay",i.append(mt),i.dataset.parts=T.length,i.dataset.mounts=C.length;let K=new G,q=new G,$,dt,F,X,Y;function st(et){$.union(et);for(let R of[et.min.x,et.max.x])for(let _t of[et.min.y,et.max.y])for(let Tt of[et.min.z,et.max.z])F.push(new G(R,_t,Tt))}function pt(et){let R=v&&!_&&C.length?2.35*et*b:0;$=new Me,F=[];let _t=a.focus&&v&&!_?S.clone().expandByScalar(2.45):null;for(let{obj:Tt,box:Rt,y:at,shift:Pt,previous:wt,brick:Ut}of x){let A=wt?0:R+Pt*et;Tt.position.y=at+A,!v&&!g&&Tt.scale.setScalar(1-et*(Ut?.021:.033)),Tt.visible=!_t||!wt||Rt.intersectsBox(_t),Tt.visible&&(!_t||!wt)&&st(Rt.clone().translate(q.set(0,A,0)))}if(_t&&st(_t),J&&st(new Me(new G(0,0,0),new G(J.w,J.h||.01,J.d))),!!it!=!!R)for(let Tt of O)Tt(!!R);if(it=R,W&&(n.remove(W),W=null),i.dataset.guides=R?C.length:0,R&&C.length){W=new Ve;let Tt=.2,Rt=.14,at=Math.abs(R),Pt=Math.sign(R);for(let wt of C){let Ut=new ue(lt,Ct);Ut.position.copy(wt),W.add(Ut);for(let A=.12;A<at;A+=Tt+Rt){let y=new ue(yt,Ct),z=Math.min(Tt,at-A);y.scale.y=z/Tt,y.position.set(wt.x,wt.y+Pt*(A+z/2),wt.z),W.add(y)}}n.add(W)}dt=$.getCenter(new G)}let bt=(et,R,_t)=>{let Tt=a.spread;(X!==Tt||Y!==a.focus)&&(pt(Tt),X=Tt,Y=a.focus),a.floorGrid&&!Q&&(Q=Px(u?.type==="done"?[]:M,D,a.grid),n.add(Q)),Q&&(Q.visible=a.floorGrid&&R>0);let Rt=J?Math.max(85,$.getSize(K).length()+5):85,at=a.pivot?.();J&&(t.far=Rt*2),t.position.set(Math.sin(et)*Math.cos(R),Math.sin(R),Math.cos(et)*Math.cos(R)).multiplyScalar(Rt).add(at||dt),t.lookAt(at||dt),t.updateMatrixWorld();let Pt=r/o,wt=1/0,Ut=-1/0,A=1/0,y=-1/0;for(let It of F)K.copy(It).applyMatrix4(t.matrixWorldInverse),wt=Math.min(wt,K.x),Ut=Math.max(Ut,K.x),A=Math.min(A,K.y),y=Math.max(y,K.y);at&&(Ut=y=$.getSize(K).length()/2,wt=A=-Ut);let z=Math.max((Ut-wt)/Pt,y-A)*(g?1.04:1.085)/(2*_t),ht=a.pan||[0,0],ct=(wt+Ut)/2+ht[0]*z,At=(A+y)/2+ht[1]*z;t.left=ct-z*Pt,t.right=ct+z*Pt,t.top=At+z,t.bottom=At-z,t.updateProjectionMatrix(),e.render(n,t)},Mt=new Map;for(let et of T){let R=c[et-1];"KL".includes(R.k)&&Mt.set([R.x,R.z,R.w,R.d,R.y].join("/"),et)}let B=new Ni,Z=[],rt=null,tt=(et,R,_t)=>{rt=[et,R,_t],bt(et,R,_t)};tt.pick=(et,R)=>{for(let at of Z.splice(0))at.emissive.setHex(0);B.setFromCamera(new Jt(et/r*2-1,1-R/o*2),t);let _t=B.intersectObjects(x.filter(at=>at.obj.visible).map(at=>at.obj))[0],Tt=_t&&c[_t.object.userData.id-1],Rt=null;if(Tt&&"KL".includes(Tt.k)){let at=(wt,Ut)=>[wt.x,wt.z,wt.w,wt.d,Ut].join("/"),Pt=[_t.object.userData.id];for(let wt of[-Tt.h,Tt.h])for(let Ut=Tt.y+wt;;Ut+=wt){let A=Mt.get(at(Tt,Ut));if(!A||c[A-1].k!==Tt.k)break;Pt.push(A)}for(let wt of x)Pt.includes(wt.obj.userData.id)&&(wt.obj.material.emissive.setHex(9058816),Z.push(wt.obj.material));Rt={k:Tt.k,n:Pt.length}}return rt&&bt(...rt),Rt},tt.atHeight=(et,R,_t)=>{if(B.setFromCamera(new Jt(et/r*2-1,1-R/o*2),t),Math.abs(B.ray.direction.y)<.001)return null;let Tt=B.ray.intersectPlane(new Ke(new G(0,1,0),-_t*m),K);return Tt&&{x:Tt.x,z:Tt.z,id:0}},a.playback&&cc({render:tt,cam:t,renderer:e,scene:n,W:r}),J&&Ju({render:tt,objects:x,plan:c,cam:t,renderer:e,scene:n,h:m,W:r,H:o,options:a});let j=[];return tt.ghost=(et,R=!1)=>{let _t=Array.isArray(et),Tt=_t?et:et?[et]:[];if(!(!Tt.length&&!j[0]?.visible)){for(let[Rt,at]of Tt.entries()){if(!j[Rt]){let wt=new ue(k(at),new pn({side:Te,transparent:!0,depthWrite:!1,vertexColors:!0}));j.push(wt),n.add(wt)}let Pt=j[Rt];Pt.geometry=k(at),Pt.material.opacity=_t?.48:.38,Pt.material.depthTest=!_t,Pt.material.color.setHex(R?15538213:_t?1085413:Ku[at.k]),Pt.visible=!0,Ts(Pt,at,m)}for(let Rt=Tt.length;Rt<j.length;Rt++)j[Rt].visible=!1;e.render(n,t)}},tt.hit=(et,R)=>{B.setFromCamera(new Jt(et/r*2-1,1-R/o*2),t);let _t=B.intersectObjects([...x.filter(Pt=>Pt.obj.visible).map(Pt=>Pt.obj),...St?[St]:[]]),Tt=_t[0];if(!Tt){if(!St||Math.abs(B.ray.direction.y)<.001)return null;let Pt=B.ray.intersectPlane(new Ke(new G(0,1,0),.03),K);return Pt?{x:Pt.x,z:Pt.z,id:0,outside:!0}:null}let Rt=Tt.point.clone().addScaledVector(B.ray.direction,.03),at=[...new Set(_t.filter(Pt=>Pt.object!==St).map(Pt=>Pt.object.userData.id))];return{x:Rt.x,z:Rt.z,id:Tt.object.userData.id||0,stack:at}},tt}var ln=Uint8Array,As=Uint16Array,Lx=Int32Array,ju=new ln([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Qu=new ln([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Dx=new ln([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),tf=function(n,t){for(var e=new As(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var s=new Lx(e[30]),i=1;i<30;++i)for(var r=e[i];r<e[i+1];++r)s[r]=r-e[i]<<5|i;return{b:e,r:s}},ef=tf(ju,2),nf=ef.b,Nx=ef.r;nf[28]=258,Nx[258]=28;var sf=tf(Qu,0),Ux=sf.b,xS=sf.r,dc=new As(32768);for(pe=0;pe<32768;++pe)ni=(pe&43690)>>1|(pe&21845)<<1,ni=(ni&52428)>>2|(ni&13107)<<2,ni=(ni&61680)>>4|(ni&3855)<<4,dc[pe]=((ni&65280)>>8|(ni&255)<<8)>>1;var ni,pe,Sr=(function(n,t,e){for(var i=n.length,s=0,r=new As(t);s<i;++s)n[s]&&++r[n[s]-1];var o=new As(t);for(s=1;s<t;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(e){a=new As(1<<t);var c=15-t;for(s=0;s<i;++s)if(n[s])for(var l=s<<4|n[s],h=t-n[s],f=o[n[s]-1]++<<h,d=f|(1<<h)-1;f<=d;++f)a[dc[f]>>c]=l}else for(a=new As(i),s=0;s<i;++s)n[s]&&(a[s]=dc[o[n[s]-1]++]>>15-n[s]);return a}),br=new ln(288);for(pe=0;pe<144;++pe)br[pe]=8;var pe;for(pe=144;pe<256;++pe)br[pe]=9;var pe;for(pe=256;pe<280;++pe)br[pe]=7;var pe;for(pe=280;pe<288;++pe)br[pe]=8;var pe,rf=new ln(32);for(pe=0;pe<32;++pe)rf[pe]=5;var pe;var Fx=Sr(br,9,1);var Ox=Sr(rf,5,1),hc=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},wn=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},uc=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},Bx=function(n){return(n+7)/8|0},mc=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new ln(n.subarray(t,e))};var zx=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],mn=function(n,t,e){var i=new Error(t||zx[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,mn),!e)throw i;return i},kx=function(n,t,e,i){var s=n.length,r=i?i.length:0;if(!s||t.f&&!t.l)return e||new ln(0);var o=!e,a=o||t.i!=2,c=t.i;o&&(e=new ln(s*3));var l=function(F){var X=e.length;if(F>X){var Y=new ln(Math.max(X*2,F));Y.set(e),e=Y}},h=t.f||0,f=t.p||0,d=t.b||0,g=t.l,m=t.d,v=t.m,u=t.n,p=s*8;do{if(!g){h=wn(n,f,1);var M=wn(n,f+1,3);if(f+=3,M)if(M==1)g=Fx,m=Ox,v=9,u=5;else if(M==2){var b=wn(n,f,31)+257,x=wn(n,f+10,15)+4,S=b+wn(n,f+5,31)+1;f+=14;for(var D=new ln(S),C=new ln(19),I=0;I<x;++I)C[Dx[I]]=wn(n,f+I*3,7);f+=x*3;for(var L=hc(C),O=(1<<L)-1,P=Sr(C,L,1),I=0;I<S;){var N=P[wn(n,f,O)];f+=N&15;var T=N>>4;if(T<16)D[I++]=T;else{var V=0,k=0;for(T==16?(k=3+wn(n,f,3),f+=2,V=D[I-1]):T==17?(k=3+wn(n,f,7),f+=3):T==18&&(k=11+wn(n,f,127),f+=7);k--;)D[I++]=V}}var it=D.subarray(0,b),W=D.subarray(b);v=hc(it),u=hc(W),g=Sr(it,v,1),m=Sr(W,u,1)}else mn(1);else{var T=Bx(f)+4,_=n[T-4]|n[T-3]<<8,w=T+_;if(w>s){c&&mn(0);break}a&&l(d+_),e.set(n.subarray(T,w),d),t.b=d+=_,t.p=f=w*8,t.f=h;continue}if(f>p){c&&mn(0);break}}a&&l(d+131072);for(var Q=(1<<v)-1,J=(1<<u)-1,St=f;;St=f){var V=g[uc(n,f)&Q],Ct=V>>4;if(f+=V&15,f>p){c&&mn(0);break}if(V||mn(2),Ct<256)e[d++]=Ct;else if(Ct==256){St=f,g=null;break}else{var lt=Ct-254;if(Ct>264){var I=Ct-257,yt=ju[I];lt=wn(n,f,(1<<yt)-1)+nf[I],f+=yt}var mt=m[uc(n,f)&J],K=mt>>4;mt||mn(3),f+=mt&15;var W=Ux[K];if(K>3){var yt=Qu[K];W+=uc(n,f)&(1<<yt)-1,f+=yt}if(f>p){c&&mn(0);break}a&&l(d+131072);var q=d+lt;if(d<W){var $=r-W,dt=Math.min(W,q);for($+d<0&&mn(3);d<dt;++d)e[d]=i[$+d]}for(;d<q;++d)e[d]=e[d-W]}}t.l=g,t.p=St,t.b=d,t.f=h,g&&(h=1,t.m=v,t.d=m,t.n=u)}while(!h);return d!=e.length&&o?mc(e,0,d):e.subarray(0,d)};var Gx=new ln(0);var Bn=function(n,t){return n[t]|n[t+1]<<8},Tn=function(n,t){return(n[t]|n[t+1]<<8|n[t+2]<<16|n[t+3]<<24)>>>0},fc=function(n,t){return Tn(n,t)+Tn(n,t+4)*4294967296};function Vx(n,t){return kx(n,{i:2},t&&t.out,t&&t.dictionary)}var pc=typeof TextDecoder<"u"&&new TextDecoder,Hx=0;try{pc.decode(Gx,{stream:!0}),Hx=1}catch{}var Wx=function(n){for(var t="",e=0;;){var i=n[e++],s=(i>127)+(i>223)+(i>239);if(e+s>n.length)return{s:t,r:mc(n,e-1)};s?s==3?(i=((i&15)<<18|(n[e++]&63)<<12|(n[e++]&63)<<6|n[e++]&63)-65536,t+=String.fromCharCode(55296|i>>10,56320|i&1023)):s&1?t+=String.fromCharCode((i&31)<<6|n[e++]&63):t+=String.fromCharCode((i&15)<<12|(n[e++]&63)<<6|n[e++]&63):t+=String.fromCharCode(i)}};function Xx(n,t){if(t){for(var e="",i=0;i<n.length;i+=16384)e+=String.fromCharCode.apply(null,n.subarray(i,i+16384));return e}else{if(pc)return pc.decode(n);var s=Wx(n),r=s.s,e=s.r;return e.length&&mn(8),r}}var qx=function(n,t){return t+30+Bn(n,t+26)+Bn(n,t+28)},Yx=function(n,t,e){var i=Bn(n,t+28),s=Xx(n.subarray(t+46,t+46+i),!(Bn(n,t+8)&2048)),r=t+46+i,o=Tn(n,t+20),a=e&&o==4294967295?Zx(n,r):[o,Tn(n,t+24),Tn(n,t+42)],c=a[0],l=a[1],h=a[2];return[Bn(n,t+10),c,l,s,r+Bn(n,t+30)+Bn(n,t+32),h]},Zx=function(n,t){for(;Bn(n,t)!=1;t+=4+Bn(n,t+2));return[fc(n,t+12),fc(n,t+4),fc(n,t+20)]};function of(n,t){for(var e={},i=n.length-22;Tn(n,i)!=101010256;--i)(!i||n.length-i>65558)&&mn(13);var s=Bn(n,i+8);if(!s)return{};var r=Tn(n,i+16),o=r==4294967295||s==65535;if(o){var a=Tn(n,i-12);o=Tn(n,a)==101075792,o&&(s=Tn(n,a+32),r=Tn(n,a+48))}for(var c=t&&t.filter,l=0;l<s;++l){var h=Yx(n,r,o),f=h[0],d=h[1],g=h[2],m=h[3],v=h[4],u=h[5],p=qx(n,u);r=v,(!c||c({name:m,size:d,originalSize:g,compression:f}))&&(f?f==8?e[m]=Vx(n.subarray(p,p+d),{out:new ln(g)}):mn(14,"unknown compression type "+f):e[m]=mc(n,p,p+d))}return e}var Cc={};Cf(Cc,{DIR:()=>Oe,KINDS:()=>Wi,KIND_COLORS:()=>t_,TOKENS:()=>xc,addPillars:()=>l_,build:()=>bc,cells:()=>nn,check:()=>Ar,count:()=>Da,dishCells:()=>La,dishFeet:()=>Pa,dishInlet:()=>Hi,drop:()=>e_,editParts:()=>a_,extendTrack:()=>f_,fitsTable:()=>vc,isFinish:()=>c_,layTrack:()=>Sc,links:()=>$x,make:()=>jx,materialsFor:()=>i_,moveGuide:()=>o_,numberText:()=>p_,partNumbers:()=>d_,pasteGuide:()=>gf,pasteParts:()=>_f,place:()=>Ia,placementGuide:()=>n_,planOf:()=>df,portKey:()=>Es,railEnds:()=>We,readCourse:()=>m_,remaining:()=>s_,routeOf:()=>h_,shortage:()=>Ac,tableFor:()=>r_,trackCells:()=>ff,trialStart:()=>Mf});var Oe={S:[0,1],E:[1,0],N:[0,-1],W:[-1,0]},en=(n,t)=>Object.keys(Oe).find(e=>Oe[e][0]===n&&Oe[e][1]===t),wr=([n,t])=>[t,-n],gc=([n,t])=>[-t,n],Ca=([n,t])=>[-n,-t],Tr={W:0,E:2,S:1,N:3,WS:0,WN:3,EN:2,ES:1,WE:0,NS:1,WNES:0},Es=n=>Object.keys(Tr).find(t=>t.length===n.length&&[...t].sort().join("")===[...n].sort().join("")),nn=(n,t,e,i)=>Array.from({length:e*i},(s,r)=>[n+r%e,t+Math.floor(r/e)]),xc={B:"\u76F4\u7DDA\u30EC\u30FC\u30EB",C:"\u5DE6\u30AB\u30FC\u30D6\u306E\u30EC\u30FC\u30EB",D:"\u53F3\u30AB\u30FC\u30D6\u306E\u30EC\u30FC\u30EB",A:"\u5DE6\u307E\u308F\u308A\u306E\u534A\u5186\u30EC\u30FC\u30EB",J:"\u307E\u3063\u3059\u3050\u306A\u6E9D",GL:"\u5DE6\u306B\u66F2\u304C\u308B\u6E9D",GR:"\u53F3\u306B\u66F2\u304C\u308B\u6E9D",I:"\u5341\u5B57\u306E\u6E9D\uFF08\u76F4\u9032\uFF09",H:"\u884C\u304D\u6B62\u307E\u308A\u306E\u6E9D\uFF08\u30B4\u30FC\u30EB\uFF09",E:"\u3046\u305A\u76BF\uFF08\u4E0B\u304B\u3089\u76F4\u9032\uFF09",EL:"\u3046\u305A\u76BF\uFF08\u4E0B\u304B\u3089\u5DE6\u3078\uFF09",ER:"\u3046\u305A\u76BF\uFF08\u4E0B\u304B\u3089\u53F3\u3078\uFF09",EB:"\u3046\u305A\u76BF\uFF08\u4E0B\u304B\u3089\u624B\u524D\u3078\u623B\u308B\uFF09"},yc=n=>n[0]==="E";function Jx(n,t,e,i,s){return{k:n,x:t,z:e,y:i-2,w:0,d:0,h:4,dir:s}}function Mc(n){let[t,e]=Oe[n.dir];return(i,s=0)=>{let[r,o]=gr(n.k,i,s);return[n.x+t*o+e*r,n.z+e*o-t*r,n.y+2*(1-oc(n.k,i))]}}function We(n){let[t,e]=Oe[n.dir],i=n.k==="D"?-1:1,s=Mc(n);return[0,1].map(r=>{let[o,a,c]=s(r).map(Math.round),[l,h]=r?n.k==="B"?[t,e]:n.k==="A"?[-t,-e]:[e*i,-t*i]:[-t,-e],f=n.k==="A"?[o,a]:[o+l,a+h],d=[-.5,.5].map(g=>{let[m,v]=vi(n.k,r,g,.5);return[Math.floor(n.x+t*v+e*m),Math.floor(n.z+e*v-t*m)]});return{face:f,y:c,out:[l,h],sockets:d}})}function af(n){let{sockets:t,y:e,out:[i,s]}=We(n)[0];return t.map(([r,o])=>[r-i,o-s,e-1])}var lf=n=>n.turn??3;function Ra(n,t,e){let i=lf(n)*Math.PI/2,s=Math.round(Math.sin(i)),r=Math.round(Math.cos(i));return[n.x+r*t+s*e,n.z-s*t+r*e]}function Pa(n){let t=[];for(let e of[-.5,.5])for(let i of[-1.5,1.5])t.push(Ra(n,e,i),Ra(n,i,e));return t.map(([e,i])=>[Math.floor(e),Math.floor(i)])}function Hi(n){let t=Ra(n,2,-3),[e,i]=Ra(n,2,-2);return{face:t,y:n.y+1,out:[t[0]-e,t[1]-i]}}function La(n){return nn(n.x-3,n.z-3,6,6).filter(([t,e])=>!((t===n.x-3||t===n.x+2)&&(e===n.z-3||e===n.z+2)))}function zn(n){return[...n.ports].map(t=>({face:[n.x+1+Oe[t][0],n.z+1+Oe[t][1]],y:n.y,out:Oe[t]}))}var cf=n=>n.reduce((t,e)=>t+("ABCD".includes(e)?2:yc(e)?5:0),0);function Sc(n){let t=n.route.map(a=>String(a).toUpperCase());for(let a of t)if(!xc[a])throw Error("\u77E5\u3089\u306A\u3044\u90E8\u54C1\u3067\u3059: "+a+"\uFF08\u4F7F\u3048\u308B\u306E\u306F "+Object.keys(xc).join(" ")+"\uFF09");let e=1+cf(t)+(n.lift||0),[i,s]=[n.start?.x||0,n.start?.z||0],r=Oe[n.start?.dir||"S"];if(!r)throw Error("\u5411\u304D\u306F N E S W \u306E\u3069\u308C\u304B\u3067\u3059");let o=[];for(let[a,c]of t.entries())if("ABCD".includes(c)){let l=Jx(c,i,s,e,en(...r)),h=We(l)[1];o.push(l),[i,s]=h.face,r=h.out,e=h.y}else if(yc(c)){let l={k:"E",x:0,z:0,y:e-1,w:0,d:0,h:4};l.turn=[0,1,2,3].find(d=>{let{out:g}=Hi({...l,turn:d});return g[0]===-r[0]&&g[1]===-r[1]});let{face:h}=Hi(l);l.x=i-h[0],l.z=s-h[1],r=c==="EL"?wr(r):c==="ER"?gc(r):c==="EB"?Ca(r):r,e-=5;let f=Es(en(...r));o.push(l,{k:"H",x:l.x-1,z:l.z-1,y:e,w:2,d:2,h:2,ports:f,turn:Tr[f]}),i=l.x+r[0],s=l.z+r[1]}else{let l=c==="GL"?wr(r):c==="GR"?gc(r):r,h=c==="I"?"WNES":c==="H"?en(...Ca(r)):en(...Ca(r))+en(...l),f=Es(h),d=c[0];if(o.push({k:d,x:i+r[0]-1,z:s+r[1]-1,y:e,w:2,d:2,h:2,ports:f,turn:Tr[f]}),c==="H"&&a<t.length-1)throw Error("\u884C\u304D\u6B62\u307E\u308A\u306E\u6E9D\u306E\u3042\u3068\u306B\u306F\u7D9A\u3051\u3089\u308C\u307E\u305B\u3093");i+=r[0]+l[0],s+=r[1]+l[1],r=l}return o[0].start=!0,o}function hf(n){let t=new Map,e=Mc(n);for(let i=1;i<60;i++)for(let s=-.96;s<=.97;s+=.08){let[r,o,a]=e(i/60,s),c=Math.floor(r),l=Math.floor(o),h=(1.25-(.73+.115)*Math.sqrt(1-(s/.982)**2))/.625;for(let f=Math.floor(a+h);f<a+1.98;f++)t.set([c,l,f].join(),[c,l,f])}return[...t.values()]}var uf=n=>We(n).flatMap(t=>t.sockets.flatMap(([e,i])=>[[e,i,t.y],[e,i,t.y+1]]));function ff(n){return n.k==="E"?[0,1,2,3].flatMap(t=>La(n).map(([e,i])=>[e,i,n.y+t])):n.w?[0,1].flatMap(t=>nn(n.x,n.z,n.w,n.d).map(([e,i])=>[e,i,n.y+t])):[...hf(n),...uf(n)]}function Kx(n,t,e,i){let s=n.y-1,r=n.cells.reduce((l,h)=>l+h[0]+.5,0)/n.cells.length,o=n.cells.reduce((l,h)=>l+h[1]+.5,0)/n.cells.length,a=([l,h])=>{for(let f=1;f<s;f++)if(e.has([l,h,f].join()))return!1;return!0},c=null;if(s<2)return null;for(let[l,h]of[[6,4],[4,6]])for(let f=0;f<l;f++)for(let d=0;d<h;d++){let g=n.x-f,m=n.z-d,v=nn(g,m,l,h),u=_=>_.every(([w,b])=>w>=g&&w<g+l&&b>=m&&b<m+h);if(!u(n.cells)||v.some(([_,w])=>e.has([_,w,s].join())||i.has([_,w,s].join())))continue;let p=new Set(v.filter(a).map(String)),M=[];for(let[_,w]of v)for(let b of[!0,!1]){let x=[[_,w],b?[_+1,w]:[_,w+1]];x.every(S=>p.has(String(S)))&&M.push({cells:x,x:_,z:w,y:s,wide:b,u:_+(b?1:.5)-r,v:w+(b?.5:1)-o})}let T=t.filter(_=>_!==n&&_.y===n.y&&u(_.cells)).length;for(let[_,w]of M.entries())for(let b of M.slice(_+1)){if(w.u*b.u+w.v*b.v>=0||w.cells.some(S=>b.cells.some(D=>D[0]===S[0]&&D[1]===S[1])))continue;let x=Math.hypot(w.u,w.v)+Math.hypot(b.u,b.v)-20*T;(!c||x<c.score)&&(c={score:x,board:{k:"F",x:g,z:m,y:s,w:l,d:h,h:1},legs:[w,b]})}}return c}function bc(n){let t=Sc(n),e=[],i=new Set,s=new Set;for(let _ of t){let w=ff(_);if("ABCD".includes(_.k))for(let b of af(_))s.add(b.join());for(let b of w)i.add(b.join());if(_.k!=="E")for(let[b,x,S]of w)s.add([b,x,S+1].join())}let r=t.flatMap(_=>Ec(_,t)),o=[],a=new Map,c=[],l=_=>{for(let[w,b]of _.cells){a.set(w+","+b,[w,b]);for(let x=1;x<_.y;x++)i.add([w,b,x].join())}c.push(...vf(_,1))},h=r.filter(_=>{let w=_.cells.every(([b,x])=>{for(let S=1;S<_.y;S++)if(i.has([b,x,S].join()))return!1;return!0});return w||o.push(_),w});for(let _ of h)l(_);let f=[];for(let _ of o.sort((w,b)=>w.y-b.y)){if(f.some(b=>b.y===_.y-1&&_.cells.every(([x,S])=>x>=b.x&&x<b.x+b.w&&S>=b.z&&S<b.z+b.d)))continue;let w=Kx(_,o,i,s);if(!w){e.push("\u67F1\u304C\u7ACB\u3066\u3089\u308C\u307E\u305B\u3093\uFF08\u4E0A\u306E\u9053\u306E\u771F\u4E0B\u306B\u4E0B\u306E\u9053\u304C\u3042\u308A\u307E\u3059\uFF09 "+_.cells[0]);continue}for(let b of w.legs)l(b);for(let[b,x]of nn(w.board.x,w.board.z,w.board.w,w.board.d))i.add([b,x,w.board.y].join());f.push(w.board)}let d=null;for(let[_,w]of[[6,4],[4,6]])for(let b=0;b<_;b++)for(let x=0;x<w;x++){let S=new Set([...a.values()].map(([D,C])=>Math.floor((D-b)/_)+","+Math.floor((C-x)/w)));(!d||S.size<d.set.size)&&(d={set:S,w:_,d:w,ox:b,oz:x})}let g=[...d.set].map(_=>_.split(",").map(Number)).map(([_,w])=>({k:"F",x:d.ox+_*d.w,z:d.oz+w*d.d,y:0,w:d.w,d:d.d,h:1})),m=[...g,...[...c,...f].sort((_,w)=>_.y-w.y),...[...t].sort((_,w)=>_.y-w.y)],v=Math.min(...g.map(_=>_.x)),u=Math.min(...g.map(_=>_.z)),p=m.map(_=>({phase:1,..._,x:_.x-v,z:_.z-u})),M=0,T=n.route.map(_=>yc(String(_).toUpperCase())?[t[M++],t[M++]]:[t[M++]]).map(_=>_.map(w=>m.indexOf(w)+1));return{plan:p,errors:e,steps:T}}function wc(n,t){return(n.w?[{sockets:nn(n.x,n.z,n.w,n.d),y:n.y,min:n.k==="F"?2:1}]:n.k==="E"?[{sockets:Pa(n),y:n.y,min:4}]:We(n)).map(({sockets:i,y:s,min:r=2})=>{let o=i.map(([c,l])=>({x:c+.5,z:l+.5,ok:s===0||"KLF".includes(t(c,l,s-1)?.k||"-")})),a=o.filter(c=>c.ok).length;return{points:o,y:s,count:a,supported:a>=r}})}function $x(n){let t=new Map,e=[];for(let[i,s]of n.entries())if("KLF".includes(s.k))for(let[r,o]of nn(s.x,s.z,s.w,s.d))t.set([r+.5,o+.5,s.y+s.h].join(),i+1);for(let[i,s]of n.entries())for(let{points:r,y:o}of wc(s,()=>null))for(let{x:a,z:c}of r){let l=t.get([a,c,o].join());l&&e.push({above:i+1,below:l,x:a,z:c,y:o})}return e}function Ar(n,{start:t=null}={}){let e=[],i=[],s=new Map,r=[],o=[],a=new Set,c=[],l=(m,v,u)=>s.get([m,v,u].join()),h=m=>m.k+" "+[m.x,m.z,m.y];for(let m of n)if(m.w){let v=nn(m.x,m.z,m.w,m.d);for(let[u,p]of v)for(let M=m.y;M<m.y+m.h;M++)l(u,p,M)&&e.push("\u90E8\u54C1\u304C\u91CD\u306A\u3063\u3066\u3044\u307E\u3059 "+h(m)+" \u3068 "+h(l(u,p,M))),s.set([u,p,M].join(),m);if(m.ports)for(let u of zn(m))r.push({...u,part:m})}else if(m.k==="E"){for(let[v,u]of La(m))for(let p=m.y;p<m.y+4;p++)l(v,u,p)&&e.push("\u90E8\u54C1\u304C\u91CD\u306A\u3063\u3066\u3044\u307E\u3059 "+h(m)+" \u3068 "+h(l(v,u,p))),s.set([v,u,p].join(),m);r.push({...Hi(m),part:m}),c.push(m)}else if("ABCD".includes(m.k)){for(let v of We(m)){for(let u of v.sockets){let p=[...u,v.y].join();a.has(p)&&e.push("\u30EC\u30FC\u30EB\u306E\u53D6\u308A\u4ED8\u3051\u4F4D\u7F6E\u304C\u91CD\u306A\u3063\u3066\u3044\u307E\u3059 "+h(m)),a.add(p)}r.push({...v,part:m})}o.push(m)}let f=new Map;for(let m of o){for(let v of af(m)){let u=l(...v);u&&"FKL".includes(u.k)&&u.y+u.h===v[2]+1&&e.push("\u4E0B\u308A\u5074\u306E\u7A81\u8D77\u306B\u5F53\u305F\u3063\u3066\u5742\u304C\u6D6E\u304D\u307E\u3059\u3002\u9AD8\u3044\u5074\u3092\u677F\u3084\u30D6\u30ED\u30C3\u30AF\u306E\u7AEF\u306B\u4ED8\u3051\u3066\u304F\u3060\u3055\u3044 "+h(m)+" \u3068 "+h(u))}for(let v of uf(m))l(...v)&&e.push("\u30EC\u30FC\u30EB\u304C\u3076\u3064\u304B\u308A\u307E\u3059 "+h(m)+" \u3068 "+h(l(...v)));for(let v of hf(m)){let u=v.join(),p=l(...v)||f.get(u);p&&e.push("\u30EC\u30FC\u30EB\u304C\u3076\u3064\u304B\u308A\u307E\u3059 "+h(m)+" \u3068 "+h(p)),f.set(u,m)}}let d=e.length>0;for(let m of n)wc(m,l).some(v=>!v.supported)&&e.push("\u652F\u3048\u304C\u3042\u308A\u307E\u305B\u3093 "+h(m));for(let m of c)n.some(v=>v.ports&&v.x+1===m.x&&v.z+1===m.z&&v.y+2<m.y)||i.push("\u3046\u305A\u76BF\u306E\u771F\u4E0B\u306B\u53D7\u3051\u306E\u6E9D\u304C\u3042\u308A\u307E\u305B\u3093 "+h(m));let g=0;for(let m of r)r.some(u=>u.face[0]===m.face[0]&&u.face[1]===m.face[1]&&u.y===m.y&&u.out[0]===-m.out[0]&&u.out[1]===-m.out[1])||m.part===t||m.part.k==="I"||(g++,i.push("\u53E3\u304C\u958B\u3044\u305F\u307E\u307E\u3067\u3059\uFF08\u7389\u304C\u51FA\u3066\u3044\u304D\u307E\u3059\uFF09 "+h(m.part)));return{errors:[...new Set(e)],warnings:[...new Set(i)],open:g,collisions:d}}function Da(n,t){let e={};for(let r of n)e[r.k]=(e[r.k]||0)+1;let i=Math.max(1,...Object.keys(e).map(r=>Math.ceil(e[r]/(t[r]||1/0)))),s=Object.fromEntries(Object.keys(e).filter(r=>e[r]>(t[r]||0)).map(r=>[r,e[r]-(t[r]||0)]));return{used:e,total:n.length,boxes:i,short:s}}function jx(n,t){let{plan:e,errors:i,steps:s}=bc(n),r=e.find(c=>c.start),o=Ar(e,{start:r});return n.route.at(-1).toUpperCase()!=="H"&&o.warnings.push("\u6700\u5F8C\u304C\u884C\u304D\u6B62\u307E\u308A\u306E\u6E9D\uFF08H\uFF09\u3067\u306F\u3042\u308A\u307E\u305B\u3093"),{name:n.name||"",plan:e,steps:s,errors:[...i,...o.errors],warnings:o.warnings,parts:Da(e,t)}}var _c={G:"WS",H:"W",J:"WE",I:"WNES"},Qx=["S","W","N","E"],Wi="FKLJGIHBCDAE",t_={F:"#55636a",K:"#0b6e75",L:"#ffd84d",J:"#2f8f3a",G:"#e8710a",I:"#8e44ad",H:"#6b4226",B:"#e0357f",C:"#b71c1c",D:"#9be564",A:"#ffb3a0",E:"#222222"};function e_(n,t,e,i,s=0){return Ia(n,t,e,i,s,null)}function Ia(n,t,e,i,s=0,r=null){if(!Wi.includes(t)||t.length!==1)throw Error("\u77E5\u3089\u306A\u3044\u90E8\u54C1\u3067\u3059: "+t+"\uFF08\u4F7F\u3048\u308B\u306E\u306F "+[...Wi].join(" ")+"\uFF09");s=(s%4+4)%4;let o=new Map;if(r===null){for(let u of n)if(u.w||u.k==="E")for(let[p,M]of u.w?nn(u.x,u.z,u.w,u.d):La(u))o.set(p+","+M,Math.max(o.get(p+","+M)||0,u.y+u.h))}let a=u=>Math.max(0,...u.map(([p,M])=>o.get(p+","+M)||0)),c=Math.floor(e),l=Math.floor(i);if("FKL".includes(t)){let[u,p]=t==="F"?s%2?[4,6]:[6,4]:s%2?[1,2]:[2,1],M=t==="F"?c-Math.floor(u/2):c,T=t==="F"?l-Math.floor(p/2):l;return{phase:1,k:t,x:M,z:T,y:r??a(nn(M,T,u,p)),w:u,d:p,h:t==="K"?2:1}}if(_c[t]){let u=Math.round(e)-1,p=Math.round(i)-1,M=Es([..._c[t]].map(T=>"WSEN"[("WSEN".indexOf(T)+s)%4]).join(""));return{phase:1,k:t,x:u,z:p,y:r??a(nn(u,p,2,2)),w:2,d:2,h:2,ports:M,turn:Tr[M]}}if(t==="E"){let u={phase:1,k:t,x:Math.round(e),z:Math.round(i),y:0,w:0,d:0,h:4,turn:(3+s)%4};return u.y=r??a(Pa(u)),u}let h=Qx[s],[f,d]=Oe[h],g=f?f>0?c:c+1:Math.round(e),m=d?d>0?l:l+1:Math.round(i),v={phase:1,k:t,x:g,z:m,y:0,w:0,d:0,h:4,dir:h};return v.y=r??Math.max(2,a(We(v)[0].sockets))-2,v}function Tc(n){let{collisions:t,errors:e}=Ar(n);return t?e[0]:""}function n_(n){let t=new Map,e=new Map;for(let r of n)if("KLF".includes(r.k))for(let[o,a]of nn(r.x,r.z,r.w,r.d))t.set([o,a,r.y+r.h-1].join(),r);let i=(r,o,a)=>t.get([r,o,a].join());function s(r){let o=JSON.stringify(r);if(e.has(o))return e.get(o);let a=wc(r,i),c=a.reduce((g,m)=>g+(m.y?m.count/m.points.length:0),0),l=r.dir?Mc(r):null,h=l?Array.from({length:13},(g,m)=>l(.22+.56*m/12)):[],f,d={part:r,groups:a,score:c,arrow:h,get reason(){return f??=Tc([...n,r])}};return e.size>=128&&e.clear(),e.set(o,d),d}return(r,o,a,c,l,h=!0)=>{let f=Ia(n,r,o.x,o.z,a,c),d=s(f),g=o.outside||!vc(f,l);if(!g&&h&&t.size&&(r!=="F"||f.y>0)&&!d.reason){let v=w=>[0,(w-Math.floor(w)<.5?-1:1)*.3],u=!"FKL".includes(r),[p,M]=f.dir?Oe[f.dir]:[0,0],T=v(o.x+(u&&!p?.5:0)),_=v(o.z+(u&&!M?.5:0));for(let w of T)for(let b of _){if(!w&&!b)continue;let x=Ia(n,r,o.x+w,o.z+b,a,c);if(x.x===f.x&&x.z===f.z||!vc(x,l)||x.y<f.y)continue;let S=s(x);S.score>d.score&&!S.reason&&(d=S)}}let m=g?"":d.reason;return{part:d.part,groups:d.groups,arrow:d.arrow,invalid:!!g||!!m,reason:m,snapped:f.x!==d.part.x||f.z!==d.part.z}}}function i_(n,t=1,e=null){let i=Object.fromEntries([...Wi].map(s=>[s,t?n[s]*t:1/0]));if(e==null)return i;if(typeof e!="object"||Array.isArray(e))throw Error('\u6750\u6599\u306F {"B":4} \u306E\u3088\u3046\u306B\u90E8\u54C1\u3068\u500B\u6570\u3067\u66F8\u3044\u3066\u304F\u3060\u3055\u3044');for(let[s,r]of Object.entries(e)){if(!Object.hasOwn(i,s))throw Error("\u77E5\u3089\u306A\u3044\u90E8\u54C1\u3067\u3059: "+s+"\uFF08\u4F7F\u3048\u308B\u306E\u306F "+[...Wi].join(" ")+"\uFF09");if(!Number.isInteger(r)||r<0||r>9999)throw Error("\u6750\u6599\u306E\u500B\u6570\u306F 0\u301C9999 \u306E\u6574\u6570\u3067\u3059: "+s);i[s]=r}return i}function Ac(n,t,e=1){if(!e)return{};let{used:i}=Da(n,t);return Object.fromEntries(Object.keys(i).filter(s=>i[s]>(t[s]||0)*e).map(s=>[s,i[s]-(t[s]||0)*e]))}var df=n=>n.plan?n.plan.map(t=>({...t})):bc(n).plan;function vc(n,t){return n.x>=0&&n.z>=0&&n.x+(n.w||1)<=t.w&&n.z+(n.d||1)<=t.d}function s_(n,t,e){let{used:i}=Da(n,t);return Object.fromEntries([...Wi].map(s=>[s,e?t[s]*e-(i[s]||0):1/0]))}function r_(n){let t=24,e=24;for(let i of n){let s=i.w?[[i.x+i.w,i.z+i.d]]:i.k==="E"?[[i.x+3,i.z+3]]:We(i).map(r=>r.face);for(let[r,o]of s)t=Math.max(t,r+4),e=Math.max(e,o+4)}return{w:t,d:e,h:5}}function pf(n){if(n.w)return[n.x,n.z,n.x+n.w,n.z+n.d];if(n.k==="E")return[n.x-3,n.z-3,n.x+3,n.z+3];let[[t,e],[i,s]]=We(n).map(r=>r.face);return[Math.min(t,i)-1,Math.min(e,s)-1,Math.max(t,i)+1,Math.max(e,s)+1]}function mf(n){let t={...n,x:n.z,z:-n.x-n.w,w:n.d,d:n.w};return n.dir&&(t.dir=en(...wr(Oe[n.dir]))),n.k==="E"&&(t.turn=(lf(n)+1)%4),n.ports&&(t.ports=Es([...n.ports].map(e=>en(...wr(Oe[e]))).join("")),t.turn=Tr[t.ports]),t}function gf(n,t,e,i){if(!t.length)return null;let s=Ac([...n,...t],e,i),r=t.some(o=>s[o.k]);return xf(t.map(({start:o,...a})=>a),r,o=>[...n,...o])}function o_(n,t){let e=n.flatMap((i,s)=>t.has(s+1)?[s]:[]);return e.length?xf(e.map(i=>n[i]),!1,i=>{let s=n.slice();return e.forEach((r,o)=>{s[r]=i[o]}),s}):null}function xf(n,t,e){let i=n.map(pf),s=Math.min(...i.map(d=>d[0])),r=Math.min(...i.map(d=>d[1])),o=Math.max(...i.map(d=>d[2]))-s,a=Math.max(...i.map(d=>d[3]))-r,c={x:s+o/2,z:r+a/2,y:Math.min(...n.map(d=>d.y))},l=[{parts:n,x:c.x,z:c.z}],h;function f({x:d,z:g},{turns:m=0,height:v=c.y}={}){for(m=(m%4+4)%4;l.length<=m;){let D=l.at(-1);l.push({parts:D.parts.map(mf),x:D.z,z:-D.x})}let u=l[m],p=Math.round(d-u.x),M=Math.round(g-u.z),T=Math.max(0,Math.round(v));if(h&&h.turns===m&&h.dx===p&&h.dz===M&&h.center.y===T)return h;let _=u.parts.map(D=>({...D,x:D.x+p,z:D.z+M,y:D.y-c.y+T})),w=e(_),b=t||_.some(D=>D.x<0||D.z<0),x=b?"":Tc(w);return h={group:_,next:w,dx:p,dz:M,turns:m,invalid:b||!!x,reason:x,center:{x:u.x+p,z:u.z+M,y:T}}}return{anchor:c,at:f,w:o,d:a,left:s,short:t}}function _f(n,t,e,i){let s=gf(n,t,e,i);if(!s||s.short)return null;let{anchor:r,w:o,d:a,left:c}=s,l=o+1,h=a+1,f=n.reduce((d,g)=>Math.max(d,pf(g)[2]),0);for(let[d,g]of[[0,0],[l,0],[0,h],[-l,0],[0,-h],[f+1-c,0]]){let{next:m,invalid:v}=s.at({x:r.x+d,z:r.z+g});if(!v)return m}return null}function a_(n,t,{dx:e=0,dy:i=0,dz:s=0,rotate:r=!1,copy:o=!1}={},a,c){let l=n.filter((v,u)=>t.has(u+1));if(!l.length)return null;let h=Math.min(...l.map(v=>v.x)),f=Math.min(...l.map(v=>v.z)),d=Math.max(...l.map(v=>v.x+v.w));if(o)return _f(n,l,a,c);function g(v){let u=r?mf(v):{...v};return r&&(u.x+=h-f,u.z+=f+d),u.x+=e,u.z+=s,u.y+=i,u}let m=n.map((v,u)=>t.has(u+1)?g(v):v);return m.some((v,u)=>t.has(u+1)&&(v.y<0||v.x<0||v.z<0))||Ar(m).collisions?null:m}function vf(n,t){let e=[];for(let i=t,s=0;i<n.y;s++){let r=Math.min(2,n.y-i),o=r===2?"K":"L";if(n.square)for(let a of[0,1])e.push(s%2===0?{k:o,x:n.x,z:n.z+a,y:i,w:2,d:1,h:r}:{k:o,x:n.x+a,z:n.z,y:i,w:1,d:2,h:r});else e.push({k:o,x:n.x,z:n.z,y:i,w:n.wide?2:1,d:n.wide?1:2,h:r});i+=r}return e}function Ec(n,t=[]){if(n.k==="E"){let e=t.find(i=>i.ports&&i.x+1===n.x&&i.z+1===n.z&&i.y<n.y);return Object.entries(Oe).filter(([i])=>!e?.ports.includes(i)).map(([,[i,s]])=>{let r=i>0?n.x+1:i<0?n.x-2:n.x-1,o=s>0?n.z+1:s<0?n.z-2:n.z-1,a=!i;return{cells:nn(r,o,a?2:1,a?1:2),x:r,z:o,y:n.y,wide:a}})}return n.ports?[{cells:nn(n.x,n.z,2,2),x:n.x,z:n.z,y:n.y,square:!0}]:"ABCD".includes(n.k)?We(n).map(e=>{let[[i,s],[r,o]]=e.sockets;return{cells:e.sockets,x:Math.min(i,r),z:Math.min(s,o),y:e.y,wide:s===o}}):[]}function yf(n,t,e){let i=Object.keys(Ac(n,t,e));if(i.length)throw Error("\u90E8\u54C1\u304C\u8DB3\u308A\u307E\u305B\u3093 "+i.join("\u30FB"));let s=Tc(n);if(s)throw Error(s);return n}function l_(n,t,e){let i=n.slice(),s=r=>r.k==="E"&&Pa(r).filter(([o,a])=>n.some(c=>"KLF".includes(c.k)&&c.y+c.h===r.y&&c.x<=o&&o<c.x+c.w&&c.z<=a&&a<c.z+c.d)).length>=4;for(let r of n.flatMap(o=>s(o)?[]:Ec(o,n))){let o=r.cells.map(([l,h])=>i.reduce((f,d)=>"KLF".includes(d.k)&&d.y+d.h<=r.y&&d.x<=l&&l<d.x+d.w&&d.z<=h&&h<d.z+d.d?Math.max(f,d.y+d.h):f,0)),a=Math.max(...o);if(r.square&&a===r.y)continue;if(!r.square&&Math.min(...o)!==a)throw Error("\u30EC\u30FC\u30EB\u306E\u4E0B\u306E\u9AD8\u3055\u3092\u305D\u308D\u3048\u3066\u304F\u3060\u3055\u3044");if(r.x<0||r.z<0)throw Error("\u67F1\u304C\u4F5C\u696D\u53F0\u306E\u5916\u306B\u51FA\u307E\u3059");let c=vf(r,a);i.push(...c.map(l=>({phase:1,...l})))}return yf(i,t,e)}function c_(n,t){if(t?.k!=="H")return!1;if(!n.some(i=>i.k==="E"&&i.x===t.x+1&&i.z===t.z+1&&i.y>t.y))return!0;let[e]=zn(t);return!n.some(i=>i!==t&&(i.ports?zn(i):i.dir?We(i):[]).some(s=>s.y===e.y&&s.face.every((r,o)=>r===e.face[o]&&s.out[o]===-e.out[o])))}function h_(n){let t=Mf(n);if(!t)return{route:[],steps:[],whole:!1};let e=h=>h.ports?zn(h):h.k==="E"?[Hi(h)]:h.dir?We(h):[],i=(h,f)=>h.y===f.y&&h.face.every((d,g)=>d===f.face[g]),s=[],r=[],o=new Set,a=n[t.id-1],c=t.inlet,l=(h,f)=>en(...f)===en(...h)?"":en(...f)===en(...wr(h))?"L":en(...f)===en(...gc(h))?"R":"B";for(;a&&!o.has(a);){o.add(a);let h=Ca(c.out),f=[n.indexOf(a)+1],d=null,g=a.k;if(a.dir){let v=We(a);if(!i(c,v[0]))break;d=v[1]}else if(a.k==="E"){let v=n.filter(u=>u.ports&&u.x+1===a.x&&u.z+1===a.z&&u.y<a.y).sort((u,p)=>p.y-u.y)[0];if(v?.k!=="H"){s.push(g),r.push(f);break}o.add(v),f.push(n.indexOf(v)+1),d=zn(v)[0],g+=l(h,d.out)}else if(a.k!=="H"){let v=zn(a).filter(u=>!(i(u,c)&&u.out.every((p,M)=>p===c.out[M])));d=a.k==="I"?v.find(u=>u.out.every((p,M)=>p===h[M])):v[0],a.k==="G"&&(g+=l(h,d.out))}if(s.push(g),r.push(f),!d)return{route:s,steps:r,whole:a.k==="H"};let m=v=>i(v,d)&&v.out.every((u,p)=>u===-d.out[p]);a=n.find(v=>!o.has(v)&&e(v).some(m)),c=a&&e(a).find(m)}return{route:s,steps:r,whole:!1}}function u_(n){let t=n.at(-1);if(t.k==="H"&&n.some(a=>a.k==="E"&&a.x===t.x+1&&a.z===t.z+1&&a.y>t.y))return zn(t)[0];if(t.k==="H")throw Error("\u884C\u304D\u6B62\u307E\u308A\u306E\u6E9D\u306E\u3042\u3068\u306B\u306F\u7D9A\u3051\u3089\u308C\u307E\u305B\u3093");if(!t.ports)return We(t)[1];let e=n.slice(0,-1).flatMap(a=>a.ports?zn(a):a.k==="E"?[Hi(a)]:We(a)),i=zn(t),s=a=>e.some(c=>c.y===a.y&&c.face.every((l,h)=>l===a.face[h]&&c.out[h]===-a.out[h])),r=i.find(s)||t.start&&i.find(a=>a.out[1]===-1);if(t.k==="I"&&r)return i.find(a=>a.out.every((c,l)=>c===-r.out[l]));let o=i.filter(a=>a!==r&&!s(a)).at(-1);if(!o)throw Error("\u7A7A\u3044\u305F\u51FA\u53E3\u304C\u3042\u308A\u307E\u305B\u3093");return o}function f_(n,t,e,i){let s=n.filter(g=>g.ports||"ABCDE".includes(g.k)),r=s.length?u_(s):{face:[12,6],y:0,out:Oe.S},[o,a]=r.face,c=en(...r.out),l=Sc({route:[t],start:{x:o,z:a,dir:c}}),h=cf([t]),f=Math.max(0,h-r.y);if(f&&s.length!==n.length)throw Error("\u51FA\u53E3\u304C\u4F4E\u3059\u304E\u307E\u3059\u3002\u9053\u3092\u4E0A\u3052\u3066\u304F\u3060\u3055\u3044");let d=f?n.map(g=>({...g,y:g.y+f})):n.slice();s.length&&delete l[0].start;for(let g of l)g.y+=r.y+f-h-1;if(l.some(g=>Ec(g).some(m=>m.x<0||m.z<0)))throw Error("\u4F5C\u696D\u53F0\u306E\u5916\u306B\u51FA\u307E\u3059");return d.push(...l.map(g=>({phase:1,...g}))),yf(d,e,i)}function d_(n,t){let e=new Set,i=String(n).normalize("NFKC").replace(/\s*(?:から|[-~〜ー–—−])\s*/g,"-").split(/[,、\s]+/).filter(Boolean);for(let s of i){let r=/^#?(\d+)(?:-#?(\d+))?$/.exec(s);if(!r)throw Error("\u756A\u53F7\u306F 5-12, 20 \u306E\u3088\u3046\u306B\u66F8\u3044\u3066\u304F\u3060\u3055\u3044: "+s);let[o,a]=[+r[1],+(r[2]??r[1])].sort((c,l)=>c-l);if(o<1||a>t)throw Error("\u756A\u53F7\u306F 1\u301C"+t+" \u3067\u3059: "+s);for(let c=o;c<=a;c++)e.add(c)}return e}function p_(n){let t=[...n].sort((i,s)=>i-s),e=[];for(let i of t){let s=e.at(-1);s&&s[1]===i-1?s[1]=i:e.push([i,i])}return e.map(([i,s])=>i===s?i:i+"-"+s).join(", ")}function m_(n){if(!Array.isArray(n?.plan)&&!Array.isArray(n?.route))throw Error("\u30B3\u30FC\u30B9\u306E\u30D5\u30A1\u30A4\u30EB\u3067\u306F\u3042\u308A\u307E\u305B\u3093");if(!n.plan&&(n.route.length>500||!n.route.every(e=>typeof e=="string")||!Number.isSafeInteger(n.lift??0)||(n.lift??0)<0||n.lift>1e4||![n.start?.x??0,n.start?.z??0].every(Number.isSafeInteger)))throw Error("\u9053\u9806\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044");let t=df(n);for(let e of t)if(typeof e.k!="string"||e.k.length!==1||!Wi.includes(e.k)||![e.x,e.z,e.y,e.w,e.d,e.h].every(Number.isSafeInteger)||e.y<0||Math.abs(e.x)>1e5||Math.abs(e.z)>1e5||e.w<0||e.d<0||e.w>6||e.d>6||e.h<1||e.h>4||"ABCD".includes(e.k)&&!Object.hasOwn(Oe,e.dir)||_c[e.k]&&(!e.ports||!Es(e.ports)))throw Error("\u90E8\u54C1\u306E\u30C7\u30FC\u30BF\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044");return Ar(t),t}function Mf(n,t=new Set){let e=l=>l.ports?zn(l):l.k==="E"?[Hi(l)]:l.dir?We(l):[],i=n.filter(l=>"ABCDEGIJ".includes(l.k)),s=t.size===1?n[[...t][0]-1]:null,r=i.includes(s)?s:i.find(l=>l.start)||i.reduce((l,h)=>!l||e(h)[0].y>e(l)[0].y?h:l,null);if(!r)return null;let o=e(r),a=r.ports?n.filter(l=>l!==r).flatMap(e):[],c=o.find(l=>!a.some(h=>h.y===l.y&&h.face.every((f,d)=>f===l.face[d]&&h.out[d]===-l.out[d])))||o[0];return{id:n.indexOf(r)+1,inlet:c}}window.bigLaunches=Yu;window.marbleSpec={...Rr,estimatedMass:Oa,bigDefaults:qu};var Na=new Map,Se,_e;window.make3d=(n,t,e,i)=>{if(!Se)try{Se=new Ss({antialias:!0,alpha:!0}),Se.setPixelRatio(Math.min(devicePixelRatio,2))}catch{Se=new Vi,Se.setPrecision(2)}_e&&_e.traverse(_=>{_.geometry?.userData.shared||_.geometry?.dispose(),_.material?.dispose()}),_e=new Ri;let s=new Kn(-3,3,3,-3,.01,150),r=n.clientWidth,o=n.clientHeight;Se.setSize(r,o),n.replaceChildren(Se.domElement),Se.domElement.style.width="100%",Se.domElement.style.height="100%",Se.domElement.style.display="block",Se.domElement.setAttribute("aria-label","\u7ACB\u4F53\u30B3\u30FC\u30B9\u306E\u6A21\u5F0F\u56F3"),_e.add(new er(16777215,1.75));let a=new gi(16774366,2.2);a.position.set(4,9,6),_e.add(a);function c(_,w,b=0,x=0,S=0){let D=new ue(_,new pn({color:w,side:Te}));return D.position.set(b,x,S),_e.add(D),D}let l=(_,w,b,x,S,D,C)=>c(new hi(x,S,D),C,_,w,b);if(i?.assembly)return $u({scene:_e,cam:s,renderer:Se,el:n,shapes:Na,W:r,H:o},i);if(i?.part){let N=function(mt,K,q=0,$=0,dt=0){let F=c(Gi(mt,L),K,q,$,dt);return F.material.vertexColors=!0,F},V=function(mt,K,q,$,dt,F,X){N({k:$*dt===24?"F":F===L?"L":"K",w:$,d:dt},X,mt,K,q)},k=function(mt,K,q,$,dt,F){N({k:$},F,mt,K,q).rotation.y=-dt},it=function(mt,K){c(wa(mt,I),K).material.vertexColors=!0},W=function(mt,K,q,$){for(let dt of[0,1])for(let F of[-.5,.5]){let[X,Y]=vi(mt,dt,F,.5),st=new G(X,(dt?0:I)+yi,Y).applyAxisAngle(new G(0,1,0),q).add(K);Q(st,$)}},Q=function(mt,K){let q=mt.clone();q.y+=K-yi;let $=new ue(new ui(.34,.34,.04,24),new Ne({color:16749093}));$.position.copy(mt),_e.add($);let dt=new Ln(new ge().setFromPoints([mt,q]),new js({color:12341269,dashSize:.16,gapSize:.105}));dt.computeLineDistances(),_e.add(dt)},J=function(mt){let K=b===1;c(Gi({k:"E"},L,K),K?16777215:mt).material.vertexColors=!0},St=function(mt,K){let{viewer:q,plan:$,book:dt,focus:F,offset:X}=i,Y=[],st={F:"\u677F",K:"\u539A\u3044\u30D6\u30ED\u30C3\u30AF",L:"\u8584\u3044\u30D6\u30ED\u30C3\u30AF",A:"\u534A\u5186",B:"\u76F4\u7DDA",C:"\u66F2\u7DDA\u2460",D:"\u66F2\u7DDA\u2461",E:"\u3046\u305A\u76BF",G:"\u66F2\u304C\u308B\u6E9D",H:"\u884C\u304D\u6B62\u307E\u308A",I:"\u5341\u5B57",J:"\u307E\u3063\u3059\u3050\u306A\u6E9D"},pt={K:4295573,L:10209624,F:7648374,A:2716861,B:2580404,C:14305083,D:16033326,E:16763529,G:1676920,H:2588069,I:3569614,J:6141614};function bt(Z,rt,tt,j){let et=[Z,rt,tt,j,L].join();if(Na.has(et))return Na.get(et);let R=Gi({k:Z,w:rt,d:tt},L);return R.userData.shared=!0,Na.set(et,R),R}let Mt;for(let[Z,rt]of $.entries()){let{k:tt,x:j,y:et,z:R,w:_t,d:Tt,h:Rt,phase:at,ports:Pt,dir:wt}=rt;if(at>mt||dt&&Z>i.index)break;let Ut=dt&&Z===i.index,A=tt==="K"&&et%4<2?6397114:pt[tt],y=Ut?16740374:dt?tt==="L"?11125432:tt==="F"?10664380:et%4<2?6853534:8562867:K&&at<mt?11847629:A,z=new ue(bt(tt,_t,Tt,Rt),new pn({color:y,vertexColors:!0,side:Te}));if(Ts(z,rt,L),z.userData.unit=Z,Ut){if(Mt=new Me().setFromObject(z),X){let ht=z.clone();ht.material=new Ne({color:16740374,transparent:!0,opacity:.22,depthWrite:!1}),_e.add(ht);for(let{pos:[ct,At,It]}of Ta($)[Z].mates)Q(new G(ct,At*L+yi,It),2.6);z.position.y+=2.6,Mt.expandByObject(z)}if(Se.isWebGLRenderer){z.material.transparent=!0,z.renderOrder=2;let ht=z.clone();ht.renderOrder=1,ht.material=new Ne({color:16752178,transparent:!0,opacity:.32,depthWrite:!1,depthFunc:ci}),_e.add(ht)}}if(q){let ht=new Ve;ht.add(z),_e.add(ht),z.userData.color=z.material.color.clone(),Y.push({id:Z,kind:st[tt],phase:at,layer:at<=5?0:at<=10?1:at<=14?2:at<=18?3:4,group:ht})}else _e.add(z)}if(dt){if(mt===1){for(let Z=0;Z<=19;Z++)l(Z,-.035,14,.042,.02,28,Z%5?12768469:8364966);for(let Z=0;Z<=28;Z++)l(9.5,-.035,Z,19,.02,Z===28?.14:.042,Z===28?1533534:Z%5?12768469:8364966)}F&&(Ct=Mt.expandByScalar(2.35)),n.dataset.count=_e.children.filter(Z=>Z.userData.unit!==void 0&&Z.material?.isMeshLambertMaterial).length,n.dataset.piece=$[i.index].k}if(!q)return;q.units=Y.map(({id:Z,kind:rt,phase:tt,layer:j})=>({id:Z,kind:rt,phase:tt,layer:j}));let B=new Ni;q.pick=(Z,rt)=>(B.setFromCamera({x:Z,y:rt},s),B.intersectObjects(Y.filter(j=>j.group.visible).map(j=>j.group),!0)[0]?.object.userData.unit),q.update=()=>{let Z=q.chosen.size>0,rt=new Me;for(let{id:tt,layer:j,group:et}of Y)et.visible=!q.hidden.has(tt),et.position.y=q.gap*j,(!q.fit||et.visible)&&rt.expandByObject(et),et.visible&&et.traverse(R=>{if(!R.isMesh)return;let _t=R.material.color.copy(R.userData.color);q.chosen.has(tt)?_t.setHex(13641093):Z&&_t.lerp(new Vt(11190471),.76)});rt.isEmpty()||(Ct=rt)},q.update()},{part:_,dim:w,index:b}=i,x=1141089,S=9611698,D=15691814,C=w.pitch,I=w.thick/C,L=w.thin/C,O=w.plate/C,P=new gi(16774379,2.05);P.position.set(-4,-9,3),_e.add(P),a.intensity=3.4,a.position.set(2,9,-5),_e.children[0].intensity=1.18;let Ct;if(_==="BIG")St(i.stage??23,i.highlight);else if(i.course){let dt=function(F,X){let{k:Y,x:st,z:pt,y:bt,w:Mt,d:B,ports:Z}=F,rt=O+bt*I,tt=X>=$&&X<=K,j=tt?D:Y==="F"?10729926:Y==="K"?bt%2?6856364:4423057:Y==="H"?1278840:Y==="I"?3242942:Y==="G"?st%4===pt%4?4241062:1473394:Y==="J"?3906698:2255002,et=_e.children.length;if(Y==="F"&&V(st+Mt/2,bt*I,pt+B/2,Mt,B,O,j),Y==="K"&&V(st+Mt/2,rt,pt+B/2,Mt,B,I,j),Z){let R={W:0,E:2,S:-1,N:1,WS:0,WN:1,EN:2,ES:3,WE:0,NS:1,WNES:0}[Z];k(st+1,rt,pt+1,Y,Math.PI*R/2,j)}if(Y==="B"||Y==="Q"){let R=Y==="Q",_t=R?F.a<0?"C":"D":"B";it(_t,j);let Tt=new Ve;for(let Rt of _e.children.slice(et))Tt.add(Rt);Tt.rotation.y=R?-F.r:F.reverse?-Math.PI/2:Math.PI/2,Tt.position.set(R?st:st+(F.reverse?6:0),rt,R?pt:pt+1),_e.add(Tt),Tt.userData.railKind=_t}if(tt&&q){let R=_e.children.slice(et);R[0]?.userData.railKind&&W(R[0].userData.railKind,R[0].position,R[0].rotation.y,1.55);for(let _t of R)_t.position.y+=1.55}if(K===-1&&Y==="H"&&bt>0){let R=(w.ball||Rr.diameter)/(2*C),_t=xr(R,Se.isWebGLRenderer);_t.position.set(st+1,rt+I-ki(I)+R,pt+1),_e.add(_t)}},{course:mt,show:K,offset:q,from:$=K}=i;for(let[F,X]of mt.items.entries())(K<0||F<=K)&&dt(X,F);Ct=new Me;for(let F of mt.items)F.k!=="Q"&&(Ct.expandByPoint(new G(F.x,0,F.z)),Ct.expandByPoint(new G(F.x+F.w,(F.y+1)*I+O,F.z+F.d)));q&&(Ct.max.y+=1.55)}else if(_==="GOAL"){Ct=new Me(new G(-4.1,0,-2.1),new G(5.1,I+O,3.6)),V(0,0,0,6,4,O,b===0?D:S),b>=1&&V(4,0,-.5,2,1,L,b===1?D:S),b>=2&&V(4,0,.5,2,1,L,b===2?D:S),l(0,.05,3.48,6,.08,.12,2246230);let mt=[[-1,0,"I",0],[-3,0,"H",Math.PI],[-1,2,"H",Math.PI/2],[1,0,"G",0],[1,2,"H",Math.PI/2],[3,0,"H",0]];for(let[K,[q,$,dt,F]]of mt.entries()){if(K+3>b)break;k(q,O,$,dt,F,K+3===b?D:dt==="H"?x:dt==="I"?2652332:3647381)}}else if(_==="F")V(0,0,0,6,4,O,x);else if(_==="K"||_==="L")V(0,0,0,2,1,_==="K"?I:L,x);else if("GHIJ".includes(_))k(0,0,0,_,0,x);else if(_==="E")J(11494435);else if(it(_,1674159),b===1){for(let mt of[0,1]){let[K,q]=vi(_,mt,0,.5),$=!mt||_==="A"||_==="B";V(K,-1.6-(mt?I:0),q,$?2:1,$?1:2,I,9024419)}W(_,new G(0,-1.6,0),0,1.6)}i.sample&&_e.traverse(mt=>{mt.isMesh&&mt.material.color.setHex(D)});let lt=new Me().setFromObject(_e),yt=i.run&&Zu(_e,i.run,Se.isWebGLRenderer);return(mt,K,q)=>{let $=Ct||lt,dt=$.getCenter(new G),F=$.getSize(new G);yt?.(dt),s.position.set(Math.sin(mt)*Math.cos(K),Math.sin(K),Math.cos(mt)*Math.cos(K)).multiplyScalar(50).add(dt),s.lookAt(dt),s.updateMatrixWorld();let X=r/o,Y=.01;for(let bt of[$.min.x,$.max.x])for(let Mt of[$.min.y,$.max.y])for(let B of[$.min.z,$.max.z]){let Z=new G(bt,Mt,B).applyMatrix4(s.matrixWorldInverse);Y=Math.max(Y,Math.abs(Z.y),Math.abs(Z.x)/X)}Y=Math.max(Y,F.length()*.24)*(i.course?1.08:1.14)/q,i.run?.follow&&(Y=8/Math.min(1,X)/q);let st=(i.viewer?.panX||0)*Y*X,pt=(i.viewer?.panY||0)*Y;s.left=-Y*X+st,s.right=Y*X+st,s.top=Y+pt,s.bottom=-Y+pt,s.updateProjectionMatrix(),Se.render(_e,s),Se instanceof Vi&&(Se.domElement.style.backgroundColor="transparent")}}if(i){let _=i.metrics.plate/i.metrics.pitch,w=e>2,b=w?0:7.5,x=w?0:13;for(let D=0;D<=19;D++)l(D-9.5,-.032,x/2,.023,.016,28-x,9744297);for(let D=x;D<=28;D++)l(0,-.033,D-14,19,.016,.023,9744297);l(0,-.02,14,19,.04,.15,1195324);for(let[D,[C,I,L,O,P]]of i.slice(0,e).entries()){let N=I-10.5+O/2,V=L-15+P/2,k=D===e-1;C===1&&l(N,_/2,V,O-.035,_,P-.035,k?15691814:9020592);for(let it=0;it<O;it++)for(let W=0;W<P;W++){let Q=C===1?.34:k?.46:.31;c(new ui(Q,Q,C===1?.315:.09,14),k?C===1?16749387:15227666:8560298,I+it-10,C===1?_+.1575:.045,L+W-14.5)}k&&l(N,.065,V+P/2+.29,O,.095,.17,15227666)}let S=new G(0,0,x/2);return(D,C,I)=>{s.position.set(Math.sin(D)*Math.cos(C),Math.sin(C),Math.cos(D)*Math.cos(C)).multiplyScalar(56).add(S),s.lookAt(S),s.updateMatrixWorld();let L=r/o,O=0;for(let P of[-10,10])for(let N of[x-14.7,14.7]){let V=new G(P,0,N).applyMatrix4(s.matrixWorldInverse);O=Math.max(O,Math.abs(V.y)+.6,(Math.abs(V.x)+.45)/L)}O/=I,s.left=-O*L,s.right=O*L,s.top=O,s.bottom=-O,s.updateProjectionMatrix(),Se.render(_e,s),Se instanceof Vi&&(Se.domElement.style.backgroundColor="transparent")}}let h=t.slice(-e),f=t.at(-1).at(-1);function d([_,w,b],x){l(_,.05,b,.87,.1,.87,5535113),l(_,(w-.08)/2,b,.38,w-.08,.38,9874874),l(_,w-.112,b,.62,.1,.62,3495529),x&&l(_,w-.02,b,.8,.12,.8,16297014)}d(f,!0);for(let[_,w]of h.entries()){d(w[0],!1);let b=[],x=[],S=_===0?356970:9743802,D=[[-.31,-.082],[.31,-.082],[.31,.15],[.232,.15],[.232,0],[-.232,0],[-.232,.15],[-.31,.15]];for(let[I,[L,O,P]]of w.entries()){let N=w[Math.max(0,I-1)],V=w[Math.min(w.length-1,I+1)],k=V[0]-N[0],it=V[2]-N[2],W=Math.hypot(k,it);for(let[Q,[J,St]]of D.entries())if(b.push(L+J*it/W,O+St,P-J*k/W),I){let Ct=I*8+Q,lt=I*8+(Q+1)%8;x.push(Ct-8,lt-8,Ct,lt-8,lt,Ct)}}let C=new ge;C.setAttribute("position",new ie(b,3)),C.setIndex(x),C.computeVertexNormals(),c(C,S)}let[g,m,v]=h[0][0];c(new Dn(.203,18,12),16735009,g,m+.22,v);let u=t.flat().map(_=>new G(..._)),p=new Me().setFromPoints(u);p.min.y=0,p.max.y+=.38;let M=p.getCenter(new G),T=u.flatMap(_=>[_,new G(_.x,0,_.z)]);return(_,w,b)=>{s.position.set(Math.sin(_)*Math.cos(w),Math.sin(w),Math.cos(_)*Math.cos(w)).multiplyScalar(50).add(M),s.lookAt(M),s.updateMatrixWorld();let x=r/o,S=0;for(let D of T){let C=D.clone().applyMatrix4(s.matrixWorldInverse);S=Math.max(S,Math.abs(C.y)+.65,(Math.abs(C.x)+.65)/x)}S=S/b,s.left=-S*x,s.right=S*x,s.top=S,s.bottom=-S,s.updateProjectionMatrix(),Se.render(_e,s),Se instanceof Vi&&(Se.domElement.style.backgroundColor="transparent")}};window.unpackGuide=of;window.course=Cc;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
