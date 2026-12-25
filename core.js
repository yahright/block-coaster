(()=>{var wf=Object.defineProperty;var Tf=(n,t)=>{for(var e in t)wf(n,e,{get:t[e],enumerable:!0})};var Rr={diameter:12,loss:.004,friction:.12,density:2.5},Oa=n=>Rr.density*Math.PI*(n/10)**3/6;var _h=0,gl=1,vh=2;var ir=1,yh=2,xs=3,xi=0,Ze=1,Te=2,Ui=0,_s=1,xl=2,_l=3,vl=4,Mh=5;var Fi=100,Sh=101,bh=102,wh=103,Th=104,Ah=200,Eh=201,Ch=202,Rh=203,yl=204,Ml=205,Ih=206,Ph=207,Lh=208,Dh=209,Nh=210,Uh=211,Fh=212,Oh=213,Bh=214,no=0,io=1,so=2,os=3,ro=4,oo=5,ci=6,ao=7,sr=0,zh=1,kh=2,Un=0,Sl=1,bl=2,wl=3,Tl=4,Al=5,El=6,Cl=7;var Rl=300,Oi=301,vs=302,No=303,Uo=304,lo=1e3,Cn=1001,co=1002,De=1003,Gh=1004;var rr=1005;var qe=1006,Fo=1007;var $n=1008;var tn=1009,Il=1010,Pl=1011,ys=1012,Oo=1013,yn=1014,Mn=1015,Sn=1016,Bo=1017,zo=1018,Bi=1020,Ll=35902,Dl=35899,Nl=1021,Ul=1022,bn=1023,Zn=1026,jn=1027,Fl=1028,ko=1029,_i=1030,Go=1031;var Vo=1033,or=33776,ar=33777,lr=33778,cr=33779,Ho=35840,Wo=35841,Xo=35842,qo=35843,Yo=36196,Zo=37492,Jo=37496,Ko=37488,$o=37489,hr=37490,jo=37491,Qo=37808,ta=37809,ea=37810,na=37811,ia=37812,sa=37813,ra=37814,oa=37815,aa=37816,la=37817,ca=37818,ha=37819,ua=37820,fa=37821,da=36492,pa=36494,ma=36495,ga=36283,xa=36284,ur=36285,_a=36286;var zs=2300,ho=2301,to=2302,rl=2303,ol=2400,al=2401,ll=2402;var Vh=3200;var fr=0,Hh=1,Qn="",Xe="srgb",Ci="srgb-linear",ks="linear",me="srgb";var eo=7680;var Wh=519,Xh=512,qh=513,Yh=514,Ol=515,Zh=516,Jh=517,Bl=518,zl=519,Kh=35044;var kl="300 es",hn=2e3,as=2001;function Af(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ef(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Gs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $h(){let n=Gs("canvas");return n.style.display="block",n}var Bc={},ls=null;function Gl(...n){let t="THREE."+n.shift();ls?ls("log",t,...n):console.log(t,...n)}function jh(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function $t(...n){n=jh(n);let t="THREE."+n.shift();if(ls)ls("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Qt(...n){n=jh(n);let t="THREE."+n.shift();if(ls)ls("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Fs(...n){let t=n.join(" ");t in Bc||(Bc[t]=!0,$t(...n))}function Qh(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var tu={[no]:no,[so]:ci,[ro]:ro,[os]:oo,[io]:io,[ci]:so,[ao]:ao,[oo]:os},Rn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zc=1234567,Os=Math.PI/180,cs=180/Math.PI;function Ms(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]).toLowerCase()}function ce(n,t,e){return Math.max(t,Math.min(e,n))}function Vl(n,t){return(n%t+t)%t}function Cf(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Rf(n,t,e){return n!==t?(e-n)/(t-n):0}function Bs(n,t,e){return(1-e)*n+e*t}function If(n,t,e,i){return Bs(n,t,1-Math.exp(-e*i))}function Pf(n,t=1){return t-Math.abs(Vl(n,t*2)-t)}function Lf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Df(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Nf(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Uf(n,t){return n+Math.random()*(t-n)}function Ff(n){return n*(.5-Math.random())}function Of(n){n!==void 0&&(zc=n);let t=zc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Bf(n){return n*Os}function zf(n){return n*cs}function kf(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Gf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Hl(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Vf(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),m=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*m,a*l);break;case"YXY":n.set(c*m,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*m,a*h,a*l);break;default:$t("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function eu(n,t){if(t.constructor===Float32Array)return n;let e=Wl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function nu(n,t){if(t.constructor===Float32Array)return n;let e=Wl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Xl={DEG2RAD:Os,RAD2DEG:cs,generateUUID:Ms,clamp:ce,euclideanModulo:Vl,mapLinear:Cf,inverseLerp:Rf,lerp:Bs,damp:If,pingpong:Pf,smoothstep:Lf,smootherstep:Df,randInt:Nf,randFloat:Uf,randFloatSpread:Ff,seededRandom:Of,degToRad:Bf,radToDeg:zf,isPowerOfTwo:kf,ceilPowerOfTwo:Gf,floorPowerOfTwo:Hl,setQuaternionFromProperEuler:Vf,normalize:nu,denormalize:eu},Jt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],m=r[o+1],g=r[o+2],v=r[o+3];if(u!==v||c!==d||l!==m||h!==g){let f=c*d+l*m+h*g+u*v;f<0&&(d=-d,m=-m,g=-g,v=-v,f=-f);let p=1-a;if(f<.9995){let M=Math.acos(f),w=Math.sin(M);p=Math.sin(p*M)/w,a=Math.sin(a*M)/w,c=c*p+d*a,l=l*p+m*a,h=h*p+g*a,u=u*p+v*a}else{c=c*p+d*a,l=l*p+m*a,h=h*p+g*a,u=u*p+v*a;let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*m-l*d,t[e+1]=c*g+h*d+l*u-a*m,t[e+2]=l*g+h*m+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),m=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*m*g,this._y=l*m*u-d*h*g,this._z=l*h*g+d*m*u,this._w=l*h*u-d*m*g;break;case"YXZ":this._x=d*h*u+l*m*g,this._y=l*m*u-d*h*g,this._z=l*h*g-d*m*u,this._w=l*h*u+d*m*g;break;case"ZXY":this._x=d*h*u-l*m*g,this._y=l*m*u+d*h*g,this._z=l*h*g+d*m*u,this._w=l*h*u-d*m*g;break;case"ZYX":this._x=d*h*u-l*m*g,this._y=l*m*u+d*h*g,this._z=l*h*g-d*m*u,this._w=l*h*u+d*m*g;break;case"YZX":this._x=d*h*u+l*m*g,this._y=l*m*u+d*h*g,this._z=l*h*g-d*m*u,this._w=l*h*u-d*m*g;break;case"XZY":this._x=d*h*u-l*m*g,this._y=l*m*u-d*h*g,this._z=l*h*g+d*m*u,this._w=l*h*u+d*m*g;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(i>a&&i>u){let m=2*Math.sqrt(1+i-a-u);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>u){let m=2*Math.sqrt(1+a-i-u);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-i-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ba.copy(this).projectOnVector(t),this.sub(Ba)}reflect(t){return this.sub(Ba.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ba=new V,kc=new $e,jt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],m=i[5],g=i[8],v=s[0],f=s[3],p=s[6],M=s[1],w=s[4],_=s[7],T=s[2],b=s[5],x=s[8];return r[0]=o*v+a*M+c*T,r[3]=o*f+a*w+c*b,r[6]=o*p+a*_+c*x,r[1]=l*v+h*M+u*T,r[4]=l*f+h*w+u*b,r[7]=l*p+h*_+u*x,r[2]=d*v+m*M+g*T,r[5]=d*f+m*w+g*b,r[8]=d*p+m*_+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,m=l*r-o*c,g=e*u+i*d+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*l-h*i)*v,t[2]=(a*i-s*o)*v,t[3]=d*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=m*v,t[7]=(i*c-l*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Fs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(za.makeScale(t,e)),this}rotate(t){return Fs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(za.makeRotation(-t)),this}translate(t,e){return Fs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(za.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},za=new jt,Gc=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vc=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hf(){let n={enabled:!0,workingColorSpace:Ci,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===me&&(s.r=Yn(s.r),s.g=Yn(s.g),s.b=Yn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?ks:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ci]:{primaries:t,whitePoint:i,transfer:ks,toXYZ:Gc,fromXYZ:Vc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:i,transfer:me,toXYZ:Gc,fromXYZ:Vc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),n}var le=Hf();function Yn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function rs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var qi,uo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{qi===void 0&&(qi=Gs("canvas")),qi.width=t.width,qi.height=t.height;let s=qi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=qi}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yn(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Yn(e[i]/255)*255):e[i]=Yn(e[i]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wf=0,hs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=Ms(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ka(s[o].image)):r.push(ka(s[o]))}else r=ka(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ka(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?uo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var Xf=0,Ga=new V,je=class n extends Rn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Cn,s=Cn,r=qe,o=$n,a=bn,c=tn,l=n.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Ms(),this.name="",this.source=new hs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ga).x}get height(){return this.source.getSize(Ga).y}get depth(){return this.source.getSize(Ga).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case lo:t.x=t.x-Math.floor(t.x);break;case Cn:t.x=t.x<0?0:1;break;case co:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case lo:t.y=t.y-Math.floor(t.y);break;case Cn:t.y=t.y<0?0:1;break;case co:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=Rl;je.DEFAULT_ANISOTROPY=1;var fe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],m=c[5],g=c[9],v=c[2],f=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+f)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,_=(m+1)/2,T=(p+1)/2,b=(h+d)/4,x=(u+v)/4,S=(g+f)/4;return w>_&&w>T?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=b/i,r=x/i):_>T?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=b/s,r=S/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=x/r,s=S/r),this.set(i,s,r,e),this}let M=Math.sqrt((f-g)*(f-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(f-g)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fo=class extends Rn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new je({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new hs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ye=class extends fo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Vs=class extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var po=class extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var se=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,c,l,h,u,d,m,g,v,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,d,m,g,v,f)}set(t,e,i,s,r,o,a,c,l,h,u,d,m,g,v,f){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=m,p[7]=g,p[11]=v,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Yi.setFromMatrixColumn(t,0).length(),r=1/Yi.setFromMatrixColumn(t,1).length(),o=1/Yi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,m=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=m+g*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=g+m*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,m=c*u,g=l*h,v=l*u;e[0]=d+v*a,e[4]=g*a-m,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=m*a-g,e[6]=v+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,m=c*u,g=l*h,v=l*u;e[0]=d-v*a,e[4]=-o*u,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,m=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=g*l-m,e[8]=d*l+v,e[1]=c*u,e[5]=v*l+d,e[9]=m*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,m=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=v-d*u,e[8]=g*u+m,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*u+g,e[10]=d-v*u}else if(t.order==="XZY"){let d=o*c,m=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+v,e[5]=o*h,e[9]=m*u-g,e[2]=g*u-m,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qf,t,Yf)}lookAt(t,e,i){let s=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),si.crossVectors(i,sn),si.lengthSq()===0&&(Math.abs(i.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),si.crossVectors(i,sn)),si.normalize(),Ir.crossVectors(sn,si),s[0]=si.x,s[4]=Ir.x,s[8]=sn.x,s[1]=si.y,s[5]=Ir.y,s[9]=sn.y,s[2]=si.z,s[6]=Ir.z,s[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],m=i[13],g=i[2],v=i[6],f=i[10],p=i[14],M=i[3],w=i[7],_=i[11],T=i[15],b=s[0],x=s[4],S=s[8],D=s[12],E=s[1],I=s[5],L=s[9],B=s[13],P=s[2],U=s[6],H=s[10],z=s[14],nt=s[3],X=s[7],Q=s[11],j=s[15];return r[0]=o*b+a*E+c*P+l*nt,r[4]=o*x+a*I+c*U+l*X,r[8]=o*S+a*L+c*H+l*Q,r[12]=o*D+a*B+c*z+l*j,r[1]=h*b+u*E+d*P+m*nt,r[5]=h*x+u*I+d*U+m*X,r[9]=h*S+u*L+d*H+m*Q,r[13]=h*D+u*B+d*z+m*j,r[2]=g*b+v*E+f*P+p*nt,r[6]=g*x+v*I+f*U+p*X,r[10]=g*S+v*L+f*H+p*Q,r[14]=g*D+v*B+f*z+p*j,r[3]=M*b+w*E+_*P+T*nt,r[7]=M*x+w*I+_*U+T*X,r[11]=M*S+w*L+_*H+T*Q,r[15]=M*D+w*B+_*z+T*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],m=t[14],g=t[3],v=t[7],f=t[11],p=t[15],M=c*m-l*d,w=a*m-l*u,_=a*d-c*u,T=o*m-l*h,b=o*d-c*h,x=o*u-a*h;return e*(v*M-f*w+p*_)-i*(g*M-f*T+p*b)+s*(g*w-v*T+p*x)-r*(g*_-v*b+f*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-i*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],m=t[11],g=t[12],v=t[13],f=t[14],p=t[15],M=e*a-i*o,w=e*c-s*o,_=e*l-r*o,T=i*c-s*a,b=i*l-r*a,x=s*l-r*c,S=h*v-u*g,D=h*f-d*g,E=h*p-m*g,I=u*f-d*v,L=u*p-m*v,B=d*p-m*f,P=M*B-w*L+_*I+T*E-b*D+x*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/P;return t[0]=(a*B-c*L+l*I)*U,t[1]=(s*L-i*B-r*I)*U,t[2]=(v*x-f*b+p*T)*U,t[3]=(d*b-u*x-m*T)*U,t[4]=(c*E-o*B-l*D)*U,t[5]=(e*B-s*E+r*D)*U,t[6]=(f*_-g*x-p*w)*U,t[7]=(h*x-d*_+m*w)*U,t[8]=(o*L-a*E+l*S)*U,t[9]=(i*E-e*L-r*S)*U,t[10]=(g*b-v*_+p*M)*U,t[11]=(u*_-h*b-m*M)*U,t[12]=(a*D-o*I-c*S)*U,t[13]=(e*I-i*D+s*S)*U,t[14]=(v*w-g*T-f*M)*U,t[15]=(h*T-u*w+d*M)*U,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,m=r*h,g=r*u,v=o*h,f=o*u,p=a*u,M=c*l,w=c*h,_=c*u,T=i.x,b=i.y,x=i.z;return s[0]=(1-(v+p))*T,s[1]=(m+_)*T,s[2]=(g-w)*T,s[3]=0,s[4]=(m-_)*b,s[5]=(1-(d+p))*b,s[6]=(f+M)*b,s[7]=0,s[8]=(g+w)*x,s[9]=(f-M)*x,s[10]=(1-(d+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Yi.set(s[0],s[1],s[2]).length(),a=Yi.set(s[4],s[5],s[6]).length(),c=Yi.set(s[8],s[9],s[10]).length();r<0&&(o=-o),xn.copy(this);let l=1/o,h=1/a,u=1/c;return xn.elements[0]*=l,xn.elements[1]*=l,xn.elements[2]*=l,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,e.setFromRotationMatrix(xn),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,s,r,o,a=hn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),m=(i+s)/(i-s),g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===hn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===as)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=hn,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),m=-(i+s)/(i-s),g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===hn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===as)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Yi=new V,xn=new se,qf=new V(0,0,0),Yf=new V(1,1,1),si=new V,Ir=new V,sn=new V,Hc=new se,Wc=new $e,Qe=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Hc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wc.setFromEuler(this),this.setFromQuaternion(Wc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qe.DEFAULT_ORDER="XYZ";var us=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zf=0,Xc=new V,Zi=new $e,Vn=new se,Pr=new V,Is=new V,Jf=new V,Kf=new $e,qc=new V(1,0,0),Yc=new V(0,1,0),Zc=new V(0,0,1),Jc={type:"added"},$f={type:"removed"},Ji={type:"childadded",child:null},Va={type:"childremoved",child:null},Fe=class n extends Rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new V,e=new Qe,i=new $e,s=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new jt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new us,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.premultiply(Zi),this}rotateX(t){return this.rotateOnAxis(qc,t)}rotateY(t){return this.rotateOnAxis(Yc,t)}rotateZ(t){return this.rotateOnAxis(Zc,t)}translateOnAxis(t,e){return Xc.copy(t).applyQuaternion(this.quaternion),this.position.add(Xc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qc,t)}translateY(t){return this.translateOnAxis(Yc,t)}translateZ(t){return this.translateOnAxis(Zc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Pr.copy(t):Pr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Is,Pr,this.up):Vn.lookAt(Pr,Is,this.up),this.quaternion.setFromRotationMatrix(Vn),s&&(Vn.extractRotation(s.matrixWorld),Zi.setFromRotationMatrix(Vn),this.quaternion.premultiply(Zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jc),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($f),Va.child=t,this.dispatchEvent(Va),Va.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jc),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,t,Jf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,Kf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Fe.DEFAULT_UP=new V(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ve=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},jf={type:"move"},fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let f=e.getJointPose(v,i),p=this._getHandJoint(l,v);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,g=.005;l.inputState.pinching&&d>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jf)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ve;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Lr={h:0,s:0,l:0};function Ha(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Vt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=i,le.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=le.workingColorSpace){if(t=Vl(t,1),e=ce(e,0,1),i=ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ha(o,r,t+1/3),this.g=Ha(o,r,t),this.b=Ha(o,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function i(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let i=iu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return le.workingToColorSpace(Ge.copy(this),t),Math.round(ce(Ge.r*255,0,255))*65536+Math.round(ce(Ge.g*255,0,255))*256+Math.round(ce(Ge.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(Ge.copy(this),e);let i=Ge.r,s=Ge.g,r=Ge.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=Xe){le.workingToColorSpace(Ge.copy(this),t);let e=Ge.r,i=Ge.g,s=Ge.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(Lr);let i=Bs(ri.h,Lr.h,e),s=Bs(ri.s,Lr.s,e),r=Bs(ri.l,Lr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new Vt;Vt.NAMES=iu;var Ri=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qe,this.environmentIntensity=1,this.environmentRotation=new Qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},_n=new V,Hn=new V,Wa=new V,Wn=new V,Ki=new V,$i=new V,Kc=new V,Xa=new V,qa=new V,Ya=new V,Za=new fe,Ja=new fe,Ka=new fe,En=class n{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),_n.subVectors(t,e),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){_n.subVectors(s,e),Hn.subVectors(i,e),Wa.subVectors(t,e);let o=_n.dot(_n),a=_n.dot(Hn),c=_n.dot(Wa),l=Hn.dot(Hn),h=Hn.dot(Wa),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-m-g,g,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Wn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Wn.x),c.addScaledVector(o,Wn.y),c.addScaledVector(a,Wn.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Za.setScalar(0),Ja.setScalar(0),Ka.setScalar(0),Za.fromBufferAttribute(t,e),Ja.fromBufferAttribute(t,i),Ka.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Za,r.x),o.addScaledVector(Ja,r.y),o.addScaledVector(Ka,r.z),o}static isFrontFacing(t,e,i,s){return _n.subVectors(i,e),Hn.subVectors(t,e),_n.cross(Hn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _n.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),_n.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ki.subVectors(s,i),$i.subVectors(r,i),Xa.subVectors(t,i);let c=Ki.dot(Xa),l=$i.dot(Xa);if(c<=0&&l<=0)return e.copy(i);qa.subVectors(t,s);let h=Ki.dot(qa),u=$i.dot(qa);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(i).addScaledVector(Ki,o);Ya.subVectors(t,r);let m=Ki.dot(Ya),g=$i.dot(Ya);if(g>=0&&m<=g)return e.copy(r);let v=m*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector($i,a);let f=h*g-m*u;if(f<=0&&u-h>=0&&m-g>=0)return Kc.subVectors(r,s),a=(u-h)/(u-h+(m-g)),e.copy(s).addScaledVector(Kc,a);let p=1/(f+v+d);return o=v*p,a=d*p,e.copy(i).addScaledVector(Ki,o).addScaledVector($i,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Me=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Dr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Dr.copy(i.boundingBox)),Dr.applyMatrix4(t.matrixWorld),this.union(Dr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ps),Nr.subVectors(this.max,Ps),ji.subVectors(t.a,Ps),Qi.subVectors(t.b,Ps),ts.subVectors(t.c,Ps),oi.subVectors(Qi,ji),ai.subVectors(ts,Qi),wi.subVectors(ji,ts);let e=[0,-oi.z,oi.y,0,-ai.z,ai.y,0,-wi.z,wi.y,oi.z,0,-oi.x,ai.z,0,-ai.x,wi.z,0,-wi.x,-oi.y,oi.x,0,-ai.y,ai.x,0,-wi.y,wi.x,0];return!$a(e,ji,Qi,ts,Nr)||(e=[1,0,0,0,1,0,0,0,1],!$a(e,ji,Qi,ts,Nr))?!1:(Ur.crossVectors(oi,ai),e=[Ur.x,Ur.y,Ur.z],$a(e,ji,Qi,ts,Nr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xn=[new V,new V,new V,new V,new V,new V,new V,new V],vn=new V,Dr=new Me,ji=new V,Qi=new V,ts=new V,oi=new V,ai=new V,wi=new V,Ps=new V,Nr=new V,Ur=new V,Ti=new V;function $a(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ti.fromArray(n,r);let a=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),c=t.dot(Ti),l=e.dot(Ti),h=i.dot(Ti);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ce=new V,Fr=new Jt,Qf=0,un=class extends Rn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Kh,this.updateRanges=[],this.gpuType=Mn,this.version=0,this._normalizationScale=t!==void 0?Wl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Fr.fromBufferAttribute(this,e),Fr.applyMatrix3(t),this.setXY(e,Fr.x,Fr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):eu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):nu(t,this.array)}};var Hs=class extends un{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ws=class extends un{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ie=class extends un{constructor(t,e,i){super(new Float32Array(t),e,i)}},td=new Me,Ls=new V,ja=new V,Ii=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):td.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ls.subVectors(t,this.center);let e=Ls.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ls,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ja.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ls.copy(t.center).add(ja)),this.expandByPoint(Ls.copy(t.center).sub(ja))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ed=0,cn=new se,Qa=new Fe,es=new V,rn=new Me,Ds=new Me,Le=new V,ge=class n extends Rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Af(t)?Ws:Hs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,i){return cn.makeTranslation(t,e,i),this.applyMatrix4(cn),this}scale(t,e,i){return cn.makeScale(t,e,i),this.applyMatrix4(cn),this}lookAt(t){return Qa.lookAt(t),Qa.updateMatrix(),this.applyMatrix4(Qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ie(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Me);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ds.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors(rn.min,Ds.min),rn.expandByPoint(Le),Le.addVectors(rn.max,Ds.max),rn.expandByPoint(Le)):(rn.expandByPoint(Ds.min),rn.expandByPoint(Ds.max))}rn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Le.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Le));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Le.fromBufferAttribute(a,l),c&&(es.fromBufferAttribute(t,l),Le.add(es)),s=Math.max(s,i.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new un(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let D=0;D<i.count;D++)a[D]=new V,c[D]=new V;let h=new V,u=new V,d=new V,m=new Jt,g=new Jt,v=new Jt,f=new V,p=new V;function M(D,E,I){l[D]=l[E]=l[I]=1,h.fromBufferAttribute(i,D),u.fromBufferAttribute(i,E),d.fromBufferAttribute(i,I),m.fromBufferAttribute(r,D),g.fromBufferAttribute(r,E),v.fromBufferAttribute(r,I),u.sub(h),d.sub(h),g.sub(m),v.sub(m);let L=1/(g.x*v.y-v.x*g.y);isFinite(L)&&(f.copy(u).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(L),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(L),a[D].add(f),a[E].add(f),a[I].add(f),c[D].add(p),c[E].add(p),c[I].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let D=0,E=w.length;D<E;++D){let I=w[D],L=I.start,B=I.count;for(let P=L,U=L+B;P<U;P+=3)M(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let _=new V,T=new V,b=new V,x=new V;function S(D){b.fromBufferAttribute(s,D),x.copy(b);let E=a[D];_.copy(E),_.sub(b.multiplyScalar(b.dot(E))).normalize(),T.crossVectors(x,E);let L=T.dot(c[D])<0?-1:1;o.setXYZW(D,_.x,_.y,_.z,L)}for(let D=0,E=i.count;D<E;++D)l[D]&&S(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let s=new V,r=new V,o=new V,a=new V,c=new V,l=new V,h=new V,u=new V;if(t)for(let d=0,m=t.count;d<m;d+=3){let g=t.getX(d+0),v=t.getX(d+1),f=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,f),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,f),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),m=0,g=0;for(let v=0,f=c.length;v<f;v++){a.isInterleavedBufferAttribute?m=c[v]*a.data.stride+a.offset:m=c[v]*h;for(let p=0;p<h;p++)d[g++]=l[m++]}return new un(d,h,u)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],m=t(d,i);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let m=l[u];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var tl=new V,nd=new V,id=new jt,Ke=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=tl.subVectors(i,e).cross(nd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(tl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||id.getNormalMatrix(t),s=this.coplanarPoint(tl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},sd=0,In=class extends Rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=_s,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yl,this.blendDst=Ml,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eo,this.stencilZFail=eo,this.stencilZPass=eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ke().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Jt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var qn=new V,el=new V,Or=new V,Br=new V,ds=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){el.copy(t).add(e).multiplyScalar(.5),Or.copy(e).sub(t).normalize(),Br.copy(this.origin).sub(el);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Or),a=Br.dot(this.direction),c=-Br.dot(Or),l=Br.lengthSq(),h=Math.abs(1-o*o),u,d,m,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,m=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(el).addScaledVector(Or,d),m}intersectSphere(t,e){if(t.radius<0)return null;qn.subVectors(t.center,this.origin);let i=qn.dot(this.direction),s=qn.dot(qn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,m=t.z-o.z,g=e.x-o.x,v=e.y-o.y,f=e.z-o.z,p=i.x-o.x,M=i.y-o.y,w=i.z-o.z,_=Math.abs(c),T=Math.abs(l),b=Math.abs(h),x,S,D,E,I,L,B,P,U,H,z,nt;if(_>=T&&_>=b?(D=c,L=u,U=g,nt=p,c>=0?(x=l,S=h,E=d,I=m,B=v,P=f,H=M,z=w):(x=h,S=l,E=m,I=d,B=f,P=v,H=w,z=M)):T>=b?(D=l,L=d,U=v,nt=M,l>=0?(x=h,S=c,E=m,I=u,B=f,P=g,H=w,z=p):(x=c,S=h,E=u,I=m,B=g,P=f,H=p,z=w)):(D=h,L=m,U=f,nt=w,h>=0?(x=c,S=l,E=u,I=d,B=g,P=v,H=p,z=M):(x=l,S=c,E=d,I=u,B=v,P=g,H=M,z=p)),D===0)return null;let X=x/D,Q=S/D,j=1/D,bt=E-X*L,Et=I-Q*L,ot=B-X*U,yt=P-Q*U,gt=H-X*nt,K=z-Q*nt,Z=gt*yt-K*ot,$=bt*K-Et*gt,dt=ot*Et-yt*bt;if(s){if(Z<0||$<0||dt<0)return null}else if((Z<0||$<0||dt<0)&&(Z>0||$>0||dt>0))return null;let N=Z+$+dt;if(N===0)return null;let q=j*(Z*L+$*U+dt*nt);return(N>0?q<0:q>0)?null:this.at(q/N,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ne=class extends In{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=sr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$c=new se,Ai=new ds,zr=new Ii,jc=new V,kr=new V,Gr=new V,Vr=new V,nl=new V,Hr=new V,Qc=new V,Wr=new V,ue=class extends Fe{constructor(t=new ge,e=new Ne){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Hr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(nl.fromBufferAttribute(u,t),o?Hr.addScaledVector(nl,h):Hr.addScaledVector(nl.sub(e),h))}e.add(Hr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zr.copy(i.boundingSphere),zr.applyMatrix4(r),Ai.copy(t.ray).recast(t.near),!(zr.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(zr,jc)===null||Ai.origin.distanceToSquared(jc)>(t.far-t.near)**2))&&($c.copy(r).invert(),Ai.copy(t.ray).applyMatrix4($c),!(i.boundingBox!==null&&Ai.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ai)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let f=d[g],p=o[f.materialIndex],M=Math.max(f.start,m.start),w=Math.min(a.count,Math.min(f.start+f.count,m.start+m.count));for(let _=M,T=w;_<T;_+=3){let b=a.getX(_),x=a.getX(_+1),S=a.getX(_+2);s=Xr(this,p,t,i,l,h,u,b,x,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let f=g,p=v;f<p;f+=3){let M=a.getX(f),w=a.getX(f+1),_=a.getX(f+2);s=Xr(this,o,t,i,l,h,u,M,w,_),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let f=d[g],p=o[f.materialIndex],M=Math.max(f.start,m.start),w=Math.min(c.count,Math.min(f.start+f.count,m.start+m.count));for(let _=M,T=w;_<T;_+=3){let b=_,x=_+1,S=_+2;s=Xr(this,p,t,i,l,h,u,b,x,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let f=g,p=v;f<p;f+=3){let M=f,w=f+1,_=f+2;s=Xr(this,o,t,i,l,h,u,M,w,_),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function rd(n,t,e,i,s,r,o,a){let c;if(t.side===Ze?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===xi,a),c===null)return null;Wr.copy(a),Wr.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Wr);return l<e.near||l>e.far?null:{distance:l,point:Wr.clone(),object:n}}function Xr(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,kr),n.getVertexPosition(c,Gr),n.getVertexPosition(l,Vr);let h=rd(n,t,e,i,kr,Gr,Vr,Qc);if(h){let u=new V;En.getBarycoord(Qc,kr,Gr,Vr,u),s&&(h.uv=En.getInterpolatedAttribute(s,a,c,l,u,new Jt)),r&&(h.uv1=En.getInterpolatedAttribute(r,a,c,l,u,new Jt)),o&&(h.normal=En.getInterpolatedAttribute(o,a,c,l,u,new V),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new V,materialIndex:0};En.getNormal(kr,Gr,Vr,d.normal),h.face=d,h.barycoord=u}return h}var mo=class extends je{constructor(t=null,e=1,i=1,s,r,o,a,c,l=De,h=De,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ei=new Ii,od=new Jt(.5,.5),qr=new V,Pn=class{constructor(t=new Ke,e=new Ke,i=new Ke,s=new Ke,r=new Ke,o=new Ke){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=hn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],m=r[7],g=r[8],v=r[9],f=r[10],p=r[11],M=r[12],w=r[13],_=r[14],T=r[15];if(s[0].setComponents(l-o,m-h,p-g,T-M).normalize(),s[1].setComponents(l+o,m+h,p+g,T+M).normalize(),s[2].setComponents(l+a,m+u,p+v,T+w).normalize(),s[3].setComponents(l-a,m-u,p-v,T-w).normalize(),i)s[4].setComponents(c,d,f,_).normalize(),s[5].setComponents(l-c,m-d,p-f,T-_).normalize();else if(s[4].setComponents(l-c,m-d,p-f,T-_).normalize(),e===hn)s[5].setComponents(l+c,m+d,p+f,T+_).normalize();else if(e===as)s[5].setComponents(c,d,f,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(t){Ei.center.set(0,0,0);let e=od.distanceTo(t.center);return Ei.radius=.7071067811865476+e,Ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(qr.x=s.normal.x>0?t.max.x:t.min.x,qr.y=s.normal.y>0?t.max.y:t.min.y,qr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},th=new se,go=class n{constructor(){this.coordinateSystem=hn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];th.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Pn),i[s].setFromProjectionMatrix(th,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Pn),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var fn=class extends In{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},xo=new V,_o=new V,eh=new se,Ns=new ds,Yr=new Ii,il=new V,nh=new V,Ln=class extends Fe{constructor(t=new ge,e=new fn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)xo.fromBufferAttribute(e,s-1),_o.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=xo.distanceTo(_o);t.setAttribute("lineDistance",new ie(i,1))}else $t("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yr.copy(i.boundingSphere),Yr.applyMatrix4(s),Yr.radius+=r,t.ray.intersectsSphere(Yr)===!1)return;eh.copy(s).invert(),Ns.copy(t.ray).applyMatrix4(eh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let m=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=m,f=g-1;v<f;v+=l){let p=h.getX(v),M=h.getX(v+1),w=Zr(this,t,Ns,c,p,M,v);w&&e.push(w)}if(this.isLineLoop){let v=h.getX(g-1),f=h.getX(m),p=Zr(this,t,Ns,c,v,f,g-1);p&&e.push(p)}}else{let m=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=m,f=g-1;v<f;v+=l){let p=Zr(this,t,Ns,c,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){let v=Zr(this,t,Ns,c,g-1,m,g-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zr(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(xo.fromBufferAttribute(a,s),_o.fromBufferAttribute(a,r),e.distanceSqToSegment(xo,_o,il,nh)>i)return;il.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(il);if(!(l<t.near||l>t.far))return{distance:l,point:nh.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var ih=new V,sh=new V,ps=class extends Ln{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)ih.fromBufferAttribute(e,s),sh.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ih.distanceTo(sh);t.setAttribute("lineDistance",new ie(i,1))}else $t("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Xs=class extends je{constructor(t=[],e=Oi,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Jn=class extends je{constructor(t,e,i=yn,s,r,o,a=De,c=De,l,h=Zn,u=1){if(h!==Zn&&h!==jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qs=class extends Jn{constructor(t,e=yn,i=Oi,s,r,o=De,a=De,c,l=Zn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ys=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},hi=class n extends ge{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,m=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(u,2));function g(v,f,p,M,w,_,T,b,x,S,D){let E=_/x,I=T/S,L=_/2,B=T/2,P=b/2,U=x+1,H=S+1,z=0,nt=0,X=new V;for(let Q=0;Q<H;Q++){let j=Q*I-B;for(let bt=0;bt<U;bt++){let Et=bt*E-L;X[v]=Et*M,X[f]=j*w,X[p]=P,l.push(X.x,X.y,X.z),X[v]=0,X[f]=0,X[p]=b>0?1:-1,h.push(X.x,X.y,X.z),u.push(bt/x),u.push(1-Q/S),z+=1}}for(let Q=0;Q<S;Q++)for(let j=0;j<x;j++){let bt=d+j+U*Q,Et=d+j+U*(Q+1),ot=d+(j+1)+U*(Q+1),yt=d+(j+1)+U*Q;c.push(bt,Et,yt),c.push(Et,ot,yt),nt+=6}a.addGroup(m,nt,D),m+=nt,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ui=class n extends ge{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],m=[],g=0,v=[],f=i/2,p=0;M(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(d,3)),this.setAttribute("uv",new ie(m,2));function M(){let _=new V,T=new V,b=0,x=(e-t)/i;for(let S=0;S<=r;S++){let D=[],E=S/r,I=E*(e-t)+t;for(let L=0;L<=s;L++){let B=L/s,P=B*c+a,U=Math.sin(P),H=Math.cos(P);T.x=I*U,T.y=-E*i+f,T.z=I*H,u.push(T.x,T.y,T.z),_.set(U,x,H).normalize(),d.push(_.x,_.y,_.z),m.push(B,1-E),D.push(g++)}v.push(D)}for(let S=0;S<s;S++)for(let D=0;D<r;D++){let E=v[D][S],I=v[D+1][S],L=v[D+1][S+1],B=v[D][S+1];(t>0||D!==0)&&(h.push(E,I,B),b+=3),(e>0||D!==r-1)&&(h.push(I,L,B),b+=3)}l.addGroup(p,b,0),p+=b}function w(_){let T=g,b=new Jt,x=new V,S=0,D=_===!0?t:e,E=_===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,f*E,0),d.push(0,E,0),m.push(.5,.5),g++;let I=g;for(let L=0;L<=s;L++){let P=L/s*c+a,U=Math.cos(P),H=Math.sin(P);x.x=D*H,x.y=f*E,x.z=D*U,u.push(x.x,x.y,x.z),d.push(0,E,0),b.x=U*.5+.5,b.y=H*.5*E+.5,m.push(b.x,b.y),g++}for(let L=0;L<s;L++){let B=T+L,P=I+L;_===!0?h.push(P,P+1,B):h.push(P+1,P,B),S+=3}l.addGroup(p,S,_===!0?1:2),p+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};function ad(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=su(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=fd(n,t,r,e)),n.length>80*e){a=n[0],c=n[1];let h=a,u=c;for(let d=e;d<s;d+=e){let m=n[d],g=n[d+1];m<a&&(a=m),g<c&&(c=g),m>h&&(h=m),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Zs(r,o,e,a,c,l,0),o}function su(n,t,e,i,s){let r;if(s===bd(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=rh(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=rh(o/i|0,n[o],n[o+1],r);return r&&ms(r,r.next)&&(Ks(r),r=r.next),r}function Pi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ms(e,e.next)||we(e.prev,e,e.next)===0)){if(Ks(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Zs(n,t,e,i,s,r,o){if(!n)return;!o&&r&&xd(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?cd(n,i,s,r):ld(n)){t.push(c.i,n.i,l.i),Ks(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=hd(Pi(n),t),Zs(n,t,e,i,s,r,2)):o===2&&ud(n,t,e,i,s,r):Zs(Pi(n),t,e,i,s,r,1);break}}}function ld(n){let t=n.prev,e=n,i=n.next;if(we(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),m=Math.max(a,c,l),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=m&&Us(s,a,r,c,o,l,g.x,g.y)&&we(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function cd(n,t,e,i){let s=n.prev,r=n,o=n.next;if(we(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,m=Math.min(a,c,l),g=Math.min(h,u,d),v=Math.max(a,c,l),f=Math.max(h,u,d),p=cl(m,g,t,e,i),M=cl(v,f,t,e,i),w=n.prevZ,_=n.nextZ;for(;w&&w.z>=p&&_&&_.z<=M;){if(w.x>=m&&w.x<=v&&w.y>=g&&w.y<=f&&w!==s&&w!==o&&Us(a,h,c,u,l,d,w.x,w.y)&&we(w.prev,w,w.next)>=0||(w=w.prevZ,_.x>=m&&_.x<=v&&_.y>=g&&_.y<=f&&_!==s&&_!==o&&Us(a,h,c,u,l,d,_.x,_.y)&&we(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;w&&w.z>=p;){if(w.x>=m&&w.x<=v&&w.y>=g&&w.y<=f&&w!==s&&w!==o&&Us(a,h,c,u,l,d,w.x,w.y)&&we(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;_&&_.z<=M;){if(_.x>=m&&_.x<=v&&_.y>=g&&_.y<=f&&_!==s&&_!==o&&Us(a,h,c,u,l,d,_.x,_.y)&&we(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function hd(n,t){let e=n;do{let i=e.prev,s=e.next.next;!ms(i,s)&&ou(i,e,e.next,s)&&Js(i,s)&&Js(s,i)&&(t.push(i.i,e.i,s.i),Ks(e),Ks(e.next),e=n=s),e=e.next}while(e!==n);return Pi(e)}function ud(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&yd(o,a)){let c=au(o,a);o=Pi(o,o.next),c=Pi(c,c.next),Zs(o,t,e,i,s,r,0),Zs(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function fd(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=su(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(vd(l))}s.sort(dd);for(let r=0;r<s.length;r++)e=pd(s[r],e);return e}function dd(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function pd(n,t){let e=md(n,t);if(!e)return t;let i=au(e,n);return Pi(i,i.next),Pi(e,e.next)}function md(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(ms(n,e))return e;do{if(ms(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&ru(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Js(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&gd(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function gd(n,t){return we(n.prev,n,t.prev)<0&&we(t.next,n,n.next)<0}function xd(n,t,e,i){let s=n;do s.z===0&&(s.z=cl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,_d(s)}function _d(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function cl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function vd(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ru(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Us(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&ru(n,t,e,i,s,r,o,a)}function yd(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Md(n,t)&&(Js(n,t)&&Js(t,n)&&Sd(n,t)&&(we(n.prev,n,t.prev)||we(n,t.prev,t))||ms(n,t)&&we(n.prev,n,n.next)>0&&we(t.prev,t,t.next)>0)}function we(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ms(n,t){return n.x===t.x&&n.y===t.y}function ou(n,t,e,i){let s=Kr(we(n,t,e)),r=Kr(we(n,t,i)),o=Kr(we(e,i,n)),a=Kr(we(e,i,t));return!!(s!==r&&o!==a||s===0&&Jr(n,e,t)||r===0&&Jr(n,i,t)||o===0&&Jr(e,n,i)||a===0&&Jr(e,t,i))}function Jr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Kr(n){return n>0?1:n<0?-1:0}function Md(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&ou(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Js(n,t){return we(n.prev,n,n.next)<0?we(n,t,n.next)>=0&&we(n,n.prev,t)>=0:we(n,t,n.prev)<0||we(n,n.next,t)<0}function Sd(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function au(n,t){let e=hl(n.i,n.x,n.y),i=hl(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function rh(n,t,e,i){let s=hl(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ks(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function hl(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bd(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ul=class{static triangulate(t,e,i=2){return ad(t,e,i)}},fi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];oh(t),ah(i,t);let o=t.length;e.forEach(oh);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,ah(i,e[c]);let a=ul.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function oh(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ah(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Li=class n extends ge{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,m=[],g=[],v=[],f=[];for(let p=0;p<h;p++){let M=p*d-o;for(let w=0;w<l;w++){let _=w*u-r;g.push(_,-M,0),v.push(0,0,1),f.push(w/a),f.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let w=M+l*p,_=M+l*(p+1),T=M+1+l*(p+1),b=M+1+l*p;m.push(w,_,b),m.push(_,T,b)}this.setIndex(m),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(v,3)),this.setAttribute("uv",new ie(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},$s=class n extends ge{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/s,m=new V,g=new Jt;for(let v=0;v<=s;v++){for(let f=0;f<=i;f++){let p=r+f/i*o;m.x=u*Math.cos(p),m.y=u*Math.sin(p),c.push(m.x,m.y,m.z),l.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<s;v++){let f=v*(i+1);for(let p=0;p<i;p++){let M=p+f,w=M,_=M+i+1,T=M+i+2,b=M+1;a.push(w,_,b),a.push(_,T,b)}}this.setIndex(a),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Dn=class n extends ge{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new V,d=new V,m=[],g=[],v=[],f=[];for(let p=0;p<=i;p++){let M=[],w=p/i,_=o+w*a,T=t*Math.cos(_),b=Math.sqrt(t*t-T*T),x=0;p===0&&o===0?x=.5/e:p===i&&c===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let D=S/e,E=s+D*r;u.x=-b*Math.cos(E),u.y=T,u.z=b*Math.sin(E),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),f.push(D+x,1-w),M.push(l++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){let w=h[p][M+1],_=h[p][M],T=h[p+1][M],b=h[p+1][M+1];(p!==0||o>0)&&m.push(w,_,b),(p!==i-1||c<Math.PI)&&m.push(_,T,b)}this.setIndex(m),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(v,3)),this.setAttribute("uv",new ie(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function zi(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(lh(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(lh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function He(n){let t={};for(let e=0;e<n.length;e++){let i=zi(n[e]);for(let s in i)t[s]=i[s]}return t}function lh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function wd(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ql(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var lu={clone:zi,merge:He},Td=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ad=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends In{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Td,this.fragmentShader=Ad,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zi(t.uniforms),this.uniformsGroups=wd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Jt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new fe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new se().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},vo=class extends dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var js=class extends In{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Vt(16777215),this.specular=new Vt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fr,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=sr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var pn=class extends In{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fr,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=sr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},yo=class extends In{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Mo=class extends In{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};var Qs=class extends fn{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function ns(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function $r(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var di=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},So=class extends di{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ol,endingEnd:ol}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case al:r=t,a=2*e-i;break;case ll:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case al:o=t,c=2*i-e;break;case ll:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(i-e)/(s-e),v=g*g,f=v*g,p=-d*f+2*d*v-d*g,M=(1+d)*f+(-1.5-2*d)*v+(-.5+d)*g+1,w=(-1-m)*f+(1.5+m)*v+.5*g,_=m*f-m*v;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+M*o[l+T]+w*o[c+T]+_*o[u+T];return r}},bo=class extends di{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},wo=class extends di{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},To=class extends di{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-e)/(s-e),v=1-g;for(let f=0;f!==a;++f)r[f]=o[l+f]*v+o[c+f]*g;return r}let d=a*2,m=t-1;for(let g=0;g!==a;++g){let v=o[l+g],f=o[c+g],p=m*d+g*2,M=u[p],w=u[p+1],_=t*d+g*2,T=h[_],b=h[_+1],x=Cd(i,e,M,T,s);r[g]=cu(x,v,w,b,f)}return r}};function cu(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Ed(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Cd(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=cu(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let c=Ed(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var an=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ns(e,this.TimeBufferType),this.values=ns(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ns(t.times,Array),values:ns(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),$r(t.settings)&&(i.settings={inTangents:ns(t.settings.inTangents,Array),outTangents:ns(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new So(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new To(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case zs:e=this.InterpolantFactoryMethodDiscrete;break;case ho:e=this.InterpolantFactoryMethodLinear;break;case to:e=this.InterpolantFactoryMethodSmooth;break;case rl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return $t("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zs;case this.InterpolantFactoryMethodLinear:return ho;case this.InterpolantFactoryMethodSmooth:return to;case this.InterpolantFactoryMethodBezier:return rl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;$r(this.settings)&&(ch(this.settings.inTangents,t),ch(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;$r(this.settings)&&(hh(this.settings.inTangents,t),hh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Qt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Qt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Ef(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Qt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===to,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,d=u-i,m=u+i;for(let g=0;g!==i;++g){let v=e[u+g];if(v!==e[d+g]||v!==e[m+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let m=0;m!==i;++m)e[d+m]=e[u+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,$r(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ch(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function hh(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=ho;var pi=class extends an{constructor(t,e,i){super(t,e,i)}};pi.prototype.ValueTypeName="bool";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=zs;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ao=class extends an{constructor(t,e,i,s){super(t,e,i,s)}};Ao.prototype.ValueTypeName="color";var Eo=class extends an{constructor(t,e,i,s){super(t,e,i,s)}};Eo.prototype.ValueTypeName="number";var Co=class extends di{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)$e.slerpFlat(r,0,o,l-a,o,l,c);return r}},tr=class extends an{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Co(this.times,this.values,this.getValueSize(),t)}};tr.prototype.ValueTypeName="quaternion";tr.prototype.InterpolantFactoryMethodSmooth=void 0;var mi=class extends an{constructor(t,e,i){super(t,e,i)}};mi.prototype.ValueTypeName="string";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=zs;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends an{constructor(t,e,i,s){super(t,e,i,s)}};Ro.prototype.ValueTypeName="vector";var Io=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let m=l[u],g=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hu=new Io,Po=class{constructor(t){this.manager=t!==void 0?t:hu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Po.DEFAULT_MATERIAL_NAME="__DEFAULT";var er=class extends Fe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var sl=new se,uh=new V,fh=new V,Lo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=tn,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pn,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;uh.setFromMatrixPosition(t.matrixWorld),e.position.copy(uh),fh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){sl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(sl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===as||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(sl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},jr=new V,Qr=new $e,An=new V,Di=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(jr,Qr,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jr,Qr,An.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(jr,Qr,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jr,Qr,An.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},li=new V,dh=new Jt,ph=new Jt,on=class extends Di{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=cs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Os*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cs*2*Math.atan(Math.tan(Os*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(li.x,li.y).multiplyScalar(-t/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(li.x,li.y).multiplyScalar(-t/li.z)}getViewSize(t,e){return this.getViewBounds(t,dh,ph),e.subVectors(ph,dh)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Os*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Kn=class extends Di{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fl=class extends Lo{constructor(){super(new Kn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gi=class extends er{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new fl}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},nr=class extends er{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var is=-90,ss=1,gs=class extends Fe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(is,ss,t,e);s.layers=this.layers,this.add(s);let r=new on(is,ss,t,e);r.layers=this.layers,this.add(r);let o=new on(is,ss,t,e);o.layers=this.layers,this.add(o);let a=new on(is,ss,t,e);a.layers=this.layers,this.add(a);let c=new on(is,ss,t,e);c.layers=this.layers,this.add(c);let l=new on(is,ss,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===hn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===as)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Do=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Yl="\\[\\]\\.:\\/",Rd=new RegExp("["+Yl+"]","g"),Zl="[^"+Yl+"]",Id="[^"+Yl.replace("\\.","")+"]",Pd=/((?:WC+[\/:])*)/.source.replace("WC",Zl),Ld=/(WCOD+)?/.source.replace("WCOD",Id),Dd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zl),Nd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zl),Ud=new RegExp("^"+Pd+Ld+Dd+Nd+"$"),Fd=["material","materials","bones","map"],dl=class{constructor(t,e,i){let s=i||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ye=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rd,"")}static parseTrackName(t){let e=Ud.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Fd.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=dl;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var m_=new Float32Array(1);var mh=new se,Ni=class{constructor(t,e,i=0,s=1/0){this.ray=new ds(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new us,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return mh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mh),this}intersectObject(t,e=!0,i=[]){return pl(t,this,i,e),i.sort(gh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)pl(t[s],this,i,e);return i.sort(gh),i}};function gh(n,t){return n.distance-t.distance}function pl(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)pl(r[o],t,e,!0)}}var ml=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}},xh=new Jt,Nn=class{constructor(t=new Jt(1/0,1/0),e=new Jt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=xh.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xh).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};function Jl(n,t,e,i){let s=Od(i);switch(e){case Nl:return n*t;case Fl:return n*t/s.components*s.byteLength;case ko:return n*t/s.components*s.byteLength;case _i:return n*t*2/s.components*s.byteLength;case Go:return n*t*2/s.components*s.byteLength;case Ul:return n*t*3/s.components*s.byteLength;case bn:return n*t*4/s.components*s.byteLength;case Vo:return n*t*4/s.components*s.byteLength;case or:case ar:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case lr:case cr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wo:case qo:return Math.max(n,16)*Math.max(t,8)/4;case Ho:case Xo:return Math.max(n,8)*Math.max(t,8)/2;case Yo:case Zo:case Ko:case $o:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Jo:case hr:case jo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ta:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ea:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case na:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ia:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case sa:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ra:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case oa:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case aa:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case la:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ca:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ha:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ua:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case fa:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case da:case pa:case ma:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ga:case xa:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ur:case _a:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Od(n){switch(n){case tn:case Il:return{byteLength:1,components:1};case ys:case Pl:case Sn:return{byteLength:2,components:1};case Bo:case zo:return{byteLength:2,components:4};case yn:case Oo:case Mn:return{byteLength:4,components:1};case Ll:case Dl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Lu(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function zd(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<u.length;m++){let g=u[d],v=u[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let m=0,g=u.length;m<g;m++){let v=u[m];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var kd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gd=`#ifdef USE_ALPHAHASH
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
#endif`,Vd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qd=`#ifdef USE_AOMAP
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
#endif`,Yd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zd=`#ifdef USE_BATCHING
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
#endif`,Jd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$d=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qd=`#ifdef USE_IRIDESCENCE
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
#endif`,tp=`#ifdef USE_BUMPMAP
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
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cp=`#define PI 3.141592653589793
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
} // validated`,hp=`vec3 transformedNormal = objectNormal;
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
#endif`,up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mp="gl_FragColor = linearToOutputTexel( gl_FragColor );",gp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ap=`#ifdef USE_GRADIENTMAP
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
}`,Ep=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ip=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Lp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fp=`PhysicalMaterial material;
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
#endif`,Op=`uniform sampler2D dfgLUT;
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
}`,Bp=`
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
#endif`,zp=`#if defined( RE_IndirectDiffuse )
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
#endif`,kp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jp=`#if defined( USE_POINTS_UV )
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
#endif`,Kp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$p=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qp=`#if defined( USE_MORPHCOLORS )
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
#endif`,tm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`#ifdef USE_MORPHTARGETS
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
#endif`,nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,im=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lm=`#ifdef USE_NORMALMAP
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
#endif`,cm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,um=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_m=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ym=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wm=`float getShadowMask() {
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
}`,Tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Am=`#ifdef USE_SKINNING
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
#endif`,Em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dm=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#ifdef USE_TRANSMISSION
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,km=`uniform sampler2D t2D;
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
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vm=`uniform float backgroundBlurriness;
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`#include <common>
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
}`,qm=`#if DEPTH_PACKING == 3200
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
}`,Ym=`#define DISTANCE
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
}`,Zm=`#define DISTANCE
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
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Km=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$m=`uniform float scale;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Qm=`#include <common>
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
}`,tg=`uniform vec3 diffuse;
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
}`,eg=`#define LAMBERT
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
}`,ng=`#define LAMBERT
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
}`,ig=`#define MATCAP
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
}`,sg=`#define MATCAP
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
}`,rg=`#define NORMAL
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
}`,og=`#define NORMAL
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
}`,ag=`#define PHONG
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
}`,lg=`#define PHONG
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
}`,cg=`#define STANDARD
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
}`,hg=`#define STANDARD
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
}`,ug=`#define TOON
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
}`,fg=`#define TOON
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
}`,dg=`uniform float size;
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#include <common>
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
}`,gg=`uniform vec3 color;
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
}`,xg=`uniform float rotation;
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
}`,_g=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:kd,alphahash_pars_fragment:Gd,alphamap_fragment:Vd,alphamap_pars_fragment:Hd,alphatest_fragment:Wd,alphatest_pars_fragment:Xd,aomap_fragment:qd,aomap_pars_fragment:Yd,batching_pars_vertex:Zd,batching_vertex:Jd,begin_vertex:Kd,beginnormal_vertex:$d,bsdfs:jd,iridescence_fragment:Qd,bumpmap_pars_fragment:tp,clipping_planes_fragment:ep,clipping_planes_pars_fragment:np,clipping_planes_pars_vertex:ip,clipping_planes_vertex:sp,color_fragment:rp,color_pars_fragment:op,color_pars_vertex:ap,color_vertex:lp,common:cp,defaultnormal_vertex:hp,displacementmap_pars_vertex:up,displacementmap_vertex:fp,emissivemap_fragment:dp,emissivemap_pars_fragment:pp,colorspace_fragment:mp,colorspace_pars_fragment:gp,envmap_fragment:xp,envmap_common_pars_fragment:_p,envmap_pars_fragment:vp,envmap_pars_vertex:yp,envmap_physical_pars_fragment:Pp,envmap_vertex:Mp,fog_vertex:Sp,fog_pars_vertex:bp,fog_fragment:wp,fog_pars_fragment:Tp,gradientmap_pars_fragment:Ap,lightmap_pars_fragment:Ep,lights_lambert_fragment:Cp,lights_lambert_pars_fragment:Rp,lights_pars_begin:Ip,lights_toon_fragment:Lp,lights_toon_pars_fragment:Dp,lights_phong_fragment:Np,lights_phong_pars_fragment:Up,lights_physical_fragment:Fp,lights_physical_pars_fragment:Op,lights_fragment_begin:Bp,lights_fragment_maps:zp,lights_fragment_end:kp,lightprobes_pars_fragment:Gp,logdepthbuf_fragment:Vp,logdepthbuf_pars_fragment:Hp,logdepthbuf_pars_vertex:Wp,logdepthbuf_vertex:Xp,map_fragment:qp,map_pars_fragment:Yp,map_particle_fragment:Zp,map_particle_pars_fragment:Jp,metalnessmap_fragment:Kp,metalnessmap_pars_fragment:$p,morphinstance_vertex:jp,morphcolor_vertex:Qp,morphnormal_vertex:tm,morphtarget_pars_vertex:em,morphtarget_vertex:nm,normal_fragment_begin:im,normal_fragment_maps:sm,normal_pars_fragment:rm,normal_pars_vertex:om,normal_vertex:am,normalmap_pars_fragment:lm,clearcoat_normal_fragment_begin:cm,clearcoat_normal_fragment_maps:hm,clearcoat_pars_fragment:um,iridescence_pars_fragment:fm,opaque_fragment:dm,packing:pm,premultiplied_alpha_fragment:mm,project_vertex:gm,dithering_fragment:xm,dithering_pars_fragment:_m,roughnessmap_fragment:vm,roughnessmap_pars_fragment:ym,shadowmap_pars_fragment:Mm,shadowmap_pars_vertex:Sm,shadowmap_vertex:bm,shadowmask_pars_fragment:wm,skinbase_vertex:Tm,skinning_pars_vertex:Am,skinning_vertex:Em,skinnormal_vertex:Cm,specularmap_fragment:Rm,specularmap_pars_fragment:Im,tonemapping_fragment:Pm,tonemapping_pars_fragment:Lm,transmission_fragment:Dm,transmission_pars_fragment:Nm,uv_pars_fragment:Um,uv_pars_vertex:Fm,uv_vertex:Om,worldpos_vertex:Bm,background_vert:zm,background_frag:km,backgroundCube_vert:Gm,backgroundCube_frag:Vm,cube_vert:Hm,cube_frag:Wm,depth_vert:Xm,depth_frag:qm,distance_vert:Ym,distance_frag:Zm,equirect_vert:Jm,equirect_frag:Km,linedashed_vert:$m,linedashed_frag:jm,meshbasic_vert:Qm,meshbasic_frag:tg,meshlambert_vert:eg,meshlambert_frag:ng,meshmatcap_vert:ig,meshmatcap_frag:sg,meshnormal_vert:rg,meshnormal_frag:og,meshphong_vert:ag,meshphong_frag:lg,meshphysical_vert:cg,meshphysical_frag:hg,meshtoon_vert:ug,meshtoon_frag:fg,points_vert:dg,points_frag:pg,shadow_vert:mg,shadow_frag:gg,sprite_vert:xg,sprite_frag:_g},kt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},On={basic:{uniforms:He([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:He([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:He([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:He([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:He([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:He([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:He([kt.points,kt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:He([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:He([kt.common,kt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:He([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:He([kt.sprite,kt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:He([kt.common,kt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:He([kt.lights,kt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};On.physical={uniforms:He([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var va={r:0,b:0,g:0},vg=new se,Du=new jt;Du.set(-1,0,0,0,1,0,0,0,1);function yg(n,t,e,i,s,r){let o=new Vt(0),a=s===!0?0:1,c,l,h=null,u=0,d=null;function m(M){let w=M.isScene===!0?M.background:null;if(w&&w.isTexture){let _=M.backgroundBlurriness>0;w=t.get(w,_)}return w}function g(M){let w=!1,_=m(M);_===null?f(o,a):_&&_.isColor&&(f(_,1),w=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(M,w){let _=m(w);_&&_.isCubeTexture?(l===void 0&&(l=new ue(new hi(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:zi(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,b,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(vg.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Du),l.material.toneMapped=le.getTransfer(_.colorSpace)!==me,(h!==_||u!==_.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ue(new Li(2,2),new dn({name:"BackgroundMaterial",uniforms:zi(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=le.getTransfer(_.colorSpace)!==me,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,w){M.getRGB(va,ql(n)),e.buffers.color.setClear(va.r,va.g,va.b,w,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,w=1){o.set(M),a=w,f(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,f(o,a)},render:g,addToRenderList:v,dispose:p}}function Mg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(I,L,B,P,U){let H=!1,z=u(I,P,B,L);r!==z&&(r=z,l(r.object)),H=m(I,P,B,U),H&&g(I,P,B,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(I,L,B,P),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return n.createVertexArray()}function l(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function u(I,L,B,P){let U=P.wireframe===!0,H=i[L.id];H===void 0&&(H={},i[L.id]=H);let z=I.isInstancedMesh===!0?I.id:0,nt=H[z];nt===void 0&&(nt={},H[z]=nt);let X=nt[B.id];X===void 0&&(X={},nt[B.id]=X);let Q=X[U];return Q===void 0&&(Q=d(c()),X[U]=Q),Q}function d(I){let L=[],B=[],P=[];for(let U=0;U<e;U++)L[U]=0,B[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:B,attributeDivisors:P,object:I,attributes:{},index:null}}function m(I,L,B,P){let U=r.attributes,H=L.attributes,z=0,nt=B.getAttributes();for(let X in nt)if(nt[X].location>=0){let j=U[X],bt=H[X];if(bt===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(bt=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(bt=I.instanceColor)),j===void 0||j.attribute!==bt||bt&&j.data!==bt.data)return!0;z++}return r.attributesNum!==z||r.index!==P}function g(I,L,B,P){let U={},H=L.attributes,z=0,nt=B.getAttributes();for(let X in nt)if(nt[X].location>=0){let j=H[X];j===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(j=I.instanceColor));let bt={};bt.attribute=j,j&&j.data&&(bt.data=j.data),U[X]=bt,z++}r.attributes=U,r.attributesNum=z,r.index=P}function v(){let I=r.newAttributes;for(let L=0,B=I.length;L<B;L++)I[L]=0}function f(I){p(I,0)}function p(I,L){let B=r.newAttributes,P=r.enabledAttributes,U=r.attributeDivisors;B[I]=1,P[I]===0&&(n.enableVertexAttribArray(I),P[I]=1),U[I]!==L&&(n.vertexAttribDivisor(I,L),U[I]=L)}function M(){let I=r.newAttributes,L=r.enabledAttributes;for(let B=0,P=L.length;B<P;B++)L[B]!==I[B]&&(n.disableVertexAttribArray(B),L[B]=0)}function w(I,L,B,P,U,H,z){z===!0?n.vertexAttribIPointer(I,L,B,U,H):n.vertexAttribPointer(I,L,B,P,U,H)}function _(I,L,B,P){v();let U=P.attributes,H=B.getAttributes(),z=L.defaultAttributeValues;for(let nt in H){let X=H[nt];if(X.location>=0){let Q=U[nt];if(Q===void 0&&(nt==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),nt==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor)),Q!==void 0){let j=Q.normalized,bt=Q.itemSize,Et=t.get(Q);if(Et===void 0)continue;let ot=Et.buffer,yt=Et.type,gt=Et.bytesPerElement,K=yt===n.INT||yt===n.UNSIGNED_INT||Q.gpuType===Oo;if(Q.isInterleavedBufferAttribute){let Z=Q.data,$=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,dt=Q.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let N=0;N<X.locationSize;N++)p(X.location+N,Z.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let N=0;N<X.locationSize;N++)f(X.location+N);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let N=0;N<X.locationSize;N++)w(X.location+N,bt/X.locationSize,yt,j,$*gt,(dt+bt/X.locationSize*N)*gt,K)}else{if(Q.isInstancedBufferAttribute){for(let Z=0;Z<X.locationSize;Z++)p(X.location+Z,Q.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Z=0;Z<X.locationSize;Z++)f(X.location+Z);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let Z=0;Z<X.locationSize;Z++)w(X.location+Z,bt/X.locationSize,yt,j,bt*gt,bt/X.locationSize*Z*gt,K)}}else if(z!==void 0){let j=z[nt];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(X.location,j);break;case 3:n.vertexAttrib3fv(X.location,j);break;case 4:n.vertexAttrib4fv(X.location,j);break;default:n.vertexAttrib1fv(X.location,j)}}}}M()}function T(){D();for(let I in i){let L=i[I];for(let B in L){let P=L[B];for(let U in P){let H=P[U];for(let z in H)h(H[z].object),delete H[z];delete P[U]}}delete i[I]}}function b(I){if(i[I.id]===void 0)return;let L=i[I.id];for(let B in L){let P=L[B];for(let U in P){let H=P[U];for(let z in H)h(H[z].object),delete H[z];delete P[U]}}delete i[I.id]}function x(I){for(let L in i){let B=i[L];for(let P in B){let U=B[P];if(U[I.id]===void 0)continue;let H=U[I.id];for(let z in H)h(H[z].object),delete H[z];delete U[I.id]}}}function S(I){for(let L in i){let B=i[L],P=I.isInstancedMesh===!0?I.id:0,U=B[P];if(U!==void 0){for(let H in U){let z=U[H];for(let nt in z)h(z[nt].object),delete z[nt];delete U[H]}delete B[P],Object.keys(B).length===0&&delete i[L]}}}function D(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:f,disableUnusedAttributes:M}}function Sg(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function o(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let d=0;for(let m=0;m<h;m++)d+=l[m];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function bg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==bn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===Sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==tn&&x!==Mn&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&($t("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:_,maxSamples:T,samples:b}}function wg(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Ke,a=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||i!==0||s;return s=d,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,m){let g=u.clippingPlanes,v=u.clipIntersection,f=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!f)r?h(null):l();else{let M=r?0:i,w=M*4,_=p.clippingState||null;c.value=_,_=h(g,d,w,m);for(let T=0;T!==w;++T)_[T]=e[T];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,m,g){let v=u!==null?u.length:0,f=null;if(v!==0){if(f=c.value,g!==!0||f===null){let p=m+v*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(f===null||f.length<p)&&(f=new Float32Array(p));for(let w=0,_=m;w!==v;++w,_+=4)o.copy(u[w]).applyMatrix4(M,a),o.normal.toArray(f,_),f[_+3]=o.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,f}}var mr=class extends Ye{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Xs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hi(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:zi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ze,blending:Ui});r.uniforms.tEquirect.value=e;let o=new ue(s,r),a=e.minFilter;return e.minFilter===$n&&(e.minFilter=qe),new gs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},uu=256,Tg=3,Ag=20,Nu=256,Uu=16,Eg=3,Cg=new V,Rg=new Vt,Ma=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new gs(1,10,null),this._boxMesh=new ue(new hi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Cg}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,m=c.autoClearDepth,g=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(Rg));let f=new gs(i,s,h);return f.position.copy(a),f.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=m,c.autoClearStencil=g,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=du(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(uu,Hl(t))}_fromTexture(t,e){t.mapping===Oi||t.mapping===vs?this._setSize(t.image.length===0?uu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=fu(t,!1,!1),i=Math.log2(t)-Tg;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=fu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Oi||t.mapping===vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=pu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=du()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ig(),this._integrationMaterial=Pg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Uu);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Eg)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Nu*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Lg());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function fu(n,t,e){return new mr(n,{minFilter:$n,generateMipmaps:t,type:Sn,colorSpace:Ci,depthBuffer:e})}function gr(n,t,e){return new dn({name:n,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:Ze,blending:Ui,depthTest:!1,depthWrite:!1})}function Ig(){return gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nu}u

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
	`)}function Pg(){return gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uu}},`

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
	`)}function Lg(){return gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ag}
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
	`)}function du(){return gr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pu(){return gr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Dg(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,m=!1){return d==null?null:m?o(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===No||m===Uo)if(t.has(d)){let g=t.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let v=new mr(g.height);return v.fromEquirectangularTexture(n,d),t.set(d,v),d.addEventListener("dispose",l),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,g=m===No||m===Uo,v=m===Oi||m===vs;if(g||v){let f=e.get(d),p=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new Ma(n)),f=g?i.fromEquirectangular(d,f):i.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),f.texture;if(f!==void 0)return f.texture;{let M=d.image;return g&&M&&M.height>0||v&&M&&c(M)?(i===null&&(i=new Ma(n)),f=g?i.fromEquirectangular(d):i.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),d.addEventListener("dispose",h),f.texture):null}}}return d}function a(d,m){return m===No?d.mapping=Oi:m===Uo&&(d.mapping=vs),d}function c(d){let m=0,g=6;for(let v=0;v<g;v++)d[v]!==void 0&&m++;return m===g}function l(d){let m=d.target;m.removeEventListener("dispose",l);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function h(d){let m=d.target;m.removeEventListener("dispose",h);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Ng(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Fs("WebGLRenderer: "+i+" extension not supported."),s}}}function Ug(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let f in g.attributes)t.remove(g.attributes[f]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(g){let v=g.attributes;for(let f in v)t.update(v[f],n.ARRAY_BUFFER)}function u(g){let v=g.index,f=g.attributes.position,p=0;if(f===void 0)return;let M=v!==null?v.array.length:f.array.length/3-1,w=f.count>=65535?Ws:Hs,_=new w(Math.ceil(M/3)*6,1),T=_.array;if(v!==null){let x=v.array;p=v.version;for(let S=0,D=0;S<M;S+=3){let E=x[S+0],I=x[S+1],L=x[S+2];T[D++]=E,T[D++]=I,T[D++]=I,T[D++]=L,T[D++]=L,T[D++]=E}}else{p=f.version;for(let x=0,S=0;x<M;x+=3){let D=x+0,E=x+1,I=x+2;T[S++]=D,T[S++]=E,T[S++]=E,T[S++]=I,T[S++]=I,T[S++]=D}}_.version=p;let b=r.get(g);b&&t.remove(b),r.set(g,_)}function d(g){let v=r.get(g);if(v){let f=g.index;f!==null&&v.version<f.version&&u(g)}else u(g);return r.get(g)}function m(){for(let g in s){let v=s[g].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:d,dispose:m}}function Fg(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function l(u,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,u*o,m),e.update(d,i,m))}function h(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,m);let v=0;for(let f=0;f<m;f++)v+=d[f];e.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Og(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Qt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Bg(n,t,e){let i=new WeakMap,s=new fe;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let D=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],w=0;m===!0&&(w=1),g===!0&&(w=2),v===!0&&(w=3);let _=a.attributes.position.count*w,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*T*4*u),x=new Vs(b,_,T,u);x.type=Mn,x.needsUpdate=!0;let S=w*4;for(let E=0;E<u;E++){let I=f[E],L=p[E],B=M[E],P=_*T*4*E;for(let U=0;U<I.count;U++){let H=U*S;m===!0&&(s.fromBufferAttribute(I,U),b[P+H+0]=s.x,b[P+H+1]=s.y,b[P+H+2]=s.z,b[P+H+3]=0),g===!0&&(s.fromBufferAttribute(L,U),b[P+H+4]=s.x,b[P+H+5]=s.y,b[P+H+6]=s.z,b[P+H+7]=0),v===!0&&(s.fromBufferAttribute(B,U),b[P+H+8]=s.x,b[P+H+9]=s.y,b[P+H+10]=s.z,b[P+H+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new Jt(_,T)},i.set(a,d),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let m=0;for(let v=0;v<l.length;v++)m+=l[v];let g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function zg(n,t,e,i,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return d}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var kg={[Sl]:"LINEAR_TONE_MAPPING",[bl]:"REINHARD_TONE_MAPPING",[wl]:"CINEON_TONE_MAPPING",[Tl]:"ACES_FILMIC_TONE_MAPPING",[El]:"AGX_TONE_MAPPING",[Cl]:"NEUTRAL_TONE_MAPPING",[Al]:"CUSTOM_TONE_MAPPING"};function Gg(n,t,e,i,s,r){let o=new Ye(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new ge;h.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ie([0,2,0,0,2,0],2));let u=new vo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ue(h,u),m=new Kn(-1,1,1,-1,0,1),g=null,v=null,f=!1,p,M=null,w=[],_=!1;this.setSize=function(T,b){o.setSize(T,b),a!==null&&a.setSize(T,b),c!==null&&c.setSize(T,b);for(let x=0;x<w.length;x++){let S=w[x];S.setSize&&S.setSize(T,b)}},this.setEffects=function(T){w=T,_=w.length>0&&w[0].isRenderPass===!0;let b=o.width,x=o.height;w.length>0&&a===null&&(a=new Ye(b,x,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),c=new Ye(b,x,{type:Sn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&w.some(D=>D.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&l===null&&(l=new Jn(b,x),r===!0&&(l.format=jn,l.type=Bi)),o.dispose(),o.depthTexture=S?l:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let D=0;D<w.length;D++){let E=w[D];E.setSize&&E.setSize(b,x),S&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(l)}},this.begin=function(T,b){if(f||T.toneMapping===Un&&w.length===0)return!1;if(M=b,b!==null){let x=b.width,S=b.height;(o.width!==x||o.height!==S)&&this.setSize(x,S)}return _===!1&&T.setRenderTarget(o),p=T.toneMapping,T.toneMapping=Un,!0},this.hasRenderPass=function(){return _},this.end=function(T,b){T.toneMapping=p,f=!0;let x=o,S=a;for(let D=0;D<w.length;D++){let E=w[D];E.enabled!==!1&&(E.render(T,S,x,b),E.needsSwap!==!1&&(x=S,S=S===a?c:a))}if(g!==T.outputColorSpace||v!==T.toneMapping){g=T.outputColorSpace,v=T.toneMapping,u.defines={},le.getTransfer(g)===me&&(u.defines.SRGB_TRANSFER="");let D=kg[v];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(M),T.render(d,m),M=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Fu=new je,Ou=new Jn(1,1),Bu=new qs(1),zu=new Vs,ku=new po,Gu=new Xs,mu=[],gu=[],xu=new Float32Array(16),_u=new Float32Array(9),vu=new Float32Array(4);function ws(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=mu[s];if(r===void 0&&(r=new Float32Array(s),mu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Re(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ie(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Sa(n,t){let e=gu[t];e===void 0&&(e=new Int32Array(t),gu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Vg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Hg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;n.uniform2fv(this.addr,t),Ie(e,t)}}function Wg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;n.uniform3fv(this.addr,t),Ie(e,t)}}function Xg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;n.uniform4fv(this.addr,t),Ie(e,t)}}function qg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Re(e,i))return;vu.set(i),n.uniformMatrix2fv(this.addr,!1,vu),Ie(e,i)}}function Yg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Re(e,i))return;_u.set(i),n.uniformMatrix3fv(this.addr,!1,_u),Ie(e,i)}}function Zg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Re(e,i))return;xu.set(i),n.uniformMatrix4fv(this.addr,!1,xu),Ie(e,i)}}function Jg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Kg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;n.uniform2iv(this.addr,t),Ie(e,t)}}function $g(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;n.uniform3iv(this.addr,t),Ie(e,t)}}function jg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;n.uniform4iv(this.addr,t),Ie(e,t)}}function Qg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function t0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;n.uniform2uiv(this.addr,t),Ie(e,t)}}function e0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;n.uniform3uiv(this.addr,t),Ie(e,t)}}function n0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;n.uniform4uiv(this.addr,t),Ie(e,t)}}function ba(n){return n.version===0&&(n.compareFunction=zl,n.needsUpdate=!0),n}function i0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ba(Ou):r=Fu,e.setTexture2D(t||r,s)}function s0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ku,s)}function r0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ba(Bu):r=Gu,e.setTextureCube(t||r,s)}function o0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||zu,s)}function a0(n){switch(n){case 5126:return Vg;case 35664:return Hg;case 35665:return Wg;case 35666:return Xg;case 35674:return qg;case 35675:return Yg;case 35676:return Zg;case 5124:case 35670:return Jg;case 35667:case 35671:return Kg;case 35668:case 35672:return $g;case 35669:case 35673:return jg;case 5125:return Qg;case 36294:return t0;case 36295:return e0;case 36296:return n0;case 35678:case 36198:case 36298:case 36306:case 35682:return i0;case 35679:case 36299:case 36307:return s0;case 35680:case 36300:case 36308:case 36293:return r0;case 36289:case 36303:case 36311:case 36292:return o0}}function l0(n,t){n.uniform1fv(this.addr,t)}function c0(n,t){let e=ws(t,this.size,2);n.uniform2fv(this.addr,e)}function h0(n,t){let e=ws(t,this.size,3);n.uniform3fv(this.addr,e)}function u0(n,t){let e=ws(t,this.size,4);n.uniform4fv(this.addr,e)}function f0(n,t){let e=ws(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function d0(n,t){let e=ws(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function p0(n,t){let e=ws(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function m0(n,t){n.uniform1iv(this.addr,t)}function g0(n,t){n.uniform2iv(this.addr,t)}function x0(n,t){n.uniform3iv(this.addr,t)}function _0(n,t){n.uniform4iv(this.addr,t)}function v0(n,t){n.uniform1uiv(this.addr,t)}function y0(n,t){n.uniform2uiv(this.addr,t)}function M0(n,t){n.uniform3uiv(this.addr,t)}function S0(n,t){n.uniform4uiv(this.addr,t)}function b0(n,t,e){let i=this.cache,s=t.length,r=Sa(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=ba(Ou):o=Fu;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function w0(n,t,e){let i=this.cache,s=t.length,r=Sa(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ku,r[o])}function T0(n,t,e){let i=this.cache,s=t.length,r=Sa(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=ba(Bu):o=Gu;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function A0(n,t,e){let i=this.cache,s=t.length,r=Sa(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||zu,r[o])}function E0(n){switch(n){case 5126:return l0;case 35664:return c0;case 35665:return h0;case 35666:return u0;case 35674:return f0;case 35675:return d0;case 35676:return p0;case 5124:case 35670:return m0;case 35667:case 35671:return g0;case 35668:case 35672:return x0;case 35669:case 35673:return _0;case 5125:return v0;case 36294:return y0;case 36295:return M0;case 36296:return S0;case 35678:case 36198:case 36298:case 36306:case 35682:return b0;case 35679:case 36299:case 36307:return w0;case 35680:case 36300:case 36308:case 36293:return T0;case 36289:case 36303:case 36311:case 36292:return A0}}var jl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=a0(e.type)}},Ql=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=E0(e.type)}},tc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Kl=/(\w+)(\])?(\[|\.)?/g;function yu(n,t){n.seq.push(t),n.map[t.id]=t}function C0(n,t,e){let i=n.name,s=i.length;for(Kl.lastIndex=0;;){let r=Kl.exec(i),o=Kl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){yu(e,l===void 0?new jl(a,n,t):new Ql(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new tc(a),yu(e,u)),e=u}}}var Ss=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);C0(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Mu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var R0=37297,I0=0;function P0(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Su=new jt;function L0(n){le._getMatrix(Su,le.workingColorSpace,n);let t=`mat3( ${Su.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(n)){case ks:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function bu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+P0(n.getShaderSource(t),a)}else return r}function D0(n,t){let e=L0(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var N0={[Sl]:"Linear",[bl]:"Reinhard",[wl]:"Cineon",[Tl]:"ACESFilmic",[El]:"AgX",[Cl]:"Neutral",[Al]:"Custom"};function U0(n,t){let e=N0[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ya=new V;function F0(){le.getLuminanceCoefficients(ya);let n=ya.x.toFixed(4),t=ya.y.toFixed(4),e=ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pr).join(`
`)}function B0(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function z0(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function pr(n){return n!==""}function wu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Tu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var k0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ec(n){return n.replace(k0,G0)}function G0(n,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ec(e)}var V0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Au(n){return n.replace(V0,H0)}function H0(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Eu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var W0={[ir]:"SHADOWMAP_TYPE_PCF",[xs]:"SHADOWMAP_TYPE_VSM"};function X0(n){return W0[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var q0={[vs]:"ENVMAP_MODE_REFRACTION"};function Y0(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":q0[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Z0={[sr]:"ENVMAP_BLENDING_MULTIPLY",[zh]:"ENVMAP_BLENDING_MIX",[kh]:"ENVMAP_BLENDING_ADD"};function J0(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Z0[n.combine]||"ENVMAP_BLENDING_NONE"}function K0(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=X0(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Y0(e),u=J0(e),d=O0(e),m=B0(r),g=s.createProgram(),v,f,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(pr).join(`
`),v.length>0&&(v+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(pr).join(`
`),f.length>0&&(f+=`
`)):(v=[Eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),f=[Eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Un?"#define TONE_MAPPING":"",e.toneMapping!==Un?ne.tonemapping_pars_fragment:"",e.toneMapping!==Un?U0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,D0("linearToOutputTexel",e.outputColorSpace),F0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pr).join(`
`)),o=ec(o),o=wu(o,e),o=Tu(o,e),a=ec(a),a=wu(a,e),a=Tu(a,e),o=Au(o),a=Au(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,f=["#define varying in",e.glslVersion===kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=p+v+o,w=p+f+a,_=Mu(s,s.VERTEX_SHADER,M),T=Mu(s,s.FRAGMENT_SHADER,w);s.attachShader(g,_),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(E){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(_)||"",B=s.getShaderInfoLog(T)||"",P=I.trim(),U=L.trim(),H=B.trim(),z=!0,nt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,_,T);else{let X=bu(s,_,"vertex"),Q=bu(s,T,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+P+`
`+X+`
`+Q)}else P!==""?$t("WebGLProgram: Program Info Log:",P):(U===""||H==="")&&(nt=!1);nt&&(E.diagnostics={runnable:z,programLog:P,vertexShader:{log:U,prefix:v},fragmentShader:{log:H,prefix:f}})}s.deleteShader(_),s.deleteShader(T),x=new Ss(s,g),S=z0(s,g)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,R0)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=I0++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=T,this}var $0=0,nc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ic(t),e.set(t,i)),i}},ic=class{constructor(t){this.id=$0++,this.code=t,this.usedTimes=0}};function j0(n){return n===_i||n===hr||n===ur}function Q0(n,t,e,i,s,r){let o=new us,a=new nc,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,S,D,E,I,L){let B=E.fog,P=I.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||U,H),nt=d[x.type],X=i.precision;x.precision!==null&&(X=i.getMaxPrecision(x.precision),X!==x.precision&&$t("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let Q=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,j=Q!==void 0?Q.length:0,bt=0;P.morphAttributes.position!==void 0&&(bt=1),P.morphAttributes.normal!==void 0&&(bt=2),P.morphAttributes.color!==void 0&&(bt=3);let Et,ot,yt,gt;if(nt){let Ot=On[nt];Et=Ot.vertexShader,ot=Ot.fragmentShader}else{Et=x.vertexShader,ot=x.fragmentShader;let Ot=a.getVertexShaderStage(x),re=a.getFragmentShaderStage(x);a.update(x,Ot,re),yt=Ot.id,gt=re.id}let K=n.getRenderTarget(),Z=n.state.buffers.depth.getReversed(),$=I.isInstancedMesh===!0,dt=I.isBatchedMesh===!0,N=!!x.map,q=!!x.matcap,Y=!!z,st=Y&&z.isPMREMTexture===!0,ht=!!x.aoMap,Mt=!!x.lightMap,mt=!!x.bumpMap&&x.wireframe===!1,k=!!x.normalMap,J=!!x.displacementMap,it=!!x.emissiveMap,tt=!!x.metalnessMap,O=!!x.roughnessMap,at=x.anisotropy>0,R=x.clearcoat>0,St=x.diffuseRoughness>0,It=x.dispersion>0,wt=x.retroreflectivity>0,ct=x.iridescence>0,Pt=x.sheen>0,Ct=x.transmission>0,Nt=at&&!!x.anisotropyMap,C=R&&!!x.clearcoatMap,y=R&&!!x.clearcoatNormalMap,G=R&&!!x.clearcoatRoughnessMap,ut=St&&!!x.diffuseRoughnessMap,lt=ct&&!!x.iridescenceMap,Tt=ct&&!!x.iridescenceThicknessMap,Rt=Pt&&!!x.sheenColorMap,pt=Pt&&!!x.sheenRoughnessMap,xt=!!x.specularMap,Lt=!!x.specularColorMap,F=!!x.specularIntensityMap,vt=Ct&&!!x.transmissionMap,_t=Ct&&!!x.thicknessMap,Ft=!!x.gradientMap,Dt=!!x.alphaMap,Ut=x.alphaTest>0,Yt=!!x.alphaHash,te=!!x.extensions,At=Un;x.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(At=n.toneMapping);let Ht=st?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Kt={shaderID:nt,shaderType:x.type,shaderName:x.name,vertexShader:Et,fragmentShader:ot,defines:x.defines,customVertexShaderID:yt,customFragmentShaderID:gt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:dt,batchingColor:dt&&I._colorsTexture!==null,instancing:$,instancingColor:$&&I.instanceColor!==null,instancingMorph:$&&I.morphTexture!==null,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:N,matcap:q,envMap:Y,envMapMode:Y&&z.mapping,envMapPMREM:st,envMapMaxLod:st?Ht.length-1:null,envMapSize:st?Ht[0].width:null,aoMap:ht,lightMap:Mt,bumpMap:mt,normalMap:k,displacementMap:J,emissiveMap:it,normalMapObjectSpace:k&&x.normalMapType===Hh,normalMapTangentSpace:k&&x.normalMapType===fr,packedNormalMap:k&&x.normalMapType===fr&&j0(x.normalMap.format),metalnessMap:tt,roughnessMap:O,anisotropy:at,anisotropyMap:Nt,clearcoat:R,clearcoatMap:C,clearcoatNormalMap:y,clearcoatRoughnessMap:G,diffuseRoughness:St,diffuseRoughnessMap:ut,dispersion:It,retroreflection:wt,iridescence:ct,iridescenceMap:lt,iridescenceThicknessMap:Tt,sheen:Pt,sheenColorMap:Rt,sheenRoughnessMap:pt,specularMap:xt,specularColorMap:Lt,specularIntensityMap:F,transmission:Ct,transmissionMap:vt,thicknessMap:_t,gradientMap:Ft,opaque:x.transparent===!1&&x.blending===_s&&x.alphaToCoverage===!1,alphaMap:Dt,alphaTest:Ut,alphaHash:Yt,combine:x.combine,mapUv:N&&m(x.map.channel),aoMapUv:ht&&m(x.aoMap.channel),lightMapUv:Mt&&m(x.lightMap.channel),bumpMapUv:mt&&m(x.bumpMap.channel),normalMapUv:k&&m(x.normalMap.channel),displacementMapUv:J&&m(x.displacementMap.channel),emissiveMapUv:it&&m(x.emissiveMap.channel),metalnessMapUv:tt&&m(x.metalnessMap.channel),roughnessMapUv:O&&m(x.roughnessMap.channel),anisotropyMapUv:Nt&&m(x.anisotropyMap.channel),clearcoatMapUv:C&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&m(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&m(x.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:pt&&m(x.sheenRoughnessMap.channel),specularMapUv:xt&&m(x.specularMap.channel),specularColorMapUv:Lt&&m(x.specularColorMap.channel),specularIntensityMapUv:F&&m(x.specularIntensityMap.channel),transmissionMapUv:vt&&m(x.transmissionMap.channel),thicknessMapUv:_t&&m(x.thicknessMap.channel),alphaMapUv:Dt&&m(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(k||at),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(N||Dt),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&k===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Z,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:bt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:L.filter(Ot=>Ot.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:At,decodeVideoTexture:N&&x.map.isVideoTexture===!0&&le.getTransfer(x.map.colorSpace)===me,decodeVideoTextureEmissive:it&&x.emissiveMap.isVideoTexture===!0&&le.getTransfer(x.emissiveMap.colorSpace)===me,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Te,flipSided:x.side===Ze,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:te&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&x.extensions.multiDraw===!0||dt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Kt.vertexUv1s=c.has(1),Kt.vertexUv2s=c.has(2),Kt.vertexUv3s=c.has(3),c.clear(),Kt}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)S.push(D),S.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(f(S,x),p(S,x),S.push(n.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function f(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function p(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function M(x){let S=d[x.type],D;if(S){let E=On[S];D=lu.clone(E.uniforms)}else D=x.uniforms;return D}function w(x,S){let D=h.get(S);return D!==void 0?++D.usedTimes:(D=new K0(n,S,x,s),l.push(D),h.set(S,D)),D}function _(x){if(--x.usedTimes===0){let S=l.indexOf(x);l[S]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function b(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:M,acquireProgram:w,releaseProgram:_,releaseShaderCache:T,programs:l,dispose:b}}function tx(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ex(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Cu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ru(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function a(d,m,g,v,f,p){let M=n[t];return M===void 0?(M={id:d.id,object:d,geometry:m,material:g,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:f,group:p},n[t]=M):(M.id=d.id,M.object=d,M.geometry=m,M.material=g,M.materialVariant=o(d),M.groupOrder=v,M.renderOrder=d.renderOrder,M.z=f,M.group=p),t++,M}function c(d,m,g,v,f,p,M){M.reversedDepth===!0&&(f=-f);let w=a(d,m,g,v,f,p);g.transmission>0?i.push(w):g.transparent===!0?s.push(w):e.push(w)}function l(d,m,g,v,f,p){let M=a(d,m,g,v,f,p);g.transmission>0?i.unshift(M):g.transparent===!0?s.unshift(M):e.unshift(M)}function h(d,m){e.length>1&&e.sort(d||ex),i.length>1&&i.sort(m||Cu),s.length>1&&s.sort(m||Cu)}function u(){for(let d=t,m=n.length;d<m;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function nx(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Ru,n.set(i,[o])):s>=r.length?(o=new Ru,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function ix(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Vt};break;case"SpotLight":e={position:new V,direction:new V,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function sx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var rx=0;function ox(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ax(n){let t=new ix,e=sx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new V);let s=new V,r=new se,o=new se;function a(l){let h=0,u=0,d=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let m=0,g=0,v=0,f=0,p=0,M=0,w=0,_=0,T=0,b=0,x=0,S=0,D=0,E=0;l.sort(ox);for(let L=0,B=l.length;L<B;L++){let P=l[L],U=P.color,H=P.intensity,z=P.distance,nt=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===_i?nt=P.shadow.map.texture:nt=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=U.r*H,u+=U.g*H,d+=U.b*H;else if(P.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(P.sh.coefficients[X],H);E++}else if(P.isSunLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Q=P.shadow,j=e.get(P);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[g]=j,i.sunShadowMap[g]=nt;let bt=Q.getViewportCount();for(let Et=0;Et<bt;Et++)i.sunShadowMatrix[v+Et]=Q.getMatrix(Et),i.sunShadowCascade[v+Et]=Q._cascadeData[Et];v+=bt,g++}i.sun[m]=X,m++}else if(P.isDirectionalLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Q=P.shadow,j=e.get(P);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,i.directionalShadow[f]=j,i.directionalShadowMap[f]=nt,i.directionalShadowMatrix[f]=P.shadow.matrix,T++}i.directional[f]=X,f++}else if(P.isSpotLight){let X=t.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(U).multiplyScalar(H),X.distance=z,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,i.spot[M]=X;let Q=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,Q.updateMatrices(P),P.castShadow&&D++),i.spotLightMatrix[M]=Q.matrix,P.castShadow){let j=e.get(P);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,i.spotShadow[M]=j,i.spotShadowMap[M]=nt,x++}M++}else if(P.isRectAreaLight){let X=t.get(P);X.color.copy(U).multiplyScalar(H),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),i.rectArea[w]=X,w++}else if(P.isPointLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let Q=P.shadow,j=e.get(P);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,j.shadowCameraNear=Q.camera.near,j.shadowCameraFar=Q.camera.far,i.pointShadow[p]=j,i.pointShadowMap[p]=nt,i.pointShadowMatrix[p]=P.shadow.matrix,b++}i.point[p]=X,p++}else if(P.isHemisphereLight){let X=t.get(P);X.skyColor.copy(P.color).multiplyScalar(H),X.groundColor.copy(P.groundColor).multiplyScalar(H),i.hemi[_]=X,_++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=kt.LTC_FLOAT_1,i.rectAreaLTC2=kt.LTC_FLOAT_2):(i.rectAreaLTC1=kt.LTC_HALF_1,i.rectAreaLTC2=kt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let I=i.hash;(I.sunLength!==m||I.directionalLength!==f||I.pointLength!==p||I.spotLength!==M||I.rectAreaLength!==w||I.hemiLength!==_||I.numSunShadows!==g||I.numDirectionalShadows!==T||I.numPointShadows!==b||I.numSpotShadows!==x||I.numSpotMaps!==S||I.numLightProbes!==E)&&(i.sun.length=m,i.directional.length=f,i.spot.length=M,i.rectArea.length=w,i.point.length=p,i.hemi.length=_,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-D,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=E,I.sunLength=m,I.directionalLength=f,I.pointLength=p,I.spotLength=M,I.rectAreaLength=w,I.hemiLength=_,I.numSunShadows=g,I.numDirectionalShadows=T,I.numPointShadows=b,I.numSpotShadows=x,I.numSpotMaps=S,I.numLightProbes=E,i.version=rx++)}function c(l,h){let u=0,d=0,m=0,g=0,v=0,f=0,p=h.matrixWorldInverse;for(let M=0,w=l.length;M<w;M++){let _=l[M];if(_.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(p),u++}else if(_.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),d++}else if(_.isSpotLight){let T=i.spot[g];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),g++}else if(_.isRectAreaLight){let T=i.rectArea[v];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(p),o.identity(),r.copy(_.matrixWorld),r.premultiply(p),o.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){let T=i.point[m];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(p),m++}else if(_.isHemisphereLight){let T=i.hemi[f];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(p),f++}}}return{setup:a,setupView:c,state:i}}function Iu(n){let t=new ax(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function lx(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Iu(n),t.set(s,[a])):r>=o.length?(a=new Iu(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hx=`uniform sampler2D shadow_pass;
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
}`,ux=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],fx=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Pu=new se,dr=new V,$l=new V;function dx(n,t,e){let i=new Pn,s=new Jt,r=new Jt,o=new fe,a=new yo,c=new Mo,l={},h=e.maxTextureSize,u={[xi]:Ze,[Ze]:xi,[Te]:Te},d=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:cx,fragmentShader:hx}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new ge;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ue(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ir;let p=this.type;this.render=function(b,x,S){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;this.type===yh&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ir);let D=n.getRenderTarget(),E=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Ui),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let B=p!==this.type;B&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(U=>U.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,U=b.length;P<U;P++){let H=b[P],z=H.shadow;if(z===void 0){$t("WebGLShadowMap:",H,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let nt=z.getFrameExtents();s.multiply(nt),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,z.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||B===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===xs){if(H.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Ye(s.x,s.y,{format:_i,type:Sn,minFilter:qe,magFilter:qe,generateMipmaps:!1}),z.map.texture.name=H.name+".shadowMap",z.map.depthTexture=new Jn(s.x,s.y,Mn),z.map.depthTexture.name=H.name+".shadowMapDepth",z.map.depthTexture.format=Zn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=De,z.map.depthTexture.magFilter=De}else H.isPointLight?(z.map=new mr(s.x),z.map.depthTexture=new qs(s.x,yn)):(z.map=new Ye(s.x,s.y),z.map.depthTexture=new Jn(s.x,s.y,yn)),z.map.depthTexture.name=H.name+".shadowMap",z.map.depthTexture.format=Zn,this.type===ir?(z.map.depthTexture.compareFunction=X?Bl:Ol,z.map.depthTexture.minFilter=qe,z.map.depthTexture.magFilter=qe):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=De,z.map.depthTexture.magFilter=De);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let Q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();H.isPointLight!==!0&&z.updateMatrices(H,S);let j=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let bt=0;bt<Q;bt++){let Et=z.getCamera(bt);if(H.isPointLight){let ot=z.camera,yt=z.matrix,gt=H.distance||ot.far;gt!==ot.far&&(ot.far=gt,ot.updateProjectionMatrix()),dr.setFromMatrixPosition(H.matrixWorld),ot.position.copy(dr),$l.copy(ot.position),$l.add(ux[bt]),ot.up.copy(fx[bt]),ot.lookAt($l),ot.updateMatrixWorld(),yt.makeTranslation(-dr.x,-dr.y,-dr.z),Pu.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Pu,ot.coordinateSystem,ot.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,bt),n.clear();else{bt===0&&(n.setRenderTarget(z.map),n.clear());let ot=z.getViewport(bt);o.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),L.viewport(o)}i=z.getFrustum(bt),_(x,S,Et,H,j,this.type)}z.isPointLightShadow!==!0&&this.type===xs&&M(z,S),z.needsUpdate=!1}p=this.type,f.needsUpdate=!1,n.setRenderTarget(D,E,I)};function M(b,x){let S=t.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ye(s.x,s.y,{format:_i,type:Sn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(x,null,S,d,v,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(x,null,S,m,v,null)}function w(b,x,S,D){let E=null,I=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)E=I;else if(E=S.isPointLight===!0?c:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=E.uuid,B=x.uuid,P=l[L];P===void 0&&(P={},l[L]=P);let U=P[B];U===void 0&&(U=E.clone(),P[B]=U,x.addEventListener("dispose",T)),E=U}if(E.visible=x.visible,E.wireframe=x.wireframe,D===xs?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:u[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let L=n.properties.get(E);L.light=S}return E}function _(b,x,S,D,E,I){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===xs)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let P=t.update(b),U=b.material;if(Array.isArray(U)){let H=P.groups;for(let z=0,nt=H.length;z<nt;z++){let X=H[z],Q=U[X.materialIndex];if(Q&&Q.visible){let j=w(b,Q,D,I);b.onBeforeShadow(n,b,x,S,P,j,X),n.renderBufferDirect(S,null,P,j,b,X),b.onAfterShadow(n,b,x,S,P,j,X)}}}else if(U.visible){let H=w(b,U,D,I);b.onBeforeShadow(n,b,x,S,P,H,null),n.renderBufferDirect(S,null,P,H,b,null),b.onAfterShadow(n,b,x,S,P,H,null)}}let B=b.children;for(let P=0,U=B.length;P<U;P++)_(B[P],x,S,D,E,I)}function T(b){b.target.removeEventListener("dispose",T);for(let S in l){let D=l[S],E=b.target.uuid;E in D&&(D[E].dispose(),delete D[E])}}}function px(n,t){function e(){let F=!1,vt=new fe,_t=null,Ft=new fe(0,0,0,0);return{setMask:function(Dt){_t!==Dt&&!F&&(n.colorMask(Dt,Dt,Dt,Dt),_t=Dt)},setLocked:function(Dt){F=Dt},setClear:function(Dt,Ut,Yt,te,At){At===!0&&(Dt*=te,Ut*=te,Yt*=te),vt.set(Dt,Ut,Yt,te),Ft.equals(vt)===!1&&(n.clearColor(Dt,Ut,Yt,te),Ft.copy(vt))},reset:function(){F=!1,_t=null,Ft.set(-1,0,0,0)}}}function i(){let F=!1,vt=!1,_t=null,Ft=null,Dt=null;return{setReversed:function(Ut){if(vt!==Ut){let Yt=t.get("EXT_clip_control");Ut?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),vt=Ut;let te=Dt;Dt=null,this.setClear(te)}},getReversed:function(){return vt},setTest:function(Ut){Ut?Z(n.DEPTH_TEST):$(n.DEPTH_TEST)},setMask:function(Ut){_t!==Ut&&!F&&(n.depthMask(Ut),_t=Ut)},setFunc:function(Ut){if(vt&&(Ut=tu[Ut]),Ft!==Ut){switch(Ut){case no:n.depthFunc(n.NEVER);break;case io:n.depthFunc(n.ALWAYS);break;case so:n.depthFunc(n.LESS);break;case os:n.depthFunc(n.LEQUAL);break;case ro:n.depthFunc(n.EQUAL);break;case oo:n.depthFunc(n.GEQUAL);break;case ci:n.depthFunc(n.GREATER);break;case ao:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ft=Ut}},setLocked:function(Ut){F=Ut},setClear:function(Ut){Dt!==Ut&&(Dt=Ut,vt&&(Ut=1-Ut),n.clearDepth(Ut))},reset:function(){F=!1,_t=null,Ft=null,Dt=null,vt=!1}}}function s(){let F=!1,vt=null,_t=null,Ft=null,Dt=null,Ut=null,Yt=null,te=null,At=null;return{setTest:function(Ht){F||(Ht?Z(n.STENCIL_TEST):$(n.STENCIL_TEST))},setMask:function(Ht){vt!==Ht&&!F&&(n.stencilMask(Ht),vt=Ht)},setFunc:function(Ht,Kt,Ot){(_t!==Ht||Ft!==Kt||Dt!==Ot)&&(n.stencilFunc(Ht,Kt,Ot),_t=Ht,Ft=Kt,Dt=Ot)},setOp:function(Ht,Kt,Ot){(Ut!==Ht||Yt!==Kt||te!==Ot)&&(n.stencilOp(Ht,Kt,Ot),Ut=Ht,Yt=Kt,te=Ot)},setLocked:function(Ht){F=Ht},setClear:function(Ht){At!==Ht&&(n.clearStencil(Ht),At=Ht)},reset:function(){F=!1,vt=null,_t=null,Ft=null,Dt=null,Ut=null,Yt=null,te=null,At=null}}}let r=new e,o=new i,a=new s,c={},l=new WeakMap,h={},u={},d={},m=new WeakMap,g=[],v=null,f=!1,p=null,M=null,w=null,_=null,T=null,b=null,x=null,S=new Vt(0,0,0),D=0,E=!1,I=null,L=null,B=null,P=null,U=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,nt=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=nt>=1):X.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=nt>=2);let Q=null,j={},bt=n.getParameter(n.SCISSOR_BOX),Et=n.getParameter(n.VIEWPORT),ot=new fe().fromArray(bt),yt=new fe().fromArray(Et);function gt(F,vt,_t,Ft){let Dt=new Uint8Array(4),Ut=n.createTexture();n.bindTexture(F,Ut),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Yt=0;Yt<_t;Yt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(vt,0,n.RGBA,1,1,Ft,0,n.RGBA,n.UNSIGNED_BYTE,Dt):n.texImage2D(vt+Yt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Dt);return Ut}let K={};K[n.TEXTURE_2D]=gt(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=gt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=gt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=gt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(n.DEPTH_TEST),o.setFunc(os),mt(!1),k(gl),Z(n.CULL_FACE),ht(Ui);function Z(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function $(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function dt(F,vt){return d[F]!==vt?(n.bindFramebuffer(F,vt),d[F]=vt,F===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=vt),F===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=vt),!0):!1}function N(F,vt){let _t=g,Ft=!1;if(F){_t=m.get(vt),_t===void 0&&(_t=[],m.set(vt,_t));let Dt=F.textures;if(_t.length!==Dt.length||_t[0]!==n.COLOR_ATTACHMENT0){for(let Ut=0,Yt=Dt.length;Ut<Yt;Ut++)_t[Ut]=n.COLOR_ATTACHMENT0+Ut;_t.length=Dt.length,Ft=!0}}else _t[0]!==n.BACK&&(_t[0]=n.BACK,Ft=!0);Ft&&n.drawBuffers(_t)}function q(F){return v!==F?(n.useProgram(F),v=F,!0):!1}let Y={[Fi]:n.FUNC_ADD,[Sh]:n.FUNC_SUBTRACT,[bh]:n.FUNC_REVERSE_SUBTRACT};Y[wh]=n.MIN,Y[Th]=n.MAX;let st={[Ah]:n.ZERO,[Eh]:n.ONE,[Ch]:n.SRC_COLOR,[yl]:n.SRC_ALPHA,[Nh]:n.SRC_ALPHA_SATURATE,[Lh]:n.DST_COLOR,[Ih]:n.DST_ALPHA,[Rh]:n.ONE_MINUS_SRC_COLOR,[Ml]:n.ONE_MINUS_SRC_ALPHA,[Dh]:n.ONE_MINUS_DST_COLOR,[Ph]:n.ONE_MINUS_DST_ALPHA,[Uh]:n.CONSTANT_COLOR,[Fh]:n.ONE_MINUS_CONSTANT_COLOR,[Oh]:n.CONSTANT_ALPHA,[Bh]:n.ONE_MINUS_CONSTANT_ALPHA};function ht(F,vt,_t,Ft,Dt,Ut,Yt,te,At,Ht){if(F===Ui){f===!0&&($(n.BLEND),f=!1);return}if(f===!1&&(Z(n.BLEND),f=!0),F!==Mh){if(F!==p||Ht!==E){if((M!==Fi||T!==Fi)&&(n.blendEquation(n.FUNC_ADD),M=Fi,T=Fi),Ht)switch(F){case _s:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xl:n.blendFunc(n.ONE,n.ONE);break;case _l:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qt("WebGLState: Invalid blending: ",F);break}else switch(F){case _s:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case _l:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vl:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",F);break}w=null,_=null,b=null,x=null,S.set(0,0,0),D=0,p=F,E=Ht}return}Dt=Dt||vt,Ut=Ut||_t,Yt=Yt||Ft,(vt!==M||Dt!==T)&&(n.blendEquationSeparate(Y[vt],Y[Dt]),M=vt,T=Dt),(_t!==w||Ft!==_||Ut!==b||Yt!==x)&&(n.blendFuncSeparate(st[_t],st[Ft],st[Ut],st[Yt]),w=_t,_=Ft,b=Ut,x=Yt),(te.equals(S)===!1||At!==D)&&(n.blendColor(te.r,te.g,te.b,At),S.copy(te),D=At),p=F,E=!1}function Mt(F,vt){F.side===Te?$(n.CULL_FACE):Z(n.CULL_FACE);let _t=F.side===Ze;vt&&(_t=!_t),mt(_t),F.blending===_s&&F.transparent===!1?ht(Ui):ht(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let Ft=F.stencilWrite;a.setTest(Ft),Ft&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),it(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):$(n.SAMPLE_ALPHA_TO_COVERAGE)}function mt(F){I!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),I=F)}function k(F){F!==_h?(Z(n.CULL_FACE),F!==L&&(F===gl?n.cullFace(n.BACK):F===vh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$(n.CULL_FACE),L=F}function J(F){F!==B&&(z&&n.lineWidth(F),B=F)}function it(F,vt,_t){F?(Z(n.POLYGON_OFFSET_FILL),(P!==vt||U!==_t)&&(P=vt,U=_t,o.getReversed()&&(vt=-vt,_t=-_t),n.polygonOffset(vt,_t))):$(n.POLYGON_OFFSET_FILL)}function tt(F){F?Z(n.SCISSOR_TEST):$(n.SCISSOR_TEST)}function O(F){F===void 0&&(F=n.TEXTURE0+H-1),Q!==F&&(n.activeTexture(F),Q=F)}function at(F,vt,_t){_t===void 0&&(Q===null?_t=n.TEXTURE0+H-1:_t=Q);let Ft=j[_t];Ft===void 0&&(Ft={type:void 0,texture:void 0},j[_t]=Ft),(Ft.type!==F||Ft.texture!==vt)&&(Q!==_t&&(n.activeTexture(_t),Q=_t),n.bindTexture(F,vt||K[F]),Ft.type=F,Ft.texture=vt)}function R(){let F=j[Q];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function St(){try{n.compressedTexImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function It(){try{n.compressedTexImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function wt(){try{n.texSubImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function ct(){try{n.texSubImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function Pt(){try{n.compressedTexSubImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function Ct(){try{n.compressedTexSubImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function Nt(){try{n.texStorage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function C(){try{n.texStorage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function y(){try{n.texImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function G(){try{n.texImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function ut(F){return u[F]!==void 0?u[F]:n.getParameter(F)}function lt(F,vt){u[F]!==vt&&(n.pixelStorei(F,vt),u[F]=vt)}function Tt(F){ot.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),ot.copy(F))}function Rt(F){yt.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),yt.copy(F))}function pt(F,vt){let _t=l.get(vt);_t===void 0&&(_t=new WeakMap,l.set(vt,_t));let Ft=_t.get(F);Ft===void 0&&(Ft=n.getUniformBlockIndex(vt,F.name),n.uniformBlockBinding(vt,Ft,Ft),_t.set(F,Ft))}function xt(F,vt,_t){let Dt=l.get(vt).get(F);c[Dt]!==_t&&(n.bindBufferBase(n.UNIFORM_BUFFER,Dt,_t),c[Dt]=_t)}function Lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,j={},d={},c={},m=new WeakMap,g=[],v=null,f=!1,p=null,M=null,w=null,_=null,T=null,b=null,x=null,S=new Vt(0,0,0),D=0,E=!1,I=null,L=null,B=null,P=null,U=null,ot.set(0,0,n.canvas.width,n.canvas.height),yt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:$,bindFramebuffer:dt,drawBuffers:N,useProgram:q,setBlending:ht,setMaterial:Mt,setFlipSided:mt,setCullFace:k,setLineWidth:J,setPolygonOffset:it,setScissorTest:tt,activeTexture:O,bindTexture:at,unbindTexture:R,compressedTexImage2D:St,compressedTexImage3D:It,texImage2D:y,texImage3D:G,pixelStorei:lt,getParameter:ut,updateUBOMapping:pt,uniformBlockBinding:xt,texStorage2D:Nt,texStorage3D:C,texSubImage2D:wt,texSubImage3D:ct,compressedTexSubImage2D:Pt,compressedTexSubImage3D:Ct,scissor:Tt,viewport:Rt,reset:Lt}}function mx(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Jt,h=new WeakMap,u=new Set,d,m=new WeakMap,g=new Set,v=new FinalizationRegistry(C=>g.delete(C)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,y){return f?new OffscreenCanvas(C,y):Gs("canvas")}function M(C,y,G){let ut=1,lt=Nt(C);if((lt.width>G||lt.height>G)&&(ut=G/Math.max(lt.width,lt.height)),ut<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Tt=Math.floor(ut*lt.width),Rt=Math.floor(ut*lt.height);d===void 0&&(d=p(Tt,Rt));let pt=y?p(Tt,Rt):d;return pt.width=Tt,pt.height=Rt,pt.getContext("2d").drawImage(C,0,0,Tt,Rt),$t("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+Tt+"x"+Rt+")."),pt}else return"data"in C&&$t("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),C;return C}function w(C){return C.generateMipmaps}function _(C){n.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(C,y,G,ut,lt,Tt=!1){if(C!==null){if(n[C]!==void 0)return n[C];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Rt;ut&&(Rt=t.get("EXT_texture_norm16"),Rt||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=y;if(y===n.RED&&(G===n.FLOAT&&(pt=n.R32F),G===n.HALF_FLOAT&&(pt=n.R16F),G===n.UNSIGNED_BYTE&&(pt=n.R8),G===n.UNSIGNED_SHORT&&Rt&&(pt=Rt.R16_EXT),G===n.SHORT&&Rt&&(pt=Rt.R16_SNORM_EXT)),y===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(pt=n.R8UI),G===n.UNSIGNED_SHORT&&(pt=n.R16UI),G===n.UNSIGNED_INT&&(pt=n.R32UI),G===n.BYTE&&(pt=n.R8I),G===n.SHORT&&(pt=n.R16I),G===n.INT&&(pt=n.R32I)),y===n.RG&&(G===n.FLOAT&&(pt=n.RG32F),G===n.HALF_FLOAT&&(pt=n.RG16F),G===n.UNSIGNED_BYTE&&(pt=n.RG8),G===n.UNSIGNED_SHORT&&Rt&&(pt=Rt.RG16_EXT),G===n.SHORT&&Rt&&(pt=Rt.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(pt=n.RG8UI),G===n.UNSIGNED_SHORT&&(pt=n.RG16UI),G===n.UNSIGNED_INT&&(pt=n.RG32UI),G===n.BYTE&&(pt=n.RG8I),G===n.SHORT&&(pt=n.RG16I),G===n.INT&&(pt=n.RG32I)),y===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(pt=n.RGB8UI),G===n.UNSIGNED_SHORT&&(pt=n.RGB16UI),G===n.UNSIGNED_INT&&(pt=n.RGB32UI),G===n.BYTE&&(pt=n.RGB8I),G===n.SHORT&&(pt=n.RGB16I),G===n.INT&&(pt=n.RGB32I)),y===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(pt=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(pt=n.RGBA16UI),G===n.UNSIGNED_INT&&(pt=n.RGBA32UI),G===n.BYTE&&(pt=n.RGBA8I),G===n.SHORT&&(pt=n.RGBA16I),G===n.INT&&(pt=n.RGBA32I)),y===n.RGB&&(G===n.UNSIGNED_SHORT&&Rt&&(pt=Rt.RGB16_EXT),G===n.SHORT&&Rt&&(pt=Rt.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(pt=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(pt=n.R11F_G11F_B10F)),y===n.RGBA){let xt=Tt?ks:le.getTransfer(lt);G===n.FLOAT&&(pt=n.RGBA32F),G===n.HALF_FLOAT&&(pt=n.RGBA16F),G===n.UNSIGNED_BYTE&&(pt=xt===me?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&Rt&&(pt=Rt.RGBA16_EXT),G===n.SHORT&&Rt&&(pt=Rt.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(pt=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(pt=n.RGB5_A1)}return(pt===n.R16F||pt===n.R32F||pt===n.RG16F||pt===n.RG32F||pt===n.RGBA16F||pt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function x(C,y){let G;return C?y===null||y===yn||y===Bi?G=n.DEPTH24_STENCIL8:y===Mn?G=n.DEPTH32F_STENCIL8:y===ys&&(G=n.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===yn||y===Bi?G=n.DEPTH_COMPONENT24:y===Mn?G=n.DEPTH_COMPONENT32F:y===ys&&(G=n.DEPTH_COMPONENT16),G}function S(C,y){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==De&&C.minFilter!==qe?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function D(C){let y=new WeakRef(C);i.get(C).__ref=y,g.add(y),v.register(C,y,y)}function E(C){let y=i.get(C).__ref;y!==void 0&&(g.delete(y),v.unregister(y))}function I(C){B(C.target)}function L(C){P(C.target)}function B(C){C.removeEventListener("dispose",I),E(C),H(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function P(C){C.removeEventListener("dispose",L),E(C),nt(C)}function U(){for(let C of g){let y=C.deref();y!==void 0&&(y.isRenderTarget===!0?P(y):B(y))}g.clear(),u.clear()}function H(C){let y=i.get(C);if(y.__webglInit===void 0)return;let G=C.source,ut=m.get(G);if(ut){let lt=ut[y.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&z(C),Object.keys(ut).length===0&&m.delete(G)}i.remove(C)}function z(C){let y=i.get(C);n.deleteTexture(y.__webglTexture);let G=C.source,ut=m.get(G);delete ut[y.__cacheKey],o.memory.textures--}function nt(C){let y=i.get(C);y.__depthDisposeCallback&&y.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&B(G),C.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(y.__webglFramebuffer[lt]))for(let Tt=0;Tt<y.__webglFramebuffer[lt].length;Tt++)n.deleteFramebuffer(y.__webglFramebuffer[lt][Tt]);else n.deleteFramebuffer(y.__webglFramebuffer[lt]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[lt])}else{if(Array.isArray(y.__webglFramebuffer))for(let lt=0;lt<y.__webglFramebuffer.length;lt++)n.deleteFramebuffer(y.__webglFramebuffer[lt]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let lt=0;lt<y.__webglColorRenderbuffer.length;lt++)y.__webglColorRenderbuffer[lt]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[lt]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ut=C.textures;for(let lt=0,Tt=ut.length;lt<Tt;lt++){let Rt=i.get(ut[lt]);Rt.__webglTexture&&(n.deleteTexture(Rt.__webglTexture),o.memory.textures--),i.remove(ut[lt])}i.remove(C)}let X=0;function Q(){X=0}function j(){return X}function bt(C){X=C}function Et(){let C=X;return C>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,C}function ot(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.mipmapsAutoUpdate),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function yt(C,y){let G=i.get(C);if(C.isVideoTexture&&Pt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let ut=C.image;if(ut===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(G,C,y);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+y)}function gt(C,y){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){Mt(G,C,y);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+y)}function K(C,y){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){Mt(G,C,y);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+y)}function Z(C,y){let G=i.get(C);if(C.version>0&&G.__version!==C.version){mt(G,C,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+y)}let $={[lo]:n.REPEAT,[Cn]:n.CLAMP_TO_EDGE,[co]:n.MIRRORED_REPEAT},dt={[De]:n.NEAREST,[Gh]:n.NEAREST_MIPMAP_NEAREST,[rr]:n.NEAREST_MIPMAP_LINEAR,[qe]:n.LINEAR,[Fo]:n.LINEAR_MIPMAP_NEAREST,[$n]:n.LINEAR_MIPMAP_LINEAR},N={[Xh]:n.NEVER,[zl]:n.ALWAYS,[qh]:n.LESS,[Ol]:n.LEQUAL,[Yh]:n.EQUAL,[Bl]:n.GEQUAL,[Zh]:n.GREATER,[Jh]:n.NOTEQUAL};function q(C,y){if(y.type===Mn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===qe||y.magFilter===Fo||y.magFilter===rr||y.magFilter===$n||y.minFilter===qe||y.minFilter===Fo||y.minFilter===rr||y.minFilter===$n)&&$t("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,$[y.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,$[y.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,$[y.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,dt[y.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,dt[y.minFilter]),y.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,N[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===De||y.minFilter!==rr&&y.minFilter!==$n||y.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Y(C,y){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",I),D(y));let ut=y.source,lt=m.get(ut);lt===void 0&&(lt={},m.set(ut,lt));let Tt=ot(y);if(Tt!==C.__cacheKey){lt[Tt]===void 0&&(lt[Tt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),lt[Tt].usedTimes++;let Rt=lt[C.__cacheKey];Rt!==void 0&&(lt[C.__cacheKey].usedTimes--,Rt.usedTimes===0&&z(y)),C.__cacheKey=Tt,C.__webglTexture=lt[Tt].texture}return G}function st(C,y,G){return Math.floor(Math.floor(C/G)/y)}function ht(C,y,G,ut){let Tt=C.updateRanges;if(Tt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,G,ut,y.data);else{Tt.sort((F,vt)=>F.start-vt.start);let Rt=0;for(let F=1;F<Tt.length;F++){let vt=Tt[Rt],_t=Tt[F],Ft=vt.start+vt.count,Dt=st(_t.start,y.width,4),Ut=st(vt.start,y.width,4);_t.start<=Ft+1&&Dt===Ut&&st(_t.start+_t.count-1,y.width,4)===Dt?vt.count=Math.max(vt.count,_t.start+_t.count-vt.start):(++Rt,Tt[Rt]=_t)}Tt.length=Rt+1;let pt=e.getParameter(n.UNPACK_ROW_LENGTH),xt=e.getParameter(n.UNPACK_SKIP_PIXELS),Lt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let F=0,vt=Tt.length;F<vt;F++){let _t=Tt[F],Ft=Math.floor(_t.start/4),Dt=Math.ceil(_t.count/4),Ut=Ft%y.width,Yt=Math.floor(Ft/y.width),te=Dt,At=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Ut),e.pixelStorei(n.UNPACK_SKIP_ROWS,Yt),e.texSubImage2D(n.TEXTURE_2D,0,Ut,Yt,te,At,G,ut,y.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,pt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Lt)}}function Mt(C,y,G){let ut=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ut=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ut=n.TEXTURE_3D);let lt=Y(C,y),Tt=y.source;e.bindTexture(ut,C.__webglTexture,n.TEXTURE0+G);let Rt=i.get(Tt);if(Tt.version!==Rt.__version||lt===!0){if(e.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let At=le.getPrimaries(le.workingColorSpace),Ht=y.colorSpace===Qn?null:le.getPrimaries(y.colorSpace),Kt=y.colorSpace===Qn||At===Ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt)}e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let xt=M(y.image,!1,s.maxTextureSize);xt=Ct(y,xt);let Lt=r.convert(y.format,y.colorSpace),F=r.convert(y.type),vt=b(y.internalFormat,Lt,F,y.normalized,y.colorSpace,y.isVideoTexture);q(ut,y);let _t,Ft=y.mipmaps,Dt=y.isVideoTexture!==!0,Ut=Rt.__version===void 0||lt===!0,Yt=Tt.dataReady,te=S(y,xt);if(y.isDepthTexture)vt=x(y.format===jn,y.type),Ut&&(Dt?e.texStorage2D(n.TEXTURE_2D,1,vt,xt.width,xt.height):e.texImage2D(n.TEXTURE_2D,0,vt,xt.width,xt.height,0,Lt,F,null));else if(y.isDataTexture)if(Ft.length>0){Dt&&Ut&&e.texStorage2D(n.TEXTURE_2D,te,vt,Ft[0].width,Ft[0].height);for(let At=0,Ht=Ft.length;At<Ht;At++)_t=Ft[At],Dt?Yt&&e.texSubImage2D(n.TEXTURE_2D,At,0,0,_t.width,_t.height,Lt,F,_t.data):e.texImage2D(n.TEXTURE_2D,At,vt,_t.width,_t.height,0,Lt,F,_t.data);y.generateMipmaps=!1}else Dt?(Ut&&e.texStorage2D(n.TEXTURE_2D,te,vt,xt.width,xt.height),Yt&&ht(y,xt,Lt,F)):e.texImage2D(n.TEXTURE_2D,0,vt,xt.width,xt.height,0,Lt,F,xt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Dt&&Ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,te,vt,Ft[0].width,Ft[0].height,xt.depth);for(let At=0,Ht=Ft.length;At<Ht;At++)if(_t=Ft[At],y.format!==bn)if(Lt!==null)if(Dt){if(Yt)if(y.layerUpdates.size>0){let Kt=Jl(_t.width,_t.height,y.format,y.type);for(let Ot of y.layerUpdates){let re=_t.data.subarray(Ot*Kt/_t.data.BYTES_PER_ELEMENT,(Ot+1)*Kt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,At,0,0,Ot,_t.width,_t.height,1,Lt,re)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,At,0,0,0,_t.width,_t.height,xt.depth,Lt,_t.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,At,vt,_t.width,_t.height,xt.depth,0,_t.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?Yt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,At,0,0,0,_t.width,_t.height,xt.depth,Lt,F,_t.data):e.texImage3D(n.TEXTURE_2D_ARRAY,At,vt,_t.width,_t.height,xt.depth,0,Lt,F,_t.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Dt&&Ut&&e.texStorage2D(n.TEXTURE_2D,te,vt,Ft[0].width,Ft[0].height);for(let At=0,Ht=Ft.length;At<Ht;At++)_t=Ft[At],y.format!==bn?Lt!==null?Dt?Yt&&e.compressedTexSubImage2D(n.TEXTURE_2D,At,0,0,_t.width,_t.height,Lt,_t.data):e.compressedTexImage2D(n.TEXTURE_2D,At,vt,_t.width,_t.height,0,_t.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?Yt&&e.texSubImage2D(n.TEXTURE_2D,At,0,0,_t.width,_t.height,Lt,F,_t.data):e.texImage2D(n.TEXTURE_2D,At,vt,_t.width,_t.height,0,Lt,F,_t.data)}else if(y.isDataArrayTexture)if(Dt){if(Ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,te,vt,xt.width,xt.height,xt.depth),Yt)if(y.layerUpdates.size>0){let At=Jl(xt.width,xt.height,y.format,y.type);for(let Ht of y.layerUpdates){let Kt=xt.data.subarray(Ht*At/xt.data.BYTES_PER_ELEMENT,(Ht+1)*At/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ht,xt.width,xt.height,1,Lt,F,Kt)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Lt,F,xt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,vt,xt.width,xt.height,xt.depth,0,Lt,F,xt.data);else if(y.isData3DTexture)Dt?(Ut&&e.texStorage3D(n.TEXTURE_3D,te,vt,xt.width,xt.height,xt.depth),Yt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Lt,F,xt.data)):e.texImage3D(n.TEXTURE_3D,0,vt,xt.width,xt.height,xt.depth,0,Lt,F,xt.data);else if(y.isFramebufferTexture){if(Ut)if(Dt)e.texStorage2D(n.TEXTURE_2D,te,vt,xt.width,xt.height);else{let At=xt.width,Ht=xt.height;for(let Kt=0;Kt<te;Kt++)e.texImage2D(n.TEXTURE_2D,Kt,vt,At,Ht,0,Lt,F,null),At>>=1,Ht>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in n){let At=n.canvas;if(At.hasAttribute("layoutsubtree")||At.setAttribute("layoutsubtree","true"),xt.parentNode!==At){At.appendChild(xt),u.add(y),At.onpaint=Ht=>{let Kt=Ht.changedElements;for(let Ot of u)Kt.includes(Ot.image)&&(Ot.needsUpdate=!0)},At.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,xt);else{let Kt=n.RGBA,Ot=n.RGBA,re=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Kt,Ot,re,xt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ft.length>0){if(Dt&&Ut){let At=Nt(Ft[0]);e.texStorage2D(n.TEXTURE_2D,te,vt,At.width,At.height)}for(let At=0,Ht=Ft.length;At<Ht;At++)_t=Ft[At],Dt?Yt&&e.texSubImage2D(n.TEXTURE_2D,At,0,0,Lt,F,_t):e.texImage2D(n.TEXTURE_2D,At,vt,Lt,F,_t);y.generateMipmaps=!1}else if(Dt){if(Ut){let At=Nt(xt);e.texStorage2D(n.TEXTURE_2D,te,vt,At.width,At.height)}Yt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Lt,F,xt)}else e.texImage2D(n.TEXTURE_2D,0,vt,Lt,F,xt);w(y)&&y.mipmapsAutoUpdate===!0&&_(ut),Rt.__version=Tt.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function mt(C,y,G){if(y.image.length!==6)return;let ut=Y(C,y),lt=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+G);let Tt=i.get(lt);if(lt.version!==Tt.__version||ut===!0){e.activeTexture(n.TEXTURE0+G);let Rt=le.getPrimaries(le.workingColorSpace),pt=y.colorSpace===Qn?null:le.getPrimaries(y.colorSpace),xt=y.colorSpace===Qn||Rt===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Lt=y.isCompressedTexture||y.image[0].isCompressedTexture,F=y.image[0]&&y.image[0].isDataTexture,vt=[];for(let Ot=0;Ot<6;Ot++)!Lt&&!F?vt[Ot]=M(y.image[Ot],!0,s.maxCubemapSize):vt[Ot]=F?y.image[Ot].image:y.image[Ot],vt[Ot]=Ct(y,vt[Ot]);let _t=vt[0],Ft=r.convert(y.format,y.colorSpace),Dt=r.convert(y.type),Ut=b(y.internalFormat,Ft,Dt,y.normalized,y.colorSpace),Yt=y.isVideoTexture!==!0,te=Tt.__version===void 0||ut===!0,At=lt.dataReady,Ht=S(y,_t);q(n.TEXTURE_CUBE_MAP,y);let Kt;if(y.isDepthTexture){if(Ut=x(y.format===jn,y.type),te)if(Yt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ut,_t.width,_t.height);else for(let Ot=0;Ot<6;Ot++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Ut,_t.width,_t.height,0,Ft,Dt,null)}else if(Lt){Yt&&te&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ht,Ut,_t.width,_t.height);for(let Ot=0;Ot<6;Ot++){Kt=vt[Ot].mipmaps;for(let re=0;re<Kt.length;re++){let Ae=Kt[re];y.format!==bn?Ft!==null?Yt?At&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,re,0,0,Ae.width,Ae.height,Ft,Ae.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,re,Ut,Ae.width,Ae.height,0,Ae.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,re,0,0,Ae.width,Ae.height,Ft,Dt,Ae.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,re,Ut,Ae.width,Ae.height,0,Ft,Dt,Ae.data)}}}else{if(Kt=y.mipmaps,Yt&&te){Kt.length>0&&Ht++;let Ot=Nt(vt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ht,Ut,Ot.width,Ot.height)}for(let Ot=0;Ot<6;Ot++)if(F){Yt?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,vt[Ot].width,vt[Ot].height,Ft,Dt,vt[Ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Ut,vt[Ot].width,vt[Ot].height,0,Ft,Dt,vt[Ot].data);for(let re=0;re<Kt.length;re++){let kn=Kt[re].image[Ot].image;Yt?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,re+1,0,0,kn.width,kn.height,Ft,Dt,kn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,re+1,Ut,kn.width,kn.height,0,Ft,Dt,kn.data)}}else{Yt?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,Ft,Dt,vt[Ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Ut,Ft,Dt,vt[Ot]);for(let re=0;re<Kt.length;re++){let Ae=Kt[re];Yt?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,re+1,0,0,Ft,Dt,Ae.image[Ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,re+1,Ut,Ft,Dt,Ae.image[Ot])}}}w(y)&&y.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),Tt.__version=lt.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function k(C,y,G,ut,lt,Tt){let Rt=r.convert(G.format,G.colorSpace),pt=r.convert(G.type),xt=b(G.internalFormat,Rt,pt,G.normalized,G.colorSpace),Lt=i.get(y),F=i.get(G);if(F.__renderTarget=y,!Lt.__hasExternalTextures){let vt=Math.max(1,y.width>>Tt),_t=Math.max(1,y.height>>Tt);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,Tt,xt,vt,_t,y.depth,0,Rt,pt,null):e.texImage2D(lt,Tt,xt,vt,_t,0,Rt,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),ct(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,lt,F.__webglTexture,0,wt(y)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ut,lt,F.__webglTexture,Tt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function J(C,y,G){if(n.bindRenderbuffer(n.RENDERBUFFER,C),y.depthBuffer){let ut=y.depthTexture,lt=ut&&ut.isDepthTexture?ut.type:null,Tt=x(y.stencilBuffer,lt),Rt=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ct(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt(y),Tt,y.width,y.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt(y),Tt,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Tt,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Rt,n.RENDERBUFFER,C)}else{let ut=y.textures;for(let lt=0;lt<ut.length;lt++){let Tt=ut[lt],Rt=r.convert(Tt.format,Tt.colorSpace),pt=r.convert(Tt.type),xt=b(Tt.internalFormat,Rt,pt,Tt.normalized,Tt.colorSpace);ct(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt(y),xt,y.width,y.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt(y),xt,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,xt,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function it(C,y,G){let ut=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=i.get(y.depthTexture);lt.__renderTarget=y;let Tt=ut?y.depthTexture.image[0]:y.depthTexture.image;(!lt.__webglTexture||Tt.width!==y.width||Tt.height!==y.height)&&(Tt.width=y.width,Tt.height=y.height,y.depthTexture.needsUpdate=!0),ut?Z(y.depthTexture,0):yt(y.depthTexture,0);let Rt=lt.__webglTexture,pt=wt(y),xt=ut?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,Lt=y.depthTexture.format===jn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===Zn)ct(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Lt,xt,Rt,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,Lt,xt,Rt,0);else if(y.depthTexture.format===jn)ct(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Lt,xt,Rt,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,Lt,xt,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(C){let y=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let ut=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ut){let lt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ut.removeEventListener("dispose",lt)};ut.addEventListener("dispose",lt),y.__depthDisposeCallback=lt}y.__boundDepthTexture=ut}if(C.depthTexture&&!y.__autoAllocateDepthBuffer)if(G)for(let ut=0;ut<6;ut++)it(y.__webglFramebuffer[ut],C,ut);else C.texture.mipmaps.length>0?it(y.__webglFramebuffer[0],C,0):it(y.__webglFramebuffer,C,0);else if(G){y.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[ut]),y.__webglDepthbuffer[ut]===void 0)y.__webglDepthbuffer[ut]=n.createRenderbuffer(),J(y.__webglDepthbuffer[ut],C,!1);else{let lt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=y.__webglDepthbuffer[ut];n.bindRenderbuffer(n.RENDERBUFFER,Tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,Tt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),J(y.__webglDepthbuffer,C,!1);else{let lt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,Tt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function O(C,y,G){let ut=i.get(C);y!==void 0&&k(ut.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&tt(C)}function at(C){let y=C.texture,G=i.get(C),ut=i.get(y);C.addEventListener("dispose",L),D(C);let lt=C.textures,Tt=C.isWebGLCubeRenderTarget===!0,Rt=lt.length>1;if(Rt||(ut.__webglTexture===void 0&&(ut.__webglTexture=n.createTexture()),ut.__version=y.version,o.memory.textures++),Tt){G.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(y.mipmaps.length>0){G.__webglFramebuffer[pt]=[];for(let xt=0;xt<y.mipmaps.length;xt++)G.__webglFramebuffer[pt][xt]=n.createFramebuffer()}else G.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(y.mipmaps.length>0){G.__webglFramebuffer=[];for(let pt=0;pt<y.mipmaps.length;pt++)G.__webglFramebuffer[pt]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Rt)for(let pt=0,xt=lt.length;pt<xt;pt++){let Lt=i.get(lt[pt]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&ct(C)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let pt=0;pt<lt.length;pt++){let xt=lt[pt];G.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[pt]);let Lt=r.convert(xt.format,xt.colorSpace),F=r.convert(xt.type),vt=b(xt.internalFormat,Lt,F,xt.normalized,xt.colorSpace,C.isXRRenderTarget===!0),_t=wt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,vt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,G.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),J(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(n.TEXTURE_CUBE_MAP,ut.__webglTexture),q(n.TEXTURE_CUBE_MAP,y);for(let pt=0;pt<6;pt++)if(y.mipmaps.length>0)for(let xt=0;xt<y.mipmaps.length;xt++)k(G.__webglFramebuffer[pt][xt],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,xt);else k(G.__webglFramebuffer[pt],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);w(y)?_(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let pt=0,xt=lt.length;pt<xt;pt++){let Lt=lt[pt],F=i.get(Lt),vt=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(vt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(vt,F.__webglTexture),q(vt,Lt),k(G.__webglFramebuffer,C,Lt,n.COLOR_ATTACHMENT0+pt,vt,0),w(Lt)&&_(vt)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,ut.__webglTexture),q(pt,y),y.mipmaps.length>0)for(let xt=0;xt<y.mipmaps.length;xt++)k(G.__webglFramebuffer[xt],C,y,n.COLOR_ATTACHMENT0,pt,xt);else k(G.__webglFramebuffer,C,y,n.COLOR_ATTACHMENT0,pt,0);w(y)?_(pt):y.mipmaps.length>0&&n.texParameteri(pt,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&tt(C)}function R(C){let y=C.textures;for(let G=0,ut=y.length;G<ut;G++){let lt=y[G];if(w(lt)&&lt.mipmapsAutoUpdate===!0){let Tt=T(C),Rt=i.get(lt).__webglTexture;e.bindTexture(Tt,Rt),_(Tt),e.unbindTexture()}}}let St=[];function It(C){if(C.samples>0){if(ct(C)===!1){let y=C.textures,G=C.width,ut=C.height,lt=n.COLOR_BUFFER_BIT,Tt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=i.get(C),pt=y.length>1;if(pt)for(let Lt=0;Lt<y.length;Lt++)e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Lt=0;Lt<y.length;Lt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[Lt]);let F=i.get(y[Lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,F,0)}n.blitFramebuffer(0,0,G,ut,0,0,G,ut,lt,n.NEAREST),c===!0&&(St.length=0,St.push(n.COLOR_ATTACHMENT0+Lt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&St.push(Tt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,St))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let Lt=0;Lt<y.length;Lt++){e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[Lt]);let F=i.get(y[Lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,F,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let y=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function wt(C){return Math.min(s.maxSamples,C.samples)}function ct(C){let y=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Pt(C){let y=o.render.frame;h.get(C)!==y&&(h.set(C,y),C.update())}function Ct(C,y){let G=C.colorSpace,ut=C.format,lt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Ci&&G!==Qn&&(le.getTransfer(G)===me?(ut!==bn||lt!==tn)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",G)),y}function Nt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Et,this.resetTextureUnits=Q,this.getTextureUnits=j,this.setTextureUnits=bt,this.setTexture2D=yt,this.setTexture2DArray=gt,this.setTexture3D=K,this.setTextureCube=Z,this.rebindTextures=O,this.setupRenderTarget=at,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=k,this.useMultisampledRTT=ct,this.dispose=U}function gx(n,t){function e(i,s=Qn){let r,o=le.getTransfer(s);if(i===tn)return n.UNSIGNED_BYTE;if(i===Bo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===zo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ll)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Dl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Il)return n.BYTE;if(i===Pl)return n.SHORT;if(i===ys)return n.UNSIGNED_SHORT;if(i===Oo)return n.INT;if(i===yn)return n.UNSIGNED_INT;if(i===Mn)return n.FLOAT;if(i===Sn)return n.HALF_FLOAT;if(i===Nl)return n.ALPHA;if(i===Ul)return n.RGB;if(i===bn)return n.RGBA;if(i===Zn)return n.DEPTH_COMPONENT;if(i===jn)return n.DEPTH_STENCIL;if(i===Fl)return n.RED;if(i===ko)return n.RED_INTEGER;if(i===_i)return n.RG;if(i===Go)return n.RG_INTEGER;if(i===Vo)return n.RGBA_INTEGER;if(i===or||i===ar||i===lr||i===cr)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ar)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ho||i===Wo||i===Xo||i===qo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ho)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yo||i===Zo||i===Jo||i===Ko||i===$o||i===hr||i===jo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Yo||i===Zo)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Jo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ko)return r.COMPRESSED_R11_EAC;if(i===$o)return r.COMPRESSED_SIGNED_R11_EAC;if(i===hr)return r.COMPRESSED_RG11_EAC;if(i===jo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Qo||i===ta||i===ea||i===na||i===ia||i===sa||i===ra||i===oa||i===aa||i===la||i===ca||i===ha||i===ua||i===fa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Qo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ta)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ea)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===na)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ia)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ra)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===oa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===aa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===la)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ca)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ha)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ua)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===da||i===pa||i===ma)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===da)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ma)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ga||i===xa||i===ur||i===_a)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ga)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ur)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_a)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var xx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_x=`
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

}`,sc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ys(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new dn({vertexShader:xx,fragmentShader:_x,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new Li(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rc=class extends Rn{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,m=null,g=null,v=typeof XRWebGLBinding<"u",f=new sc,p={},M=e.getContextAttributes(),w=null,_=null,T=[],b=[],x=new Jt,S=null,D=null,E=new on;E.viewport=new fe;let I=new on;I.viewport=new fe;let L=[E,I],B=new Do,P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let yt=T[ot];return yt===void 0&&(yt=new fs,T[ot]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(ot){let yt=T[ot];return yt===void 0&&(yt=new fs,T[ot]=yt),yt.getGripSpace()},this.getHand=function(ot){let yt=T[ot];return yt===void 0&&(yt=new fs,T[ot]=yt),yt.getHandSpace()};function H(ot){let yt=b.indexOf(ot.inputSource);if(yt===-1)return;let gt=T[yt];gt!==void 0&&(gt.update(ot.inputSource,ot.frame,l||o),gt.dispatchEvent({type:ot.type,data:ot.inputSource}))}function z(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",nt);for(let ot=0;ot<T.length;ot++){let yt=b[ot];yt!==null&&(b[ot]=null,T[ot].disconnect(yt))}P=null,U=null,f.reset();for(let ot in p)delete p[ot];if(t.setRenderTarget(w),m=null,d=null,u=null,s=null,_=null,Et.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),D!==null){let ot=D.camera;ot.fov=D.fov,ot.zoom=D.zoom,ot.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){r=ot,i.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){a=ot,i.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ot){l=ot},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ot){if(s=ot,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",z),s.addEventListener("inputsourceschange",nt),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,K=null,Z=null;M.depth&&(Z=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=M.stencil?jn:Zn,K=M.stencil?Bi:yn);let $={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer($),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Ye(d.textureWidth,d.textureHeight,{format:bn,type:tn,depthTexture:new Jn(d.textureWidth,d.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let gt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new Ye(m.framebufferWidth,m.framebufferHeight,{format:bn,type:tn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Et.setContext(s),Et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function nt(ot){for(let yt=0;yt<ot.removed.length;yt++){let gt=ot.removed[yt],K=b.indexOf(gt);K>=0&&(b[K]=null,T[K].disconnect(gt))}for(let yt=0;yt<ot.added.length;yt++){let gt=ot.added[yt],K=b.indexOf(gt);if(K===-1){for(let $=0;$<T.length;$++)if($>=b.length){b.push(gt),K=$;break}else if(b[$]===null){b[$]=gt,K=$;break}if(K===-1)break}let Z=T[K];Z&&Z.connect(gt)}}function X(ot,yt){yt===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(yt.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(s===null)return;let yt=ot.near,gt=ot.far;f.texture!==null&&(f.depthNear>0&&(yt=f.depthNear),f.depthFar>0&&(gt=f.depthFar)),B.near=I.near=E.near=yt,B.far=I.far=E.far=gt,(P!==B.near||U!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),P=B.near,U=B.far),B.layers.mask=ot.layers.mask|6,E.layers.mask=B.layers.mask&-5,I.layers.mask=B.layers.mask&-3;let K=ot.parent,Z=B.cameras;X(B,K);for(let $=0;$<Z.length;$++)X(Z[$],K);B.projectionMatrix.copy(E.projectionMatrix),B.projectionMatrixInverse.copy(E.projectionMatrixInverse),D===null&&ot.isPerspectiveCamera&&(D={camera:ot,fov:ot.fov,zoom:ot.zoom}),Q(ot,B,K)};function Q(ot,yt,gt){gt===null?ot.matrix.copy(yt.matrixWorld):(ot.matrix.copy(gt.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(yt.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(yt.projectionMatrix),ot.projectionMatrixInverse.copy(yt.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=cs*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(ot){c=ot,d!==null&&(d.fixedFoveation=ot),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ot)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(B)},this.getCameraTexture=function(ot){return p[ot]};let j=null;function bt(ot,yt){if(h=yt.getViewerPose(l||o),g=yt,h!==null){let gt=h.views;m!==null&&(t.setRenderTargetFramebuffer(_,m.framebuffer),t.setRenderTarget(_));let K=!1;gt.length!==B.cameras.length&&(B.cameras.length=0,K=!0);for(let N=0;N<gt.length;N++){let q=gt[N],Y=null;if(m!==null)Y=m.getViewport(q);else{let ht=u.getViewSubImage(d,q);Y=ht.viewport,N===0&&(t.setRenderTargetTextures(_,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(_))}let st=L[N];st===void 0&&(st=new on,st.layers.enable(N),st.viewport=new fe,L[N]=st),st.matrix.fromArray(q.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(q.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(Y.x,Y.y,Y.width,Y.height),N===0&&(B.matrix.copy(st.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),K===!0&&B.cameras.push(st)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let N=u.getDepthInformation(gt[0]);N&&N.isValid&&N.texture&&f.init(N,s.renderState)}if(Z&&Z.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let N=0;N<gt.length;N++){let q=gt[N].camera;if(q){let Y=p[q];Y||(Y=new Ys,p[q]=Y);let st=u.getCameraImage(q);Y.sourceTexture=st}}}}for(let gt=0;gt<T.length;gt++){let K=b[gt],Z=T[gt];K!==null&&Z!==void 0&&Z.update(K,yt,l||o)}j&&j(ot,yt),yt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:yt}),g=null}let Et=new Lu;Et.setAnimationLoop(bt),this.setAnimationLoop=function(ot){j=ot},this.dispose=function(){}}},vx=new se,Vu=new jt;Vu.set(-1,0,0,0,1,0,0,0,1);function yx(n,t){function e(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function i(f,p){p.color.getRGB(f.fogColor.value,ql(n)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,M,w,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(f,p):p.isMeshLambertMaterial?(r(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(f,p),u(f,p)):p.isMeshPhongMaterial?(r(f,p),h(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(f,p),d(f,p),p.isMeshPhysicalMaterial&&m(f,p,_)):p.isMeshMatcapMaterial?(r(f,p),g(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),v(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(o(f,p),p.isLineDashedMaterial&&a(f,p)):p.isPointsMaterial?c(f,p,M,w):p.isSpriteMaterial?l(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,e(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===Ze&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,e(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===Ze&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,e(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,e(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let M=t.get(p),w=M.envMap,_=M.envMapRotation;w&&(f.envMap.value=w,f.envMapRotation.value.setFromMatrix4(vx.makeRotationFromEuler(_)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Vu),f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,f.aoMapTransform))}function o(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform))}function a(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function c(f,p,M,w){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*M,f.scale.value=w*.5,p.map&&(f.map.value=p.map,e(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function l(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function u(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function d(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,M){f.ior.value=p.ior,p.diffuseRoughness>0&&(f.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ze&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.retroreflectivity>0&&(f.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,p){p.matcap&&(f.matcap.value=p.matcap)}function v(f,p){let M=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Mx(n,t,e,i){let s={},r={};function o(M,w){let _=w.program;i.uniformBlockBinding(M,_,s[M.id])}function a(M,w){let _=s[M.id];_===void 0&&(g(M),_=c(M),s[M.id]=_,M.addEventListener("dispose",f));let T=w.program;i.updateUBOMapping(M,T);let b=t.render.frame;r[M.id]!==b&&(l(M),r[M.id]=b)}function c(M){let w=n.createBuffer(),_=M.__size,T=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,_,T),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function l(M){let w=s[M.id],_=M.uniforms,T=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let b=0,x=_.length;b<x;b++){let S=_[b];if(Array.isArray(S))for(let D=0,E=S.length;D<E;D++)h(S[D],b,D,T);else h(S,b,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,w,_,T){if(d(M,w,_,T)===!0){let b=M.__offset,x=M.value;if(Array.isArray(x)){let S=0;for(let D=0;D<x.length;D++){let E=x[D],I=v(E,!0);u(E,M.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,M.__data)}}function u(M,w,_){typeof M=="number"||typeof M=="boolean"?w[_]=M:M.isMatrix3?(w[_]=M.elements[0],w[_+1]=M.elements[1],w[_+2]=M.elements[2],w[_+3]=0,w[_+4]=M.elements[3],w[_+5]=M.elements[4],w[_+6]=M.elements[5],w[_+7]=0,w[_+8]=M.elements[6],w[_+9]=M.elements[7],w[_+10]=M.elements[8],w[_+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-_),_):M.toArray(w,_)}function d(M,w,_,T){let b=M.value,x=w+"_"+_;if(Array.isArray(b)){T[x]===void 0&&(T[x]=[]);let S=T[x],D=!1;for(let E=0;E<b.length;E++)m(b[E],S,E)===!0&&(D=!0);return D}return m(b,T,x)}function m(M,w,_){if(w[_]===void 0)return typeof M=="number"||typeof M=="boolean"?w[_]=M:ArrayBuffer.isView(M)?w[_]=M.slice():w[_]=M.clone(),!0;{let T=w[_];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return w[_]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function g(M){let w=M.uniforms,_=0,T=16;for(let x=0,S=w.length;x<S;x++){let D=Array.isArray(w[x])?w[x]:[w[x]];for(let E=0,I=D.length;E<I;E++){let L=D[E],B=Array.isArray(L.value)?L.value:[L.value],P=Array.isArray(w[x])||Array.isArray(L.value),U=_;for(let z=0,nt=B.length;z<nt;z++){let X=B[z],Q=v(X,P),j=_%T,bt=j%Q.boundary,Et=j+bt;_+=bt,Et!==0&&T-Et<Q.storage&&(_+=T-Et),z===0&&(U=_),_+=Q.storage}let H=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new H((_-U)/Float32Array.BYTES_PER_ELEMENT),L.__offset=U}}let b=_%T;return b>0&&(_+=T-b),M.__size=_,M.__cache={},this}function v(M,w){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=16,_.storage=48):M.isMatrix4?(_.boundary=16,_.storage=64):M.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(_.boundary=16,_.storage=M.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function f(M){let w=M.target;w.removeEventListener("dispose",f),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:p}}var Sx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fn=null;function bx(){return Fn===null&&(Fn=new mo(Sx,16,16,_i,Sn),Fn.name="DFG_LUT",Fn.minFilter=qe,Fn.magFilter=qe,Fn.wrapS=Cn,Fn.wrapT=Cn,Fn.generateMipmaps=!1,Fn.needsUpdate=!0),Fn}var bs=class{constructor(t={}){let{canvas:e=$h(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:m=tn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let v=m,f=new Set([Vo,Go,ko]),p=new Set([tn,yn,ys,Bi,Bo,zo]),M=new Uint32Array(4),w=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},T=null,b=null,x=[],S=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,L=null,B=null,P=null,U=null;this._outputColorSpace=Xe;let H=0,z=0,nt=null,X=-1,Q=null,j=new fe,bt=new fe,Et=null,ot=new Vt(0),yt=0,gt=e.width,K=e.height,Z=1,$=null,dt=null,N=new fe(0,0,gt,K),q=new fe(0,0,gt,K),Y=!1,st=new Pn,ht=new go,Mt=!1,mt=!1,k=new se,J=new V,it=new fe,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},O=!1;function at(){return nt===null?Z:1}let R=i;function St(A,W){return e.getContext(A,W)}let It,wt,ct,Pt,Ct,Nt,C,y,G,ut,lt,Tt,Rt,pt,xt,Lt,F,vt,_t,Ft,Dt,Ut,Yt;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),R===null){let W="webgl2";if(R=St(W,A),R===null)throw St(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(A){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),Qt("WebGLRenderer: "+A.message),A}function te(){It=new Ng(R),It.init(),Dt=new gx(R,It),wt=new bg(R,It,t,Dt),ct=new px(R,It),wt.reversedDepthBuffer&&d&&ct.buffers.depth.setReversed(!0),B=R.createFramebuffer(),P=R.createFramebuffer(),U=R.createFramebuffer(),Pt=new Og(R),Ct=new tx,Nt=new mx(R,It,ct,Ct,wt,Dt,Pt),C=new Dg(E),y=new zd(R),Ut=new Mg(R,y),G=new Ug(R,y,Pt,Ut),ut=new zg(R,G,y,Ut,Pt),vt=new Bg(R,wt,Nt),xt=new wg(Ct),lt=new Q0(E,C,It,wt,Ut,xt),Tt=new yx(E,Ct),Rt=new nx,pt=new lx(It),F=new yg(E,C,ct,ut,g,c),Lt=new dx(E,ut,wt),Yt=new Mx(R,Pt,wt,ct),_t=new Sg(R,It,Pt),Ft=new Fg(R,It,Pt),Pt.programs=lt.programs,E.capabilities=wt,E.extensions=It,E.properties=Ct,E.renderLists=Rt,E.shadowMap=Lt,E.state=ct,E.info=Pt}v!==tn&&(D=new Gg(v,e.width,e.height,a,s,r));let At=new rc(E,R);this.xr=At,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let A=It.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=It.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(A){A!==void 0&&(Z=A,this.setSize(gt,K,!1))},this.getSize=function(A){return A.set(gt,K)},this.setSize=function(A,W,ft=!0){if(At.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}gt=A,K=W,e.width=Math.floor(A*Z),e.height=Math.floor(W*Z),ft===!0&&(e.style.width=A+"px",e.style.height=W+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(gt*Z,K*Z).floor()},this.setDrawingBufferSize=function(A,W,ft){gt=A,K=W,Z=ft,e.width=Math.floor(A*ft),e.height=Math.floor(W*ft),this.setViewport(0,0,A,W)},this.setEffects=function(A){if(v===tn){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let W=0;W<A.length;W++)if(A[W].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(j)},this.getViewport=function(A){return A.copy(N)},this.setViewport=function(A,W,ft,et){A.isVector4?N.set(A.x,A.y,A.z,A.w):N.set(A,W,ft,et),ct.viewport(j.copy(N).multiplyScalar(at()).round())},this.getScissor=function(A){return A.copy(q)},this.setScissor=function(A,W,ft,et){A.isVector4?q.set(A.x,A.y,A.z,A.w):q.set(A,W,ft,et),ct.scissor(bt.copy(q).multiplyScalar(at()).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(A){ct.setScissorTest(Y=A)},this.setOpaqueSort=function(A){$=A},this.setTransparentSort=function(A){dt=A},this.getClearColor=function(A){return A.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(A=!0,W=!0,ft=!0){let et=0;if(A){let rt=!1;if(nt!==null){let zt=nt.texture.format;rt=f.has(zt)}if(rt){let zt=nt.texture.type,Wt=p.has(zt),Bt=F.getClearColor(),Gt=F.getClearAlpha(),Zt=Bt.r,ee=Bt.g,oe=Bt.b;Wt?(M[0]=Zt,M[1]=ee,M[2]=oe,M[3]=Gt,R.clearBufferuiv(R.COLOR,0,M)):(w[0]=Zt,w[1]=ee,w[2]=oe,w[3]=Gt,R.clearBufferiv(R.COLOR,0,w))}else et|=R.COLOR_BUFFER_BIT}W&&(et|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ft&&(et|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&R.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),F.dispose(),Rt.dispose(),pt.dispose(),Nt.dispose(),Ct.dispose(),C.dispose(),ut.dispose(),G.dispose(),Ut.dispose(),Yt.dispose(),lt.dispose(),At.dispose(),At.removeEventListener("sessionstart",Cc),At.removeEventListener("sessionend",Rc),Mi.stop()};function Ht(A){A.preventDefault(),Gl("WebGLRenderer: Context Lost."),I=!0}function Kt(){Gl("WebGLRenderer: Context Restored."),I=!1;let A=Pt.autoReset,W=Lt.enabled,ft=Lt.autoUpdate,et=Lt.needsUpdate,rt=Lt.type;te(),Pt.autoReset=A,Lt.enabled=W,Lt.autoUpdate=ft,Lt.needsUpdate=et,Lt.type=rt}function Ot(A){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function re(A){let W=A.target;W.removeEventListener("dispose",re),Ae(W)}function Ae(A){kn(A),Ct.remove(A)}function kn(A){let W=Ct.get(A).programs;W!==void 0&&(W.forEach(function(ft){lt.releaseProgram(ft)}),A.isShaderMaterial&&lt.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,ft,et,rt,zt){W===null&&(W=tt);let Wt=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Bt=Mf(A,W,ft,et,rt);ct.setMaterial(et,Wt);let Gt=ft.index,Zt=1;if(et.wireframe===!0){if(Gt=G.getWireframeAttribute(ft),Gt===void 0)return;Zt=2}let ee=ft.drawRange,oe=ft.attributes.position,Xt=ee.start*Zt,ae=(ee.start+ee.count)*Zt;zt!==null&&(Xt=Math.max(Xt,zt.start*Zt),ae=Math.min(ae,(zt.start+zt.count)*Zt)),Gt!==null?(Xt=Math.max(Xt,0),ae=Math.min(ae,Gt.count)):oe!=null&&(Xt=Math.max(Xt,0),ae=Math.min(ae,oe.count));let Ee=ae-Xt;if(Ee<0||Ee===1/0)return;Ut.setup(rt,et,Bt,ft,Gt);let ve,xe=_t;if(Gt!==null&&(ve=y.get(Gt),xe=Ft,xe.setIndex(ve)),rt.isMesh)et.wireframe===!0?(ct.setLineWidth(et.wireframeLinewidth*at()),xe.setMode(R.LINES)):xe.setMode(R.TRIANGLES);else if(rt.isLine){let Be=et.linewidth;Be===void 0&&(Be=1),ct.setLineWidth(Be*at()),rt.isLineSegments?xe.setMode(R.LINES):rt.isLineLoop?xe.setMode(R.LINE_LOOP):xe.setMode(R.LINE_STRIP)}else rt.isPoints?xe.setMode(R.POINTS):rt.isSprite&&xe.setMode(R.TRIANGLES);if(rt.isBatchedMesh)if(It.get("WEBGL_multi_draw"))xe.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let Be=rt._multiDrawStarts,qt=rt._multiDrawCounts,We=rt._multiDrawCount,de=Gt?y.get(Gt).bytesPerElement:1,Si=Ct.get(et).currentProgram.getUniforms();for(let ze=0;ze<We;ze++)Si.setValue(R,"_gl_DrawID",ze),xe.render(Be[ze]/de,qt[ze])}else if(rt.isInstancedMesh)xe.renderInstances(Xt,Ee,rt.count);else if(ft.isInstancedBufferGeometry){let Be=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,qt=Math.min(ft.instanceCount,Be);xe.renderInstances(Xt,Ee,qt)}else xe.render(Xt,Ee)};function Ec(A,W,ft,et){L!==null&&A.isNodeMaterial&&L.setObject(et,A),Mt===!0&&xt.setState(A,ft,!1),A.transparent===!0&&A.side===Te&&A.forceSinglePass===!1?(A.side=Ze,A.needsUpdate=!0,Rs(A,W,et),A.side=xi,A.needsUpdate=!0,Rs(A,W,et),A.side=Te):Rs(A,W,et)}this.compile=function(A,W,ft=null){ft===null&&(ft=A),L!==null&&L.renderStart(A,W,ft),b=pt.get(ft),b.init(W),S.push(b),ft.traverseVisible(function(rt){rt.isLight&&rt.layers.test(W.layers)&&(b.pushLight(rt),rt.castShadow&&b.pushShadow(rt))}),A!==ft&&A.traverseVisible(function(rt){rt.isLight&&rt.layers.test(W.layers)&&(b.pushLight(rt),rt.castShadow&&b.pushShadow(rt))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),mt=this.localClippingEnabled,Mt=xt.init(this.clippingPlanes,mt),Mt===!0&&xt.setGlobalState(this.clippingPlanes,W),L!==null&&Lt.render(b.state.shadowsArray,ft,W);let et=new Set;return A.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let zt=rt.material;if(zt)if(Array.isArray(zt))for(let Wt=0;Wt<zt.length;Wt++){let Bt=zt[Wt];Ec(Bt,ft,W,rt),et.add(Bt)}else Ec(zt,ft,W,rt),et.add(zt)}),b=S.pop(),L!==null&&L.renderEnd(),et},this.compileAsync=function(A,W,ft=null){let et=this.compile(A,W,ft);return new Promise(rt=>{function zt(){if(et.forEach(function(Wt){let Gt=Ct.get(Wt).currentProgram;(Gt===void 0||Gt.isReady())&&et.delete(Wt)}),et.size===0){rt(A);return}setTimeout(zt,10)}It.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let Ua=null;function vf(A){Ua&&Ua(A)}function Cc(){Mi.stop()}function Rc(){Mi.start()}let Mi=new Lu;Mi.setAnimationLoop(vf),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(A){Ua=A,At.setAnimationLoop(A),A===null?Mi.stop():Mi.start()},At.addEventListener("sessionstart",Cc),At.addEventListener("sessionend",Rc),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(A,W);let ft=At.enabled===!0&&At.isPresenting===!0,et=D!==null&&(nt===null||ft)&&D.begin(E,nt);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(At.cameraAutoUpdate===!0&&At.updateCamera(W),W=At.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,W,nt),b=pt.get(A,S.length),b.init(W),b.state.textureUnits=Nt.getTextureUnits(),S.push(b),k.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?ht.setFromArrayCamera(W):st.setFromProjectionMatrix(k,hn,W.reversedDepth),mt=this.localClippingEnabled,Mt=xt.init(this.clippingPlanes,mt),T=Rt.get(A,x.length),T.init(),x.push(T),this.info.render.frame++,At.enabled===!0&&At.isPresenting===!0){let Wt=E.xr.getDepthSensingMesh();Wt!==null&&Fa(Wt,W,-1/0,E.sortObjects)}Fa(A,W,0,E.sortObjects),T.finish(),L!==null&&L.updateLights(b.state.lightsArray),E.sortObjects===!0&&T.sort($,dt),O=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,O&&F.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&xt.beginShadows();let rt=b.state.shadowsArray;if(Lt.render(rt,A,W),Mt===!0&&xt.endShadows(),(et&&D.hasRenderPass())===!1){let Wt=T.opaque,Bt=T.transmissive;if(b.setupLights(),W.isArrayCamera){let Gt=W.cameras;if(Bt.length>0)for(let Zt=0,ee=Gt.length;Zt<ee;Zt++){let oe=Gt[Zt];Pc(Wt,Bt,A,oe)}O&&F.render(A);for(let Zt=0,ee=Gt.length;Zt<ee;Zt++){let oe=Gt[Zt];Ic(T,A,oe,oe.viewport)}}else Bt.length>0&&Pc(Wt,Bt,A,W),O&&F.render(A),Ic(T,A,W)}nt!==null&&z===0&&(Nt.updateMultisampleRenderTarget(nt),Nt.updateRenderTargetMipmap(nt)),et&&D.end(E),A.isScene===!0&&A.onAfterRender(E,A,W),Ut.resetDefaultState(),X=-1,Q=null,S.pop(),S.length>0?(b=S[S.length-1],Nt.setTextureUnits(b.state.textureUnits),Mt===!0&&xt.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,L!==null&&L.renderEnd()};function Fa(A,W,ft,et){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)ft=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let Wt=W.isArrayCamera?ht:st;if(!A.frustumCulled||A.intersectsFrustum(Wt)){et&&it.setFromMatrixPosition(A.matrixWorld).applyMatrix4(k);let Bt=ut.update(A),Gt=A.material;Gt.visible&&T.push(A,Bt,Gt,ft,it.z,null,W)}}else if(A.isMesh||A.isLine||A.isPoints){let Wt=W.isArrayCamera?ht:st;if(!A.frustumCulled||A.intersectsFrustum(Wt)){let Bt=ut.update(A),Gt=A.material;if(et&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),it.copy(A.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),it.copy(Bt.boundingSphere.center)),it.applyMatrix4(A.matrixWorld).applyMatrix4(k)),Array.isArray(Gt)){let Zt=Bt.groups;for(let ee=0,oe=Zt.length;ee<oe;ee++){let Xt=Zt[ee],ae=Gt[Xt.materialIndex];ae&&ae.visible&&T.push(A,Bt,ae,ft,it.z,Xt,W)}}else Gt.visible&&T.push(A,Bt,Gt,ft,it.z,null,W)}}}let zt=A.children;for(let Wt=0,Bt=zt.length;Wt<Bt;Wt++)Fa(zt[Wt],W,ft,et)}function Ic(A,W,ft,et){let{opaque:rt,transmissive:zt,transparent:Wt}=A;b.setupLightsView(ft),Mt===!0&&xt.setGlobalState(E.clippingPlanes,ft),et&&ct.viewport(j.copy(et)),rt.length>0&&Er(rt,W,ft),zt.length>0&&Er(zt,W,ft),Wt.length>0&&Er(Wt,W,ft),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Pc(A,W,ft,et){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[et.id]===void 0){let Xt=It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[et.id]=new Ye(1,1,{generateMipmaps:!0,type:Xt?Sn:tn,minFilter:$n,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let zt=b.state.transmissionRenderTarget[et.id],Wt=et.viewport||j;zt.setSize(Wt.z*E.transmissionResolutionScale,Wt.w*E.transmissionResolutionScale);let Bt=E.getRenderTarget(),Gt=E.getActiveCubeFace(),Zt=E.getActiveMipmapLevel();E.setRenderTarget(zt),E.getClearColor(ot),yt=E.getClearAlpha(),yt<1&&E.setClearColor(16777215,.5),E.clear(),O&&F.render(ft);let ee=E.toneMapping;E.toneMapping=Un;let oe=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),b.setupLightsView(et),Mt===!0&&xt.setGlobalState(E.clippingPlanes,et),Er(A,ft,et),Nt.updateMultisampleRenderTarget(zt),Nt.updateRenderTargetMipmap(zt),It.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let ae=0,Ee=W.length;ae<Ee;ae++){let ve=W[ae],{object:xe,geometry:Be,material:qt,group:We}=ve;if(qt.side===Te&&xe.layers.test(et.layers)){let de=qt.side;qt.side=Ze,qt.needsUpdate=!0,Lc(xe,ft,et,Be,qt,We),qt.side=de,qt.needsUpdate=!0,Xt=!0}}Xt===!0&&(Nt.updateMultisampleRenderTarget(zt),Nt.updateRenderTargetMipmap(zt))}E.setRenderTarget(Bt,Gt,Zt),E.setClearColor(ot,yt),oe!==void 0&&(et.viewport=oe),E.toneMapping=ee}function Er(A,W,ft){let et=W.isScene===!0?W.overrideMaterial:null;for(let rt=0,zt=A.length;rt<zt;rt++){let Wt=A[rt],{object:Bt,geometry:Gt,group:Zt}=Wt,ee=Wt.material;ee.allowOverride===!0&&et!==null&&(ee=et),Bt.layers.test(ft.layers)&&Lc(Bt,W,ft,Gt,ee,Zt)}}function Lc(A,W,ft,et,rt,zt){L!==null&&rt.isNodeMaterial&&L.setObject(A,rt),A.onBeforeRender(E,W,ft,et,rt,zt),A.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),rt.onBeforeRender(E,W,ft,et,A,zt),rt.transparent===!0&&rt.side===Te&&rt.forceSinglePass===!1?(rt.side=Ze,rt.needsUpdate=!0,E.renderBufferDirect(ft,W,et,rt,A,zt),rt.side=xi,rt.needsUpdate=!0,E.renderBufferDirect(ft,W,et,rt,A,zt),rt.side=Te):E.renderBufferDirect(ft,W,et,rt,A,zt),A.onAfterRender(E,W,ft,et,rt,zt)}function Dc(A){let W=0;for(let ft of A)ft.texture!==null&&W++;return W}function Rs(A,W,ft){W.isScene!==!0&&(W=tt);let et=Ct.get(A),rt=b.state.lights,zt=b.state.shadowsArray,Wt=rt.state.version,Bt=lt.getParameters(A,rt.state,zt,W,ft,b.state.lightProbeGridArray),Gt=lt.getProgramCacheKey(Bt),Zt=et.programs;et.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?W.environment:null,et.fog=W.fog;let ee=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;et.envMap=C.get(A.envMap||et.environment,ee),et.envMapRotation=et.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,Zt===void 0&&(A.addEventListener("dispose",re),Zt=new Map,et.programs=Zt,et.programVariants=new Map);let oe=Zt.get(Gt);if(oe!==void 0){if(et.currentProgram===oe&&et.lightsStateVersion===Wt)return Uc(A,Bt),oe}else Bt.uniforms=lt.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,ft,Bt),A.onBeforeCompile(Bt,E),oe=lt.acquireProgram(Bt,Gt),Zt.set(Gt,oe),et.uniforms=Bt.uniforms;let Xt=et.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Xt.clippingPlanes=xt.uniform),Uc(A,Bt),et.needsLights=bf(A),et.lightsStateVersion=Wt,et.needsLights&&(Xt.ambientLightColor.value=rt.state.ambient,Xt.lightProbe.value=rt.state.probe,Xt.sunLights.value=rt.state.sun,Xt.sunLightShadows.value=rt.state.sunShadow,Xt.directionalLights.value=rt.state.directional,Xt.directionalLightShadows.value=rt.state.directionalShadow,Xt.spotLights.value=rt.state.spot,Xt.spotLightShadows.value=rt.state.spotShadow,Xt.rectAreaLights.value=rt.state.rectArea,Xt.ltc_1.value=rt.state.rectAreaLTC1,Xt.ltc_2.value=rt.state.rectAreaLTC2,Xt.pointLights.value=rt.state.point,Xt.pointLightShadows.value=rt.state.pointShadow,Xt.hemisphereLights.value=rt.state.hemi,Xt.sunShadowMatrix.value=rt.state.sunShadowMatrix,Xt.sunShadowCascade.value=rt.state.sunShadowCascade,Xt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,Xt.spotLightMatrix.value=rt.state.spotLightMatrix,Xt.spotLightMap.value=rt.state.spotLightMap,Xt.pointShadowMatrix.value=rt.state.pointShadowMatrix),et.numLightProbeGrids=Dc(b.state.lightProbeGridArray),et.currentProgram=oe,et.uniformsList=null,oe}function yf(A,W,ft,et,rt){let zt=Ct.get(A),Wt=zt.currentProgram.id+","+et+","+rt,Bt=zt.programVariants.get(Wt);return Bt===void 0?(Bt=Rs(A,W,ft),zt.programVariants.set(Wt,Bt)):(zt.currentProgram=Bt,zt.uniformsList=null,zt.outputColorSpace=et,zt.toneMapping=rt),Bt}function Nc(A){if(A.uniformsList===null){let W=A.currentProgram.getUniforms();A.uniformsList=Ss.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function Uc(A,W){let ft=Ct.get(A);ft.outputColorSpace=W.outputColorSpace,ft.batching=W.batching,ft.batchingColor=W.batchingColor,ft.instancing=W.instancing,ft.instancingColor=W.instancingColor,ft.instancingMorph=W.instancingMorph,ft.skinning=W.skinning,ft.morphTargets=W.morphTargets,ft.morphNormals=W.morphNormals,ft.morphColors=W.morphColors,ft.morphTargetsCount=W.morphTargetsCount,ft.numClippingPlanes=W.numClippingPlanes,ft.numIntersection=W.numClipIntersection,ft.vertexAlphas=W.vertexAlphas,ft.vertexTangents=W.vertexTangents,ft.toneMapping=W.toneMapping}function Mf(A,W,ft,et,rt){W.isScene!==!0&&(W=tt),Nt.resetTextureUnits();let zt=W.fog,Wt=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?W.environment:null,Bt=nt===null?E.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:le.workingColorSpace,Gt=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,Zt=C.get(et.envMap||Wt,Gt),ee=et.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,oe=!!ft.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Xt=!!ft.morphAttributes.position,ae=!!ft.morphAttributes.normal,Ee=!!ft.morphAttributes.color,ve=Un;et.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(ve=E.toneMapping);let xe=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,Be=xe!==void 0?xe.length:0,qt=Ct.get(et),We=b.state.lights;if(Mt===!0&&(mt===!0||A!==Q)){let be=A===Q&&et.id===X;xt.setState(et,A,be)}let de=!1,Si=!1;et.version===qt.__version?qt.needsLights&&qt.lightsStateVersion!==We.state.version||rt.isBatchedMesh&&qt.batching===!1||!rt.isBatchedMesh&&qt.batching===!0||rt.isBatchedMesh&&qt.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&qt.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&qt.instancing===!1||!rt.isInstancedMesh&&qt.instancing===!0||rt.isSkinnedMesh&&qt.skinning===!1||!rt.isSkinnedMesh&&qt.skinning===!0||rt.isInstancedMesh&&qt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&qt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&qt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&qt.instancingMorph===!1&&rt.morphTexture!==null||qt.envMap!==Zt||et.fog===!0&&qt.fog!==zt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==xt.numPlanes||qt.numIntersection!==xt.numIntersection)||qt.vertexAlphas!==ee||qt.vertexTangents!==oe||qt.morphTargets!==Xt||qt.morphNormals!==ae||qt.morphColors!==Ee||qt.morphTargetsCount!==Be||qt.numLightProbeGrids!==Dc(b.state.lightProbeGridArray)?de=!0:(qt.outputColorSpace!==Bt||qt.toneMapping!==ve)&&(Si=!0):(de=!0,qt.__version=et.version);let ze=qt.currentProgram;(de===!0||Si===!0)&&(ze=Si===!0?yf(et,W,rt,Bt,ve):Rs(et,W,rt),L&&et.isNodeMaterial&&L.onUpdateProgram(et,ze,qt));let Cr=!1,ii=!1,bi=!1,he=ze.getUniforms(),Ue=qt.uniforms;if(ct.useProgram(ze.program)&&(Cr=!0,ii=!0,bi=!0),et.id!==X&&(X=et.id,ii=!0),Cr||Q!==A){ct.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),he.setValue(R,"projectionMatrix",A.projectionMatrix),he.setValue(R,"viewMatrix",A.matrixWorldInverse);let Pe=he.map.cameraPosition;Pe!==void 0&&Pe.setValue(R,J.setFromMatrixPosition(A.matrixWorld)),wt.logarithmicDepthBuffer&&he.setValue(R,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&he.setValue(R,"isOrthographic",A.isOrthographicCamera===!0),Q!==A&&(Q=A,ii=!0,bi=!0)}if(qt.needsLights&&(We.state.sunShadowMap.length>0&&he.setValue(R,"sunShadowMap",We.state.sunShadowMap,Nt),We.state.directionalShadowMap.length>0&&he.setValue(R,"directionalShadowMap",We.state.directionalShadowMap,Nt),We.state.spotShadowMap.length>0&&he.setValue(R,"spotShadowMap",We.state.spotShadowMap,Nt),We.state.pointShadowMap.length>0&&he.setValue(R,"pointShadowMap",We.state.pointShadowMap,Nt)),rt.isSkinnedMesh){he.setOptional(R,rt,"bindMatrix"),he.setOptional(R,rt,"bindMatrixInverse");let be=rt.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),he.setValue(R,"boneTexture",be.boneTexture,Nt))}rt.isBatchedMesh&&(he.setOptional(R,rt,"batchingTexture"),he.setValue(R,"batchingTexture",rt._matricesTexture,Nt),he.setOptional(R,rt,"batchingIdTexture"),he.setValue(R,"batchingIdTexture",rt._indirectTexture,Nt),he.setOptional(R,rt,"batchingColorTexture"),rt._colorsTexture!==null&&he.setValue(R,"batchingColorTexture",rt._colorsTexture,Nt));let gn=ft.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&vt.update(rt,ft,ze),(ii||qt.receiveShadow!==rt.receiveShadow)&&(qt.receiveShadow=rt.receiveShadow,he.setValue(R,"receiveShadow",rt.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&W.environment!==null&&(Ue.envMapIntensity.value=W.environmentIntensity),Ue.dfgLUT!==void 0&&(Ue.dfgLUT.value=bx()),ii){if(he.setValue(R,"toneMappingExposure",E.toneMappingExposure),qt.needsLights&&Sf(Ue,bi),zt&&et.fog===!0&&Tt.refreshFogUniforms(Ue,zt),Tt.refreshMaterialUniforms(Ue,et,Z,K,b.state.transmissionRenderTarget[A.id]),qt.needsLights&&qt.numLightProbeGrids>0){let be=_,Pe=0;for(let Gn of b.state.lightProbeGridArray)Gn.texture!==null&&(be.textures[Pe]=Gn.texture,be.min[Pe]=Gn.boundingBox.min,be.max[Pe]=Gn.boundingBox.max,be.resolution[Pe]=Gn.resolution,Pe++);for(let Gn in be)be[Gn].length=Pe;Ue.probesSH.value=be.textures,Ue.probesMin.value=be.min,Ue.probesMax.value=be.max,Ue.probesResolution.value=be.resolution}Ss.upload(R,Nc(qt),Ue,Nt)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Ss.upload(R,Nc(qt),Ue,Nt),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&he.setValue(R,"center",rt.center),he.setValue(R,"modelViewMatrix",rt.modelViewMatrix),he.setValue(R,"normalMatrix",rt.normalMatrix),he.setValue(R,"modelMatrix",rt.matrixWorld),et.uniformsGroups!==void 0){let be=et.uniformsGroups;for(let Pe=0,Gn=be.length;Pe<Gn;Pe++){let Oc=be[Pe];Yt.update(Oc,ze),Yt.bind(Oc,ze)}}return ze}function Sf(A,W){A.ambientLightColor.needsUpdate=W,A.lightProbe.needsUpdate=W,A.sunLights.needsUpdate=W,A.sunLightShadows.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function bf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(A,W,ft){let et=Ct.get(A);et.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),Ct.get(A.texture).__webglTexture=W,Ct.get(A.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:ft,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,W){let ft=Ct.get(A);ft.__webglFramebuffer=W,ft.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,ft=0){nt=A,H=W,z=ft;let et=null,rt=!1,zt=!1;if(A){let Bt=Ct.get(A);if(Bt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(R.FRAMEBUFFER,Bt.__webglFramebuffer),j.copy(A.viewport),bt.copy(A.scissor),Et=A.scissorTest,ct.viewport(j),ct.scissor(bt),ct.setScissorTest(Et),X=-1;return}else if(Bt.__webglFramebuffer===void 0)Nt.setupRenderTarget(A);else if(Bt.__hasExternalTextures)Nt.rebindTextures(A,Ct.get(A.texture).__webglTexture,Ct.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ee=A.depthTexture;if(Bt.__boundDepthTexture!==ee){if(ee!==null&&Ct.has(ee)&&(A.width!==ee.image.width||A.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(A)}}let Gt=A.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(zt=!0);let Zt=Ct.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Zt[W])?et=Zt[W][ft]:et=Zt[W],rt=!0):A.samples>0&&Nt.useMultisampledRTT(A)===!1?et=Ct.get(A).__webglMultisampledFramebuffer:Array.isArray(Zt)?et=Zt[ft]:et=Zt,j.copy(A.viewport),bt.copy(A.scissor),Et=A.scissorTest}else j.copy(N).multiplyScalar(Z).floor(),bt.copy(q).multiplyScalar(Z).floor(),Et=Y;if(ft!==0&&(et=B),ct.bindFramebuffer(R.FRAMEBUFFER,et)&&ct.drawBuffers(A,et),ct.viewport(j),ct.scissor(bt),ct.setScissorTest(Et),rt){let Bt=Ct.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+W,Bt.__webglTexture,ft)}else if(zt){let Bt=W;for(let Gt=0;Gt<A.textures.length;Gt++){let Zt=Ct.get(A.textures[Gt]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Gt,Zt.__webglTexture,ft,Bt)}}else if(A!==null&&ft!==0){let Bt=Ct.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Bt.__webglTexture,ft)}X=-1};function Fc(A){let W=Ct.get(A);return(W.__readFormat!==A.format||W.__readType!==A.type)&&(W.__readFormat=A.format,W.__readType=A.type,W.__formatReadable=wt.textureFormatReadable(A.format),W.__typeReadable=wt.textureTypeReadable(A.type)),W}this.readRenderTargetPixels=function(A,W,ft,et,rt,zt,Wt,Bt=0){if(!(A&&A.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=Ct.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Wt!==void 0&&(Gt=Gt[Wt],Array.isArray(Gt)&&(Gt=Gt[0])),Gt){ct.bindFramebuffer(R.FRAMEBUFFER,Gt);try{let Zt=A.textures[Bt],ee=Zt.format,oe=Zt.type;A.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Bt);let Xt=Fc(Zt);if(Xt.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xt.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-et&&ft>=0&&ft<=A.height-rt&&R.readPixels(W,ft,et,rt,Dt.convert(ee),Dt.convert(oe),zt)}finally{let Zt=nt!==null?Ct.get(nt).__webglFramebuffer:null;ct.bindFramebuffer(R.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(A,W,ft,et,rt,zt,Wt,Bt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=Ct.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Wt!==void 0&&(Gt=Gt[Wt],Array.isArray(Gt)&&(Gt=Gt[0])),Gt)if(W>=0&&W<=A.width-et&&ft>=0&&ft<=A.height-rt){ct.bindFramebuffer(R.FRAMEBUFFER,Gt);let Zt=A.textures[Bt],ee=Zt.format,oe=Zt.type;A.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Bt);let Xt=Fc(Zt);if(Xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ae),R.bufferData(R.PIXEL_PACK_BUFFER,zt.byteLength,R.STREAM_READ),R.readPixels(W,ft,et,rt,Dt.convert(ee),Dt.convert(oe),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let Ee=nt!==null?Ct.get(nt).__webglFramebuffer:null;ct.bindFramebuffer(R.FRAMEBUFFER,Ee);let ve=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Qh(R,ve,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ae),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,zt),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(ae),R.deleteSync(ve),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,W=null,ft=0){let et=Math.pow(2,-ft),rt=Math.floor(A.image.width*et),zt=Math.floor(A.image.height*et),Wt=W!==null?W.x:0,Bt=W!==null?W.y:0;Nt.setTexture2D(A,0),R.copyTexSubImage2D(R.TEXTURE_2D,ft,0,0,Wt,Bt,rt,zt),ct.unbindTexture()},this.copyTextureToTexture=function(A,W,ft=null,et=null,rt=0,zt=0){let Wt,Bt,Gt,Zt,ee,oe,Xt,ae,Ee,ve=A.isCompressedTexture?A.mipmaps[zt]:A.image;if(ft!==null)Wt=ft.max.x-ft.min.x,Bt=ft.max.y-ft.min.y,Gt=ft.isBox3?ft.max.z-ft.min.z:1,Zt=ft.min.x,ee=ft.min.y,oe=ft.isBox3?ft.min.z:0;else{let he=Math.pow(2,-rt);Wt=Math.floor(ve.width*he),Bt=Math.floor(ve.height*he),A.isDataArrayTexture?Gt=ve.depth:A.isData3DTexture?Gt=Math.floor(ve.depth*he):Gt=1,Zt=0,ee=0,oe=0}et!==null?(Xt=et.x,ae=et.y,Ee=et.z):(Xt=0,ae=0,Ee=0);let xe=Dt.convert(W.format),Be=Dt.convert(W.type),qt;W.isData3DTexture?(Nt.setTexture3D(W,0),qt=R.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Nt.setTexture2DArray(W,0),qt=R.TEXTURE_2D_ARRAY):(Nt.setTexture2D(W,0),qt=R.TEXTURE_2D),ct.activeTexture(R.TEXTURE0),ct.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,W.flipY),ct.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),ct.pixelStorei(R.UNPACK_ALIGNMENT,W.unpackAlignment);let We=ct.getParameter(R.UNPACK_ROW_LENGTH),de=ct.getParameter(R.UNPACK_IMAGE_HEIGHT),Si=ct.getParameter(R.UNPACK_SKIP_PIXELS),ze=ct.getParameter(R.UNPACK_SKIP_ROWS),Cr=ct.getParameter(R.UNPACK_SKIP_IMAGES);ct.pixelStorei(R.UNPACK_ROW_LENGTH,ve.width),ct.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ve.height),ct.pixelStorei(R.UNPACK_SKIP_PIXELS,Zt),ct.pixelStorei(R.UNPACK_SKIP_ROWS,ee),ct.pixelStorei(R.UNPACK_SKIP_IMAGES,oe);let ii=A.isDataArrayTexture||A.isData3DTexture,bi=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){let he=Ct.get(A),Ue=Ct.get(W),gn=Ct.get(he.__renderTarget),be=Ct.get(Ue.__renderTarget);ct.bindFramebuffer(R.READ_FRAMEBUFFER,gn.__webglFramebuffer),ct.bindFramebuffer(R.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Pe=0;Pe<Gt;Pe++)ii&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ct.get(A).__webglTexture,rt,oe+Pe),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ct.get(W).__webglTexture,zt,Ee+Pe)),R.blitFramebuffer(Zt,ee,Zt+Wt,ee+Bt,Xt,ae,Xt+Wt,ae+Bt,R.DEPTH_BUFFER_BIT,R.NEAREST);ct.bindFramebuffer(R.READ_FRAMEBUFFER,null),ct.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(rt!==0||A.isRenderTargetTexture||Ct.has(A)){let he=Ct.get(A),Ue=Ct.get(W);ct.bindFramebuffer(R.READ_FRAMEBUFFER,P),ct.bindFramebuffer(R.DRAW_FRAMEBUFFER,U);for(let gn=0;gn<Gt;gn++)ii?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,he.__webglTexture,rt,oe+gn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,he.__webglTexture,rt),bi?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ue.__webglTexture,zt,Ee+gn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ue.__webglTexture,zt),rt!==0?R.blitFramebuffer(Zt,ee,Zt+Wt,ee+Bt,Xt,ae,Xt+Wt,ae+Bt,R.COLOR_BUFFER_BIT,R.NEAREST):bi?R.copyTexSubImage3D(qt,zt,Xt,ae,Ee+gn,Zt,ee,Wt,Bt):R.copyTexSubImage2D(qt,zt,Xt,ae,Zt,ee,Wt,Bt);ct.bindFramebuffer(R.READ_FRAMEBUFFER,null),ct.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else bi?A.isDataTexture||A.isData3DTexture?R.texSubImage3D(qt,zt,Xt,ae,Ee,Wt,Bt,Gt,xe,Be,ve.data):W.isCompressedArrayTexture?R.compressedTexSubImage3D(qt,zt,Xt,ae,Ee,Wt,Bt,Gt,xe,ve.data):R.texSubImage3D(qt,zt,Xt,ae,Ee,Wt,Bt,Gt,xe,Be,ve):A.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,zt,Xt,ae,Wt,Bt,xe,Be,ve.data):A.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,zt,Xt,ae,ve.width,ve.height,xe,ve.data):R.texSubImage2D(R.TEXTURE_2D,zt,Xt,ae,Wt,Bt,xe,Be,ve);ct.pixelStorei(R.UNPACK_ROW_LENGTH,We),ct.pixelStorei(R.UNPACK_IMAGE_HEIGHT,de),ct.pixelStorei(R.UNPACK_SKIP_PIXELS,Si),ct.pixelStorei(R.UNPACK_SKIP_ROWS,ze),ct.pixelStorei(R.UNPACK_SKIP_IMAGES,Cr),zt===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&R.generateMipmap(qt),ct.unbindTexture()},this.initRenderTarget=function(A){Ct.get(A).__webglFramebuffer===void 0&&Nt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Nt.setTextureCube(A,0):A.isData3DTexture?Nt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Nt.setTexture2DArray(A,0):Nt.setTexture2D(A,0),ct.unbindTexture()},this.resetState=function(){H=0,z=0,nt=null,ct.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var ki=n=>Math.min(.73,n-.49);function xr(n,t,e=0){if(n==="B")return[e,1+4*t];if(n==="A"){let r=t*Math.PI;return[2-(2-e)*Math.cos(r),(2-e)*Math.sin(r)]}let i=n==="C"?1:-1,s=t*Math.PI/2;return[2*i-(2*i-e)*Math.cos(s),1+(2-i*e)*Math.sin(s)]}var wx={A:[0,-1],B:[0,1],C:[1,0],D:[-1,0]};function vi(n,t,e,i){if(n==="A")return[t?4-e:e,1-i];let[s,r]=xr(n,t,e),[o,a]=t?wx[n]:[0,-1];return[s+o*i,r+a*i]}function oc(n,t){let e=n==="A"?Math.max(0,Math.min(1,(t-.14)/.72)):t;return e*e*(3-2*e)}function wa(n,t){let i=ki(t),s=.115,r=.354,o=[],a=[],c=[],l=[],h=1,u=S=>(o.push(...S),c.push(h,h,h),o.length/3-1);function d(S,D){for(let E=1;E<S.length;E++)a.push(S[E-1],D[E-1],S[E],S[E],D[E-1],D[E])}let m=(S,D)=>d(S.map(u),D.map(u));function g(S,D,E){let I=[S,...D].flat().map(B=>u(E(...B))),L=B=>B.map(P=>new Jt(...P));for(let B of fi.triangulateShape(L(S),D.map(L)))a.push(...B.map(P=>I[P]))}let v=(S,D)=>Array.from({length:33},(E,I)=>{let L=I*Math.PI/32;return[-S*Math.cos(L),t-D*Math.sin(L)]}),f=[[-.982,t],...v(i,i),[.982,t]],p=v(.982,i+s),M=n==="A",w=M?120:48,_=M?w/6:0;function T(S,D){let E=S/w,I=t*(1-oc(n,E));return D.map(([L,B])=>{let[P,U]=xr(n,E,L);return[P,I+B,U]})}function b(S,D){let E;for(let I=D;I<=w-D;I++){let L=T(I,S).map(u);E&&d(E,L),E=L}}b(f,0),b(p,_);for(let S of[0,1]){let D=S?0:t,E=(U,H,z)=>{let[nt,X]=vi(n,S,U,z);return[nt,D+H,X]},I=U=>(H,z)=>E(H,z,U),L=U=>(H,z)=>E(H,U,z);if(M){let z=function(nt,X){let Q=X.map(([yt,gt])=>E(yt,U(yt),gt));m(nt,Q);let j=E(X[0][0],0,X[0][1]),bt=E(X.at(-1)[0],0,X.at(-1)[1]),Et=Q.map(u),ot=u(j);for(let yt=1;yt<Et.length;yt++)a.push(ot,Et[yt-1],Et[yt]);a.push(ot,Et.at(-1),u(bt))},U=nt=>r+.006+.155*t*(nt/.982)**6,H=S?w-_:_;for(let nt of[-.982,.982]){let X=[],Q=[];for(let j=0;j<=_;j++)X.push(T(S?w-j:j,[[nt,t]])[0]),Q.push([nt,1-j/_]);z(X,Q)}z(T(H,p),p.map(([nt])=>[nt,0])),g([...f,[.982,U(.982)],[.982,0],[-.982,0],[-.982,U(.982)]],[],I(1))}else{m(f.map(U=>I(0)(...U)),f.map(U=>I(1)(...U)));for(let U of[-.982,.982])m([E(U,0,0),E(U,t,0)],[E(U,0,1),E(U,t,1)]);for(let U of[0,1])g([...U?f:p,[.982,0],[-.982,0]],[],I(U))}let B=[-1,1].map(U=>{let H=[[.04,.09],[.89,.1],[.89,.9],[.04,.91]];for(let z=0;z<=12;z++){let nt=Math.PI*z/12;H.push([.04+.094*Math.sin(nt),.5+.115*Math.cos(nt)])}return H.map(([z,nt])=>[U*z,nt])});g([[-.982,0],[.982,0],[.982,1],[-.982,1]],B,L(0));let P=a.length;for(let U of B){let H=[...U,U[0]];m(H.map(z=>L(0)(...z)),H.map(z=>L(r)(...z))),h=.32,g(U,[],L(r)),h=1}l.push([P,a.length])}let x=new ge;return x.userData.sockets=l,x.setAttribute("position",new ie(o,3)),x.setAttribute("color",new ie(c,3)),x.setIndex(a),x.computeVertexNormals(),x}function ac(n){return(n.turn??{S:0,E:1,N:2,W:3}[n.dir]??(n.k==="E"?3:0))*Math.PI/2}function Ta(n){let t=new Map;return n.map((e,i)=>{let{x:s,z:r,y:o,w:a,d:c,h:l,k:h}=e,u=[],d=[],m=ac(e),g=Math.round(Math.sin(m)),v=Math.round(Math.cos(m));function f(p,M,w=0){let _=[s+v*p+g*M,o+w,r-g*p+v*M];d.push({pos:_,below:t.get(_.join())})}if(a)for(let p=0;p<a;p++)for(let M=0;M<c;M++){let w=[s+p+.5,o,r+M+.5];if(d.push({pos:w,below:t.get(w.join())}),"FKL".includes(h)){let _=[w[0],o+l,w[2]];u.push(_),t.set(_.join(),i)}}else if(h==="E")for(let p of[-.5,.5]){for(let M of[-1.5,1.5])f(p,M),f(M,p);f(2+p,-2.5,1)}else for(let p of[0,1])for(let M of[-.5,.5]){let[w,_]=vi(h,p,M,.5);f(Math.round(w*2)/2,Math.round(_*2)/2,p?0:2)}return{pins:u,holes:d,mates:d.filter(p=>p.below!==void 0)}})}var yi=.315,Hu=.34;function As(n,t,e){return n.position.set(t.x+t.w/2,t.y*e,t.z+t.d/2),n.rotation.y=ac(t),n.updateMatrix(),n}function Gi({k:n,w:t,d:e},i,s=!1){if("ABCD".includes(n))return wa(n,i*2);let r=[],o=[],a=[],c=[],l=[],h=[];function u(E){l.push([E,a.length])}let d=(E,I)=>Array.from({length:E+1},(L,B)=>I(B/E)),m=(E,I=1)=>E.map(L=>(r.push(...L),o.push(I,I,I),r.length/3-1));function g(E,I){for(let L=1;L<E.length;L++)a.push(E[L-1],I[L-1],E[L],E[L],I[L-1],I[L])}function v(E,I=1){let L;for(let B of E){let P=m(B,I);L&&g(L,P),L=P}}function f(E,I,L,B=1){let P=[E,...I],U=m(P.flat().map(([nt,X])=>[nt,L,X]),B),[H,...z]=P.map(nt=>nt.map(X=>new Jt(...X)));for(let nt of fi.triangulateShape(H,z))a.push(...nt.map(X=>U[X]))}function p(E,I,L,B=1){for(let P=0;P<E.length;P++){let U=[E[P],E[(P+1)%E.length]];v([I,L].map(H=>U.map(([z,nt])=>[z,H,nt])),B)}}let M=(E,I,L,B)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([P,U])=>[E+P*L/2,I+U*B/2]),w=(E,I,L)=>d(24,B=>[E+L*Math.cos(B*Math.PI*2),I+L*Math.sin(B*Math.PI*2)]).slice(0,-1);function _(E,I){v(E.map(([L,B])=>[...L,L[0]].map(([P,U])=>[P,B,U])),I)}function T(E,I,L,B,P,U,H=1){let z=M(E,I,L,B);p(z,P,U,H),f(z,[],P,H),f(z,[],U,H)}function b(E,I,L,B,P,U){n==="F"&&h.push({x:E,z:I,r:L-B});let H=w(E,I,L-B),z=w(E,I,L);_([[H,P],[H,U]],.68),_([[z,P],[z,U]],1);for(let nt of[P,U])f(z,[H],nt)}function x(E,I,L,B,P,U=!1){let H=([Q,j])=>L?[E+Q,I+j]:[E+j,I+Q],z=M(0,0,1.968,.968).map(H),nt=[-1,1].map(Q=>[[.038,-.398],[.9,-.398],[.9,.398],[.038,.398],...d(12,j=>[.038+.102*Math.sin(Math.PI*j),.132*Math.cos(Math.PI*j)])].map(([j,bt])=>H([Q*j,bt])));p(z,B,P),f(z,nt,B);let X=a.length;for(let Q of nt)p(Q,B,P-.08,.89),f(Q,[],P-.08,.38);u(X),U?S(z,[-.5,.5].map(Q=>H([Q,0])),P):f(z,[],P)}function S(E,I,L){let B=I.map(([P,U])=>w(P,U,Hu));f(E,B,L),I.forEach(([P,U],H)=>{let z=r.length/3,nt=w(P,U,Hu-.024);_([[B[H],L],[B[H],L+yi-.024]],.73),_([[B[H],L+yi-.024],[nt,L+yi]],.9);let X=r.length/3;f(nt,[],L+yi,.86),c.push({x:P,z:U,start:z,cap:X,end:r.length/3})})}if((n==="K"||n==="L")&&x(0,0,t===2,0,i*(n==="K"?2:1),!0),n==="F"){let E=M(0,0,t-.032,e-.032),I=M(0,0,t-.2,e-.2);p(E,0,i),f(E,[I],0);let L=a.length;p(I,0,i-.09),f(I,[],i-.09,.52),u(L);let B=[];for(let U=0;U<t;U++)for(let H=0;H<e;H++)B.push([U-(t-1)/2,H-(e-1)/2]);S(E,B,i);let P=a.length;for(let U=-2;U<=2;U++)for(let H of[-1,1])b(t===6?U:H,t===6?H:U,.36,.075,0,i-.09);T(0,0,t===6?5.8:.08,t===6?.08:5.8,0,i-.09),u(P)}if("GHIJ".includes(n)){let X=function(j,bt,Et,ot,yt){let gt=M(j,bt,Et,ot);f(gt,[],yt);for(let K=0;K<4;K++){let[Z,$]=gt[K],[dt,N]=gt[(K+1)%4],q=d(10,Y=>B(Z+(dt-Z)*Y,$+(N-$)*Y,!0));v([q,q.map(([Y,,st])=>[Y,yt,st])])}},E=i*2,I=ki(E),L=.984,B=(j,bt,Et=!1)=>{let ot=n==="I"?Math.min(Math.abs(j),Math.abs(bt)):n==="J"?Math.abs(bt):n==="H"?Math.hypot(Math.max(j,0),bt):Math.abs(Math.hypot(j+1,bt-1)-1),yt=Et?I+.09:I,gt=E-Math.sqrt(Math.max(0,yt*yt-ot*ot));return[j,Et?Math.min(gt,E-.11):gt,bt]},P=[-L,...d(32,j=>-I*Math.cos(j*Math.PI)),L],U=P.map(j=>P.map(bt=>B(bt,j)));v(U);for(let j of[U[0],U.at(-1),U.map(bt=>bt[0]),U.map(bt=>bt.at(-1))])v([j,j.map(([bt,,Et])=>[bt,0,Et])]);let H=d(24,j=>1.8*(j-.5)),z=H.map(j=>H.map(bt=>B(bt,j,!0))),nt=a.length;v(z,.63);for(let j of[z[0],z.at(-1),z.map(bt=>bt[0]),z.map(bt=>bt.at(-1))])v([j,j.map(([bt,,Et])=>[bt,0,Et])],.82);f(M(0,0,2*L,2*L),[M(0,0,1.8,1.8)],0);let Q=.286;h.push({x:0,z:0,r:Q});for(let j of[.36,Q]){let bt=w(0,0,j),Et=[...bt,bt[0]].map(([ot,yt])=>B(ot,yt,!0));v([Et,Et.map(([ot,,yt])=>[ot,0,yt])],j===.36?1:.7)}f(w(0,0,.36),[w(0,0,Q)],0);for(let j of[-1,1]){X(j*.63,0,.54,.073,0),X(0,j*.63,.073,.54,0);for(let bt of[-.5,.5])X(bt,j*.88,.054,.04,.025),X(j*.88,bt,.04,.054,.025)}u(nt)}if(n==="E"){let H=function(N,q,Y,st=80,ht=1){let Mt=d(st,mt=>{let k=N+(q-N)*mt;return Y(mt).map(([J,it])=>[J*Math.cos(k),it,J*Math.sin(k)])});for(let mt=1;mt<Mt[0].length;mt++)v(Mt.map(k=>[k[mt-1],k[mt]]),ht);if(q-N<Math.PI*2)for(let mt of[0,st]){let k=Y(mt/st).slice(0,-1).map(it=>new Jt(...it)),J=m(Mt[mt],ht);for(let it of fi.triangulateShape(k,[]))a.push(...it.map(tt=>J[tt]))}},ot=function(N){let q=j(N),Y=bt(N),st=q-j(N+1),ht=Math.max(0,(q-U)/st),Mt=[[0,0],[.74,.17],[.87,.35],[1,1]];return Mt.map(([mt,k])=>{if(mt<=ht)return[q-st*mt,Y-I*k/X];let J=Mt.findIndex(([R])=>R>ht),[it,tt]=Mt[J-1],[O,at]=Mt[J];return[U,Y-I*(tt+(at-tt)*(ht-it)/(O-it))/X]})},E=3*i-ki(2*i),I=Math.min(.46,(E-.45)*.65),L=E-I-.045,B=o.length;for(let N of[-1,1])x(0,N*1.5,!0,0,L),x(N*1.5,0,!1,0,L);let P=o.length;if(x(2,-2.5,!0,i,E-.074),s){let N=new Vt(3055251),q=new Vt(15487782);for(let Y=B;Y<o.length;Y+=3){let st=Y<P?N:q;o[Y]*=st.r,o[Y+1]*=st.g,o[Y+2]*=st.b}}let U=.87;b(0,0,1,1-U,.04,L);let z=2*Math.PI,nt=2.984,X=2.1875,Q=192,j=N=>U+(X-N)*(.76-.08*N),bt=N=>E-I*N/X,Et=N=>nt-1.03*N*(1-Math.exp(-N*14)),yt=d(Q*X,N=>{let q=X*N,Y=q*z,st=ot(q);return[...st,...st.slice().reverse().map(([Mt,mt])=>[Mt,mt-.092]),st[0]].map(([Mt,mt])=>[Mt*Math.cos(Y),mt,Mt*Math.sin(Y)])}),gt=[.84,.55,.32,.42,.65,.65,.65,.55];for(let N=1;N<=gt.length;N++){let q=N===4?yt.slice(Q*(X-1)):N===8?yt.slice(0,Q+1):yt;v(q.map(Y=>[Y[N-1],Y[N]]),gt[N-1])}for(let N=Q*(X-1);N<Q*X;N++){let q=[yt[N][4],yt[N+1][4]];v([q,q.map(([Y,,st])=>[Y,L-.08,st])],.5)}for(let N of[-1,1])T(N*1.28,0,.24,.55,L-.03,L+.11),T(0,N*1.28,.55,.24,L-.03,L+.11);let K=165,Z=.235,$=d(K,N=>{let q=N*K/Q,Y=Et(q),st=bt(q)-.09,ht=E+.84;return[[Y,st],[Y,ht],[Y-Z,ht],[Y-Z,st],[Y,st]].map(([Mt,mt])=>[Mt*Math.cos(q*z),mt,Mt*Math.sin(q*z)])});$.push($.at(-1).map(([,N],q)=>[q===2||q===3?1.12:1.34,q===1||q===2?N:E-.09,-nt])),$.unshift($[0].map(([N,q])=>[N,q,-nt]));for(let N=1;N<=4;N++)v($.map(q=>[q[N-1],q[N]]),N===2?.68:.76);for(let N of[0,$.length-1])v([$[N].slice(0,2),$[N].slice(2,4).reverse()]);for(let N of[0,24,48,72,96,120,K-6])H(z*N/Q,z*(N+6)/Q,q=>{let Y=(N+6*q)/Q,st=j(Y),ht=Et(Y)-.1,Mt=bt(Y);return[[st-.02,Mt-.09],[st-.02,Mt],[ht,Mt],[ht,Mt-.09],[st-.02,Mt-.09]]},6);let dt=[[1.016,-nt],[nt,-nt],[nt,0]];for(let N=Q;N>=K;N--){let q=N/Q;dt.push([j(q)*Math.cos(q*z),j(q)*Math.sin(q*z)])}dt.push([1.016,-1.56]),f(dt,[],E,.89),f(dt,[],E-.09),p(dt,E-.09,E)}let D=new ge;return c.length&&(D.userData.studs=c),l.length&&(D.userData.sockets=l),h.length&&(D.userData.bores=h),D.setAttribute("position",new ie(r,3)),D.setAttribute("color",new ie(o,3)),D.setIndex(a),D.computeVertexNormals(),D}var Wu={diameter:15,loss:.002,friction:.1,seconds:30},Tx=[315,314,301,282,274,256,255,187,160,156,152,94,93,92,91,23],Xu=[316,...Tx.slice(0,-1)];function qu(n,t,e){let{frames:i,r:s}=t.result,r=n.children.filter(w=>w.userData.unit!==void 0),o=_r(s,e);n.add(o);let a=new ge().setFromPoints(i.map(w=>new V(...w.p))),c=new Ln(a,new fn({color:16739082,depthTest:!1,transparent:!0,opacity:.8}));c.renderOrder=3,n.add(c);let l=new Ve,h=new Dn(.068,8,6),u=new Ne({color:16746290,depthTest:!1,transparent:!0,opacity:.92}),d;for(let w of i){let _=new V(...w.p);if(d&&d.distanceTo(_)<.43)continue;let T=new ue(h,u);T.position.copy(_),T.userData.time=w.t,T.renderOrder=3,l.add(T),d=_}n.add(l);let m=new V,g=new V,v=new $e,f=t.result.start===187?t.plan[186]:null,p=f?i.find(w=>w.p[1]<f.y*t.unit)?.t:void 0,M=i.map((w,_)=>{let T=Math.max(0,_-19),b=Math.min(i.length-1,_+19);m.set(0,0,0);for(let S=T;S<=b;S++)m.add(g.fromArray(i[S].p));let x=m.clone().multiplyScalar(1/(1+b-T));if(f){let S=p===void 0?0:Math.min(1,Math.max(0,(w.t-p)/.35));x.lerp(g.set(f.x,f.y*t.unit+1,f.z),1-S*S*(3-2*S))}return x});return w=>{let _=Math.min(i.length-1,Math.floor(t.time*120)),T=Math.min(i.length-1,_+1),b=i[_],x=i[T],S=Math.min(1,(t.time-b.t)/(x.t-b.t||1));o.position.fromArray(b.p).lerp(g.fromArray(x.p),S),o.quaternion.fromArray(b.q).slerp(v.fromArray(x.q),S),a.setDrawRange(0,_+1);for(let D of l.children)D.visible=D.userData.time<t.time&&D.position.distanceToSquared(o.position)>s*s;for(let D of r){let E=t.plan[D.userData.unit];D.visible=!t.follow||E.y*t.unit<o.position.y+1.3}t.follow&&w.copy(M[_]).lerp(M[T],S)}}function _r(n,t){let e=new Dn(n,40,28);if(!t)return new ue(e,new js({color:16742418}));let i=new dn({transparent:!0,vertexShader:`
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
   }`}),s=new ue(e,i);s.renderOrder=5;let r=new ue(e,new Ne({color:16746275,depthFunc:ci,depthWrite:!1,transparent:!0,opacity:.57}));return r.renderOrder=4,s.add(r),s}var lc=class{constructor(){this.id=0,this.object=null,this.z=0,this.renderOrder=0}},vr=class{constructor(){this.id=0,this.v1=new ti,this.v2=new ti,this.v3=new ti,this.normalModel=new V,this.vertexNormalsModel=[new V,new V,new V],this.vertexNormalsLength=0,this.color=new Vt,this.material=null,this.uvs=[new Jt,new Jt,new Jt],this.z=0,this.renderOrder=0}},ti=class{constructor(){this.position=new V,this.positionWorld=new V,this.positionScreen=new fe,this.visible=!0}copy(t){this.positionWorld.copy(t.positionWorld),this.positionScreen.copy(t.positionScreen)}},yr=class{constructor(){this.id=0,this.v1=new ti,this.v2=new ti,this.vertexColors=[new Vt,new Vt],this.material=null,this.z=0,this.renderOrder=0}},Mr=class{constructor(){this.id=0,this.object=null,this.x=0,this.y=0,this.z=0,this.rotation=0,this.scale=new Jt,this.material=null,this.renderOrder=0}},Aa=class{constructor(){let t,e,i=0,s,r,o=0,a,c,l=0,h,u,d=0,m,g,v=0,f,p=[],M=[],w={objects:[],lights:[],elements:[]},_=new V,T=new fe,b=new Me(new V(-1,-1,-1),new V(1,1,1)),x=new Me,S=new Array(3),D=new se,E=new se,I=new se,L=new Pn,B=[],P=[],U=[],H=[],z=[],nt=[],X=new fe,Q=new fe,j=new fe,bt=[],Et=[null,null,null],ot=[{sign:1},{sign:-1}];function yt(){let k=[],J=[],it=[],tt=null,O=new jt;function at(y){tt=y,O.getNormalMatrix(tt.matrixWorld),k.length=0,J.length=0,it.length=0}function R(y){let G=y.position,ut=y.positionWorld,lt=y.positionScreen;ut.copy(G).applyMatrix4(f),lt.copy(ut).applyMatrix4(E);let Tt=1/lt.w;lt.x*=Tt,lt.y*=Tt,lt.z*=Tt,y.visible=lt.x>=-1&&lt.x<=1&&lt.y>=-1&&lt.y<=1&&lt.z>=-1&&lt.z<=1}function St(y,G,ut){s=N(),s.position.set(y,G,ut),R(s)}function It(y,G,ut){k.push(y,G,ut)}function wt(y,G,ut){J.push(y,G,ut)}function ct(y,G){it.push(y,G)}function Pt(y,G,ut){return y.visible===!0||G.visible===!0||ut.visible===!0?!0:(S[0]=y.positionScreen,S[1]=G.positionScreen,S[2]=ut.positionScreen,b.intersectsBox(x.setFromPoints(S)))}function Ct(y,G,ut){return(ut.positionScreen.x-y.positionScreen.x)*(G.positionScreen.y-y.positionScreen.y)-(ut.positionScreen.y-y.positionScreen.y)*(G.positionScreen.x-y.positionScreen.x)<0}function Nt(y,G){let ut=P[y],lt=P[G];ut.positionScreen.copy(ut.position).applyMatrix4(I),lt.positionScreen.copy(lt.position).applyMatrix4(I),mt(ut.positionScreen,lt.positionScreen)===!0&&(ut.positionScreen.multiplyScalar(1/ut.positionScreen.w),lt.positionScreen.multiplyScalar(1/lt.positionScreen.w),h=Y(),h.id=tt.id,h.v1.copy(ut),h.v2.copy(lt),h.z=Math.max(ut.positionScreen.z,lt.positionScreen.z),h.renderOrder=tt.renderOrder,h.material=tt.material,tt.material.vertexColors&&(h.vertexColors[0].fromArray(J,y*3),h.vertexColors[1].fromArray(J,G*3)),w.elements.push(h))}function C(y,G,ut,lt){let Tt=P[y],Rt=P[G],pt=P[ut],xt=Tt.positionScreen.w,Lt=Rt.positionScreen.w,F=pt.positionScreen.w,vt=xt*(Tt.positionScreen.z+1),_t=Lt*(Rt.positionScreen.z+1),Ft=F*(pt.positionScreen.z+1),Dt=xt*(1-Tt.positionScreen.z),Ut=Lt*(1-Rt.positionScreen.z),Yt=F*(1-pt.positionScreen.z);if(vt<0&&_t<0&&Ft<0||Dt<0&&Ut<0&&Yt<0)return;if(vt>=0&&_t>=0&&Ft>=0&&Dt>=0&&Ut>=0&&Yt>=0){if(Pt(Tt,Rt,pt)===!1)return;if(lt.side===Te||Ct(Tt,Rt,pt)===!0){a=q(),a.id=tt.id,a.v1.copy(Tt),a.v2.copy(Rt),a.v3.copy(pt),a.z=(Tt.positionScreen.z+Rt.positionScreen.z+pt.positionScreen.z)/3,a.renderOrder=tt.renderOrder,_.subVectors(pt.position,Rt.position),T.subVectors(Tt.position,Rt.position),_.cross(T),a.normalModel.copy(_),a.normalModel.applyMatrix3(O).normalize();for(let At=0;At<3;At++){let Ht=a.vertexNormalsModel[At];Ht.fromArray(k,arguments[At]*3),Ht.applyMatrix3(O).normalize(),a.uvs[At].fromArray(it,arguments[At]*2)}a.vertexNormalsLength=3,a.material=lt,lt.vertexColors&&a.color.fromArray(J,y*3),w.elements.push(a)}return}X.set(Tt.positionScreen.x*xt,Tt.positionScreen.y*xt,Tt.positionScreen.z*xt,xt),Q.set(Rt.positionScreen.x*Lt,Rt.positionScreen.y*Lt,Rt.positionScreen.z*Lt,Lt),j.set(pt.positionScreen.x*F,pt.positionScreen.y*F,pt.positionScreen.z*F,F),Et[0]=X,Et[1]=Q,Et[2]=j;let te=Mt(Et);if(!(te<3)){for(let At=0;At<te;At++){let Ht=p[At],Kt=bt[At];Kt||(Kt=new ti,bt[At]=Kt);let Ot=1/Ht.w;Kt.positionScreen.set(Ht.x*Ot,Ht.y*Ot,Ht.z*Ot,1),Kt.positionWorld.copy(Tt.positionWorld),Kt.visible=!0}for(let At=1;At<te-1;At++){let Ht=bt[0],Kt=bt[At],Ot=bt[At+1];if(lt.side===Te||Ct(Ht,Kt,Ot)===!0){a=q(),a.id=tt.id,a.v1.copy(Ht),a.v2.copy(Kt),a.v3.copy(Ot),a.z=(Ht.positionScreen.z+Kt.positionScreen.z+Ot.positionScreen.z)/3,a.renderOrder=tt.renderOrder,_.subVectors(pt.position,Rt.position),T.subVectors(Tt.position,Rt.position),_.cross(T),a.normalModel.copy(_),a.normalModel.applyMatrix3(O).normalize();for(let re=0;re<3;re++){let Ae=a.vertexNormalsModel[re];Ae.fromArray(k,arguments[re]*3),Ae.applyMatrix3(O).normalize(),a.uvs[re].fromArray(it,arguments[re]*2)}a.vertexNormalsLength=3,a.material=lt,lt.vertexColors&&a.color.fromArray(J,y*3),w.elements.push(a)}}}}return{setObject:at,projectVertex:R,checkTriangleVisibility:Pt,checkBackfaceCulling:Ct,pushVertex:St,pushNormal:It,pushColor:wt,pushUv:ct,pushLine:Nt,pushTriangle:C}}let gt=new yt;function K(k){if(k.visible===!1)return;if(k.isLight)w.lights.push(k);else if(k.isMesh||k.isLine||k.isPoints){if(k.material.visible===!1||k.frustumCulled===!0&&L.intersectsObject(k)===!1)return;Z(k)}else if(k.isSprite){if(k.material.visible===!1||k.frustumCulled===!0&&L.intersectsSprite(k)===!1)return;Z(k)}let J=k.children;for(let it=0,tt=J.length;it<tt;it++)K(J[it])}function Z(k){t=dt(),t.id=k.id,t.object=k,_.setFromMatrixPosition(k.matrixWorld),_.applyMatrix4(E),t.z=_.z,t.renderOrder=k.renderOrder,w.objects.push(t)}this.projectScene=function(k,J,it,tt){c=0,u=0,g=0,w.elements.length=0,k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),D.copy(J.matrixWorldInverse),E.multiplyMatrices(J.projectionMatrix,D),L.setFromProjectionMatrix(E),e=0,w.objects.length=0,w.lights.length=0,K(k),it===!0&&w.objects.sort(ht);let O=w.objects;for(let at=0,R=O.length;at<R;at++){let St=O[at].object,It=St.geometry;if(gt.setObject(St),f=St.matrixWorld,r=0,St.isMesh){let wt=St.material,ct=Array.isArray(wt),Pt=It.attributes,Ct=It.groups;if(Pt.position===void 0)continue;let Nt=Pt.position.array;for(let C=0,y=Nt.length;C<y;C+=3){let G=Nt[C],ut=Nt[C+1],lt=Nt[C+2],Tt=It.morphAttributes.position;if(Tt!==void 0){let Rt=It.morphTargetsRelative,pt=St.morphTargetInfluences;for(let xt=0,Lt=Tt.length;xt<Lt;xt++){let F=pt[xt];if(F===0)continue;let vt=Tt[xt];Rt?(G+=vt.getX(C/3)*F,ut+=vt.getY(C/3)*F,lt+=vt.getZ(C/3)*F):(G+=(vt.getX(C/3)-Nt[C])*F,ut+=(vt.getY(C/3)-Nt[C+1])*F,lt+=(vt.getZ(C/3)-Nt[C+2])*F)}}gt.pushVertex(G,ut,lt)}if(Pt.normal!==void 0){let C=Pt.normal.array;for(let y=0,G=C.length;y<G;y+=3)gt.pushNormal(C[y],C[y+1],C[y+2])}if(Pt.color!==void 0){let C=Pt.color.array;for(let y=0,G=C.length;y<G;y+=3)gt.pushColor(C[y],C[y+1],C[y+2])}if(Pt.uv!==void 0){let C=Pt.uv.array;for(let y=0,G=C.length;y<G;y+=2)gt.pushUv(C[y],C[y+1])}if(It.index!==null){let C=It.index.array;if(Ct.length>0)for(let y=0;y<Ct.length;y++){let G=Ct[y];if(wt=ct===!0?St.material[G.materialIndex]:St.material,wt!==void 0)for(let ut=G.start,lt=G.start+G.count;ut<lt;ut+=3)gt.pushTriangle(C[ut],C[ut+1],C[ut+2],wt)}else for(let y=0,G=C.length;y<G;y+=3)gt.pushTriangle(C[y],C[y+1],C[y+2],wt)}else if(Ct.length>0)for(let C=0;C<Ct.length;C++){let y=Ct[C];if(wt=ct===!0?St.material[y.materialIndex]:St.material,wt!==void 0)for(let G=y.start,ut=y.start+y.count;G<ut;G+=3)gt.pushTriangle(G,G+1,G+2,wt)}else for(let C=0,y=Nt.length/3;C<y;C+=3)gt.pushTriangle(C,C+1,C+2,wt)}else if(St.isLine){I.multiplyMatrices(E,f);let wt=It.attributes;if(wt.position!==void 0){let ct=wt.position.array;for(let Pt=0,Ct=ct.length;Pt<Ct;Pt+=3)gt.pushVertex(ct[Pt],ct[Pt+1],ct[Pt+2]);if(wt.color!==void 0){let Pt=wt.color.array;for(let Ct=0,Nt=Pt.length;Ct<Nt;Ct+=3)gt.pushColor(Pt[Ct],Pt[Ct+1],Pt[Ct+2])}if(It.index!==null){let Pt=It.index.array;for(let Ct=0,Nt=Pt.length;Ct<Nt;Ct+=2)gt.pushLine(Pt[Ct],Pt[Ct+1])}else{let Pt=St.isLineSegments?2:1;for(let Ct=0,Nt=ct.length/3-1;Ct<Nt;Ct+=Pt)gt.pushLine(Ct,Ct+1)}}}else if(St.isPoints){I.multiplyMatrices(E,f);let wt=It.attributes;if(wt.position!==void 0){let ct=wt.position.array;for(let Pt=0,Ct=ct.length;Pt<Ct;Pt+=3)T.set(ct[Pt],ct[Pt+1],ct[Pt+2],1),T.applyMatrix4(I),$(T,St,J)}}else St.isSprite&&(St.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,St.matrixWorld),T.set(f.elements[12],f.elements[13],f.elements[14],1),T.applyMatrix4(E),$(T,St,J))}return tt===!0&&w.elements.sort(ht),w};function $(k,J,it){let tt=1/k.w;k.z*=tt,k.z>=-1&&k.z<=1&&(m=st(),m.id=J.id,m.x=k.x*tt,m.y=k.y*tt,m.z=k.z,m.renderOrder=J.renderOrder,m.object=J,m.rotation=J.rotation,m.scale.x=J.scale.x*Math.abs(m.x-(k.x+it.projectionMatrix.elements[0])/(k.w+it.projectionMatrix.elements[12])),m.scale.y=J.scale.y*Math.abs(m.y-(k.y+it.projectionMatrix.elements[5])/(k.w+it.projectionMatrix.elements[13])),m.material=J.material,w.elements.push(m))}function dt(){if(e===i){let k=new lc;return B.push(k),i++,e++,k}return B[e++]}function N(){if(r===o){let k=new ti;return P.push(k),o++,r++,k}return P[r++]}function q(){if(c===l){let k=new vr;return U.push(k),l++,c++,k}return U[c++]}function Y(){if(u===d){let k=new yr;return H.push(k),d++,u++,k}return H[u++]}function st(){if(g===v){let k=new Mr;return z.push(k),v++,g++,k}return z[g++]}function ht(k,J){return k.renderOrder!==J.renderOrder?k.renderOrder-J.renderOrder:k.z!==J.z?J.z-k.z:k.id!==J.id?k.id-J.id:0}function Mt(k){p[0]=k[0],p[1]=k[1],p[2]=k[2];let J=3,it=0;for(let tt=0;tt<ot.length;tt++){let O=ot[tt];if(it=0,J===0)break;for(let R=0;R<J;R++){let St=p[R],It=p[(R+1)%J],wt=O.sign*St.z+St.w,ct=O.sign*It.z+It.w,Pt=wt>=0,Ct=ct>=0;if(Pt&&Ct)M[it++]=St;else if(Pt&&!Ct){M[it++]=St;let Nt=wt/(wt-ct),C=nt[it];C||(C=new fe,nt[it]=C),C.lerpVectors(St,It,Nt),M[it++]=C}else if(!Pt&&Ct){let Nt=wt/(wt-ct),C=nt[it];C||(C=new fe,nt[it]=C),C.lerpVectors(St,It,Nt),M[it++]=C}}let at=p;p=M,M=at,J=it}return J}function mt(k,J){let it=0,tt=1,O=k.z+k.w,at=J.z+J.w,R=-k.z+k.w,St=-J.z+J.w;return O>=0&&at>=0&&R>=0&&St>=0?!0:O<0&&at<0||R<0&&St<0?!1:(O<0?it=Math.max(it,O/(O-at)):at<0&&(tt=Math.min(tt,O/(O-at))),R<0?it=Math.max(it,R/(R-St)):St<0&&(tt=Math.min(tt,R/(R-St))),tt<it?!1:(k.lerp(J,it),J.lerp(k,1-tt),!0))}}};var Vi=class{constructor(){let t,e,i,s,r,o,a,c,l,h,u,d=0,m=0,g=0,v=null,f=1,p,M,w=this,_=new Nn,T=new Nn,b=new Vt,x=new Vt,S=new Vt,D=new Vt,E=new Vt,I=new Vt,L=new V,B=new V,P=new V,U=new V,H=new jt,z=new se,nt=new se,X=[],Q=[],j=[],bt=new Aa,Et=document.createElementNS("http://www.w3.org/2000/svg","svg");this.domElement=Et,this.autoClear=!0,this.sortObjects=!0,this.sortElements=!0,this.overdraw=.5,this.outputColorSpace=Xe,this.info={render:{vertices:0,faces:0}},this.setQuality=function(k){switch(k){case"high":f=1;break;case"low":f=0;break}},this.setClearColor=function(k){I.set(k)},this.setPixelRatio=function(){},this.setSize=function(k,J){s=k,r=J,o=s/2,a=r/2,Et.setAttribute("viewBox",-o+" "+-a+" "+s+" "+r),Et.setAttribute("width",s),Et.setAttribute("height",r),_.min.set(-o,-a),_.max.set(o,a)},this.getSize=function(){return{width:s,height:r}},this.setPrecision=function(k){v=k};function ot(){for(d=0;Et.childNodes.length>0;)Et.removeChild(Et.childNodes[0])}function yt(k){return v!==null?k.toFixed(v):k}function gt(k,J){let it=k.data.renderOrder!==void 0?k.data.renderOrder:0,tt=J.data.renderOrder!==void 0?J.data.renderOrder:0;if(it!==tt)return it-tt;{let O=k.data.z!==void 0?k.data.z:0;return(J.data.z!==void 0?J.data.z:0)-O}}this.clear=function(){ot(),Et.style.backgroundColor=I.getStyle(w.outputColorSpace)},this.render=function(k,J){if(!(J instanceof Di)){console.error("THREE.SVGRenderer.render: camera is not an instance of Camera.");return}let it=k.background;it&&it.isColor?(ot(),Et.style.backgroundColor=it.getStyle(w.outputColorSpace)):this.autoClear===!0&&this.clear(),w.info.render.vertices=0,w.info.render.faces=0,z.copy(J.matrixWorldInverse),nt.multiplyMatrices(J.projectionMatrix,z),t=bt.projectScene(k,J,this.sortObjects,this.sortElements),e=t.elements,i=t.lights,H.getNormalMatrix(J.matrixWorldInverse),K(i),g=0;for(let tt=0,O=e.length;tt<O;tt++){let at=e[tt],R=at.material;R===void 0||R.opacity===0||mt(g++,"element",at,R)}m=0,k.traverseVisible(function(tt){if(tt.isSVGObject){if(L.setFromMatrixPosition(tt.matrixWorld),L.applyMatrix4(nt),L.z<-1||L.z>1)return;let O=L.x*o,at=-L.y*a,R=Mt(m++);R.node=tt.node,R.x=O,R.y=at,R.z=L.z,R.renderOrder=tt.renderOrder,mt(g++,"svgObject",R,null)}}),j.length=g,this.sortElements&&m>0&&j.sort(gt),p="",M="";for(let tt=0;tt<g;tt++){let O=j[tt];if(O.type==="svgObject"){st();let at=O.data,R=at.node;R.setAttribute("transform","translate("+at.x+","+at.y+")"),Et.appendChild(R)}else{let at=O.data,R=O.material;T.makeEmpty(),at instanceof Mr?(c=at,c.x*=o,c.y*=-a,$(c,at,R)):at instanceof yr?(c=at.v1,l=at.v2,c.positionScreen.x*=o,c.positionScreen.y*=-a,l.positionScreen.x*=o,l.positionScreen.y*=-a,T.setFromPoints([c.positionScreen,l.positionScreen]),_.intersectsBox(T)===!0&&dt(c,l,R)):at instanceof vr&&(c=at.v1,l=at.v2,h=at.v3,c.positionScreen.x*=o,c.positionScreen.y*=-a,l.positionScreen.x*=o,l.positionScreen.y*=-a,h.positionScreen.x*=o,h.positionScreen.y*=-a,this.overdraw>0&&(q(c.positionScreen,l.positionScreen,this.overdraw),q(l.positionScreen,h.positionScreen,this.overdraw),q(h.positionScreen,c.positionScreen,this.overdraw)),T.setFromPoints([c.positionScreen,l.positionScreen,h.positionScreen]),_.intersectsBox(T)===!0&&N(c,l,h,at,R))}}st()};function K(k){S.setRGB(0,0,0),D.setRGB(0,0,0),E.setRGB(0,0,0);for(let J=0,it=k.length;J<it;J++){let tt=k[J],O=tt.color;tt.isAmbientLight?(S.r+=O.r,S.g+=O.g,S.b+=O.b):tt.isDirectionalLight?(D.r+=O.r,D.g+=O.g,D.b+=O.b):tt.isPointLight&&(E.r+=O.r,E.g+=O.g,E.b+=O.b)}}function Z(k,J,it,tt){for(let O=0,at=k.length;O<at;O++){let R=k[O],St=R.color;if(R.isDirectionalLight){let It=L.setFromMatrixPosition(R.matrixWorld).sub(B.setFromMatrixPosition(R.target.matrixWorld)).normalize(),wt=it.dot(It);if(wt<=0)continue;wt*=R.intensity,tt.r+=St.r*wt,tt.g+=St.g*wt,tt.b+=St.b*wt}else if(R.isPointLight){let It=L.setFromMatrixPosition(R.matrixWorld),wt=it.dot(L.subVectors(It,J).normalize());if(wt<=0||(wt*=R.distance==0?1:1-Math.min(J.distanceTo(It)/R.distance,1),wt==0))continue;wt*=R.intensity,tt.r+=St.r*wt,tt.g+=St.g*wt,tt.b+=St.b*wt}}}function $(k,J,it){let tt=J.scale.x*o,O=J.scale.y*a;it.isPointsMaterial&&(tt*=it.size,O*=it.size);let at="M"+yt(k.x-tt*.5)+","+yt(k.y-O*.5)+"h"+yt(tt)+"v"+yt(O)+"h"+yt(-tt)+"z",R="";(it.isSpriteMaterial||it.isPointsMaterial)&&(R="fill:"+it.color.getStyle(w.outputColorSpace)+";fill-opacity:"+it.opacity),Y(R,at)}function dt(k,J,it){let tt="M"+yt(k.positionScreen.x)+","+yt(k.positionScreen.y)+"L"+yt(J.positionScreen.x)+","+yt(J.positionScreen.y);if(it.isLineBasicMaterial){let O="fill:none;stroke:"+it.color.getStyle(w.outputColorSpace)+";stroke-opacity:"+it.opacity+";stroke-width:"+it.linewidth+";stroke-linecap:"+it.linecap;it.isLineDashedMaterial&&(O=O+";stroke-dasharray:"+it.dashSize+","+it.gapSize),Y(O,tt)}}function N(k,J,it,tt,O){w.info.render.vertices+=3,w.info.render.faces++;let at="M"+yt(k.positionScreen.x)+","+yt(k.positionScreen.y)+"L"+yt(J.positionScreen.x)+","+yt(J.positionScreen.y)+"L"+yt(it.positionScreen.x)+","+yt(it.positionScreen.y)+"z",R="";O.isMeshBasicMaterial?(b.copy(O.color),O.vertexColors&&b.multiply(tt.color)):O.isMeshLambertMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial?(x.copy(O.color),O.vertexColors&&x.multiply(tt.color),b.copy(S),P.copy(k.positionWorld).add(J.positionWorld).add(it.positionWorld).divideScalar(3),Z(i,P,tt.normalModel,b),b.multiply(x).add(O.emissive)):O.isMeshNormalMaterial&&(U.copy(tt.normalModel).applyMatrix3(H).normalize(),b.setRGB(U.x,U.y,U.z).multiplyScalar(.5).addScalar(.5)),O.wireframe?R="fill:none;stroke:"+b.getStyle(w.outputColorSpace)+";stroke-opacity:"+O.opacity+";stroke-width:"+O.wireframeLinewidth+";stroke-linecap:"+O.wireframeLinecap+";stroke-linejoin:"+O.wireframeLinejoin:R="fill:"+b.getStyle(w.outputColorSpace)+";fill-opacity:"+O.opacity,Y(R,at)}function q(k,J,it){let tt=J.x-k.x,O=J.y-k.y,at=tt*tt+O*O;if(at===0)return;let R=it/Math.sqrt(at);tt*=R,O*=R,J.x+=tt,J.y+=O,k.x-=tt,k.y-=O}function Y(k,J){M===k?p+=J:(st(),M=k,p=J)}function st(){p&&(u=ht(d++),u.setAttribute("d",p),u.setAttribute("style",M),Et.appendChild(u)),p="",M=""}function ht(k){let J=X[k];return J===void 0&&(J=document.createElementNS("http://www.w3.org/2000/svg","path"),f==0&&J.setAttribute("shape-rendering","crispEdges"),X[k]=J),J}function Mt(k){let J=Q[k];return J===void 0&&(J={node:null,x:0,y:0,z:0,renderOrder:0},Q[k]=J),J}function mt(k,J,it,tt){let O=j[k];return O===void 0?(O={type:J,data:it,material:tt},j[k]=O,O):(O.type=J,O.data=it,O.material=tt,O)}}};var Ea=class extends ge{constructor(t=new ue,e=new V,i=new Qe,s=new V(1,1,1)){super();let r=[],o=[],a=[],c=new V,l=new jt().getNormalMatrix(t.matrixWorld),h=new se;h.makeRotationFromEuler(i),h.setPosition(e);let u=new se;u.copy(h).invert(),d(),this.setAttribute("position",new ie(r,3)),this.setAttribute("uv",new ie(a,2)),o.length>0&&this.setAttribute("normal",new ie(o,3));function d(){let f=[],p=new V,M=new V,w=t.geometry,_=w.attributes.position,T=w.attributes.normal;if(w.index!==null){let b=w.index;for(let x=0;x<b.count;x++)p.fromBufferAttribute(_,b.getX(x)),T?(M.fromBufferAttribute(T,b.getX(x)),m(f,p,M)):m(f,p)}else{if(_===void 0)return;for(let b=0;b<_.count;b++)p.fromBufferAttribute(_,b),T?(M.fromBufferAttribute(T,b),m(f,p,M)):m(f,p)}f=g(f,c.set(1,0,0)),f=g(f,c.set(-1,0,0)),f=g(f,c.set(0,1,0)),f=g(f,c.set(0,-1,0)),f=g(f,c.set(0,0,1)),f=g(f,c.set(0,0,-1));for(let b=0;b<f.length;b++){let x=f[b];a.push(.5+x.position.x/s.x,.5+x.position.y/s.y),x.position.applyMatrix4(h),r.push(x.position.x,x.position.y,x.position.z),x.normal!==null&&o.push(x.normal.x,x.normal.y,x.normal.z)}}function m(f,p,M=null){p.applyMatrix4(t.matrixWorld),p.applyMatrix4(u),M?(M.applyNormalMatrix(l),f.push(new Sr(p.clone(),M.clone()))):f.push(new Sr(p.clone()))}function g(f,p){let M=[],w=.5*Math.abs(s.dot(p));for(let _=0;_<f.length;_+=3){let T=0,b,x,S,D,E=f[_+0].position.dot(p)-w,I=f[_+1].position.dot(p)-w,L=f[_+2].position.dot(p)-w,B=E>0,P=I>0,U=L>0;switch(T=(B?1:0)+(P?1:0)+(U?1:0),T){case 0:{M.push(f[_]),M.push(f[_+1]),M.push(f[_+2]);break}case 1:{if(B&&(b=f[_+1],x=f[_+2],S=v(f[_],b,p,w),D=v(f[_],x,p,w)),P){b=f[_],x=f[_+2],S=v(f[_+1],b,p,w),D=v(f[_+1],x,p,w),M.push(S),M.push(x.clone()),M.push(b.clone()),M.push(x.clone()),M.push(S.clone()),M.push(D);break}U&&(b=f[_],x=f[_+1],S=v(f[_+2],b,p,w),D=v(f[_+2],x,p,w)),M.push(b.clone()),M.push(x.clone()),M.push(S),M.push(D),M.push(S.clone()),M.push(x.clone());break}case 2:{B||(b=f[_].clone(),x=v(b,f[_+1],p,w),S=v(b,f[_+2],p,w),M.push(b),M.push(x),M.push(S)),P||(b=f[_+1].clone(),x=v(b,f[_+2],p,w),S=v(b,f[_],p,w),M.push(b),M.push(x),M.push(S)),U||(b=f[_+2].clone(),x=v(b,f[_],p,w),S=v(b,f[_+1],p,w),M.push(b),M.push(x),M.push(S));break}case 3:break}}return M}function v(f,p,M,w){let _=f.position.dot(M)-w,T=p.position.dot(M)-w,b=_/(_-T),x=new V(f.position.x+b*(p.position.x-f.position.x),f.position.y+b*(p.position.y-f.position.y),f.position.z+b*(p.position.z-f.position.z)),S=null;return f.normal!==null&&p.normal!==null&&(S=new V(f.normal.x+b*(p.normal.x-f.normal.x),f.normal.y+b*(p.normal.y-f.normal.y),f.normal.z+b*(p.normal.z-f.normal.z))),new Sr(x,S)}}},Sr=class{constructor(t,e=null){this.position=t,this.normal=e}clone(){let t=this.position.clone(),e=this.normal!==null?this.normal.clone():null;return new this.constructor(t,e)}};var ei=null;function Yu({render:n,objects:t,cam:e,renderer:i,scene:s,h:r,W:o,H:a,options:c}){let l=c.overlay;if(!l)return;let h=Math.min(devicePixelRatio,2),u=l.getContext("2d");l.width=Math.round(o*h),l.height=Math.round(a*h),u.setTransform(h,0,0,h,0,0);let d=new V,m=(K,Z,$)=>(d.set(K,$*r,Z).project(e),[(d.x+1)*o/2,(1-d.y)*a/2]);n.project=m,n.loadTrial=({frames:K,r:Z})=>{let $=_r(Z,i.isWebGLRenderer),dt=new Ln(new ge().setFromPoints(K.map(Y=>new V(...Y.p))),new fn({color:15023632,transparent:!0,depthTest:!1,opacity:.9})),N=new ue(new $s(1,1.18,48),new Ne({color:1263577,depthTest:!1,transparent:!0}));N.renderOrder=6,s.add(dt,$,N);let q=new $e;n.trialFrame=Y=>{let st=Math.min(Math.floor(Y*120),K.length-1),ht=K[st],Mt=K[st+1]||ht,mt=Math.min(1,(Y-ht.t)/(Mt.t-ht.t||1));$.position.fromArray(ht.p).lerp(d.fromArray(Mt.p),mt),$.quaternion.fromArray(ht.q).slerp(q.fromArray(Mt.q),mt),dt.geometry.setDrawRange(0,st+1),N.position.copy($.position),N.quaternion.copy(e.quaternion),N.scale.setScalar(Math.max(Z*1.18,8*(e.right-e.left)/o)),i.render(s,e)}};let g={hover:"#009dbe",selected:"#164ae0",bad:"#d02236",ok:"#007459",missing:"#ad5100"};function v(K){let Z=new Nn;for(let{obj:$}of t)if(K.has($.userData.id)){$.updateMatrixWorld();let dt=$.geometry.boundingBox;for(let N of[dt.min.x,dt.max.x])for(let q of[dt.min.y,dt.max.y])for(let Y of[dt.min.z,dt.max.z])d.set(N,q,Y).applyMatrix4($.matrixWorld).project(e),Z.expandByPoint(new Jt((d.x+1)*o/2,(1-d.y)*a/2))}return Z.isEmpty()?null:Z}n.bounds=v,n.portrait=(K,Z)=>{let $=t.find(k=>k.obj.userData.id===K)?.obj;if(!$||!i.isWebGLRenderer)return!1;ei||(ei={renderer:new bs({antialias:!0,alpha:!0}),scene:new Ri,cam:new Kn(-1,1,1,-1,.1,200),mesh:new ue(void 0,new pn({side:Te,vertexColors:!0}))},ei.scene.add(ei.mesh,...s.children.filter(k=>k.isLight).map(k=>k.clone())));let{mesh:dt,cam:N}=ei,q=Z.width,Y=Z.height;dt.geometry=$.geometry,dt.geometry.boundingSphere||dt.geometry.computeBoundingSphere(),dt.material.color.copy($.userData.own||$.material.color),dt.quaternion.copy($.quaternion),dt.position.set(0,0,0),dt.updateMatrixWorld();let{center:st,radius:ht}=dt.geometry.boundingSphere,Mt=ht*1.02;d.copy(st).applyQuaternion(dt.quaternion),N.quaternion.copy(e.quaternion),N.position.set(0,0,60).applyQuaternion(N.quaternion).add(d),N.left=-Mt*Math.max(1,q/Y),N.right=-N.left,N.top=Mt*Math.max(1,Y/q),N.bottom=-N.top,N.updateProjectionMatrix(),N.updateMatrixWorld(),ei.renderer.setSize(q,Y,!1),ei.renderer.render(ei.scene,N);let mt=Z.getContext("2d");return mt.clearRect(0,0,q,Y),mt.drawImage(ei.renderer.domElement,0,0),!0},n.colors=()=>t.map(({obj:K})=>K.userData.id+":"+K.material.color.getHexString()).join(" "),n.middle=K=>{let Z=new Me;for(let{obj:$}of t)K.has($.userData.id)&&Z.expandByObject($);return Z.getCenter(new V)},n.focus=(K,Z)=>{let $=v(K);if(!$)return Z;let{x:dt,y:N}=$.getCenter(new Jt),q=$.getSize(new Jt),Y=Math.max(.35,Math.min(20,Z*.65*Math.min(o/q.x,a/q.y))),st=c.pan;return st[0]=(st[0]+(dt-o/2)*2/a)*Y/Z,st[1]=(st[1]-(N-a/2)*2/a)*Y/Z,Y};let f=document.createElement("canvas"),p=f.getContext("2d");f.width=l.width,f.height=l.height;function M(K){let Z=K.geometry.attributes.position,$=new se().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(K.matrixWorld),dt=new Float32Array(Z.count*2);for(let N=0;N<Z.count;N++)d.fromBufferAttribute(Z,N).applyMatrix4($),dt[2*N]=(d.x+1)*o/2,dt[2*N+1]=(1-d.y)*a/2;return dt}n.startWindow=()=>{let K=t.filter(({obj:q})=>q.visible).map(({obj:q})=>{let Y=M(q),st=new Nn;for(let ht=0;ht<Y.length;ht+=2)st.expandByPoint(d.set(Y[ht],Y[ht+1],0));return{id:q.userData.id,xy:Y,box:st,index:q.geometry.index.array}}),Z=new Nn,$=new Me,dt=new En;function N({xy:q,index:Y}){function st(ht,Mt){return ht.set(q[2*Mt],q[2*Mt+1],0)}for(let ht=0;ht<Y.length;ht+=3)if(st(dt.a,Y[ht]),st(dt.b,Y[ht+1]),st(dt.c,Y[ht+2]),$.intersectsTriangle(dt))return!0;return!1}return(q,Y,st)=>{Z.makeEmpty().expandByPoint(q).expandByPoint(Y),$.min.set(Z.min.x,Z.min.y,-1),$.max.set(Z.max.x,Z.max.y,1);let ht=new Set(st);for(let Mt of K)(Z.containsBox(Mt.box)||Y.x<q.x&&Z.intersectsBox(Mt.box)&&N(Mt))&&ht.add(Mt.id);return ht}};let w=()=>[...e.matrixWorld.elements,e.left,e.right,e.top,e.bottom].join(),_=null;function T(K){let Z=w()+"|"+[...K].join();if(_?.key===Z)return _;let $=l.width,dt=l.height,N=_?.pixels||new Uint8Array($*dt*4),q=new Ye($,dt),Y=new Set(t.map(mt=>mt.obj)),st=s.children.filter(mt=>mt.visible&&!mt.isLight&&(!Y.has(mt)||K.has(mt.userData.id))),ht=t.map(({obj:mt})=>mt.material);for(let mt of st)mt.visible=!1;for(let{obj:mt}of t){let k=mt.userData.id;mt.userData.flat||(mt.userData.flat=new Ne({side:Te}),mt.userData.flat.color.setRGB((k&255)/255,(k>>8&255)/255,1,Ci)),mt.material=mt.userData.flat}try{i.setRenderTarget(q),i.clear(),i.render(s,e),i.readRenderTargetPixels(q,0,0,$,dt,N)}finally{i.setRenderTarget(null),q.dispose();for(let[mt,{obj:k}]of t.entries())k.material=ht[mt];for(let mt of st)mt.visible=!0}return _={key:Z,pixels:N,at:(mt,k)=>{let J=((dt-1-k)*$+mt)*4;return N[J+2]>127?N[J]+N[J+1]*256:0}}}function b(K,Z,$){let dt=Math.max(0,Math.floor(Z.min.x*h)),N=Math.max(0,Math.floor(Z.min.y*h)),q=Math.min(f.width,Math.ceil(Z.max.x*h))-dt,Y=Math.min(f.height,Math.ceil(Z.max.y*h))-N;if(q<=0||Y<=0)return!0;let{at:st}=T($),ht=p.createImageData(q,Y),Mt=0;for(let mt=0;mt<Y;mt++)for(let k=0;k<q;k++)st(dt+k,N+mt)===K&&(ht.data[(mt*q+k)*4+3]=255,Mt++);return Mt<12*h*h?!1:(p.setTransform(1,0,0,1,0,0),p.clearRect(0,0,f.width,f.height),p.putImageData(ht,dt,N),p.setTransform(h,0,0,h,0,0),!0)}function x(K,Z){let $=!i.isWebGLRenderer,dt=K.map(N=>({...N,id:N.obj.userData.id,box:v(new Set([N.obj.userData.id]))})).filter(N=>N.box);if(!$)for(let{obj:N,id:q,box:Y,color:st}of dt){let ht=st===g.selected;if(!ht&&b(q,Y,Z))continue;let Mt=ht?"#5c93ff":st;I(N,Mt),L(Y,Mt,1.2,.75)}for(let{obj:N,id:q,box:Y,color:st,width:ht}of dt){if($)I(N,st);else if(!b(q,Y,Z)){E++;continue}L(Y,st,ht)}}let S=document.createElement("canvas"),D=S.getContext("2d");S.width=l.width,S.height=l.height,D.setTransform(h,0,0,h,0,0);let E=0;function I(K,Z){let $=new Path2D,dt=K.geometry.index.array,N=M(K);for(let q=0;q<dt.length;q+=3){let Y=dt[q]*2,st=dt[q+1]*2,ht=dt[q+2]*2,Mt=N[Y],mt=N[Y+1],k=N[st],J=N[st+1],it=N[ht],tt=N[ht+1],O=(k-Mt)*(tt-mt)-(J-mt)*(it-Mt);O&&($.moveTo(Mt,mt),O>0?($.lineTo(k,J),$.lineTo(it,tt)):($.lineTo(it,tt),$.lineTo(k,J)),$.closePath())}p.setTransform(h,0,0,h,0,0),p.clearRect(0,0,o,a),p.fillStyle=Z,p.fill($)}function L(K,Z,$,dt=1){let N=Math.max(0,Math.floor(K.min.x-8)),q=Math.max(0,Math.floor(K.min.y-8)),Y=Math.min(o,Math.ceil(K.max.x+8))-N,st=Math.min(a,Math.ceil(K.max.y+8))-q;if(Y<=0||st<=0)return;let ht=dt<1?D:u;dt<1&&ht.clearRect(N,q,Y,st);let Mt=(mt,k)=>ht.drawImage(f,N*h,q*h,Y*h,st*h,N+mt,q+k,Y,st);for(let mt of[$+1.6,$]){p.globalCompositeOperation="source-in",p.fillStyle=mt===$?Z:"#fff",p.fillRect(N,q,Y,st),p.globalCompositeOperation="source-over";for(let k=0;k<Math.PI*2;k+=.38)Mt(Math.cos(k)*mt,Math.sin(k)*mt)}ht.globalCompositeOperation="destination-out",Mt(0,0),ht.globalCompositeOperation="source-over",dt<1&&(u.globalAlpha=dt,u.drawImage(S,N*h,q*h,Y*h,st*h,N,q,Y,st),u.globalAlpha=1)}function B(K,Z,$,dt=[]){u.beginPath();for(let N of K)u.lineTo(...N);u.strokeStyle=Z,u.lineWidth=$,u.setLineDash(dt),u.stroke(),u.setLineDash([])}function P(K,Z,$,dt,N="#fff"){u.font="bold 13px system-ui",u.textAlign="center",u.textBaseline="middle";let q=u.measureText($).width+16;K=Math.max(q/2+3,Math.min(o-q/2-3,K)),Z=Math.max(15,Math.min(a-15,Z)),u.beginPath(),u.roundRect(K-q/2,Z-12,q,24,9),u.fillStyle=dt,u.fill(),u.lineWidth=2,u.strokeStyle="#fff",u.stroke(),u.fillStyle=N,u.fillText($,K,Z)}function U({groups:K,arrow:Z,invalid:$,snapped:dt}){let N=o/(e.right-e.left),q=Math.min(9,Math.max(3,N*.26));if(Z.length){let st=Z.map(([tt,O,at])=>m(tt,O,at+1.6)),[ht,Mt]=st.at(-1),[mt,k]=st.at(-3),J=Math.atan2(Mt-k,ht-mt),it=[-1,1].map(tt=>[ht-9*Math.cos(J+tt*.6),Mt-9*Math.sin(J+tt*.6)]);for(let[tt,O]of[["#fff",6],[$?g.bad:"#1143a2",3]])B(st,tt,O),B([it[0],[ht,Mt],it[1]],tt,O)}let Y=[];for(let st of K){let ht=$?g.bad:st.supported?g.ok:g.missing,Mt=st.points.map(it=>m(it.x,it.z,st.y));for(let[it,tt]of st.points.entries()){let O=Mt[it],at=$?g.bad:tt.ok?g.ok:g.missing;if(st.y&&!tt.ok&&B([O,m(tt.x,tt.z,0)],at,1.6,[4,4]),u.beginPath(),u.ellipse(...O,q,Math.max(2.8,q*Math.abs(e.matrixWorld.elements[9])),0,0,Math.PI*2),u.fillStyle=$?"#ffced1":tt.ok?"#9effd8":"#ffd28a",u.fill(),u.strokeStyle="#fff",u.lineWidth=4,u.stroke(),u.strokeStyle=at,u.lineWidth=1.8,u.stroke(),$)for(let R of[-1,1])B([[O[0]-4,O[1]+R*4],[O[0]+4,O[1]-R*4]],at,1.7)}let mt=Mt.reduce((it,tt)=>it[1]<tt[1]?it:tt),k=Y.length?1:-1,J=[mt[0]+k*32,mt[1]-32];Y.length&&Math.abs(Y[0][0]-J[0])<65&&Math.abs(Y[0][1]-J[1])<28&&(J[1]=mt[1]+34),B([mt,J],ht,1.4),Y.push([...J,($?"\xD7":st.supported?"\u2713":"!")+" "+st.y,ht])}for(let st of Y)P(...st);l.dataset.guide=$?"blocked":K.every(st=>st.supported)?"ok":"missing",l.dataset.snapped=dt}let H=l.owner={},z=2,nt=null,X="",Q=0;function j(){let K=Math.floor(o/z),Z=Math.floor(a/z),$=new Map;if(!i.isWebGLRenderer){for(let{obj:q}of t)if(q.visible){let Y=v(new Set([q.userData.id])).getCenter(new Jt);$.set(q.userData.id,{x:Y.x,y:Y.y,size:400})}return $}let dt=T(new Set),N=q=>dt.at(Math.floor((q%K+.5)*z*h),Math.floor((Math.floor(q/K)+.5)*z*h));for(let q=0;q<K*Z;q++){let Y=N(q);if(!Y)continue;$.has(Y)||$.set(Y,{x:0,y:0,size:0,near:1/0});let st=$.get(Y);st.x+=q%K,st.y+=Math.floor(q/K),st.size++}for(let q of $.values())q.mx=q.x/q.size,q.my=q.y/q.size;for(let q=0;q<K*Z;q++){let Y=$.get(N(q));if(!Y)continue;let st=q%K,ht=Math.floor(q/K),Mt=(st-Y.mx)**2+(ht-Y.my)**2;Mt<Y.near&&Object.assign(Y,{near:Mt,x:(st+.5)*z,y:(ht+.5)*z})}for(let q of $.values())q.size*=z*z;return $}function bt(K,{all:Z,kinds:$,kindOf:dt,colors:N}){let q=w();if(X!==q){clearTimeout(Q),l.dataset.numbers="",Q=setTimeout(()=>{l.owner!==H||!c.numbers?.()||(nt=j(),X=w(),n.feedback({...gt,force:!0}))},120);return}u.font="700 11px Arial",u.textAlign="center",u.textBaseline="middle";let Y=[],st=Mt=>K.has(Mt)?1:0,ht=[...nt].filter(([Mt])=>Z||$.has(dt(Mt)));for(let[Mt,mt]of ht.sort((k,J)=>st(J[0])-st(k[0])||J[1].size-k[1].size)){let k=u.measureText(Mt).width+6;if(!st(Mt)&&mt.size<70||Y.some(tt=>Math.abs(tt.x-mt.x)<(tt.w+k)/2&&Math.abs(tt.y-mt.y)<14))continue;Y.push({x:mt.x,y:mt.y,w:k}),u.beginPath(),u.roundRect(mt.x-k/2,mt.y-7,k,14,4);let J=N[dt(Mt)],it="LDAG".includes(dt(Mt));u.fillStyle=J,u.fill(),u.lineWidth=K.has(Mt)?2:1,u.strokeStyle=K.has(Mt)?g.selected:"#fff",u.stroke(),u.fillStyle=it?"#12313c":"#fff",u.fillText(Mt,mt.x,mt.y+.5)}l.dataset.numbers=Y.length}function Et({list:K,colors:Z,kindOf:$,named:dt}){let N=new Map,q=(ht,Mt)=>T(new Set).at(Math.floor(ht*h),Math.floor(Mt*h));for(let ht of K){if(i.isWebGLRenderer&&q(...m(ht.x,ht.z,ht.y))!==(ht.up?ht.below:ht.above))continue;let Mt=[ht.up,dt&&ht.other,ht.y].join();(N.get(Mt)||N.set(Mt,{...ht,cells:[]}).get(Mt)).cells.push(ht)}let Y=[...N.values()];for(let ht of Y.sort((Mt,mt)=>Mt.up-mt.up||Mt.y-mt.y)){let Mt=new Set(ht.cells.map(it=>it.x+","+it.z)),mt=new Path2D,k=new Path2D;ht.color=dt?Z[$(ht.other)]:"#ff4f9a";for(let{x:it,z:tt}of ht.cells){let O=(R,St)=>m(it+R/2,tt+St/2,ht.y),at=[[-1,-1],[1,-1],[1,1],[-1,1]].map(R=>O(...R));at.forEach((R,St)=>St?mt.lineTo(...R):mt.moveTo(...R)),mt.closePath();for(let[R,[St,It]]of[[0,-1],[1,0],[0,1],[-1,0]].entries())Mt.has(it+St+","+(tt+It))||(k.moveTo(...at[R]),k.lineTo(...at[(R+1)%4]))}let J=it=>ht.cells.reduce((tt,O)=>tt+O[it],0)/ht.cells.length;ht.at=m(J("x"),J("z"),ht.y),u.globalAlpha=ht.up?.72:.3,u.fillStyle=ht.color,u.fill(mt),u.globalAlpha=1,u.setLineDash(ht.up?[]:[5,4]);for(let[it,tt]of[["#fff",4.5],[ht.color,2]])u.strokeStyle=it,u.lineWidth=tt,u.stroke(k);u.setLineDash([]),u.globalAlpha=1}let st=[];if(dt)for(let ht of Y){let[Mt,mt]=ht.at,k=([it,tt])=>it>24&&it<o-24&&tt>14&&tt<a-14&&!st.some(O=>Math.abs(O[0]-it)<48&&Math.abs(O[1]-tt)<26),J=(ht.up?[[Mt,mt]]:[40,66,92].flatMap(it=>[0,-44,44].map(tt=>[Mt+tt,mt+it]))).find(k);J&&(st.push(J),ht.up||B([[Mt,mt],J],ht.color,1.6),P(...J,(ht.up?"\u2191":"\u2193")+ht.other,ht.color,"LDAG".includes($(ht.other))?"#12313c":"#fff"))}l.dataset.joints=K.length,l.dataset.partners=st.length}let ot=new Vt("#c3cbc8"),yt="",gt=null;n.feedback=({selected:K,hover:Z=0,erase:$=!1,fade:dt=[],preview:N=null,transform:q=null,windowing:Y=!1,force:st=!1})=>{let ht=JSON.stringify([[...K],Z,$,dt,N?.part,N?.invalid,N?.snapped,q?.center,q?.turns,q?.invalid,Y]);if(!st&&ht===yt)return;yt=ht,gt={selected:K,hover:Z,erase:$,fade:dt,preview:N,transform:q,windowing:Y},u.clearRect(0,0,o,a),u.lineJoin=u.lineCap="round",l.dataset.hover=Z,l.dataset.guide="",l.dataset.snapped="false",l.dataset.blocked=!!q?.invalid,l.dataset.faded=dt.length;let Mt=!1,mt=!Y&&t.every(({obj:O})=>!O.visible||K.has(O.userData.id))&&c.pivot?.();for(let{obj:O}of t){let at=O.userData.id,R=K.has(at),St=!K.size||mt?"":R?"lit":"gray";if((O.userData.look||"")!==St){let wt=O.userData.own??=O.material.color.clone();O.material.color.copy(wt),St==="gray"&&O.material.color.lerp(ot,.78),O.userData.look=St,Mt=!0}let It=dt.includes(at);O.material.transparent!==It&&(Mt=!0,O.material.transparent=It,O.material.opacity=It?.16:1,O.material.depthWrite=!It)}Mt&&i.render(s,e);let k=new Set(dt.filter(O=>!K.has(O)&&O!==Z));E=0,x(t.flatMap(({obj:O})=>{let at=O.userData.id;return!Y&&K.has(at)&&c.framed?.()?[{obj:O,color:g.selected,width:3.4}]:at===Z&&($||!K.has(at))?[{obj:O,color:$?g.bad:g.hover,width:2.4}]:[]}),k),l.dataset.buried=E;let J=c.numbers?.();J&&!Y&&!q?bt(K,J):l.dataset.numbers="";let it=c.joints?.();l.dataset.joints="",it&&!Y&&!q&&Et(it);let tt=v(K);if(tt&&!it&&P(tt.max.x+14,tt.min.y-12,"\u2713 "+K.size,g.selected),$&&Z){let O=v(new Set([Z]));O&&P(O.max.x+12,O.min.y-8,"\xD7",g.bad)}if(N&&U(N),q){let{center:O,invalid:at,group:R}=q,[St,It]=m(O.x,O.z,O.y),wt=at?g.bad:g.selected;if(l.dataset.guide=at?"blocked":dt.length?"move":"paste",O.y){let ct=m(O.x,O.z,0);B([[St,It],ct],"#fff",4),B([[St,It],ct],wt,2,[4,3]),B([[ct[0]-5,ct[1]],[ct[0]+5,ct[1]]],wt,2)}for(let[ct,Pt]of[["#fff",5],[wt,2]])B([[St-10,It],[St+10,It]],ct,Pt),B([[St,It-10],[St,It+10]],ct,Pt);P(St+54,It+23,(at?"\xD7 ":"\u2713 ")+R.length+"   \u2195 "+O.y+"   "+q.turns*90+"\xB0",wt)}}}var Zu={K:2193792,L:11651907,F:6467186,A:3561905,B:2582461,C:15095868,D:16167215,E:12748615,G:1413997,H:15238693,I:3499694,J:5483978};function Ax(n,t){let e=n.geometry,i=e.userData.studs.filter(h=>t.some(u=>u.x===n.position.x+h.x&&u.z===n.position.z+h.z)),s=e.clone();s.userData={shared:!1},n.geometry=s;let r=s.attributes.color,o=n.material.color.clone();n.material.color.set(16777215);let a=e.attributes.color;for(let h=0;h<r.count;h++){let u=a.getX(h);r.setXYZ(h,o.r*u,o.g*u,o.b*u)}let c=new Vt(16755991),l=new Vt(15754258);return h=>{for(let u of i)for(let d=u.start;d<u.end;d++){let m=h?d<u.cap?l:c:o,g=a.getX(d);r.setXYZ(d,m.r*g,m.g*g,m.b*g)}r.needsUpdate=!0}}function Ex(n,t,e){let i=n.geometry,s=new ge,r=[];for(let[w,_]of i.userData.sockets)for(let T=w;T<_;T++)r.push(i.index.getX(T));s.setIndex(r),s.setAttribute("position",i.attributes.position),s.setAttribute("normal",i.attributes.normal);let o=new pn({side:Te,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),a=new Vt(16761938),c=new Vt(12338949),l=new Vt(9516806),h=i.userData.bores||[],u=new Vt(16751392),d=new Vt(15165449),m=new Vt,g=new ue(s,o),v=n.matrix.clone().invert(),f=new V(.9,2*e+.02,.9),p=new Qe,M=new Ve;for(let w of t){let _=w.clone().applyMatrix4(v);_.y+=e;let T=new Ea(g,_,p,f),{position:b,normal:x}=T.attributes,S=new un(new Float32Array(b.count*3),3);for(let E=0;E<b.count;E++){let I=Xl.clamp((b.getY(E)-_.y+e)/e,0,1),L=Math.abs(x.getY(E));h.some(({x:P,z:U,r:H})=>Math.hypot(b.getX(E)-P,b.getZ(E)-U)<=H+1e-5)?m.copy(l):m.lerpColors(u,d,I),m.lerp(I<.1?a:c,L),S.setXYZ(E,m.r,m.g,m.b)}T.setAttribute("color",S);let D=new ue(T,o);D.raycast=()=>{},M.add(D)}return n.add(M),M.visible=!1,w=>{M.visible=w}}function Cx(n,t){let e=new Ve,i=[],s=[],r=19,o=28;for(let c=0;c<=r;c++)(c%5&&c!==r?i:s).push(c,0,0,c,0,o);for(let c=0;c<=o;c++)(c%5&&c!==o?i:s).push(0,0,c,r,0,c);for(let c of[i,s]){let l=new ge;l.setAttribute("position",new ie(c,3));let h=new fn({color:6984862,transparent:!0,depthWrite:!1,opacity:c===s?.44:.24});e.add(new ps(l,h))}let a=[];for(let c of n)for(let{pos:[l,h,u]}of t[c-1].holes){if(h!==0)continue;let d=l-.47,m=l+.47,g=u-.47,v=u+.47;a.push(d,0,g,d,0,v,m,0,v,d,0,g,m,0,v,m,0,g)}if(a.length){let c=new ge;c.setAttribute("position",new ie(a,3)),e.add(new ue(c,new Ne({color:16744479})))}return e.position.y=-.015,e}function Ju({scene:n,cam:t,renderer:e,el:i,shapes:s,W:r,H:o},a){let{plan:c,dim:l,frame:h,sequence:u,progress:d,sample:m}=a,g=l.thin/l.pitch,v=h.final,f=a.page,p=f||u[d-1]||{ids:[]},M=new Set(v&&d?p.ids:h.ids),w=f?[...f.context,...f.ids]:v?u.slice(0,d||u.length).flatMap(O=>O.ids):h.ids,_=!f&&v&&d>u.length,T=new Set(w),b=f?.down?-1:1,x=[],S=new Me,D=Ta(c),E=[],I=new Map,L=new Map;if(v&&d&&!_&&f?.type!=="where"&&f?.type!=="done")for(let O of f?.down?f.context:M)for(let{pos:[at,R,St],below:It}of D[O-1].mates){let wt=It+1;if(!T.has(wt)||M.has(wt)===M.has(O))continue;let ct=new V(at,R*g,St);E.push(ct),I.has(wt)||I.set(wt,[]),I.get(wt).push(ct),L.has(O)||L.set(O,[]),L.get(O).push(ct)}let B=[],P=new gi(16775405,1.6);P.position.set(-5,-9,2),n.add(P);let U=w.map(O=>c[O-1]).find(O=>O.k==="F");function H(O){if(v||m)return 0;let at=O.y-U.y;if(!at)return 0;let R=!"KL".includes(O.k);return Math.sign(at)*(2.2+Math.abs(at)*.31+(R?2.1:0))}function z(O){let at=["guide",O.k,O.w,O.d,g].join("/");if(!s.has(at)){let R=Gi(O,g);R.userData.shared=!0,R.computeBoundingBox(),s.set(at,R)}return s.get(at)}for(let O of w){let at=c[O-1],R=v&&!_&&!M.has(O),St=R?11716300:Zu[at.k],It=new pn({color:St,side:Te,vertexColors:!0}),wt=As(new ue(z(at),It),at,g);!R&&!m&&(at.k==="K"&&Math.floor(at.y/2)%2&&It.color.multiplyScalar(.7),"ABCD".includes(at.k)&&O%2&&It.color.multiplyScalar(.78),at.k==="L"&&at.y%2&&It.color.multiplyScalar(.82)),wt.updateMatrix();let ct=wt.geometry.boundingBox.clone().applyMatrix4(wt.matrix);M.has(O)&&S.union(ct),I.has(O)&&B.push(Ax(wt,I.get(O))),L.has(O)&&B.push(Ex(wt,L.get(O),g)),wt.userData.id=O,x.push({obj:wt,box:ct,y:wt.position.y,shift:H(at),previous:R,brick:!!at.w}),n.add(wt)}let nt=0,X=null,Q=null,j=a.ground,bt=null;if(j){bt=new ue(new Li(j.w,j.d),new Ne({color:15331302})),bt.rotation.x=-Math.PI/2,bt.position.set(j.w/2,-.03,j.d/2),n.add(bt);let O=[];for(let R=0;R<=j.w;R++)O.push(R,-.02,0,R,-.02,j.d);for(let R=0;R<=j.d;R++)O.push(0,-.02,R,j.w,-.02,R);let at=new ge;at.setAttribute("position",new ie(O,3)),n.add(new ps(at,new fn({color:12832708})))}let Et=new Ne({color:14835740}),ot=new Dn(.13,12,8),yt=new ui(.045,.045,.2,8),gt=document.createElement("div");gt.className="assemblyOverlay",i.append(gt),i.dataset.parts=w.length,i.dataset.mounts=E.length;let K=new V,Z=new V,$,dt,N,q;function Y(O){$.union(O);for(let at of[O.min.x,O.max.x])for(let R of[O.min.y,O.max.y])for(let St of[O.min.z,O.max.z])N.push(new V(at,R,St))}function st(O){let at=v&&!_&&E.length?2.35*O*b:0;$=new Me,N=[];let R=a.focus&&v&&!_?S.clone().expandByScalar(2.45):null;for(let{obj:St,box:It,y:wt,shift:ct,previous:Pt,brick:Ct}of x){let Nt=Pt?0:at+ct*O;St.position.y=wt+Nt,!v&&!m&&St.scale.setScalar(1-O*(Ct?.021:.033)),St.visible=!R||!Pt||It.intersectsBox(R),St.visible&&(!R||!Pt)&&Y(It.clone().translate(Z.set(0,Nt,0)))}if(R&&Y(R),j&&Y(new Me(new V(0,0,0),new V(j.w,j.h||.01,j.d))),!!nt!=!!at)for(let St of B)St(!!at);if(nt=at,X&&(n.remove(X),X=null),i.dataset.guides=at?E.length:0,at&&E.length){X=new Ve;let St=.2,It=.14,wt=Math.abs(at),ct=Math.sign(at);for(let Pt of E){let Ct=new ue(ot,Et);Ct.position.copy(Pt),X.add(Ct);for(let Nt=.12;Nt<wt;Nt+=St+It){let C=new ue(yt,Et),y=Math.min(St,wt-Nt);C.scale.y=y/St,C.position.set(Pt.x,Pt.y+ct*(Nt+y/2),Pt.z),X.add(C)}}n.add(X)}dt=$.getCenter(new V)}let ht=(O,at,R)=>{let St=a.spread;q!==St&&(st(St),q=St),a.floorGrid&&!Q&&(Q=Cx(f?.type==="done"?[]:M,D),n.add(Q)),Q&&(Q.visible=a.floorGrid&&at>0);let It=j?Math.max(85,$.getSize(K).length()+5):85,wt=a.pivot?.();j&&(t.far=It*2),t.position.set(Math.sin(O)*Math.cos(at),Math.sin(at),Math.cos(O)*Math.cos(at)).multiplyScalar(It).add(wt||dt),t.lookAt(wt||dt),t.updateMatrixWorld();let ct=r/o,Pt=1/0,Ct=-1/0,Nt=1/0,C=-1/0;for(let Tt of N)K.copy(Tt).applyMatrix4(t.matrixWorldInverse),Pt=Math.min(Pt,K.x),Ct=Math.max(Ct,K.x),Nt=Math.min(Nt,K.y),C=Math.max(C,K.y);wt&&(Ct=C=$.getSize(K).length()/2,Pt=Nt=-Ct);let y=Math.max((Ct-Pt)/ct,C-Nt)*(m?1.04:1.085)/(2*R),G=a.pan||[0,0],ut=(Pt+Ct)/2+G[0]*y,lt=(Nt+C)/2+G[1]*y;t.left=ut-y*ct,t.right=ut+y*ct,t.top=lt+y,t.bottom=lt-y,t.updateProjectionMatrix(),e.render(n,t)},Mt=new Map;for(let O of w){let at=c[O-1];"KL".includes(at.k)&&Mt.set([at.x,at.z,at.w,at.d,at.y].join("/"),O)}let mt=new Ni,k=[],J=null,it=(O,at,R)=>{J=[O,at,R],ht(O,at,R)};it.pick=(O,at)=>{for(let wt of k.splice(0))wt.emissive.setHex(0);mt.setFromCamera(new Jt(O/r*2-1,1-at/o*2),t);let R=mt.intersectObjects(x.filter(wt=>wt.obj.visible).map(wt=>wt.obj))[0],St=R&&c[R.object.userData.id-1],It=null;if(St&&"KL".includes(St.k)){let wt=(Pt,Ct)=>[Pt.x,Pt.z,Pt.w,Pt.d,Ct].join("/"),ct=[R.object.userData.id];for(let Pt of[-St.h,St.h])for(let Ct=St.y+Pt;;Ct+=Pt){let Nt=Mt.get(wt(St,Ct));if(!Nt||c[Nt-1].k!==St.k)break;ct.push(Nt)}for(let Pt of x)ct.includes(Pt.obj.userData.id)&&(Pt.obj.material.emissive.setHex(9058816),k.push(Pt.obj.material));It={k:St.k,n:ct.length}}return J&&ht(...J),It},it.atHeight=(O,at,R)=>{if(mt.setFromCamera(new Jt(O/r*2-1,1-at/o*2),t),Math.abs(mt.ray.direction.y)<.001)return null;let St=mt.ray.intersectPlane(new Ke(new V(0,1,0),-R*g),K);return St&&{x:St.x,z:St.z,id:0}},j&&Yu({render:it,objects:x,plan:c,cam:t,renderer:e,scene:n,h:g,W:r,H:o,options:a});let tt=[];return it.ghost=(O,at=!1)=>{let R=Array.isArray(O),St=R?O:O?[O]:[];if(!(!St.length&&!tt[0]?.visible)){for(let[It,wt]of St.entries()){if(!tt[It]){let Pt=new ue(z(wt),new pn({side:Te,transparent:!0,depthWrite:!1,vertexColors:!0}));tt.push(Pt),n.add(Pt)}let ct=tt[It];ct.geometry=z(wt),ct.material.opacity=R?.48:.38,ct.material.depthTest=!R,ct.material.color.setHex(at?15538213:R?1085413:Zu[wt.k]),ct.visible=!0,As(ct,wt,g)}for(let It=St.length;It<tt.length;It++)tt[It].visible=!1;e.render(n,t)}},it.hit=(O,at)=>{mt.setFromCamera(new Jt(O/r*2-1,1-at/o*2),t);let R=mt.intersectObjects([...x.filter(ct=>ct.obj.visible).map(ct=>ct.obj),...bt?[bt]:[]]),St=R[0];if(!St){if(!bt||Math.abs(mt.ray.direction.y)<.001)return null;let ct=mt.ray.intersectPlane(new Ke(new V(0,1,0),.03),K);return ct?{x:ct.x,z:ct.z,id:0,outside:!0}:null}let It=St.point.clone().addScaledVector(mt.ray.direction,.03),wt=[...new Set(R.filter(ct=>ct.object!==bt).map(ct=>ct.object.userData.id))];return{x:It.x,z:It.z,id:St.object.userData.id||0,stack:wt}},it}var ln=Uint8Array,Es=Uint16Array,Rx=Int32Array,Ku=new ln([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),$u=new ln([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Ix=new ln([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ju=function(n,t){for(var e=new Es(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var s=new Rx(e[30]),i=1;i<30;++i)for(var r=e[i];r<e[i+1];++r)s[r]=r-e[i]<<5|i;return{b:e,r:s}},Qu=ju(Ku,2),tf=Qu.b,Px=Qu.r;tf[28]=258,Px[258]=28;var ef=ju($u,0),Lx=ef.b,pS=ef.r,fc=new Es(32768);for(pe=0;pe<32768;++pe)ni=(pe&43690)>>1|(pe&21845)<<1,ni=(ni&52428)>>2|(ni&13107)<<2,ni=(ni&61680)>>4|(ni&3855)<<4,fc[pe]=((ni&65280)>>8|(ni&255)<<8)>>1;var ni,pe,br=(function(n,t,e){for(var i=n.length,s=0,r=new Es(t);s<i;++s)n[s]&&++r[n[s]-1];var o=new Es(t);for(s=1;s<t;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(e){a=new Es(1<<t);var c=15-t;for(s=0;s<i;++s)if(n[s])for(var l=s<<4|n[s],h=t-n[s],u=o[n[s]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)a[fc[u]>>c]=l}else for(a=new Es(i),s=0;s<i;++s)n[s]&&(a[s]=fc[o[n[s]-1]++]>>15-n[s]);return a}),wr=new ln(288);for(pe=0;pe<144;++pe)wr[pe]=8;var pe;for(pe=144;pe<256;++pe)wr[pe]=9;var pe;for(pe=256;pe<280;++pe)wr[pe]=7;var pe;for(pe=280;pe<288;++pe)wr[pe]=8;var pe,nf=new ln(32);for(pe=0;pe<32;++pe)nf[pe]=5;var pe;var Dx=br(wr,9,1);var Nx=br(nf,5,1),cc=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},wn=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},hc=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},Ux=function(n){return(n+7)/8|0},pc=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new ln(n.subarray(t,e))};var Fx=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],mn=function(n,t,e){var i=new Error(t||Fx[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,mn),!e)throw i;return i},Ox=function(n,t,e,i){var s=n.length,r=i?i.length:0;if(!s||t.f&&!t.l)return e||new ln(0);var o=!e,a=o||t.i!=2,c=t.i;o&&(e=new ln(s*3));var l=function(N){var q=e.length;if(N>q){var Y=new ln(Math.max(q*2,N));Y.set(e),e=Y}},h=t.f||0,u=t.p||0,d=t.b||0,m=t.l,g=t.d,v=t.m,f=t.n,p=s*8;do{if(!m){h=wn(n,u,1);var M=wn(n,u+1,3);if(u+=3,M)if(M==1)m=Dx,g=Nx,v=9,f=5;else if(M==2){var b=wn(n,u,31)+257,x=wn(n,u+10,15)+4,S=b+wn(n,u+5,31)+1;u+=14;for(var D=new ln(S),E=new ln(19),I=0;I<x;++I)E[Ix[I]]=wn(n,u+I*3,7);u+=x*3;for(var L=cc(E),B=(1<<L)-1,P=br(E,L,1),I=0;I<S;){var U=P[wn(n,u,B)];u+=U&15;var w=U>>4;if(w<16)D[I++]=w;else{var H=0,z=0;for(w==16?(z=3+wn(n,u,3),u+=2,H=D[I-1]):w==17?(z=3+wn(n,u,7),u+=3):w==18&&(z=11+wn(n,u,127),u+=7);z--;)D[I++]=H}}var nt=D.subarray(0,b),X=D.subarray(b);v=cc(nt),f=cc(X),m=br(nt,v,1),g=br(X,f,1)}else mn(1);else{var w=Ux(u)+4,_=n[w-4]|n[w-3]<<8,T=w+_;if(T>s){c&&mn(0);break}a&&l(d+_),e.set(n.subarray(w,T),d),t.b=d+=_,t.p=u=T*8,t.f=h;continue}if(u>p){c&&mn(0);break}}a&&l(d+131072);for(var Q=(1<<v)-1,j=(1<<f)-1,bt=u;;bt=u){var H=m[hc(n,u)&Q],Et=H>>4;if(u+=H&15,u>p){c&&mn(0);break}if(H||mn(2),Et<256)e[d++]=Et;else if(Et==256){bt=u,m=null;break}else{var ot=Et-254;if(Et>264){var I=Et-257,yt=Ku[I];ot=wn(n,u,(1<<yt)-1)+tf[I],u+=yt}var gt=g[hc(n,u)&j],K=gt>>4;gt||mn(3),u+=gt&15;var X=Lx[K];if(K>3){var yt=$u[K];X+=hc(n,u)&(1<<yt)-1,u+=yt}if(u>p){c&&mn(0);break}a&&l(d+131072);var Z=d+ot;if(d<X){var $=r-X,dt=Math.min(X,Z);for($+d<0&&mn(3);d<dt;++d)e[d]=i[$+d]}for(;d<Z;++d)e[d]=e[d-X]}}t.l=m,t.p=bt,t.b=d,t.f=h,m&&(h=1,t.m=v,t.d=g,t.n=f)}while(!h);return d!=e.length&&o?pc(e,0,d):e.subarray(0,d)};var Bx=new ln(0);var Bn=function(n,t){return n[t]|n[t+1]<<8},Tn=function(n,t){return(n[t]|n[t+1]<<8|n[t+2]<<16|n[t+3]<<24)>>>0},uc=function(n,t){return Tn(n,t)+Tn(n,t+4)*4294967296};function zx(n,t){return Ox(n,{i:2},t&&t.out,t&&t.dictionary)}var dc=typeof TextDecoder<"u"&&new TextDecoder,kx=0;try{dc.decode(Bx,{stream:!0}),kx=1}catch{}var Gx=function(n){for(var t="",e=0;;){var i=n[e++],s=(i>127)+(i>223)+(i>239);if(e+s>n.length)return{s:t,r:pc(n,e-1)};s?s==3?(i=((i&15)<<18|(n[e++]&63)<<12|(n[e++]&63)<<6|n[e++]&63)-65536,t+=String.fromCharCode(55296|i>>10,56320|i&1023)):s&1?t+=String.fromCharCode((i&31)<<6|n[e++]&63):t+=String.fromCharCode((i&15)<<12|(n[e++]&63)<<6|n[e++]&63):t+=String.fromCharCode(i)}};function Vx(n,t){if(t){for(var e="",i=0;i<n.length;i+=16384)e+=String.fromCharCode.apply(null,n.subarray(i,i+16384));return e}else{if(dc)return dc.decode(n);var s=Gx(n),r=s.s,e=s.r;return e.length&&mn(8),r}}var Hx=function(n,t){return t+30+Bn(n,t+26)+Bn(n,t+28)},Wx=function(n,t,e){var i=Bn(n,t+28),s=Vx(n.subarray(t+46,t+46+i),!(Bn(n,t+8)&2048)),r=t+46+i,o=Tn(n,t+20),a=e&&o==4294967295?Xx(n,r):[o,Tn(n,t+24),Tn(n,t+42)],c=a[0],l=a[1],h=a[2];return[Bn(n,t+10),c,l,s,r+Bn(n,t+30)+Bn(n,t+32),h]},Xx=function(n,t){for(;Bn(n,t)!=1;t+=4+Bn(n,t+2));return[uc(n,t+12),uc(n,t+4),uc(n,t+20)]};function sf(n,t){for(var e={},i=n.length-22;Tn(n,i)!=101010256;--i)(!i||n.length-i>65558)&&mn(13);var s=Bn(n,i+8);if(!s)return{};var r=Tn(n,i+16),o=r==4294967295||s==65535;if(o){var a=Tn(n,i-12);o=Tn(n,a)==101075792,o&&(s=Tn(n,a+32),r=Tn(n,a+48))}for(var c=t&&t.filter,l=0;l<s;++l){var h=Wx(n,r,o),u=h[0],d=h[1],m=h[2],g=h[3],v=h[4],f=h[5],p=Hx(n,f);r=v,(!c||c({name:g,size:d,originalSize:m,compression:u}))&&(u?u==8?e[g]=zx(n.subarray(p,p+d),{out:new ln(m)}):mn(14,"unknown compression type "+u):e[g]=pc(n,p,p+d))}return e}var Ac={};Tf(Ac,{DIR:()=>Oe,KINDS:()=>Wi,KIND_COLORS:()=>$x,TOKENS:()=>gc,addPillars:()=>r_,build:()=>Sc,cells:()=>nn,check:()=>Xi,count:()=>Da,dishCells:()=>La,dishFeet:()=>Pa,dishInlet:()=>Hi,drop:()=>jx,editParts:()=>s_,extendTrack:()=>c_,fitsTable:()=>_c,isFinish:()=>o_,layTrack:()=>Mc,links:()=>Zx,make:()=>Jx,materialsFor:()=>t_,moveGuide:()=>i_,numberText:()=>u_,partNumbers:()=>h_,pasteGuide:()=>df,pasteParts:()=>mf,place:()=>Ia,placementGuide:()=>Qx,planOf:()=>hf,portKey:()=>Cs,railEnds:()=>Je,readCourse:()=>f_,remaining:()=>e_,routeOf:()=>a_,shortage:()=>wc,tableFor:()=>n_,trackCells:()=>cf,trialStart:()=>_f});var Oe={S:[0,1],E:[1,0],N:[0,-1],W:[-1,0]},en=(n,t)=>Object.keys(Oe).find(e=>Oe[e][0]===n&&Oe[e][1]===t),Tr=([n,t])=>[t,-n],mc=([n,t])=>[-t,n],Ca=([n,t])=>[-n,-t],Ar={W:0,E:2,S:1,N:3,WS:0,WN:3,EN:2,ES:1,WE:0,NS:1,WNES:0},Cs=n=>Object.keys(Ar).find(t=>t.length===n.length&&[...t].sort().join("")===[...n].sort().join("")),nn=(n,t,e,i)=>Array.from({length:e*i},(s,r)=>[n+r%e,t+Math.floor(r/e)]),gc={B:"\u76F4\u7DDA\u30EC\u30FC\u30EB",C:"\u5DE6\u30AB\u30FC\u30D6\u306E\u30EC\u30FC\u30EB",D:"\u53F3\u30AB\u30FC\u30D6\u306E\u30EC\u30FC\u30EB",A:"\u5DE6\u307E\u308F\u308A\u306E\u534A\u5186\u30EC\u30FC\u30EB",J:"\u307E\u3063\u3059\u3050\u306A\u6E9D",GL:"\u5DE6\u306B\u66F2\u304C\u308B\u6E9D",GR:"\u53F3\u306B\u66F2\u304C\u308B\u6E9D",I:"\u5341\u5B57\u306E\u6E9D\uFF08\u76F4\u9032\uFF09",H:"\u884C\u304D\u6B62\u307E\u308A\u306E\u6E9D\uFF08\u30B4\u30FC\u30EB\uFF09",E:"\u3046\u305A\u76BF\uFF08\u4E0B\u304B\u3089\u76F4\u9032\uFF09",EL:"\u3046\u305A\u76BF\uFF08\u4E0B\u304B\u3089\u5DE6\u3078\uFF09",ER:"\u3046\u305A\u76BF\uFF08\u4E0B\u304B\u3089\u53F3\u3078\uFF09",EB:"\u3046\u305A\u76BF\uFF08\u4E0B\u304B\u3089\u624B\u524D\u3078\u623B\u308B\uFF09"},vc=n=>n[0]==="E";function qx(n,t,e,i,s){return{k:n,x:t,z:e,y:i-2,w:0,d:0,h:4,dir:s}}function yc(n){let[t,e]=Oe[n.dir];return(i,s=0)=>{let[r,o]=xr(n.k,i,s);return[n.x+t*o+e*r,n.z+e*o-t*r,n.y+2*(1-oc(n.k,i))]}}function Je(n){let[t,e]=Oe[n.dir],i=n.k==="D"?-1:1,s=yc(n);return[0,1].map(r=>{let[o,a,c]=s(r).map(Math.round),[l,h]=r?n.k==="B"?[t,e]:n.k==="A"?[-t,-e]:[e*i,-t*i]:[-t,-e],u=n.k==="A"?[o,a]:[o+l,a+h],d=[-.5,.5].map(m=>{let[g,v]=vi(n.k,r,m,.5);return[Math.floor(n.x+t*v+e*g),Math.floor(n.z+e*v-t*g)]});return{face:u,y:c,out:[l,h],sockets:d}})}var rf=n=>n.turn??3;function Ra(n,t,e){let i=rf(n)*Math.PI/2,s=Math.round(Math.sin(i)),r=Math.round(Math.cos(i));return[n.x+r*t+s*e,n.z-s*t+r*e]}function Pa(n){let t=[];for(let e of[-.5,.5])for(let i of[-1.5,1.5])t.push(Ra(n,e,i),Ra(n,i,e));return t.map(([e,i])=>[Math.floor(e),Math.floor(i)])}function Hi(n){let t=Ra(n,2,-3),[e,i]=Ra(n,2,-2);return{face:t,y:n.y+1,out:[t[0]-e,t[1]-i]}}function La(n){return nn(n.x-3,n.z-3,6,6).filter(([t,e])=>!((t===n.x-3||t===n.x+2)&&(e===n.z-3||e===n.z+2)))}function zn(n){return[...n.ports].map(t=>({face:[n.x+1+Oe[t][0],n.z+1+Oe[t][1]],y:n.y,out:Oe[t]}))}var of=n=>n.reduce((t,e)=>t+("ABCD".includes(e)?2:vc(e)?5:0),0);function Mc(n){let t=n.route.map(a=>String(a).toUpperCase());for(let a of t)if(!gc[a])throw Error("\u77E5\u3089\u306A\u3044\u90E8\u54C1\u3067\u3059: "+a+"\uFF08\u4F7F\u3048\u308B\u306E\u306F "+Object.keys(gc).join(" ")+"\uFF09");let e=1+of(t)+(n.lift||0),[i,s]=[n.start?.x||0,n.start?.z||0],r=Oe[n.start?.dir||"S"];if(!r)throw Error("\u5411\u304D\u306F N E S W \u306E\u3069\u308C\u304B\u3067\u3059");let o=[];for(let[a,c]of t.entries())if("ABCD".includes(c)){let l=qx(c,i,s,e,en(...r)),h=Je(l)[1];o.push(l),[i,s]=h.face,r=h.out,e=h.y}else if(vc(c)){let l={k:"E",x:0,z:0,y:e-1,w:0,d:0,h:4};l.turn=[0,1,2,3].find(d=>{let{out:m}=Hi({...l,turn:d});return m[0]===-r[0]&&m[1]===-r[1]});let{face:h}=Hi(l);l.x=i-h[0],l.z=s-h[1],r=c==="EL"?Tr(r):c==="ER"?mc(r):c==="EB"?Ca(r):r,e-=5;let u=Cs(en(...r));o.push(l,{k:"H",x:l.x-1,z:l.z-1,y:e,w:2,d:2,h:2,ports:u,turn:Ar[u]}),i=l.x+r[0],s=l.z+r[1]}else{let l=c==="GL"?Tr(r):c==="GR"?mc(r):r,h=c==="I"?"WNES":c==="H"?en(...Ca(r)):en(...Ca(r))+en(...l),u=Cs(h),d=c[0];if(o.push({k:d,x:i+r[0]-1,z:s+r[1]-1,y:e,w:2,d:2,h:2,ports:u,turn:Ar[u]}),c==="H"&&a<t.length-1)throw Error("\u884C\u304D\u6B62\u307E\u308A\u306E\u6E9D\u306E\u3042\u3068\u306B\u306F\u7D9A\u3051\u3089\u308C\u307E\u305B\u3093");i+=r[0]+l[0],s+=r[1]+l[1],r=l}return o[0].start=!0,o}function af(n){let t=new Map,e=yc(n);for(let i=1;i<60;i++)for(let s=-.96;s<=.97;s+=.08){let[r,o,a]=e(i/60,s),c=Math.floor(r),l=Math.floor(o),h=(1.25-(.73+.115)*Math.sqrt(1-(s/.982)**2))/.625;for(let u=Math.floor(a+h);u<a+1.98;u++)t.set([c,l,u].join(),[c,l,u])}return[...t.values()]}var lf=n=>Je(n).flatMap(t=>t.sockets.flatMap(([e,i])=>[[e,i,t.y],[e,i,t.y+1]]));function cf(n){return n.k==="E"?[0,1,2,3].flatMap(t=>La(n).map(([e,i])=>[e,i,n.y+t])):n.w?[0,1].flatMap(t=>nn(n.x,n.z,n.w,n.d).map(([e,i])=>[e,i,n.y+t])):[...af(n),...lf(n)]}function Yx(n,t,e,i){let s=n.y-1,r=n.cells.reduce((l,h)=>l+h[0]+.5,0)/n.cells.length,o=n.cells.reduce((l,h)=>l+h[1]+.5,0)/n.cells.length,a=([l,h])=>{for(let u=1;u<s;u++)if(e.has([l,h,u].join()))return!1;return!0},c=null;if(s<2)return null;for(let[l,h]of[[6,4],[4,6]])for(let u=0;u<l;u++)for(let d=0;d<h;d++){let m=n.x-u,g=n.z-d,v=nn(m,g,l,h),f=_=>_.every(([T,b])=>T>=m&&T<m+l&&b>=g&&b<g+h);if(!f(n.cells)||v.some(([_,T])=>e.has([_,T,s].join())||i.has([_,T,s].join())))continue;let p=new Set(v.filter(a).map(String)),M=[];for(let[_,T]of v)for(let b of[!0,!1]){let x=[[_,T],b?[_+1,T]:[_,T+1]];x.every(S=>p.has(String(S)))&&M.push({cells:x,x:_,z:T,y:s,wide:b,u:_+(b?1:.5)-r,v:T+(b?.5:1)-o})}let w=t.filter(_=>_!==n&&_.y===n.y&&f(_.cells)).length;for(let[_,T]of M.entries())for(let b of M.slice(_+1)){if(T.u*b.u+T.v*b.v>=0||T.cells.some(S=>b.cells.some(D=>D[0]===S[0]&&D[1]===S[1])))continue;let x=Math.hypot(T.u,T.v)+Math.hypot(b.u,b.v)-20*w;(!c||x<c.score)&&(c={score:x,board:{k:"F",x:m,z:g,y:s,w:l,d:h,h:1},legs:[T,b]})}}return c}function Sc(n){let t=Mc(n),e=[],i=new Set,s=new Set;for(let _ of t){let T=cf(_);for(let b of T)i.add(b.join());if(_.k!=="E")for(let[b,x,S]of T)s.add([b,x,S+1].join())}let r=t.flatMap(_=>Tc(_,t)),o=[],a=new Map,c=[],l=_=>{for(let[T,b]of _.cells){a.set(T+","+b,[T,b]);for(let x=1;x<_.y;x++)i.add([T,b,x].join())}c.push(...gf(_,1))},h=r.filter(_=>{let T=_.cells.every(([b,x])=>{for(let S=1;S<_.y;S++)if(i.has([b,x,S].join()))return!1;return!0});return T||o.push(_),T});for(let _ of h)l(_);let u=[];for(let _ of o.sort((T,b)=>T.y-b.y)){if(u.some(b=>b.y===_.y-1&&_.cells.every(([x,S])=>x>=b.x&&x<b.x+b.w&&S>=b.z&&S<b.z+b.d)))continue;let T=Yx(_,o,i,s);if(!T){e.push("\u67F1\u304C\u7ACB\u3066\u3089\u308C\u307E\u305B\u3093\uFF08\u4E0A\u306E\u9053\u306E\u771F\u4E0B\u306B\u4E0B\u306E\u9053\u304C\u3042\u308A\u307E\u3059\uFF09 "+_.cells[0]);continue}for(let b of T.legs)l(b);for(let[b,x]of nn(T.board.x,T.board.z,T.board.w,T.board.d))i.add([b,x,T.board.y].join());u.push(T.board)}let d=null;for(let[_,T]of[[6,4],[4,6]])for(let b=0;b<_;b++)for(let x=0;x<T;x++){let S=new Set([...a.values()].map(([D,E])=>Math.floor((D-b)/_)+","+Math.floor((E-x)/T)));(!d||S.size<d.set.size)&&(d={set:S,w:_,d:T,ox:b,oz:x})}let m=[...d.set].map(_=>_.split(",").map(Number)).map(([_,T])=>({k:"F",x:d.ox+_*d.w,z:d.oz+T*d.d,y:0,w:d.w,d:d.d,h:1})),g=[...m,...[...c,...u].sort((_,T)=>_.y-T.y),...[...t].sort((_,T)=>_.y-T.y)],v=Math.min(...m.map(_=>_.x)),f=Math.min(...m.map(_=>_.z)),p=g.map(_=>({phase:1,..._,x:_.x-v,z:_.z-f})),M=0,w=n.route.map(_=>vc(String(_).toUpperCase())?[t[M++],t[M++]]:[t[M++]]).map(_=>_.map(T=>g.indexOf(T)+1));return{plan:p,errors:e,steps:w}}function bc(n,t){return(n.w?[{sockets:nn(n.x,n.z,n.w,n.d),y:n.y,min:n.k==="F"?2:1}]:n.k==="E"?[{sockets:Pa(n),y:n.y,min:4}]:Je(n)).map(({sockets:i,y:s,min:r=2})=>{let o=i.map(([c,l])=>({x:c+.5,z:l+.5,ok:s===0||"KLF".includes(t(c,l,s-1)?.k||"-")})),a=o.filter(c=>c.ok).length;return{points:o,y:s,count:a,supported:a>=r}})}function Zx(n){let t=new Map,e=[];for(let[i,s]of n.entries())if("KLF".includes(s.k))for(let[r,o]of nn(s.x,s.z,s.w,s.d))t.set([r+.5,o+.5,s.y+s.h].join(),i+1);for(let[i,s]of n.entries())for(let{points:r,y:o}of bc(s,()=>null))for(let{x:a,z:c}of r){let l=t.get([a,c,o].join());l&&e.push({above:i+1,below:l,x:a,z:c,y:o})}return e}function Xi(n,{start:t=null}={}){let e=[],i=[],s=new Map,r=[],o=[],a=new Set,c=[],l=(g,v,f)=>s.get([g,v,f].join()),h=g=>g.k+" "+[g.x,g.z,g.y];for(let g of n)if(g.w){let v=nn(g.x,g.z,g.w,g.d);for(let[f,p]of v)for(let M=g.y;M<g.y+g.h;M++)l(f,p,M)&&e.push("\u90E8\u54C1\u304C\u91CD\u306A\u3063\u3066\u3044\u307E\u3059 "+h(g)+" \u3068 "+h(l(f,p,M))),s.set([f,p,M].join(),g);if(g.ports)for(let f of zn(g))r.push({...f,part:g})}else if(g.k==="E"){for(let[v,f]of La(g))for(let p=g.y;p<g.y+4;p++)l(v,f,p)&&e.push("\u90E8\u54C1\u304C\u91CD\u306A\u3063\u3066\u3044\u307E\u3059 "+h(g)+" \u3068 "+h(l(v,f,p))),s.set([v,f,p].join(),g);r.push({...Hi(g),part:g}),c.push(g)}else if("ABCD".includes(g.k)){for(let v of Je(g)){for(let f of v.sockets){let p=[...f,v.y].join();a.has(p)&&e.push("\u30EC\u30FC\u30EB\u306E\u53D6\u308A\u4ED8\u3051\u4F4D\u7F6E\u304C\u91CD\u306A\u3063\u3066\u3044\u307E\u3059 "+h(g)),a.add(p)}r.push({...v,part:g})}o.push(g)}let u=new Map;for(let g of o){for(let v of lf(g))l(...v)&&e.push("\u30EC\u30FC\u30EB\u304C\u3076\u3064\u304B\u308A\u307E\u3059 "+h(g)+" \u3068 "+h(l(...v)));for(let v of af(g)){let f=v.join(),p=l(...v)||u.get(f);p&&e.push("\u30EC\u30FC\u30EB\u304C\u3076\u3064\u304B\u308A\u307E\u3059 "+h(g)+" \u3068 "+h(p)),u.set(f,g)}}let d=e.length>0;for(let g of n)bc(g,l).some(v=>!v.supported)&&e.push("\u652F\u3048\u304C\u3042\u308A\u307E\u305B\u3093 "+h(g));for(let g of c)n.some(v=>v.ports&&v.x+1===g.x&&v.z+1===g.z&&v.y+2<g.y)||i.push("\u3046\u305A\u76BF\u306E\u771F\u4E0B\u306B\u53D7\u3051\u306E\u6E9D\u304C\u3042\u308A\u307E\u305B\u3093 "+h(g));let m=0;for(let g of r)r.some(f=>f.face[0]===g.face[0]&&f.face[1]===g.face[1]&&f.y===g.y&&f.out[0]===-g.out[0]&&f.out[1]===-g.out[1])||g.part===t||g.part.k==="I"||(m++,i.push("\u53E3\u304C\u958B\u3044\u305F\u307E\u307E\u3067\u3059\uFF08\u7389\u304C\u51FA\u3066\u3044\u304D\u307E\u3059\uFF09 "+h(g.part)));return{errors:[...new Set(e)],warnings:[...new Set(i)],open:m,collisions:d}}function Da(n,t){let e={};for(let r of n)e[r.k]=(e[r.k]||0)+1;let i=Math.max(1,...Object.keys(e).map(r=>Math.ceil(e[r]/(t[r]||1/0)))),s=Object.fromEntries(Object.keys(e).filter(r=>e[r]>(t[r]||0)).map(r=>[r,e[r]-(t[r]||0)]));return{used:e,total:n.length,boxes:i,short:s}}function Jx(n,t){let{plan:e,errors:i,steps:s}=Sc(n),r=e.find(c=>c.start),o=Xi(e,{start:r});return n.route.at(-1).toUpperCase()!=="H"&&o.warnings.push("\u6700\u5F8C\u304C\u884C\u304D\u6B62\u307E\u308A\u306E\u6E9D\uFF08H\uFF09\u3067\u306F\u3042\u308A\u307E\u305B\u3093"),{name:n.name||"",plan:e,steps:s,errors:[...i,...o.errors],warnings:o.warnings,parts:Da(e,t)}}var xc={G:"WS",H:"W",J:"WE",I:"WNES"},Kx=["S","W","N","E"],Wi="FKLJGIHBCDAE",$x={F:"#55636a",K:"#0b6e75",L:"#ffd84d",J:"#2f8f3a",G:"#e8710a",I:"#8e44ad",H:"#6b4226",B:"#e0357f",C:"#b71c1c",D:"#9be564",A:"#ffb3a0",E:"#222222"};function jx(n,t,e,i,s=0){return Ia(n,t,e,i,s,null)}function Ia(n,t,e,i,s=0,r=null){if(!Wi.includes(t)||t.length!==1)throw Error("\u77E5\u3089\u306A\u3044\u90E8\u54C1\u3067\u3059: "+t+"\uFF08\u4F7F\u3048\u308B\u306E\u306F "+[...Wi].join(" ")+"\uFF09");s=(s%4+4)%4;let o=new Map;if(r===null){for(let f of n)if(f.w||f.k==="E")for(let[p,M]of f.w?nn(f.x,f.z,f.w,f.d):La(f))o.set(p+","+M,Math.max(o.get(p+","+M)||0,f.y+f.h))}let a=f=>Math.max(0,...f.map(([p,M])=>o.get(p+","+M)||0)),c=Math.floor(e),l=Math.floor(i);if("FKL".includes(t)){let[f,p]=t==="F"?s%2?[4,6]:[6,4]:s%2?[1,2]:[2,1],M=t==="F"?c-Math.floor(f/2):c,w=t==="F"?l-Math.floor(p/2):l;return{phase:1,k:t,x:M,z:w,y:r??a(nn(M,w,f,p)),w:f,d:p,h:t==="K"?2:1}}if(xc[t]){let f=Math.round(e)-1,p=Math.round(i)-1,M=Cs([...xc[t]].map(w=>"WSEN"[("WSEN".indexOf(w)+s)%4]).join(""));return{phase:1,k:t,x:f,z:p,y:r??a(nn(f,p,2,2)),w:2,d:2,h:2,ports:M,turn:Ar[M]}}if(t==="E"){let f={phase:1,k:t,x:Math.round(e),z:Math.round(i),y:0,w:0,d:0,h:4,turn:(3+s)%4};return f.y=r??a(Pa(f)),f}let h=Kx[s],[u,d]=Oe[h],m=u?u>0?c:c+1:Math.round(e),g=d?d>0?l:l+1:Math.round(i),v={phase:1,k:t,x:m,z:g,y:0,w:0,d:0,h:4,dir:h};return v.y=r??Math.max(2,a(Je(v)[0].sockets))-2,v}function Qx(n){let t=new Map,e=new Map;for(let r of n)if("KLF".includes(r.k))for(let[o,a]of nn(r.x,r.z,r.w,r.d))t.set([o,a,r.y+r.h-1].join(),r);let i=(r,o,a)=>t.get([r,o,a].join());function s(r){let o=JSON.stringify(r);if(e.has(o))return e.get(o);let a=bc(r,i),c=a.reduce((d,m)=>d+(m.y?m.count/m.points.length:0),0),l=r.dir?yc(r):null,h=l?Array.from({length:13},(d,m)=>l(.22+.56*m/12)):[],u={part:r,groups:a,score:c,arrow:h,get blocked(){return this.collision??=Xi([...n,r]).collisions}};return e.size>=128&&e.clear(),e.set(o,u),u}return(r,o,a,c,l,h=!0)=>{let u=Ia(n,r,o.x,o.z,a,c),d=s(u),m=o.outside||!_c(u,l);if(!m&&h&&t.size&&(r!=="F"||u.y>0)&&!d.blocked){let g=_=>[0,(_-Math.floor(_)<.5?-1:1)*.3],v=!"FKL".includes(r),[f,p]=u.dir?Oe[u.dir]:[0,0],M=g(o.x+(v&&!f?.5:0)),w=g(o.z+(v&&!p?.5:0));for(let _ of M)for(let T of w){if(!_&&!T)continue;let b=Ia(n,r,o.x+_,o.z+T,a,c);if(b.x===u.x&&b.z===u.z||!_c(b,l)||b.y<u.y)continue;let x=s(b);x.score>d.score&&!x.blocked&&(d=x)}}return{part:d.part,groups:d.groups,arrow:d.arrow,invalid:!!m||d.blocked,snapped:u.x!==d.part.x||u.z!==d.part.z}}}function t_(n,t=1,e=null){let i=Object.fromEntries([...Wi].map(s=>[s,t?n[s]*t:1/0]));if(e==null)return i;if(typeof e!="object"||Array.isArray(e))throw Error('\u6750\u6599\u306F {"B":4} \u306E\u3088\u3046\u306B\u90E8\u54C1\u3068\u500B\u6570\u3067\u66F8\u3044\u3066\u304F\u3060\u3055\u3044');for(let[s,r]of Object.entries(e)){if(!Object.hasOwn(i,s))throw Error("\u77E5\u3089\u306A\u3044\u90E8\u54C1\u3067\u3059: "+s+"\uFF08\u4F7F\u3048\u308B\u306E\u306F "+[...Wi].join(" ")+"\uFF09");if(!Number.isInteger(r)||r<0||r>9999)throw Error("\u6750\u6599\u306E\u500B\u6570\u306F 0\u301C9999 \u306E\u6574\u6570\u3067\u3059: "+s);i[s]=r}return i}function wc(n,t,e=1){if(!e)return{};let{used:i}=Da(n,t);return Object.fromEntries(Object.keys(i).filter(s=>i[s]>(t[s]||0)*e).map(s=>[s,i[s]-(t[s]||0)*e]))}var hf=n=>n.plan?n.plan.map(t=>({...t})):Sc(n).plan;function _c(n,t){return n.x>=0&&n.z>=0&&n.x+(n.w||1)<=t.w&&n.z+(n.d||1)<=t.d}function e_(n,t,e){let{used:i}=Da(n,t);return Object.fromEntries([...Wi].map(s=>[s,e?t[s]*e-(i[s]||0):1/0]))}function n_(n){let t=24,e=24;for(let i of n){let s=i.w?[[i.x+i.w,i.z+i.d]]:i.k==="E"?[[i.x+3,i.z+3]]:Je(i).map(r=>r.face);for(let[r,o]of s)t=Math.max(t,r+4),e=Math.max(e,o+4)}return{w:t,d:e,h:5}}function uf(n){if(n.w)return[n.x,n.z,n.x+n.w,n.z+n.d];if(n.k==="E")return[n.x-3,n.z-3,n.x+3,n.z+3];let[[t,e],[i,s]]=Je(n).map(r=>r.face);return[Math.min(t,i)-1,Math.min(e,s)-1,Math.max(t,i)+1,Math.max(e,s)+1]}function ff(n){let t={...n,x:n.z,z:-n.x-n.w,w:n.d,d:n.w};return n.dir&&(t.dir=en(...Tr(Oe[n.dir]))),n.k==="E"&&(t.turn=(rf(n)+1)%4),n.ports&&(t.ports=Cs([...n.ports].map(e=>en(...Tr(Oe[e]))).join("")),t.turn=Ar[t.ports]),t}function df(n,t,e,i){if(!t.length)return null;let s=wc([...n,...t],e,i),r=t.some(o=>s[o.k]);return pf(t.map(({start:o,...a})=>a),r,o=>[...n,...o])}function i_(n,t){let e=n.flatMap((i,s)=>t.has(s+1)?[s]:[]);return e.length?pf(e.map(i=>n[i]),!1,i=>{let s=n.slice();return e.forEach((r,o)=>{s[r]=i[o]}),s}):null}function pf(n,t,e){let i=n.map(uf),s=Math.min(...i.map(d=>d[0])),r=Math.min(...i.map(d=>d[1])),o=Math.max(...i.map(d=>d[2]))-s,a=Math.max(...i.map(d=>d[3]))-r,c={x:s+o/2,z:r+a/2,y:Math.min(...n.map(d=>d.y))},l=[{parts:n,x:c.x,z:c.z}],h;function u({x:d,z:m},{turns:g=0,height:v=c.y}={}){for(g=(g%4+4)%4;l.length<=g;){let x=l.at(-1);l.push({parts:x.parts.map(ff),x:x.z,z:-x.x})}let f=l[g],p=Math.round(d-f.x),M=Math.round(m-f.z),w=Math.max(0,Math.round(v));if(h&&h.turns===g&&h.dx===p&&h.dz===M&&h.center.y===w)return h;let _=f.parts.map(x=>({...x,x:x.x+p,z:x.z+M,y:x.y-c.y+w})),T=e(_),b=t||_.some(x=>x.x<0||x.z<0)||Xi(T).collisions;return h={group:_,next:T,dx:p,dz:M,turns:g,invalid:b,center:{x:f.x+p,z:f.z+M,y:w}}}return{anchor:c,at:u,w:o,d:a,left:s,short:t}}function mf(n,t,e,i){let s=df(n,t,e,i);if(!s||s.short)return null;let{anchor:r,w:o,d:a,left:c}=s,l=o+1,h=a+1,u=n.reduce((d,m)=>Math.max(d,uf(m)[2]),0);for(let[d,m]of[[0,0],[l,0],[0,h],[-l,0],[0,-h],[u+1-c,0]]){let{next:g,invalid:v}=s.at({x:r.x+d,z:r.z+m});if(!v)return g}return null}function s_(n,t,{dx:e=0,dy:i=0,dz:s=0,rotate:r=!1,copy:o=!1}={},a,c){let l=n.filter((v,f)=>t.has(f+1));if(!l.length)return null;let h=Math.min(...l.map(v=>v.x)),u=Math.min(...l.map(v=>v.z)),d=Math.max(...l.map(v=>v.x+v.w));if(o)return mf(n,l,a,c);function m(v){let f=r?ff(v):{...v};return r&&(f.x+=h-u,f.z+=u+d),f.x+=e,f.z+=s,f.y+=i,f}let g=n.map((v,f)=>t.has(f+1)?m(v):v);return g.some((v,f)=>t.has(f+1)&&(v.y<0||v.x<0||v.z<0))||Xi(g).collisions?null:g}function gf(n,t){let e=[];for(let i=t,s=0;i<n.y;s++){let r=Math.min(2,n.y-i),o=r===2?"K":"L";if(n.square)for(let a of[0,1])e.push(s%2===0?{k:o,x:n.x,z:n.z+a,y:i,w:2,d:1,h:r}:{k:o,x:n.x+a,z:n.z,y:i,w:1,d:2,h:r});else e.push({k:o,x:n.x,z:n.z,y:i,w:n.wide?2:1,d:n.wide?1:2,h:r});i+=r}return e}function Tc(n,t=[]){if(n.k==="E"){let e=t.find(i=>i.ports&&i.x+1===n.x&&i.z+1===n.z&&i.y<n.y);return Object.entries(Oe).filter(([i])=>!e?.ports.includes(i)).map(([,[i,s]])=>{let r=i>0?n.x+1:i<0?n.x-2:n.x-1,o=s>0?n.z+1:s<0?n.z-2:n.z-1,a=!i;return{cells:nn(r,o,a?2:1,a?1:2),x:r,z:o,y:n.y,wide:a}})}return n.ports?[{cells:nn(n.x,n.z,2,2),x:n.x,z:n.z,y:n.y,square:!0}]:"ABCD".includes(n.k)?Je(n).map(e=>{let[[i,s],[r,o]]=e.sockets;return{cells:e.sockets,x:Math.min(i,r),z:Math.min(s,o),y:e.y,wide:s===o}}):[]}function xf(n,t,e){let i=Object.keys(wc(n,t,e));if(i.length)throw Error("\u90E8\u54C1\u304C\u8DB3\u308A\u307E\u305B\u3093 "+i.join("\u30FB"));if(Xi(n).collisions)throw Error("\u90E8\u54C1\u304C\u3076\u3064\u304B\u308A\u307E\u3059");return n}function r_(n,t,e){let i=n.slice(),s=r=>r.k==="E"&&Pa(r).filter(([o,a])=>n.some(c=>"KLF".includes(c.k)&&c.y+c.h===r.y&&c.x<=o&&o<c.x+c.w&&c.z<=a&&a<c.z+c.d)).length>=4;for(let r of n.flatMap(o=>s(o)?[]:Tc(o,n))){let o=r.cells.map(([l,h])=>i.reduce((u,d)=>"KLF".includes(d.k)&&d.y+d.h<=r.y&&d.x<=l&&l<d.x+d.w&&d.z<=h&&h<d.z+d.d?Math.max(u,d.y+d.h):u,0)),a=Math.max(...o);if(r.square&&a===r.y)continue;if(!r.square&&Math.min(...o)!==a)throw Error("\u30EC\u30FC\u30EB\u306E\u4E0B\u306E\u9AD8\u3055\u3092\u305D\u308D\u3048\u3066\u304F\u3060\u3055\u3044");if(r.x<0||r.z<0)throw Error("\u67F1\u304C\u4F5C\u696D\u53F0\u306E\u5916\u306B\u51FA\u307E\u3059");let c=gf(r,a);i.push(...c.map(l=>({phase:1,...l})))}return xf(i,t,e)}function o_(n,t){if(t?.k!=="H")return!1;if(!n.some(i=>i.k==="E"&&i.x===t.x+1&&i.z===t.z+1&&i.y>t.y))return!0;let[e]=zn(t);return!n.some(i=>i!==t&&(i.ports?zn(i):i.dir?Je(i):[]).some(s=>s.y===e.y&&s.face.every((r,o)=>r===e.face[o]&&s.out[o]===-e.out[o])))}function a_(n){let t=_f(n);if(!t)return{route:[],steps:[],whole:!1};let e=h=>h.ports?zn(h):h.k==="E"?[Hi(h)]:h.dir?Je(h):[],i=(h,u)=>h.y===u.y&&h.face.every((d,m)=>d===u.face[m]),s=[],r=[],o=new Set,a=n[t.id-1],c=t.inlet,l=(h,u)=>en(...u)===en(...h)?"":en(...u)===en(...Tr(h))?"L":en(...u)===en(...mc(h))?"R":"B";for(;a&&!o.has(a);){o.add(a);let h=Ca(c.out),u=[n.indexOf(a)+1],d=null,m=a.k;if(a.dir){let v=Je(a);if(!i(c,v[0]))break;d=v[1]}else if(a.k==="E"){let v=n.filter(f=>f.ports&&f.x+1===a.x&&f.z+1===a.z&&f.y<a.y).sort((f,p)=>p.y-f.y)[0];if(v?.k!=="H"){s.push(m),r.push(u);break}o.add(v),u.push(n.indexOf(v)+1),d=zn(v)[0],m+=l(h,d.out)}else if(a.k!=="H"){let v=zn(a).filter(f=>!(i(f,c)&&f.out.every((p,M)=>p===c.out[M])));d=a.k==="I"?v.find(f=>f.out.every((p,M)=>p===h[M])):v[0],a.k==="G"&&(m+=l(h,d.out))}if(s.push(m),r.push(u),!d)return{route:s,steps:r,whole:a.k==="H"};let g=v=>i(v,d)&&v.out.every((f,p)=>f===-d.out[p]);a=n.find(v=>!o.has(v)&&e(v).some(g)),c=a&&e(a).find(g)}return{route:s,steps:r,whole:!1}}function l_(n){let t=n.at(-1);if(t.k==="H"&&n.some(a=>a.k==="E"&&a.x===t.x+1&&a.z===t.z+1&&a.y>t.y))return zn(t)[0];if(t.k==="H")throw Error("\u884C\u304D\u6B62\u307E\u308A\u306E\u6E9D\u306E\u3042\u3068\u306B\u306F\u7D9A\u3051\u3089\u308C\u307E\u305B\u3093");if(!t.ports)return Je(t)[1];let e=n.slice(0,-1).flatMap(a=>a.ports?zn(a):a.k==="E"?[Hi(a)]:Je(a)),i=zn(t),s=a=>e.some(c=>c.y===a.y&&c.face.every((l,h)=>l===a.face[h]&&c.out[h]===-a.out[h])),r=i.find(s)||t.start&&i.find(a=>a.out[1]===-1);if(t.k==="I"&&r)return i.find(a=>a.out.every((c,l)=>c===-r.out[l]));let o=i.filter(a=>a!==r&&!s(a)).at(-1);if(!o)throw Error("\u7A7A\u3044\u305F\u51FA\u53E3\u304C\u3042\u308A\u307E\u305B\u3093");return o}function c_(n,t,e,i){let s=n.filter(m=>m.ports||"ABCDE".includes(m.k)),r=s.length?l_(s):{face:[12,6],y:0,out:Oe.S},[o,a]=r.face,c=en(...r.out),l=Mc({route:[t],start:{x:o,z:a,dir:c}}),h=of([t]),u=Math.max(0,h-r.y);if(u&&s.length!==n.length)throw Error("\u51FA\u53E3\u304C\u4F4E\u3059\u304E\u307E\u3059\u3002\u9053\u3092\u4E0A\u3052\u3066\u304F\u3060\u3055\u3044");let d=u?n.map(m=>({...m,y:m.y+u})):n.slice();s.length&&delete l[0].start;for(let m of l)m.y+=r.y+u-h-1;if(l.some(m=>Tc(m).some(g=>g.x<0||g.z<0)))throw Error("\u4F5C\u696D\u53F0\u306E\u5916\u306B\u51FA\u307E\u3059");return d.push(...l.map(m=>({phase:1,...m}))),xf(d,e,i)}function h_(n,t){let e=new Set,i=String(n).normalize("NFKC").replace(/\s*(?:から|[-~〜ー–—−])\s*/g,"-").split(/[,、\s]+/).filter(Boolean);for(let s of i){let r=/^#?(\d+)(?:-#?(\d+))?$/.exec(s);if(!r)throw Error("\u756A\u53F7\u306F 5-12, 20 \u306E\u3088\u3046\u306B\u66F8\u3044\u3066\u304F\u3060\u3055\u3044: "+s);let[o,a]=[+r[1],+(r[2]??r[1])].sort((c,l)=>c-l);if(o<1||a>t)throw Error("\u756A\u53F7\u306F 1\u301C"+t+" \u3067\u3059: "+s);for(let c=o;c<=a;c++)e.add(c)}return e}function u_(n){let t=[...n].sort((i,s)=>i-s),e=[];for(let i of t){let s=e.at(-1);s&&s[1]===i-1?s[1]=i:e.push([i,i])}return e.map(([i,s])=>i===s?i:i+"-"+s).join(", ")}function f_(n){if(!Array.isArray(n?.plan)&&!Array.isArray(n?.route))throw Error("\u30B3\u30FC\u30B9\u306E\u30D5\u30A1\u30A4\u30EB\u3067\u306F\u3042\u308A\u307E\u305B\u3093");if(!n.plan&&(n.route.length>500||!n.route.every(e=>typeof e=="string")||!Number.isSafeInteger(n.lift??0)||(n.lift??0)<0||n.lift>1e4||![n.start?.x??0,n.start?.z??0].every(Number.isSafeInteger)))throw Error("\u9053\u9806\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044");let t=hf(n);for(let e of t)if(typeof e.k!="string"||e.k.length!==1||!Wi.includes(e.k)||![e.x,e.z,e.y,e.w,e.d,e.h].every(Number.isSafeInteger)||e.y<0||Math.abs(e.x)>1e5||Math.abs(e.z)>1e5||e.w<0||e.d<0||e.w>6||e.d>6||e.h<1||e.h>4||"ABCD".includes(e.k)&&!Object.hasOwn(Oe,e.dir)||xc[e.k]&&(!e.ports||!Cs(e.ports)))throw Error("\u90E8\u54C1\u306E\u30C7\u30FC\u30BF\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044");return Xi(t),t}function _f(n,t=new Set){let e=l=>l.ports?zn(l):l.k==="E"?[Hi(l)]:l.dir?Je(l):[],i=n.filter(l=>"ABCDEGIJ".includes(l.k)),s=t.size===1?n[[...t][0]-1]:null,r=i.includes(s)?s:i.find(l=>l.start)||i.reduce((l,h)=>!l||e(h)[0].y>e(l)[0].y?h:l,null);if(!r)return null;let o=e(r),a=r.ports?n.filter(l=>l!==r).flatMap(e):[],c=o.find(l=>!a.some(h=>h.y===l.y&&h.face.every((u,d)=>u===l.face[d]&&h.out[d]===-l.out[d])))||o[0];return{id:n.indexOf(r)+1,inlet:c}}window.bigLaunches=Xu;window.marbleSpec={...Rr,estimatedMass:Oa,bigDefaults:Wu};var Na=new Map,Se,_e;window.make3d=(n,t,e,i)=>{if(!Se)try{Se=new bs({antialias:!0,alpha:!0}),Se.setPixelRatio(Math.min(devicePixelRatio,2))}catch{Se=new Vi,Se.setPrecision(2)}_e&&_e.traverse(_=>{_.geometry?.userData.shared||_.geometry?.dispose(),_.material?.dispose()}),_e=new Ri;let s=new Kn(-3,3,3,-3,.01,150),r=n.clientWidth,o=n.clientHeight;Se.setSize(r,o),n.replaceChildren(Se.domElement),Se.domElement.style.width="100%",Se.domElement.style.height="100%",Se.domElement.style.display="block",Se.domElement.setAttribute("aria-label","\u7ACB\u4F53\u30B3\u30FC\u30B9\u306E\u6A21\u5F0F\u56F3"),_e.add(new nr(16777215,1.75));let a=new gi(16774366,2.2);a.position.set(4,9,6),_e.add(a);function c(_,T,b=0,x=0,S=0){let D=new ue(_,new pn({color:T,side:Te}));return D.position.set(b,x,S),_e.add(D),D}let l=(_,T,b,x,S,D,E)=>c(new hi(x,S,D),E,_,T,b);if(i?.assembly)return Ju({scene:_e,cam:s,renderer:Se,el:n,shapes:Na,W:r,H:o},i);if(i?.part){let U=function(gt,K,Z=0,$=0,dt=0){let N=c(Gi(gt,L),K,Z,$,dt);return N.material.vertexColors=!0,N},H=function(gt,K,Z,$,dt,N,q){U({k:$*dt===24?"F":N===L?"L":"K",w:$,d:dt},q,gt,K,Z)},z=function(gt,K,Z,$,dt,N){U({k:$},N,gt,K,Z).rotation.y=-dt},nt=function(gt,K){c(wa(gt,I),K).material.vertexColors=!0},X=function(gt,K,Z,$){for(let dt of[0,1])for(let N of[-.5,.5]){let[q,Y]=vi(gt,dt,N,.5),st=new V(q,(dt?0:I)+yi,Y).applyAxisAngle(new V(0,1,0),Z).add(K);Q(st,$)}},Q=function(gt,K){let Z=gt.clone();Z.y+=K-yi;let $=new ue(new ui(.34,.34,.04,24),new Ne({color:16749093}));$.position.copy(gt),_e.add($);let dt=new Ln(new ge().setFromPoints([gt,Z]),new Qs({color:12341269,dashSize:.16,gapSize:.105}));dt.computeLineDistances(),_e.add(dt)},j=function(gt){let K=b===1;c(Gi({k:"E"},L,K),K?16777215:gt).material.vertexColors=!0},bt=function(gt,K){let{viewer:Z,plan:$,book:dt,focus:N,offset:q}=i,Y=[],st={F:"\u677F",K:"\u539A\u3044\u30D6\u30ED\u30C3\u30AF",L:"\u8584\u3044\u30D6\u30ED\u30C3\u30AF",A:"\u534A\u5186",B:"\u76F4\u7DDA",C:"\u66F2\u7DDA\u2460",D:"\u66F2\u7DDA\u2461",E:"\u3046\u305A\u76BF",G:"\u66F2\u304C\u308B\u6E9D",H:"\u884C\u304D\u6B62\u307E\u308A",I:"\u5341\u5B57",J:"\u307E\u3063\u3059\u3050\u306A\u6E9D"},ht={K:4295573,L:10209624,F:7648374,A:2716861,B:2580404,C:14305083,D:16033326,E:16763529,G:1676920,H:2588069,I:3569614,J:6141614};function Mt(J,it,tt,O){let at=[J,it,tt,O,L].join();if(Na.has(at))return Na.get(at);let R=Gi({k:J,w:it,d:tt},L);return R.userData.shared=!0,Na.set(at,R),R}let mt;for(let[J,it]of $.entries()){let{k:tt,x:O,y:at,z:R,w:St,d:It,h:wt,phase:ct,ports:Pt,dir:Ct}=it;if(ct>gt||dt&&J>i.index)break;let Nt=dt&&J===i.index,C=tt==="K"&&at%4<2?6397114:ht[tt],y=Nt?16740374:dt?tt==="L"?11125432:tt==="F"?10664380:at%4<2?6853534:8562867:K&&ct<gt?11847629:C,G=new ue(Mt(tt,St,It,wt),new pn({color:y,vertexColors:!0,side:Te}));if(As(G,it,L),G.userData.unit=J,Nt){if(mt=new Me().setFromObject(G),q){let ut=G.clone();ut.material=new Ne({color:16740374,transparent:!0,opacity:.22,depthWrite:!1}),_e.add(ut);for(let{pos:[lt,Tt,Rt]}of Ta($)[J].mates)Q(new V(lt,Tt*L+yi,Rt),2.6);G.position.y+=2.6,mt.expandByObject(G)}if(Se.isWebGLRenderer){G.material.transparent=!0,G.renderOrder=2;let ut=G.clone();ut.renderOrder=1,ut.material=new Ne({color:16752178,transparent:!0,opacity:.32,depthWrite:!1,depthFunc:ci}),_e.add(ut)}}if(Z){let ut=new Ve;ut.add(G),_e.add(ut),G.userData.color=G.material.color.clone(),Y.push({id:J,kind:st[tt],phase:ct,layer:ct<=5?0:ct<=10?1:ct<=14?2:ct<=18?3:4,group:ut})}else _e.add(G)}if(dt){if(gt===1){for(let J=0;J<=19;J++)l(J,-.035,14,.042,.02,28,J%5?12768469:8364966);for(let J=0;J<=28;J++)l(9.5,-.035,J,19,.02,J===28?.14:.042,J===28?1533534:J%5?12768469:8364966)}N&&(Et=mt.expandByScalar(2.35)),n.dataset.count=_e.children.filter(J=>J.userData.unit!==void 0&&J.material?.isMeshLambertMaterial).length,n.dataset.piece=$[i.index].k}if(!Z)return;Z.units=Y.map(({id:J,kind:it,phase:tt,layer:O})=>({id:J,kind:it,phase:tt,layer:O}));let k=new Ni;Z.pick=(J,it)=>(k.setFromCamera({x:J,y:it},s),k.intersectObjects(Y.filter(O=>O.group.visible).map(O=>O.group),!0)[0]?.object.userData.unit),Z.update=()=>{let J=Z.chosen.size>0,it=new Me;for(let{id:tt,layer:O,group:at}of Y)at.visible=!Z.hidden.has(tt),at.position.y=Z.gap*O,(!Z.fit||at.visible)&&it.expandByObject(at),at.visible&&at.traverse(R=>{if(!R.isMesh)return;let St=R.material.color.copy(R.userData.color);Z.chosen.has(tt)?St.setHex(13641093):J&&St.lerp(new Vt(11190471),.76)});it.isEmpty()||(Et=it)},Z.update()},{part:_,dim:T,index:b}=i,x=1141089,S=9611698,D=15691814,E=T.pitch,I=T.thick/E,L=T.thin/E,B=T.plate/E,P=new gi(16774379,2.05);P.position.set(-4,-9,3),_e.add(P),a.intensity=3.4,a.position.set(2,9,-5),_e.children[0].intensity=1.18;let Et;if(_==="BIG")bt(i.stage??23,i.highlight);else if(i.course){let dt=function(N,q){let{k:Y,x:st,z:ht,y:Mt,w:mt,d:k,ports:J}=N,it=B+Mt*I,tt=q>=$&&q<=K,O=tt?D:Y==="F"?10729926:Y==="K"?Mt%2?6856364:4423057:Y==="H"?1278840:Y==="I"?3242942:Y==="G"?st%4===ht%4?4241062:1473394:Y==="J"?3906698:2255002,at=_e.children.length;if(Y==="F"&&H(st+mt/2,Mt*I,ht+k/2,mt,k,B,O),Y==="K"&&H(st+mt/2,it,ht+k/2,mt,k,I,O),J){let R={W:0,E:2,S:-1,N:1,WS:0,WN:1,EN:2,ES:3,WE:0,NS:1,WNES:0}[J];z(st+1,it,ht+1,Y,Math.PI*R/2,O)}if(Y==="B"||Y==="Q"){let R=Y==="Q",St=R?N.a<0?"C":"D":"B";nt(St,O);let It=new Ve;for(let wt of _e.children.slice(at))It.add(wt);It.rotation.y=R?-N.r:N.reverse?-Math.PI/2:Math.PI/2,It.position.set(R?st:st+(N.reverse?6:0),it,R?ht:ht+1),_e.add(It),It.userData.railKind=St}if(tt&&Z){let R=_e.children.slice(at);R[0]?.userData.railKind&&X(R[0].userData.railKind,R[0].position,R[0].rotation.y,1.55);for(let St of R)St.position.y+=1.55}if(K===-1&&Y==="H"&&Mt>0){let R=(T.ball||Rr.diameter)/(2*E),St=_r(R,Se.isWebGLRenderer);St.position.set(st+1,it+I-ki(I)+R,ht+1),_e.add(St)}},{course:gt,show:K,offset:Z,from:$=K}=i;for(let[N,q]of gt.items.entries())(K<0||N<=K)&&dt(q,N);Et=new Me;for(let N of gt.items)N.k!=="Q"&&(Et.expandByPoint(new V(N.x,0,N.z)),Et.expandByPoint(new V(N.x+N.w,(N.y+1)*I+B,N.z+N.d)));Z&&(Et.max.y+=1.55)}else if(_==="GOAL"){Et=new Me(new V(-4.1,0,-2.1),new V(5.1,I+B,3.6)),H(0,0,0,6,4,B,b===0?D:S),b>=1&&H(4,0,-.5,2,1,L,b===1?D:S),b>=2&&H(4,0,.5,2,1,L,b===2?D:S),l(0,.05,3.48,6,.08,.12,2246230);let gt=[[-1,0,"I",0],[-3,0,"H",Math.PI],[-1,2,"H",Math.PI/2],[1,0,"G",0],[1,2,"H",Math.PI/2],[3,0,"H",0]];for(let[K,[Z,$,dt,N]]of gt.entries()){if(K+3>b)break;z(Z,B,$,dt,N,K+3===b?D:dt==="H"?x:dt==="I"?2652332:3647381)}}else if(_==="F")H(0,0,0,6,4,B,x);else if(_==="K"||_==="L")H(0,0,0,2,1,_==="K"?I:L,x);else if("GHIJ".includes(_))z(0,0,0,_,0,x);else if(_==="E")j(11494435);else if(nt(_,1674159),b===1){for(let gt of[0,1]){let[K,Z]=vi(_,gt,0,.5),$=!gt||_==="A"||_==="B";H(K,-1.6-(gt?I:0),Z,$?2:1,$?1:2,I,9024419)}X(_,new V(0,-1.6,0),0,1.6)}i.sample&&_e.traverse(gt=>{gt.isMesh&&gt.material.color.setHex(D)});let ot=new Me().setFromObject(_e),yt=i.run&&qu(_e,i.run,Se.isWebGLRenderer);return(gt,K,Z)=>{let $=Et||ot,dt=$.getCenter(new V),N=$.getSize(new V);yt?.(dt),s.position.set(Math.sin(gt)*Math.cos(K),Math.sin(K),Math.cos(gt)*Math.cos(K)).multiplyScalar(50).add(dt),s.lookAt(dt),s.updateMatrixWorld();let q=r/o,Y=.01;for(let Mt of[$.min.x,$.max.x])for(let mt of[$.min.y,$.max.y])for(let k of[$.min.z,$.max.z]){let J=new V(Mt,mt,k).applyMatrix4(s.matrixWorldInverse);Y=Math.max(Y,Math.abs(J.y),Math.abs(J.x)/q)}Y=Math.max(Y,N.length()*.24)*(i.course?1.08:1.14)/Z,i.run?.follow&&(Y=8/Math.min(1,q)/Z);let st=(i.viewer?.panX||0)*Y*q,ht=(i.viewer?.panY||0)*Y;s.left=-Y*q+st,s.right=Y*q+st,s.top=Y+ht,s.bottom=-Y+ht,s.updateProjectionMatrix(),Se.render(_e,s),Se instanceof Vi&&(Se.domElement.style.backgroundColor="transparent")}}if(i){let _=i.metrics.plate/i.metrics.pitch,T=e>2,b=T?0:7.5,x=T?0:13;for(let D=0;D<=19;D++)l(D-9.5,-.032,x/2,.023,.016,28-x,9744297);for(let D=x;D<=28;D++)l(0,-.033,D-14,19,.016,.023,9744297);l(0,-.02,14,19,.04,.15,1195324);for(let[D,[E,I,L,B,P]]of i.slice(0,e).entries()){let U=I-10.5+B/2,H=L-15+P/2,z=D===e-1;E===1&&l(U,_/2,H,B-.035,_,P-.035,z?15691814:9020592);for(let nt=0;nt<B;nt++)for(let X=0;X<P;X++){let Q=E===1?.34:z?.46:.31;c(new ui(Q,Q,E===1?.315:.09,14),z?E===1?16749387:15227666:8560298,I+nt-10,E===1?_+.1575:.045,L+X-14.5)}z&&l(U,.065,H+P/2+.29,B,.095,.17,15227666)}let S=new V(0,0,x/2);return(D,E,I)=>{s.position.set(Math.sin(D)*Math.cos(E),Math.sin(E),Math.cos(D)*Math.cos(E)).multiplyScalar(56).add(S),s.lookAt(S),s.updateMatrixWorld();let L=r/o,B=0;for(let P of[-10,10])for(let U of[x-14.7,14.7]){let H=new V(P,0,U).applyMatrix4(s.matrixWorldInverse);B=Math.max(B,Math.abs(H.y)+.6,(Math.abs(H.x)+.45)/L)}B/=I,s.left=-B*L,s.right=B*L,s.top=B,s.bottom=-B,s.updateProjectionMatrix(),Se.render(_e,s),Se instanceof Vi&&(Se.domElement.style.backgroundColor="transparent")}}let h=t.slice(-e),u=t.at(-1).at(-1);function d([_,T,b],x){l(_,.05,b,.87,.1,.87,5535113),l(_,(T-.08)/2,b,.38,T-.08,.38,9874874),l(_,T-.112,b,.62,.1,.62,3495529),x&&l(_,T-.02,b,.8,.12,.8,16297014)}d(u,!0);for(let[_,T]of h.entries()){d(T[0],!1);let b=[],x=[],S=_===0?356970:9743802,D=[[-.31,-.082],[.31,-.082],[.31,.15],[.232,.15],[.232,0],[-.232,0],[-.232,.15],[-.31,.15]];for(let[I,[L,B,P]]of T.entries()){let U=T[Math.max(0,I-1)],H=T[Math.min(T.length-1,I+1)],z=H[0]-U[0],nt=H[2]-U[2],X=Math.hypot(z,nt);for(let[Q,[j,bt]]of D.entries())if(b.push(L+j*nt/X,B+bt,P-j*z/X),I){let Et=I*8+Q,ot=I*8+(Q+1)%8;x.push(Et-8,ot-8,Et,ot-8,ot,Et)}}let E=new ge;E.setAttribute("position",new ie(b,3)),E.setIndex(x),E.computeVertexNormals(),c(E,S)}let[m,g,v]=h[0][0];c(new Dn(.203,18,12),16735009,m,g+.22,v);let f=t.flat().map(_=>new V(..._)),p=new Me().setFromPoints(f);p.min.y=0,p.max.y+=.38;let M=p.getCenter(new V),w=f.flatMap(_=>[_,new V(_.x,0,_.z)]);return(_,T,b)=>{s.position.set(Math.sin(_)*Math.cos(T),Math.sin(T),Math.cos(_)*Math.cos(T)).multiplyScalar(50).add(M),s.lookAt(M),s.updateMatrixWorld();let x=r/o,S=0;for(let D of w){let E=D.clone().applyMatrix4(s.matrixWorldInverse);S=Math.max(S,Math.abs(E.y)+.65,(Math.abs(E.x)+.65)/x)}S=S/b,s.left=-S*x,s.right=S*x,s.top=S,s.bottom=-S,s.updateProjectionMatrix(),Se.render(_e,s),Se instanceof Vi&&(Se.domElement.style.backgroundColor="transparent")}};window.unpackGuide=sf;window.course=Ac;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
