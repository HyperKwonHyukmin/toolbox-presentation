(()=>{var Dl=0,mo=1,Nl=2;var ri=1,Ul=2,Fi=3,Tn=0,Tt=1,Yt=2,fn=0,ti=1,go=2,_o=3,xo=4,Fl=5;var Bn=100,Ol=101,Bl=102,zl=103,Vl=104,kl=200,Gl=201,Hl=202,Wl=203,tr=204,nr=205,Xl=206,ql=207,Yl=208,Zl=209,Jl=210,$l=211,Kl=212,Ql=213,jl=214,ir=0,sr=1,rr=2,ni=3,ar=4,or=5,lr=6,cr=7,vo=0,ec=1,tc=2,tn=0,yo=1,Mo=2,So=3,gs=4,bo=5,To=6,Ao=7;var Eo=300,Hn=301,ai=302,Nr=303,Ur=304,_s=306,ii=1e3,ln=1001,hr=1002,yt=1003,nc=1004;var xs=1005;var St=1006,Fr=1007;var Wn=1008;var Ut=1009,wo=1010,Co=1011,Oi=1012,Or=1013,nn=1014,Zt=1015,pn=1016,Br=1017,zr=1018,Bi=1020,Ro=35902,Io=35899,Po=1021,Lo=1022,Jt=1023,cn=1026,Xn=1027,Vr=1028,kr=1029,qn=1030,Gr=1031;var Hr=1033,vs=33776,ys=33777,Ms=33778,Ss=33779,Wr=35840,Xr=35841,qr=35842,Yr=35843,Zr=36196,Jr=37492,$r=37496,Kr=37488,Qr=37489,bs=37490,jr=37491,ea=37808,ta=37809,na=37810,ia=37811,sa=37812,ra=37813,aa=37814,oa=37815,la=37816,ca=37817,ha=37818,ua=37819,da=37820,fa=37821,pa=36492,ma=36494,ga=36495,_a=36283,xa=36284,Ts=36285,va=36286;var $i=2300,ur=2301,er=2302,so=2303,ro=2400,ao=2401,oo=2402;var ic=3200;var ya=0,sc=1,wn="",Lt="srgb",Ki="srgb-linear",Qi="linear",nt="srgb";var jn=7680;var lo=519,rc=512,ac=513,oc=514,Ma=515,lc=516,cc=517,Sa=518,hc=519,co=35044,Do=35048;var No="300 es",jt=2e3,wi=2001;function hh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function uh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ji(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uc(){let i=ji("canvas");return i.style.display="block",i}var ul={},Ci=null;function Uo(...i){let e="THREE."+i.shift();Ci?Ci("log",e,...i):console.log(e,...i)}function dc(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Le(...i){i=dc(i);let e="THREE."+i.shift();if(Ci)Ci("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ne(...i){i=dc(i);let e="THREE."+i.shift();if(Ci)Ci("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function dr(...i){let e=i.join(" ");e in ul||(ul[e]=!0,Le(...i))}function fc(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var pc={[ir]:sr,[rr]:lr,[ar]:cr,[ni]:or,[sr]:ir,[lr]:rr,[cr]:ar,[or]:ni},hn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Et=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Na=Math.PI/180,fr=180/Math.PI;function As(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Et[i&255]+Et[i>>8&255]+Et[i>>16&255]+Et[i>>24&255]+"-"+Et[e&255]+Et[e>>8&255]+"-"+Et[e>>16&15|64]+Et[e>>24&255]+"-"+Et[t&63|128]+Et[t>>8&255]+"-"+Et[t>>16&255]+Et[t>>24&255]+Et[n&255]+Et[n>>8&255]+Et[n>>16&255]+Et[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function dh(i,e){return(i%e+e)%e}function Ua(i,e,t){return(1-t)*i+t*e}function Hi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var et=class i{static{i.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],p=n[s+3],h=r[a+0],m=r[a+1],v=r[a+2],S=r[a+3];if(p!==S||l!==h||c!==m||u!==v){let f=l*h+c*m+u*v+p*S;f<0&&(h=-h,m=-m,v=-v,S=-S,f=-f);let d=1-o;if(f<.9995){let M=Math.acos(f),b=Math.sin(M);d=Math.sin(d*M)/b,o=Math.sin(o*M)/b,l=l*d+h*o,c=c*d+m*o,u=u*d+v*o,p=p*d+S*o}else{l=l*d+h*o,c=c*d+m*o,u=u*d+v*o,p=p*d+S*o;let M=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=M,c*=M,u*=M,p*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],p=r[a],h=r[a+1],m=r[a+2],v=r[a+3];return e[t]=o*v+u*p+l*m-c*h,e[t+1]=l*v+u*h+c*p-o*m,e[t+2]=c*v+u*m+o*h-l*p,e[t+3]=u*v-o*p-l*h-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),p=o(r/2),h=l(n/2),m=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=h*u*p+c*m*v,this._y=c*m*p-h*u*v,this._z=c*u*v+h*m*p,this._w=c*u*p-h*m*v;break;case"YXZ":this._x=h*u*p+c*m*v,this._y=c*m*p-h*u*v,this._z=c*u*v-h*m*p,this._w=c*u*p+h*m*v;break;case"ZXY":this._x=h*u*p-c*m*v,this._y=c*m*p+h*u*v,this._z=c*u*v+h*m*p,this._w=c*u*p-h*m*v;break;case"ZYX":this._x=h*u*p-c*m*v,this._y=c*m*p+h*u*v,this._z=c*u*v-h*m*p,this._w=c*u*p+h*m*v;break;case"YZX":this._x=h*u*p+c*m*v,this._y=c*m*p+h*u*v,this._z=c*u*v-h*m*p,this._w=c*u*p-h*m*v;break;case"XZY":this._x=h*u*p-c*m*v,this._y=c*m*p-h*u*v,this._z=c*u*v+h*m*p,this._w=c*u*p+h*m*v;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],p=t[10],h=n+o+p;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>p){let m=2*Math.sqrt(1+n-o-p);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>p){let m=2*Math.sqrt(1+o-n-p);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+p-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{static{i.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),p=2*(r*n-a*t);return this.x=t+l*c+a*p-o*u,this.y=n+l*u+o*c-r*p,this.z=s+l*p+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fa.copy(this).projectOnVector(e),this.sub(Fa)}reflect(e){return this.sub(Fa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fa=new O,dl=new Rt,ze=class i{static{i.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],p=n[7],h=n[2],m=n[5],v=n[8],S=s[0],f=s[3],d=s[6],M=s[1],b=s[4],T=s[7],I=s[2],A=s[5],P=s[8];return r[0]=a*S+o*M+l*I,r[3]=a*f+o*b+l*A,r[6]=a*d+o*T+l*P,r[1]=c*S+u*M+p*I,r[4]=c*f+u*b+p*A,r[7]=c*d+u*T+p*P,r[2]=h*S+m*M+v*I,r[5]=h*f+m*b+v*A,r[8]=h*d+m*T+v*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],p=u*a-o*c,h=o*l-u*r,m=c*r-a*l,v=t*p+n*h+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/v;return e[0]=p*S,e[1]=(s*c-u*n)*S,e[2]=(o*n-s*a)*S,e[3]=h*S,e[4]=(u*t-s*l)*S,e[5]=(s*r-o*t)*S,e[6]=m*S,e[7]=(n*l-c*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Oa.makeScale(e,t)),this}rotate(e){return this.premultiply(Oa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Oa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Oa=new ze,fl=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pl=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fh(){let i={enabled:!0,workingColorSpace:Ki,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===nt&&(s.r=bn(s.r),s.g=bn(s.g),s.b=bn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===nt&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wn?Qi:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return dr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return dr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ki]:{primaries:e,whitePoint:n,transfer:Qi,toXYZ:fl,fromXYZ:pl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:nt,toXYZ:fl,fromXYZ:pl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),i}var Je=fh();function bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ei(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fi,pr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fi===void 0&&(fi=ji("canvas")),fi.width=e.width,fi.height=e.height;let s=fi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=fi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ji("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bn(t[n]/255)*255):t[n]=bn(t[n]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ph=0,Ri=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ph++}),this.uuid=As(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ba(s[a].image)):r.push(Ba(s[a]))}else r=Ba(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ba(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}var mh=0,za=new O,bt=class i extends hn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ln,s=ln,r=St,a=Wn,o=Jt,l=Ut,c=i.DEFAULT_ANISOTROPY,u=wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mh++}),this.uuid=As(),this.name="",this.source=new Ri(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(za).x}get height(){return this.source.getSize(za).y}get depth(){return this.source.getSize(za).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Eo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ii:e.x=e.x-Math.floor(e.x);break;case ln:e.x=e.x<0?0:1;break;case hr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ii:e.y=e.y-Math.floor(e.y);break;case ln:e.y=e.y<0?0:1;break;case hr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bt.DEFAULT_IMAGE=null;bt.DEFAULT_MAPPING=Eo;bt.DEFAULT_ANISOTROPY=1;var ut=class i{static{i.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],p=l[8],h=l[1],m=l[5],v=l[9],S=l[2],f=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(p-S)<.01&&Math.abs(v-f)<.01){if(Math.abs(u+h)<.1&&Math.abs(p+S)<.1&&Math.abs(v+f)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,T=(m+1)/2,I=(d+1)/2,A=(u+h)/4,P=(p+S)/4,_=(v+f)/4;return b>T&&b>I?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=A/n,r=P/n):T>I?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=A/s,r=_/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=P/r,s=_/r),this.set(n,s,r,t),this}let M=Math.sqrt((f-v)*(f-v)+(p-S)*(p-S)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(f-v)/M,this.y=(p-S)/M,this.z=(h-u)/M,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mr=class extends hn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:St,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new bt(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:St,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ri(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}},zt=class extends mr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},es=class extends bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var gr=class extends bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lt=class i{static{i.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,u,p,h,m,v,S,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,p,h,m,v,S,f)}set(e,t,n,s,r,a,o,l,c,u,p,h,m,v,S,f){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=p,d[14]=h,d[3]=m,d[7]=v,d[11]=S,d[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,s=1/pi.setFromMatrixColumn(e,0).length(),r=1/pi.setFromMatrixColumn(e,1).length(),a=1/pi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let h=a*u,m=a*p,v=o*u,S=o*p;t[0]=l*u,t[4]=-l*p,t[8]=c,t[1]=m+v*c,t[5]=h-S*c,t[9]=-o*l,t[2]=S-h*c,t[6]=v+m*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,m=l*p,v=c*u,S=c*p;t[0]=h+S*o,t[4]=v*o-m,t[8]=a*c,t[1]=a*p,t[5]=a*u,t[9]=-o,t[2]=m*o-v,t[6]=S+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,m=l*p,v=c*u,S=c*p;t[0]=h-S*o,t[4]=-a*p,t[8]=v+m*o,t[1]=m+v*o,t[5]=a*u,t[9]=S-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,m=a*p,v=o*u,S=o*p;t[0]=l*u,t[4]=v*c-m,t[8]=h*c+S,t[1]=l*p,t[5]=S*c+h,t[9]=m*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,m=a*c,v=o*l,S=o*c;t[0]=l*u,t[4]=S-h*p,t[8]=v*p+m,t[1]=p,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*p+v,t[10]=h-S*p}else if(e.order==="XZY"){let h=a*l,m=a*c,v=o*l,S=o*c;t[0]=l*u,t[4]=-p,t[8]=c*u,t[1]=h*p+S,t[5]=a*u,t[9]=m*p-v,t[2]=v*p-m,t[6]=o*u,t[10]=S*p+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gh,e,_h)}lookAt(e,t,n){let s=this.elements;return Ot.subVectors(e,t),Ot.lengthSq()===0&&(Ot.z=1),Ot.normalize(),Pn.crossVectors(n,Ot),Pn.lengthSq()===0&&(Math.abs(n.z)===1?Ot.x+=1e-4:Ot.z+=1e-4,Ot.normalize(),Pn.crossVectors(n,Ot)),Pn.normalize(),Ds.crossVectors(Ot,Pn),s[0]=Pn.x,s[4]=Ds.x,s[8]=Ot.x,s[1]=Pn.y,s[5]=Ds.y,s[9]=Ot.y,s[2]=Pn.z,s[6]=Ds.z,s[10]=Ot.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],p=n[5],h=n[9],m=n[13],v=n[2],S=n[6],f=n[10],d=n[14],M=n[3],b=n[7],T=n[11],I=n[15],A=s[0],P=s[4],_=s[8],E=s[12],N=s[1],w=s[5],U=s[9],X=s[13],H=s[2],D=s[6],V=s[10],k=s[14],$=s[3],te=s[7],ne=s[11],ye=s[15];return r[0]=a*A+o*N+l*H+c*$,r[4]=a*P+o*w+l*D+c*te,r[8]=a*_+o*U+l*V+c*ne,r[12]=a*E+o*X+l*k+c*ye,r[1]=u*A+p*N+h*H+m*$,r[5]=u*P+p*w+h*D+m*te,r[9]=u*_+p*U+h*V+m*ne,r[13]=u*E+p*X+h*k+m*ye,r[2]=v*A+S*N+f*H+d*$,r[6]=v*P+S*w+f*D+d*te,r[10]=v*_+S*U+f*V+d*ne,r[14]=v*E+S*X+f*k+d*ye,r[3]=M*A+b*N+T*H+I*$,r[7]=M*P+b*w+T*D+I*te,r[11]=M*_+b*U+T*V+I*ne,r[15]=M*E+b*X+T*k+I*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],p=e[6],h=e[10],m=e[14],v=e[3],S=e[7],f=e[11],d=e[15],M=l*m-c*h,b=o*m-c*p,T=o*h-l*p,I=a*m-c*u,A=a*h-l*u,P=a*p-o*u;return t*(S*M-f*b+d*T)-n*(v*M-f*I+d*A)+s*(v*b-S*I+d*P)-r*(v*T-S*A+f*P)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],p=e[9],h=e[10],m=e[11],v=e[12],S=e[13],f=e[14],d=e[15],M=t*o-n*a,b=t*l-s*a,T=t*c-r*a,I=n*l-s*o,A=n*c-r*o,P=s*c-r*l,_=u*S-p*v,E=u*f-h*v,N=u*d-m*v,w=p*f-h*S,U=p*d-m*S,X=h*d-m*f,H=M*X-b*U+T*w+I*N-A*E+P*_;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/H;return e[0]=(o*X-l*U+c*w)*D,e[1]=(s*U-n*X-r*w)*D,e[2]=(S*P-f*A+d*I)*D,e[3]=(h*A-p*P-m*I)*D,e[4]=(l*N-a*X-c*E)*D,e[5]=(t*X-s*N+r*E)*D,e[6]=(f*T-v*P-d*b)*D,e[7]=(u*P-h*T+m*b)*D,e[8]=(a*U-o*N+c*_)*D,e[9]=(n*N-t*U-r*_)*D,e[10]=(v*A-S*T+d*M)*D,e[11]=(p*T-u*A-m*M)*D,e[12]=(o*E-a*w-l*_)*D,e[13]=(t*w-n*E+s*_)*D,e[14]=(S*b-v*I-f*M)*D,e[15]=(u*I-p*b+h*M)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,p=o+o,h=r*c,m=r*u,v=r*p,S=a*u,f=a*p,d=o*p,M=l*c,b=l*u,T=l*p,I=n.x,A=n.y,P=n.z;return s[0]=(1-(S+d))*I,s[1]=(m+T)*I,s[2]=(v-b)*I,s[3]=0,s[4]=(m-T)*A,s[5]=(1-(h+d))*A,s[6]=(f+M)*A,s[7]=0,s[8]=(v+b)*P,s[9]=(f-M)*P,s[10]=(1-(h+S))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let a=pi.set(s[0],s[1],s[2]).length(),o=pi.set(s[4],s[5],s[6]).length(),l=pi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),$t.copy(this);let c=1/a,u=1/o,p=1/l;return $t.elements[0]*=c,$t.elements[1]*=c,$t.elements[2]*=c,$t.elements[4]*=u,$t.elements[5]*=u,$t.elements[6]*=u,$t.elements[8]*=p,$t.elements[9]*=p,$t.elements[10]*=p,t.setFromRotationMatrix($t),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=jt,l=!1){let c=this.elements,u=2*r/(t-e),p=2*r/(n-s),h=(t+e)/(t-e),m=(n+s)/(n-s),v,S;if(l)v=r/(a-r),S=a*r/(a-r);else if(o===jt)v=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===wi)v=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=p,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=jt,l=!1){let c=this.elements,u=2/(t-e),p=2/(n-s),h=-(t+e)/(t-e),m=-(n+s)/(n-s),v,S;if(l)v=1/(a-r),S=a/(a-r);else if(o===jt)v=-2/(a-r),S=-(a+r)/(a-r);else if(o===wi)v=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=p,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=v,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pi=new O,$t=new lt,gh=new O(0,0,0),_h=new O(1,1,1),Pn=new O,Ds=new O,Ot=new O,ml=new lt,gl=new Rt,Vt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],p=s[2],h=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ml.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ml,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gl.setFromEuler(this),this.setFromQuaternion(gl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vt.DEFAULT_ORDER="XYZ";var ts=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xh=0,_l=new O,mi=new Rt,xn=new lt,Ns=new O,Wi=new O,vh=new O,yh=new Rt,xl=new O(1,0,0),vl=new O(0,1,0),yl=new O(0,0,1),Ml={type:"added"},Mh={type:"removed"},gi={type:"childadded",child:null},Va={type:"childremoved",child:null},It=class i extends hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xh++}),this.uuid=As(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new Vt,n=new Rt,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new ze}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mi.setFromAxisAngle(e,t),this.quaternion.multiply(mi),this}rotateOnWorldAxis(e,t){return mi.setFromAxisAngle(e,t),this.quaternion.premultiply(mi),this}rotateX(e){return this.rotateOnAxis(xl,e)}rotateY(e){return this.rotateOnAxis(vl,e)}rotateZ(e){return this.rotateOnAxis(yl,e)}translateOnAxis(e,t){return _l.copy(e).applyQuaternion(this.quaternion),this.position.add(_l.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xl,e)}translateY(e){return this.translateOnAxis(vl,e)}translateZ(e){return this.translateOnAxis(yl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ns.copy(e):Ns.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Wi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(Wi,Ns,this.up):xn.lookAt(Ns,Wi,this.up),this.quaternion.setFromRotationMatrix(xn),s&&(xn.extractRotation(s.matrixWorld),mi.setFromRotationMatrix(xn),this.quaternion.premultiply(mi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ml),gi.child=e,this.dispatchEvent(gi),gi.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mh),Va.child=e,this.dispatchEvent(Va),Va.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ml),gi.child=e,this.dispatchEvent(gi),gi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wi,e,vh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wi,yh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),p=a(e.shapes),h=a(e.skeletons),m=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};It.DEFAULT_UP=new O(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sh={type:"move"},Ii=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let S of e.hand.values()){let f=t.getJointPose(S,n),d=this._getHandJoint(c,S);f!==null&&(d.matrix.fromArray(f.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=f.radius),d.visible=f!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],h=u.position.distanceTo(p.position),m=.02,v=.005;c.inputState.pinching&&h>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sh)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ei;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},Us={h:0,s:0,l:0};function ka(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Je.workingColorSpace){if(e=dh(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ka(a,r,e+1/3),this.g=ka(a,r,e),this.b=ka(a,r,e-1/3)}return Je.colorSpaceToWorking(this,s),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let n=mc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}copyLinearToSRGB(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return Je.workingToColorSpace(wt.copy(this),e),Math.round($e(wt.r*255,0,255))*65536+Math.round($e(wt.g*255,0,255))*256+Math.round($e(wt.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(wt.copy(this),t);let n=wt.r,s=wt.g,r=wt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=u<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(wt.copy(this),t),e.r=wt.r,e.g=wt.g,e.b=wt.b,e}getStyle(e=Lt){Je.workingToColorSpace(wt.copy(this),e);let t=wt.r,n=wt.g,s=wt.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ln),this.setHSL(Ln.h+e,Ln.s+t,Ln.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ln),e.getHSL(Us);let n=Ua(Ln.h,Us.h,t),s=Ua(Ln.s,Us.s,t),r=Ua(Ln.l,Us.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wt=new Oe;Oe.NAMES=mc;var ns=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Oe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Pi=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vt,this.environmentIntensity=1,this.environmentRotation=new Vt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Kt=new O,vn=new O,Ga=new O,yn=new O,_i=new O,xi=new O,Sl=new O,Ha=new O,Wa=new O,Xa=new O,qa=new ut,Ya=new ut,Za=new ut,On=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Kt.subVectors(e,t),s.cross(Kt);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Kt.subVectors(s,t),vn.subVectors(n,t),Ga.subVectors(e,t);let a=Kt.dot(Kt),o=Kt.dot(vn),l=Kt.dot(Ga),c=vn.dot(vn),u=vn.dot(Ga),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let h=1/p,m=(c*l-o*u)*h,v=(a*u-o*l)*h;return r.set(1-m-v,v,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,yn)===null?!1:yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yn.x),l.addScaledVector(a,yn.y),l.addScaledVector(o,yn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return qa.setScalar(0),Ya.setScalar(0),Za.setScalar(0),qa.fromBufferAttribute(e,t),Ya.fromBufferAttribute(e,n),Za.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(qa,r.x),a.addScaledVector(Ya,r.y),a.addScaledVector(Za,r.z),a}static isFrontFacing(e,t,n,s){return Kt.subVectors(n,t),vn.subVectors(e,t),Kt.cross(vn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kt.subVectors(this.c,this.b),vn.subVectors(this.a,this.b),Kt.cross(vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;_i.subVectors(s,n),xi.subVectors(r,n),Ha.subVectors(e,n);let l=_i.dot(Ha),c=xi.dot(Ha);if(l<=0&&c<=0)return t.copy(n);Wa.subVectors(e,s);let u=_i.dot(Wa),p=xi.dot(Wa);if(u>=0&&p<=u)return t.copy(s);let h=l*p-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(_i,a);Xa.subVectors(e,r);let m=_i.dot(Xa),v=xi.dot(Xa);if(v>=0&&m<=v)return t.copy(r);let S=m*c-l*v;if(S<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(xi,o);let f=u*v-m*p;if(f<=0&&p-u>=0&&m-v>=0)return Sl.subVectors(r,s),o=(p-u)/(p-u+(m-v)),t.copy(s).addScaledVector(Sl,o);let d=1/(f+S+h);return a=S*d,o=h*d,t.copy(n).addScaledVector(_i,a).addScaledVector(xi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},un=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Qt):Qt.fromBufferAttribute(r,a),Qt.applyMatrix4(e.matrixWorld),this.expandByPoint(Qt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fs.copy(n.boundingBox)),Fs.applyMatrix4(e.matrixWorld),this.union(Fs)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qt),Qt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xi),Os.subVectors(this.max,Xi),vi.subVectors(e.a,Xi),yi.subVectors(e.b,Xi),Mi.subVectors(e.c,Xi),Dn.subVectors(yi,vi),Nn.subVectors(Mi,yi),Jn.subVectors(vi,Mi);let t=[0,-Dn.z,Dn.y,0,-Nn.z,Nn.y,0,-Jn.z,Jn.y,Dn.z,0,-Dn.x,Nn.z,0,-Nn.x,Jn.z,0,-Jn.x,-Dn.y,Dn.x,0,-Nn.y,Nn.x,0,-Jn.y,Jn.x,0];return!Ja(t,vi,yi,Mi,Os)||(t=[1,0,0,0,1,0,0,0,1],!Ja(t,vi,yi,Mi,Os))?!1:(Bs.crossVectors(Dn,Nn),t=[Bs.x,Bs.y,Bs.z],Ja(t,vi,yi,Mi,Os))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Mn=[new O,new O,new O,new O,new O,new O,new O,new O],Qt=new O,Fs=new un,vi=new O,yi=new O,Mi=new O,Dn=new O,Nn=new O,Jn=new O,Xi=new O,Os=new O,Bs=new O,$n=new O;function Ja(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){$n.fromArray(i,r);let o=s.x*Math.abs($n.x)+s.y*Math.abs($n.y)+s.z*Math.abs($n.z),l=e.dot($n),c=t.dot($n),u=n.dot($n);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var gt=new O,zs=new et,bh=0,Nt=class extends hn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=co,this.updateRanges=[],this.gpuType=Zt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zs.fromBufferAttribute(this,t),zs.applyMatrix3(e),this.setXY(t,zs.x,zs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix3(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix4(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyNormalMatrix(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.transformDirection(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array),r=Dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==co&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var is=class extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ss=class extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xt=class extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Th=new un,qi=new O,$a=new O,zn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Th.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qi.subVectors(e,this.center);let t=qi.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(qi,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($a.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qi.copy(e.center).add($a)),this.expandByPoint(qi.copy(e.center).sub($a))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ah=0,Wt=new lt,Ka=new It,Si=new O,Bt=new un,Yi=new un,vt=new O,dn=class i extends hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=As(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hh(e)?ss:is)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wt.makeRotationFromQuaternion(e),this.applyMatrix4(Wt),this}rotateX(e){return Wt.makeRotationX(e),this.applyMatrix4(Wt),this}rotateY(e){return Wt.makeRotationY(e),this.applyMatrix4(Wt),this}rotateZ(e){return Wt.makeRotationZ(e),this.applyMatrix4(Wt),this}translate(e,t,n){return Wt.makeTranslation(e,t,n),this.applyMatrix4(Wt),this}scale(e,t,n){return Wt.makeScale(e,t,n),this.applyMatrix4(Wt),this}lookAt(e){return Ka.lookAt(e),Ka.updateMatrix(),this.applyMatrix4(Ka.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Si).negate(),this.translate(Si.x,Si.y,Si.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Bt.setFromBufferAttribute(r),this.morphTargetsRelative?(vt.addVectors(this.boundingBox.min,Bt.min),this.boundingBox.expandByPoint(vt),vt.addVectors(this.boundingBox.max,Bt.max),this.boundingBox.expandByPoint(vt)):(this.boundingBox.expandByPoint(Bt.min),this.boundingBox.expandByPoint(Bt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Bt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Yi.setFromBufferAttribute(o),this.morphTargetsRelative?(vt.addVectors(Bt.min,Yi.min),Bt.expandByPoint(vt),vt.addVectors(Bt.max,Yi.max),Bt.expandByPoint(vt)):(Bt.expandByPoint(Yi.min),Bt.expandByPoint(Yi.max))}Bt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)vt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)vt.fromBufferAttribute(o,c),l&&(Si.fromBufferAttribute(e,c),vt.add(Si)),s=Math.max(s,n.distanceToSquared(vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let _=0;_<n.count;_++)o[_]=new O,l[_]=new O;let c=new O,u=new O,p=new O,h=new et,m=new et,v=new et,S=new O,f=new O;function d(_,E,N){c.fromBufferAttribute(n,_),u.fromBufferAttribute(n,E),p.fromBufferAttribute(n,N),h.fromBufferAttribute(r,_),m.fromBufferAttribute(r,E),v.fromBufferAttribute(r,N),u.sub(c),p.sub(c),m.sub(h),v.sub(h);let w=1/(m.x*v.y-v.x*m.y);isFinite(w)&&(S.copy(u).multiplyScalar(v.y).addScaledVector(p,-m.y).multiplyScalar(w),f.copy(p).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(w),o[_].add(S),o[E].add(S),o[N].add(S),l[_].add(f),l[E].add(f),l[N].add(f))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let _=0,E=M.length;_<E;++_){let N=M[_],w=N.start,U=N.count;for(let X=w,H=w+U;X<H;X+=3)d(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let b=new O,T=new O,I=new O,A=new O;function P(_){I.fromBufferAttribute(s,_),A.copy(I);let E=o[_];b.copy(E),b.sub(I.multiplyScalar(I.dot(E))).normalize(),T.crossVectors(A,E);let w=T.dot(l[_])<0?-1:1;a.setXYZW(_,b.x,b.y,b.z,w)}for(let _=0,E=M.length;_<E;++_){let N=M[_],w=N.start,U=N.count;for(let X=w,H=w+U;X<H;X+=3)P(e.getX(X+0)),P(e.getX(X+1)),P(e.getX(X+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,u=new O,p=new O;if(e)for(let h=0,m=e.count;h<m;h+=3){let v=e.getX(h+0),S=e.getX(h+1),f=e.getX(h+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,f),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,f),o.add(u),l.add(u),c.add(u),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let h=0,m=t.count;h<m;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vt.fromBufferAttribute(e,t),vt.normalize(),e.setXYZ(t,vt.x,vt.y,vt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,p=o.normalized,h=new c.constructor(l.length*u),m=0,v=0;for(let S=0,f=l.length;S<f;S++){o.isInterleavedBufferAttribute?m=l[S]*o.data.stride+o.offset:m=l[S]*u;for(let d=0;d<u;d++)h[v++]=c[m++]}return new Nt(h,u,p)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,p=c.length;u<p;u++){let h=c[u],m=e(h,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,h=c.length;p<h;p++){let m=c[p];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],p=r[c];for(let h=0,m=p.length;h<m;h++)u.push(p[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Eh=0,An=class extends hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=As(),this.name="",this.type="Material",this.blending=ti,this.side=Tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tr,this.blendDst=nr,this.blendEquation=Bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=ni,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jn,this.stencilZFail=jn,this.stencilZPass=jn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ti&&(n.blending=this.blending),this.side!==Tn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==tr&&(n.blendSrc=this.blendSrc),this.blendDst!==nr&&(n.blendDst=this.blendDst),this.blendEquation!==Bn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ni&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==jn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==jn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==jn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Sn=new O,Qa=new O,Vs=new O,Un=new O,ja=new O,ks=new O,eo=new O,_r=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Sn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Sn.copy(this.origin).addScaledVector(this.direction,t),Sn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Qa.copy(e).add(t).multiplyScalar(.5),Vs.copy(t).sub(e).normalize(),Un.copy(this.origin).sub(Qa);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Vs),o=Un.dot(this.direction),l=-Un.dot(Vs),c=Un.lengthSq(),u=Math.abs(1-a*a),p,h,m,v;if(u>0)if(p=a*l-o,h=a*o-l,v=r*u,p>=0)if(h>=-v)if(h<=v){let S=1/u;p*=S,h*=S,m=p*(p+a*h+2*o)+h*(a*p+h+2*l)+c}else h=r,p=Math.max(0,-(a*h+o)),m=-p*p+h*(h+2*l)+c;else h=-r,p=Math.max(0,-(a*h+o)),m=-p*p+h*(h+2*l)+c;else h<=-v?(p=Math.max(0,-(-a*r+o)),h=p>0?-r:Math.min(Math.max(-r,-l),r),m=-p*p+h*(h+2*l)+c):h<=v?(p=0,h=Math.min(Math.max(-r,-l),r),m=h*(h+2*l)+c):(p=Math.max(0,-(a*r+o)),h=p>0?r:Math.min(Math.max(-r,-l),r),m=-p*p+h*(h+2*l)+c);else h=a>0?-r:r,p=Math.max(0,-(a*h+o)),m=-p*p+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Qa).addScaledVector(Vs,h),m}intersectSphere(e,t){Sn.subVectors(e.center,this.origin);let n=Sn.dot(this.direction),s=Sn.dot(Sn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-h.z)*p,l=(e.max.z-h.z)*p):(o=(e.max.z-h.z)*p,l=(e.min.z-h.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Sn)!==null}intersectTriangle(e,t,n,s,r){ja.subVectors(t,e),ks.subVectors(n,e),eo.crossVectors(ja,ks);let a=this.direction.dot(eo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Un.subVectors(this.origin,e);let l=o*this.direction.dot(ks.crossVectors(Un,ks));if(l<0)return null;let c=o*this.direction.dot(ja.cross(Un));if(c<0||l+c>a)return null;let u=-o*Un.dot(eo);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},en=class extends An{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.combine=vo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bl=new lt,Kn=new _r,Gs=new zn,Tl=new O,Hs=new O,Ws=new O,Xs=new O,to=new O,qs=new O,Al=new O,Ys=new O,Mt=class extends It{constructor(e=new dn,t=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){qs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],p=r[l];u!==0&&(to.fromBufferAttribute(p,e),a?qs.addScaledVector(to,u):qs.addScaledVector(to.sub(t),u))}t.add(qs)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gs.copy(n.boundingSphere),Gs.applyMatrix4(r),Kn.copy(e.ray).recast(e.near),!(Gs.containsPoint(Kn.origin)===!1&&(Kn.intersectSphere(Gs,Tl)===null||Kn.origin.distanceToSquared(Tl)>(e.far-e.near)**2))&&(bl.copy(r).invert(),Kn.copy(e.ray).applyMatrix4(bl),!(n.boundingBox!==null&&Kn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Kn)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,h=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,S=h.length;v<S;v++){let f=h[v],d=a[f.materialIndex],M=Math.max(f.start,m.start),b=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let T=M,I=b;T<I;T+=3){let A=o.getX(T),P=o.getX(T+1),_=o.getX(T+2);s=Zs(this,d,e,n,c,u,p,A,P,_),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),S=Math.min(o.count,m.start+m.count);for(let f=v,d=S;f<d;f+=3){let M=o.getX(f),b=o.getX(f+1),T=o.getX(f+2);s=Zs(this,a,e,n,c,u,p,M,b,T),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,S=h.length;v<S;v++){let f=h[v],d=a[f.materialIndex],M=Math.max(f.start,m.start),b=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let T=M,I=b;T<I;T+=3){let A=T,P=T+1,_=T+2;s=Zs(this,d,e,n,c,u,p,A,P,_),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),S=Math.min(l.count,m.start+m.count);for(let f=v,d=S;f<d;f+=3){let M=f,b=f+1,T=f+2;s=Zs(this,a,e,n,c,u,p,M,b,T),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function wh(i,e,t,n,s,r,a,o){let l;if(e.side===Tt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Tn,o),l===null)return null;Ys.copy(o),Ys.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ys);return c<t.near||c>t.far?null:{distance:c,point:Ys.clone(),object:i}}function Zs(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Hs),i.getVertexPosition(l,Ws),i.getVertexPosition(c,Xs);let u=wh(i,e,t,n,Hs,Ws,Xs,Al);if(u){let p=new O;On.getBarycoord(Al,Hs,Ws,Xs,p),s&&(u.uv=On.getInterpolatedAttribute(s,o,l,c,p,new et)),r&&(u.uv1=On.getInterpolatedAttribute(r,o,l,c,p,new et)),a&&(u.normal=On.getInterpolatedAttribute(a,o,l,c,p,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new O,materialIndex:0};On.getNormal(Hs,Ws,Xs,h.normal),u.face=h,u.barycoord=p}return u}var rs=class extends bt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=yt,u=yt,p,h){super(null,a,o,l,c,u,s,r,p,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var as=class extends Nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bi=new lt,El=new lt,Js=[],wl=new un,Ch=new lt,Zi=new Mt,Ji=new zn,Li=class extends Mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new as(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ch)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bi),wl.copy(e.boundingBox).applyMatrix4(bi),this.boundingBox.union(wl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bi),Ji.copy(e.boundingSphere).applyMatrix4(bi),this.boundingSphere.union(Ji)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Zi.geometry=this.geometry,Zi.material=this.material,Zi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ji.copy(this.boundingSphere),Ji.applyMatrix4(n),e.ray.intersectsSphere(Ji)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,bi),El.multiplyMatrices(n,bi),Zi.matrixWorld=El,Zi.raycast(e,Js);for(let a=0,o=Js.length;a<o;a++){let l=Js[a];l.instanceId=r,l.object=this,t.push(l)}Js.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new as(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new rs(new Float32Array(s*this.count),s,this.count,Vr,Zt));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},no=new O,Rh=new O,Ih=new ze,on=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=no.subVectors(n,t).cross(Rh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(no),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ih.getNormalMatrix(e),s=this.coplanarPoint(no).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qn=new zn,Ph=new et(.5,.5),$s=new O,Di=class{constructor(e=new on,t=new on,n=new on,s=new on,r=new on,a=new on){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jt,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],p=r[5],h=r[6],m=r[7],v=r[8],S=r[9],f=r[10],d=r[11],M=r[12],b=r[13],T=r[14],I=r[15];if(s[0].setComponents(c-a,m-u,d-v,I-M).normalize(),s[1].setComponents(c+a,m+u,d+v,I+M).normalize(),s[2].setComponents(c+o,m+p,d+S,I+b).normalize(),s[3].setComponents(c-o,m-p,d-S,I-b).normalize(),n)s[4].setComponents(l,h,f,T).normalize(),s[5].setComponents(c-l,m-h,d-f,I-T).normalize();else if(s[4].setComponents(c-l,m-h,d-f,I-T).normalize(),t===jt)s[5].setComponents(c+l,m+h,d+f,I+T).normalize();else if(t===wi)s[5].setComponents(l,h,f,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(e){Qn.center.set(0,0,0);let t=Ph.distanceTo(e.center);return Qn.radius=.7071067811865476+t,Qn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if($s.x=s.normal.x>0?e.max.x:e.min.x,$s.y=s.normal.y>0?e.max.y:e.min.y,$s.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($s)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var os=class extends bt{constructor(e=[],t=Hn,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ni=class extends bt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var En=class extends bt{constructor(e,t,n=nn,s,r,a,o=yt,l=yt,c,u=cn,p=1){if(u!==cn&&u!==Xn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:p};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ri(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},xr=class extends En{constructor(e,t=nn,n=Hn,s,r,a=yt,o=yt,l,c=cn){let u={width:e,height:e,depth:1},p=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ls=class extends bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},qt=class i extends dn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],p=[],h=0,m=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(p,2));function v(S,f,d,M,b,T,I,A,P,_,E){let N=T/P,w=I/_,U=T/2,X=I/2,H=A/2,D=P+1,V=_+1,k=0,$=0,te=new O;for(let ne=0;ne<V;ne++){let ye=ne*w-X;for(let be=0;be<D;be++){let Xe=be*N-U;te[S]=Xe*M,te[f]=ye*b,te[d]=H,c.push(te.x,te.y,te.z),te[S]=0,te[f]=0,te[d]=A>0?1:-1,u.push(te.x,te.y,te.z),p.push(be/P),p.push(1-ne/_),k+=1}}for(let ne=0;ne<_;ne++)for(let ye=0;ye<P;ye++){let be=h+ye+D*ne,Xe=h+ye+D*(ne+1),qe=h+(ye+1)+D*(ne+1),Ue=h+(ye+1)+D*ne;l.push(be,Xe,Ue),l.push(Xe,qe,Ue),$+=6}o.addGroup(m,$,E),m+=$,h+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var si=class i extends dn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,p=e/o,h=t/l,m=[],v=[],S=[],f=[];for(let d=0;d<u;d++){let M=d*h-a;for(let b=0;b<c;b++){let T=b*p-r;v.push(T,-M,0),S.push(0,0,1),f.push(b/o),f.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<o;M++){let b=M+c*d,T=M+c*(d+1),I=M+1+c*(d+1),A=M+1+c*d;m.push(b,T,A),m.push(T,I,A)}this.setIndex(m),this.setAttribute("position",new Xt(v,3)),this.setAttribute("normal",new Xt(S,3)),this.setAttribute("uv",new Xt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var cs=class extends An{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Oe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function oi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Cl(s))s.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Cl(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Pt(i){let e={};for(let t=0;t<i.length;t++){let n=oi(i[t]);for(let s in n)e[s]=n[s]}return e}function Cl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Lh(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Fo(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var gc={clone:oi,merge:Pt},Dh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kt=class extends An{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dh,this.fragmentShader=Nh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=oi(e.uniforms),this.uniformsGroups=Lh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},vr=class extends kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},hs=class extends An{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var yr=class extends An{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ic,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Mr=class extends An{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ks(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}var Vn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sr=class extends Vn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ro,endingEnd:ro}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ao:r=e,o=2*t-n;break;case oo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ao:a=e,l=2*n-t;break;case oo:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,m=this._weightNext,v=(n-t)/(s-t),S=v*v,f=S*v,d=-h*f+2*h*S-h*v,M=(1+h)*f+(-1.5-2*h)*S+(-.5+h)*v+1,b=(-1-m)*f+(1.5+m)*S+.5*v,T=m*f-m*S;for(let I=0;I!==o;++I)r[I]=d*a[u+I]+M*a[c+I]+b*a[l+I]+T*a[p+I];return r}},br=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),p=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*p+a[l+h]*u;return r}},Tr=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ar=class extends Vn{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.settings||this.DefaultSettings_,p=u.inTangents,h=u.outTangents;if(!p||!h){let S=(n-t)/(s-t),f=1-S;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*S;return r}let m=o*2,v=e-1;for(let S=0;S!==o;++S){let f=a[c+S],d=a[l+S],M=v*m+S*2,b=h[M],T=h[M+1],I=e*m+S*2,A=p[I],P=p[I+1],_=(n-t)/(s-t),E,N,w,U,X;for(let H=0;H<8;H++){E=_*_,N=E*_,w=1-_,U=w*w,X=U*w;let V=X*t+3*U*_*b+3*w*E*A+N*s-n;if(Math.abs(V)<1e-10)break;let k=3*U*(b-t)+6*w*_*(A-b)+3*E*(s-A);if(Math.abs(k)<1e-10)break;_=_-V/k,_=Math.max(0,Math.min(1,_))}r[S]=X*f+3*U*_*T+3*w*E*P+N*d}return r}},Gt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ks(t,this.TimeBufferType),this.values=Ks(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ks(e.times,Array),values:Ks(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Tr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new br(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ar(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case $i:t=this.InterpolantFactoryMethodDiscrete;break;case ur:t=this.InterpolantFactoryMethodLinear;break;case er:t=this.InterpolantFactoryMethodSmooth;break;case so:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Le("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $i;case this.InterpolantFactoryMethodLinear:return ur;case this.InterpolantFactoryMethodSmooth:return er;case this.InterpolantFactoryMethodBezier:return so}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ne("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ne("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&uh(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ne("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===er,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*n,h=p-n,m=p+n;for(let v=0;v!==n;++v){let S=t[p+v];if(S!==t[h+v]||S!==t[m+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*n,h=a*n;for(let m=0;m!==n;++m)t[h+m]=t[p+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Gt.prototype.ValueTypeName="";Gt.prototype.TimeBufferType=Float32Array;Gt.prototype.ValueBufferType=Float32Array;Gt.prototype.DefaultInterpolation=ur;var kn=class extends Gt{constructor(e,t,n){super(e,t,n)}};kn.prototype.ValueTypeName="bool";kn.prototype.ValueBufferType=Array;kn.prototype.DefaultInterpolation=$i;kn.prototype.InterpolantFactoryMethodLinear=void 0;kn.prototype.InterpolantFactoryMethodSmooth=void 0;var Er=class extends Gt{constructor(e,t,n,s){super(e,t,n,s)}};Er.prototype.ValueTypeName="color";var wr=class extends Gt{constructor(e,t,n,s){super(e,t,n,s)}};wr.prototype.ValueTypeName="number";var Cr=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Rt.slerpFlat(r,0,a,c-o,a,c,l);return r}},us=class extends Gt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Cr(this.times,this.values,this.getValueSize(),e)}};us.prototype.ValueTypeName="quaternion";us.prototype.InterpolantFactoryMethodSmooth=void 0;var Gn=class extends Gt{constructor(e,t,n){super(e,t,n)}};Gn.prototype.ValueTypeName="string";Gn.prototype.ValueBufferType=Array;Gn.prototype.DefaultInterpolation=$i;Gn.prototype.InterpolantFactoryMethodLinear=void 0;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var Rr=class extends Gt{constructor(e,t,n,s){super(e,t,n,s)}};Rr.prototype.ValueTypeName="vector";var Ir=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,h=c.length;p<h;p+=2){let m=c[p],v=c[p+1];if(m.global&&(m.lastIndex=0),m.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_c=new Ir,Pr=class{constructor(e){this.manager=e!==void 0?e:_c,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Pr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ds=class extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},fs=class extends ds{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},io=new lt,Rl=new O,Il=new O,ho=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.mapType=Ut,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Rl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rl),Il.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Il),t.updateMatrixWorld(),io.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(io,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===wi||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(io)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Qs=new O,js=new Rt,an=new O,ps=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=jt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Qs,js,an),an.x===1&&an.y===1&&an.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qs,js,an.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Qs,js,an),an.x===1&&an.y===1&&an.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qs,js,an.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fn=new O,Pl=new et,Ll=new et,Ct=class extends ps{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Na*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(Na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fn.x,Fn.y).multiplyScalar(-e/Fn.z),Fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fn.x,Fn.y).multiplyScalar(-e/Fn.z)}getViewSize(e,t){return this.getViewBounds(e,Pl,Ll),t.subVectors(Ll,Pl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Na*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ui=class extends ps{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uo=class extends ho{constructor(){super(new Ui(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ms=class extends ds{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new uo}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ti=-90,Ai=1,Lr=class extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ct(Ti,Ai,e,t);s.layers=this.layers,this.add(s);let r=new Ct(Ti,Ai,e,t);r.layers=this.layers,this.add(r);let a=new Ct(Ti,Ai,e,t);a.layers=this.layers,this.add(a);let o=new Ct(Ti,Ai,e,t);o.layers=this.layers,this.add(o);let l=new Ct(Ti,Ai,e,t);l.layers=this.layers,this.add(l);let c=new Ct(Ti,Ai,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===jt)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===wi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,p=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=S,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(p,h,m),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Dr=class extends Ct{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Oo="\\[\\]\\.:\\/",Uh=new RegExp("["+Oo+"]","g"),Bo="[^"+Oo+"]",Fh="[^"+Oo.replace("\\.","")+"]",Oh=/((?:WC+[\/:])*)/.source.replace("WC",Bo),Bh=/(WCOD+)?/.source.replace("WCOD",Fh),zh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bo),Vh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bo),kh=new RegExp("^"+Oh+Bh+zh+Vh+"$"),Gh=["material","materials","bones","map"],fo=class{constructor(e,t,n){let s=n||ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ht=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Uh,"")}static parseTrackName(e){let t=kh.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gh.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ne("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ht.Composite=fo;ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray];ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vm=new Float32Array(1);var po=class i{static{i.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function zo(i,e,t,n){let s=Hh(n);switch(t){case Po:return i*e;case Vr:return i*e/s.components*s.byteLength;case kr:return i*e/s.components*s.byteLength;case qn:return i*e*2/s.components*s.byteLength;case Gr:return i*e*2/s.components*s.byteLength;case Lo:return i*e*3/s.components*s.byteLength;case Jt:return i*e*4/s.components*s.byteLength;case Hr:return i*e*4/s.components*s.byteLength;case vs:case ys:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ms:case Ss:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xr:case Yr:return Math.max(i,16)*Math.max(e,8)/4;case Wr:case qr:return Math.max(i,8)*Math.max(e,8)/2;case Zr:case Jr:case Kr:case Qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $r:case bs:case jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ta:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case na:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ia:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case sa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ra:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case aa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case oa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case la:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ca:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ha:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ua:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case da:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case pa:case ma:case ga:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _a:case xa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ts:case va:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hh(i){switch(i){case Ut:case wo:return{byteLength:1,components:1};case Oi:case Co:case pn:return{byteLength:2,components:1};case Br:case zr:return{byteLength:2,components:4};case nn:case Or:case Zt:return{byteLength:4,components:1};case Ro:case Io:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"184"}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="184");function Vc(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Xh(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,p=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,c){let u=l.array,p=l.updateRanges;if(i.bindBuffer(c,o),p.length===0)i.bufferSubData(c,0,u);else{p.sort((m,v)=>m.start-v.start);let h=0;for(let m=1;m<p.length;m++){let v=p[h],S=p[m];S.start<=v.start+v.count+1?v.count=Math.max(v.count,S.start+S.count-v.start):(++h,p[h]=S)}p.length=h+1;for(let m=0,v=p.length;m<v;m++){let S=p[m];i.bufferSubData(c,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var qh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yh=`#ifdef USE_ALPHAHASH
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
#endif`,Zh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$h=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qh=`#ifdef USE_AOMAP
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
#endif`,jh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eu=`#ifdef USE_BATCHING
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
#endif`,tu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,su=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ru=`#ifdef USE_IRIDESCENCE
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
#endif`,au=`#ifdef USE_BUMPMAP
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
#endif`,ou=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,du=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mu=`#define PI 3.141592653589793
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
} // validated`,gu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_u=`vec3 transformedNormal = objectNormal;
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
#endif`,xu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Su="gl_FragColor = linearToOutputTexel( gl_FragColor );",bu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tu=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Au=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Eu=`#ifdef USE_ENVMAP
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
#endif`,wu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cu=`#ifdef USE_ENVMAP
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
#endif`,Ru=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Iu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Du=`#ifdef USE_GRADIENTMAP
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
}`,Nu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Uu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ou=`uniform bool receiveShadow;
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
#endif
#include <lightprobes_pars_fragment>`,Bu=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,zu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ku=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,Wu=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
	vec3 f0 = material.specularColorBlended;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,Xu=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,qu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,Yu=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zu=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,Ju=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$u=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ku=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ju=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ed=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,td=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nd=`#if defined( USE_POINTS_UV )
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
#endif`,id=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ad=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,od=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ld=`#ifdef USE_MORPHTARGETS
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
#endif`,cd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ud=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,md=`#ifdef USE_NORMALMAP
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
#endif`,gd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_d=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Md=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Td=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ad=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ed=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,Rd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Id=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,Pd=`float getShadowMask() {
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
}`,Ld=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dd=`#ifdef USE_SKINNING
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
#endif`,Nd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ud=`#ifdef USE_SKINNING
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
#endif`,Fd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Od=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vd=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,kd=`#ifdef USE_TRANSMISSION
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
#endif`,Gd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yd=`uniform sampler2D t2D;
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
}`,Zd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jd=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$d=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qd=`#include <common>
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
}`,jd=`#if DEPTH_PACKING == 3200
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
}`,ef=`#define DISTANCE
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
}`,tf=`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,nf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rf=`uniform float scale;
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
}`,af=`uniform vec3 diffuse;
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
}`,of=`#include <common>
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
}`,lf=`uniform vec3 diffuse;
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
}`,cf=`#define LAMBERT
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
}`,hf=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,uf=`#define MATCAP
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
}`,df=`#define MATCAP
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
}`,ff=`#define NORMAL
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
}`,pf=`#define NORMAL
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
}`,mf=`#define PHONG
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
}`,gf=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,_f=`#define STANDARD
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
}`,xf=`#define STANDARD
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
}`,vf=`#define TOON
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
}`,yf=`#define TOON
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
}`,Mf=`uniform float size;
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
}`,Sf=`uniform vec3 diffuse;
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
}`,bf=`#include <common>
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
}`,Tf=`uniform vec3 color;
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
}`,Af=`uniform float rotation;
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
}`,Ef=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:qh,alphahash_pars_fragment:Yh,alphamap_fragment:Zh,alphamap_pars_fragment:Jh,alphatest_fragment:$h,alphatest_pars_fragment:Kh,aomap_fragment:Qh,aomap_pars_fragment:jh,batching_pars_vertex:eu,batching_vertex:tu,begin_vertex:nu,beginnormal_vertex:iu,bsdfs:su,iridescence_fragment:ru,bumpmap_pars_fragment:au,clipping_planes_fragment:ou,clipping_planes_pars_fragment:lu,clipping_planes_pars_vertex:cu,clipping_planes_vertex:hu,color_fragment:uu,color_pars_fragment:du,color_pars_vertex:fu,color_vertex:pu,common:mu,cube_uv_reflection_fragment:gu,defaultnormal_vertex:_u,displacementmap_pars_vertex:xu,displacementmap_vertex:vu,emissivemap_fragment:yu,emissivemap_pars_fragment:Mu,colorspace_fragment:Su,colorspace_pars_fragment:bu,envmap_fragment:Tu,envmap_common_pars_fragment:Au,envmap_pars_fragment:Eu,envmap_pars_vertex:wu,envmap_physical_pars_fragment:Bu,envmap_vertex:Cu,fog_vertex:Ru,fog_pars_vertex:Iu,fog_fragment:Pu,fog_pars_fragment:Lu,gradientmap_pars_fragment:Du,lightmap_pars_fragment:Nu,lights_lambert_fragment:Uu,lights_lambert_pars_fragment:Fu,lights_pars_begin:Ou,lights_toon_fragment:zu,lights_toon_pars_fragment:Vu,lights_phong_fragment:ku,lights_phong_pars_fragment:Gu,lights_physical_fragment:Hu,lights_physical_pars_fragment:Wu,lights_fragment_begin:Xu,lights_fragment_maps:qu,lights_fragment_end:Yu,lightprobes_pars_fragment:Zu,logdepthbuf_fragment:Ju,logdepthbuf_pars_fragment:$u,logdepthbuf_pars_vertex:Ku,logdepthbuf_vertex:Qu,map_fragment:ju,map_pars_fragment:ed,map_particle_fragment:td,map_particle_pars_fragment:nd,metalnessmap_fragment:id,metalnessmap_pars_fragment:sd,morphinstance_vertex:rd,morphcolor_vertex:ad,morphnormal_vertex:od,morphtarget_pars_vertex:ld,morphtarget_vertex:cd,normal_fragment_begin:hd,normal_fragment_maps:ud,normal_pars_fragment:dd,normal_pars_vertex:fd,normal_vertex:pd,normalmap_pars_fragment:md,clearcoat_normal_fragment_begin:gd,clearcoat_normal_fragment_maps:_d,clearcoat_pars_fragment:xd,iridescence_pars_fragment:vd,opaque_fragment:yd,packing:Md,premultiplied_alpha_fragment:Sd,project_vertex:bd,dithering_fragment:Td,dithering_pars_fragment:Ad,roughnessmap_fragment:Ed,roughnessmap_pars_fragment:wd,shadowmap_pars_fragment:Cd,shadowmap_pars_vertex:Rd,shadowmap_vertex:Id,shadowmask_pars_fragment:Pd,skinbase_vertex:Ld,skinning_pars_vertex:Dd,skinning_vertex:Nd,skinnormal_vertex:Ud,specularmap_fragment:Fd,specularmap_pars_fragment:Od,tonemapping_fragment:Bd,tonemapping_pars_fragment:zd,transmission_fragment:Vd,transmission_pars_fragment:kd,uv_pars_fragment:Gd,uv_pars_vertex:Hd,uv_vertex:Wd,worldpos_vertex:Xd,background_vert:qd,background_frag:Yd,backgroundCube_vert:Zd,backgroundCube_frag:Jd,cube_vert:$d,cube_frag:Kd,depth_vert:Qd,depth_frag:jd,distance_vert:ef,distance_frag:tf,equirect_vert:nf,equirect_frag:sf,linedashed_vert:rf,linedashed_frag:af,meshbasic_vert:of,meshbasic_frag:lf,meshlambert_vert:cf,meshlambert_frag:hf,meshmatcap_vert:uf,meshmatcap_frag:df,meshnormal_vert:ff,meshnormal_frag:pf,meshphong_vert:mf,meshphong_frag:gf,meshphysical_vert:_f,meshphysical_frag:xf,meshtoon_vert:vf,meshtoon_frag:yf,points_vert:Mf,points_frag:Sf,shadow_vert:bf,shadow_frag:Tf,sprite_vert:Af,sprite_frag:Ef},de={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new O},probesMax:{value:new O},probesResolution:{value:new O}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},gn={basic:{uniforms:Pt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Pt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Pt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Pt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Pt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Oe(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Pt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Pt([de.points,de.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Pt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Pt([de.common,de.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Pt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Pt([de.sprite,de.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distance:{uniforms:Pt([de.common,de.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distance_vert,fragmentShader:He.distance_frag},shadow:{uniforms:Pt([de.lights,de.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};gn.physical={uniforms:Pt([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var ba={r:0,b:0,g:0},wf=new lt,kc=new ze;kc.set(-1,0,0,0,1,0,0,0,1);function Cf(i,e,t,n,s,r){let a=new Oe(0),o=s===!0?0:1,l,c,u=null,p=0,h=null;function m(M){let b=M.isScene===!0?M.background:null;if(b&&b.isTexture){let T=M.backgroundBlurriness>0;b=e.get(b,T)}return b}function v(M){let b=!1,T=m(M);T===null?f(a,o):T&&T.isColor&&(f(T,1),b=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?t.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(M,b){let T=m(b);T&&(T.isCubeTexture||T.mapping===_s)?(c===void 0&&(c=new Mt(new qt(1,1,1),new kt({name:"BackgroundCubeMaterial",uniforms:oi(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:Tt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=T,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wf.makeRotationFromEuler(b.backgroundRotation)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(kc),c.material.toneMapped=Je.getTransfer(T.colorSpace)!==nt,(u!==T||p!==T.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=T,p=T.version,h=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Mt(new si(2,2),new kt({name:"BackgroundMaterial",uniforms:oi(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Je.getTransfer(T.colorSpace)!==nt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||p!==T.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=T,p=T.version,h=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function f(M,b){M.getRGB(ba,Fo(i)),t.buffers.color.setClear(ba.r,ba.g,ba.b,b,r)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),o=b,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,f(a,o)},render:v,addToRenderList:S,dispose:d}}function Rf(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(w,U,X,H,D){let V=!1,k=p(w,H,X,U);r!==k&&(r=k,c(r.object)),V=m(w,H,X,D),V&&v(w,H,X,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,T(w,U,X,H),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function p(w,U,X,H){let D=H.wireframe===!0,V=n[U.id];V===void 0&&(V={},n[U.id]=V);let k=w.isInstancedMesh===!0?w.id:0,$=V[k];$===void 0&&($={},V[k]=$);let te=$[X.id];te===void 0&&(te={},$[X.id]=te);let ne=te[D];return ne===void 0&&(ne=h(l()),te[D]=ne),ne}function h(w){let U=[],X=[],H=[];for(let D=0;D<t;D++)U[D]=0,X[D]=0,H[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:X,attributeDivisors:H,object:w,attributes:{},index:null}}function m(w,U,X,H){let D=r.attributes,V=U.attributes,k=0,$=X.getAttributes();for(let te in $)if($[te].location>=0){let ye=D[te],be=V[te];if(be===void 0&&(te==="instanceMatrix"&&w.instanceMatrix&&(be=w.instanceMatrix),te==="instanceColor"&&w.instanceColor&&(be=w.instanceColor)),ye===void 0||ye.attribute!==be||be&&ye.data!==be.data)return!0;k++}return r.attributesNum!==k||r.index!==H}function v(w,U,X,H){let D={},V=U.attributes,k=0,$=X.getAttributes();for(let te in $)if($[te].location>=0){let ye=V[te];ye===void 0&&(te==="instanceMatrix"&&w.instanceMatrix&&(ye=w.instanceMatrix),te==="instanceColor"&&w.instanceColor&&(ye=w.instanceColor));let be={};be.attribute=ye,ye&&ye.data&&(be.data=ye.data),D[te]=be,k++}r.attributes=D,r.attributesNum=k,r.index=H}function S(){let w=r.newAttributes;for(let U=0,X=w.length;U<X;U++)w[U]=0}function f(w){d(w,0)}function d(w,U){let X=r.newAttributes,H=r.enabledAttributes,D=r.attributeDivisors;X[w]=1,H[w]===0&&(i.enableVertexAttribArray(w),H[w]=1),D[w]!==U&&(i.vertexAttribDivisor(w,U),D[w]=U)}function M(){let w=r.newAttributes,U=r.enabledAttributes;for(let X=0,H=U.length;X<H;X++)U[X]!==w[X]&&(i.disableVertexAttribArray(X),U[X]=0)}function b(w,U,X,H,D,V,k){k===!0?i.vertexAttribIPointer(w,U,X,D,V):i.vertexAttribPointer(w,U,X,H,D,V)}function T(w,U,X,H){S();let D=H.attributes,V=X.getAttributes(),k=U.defaultAttributeValues;for(let $ in V){let te=V[$];if(te.location>=0){let ne=D[$];if(ne===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(ne=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(ne=w.instanceColor)),ne!==void 0){let ye=ne.normalized,be=ne.itemSize,Xe=e.get(ne);if(Xe===void 0)continue;let qe=Xe.buffer,Ue=Xe.type,J=Xe.bytesPerElement,ue=Ue===i.INT||Ue===i.UNSIGNED_INT||ne.gpuType===Or;if(ne.isInterleavedBufferAttribute){let ie=ne.data,Re=ie.stride,Fe=ne.offset;if(ie.isInstancedInterleavedBuffer){for(let Pe=0;Pe<te.locationSize;Pe++)d(te.location+Pe,ie.meshPerAttribute);w.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Pe=0;Pe<te.locationSize;Pe++)f(te.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,qe);for(let Pe=0;Pe<te.locationSize;Pe++)b(te.location+Pe,be/te.locationSize,Ue,ye,Re*J,(Fe+be/te.locationSize*Pe)*J,ue)}else{if(ne.isInstancedBufferAttribute){for(let ie=0;ie<te.locationSize;ie++)d(te.location+ie,ne.meshPerAttribute);w.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ie=0;ie<te.locationSize;ie++)f(te.location+ie);i.bindBuffer(i.ARRAY_BUFFER,qe);for(let ie=0;ie<te.locationSize;ie++)b(te.location+ie,be/te.locationSize,Ue,ye,be*J,be/te.locationSize*ie*J,ue)}}else if(k!==void 0){let ye=k[$];if(ye!==void 0)switch(ye.length){case 2:i.vertexAttrib2fv(te.location,ye);break;case 3:i.vertexAttrib3fv(te.location,ye);break;case 4:i.vertexAttrib4fv(te.location,ye);break;default:i.vertexAttrib1fv(te.location,ye)}}}}M()}function I(){E();for(let w in n){let U=n[w];for(let X in U){let H=U[X];for(let D in H){let V=H[D];for(let k in V)u(V[k].object),delete V[k];delete H[D]}}delete n[w]}}function A(w){if(n[w.id]===void 0)return;let U=n[w.id];for(let X in U){let H=U[X];for(let D in H){let V=H[D];for(let k in V)u(V[k].object),delete V[k];delete H[D]}}delete n[w.id]}function P(w){for(let U in n){let X=n[U];for(let H in X){let D=X[H];if(D[w.id]===void 0)continue;let V=D[w.id];for(let k in V)u(V[k].object),delete V[k];delete D[w.id]}}}function _(w){for(let U in n){let X=n[U],H=w.isInstancedMesh===!0?w.id:0,D=X[H];if(D!==void 0){for(let V in D){let k=D[V];for(let $ in k)u(k[$].object),delete k[$];delete D[V]}delete X[H],Object.keys(X).length===0&&delete n[U]}}}function E(){N(),a=!0,r!==s&&(r=s,c(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:N,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfObject:_,releaseStatesOfProgram:P,initAttributes:S,enableAttribute:f,disableUnusedAttributes:M}}function If(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let m=0;m<u;m++)h+=c[m];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Pf(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==Jt&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let _=P===pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Ut&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Zt&&!_)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Le("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:v,maxTextureSize:S,maxCubemapSize:f,maxAttributes:d,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:T,maxSamples:I,samples:A}}function Lf(i){let e=this,t=null,n=0,s=!1,r=!1,a=new on,o=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let m=p.length!==0||h||n!==0||s;return s=h,n=p.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,h){t=u(p,h,0)},this.setState=function(p,h,m){let v=p.clippingPlanes,S=p.clipIntersection,f=p.clipShadows,d=i.get(p);if(!s||v===null||v.length===0||r&&!f)r?u(null):c();else{let M=r?0:n,b=M*4,T=d.clippingState||null;l.value=T,T=u(v,h,b,m);for(let I=0;I!==b;++I)T[I]=t[I];d.clippingState=T,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(p,h,m,v){let S=p!==null?p.length:0,f=null;if(S!==0){if(f=l.value,v!==!0||f===null){let d=m+S*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(f===null||f.length<d)&&(f=new Float32Array(d));for(let b=0,T=m;b!==S;++b,T+=4)a.copy(p[b]).applyMatrix4(M,o),a.normal.toArray(f,T),f[T+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,f}}var Yn=4,xc=[.125,.215,.35,.446,.526,.582],li=20,Df=256,Es=new Ui,vc=new Oe,Vo=null,ko=0,Go=0,Ho=!1,Nf=new O,ki=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Nf}=r;Vo=this._renderer.getRenderTarget(),ko=this._renderer.getActiveCubeFace(),Go=this._renderer.getActiveMipmapLevel(),Ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Vo,ko,Go),this._renderer.xr.enabled=Ho,e.scissorTest=!1,zi(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hn||e.mapping===ai?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vo=this._renderer.getRenderTarget(),ko=this._renderer.getActiveCubeFace(),Go=this._renderer.getActiveMipmapLevel(),Ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:St,minFilter:St,generateMipmaps:!1,type:pn,format:Jt,colorSpace:Ki,depthBuffer:!1},s=yc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yc(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Uf(r)),this._blurMaterial=Of(r,e,t),this._ggxMaterial=Ff(r,e,t)}return s}_compileMaterial(e){let t=new Mt(new dn,e);this._renderer.compile(t,Es)}_sceneToCubeUV(e,t,n,s,r){let l=new Ct(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],p=this._renderer,h=p.autoClear,m=p.toneMapping;p.getClearColor(vc),p.toneMapping=tn,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(s),p.clearDepth(),p.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Mt(new qt,new en({name:"PMREM.Background",side:Tt,depthWrite:!1,depthTest:!1})));let S=this._backgroundBox,f=S.material,d=!1,M=e.background;M?M.isColor&&(f.color.copy(M),e.background=null,d=!0):(f.color.copy(vc),d=!0);for(let b=0;b<6;b++){let T=b%3;T===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[b],r.y,r.z)):T===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[b]));let I=this._cubeSize;zi(s,T*I,b>2?I:0,I,I),p.setRenderTarget(s),d&&p.render(S,l),p.render(e,l)}p.toneMapping=m,p.autoClear=h,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Hn||e.mapping===ai;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;zi(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Es)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),p=Math.sqrt(c*c-u*u),h=0+c*1.25,m=p*h,{_lodMax:v}=this,S=this._sizeLods[n],f=3*S*(n>v-Yn?n-v+Yn:0),d=4*(this._cubeSize-S);l.envMap.value=e.texture,l.roughness.value=m,l.mipInt.value=v-t,zi(r,f,d,3*S,2*S),s.setRenderTarget(r),s.render(o,Es),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=v-n,zi(e,f,d,3*S,2*S),s.setRenderTarget(e),s.render(o,Es)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Ne("blur direction must be either latitudinal or longitudinal!");let u=3,p=this._lodMeshes[s];p.material=c;let h=c.uniforms,m=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*li-1),S=r/v,f=isFinite(r)?1+Math.floor(u*S):li;f>li&&Le(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${li}`);let d=[],M=0;for(let P=0;P<li;++P){let _=P/S,E=Math.exp(-_*_/2);d.push(E),P===0?M+=E:P<f&&(M+=2*E)}for(let P=0;P<d.length;P++)d[P]=d[P]/M;h.envMap.value=e.texture,h.samples.value=f,h.weights.value=d,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:b}=this;h.dTheta.value=v,h.mipInt.value=b-n;let T=this._sizeLods[s],I=3*T*(s>b-Yn?s-b+Yn:0),A=4*(this._cubeSize-T);zi(t,I,A,3*T,2*T),l.setRenderTarget(t),l.render(p,Es)}};function Uf(i){let e=[],t=[],n=[],s=i,r=i-Yn+1+xc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Yn?l=xc[a-i+Yn-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),u=-c,p=1+c,h=[u,u,p,u,p,p,u,u,p,p,u,p],m=6,v=6,S=3,f=2,d=1,M=new Float32Array(S*v*m),b=new Float32Array(f*v*m),T=new Float32Array(d*v*m);for(let A=0;A<m;A++){let P=A%3*2/3-1,_=A>2?0:-1,E=[P,_,0,P+2/3,_,0,P+2/3,_+1,0,P,_,0,P+2/3,_+1,0,P,_+1,0];M.set(E,S*v*A),b.set(h,f*v*A);let N=[A,A,A,A,A,A];T.set(N,d*v*A)}let I=new dn;I.setAttribute("position",new Nt(M,S)),I.setAttribute("uv",new Nt(b,f)),I.setAttribute("faceIndex",new Nt(T,d)),n.push(new Mt(I,null)),s>Yn&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function yc(i,e,t){let n=new zt(i,e,t);return n.texture.mapping=_s,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function zi(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Ff(i,e,t){return new kt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Df,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:wa(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:fn,depthTest:!1,depthWrite:!1})}function Of(i,e,t){let n=new Float32Array(li),s=new O(0,1,0);return new kt({name:"SphericalGaussianBlur",defines:{n:li,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wa(),fragmentShader:`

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
		`,blending:fn,depthTest:!1,depthWrite:!1})}function Mc(){return new kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wa(),fragmentShader:`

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
		`,blending:fn,depthTest:!1,depthWrite:!1})}function Sc(){return new kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fn,depthTest:!1,depthWrite:!1})}function wa(){return`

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
	`}var Aa=class extends zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new os(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qt(5,5,5),r=new kt({name:"CubemapFromEquirect",uniforms:oi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tt,blending:fn});r.uniforms.tEquirect.value=t;let a=new Mt(s,r),o=t.minFilter;return t.minFilter===Wn&&(t.minFilter=St),new Lr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};function Bf(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,m=!1){return h==null?null:m?a(h):r(h)}function r(h){if(h&&h.isTexture){let m=h.mapping;if(m===Nr||m===Ur)if(e.has(h)){let v=e.get(h).texture;return o(v,h.mapping)}else{let v=h.image;if(v&&v.height>0){let S=new Aa(v.height);return S.fromEquirectangularTexture(i,h),e.set(h,S),h.addEventListener("dispose",c),o(S.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let m=h.mapping,v=m===Nr||m===Ur,S=m===Hn||m===ai;if(v||S){let f=t.get(h),d=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return n===null&&(n=new ki(i)),f=v?n.fromEquirectangular(h,f):n.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),f.texture;if(f!==void 0)return f.texture;{let M=h.image;return v&&M&&M.height>0||S&&M&&l(M)?(n===null&&(n=new ki(i)),f=v?n.fromEquirectangular(h):n.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),h.addEventListener("dispose",u),f.texture):null}}}return h}function o(h,m){return m===Nr?h.mapping=Hn:m===Ur&&(h.mapping=ai),h}function l(h){let m=0,v=6;for(let S=0;S<v;S++)h[S]!==void 0&&m++;return m===v}function c(h){let m=h.target;m.removeEventListener("dispose",c);let v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function u(h){let m=h.target;m.removeEventListener("dispose",u);let v=t.get(m);v!==void 0&&(t.delete(m),v.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function zf(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&dr("WebGLRenderer: "+n+" extension not supported."),s}}}function Vf(i,e,t,n){let s={},r=new WeakMap;function a(p){let h=p.target;h.index!==null&&e.remove(h.index);for(let v in h.attributes)e.remove(h.attributes[v]);h.removeEventListener("dispose",a),delete s[h.id];let m=r.get(h);m&&(e.remove(m),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(p,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(p){let h=p.attributes;for(let m in h)e.update(h[m],i.ARRAY_BUFFER)}function c(p){let h=[],m=p.index,v=p.attributes.position,S=0;if(v===void 0)return;if(m!==null){let M=m.array;S=m.version;for(let b=0,T=M.length;b<T;b+=3){let I=M[b+0],A=M[b+1],P=M[b+2];h.push(I,A,A,P,P,I)}}else{let M=v.array;S=v.version;for(let b=0,T=M.length/3-1;b<T;b+=3){let I=b+0,A=b+1,P=b+2;h.push(I,A,A,P,P,I)}}let f=new(v.count>=65535?ss:is)(h,1);f.version=S;let d=r.get(p);d&&e.remove(d),r.set(p,f)}function u(p){let h=r.get(p);if(h){let m=p.index;m!==null&&h.version<m.version&&c(p)}else c(p);return r.get(p)}return{get:o,update:l,getWireframeAttribute:u}}function kf(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,h){i.drawElements(n,h,r,p*a),t.update(h,n,1)}function c(p,h,m){m!==0&&(i.drawElementsInstanced(n,h,r,p*a,m),t.update(h,n,m))}function u(p,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,p,0,m);let S=0;for(let f=0;f<m;f++)S+=h[f];t.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Gf(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ne("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Hf(i,e,t){let n=new WeakMap,s=new ut;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==p){let E=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;m===!0&&(b=1),v===!0&&(b=2),S===!0&&(b=3);let T=o.attributes.position.count*b,I=1;T>e.maxTextureSize&&(I=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let A=new Float32Array(T*I*4*p),P=new es(A,T,I,p);P.type=Zt,P.needsUpdate=!0;let _=b*4;for(let N=0;N<p;N++){let w=f[N],U=d[N],X=M[N],H=T*I*4*N;for(let D=0;D<w.count;D++){let V=D*_;m===!0&&(s.fromBufferAttribute(w,D),A[H+V+0]=s.x,A[H+V+1]=s.y,A[H+V+2]=s.z,A[H+V+3]=0),v===!0&&(s.fromBufferAttribute(U,D),A[H+V+4]=s.x,A[H+V+5]=s.y,A[H+V+6]=s.z,A[H+V+7]=0),S===!0&&(s.fromBufferAttribute(X,D),A[H+V+8]=s.x,A[H+V+9]=s.y,A[H+V+10]=s.z,A[H+V+11]=X.itemSize===4?s.w:1)}}h={count:p,texture:P,size:new et(T,I)},n.set(o,h),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let S=0;S<c.length;S++)m+=c[S];let v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Wf(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,p=c.geometry,h=e.get(c,p);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Xf={[yo]:"LINEAR_TONE_MAPPING",[Mo]:"REINHARD_TONE_MAPPING",[So]:"CINEON_TONE_MAPPING",[gs]:"ACES_FILMIC_TONE_MAPPING",[To]:"AGX_TONE_MAPPING",[Ao]:"NEUTRAL_TONE_MAPPING",[bo]:"CUSTOM_TONE_MAPPING"};function qf(i,e,t,n,s){let r=new zt(e,t,{type:i,depthBuffer:n,stencilBuffer:s,depthTexture:n?new En(e,t):void 0}),a=new zt(e,t,{type:pn,depthBuffer:!1,stencilBuffer:!1}),o=new dn;o.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let l=new vr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Mt(o,l),u=new Ui(-1,1,1,-1,0,1),p=null,h=null,m=!1,v,S=null,f=[],d=!1;this.setSize=function(M,b){r.setSize(M,b),a.setSize(M,b);for(let T=0;T<f.length;T++){let I=f[T];I.setSize&&I.setSize(M,b)}},this.setEffects=function(M){f=M,d=f.length>0&&f[0].isRenderPass===!0;let b=r.width,T=r.height;for(let I=0;I<f.length;I++){let A=f[I];A.setSize&&A.setSize(b,T)}},this.begin=function(M,b){if(m||M.toneMapping===tn&&f.length===0)return!1;if(S=b,b!==null){let T=b.width,I=b.height;(r.width!==T||r.height!==I)&&this.setSize(T,I)}return d===!1&&M.setRenderTarget(r),v=M.toneMapping,M.toneMapping=tn,!0},this.hasRenderPass=function(){return d},this.end=function(M,b){M.toneMapping=v,m=!0;let T=r,I=a;for(let A=0;A<f.length;A++){let P=f[A];if(P.enabled!==!1&&(P.render(M,I,T,b),P.needsSwap!==!1)){let _=T;T=I,I=_}}if(p!==M.outputColorSpace||h!==M.toneMapping){p=M.outputColorSpace,h=M.toneMapping,l.defines={},Je.getTransfer(p)===nt&&(l.defines.SRGB_TRANSFER="");let A=Xf[h];A&&(l.defines[A]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=T.texture,M.setRenderTarget(S),M.render(c,u),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.depthTexture&&r.depthTexture.dispose(),r.dispose(),a.dispose(),o.dispose(),l.dispose()}}var Gc=new bt,qo=new En(1,1),Hc=new es,Wc=new gr,Xc=new os,bc=[],Tc=[],Ac=new Float32Array(16),Ec=new Float32Array(9),wc=new Float32Array(4);function Gi(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=bc[s];if(r===void 0&&(r=new Float32Array(s),bc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function _t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ca(i,e){let t=Tc[e];t===void 0&&(t=new Int32Array(e),Tc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Yf(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Zf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2fv(this.addr,e),xt(t,e)}}function Jf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;i.uniform3fv(this.addr,e),xt(t,e)}}function $f(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4fv(this.addr,e),xt(t,e)}}function Kf(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xt(t,e)}else{if(_t(t,n))return;wc.set(n),i.uniformMatrix2fv(this.addr,!1,wc),xt(t,n)}}function Qf(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xt(t,e)}else{if(_t(t,n))return;Ec.set(n),i.uniformMatrix3fv(this.addr,!1,Ec),xt(t,n)}}function jf(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xt(t,e)}else{if(_t(t,n))return;Ac.set(n),i.uniformMatrix4fv(this.addr,!1,Ac),xt(t,n)}}function ep(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function tp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2iv(this.addr,e),xt(t,e)}}function np(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3iv(this.addr,e),xt(t,e)}}function ip(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4iv(this.addr,e),xt(t,e)}}function sp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function rp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2uiv(this.addr,e),xt(t,e)}}function ap(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3uiv(this.addr,e),xt(t,e)}}function op(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4uiv(this.addr,e),xt(t,e)}}function lp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(qo.compareFunction=t.isReversedDepthBuffer()?Sa:Ma,r=qo):r=Gc,t.setTexture2D(e||r,s)}function cp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Wc,s)}function hp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Xc,s)}function up(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Hc,s)}function dp(i){switch(i){case 5126:return Yf;case 35664:return Zf;case 35665:return Jf;case 35666:return $f;case 35674:return Kf;case 35675:return Qf;case 35676:return jf;case 5124:case 35670:return ep;case 35667:case 35671:return tp;case 35668:case 35672:return np;case 35669:case 35673:return ip;case 5125:return sp;case 36294:return rp;case 36295:return ap;case 36296:return op;case 35678:case 36198:case 36298:case 36306:case 35682:return lp;case 35679:case 36299:case 36307:return cp;case 35680:case 36300:case 36308:case 36293:return hp;case 36289:case 36303:case 36311:case 36292:return up}}function fp(i,e){i.uniform1fv(this.addr,e)}function pp(i,e){let t=Gi(e,this.size,2);i.uniform2fv(this.addr,t)}function mp(i,e){let t=Gi(e,this.size,3);i.uniform3fv(this.addr,t)}function gp(i,e){let t=Gi(e,this.size,4);i.uniform4fv(this.addr,t)}function _p(i,e){let t=Gi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function xp(i,e){let t=Gi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function vp(i,e){let t=Gi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function yp(i,e){i.uniform1iv(this.addr,e)}function Mp(i,e){i.uniform2iv(this.addr,e)}function Sp(i,e){i.uniform3iv(this.addr,e)}function bp(i,e){i.uniform4iv(this.addr,e)}function Tp(i,e){i.uniform1uiv(this.addr,e)}function Ap(i,e){i.uniform2uiv(this.addr,e)}function Ep(i,e){i.uniform3uiv(this.addr,e)}function wp(i,e){i.uniform4uiv(this.addr,e)}function Cp(i,e,t){let n=this.cache,s=e.length,r=Ca(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=qo:a=Gc;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Rp(i,e,t){let n=this.cache,s=e.length,r=Ca(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Wc,r[a])}function Ip(i,e,t){let n=this.cache,s=e.length,r=Ca(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Xc,r[a])}function Pp(i,e,t){let n=this.cache,s=e.length,r=Ca(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Hc,r[a])}function Lp(i){switch(i){case 5126:return fp;case 35664:return pp;case 35665:return mp;case 35666:return gp;case 35674:return _p;case 35675:return xp;case 35676:return vp;case 5124:case 35670:return yp;case 35667:case 35671:return Mp;case 35668:case 35672:return Sp;case 35669:case 35673:return bp;case 5125:return Tp;case 36294:return Ap;case 36295:return Ep;case 36296:return wp;case 35678:case 36198:case 36298:case 36306:case 35682:return Cp;case 35679:case 36299:case 36307:return Rp;case 35680:case 36300:case 36308:case 36293:return Ip;case 36289:case 36303:case 36311:case 36292:return Pp}}var Yo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dp(t.type)}},Zo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Lp(t.type)}},Jo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Wo=/(\w+)(\])?(\[|\.)?/g;function Cc(i,e){i.seq.push(e),i.map[e.id]=e}function Dp(i,e,t){let n=i.name,s=n.length;for(Wo.lastIndex=0;;){let r=Wo.exec(n),a=Wo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Cc(t,c===void 0?new Yo(o,i,e):new Zo(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new Jo(o),Cc(t,p)),t=p}}}var Vi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Dp(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Rc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Np=37297,Up=0;function Fp(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ic=new ze;function Op(i){Je._getMatrix(Ic,Je.workingColorSpace,i);let e=`mat3( ${Ic.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(i)){case Qi:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Pc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Fp(i.getShaderSource(e),o)}else return r}function Bp(i,e){let t=Op(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var zp={[yo]:"Linear",[Mo]:"Reinhard",[So]:"Cineon",[gs]:"ACESFilmic",[To]:"AgX",[Ao]:"Neutral",[bo]:"Custom"};function Vp(i,e){let t=zp[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ta=new O;function kp(){Je.getLuminanceCoefficients(Ta);let i=Ta.x.toFixed(4),e=Ta.y.toFixed(4),t=Ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cs).join(`
`)}function Hp(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Wp(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Cs(i){return i!==""}function Lc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Xp=/^[ \t]*#include +<([\w\d./]+)>/gm;function $o(i){return i.replace(Xp,Yp)}var qp=new Map;function Yp(i,e){let t=He[e];if(t===void 0){let n=qp.get(e);if(n!==void 0)t=He[n],Le('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return $o(t)}var Zp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nc(i){return i.replace(Zp,Jp)}function Jp(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uc(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var $p={[ri]:"SHADOWMAP_TYPE_PCF",[Fi]:"SHADOWMAP_TYPE_VSM"};function Kp(i){return $p[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Qp={[Hn]:"ENVMAP_TYPE_CUBE",[ai]:"ENVMAP_TYPE_CUBE",[_s]:"ENVMAP_TYPE_CUBE_UV"};function jp(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Qp[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var em={[ai]:"ENVMAP_MODE_REFRACTION"};function tm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":em[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nm={[vo]:"ENVMAP_BLENDING_MULTIPLY",[ec]:"ENVMAP_BLENDING_MIX",[tc]:"ENVMAP_BLENDING_ADD"};function im(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":nm[i.combine]||"ENVMAP_BLENDING_NONE"}function sm(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function rm(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Kp(t),c=jp(t),u=tm(t),p=im(t),h=sm(t),m=Gp(t),v=Hp(r),S=s.createProgram(),f,d,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Cs).join(`
`),f.length>0&&(f+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Cs).join(`
`),d.length>0&&(d+=`
`)):(f=[Uc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cs).join(`
`),d=[Uc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==tn?"#define TONE_MAPPING":"",t.toneMapping!==tn?He.tonemapping_pars_fragment:"",t.toneMapping!==tn?Vp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,Bp("linearToOutputTexel",t.outputColorSpace),kp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cs).join(`
`)),a=$o(a),a=Lc(a,t),a=Dc(a,t),o=$o(o),o=Lc(o,t),o=Dc(o,t),a=Nc(a),o=Nc(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,d=["#define varying in",t.glslVersion===No?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===No?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=M+f+a,T=M+d+o,I=Rc(s,s.VERTEX_SHADER,b),A=Rc(s,s.FRAGMENT_SHADER,T);s.attachShader(S,I),s.attachShader(S,A),t.index0AttributeName!==void 0?s.bindAttribLocation(S,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function P(w){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(S)||"",X=s.getShaderInfoLog(I)||"",H=s.getShaderInfoLog(A)||"",D=U.trim(),V=X.trim(),k=H.trim(),$=!0,te=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,I,A);else{let ne=Pc(s,I,"vertex"),ye=Pc(s,A,"fragment");Ne("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+D+`
`+ne+`
`+ye)}else D!==""?Le("WebGLProgram: Program Info Log:",D):(V===""||k==="")&&(te=!1);te&&(w.diagnostics={runnable:$,programLog:D,vertexShader:{log:V,prefix:f},fragmentShader:{log:k,prefix:d}})}s.deleteShader(I),s.deleteShader(A),_=new Vi(s,S),E=Wp(s,S)}let _;this.getUniforms=function(){return _===void 0&&P(this),_};let E;this.getAttributes=function(){return E===void 0&&P(this),E};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(S,Np)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Up++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=I,this.fragmentShader=A,this}var am=0,Ko=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Qo(e),t.set(e,n)),n}},Qo=class{constructor(e){this.id=am++,this.code=e,this.usedTimes=0}};function om(i){return i===qn||i===bs||i===Ts}function lm(i,e,t,n,s,r){let a=new ts,o=new Ko,l=new Set,c=[],u=new Map,p=n.logarithmicDepthBuffer,h=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return l.add(_),_===0?"uv":`uv${_}`}function S(_,E,N,w,U,X){let H=w.fog,D=U.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?w.environment:null,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,$=e.get(_.envMap||V,k),te=$&&$.mapping===_s?$.image.height:null,ne=m[_.type];_.precision!==null&&(h=n.getMaxPrecision(_.precision),h!==_.precision&&Le("WebGLProgram.getParameters:",_.precision,"not supported, using",h,"instead."));let ye=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,be=ye!==void 0?ye.length:0,Xe=0;D.morphAttributes.position!==void 0&&(Xe=1),D.morphAttributes.normal!==void 0&&(Xe=2),D.morphAttributes.color!==void 0&&(Xe=3);let qe,Ue,J,ue;if(ne){let Ve=gn[ne];qe=Ve.vertexShader,Ue=Ve.fragmentShader}else qe=_.vertexShader,Ue=_.fragmentShader,o.update(_),J=o.getVertexShaderID(_),ue=o.getFragmentShaderID(_);let ie=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),Fe=U.isInstancedMesh===!0,Pe=U.isBatchedMesh===!0,Q=!!_.map,K=!!_.matcap,Me=!!$,Te=!!_.aoMap,Ae=!!_.lightMap,Ke=!!_.bumpMap,De=!!_.normalMap,tt=!!_.displacementMap,R=!!_.emissiveMap,Ye=!!_.metalnessMap,Ie=!!_.roughnessMap,Ze=_.anisotropy>0,ce=_.clearcoat>0,rt=_.dispersion>0,y=_.iridescence>0,g=_.sheen>0,F=_.transmission>0,Y=Ze&&!!_.anisotropyMap,ee=ce&&!!_.clearcoatMap,se=ce&&!!_.clearcoatNormalMap,he=ce&&!!_.clearcoatRoughnessMap,W=y&&!!_.iridescenceMap,Z=y&&!!_.iridescenceThicknessMap,me=g&&!!_.sheenColorMap,xe=g&&!!_.sheenRoughnessMap,oe=!!_.specularMap,re=!!_.specularColorMap,Be=!!_.specularIntensityMap,Ge=F&&!!_.transmissionMap,je=F&&!!_.thicknessMap,C=!!_.gradientMap,ae=!!_.alphaMap,q=_.alphaTest>0,ge=!!_.alphaHash,le=!!_.extensions,j=tn;_.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(j=i.toneMapping);let Ee={shaderID:ne,shaderType:_.type,shaderName:_.name,vertexShader:qe,fragmentShader:Ue,defines:_.defines,customVertexShaderID:J,customFragmentShaderID:ue,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:h,batching:Pe,batchingColor:Pe&&U._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&U.instanceColor!==null,instancingMorph:Fe&&U.morphTexture!==null,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Je.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Q,matcap:K,envMap:Me,envMapMode:Me&&$.mapping,envMapCubeUVHeight:te,aoMap:Te,lightMap:Ae,bumpMap:Ke,normalMap:De,displacementMap:tt,emissiveMap:R,normalMapObjectSpace:De&&_.normalMapType===sc,normalMapTangentSpace:De&&_.normalMapType===ya,packedNormalMap:De&&_.normalMapType===ya&&om(_.normalMap.format),metalnessMap:Ye,roughnessMap:Ie,anisotropy:Ze,anisotropyMap:Y,clearcoat:ce,clearcoatMap:ee,clearcoatNormalMap:se,clearcoatRoughnessMap:he,dispersion:rt,iridescence:y,iridescenceMap:W,iridescenceThicknessMap:Z,sheen:g,sheenColorMap:me,sheenRoughnessMap:xe,specularMap:oe,specularColorMap:re,specularIntensityMap:Be,transmission:F,transmissionMap:Ge,thicknessMap:je,gradientMap:C,opaque:_.transparent===!1&&_.blending===ti&&_.alphaToCoverage===!1,alphaMap:ae,alphaTest:q,alphaHash:ge,combine:_.combine,mapUv:Q&&v(_.map.channel),aoMapUv:Te&&v(_.aoMap.channel),lightMapUv:Ae&&v(_.lightMap.channel),bumpMapUv:Ke&&v(_.bumpMap.channel),normalMapUv:De&&v(_.normalMap.channel),displacementMapUv:tt&&v(_.displacementMap.channel),emissiveMapUv:R&&v(_.emissiveMap.channel),metalnessMapUv:Ye&&v(_.metalnessMap.channel),roughnessMapUv:Ie&&v(_.roughnessMap.channel),anisotropyMapUv:Y&&v(_.anisotropyMap.channel),clearcoatMapUv:ee&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:se&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:W&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:Z&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:me&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:xe&&v(_.sheenRoughnessMap.channel),specularMapUv:oe&&v(_.specularMap.channel),specularColorMapUv:re&&v(_.specularColorMap.channel),specularIntensityMapUv:Be&&v(_.specularIntensityMap.channel),transmissionMapUv:Ge&&v(_.transmissionMap.channel),thicknessMapUv:je&&v(_.thicknessMap.channel),alphaMapUv:ae&&v(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(De||Ze),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!D.attributes.uv&&(Q||ae),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&De===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Re,skinning:U.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:Xe,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:X.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:j,decodeVideoTexture:Q&&_.map.isVideoTexture===!0&&Je.getTransfer(_.map.colorSpace)===nt,decodeVideoTextureEmissive:R&&_.emissiveMap.isVideoTexture===!0&&Je.getTransfer(_.emissiveMap.colorSpace)===nt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Yt,flipSided:_.side===Tt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:le&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&_.extensions.multiDraw===!0||Pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ee.vertexUv1s=l.has(1),Ee.vertexUv2s=l.has(2),Ee.vertexUv3s=l.has(3),l.clear(),Ee}function f(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let N in _.defines)E.push(N),E.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(d(E,_),M(E,_),E.push(i.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function d(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapCubeUVHeight),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.morphAttributeCount),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function M(_,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),_.push(a.mask)}function b(_){let E=m[_.type],N;if(E){let w=gn[E];N=gc.clone(w.uniforms)}else N=_.uniforms;return N}function T(_,E){let N=u.get(E);return N!==void 0?++N.usedTimes:(N=new rm(i,E,_,s),c.push(N),u.set(E,N)),N}function I(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function P(){o.dispose()}return{getParameters:S,getProgramCacheKey:f,getUniforms:b,acquireProgram:T,releaseProgram:I,releaseShaderCache:A,programs:c,dispose:P}}function cm(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function hm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Fc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Oc(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function o(h,m,v,S,f,d){let M=i[e];return M===void 0?(M={id:h.id,object:h,geometry:m,material:v,materialVariant:a(h),groupOrder:S,renderOrder:h.renderOrder,z:f,group:d},i[e]=M):(M.id=h.id,M.object=h,M.geometry=m,M.material=v,M.materialVariant=a(h),M.groupOrder=S,M.renderOrder=h.renderOrder,M.z=f,M.group=d),e++,M}function l(h,m,v,S,f,d){let M=o(h,m,v,S,f,d);v.transmission>0?n.push(M):v.transparent===!0?s.push(M):t.push(M)}function c(h,m,v,S,f,d){let M=o(h,m,v,S,f,d);v.transmission>0?n.unshift(M):v.transparent===!0?s.unshift(M):t.unshift(M)}function u(h,m){t.length>1&&t.sort(h||hm),n.length>1&&n.sort(m||Fc),s.length>1&&s.sort(m||Fc)}function p(){for(let h=e,m=i.length;h<m;h++){let v=i[h];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:u}}function um(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Oc,i.set(n,[a])):s>=r.length?(a=new Oc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function dm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Oe};break;case"SpotLight":t={position:new O,direction:new O,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function fm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var pm=0;function mm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function gm(i){let e=new dm,t=fm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new lt,a=new lt;function o(c){let u=0,p=0,h=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let m=0,v=0,S=0,f=0,d=0,M=0,b=0,T=0,I=0,A=0,P=0;c.sort(mm);for(let E=0,N=c.length;E<N;E++){let w=c[E],U=w.color,X=w.intensity,H=w.distance,D=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===qn?D=w.shadow.map.texture:D=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)u+=U.r*X,p+=U.g*X,h+=U.b*X;else if(w.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(w.sh.coefficients[V],X);P++}else if(w.isDirectionalLight){let V=e.get(w);if(V.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let k=w.shadow,$=t.get(w);$.shadowIntensity=k.intensity,$.shadowBias=k.bias,$.shadowNormalBias=k.normalBias,$.shadowRadius=k.radius,$.shadowMapSize=k.mapSize,n.directionalShadow[m]=$,n.directionalShadowMap[m]=D,n.directionalShadowMatrix[m]=w.shadow.matrix,M++}n.directional[m]=V,m++}else if(w.isSpotLight){let V=e.get(w);V.position.setFromMatrixPosition(w.matrixWorld),V.color.copy(U).multiplyScalar(X),V.distance=H,V.coneCos=Math.cos(w.angle),V.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),V.decay=w.decay,n.spot[S]=V;let k=w.shadow;if(w.map&&(n.spotLightMap[I]=w.map,I++,k.updateMatrices(w),w.castShadow&&A++),n.spotLightMatrix[S]=k.matrix,w.castShadow){let $=t.get(w);$.shadowIntensity=k.intensity,$.shadowBias=k.bias,$.shadowNormalBias=k.normalBias,$.shadowRadius=k.radius,$.shadowMapSize=k.mapSize,n.spotShadow[S]=$,n.spotShadowMap[S]=D,T++}S++}else if(w.isRectAreaLight){let V=e.get(w);V.color.copy(U).multiplyScalar(X),V.halfWidth.set(w.width*.5,0,0),V.halfHeight.set(0,w.height*.5,0),n.rectArea[f]=V,f++}else if(w.isPointLight){let V=e.get(w);if(V.color.copy(w.color).multiplyScalar(w.intensity),V.distance=w.distance,V.decay=w.decay,w.castShadow){let k=w.shadow,$=t.get(w);$.shadowIntensity=k.intensity,$.shadowBias=k.bias,$.shadowNormalBias=k.normalBias,$.shadowRadius=k.radius,$.shadowMapSize=k.mapSize,$.shadowCameraNear=k.camera.near,$.shadowCameraFar=k.camera.far,n.pointShadow[v]=$,n.pointShadowMap[v]=D,n.pointShadowMatrix[v]=w.shadow.matrix,b++}n.point[v]=V,v++}else if(w.isHemisphereLight){let V=e.get(w);V.skyColor.copy(w.color).multiplyScalar(X),V.groundColor.copy(w.groundColor).multiplyScalar(X),n.hemi[d]=V,d++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=p,n.ambient[2]=h;let _=n.hash;(_.directionalLength!==m||_.pointLength!==v||_.spotLength!==S||_.rectAreaLength!==f||_.hemiLength!==d||_.numDirectionalShadows!==M||_.numPointShadows!==b||_.numSpotShadows!==T||_.numSpotMaps!==I||_.numLightProbes!==P)&&(n.directional.length=m,n.spot.length=S,n.rectArea.length=f,n.point.length=v,n.hemi.length=d,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=T+I-A,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=P,_.directionalLength=m,_.pointLength=v,_.spotLength=S,_.rectAreaLength=f,_.hemiLength=d,_.numDirectionalShadows=M,_.numPointShadows=b,_.numSpotShadows=T,_.numSpotMaps=I,_.numLightProbes=P,n.version=pm++)}function l(c,u){let p=0,h=0,m=0,v=0,S=0,f=u.matrixWorldInverse;for(let d=0,M=c.length;d<M;d++){let b=c[d];if(b.isDirectionalLight){let T=n.directional[p];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),p++}else if(b.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),m++}else if(b.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(f),a.identity(),r.copy(b.matrixWorld),r.premultiply(f),a.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let T=n.point[h];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(f),h++}else if(b.isHemisphereLight){let T=n.hemi[S];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(f),S++}}}return{setup:o,setupView:l,state:n}}function Bc(i){let e=new gm(i),t=[],n=[],s=[];function r(h){p.camera=h,t.length=0,n.length=0,s.length=0}function a(h){t.push(h)}function o(h){n.push(h)}function l(h){s.push(h)}function c(){e.setup(t)}function u(h){e.setupView(t,h)}let p={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:p,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function _m(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Bc(i),e.set(s,[o])):r>=a.length?(o=new Bc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var xm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vm=`uniform sampler2D shadow_pass;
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
}`,ym=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Mm=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],zc=new lt,ws=new O,Xo=new O;function Sm(i,e,t){let n=new Di,s=new et,r=new et,a=new ut,o=new yr,l=new Mr,c={},u=t.maxTextureSize,p={[Tn]:Tt,[Tt]:Tn,[Yt]:Yt},h=new kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:xm,fragmentShader:vm}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let v=new dn;v.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Mt(v,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ri;let d=this.type;this.render=function(A,P,_){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;this.type===Ul&&(Le("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ri);let E=i.getRenderTarget(),N=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),U=i.state;U.setBlending(fn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let X=d!==this.type;X&&P.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(D=>D.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,D=A.length;H<D;H++){let V=A[H],k=V.shadow;if(k===void 0){Le("WebGLShadowMap:",V,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let $=k.getFrameExtents();s.multiply($),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/$.x),s.x=r.x*$.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/$.y),s.y=r.y*$.y,k.mapSize.y=r.y));let te=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=te,k.map===null||X===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Fi){if(V.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new zt(s.x,s.y,{format:qn,type:pn,minFilter:St,magFilter:St,generateMipmaps:!1}),k.map.texture.name=V.name+".shadowMap",k.map.depthTexture=new En(s.x,s.y,Zt),k.map.depthTexture.name=V.name+".shadowMapDepth",k.map.depthTexture.format=cn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=yt,k.map.depthTexture.magFilter=yt}else V.isPointLight?(k.map=new Aa(s.x),k.map.depthTexture=new xr(s.x,nn)):(k.map=new zt(s.x,s.y),k.map.depthTexture=new En(s.x,s.y,nn)),k.map.depthTexture.name=V.name+".shadowMap",k.map.depthTexture.format=cn,this.type===ri?(k.map.depthTexture.compareFunction=te?Sa:Ma,k.map.depthTexture.minFilter=St,k.map.depthTexture.magFilter=St):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=yt,k.map.depthTexture.magFilter=yt);k.camera.updateProjectionMatrix()}let ne=k.map.isWebGLCubeRenderTarget?6:1;for(let ye=0;ye<ne;ye++){if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,ye),i.clear();else{ye===0&&(i.setRenderTarget(k.map),i.clear());let be=k.getViewport(ye);a.set(r.x*be.x,r.y*be.y,r.x*be.z,r.y*be.w),U.viewport(a)}if(V.isPointLight){let be=k.camera,Xe=k.matrix,qe=V.distance||be.far;qe!==be.far&&(be.far=qe,be.updateProjectionMatrix()),ws.setFromMatrixPosition(V.matrixWorld),be.position.copy(ws),Xo.copy(be.position),Xo.add(ym[ye]),be.up.copy(Mm[ye]),be.lookAt(Xo),be.updateMatrixWorld(),Xe.makeTranslation(-ws.x,-ws.y,-ws.z),zc.multiplyMatrices(be.projectionMatrix,be.matrixWorldInverse),k._frustum.setFromProjectionMatrix(zc,be.coordinateSystem,be.reversedDepth)}else k.updateMatrices(V);n=k.getFrustum(),T(P,_,k.camera,V,this.type)}k.isPointLightShadow!==!0&&this.type===Fi&&M(k,_),k.needsUpdate=!1}d=this.type,f.needsUpdate=!1,i.setRenderTarget(E,N,w)};function M(A,P){let _=e.update(S);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new zt(s.x,s.y,{format:qn,type:pn})),h.uniforms.shadow_pass.value=A.map.depthTexture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(P,null,_,h,S,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(P,null,_,m,S,null)}function b(A,P,_,E){let N=null,w=_.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(w!==void 0)N=w;else if(N=_.isPointLight===!0?l:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let U=N.uuid,X=P.uuid,H=c[U];H===void 0&&(H={},c[U]=H);let D=H[X];D===void 0&&(D=N.clone(),H[X]=D,P.addEventListener("dispose",I)),N=D}if(N.visible=P.visible,N.wireframe=P.wireframe,E===Fi?N.side=P.shadowSide!==null?P.shadowSide:P.side:N.side=P.shadowSide!==null?P.shadowSide:p[P.side],N.alphaMap=P.alphaMap,N.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,N.map=P.map,N.clipShadows=P.clipShadows,N.clippingPlanes=P.clippingPlanes,N.clipIntersection=P.clipIntersection,N.displacementMap=P.displacementMap,N.displacementScale=P.displacementScale,N.displacementBias=P.displacementBias,N.wireframeLinewidth=P.wireframeLinewidth,N.linewidth=P.linewidth,_.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let U=i.properties.get(N);U.light=_}return N}function T(A,P,_,E,N){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&N===Fi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,A.matrixWorld);let X=e.update(A),H=A.material;if(Array.isArray(H)){let D=X.groups;for(let V=0,k=D.length;V<k;V++){let $=D[V],te=H[$.materialIndex];if(te&&te.visible){let ne=b(A,te,E,N);A.onBeforeShadow(i,A,P,_,X,ne,$),i.renderBufferDirect(_,null,X,ne,A,$),A.onAfterShadow(i,A,P,_,X,ne,$)}}}else if(H.visible){let D=b(A,H,E,N);A.onBeforeShadow(i,A,P,_,X,D,null),i.renderBufferDirect(_,null,X,D,A,null),A.onAfterShadow(i,A,P,_,X,D,null)}}let U=A.children;for(let X=0,H=U.length;X<H;X++)T(U[X],P,_,E,N)}function I(A){A.target.removeEventListener("dispose",I);for(let _ in c){let E=c[_],N=A.target.uuid;N in E&&(E[N].dispose(),delete E[N])}}}function bm(i,e){function t(){let C=!1,ae=new ut,q=null,ge=new ut(0,0,0,0);return{setMask:function(le){q!==le&&!C&&(i.colorMask(le,le,le,le),q=le)},setLocked:function(le){C=le},setClear:function(le,j,Ee,Ve,ft){ft===!0&&(le*=Ve,j*=Ve,Ee*=Ve),ae.set(le,j,Ee,Ve),ge.equals(ae)===!1&&(i.clearColor(le,j,Ee,Ve),ge.copy(ae))},reset:function(){C=!1,q=null,ge.set(-1,0,0,0)}}}function n(){let C=!1,ae=!1,q=null,ge=null,le=null;return{setReversed:function(j){if(ae!==j){let Ee=e.get("EXT_clip_control");j?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),ae=j;let Ve=le;le=null,this.setClear(Ve)}},getReversed:function(){return ae},setTest:function(j){j?ie(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(j){q!==j&&!C&&(i.depthMask(j),q=j)},setFunc:function(j){if(ae&&(j=pc[j]),ge!==j){switch(j){case ir:i.depthFunc(i.NEVER);break;case sr:i.depthFunc(i.ALWAYS);break;case rr:i.depthFunc(i.LESS);break;case ni:i.depthFunc(i.LEQUAL);break;case ar:i.depthFunc(i.EQUAL);break;case or:i.depthFunc(i.GEQUAL);break;case lr:i.depthFunc(i.GREATER);break;case cr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=j}},setLocked:function(j){C=j},setClear:function(j){le!==j&&(le=j,ae&&(j=1-j),i.clearDepth(j))},reset:function(){C=!1,q=null,ge=null,le=null,ae=!1}}}function s(){let C=!1,ae=null,q=null,ge=null,le=null,j=null,Ee=null,Ve=null,ft=null;return{setTest:function(it){C||(it?ie(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(it){ae!==it&&!C&&(i.stencilMask(it),ae=it)},setFunc:function(it,_n,sn){(q!==it||ge!==_n||le!==sn)&&(i.stencilFunc(it,_n,sn),q=it,ge=_n,le=sn)},setOp:function(it,_n,sn){(j!==it||Ee!==_n||Ve!==sn)&&(i.stencilOp(it,_n,sn),j=it,Ee=_n,Ve=sn)},setLocked:function(it){C=it},setClear:function(it){ft!==it&&(i.clearStencil(it),ft=it)},reset:function(){C=!1,ae=null,q=null,ge=null,le=null,j=null,Ee=null,Ve=null,ft=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},p={},h={},m=new WeakMap,v=[],S=null,f=!1,d=null,M=null,b=null,T=null,I=null,A=null,P=null,_=new Oe(0,0,0),E=0,N=!1,w=null,U=null,X=null,H=null,D=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,$=0,te=i.getParameter(i.VERSION);te.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=$>=1):te.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=$>=2);let ne=null,ye={},be=i.getParameter(i.SCISSOR_BOX),Xe=i.getParameter(i.VIEWPORT),qe=new ut().fromArray(be),Ue=new ut().fromArray(Xe);function J(C,ae,q,ge){let le=new Uint8Array(4),j=i.createTexture();i.bindTexture(C,j),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ee=0;Ee<q;Ee++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(ae+Ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return j}let ue={};ue[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(i.DEPTH_TEST),a.setFunc(ni),Ke(!1),De(mo),ie(i.CULL_FACE),Te(fn);function ie(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function Re(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function Fe(C,ae){return h[C]!==ae?(i.bindFramebuffer(C,ae),h[C]=ae,C===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ae),C===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function Pe(C,ae){let q=v,ge=!1;if(C){q=m.get(ae),q===void 0&&(q=[],m.set(ae,q));let le=C.textures;if(q.length!==le.length||q[0]!==i.COLOR_ATTACHMENT0){for(let j=0,Ee=le.length;j<Ee;j++)q[j]=i.COLOR_ATTACHMENT0+j;q.length=le.length,ge=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,ge=!0);ge&&i.drawBuffers(q)}function Q(C){return S!==C?(i.useProgram(C),S=C,!0):!1}let K={[Bn]:i.FUNC_ADD,[Ol]:i.FUNC_SUBTRACT,[Bl]:i.FUNC_REVERSE_SUBTRACT};K[zl]=i.MIN,K[Vl]=i.MAX;let Me={[kl]:i.ZERO,[Gl]:i.ONE,[Hl]:i.SRC_COLOR,[tr]:i.SRC_ALPHA,[Jl]:i.SRC_ALPHA_SATURATE,[Yl]:i.DST_COLOR,[Xl]:i.DST_ALPHA,[Wl]:i.ONE_MINUS_SRC_COLOR,[nr]:i.ONE_MINUS_SRC_ALPHA,[Zl]:i.ONE_MINUS_DST_COLOR,[ql]:i.ONE_MINUS_DST_ALPHA,[$l]:i.CONSTANT_COLOR,[Kl]:i.ONE_MINUS_CONSTANT_COLOR,[Ql]:i.CONSTANT_ALPHA,[jl]:i.ONE_MINUS_CONSTANT_ALPHA};function Te(C,ae,q,ge,le,j,Ee,Ve,ft,it){if(C===fn){f===!0&&(Re(i.BLEND),f=!1);return}if(f===!1&&(ie(i.BLEND),f=!0),C!==Fl){if(C!==d||it!==N){if((M!==Bn||I!==Bn)&&(i.blendEquation(i.FUNC_ADD),M=Bn,I=Bn),it)switch(C){case ti:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case go:i.blendFunc(i.ONE,i.ONE);break;case _o:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ne("WebGLState: Invalid blending: ",C);break}else switch(C){case ti:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case go:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _o:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xo:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",C);break}b=null,T=null,A=null,P=null,_.set(0,0,0),E=0,d=C,N=it}return}le=le||ae,j=j||q,Ee=Ee||ge,(ae!==M||le!==I)&&(i.blendEquationSeparate(K[ae],K[le]),M=ae,I=le),(q!==b||ge!==T||j!==A||Ee!==P)&&(i.blendFuncSeparate(Me[q],Me[ge],Me[j],Me[Ee]),b=q,T=ge,A=j,P=Ee),(Ve.equals(_)===!1||ft!==E)&&(i.blendColor(Ve.r,Ve.g,Ve.b,ft),_.copy(Ve),E=ft),d=C,N=!1}function Ae(C,ae){C.side===Yt?Re(i.CULL_FACE):ie(i.CULL_FACE);let q=C.side===Tt;ae&&(q=!q),Ke(q),C.blending===ti&&C.transparent===!1?Te(fn):Te(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ge=C.stencilWrite;o.setTest(ge),ge&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),R(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ke(C){w!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),w=C)}function De(C){C!==Dl?(ie(i.CULL_FACE),C!==U&&(C===mo?i.cullFace(i.BACK):C===Nl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),U=C}function tt(C){C!==X&&(k&&i.lineWidth(C),X=C)}function R(C,ae,q){C?(ie(i.POLYGON_OFFSET_FILL),(H!==ae||D!==q)&&(H=ae,D=q,a.getReversed()&&(ae=-ae),i.polygonOffset(ae,q))):Re(i.POLYGON_OFFSET_FILL)}function Ye(C){C?ie(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function Ie(C){C===void 0&&(C=i.TEXTURE0+V-1),ne!==C&&(i.activeTexture(C),ne=C)}function Ze(C,ae,q){q===void 0&&(ne===null?q=i.TEXTURE0+V-1:q=ne);let ge=ye[q];ge===void 0&&(ge={type:void 0,texture:void 0},ye[q]=ge),(ge.type!==C||ge.texture!==ae)&&(ne!==q&&(i.activeTexture(q),ne=q),i.bindTexture(C,ae||ue[C]),ge.type=C,ge.texture=ae)}function ce(){let C=ye[ne];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function rt(){try{i.compressedTexImage2D(...arguments)}catch(C){Ne("WebGLState:",C)}}function y(){try{i.compressedTexImage3D(...arguments)}catch(C){Ne("WebGLState:",C)}}function g(){try{i.texSubImage2D(...arguments)}catch(C){Ne("WebGLState:",C)}}function F(){try{i.texSubImage3D(...arguments)}catch(C){Ne("WebGLState:",C)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Ne("WebGLState:",C)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Ne("WebGLState:",C)}}function se(){try{i.texStorage2D(...arguments)}catch(C){Ne("WebGLState:",C)}}function he(){try{i.texStorage3D(...arguments)}catch(C){Ne("WebGLState:",C)}}function W(){try{i.texImage2D(...arguments)}catch(C){Ne("WebGLState:",C)}}function Z(){try{i.texImage3D(...arguments)}catch(C){Ne("WebGLState:",C)}}function me(C){return p[C]!==void 0?p[C]:i.getParameter(C)}function xe(C,ae){p[C]!==ae&&(i.pixelStorei(C,ae),p[C]=ae)}function oe(C){qe.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),qe.copy(C))}function re(C){Ue.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),Ue.copy(C))}function Be(C,ae){let q=c.get(ae);q===void 0&&(q=new WeakMap,c.set(ae,q));let ge=q.get(C);ge===void 0&&(ge=i.getUniformBlockIndex(ae,C.name),q.set(C,ge))}function Ge(C,ae){let ge=c.get(ae).get(C);l.get(ae)!==ge&&(i.uniformBlockBinding(ae,ge,C.__bindingPointIndex),l.set(ae,ge))}function je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},p={},ne=null,ye={},h={},m=new WeakMap,v=[],S=null,f=!1,d=null,M=null,b=null,T=null,I=null,A=null,P=null,_=new Oe(0,0,0),E=0,N=!1,w=null,U=null,X=null,H=null,D=null,qe.set(0,0,i.canvas.width,i.canvas.height),Ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:Re,bindFramebuffer:Fe,drawBuffers:Pe,useProgram:Q,setBlending:Te,setMaterial:Ae,setFlipSided:Ke,setCullFace:De,setLineWidth:tt,setPolygonOffset:R,setScissorTest:Ye,activeTexture:Ie,bindTexture:Ze,unbindTexture:ce,compressedTexImage2D:rt,compressedTexImage3D:y,texImage2D:W,texImage3D:Z,pixelStorei:xe,getParameter:me,updateUBOMapping:Be,uniformBlockBinding:Ge,texStorage2D:se,texStorage3D:he,texSubImage2D:g,texSubImage3D:F,compressedTexSubImage2D:Y,compressedTexSubImage3D:ee,scissor:oe,viewport:re,reset:je}}function Tm(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,u=new WeakMap,p=new Set,h,m=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(y,g){return v?new OffscreenCanvas(y,g):ji("canvas")}function f(y,g,F){let Y=1,ee=rt(y);if((ee.width>F||ee.height>F)&&(Y=F/Math.max(ee.width,ee.height)),Y<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let se=Math.floor(Y*ee.width),he=Math.floor(Y*ee.height);h===void 0&&(h=S(se,he));let W=g?S(se,he):h;return W.width=se,W.height=he,W.getContext("2d").drawImage(y,0,0,se,he),Le("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+se+"x"+he+")."),W}else return"data"in y&&Le("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),y;return y}function d(y){return y.generateMipmaps}function M(y){i.generateMipmap(y)}function b(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(y,g,F,Y,ee,se=!1){if(y!==null){if(i[y]!==void 0)return i[y];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let he;Y&&(he=e.get("EXT_texture_norm16"),he||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=g;if(g===i.RED&&(F===i.FLOAT&&(W=i.R32F),F===i.HALF_FLOAT&&(W=i.R16F),F===i.UNSIGNED_BYTE&&(W=i.R8),F===i.UNSIGNED_SHORT&&he&&(W=he.R16_EXT),F===i.SHORT&&he&&(W=he.R16_SNORM_EXT)),g===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(W=i.R8UI),F===i.UNSIGNED_SHORT&&(W=i.R16UI),F===i.UNSIGNED_INT&&(W=i.R32UI),F===i.BYTE&&(W=i.R8I),F===i.SHORT&&(W=i.R16I),F===i.INT&&(W=i.R32I)),g===i.RG&&(F===i.FLOAT&&(W=i.RG32F),F===i.HALF_FLOAT&&(W=i.RG16F),F===i.UNSIGNED_BYTE&&(W=i.RG8),F===i.UNSIGNED_SHORT&&he&&(W=he.RG16_EXT),F===i.SHORT&&he&&(W=he.RG16_SNORM_EXT)),g===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(W=i.RG8UI),F===i.UNSIGNED_SHORT&&(W=i.RG16UI),F===i.UNSIGNED_INT&&(W=i.RG32UI),F===i.BYTE&&(W=i.RG8I),F===i.SHORT&&(W=i.RG16I),F===i.INT&&(W=i.RG32I)),g===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(W=i.RGB8UI),F===i.UNSIGNED_SHORT&&(W=i.RGB16UI),F===i.UNSIGNED_INT&&(W=i.RGB32UI),F===i.BYTE&&(W=i.RGB8I),F===i.SHORT&&(W=i.RGB16I),F===i.INT&&(W=i.RGB32I)),g===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),F===i.UNSIGNED_INT&&(W=i.RGBA32UI),F===i.BYTE&&(W=i.RGBA8I),F===i.SHORT&&(W=i.RGBA16I),F===i.INT&&(W=i.RGBA32I)),g===i.RGB&&(F===i.UNSIGNED_SHORT&&he&&(W=he.RGB16_EXT),F===i.SHORT&&he&&(W=he.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),g===i.RGBA){let Z=se?Qi:Je.getTransfer(ee);F===i.FLOAT&&(W=i.RGBA32F),F===i.HALF_FLOAT&&(W=i.RGBA16F),F===i.UNSIGNED_BYTE&&(W=Z===nt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&he&&(W=he.RGBA16_EXT),F===i.SHORT&&he&&(W=he.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function I(y,g){let F;return y?g===null||g===nn||g===Bi?F=i.DEPTH24_STENCIL8:g===Zt?F=i.DEPTH32F_STENCIL8:g===Oi&&(F=i.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===nn||g===Bi?F=i.DEPTH_COMPONENT24:g===Zt?F=i.DEPTH_COMPONENT32F:g===Oi&&(F=i.DEPTH_COMPONENT16),F}function A(y,g){return d(y)===!0||y.isFramebufferTexture&&y.minFilter!==yt&&y.minFilter!==St?Math.log2(Math.max(g.width,g.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?g.mipmaps.length:1}function P(y){let g=y.target;g.removeEventListener("dispose",P),E(g),g.isVideoTexture&&u.delete(g),g.isHTMLTexture&&p.delete(g)}function _(y){let g=y.target;g.removeEventListener("dispose",_),w(g)}function E(y){let g=n.get(y);if(g.__webglInit===void 0)return;let F=y.source,Y=m.get(F);if(Y){let ee=Y[g.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&N(y),Object.keys(Y).length===0&&m.delete(F)}n.remove(y)}function N(y){let g=n.get(y);i.deleteTexture(g.__webglTexture);let F=y.source,Y=m.get(F);delete Y[g.__cacheKey],a.memory.textures--}function w(y){let g=n.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),n.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(g.__webglFramebuffer[Y]))for(let ee=0;ee<g.__webglFramebuffer[Y].length;ee++)i.deleteFramebuffer(g.__webglFramebuffer[Y][ee]);else i.deleteFramebuffer(g.__webglFramebuffer[Y]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[Y])}else{if(Array.isArray(g.__webglFramebuffer))for(let Y=0;Y<g.__webglFramebuffer.length;Y++)i.deleteFramebuffer(g.__webglFramebuffer[Y]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let Y=0;Y<g.__webglColorRenderbuffer.length;Y++)g.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[Y]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let F=y.textures;for(let Y=0,ee=F.length;Y<ee;Y++){let se=n.get(F[Y]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),a.memory.textures--),n.remove(F[Y])}n.remove(y)}let U=0;function X(){U=0}function H(){return U}function D(y){U=y}function V(){let y=U;return y>=s.maxTextures&&Le("WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+s.maxTextures),U+=1,y}function k(y){let g=[];return g.push(y.wrapS),g.push(y.wrapT),g.push(y.wrapR||0),g.push(y.magFilter),g.push(y.minFilter),g.push(y.anisotropy),g.push(y.internalFormat),g.push(y.format),g.push(y.type),g.push(y.generateMipmaps),g.push(y.premultiplyAlpha),g.push(y.flipY),g.push(y.unpackAlignment),g.push(y.colorSpace),g.join()}function $(y,g){let F=n.get(y);if(y.isVideoTexture&&Ze(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&F.__version!==y.version){let Y=y.image;if(Y===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(F,y,g);return}}else y.isExternalTexture&&(F.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+g)}function te(y,g){let F=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&F.__version!==y.version){Re(F,y,g);return}else y.isExternalTexture&&(F.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+g)}function ne(y,g){let F=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&F.__version!==y.version){Re(F,y,g);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+g)}function ye(y,g){let F=n.get(y);if(y.isCubeDepthTexture!==!0&&y.version>0&&F.__version!==y.version){Fe(F,y,g);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+g)}let be={[ii]:i.REPEAT,[ln]:i.CLAMP_TO_EDGE,[hr]:i.MIRRORED_REPEAT},Xe={[yt]:i.NEAREST,[nc]:i.NEAREST_MIPMAP_NEAREST,[xs]:i.NEAREST_MIPMAP_LINEAR,[St]:i.LINEAR,[Fr]:i.LINEAR_MIPMAP_NEAREST,[Wn]:i.LINEAR_MIPMAP_LINEAR},qe={[rc]:i.NEVER,[hc]:i.ALWAYS,[ac]:i.LESS,[Ma]:i.LEQUAL,[oc]:i.EQUAL,[Sa]:i.GEQUAL,[lc]:i.GREATER,[cc]:i.NOTEQUAL};function Ue(y,g){if(g.type===Zt&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===St||g.magFilter===Fr||g.magFilter===xs||g.magFilter===Wn||g.minFilter===St||g.minFilter===Fr||g.minFilter===xs||g.minFilter===Wn)&&Le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(y,i.TEXTURE_WRAP_S,be[g.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,be[g.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,be[g.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,Xe[g.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,Xe[g.minFilter]),g.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,qe[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===yt||g.minFilter!==xs&&g.minFilter!==Wn||g.type===Zt&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(y,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function J(y,g){let F=!1;y.__webglInit===void 0&&(y.__webglInit=!0,g.addEventListener("dispose",P));let Y=g.source,ee=m.get(Y);ee===void 0&&(ee={},m.set(Y,ee));let se=k(g);if(se!==y.__cacheKey){ee[se]===void 0&&(ee[se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),ee[se].usedTimes++;let he=ee[y.__cacheKey];he!==void 0&&(ee[y.__cacheKey].usedTimes--,he.usedTimes===0&&N(g)),y.__cacheKey=se,y.__webglTexture=ee[se].texture}return F}function ue(y,g,F){return Math.floor(Math.floor(y/F)/g)}function ie(y,g,F,Y){let se=y.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,F,Y,g.data);else{se.sort((xe,oe)=>xe.start-oe.start);let he=0;for(let xe=1;xe<se.length;xe++){let oe=se[he],re=se[xe],Be=oe.start+oe.count,Ge=ue(re.start,g.width,4),je=ue(oe.start,g.width,4);re.start<=Be+1&&Ge===je&&ue(re.start+re.count-1,g.width,4)===Ge?oe.count=Math.max(oe.count,re.start+re.count-oe.start):(++he,se[he]=re)}se.length=he+1;let W=t.getParameter(i.UNPACK_ROW_LENGTH),Z=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let xe=0,oe=se.length;xe<oe;xe++){let re=se[xe],Be=Math.floor(re.start/4),Ge=Math.ceil(re.count/4),je=Be%g.width,C=Math.floor(Be/g.width),ae=Ge,q=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,je),t.pixelStorei(i.UNPACK_SKIP_ROWS,C),t.texSubImage2D(i.TEXTURE_2D,0,je,C,ae,q,F,Y,g.data)}y.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,W),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function Re(y,g,F){let Y=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(Y=i.TEXTURE_3D);let ee=J(y,g),se=g.source;t.bindTexture(Y,y.__webglTexture,i.TEXTURE0+F);let he=n.get(se);if(se.version!==he.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){let q=Je.getPrimaries(Je.workingColorSpace),ge=g.colorSpace===wn?null:Je.getPrimaries(g.colorSpace),le=g.colorSpace===wn||q===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le)}t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment);let Z=f(g.image,!1,s.maxTextureSize);Z=ce(g,Z);let me=r.convert(g.format,g.colorSpace),xe=r.convert(g.type),oe=T(g.internalFormat,me,xe,g.normalized,g.colorSpace,g.isVideoTexture);Ue(Y,g);let re,Be=g.mipmaps,Ge=g.isVideoTexture!==!0,je=he.__version===void 0||ee===!0,C=se.dataReady,ae=A(g,Z);if(g.isDepthTexture)oe=I(g.format===Xn,g.type),je&&(Ge?t.texStorage2D(i.TEXTURE_2D,1,oe,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,oe,Z.width,Z.height,0,me,xe,null));else if(g.isDataTexture)if(Be.length>0){Ge&&je&&t.texStorage2D(i.TEXTURE_2D,ae,oe,Be[0].width,Be[0].height);for(let q=0,ge=Be.length;q<ge;q++)re=Be[q],Ge?C&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,re.width,re.height,me,xe,re.data):t.texImage2D(i.TEXTURE_2D,q,oe,re.width,re.height,0,me,xe,re.data);g.generateMipmaps=!1}else Ge?(je&&t.texStorage2D(i.TEXTURE_2D,ae,oe,Z.width,Z.height),C&&ie(g,Z,me,xe)):t.texImage2D(i.TEXTURE_2D,0,oe,Z.width,Z.height,0,me,xe,Z.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){Ge&&je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,oe,Be[0].width,Be[0].height,Z.depth);for(let q=0,ge=Be.length;q<ge;q++)if(re=Be[q],g.format!==Jt)if(me!==null)if(Ge){if(C)if(g.layerUpdates.size>0){let le=zo(re.width,re.height,g.format,g.type);for(let j of g.layerUpdates){let Ee=re.data.subarray(j*le/re.data.BYTES_PER_ELEMENT,(j+1)*le/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,j,re.width,re.height,1,me,Ee)}g.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,re.width,re.height,Z.depth,me,re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,oe,re.width,re.height,Z.depth,0,re.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?C&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,re.width,re.height,Z.depth,me,xe,re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,oe,re.width,re.height,Z.depth,0,me,xe,re.data)}else{Ge&&je&&t.texStorage2D(i.TEXTURE_2D,ae,oe,Be[0].width,Be[0].height);for(let q=0,ge=Be.length;q<ge;q++)re=Be[q],g.format!==Jt?me!==null?Ge?C&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,re.width,re.height,me,re.data):t.compressedTexImage2D(i.TEXTURE_2D,q,oe,re.width,re.height,0,re.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?C&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,re.width,re.height,me,xe,re.data):t.texImage2D(i.TEXTURE_2D,q,oe,re.width,re.height,0,me,xe,re.data)}else if(g.isDataArrayTexture)if(Ge){if(je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,oe,Z.width,Z.height,Z.depth),C)if(g.layerUpdates.size>0){let q=zo(Z.width,Z.height,g.format,g.type);for(let ge of g.layerUpdates){let le=Z.data.subarray(ge*q/Z.data.BYTES_PER_ELEMENT,(ge+1)*q/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,Z.width,Z.height,1,me,xe,le)}g.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,me,xe,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,oe,Z.width,Z.height,Z.depth,0,me,xe,Z.data);else if(g.isData3DTexture)Ge?(je&&t.texStorage3D(i.TEXTURE_3D,ae,oe,Z.width,Z.height,Z.depth),C&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,me,xe,Z.data)):t.texImage3D(i.TEXTURE_3D,0,oe,Z.width,Z.height,Z.depth,0,me,xe,Z.data);else if(g.isFramebufferTexture){if(je)if(Ge)t.texStorage2D(i.TEXTURE_2D,ae,oe,Z.width,Z.height);else{let q=Z.width,ge=Z.height;for(let le=0;le<ae;le++)t.texImage2D(i.TEXTURE_2D,le,oe,q,ge,0,me,xe,null),q>>=1,ge>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in i){let q=i.canvas;if(q.hasAttribute("layoutsubtree")||q.setAttribute("layoutsubtree","true"),Z.parentNode!==q){q.appendChild(Z),p.add(g),q.onpaint=Ve=>{let ft=Ve.changedElements;for(let it of p)ft.includes(it.image)&&(it.needsUpdate=!0)},q.requestPaint();return}let ge=0,le=i.RGBA,j=i.RGBA,Ee=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,ge,le,j,Ee,Z),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Be.length>0){if(Ge&&je){let q=rt(Be[0]);t.texStorage2D(i.TEXTURE_2D,ae,oe,q.width,q.height)}for(let q=0,ge=Be.length;q<ge;q++)re=Be[q],Ge?C&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,me,xe,re):t.texImage2D(i.TEXTURE_2D,q,oe,me,xe,re);g.generateMipmaps=!1}else if(Ge){if(je){let q=rt(Z);t.texStorage2D(i.TEXTURE_2D,ae,oe,q.width,q.height)}C&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,xe,Z)}else t.texImage2D(i.TEXTURE_2D,0,oe,me,xe,Z);d(g)&&M(Y),he.__version=se.version,g.onUpdate&&g.onUpdate(g)}y.__version=g.version}function Fe(y,g,F){if(g.image.length!==6)return;let Y=J(y,g),ee=g.source;t.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+F);let se=n.get(ee);if(ee.version!==se.__version||Y===!0){t.activeTexture(i.TEXTURE0+F);let he=Je.getPrimaries(Je.workingColorSpace),W=g.colorSpace===wn?null:Je.getPrimaries(g.colorSpace),Z=g.colorSpace===wn||he===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let me=g.isCompressedTexture||g.image[0].isCompressedTexture,xe=g.image[0]&&g.image[0].isDataTexture,oe=[];for(let j=0;j<6;j++)!me&&!xe?oe[j]=f(g.image[j],!0,s.maxCubemapSize):oe[j]=xe?g.image[j].image:g.image[j],oe[j]=ce(g,oe[j]);let re=oe[0],Be=r.convert(g.format,g.colorSpace),Ge=r.convert(g.type),je=T(g.internalFormat,Be,Ge,g.normalized,g.colorSpace),C=g.isVideoTexture!==!0,ae=se.__version===void 0||Y===!0,q=ee.dataReady,ge=A(g,re);Ue(i.TEXTURE_CUBE_MAP,g);let le;if(me){C&&ae&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,je,re.width,re.height);for(let j=0;j<6;j++){le=oe[j].mipmaps;for(let Ee=0;Ee<le.length;Ee++){let Ve=le[Ee];g.format!==Jt?Be!==null?C?q&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee,0,0,Ve.width,Ve.height,Be,Ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee,je,Ve.width,Ve.height,0,Ve.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):C?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee,0,0,Ve.width,Ve.height,Be,Ge,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee,je,Ve.width,Ve.height,0,Be,Ge,Ve.data)}}}else{if(le=g.mipmaps,C&&ae){le.length>0&&ge++;let j=rt(oe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,je,j.width,j.height)}for(let j=0;j<6;j++)if(xe){C?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,oe[j].width,oe[j].height,Be,Ge,oe[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,je,oe[j].width,oe[j].height,0,Be,Ge,oe[j].data);for(let Ee=0;Ee<le.length;Ee++){let ft=le[Ee].image[j].image;C?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee+1,0,0,ft.width,ft.height,Be,Ge,ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee+1,je,ft.width,ft.height,0,Be,Ge,ft.data)}}else{C?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Be,Ge,oe[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,je,Be,Ge,oe[j]);for(let Ee=0;Ee<le.length;Ee++){let Ve=le[Ee];C?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee+1,0,0,Be,Ge,Ve.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee+1,je,Be,Ge,Ve.image[j])}}}d(g)&&M(i.TEXTURE_CUBE_MAP),se.__version=ee.version,g.onUpdate&&g.onUpdate(g)}y.__version=g.version}function Pe(y,g,F,Y,ee,se){let he=r.convert(F.format,F.colorSpace),W=r.convert(F.type),Z=T(F.internalFormat,he,W,F.normalized,F.colorSpace),me=n.get(g),xe=n.get(F);if(xe.__renderTarget=g,!me.__hasExternalTextures){let oe=Math.max(1,g.width>>se),re=Math.max(1,g.height>>se);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,se,Z,oe,re,g.depth,0,he,W,null):t.texImage2D(ee,se,Z,oe,re,0,he,W,null)}t.bindFramebuffer(i.FRAMEBUFFER,y),Ie(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,ee,xe.__webglTexture,0,Ye(g)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,ee,xe.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(y,g,F){if(i.bindRenderbuffer(i.RENDERBUFFER,y),g.depthBuffer){let Y=g.depthTexture,ee=Y&&Y.isDepthTexture?Y.type:null,se=I(g.stencilBuffer,ee),he=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ie(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ye(g),se,g.width,g.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye(g),se,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,se,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,y)}else{let Y=g.textures;for(let ee=0;ee<Y.length;ee++){let se=Y[ee],he=r.convert(se.format,se.colorSpace),W=r.convert(se.type),Z=T(se.internalFormat,he,W,se.normalized,se.colorSpace);Ie(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ye(g),Z,g.width,g.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye(g),Z,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,Z,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function K(y,g,F){let Y=g.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,y),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(g.depthTexture);if(ee.__renderTarget=g,(!ee.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),Y){if(ee.__webglInit===void 0&&(ee.__webglInit=!0,g.depthTexture.addEventListener("dispose",P)),ee.__webglTexture===void 0){ee.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),Ue(i.TEXTURE_CUBE_MAP,g.depthTexture);let me=r.convert(g.depthTexture.format),xe=r.convert(g.depthTexture.type),oe;g.depthTexture.format===cn?oe=i.DEPTH_COMPONENT24:g.depthTexture.format===Xn&&(oe=i.DEPTH24_STENCIL8);for(let re=0;re<6;re++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,oe,g.width,g.height,0,me,xe,null)}}else $(g.depthTexture,0);let se=ee.__webglTexture,he=Ye(g),W=Y?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,Z=g.depthTexture.format===Xn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(g.depthTexture.format===cn)Ie(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,W,se,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,Z,W,se,0);else if(g.depthTexture.format===Xn)Ie(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,W,se,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,Z,W,se,0);else throw new Error("Unknown depthTexture format")}function Me(y){let g=n.get(y),F=y.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==y.depthTexture){let Y=y.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),Y){let ee=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,Y.removeEventListener("dispose",ee)};Y.addEventListener("dispose",ee),g.__depthDisposeCallback=ee}g.__boundDepthTexture=Y}if(y.depthTexture&&!g.__autoAllocateDepthBuffer)if(F)for(let Y=0;Y<6;Y++)K(g.__webglFramebuffer[Y],y,Y);else{let Y=y.texture.mipmaps;Y&&Y.length>0?K(g.__webglFramebuffer[0],y,0):K(g.__webglFramebuffer,y,0)}else if(F){g.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[Y]),g.__webglDepthbuffer[Y]===void 0)g.__webglDepthbuffer[Y]=i.createRenderbuffer(),Q(g.__webglDepthbuffer[Y],y,!1);else{let ee=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=g.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,se)}}else{let Y=y.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),Q(g.__webglDepthbuffer,y,!1);else{let ee=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,se)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(y,g,F){let Y=n.get(y);g!==void 0&&Pe(Y.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Me(y)}function Ae(y){let g=y.texture,F=n.get(y),Y=n.get(g);y.addEventListener("dispose",_);let ee=y.textures,se=y.isWebGLCubeRenderTarget===!0,he=ee.length>1;if(he||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=g.version,a.memory.textures++),se){F.__webglFramebuffer=[];for(let W=0;W<6;W++)if(g.mipmaps&&g.mipmaps.length>0){F.__webglFramebuffer[W]=[];for(let Z=0;Z<g.mipmaps.length;Z++)F.__webglFramebuffer[W][Z]=i.createFramebuffer()}else F.__webglFramebuffer[W]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){F.__webglFramebuffer=[];for(let W=0;W<g.mipmaps.length;W++)F.__webglFramebuffer[W]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(he)for(let W=0,Z=ee.length;W<Z;W++){let me=n.get(ee[W]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&Ie(y)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let W=0;W<ee.length;W++){let Z=ee[W];F.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[W]);let me=r.convert(Z.format,Z.colorSpace),xe=r.convert(Z.type),oe=T(Z.internalFormat,me,xe,Z.normalized,Z.colorSpace,y.isXRRenderTarget===!0),re=Ye(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,re,oe,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,F.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Q(F.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Ue(i.TEXTURE_CUBE_MAP,g);for(let W=0;W<6;W++)if(g.mipmaps&&g.mipmaps.length>0)for(let Z=0;Z<g.mipmaps.length;Z++)Pe(F.__webglFramebuffer[W][Z],y,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Z);else Pe(F.__webglFramebuffer[W],y,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);d(g)&&M(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(he){for(let W=0,Z=ee.length;W<Z;W++){let me=ee[W],xe=n.get(me),oe=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(oe=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,xe.__webglTexture),Ue(oe,me),Pe(F.__webglFramebuffer,y,me,i.COLOR_ATTACHMENT0+W,oe,0),d(me)&&M(oe)}t.unbindTexture()}else{let W=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(W=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(W,Y.__webglTexture),Ue(W,g),g.mipmaps&&g.mipmaps.length>0)for(let Z=0;Z<g.mipmaps.length;Z++)Pe(F.__webglFramebuffer[Z],y,g,i.COLOR_ATTACHMENT0,W,Z);else Pe(F.__webglFramebuffer,y,g,i.COLOR_ATTACHMENT0,W,0);d(g)&&M(W),t.unbindTexture()}y.depthBuffer&&Me(y)}function Ke(y){let g=y.textures;for(let F=0,Y=g.length;F<Y;F++){let ee=g[F];if(d(ee)){let se=b(y),he=n.get(ee).__webglTexture;t.bindTexture(se,he),M(se),t.unbindTexture()}}}let De=[],tt=[];function R(y){if(y.samples>0){if(Ie(y)===!1){let g=y.textures,F=y.width,Y=y.height,ee=i.COLOR_BUFFER_BIT,se=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(y),W=g.length>1;if(W)for(let me=0;me<g.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer);let Z=y.texture.mipmaps;Z&&Z.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let me=0;me<g.length;me++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[me]);let xe=n.get(g[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xe,0)}i.blitFramebuffer(0,0,F,Y,0,0,F,Y,ee,i.NEAREST),l===!0&&(De.length=0,tt.length=0,De.push(i.COLOR_ATTACHMENT0+me),y.depthBuffer&&y.resolveDepthBuffer===!1&&(De.push(se),tt.push(se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,tt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,De))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let me=0;me<g.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,he.__webglColorRenderbuffer[me]);let xe=n.get(g[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&l){let g=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function Ye(y){return Math.min(s.maxSamples,y.samples)}function Ie(y){let g=n.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Ze(y){let g=a.render.frame;u.get(y)!==g&&(u.set(y,g),y.update())}function ce(y,g){let F=y.colorSpace,Y=y.format,ee=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||F!==Ki&&F!==wn&&(Je.getTransfer(F)===nt?(Y!==Jt||ee!==Ut)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",F)),g}function rt(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=X,this.getTextureUnits=H,this.setTextureUnits=D,this.setTexture2D=$,this.setTexture2DArray=te,this.setTexture3D=ne,this.setTextureCube=ye,this.rebindTextures=Te,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=Ke,this.updateMultisampleRenderTarget=R,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=Ie,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Am(i,e){function t(n,s=wn){let r,a=Je.getTransfer(s);if(n===Ut)return i.UNSIGNED_BYTE;if(n===Br)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ro)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Io)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wo)return i.BYTE;if(n===Co)return i.SHORT;if(n===Oi)return i.UNSIGNED_SHORT;if(n===Or)return i.INT;if(n===nn)return i.UNSIGNED_INT;if(n===Zt)return i.FLOAT;if(n===pn)return i.HALF_FLOAT;if(n===Po)return i.ALPHA;if(n===Lo)return i.RGB;if(n===Jt)return i.RGBA;if(n===cn)return i.DEPTH_COMPONENT;if(n===Xn)return i.DEPTH_STENCIL;if(n===Vr)return i.RED;if(n===kr)return i.RED_INTEGER;if(n===qn)return i.RG;if(n===Gr)return i.RG_INTEGER;if(n===Hr)return i.RGBA_INTEGER;if(n===vs||n===ys||n===Ms||n===Ss)if(a===nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ms)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ss)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ys)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ms)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ss)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wr||n===Xr||n===qr||n===Yr)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zr||n===Jr||n===$r||n===Kr||n===Qr||n===bs||n===jr)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zr||n===Jr)return a===nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$r)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Kr)return r.COMPRESSED_R11_EAC;if(n===Qr)return r.COMPRESSED_SIGNED_R11_EAC;if(n===bs)return r.COMPRESSED_RG11_EAC;if(n===jr)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ea||n===ta||n===na||n===ia||n===sa||n===ra||n===aa||n===oa||n===la||n===ca||n===ha||n===ua||n===da||n===fa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ea)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ta)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===na)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ia)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sa)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ra)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===aa)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oa)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===la)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ca)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ha)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ua)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===da)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fa)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pa||n===ma||n===ga)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===pa)return a===nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ma)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ga)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_a||n===xa||n===Ts||n===va)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_a)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ts)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===va)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Em=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wm=`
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

}`,jo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ls(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new kt({vertexShader:Em,fragmentShader:wm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},el=class extends hn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,p=null,h=null,m=null,v=null,S=typeof XRWebGLBinding<"u",f=new jo,d={},M=t.getContextAttributes(),b=null,T=null,I=[],A=[],P=new et,_=null,E=new Ct;E.viewport=new ut;let N=new Ct;N.viewport=new ut;let w=[E,N],U=new Dr,X=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ue=I[J];return ue===void 0&&(ue=new Ii,I[J]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(J){let ue=I[J];return ue===void 0&&(ue=new Ii,I[J]=ue),ue.getGripSpace()},this.getHand=function(J){let ue=I[J];return ue===void 0&&(ue=new Ii,I[J]=ue),ue.getHandSpace()};function D(J){let ue=A.indexOf(J.inputSource);if(ue===-1)return;let ie=I[ue];ie!==void 0&&(ie.update(J.inputSource,J.frame,c||a),ie.dispatchEvent({type:J.type,data:J.inputSource}))}function V(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",k);for(let J=0;J<I.length;J++){let ue=A[J];ue!==null&&(A[J]=null,I[J].disconnect(ue))}X=null,H=null,f.reset();for(let J in d)delete d[J];e.setRenderTarget(b),m=null,h=null,p=null,s=null,T=null,Ue.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",V),s.addEventListener("inputsourceschange",k),M.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(P),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,Re=null,Fe=null;M.depth&&(Fe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=M.stencil?Xn:cn,Re=M.stencil?Bi:nn);let Pe={colorFormat:t.RGBA8,depthFormat:Fe,scaleFactor:r};p=this.getBinding(),h=p.createProjectionLayer(Pe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),T=new zt(h.textureWidth,h.textureHeight,{format:Jt,type:Ut,depthTexture:new En(h.textureWidth,h.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ie={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),T=new zt(m.framebufferWidth,m.framebufferHeight,{format:Jt,type:Ut,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ue.setContext(s),Ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function k(J){for(let ue=0;ue<J.removed.length;ue++){let ie=J.removed[ue],Re=A.indexOf(ie);Re>=0&&(A[Re]=null,I[Re].disconnect(ie))}for(let ue=0;ue<J.added.length;ue++){let ie=J.added[ue],Re=A.indexOf(ie);if(Re===-1){for(let Pe=0;Pe<I.length;Pe++)if(Pe>=A.length){A.push(ie),Re=Pe;break}else if(A[Pe]===null){A[Pe]=ie,Re=Pe;break}if(Re===-1)break}let Fe=I[Re];Fe&&Fe.connect(ie)}}let $=new O,te=new O;function ne(J,ue,ie){$.setFromMatrixPosition(ue.matrixWorld),te.setFromMatrixPosition(ie.matrixWorld);let Re=$.distanceTo(te),Fe=ue.projectionMatrix.elements,Pe=ie.projectionMatrix.elements,Q=Fe[14]/(Fe[10]-1),K=Fe[14]/(Fe[10]+1),Me=(Fe[9]+1)/Fe[5],Te=(Fe[9]-1)/Fe[5],Ae=(Fe[8]-1)/Fe[0],Ke=(Pe[8]+1)/Pe[0],De=Q*Ae,tt=Q*Ke,R=Re/(-Ae+Ke),Ye=R*-Ae;if(ue.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ye),J.translateZ(R),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Fe[10]===-1)J.projectionMatrix.copy(ue.projectionMatrix),J.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{let Ie=Q+R,Ze=K+R,ce=De-Ye,rt=tt+(Re-Ye),y=Me*K/Ze*Ie,g=Te*K/Ze*Ie;J.projectionMatrix.makePerspective(ce,rt,y,g,Ie,Ze),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ye(J,ue){ue===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ue.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ue=J.near,ie=J.far;f.texture!==null&&(f.depthNear>0&&(ue=f.depthNear),f.depthFar>0&&(ie=f.depthFar)),U.near=N.near=E.near=ue,U.far=N.far=E.far=ie,(X!==U.near||H!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),X=U.near,H=U.far),U.layers.mask=J.layers.mask|6,E.layers.mask=U.layers.mask&-5,N.layers.mask=U.layers.mask&-3;let Re=J.parent,Fe=U.cameras;ye(U,Re);for(let Pe=0;Pe<Fe.length;Pe++)ye(Fe[Pe],Re);Fe.length===2?ne(U,E,N):U.projectionMatrix.copy(E.projectionMatrix),be(J,U,Re)};function be(J,ue,ie){ie===null?J.matrix.copy(ue.matrixWorld):(J.matrix.copy(ie.matrixWorld),J.matrix.invert(),J.matrix.multiply(ue.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ue.projectionMatrix),J.projectionMatrixInverse.copy(ue.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=fr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(J){l=J,h!==null&&(h.fixedFoveation=J),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=J)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(U)},this.getCameraTexture=function(J){return d[J]};let Xe=null;function qe(J,ue){if(u=ue.getViewerPose(c||a),v=ue,u!==null){let ie=u.views;m!==null&&(e.setRenderTargetFramebuffer(T,m.framebuffer),e.setRenderTarget(T));let Re=!1;ie.length!==U.cameras.length&&(U.cameras.length=0,Re=!0);for(let K=0;K<ie.length;K++){let Me=ie[K],Te=null;if(m!==null)Te=m.getViewport(Me);else{let Ke=p.getViewSubImage(h,Me);Te=Ke.viewport,K===0&&(e.setRenderTargetTextures(T,Ke.colorTexture,Ke.depthStencilTexture),e.setRenderTarget(T))}let Ae=w[K];Ae===void 0&&(Ae=new Ct,Ae.layers.enable(K),Ae.viewport=new ut,w[K]=Ae),Ae.matrix.fromArray(Me.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(Me.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(Te.x,Te.y,Te.width,Te.height),K===0&&(U.matrix.copy(Ae.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Re===!0&&U.cameras.push(Ae)}let Fe=s.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){p=n.getBinding();let K=p.getDepthInformation(ie[0]);K&&K.isValid&&K.texture&&f.init(K,s.renderState)}if(Fe&&Fe.includes("camera-access")&&S){e.state.unbindTexture(),p=n.getBinding();for(let K=0;K<ie.length;K++){let Me=ie[K].camera;if(Me){let Te=d[Me];Te||(Te=new ls,d[Me]=Te);let Ae=p.getCameraImage(Me);Te.sourceTexture=Ae}}}}for(let ie=0;ie<I.length;ie++){let Re=A[ie],Fe=I[ie];Re!==null&&Fe!==void 0&&Fe.update(Re,ue,c||a)}Xe&&Xe(J,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),v=null}let Ue=new Vc;Ue.setAnimationLoop(qe),this.setAnimationLoop=function(J){Xe=J},this.dispose=function(){}}},Cm=new lt,qc=new ze;qc.set(-1,0,0,0,1,0,0,0,1);function Rm(i,e){function t(f,d){f.matrixAutoUpdate===!0&&f.updateMatrix(),d.value.copy(f.matrix)}function n(f,d){d.color.getRGB(f.fogColor.value,Fo(i)),d.isFog?(f.fogNear.value=d.near,f.fogFar.value=d.far):d.isFogExp2&&(f.fogDensity.value=d.density)}function s(f,d,M,b,T){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(f,d):d.isMeshLambertMaterial?(r(f,d),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(f,d),p(f,d)):d.isMeshPhongMaterial?(r(f,d),u(f,d),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(f,d),h(f,d),d.isMeshPhysicalMaterial&&m(f,d,T)):d.isMeshMatcapMaterial?(r(f,d),v(f,d)):d.isMeshDepthMaterial?r(f,d):d.isMeshDistanceMaterial?(r(f,d),S(f,d)):d.isMeshNormalMaterial?r(f,d):d.isLineBasicMaterial?(a(f,d),d.isLineDashedMaterial&&o(f,d)):d.isPointsMaterial?l(f,d,M,b):d.isSpriteMaterial?c(f,d):d.isShadowMaterial?(f.color.value.copy(d.color),f.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(f,d){f.opacity.value=d.opacity,d.color&&f.diffuse.value.copy(d.color),d.emissive&&f.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.bumpMap&&(f.bumpMap.value=d.bumpMap,t(d.bumpMap,f.bumpMapTransform),f.bumpScale.value=d.bumpScale,d.side===Tt&&(f.bumpScale.value*=-1)),d.normalMap&&(f.normalMap.value=d.normalMap,t(d.normalMap,f.normalMapTransform),f.normalScale.value.copy(d.normalScale),d.side===Tt&&f.normalScale.value.negate()),d.displacementMap&&(f.displacementMap.value=d.displacementMap,t(d.displacementMap,f.displacementMapTransform),f.displacementScale.value=d.displacementScale,f.displacementBias.value=d.displacementBias),d.emissiveMap&&(f.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,f.emissiveMapTransform)),d.specularMap&&(f.specularMap.value=d.specularMap,t(d.specularMap,f.specularMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest);let M=e.get(d),b=M.envMap,T=M.envMapRotation;b&&(f.envMap.value=b,f.envMapRotation.value.setFromMatrix4(Cm.makeRotationFromEuler(T)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(qc),f.reflectivity.value=d.reflectivity,f.ior.value=d.ior,f.refractionRatio.value=d.refractionRatio),d.lightMap&&(f.lightMap.value=d.lightMap,f.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,f.lightMapTransform)),d.aoMap&&(f.aoMap.value=d.aoMap,f.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,f.aoMapTransform))}function a(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform))}function o(f,d){f.dashSize.value=d.dashSize,f.totalSize.value=d.dashSize+d.gapSize,f.scale.value=d.scale}function l(f,d,M,b){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.size.value=d.size*M,f.scale.value=b*.5,d.map&&(f.map.value=d.map,t(d.map,f.uvTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function c(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.rotation.value=d.rotation,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function u(f,d){f.specular.value.copy(d.specular),f.shininess.value=Math.max(d.shininess,1e-4)}function p(f,d){d.gradientMap&&(f.gradientMap.value=d.gradientMap)}function h(f,d){f.metalness.value=d.metalness,d.metalnessMap&&(f.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,f.metalnessMapTransform)),f.roughness.value=d.roughness,d.roughnessMap&&(f.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,f.roughnessMapTransform)),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)}function m(f,d,M){f.ior.value=d.ior,d.sheen>0&&(f.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),f.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(f.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,f.sheenColorMapTransform)),d.sheenRoughnessMap&&(f.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,f.sheenRoughnessMapTransform))),d.clearcoat>0&&(f.clearcoat.value=d.clearcoat,f.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(f.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,f.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(f.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Tt&&f.clearcoatNormalScale.value.negate())),d.dispersion>0&&(f.dispersion.value=d.dispersion),d.iridescence>0&&(f.iridescence.value=d.iridescence,f.iridescenceIOR.value=d.iridescenceIOR,f.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(f.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,f.iridescenceMapTransform)),d.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),d.transmission>0&&(f.transmission.value=d.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(f.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,f.transmissionMapTransform)),f.thickness.value=d.thickness,d.thicknessMap&&(f.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=d.attenuationDistance,f.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(f.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(f.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=d.specularIntensity,f.specularColor.value.copy(d.specularColor),d.specularColorMap&&(f.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,f.specularColorMapTransform)),d.specularIntensityMap&&(f.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,f.specularIntensityMapTransform))}function v(f,d){d.matcap&&(f.matcap.value=d.matcap)}function S(f,d){let M=e.get(d).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Im(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,b){let T=b.program;n.uniformBlockBinding(M,T)}function c(M,b){let T=s[M.id];T===void 0&&(v(M),T=u(M),s[M.id]=T,M.addEventListener("dispose",f));let I=b.program;n.updateUBOMapping(M,I);let A=e.render.frame;r[M.id]!==A&&(h(M),r[M.id]=A)}function u(M){let b=p();M.__bindingPointIndex=b;let T=i.createBuffer(),I=M.__size,A=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,I,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,T),T}function p(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return Ne("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){let b=s[M.id],T=M.uniforms,I=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let A=0,P=T.length;A<P;A++){let _=Array.isArray(T[A])?T[A]:[T[A]];for(let E=0,N=_.length;E<N;E++){let w=_[E];if(m(w,A,E,I)===!0){let U=w.__offset,X=Array.isArray(w.value)?w.value:[w.value],H=0;for(let D=0;D<X.length;D++){let V=X[D],k=S(V);typeof V=="number"||typeof V=="boolean"?(w.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,U+H,w.__data)):V.isMatrix3?(w.__data[0]=V.elements[0],w.__data[1]=V.elements[1],w.__data[2]=V.elements[2],w.__data[3]=0,w.__data[4]=V.elements[3],w.__data[5]=V.elements[4],w.__data[6]=V.elements[5],w.__data[7]=0,w.__data[8]=V.elements[6],w.__data[9]=V.elements[7],w.__data[10]=V.elements[8],w.__data[11]=0):ArrayBuffer.isView(V)?w.__data.set(new V.constructor(V.buffer,V.byteOffset,w.__data.length)):(V.toArray(w.__data,H),H+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(M,b,T,I){let A=M.value,P=b+"_"+T;if(I[P]===void 0)return typeof A=="number"||typeof A=="boolean"?I[P]=A:ArrayBuffer.isView(A)?I[P]=A.slice():I[P]=A.clone(),!0;{let _=I[P];if(typeof A=="number"||typeof A=="boolean"){if(_!==A)return I[P]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(_.equals(A)===!1)return _.copy(A),!0}}return!1}function v(M){let b=M.uniforms,T=0,I=16;for(let P=0,_=b.length;P<_;P++){let E=Array.isArray(b[P])?b[P]:[b[P]];for(let N=0,w=E.length;N<w;N++){let U=E[N],X=Array.isArray(U.value)?U.value:[U.value];for(let H=0,D=X.length;H<D;H++){let V=X[H],k=S(V),$=T%I,te=$%k.boundary,ne=$+te;T+=te,ne!==0&&I-ne<k.storage&&(T+=I-ne),U.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=T,T+=k.storage}}}let A=T%I;return A>0&&(T+=I-A),M.__size=T,M.__cache={},this}function S(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(b.boundary=16,b.storage=M.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",M),b}function f(M){let b=M.target;b.removeEventListener("dispose",f);let T=a.indexOf(b.__bindingPointIndex);a.splice(T,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Pm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mn=null;function Lm(){return mn===null&&(mn=new rs(Pm,16,16,qn,pn),mn.name="DFG_LUT",mn.minFilter=St,mn.magFilter=St,mn.wrapS=ln,mn.wrapT=ln,mn.generateMipmaps=!1,mn.needsUpdate=!0),mn}var Ea=class{constructor(e={}){let{canvas:t=uc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:m=Ut}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let S=m,f=new Set([Hr,Gr,kr]),d=new Set([Ut,nn,Oi,Bi,Br,zr]),M=new Uint32Array(4),b=new Int32Array(4),T=new O,I=null,A=null,P=[],_=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=tn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,w=!1,U=null;this._outputColorSpace=Lt;let X=0,H=0,D=null,V=-1,k=null,$=new ut,te=new ut,ne=null,ye=new Oe(0),be=0,Xe=t.width,qe=t.height,Ue=1,J=null,ue=null,ie=new ut(0,0,Xe,qe),Re=new ut(0,0,Xe,qe),Fe=!1,Pe=new Di,Q=!1,K=!1,Me=new lt,Te=new O,Ae=new ut,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function tt(){return D===null?Ue:1}let R=n;function Ye(x,L){return t.getContext(x,L)}try{let x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"184"}`),t.addEventListener("webglcontextlost",j,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),R===null){let L="webgl2";if(R=Ye(L,x),R===null)throw Ye(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw Ne("WebGLRenderer: "+x.message),x}let Ie,Ze,ce,rt,y,g,F,Y,ee,se,he,W,Z,me,xe,oe,re,Be,Ge,je,C,ae,q;function ge(){Ie=new zf(R),Ie.init(),C=new Am(R,Ie),Ze=new Pf(R,Ie,e,C),ce=new bm(R,Ie),Ze.reversedDepthBuffer&&h&&ce.buffers.depth.setReversed(!0),rt=new Gf(R),y=new cm,g=new Tm(R,Ie,ce,y,Ze,C,rt),F=new Bf(N),Y=new Xh(R),ae=new Rf(R,Y),ee=new Vf(R,Y,rt,ae),se=new Wf(R,ee,Y,ae,rt),Be=new Hf(R,Ze,g),xe=new Lf(y),he=new lm(N,F,Ie,Ze,ae,xe),W=new Rm(N,y),Z=new um,me=new _m(Ie),re=new Cf(N,F,ce,se,v,l),oe=new Sm(N,se,Ze),q=new Im(R,rt,Ze,ce),Ge=new If(R,Ie,rt),je=new kf(R,Ie,rt),rt.programs=he.programs,N.capabilities=Ze,N.extensions=Ie,N.properties=y,N.renderLists=Z,N.shadowMap=oe,N.state=ce,N.info=rt}ge(),S!==Ut&&(E=new qf(S,t.width,t.height,s,r));let le=new el(N,R);this.xr=le,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let x=Ie.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=Ie.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return Ue},this.setPixelRatio=function(x){x!==void 0&&(Ue=x,this.setSize(Xe,qe,!1))},this.getSize=function(x){return x.set(Xe,qe)},this.setSize=function(x,L,G=!0){if(le.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}Xe=x,qe=L,t.width=Math.floor(x*Ue),t.height=Math.floor(L*Ue),G===!0&&(t.style.width=x+"px",t.style.height=L+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,x,L)},this.getDrawingBufferSize=function(x){return x.set(Xe*Ue,qe*Ue).floor()},this.setDrawingBufferSize=function(x,L,G){Xe=x,qe=L,Ue=G,t.width=Math.floor(x*G),t.height=Math.floor(L*G),this.setViewport(0,0,x,L)},this.setEffects=function(x){if(S===Ut){Ne("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let L=0;L<x.length;L++)if(x[L].isOutputPass===!0){Le("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy($)},this.getViewport=function(x){return x.copy(ie)},this.setViewport=function(x,L,G,B){x.isVector4?ie.set(x.x,x.y,x.z,x.w):ie.set(x,L,G,B),ce.viewport($.copy(ie).multiplyScalar(Ue).round())},this.getScissor=function(x){return x.copy(Re)},this.setScissor=function(x,L,G,B){x.isVector4?Re.set(x.x,x.y,x.z,x.w):Re.set(x,L,G,B),ce.scissor(te.copy(Re).multiplyScalar(Ue).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(x){ce.setScissorTest(Fe=x)},this.setOpaqueSort=function(x){J=x},this.setTransparentSort=function(x){ue=x},this.getClearColor=function(x){return x.copy(re.getClearColor())},this.setClearColor=function(){re.setClearColor(...arguments)},this.getClearAlpha=function(){return re.getClearAlpha()},this.setClearAlpha=function(){re.setClearAlpha(...arguments)},this.clear=function(x=!0,L=!0,G=!0){let B=0;if(x){let z=!1;if(D!==null){let pe=D.texture.format;z=f.has(pe)}if(z){let pe=D.texture.type,ve=d.has(pe),fe=re.getClearColor(),Se=re.getClearAlpha(),we=fe.r,ke=fe.g,We=fe.b;ve?(M[0]=we,M[1]=ke,M[2]=We,M[3]=Se,R.clearBufferuiv(R.COLOR,0,M)):(b[0]=we,b[1]=ke,b[2]=We,b[3]=Se,R.clearBufferiv(R.COLOR,0,b))}else B|=R.COLOR_BUFFER_BIT}L&&(B|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(B|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&R.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),U=x},this.dispose=function(){t.removeEventListener("webglcontextlost",j,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),re.dispose(),Z.dispose(),me.dispose(),y.dispose(),F.dispose(),se.dispose(),ae.dispose(),q.dispose(),he.dispose(),le.dispose(),le.removeEventListener("sessionstart",il),le.removeEventListener("sessionend",sl),Zn.stop()};function j(x){x.preventDefault(),Uo("WebGLRenderer: Context Lost."),w=!0}function Ee(){Uo("WebGLRenderer: Context Restored."),w=!1;let x=rt.autoReset,L=oe.enabled,G=oe.autoUpdate,B=oe.needsUpdate,z=oe.type;ge(),rt.autoReset=x,oe.enabled=L,oe.autoUpdate=G,oe.needsUpdate=B,oe.type=z}function Ve(x){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function ft(x){let L=x.target;L.removeEventListener("dispose",ft),it(L)}function it(x){_n(x),y.remove(x)}function _n(x){let L=y.get(x).programs;L!==void 0&&(L.forEach(function(G){he.releaseProgram(G)}),x.isShaderMaterial&&he.releaseShaderCache(x))}this.renderBufferDirect=function(x,L,G,B,z,pe){L===null&&(L=Ke);let ve=z.isMesh&&z.matrixWorld.determinant()<0,fe=sh(x,L,G,B,z);ce.setMaterial(B,ve);let Se=G.index,we=1;if(B.wireframe===!0){if(Se=ee.getWireframeAttribute(G),Se===void 0)return;we=2}let ke=G.drawRange,We=G.attributes.position,Ce=ke.start*we,st=(ke.start+ke.count)*we;pe!==null&&(Ce=Math.max(Ce,pe.start*we),st=Math.min(st,(pe.start+pe.count)*we)),Se!==null?(Ce=Math.max(Ce,0),st=Math.min(st,Se.count)):We!=null&&(Ce=Math.max(Ce,0),st=Math.min(st,We.count));let pt=st-Ce;if(pt<0||pt===1/0)return;ae.setup(z,B,fe,G,Se);let dt,at=Ge;if(Se!==null&&(dt=Y.get(Se),at=je,at.setIndex(dt)),z.isMesh)B.wireframe===!0?(ce.setLineWidth(B.wireframeLinewidth*tt()),at.setMode(R.LINES)):at.setMode(R.TRIANGLES);else if(z.isLine){let At=B.linewidth;At===void 0&&(At=1),ce.setLineWidth(At*tt()),z.isLineSegments?at.setMode(R.LINES):z.isLineLoop?at.setMode(R.LINE_LOOP):at.setMode(R.LINE_STRIP)}else z.isPoints?at.setMode(R.POINTS):z.isSprite&&at.setMode(R.TRIANGLES);if(z.isBatchedMesh)if(Ie.get("WEBGL_multi_draw"))at.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let At=z._multiDrawStarts,_e=z._multiDrawCounts,Ft=z._multiDrawCount,Qe=Se?Y.get(Se).bytesPerElement:1,Ht=y.get(B).currentProgram.getUniforms();for(let rn=0;rn<Ft;rn++)Ht.setValue(R,"_gl_DrawID",rn),at.render(At[rn]/Qe,_e[rn])}else if(z.isInstancedMesh)at.renderInstances(Ce,pt,z.count);else if(G.isInstancedBufferGeometry){let At=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,_e=Math.min(G.instanceCount,At);at.renderInstances(Ce,pt,_e)}else at.render(Ce,pt)};function sn(x,L,G){x.transparent===!0&&x.side===Yt&&x.forceSinglePass===!1?(x.side=Tt,x.needsUpdate=!0,Ls(x,L,G),x.side=Tn,x.needsUpdate=!0,Ls(x,L,G),x.side=Yt):Ls(x,L,G)}this.compile=function(x,L,G=null){G===null&&(G=x),A=me.get(G),A.init(L),_.push(A),G.traverseVisible(function(z){z.isLight&&z.layers.test(L.layers)&&(A.pushLight(z),z.castShadow&&A.pushShadow(z))}),x!==G&&x.traverseVisible(function(z){z.isLight&&z.layers.test(L.layers)&&(A.pushLight(z),z.castShadow&&A.pushShadow(z))}),A.setupLights();let B=new Set;return x.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let pe=z.material;if(pe)if(Array.isArray(pe))for(let ve=0;ve<pe.length;ve++){let fe=pe[ve];sn(fe,G,z),B.add(fe)}else sn(pe,G,z),B.add(pe)}),A=_.pop(),B},this.compileAsync=function(x,L,G=null){let B=this.compile(x,L,G);return new Promise(z=>{function pe(){if(B.forEach(function(ve){y.get(ve).currentProgram.isReady()&&B.delete(ve)}),B.size===0){z(x);return}setTimeout(pe,10)}Ie.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let La=null;function nh(x){La&&La(x)}function il(){Zn.stop()}function sl(){Zn.start()}let Zn=new Vc;Zn.setAnimationLoop(nh),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(x){La=x,le.setAnimationLoop(x),x===null?Zn.stop():Zn.start()},le.addEventListener("sessionstart",il),le.addEventListener("sessionend",sl),this.render=function(x,L){if(L!==void 0&&L.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;U!==null&&U.renderStart(x,L);let G=le.enabled===!0&&le.isPresenting===!0,B=E!==null&&(D===null||G)&&E.begin(N,D);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(L),L=le.getCamera()),x.isScene===!0&&x.onBeforeRender(N,x,L,D),A=me.get(x,_.length),A.init(L),A.state.textureUnits=g.getTextureUnits(),_.push(A),Me.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),Pe.setFromProjectionMatrix(Me,jt,L.reversedDepth),K=this.localClippingEnabled,Q=xe.init(this.clippingPlanes,K),I=Z.get(x,P.length),I.init(),P.push(I),le.enabled===!0&&le.isPresenting===!0){let ve=N.xr.getDepthSensingMesh();ve!==null&&Da(ve,L,-1/0,N.sortObjects)}Da(x,L,0,N.sortObjects),I.finish(),N.sortObjects===!0&&I.sort(J,ue),De=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,De&&re.addToRenderList(I,x),this.info.render.frame++,Q===!0&&xe.beginShadows();let z=A.state.shadowsArray;if(oe.render(z,x,L),Q===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset(),(B&&E.hasRenderPass())===!1){let ve=I.opaque,fe=I.transmissive;if(A.setupLights(),L.isArrayCamera){let Se=L.cameras;if(fe.length>0)for(let we=0,ke=Se.length;we<ke;we++){let We=Se[we];al(ve,fe,x,We)}De&&re.render(x);for(let we=0,ke=Se.length;we<ke;we++){let We=Se[we];rl(I,x,We,We.viewport)}}else fe.length>0&&al(ve,fe,x,L),De&&re.render(x),rl(I,x,L)}D!==null&&H===0&&(g.updateMultisampleRenderTarget(D),g.updateRenderTargetMipmap(D)),B&&E.end(N),x.isScene===!0&&x.onAfterRender(N,x,L),ae.resetDefaultState(),V=-1,k=null,_.pop(),_.length>0?(A=_[_.length-1],g.setTextureUnits(A.state.textureUnits),Q===!0&&xe.setGlobalState(N.clippingPlanes,A.state.camera)):A=null,P.pop(),P.length>0?I=P[P.length-1]:I=null,U!==null&&U.renderEnd()};function Da(x,L,G,B){if(x.visible===!1)return;if(x.layers.test(L.layers)){if(x.isGroup)G=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(L);else if(x.isLightProbeGrid)A.pushLightProbeGrid(x);else if(x.isLight)A.pushLight(x),x.castShadow&&A.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||Pe.intersectsSprite(x)){B&&Ae.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Me);let ve=se.update(x),fe=x.material;fe.visible&&I.push(x,ve,fe,G,Ae.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||Pe.intersectsObject(x))){let ve=se.update(x),fe=x.material;if(B&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Ae.copy(x.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Ae.copy(ve.boundingSphere.center)),Ae.applyMatrix4(x.matrixWorld).applyMatrix4(Me)),Array.isArray(fe)){let Se=ve.groups;for(let we=0,ke=Se.length;we<ke;we++){let We=Se[we],Ce=fe[We.materialIndex];Ce&&Ce.visible&&I.push(x,ve,Ce,G,Ae.z,We)}}else fe.visible&&I.push(x,ve,fe,G,Ae.z,null)}}let pe=x.children;for(let ve=0,fe=pe.length;ve<fe;ve++)Da(pe[ve],L,G,B)}function rl(x,L,G,B){let{opaque:z,transmissive:pe,transparent:ve}=x;A.setupLightsView(G),Q===!0&&xe.setGlobalState(N.clippingPlanes,G),B&&ce.viewport($.copy(B)),z.length>0&&Ps(z,L,G),pe.length>0&&Ps(pe,L,G),ve.length>0&&Ps(ve,L,G),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function al(x,L,G,B){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[B.id]===void 0){let Ce=Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[B.id]=new zt(1,1,{generateMipmaps:!0,type:Ce?pn:Ut,minFilter:Wn,samples:Math.max(4,Ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace})}let pe=A.state.transmissionRenderTarget[B.id],ve=B.viewport||$;pe.setSize(ve.z*N.transmissionResolutionScale,ve.w*N.transmissionResolutionScale);let fe=N.getRenderTarget(),Se=N.getActiveCubeFace(),we=N.getActiveMipmapLevel();N.setRenderTarget(pe),N.getClearColor(ye),be=N.getClearAlpha(),be<1&&N.setClearColor(16777215,.5),N.clear(),De&&re.render(G);let ke=N.toneMapping;N.toneMapping=tn;let We=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),A.setupLightsView(B),Q===!0&&xe.setGlobalState(N.clippingPlanes,B),Ps(x,G,B),g.updateMultisampleRenderTarget(pe),g.updateRenderTargetMipmap(pe),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let st=0,pt=L.length;st<pt;st++){let dt=L[st],{object:at,geometry:At,material:_e,group:Ft}=dt;if(_e.side===Yt&&at.layers.test(B.layers)){let Qe=_e.side;_e.side=Tt,_e.needsUpdate=!0,ol(at,G,B,At,_e,Ft),_e.side=Qe,_e.needsUpdate=!0,Ce=!0}}Ce===!0&&(g.updateMultisampleRenderTarget(pe),g.updateRenderTargetMipmap(pe))}N.setRenderTarget(fe,Se,we),N.setClearColor(ye,be),We!==void 0&&(B.viewport=We),N.toneMapping=ke}function Ps(x,L,G){let B=L.isScene===!0?L.overrideMaterial:null;for(let z=0,pe=x.length;z<pe;z++){let ve=x[z],{object:fe,geometry:Se,group:we}=ve,ke=ve.material;ke.allowOverride===!0&&B!==null&&(ke=B),fe.layers.test(G.layers)&&ol(fe,L,G,Se,ke,we)}}function ol(x,L,G,B,z,pe){x.onBeforeRender(N,L,G,B,z,pe),x.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),z.onBeforeRender(N,L,G,B,x,pe),z.transparent===!0&&z.side===Yt&&z.forceSinglePass===!1?(z.side=Tt,z.needsUpdate=!0,N.renderBufferDirect(G,L,B,z,x,pe),z.side=Tn,z.needsUpdate=!0,N.renderBufferDirect(G,L,B,z,x,pe),z.side=Yt):N.renderBufferDirect(G,L,B,z,x,pe),x.onAfterRender(N,L,G,B,z,pe)}function Ls(x,L,G){L.isScene!==!0&&(L=Ke);let B=y.get(x),z=A.state.lights,pe=A.state.shadowsArray,ve=z.state.version,fe=he.getParameters(x,z.state,pe,L,G,A.state.lightProbeGridArray),Se=he.getProgramCacheKey(fe),we=B.programs;B.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,B.fog=L.fog;let ke=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;B.envMap=F.get(x.envMap||B.environment,ke),B.envMapRotation=B.environment!==null&&x.envMap===null?L.environmentRotation:x.envMapRotation,we===void 0&&(x.addEventListener("dispose",ft),we=new Map,B.programs=we);let We=we.get(Se);if(We!==void 0){if(B.currentProgram===We&&B.lightsStateVersion===ve)return cl(x,fe),We}else fe.uniforms=he.getUniforms(x),U!==null&&x.isNodeMaterial&&U.build(x,G,fe),x.onBeforeCompile(fe,N),We=he.acquireProgram(fe,Se),we.set(Se,We),B.uniforms=fe.uniforms;let Ce=B.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Ce.clippingPlanes=xe.uniform),cl(x,fe),B.needsLights=ah(x),B.lightsStateVersion=ve,B.needsLights&&(Ce.ambientLightColor.value=z.state.ambient,Ce.lightProbe.value=z.state.probe,Ce.directionalLights.value=z.state.directional,Ce.directionalLightShadows.value=z.state.directionalShadow,Ce.spotLights.value=z.state.spot,Ce.spotLightShadows.value=z.state.spotShadow,Ce.rectAreaLights.value=z.state.rectArea,Ce.ltc_1.value=z.state.rectAreaLTC1,Ce.ltc_2.value=z.state.rectAreaLTC2,Ce.pointLights.value=z.state.point,Ce.pointLightShadows.value=z.state.pointShadow,Ce.hemisphereLights.value=z.state.hemi,Ce.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ce.spotLightMatrix.value=z.state.spotLightMatrix,Ce.spotLightMap.value=z.state.spotLightMap,Ce.pointShadowMatrix.value=z.state.pointShadowMatrix),B.lightProbeGrid=A.state.lightProbeGridArray.length>0,B.currentProgram=We,B.uniformsList=null,We}function ll(x){if(x.uniformsList===null){let L=x.currentProgram.getUniforms();x.uniformsList=Vi.seqWithValue(L.seq,x.uniforms)}return x.uniformsList}function cl(x,L){let G=y.get(x);G.outputColorSpace=L.outputColorSpace,G.batching=L.batching,G.batchingColor=L.batchingColor,G.instancing=L.instancing,G.instancingColor=L.instancingColor,G.instancingMorph=L.instancingMorph,G.skinning=L.skinning,G.morphTargets=L.morphTargets,G.morphNormals=L.morphNormals,G.morphColors=L.morphColors,G.morphTargetsCount=L.morphTargetsCount,G.numClippingPlanes=L.numClippingPlanes,G.numIntersection=L.numClipIntersection,G.vertexAlphas=L.vertexAlphas,G.vertexTangents=L.vertexTangents,G.toneMapping=L.toneMapping}function ih(x,L){if(x.length===0)return null;if(x.length===1)return x[0].texture!==null?x[0]:null;T.setFromMatrixPosition(L.matrixWorld);for(let G=0,B=x.length;G<B;G++){let z=x[G];if(z.texture!==null&&z.boundingBox.containsPoint(T))return z}return null}function sh(x,L,G,B,z){L.isScene!==!0&&(L=Ke),g.resetTextureUnits();let pe=L.fog,ve=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?L.environment:null,fe=D===null?N.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Je.workingColorSpace,Se=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,we=F.get(B.envMap||ve,Se),ke=B.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,We=!!G.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ce=!!G.morphAttributes.position,st=!!G.morphAttributes.normal,pt=!!G.morphAttributes.color,dt=tn;B.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(dt=N.toneMapping);let at=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,At=at!==void 0?at.length:0,_e=y.get(B),Ft=A.state.lights;if(Q===!0&&(K===!0||x!==k)){let ct=x===k&&B.id===V;xe.setState(B,x,ct)}let Qe=!1;B.version===_e.__version?(_e.needsLights&&_e.lightsStateVersion!==Ft.state.version||_e.outputColorSpace!==fe||z.isBatchedMesh&&_e.batching===!1||!z.isBatchedMesh&&_e.batching===!0||z.isBatchedMesh&&_e.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&_e.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&_e.instancing===!1||!z.isInstancedMesh&&_e.instancing===!0||z.isSkinnedMesh&&_e.skinning===!1||!z.isSkinnedMesh&&_e.skinning===!0||z.isInstancedMesh&&_e.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&_e.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&_e.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&_e.instancingMorph===!1&&z.morphTexture!==null||_e.envMap!==we||B.fog===!0&&_e.fog!==pe||_e.numClippingPlanes!==void 0&&(_e.numClippingPlanes!==xe.numPlanes||_e.numIntersection!==xe.numIntersection)||_e.vertexAlphas!==ke||_e.vertexTangents!==We||_e.morphTargets!==Ce||_e.morphNormals!==st||_e.morphColors!==pt||_e.toneMapping!==dt||_e.morphTargetsCount!==At||!!_e.lightProbeGrid!=A.state.lightProbeGridArray.length>0)&&(Qe=!0):(Qe=!0,_e.__version=B.version);let Ht=_e.currentProgram;Qe===!0&&(Ht=Ls(B,L,z),U&&B.isNodeMaterial&&U.onUpdateProgram(B,Ht,_e));let rn=!1,Cn=!1,ui=!1,ot=Ht.getUniforms(),mt=_e.uniforms;if(ce.useProgram(Ht.program)&&(rn=!0,Cn=!0,ui=!0),B.id!==V&&(V=B.id,Cn=!0),_e.needsLights){let ct=ih(A.state.lightProbeGridArray,z);_e.lightProbeGrid!==ct&&(_e.lightProbeGrid=ct,Cn=!0)}if(rn||k!==x){ce.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),ot.setValue(R,"projectionMatrix",x.projectionMatrix),ot.setValue(R,"viewMatrix",x.matrixWorldInverse);let In=ot.map.cameraPosition;In!==void 0&&In.setValue(R,Te.setFromMatrixPosition(x.matrixWorld)),Ze.logarithmicDepthBuffer&&ot.setValue(R,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ot.setValue(R,"isOrthographic",x.isOrthographicCamera===!0),k!==x&&(k=x,Cn=!0,ui=!0)}if(_e.needsLights&&(Ft.state.directionalShadowMap.length>0&&ot.setValue(R,"directionalShadowMap",Ft.state.directionalShadowMap,g),Ft.state.spotShadowMap.length>0&&ot.setValue(R,"spotShadowMap",Ft.state.spotShadowMap,g),Ft.state.pointShadowMap.length>0&&ot.setValue(R,"pointShadowMap",Ft.state.pointShadowMap,g)),z.isSkinnedMesh){ot.setOptional(R,z,"bindMatrix"),ot.setOptional(R,z,"bindMatrixInverse");let ct=z.skeleton;ct&&(ct.boneTexture===null&&ct.computeBoneTexture(),ot.setValue(R,"boneTexture",ct.boneTexture,g))}z.isBatchedMesh&&(ot.setOptional(R,z,"batchingTexture"),ot.setValue(R,"batchingTexture",z._matricesTexture,g),ot.setOptional(R,z,"batchingIdTexture"),ot.setValue(R,"batchingIdTexture",z._indirectTexture,g),ot.setOptional(R,z,"batchingColorTexture"),z._colorsTexture!==null&&ot.setValue(R,"batchingColorTexture",z._colorsTexture,g));let Rn=G.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&Be.update(z,G,Ht),(Cn||_e.receiveShadow!==z.receiveShadow)&&(_e.receiveShadow=z.receiveShadow,ot.setValue(R,"receiveShadow",z.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&L.environment!==null&&(mt.envMapIntensity.value=L.environmentIntensity),mt.dfgLUT!==void 0&&(mt.dfgLUT.value=Lm()),Cn){if(ot.setValue(R,"toneMappingExposure",N.toneMappingExposure),_e.needsLights&&rh(mt,ui),pe&&B.fog===!0&&W.refreshFogUniforms(mt,pe),W.refreshMaterialUniforms(mt,B,Ue,qe,A.state.transmissionRenderTarget[x.id]),_e.needsLights&&_e.lightProbeGrid){let ct=_e.lightProbeGrid;mt.probesSH.value=ct.texture,mt.probesMin.value.copy(ct.boundingBox.min),mt.probesMax.value.copy(ct.boundingBox.max),mt.probesResolution.value.copy(ct.resolution)}Vi.upload(R,ll(_e),mt,g)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Vi.upload(R,ll(_e),mt,g),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ot.setValue(R,"center",z.center),ot.setValue(R,"modelViewMatrix",z.modelViewMatrix),ot.setValue(R,"normalMatrix",z.normalMatrix),ot.setValue(R,"modelMatrix",z.matrixWorld),B.uniformsGroups!==void 0){let ct=B.uniformsGroups;for(let In=0,di=ct.length;In<di;In++){let hl=ct[In];q.update(hl,Ht),q.bind(hl,Ht)}}return Ht}function rh(x,L){x.ambientLightColor.needsUpdate=L,x.lightProbe.needsUpdate=L,x.directionalLights.needsUpdate=L,x.directionalLightShadows.needsUpdate=L,x.pointLights.needsUpdate=L,x.pointLightShadows.needsUpdate=L,x.spotLights.needsUpdate=L,x.spotLightShadows.needsUpdate=L,x.rectAreaLights.needsUpdate=L,x.hemisphereLights.needsUpdate=L}function ah(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(x,L,G){let B=y.get(x);B.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),y.get(x.texture).__webglTexture=L,y.get(x.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:G,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,L){let G=y.get(x);G.__webglFramebuffer=L,G.__useDefaultFramebuffer=L===void 0};let oh=R.createFramebuffer();this.setRenderTarget=function(x,L=0,G=0){D=x,X=L,H=G;let B=null,z=!1,pe=!1;if(x){let fe=y.get(x);if(fe.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(R.FRAMEBUFFER,fe.__webglFramebuffer),$.copy(x.viewport),te.copy(x.scissor),ne=x.scissorTest,ce.viewport($),ce.scissor(te),ce.setScissorTest(ne),V=-1;return}else if(fe.__webglFramebuffer===void 0)g.setupRenderTarget(x);else if(fe.__hasExternalTextures)g.rebindTextures(x,y.get(x.texture).__webglTexture,y.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let ke=x.depthTexture;if(fe.__boundDepthTexture!==ke){if(ke!==null&&y.has(ke)&&(x.width!==ke.image.width||x.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");g.setupDepthRenderbuffer(x)}}let Se=x.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(pe=!0);let we=y.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(we[L])?B=we[L][G]:B=we[L],z=!0):x.samples>0&&g.useMultisampledRTT(x)===!1?B=y.get(x).__webglMultisampledFramebuffer:Array.isArray(we)?B=we[G]:B=we,$.copy(x.viewport),te.copy(x.scissor),ne=x.scissorTest}else $.copy(ie).multiplyScalar(Ue).floor(),te.copy(Re).multiplyScalar(Ue).floor(),ne=Fe;if(G!==0&&(B=oh),ce.bindFramebuffer(R.FRAMEBUFFER,B)&&ce.drawBuffers(x,B),ce.viewport($),ce.scissor(te),ce.setScissorTest(ne),z){let fe=y.get(x.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+L,fe.__webglTexture,G)}else if(pe){let fe=L;for(let Se=0;Se<x.textures.length;Se++){let we=y.get(x.textures[Se]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Se,we.__webglTexture,G,fe)}}else if(x!==null&&G!==0){let fe=y.get(x.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,fe.__webglTexture,G)}V=-1},this.readRenderTargetPixels=function(x,L,G,B,z,pe,ve,fe=0){if(!(x&&x.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=y.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ve!==void 0&&(Se=Se[ve]),Se){ce.bindFramebuffer(R.FRAMEBUFFER,Se);try{let we=x.textures[fe],ke=we.format,We=we.type;if(x.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+fe),!Ze.textureFormatReadable(ke)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ze.textureTypeReadable(We)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=x.width-B&&G>=0&&G<=x.height-z&&R.readPixels(L,G,B,z,C.convert(ke),C.convert(We),pe)}finally{let we=D!==null?y.get(D).__webglFramebuffer:null;ce.bindFramebuffer(R.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(x,L,G,B,z,pe,ve,fe=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=y.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ve!==void 0&&(Se=Se[ve]),Se)if(L>=0&&L<=x.width-B&&G>=0&&G<=x.height-z){ce.bindFramebuffer(R.FRAMEBUFFER,Se);let we=x.textures[fe],ke=we.format,We=we.type;if(x.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+fe),!Ze.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ze.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ce=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ce),R.bufferData(R.PIXEL_PACK_BUFFER,pe.byteLength,R.STREAM_READ),R.readPixels(L,G,B,z,C.convert(ke),C.convert(We),0);let st=D!==null?y.get(D).__webglFramebuffer:null;ce.bindFramebuffer(R.FRAMEBUFFER,st);let pt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await fc(R,pt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ce),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,pe),R.deleteBuffer(Ce),R.deleteSync(pt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,L=null,G=0){let B=Math.pow(2,-G),z=Math.floor(x.image.width*B),pe=Math.floor(x.image.height*B),ve=L!==null?L.x:0,fe=L!==null?L.y:0;g.setTexture2D(x,0),R.copyTexSubImage2D(R.TEXTURE_2D,G,0,0,ve,fe,z,pe),ce.unbindTexture()};let lh=R.createFramebuffer(),ch=R.createFramebuffer();this.copyTextureToTexture=function(x,L,G=null,B=null,z=0,pe=0){let ve,fe,Se,we,ke,We,Ce,st,pt,dt=x.isCompressedTexture?x.mipmaps[pe]:x.image;if(G!==null)ve=G.max.x-G.min.x,fe=G.max.y-G.min.y,Se=G.isBox3?G.max.z-G.min.z:1,we=G.min.x,ke=G.min.y,We=G.isBox3?G.min.z:0;else{let mt=Math.pow(2,-z);ve=Math.floor(dt.width*mt),fe=Math.floor(dt.height*mt),x.isDataArrayTexture?Se=dt.depth:x.isData3DTexture?Se=Math.floor(dt.depth*mt):Se=1,we=0,ke=0,We=0}B!==null?(Ce=B.x,st=B.y,pt=B.z):(Ce=0,st=0,pt=0);let at=C.convert(L.format),At=C.convert(L.type),_e;L.isData3DTexture?(g.setTexture3D(L,0),_e=R.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(g.setTexture2DArray(L,0),_e=R.TEXTURE_2D_ARRAY):(g.setTexture2D(L,0),_e=R.TEXTURE_2D),ce.activeTexture(R.TEXTURE0),ce.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,L.flipY),ce.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ce.pixelStorei(R.UNPACK_ALIGNMENT,L.unpackAlignment);let Ft=ce.getParameter(R.UNPACK_ROW_LENGTH),Qe=ce.getParameter(R.UNPACK_IMAGE_HEIGHT),Ht=ce.getParameter(R.UNPACK_SKIP_PIXELS),rn=ce.getParameter(R.UNPACK_SKIP_ROWS),Cn=ce.getParameter(R.UNPACK_SKIP_IMAGES);ce.pixelStorei(R.UNPACK_ROW_LENGTH,dt.width),ce.pixelStorei(R.UNPACK_IMAGE_HEIGHT,dt.height),ce.pixelStorei(R.UNPACK_SKIP_PIXELS,we),ce.pixelStorei(R.UNPACK_SKIP_ROWS,ke),ce.pixelStorei(R.UNPACK_SKIP_IMAGES,We);let ui=x.isDataArrayTexture||x.isData3DTexture,ot=L.isDataArrayTexture||L.isData3DTexture;if(x.isDepthTexture){let mt=y.get(x),Rn=y.get(L),ct=y.get(mt.__renderTarget),In=y.get(Rn.__renderTarget);ce.bindFramebuffer(R.READ_FRAMEBUFFER,ct.__webglFramebuffer),ce.bindFramebuffer(R.DRAW_FRAMEBUFFER,In.__webglFramebuffer);for(let di=0;di<Se;di++)ui&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,y.get(x).__webglTexture,z,We+di),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,y.get(L).__webglTexture,pe,pt+di)),R.blitFramebuffer(we,ke,ve,fe,Ce,st,ve,fe,R.DEPTH_BUFFER_BIT,R.NEAREST);ce.bindFramebuffer(R.READ_FRAMEBUFFER,null),ce.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(z!==0||x.isRenderTargetTexture||y.has(x)){let mt=y.get(x),Rn=y.get(L);ce.bindFramebuffer(R.READ_FRAMEBUFFER,lh),ce.bindFramebuffer(R.DRAW_FRAMEBUFFER,ch);for(let ct=0;ct<Se;ct++)ui?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,mt.__webglTexture,z,We+ct):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,mt.__webglTexture,z),ot?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Rn.__webglTexture,pe,pt+ct):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Rn.__webglTexture,pe),z!==0?R.blitFramebuffer(we,ke,ve,fe,Ce,st,ve,fe,R.COLOR_BUFFER_BIT,R.NEAREST):ot?R.copyTexSubImage3D(_e,pe,Ce,st,pt+ct,we,ke,ve,fe):R.copyTexSubImage2D(_e,pe,Ce,st,we,ke,ve,fe);ce.bindFramebuffer(R.READ_FRAMEBUFFER,null),ce.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else ot?x.isDataTexture||x.isData3DTexture?R.texSubImage3D(_e,pe,Ce,st,pt,ve,fe,Se,at,At,dt.data):L.isCompressedArrayTexture?R.compressedTexSubImage3D(_e,pe,Ce,st,pt,ve,fe,Se,at,dt.data):R.texSubImage3D(_e,pe,Ce,st,pt,ve,fe,Se,at,At,dt):x.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,pe,Ce,st,ve,fe,at,At,dt.data):x.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,pe,Ce,st,dt.width,dt.height,at,dt.data):R.texSubImage2D(R.TEXTURE_2D,pe,Ce,st,ve,fe,at,At,dt);ce.pixelStorei(R.UNPACK_ROW_LENGTH,Ft),ce.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Qe),ce.pixelStorei(R.UNPACK_SKIP_PIXELS,Ht),ce.pixelStorei(R.UNPACK_SKIP_ROWS,rn),ce.pixelStorei(R.UNPACK_SKIP_IMAGES,Cn),pe===0&&L.generateMipmaps&&R.generateMipmap(_e),ce.unbindTexture()},this.initRenderTarget=function(x){y.get(x).__webglFramebuffer===void 0&&g.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?g.setTextureCube(x,0):x.isData3DTexture?g.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?g.setTexture2DArray(x,0):g.setTexture2D(x,0),ce.unbindTexture()},this.resetState=function(){X=0,H=0,D=null,ce.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};var Yc="data:image/webp;base64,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";var Zc="data:image/webp;base64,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";var Jc="data:image/webp;base64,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";var tl="#002554",nl=new Oe("#c9d3df"),$c=new Oe("#2b5490"),Kc=new Oe("#f4f8fc").multiplyScalar(1.25),Qc=new Oe("#00c321"),hi=38,ci=664,jc=1377,Ra=253,Fm=[12,12,9,9,8,5,16],th=i=>Math.min(1,Math.max(0,i)),Rs=i=>i<.5?4*i*i*i:1-(-2*i+2)**3/2,Om=i=>1-(1-i)**4,Bm=i=>i*i,eh=i=>()=>(i=i*1664525+1013904223>>>0)/4294967296,Ia=(i,e)=>Math.floor((e+1)*i/hi)-Math.floor(e*i/hi),Is=class{constructor(e,t,n){this.n=n,this.mesh=new Li(e,t,n),this.mesh.instanceMatrix.setUsage(Do),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.cur=Array.from({length:n},()=>({p:new O,q:new Rt,s:0,h:1,c:nl.clone()})),this.job=new Array(n).fill(null),this.m=new lt,this.v=new O;for(let s=0;s<n;s++)this.write(s)}write(e){let t=this.cur[e];this.mesh.setMatrixAt(e,this.m.compose(t.p,t.q,this.v.set(t.s,t.s*t.h,t.s))),this.mesh.setColorAt(e,t.c)}to(e,t,n,s=0,r=0,a=Rs,o){let l=this.cur[e];o&&Object.assign(l,{p:o.p??l.p,s:o.s??l.s,h:o.h??l.h,q:o.q??l.q}),this.job[e]={a:{p:l.p.clone(),q:l.q.clone(),s:l.s,h:l.h,c:l.c.clone()},b:t,t:n+s,d:r,e:a,pop:t.s>0&&l.s===0}}tick(e){let t=!1;for(let n=0;n<this.n;n++){let s=this.job[n];if(!s)continue;let r=s.d?(e-s.t)/s.d:e>=s.t?1:-1;if(r<0){t=!0;continue}let a=s.e(th(r)),o=this.cur[n];o.p.lerpVectors(s.a.p,s.b.p,a),s.b.arc&&(o.p.y+=Math.sin(Math.PI*a)*s.b.arc),o.q.slerpQuaternions(s.a.q,s.b.q,a),o.s=s.pop?s.b.s:s.a.s+(s.b.s-s.a.s)*a,o.h=s.a.h+((s.b.h??1)-s.a.h)*a,o.c.lerpColors(s.a.c,s.b.c,a),this.write(n),r>=1?this.job[n]=null:t=!0}return this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0,t}};function zm(i){let e=new Ea({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});e.setPixelRatio(1),e.setSize(1920,1080,!1),e.toneMapping=gs,e.toneMappingExposure=1.05,e.shadowMap.enabled=!0,e.shadowMap.type=ri,e.setClearColor(tl,1);let t=new Pi,n=new Ct(24,16/9,1,400);t.fog=new ns(tl,40,120);let s=new Pi;s.add(new Mt(new qt(40,20,40),new en({color:"#0a2c5c",side:Tt})));for(let[Q,K,Me,Te,Ae,Ke]of[[-8,9,-4,4,22,9],[6,9,2,3,22,7],[0,4,19,26,.1,1.4]]){let De=new Mt(new qt(Te,Ae<1?6:.2,Ae<1?.2:Ae),new en({color:new Oe("#eaf2ff").multiplyScalar(Ke)}));De.position.set(Q,K,Me),s.add(De)}let r=new ki(e);t.environment=r.fromScene(s,.03).texture,r.dispose(),t.environmentIntensity=.55,t.add(new fs("#a9c6f2","#04142c",.7));let a=new ms("#fff1dc",3.1);a.castShadow=!0,a.shadow.mapSize.set(4096,2048),a.shadow.radius=5,a.shadow.bias=-4e-4,a.shadow.normalBias=.03,t.add(a,a.target);let o=(Q,K,Me)=>{let Te=new bt;Te.wrapS=Te.wrapT=ii,Te.anisotropy=8,K&&(Te.colorSpace=Lt),Me&&Te.repeat.set(Me,Me);let Ae=new Image;return Ae.onload=()=>{Te.image=Ae,Te.needsUpdate=!0,ue()},Ae.src=Q,Te},l=Q=>new hs({map:o(Yc,!0),normalMap:o(Zc),roughnessMap:o(Jc),roughness:1,metalness:.25,...Q}),c=Q=>(Q.onBeforeCompile=K=>{K.fragmentShader=K.fragmentShader.replace("#include <map_fragment>","float g=texture2D(map,vMapUv).g;diffuseColor.rgb*=.62+2.6*g;")},Q),u=(Q,K,Me)=>{let Te=new Mt(new si(600,600).rotateX(-Math.PI/2),Q);return Te.position.y=K,Te.renderOrder=Me,t.add(Te),Te},p=u(new en({color:tl,transparent:!0,opacity:.87,toneMapped:!1,depthWrite:!1}),0,1),h=u(new cs({color:"#000a1c",opacity:.62,fog:!0}),.004,2);h.receiveShadow=!0;let m=document.createElement("canvas");m.width=m.height=512;{let Q=m.getContext("2d");Q.fillStyle="#fff",Q.fillRect(0,0,512,3),Q.fillRect(0,0,3,512)}let v=new Ni(m);v.wrapS=v.wrapT=ii,v.repeat.set(75,75),v.anisotropy=16;let S=u(new en({map:v,color:"#6f9be0",transparent:!0,opacity:.2,depthWrite:!1,toneMapped:!1}),.006,3),f=Q=>{let K=new Li(Q.mesh.geometry,Q.mesh.material,Q.n);K.instanceMatrix=Q.mesh.instanceMatrix,K.instanceColor=Q.mesh.instanceColor,K.scale.y=-1,K.frustumCulled=!1,t.add(K),Q.twin=K},d=.2,M=1.13,b=new Is(new qt(.86,d*.86,.86),c(l()),jc),T=eh(7),I=[];for(let Q=0;Q<hi;Q++)for(let K=0;K<Ia(ci,Q);K++)I.push([Q,K]);for(let Q=0;Q<hi;Q++)for(let K=Ia(ci,Q);K<Ia(jc,Q);K++)I.push([Q,K]);let A=I.map(([Q,K],Me)=>({p:new O((Q-(hi-1)/2)*M+(T()-.5)*.06,(K+.5)*d,(T()-.5)*.06),q:new Rt().setFromEuler(new Vt(0,(T()-.5)*.09,0)),s:1,c:(Me<ci?nl:Qc).clone().multiplyScalar(.88+T()*.2),wait:T()})),P=document.createElement("canvas");P.width=P.height=128;{let Q=P.getContext("2d");Q.strokeStyle="#fff",Q.lineWidth=20,Q.setLineDash([26,12]),Q.strokeRect(9,9,110,110)}let _=27,E=new Is(new qt(1,.005,1),new en({map:new Ni(P),transparent:!0,side:Yt,depthWrite:!1}),_);E.mesh.castShadow=E.mesh.receiveShadow=!1;let N=.92,w=.7,U=new Is(new qt(N,w,.06),c(l()),Ra),X=eh(23),H=Array.from({length:Ra},(Q,K)=>K);for(let Q=Ra-1;Q>0;Q--){let K=Math.floor(X()*(Q+1));[H[Q],H[K]]=[H[K],H[Q]]}let D=new Map;{let Q=0;Fm.forEach((K,Me)=>{for(let Te=0;Te<K;Te++)D.set(H[Q++],[Me,Te])})}let V=Array.from({length:Ra},(Q,K)=>({p:new O((K%23-11)*1.5,w/2,(Math.floor(K/23)-5)*2.05),q:new Rt().setFromEuler(new Vt(0,.42,0))})),k=new Rt().setFromEuler(new Vt(-Math.PI/2,0,0));t.add(b.mesh,E.mesh,U.mesh),E.mesh.renderOrder=4,f(b),f(U);let $={a:[-1.5,6.6,0,66,10,-12,58,160],b:[-1.5,6.6,0,66,10,-12,58,160],c:[12.4,5.6,0,101,25,-12,100,260],f:[-.4,.6,1.2,55,27,-13,62,150],t:[0,0,0,79,90,0,300,600]},te=[...$.a],ne=null;function ye(Q){let[K,Me,Te,Ae,Ke,De,tt,R]=Q,Ye=Ke*Math.PI/180,Ie=De*Math.PI/180,Ze=Math.cos(Ye),ce=Math.sin(Ye);n.position.set(K+Ae*Math.sin(Ie)*Ze,Me+Ae*ce,Te+Ae*Math.cos(Ie)*Ze),n.up.set(-Math.sin(Ie)*ce,Ze,-Math.cos(Ie)*ce),n.lookAt(K,Me,Te),n.updateMatrixWorld(),t.fog.near=tt,t.fog.far=R}function be(Q){let K=a.shadow.camera,Me=Q==="use"?26:23;a.position.set(...Q==="use"?[-14,30,22]:[-13,34,9]),a.target.position.set(0,0,0),Object.assign(K,{left:-Me,right:Me,top:17,bottom:-17,near:1,far:90}),K.updateProjectionMatrix()}let Xe=!1,qe=0,Ue="";function J(){qe=0;let Q=performance.now(),K=!1;for(let Me of[b,E,U])Me.mesh.visible&&(K=Me.tick(Q)||K);if(ne){let Me=th((Q-ne.t)/ne.d),Te=Rs(Me);te=ne.a.map((Ae,Ke)=>Ae+(ne.b[Ke]-Ae)*Te),Me>=1?ne=null:K=!0}ye(te),e.render(t,n),K&&Xe&&(qe=requestAnimationFrame(J))}function ue(){Xe&&!qe&&(qe=requestAnimationFrame(J))}let ie=(Q,K,Me)=>{ne={a:[...te],b:Q,t:K,d:Me},Me||(te=[...Q],ne=null)};function Re(Q,K){let Me=performance.now(),Te=Ue!=="use",Ae=!Te&&Q<Re.at;Ue="use",Re.at=Q,b.mesh.visible=b.twin.visible=E.mesh.visible=!0,U.mesh.visible=U.twin.visible=!1,S.visible=!0,be("use");let Ke=[$.a,$.b,$.c][Q];Te&&(te=[...K?Ke:$.a],ne=null),ie(Ke,Me,K?0:1500),A.forEach((De,tt)=>{let R=tt<ci||Q>0,Ye=b.cur[tt],[Ie,Ze]=I[tt];Te&&!K&&tt<ci&&(Ye.s=0),R&&Ye.s===0?b.to(tt,De,Me,K?0:250+(Ze-(tt<ci?0:Ia(ci,Ie)))*62+Ie*9+De.wait*90,K?0:430,Bm,{p:new O(De.p.x,De.p.y+15,De.p.z),q:De.q,h:1}):R?b.to(tt,De,Me):b.to(tt,{...De,p:new O(De.p.x,De.p.y+(Ae?15:0),De.p.z),s:(Ye.s,0)},Me,0,0)});for(let De=0;De<_;De++){let tt={p:new O((hi/2+De+.5)*M,.03,0),q:new Rt,s:Q===2?1:0,c:new Oe("#4dff6a")};E.to(De,{...tt},Me,K||Q!==2?0:900+De*34,K||Q!==2?0:1,Om,{p:tt.p})}ue()}function Fe(Q,K,Me,Te){let Ae=performance.now(),Ke=Ue!=="sort";Ue="sort",b.mesh.visible=b.twin.visible=E.mesh.visible=!1,U.mesh.visible=U.twin.visible=!0,S.visible=Q===0,be("sort");let De=[$.f,$.t][Q];Ke&&(te=K?[...De]:[$.f[0],$.f[1],$.f[2],60,22,-21,66,160],ne=null),ie(De,Ae,K?0:Ke?2600:1700);let tt=1080/(158*Math.tan(12*Math.PI/180)),R=36/tt;V.forEach((Ye,Ie)=>{let Ze=D.get(Ie),ce=Ie*97%253/253;if(Ke&&!K&&(Object.assign(U.cur[Ie],{p:Ye.p.clone(),q:Ye.q.clone(),s:1,h:1,c:nl.clone().multiplyScalar(.8)}),U.write(Ie)),Q===0)U.to(Ie,Ze?{...Ye,s:1,c:Kc}:{p:new O(Ye.p.x,.05,Ye.p.z),q:Ye.q,s:1,h:.14,c:$c},Ae,K?0:(Ke?1100:0)+ce*700,K?0:900,Rs);else if(Ze){let[rt,y]=Ze;U.to(Ie,{p:new O((Te-960)/tt+N/2+y*R,.16,(Me[rt]-540)/tt),q:k,s:1,h:1,arc:3.2,c:rt===0?Qc:rt===6?new Oe("#6f87a8"):Kc},Ae,K?0:150+rt*90+y*34,K?0:1250,Rs)}else U.to(Ie,{p:new O(Ye.p.x,-.3,Ye.p.z),q:Ye.q,s:0,h:.1,c:$c},Ae,0,K?0:500,Rs)}),ue()}let Pe=(Q,K,Me)=>{ye(ne?ne.b:te);let Te=new O(Q,K,Me).project(n);return ye(te),[(Te.x+1)*960,(1-Te.y)*540]};return{use:Re,sort:Fe,seat:Q=>Pe((hi/2+Q+.5)*M,0,0),show(Q){Xe=Q,Q?ue():(cancelAnimationFrame(qe),qe=0)},reset(){Ue=""},get busy(){return!!qe}}}var Pa;window.Stage={get(i){if(Pa===void 0)try{Pa=zm(i)}catch(e){console.warn("3D 를 못 쓰는 PC 라 저장한 그림을 씁니다",e),Pa=null}return Pa}};})();
