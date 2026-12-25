(()=>{var Ih=0,ec=1,Ph=2;var tc=1,Dh=2,pi=3,zn=0,an=1,Lt=2,Di=0,Ei=1,is=2,nc=3,ic=4,Lh=5,Ki=100,Uh=101,Bh=102,Fh=103,Nh=104,Oh=200,zh=201,kh=202,Gh=203,ko=204,Go=205,Vh=206,Hh=207,Wh=208,Xh=209,qh=210,Qh=211,Yh=212,Jh=213,Zh=214,ha=0,ua=1,fa=2,vs=3,da=4,pa=5,ma=6,ga=7,sc=0,Kh=1,$h=2,Li=0,jh=1,eu=2,tu=3,nu=4,iu=5,su=6,ru=7;var rc=300,bs=301,ws=302,va=303,xa=304,$r=306,$i=1e3,Zi=1001,Vo=1002,In=1003,ou=1004;var jr=1005;var Yt=1006,Aa=1007;var Pn=1008;var mi=1009,oc=1010,ac=1011,lr=1012,_a=1013,Jn=1014,li=1015,cr=1016,ya=1017,Ma=1018,hr=1020,lc=35902,cc=35899,hc=1021,uc=1022,Dn=1023,tr=1026,ur=1027,ba=1028,wa=1029,fc=1030,Sa=1031;var Ta=1033,eo=33776,to=33777,no=33778,io=33779,Ea=35840,Ca=35841,Ra=35842,Ia=35843,Pa=36196,Da=37492,La=37496,Ua=37808,Ba=37809,Fa=37810,Na=37811,Oa=37812,za=37813,ka=37814,Ga=37815,Va=37816,Ha=37817,Wa=37818,Xa=37819,qa=37820,Qa=37821,Ya=36492,Ja=36494,Za=36495,Ka=36283,$a=36284,ja=36285,el=36286;var Lr=2300,Ho=2301,Oo=2302,Ql=2400,Yl=2401,Jl=2402;var au=3200,lu=3201;var cu=0,hu=1,Ui="",On="srgb",xs="srgb-linear",Ur="linear",_t="srgb";var gs=7680;var Zl=519,uu=512,fu=513,du=514,dc=515,pu=516,mu=517,gu=518,vu=519,Kl=35044;var pc="300 es",ri=2e3,Br=2001;var Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wl=Math.PI/180,Wo=180/Math.PI;function so(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function If(i,e){return(i%e+e)%e}function Sl(i,e,t){return(1-t)*i+t*e}function Tr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Rn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var nt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(f!==v||c!==d||l!==p||h!==g){let m=1-o,u=c*d+l*p+h*g+f*v,S=u>=0?1:-1,T=1-u*u;if(T>Number.EPSILON){let b=Math.sqrt(T),E=Math.atan2(b,u*S);m=Math.sin(m*E)/b,o=Math.sin(o*E)/b}let _=o*S;if(c=c*m+d*_,l=l*m+p*_,h=h*m+g*_,f=f*m+v*_,m===1-o){let b=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=b,l*=b,h*=b,f*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*f+c*p-l*d,e[t+1]=c*g+h*d+l*f-o*p,e[t+2]=l*g+h*p+o*d-c*f,e[t+3]=h*g-o*f-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),d=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*f+l*p*g,this._y=l*p*f-d*h*g,this._z=l*h*g+d*p*f,this._w=l*h*f-d*p*g;break;case"YXZ":this._x=d*h*f+l*p*g,this._y=l*p*f-d*h*g,this._z=l*h*g-d*p*f,this._w=l*h*f+d*p*g;break;case"ZXY":this._x=d*h*f-l*p*g,this._y=l*p*f+d*h*g,this._z=l*h*g+d*p*f,this._w=l*h*f-d*p*g;break;case"ZYX":this._x=d*h*f-l*p*g,this._y=l*p*f+d*h*g,this._z=l*h*g-d*p*f,this._w=l*h*f+d*p*g;break;case"YZX":this._x=d*h*f+l*p*g,this._y=l*p*f+d*h*g,this._z=l*h*g-d*p*f,this._w=l*h*f-d*p*g;break;case"XZY":this._x=d*h*f-l*p*g,this._y=l*p*f-d*h*g,this._z=l*h*g+d*p*f,this._w=l*h*f+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],d=n+o+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ch.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ch.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tl.copy(this).projectOnVector(e),this.sub(Tl)}reflect(e){return this.sub(Tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tl=new z,ch=new oi,tt=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],p=n[5],g=n[8],v=s[0],m=s[3],u=s[6],S=s[1],T=s[4],_=s[7],b=s[2],E=s[5],R=s[8];return r[0]=a*v+o*S+c*b,r[3]=a*m+o*T+c*E,r[6]=a*u+o*_+c*R,r[1]=l*v+h*S+f*b,r[4]=l*m+h*T+f*E,r[7]=l*u+h*_+f*R,r[2]=d*v+p*S+g*b,r[5]=d*m+p*T+g*E,r[8]=d*u+p*_+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*a-o*l,d=o*c-h*r,p=l*r-a*c,g=t*f+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=f*v,e[1]=(s*l-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(El.makeScale(e,t)),this}rotate(e){return this.premultiply(El.makeRotation(-e)),this}translate(e,t){return this.premultiply(El.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},El=new tt;function mc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xu(){let i=nr("canvas");return i.style.display="block",i}var hh={};function ir(i){i in hh||(hh[i]=!0,console.warn(i))}function Au(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var uh=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fh=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pf(){let i={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?Ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ir("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ir("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xs]:{primaries:e,whitePoint:n,transfer:Ur,toXYZ:uh,fromXYZ:fh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:On},outputColorSpaceConfig:{drawingBufferColorSpace:On}},[On]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:uh,fromXYZ:fh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:On}}}),i}var ft=Pf();function Ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ks,Xo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ks===void 0&&(ks=nr("canvas")),ks.width=e.width,ks.height=e.height;let s=ks.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ks}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=nr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ti(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ti(t[n]/255)*255):t[n]=Ti(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Df=0,sr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=so(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Cl(s[a].image)):r.push(Cl(s[a]))}else r=Cl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Cl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lf=0,Rl=new z,on=class i extends Ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Zi,s=Zi,r=Yt,a=Pn,o=Dn,c=mi,l=i.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=so(),this.name="",this.source=new sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Rl).x}get height(){return this.source.getSize(Rl).y}get depth(){return this.source.getSize(Rl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $i:e.x=e.x-Math.floor(e.x);break;case Zi:e.x=e.x<0?0:1;break;case Vo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $i:e.y=e.y-Math.floor(e.y);break;case Zi:e.y=e.y<0?0:1;break;case Vo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=rc;on.DEFAULT_ANISOTROPY=1;var yt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],d=c[1],p=c[5],g=c[9],v=c[2],m=c[6],u=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,_=(p+1)/2,b=(u+1)/2,E=(h+d)/4,R=(f+v)/4,L=(g+m)/4;return T>_&&T>b?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=E/n,r=R/n):_>b?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=L/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=R/r,s=L/r),this.set(n,s,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(f-v)/S,this.z=(d-h)/S,this.w=Math.acos((l+p+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qo=class extends Ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new on(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new sr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jt=class extends qo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fr=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qo=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ui=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ni):ni.fromBufferAttribute(r,a),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vo.copy(n.boundingBox)),vo.applyMatrix4(e.matrixWorld),this.union(vo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Er),xo.subVectors(this.max,Er),Gs.subVectors(e.a,Er),Vs.subVectors(e.b,Er),Hs.subVectors(e.c,Er),Hi.subVectors(Vs,Gs),Wi.subVectors(Hs,Vs),fs.subVectors(Gs,Hs);let t=[0,-Hi.z,Hi.y,0,-Wi.z,Wi.y,0,-fs.z,fs.y,Hi.z,0,-Hi.x,Wi.z,0,-Wi.x,fs.z,0,-fs.x,-Hi.y,Hi.x,0,-Wi.y,Wi.x,0,-fs.y,fs.x,0];return!Il(t,Gs,Vs,Hs,xo)||(t=[1,0,0,0,1,0,0,0,1],!Il(t,Gs,Vs,Hs,xo))?!1:(Ao.crossVectors(Hi,Wi),t=[Ao.x,Ao.y,Ao.z],Il(t,Gs,Vs,Hs,xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},yi=[new z,new z,new z,new z,new z,new z,new z,new z],ni=new z,vo=new ui,Gs=new z,Vs=new z,Hs=new z,Hi=new z,Wi=new z,fs=new z,Er=new z,xo=new z,Ao=new z,ds=new z;function Il(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ds.fromArray(i,r);let o=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),c=e.dot(ds),l=t.dot(ds),h=n.dot(ds);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Uf=new ui,Cr=new z,Pl=new z,Ri=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Uf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cr.subVectors(e,this.center);let t=Cr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Cr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cr.copy(e.center).add(Pl)),this.expandByPoint(Cr.copy(e.center).sub(Pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Mi=new z,Dl=new z,_o=new z,Xi=new z,Ll=new z,yo=new z,Ul=new z,Nr=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Dl.copy(e).add(t).multiplyScalar(.5),_o.copy(t).sub(e).normalize(),Xi.copy(this.origin).sub(Dl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(_o),o=Xi.dot(this.direction),c=-Xi.dot(_o),l=Xi.lengthSq(),h=Math.abs(1-a*a),f,d,p,g;if(h>0)if(f=a*c-o,d=a*o-c,g=r*h,f>=0)if(d>=-g)if(d<=g){let v=1/h;f*=v,d*=v,p=f*(f+a*d+2*o)+d*(a*f+d+2*c)+l}else d=r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+d*(d+2*c)+l);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Dl).addScaledVector(_o,d),p}intersectSphere(e,t){Mi.subVectors(e.center,this.origin);let n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,n,s,r){Ll.subVectors(t,e),yo.subVectors(n,e),Ul.crossVectors(Ll,yo);let a=this.direction.dot(Ul),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Xi.subVectors(this.origin,e);let c=o*this.direction.dot(yo.crossVectors(Xi,yo));if(c<0)return null;let l=o*this.direction.dot(Ll.cross(Xi));if(l<0||c+l>a)return null;let h=-o*Xi.dot(Ul);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},St=class i{constructor(e,t,n,s,r,a,o,c,l,h,f,d,p,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,f,d,p,g,v,m)}set(e,t,n,s,r,a,o,c,l,h,f,d,p,g,v,m){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=c,u[2]=l,u[6]=h,u[10]=f,u[14]=d,u[3]=p,u[7]=g,u[11]=v,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ws.setFromMatrixColumn(e,0).length(),r=1/Ws.setFromMatrixColumn(e,1).length(),a=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*f,g=o*h,v=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=p+g*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,p=c*f,g=l*h,v=l*f;t[0]=d+v*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=v+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,p=c*f,g=l*h,v=l*f;t[0]=d-v*o,t[4]=-a*f,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,p=a*f,g=o*h,v=o*f;t[0]=c*h,t[4]=g*l-p,t[8]=d*l+v,t[1]=c*f,t[5]=v*l+d,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=v-d*f,t[8]=g*f+p,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*f+g,t[10]=d-v*f}else if(e.order==="XZY"){let d=a*c,p=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=d*f+v,t[5]=a*h,t[9]=p*f-g,t[2]=g*f-p,t[6]=o*h,t[10]=v*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bf,e,Ff)}lookAt(e,t,n){let s=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),qi.crossVectors(n,Fn),qi.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),qi.crossVectors(n,Fn)),qi.normalize(),Mo.crossVectors(Fn,qi),s[0]=qi.x,s[4]=Mo.x,s[8]=Fn.x,s[1]=qi.y,s[5]=Mo.y,s[9]=Fn.y,s[2]=qi.z,s[6]=Mo.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],p=n[13],g=n[2],v=n[6],m=n[10],u=n[14],S=n[3],T=n[7],_=n[11],b=n[15],E=s[0],R=s[4],L=s[8],M=s[12],A=s[1],I=s[5],N=s[9],O=s[13],V=s[2],P=s[6],B=s[10],Q=s[14],F=s[3],X=s[7],Z=s[11],oe=s[15];return r[0]=a*E+o*A+c*V+l*F,r[4]=a*R+o*I+c*P+l*X,r[8]=a*L+o*N+c*B+l*Z,r[12]=a*M+o*O+c*Q+l*oe,r[1]=h*E+f*A+d*V+p*F,r[5]=h*R+f*I+d*P+p*X,r[9]=h*L+f*N+d*B+p*Z,r[13]=h*M+f*O+d*Q+p*oe,r[2]=g*E+v*A+m*V+u*F,r[6]=g*R+v*I+m*P+u*X,r[10]=g*L+v*N+m*B+u*Z,r[14]=g*M+v*O+m*Q+u*oe,r[3]=S*E+T*A+_*V+b*F,r[7]=S*R+T*I+_*P+b*X,r[11]=S*L+T*N+_*B+b*Z,r[15]=S*M+T*O+_*Q+b*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],d=e[10],p=e[14],g=e[3],v=e[7],m=e[11],u=e[15];return g*(+r*c*f-s*l*f-r*o*d+n*l*d+s*o*p-n*c*p)+v*(+t*c*p-t*l*d+r*a*d-s*a*p+s*l*h-r*c*h)+m*(+t*l*f-t*o*p-r*a*f+n*a*p+r*o*h-n*l*h)+u*(-s*o*h-t*c*f+t*o*d+s*a*f-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],d=e[10],p=e[11],g=e[12],v=e[13],m=e[14],u=e[15],S=f*m*l-v*d*l+v*c*p-o*m*p-f*c*u+o*d*u,T=g*d*l-h*m*l-g*c*p+a*m*p+h*c*u-a*d*u,_=h*v*l-g*f*l+g*o*p-a*v*p-h*o*u+a*f*u,b=g*f*c-h*v*c-g*o*d+a*v*d+h*o*m-a*f*m,E=t*S+n*T+s*_+r*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return e[0]=S*R,e[1]=(v*d*r-f*m*r-v*s*p+n*m*p+f*s*u-n*d*u)*R,e[2]=(o*m*r-v*c*r+v*s*l-n*m*l-o*s*u+n*c*u)*R,e[3]=(f*c*r-o*d*r-f*s*l+n*d*l+o*s*p-n*c*p)*R,e[4]=T*R,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*u+t*d*u)*R,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*u-t*c*u)*R,e[7]=(a*d*r-h*c*r+h*s*l-t*d*l-a*s*p+t*c*p)*R,e[8]=_*R,e[9]=(g*f*r-h*v*r-g*n*p+t*v*p+h*n*u-t*f*u)*R,e[10]=(a*v*r-g*o*r+g*n*l-t*v*l-a*n*u+t*o*u)*R,e[11]=(h*o*r-a*f*r-h*n*l+t*f*l+a*n*p-t*o*p)*R,e[12]=b*R,e[13]=(h*v*s-g*f*s+g*n*d-t*v*d-h*n*m+t*f*m)*R,e[14]=(g*o*s-a*v*s-g*n*c+t*v*c+a*n*m-t*o*m)*R,e[15]=(a*f*s-h*o*s+h*n*c-t*f*c-a*n*d+t*o*d)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,f=o+o,d=r*l,p=r*h,g=r*f,v=a*h,m=a*f,u=o*f,S=c*l,T=c*h,_=c*f,b=n.x,E=n.y,R=n.z;return s[0]=(1-(v+u))*b,s[1]=(p+_)*b,s[2]=(g-T)*b,s[3]=0,s[4]=(p-_)*E,s[5]=(1-(d+u))*E,s[6]=(m+S)*E,s[7]=0,s[8]=(g+T)*R,s[9]=(m-S)*R,s[10]=(1-(d+v))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ws.set(s[0],s[1],s[2]).length(),a=Ws.set(s[4],s[5],s[6]).length(),o=Ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ii.copy(this);let l=1/r,h=1/a,f=1/o;return ii.elements[0]*=l,ii.elements[1]*=l,ii.elements[2]*=l,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=f,ii.elements[9]*=f,ii.elements[10]*=f,t.setFromRotationMatrix(ii),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=ri,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),g,v;if(c)g=r/(a-r),v=a*r/(a-r);else if(o===ri)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Br)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ri,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),g,v;if(c)g=1/(a-r),v=a/(a-r);else if(o===ri)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Br)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ws=new z,ii=new St,Bf=new z(0,0,0),Ff=new z(1,1,1),qi=new z,Mo=new z,Fn=new z,dh=new St,ph=new oi,Qn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return dh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ph.setFromEuler(this),this.setFromQuaternion(ph,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Nf=0,mh=new z,Xs=new oi,bi=new St,bo=new z,Rr=new z,Of=new z,zf=new oi,gh=new z(1,0,0),vh=new z(0,1,0),xh=new z(0,0,1),Ah={type:"added"},kf={type:"removed"},qs={type:"childadded",child:null},Bl={type:"childremoved",child:null},yn=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=so(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new Qn,n=new oi,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new tt}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(gh,e)}rotateY(e){return this.rotateOnAxis(vh,e)}rotateZ(e){return this.rotateOnAxis(xh,e)}translateOnAxis(e,t){return mh.copy(e).applyQuaternion(this.quaternion),this.position.add(mh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gh,e)}translateY(e){return this.translateOnAxis(vh,e)}translateZ(e){return this.translateOnAxis(xh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?bo.copy(e):bo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Rr,bo,this.up):bi.lookAt(bo,Rr,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(bi),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ah),qs.child=e,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kf),Bl.child=e,this.dispatchEvent(Bl),Bl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ah),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,e,Of),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,zf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};yn.DEFAULT_UP=new z(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=new z,wi=new z,Fl=new z,Si=new z,Qs=new z,Ys=new z,_h=new z,Nl=new z,Ol=new z,zl=new z,kl=new yt,Gl=new yt,Vl=new yt,Ji=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),si.subVectors(e,t),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){si.subVectors(s,t),wi.subVectors(n,t),Fl.subVectors(e,t);let a=si.dot(si),o=si.dot(wi),c=si.dot(Fl),l=wi.dot(wi),h=wi.dot(Fl),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Si.x),c.addScaledVector(a,Si.y),c.addScaledVector(o,Si.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return kl.setScalar(0),Gl.setScalar(0),Vl.setScalar(0),kl.fromBufferAttribute(e,t),Gl.fromBufferAttribute(e,n),Vl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(kl,r.x),a.addScaledVector(Gl,r.y),a.addScaledVector(Vl,r.z),a}static isFrontFacing(e,t,n,s){return si.subVectors(n,t),wi.subVectors(e,t),si.cross(wi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),si.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Qs.subVectors(s,n),Ys.subVectors(r,n),Nl.subVectors(e,n);let c=Qs.dot(Nl),l=Ys.dot(Nl);if(c<=0&&l<=0)return t.copy(n);Ol.subVectors(e,s);let h=Qs.dot(Ol),f=Ys.dot(Ol);if(h>=0&&f<=h)return t.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Qs,a);zl.subVectors(e,r);let p=Qs.dot(zl),g=Ys.dot(zl);if(g>=0&&p<=g)return t.copy(r);let v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Ys,o);let m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return _h.subVectors(r,s),o=(f-h)/(f-h+(p-g)),t.copy(s).addScaledVector(_h,o);let u=1/(m+v+d);return a=v*u,o=d*u,t.copy(n).addScaledVector(Qs,a).addScaledVector(Ys,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},wo={h:0,s:0,l:0};function Hl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var dt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=On){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=If(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Hl(a,r,e+1/3),this.g=Hl(a,r,e),this.b=Hl(a,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=On){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=On){let n=_u[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=On){return ft.workingToColorSpace(pn.copy(this),e),Math.round(ct(pn.r*255,0,255))*65536+Math.round(ct(pn.g*255,0,255))*256+Math.round(ct(pn.b*255,0,255))}getHexString(e=On){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(pn.copy(this),t);let n=pn.r,s=pn.g,r=pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=On){ft.workingToColorSpace(pn.copy(this),e);let t=pn.r,n=pn.g,s=pn.b;return e!==On?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(wo);let n=Sl(Qi.h,wo.h,t),s=Sl(Qi.s,wo.s,t),r=Sl(Qi.l,wo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new dt;dt.NAMES=_u;var Gf=0,ji=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=so(),this.name="",this.type="Material",this.blending=Ei,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ko,this.blendDst=Go,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new dt(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ei&&(n.blending=this.blending),this.side!==zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ko&&(n.blendSrc=this.blendSrc),this.blendDst!==Go&&(n.blendDst=this.blendDst),this.blendEquation!==Ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},As=class extends ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ot=new z,So=new nt,Vf=0,Qt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Kl,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)So.fromBufferAttribute(this,t),So.applyMatrix3(e),this.setXY(t,So.x,So.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Tr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Tr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Tr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Tr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Tr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Rn(t,this.array),n=Rn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Rn(t,this.array),n=Rn(n,this.array),s=Rn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Rn(t,this.array),n=Rn(n,this.array),s=Rn(s,this.array),r=Rn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Kl&&(e.usage=this.usage),e}};var zr=class extends Qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var kr=class extends Qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var vt=class extends Qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Hf=0,qn=new St,Wl=new yn,Js=new z,Nn=new ui,Ir=new ui,Xt=new z,Ut=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=so(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mc(e)?kr:zr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return Wl.lookAt(e),Wl.updateMatrix(),this.applyMatrix4(Wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ir.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(Nn.min,Ir.min),Nn.expandByPoint(Xt),Xt.addVectors(Nn.max,Ir.max),Nn.expandByPoint(Xt)):(Nn.expandByPoint(Ir.min),Nn.expandByPoint(Ir.max))}Nn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Xt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Xt.fromBufferAttribute(o,l),c&&(Js.fromBufferAttribute(e,l),Xt.add(Js)),s=Math.max(s,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let L=0;L<n.count;L++)o[L]=new z,c[L]=new z;let l=new z,h=new z,f=new z,d=new nt,p=new nt,g=new nt,v=new z,m=new z;function u(L,M,A){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,M),f.fromBufferAttribute(n,A),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,A),h.sub(l),f.sub(l),p.sub(d),g.sub(d);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(I),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),o[L].add(v),o[M].add(v),o[A].add(v),c[L].add(m),c[M].add(m),c[A].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let L=0,M=S.length;L<M;++L){let A=S[L],I=A.start,N=A.count;for(let O=I,V=I+N;O<V;O+=3)u(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let T=new z,_=new z,b=new z,E=new z;function R(L){b.fromBufferAttribute(s,L),E.copy(b);let M=o[L];T.copy(M),T.sub(b.multiplyScalar(b.dot(M))).normalize(),_.crossVectors(E,M);let I=_.dot(c[L])<0?-1:1;a.setXYZW(L,T.x,T.y,T.z,I)}for(let L=0,M=S.length;L<M;++L){let A=S[L],I=A.start,N=A.count;for(let O=I,V=I+N;O<V;O+=3)R(e.getX(O+0)),R(e.getX(O+1)),R(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new z,r=new z,a=new z,o=new z,c=new z,l=new z,h=new z,f=new z;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,f=o.normalized,d=new l.constructor(c.length*h),p=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?p=c[v]*o.data.stride+o.offset:p=c[v]*h;for(let u=0;u<h;u++)d[g++]=l[p++]}return new Qt(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let d=l[h],p=e(d,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let p=l[f];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yh=new St,ps=new Nr,To=new Ri,Mh=new z,Eo=new z,Co=new z,Ro=new z,Xl=new z,Io=new z,bh=new z,Po=new z,pt=class extends yn{constructor(e=new Ut,t=new As){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Io.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(Xl.fromBufferAttribute(f,e),a?Io.addScaledVector(Xl,h):Io.addScaledVector(Xl.sub(t),h))}t.add(Io)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(r),ps.copy(e.ray).recast(e.near),!(To.containsPoint(ps.origin)===!1&&(ps.intersectSphere(To,Mh)===null||ps.origin.distanceToSquared(Mh)>(e.far-e.near)**2))&&(yh.copy(r).invert(),ps.copy(e.ray).applyMatrix4(yh),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],u=a[m.materialIndex],S=Math.max(m.start,p.start),T=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=S,b=T;_<b;_+=3){let E=o.getX(_),R=o.getX(_+1),L=o.getX(_+2);s=Do(this,u,e,n,l,h,f,E,R,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,u=v;m<u;m+=3){let S=o.getX(m),T=o.getX(m+1),_=o.getX(m+2);s=Do(this,a,e,n,l,h,f,S,T,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],u=a[m.materialIndex],S=Math.max(m.start,p.start),T=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=S,b=T;_<b;_+=3){let E=_,R=_+1,L=_+2;s=Do(this,u,e,n,l,h,f,E,R,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=g,u=v;m<u;m+=3){let S=m,T=m+1,_=m+2;s=Do(this,a,e,n,l,h,f,S,T,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Wf(i,e,t,n,s,r,a,o){let c;if(e.side===an?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===zn,o),c===null)return null;Po.copy(o),Po.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Po);return l<t.near||l>t.far?null:{distance:l,point:Po.clone(),object:i}}function Do(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Eo),i.getVertexPosition(c,Co),i.getVertexPosition(l,Ro);let h=Wf(i,e,t,n,Eo,Co,Ro,bh);if(h){let f=new z;Ji.getBarycoord(bh,Eo,Co,Ro,f),s&&(h.uv=Ji.getInterpolatedAttribute(s,o,c,l,f,new nt)),r&&(h.uv1=Ji.getInterpolatedAttribute(r,o,c,l,f,new nt)),a&&(h.normal=Ji.getInterpolatedAttribute(a,o,c,l,f,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new z,materialIndex:0};Ji.getNormal(Eo,Co,Ro,d.normal),h.face=d,h.barycoord=f}return h}var fi=class i extends Ut{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(f,2));function g(v,m,u,S,T,_,b,E,R,L,M){let A=_/R,I=b/L,N=_/2,O=b/2,V=E/2,P=R+1,B=L+1,Q=0,F=0,X=new z;for(let Z=0;Z<B;Z++){let oe=Z*I-O;for(let se=0;se<P;se++){let Te=se*A-N;X[v]=Te*S,X[m]=oe*T,X[u]=V,l.push(X.x,X.y,X.z),X[v]=0,X[m]=0,X[u]=E>0?1:-1,h.push(X.x,X.y,X.z),f.push(se/R),f.push(1-Z/L),Q+=1}}for(let Z=0;Z<L;Z++)for(let oe=0;oe<R;oe++){let se=d+oe+P*Z,Te=d+oe+P*(Z+1),He=d+(oe+1)+P*(Z+1),Ke=d+(oe+1)+P*Z;c.push(se,Te,Ke),c.push(Te,He,Ke),F+=6}o.addGroup(p,F,M),p+=F,d+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ss(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function mn(i){let e={};for(let t=0;t<i.length;t++){let n=Ss(i[t]);for(let s in n)e[s]=n[s]}return e}function Xf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function gc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var yu={clone:Ss,merge:mn},qf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bt=class extends ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qf,this.fragmentShader=Qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ss(e.uniforms),this.uniformsGroups=Xf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Gr=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yi=new z,wh=new nt,Sh=new nt,qt=class extends Gr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Wo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wo*2*Math.atan(Math.tan(wl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,wh,Sh),t.subVectors(Sh,wh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zs=-90,Ks=1,Yo=class extends yn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(Zs,Ks,e,t);s.layers=this.layers,this.add(s);let r=new qt(Zs,Ks,e,t);r.layers=this.layers,this.add(r);let a=new qt(Zs,Ks,e,t);a.layers=this.layers,this.add(a);let o=new qt(Zs,Ks,e,t);o.layers=this.layers,this.add(o);let c=new qt(Zs,Ks,e,t);c.layers=this.layers,this.add(c);let l=new qt(Zs,Ks,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Vr=class extends on{constructor(e=[],t=bs,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Jo=class extends Jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Vr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fi(5,5,5),r=new Bt({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Di});r.uniforms.tEquirect.value=t;let a=new pt(s,r),o=t.minFilter;return t.minFilter===Pn&&(t.minFilter=Yt),new Yo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},_n=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yf={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),u=this._getHandJoint(l,v);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var ai=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var or=class extends on{constructor(e=null,t=1,n=1,s,r,a,o,c,l=In,h=In,f,d){super(null,a,o,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yn=class extends Qt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$s=new St,Th=new St,Lo=[],Eh=new ui,Jf=new St,Pr=new pt,Dr=new Ri,Hr=class extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Jf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$s),Eh.copy(e.boundingBox).applyMatrix4($s),this.boundingBox.union(Eh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$s),Dr.copy(e.boundingSphere).applyMatrix4($s),this.boundingSphere.union(Dr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Pr.geometry=this.geometry,Pr.material=this.material,Pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dr.copy(this.boundingSphere),Dr.applyMatrix4(n),e.ray.intersectsSphere(Dr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),Th.multiplyMatrices(n,$s),Pr.matrixWorld=Th,Pr.raycast(e,Lo);for(let a=0,o=Lo.length;a<o;a++){let c=Lo[a];c.instanceId=r,c.object=this,t.push(c)}Lo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Yn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new or(new Float32Array(s*this.count),s,this.count,ba,li));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ql=new z,Zf=new z,Kf=new tt,hi=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ql.subVectors(n,t).cross(Zf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ql),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Kf.getNormalMatrix(e),s=this.coplanarPoint(ql).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ms=new Ri,$f=new nt(.5,.5),Uo=new z,Wr=class{constructor(e=new hi,t=new hi,n=new hi,s=new hi,r=new hi,a=new hi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],d=r[6],p=r[7],g=r[8],v=r[9],m=r[10],u=r[11],S=r[12],T=r[13],_=r[14],b=r[15];if(s[0].setComponents(l-a,p-h,u-g,b-S).normalize(),s[1].setComponents(l+a,p+h,u+g,b+S).normalize(),s[2].setComponents(l+o,p+f,u+v,b+T).normalize(),s[3].setComponents(l-o,p-f,u-v,b-T).normalize(),n)s[4].setComponents(c,d,m,_).normalize(),s[5].setComponents(l-c,p-d,u-m,b-_).normalize();else if(s[4].setComponents(l-c,p-d,u-m,b-_).normalize(),t===ri)s[5].setComponents(l+c,p+d,u+m,b+_).normalize();else if(t===Br)s[5].setComponents(c,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){ms.center.set(0,0,0);let t=$f.distanceTo(e.center);return ms.radius=.7071067811865476+t,ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Uo.x=s.normal.x>0?e.max.x:e.min.x,Uo.y=s.normal.y>0?e.max.y:e.min.y,Uo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Zo=class extends ji{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ch=new St,$l=new Nr,Bo=new Ri,Fo=new z,_s=class extends yn{constructor(e=new Ut,t=new Zo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(s),Bo.radius+=r,e.ray.intersectsSphere(Bo)===!1)return;Ch.copy(s).invert(),$l.copy(e.ray).applyMatrix4(Ch);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=d,v=p;g<v;g++){let m=l.getX(g);Fo.fromBufferAttribute(f,m),Rh(Fo,m,c,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let g=d,v=p;g<v;g++)Fo.fromBufferAttribute(f,g),Rh(Fo,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Rh(i,e,t,n,s,r,a){let o=$l.distanceSqToPoint(i);if(o<t){let c=new z;$l.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Xr=class extends on{constructor(e,t,n,s,r=Yt,a=Yt,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function f(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}};var ys=class extends on{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ii=class extends on{constructor(e,t,n=Jn,s,r,a,o=In,c=In,l,h=tr,f=1){if(h!==tr&&h!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},qr=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Qr=class i extends Ut{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new z,h=new nt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let p=n+f/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(o,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},es=class i extends Ut{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],p=[],g=0,v=[],m=n/2,u=0;S(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new vt(f,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(p,2));function S(){let _=new z,b=new z,E=0,R=(t-e)/n;for(let L=0;L<=r;L++){let M=[],A=L/r,I=A*(t-e)+e;for(let N=0;N<=s;N++){let O=N/s,V=O*c+o,P=Math.sin(V),B=Math.cos(V);b.x=I*P,b.y=-A*n+m,b.z=I*B,f.push(b.x,b.y,b.z),_.set(P,R,B).normalize(),d.push(_.x,_.y,_.z),p.push(O,1-A),M.push(g++)}v.push(M)}for(let L=0;L<s;L++)for(let M=0;M<r;M++){let A=v[M][L],I=v[M+1][L],N=v[M+1][L+1],O=v[M][L+1];(e>0||M!==0)&&(h.push(A,I,O),E+=3),(t>0||M!==r-1)&&(h.push(I,N,O),E+=3)}l.addGroup(u,E,0),u+=E}function T(_){let b=g,E=new nt,R=new z,L=0,M=_===!0?e:t,A=_===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,m*A,0),d.push(0,A,0),p.push(.5,.5),g++;let I=g;for(let N=0;N<=s;N++){let V=N/s*c+o,P=Math.cos(V),B=Math.sin(V);R.x=M*B,R.y=m*A,R.z=M*P,f.push(R.x,R.y,R.z),d.push(0,A,0),E.x=P*.5+.5,E.y=B*.5*A+.5,p.push(E.x,E.y),g++}for(let N=0;N<s;N++){let O=b+N,V=I+N;_===!0?h.push(V,V+1,O):h.push(V+1,V,O),L+=3}l.addGroup(u,L,_===!0?1:2),u+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Zt=class i extends Ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=e/o,d=t/c,p=[],g=[],v=[],m=[];for(let u=0;u<h;u++){let S=u*d-a;for(let T=0;T<l;T++){let _=T*f-r;g.push(_,-S,0),v.push(0,0,1),m.push(T/o),m.push(1-u/c)}}for(let u=0;u<c;u++)for(let S=0;S<o;S++){let T=S+l*u,_=S+l*(u+1),b=S+1+l*(u+1),E=S+1+l*u;p.push(T,_,E),p.push(_,b,E)}this.setIndex(p),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(v,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Yr=class i extends Ut{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],f=e,d=(t-e)/s,p=new z,g=new nt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let u=r+m/n*a;p.x=f*Math.cos(u),p.y=f*Math.sin(u),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}f+=d}for(let v=0;v<s;v++){let m=v*(n+1);for(let u=0;u<n;u++){let S=u+m,T=S,_=S+n+1,b=S+n+2,E=S+1;o.push(T,_,E),o.push(_,b,E)}}this.setIndex(o),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var di=class i extends Ut{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new z,d=new z,p=[],g=[],v=[],m=[];for(let u=0;u<=n;u++){let S=[],T=u/n,_=0;u===0&&a===0?_=.5/t:u===n&&c===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let E=b/t;f.x=-e*Math.cos(s+E*r)*Math.sin(a+T*o),f.y=e*Math.cos(a+T*o),f.z=e*Math.sin(s+E*r)*Math.sin(a+T*o),g.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),m.push(E+_,1-T),S.push(l++)}h.push(S)}for(let u=0;u<n;u++)for(let S=0;S<t;S++){let T=h[u][S+1],_=h[u][S],b=h[u+1][S],E=h[u+1][S+1];(u!==0||a>0)&&p.push(T,_,E),(u!==n-1||c<Math.PI)&&p.push(_,b,E)}this.setIndex(p),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(v,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Jr=class i extends Ut{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new z,f=new z,d=new z;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let v=g/s*r,m=p/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),o.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let v=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,u=(s+1)*(p-1)+g,S=(s+1)*p+g;a.push(v,m,S),a.push(m,u,S)}this.setIndex(a),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ko=class extends ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$o=class extends ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function No(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function jf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ms=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jo=class extends Ms{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ql,endingEnd:Ql}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yl:r=e,o=2*t-n;break;case Jl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Yl:a=e,c=2*n-t;break;case Jl:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,u=-d*m+2*d*v-d*g,S=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,T=(-1-p)*m+(1.5+p)*v+.5*g,_=p*m-p*v;for(let b=0;b!==o;++b)r[b]=u*a[h+b]+S*a[l+b]+T*a[c+b]+_*a[f+b];return r}},ea=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*f+a[c+d]*h;return r}},ta=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=No(t,this.TimeBufferType),this.values=No(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:No(e.times,Array),values:No(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Lr:t=this.InterpolantFactoryMethodDiscrete;break;case Ho:t=this.InterpolantFactoryMethodLinear;break;case Oo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lr;case this.InterpolantFactoryMethodLinear:return Ho;case this.InterpolantFactoryMethodSmooth:return Oo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&jf(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Oo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let f=o*n,d=f-n,p=f+n;for(let g=0;g!==n;++g){let v=t[f+g];if(v!==t[d+g]||v!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[f+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Ho;var ts=class extends kn{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Lr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var na=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};na.prototype.ValueTypeName="color";var ia=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};ia.prototype.ValueTypeName="number";var sa=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)oi.slerpFlat(r,0,a,l-o,a,l,c);return r}},Zr=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new sa(this.times,this.values,this.getValueSize(),e)}};Zr.prototype.ValueTypeName="quaternion";Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends kn{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Lr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var ra=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};ra.prototype.ValueTypeName="vector";var zo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},oa=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let p=l[f],g=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Mu=new oa,ar=class{constructor(e){this.manager=e!==void 0?e:Mu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ar.DEFAULT_MATERIAL_NAME="__DEFAULT";var js=new WeakMap,aa=class extends ar{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=zo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=js.get(a);f===void 0&&(f=[],js.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=nr("img");function c(){h(),t&&t(this);let f=js.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onLoad&&p.onLoad(this)}js.delete(this),r.manager.itemEnd(e)}function l(f){h(),s&&s(f),zo.remove(`image:${e}`);let d=js.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(f)}js.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),zo.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Kr=class extends ar{constructor(e){super(e)}load(e,t,n,s){let r=new on,a=new aa(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var la=class extends Gr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Pi=class extends Ut{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ca=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var vc="\\[\\]\\.:\\/",ed=new RegExp("["+vc+"]","g"),xc="[^"+vc+"]",td="[^"+vc.replace("\\.","")+"]",nd=/((?:WC+[\/:])*)/.source.replace("WC",xc),id=/(WCOD+)?/.source.replace("WCOD",td),sd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xc),rd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xc),od=new RegExp("^"+nd+id+sd+rd+"$"),ad=["material","materials","bones","map"],jl=class{constructor(e,t,n){let s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ed,"")}static parseTrackName(e){let t=od.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ad.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=jl;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var av=new Float32Array(1);function Ac(i,e,t,n){let s=ld(n);switch(t){case hc:return i*e;case ba:return i*e/s.components*s.byteLength;case wa:return i*e/s.components*s.byteLength;case fc:return i*e*2/s.components*s.byteLength;case Sa:return i*e*2/s.components*s.byteLength;case uc:return i*e*3/s.components*s.byteLength;case Dn:return i*e*4/s.components*s.byteLength;case Ta:return i*e*4/s.components*s.byteLength;case eo:case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case no:case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ca:case Ia:return Math.max(i,16)*Math.max(e,8)/4;case Ea:case Ra:return Math.max(i,8)*Math.max(e,8)/2;case Pa:case Da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Fa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Na:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case za:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ka:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Va:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case qa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Qa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ya:case Ja:case Za:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ka:case $a:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ja:case el:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ld(i){switch(i){case mi:case oc:return{byteLength:1,components:1};case lr:case ac:case cr:return{byteLength:2,components:1};case ya:case Ma:return{byteLength:2,components:4};case Jn:case _a:case li:return{byteLength:4,components:1};case lc:case cc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function qu(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function hd(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<f.length;p++){let g=f[d],v=f[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,f[d]=v)}f.length=d+1;for(let p=0,g=f.length;p<g;p++){let v=f[p];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var ud=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fd=`#ifdef USE_ALPHAHASH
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
#endif`,dd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,md=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vd=`#ifdef USE_AOMAP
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
#endif`,xd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ad=`#ifdef USE_BATCHING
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
#endif`,_d=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Md=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wd=`#ifdef USE_IRIDESCENCE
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
#endif`,Sd=`#ifdef USE_BUMPMAP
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
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Id=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ud=`#define PI 3.141592653589793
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
} // validated`,Bd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fd=`vec3 transformedNormal = objectNormal;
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
#endif`,Nd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Od=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xd=`#ifdef USE_ENVMAP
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
#endif`,qd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qd=`#ifdef USE_ENVMAP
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
#endif`,Yd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$d=`#ifdef USE_GRADIENTMAP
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
}`,jd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ep=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,np=`uniform bool receiveShadow;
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
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,op=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lp=`PhysicalMaterial material;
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
#endif`,cp=`struct PhysicalMaterial {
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
}`,hp=`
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
#endif`,up=`#if defined( RE_IndirectDiffuse )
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
#endif`,fp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_p=`#if defined( USE_POINTS_UV )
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
#endif`,yp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tp=`#ifdef USE_MORPHTARGETS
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
#endif`,Ep=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lp=`#ifdef USE_NORMALMAP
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
#endif`,Up=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Np=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Op=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jp=`float getShadowMask() {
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
}`,Zp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kp=`#ifdef USE_SKINNING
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
#endif`,$p=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jp=`#ifdef USE_SKINNING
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
#endif`,em=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tm=`#ifdef USE_SPECULARMAP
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,um=`uniform sampler2D t2D;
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
}`,Am=`#define DISTANCE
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
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ym=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`uniform float scale;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,Em=`#define LAMBERT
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
}`,Cm=`#define MATCAP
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
}`,Rm=`#define MATCAP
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
}`,Im=`#define NORMAL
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
}`,Pm=`#define NORMAL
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
}`,Lm=`#define PHONG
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
}`,Bm=`#define STANDARD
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
}`,Nm=`#define TOON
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
}`,zm=`uniform vec3 diffuse;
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
}`,Gm=`uniform vec3 color;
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
}`,Vm=`uniform float rotation;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:ud,alphahash_pars_fragment:fd,alphamap_fragment:dd,alphamap_pars_fragment:pd,alphatest_fragment:md,alphatest_pars_fragment:gd,aomap_fragment:vd,aomap_pars_fragment:xd,batching_pars_vertex:Ad,batching_vertex:_d,begin_vertex:yd,beginnormal_vertex:Md,bsdfs:bd,iridescence_fragment:wd,bumpmap_pars_fragment:Sd,clipping_planes_fragment:Td,clipping_planes_pars_fragment:Ed,clipping_planes_pars_vertex:Cd,clipping_planes_vertex:Rd,color_fragment:Id,color_pars_fragment:Pd,color_pars_vertex:Dd,color_vertex:Ld,common:Ud,cube_uv_reflection_fragment:Bd,defaultnormal_vertex:Fd,displacementmap_pars_vertex:Nd,displacementmap_vertex:Od,emissivemap_fragment:zd,emissivemap_pars_fragment:kd,colorspace_fragment:Gd,colorspace_pars_fragment:Vd,envmap_fragment:Hd,envmap_common_pars_fragment:Wd,envmap_pars_fragment:Xd,envmap_pars_vertex:qd,envmap_physical_pars_fragment:ip,envmap_vertex:Qd,fog_vertex:Yd,fog_pars_vertex:Jd,fog_fragment:Zd,fog_pars_fragment:Kd,gradientmap_pars_fragment:$d,lightmap_pars_fragment:jd,lights_lambert_fragment:ep,lights_lambert_pars_fragment:tp,lights_pars_begin:np,lights_toon_fragment:sp,lights_toon_pars_fragment:rp,lights_phong_fragment:op,lights_phong_pars_fragment:ap,lights_physical_fragment:lp,lights_physical_pars_fragment:cp,lights_fragment_begin:hp,lights_fragment_maps:up,lights_fragment_end:fp,logdepthbuf_fragment:dp,logdepthbuf_pars_fragment:pp,logdepthbuf_pars_vertex:mp,logdepthbuf_vertex:gp,map_fragment:vp,map_pars_fragment:xp,map_particle_fragment:Ap,map_particle_pars_fragment:_p,metalnessmap_fragment:yp,metalnessmap_pars_fragment:Mp,morphinstance_vertex:bp,morphcolor_vertex:wp,morphnormal_vertex:Sp,morphtarget_pars_vertex:Tp,morphtarget_vertex:Ep,normal_fragment_begin:Cp,normal_fragment_maps:Rp,normal_pars_fragment:Ip,normal_pars_vertex:Pp,normal_vertex:Dp,normalmap_pars_fragment:Lp,clearcoat_normal_fragment_begin:Up,clearcoat_normal_fragment_maps:Bp,clearcoat_pars_fragment:Fp,iridescence_pars_fragment:Np,opaque_fragment:Op,packing:zp,premultiplied_alpha_fragment:kp,project_vertex:Gp,dithering_fragment:Vp,dithering_pars_fragment:Hp,roughnessmap_fragment:Wp,roughnessmap_pars_fragment:Xp,shadowmap_pars_fragment:qp,shadowmap_pars_vertex:Qp,shadowmap_vertex:Yp,shadowmask_pars_fragment:Jp,skinbase_vertex:Zp,skinning_pars_vertex:Kp,skinning_vertex:$p,skinnormal_vertex:jp,specularmap_fragment:em,specularmap_pars_fragment:tm,tonemapping_fragment:nm,tonemapping_pars_fragment:im,transmission_fragment:sm,transmission_pars_fragment:rm,uv_pars_fragment:om,uv_pars_vertex:am,uv_vertex:lm,worldpos_vertex:cm,background_vert:hm,background_frag:um,backgroundCube_vert:fm,backgroundCube_frag:dm,cube_vert:pm,cube_frag:mm,depth_vert:gm,depth_frag:vm,distanceRGBA_vert:xm,distanceRGBA_frag:Am,equirect_vert:_m,equirect_frag:ym,linedashed_vert:Mm,linedashed_frag:bm,meshbasic_vert:wm,meshbasic_frag:Sm,meshlambert_vert:Tm,meshlambert_frag:Em,meshmatcap_vert:Cm,meshmatcap_frag:Rm,meshnormal_vert:Im,meshnormal_frag:Pm,meshphong_vert:Dm,meshphong_frag:Lm,meshphysical_vert:Um,meshphysical_frag:Bm,meshtoon_vert:Fm,meshtoon_frag:Nm,points_vert:Om,points_frag:zm,shadow_vert:km,shadow_frag:Gm,sprite_vert:Vm,sprite_frag:Hm},Ce={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},gi={basic:{uniforms:mn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:mn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new dt(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:mn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:mn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:mn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new dt(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:mn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:mn([Ce.points,Ce.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:mn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:mn([Ce.common,Ce.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:mn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:mn([Ce.sprite,Ce.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:mn([Ce.common,Ce.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:mn([Ce.lights,Ce.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};gi.physical={uniforms:mn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var tl={r:0,b:0,g:0},Ts=new Qn,Wm=new St;function Xm(i,e,t,n,s,r,a){let o=new dt(0),c=r===!0?0:1,l,h,f=null,d=0,p=null;function g(T){let _=T.isScene===!0?T.background:null;return _&&_.isTexture&&(_=(T.backgroundBlurriness>0?t:e).get(_)),_}function v(T){let _=!1,b=g(T);b===null?u(o,c):b&&b.isColor&&(u(b,1),_=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,_){let b=g(_);b&&(b.isCubeTexture||b.mapping===$r)?(h===void 0&&(h=new pt(new fi(1,1,1),new Bt({name:"BackgroundCubeMaterial",uniforms:Ss(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ts.copy(_.backgroundRotation),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Wm.makeRotationFromEuler(Ts)),h.material.toneMapped=ft.getTransfer(b.colorSpace)!==_t,(f!==b||d!==b.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=b,d=b.version,p=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new pt(new Zt(2,2),new Bt({name:"BackgroundMaterial",uniforms:Ss(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ft.getTransfer(b.colorSpace)!==_t,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||d!==b.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=b,d=b.version,p=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function u(T,_){T.getRGB(tl,gc(i)),n.buffers.color.setClear(tl.r,tl.g,tl.b,_,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,_=1){o.set(T),c=_,u(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,u(o,c)},render:v,addToRenderList:m,dispose:S}}function qm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(A,I,N,O,V){let P=!1,B=f(O,N,I);r!==B&&(r=B,l(r.object)),P=p(A,O,N,V),P&&g(A,O,N,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(P||a)&&(a=!1,_(A,I,N,O),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return i.createVertexArray()}function l(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function f(A,I,N){let O=N.wireframe===!0,V=n[A.id];V===void 0&&(V={},n[A.id]=V);let P=V[I.id];P===void 0&&(P={},V[I.id]=P);let B=P[O];return B===void 0&&(B=d(c()),P[O]=B),B}function d(A){let I=[],N=[],O=[];for(let V=0;V<t;V++)I[V]=0,N[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:O,object:A,attributes:{},index:null}}function p(A,I,N,O){let V=r.attributes,P=I.attributes,B=0,Q=N.getAttributes();for(let F in Q)if(Q[F].location>=0){let Z=V[F],oe=P[F];if(oe===void 0&&(F==="instanceMatrix"&&A.instanceMatrix&&(oe=A.instanceMatrix),F==="instanceColor"&&A.instanceColor&&(oe=A.instanceColor)),Z===void 0||Z.attribute!==oe||oe&&Z.data!==oe.data)return!0;B++}return r.attributesNum!==B||r.index!==O}function g(A,I,N,O){let V={},P=I.attributes,B=0,Q=N.getAttributes();for(let F in Q)if(Q[F].location>=0){let Z=P[F];Z===void 0&&(F==="instanceMatrix"&&A.instanceMatrix&&(Z=A.instanceMatrix),F==="instanceColor"&&A.instanceColor&&(Z=A.instanceColor));let oe={};oe.attribute=Z,Z&&Z.data&&(oe.data=Z.data),V[F]=oe,B++}r.attributes=V,r.attributesNum=B,r.index=O}function v(){let A=r.newAttributes;for(let I=0,N=A.length;I<N;I++)A[I]=0}function m(A){u(A,0)}function u(A,I){let N=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;N[A]=1,O[A]===0&&(i.enableVertexAttribArray(A),O[A]=1),V[A]!==I&&(i.vertexAttribDivisor(A,I),V[A]=I)}function S(){let A=r.newAttributes,I=r.enabledAttributes;for(let N=0,O=I.length;N<O;N++)I[N]!==A[N]&&(i.disableVertexAttribArray(N),I[N]=0)}function T(A,I,N,O,V,P,B){B===!0?i.vertexAttribIPointer(A,I,N,V,P):i.vertexAttribPointer(A,I,N,O,V,P)}function _(A,I,N,O){v();let V=O.attributes,P=N.getAttributes(),B=I.defaultAttributeValues;for(let Q in P){let F=P[Q];if(F.location>=0){let X=V[Q];if(X===void 0&&(Q==="instanceMatrix"&&A.instanceMatrix&&(X=A.instanceMatrix),Q==="instanceColor"&&A.instanceColor&&(X=A.instanceColor)),X!==void 0){let Z=X.normalized,oe=X.itemSize,se=e.get(X);if(se===void 0)continue;let Te=se.buffer,He=se.type,Ke=se.bytesPerElement,ne=He===i.INT||He===i.UNSIGNED_INT||X.gpuType===_a;if(X.isInterleavedBufferAttribute){let re=X.data,_e=re.stride,ze=X.offset;if(re.isInstancedInterleavedBuffer){for(let j=0;j<F.locationSize;j++)u(F.location+j,re.meshPerAttribute);A.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let j=0;j<F.locationSize;j++)m(F.location+j);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let j=0;j<F.locationSize;j++)T(F.location+j,oe/F.locationSize,He,Z,_e*Ke,(ze+oe/F.locationSize*j)*Ke,ne)}else{if(X.isInstancedBufferAttribute){for(let re=0;re<F.locationSize;re++)u(F.location+re,X.meshPerAttribute);A.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let re=0;re<F.locationSize;re++)m(F.location+re);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let re=0;re<F.locationSize;re++)T(F.location+re,oe/F.locationSize,He,Z,oe*Ke,oe/F.locationSize*re*Ke,ne)}}else if(B!==void 0){let Z=B[Q];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(F.location,Z);break;case 3:i.vertexAttrib3fv(F.location,Z);break;case 4:i.vertexAttrib4fv(F.location,Z);break;default:i.vertexAttrib1fv(F.location,Z)}}}}S()}function b(){L();for(let A in n){let I=n[A];for(let N in I){let O=I[N];for(let V in O)h(O[V].object),delete O[V];delete I[N]}delete n[A]}}function E(A){if(n[A.id]===void 0)return;let I=n[A.id];for(let N in I){let O=I[N];for(let V in O)h(O[V].object),delete O[V];delete I[N]}delete n[A.id]}function R(A){for(let I in n){let N=n[I];if(N[A.id]===void 0)continue;let O=N[A.id];for(let V in O)h(O[V].object),delete O[V];delete N[A.id]}}function L(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function Qm(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function o(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g];t.update(p,n,1)}function c(l,h,f,d){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,f);let g=0;for(let v=0;v<f;v++)g+=h[v]*d[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Ym(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Dn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let L=R===cr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==mi&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==li&&!L)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:_,vertexTextures:b,maxSamples:E}}function Jm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new hi,o=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,p){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,u=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let S=r?0:n,T=S*4,_=u.clippingState||null;c.value=_,_=h(g,d,T,p);for(let b=0;b!==T;++b)_[b]=t[b];u.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,p,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let u=p+v*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<u)&&(m=new Float32Array(u));for(let T=0,_=p;T!==v;++T,_+=4)a.copy(f[T]).applyMatrix4(S,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Zm(i){let e=new WeakMap;function t(a,o){return o===va?a.mapping=bs:o===xa&&(a.mapping=ws),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===va||o===xa)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Jo(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var dr=4,bu=[.125,.215,.35,.446,.526,.582],Rs=20,_c=new la,wu=new dt,yc=null,Mc=0,bc=0,wc=!1,Cs=(1+Math.sqrt(5))/2,fr=1/Cs,Su=[new z(-Cs,fr,0),new z(Cs,fr,0),new z(-fr,0,Cs),new z(fr,0,Cs),new z(0,Cs,-fr),new z(0,Cs,fr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Km=new z,sl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Km}=r;yc=this._renderer.getRenderTarget(),Mc=this._renderer.getActiveCubeFace(),bc=this._renderer.getActiveMipmapLevel(),wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(yc,Mc,bc),this._renderer.xr.enabled=wc,e.scissorTest=!1,nl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===bs||e.mapping===ws?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yc=this._renderer.getRenderTarget(),Mc=this._renderer.getActiveCubeFace(),bc=this._renderer.getActiveMipmapLevel(),wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Yt,minFilter:Yt,generateMipmaps:!1,type:cr,format:Dn,colorSpace:xs,depthBuffer:!1},s=Tu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$m(r)),this._blurMaterial=jm(r,e,t)}return s}_compileMaterial(e){let t=new pt(this._lodPlanes[0],e);this._renderer.compile(t,_c)}_sceneToCubeUV(e,t,n,s,r){let c=new qt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(wu),f.toneMapping=Li,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let v=new As({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),m=new pt(new fi,v),u=!1,S=e.background;S?S.isColor&&(v.color.copy(S),e.background=null,u=!0):(v.color.copy(wu),u=!0);for(let T=0;T<6;T++){let _=T%3;_===0?(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[T],r.y,r.z)):_===1?(c.up.set(0,0,l[T]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[T],r.z)):(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[T]));let b=this._cubeSize;nl(s,_*b,T>2?b:0,b,b),f.setRenderTarget(s),u&&f.render(m,c),f.render(e,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=d,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===bs||e.mapping===ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new pt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;nl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,_c)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Su[(s-r-1)%Su.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new pt(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Rs-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Rs;m>Rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Rs}`);let u=[],S=0;for(let R=0;R<Rs;++R){let L=R/v,M=Math.exp(-L*L/2);u.push(M),R===0?S+=M:R<m&&(S+=2*M)}for(let R=0;R<u.length;R++)u[R]=u[R]/S;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=u,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:T}=this;d.dTheta.value=g,d.mipInt.value=T-n;let _=this._sizeLods[s],b=3*_*(s>T-dr?s-T+dr:0),E=4*(this._cubeSize-_);nl(t,b,E,3*_,2*_),c.setRenderTarget(t),c.render(f,_c)}};function $m(i){let e=[],t=[],n=[],s=i,r=i-dr+1+bu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-dr?c=bu[a-i+dr-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,g=6,v=3,m=2,u=1,S=new Float32Array(v*g*p),T=new Float32Array(m*g*p),_=new Float32Array(u*g*p);for(let E=0;E<p;E++){let R=E%3*2/3-1,L=E>2?0:-1,M=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];S.set(M,v*g*E),T.set(d,m*g*E);let A=[E,E,E,E,E,E];_.set(A,u*g*E)}let b=new Ut;b.setAttribute("position",new Qt(S,v)),b.setAttribute("uv",new Qt(T,m)),b.setAttribute("faceIndex",new Qt(_,u)),e.push(b),s>dr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Tu(i,e,t){let n=new Jt(i,e,t);return n.texture.mapping=$r,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function nl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function jm(i,e,t){let n=new Float32Array(Rs),s=new z(0,1,0);return new Bt({name:"SphericalGaussianBlur",defines:{n:Rs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Eu(){return new Bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Cu(){return new Bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Uc(){return`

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
	`}function e0(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===va||c===xa,h=c===bs||c===ws;if(l||h){let f=e.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new sl(i)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new sl(i)),f=l?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function t0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ir("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function n0(i,e,t,n){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(f){let d=f.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function l(f){let d=[],p=f.index,g=f.attributes.position,v=0;if(p!==null){let S=p.array;v=p.version;for(let T=0,_=S.length;T<_;T+=3){let b=S[T+0],E=S[T+1],R=S[T+2];d.push(b,E,E,R,R,b)}}else if(g!==void 0){let S=g.array;v=g.version;for(let T=0,_=S.length/3-1;T<_;T+=3){let b=T+0,E=T+1,R=T+2;d.push(b,E,E,R,R,b)}}else return;let m=new(mc(d)?kr:zr)(d,1);m.version=v;let u=r.get(f);u&&e.remove(u),r.set(f,m)}function h(f){let d=r.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function i0(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*a),t.update(p,n,1)}function l(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];t.update(m,n,1)}function f(d,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<d.length;u++)l(d[u]/a,p[u],v[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,v,0,g);let u=0;for(let S=0;S<g;S++)u+=p[S]*v[S];t.update(u,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function s0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function r0(i,e,t){let n=new WeakMap,s=new yt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let M=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],T=0;p===!0&&(T=1),g===!0&&(T=2),v===!0&&(T=3);let _=o.attributes.position.count*T,b=1;_>e.maxTextureSize&&(b=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*b*4*f),R=new Fr(E,_,b,f);R.type=li,R.needsUpdate=!0;let L=T*4;for(let A=0;A<f;A++){let I=m[A],N=u[A],O=S[A],V=_*b*4*A;for(let P=0;P<I.count;P++){let B=P*L;p===!0&&(s.fromBufferAttribute(I,P),E[V+B+0]=s.x,E[V+B+1]=s.y,E[V+B+2]=s.z,E[V+B+3]=0),g===!0&&(s.fromBufferAttribute(N,P),E[V+B+4]=s.x,E[V+B+5]=s.y,E[V+B+6]=s.z,E[V+B+7]=0),v===!0&&(s.fromBufferAttribute(O,P),E[V+B+8]=s.x,E[V+B+9]=s.y,E[V+B+10]=s.z,E[V+B+11]=O.itemSize===4?s.w:1)}}d={count:f,texture:R,size:new nt(_,b)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function o0(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Qu=new on,Ru=new Ii(1,1),Yu=new Fr,Ju=new Qo,Zu=new Vr,Iu=[],Pu=[],Du=new Float32Array(16),Lu=new Float32Array(9),Uu=new Float32Array(4);function mr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Iu[s];if(r===void 0&&(r=new Float32Array(s),Iu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ol(i,e){let t=Pu[e];t===void 0&&(t=new Int32Array(e),Pu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function a0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function l0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),Vt(t,e)}}function c0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),Vt(t,e)}}function h0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),Vt(t,e)}}function u0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;Uu.set(n),i.uniformMatrix2fv(this.addr,!1,Uu),Vt(t,n)}}function f0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;Lu.set(n),i.uniformMatrix3fv(this.addr,!1,Lu),Vt(t,n)}}function d0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;Du.set(n),i.uniformMatrix4fv(this.addr,!1,Du),Vt(t,n)}}function p0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function m0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),Vt(t,e)}}function g0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),Vt(t,e)}}function v0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),Vt(t,e)}}function x0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function A0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),Vt(t,e)}}function _0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),Vt(t,e)}}function y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),Vt(t,e)}}function M0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ru.compareFunction=dc,r=Ru):r=Qu,t.setTexture2D(e||r,s)}function b0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ju,s)}function w0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Zu,s)}function S0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Yu,s)}function T0(i){switch(i){case 5126:return a0;case 35664:return l0;case 35665:return c0;case 35666:return h0;case 35674:return u0;case 35675:return f0;case 35676:return d0;case 5124:case 35670:return p0;case 35667:case 35671:return m0;case 35668:case 35672:return g0;case 35669:case 35673:return v0;case 5125:return x0;case 36294:return A0;case 36295:return _0;case 36296:return y0;case 35678:case 36198:case 36298:case 36306:case 35682:return M0;case 35679:case 36299:case 36307:return b0;case 35680:case 36300:case 36308:case 36293:return w0;case 36289:case 36303:case 36311:case 36292:return S0}}function E0(i,e){i.uniform1fv(this.addr,e)}function C0(i,e){let t=mr(e,this.size,2);i.uniform2fv(this.addr,t)}function R0(i,e){let t=mr(e,this.size,3);i.uniform3fv(this.addr,t)}function I0(i,e){let t=mr(e,this.size,4);i.uniform4fv(this.addr,t)}function P0(i,e){let t=mr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function D0(i,e){let t=mr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function L0(i,e){let t=mr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function U0(i,e){i.uniform1iv(this.addr,e)}function B0(i,e){i.uniform2iv(this.addr,e)}function F0(i,e){i.uniform3iv(this.addr,e)}function N0(i,e){i.uniform4iv(this.addr,e)}function O0(i,e){i.uniform1uiv(this.addr,e)}function z0(i,e){i.uniform2uiv(this.addr,e)}function k0(i,e){i.uniform3uiv(this.addr,e)}function G0(i,e){i.uniform4uiv(this.addr,e)}function V0(i,e,t){let n=this.cache,s=e.length,r=ol(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Qu,r[a])}function H0(i,e,t){let n=this.cache,s=e.length,r=ol(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ju,r[a])}function W0(i,e,t){let n=this.cache,s=e.length,r=ol(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Zu,r[a])}function X0(i,e,t){let n=this.cache,s=e.length,r=ol(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Yu,r[a])}function q0(i){switch(i){case 5126:return E0;case 35664:return C0;case 35665:return R0;case 35666:return I0;case 35674:return P0;case 35675:return D0;case 35676:return L0;case 5124:case 35670:return U0;case 35667:case 35671:return B0;case 35668:case 35672:return F0;case 35669:case 35673:return N0;case 5125:return O0;case 36294:return z0;case 36295:return k0;case 36296:return G0;case 35678:case 36198:case 36298:case 36306:case 35682:return V0;case 35679:case 36299:case 36307:return H0;case 35680:case 36300:case 36308:case 36293:return W0;case 36289:case 36303:case 36311:case 36292:return X0}}var Tc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=T0(t.type)}},Ec=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=q0(t.type)}},Cc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Sc=/(\w+)(\])?(\[|\.)?/g;function Bu(i,e){i.seq.push(e),i.map[e.id]=e}function Q0(i,e,t){let n=i.name,s=n.length;for(Sc.lastIndex=0;;){let r=Sc.exec(n),a=Sc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Bu(t,l===void 0?new Tc(o,i,e):new Ec(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Cc(o),Bu(t,f)),t=f}}}var pr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Q0(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Fu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Y0=37297,J0=0;function Z0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Nu=new tt;function K0(i){ft._getMatrix(Nu,ft.workingColorSpace,i);let e=`mat3( ${Nu.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case Ur:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ou(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Z0(i.getShaderSource(e),o)}else return r}function $0(i,e){let t=K0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function j0(i,e){let t;switch(e){case jh:t="Linear";break;case eu:t="Reinhard";break;case tu:t="Cineon";break;case nu:t="ACESFilmic";break;case su:t="AgX";break;case ru:t="Neutral";break;case iu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var il=new z;function eg(){ft.getLuminanceCoefficients(il);let i=il.x.toFixed(4),e=il.y.toFixed(4),t=il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function ng(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ig(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ro(i){return i!==""}function zu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ku(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var sg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rc(i){return i.replace(sg,og)}var rg=new Map;function og(i,e){let t=rt[e];if(t===void 0){let n=rg.get(e);if(n!==void 0)t=rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Rc(t)}var ag=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gu(i){return i.replace(ag,lg)}function lg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function cg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===tc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Dh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===pi&&(e="SHADOWMAP_TYPE_VSM"),e}function hg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case bs:case ws:e="ENVMAP_TYPE_CUBE";break;case $r:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ug(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ws:e="ENVMAP_MODE_REFRACTION";break}return e}function fg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case sc:e="ENVMAP_BLENDING_MULTIPLY";break;case Kh:e="ENVMAP_BLENDING_MIX";break;case $h:e="ENVMAP_BLENDING_ADD";break}return e}function dg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function pg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=cg(t),l=hg(t),h=ug(t),f=fg(t),d=dg(t),p=tg(t),g=ng(r),v=s.createProgram(),m,u,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ro).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ro).join(`
`),u.length>0&&(u+=`
`)):(m=[Vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),u=[Vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?rt.tonemapping_pars_fragment:"",t.toneMapping!==Li?j0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,$0("linearToOutputTexel",t.outputColorSpace),eg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),a=Rc(a),a=zu(a,t),a=ku(a,t),o=Rc(o),o=zu(o,t),o=ku(o,t),a=Gu(a),o=Gu(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let T=S+m+a,_=S+u+o,b=Fu(s,s.VERTEX_SHADER,T),E=Fu(s,s.FRAGMENT_SHADER,_);s.attachShader(v,b),s.attachShader(v,E),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(I){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(v)||"",O=s.getShaderInfoLog(b)||"",V=s.getShaderInfoLog(E)||"",P=N.trim(),B=O.trim(),Q=V.trim(),F=!0,X=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,b,E);else{let Z=Ou(s,b,"vertex"),oe=Ou(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+P+`
`+Z+`
`+oe)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(B===""||Q==="")&&(X=!1);X&&(I.diagnostics={runnable:F,programLog:P,vertexShader:{log:B,prefix:m},fragmentShader:{log:Q,prefix:u}})}s.deleteShader(b),s.deleteShader(E),L=new pr(s,v),M=ig(s,v)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(v,Y0)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=J0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=E,this}var mg=0,Ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Pc(e),t.set(e,n)),n}},Pc=class{constructor(e){this.id=mg++,this.code=e,this.usedTimes=0}};function gg(i,e,t,n,s,r,a){let o=new Or,c=new Ic,l=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,A,I,N,O){let V=N.fog,P=O.geometry,B=M.isMeshStandardMaterial?N.environment:null,Q=(M.isMeshStandardMaterial?t:e).get(M.envMap||B),F=Q&&Q.mapping===$r?Q.image.height:null,X=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let Z=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,oe=Z!==void 0?Z.length:0,se=0;P.morphAttributes.position!==void 0&&(se=1),P.morphAttributes.normal!==void 0&&(se=2),P.morphAttributes.color!==void 0&&(se=3);let Te,He,Ke,ne;if(X){let lt=gi[X];Te=lt.vertexShader,He=lt.fragmentShader}else Te=M.vertexShader,He=M.fragmentShader,c.update(M),Ke=c.getVertexShaderID(M),ne=c.getFragmentShaderID(M);let re=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),ze=O.isInstancedMesh===!0,j=O.isBatchedMesh===!0,Se=!!M.map,ke=!!M.matcap,C=!!Q,Ie=!!M.aoMap,me=!!M.lightMap,ce=!!M.bumpMap,de=!!M.normalMap,We=!!M.displacementMap,he=!!M.emissiveMap,Ee=!!M.metalnessMap,Ae=!!M.roughnessMap,Pe=M.anisotropy>0,w=M.clearcoat>0,x=M.dispersion>0,U=M.iridescence>0,q=M.sheen>0,ie=M.transmission>0,Y=Pe&&!!M.anisotropyMap,xe=w&&!!M.clearcoatMap,te=w&&!!M.clearcoatNormalMap,K=w&&!!M.clearcoatRoughnessMap,be=U&&!!M.iridescenceMap,fe=U&&!!M.iridescenceThicknessMap,ye=q&&!!M.sheenColorMap,Oe=q&&!!M.sheenRoughnessMap,Le=!!M.specularMap,Me=!!M.specularColorMap,qe=!!M.specularIntensityMap,D=ie&&!!M.transmissionMap,le=ie&&!!M.thicknessMap,ve=!!M.gradientMap,we=!!M.alphaMap,pe=M.alphaTest>0,ae=!!M.alphaHash,Be=!!M.extensions,$e=Li;M.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&($e=i.toneMapping);let xt={shaderID:X,shaderType:M.type,shaderName:M.name,vertexShader:Te,fragmentShader:He,defines:M.defines,customVertexShaderID:Ke,customFragmentShaderID:ne,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:j,batchingColor:j&&O._colorsTexture!==null,instancing:ze,instancingColor:ze&&O.instanceColor!==null,instancingMorph:ze&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:xs,alphaToCoverage:!!M.alphaToCoverage,map:Se,matcap:ke,envMap:C,envMapMode:C&&Q.mapping,envMapCubeUVHeight:F,aoMap:Ie,lightMap:me,bumpMap:ce,normalMap:de,displacementMap:d&&We,emissiveMap:he,normalMapObjectSpace:de&&M.normalMapType===hu,normalMapTangentSpace:de&&M.normalMapType===cu,metalnessMap:Ee,roughnessMap:Ae,anisotropy:Pe,anisotropyMap:Y,clearcoat:w,clearcoatMap:xe,clearcoatNormalMap:te,clearcoatRoughnessMap:K,dispersion:x,iridescence:U,iridescenceMap:be,iridescenceThicknessMap:fe,sheen:q,sheenColorMap:ye,sheenRoughnessMap:Oe,specularMap:Le,specularColorMap:Me,specularIntensityMap:qe,transmission:ie,transmissionMap:D,thicknessMap:le,gradientMap:ve,opaque:M.transparent===!1&&M.blending===Ei&&M.alphaToCoverage===!1,alphaMap:we,alphaTest:pe,alphaHash:ae,combine:M.combine,mapUv:Se&&v(M.map.channel),aoMapUv:Ie&&v(M.aoMap.channel),lightMapUv:me&&v(M.lightMap.channel),bumpMapUv:ce&&v(M.bumpMap.channel),normalMapUv:de&&v(M.normalMap.channel),displacementMapUv:We&&v(M.displacementMap.channel),emissiveMapUv:he&&v(M.emissiveMap.channel),metalnessMapUv:Ee&&v(M.metalnessMap.channel),roughnessMapUv:Ae&&v(M.roughnessMap.channel),anisotropyMapUv:Y&&v(M.anisotropyMap.channel),clearcoatMapUv:xe&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:te&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&v(M.sheenRoughnessMap.channel),specularMapUv:Le&&v(M.specularMap.channel),specularColorMapUv:Me&&v(M.specularColorMap.channel),specularIntensityMapUv:qe&&v(M.specularIntensityMap.channel),transmissionMapUv:D&&v(M.transmissionMap.channel),thicknessMapUv:le&&v(M.thicknessMap.channel),alphaMapUv:we&&v(M.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(de||Pe),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!P.attributes.uv&&(Se||we),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_e,skinning:O.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:se,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:$e,decodeVideoTexture:Se&&M.map.isVideoTexture===!0&&ft.getTransfer(M.map.colorSpace)===_t,decodeVideoTextureEmissive:he&&M.emissiveMap.isVideoTexture===!0&&ft.getTransfer(M.emissiveMap.colorSpace)===_t,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Lt,flipSided:M.side===an,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Be&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&M.extensions.multiDraw===!0||j)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return xt.vertexUv1s=l.has(1),xt.vertexUv2s=l.has(2),xt.vertexUv3s=l.has(3),l.clear(),xt}function u(M){let A=[];if(M.shaderID?A.push(M.shaderID):(A.push(M.customVertexShaderID),A.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)A.push(I),A.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(S(A,M),T(A,M),A.push(i.outputColorSpace)),A.push(M.customProgramCacheKey),A.join()}function S(M,A){M.push(A.precision),M.push(A.outputColorSpace),M.push(A.envMapMode),M.push(A.envMapCubeUVHeight),M.push(A.mapUv),M.push(A.alphaMapUv),M.push(A.lightMapUv),M.push(A.aoMapUv),M.push(A.bumpMapUv),M.push(A.normalMapUv),M.push(A.displacementMapUv),M.push(A.emissiveMapUv),M.push(A.metalnessMapUv),M.push(A.roughnessMapUv),M.push(A.anisotropyMapUv),M.push(A.clearcoatMapUv),M.push(A.clearcoatNormalMapUv),M.push(A.clearcoatRoughnessMapUv),M.push(A.iridescenceMapUv),M.push(A.iridescenceThicknessMapUv),M.push(A.sheenColorMapUv),M.push(A.sheenRoughnessMapUv),M.push(A.specularMapUv),M.push(A.specularColorMapUv),M.push(A.specularIntensityMapUv),M.push(A.transmissionMapUv),M.push(A.thicknessMapUv),M.push(A.combine),M.push(A.fogExp2),M.push(A.sizeAttenuation),M.push(A.morphTargetsCount),M.push(A.morphAttributeCount),M.push(A.numDirLights),M.push(A.numPointLights),M.push(A.numSpotLights),M.push(A.numSpotLightMaps),M.push(A.numHemiLights),M.push(A.numRectAreaLights),M.push(A.numDirLightShadows),M.push(A.numPointLightShadows),M.push(A.numSpotLightShadows),M.push(A.numSpotLightShadowsWithMaps),M.push(A.numLightProbes),M.push(A.shadowMapType),M.push(A.toneMapping),M.push(A.numClippingPlanes),M.push(A.numClipIntersection),M.push(A.depthPacking)}function T(M,A){o.disableAll(),A.supportsVertexTextures&&o.enable(0),A.instancing&&o.enable(1),A.instancingColor&&o.enable(2),A.instancingMorph&&o.enable(3),A.matcap&&o.enable(4),A.envMap&&o.enable(5),A.normalMapObjectSpace&&o.enable(6),A.normalMapTangentSpace&&o.enable(7),A.clearcoat&&o.enable(8),A.iridescence&&o.enable(9),A.alphaTest&&o.enable(10),A.vertexColors&&o.enable(11),A.vertexAlphas&&o.enable(12),A.vertexUv1s&&o.enable(13),A.vertexUv2s&&o.enable(14),A.vertexUv3s&&o.enable(15),A.vertexTangents&&o.enable(16),A.anisotropy&&o.enable(17),A.alphaHash&&o.enable(18),A.batching&&o.enable(19),A.dispersion&&o.enable(20),A.batchingColor&&o.enable(21),A.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),M.push(o.mask)}function _(M){let A=g[M.type],I;if(A){let N=gi[A];I=yu.clone(N.uniforms)}else I=M.uniforms;return I}function b(M,A){let I;for(let N=0,O=h.length;N<O;N++){let V=h[N];if(V.cacheKey===A){I=V,++I.usedTimes;break}}return I===void 0&&(I=new pg(i,A,M,r),h.push(I)),I}function E(M){if(--M.usedTimes===0){let A=h.indexOf(M);h[A]=h[h.length-1],h.pop(),M.destroy()}}function R(M){c.remove(M)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:_,acquireProgram:b,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:L}}function vg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function xg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Hu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Wu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f,d,p,g,v,m){let u=i[e];return u===void 0?(u={id:f.id,object:f,geometry:d,material:p,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},i[e]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=p,u.groupOrder=g,u.renderOrder=f.renderOrder,u.z=v,u.group=m),e++,u}function o(f,d,p,g,v,m){let u=a(f,d,p,g,v,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):t.push(u)}function c(f,d,p,g,v,m){let u=a(f,d,p,g,v,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):t.unshift(u)}function l(f,d){t.length>1&&t.sort(f||xg),n.length>1&&n.sort(d||Hu),s.length>1&&s.sort(d||Hu)}function h(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Ag(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Wu,i.set(n,[a])):s>=r.length?(a=new Wu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function _g(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new dt};break;case"SpotLight":t={position:new z,direction:new z,color:new dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new dt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new dt,groundColor:new dt};break;case"RectAreaLight":t={color:new dt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function yg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Mg=0;function bg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function wg(i){let e=new _g,t=yg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let s=new z,r=new St,a=new St;function o(l){let h=0,f=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,v=0,m=0,u=0,S=0,T=0,_=0,b=0,E=0,R=0;l.sort(bg);for(let M=0,A=l.length;M<A;M++){let I=l[M],N=I.color,O=I.intensity,V=I.distance,P=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=N.r*O,f+=N.g*O,d+=N.b*O;else if(I.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(I.sh.coefficients[B],O);R++}else if(I.isDirectionalLight){let B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,F=t.get(I);F.shadowIntensity=Q.intensity,F.shadowBias=Q.bias,F.shadowNormalBias=Q.normalBias,F.shadowRadius=Q.radius,F.shadowMapSize=Q.mapSize,n.directionalShadow[p]=F,n.directionalShadowMap[p]=P,n.directionalShadowMatrix[p]=I.shadow.matrix,S++}n.directional[p]=B,p++}else if(I.isSpotLight){let B=e.get(I);B.position.setFromMatrixPosition(I.matrixWorld),B.color.copy(N).multiplyScalar(O),B.distance=V,B.coneCos=Math.cos(I.angle),B.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),B.decay=I.decay,n.spot[v]=B;let Q=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,Q.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[v]=Q.matrix,I.castShadow){let F=t.get(I);F.shadowIntensity=Q.intensity,F.shadowBias=Q.bias,F.shadowNormalBias=Q.normalBias,F.shadowRadius=Q.radius,F.shadowMapSize=Q.mapSize,n.spotShadow[v]=F,n.spotShadowMap[v]=P,_++}v++}else if(I.isRectAreaLight){let B=e.get(I);B.color.copy(N).multiplyScalar(O),B.halfWidth.set(I.width*.5,0,0),B.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=B,m++}else if(I.isPointLight){let B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),B.distance=I.distance,B.decay=I.decay,I.castShadow){let Q=I.shadow,F=t.get(I);F.shadowIntensity=Q.intensity,F.shadowBias=Q.bias,F.shadowNormalBias=Q.normalBias,F.shadowRadius=Q.radius,F.shadowMapSize=Q.mapSize,F.shadowCameraNear=Q.camera.near,F.shadowCameraFar=Q.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=P,n.pointShadowMatrix[g]=I.shadow.matrix,T++}n.point[g]=B,g++}else if(I.isHemisphereLight){let B=e.get(I);B.skyColor.copy(I.color).multiplyScalar(O),B.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[u]=B,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let L=n.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==u||L.numDirectionalShadows!==S||L.numPointShadows!==T||L.numSpotShadows!==_||L.numSpotMaps!==b||L.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=_+b-E,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,L.directionalLength=p,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=u,L.numDirectionalShadows=S,L.numPointShadows=T,L.numSpotShadows=_,L.numSpotMaps=b,L.numLightProbes=R,n.version=Mg++)}function c(l,h){let f=0,d=0,p=0,g=0,v=0,m=h.matrixWorldInverse;for(let u=0,S=l.length;u<S;u++){let T=l[u];if(T.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(T.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(T.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(T.width*.5,0,0),_.halfHeight.set(0,T.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(T.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(m),d++}else if(T.isHemisphereLight){let _=n.hemi[v];_.direction.setFromMatrixPosition(T.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:n}}function Xu(i){let e=new wg(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Sg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Xu(i),e.set(s,[o])):r>=a.length?(o=new Xu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Tg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Eg=`uniform sampler2D shadow_pass;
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
}`;function Cg(i,e,t){let n=new Wr,s=new nt,r=new nt,a=new yt,o=new Ko({depthPacking:lu}),c=new $o,l={},h=t.maxTextureSize,f={[zn]:an,[an]:zn,[Lt]:Lt},d=new Bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:Tg,fragmentShader:Eg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ut;g.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new pt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tc;let u=this.type;this.render=function(E,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let M=i.getRenderTarget(),A=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Di),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let O=u!==pi&&this.type===pi,V=u===pi&&this.type!==pi;for(let P=0,B=E.length;P<B;P++){let Q=E[P],F=Q.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let X=F.getFrameExtents();if(s.multiply(X),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,F.mapSize.y=r.y)),F.map===null||O===!0||V===!0){let oe=this.type!==pi?{minFilter:In,magFilter:In}:{};F.map!==null&&F.map.dispose(),F.map=new Jt(s.x,s.y,oe),F.map.texture.name=Q.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let Z=F.getViewportCount();for(let oe=0;oe<Z;oe++){let se=F.getViewport(oe);a.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),N.viewport(a),F.updateMatrices(Q,oe),n=F.getFrustum(),_(R,L,F.camera,Q,this.type)}F.isPointLightShadow!==!0&&this.type===pi&&S(F,L),F.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(M,A,I)};function S(E,R){let L=e.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Jt(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(R,null,L,d,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(R,null,L,p,v,null)}function T(E,R,L,M){let A=null,I=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)A=I;else if(A=L.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let N=A.uuid,O=R.uuid,V=l[N];V===void 0&&(V={},l[N]=V);let P=V[O];P===void 0&&(P=A.clone(),V[O]=P,R.addEventListener("dispose",b)),A=P}if(A.visible=R.visible,A.wireframe=R.wireframe,M===pi?A.side=R.shadowSide!==null?R.shadowSide:R.side:A.side=R.shadowSide!==null?R.shadowSide:f[R.side],A.alphaMap=R.alphaMap,A.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,A.map=R.map,A.clipShadows=R.clipShadows,A.clippingPlanes=R.clippingPlanes,A.clipIntersection=R.clipIntersection,A.displacementMap=R.displacementMap,A.displacementScale=R.displacementScale,A.displacementBias=R.displacementBias,A.wireframeLinewidth=R.wireframeLinewidth,A.linewidth=R.linewidth,L.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=i.properties.get(A);N.light=L}return A}function _(E,R,L,M,A){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&A===pi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);let O=e.update(E),V=E.material;if(Array.isArray(V)){let P=O.groups;for(let B=0,Q=P.length;B<Q;B++){let F=P[B],X=V[F.materialIndex];if(X&&X.visible){let Z=T(E,X,M,A);E.onBeforeShadow(i,E,R,L,O,Z,F),i.renderBufferDirect(L,null,O,Z,E,F),E.onAfterShadow(i,E,R,L,O,Z,F)}}}else if(V.visible){let P=T(E,V,M,A);E.onBeforeShadow(i,E,R,L,O,P,null),i.renderBufferDirect(L,null,O,P,E,null),E.onAfterShadow(i,E,R,L,O,P,null)}}let N=E.children;for(let O=0,V=N.length;O<V;O++)_(N[O],R,L,M,A)}function b(E){E.target.removeEventListener("dispose",b);for(let L in l){let M=l[L],A=E.target.uuid;A in M&&(M[A].dispose(),delete M[A])}}}var Rg={[ha]:ua,[fa]:ma,[da]:ga,[vs]:pa,[ua]:ha,[ma]:fa,[ga]:da,[pa]:vs};function Ig(i,e){function t(){let D=!1,le=new yt,ve=null,we=new yt(0,0,0,0);return{setMask:function(pe){ve!==pe&&!D&&(i.colorMask(pe,pe,pe,pe),ve=pe)},setLocked:function(pe){D=pe},setClear:function(pe,ae,Be,$e,xt){xt===!0&&(pe*=$e,ae*=$e,Be*=$e),le.set(pe,ae,Be,$e),we.equals(le)===!1&&(i.clearColor(pe,ae,Be,$e),we.copy(le))},reset:function(){D=!1,ve=null,we.set(-1,0,0,0)}}}function n(){let D=!1,le=!1,ve=null,we=null,pe=null;return{setReversed:function(ae){if(le!==ae){let Be=e.get("EXT_clip_control");ae?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),le=ae;let $e=pe;pe=null,this.setClear($e)}},getReversed:function(){return le},setTest:function(ae){ae?re(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(ae){ve!==ae&&!D&&(i.depthMask(ae),ve=ae)},setFunc:function(ae){if(le&&(ae=Rg[ae]),we!==ae){switch(ae){case ha:i.depthFunc(i.NEVER);break;case ua:i.depthFunc(i.ALWAYS);break;case fa:i.depthFunc(i.LESS);break;case vs:i.depthFunc(i.LEQUAL);break;case da:i.depthFunc(i.EQUAL);break;case pa:i.depthFunc(i.GEQUAL);break;case ma:i.depthFunc(i.GREATER);break;case ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=ae}},setLocked:function(ae){D=ae},setClear:function(ae){pe!==ae&&(le&&(ae=1-ae),i.clearDepth(ae),pe=ae)},reset:function(){D=!1,ve=null,we=null,pe=null,le=!1}}}function s(){let D=!1,le=null,ve=null,we=null,pe=null,ae=null,Be=null,$e=null,xt=null;return{setTest:function(lt){D||(lt?re(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(lt){le!==lt&&!D&&(i.stencilMask(lt),le=lt)},setFunc:function(lt,ln,Mn){(ve!==lt||we!==ln||pe!==Mn)&&(i.stencilFunc(lt,ln,Mn),ve=lt,we=ln,pe=Mn)},setOp:function(lt,ln,Mn){(ae!==lt||Be!==ln||$e!==Mn)&&(i.stencilOp(lt,ln,Mn),ae=lt,Be=ln,$e=Mn)},setLocked:function(lt){D=lt},setClear:function(lt){xt!==lt&&(i.clearStencil(lt),xt=lt)},reset:function(){D=!1,le=null,ve=null,we=null,pe=null,ae=null,Be=null,$e=null,xt=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},f={},d=new WeakMap,p=[],g=null,v=!1,m=null,u=null,S=null,T=null,_=null,b=null,E=null,R=new dt(0,0,0),L=0,M=!1,A=null,I=null,N=null,O=null,V=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Q=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(F)[1]),B=Q>=1):F.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),B=Q>=2);let X=null,Z={},oe=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),Te=new yt().fromArray(oe),He=new yt().fromArray(se);function Ke(D,le,ve,we){let pe=new Uint8Array(4),ae=i.createTexture();i.bindTexture(D,ae),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<ve;Be++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(le+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return ae}let ne={};ne[i.TEXTURE_2D]=Ke(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=Ke(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[i.TEXTURE_2D_ARRAY]=Ke(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=Ke(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(i.DEPTH_TEST),a.setFunc(vs),ce(!1),de(ec),re(i.CULL_FACE),Ie(Di);function re(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function _e(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function ze(D,le){return f[D]!==le?(i.bindFramebuffer(D,le),f[D]=le,D===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=le),D===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=le),!0):!1}function j(D,le){let ve=p,we=!1;if(D){ve=d.get(le),ve===void 0&&(ve=[],d.set(le,ve));let pe=D.textures;if(ve.length!==pe.length||ve[0]!==i.COLOR_ATTACHMENT0){for(let ae=0,Be=pe.length;ae<Be;ae++)ve[ae]=i.COLOR_ATTACHMENT0+ae;ve.length=pe.length,we=!0}}else ve[0]!==i.BACK&&(ve[0]=i.BACK,we=!0);we&&i.drawBuffers(ve)}function Se(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let ke={[Ki]:i.FUNC_ADD,[Uh]:i.FUNC_SUBTRACT,[Bh]:i.FUNC_REVERSE_SUBTRACT};ke[Fh]=i.MIN,ke[Nh]=i.MAX;let C={[Oh]:i.ZERO,[zh]:i.ONE,[kh]:i.SRC_COLOR,[ko]:i.SRC_ALPHA,[qh]:i.SRC_ALPHA_SATURATE,[Wh]:i.DST_COLOR,[Vh]:i.DST_ALPHA,[Gh]:i.ONE_MINUS_SRC_COLOR,[Go]:i.ONE_MINUS_SRC_ALPHA,[Xh]:i.ONE_MINUS_DST_COLOR,[Hh]:i.ONE_MINUS_DST_ALPHA,[Qh]:i.CONSTANT_COLOR,[Yh]:i.ONE_MINUS_CONSTANT_COLOR,[Jh]:i.CONSTANT_ALPHA,[Zh]:i.ONE_MINUS_CONSTANT_ALPHA};function Ie(D,le,ve,we,pe,ae,Be,$e,xt,lt){if(D===Di){v===!0&&(_e(i.BLEND),v=!1);return}if(v===!1&&(re(i.BLEND),v=!0),D!==Lh){if(D!==m||lt!==M){if((u!==Ki||_!==Ki)&&(i.blendEquation(i.FUNC_ADD),u=Ki,_=Ki),lt)switch(D){case Ei:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case is:i.blendFunc(i.ONE,i.ONE);break;case nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ic:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ic:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}S=null,T=null,b=null,E=null,R.set(0,0,0),L=0,m=D,M=lt}return}pe=pe||le,ae=ae||ve,Be=Be||we,(le!==u||pe!==_)&&(i.blendEquationSeparate(ke[le],ke[pe]),u=le,_=pe),(ve!==S||we!==T||ae!==b||Be!==E)&&(i.blendFuncSeparate(C[ve],C[we],C[ae],C[Be]),S=ve,T=we,b=ae,E=Be),($e.equals(R)===!1||xt!==L)&&(i.blendColor($e.r,$e.g,$e.b,xt),R.copy($e),L=xt),m=D,M=!1}function me(D,le){D.side===Lt?_e(i.CULL_FACE):re(i.CULL_FACE);let ve=D.side===an;le&&(ve=!ve),ce(ve),D.blending===Ei&&D.transparent===!1?Ie(Di):Ie(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let we=D.stencilWrite;o.setTest(we),we&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),he(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function ce(D){A!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),A=D)}function de(D){D!==Ih?(re(i.CULL_FACE),D!==I&&(D===ec?i.cullFace(i.BACK):D===Ph?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),I=D}function We(D){D!==N&&(B&&i.lineWidth(D),N=D)}function he(D,le,ve){D?(re(i.POLYGON_OFFSET_FILL),(O!==le||V!==ve)&&(i.polygonOffset(le,ve),O=le,V=ve)):_e(i.POLYGON_OFFSET_FILL)}function Ee(D){D?re(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function Ae(D){D===void 0&&(D=i.TEXTURE0+P-1),X!==D&&(i.activeTexture(D),X=D)}function Pe(D,le,ve){ve===void 0&&(X===null?ve=i.TEXTURE0+P-1:ve=X);let we=Z[ve];we===void 0&&(we={type:void 0,texture:void 0},Z[ve]=we),(we.type!==D||we.texture!==le)&&(X!==ve&&(i.activeTexture(ve),X=ve),i.bindTexture(D,le||ne[D]),we.type=D,we.texture=le)}function w(){let D=Z[X];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function U(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xe(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function te(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function be(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function fe(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ye(D){Te.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Te.copy(D))}function Oe(D){He.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),He.copy(D))}function Le(D,le){let ve=l.get(le);ve===void 0&&(ve=new WeakMap,l.set(le,ve));let we=ve.get(D);we===void 0&&(we=i.getUniformBlockIndex(le,D.name),ve.set(D,we))}function Me(D,le){let we=l.get(le).get(D);c.get(le)!==we&&(i.uniformBlockBinding(le,we,D.__bindingPointIndex),c.set(le,we))}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},X=null,Z={},f={},d=new WeakMap,p=[],g=null,v=!1,m=null,u=null,S=null,T=null,_=null,b=null,E=null,R=new dt(0,0,0),L=0,M=!1,A=null,I=null,N=null,O=null,V=null,Te.set(0,0,i.canvas.width,i.canvas.height),He.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:_e,bindFramebuffer:ze,drawBuffers:j,useProgram:Se,setBlending:Ie,setMaterial:me,setFlipSided:ce,setCullFace:de,setLineWidth:We,setPolygonOffset:he,setScissorTest:Ee,activeTexture:Ae,bindTexture:Pe,unbindTexture:w,compressedTexImage2D:x,compressedTexImage3D:U,texImage2D:be,texImage3D:fe,updateUBOMapping:Le,uniformBlockBinding:Me,texStorage2D:te,texStorage3D:K,texSubImage2D:q,texSubImage3D:ie,compressedTexSubImage2D:Y,compressedTexSubImage3D:xe,scissor:ye,viewport:Oe,reset:qe}}function Pg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new nt,h=new WeakMap,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,x){return p?new OffscreenCanvas(w,x):nr("canvas")}function v(w,x,U){let q=1,ie=Pe(w);if((ie.width>U||ie.height>U)&&(q=U/Math.max(ie.width,ie.height)),q<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let Y=Math.floor(q*ie.width),xe=Math.floor(q*ie.height);f===void 0&&(f=g(Y,xe));let te=x?g(Y,xe):f;return te.width=Y,te.height=xe,te.getContext("2d").drawImage(w,0,0,Y,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Y+"x"+xe+")."),te}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),w;return w}function m(w){return w.generateMipmaps}function u(w){i.generateMipmap(w)}function S(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(w,x,U,q,ie=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Y=x;if(x===i.RED&&(U===i.FLOAT&&(Y=i.R32F),U===i.HALF_FLOAT&&(Y=i.R16F),U===i.UNSIGNED_BYTE&&(Y=i.R8)),x===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(Y=i.R8UI),U===i.UNSIGNED_SHORT&&(Y=i.R16UI),U===i.UNSIGNED_INT&&(Y=i.R32UI),U===i.BYTE&&(Y=i.R8I),U===i.SHORT&&(Y=i.R16I),U===i.INT&&(Y=i.R32I)),x===i.RG&&(U===i.FLOAT&&(Y=i.RG32F),U===i.HALF_FLOAT&&(Y=i.RG16F),U===i.UNSIGNED_BYTE&&(Y=i.RG8)),x===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(Y=i.RG8UI),U===i.UNSIGNED_SHORT&&(Y=i.RG16UI),U===i.UNSIGNED_INT&&(Y=i.RG32UI),U===i.BYTE&&(Y=i.RG8I),U===i.SHORT&&(Y=i.RG16I),U===i.INT&&(Y=i.RG32I)),x===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),U===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),U===i.UNSIGNED_INT&&(Y=i.RGB32UI),U===i.BYTE&&(Y=i.RGB8I),U===i.SHORT&&(Y=i.RGB16I),U===i.INT&&(Y=i.RGB32I)),x===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),U===i.UNSIGNED_INT&&(Y=i.RGBA32UI),U===i.BYTE&&(Y=i.RGBA8I),U===i.SHORT&&(Y=i.RGBA16I),U===i.INT&&(Y=i.RGBA32I)),x===i.RGB&&(U===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),x===i.RGBA){let xe=ie?Ur:ft.getTransfer(q);U===i.FLOAT&&(Y=i.RGBA32F),U===i.HALF_FLOAT&&(Y=i.RGBA16F),U===i.UNSIGNED_BYTE&&(Y=xe===_t?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function _(w,x){let U;return w?x===null||x===Jn||x===hr?U=i.DEPTH24_STENCIL8:x===li?U=i.DEPTH32F_STENCIL8:x===lr&&(U=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Jn||x===hr?U=i.DEPTH_COMPONENT24:x===li?U=i.DEPTH_COMPONENT32F:x===lr&&(U=i.DEPTH_COMPONENT16),U}function b(w,x){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==In&&w.minFilter!==Yt?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function E(w){let x=w.target;x.removeEventListener("dispose",E),L(x),x.isVideoTexture&&h.delete(x)}function R(w){let x=w.target;x.removeEventListener("dispose",R),A(x)}function L(w){let x=n.get(w);if(x.__webglInit===void 0)return;let U=w.source,q=d.get(U);if(q){let ie=q[x.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&M(w),Object.keys(q).length===0&&d.delete(U)}n.remove(w)}function M(w){let x=n.get(w);i.deleteTexture(x.__webglTexture);let U=w.source,q=d.get(U);delete q[x.__cacheKey],a.memory.textures--}function A(w){let x=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(x.__webglFramebuffer[q]))for(let ie=0;ie<x.__webglFramebuffer[q].length;ie++)i.deleteFramebuffer(x.__webglFramebuffer[q][ie]);else i.deleteFramebuffer(x.__webglFramebuffer[q]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[q])}else{if(Array.isArray(x.__webglFramebuffer))for(let q=0;q<x.__webglFramebuffer.length;q++)i.deleteFramebuffer(x.__webglFramebuffer[q]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let q=0;q<x.__webglColorRenderbuffer.length;q++)x.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[q]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let U=w.textures;for(let q=0,ie=U.length;q<ie;q++){let Y=n.get(U[q]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(U[q])}n.remove(w)}let I=0;function N(){I=0}function O(){let w=I;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),I+=1,w}function V(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function P(w,x){let U=n.get(w);if(w.isVideoTexture&&Ee(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&U.__version!==w.version){let q=w.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(U,w,x);return}}else w.isExternalTexture&&(U.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+x)}function B(w,x){let U=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&U.__version!==w.version){ne(U,w,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+x)}function Q(w,x){let U=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&U.__version!==w.version){ne(U,w,x);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+x)}function F(w,x){let U=n.get(w);if(w.version>0&&U.__version!==w.version){re(U,w,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+x)}let X={[$i]:i.REPEAT,[Zi]:i.CLAMP_TO_EDGE,[Vo]:i.MIRRORED_REPEAT},Z={[In]:i.NEAREST,[ou]:i.NEAREST_MIPMAP_NEAREST,[jr]:i.NEAREST_MIPMAP_LINEAR,[Yt]:i.LINEAR,[Aa]:i.LINEAR_MIPMAP_NEAREST,[Pn]:i.LINEAR_MIPMAP_LINEAR},oe={[uu]:i.NEVER,[vu]:i.ALWAYS,[fu]:i.LESS,[dc]:i.LEQUAL,[du]:i.EQUAL,[gu]:i.GEQUAL,[pu]:i.GREATER,[mu]:i.NOTEQUAL};function se(w,x){if(x.type===li&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Yt||x.magFilter===Aa||x.magFilter===jr||x.magFilter===Pn||x.minFilter===Yt||x.minFilter===Aa||x.minFilter===jr||x.minFilter===Pn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,X[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,X[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,X[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,Z[x.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,Z[x.minFilter]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,oe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===In||x.minFilter!==jr&&x.minFilter!==Pn||x.type===li&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let U=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Te(w,x){let U=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",E));let q=x.source,ie=d.get(q);ie===void 0&&(ie={},d.set(q,ie));let Y=V(x);if(Y!==w.__cacheKey){ie[Y]===void 0&&(ie[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),ie[Y].usedTimes++;let xe=ie[w.__cacheKey];xe!==void 0&&(ie[w.__cacheKey].usedTimes--,xe.usedTimes===0&&M(x)),w.__cacheKey=Y,w.__webglTexture=ie[Y].texture}return U}function He(w,x,U){return Math.floor(Math.floor(w/U)/x)}function Ke(w,x,U,q){let Y=w.updateRanges;if(Y.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,U,q,x.data);else{Y.sort((fe,ye)=>fe.start-ye.start);let xe=0;for(let fe=1;fe<Y.length;fe++){let ye=Y[xe],Oe=Y[fe],Le=ye.start+ye.count,Me=He(Oe.start,x.width,4),qe=He(ye.start,x.width,4);Oe.start<=Le+1&&Me===qe&&He(Oe.start+Oe.count-1,x.width,4)===Me?ye.count=Math.max(ye.count,Oe.start+Oe.count-ye.start):(++xe,Y[xe]=Oe)}Y.length=xe+1;let te=i.getParameter(i.UNPACK_ROW_LENGTH),K=i.getParameter(i.UNPACK_SKIP_PIXELS),be=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let fe=0,ye=Y.length;fe<ye;fe++){let Oe=Y[fe],Le=Math.floor(Oe.start/4),Me=Math.ceil(Oe.count/4),qe=Le%x.width,D=Math.floor(Le/x.width),le=Me,ve=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),t.texSubImage2D(i.TEXTURE_2D,0,qe,D,le,ve,U,q,x.data)}w.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,te),i.pixelStorei(i.UNPACK_SKIP_PIXELS,K),i.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function ne(w,x,U){let q=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(q=i.TEXTURE_3D);let ie=Te(w,x),Y=x.source;t.bindTexture(q,w.__webglTexture,i.TEXTURE0+U);let xe=n.get(Y);if(Y.version!==xe.__version||ie===!0){t.activeTexture(i.TEXTURE0+U);let te=ft.getPrimaries(ft.workingColorSpace),K=x.colorSpace===Ui?null:ft.getPrimaries(x.colorSpace),be=x.colorSpace===Ui||te===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let fe=v(x.image,!1,s.maxTextureSize);fe=Ae(x,fe);let ye=r.convert(x.format,x.colorSpace),Oe=r.convert(x.type),Le=T(x.internalFormat,ye,Oe,x.colorSpace,x.isVideoTexture);se(q,x);let Me,qe=x.mipmaps,D=x.isVideoTexture!==!0,le=xe.__version===void 0||ie===!0,ve=Y.dataReady,we=b(x,fe);if(x.isDepthTexture)Le=_(x.format===ur,x.type),le&&(D?t.texStorage2D(i.TEXTURE_2D,1,Le,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,Le,fe.width,fe.height,0,ye,Oe,null));else if(x.isDataTexture)if(qe.length>0){D&&le&&t.texStorage2D(i.TEXTURE_2D,we,Le,qe[0].width,qe[0].height);for(let pe=0,ae=qe.length;pe<ae;pe++)Me=qe[pe],D?ve&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Me.width,Me.height,ye,Oe,Me.data):t.texImage2D(i.TEXTURE_2D,pe,Le,Me.width,Me.height,0,ye,Oe,Me.data);x.generateMipmaps=!1}else D?(le&&t.texStorage2D(i.TEXTURE_2D,we,Le,fe.width,fe.height),ve&&Ke(x,fe,ye,Oe)):t.texImage2D(i.TEXTURE_2D,0,Le,fe.width,fe.height,0,ye,Oe,fe.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){D&&le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Le,qe[0].width,qe[0].height,fe.depth);for(let pe=0,ae=qe.length;pe<ae;pe++)if(Me=qe[pe],x.format!==Dn)if(ye!==null)if(D){if(ve)if(x.layerUpdates.size>0){let Be=Ac(Me.width,Me.height,x.format,x.type);for(let $e of x.layerUpdates){let xt=Me.data.subarray($e*Be/Me.data.BYTES_PER_ELEMENT,($e+1)*Be/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,$e,Me.width,Me.height,1,ye,xt)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,Me.width,Me.height,fe.depth,ye,Me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,Le,Me.width,Me.height,fe.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,Me.width,Me.height,fe.depth,ye,Oe,Me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,Le,Me.width,Me.height,fe.depth,0,ye,Oe,Me.data)}else{D&&le&&t.texStorage2D(i.TEXTURE_2D,we,Le,qe[0].width,qe[0].height);for(let pe=0,ae=qe.length;pe<ae;pe++)Me=qe[pe],x.format!==Dn?ye!==null?D?ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,Me.width,Me.height,ye,Me.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,Le,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ve&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Me.width,Me.height,ye,Oe,Me.data):t.texImage2D(i.TEXTURE_2D,pe,Le,Me.width,Me.height,0,ye,Oe,Me.data)}else if(x.isDataArrayTexture)if(D){if(le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Le,fe.width,fe.height,fe.depth),ve)if(x.layerUpdates.size>0){let pe=Ac(fe.width,fe.height,x.format,x.type);for(let ae of x.layerUpdates){let Be=fe.data.subarray(ae*pe/fe.data.BYTES_PER_ELEMENT,(ae+1)*pe/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,fe.width,fe.height,1,ye,Oe,Be)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,ye,Oe,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Le,fe.width,fe.height,fe.depth,0,ye,Oe,fe.data);else if(x.isData3DTexture)D?(le&&t.texStorage3D(i.TEXTURE_3D,we,Le,fe.width,fe.height,fe.depth),ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,ye,Oe,fe.data)):t.texImage3D(i.TEXTURE_3D,0,Le,fe.width,fe.height,fe.depth,0,ye,Oe,fe.data);else if(x.isFramebufferTexture){if(le)if(D)t.texStorage2D(i.TEXTURE_2D,we,Le,fe.width,fe.height);else{let pe=fe.width,ae=fe.height;for(let Be=0;Be<we;Be++)t.texImage2D(i.TEXTURE_2D,Be,Le,pe,ae,0,ye,Oe,null),pe>>=1,ae>>=1}}else if(qe.length>0){if(D&&le){let pe=Pe(qe[0]);t.texStorage2D(i.TEXTURE_2D,we,Le,pe.width,pe.height)}for(let pe=0,ae=qe.length;pe<ae;pe++)Me=qe[pe],D?ve&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ye,Oe,Me):t.texImage2D(i.TEXTURE_2D,pe,Le,ye,Oe,Me);x.generateMipmaps=!1}else if(D){if(le){let pe=Pe(fe);t.texStorage2D(i.TEXTURE_2D,we,Le,pe.width,pe.height)}ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Oe,fe)}else t.texImage2D(i.TEXTURE_2D,0,Le,ye,Oe,fe);m(x)&&u(q),xe.__version=Y.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function re(w,x,U){if(x.image.length!==6)return;let q=Te(w,x),ie=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+U);let Y=n.get(ie);if(ie.version!==Y.__version||q===!0){t.activeTexture(i.TEXTURE0+U);let xe=ft.getPrimaries(ft.workingColorSpace),te=x.colorSpace===Ui?null:ft.getPrimaries(x.colorSpace),K=x.colorSpace===Ui||xe===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let be=x.isCompressedTexture||x.image[0].isCompressedTexture,fe=x.image[0]&&x.image[0].isDataTexture,ye=[];for(let ae=0;ae<6;ae++)!be&&!fe?ye[ae]=v(x.image[ae],!0,s.maxCubemapSize):ye[ae]=fe?x.image[ae].image:x.image[ae],ye[ae]=Ae(x,ye[ae]);let Oe=ye[0],Le=r.convert(x.format,x.colorSpace),Me=r.convert(x.type),qe=T(x.internalFormat,Le,Me,x.colorSpace),D=x.isVideoTexture!==!0,le=Y.__version===void 0||q===!0,ve=ie.dataReady,we=b(x,Oe);se(i.TEXTURE_CUBE_MAP,x);let pe;if(be){D&&le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,qe,Oe.width,Oe.height);for(let ae=0;ae<6;ae++){pe=ye[ae].mipmaps;for(let Be=0;Be<pe.length;Be++){let $e=pe[Be];x.format!==Dn?Le!==null?D?ve&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Be,0,0,$e.width,$e.height,Le,$e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Be,qe,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Be,0,0,$e.width,$e.height,Le,Me,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Be,qe,$e.width,$e.height,0,Le,Me,$e.data)}}}else{if(pe=x.mipmaps,D&&le){pe.length>0&&we++;let ae=Pe(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,qe,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(fe){D?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,ye[ae].width,ye[ae].height,Le,Me,ye[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,qe,ye[ae].width,ye[ae].height,0,Le,Me,ye[ae].data);for(let Be=0;Be<pe.length;Be++){let xt=pe[Be].image[ae].image;D?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Be+1,0,0,xt.width,xt.height,Le,Me,xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Be+1,qe,xt.width,xt.height,0,Le,Me,xt.data)}}else{D?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Le,Me,ye[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,qe,Le,Me,ye[ae]);for(let Be=0;Be<pe.length;Be++){let $e=pe[Be];D?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Be+1,0,0,Le,Me,$e.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Be+1,qe,Le,Me,$e.image[ae])}}}m(x)&&u(i.TEXTURE_CUBE_MAP),Y.__version=ie.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function _e(w,x,U,q,ie,Y){let xe=r.convert(U.format,U.colorSpace),te=r.convert(U.type),K=T(U.internalFormat,xe,te,U.colorSpace),be=n.get(x),fe=n.get(U);if(fe.__renderTarget=x,!be.__hasExternalTextures){let ye=Math.max(1,x.width>>Y),Oe=Math.max(1,x.height>>Y);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,Y,K,ye,Oe,x.depth,0,xe,te,null):t.texImage2D(ie,Y,K,ye,Oe,0,xe,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),he(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,ie,fe.__webglTexture,0,We(x)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,ie,fe.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(w,x,U){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){let q=x.depthTexture,ie=q&&q.isDepthTexture?q.type:null,Y=_(x.stencilBuffer,ie),xe=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=We(x);he(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,Y,x.width,x.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,Y,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Y,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,w)}else{let q=x.textures;for(let ie=0;ie<q.length;ie++){let Y=q[ie],xe=r.convert(Y.format,Y.colorSpace),te=r.convert(Y.type),K=T(Y.internalFormat,xe,te,Y.colorSpace),be=We(x);U&&he(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,K,x.width,x.height):he(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,K,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,K,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function j(w,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(x.depthTexture);q.__renderTarget=x,(!q.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),P(x.depthTexture,0);let ie=q.__webglTexture,Y=We(x);if(x.depthTexture.format===tr)he(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0);else if(x.depthTexture.format===ur)he(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Se(w){let x=n.get(w),U=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let q=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),q){let ie=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,q.removeEventListener("dispose",ie)};q.addEventListener("dispose",ie),x.__depthDisposeCallback=ie}x.__boundDepthTexture=q}if(w.depthTexture&&!x.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");let q=w.texture.mipmaps;q&&q.length>0?j(x.__webglFramebuffer[0],w):j(x.__webglFramebuffer,w)}else if(U){x.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[q]),x.__webglDepthbuffer[q]===void 0)x.__webglDepthbuffer[q]=i.createRenderbuffer(),ze(x.__webglDepthbuffer[q],w,!1);else{let ie=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,Y)}}else{let q=w.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),ze(x.__webglDepthbuffer,w,!1);else{let ie=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,Y)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(w,x,U){let q=n.get(w);x!==void 0&&_e(q.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&Se(w)}function C(w){let x=w.texture,U=n.get(w),q=n.get(x);w.addEventListener("dispose",R);let ie=w.textures,Y=w.isWebGLCubeRenderTarget===!0,xe=ie.length>1;if(xe||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=x.version,a.memory.textures++),Y){U.__webglFramebuffer=[];for(let te=0;te<6;te++)if(x.mipmaps&&x.mipmaps.length>0){U.__webglFramebuffer[te]=[];for(let K=0;K<x.mipmaps.length;K++)U.__webglFramebuffer[te][K]=i.createFramebuffer()}else U.__webglFramebuffer[te]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){U.__webglFramebuffer=[];for(let te=0;te<x.mipmaps.length;te++)U.__webglFramebuffer[te]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(xe)for(let te=0,K=ie.length;te<K;te++){let be=n.get(ie[te]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&he(w)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let te=0;te<ie.length;te++){let K=ie[te];U.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[te]);let be=r.convert(K.format,K.colorSpace),fe=r.convert(K.type),ye=T(K.internalFormat,be,fe,K.colorSpace,w.isXRRenderTarget===!0),Oe=We(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,ye,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,U.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),ze(U.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),se(i.TEXTURE_CUBE_MAP,x);for(let te=0;te<6;te++)if(x.mipmaps&&x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)_e(U.__webglFramebuffer[te][K],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,K);else _e(U.__webglFramebuffer[te],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);m(x)&&u(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let te=0,K=ie.length;te<K;te++){let be=ie[te],fe=n.get(be),ye=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ye=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,fe.__webglTexture),se(ye,be),_e(U.__webglFramebuffer,w,be,i.COLOR_ATTACHMENT0+te,ye,0),m(be)&&u(ye)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(te=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,q.__webglTexture),se(te,x),x.mipmaps&&x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)_e(U.__webglFramebuffer[K],w,x,i.COLOR_ATTACHMENT0,te,K);else _e(U.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,te,0);m(x)&&u(te),t.unbindTexture()}w.depthBuffer&&Se(w)}function Ie(w){let x=w.textures;for(let U=0,q=x.length;U<q;U++){let ie=x[U];if(m(ie)){let Y=S(w),xe=n.get(ie).__webglTexture;t.bindTexture(Y,xe),u(Y),t.unbindTexture()}}}let me=[],ce=[];function de(w){if(w.samples>0){if(he(w)===!1){let x=w.textures,U=w.width,q=w.height,ie=i.COLOR_BUFFER_BIT,Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(w),te=x.length>1;if(te)for(let be=0;be<x.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer);let K=w.texture.mipmaps;K&&K.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let be=0;be<x.length;be++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[be]);let fe=n.get(x[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,fe,0)}i.blitFramebuffer(0,0,U,q,0,0,U,q,ie,i.NEAREST),c===!0&&(me.length=0,ce.length=0,me.push(i.COLOR_ATTACHMENT0+be),w.depthBuffer&&w.resolveDepthBuffer===!1&&(me.push(Y),ce.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ce)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,me))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let be=0;be<x.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,xe.__webglColorRenderbuffer[be]);let fe=n.get(x[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){let x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function We(w){return Math.min(s.maxSamples,w.samples)}function he(w){let x=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ee(w){let x=a.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function Ae(w,x){let U=w.colorSpace,q=w.format,ie=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||U!==xs&&U!==Ui&&(ft.getTransfer(U)===_t?(q!==Dn||ie!==mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),x}function Pe(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=N,this.setTexture2D=P,this.setTexture2DArray=B,this.setTexture3D=Q,this.setTextureCube=F,this.rebindTextures=ke,this.setupRenderTarget=C,this.updateRenderTargetMipmap=Ie,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=he}function Dg(i,e){function t(n,s=Ui){let r,a=ft.getTransfer(s);if(n===mi)return i.UNSIGNED_BYTE;if(n===ya)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ma)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===oc)return i.BYTE;if(n===ac)return i.SHORT;if(n===lr)return i.UNSIGNED_SHORT;if(n===_a)return i.INT;if(n===Jn)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===cr)return i.HALF_FLOAT;if(n===hc)return i.ALPHA;if(n===uc)return i.RGB;if(n===Dn)return i.RGBA;if(n===tr)return i.DEPTH_COMPONENT;if(n===ur)return i.DEPTH_STENCIL;if(n===ba)return i.RED;if(n===wa)return i.RED_INTEGER;if(n===fc)return i.RG;if(n===Sa)return i.RG_INTEGER;if(n===Ta)return i.RGBA_INTEGER;if(n===eo||n===to||n===no||n===io)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ea||n===Ca||n===Ra||n===Ia)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pa||n===Da||n===La)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pa||n===Da)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===La)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ua||n===Ba||n===Fa||n===Na||n===Oa||n===za||n===ka||n===Ga||n===Va||n===Ha||n===Wa||n===Xa||n===qa||n===Qa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ua)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ba)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fa)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Na)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oa)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===za)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ka)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ga)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Va)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ha)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wa)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xa)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qa)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qa)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ya||n===Ja||n===Za)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ya)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ja)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Za)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ka||n===$a||n===ja||n===el)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ka)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$a)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Lg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ug=`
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

}`,Dc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new qr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Bt({vertexShader:Lg,fragmentShader:Ug,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new Zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lc=class extends Ci{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,d=null,p=null,g=null,v=typeof XRWebGLBinding<"u",m=new Dc,u={},S=t.getContextAttributes(),T=null,_=null,b=[],E=[],R=new nt,L=null,M=new qt;M.viewport=new yt;let A=new qt;A.viewport=new yt;let I=[M,A],N=new ca,O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let re=b[ne];return re===void 0&&(re=new rr,b[ne]=re),re.getTargetRaySpace()},this.getControllerGrip=function(ne){let re=b[ne];return re===void 0&&(re=new rr,b[ne]=re),re.getGripSpace()},this.getHand=function(ne){let re=b[ne];return re===void 0&&(re=new rr,b[ne]=re),re.getHandSpace()};function P(ne){let re=E.indexOf(ne.inputSource);if(re===-1)return;let _e=b[re];_e!==void 0&&(_e.update(ne.inputSource,ne.frame,l||a),_e.dispatchEvent({type:ne.type,data:ne.inputSource}))}function B(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Q);for(let ne=0;ne<b.length;ne++){let re=E[ne];re!==null&&(E[ne]=null,b[ne].disconnect(re))}O=null,V=null,m.reset();for(let ne in u)delete u[ne];e.setRenderTarget(T),p=null,d=null,f=null,s=null,_=null,Ke.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ne){l=ne},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Q),S.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,ze=null,j=null;S.depth&&(j=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=S.stencil?ur:tr,ze=S.stencil?hr:Jn);let Se={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Se),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Jt(d.textureWidth,d.textureHeight,{format:Dn,type:mi,depthTexture:new Ii(d.textureWidth,d.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let _e={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Jt(p.framebufferWidth,p.framebufferHeight,{format:Dn,type:mi,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ke.setContext(s),Ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(ne){for(let re=0;re<ne.removed.length;re++){let _e=ne.removed[re],ze=E.indexOf(_e);ze>=0&&(E[ze]=null,b[ze].disconnect(_e))}for(let re=0;re<ne.added.length;re++){let _e=ne.added[re],ze=E.indexOf(_e);if(ze===-1){for(let Se=0;Se<b.length;Se++)if(Se>=E.length){E.push(_e),ze=Se;break}else if(E[Se]===null){E[Se]=_e,ze=Se;break}if(ze===-1)break}let j=b[ze];j&&j.connect(_e)}}let F=new z,X=new z;function Z(ne,re,_e){F.setFromMatrixPosition(re.matrixWorld),X.setFromMatrixPosition(_e.matrixWorld);let ze=F.distanceTo(X),j=re.projectionMatrix.elements,Se=_e.projectionMatrix.elements,ke=j[14]/(j[10]-1),C=j[14]/(j[10]+1),Ie=(j[9]+1)/j[5],me=(j[9]-1)/j[5],ce=(j[8]-1)/j[0],de=(Se[8]+1)/Se[0],We=ke*ce,he=ke*de,Ee=ze/(-ce+de),Ae=Ee*-ce;if(re.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(Ae),ne.translateZ(Ee),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),j[10]===-1)ne.projectionMatrix.copy(re.projectionMatrix),ne.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let Pe=ke+Ee,w=C+Ee,x=We-Ae,U=he+(ze-Ae),q=Ie*C/w*Pe,ie=me*C/w*Pe;ne.projectionMatrix.makePerspective(x,U,q,ie,Pe,w),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function oe(ne,re){re===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(re.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let re=ne.near,_e=ne.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(_e=m.depthFar)),N.near=A.near=M.near=re,N.far=A.far=M.far=_e,(O!==N.near||V!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),O=N.near,V=N.far),N.layers.mask=ne.layers.mask|6,M.layers.mask=N.layers.mask&3,A.layers.mask=N.layers.mask&5;let ze=ne.parent,j=N.cameras;oe(N,ze);for(let Se=0;Se<j.length;Se++)oe(j[Se],ze);j.length===2?Z(N,M,A):N.projectionMatrix.copy(M.projectionMatrix),se(ne,N,ze)};function se(ne,re,_e){_e===null?ne.matrix.copy(re.matrixWorld):(ne.matrix.copy(_e.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(re.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(re.projectionMatrix),ne.projectionMatrixInverse.copy(re.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=Wo*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(ne){c=ne,d!==null&&(d.fixedFoveation=ne),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ne)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(ne){return u[ne]};let Te=null;function He(ne,re){if(h=re.getViewerPose(l||a),g=re,h!==null){let _e=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let ze=!1;_e.length!==N.cameras.length&&(N.cameras.length=0,ze=!0);for(let C=0;C<_e.length;C++){let Ie=_e[C],me=null;if(p!==null)me=p.getViewport(Ie);else{let de=f.getViewSubImage(d,Ie);me=de.viewport,C===0&&(e.setRenderTargetTextures(_,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(_))}let ce=I[C];ce===void 0&&(ce=new qt,ce.layers.enable(C),ce.viewport=new yt,I[C]=ce),ce.matrix.fromArray(Ie.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(Ie.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(me.x,me.y,me.width,me.height),C===0&&(N.matrix.copy(ce.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ze===!0&&N.cameras.push(ce)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let C=f.getDepthInformation(_e[0]);C&&C.isValid&&C.texture&&m.init(C,s.renderState)}if(j&&j.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let C=0;C<_e.length;C++){let Ie=_e[C].camera;if(Ie){let me=u[Ie];me||(me=new qr,u[Ie]=me);let ce=f.getCameraImage(Ie);me.sourceTexture=ce}}}}for(let _e=0;_e<b.length;_e++){let ze=E[_e],j=b[_e];ze!==null&&j!==void 0&&j.update(ze,re,l||a)}Te&&Te(ne,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}let Ke=new qu;Ke.setAnimationLoop(He),this.setAnimationLoop=function(ne){Te=ne},this.dispose=function(){}}},Es=new Qn,Bg=new St;function Fg(i,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,gc(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,S,T,_){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),f(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),d(m,u),u.isMeshPhysicalMaterial&&p(m,u,_)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),v(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?c(m,u,S,T):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===an&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===an&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let S=e.get(u),T=S.envMap,_=S.envMapRotation;T&&(m.envMap.value=T,Es.copy(_),Es.x*=-1,Es.y*=-1,Es.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),m.envMapRotation.value.setFromMatrix4(Bg.makeRotationFromEuler(Es)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function c(m,u,S,T){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*S,m.scale.value=T*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function f(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function d(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,S){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===an&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function v(m,u){let S=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ng(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,T){let _=T.program;n.uniformBlockBinding(S,_)}function l(S,T){let _=s[S.id];_===void 0&&(g(S),_=h(S),s[S.id]=_,S.addEventListener("dispose",m));let b=T.program;n.updateUBOMapping(S,b);let E=e.render.frame;r[S.id]!==E&&(d(S),r[S.id]=E)}function h(S){let T=f();S.__bindingPointIndex=T;let _=i.createBuffer(),b=S.__size,E=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,b,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,_),_}function f(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let T=s[S.id],_=S.uniforms,b=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let E=0,R=_.length;E<R;E++){let L=Array.isArray(_[E])?_[E]:[_[E]];for(let M=0,A=L.length;M<A;M++){let I=L[M];if(p(I,E,M,b)===!0){let N=I.__offset,O=Array.isArray(I.value)?I.value:[I.value],V=0;for(let P=0;P<O.length;P++){let B=O[P],Q=v(B);typeof B=="number"||typeof B=="boolean"?(I.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,N+V,I.__data)):B.isMatrix3?(I.__data[0]=B.elements[0],I.__data[1]=B.elements[1],I.__data[2]=B.elements[2],I.__data[3]=0,I.__data[4]=B.elements[3],I.__data[5]=B.elements[4],I.__data[6]=B.elements[5],I.__data[7]=0,I.__data[8]=B.elements[6],I.__data[9]=B.elements[7],I.__data[10]=B.elements[8],I.__data[11]=0):(B.toArray(I.__data,V),V+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,T,_,b){let E=S.value,R=T+"_"+_;if(b[R]===void 0)return typeof E=="number"||typeof E=="boolean"?b[R]=E:b[R]=E.clone(),!0;{let L=b[R];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return b[R]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function g(S){let T=S.uniforms,_=0,b=16;for(let R=0,L=T.length;R<L;R++){let M=Array.isArray(T[R])?T[R]:[T[R]];for(let A=0,I=M.length;A<I;A++){let N=M[A],O=Array.isArray(N.value)?N.value:[N.value];for(let V=0,P=O.length;V<P;V++){let B=O[V],Q=v(B),F=_%b,X=F%Q.boundary,Z=F+X;_+=X,Z!==0&&b-Z<Q.storage&&(_+=b-Z),N.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=Q.storage}}}let E=_%b;return E>0&&(_+=b-E),S.__size=_,S.__cache={},this}function v(S){let T={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(T.boundary=4,T.storage=4):S.isVector2?(T.boundary=8,T.storage=8):S.isVector3||S.isColor?(T.boundary=16,T.storage=12):S.isVector4?(T.boundary=16,T.storage=16):S.isMatrix3?(T.boundary=48,T.storage=48):S.isMatrix4?(T.boundary=64,T.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),T}function m(S){let T=S.target;T.removeEventListener("dispose",m);let _=a.indexOf(T.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function u(){for(let S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:c,update:l,dispose:u}}var rl=class{constructor(e={}){let{canvas:t=xu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,u=null,S=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,b=!1;this._outputColorSpace=On;let E=0,R=0,L=null,M=-1,A=null,I=new yt,N=new yt,O=null,V=new dt(0),P=0,B=t.width,Q=t.height,F=1,X=null,Z=null,oe=new yt(0,0,B,Q),se=new yt(0,0,B,Q),Te=!1,He=new Wr,Ke=!1,ne=!1,re=new St,_e=new z,ze=new yt,j={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function ke(){return L===null?F:1}let C=n;function Ie(y,k){return t.getContext(y,k)}try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",pe,!1),C===null){let k="webgl2";if(C=Ie(k,y),C===null)throw Ie(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let me,ce,de,We,he,Ee,Ae,Pe,w,x,U,q,ie,Y,xe,te,K,be,fe,ye,Oe,Le,Me,qe;function D(){me=new t0(C),me.init(),Le=new Dg(C,me),ce=new Ym(C,me,e,Le),de=new Ig(C,me),ce.reversedDepthBuffer&&d&&de.buffers.depth.setReversed(!0),We=new s0(C),he=new vg,Ee=new Pg(C,me,de,he,ce,Le,We),Ae=new Zm(_),Pe=new e0(_),w=new hd(C),Me=new qm(C,w),x=new n0(C,w,We,Me),U=new o0(C,x,w,We),fe=new r0(C,ce,Ee),te=new Jm(he),q=new gg(_,Ae,Pe,me,ce,Me,te),ie=new Fg(_,he),Y=new Ag,xe=new Sg(me),be=new Xm(_,Ae,Pe,de,U,p,c),K=new Cg(_,U,ce),qe=new Ng(C,We,ce,de),ye=new Qm(C,me,We),Oe=new i0(C,me,We),We.programs=q.programs,_.capabilities=ce,_.extensions=me,_.properties=he,_.renderLists=Y,_.shadowMap=K,_.state=de,_.info=We}D();let le=new Lc(_,C);this.xr=le,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let y=me.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=me.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(y){y!==void 0&&(F=y,this.setSize(B,Q,!1))},this.getSize=function(y){return y.set(B,Q)},this.setSize=function(y,k,$=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=y,Q=k,t.width=Math.floor(y*F),t.height=Math.floor(k*F),$===!0&&(t.style.width=y+"px",t.style.height=k+"px"),this.setViewport(0,0,y,k)},this.getDrawingBufferSize=function(y){return y.set(B*F,Q*F).floor()},this.setDrawingBufferSize=function(y,k,$){B=y,Q=k,F=$,t.width=Math.floor(y*$),t.height=Math.floor(k*$),this.setViewport(0,0,y,k)},this.getCurrentViewport=function(y){return y.copy(I)},this.getViewport=function(y){return y.copy(oe)},this.setViewport=function(y,k,$,ee){y.isVector4?oe.set(y.x,y.y,y.z,y.w):oe.set(y,k,$,ee),de.viewport(I.copy(oe).multiplyScalar(F).round())},this.getScissor=function(y){return y.copy(se)},this.setScissor=function(y,k,$,ee){y.isVector4?se.set(y.x,y.y,y.z,y.w):se.set(y,k,$,ee),de.scissor(N.copy(se).multiplyScalar(F).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(y){de.setScissorTest(Te=y)},this.setOpaqueSort=function(y){X=y},this.setTransparentSort=function(y){Z=y},this.getClearColor=function(y){return y.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(y=!0,k=!0,$=!0){let ee=0;if(y){let G=!1;if(L!==null){let ge=L.texture.format;G=ge===Ta||ge===Sa||ge===wa}if(G){let ge=L.texture.type,Re=ge===mi||ge===Jn||ge===lr||ge===hr||ge===ya||ge===Ma,Fe=be.getClearColor(),De=be.getClearAlpha(),Ye=Fe.r,Ge=Fe.g,Ve=Fe.b;Re?(g[0]=Ye,g[1]=Ge,g[2]=Ve,g[3]=De,C.clearBufferuiv(C.COLOR,0,g)):(v[0]=Ye,v[1]=Ge,v[2]=Ve,v[3]=De,C.clearBufferiv(C.COLOR,0,v))}else ee|=C.COLOR_BUFFER_BIT}k&&(ee|=C.DEPTH_BUFFER_BIT),$&&(ee|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),be.dispose(),Y.dispose(),xe.dispose(),he.dispose(),Ae.dispose(),Pe.dispose(),U.dispose(),Me.dispose(),qe.dispose(),q.dispose(),le.dispose(),le.removeEventListener("sessionstart",Mn),le.removeEventListener("sessionend",vi),Ct.stop()};function ve(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let y=We.autoReset,k=K.enabled,$=K.autoUpdate,ee=K.needsUpdate,G=K.type;D(),We.autoReset=y,K.enabled=k,K.autoUpdate=$,K.needsUpdate=ee,K.type=G}function pe(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ae(y){let k=y.target;k.removeEventListener("dispose",ae),Be(k)}function Be(y){$e(y),he.remove(y)}function $e(y){let k=he.get(y).programs;k!==void 0&&(k.forEach(function($){q.releaseProgram($)}),y.isShaderMaterial&&q.releaseShaderCache(y))}this.renderBufferDirect=function(y,k,$,ee,G,ge){k===null&&(k=j);let Re=G.isMesh&&G.matrixWorld.determinant()<0,Fe=$n(y,k,$,ee,G);de.setMaterial(ee,Re);let De=$.index,Ye=1;if(ee.wireframe===!0){if(De=x.getWireframeAttribute($),De===void 0)return;Ye=2}let Ge=$.drawRange,Ve=$.attributes.position,je=Ge.start*Ye,mt=(Ge.start+Ge.count)*Ye;ge!==null&&(je=Math.max(je,ge.start*Ye),mt=Math.min(mt,(ge.start+ge.count)*Ye)),De!==null?(je=Math.max(je,0),mt=Math.min(mt,De.count)):Ve!=null&&(je=Math.max(je,0),mt=Math.min(mt,Ve.count));let Rt=mt-je;if(Rt<0||Rt===1/0)return;Me.setup(G,ee,Fe,$,De);let bt,gt=ye;if(De!==null&&(bt=w.get(De),gt=Oe,gt.setIndex(bt)),G.isMesh)ee.wireframe===!0?(de.setLineWidth(ee.wireframeLinewidth*ke()),gt.setMode(C.LINES)):gt.setMode(C.TRIANGLES);else if(G.isLine){let Qe=ee.linewidth;Qe===void 0&&(Qe=1),de.setLineWidth(Qe*ke()),G.isLineSegments?gt.setMode(C.LINES):G.isLineLoop?gt.setMode(C.LINE_LOOP):gt.setMode(C.LINE_STRIP)}else G.isPoints?gt.setMode(C.POINTS):G.isSprite&&gt.setMode(C.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)ir("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(me.get("WEBGL_multi_draw"))gt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Qe=G._multiDrawStarts,It=G._multiDrawCounts,st=G._multiDrawCount,cn=De?w.get(De).bytesPerElement:1,zi=he.get(ee).currentProgram.getUniforms();for(let bn=0;bn<st;bn++)zi.setValue(C,"_gl_DrawID",bn),gt.render(Qe[bn]/cn,It[bn])}else if(G.isInstancedMesh)gt.renderInstances(je,Rt,G.count);else if($.isInstancedBufferGeometry){let Qe=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,It=Math.min($.instanceCount,Qe);gt.renderInstances(je,Rt,It)}else gt.render(je,Rt)};function xt(y,k,$){y.transparent===!0&&y.side===Lt&&y.forceSinglePass===!1?(y.side=an,y.needsUpdate=!0,Kn(y,k,$),y.side=zn,y.needsUpdate=!0,Kn(y,k,$),y.side=Lt):Kn(y,k,$)}this.compile=function(y,k,$=null){$===null&&($=y),u=xe.get($),u.init(k),T.push(u),$.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(u.pushLight(G),G.castShadow&&u.pushShadow(G))}),y!==$&&y.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(u.pushLight(G),G.castShadow&&u.pushShadow(G))}),u.setupLights();let ee=new Set;return y.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ge=G.material;if(ge)if(Array.isArray(ge))for(let Re=0;Re<ge.length;Re++){let Fe=ge[Re];xt(Fe,$,G),ee.add(Fe)}else xt(ge,$,G),ee.add(ge)}),u=T.pop(),ee},this.compileAsync=function(y,k,$=null){let ee=this.compile(y,k,$);return new Promise(G=>{function ge(){if(ee.forEach(function(Re){he.get(Re).currentProgram.isReady()&&ee.delete(Re)}),ee.size===0){G(y);return}setTimeout(ge,10)}me.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let lt=null;function ln(y){lt&&lt(y)}function Mn(){Ct.stop()}function vi(){Ct.start()}let Ct=new qu;Ct.setAnimationLoop(ln),typeof self<"u"&&Ct.setContext(self),this.setAnimationLoop=function(y){lt=y,le.setAnimationLoop(y),y===null?Ct.stop():Ct.start()},le.addEventListener("sessionstart",Mn),le.addEventListener("sessionend",vi),this.render=function(y,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(k),k=le.getCamera()),y.isScene===!0&&y.onBeforeRender(_,y,k,L),u=xe.get(y,T.length),u.init(k),T.push(u),re.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),He.setFromProjectionMatrix(re,ri,k.reversedDepth),ne=this.localClippingEnabled,Ke=te.init(this.clippingPlanes,ne),m=Y.get(y,S.length),m.init(),S.push(m),le.enabled===!0&&le.isPresenting===!0){let ge=_.xr.getDepthSensingMesh();ge!==null&&Gn(ge,k,-1/0,_.sortObjects)}Gn(y,k,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(X,Z),Se=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Se&&be.addToRenderList(m,y),this.info.render.frame++,Ke===!0&&te.beginShadows();let $=u.state.shadowsArray;K.render($,y,k),Ke===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=m.opaque,G=m.transmissive;if(u.setupLights(),k.isArrayCamera){let ge=k.cameras;if(G.length>0)for(let Re=0,Fe=ge.length;Re<Fe;Re++){let De=ge[Re];Fi(ee,G,y,De)}Se&&be.render(y);for(let Re=0,Fe=ge.length;Re<Fe;Re++){let De=ge[Re];Bi(m,y,De,De.viewport)}}else G.length>0&&Fi(ee,G,y,k),Se&&be.render(y),Bi(m,y,k);L!==null&&R===0&&(Ee.updateMultisampleRenderTarget(L),Ee.updateRenderTargetMipmap(L)),y.isScene===!0&&y.onAfterRender(_,y,k),Me.resetDefaultState(),M=-1,A=null,T.pop(),T.length>0?(u=T[T.length-1],Ke===!0&&te.setGlobalState(_.clippingPlanes,u.state.camera)):u=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Gn(y,k,$,ee){if(y.visible===!1)return;if(y.layers.test(k.layers)){if(y.isGroup)$=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(k);else if(y.isLight)u.pushLight(y),y.castShadow&&u.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||He.intersectsSprite(y)){ee&&ze.setFromMatrixPosition(y.matrixWorld).applyMatrix4(re);let Re=U.update(y),Fe=y.material;Fe.visible&&m.push(y,Re,Fe,$,ze.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||He.intersectsObject(y))){let Re=U.update(y),Fe=y.material;if(ee&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),ze.copy(y.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),ze.copy(Re.boundingSphere.center)),ze.applyMatrix4(y.matrixWorld).applyMatrix4(re)),Array.isArray(Fe)){let De=Re.groups;for(let Ye=0,Ge=De.length;Ye<Ge;Ye++){let Ve=De[Ye],je=Fe[Ve.materialIndex];je&&je.visible&&m.push(y,Re,je,$,ze.z,Ve)}}else Fe.visible&&m.push(y,Re,Fe,$,ze.z,null)}}let ge=y.children;for(let Re=0,Fe=ge.length;Re<Fe;Re++)Gn(ge[Re],k,$,ee)}function Bi(y,k,$,ee){let G=y.opaque,ge=y.transmissive,Re=y.transparent;u.setupLightsView($),Ke===!0&&te.setGlobalState(_.clippingPlanes,$),ee&&de.viewport(I.copy(ee)),G.length>0&&Ni(G,k,$),ge.length>0&&Ni(ge,k,$),Re.length>0&&Ni(Re,k,$),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Fi(y,k,$,ee){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[ee.id]===void 0&&(u.state.transmissionRenderTarget[ee.id]=new Jt(1,1,{generateMipmaps:!0,type:me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float")?cr:mi,minFilter:Pn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));let ge=u.state.transmissionRenderTarget[ee.id],Re=ee.viewport||I;ge.setSize(Re.z*_.transmissionResolutionScale,Re.w*_.transmissionResolutionScale);let Fe=_.getRenderTarget(),De=_.getActiveCubeFace(),Ye=_.getActiveMipmapLevel();_.setRenderTarget(ge),_.getClearColor(V),P=_.getClearAlpha(),P<1&&_.setClearColor(16777215,.5),_.clear(),Se&&be.render($);let Ge=_.toneMapping;_.toneMapping=Li;let Ve=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),u.setupLightsView(ee),Ke===!0&&te.setGlobalState(_.clippingPlanes,ee),Ni(y,$,ee),Ee.updateMultisampleRenderTarget(ge),Ee.updateRenderTargetMipmap(ge),me.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let mt=0,Rt=k.length;mt<Rt;mt++){let bt=k[mt],gt=bt.object,Qe=bt.geometry,It=bt.material,st=bt.group;if(It.side===Lt&&gt.layers.test(ee.layers)){let cn=It.side;It.side=an,It.needsUpdate=!0,xi(gt,$,ee,Qe,It,st),It.side=cn,It.needsUpdate=!0,je=!0}}je===!0&&(Ee.updateMultisampleRenderTarget(ge),Ee.updateRenderTargetMipmap(ge))}_.setRenderTarget(Fe,De,Ye),_.setClearColor(V,P),Ve!==void 0&&(ee.viewport=Ve),_.toneMapping=Ge}function Ni(y,k,$){let ee=k.isScene===!0?k.overrideMaterial:null;for(let G=0,ge=y.length;G<ge;G++){let Re=y[G],Fe=Re.object,De=Re.geometry,Ye=Re.group,Ge=Re.material;Ge.allowOverride===!0&&ee!==null&&(Ge=ee),Fe.layers.test($.layers)&&xi(Fe,k,$,De,Ge,Ye)}}function xi(y,k,$,ee,G,ge){y.onBeforeRender(_,k,$,ee,G,ge),y.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),G.onBeforeRender(_,k,$,ee,y,ge),G.transparent===!0&&G.side===Lt&&G.forceSinglePass===!1?(G.side=an,G.needsUpdate=!0,_.renderBufferDirect($,k,ee,G,y,ge),G.side=zn,G.needsUpdate=!0,_.renderBufferDirect($,k,ee,G,y,ge),G.side=Lt):_.renderBufferDirect($,k,ee,G,y,ge),y.onAfterRender(_,k,$,ee,G,ge)}function Kn(y,k,$){k.isScene!==!0&&(k=j);let ee=he.get(y),G=u.state.lights,ge=u.state.shadowsArray,Re=G.state.version,Fe=q.getParameters(y,G.state,ge,k,$),De=q.getProgramCacheKey(Fe),Ye=ee.programs;ee.environment=y.isMeshStandardMaterial?k.environment:null,ee.fog=k.fog,ee.envMap=(y.isMeshStandardMaterial?Pe:Ae).get(y.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&y.envMap===null?k.environmentRotation:y.envMapRotation,Ye===void 0&&(y.addEventListener("dispose",ae),Ye=new Map,ee.programs=Ye);let Ge=Ye.get(De);if(Ge!==void 0){if(ee.currentProgram===Ge&&ee.lightsStateVersion===Re)return Oi(y,Fe),Ge}else Fe.uniforms=q.getUniforms(y),y.onBeforeCompile(Fe,_),Ge=q.acquireProgram(Fe,De),Ye.set(De,Ge),ee.uniforms=Fe.uniforms;let Ve=ee.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ve.clippingPlanes=te.uniform),Oi(y,Fe),ee.needsLights=Is(y),ee.lightsStateVersion=Re,ee.needsLights&&(Ve.ambientLightColor.value=G.state.ambient,Ve.lightProbe.value=G.state.probe,Ve.directionalLights.value=G.state.directional,Ve.directionalLightShadows.value=G.state.directionalShadow,Ve.spotLights.value=G.state.spot,Ve.spotLightShadows.value=G.state.spotShadow,Ve.rectAreaLights.value=G.state.rectArea,Ve.ltc_1.value=G.state.rectAreaLTC1,Ve.ltc_2.value=G.state.rectAreaLTC2,Ve.pointLights.value=G.state.point,Ve.pointLightShadows.value=G.state.pointShadow,Ve.hemisphereLights.value=G.state.hemi,Ve.directionalShadowMap.value=G.state.directionalShadowMap,Ve.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ve.spotShadowMap.value=G.state.spotShadowMap,Ve.spotLightMatrix.value=G.state.spotLightMatrix,Ve.spotLightMap.value=G.state.spotLightMap,Ve.pointShadowMap.value=G.state.pointShadowMap,Ve.pointShadowMatrix.value=G.state.pointShadowMatrix),ee.currentProgram=Ge,ee.uniformsList=null,Ge}function Ar(y){if(y.uniformsList===null){let k=y.currentProgram.getUniforms();y.uniformsList=pr.seqWithValue(k.seq,y.uniforms)}return y.uniformsList}function Oi(y,k){let $=he.get(y);$.outputColorSpace=k.outputColorSpace,$.batching=k.batching,$.batchingColor=k.batchingColor,$.instancing=k.instancing,$.instancingColor=k.instancingColor,$.instancingMorph=k.instancingMorph,$.skinning=k.skinning,$.morphTargets=k.morphTargets,$.morphNormals=k.morphNormals,$.morphColors=k.morphColors,$.morphTargetsCount=k.morphTargetsCount,$.numClippingPlanes=k.numClippingPlanes,$.numIntersection=k.numClipIntersection,$.vertexAlphas=k.vertexAlphas,$.vertexTangents=k.vertexTangents,$.toneMapping=k.toneMapping}function $n(y,k,$,ee,G){k.isScene!==!0&&(k=j),Ee.resetTextureUnits();let ge=k.fog,Re=ee.isMeshStandardMaterial?k.environment:null,Fe=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:xs,De=(ee.isMeshStandardMaterial?Pe:Ae).get(ee.envMap||Re),Ye=ee.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ge=!!$.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ve=!!$.morphAttributes.position,je=!!$.morphAttributes.normal,mt=!!$.morphAttributes.color,Rt=Li;ee.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Rt=_.toneMapping);let bt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,gt=bt!==void 0?bt.length:0,Qe=he.get(ee),It=u.state.lights;if(Ke===!0&&(ne===!0||y!==A)){let en=y===A&&ee.id===M;te.setState(ee,y,en)}let st=!1;ee.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==It.state.version||Qe.outputColorSpace!==Fe||G.isBatchedMesh&&Qe.batching===!1||!G.isBatchedMesh&&Qe.batching===!0||G.isBatchedMesh&&Qe.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Qe.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Qe.instancing===!1||!G.isInstancedMesh&&Qe.instancing===!0||G.isSkinnedMesh&&Qe.skinning===!1||!G.isSkinnedMesh&&Qe.skinning===!0||G.isInstancedMesh&&Qe.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Qe.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Qe.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Qe.instancingMorph===!1&&G.morphTexture!==null||Qe.envMap!==De||ee.fog===!0&&Qe.fog!==ge||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==te.numPlanes||Qe.numIntersection!==te.numIntersection)||Qe.vertexAlphas!==Ye||Qe.vertexTangents!==Ge||Qe.morphTargets!==Ve||Qe.morphNormals!==je||Qe.morphColors!==mt||Qe.toneMapping!==Rt||Qe.morphTargetsCount!==gt)&&(st=!0):(st=!0,Qe.__version=ee.version);let cn=Qe.currentProgram;st===!0&&(cn=Kn(ee,k,G));let zi=!1,bn=!1,ki=!1,wt=cn.getUniforms(),$t=Qe.uniforms;if(de.useProgram(cn.program)&&(zi=!0,bn=!0,ki=!0),ee.id!==M&&(M=ee.id,bn=!0),zi||A!==y){de.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),wt.setValue(C,"projectionMatrix",y.projectionMatrix),wt.setValue(C,"viewMatrix",y.matrixWorldInverse);let Ht=wt.map.cameraPosition;Ht!==void 0&&Ht.setValue(C,_e.setFromMatrixPosition(y.matrixWorld)),ce.logarithmicDepthBuffer&&wt.setValue(C,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&wt.setValue(C,"isOrthographic",y.isOrthographicCamera===!0),A!==y&&(A=y,bn=!0,ki=!0)}if(G.isSkinnedMesh){wt.setOptional(C,G,"bindMatrix"),wt.setOptional(C,G,"bindMatrixInverse");let en=G.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),wt.setValue(C,"boneTexture",en.boneTexture,Ee))}G.isBatchedMesh&&(wt.setOptional(C,G,"batchingTexture"),wt.setValue(C,"batchingTexture",G._matricesTexture,Ee),wt.setOptional(C,G,"batchingIdTexture"),wt.setValue(C,"batchingIdTexture",G._indirectTexture,Ee),wt.setOptional(C,G,"batchingColorTexture"),G._colorsTexture!==null&&wt.setValue(C,"batchingColorTexture",G._colorsTexture,Ee));let jt=$.morphAttributes;if((jt.position!==void 0||jt.normal!==void 0||jt.color!==void 0)&&fe.update(G,$,cn),(bn||Qe.receiveShadow!==G.receiveShadow)&&(Qe.receiveShadow=G.receiveShadow,wt.setValue(C,"receiveShadow",G.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&($t.envMap.value=De,$t.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&k.environment!==null&&($t.envMapIntensity.value=k.environmentIntensity),bn&&(wt.setValue(C,"toneMappingExposure",_.toneMappingExposure),Qe.needsLights&&_r($t,ki),ge&&ee.fog===!0&&ie.refreshFogUniforms($t,ge),ie.refreshMaterialUniforms($t,ee,F,Q,u.state.transmissionRenderTarget[y.id]),pr.upload(C,Ar(Qe),$t,Ee)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(pr.upload(C,Ar(Qe),$t,Ee),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&wt.setValue(C,"center",G.center),wt.setValue(C,"modelViewMatrix",G.modelViewMatrix),wt.setValue(C,"normalMatrix",G.normalMatrix),wt.setValue(C,"modelMatrix",G.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let en=ee.uniformsGroups;for(let Ht=0,Ds=en.length;Ht<Ds;Ht++){let hn=en[Ht];qe.update(hn,cn),qe.bind(hn,cn)}}return cn}function _r(y,k){y.ambientLightColor.needsUpdate=k,y.lightProbe.needsUpdate=k,y.directionalLights.needsUpdate=k,y.directionalLightShadows.needsUpdate=k,y.pointLights.needsUpdate=k,y.pointLightShadows.needsUpdate=k,y.spotLights.needsUpdate=k,y.spotLightShadows.needsUpdate=k,y.rectAreaLights.needsUpdate=k,y.hemisphereLights.needsUpdate=k}function Is(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(y,k,$){let ee=he.get(y);ee.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),he.get(y.texture).__webglTexture=k,he.get(y.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:$,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,k){let $=he.get(y);$.__webglFramebuffer=k,$.__useDefaultFramebuffer=k===void 0};let Vn=C.createFramebuffer();this.setRenderTarget=function(y,k=0,$=0){L=y,E=k,R=$;let ee=!0,G=null,ge=!1,Re=!1;if(y){let De=he.get(y);if(De.__useDefaultFramebuffer!==void 0)de.bindFramebuffer(C.FRAMEBUFFER,null),ee=!1;else if(De.__webglFramebuffer===void 0)Ee.setupRenderTarget(y);else if(De.__hasExternalTextures)Ee.rebindTextures(y,he.get(y.texture).__webglTexture,he.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ve=y.depthTexture;if(De.__boundDepthTexture!==Ve){if(Ve!==null&&he.has(Ve)&&(y.width!==Ve.image.width||y.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ee.setupDepthRenderbuffer(y)}}let Ye=y.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Re=!0);let Ge=he.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ge[k])?G=Ge[k][$]:G=Ge[k],ge=!0):y.samples>0&&Ee.useMultisampledRTT(y)===!1?G=he.get(y).__webglMultisampledFramebuffer:Array.isArray(Ge)?G=Ge[$]:G=Ge,I.copy(y.viewport),N.copy(y.scissor),O=y.scissorTest}else I.copy(oe).multiplyScalar(F).floor(),N.copy(se).multiplyScalar(F).floor(),O=Te;if($!==0&&(G=Vn),de.bindFramebuffer(C.FRAMEBUFFER,G)&&ee&&de.drawBuffers(y,G),de.viewport(I),de.scissor(N),de.setScissorTest(O),ge){let De=he.get(y.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+k,De.__webglTexture,$)}else if(Re){let De=k;for(let Ye=0;Ye<y.textures.length;Ye++){let Ge=he.get(y.textures[Ye]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Ye,Ge.__webglTexture,$,De)}}else if(y!==null&&$!==0){let De=he.get(y.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,De.__webglTexture,$)}M=-1},this.readRenderTargetPixels=function(y,k,$,ee,G,ge,Re,Fe=0){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=he.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Re!==void 0&&(De=De[Re]),De){de.bindFramebuffer(C.FRAMEBUFFER,De);try{let Ye=y.textures[Fe],Ge=Ye.format,Ve=Ye.type;if(!ce.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ce.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=y.width-ee&&$>=0&&$<=y.height-G&&(y.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Fe),C.readPixels(k,$,ee,G,Le.convert(Ge),Le.convert(Ve),ge))}finally{let Ye=L!==null?he.get(L).__webglFramebuffer:null;de.bindFramebuffer(C.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(y,k,$,ee,G,ge,Re,Fe=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=he.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Re!==void 0&&(De=De[Re]),De)if(k>=0&&k<=y.width-ee&&$>=0&&$<=y.height-G){de.bindFramebuffer(C.FRAMEBUFFER,De);let Ye=y.textures[Fe],Ge=Ye.format,Ve=Ye.type;if(!ce.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ce.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,je),C.bufferData(C.PIXEL_PACK_BUFFER,ge.byteLength,C.STREAM_READ),y.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Fe),C.readPixels(k,$,ee,G,Le.convert(Ge),Le.convert(Ve),0);let mt=L!==null?he.get(L).__webglFramebuffer:null;de.bindFramebuffer(C.FRAMEBUFFER,mt);let Rt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Au(C,Rt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,je),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ge),C.deleteBuffer(je),C.deleteSync(Rt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,k=null,$=0){let ee=Math.pow(2,-$),G=Math.floor(y.image.width*ee),ge=Math.floor(y.image.height*ee),Re=k!==null?k.x:0,Fe=k!==null?k.y:0;Ee.setTexture2D(y,0),C.copyTexSubImage2D(C.TEXTURE_2D,$,0,0,Re,Fe,G,ge),de.unbindTexture()};let jn=C.createFramebuffer(),Ps=C.createFramebuffer();this.copyTextureToTexture=function(y,k,$=null,ee=null,G=0,ge=null){ge===null&&(G!==0?(ir("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ge=G,G=0):ge=0);let Re,Fe,De,Ye,Ge,Ve,je,mt,Rt,bt=y.isCompressedTexture?y.mipmaps[ge]:y.image;if($!==null)Re=$.max.x-$.min.x,Fe=$.max.y-$.min.y,De=$.isBox3?$.max.z-$.min.z:1,Ye=$.min.x,Ge=$.min.y,Ve=$.isBox3?$.min.z:0;else{let jt=Math.pow(2,-G);Re=Math.floor(bt.width*jt),Fe=Math.floor(bt.height*jt),y.isDataArrayTexture?De=bt.depth:y.isData3DTexture?De=Math.floor(bt.depth*jt):De=1,Ye=0,Ge=0,Ve=0}ee!==null?(je=ee.x,mt=ee.y,Rt=ee.z):(je=0,mt=0,Rt=0);let gt=Le.convert(k.format),Qe=Le.convert(k.type),It;k.isData3DTexture?(Ee.setTexture3D(k,0),It=C.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ee.setTexture2DArray(k,0),It=C.TEXTURE_2D_ARRAY):(Ee.setTexture2D(k,0),It=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,k.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,k.unpackAlignment);let st=C.getParameter(C.UNPACK_ROW_LENGTH),cn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),zi=C.getParameter(C.UNPACK_SKIP_PIXELS),bn=C.getParameter(C.UNPACK_SKIP_ROWS),ki=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,bt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,bt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ye),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ge),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ve);let wt=y.isDataArrayTexture||y.isData3DTexture,$t=k.isDataArrayTexture||k.isData3DTexture;if(y.isDepthTexture){let jt=he.get(y),en=he.get(k),Ht=he.get(jt.__renderTarget),Ds=he.get(en.__renderTarget);de.bindFramebuffer(C.READ_FRAMEBUFFER,Ht.__webglFramebuffer),de.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ds.__webglFramebuffer);for(let hn=0;hn<De;hn++)wt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,he.get(y).__webglTexture,G,Ve+hn),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,he.get(k).__webglTexture,ge,Rt+hn)),C.blitFramebuffer(Ye,Ge,Re,Fe,je,mt,Re,Fe,C.DEPTH_BUFFER_BIT,C.NEAREST);de.bindFramebuffer(C.READ_FRAMEBUFFER,null),de.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(G!==0||y.isRenderTargetTexture||he.has(y)){let jt=he.get(y),en=he.get(k);de.bindFramebuffer(C.READ_FRAMEBUFFER,jn),de.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ps);for(let Ht=0;Ht<De;Ht++)wt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,jt.__webglTexture,G,Ve+Ht):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,jt.__webglTexture,G),$t?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,en.__webglTexture,ge,Rt+Ht):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,en.__webglTexture,ge),G!==0?C.blitFramebuffer(Ye,Ge,Re,Fe,je,mt,Re,Fe,C.COLOR_BUFFER_BIT,C.NEAREST):$t?C.copyTexSubImage3D(It,ge,je,mt,Rt+Ht,Ye,Ge,Re,Fe):C.copyTexSubImage2D(It,ge,je,mt,Ye,Ge,Re,Fe);de.bindFramebuffer(C.READ_FRAMEBUFFER,null),de.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else $t?y.isDataTexture||y.isData3DTexture?C.texSubImage3D(It,ge,je,mt,Rt,Re,Fe,De,gt,Qe,bt.data):k.isCompressedArrayTexture?C.compressedTexSubImage3D(It,ge,je,mt,Rt,Re,Fe,De,gt,bt.data):C.texSubImage3D(It,ge,je,mt,Rt,Re,Fe,De,gt,Qe,bt):y.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ge,je,mt,Re,Fe,gt,Qe,bt.data):y.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ge,je,mt,bt.width,bt.height,gt,bt.data):C.texSubImage2D(C.TEXTURE_2D,ge,je,mt,Re,Fe,gt,Qe,bt);C.pixelStorei(C.UNPACK_ROW_LENGTH,st),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,cn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,zi),C.pixelStorei(C.UNPACK_SKIP_ROWS,bn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ki),ge===0&&k.generateMipmaps&&C.generateMipmap(It),de.unbindTexture()},this.initRenderTarget=function(y){he.get(y).__webglFramebuffer===void 0&&Ee.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ee.setTextureCube(y,0):y.isData3DTexture?Ee.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ee.setTexture2DArray(y,0):Ee.setTexture2D(y,0),de.unbindTexture()},this.resetState=function(){E=0,R=0,L=null,de.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var Bc=(i,e,t)=>i+(e-i)*t,Ku=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};function $u(){let i=709;function e(){return i=i*16807%2147483647,i/2147483647}let t=new Uint8Array(256*256*4),n=(c,l)=>{let h=Float32Array.from({length:c*l},e);return(f,d)=>{let p=f*c,g=d*l,v=Math.floor(p),m=Math.floor(g),u=Ku(0,1,p-v),S=m*c,T=(m+1)%l*c,_=(v+1)%c;return Bc(Bc(h[S+v],h[S+_],u),Bc(h[T+v],h[T+_],u),Ku(0,1,g-m))}},s=[5,12,26,63,127].map(c=>n(c,c)),r=[7,14,29,67,133,251].map(c=>n(c,1)),a=[.525,.26,.135,.057,.023];for(let c=0;c<256;c++){let l=c/256,h=r.reduce((f,d,p)=>f+(1-Math.abs(d(l,0)*2-1))*[.46,.23,.15,.085,.05,.025][p],0);for(let f=0;f<256;f++){let d=4*(f*256+c);t[d]=Math.floor(e()*256);let p=0;for(let g=0;g<s.length;g++)p+=s[g](l,f/256)*a[g];t[d+1]=255*p,t[d+2]=255*h,t[d+3]=255}}let o=new or(t,256,256,Dn);return o.wrapS=o.wrapT=$i,o.magFilter=Yt,o.minFilter=Pn,o.generateMipmaps=!0,o.needsUpdate=!0,{grain:o,rand:e}}var ju=`
vec3 gatherLens(sampler2D source, vec2 uv, float radius, float h){
 #ifdef COARSE
 const int taps=6;
 #else
 const int taps=12;
 #endif
 float lod=max(0.,log2(max(1.,h*radius*1.25/sqrt(float(taps)))));
 vec2 axis=vec2(.935/aspect,1.)*radius;
 vec2 p=vec2(.924,.383);
 const mat2 turn=mat2(-.737369,.67549,-.67549,-.737369);
 vec4 energy=vec4(0.);
 for(int i=0;i<taps;i++){
   vec2 offset=axis*p*sqrt((float(i)+.5)/float(taps));
   vec3 rgb=textureLod(source,uv+offset,lod).rgb;
   // The plate is display-referred. Average in approximate linear light
   // and let bright practicals carry a little extra energy into the disc.
   float weight=1.+1.35*smoothstep(.64,.99,max(rgb.g,rgb.r));
   energy+=weight*vec4(rgb*rgb,1.);
   p=turn*p;
 }
 return sqrt(energy.rgb/energy.a);
}`,ef=ju+`
uniform sampler2D sceneDepth,noiseTex;
uniform vec4 optical;
uniform float filmHeight,gate;
float distancePower(vec2 s){
 return mix(optical.z,optical.w,texture2D(sceneDepth,s).r);
}
// Anchor vapour to the ground, with two independent scales of turbulence.
// The integration stops at the actual street, arch, mountains or lake.
float vapour(vec3 p){
 vec2 coord=p.xz*vec2(.016,.009)+p.y*vec2(.012,.035);
 float n=texture2D(noiseTex,coord+travel*vec2(.036,.004)).g;
 #ifndef COARSE
 n+=.42*(texture2D(noiseTex,coord*3.18+travel*vec2(.018,.05)).g-.5);
 #endif
 float ground=mix(1.3,.57,dawn)+1.43*(n-.5);
 float height=max(0.,p.y-ground);
 return exp(-height*mix(.72,.93,dawn))*smoothstep(.06,.81,n);
}
vec3 expose(vec2 uv){
 vec2 film=(uv-center)*vec2(aspect,1.);
 vec3 ray=vec3(film*gate,-1.)*mat3(viewMatrix);
 float dioptre=distancePower(uv);
 float range=1./dioptre;
 float coc=min(.0095,abs(dioptre-optical.x)*optical.y);
 // A small diffusion floor also filters hard subpixel metal highlights.
 float streetDetail=smoothstep(.266,.321,travel)*(1.-smoothstep(.395,.45,travel));
 coc=sqrt(coc*coc+mix(.00000071,.000000285,streetDetail));
 // Keep the entrance to the avenue readable at the wide focus mark.
 vec3 w=gatherLens(plate,uv,coc,filmHeight);
 vec3 dir=normalize(ray);
 float path=min(47.,range*length(ray));
 float fog=vapour(cameraPosition+dir*(path*.33))*.44+
           vapour(cameraPosition+dir*(path*.81))*.56;
 float scatter=1.-exp(-fog*path*mix(.028,.045,dawn));
 float alignLight=max(.0,dot(dir,sunDir));
 float facing=pow(alignLight,26.);
 vec3 air=mix(vec3(.406,.422,.49),vec3(.758,.804,.864),dawn);
 air+=mix(vec3(.205,.091,.029),vec3(.29,.084,-.044),dawn)*facing;
 w=mix(w,air,scatter);
 // Broad off-axis diffusion from the sun. Sample its projected position
 // so the flare dies behind the bridge and the ridgeline.
 vec2 delta=(uv-star)*vec2(aspect,1.);
 float l=length(delta);
 float hot=dot(w,vec3(.23,.61,.16));
 vec3 emitter=textureLod(plate,star,3.8).rgb;
 float key=smoothstep(.49,.944,dot(emitter,vec3(.28,.61,.11)));
 float flare=sun*key;
 // The shadows of the ridge radiate from the sun and dissipate in the
 // low cloud. Use a soft light source so a single twig cannot flash.
 float extent=max(.032,-delta.y);
 float slope=(delta.x+.42*delta.y)/(.106+extent);
 float band=texture2D(noiseTex,vec2(slope*.32,.51)).g;
 float shaft=G(slope*1.35)*smoothstep(.02,.21,extent);
 w+=vec3(1.,.806,.59)*shaft*flare*path*.0052*(.22+band);
 w*=1.-.073*night*smoothstep(.17,.54,length(film));
 vec3 amber=vec3(1.,.71,.421);
 w+=amber*flare*(.18*exp(-l*6.5)+.092*G(l*15.)+.045*exp(-abs(delta.x)*4.8-abs(delta.y)*90.));
 // Light leaking from hot practicals is carried by the already filtered
 // mip chain. The film still keeps black level between adjacent windows.
 vec3 diffusion=textureLod(plate,uv,3.85).rgb;
 vec3 local=textureLod(plate,uv,1.7).rgb;
 vec3 haze=max(vec3(.0),diffusion-.286);
 w+=night*(vec3(.106,.067,.032)*smoothstep(.52,.99,hot)+
    haze*haze*vec3(.358,.214,.19)+.076*streetDetail*clamp(w-local,-.22,.26));
 // Negative fill on the shadow side, with a soft shoulder in the light.
 w=(w-.211)*1.097+.211;
 w+=vec3(.009,.014,.024)*(1.-smoothstep(.02,.36,hot));
 return shoulder(w);
}`,tf=ju+`
uniform sampler2D negative;
uniform float circle,negativeHeight;
varying vec2 st;
void main(){
 vec3 value=gatherLens(negative,st,circle,negativeHeight);
 // Preserve the same fine grain as the clear frames across the pull.
 float grain=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.005837))))-.5;
 value+=grain*.011*smoothstep(.0,.003,circle);
 gl_FragColor=vec4(value,1.);
}`;var nf=`
varying vec3 data,N;
uniform sampler2D rooms, stores, signage, campaign;
const vec3 gas=vec3(1.,.612,.327);
// Local coordinates follow the actual steel uprights on both sides.
float bayOf(float z){return fract((z+18.55)/7.1)-.5;}
float screenBand(float d,float halfWidth){
 return 1.-smoothstep(halfWidth,halfWidth+max(.0017,fwidth(d)),abs(d));
}
float nearestLamp(vec3 p){
 return mod(p.z+16.2-step(0.,p.x)*2.85+3.06,6.12)-3.06;
}
void main(){
 float k=data.x,seed=data.y;
 vec3 p=wp, n=normalize(N), v=normalize(eye()-wp);
 float x=abs(p.x), h=p.y, z=p.z;
 vec2 uv=vec2(abs(n.x)>.55?z:p.x,h);
 float dz=nearestLamp(p);
 vec3 light=vec3(x-4.194,h-3.62,dz);
 float level=hash2(vec2(floor((z+16.2-step(0.,p.x)*2.85+3.06)/6.12),sign(p.x)));
 float multiplier=.63+.46*level;
 float falloff=multiplier/(1.+dot(light,light));
 vec3 cold=vec3(.165,.209,.282)*(.29+.63*max(.0,n.y)+.33*abs(n.x));
 float rim=pow(1.-sat(abs(dot(n,v))),3.);
 float grain=texture2D(noiseTex,uv*.25).r-.5;
 float bevel=bell((fract(uv.y*3.)-.05)*16.);
 float stone=texture2D(slateMap,uv*.34).z;
 float bayZ=bayOf(z)*7.1;
 float column=abs(abs(bayZ)-3.368);
 float sconce=1./(1.+dot(vec3(column,h-2.45,x-5.97),vec3(column,h-2.45,x-5.97))*3.14);
 vec3 c;
 if(k<.5){
   // Damp, rusticated limestone with a shallow reveal between courses.
   bool vault=p.z< -44.95 && x<5.8;
   vec2 slab=uv;
   if(vault && h>3.2){
     vec2 a=vec2(p.x,h-3.23);
     float r=length(a);
     if(r<5.32)slab=vec2(atan(a.y,a.x)*7.16,r*1.5);
   }
   vec2 tile=slab/vec2(1.15,.472);
   tile.x+=floor(tile.y)*.5;
   float rand=hash2(floor(tile));
   vec2 g=abs(fract(tile)-.5);
   float width=max(.007,fwidth(tile.y)*.56);
   float seam=smoothstep(.47-width,.47+width,max(g.x,g.y))*.418;
   float ridge=bell((g.y-.43)*27.);
   float rain=noise2(uv*vec2(1.06,.045));
   float face=.57+.22*rain+.24*rand+.075*grain+.25*(stone-.5)-seam+ridge*.08;
   vec3 tone=mix(vec3(.68,.735,.79),vec3(1.,.926,.81),seed);
   c=tone*face*(cold+gas*2.15*falloff);
   // Warm grazing light at the base of each pier and cool sky fill
   // on the stone ledges above the awning.
   float ledge=max(0.,n.y);
   c+=gas*(sconce*.733+.184*falloff)*(.57+.44*face);
   c+=vec3(.149,.167,.204)*smoothstep(3.8,7.,h)*(.23+.4*ledge+.2*stone);
   c*=.76+.24*smoothstep(-.19,.0,n.y);
   if(p.z< -44.8 && x<6.5){
     float r=length(vec2(p.x,max(0.,h-3.23)));
     float ray=bell((r-4.73)*2.)*.36+.152;
     c*=.91+.12*noise2(p.xy*.69)+.19*grain;
     c+=gas*(.089+.14*stone)*bell((h-8.53)*3.49);
     c+=vec3(.083,.119,.163)*(.27+.83*stone)*smoothstep(4.6,9.,h);
     c+=gas*face*ray*(.25+.75*bell((h-3.)*.47));
     c+=vec3(.248,.176,.103)*bell((r-4.48)*14.);
     if(abs(n.x)>.57 && z< -45.31){
       c*=.65+.163*grain;
       c+=face*vec3(.291,.347,.393)*(1.-smoothstep(-47.65,-46.,z))*(.51+.42*dawn);
       c+=gas*face*(.112+.38*bell((h-3.08)*2.63));
     }
   }
   c*=.57+.43*smoothstep(.0,.64,h);
 }else if(k<1.5){
   vec3 a=texture2D(rooms,data.yz).rgb;
   // Windows are individually exposed. Reflections travel on the glass
   // while the cloth, carved stone and shutters remain locked to the bay.
   vec2 bay=vec2((z+18.55)*3./7.1,(h-4.066)/2.85);
   vec2 unit=fract(bay);
   float room=hash2(floor(bay)+sign(p.x)*3.41);
   float edge=abs(unit.x-.5);
   float panes=(1.-smoothstep(.221,.245,edge))*smoothstep(.115,.15,unit.y)*(1.-smoothstep(.81,.854,unit.y));
   float floorLight=bell((h-4.18)*1.04);
   float sky=.41*smoothstep(4.1,9.,h)*(.55+.45*abs(v.z));
   float wallKey=.98+sky+.29*noise2(vec2(p.z*.08,h*.046))+.29*floorLight;
   vec3 tint=mix(vec3(.81,.824,.871),vec3(.965,.887,.751),hash2(vec2(floor(bay.x/3.),sign(p.x))));
   vec3 wall=vec3(.756,.814,.97)*tint*wallKey+gas*(4.33*falloff+.48*floorLight);
   float lit=smoothstep(.023,.28,a.r-a.b);
   // Only the recessed room image shifts in the reveal. Woodwork,
   // lintel and shutters are locked to the stone in world space.
   vec2 through= -v.zy/max(.46,abs(v.x))*vec2(.128,.102);
   vec2 view=unit+through*(.57+.49*room);
   float blind=.18+.65*fract(room*7.311);
   float glow=smoothstep(.432,.625,room)*smoothstep(.105,.24,unit.y)*panes;
   float fold=abs(view.x-.5+.05*sin(view.y*3.29+room*12.));
   float veil=smoothstep(.055,.16,fold+room*.092);
   float flutes=.74+.24*sin(view.x*121.+.42*sin(6.*view.y));
   float frame=(1.-screenBand(edge,.010))*(1.-screenBand(unit.y-.66,.012));
   float blindShadow=1.-.84*smoothstep(blind,blind+.035,view.y)*step(.83,room);
   float shade=bell((view.x-.36-.24*room)*12.)*bell((view.y-.428)*19.);
   vec3 warm=mix(vec3(.864,.487,.235),vec3(1.,.846,.665),fract(4.83*room));
   vec3 interior=warm*(.137+.469*veil*flutes+.75*shade)*glow*frame*blindShadow;
   float ledgeAO=smoothstep(.005,.081,min(unit.y,1.-unit.y));
   float runoff=noise2(uv*vec2(.97,.073));
   float patina=.987+.079*grain-.178*smoothstep(.51,.755,runoff);
   float edgeAO=.69+.31*ledgeAO;
   float pillar=abs(fract(bay.x)-.5);
   float pool=bell((pillar-.4)*6.)*bell((unit.y-.22)*2.09);
   float rake=(.34+.74*hash2(vec2(floor((z+18.55)/7.1),sign(p.x))))*pool;
   vec3 stucco=wall*patina+gas*(.62*rake*floorLight+.37*sconce);
   c=a*mix(stucco,vec3(1.52,1.35,1.065),lit)*edgeAO;
   c+=interior*(.39+.655*a.r);
   float skyBand=smoothstep(-.1,.34,v.y);
   c+=vec3(.115,.174,.249)*panes*(.32+.63*skyBand)*(.15+.85*rim);
   c+=vec3(.039,.04,.059)*rim;
 }else if(k<2.5){
   vec2 t=data.yz;
   vec3 a=texture2D(stores,t).rgb;
   float l=dot(a,vec3(.255,.635,.11));
   vec3 grade= t.y<.5 && t.x>.5 ? vec3(.8,.999,1.13) : (t.y>.5&&t.x>.5 ?vec3(.73,.813,.94):vec3(1.,.98,.945));
   // Downlights are recessed behind the transom. A wider pool of light
   // reaches the counter, diffusing as the distance to the fixture grows.
   float depth=max(0.,3.14-h);
   float beam=abs(mod(bayZ+1.035,2.07)-1.035);
   float cone=bell(beam/(.219+.29*depth));
   float pool=cone*(.99-.197*depth)*smoothstep(.015,.43,depth);
   float ao=smoothstep(.05,.47,3.24-abs(bayZ))*smoothstep(.38,.68,h);
   float cove=bell((h-3.12)*3.1)*.41;
   float shade=.927-.111*bell((h-2.688)*14.);
   c=a*grade*(.785+.36*l)*mix(.71,1.,ao)*shade;
   c+=vec3(1.,.748,.492)*(.097+.89*a)*(.65*pool+.49*cove+.18);
   c+=vec3(.028,.014,.007);
 }else if(k<3.5){
   // Stained joinery in bottle green, aubergine, or charcoal.
   vec3 tone=mix(vec3(.033,.073,.071),vec3(.127,.049,.034),seed);
   vec3 l=normalize(vec3(4.187*sign(p.x)-p.x,3.62-h,-dz));
   float spec=pow(sat(abs(dot(reflect(-v,n),l))),17.);
   c=tone*(.42+.226*grain+.3*stone+.95*max(0.,n.y));
   c+=cold*rim*.47+gas*(.15+spec*1.45)*falloff;
   c+=gas*.054*bell((h-3.61)*6.);
   c+=vec3(.11,.071,.046)*sconce + vec3(.039,.043,.064)*rim;
   c+=vec3(1.,.723,.399)*.11*bell((h-3.156)*15.);
   c*=.83+.17*smoothstep(.15,.53,h);
 }else if(k<4.5){
   float spec=pow(sat(abs(dot(normalize(light),reflect(v,n)))),15.);
   float gleam=.11+.8*rim+.81*spec+.36*bell(dz*2.1)+.19*bevel;
   c=vec3(.034,.026,.024)+vec3(.874,.593,.297)*gleam*(.17+seed*.64+falloff*.9);
   c*=.91+.21*grain;
 }else if(k<5.5){
   c=mix(vec3(.958,.418,.155),vec3(1.36,1.113,.877),seed);
 }else if(k<6.5){
   vec2 at=data.yz;
   float text=texture2D(signage,at).r;
   vec2 delta=vec2(.00152,.00204);
   float bevel=texture2D(signage,at+delta).r-texture2D(signage,at-delta).r;
   float sheen=bell((v.z-.41)*5.);
   vec3 brass=vec3(.902,.682,.409)*(.81+.17*sin(bayZ*2.6)+.35*sheen)+vec3(.35,.315,.266)*bevel;
   vec3 lacquer=vec3(.029,.036,.041)+gas*(.14*falloff+.05*bell((h-3.32)*7.));
   c=mix(lacquer,brass+.22*gas,text);
 }else if(k<7.5){
   vec2 g=fract(uv/vec2(1.03,1.89));
   float win=step(.68,hash2(floor(uv/vec2(1.03,1.89))));
   c=vec3(.032,.049,.082)+vec3(.83,.51,.23)*win*step(.28,g.x)*step(.43,g.y)*.88;
 }else if(k<8.5){
   float stripe=smoothstep(.47,.51,fract(z*2.41));
   vec3 thread=mix(vec3(.242,.051,.042),vec3(.033,.067,.065),seed);
   c=thread*(.48+.47*abs(n.y)+.15*grain+.41*stone);
   if(seed<.26)c=mix(c,vec3(.591,.439,.315),stripe*.77);
   c+=gas*(falloff*.21+.1*bell((h-2.95)*32.));
   c*=.864+.136*cos(z*15.135);
   c+=vec3(.36,.246,.112)*(.119+.28*bell((h-2.64)*13.));
 }else if(k<9.5){
   c=texture2D(campaign,data.yz).rgb*1.23+vec3(.041,.027,.015);
 }else if(k<10.5){
   float d=length(light.xz);
   float bulb=bell(d*6.)*bell((h-3.63)*6.2);
   float flame=bell((h-3.59)*5.);
   c=vec3(.525,.234,.064)+vec3(1.25,.824,.523)*(.21+flame*.78+bulb+.14*grain);
   c*=vec3(.98,.85+.26*level,.72+.38*level)*multiplier;
   c+=vec3(.18,.128,.08)*rim;
   c*=.779+.221*bell((h-3.58)*7.)+.085*grain;
 }else if(k<11.5){
   vec2 q=wp.zx;
   vec2 stones=q*vec2(1.68,1.53);
   float edge=smoothstep(.467,.499,max(abs(fract(stones.x)-.5),abs(fract(stones.y)-.5)));
   c=vec3(.092,.104,.113)*(.71+grain*.23+.6*stone-.37*edge);
   c+=gas*(.68*falloff+.24*bell((x-5.72)*1.6))*(.69+grain*.41+stone*.4);
   float dampness=noise2(q*.318);
   float sill=bell((x-5.91)*1.33);
   float door=bell((abs(fract(z/7.1+.111)-.5)-.322)*9.);
   c+=gas*(bell(dz*1.81)*.13+(.072+.37*sill)*(.49+.89*dampness)*(.42+.74*door));
   float post=length(vec2(x-4.79,dz));
   c*=.41+.59*smoothstep(.06,.41,post);
   c*=1.-.29*bell(dz*8.)*smoothstep(4.8,5.7,x);
   float spill=bell((x-6.)*.936)*(.69+.31*cos(bayZ*2.91));
   c+=vec3(.287,.206,.119)*spill*smoothstep(.06,.92,column)*(.74+.33*stone);
   float shadow=abs(abs(fract((bayZ+3.55)*.466)-.5)-.489);
   c*=1.-.36*bell(shadow*26.)*sill;
   // Occlusion under the tables and chairs, not an unshadowed pavement.
   float cafe=(1.-smoothstep(2.57,3.46,abs(z+29.2)))*step(p.x,0.);
   c*=1.-.518*cafe*bell((x-5.53)*1.86)*(.69+.31*cos((z+29.2)*3.41));
 }else if(k>14.5){
   float u=fract((h-4.066)/2.85);
   float slat=fract(u*46.);
   float frame=screenBand(u-.501,.016)+screenBand(abs(u-.501)-.336,.016);
   float contrast=1.-smoothstep(.21,.82,fwidth(u)*46.);
   float louvre=.61+.31*contrast*smoothstep(.23,.78,slat)+frame*.39;
   c=(vec3(.042,.063,.113)*(.81+seed*.87)+gas*falloff*.69)*louvre;
   c+=vec3(.045,.069,.101)*rim;
 }else if(k>13.5){
   // Oxidised forged iron, with a rubbed top rail.
   float glint=bell((fract((h-4.066)/2.85)-.345)*93.);
   c=vec3(.018,.025,.039)+vec3(.052,.067,.098)*rim;
   c+=gas*(.041+.45*falloff)*(.35+.58*glint+.18*grain);
   c+=vec3(.152,.179,.216)*max(.0,n.y)*(.286+.51*glint);
 }else if(k>12.5){
   vec3 leaf=mix(vec3(.012,.048,.019),vec3(.167,.235,.094),seed);
   c=leaf*(.41+.84*max(.0,n.y)+grain*.46)+gas*falloff*(.23+.29*rim);
   c+=vec3(.19,.192,.14)*rim*seed;
 }else{
   vec3 metal=vec3(.029,.036,.039)+cold*.36*max(.0,n.y);
   c=metal*(.71+grain*.34+stone*.43)+gas*falloff*(.385*rim+.066);
 }
 gl_FragColor=vec4(mist(wp,c),1.);
}`,sf=`
varying vec3 data,N;
uniform sampler2D stores, rooms;
void main(){
 vec3 p=wp;
 vec3 v=normalize(p-eye());
 float f=pow(max(0.,1.-abs(v.x)),3.);
 // The pane is separate from the display. Reproject the opposite side
 // and both rows of lights, so reflections travel over the merchandise.
 vec2 slope=v.zy/max(.09,abs(v.x));
 vec2 uv=p.zy;
 vec2 noise=texture2D(noiseTex,uv*vec2(.26,.081)).rg-.5;
 vec2 warped=uv+noise*vec2(.004,.018);
 float trickle=noise2(uv*vec2(3.87,.19)+.061*noise.y);
 float streak=bell((trickle-.604)*38.)*smoothstep(.445,.74,noise2(uv*.51));
 vec2 hit=warped+slope*12.55;
 float left=step(0.,p.x);
 vec2 here=warped+slope*(abs(p.x)-4.17);
 vec2 there=warped+slope*(abs(p.x)+4.17);
 float z=mod(here.x+16.2-left*2.85+3.06,6.12)-3.06;
 float farZ=mod(there.x+13.35+left*2.85+3.06,6.12)-3.06;
 float glint=bell(z*4.5)*bell((here.y-3.62)*5.2);
 float flare=bell(farZ*3.94)*bell((there.y-3.62)*3.31);
 float mist=bell(z*1.56)*bell((here.y-3.62)*1.79);
 vec2 q=(hit-vec2(-18.55,.356))/vec2(7.1,2.84);
 vec2 t=fract(q);
 vec2 tile=step(vec2(.5),vec2(hash2(vec2(floor(q.x),1.)),hash2(vec2(floor(q.x),3.))));
 vec3 refl=texture2D(stores,(tile+.025+t*.95)*.5).rgb;
 float join=1.-smoothstep(.441,.49,abs(fract(hit.x*.57)-.5));
 vec3 windows=texture2D(rooms,fract(vec2(q.x,(hit.y-4.)/8.55))).rgb;
 vec3 sky=mix(windows,vec3(.318,.444,.584),smoothstep(10.,14.,hit.y));
 vec3 road=mix(vec3(.032,.044,.073),refl*join,smoothstep(-2.,.58,hit.y));
 vec3 c=mix(road,sky,smoothstep(3.16,4.31,hit.y))+.054;
 float edge=min(data.y,1.-data.y);
 float bevel=(1.-smoothstep(.001,.004,edge))*.21;
 c+=vec3(.55,.653,.715)*(bevel+.46*streak);
 c+=vec3(1.,.692,.382)*(.78*glint+.576*flare+.22*mist);
 float alpha=(.17+.57*f+.59*glint+.32*flare+.14*mist+.18*streak)*exp(-.024*length(p-eye()));
 gl_FragColor=vec4(c,min(alpha,.84));
}`;function rf(i,e,t,n,s){let{box:r,quad:a}=i,o=[],c=(h,f,d,p,g,v,m,u,S,T,_,b)=>{let E=h.point(f*d,g-m/2,p-f*v/2,u,S,T);h.point(f*d,g-m/2,p+f*v/2,u,_,T),h.point(f*d,g+m/2,p+f*v/2,u,_,b),h.point(f*d,g+m/2,p-f*v/2,u,S,b),h.idx.push(E,E+1,E+2,E,E+2,E+3)};function l(h,f,d,p,g,v){let m=(u,S,T)=>[h*f+S*Math.cos(u*2*Math.PI/g),d+T,p+S*Math.sin(u*2*Math.PI/g)];for(let u=1;u<v.length;u++){let[S,T]=v[u-1],[_,b,E,R]=v[u];for(let L=0;L<g;L++)a(m(L,T,S),m(L+1,T,S),m(L+1,b,_),m(L,b,_),E,R)}}for(let h of[-1,1]){let f=(d,p,g,v,m,u,S,T=0)=>r(h*d,p,g,v,m,u,S,T);f(5.98,.079,-29.1,3.11,.158,35.98,11),f(4.49,.117,-29.1,.251,.12,36,11);for(let d=0;d<5;d++){let p=-15-d*7.1,g=3+Math.floor(t()*4),v=4.3+g*2.85,m=t(),u=6.52+.436*m+(h>0?.18:0),S=(h>0?[2,3,0,1,2]:[3,1,2,0,3])[d],T=S===0,_=S===2,b=(P,B,Q,F,X,Z,oe,se)=>f(u+P,B,p+Q,F,X,Z,oe,se);b(2.68,v*.5,0,5.34,v,7.12,0,m),b(2.66,v+.093,0,5.75,.218,7.21,12),b(2.45,v+.87,0,4.28,1.54,6.98,12),b(-.25,4.05,0,.665,.235,7.1,0,m),b(-.37,3.87,0,.544,.11,7.1,3,m),b(-.21,3.48,0,.45,.73,7.06,3,m);let E=6.43,R=(P,B,Q,F,X,Z,oe,...se)=>c(P,h,u+B,p+F,Q,X,Z,oe,...se),L=S%2*.5,M=S>1?0:.5,A=S===0?0:S===2?1:S===3?2:3;R(i,-.461,3.5,0,4.38,.47,6,.01,1-(A+.972)/4,.99,1-(A+.024)/4),h<0&&o.push({x:h*(u-.461),y:3.5,z:p,width:4.38,height:.47,label:A});let I=T&&h===-1;if(I?R(i,-.18,1.84,0,E,2.78,9,.007,.02,.993,.98):R(i,-.045,1.805,0,E+.14,2.789,2,L+.009,M+.009,L+.491,M+.491),b(-.28,.312,0,.587,.364,E,3,m),b(-.34,.49,0,.622,.03,E,4,.82),b(-.335,3.17,0,.585,.091,E,3,m),b(-.43,3.108,0,.042,.02,E*.974,5,.69),h<0&&(d===1||d===2)){for(let P of[-2.07,0,2.07])b(-.357,3.087,P,.167,.088,.21,12),b(-.369,3.035,P,.14,.023,.159,5,.6),n(h*(u-.446),3.016,p+P,.656);b(-.508,3.882,0,.075,.026,6.45,4,.407),b(-.486,3.184,0,.074,.022,6.463,4,.584),b(-.576,.452,0,.083,.022,6.414,4,.568),b(-.665,.218,0,.248,.126,6.524,0,.557)}if(!I)for(let P=0;P<3;P++){let B=(P-1)*1.99;if(S===1)continue;let Q=S===0?.999+.125*P:_?.87:.74;if(b(-.29,(Q+.467)/2,B,.326,Q-.467,1.09,3,S===2?.9:.09),b(-.289,Q,B,.338,.044,1.137,4,.84),S===0||_)for(let F=-1;F<=1;F++){let X=B+.207*F,Z=.144+.093*((F+P+1)%3);b(-.29,Q+Z*.5,X,.101,Z,.146,4,.86),b(-.29,Q+Z+.037,X,.066,.074,.067,12),b(-.359,Q+Z*.58,X,.014,.058,.093,5,.4)}}if(S===1){b(-.143,2.603,0,.039,.032,4.197,4,.756);for(let P of[-1,1]){b(-.143,2.85,P*1.96,.024,.493,.024,4,.58),b(-.321,1.587,P*2.126,.46,2.17,.046,3,.47);for(let B=0;B<3;B++){let Q=.524+B*.676;b(-.274,Q,P*2.658,.452,.04,.996,3,.32),b(-.52,Q,P*2.658,.036,.018,.989,4,.62)}}}R(e,-.548,1.811,0,E,2.652,0,0,0,1,1);let N=I?2:_?5:3;for(let P=0;P<=N;P++){let B=(P/N-.5)*E;b(-.574,1.808,B,.093,2.72,.056,3,m),b(-.63,1.808,B,.027,2.72,.013,4,.65)}if(!I){b(-.602,2.747,0,.063,.058,E,3,m),b(-.637,2.734,0,.014,.012,E,4,.65);let P=(h===1?1:-1)*E*(.5-.94/N);b(-.69,1.43,P,.04,.61,.035,4,.89);for(let B of[1.173,1.687])b(-.621,B,P,.146,.045,.04,4,.78)}for(let P of[-1,1]){if(b(-.303,1.99,P*3.368,.746,3.97,.303,0,m),b(-.524,.449,P*3.368,.405,.65,.354,3,m),b(-.654,3.04,P*3.368,.185,.101,.37,4,.56),b(-.733,2.45,P*3.368,.158,.74,.19,12),b(-.824,2.45,P*3.368,.088,.524,.129,5,.49),!s||h<0)for(let B of[2.21,2.691])b(-.85,B,P*3.368,.089,.029,.172,4,.413);n(h*(u-.937),2.45,p+P*3.368,1.66)}if(_||S===3){let P=_?h<0&&d===2?.988:1.76:1.316,B=u-.496,Q=u-P,F=2.842;a([h*B,3.236,p-3.265],[h*B,3.236,p+3.265],[h*Q,F,p+3.265],[h*Q,F,p-3.265],8,_?.12:.96),b(-P,F-.106,0,.057,.216,6.54,8,_?.12:.96),b(-P,F-.218,0,.041,.017,6.55,4,.69);for(let X=-2;X<=2;X++)b(-P+.162,2.815,X*1.353,.053,.062,.061,5,.77),n(h*(Q+.13),2.757,p+X*1.353,.664)}if(_)for(let P=-1;P<=1;P++){let B=p+P*1.84;l(h,u-1.175,.15,B,8,[[0,.213],[.068,.18,12],[.109,.036,4,.85],[.706,.028,12],[.72,.361,3,.92],[.759,.36,4,.63],[.761,0,0,.84]]);for(let Q of[-1,1]){let F=u-1.26,X=B+Q*.482;f(F,.574,X,.37,.049,.38,3,.98),f(F,.899,X+Q*.156,.369,.172,.038,3,.88);for(let Z of[-1,1])f(F+.158*Z,.582,X+Q*.164,.034,.856,.026,12),f(F+.158*Z,.372,X-Q*.164,.034,.421,.026,12)}}let O=h<0&&(d===1||d===3)||h>0&&d===2;if(O){b(-.458,4.02,0,1,.166,7.04,0,.69),b(-.883,4.119,0,.213,.054,7.13,0,.84);for(let P=-3;P<=3;P++)b(-.54,3.885,P*1.075,.71,.124,.141,0,.8),b(-.5,3.78,P*1.075,.32,.18,.098,4,.65)}if(h<0&&d<4){let P=(B,Q,F,X,Z,oe)=>{let se=(Te,He,Ke)=>[h*(u-Te),B+He,p+Ke*3.545];a(se(Q,F,-1),se(Q,F,1),se(X,Z,1),se(X,Z,-1),oe,.55)};for(let B=1;B<Math.min(4,g);B++){let Q=4.066+B*2.85;P(Q,.095,-.142,.313,-.058,0),P(Q,.313,-.058,.311,.022,0),P(Q,.311,.022,.492,.061,4),P(Q,.492,.061,.49,.123,0),P(Q,.49,.123,.003,.14,0)}}let V=3.394*h;b(-.314,8.02,V,.136,7.93,.119,12);for(let P=0;P<4;P++)b(-.32,4.31+P*1.96,V,.166,.062,.16,4,.37);for(let P=0;P<g;P++){let B=4.066+P*2.85,Q=(d+P+(h>0?1:0))%3,F=[[.681,.996],[.362,.675],[.006,.356]][Q],[X,Z]=F;for(let oe=0;oe<3;oe++){let se=(oe-1)*7.1/3,Te=t(),He=(oe+(P>0&&Te<.59?1:0))%3,Ke=(He+.009)/3,ne=(He+.991)/3;if(R(i,-.048,B+1.425,se,7.1/3+.001,2.85,1,Ke,X,ne,Z),P<2&&!(s&&P===1&&(h>0||d>2))){for(let Ie of[-1,1])b(-.124,B+1.659,se+Ie*.973,.159,2.255,.1,0,m),b(-.207,B+2.67,se+Ie*.973,.211,.14,.168,0,.748);if(h<0&&d<3&&P<2)for(let Ie of[-1,1]){let me=.154+.182*Te+.061*Ie,ce=(de,We,he)=>[h*(u-de),B+We,p+se+Ie*he];a(ce(.065,.45,.596),ce(me,.45,.868),ce(me,2.43,.868),ce(.065,2.43,.596),15,Te),a(ce(me,.45,.868),ce(me-.036,.45,.869),ce(me-.036,2.43,.869),ce(me,2.43,.868),12,.32)}let re=O&&P===0,_e=re?7.1/3:Q===1&&P===0?2.335:1.396,ze=re?.939:.346+.126*Te,j=-ze;re||b(-ze*.5,B+.128,se,ze+.094,.105,_e+.096,0,m),b(j,B+.984,se,.052,.042,_e,14),b(j,B+.235,se,.036,.031,_e,14);for(let Ie of[-1,1]){let me=se+Ie*_e*.489;b(j,B+.595,me,.045,.82,.038,14),(!re||oe===0&&Ie<0||oe===2&&Ie>0)&&b(j*.5,B+.984,me,ze,.04,.031,14)}let Se=h<0&&(d===1||d===2)&&P===0,ke=Se?13:s?5:8,C=(Ie,me,ce,de,We)=>{let he=h*(u+j),Ee=p+se;a([he,B+me,Ee+Ie-We],[he,B+me,Ee+Ie+We],[he,B+de,Ee+ce+We],[he,B+de,Ee+ce-We],14,.41)};for(let Ie=1;Ie<ke;Ie++){let me=_e*(Ie/ke-.5);if(C(me,.229,me,.97,.0098),Se){let ce=me+_e*.5/ke;for(let de=0;de<8;de++){let We=de*Math.PI/4,he=We+Math.PI/4,Ee=ce+.084*Math.sin(We),Ae=ce+.084*Math.sin(he),Pe=.625+.274*Math.cos(We),w=.625+.274*Math.cos(he),x=.008*Math.sin((he+We)*.5),U=.012*Math.cos((he+We)*.5),q=(ie,Y)=>[h*(u+j-.01),B+Y,p+se+ie];a(q(Ee-x,Pe-U),q(Ee+x,Pe+U),q(Ae+x,w+U),q(Ae-x,w-U),14,.6)}}}if(Te>.42&&P===0||re&&oe===0){let Ie=se+(oe===1?-.457:.27);b(j-.047,B+.689,Ie,.175,.168,.72,3,.372),b(j-.06,B+.761,Ie,.196,.027,.735,4,.56);for(let me=0;me<(s?26:53);me++){let ce=2.4*me+oe,de=Ie+.31*Math.sin(ce*1.6),We=B+.765+.081*Math.cos(ce*4.41),he=(Pe,w,x)=>[h*(u+j-.042+Pe),We+w,p+de+x],Ee=Math.sin(me*2.74)*.155+.016,Ae=.068*Math.sin(ce*2.86);a(he(0,-.038,-.029),he(.05,.023,.03),he(-.157+Ae,Ee+.049,.04+Ae),he(-.212+Ae,Ee,-.026+Ae),13,.52+.49*Math.cos(ce))}}}}b(-.2,B+.018,0,.438,.117,7.1,0,m),P||b(-.42,B+.076,0,.05,.041,7.08,4,.46)}for(let P=0;P<2;P++){let B=14+t()*29;f(17+t()*9,B*.5,p-4*t(),6.9,B,5.1,7)}}for(let d=0;d<6;d++){let p=-16.2-d*6.12+(h>0?2.85:0);l(h,4.79,0,p,s?6:9,[[.14,.147],[.255,.147,12],[.31,.103,4,.41],[.65,.097,12],[.702,.078,4,.42],[.79,.056,12],[3.82,.041,12],[3.86,.083,4,.54],[3.93,.08,12],[4.037,.003,12]]),f(4.481,3.905,p,.703,.048,.052,12);for(let g=0;g<5;g++){let v=g*.314,m=v+.315;a([h*(4.35+.44*Math.cos(v)),3.45+.451*Math.sin(v),p],[h*(4.35+.44*Math.cos(m)),3.45+.451*Math.sin(m),p],[h*(4.35+.404*Math.cos(m)),3.45+.415*Math.sin(m),p],[h*(4.35+.404*Math.cos(v)),3.45+.415*Math.sin(v),p],12)}l(h,4.17,3.62,p,6,[[-.394,.007],[-.282,.068,4,.72],[-.241,.138,12],[-.193,.126,4,.49],[.146,.188,10],[.157,.237,4,.63],[.207,.238,12],[.303,.052,12],[.322,.019,4,.86]]);for(let g=0;g<6;g++){let v=g*Math.PI/3,m=(u,S,T)=>[h*4.17+u*Math.cos(v)+T*Math.sin(v),3.62+S,p+u*Math.sin(v)-T*Math.cos(v)];a(m(.131,-.2,-.012),m(.131,-.2,.012),m(.194,.15,.012),m(.194,.15,-.012),12)}if(n(h*4.17,3.607,p+.135,2.39+.96*Math.abs(Math.sin(d*9.27+1.23*h))),(d+(h>0?1:0))%2===0){let v=p-1.68;l(h,4.935,.16,v,7,[[0,.162],[.071,.173,12],[.517,.218,3,.056],[.552,.239,4,.43],[.562,0,12]]),f(4.935,.862,v,.045,.61,.043,12);for(let m=0;m<(s?37:73);m++){let u=2.39*m+.04*d,S=Math.sin(m*14.517),T=Math.sqrt(1-S*S)*(.266+.052*Math.sin(m*3.21)),_=(b,E,R)=>[h*4.935+b*Math.sin(u+R),1.208+E+.336*S,v+b*Math.cos(u+R)];a(_(T*.43,-.051,-.46),_(T+.094,-.035,-.167),_(T+.051,.139,.271),_(T*.42,.084,.49),13,.5+.485*Math.sin(m*8.48))}}}}return o}var ss=i=>Math.min(1,Math.max(0,i)),of=i=>i*i*(3-2*i),oo=(i,e,t)=>i+(e-i)*t,Og=i=>i-Math.floor(i),Fc=i=>Og(Math.sin(i*67.731+41.05)*19174.812);function Mt(i){let e=Math.floor(i);return oo(Fc(e),Fc(e+1),of(i-e))-.5}function zg(i,e){let t=0;for(;t<i.length-2&&e>i[t+1][0];)t++;let[n,s]=i[t],[r,a]=i[t+1],o=ss((e-n)/(r-n));return oo(s,a,oo(o,of(o),.32))}var kg=[[[-64,17],[-41,21],[-33,17],[-29,22],[-26,20],[-22,14],[-19,15],[-16,12],[-13,11],[-10,8],[-5,7.2],[-1,8.3],[4,7.2],[9,11],[13,10.7],[18,15],[20,14.7],[23,18],[26,15],[32,23],[39,19],[50,26],[64,17]],[[-62,19],[-40,15],[-31,17],[-24,12],[-19,13],[-16,11],[-7,4.4],[-4,4.8],[1,3],[9,4.3],[14,7.4],[19,7],[30,11],[42,14],[55,12]],[[44,3],[51,6],[59,8],[63,10],[69,7.4],[77,10],[86,12],[91,16],[95,14.6],[99,15.4],[107,8.2],[114,7],[125,5.8]],[[44,3.2],[52,6],[63,8],[68,6.3],[72,8],[82,8.6],[90,14.1],[92,13.3],[96,14],[101,10.5],[109,13.8],[115,6],[125,5.4]]];function af({rocks:i,ledge:e,plant:t,mobile:n,random:s}){let r=[];function a(o,c,l,h){for(let f=0;f<=o;f++)for(let d=0;d<=c;d++){let p=h(f/o,d/c);if(f&&d){let g=p-c-2,v=g+1,m=p-1,u=p;l?i.idx.push(g,m,v,v,m,u):i.idx.push(g,v,m,v,u,m)}}}for(let o=0;o<4;o++){let c=kg[o],l=o===2?-1:1,h=o>=2;a(n?h?92:113:h?138:187,n?9:14,o===1||o===0||o===2,(p,g)=>{let v=h?p:.5+(p-.5)*(.59+1.64*(p-.5)**2),m=oo(c[0][0],c[c.length-1][0],v),u=m+51*o,S=u+.77*Mt(u*.19),_=zg(c,m)+1.95*Mt(S*.64)+1.03*Mt(u*1.69)+.58*Mt(u*3.2)+.61*Mt(m*3.97)+(o===0?1.29*Mt(m*.26):0),b=S*.326+g*.86+Mt(u*.076)*g*3,R=1-2*Math.abs(Mt(b))+.33*Mt(2.4*b+g)+.2*Mt(u*1.84-g*2.4),L=oo(-.94,_,g)+Math.sin(g*Math.PI)*(.55*Mt(u+g*12)+.46*Mt(u*.21+g*7)),M=.69*Mt(u*.637-g*2.1)+.39*Mt(11*g+u*.067),A=Math.pow(g,.734)+.093*Math.sin(g*5.69),I=(R-.65)*(.62+g*2.7)+M,N=A*(h?7.2+3.7*Mt(u*.093):10.5)+I,O=h?l*(11.47+3.1*Mt(u*.091)+N+Math.max(0,m-96)*.19):m,V=h?-m:-(o===0?128:110)-N-5.8*Mt(u*.064),P=ss(.88-(R-.5)*.64+M*.235);return i.point(O,L,V,1,P,o===0?1:o===1?.27:.67)})}for(let o of[-1,1]){let c=n?93:121,l=n?10:13,h=[];a(c,l,o<0,(f,d)=>{let p=48+f*68,g=p+64*o,u=5.54+(3.37*Mt(g*.079)+1.35*Mt(g*.204)+.51*Mt(g*.8))+1.47*Math.sin(g*.174)+2.1*ss((p-94)/21)-.98*ss((p-83)/7)*ss((107-p)/6)+Math.pow(d,1.28)*13.8,S=Mt(.093*g+d*.69)*3.36+Mt(.32*g-d)*1.17,T=ss((d-.32)*3.14),_=-.41+d*(3.55+S)+Mt(g*1.36+d*9.7)*.45+T*(2.4+2.1*Mt(g*.117+d*.48)+.72*Mt(g+.38*d))+Math.max(0,d-.78)*6.5,b=[o*u,_,-p],E=h.push(b)-1,R=i.point(...b,2,ss(.72+.48*Mt(g*.305+d*1.63)+.38*Mt(g+d)),0);if(E>l+1&&d>0){let L=h[E-l-2],M=h[E-l-1],A=h[E-1],I=Math.abs(M[1]-L[1])+Math.abs(A[1]-L[1]),N=Mt(g*.207+d*1.74)+.56*Mt(g*.483-d*1.23),O=Math.min(3,Math.floor((n?1.28:1.58)+1.65*N+s()-.21));for(let V=0;V<O;V++){let P=s(),B=s(),Q=P+B>1,F=Q?b:L,X=Q?1-P:P,Z=Q?1-B:B,oe=_e=>F[_e]*(1-X-Z)+M[_e]*X+A[_e]*Z,se=oe(1);if(se<.012||I>2.1||se>5.9||I>1.48&&s()<.81)continue;let Te=oe(0),He=oe(2),Ke=Fc(E+8*o);if(se<.49&&s()<.59){t(Te,se-.037,He,.19+.53*s(),4+ +(Ke>.55));continue}let re=(.61+2.3*s()**1.9)*(.89+.6*N)*(1-.54*ss(I-1))*(se<.45?.71:1);Math.abs(Te)<9.7&&He>-94&&re>1.06&&s()<.34?r.push([Te,se-.075*re,He,re]):t(Te,se-.12*re,He,re)}}return R});for(let f=2;f<c;f+=4+Math.floor(s()*6)){let[d,p,g]=h[f*(l+1)+2],v=s(),m=.34+v**2*.72;e(d+o*.43,-.048,g,1.26+v*1.24,m,1.65+v*1.68),v>.45&&e(d+o*.74,-.07,g+.79,1.29,m*.89,1.8);for(let u=0;u<8;u++)t(d+o*(s()-.21),.006,g-.72+s()*1.4,.09+s()*.35,4+ +(u%3===0))}}return r}var al=[["42qb2Fi610W+30mt6XSKxGCeulWqwUPO7laC9Gxw8lZ5wnKI9I1v5o2F9alu4blj4al5/ZVf+bpbxayBv4yEnug+v+Y/o/A7p9Vcv9dLvfAxpsVmpap3mbdkxb5dgNRGiulCffYyct08YvMzX9cvasVFXatMgLJYnoyCo1udnm+FilyQmk6phUaogGiIhKJvfIdyZoJrYmKAc1aDXVCJWjuWW5Fe0uxC2O8219I0yuE15clN8cRGROolGvAIKugVLtMXPtgeO603U7o9Q6Y/MP0UGdYHC9UJDOoKBroNErsTJbAnCqccdzGteSXBZjGoZyfXXzW4XxfhfRXkWQvxgA3vqxvzpj6/pSjPvyvYwhnsogfwwwn05Sum5CzR+CbR8yus9Rno4h7x/xD10gXxSxfmTibYTRDqPzehQjOuPkl2JFZeLlZmG2ZNP29iSGNvUHNlQIpRDn8+B5AoDm1DHZI3H4ND","AAABAAIAAAACAAMAAAADAAQAAAADAAUAAAAFAAMAAAACAAUAAAADAAIAAwAGAAIAAgABAAUAAAAFAAYAAAAGAAMAAAAFAAEAAgAGAAcAAwAIAAQACQAIAAoACQAEAAgAAwAIAAoAAwAKAAgABAALAAUAAAAEAAUACQAMAAQADAANAAQADAAEAA0ADgAPABAADAARAA4ADAAQAA0AEQASAA4ADAAOABAAEAATABQADQAQABQADQAUAAsAFQAWABcAGAAZABUAFQAZABYAFwAWABoAGAAbABwAGwAcAB0AGAAbAB0AEwAeABwAHQAcAB4AGAAdABkAHQAeABkAGAAcABsAGAAdABwAHwAgACEAHwAhACIAIQAjACQAHwAiACQAHwAkACIAIgAhACQAGAAgAB8AGAAVACAAHwAkACUAHwAmACcAGAAnAB0AGAAfACcAFQAXACEAFQAhACAAFQAXACAAFQAgABcAFQAhABcAEwAcACgAFAATACgAKQAqACsAKQArACwALAArAC0AKgAoAC4AKAAvADAAHAAvACgALAAGAAUAKQAsAAUAKQAFAAsAKQAqAAsAKQALAAUAKQALACoABAANAAsAFAAoAAsAKgALACgAHQAnAC8AHQAvABwAMQAyAC4AMQAuADAAKAAwAC4AKgAuACsALQAuADMALQAzAC4ALQArAC4ALQA0ADUANgAnACYANgAwAC8ANgAxADAANgAvACcALQAzADQALgAyADQALgA0ADMAFgA3ADgAFgAaADcAGgA4ADkANwAaADgAFgA4ABoAGgA6ADgAGgA5ADgAGgA6ADkAFgAZABoAGgAZADoAOQA6ABkAOAA6ADkAGgA5ADoAOQAZADsAFgAaABkAGQAeADsAOwAeAA8AEAAPAB4AEAAeABMAOwASADwAOwAPABIADgASAA8APQA+AD8APQBAAEEAPQA/AEAAQQBAAEIAPQBBACMAPQAjACQAIwBBACQAIwAkAEEAPQAkAEEAHwAlACYAQQBCAEMAJgAkAEMAQQBDACQAJgBDAEIAJgAlACQAJgBCAEQAJgBEAEIAPQBFAD4APQA/AD4AQQBAAD8AQQBAAEYAQQBGAEAAQQA/AEAAPwBGAEAARwBGAEgAPgBIAEYAPgBGAD8ARgBJAEoARwBJAEYAQABLAEIASgBJAEsASQBMAEsASgBLAEkARgBKAEsAQABGAEsALQBNAE4ALQBPAE0ATgBPAFAATgBNAE8AUQBQADUATgBQAE8ATwA1AFAAUQA1AFAALQA1AE8AUgBTAFAATgBQAFMAVABTAFIAVABVAFMAVQBWAFMALAAtAFcALQBOAFgALQBYAFcAWAAHAFcAWABZAAcATgBTAFYAWgBbAFwAVQBbAFYAWABZAFoAWgBZAFYATgBWAFgAWABWAFkAWABaAFkAWgBWAFsAXQBeAF8AXQBfAGAAAwACAF4AAwBeAF0AXwBhAF4AXwBeAGEAYQBeAGIAAgBZAF4AAgAHAFkAWgBeAFkAWgBiAF4AYQBiAGMAYgBkAGMAYQBjAGIAWgBcAGIAXABkAGIAZQBmAGcANQBoAGkATwA1AGkAUABpAGYATwBpAFAAUgBQAGYAUgBlAGcAVABSAGcAUgBmAGUAUQBPAFAAUQA1AE8ANABqAGgALABXAAcALAAHAAYAagBrAGwAagBtAGsANABoADUAagBuAG0AagBvAG4AMgBvAGoAMgBqADQAMgBwAG8AbgBvAHAANgBuAHAANgBxAG4AMQBwADIANgBwADEAJgBEAHEANgAmAHEAbgBxAG0AcgBzAHQAdQBzAHYAcwBLAEwAdQBLAHMAbQB2AHQAcgB2AHMAcgB0AHYAawBtAHQAcQB2AG0AcQB1AHYAcQBLAHUAcQBCAEsAcQBEAEIA"],["yq19xaaNwJ+KsqWLs5iGtJ6K06Z6y7Rq2muV0mCe2la35maV4oWL1YKKxV6bznWIx3OJxGqL3EWu4VSk51aV2VDA3WGpwlql5kqZ4Ueh40ak1UPEwE3CxUHO9lxw92pk73B79Vhz9WZv9Vpx8EGC1H+G+5Nr8Zhv+Yht84hr7YN665h16ah17a9u+Ztx+qps9axz1o2L15h/xZaExIKFzICL5Y+L1bJpsNNfo9Fgn8Flr8Jist5NjsBfn9xNneVAr+JDr+02nu48p7Zwrq57uLl1i65fma1qo6d/f+RBdPIzdNFCc9s+jOhDh9dIebtVjMxWd7FTe6xZgLVVf7tYjPM6m/o4ifo2sfoucfsssHKFsmeOtIGEnFifmWiJrlWoqFuZiGePilmRnFKnjEyqi2uIoHGCoYN/m3eOiIR3nJh/jI1tgYhqipJ9iqJzv2GiY4NrXZReT4BicJJsdYZrWXRranh1ZGp9e4NyeGmFe490hj+rdUOgeDule06edVt/gV6Jf2qKYatMWJtXSJRRWGd5YFmFYE6MXT6VxuY+wuU/0exF1u41wvwn2vkw1dI5yd84w9hE1sdM1NJAx8hR689B5dA2u9NZ7cNJ7cs+uMhRw7xg1rhe6rxd+7xT+rpbu7d4+7VUOfwZJvsPKOsTSOclRv4iQewiVesuROgmUvwrYPAtavs7P90cT9gnTtwlKd0RQ80nQcMrTL8yPckjR8olLbgnO6w3IMAYSbQ8JaksYdcxYsk6Yr1GU7c/UaxEIfUMFewHH/oKG/gHHOIND9sFGdEPAtcCCegKIN8KI7MhE8QPD6odBawYBLsOCsQLCcIMiiXFeB/RjSPXcynEby+shDC1ZivNZTG0XDewSjOuZTOgUECLYxzfbQ3tdxngXwjzaRLudgDyZyXgUSbZcCLZUBbkhhLsTCzEhRLthwjzxAT2rBfurgT0xRP1qxbnlSnEqi/LqybYnzq+sUHGoyjenhfym0C5wjTNwirYwBrmnyDsnQrwpwfsowjt+Sq16Cup5inK+SjG3zWv4TLP6S6b+STZ9hnn6Sbd7hfq2ivX1xrzzx3p5Rbx6Qv4/xLz+Qn50gT03wrt/x/RUTilPDWnPTekPTqTPCPGPkB8S0ODPB3RQxThSQjwRQrvQQvtt0zDUFp3P01xSnBoPmxkPVdsSF5wLmZcMnNWJG9PJ1pdQ3xcRotUVZBbO5ZIO4BTIX5HHFZYFVxNIF9TFGxIF34/JZo0F5UwGaYmD4U7BowsB4MyDJ8jCJogAHc/CWxCKY9AAHE8PqA9Q6Y/","AAABAAIAAgABAAMABAACAAUAAAACAAEAAAAGAAcACAAJAAoACwAMAA0ACAAOAAkACAALAA0ACAAPABAACAARAA4ACgASABMAFAATABIACgAUABIACgAVABIACAAUAAsACgAUABMACAAKABYACgAOABcACAAKABMACAATABQACQAOAAoACAAWAAoACgATABQAGAAZABoAGgAZABIAFAATABoAFAAaABIAFAASABkAGAAUABkAGgATABIAEgAVABsACgAXABUAFQAXABwAGwAcAB0AGwAVABwAHgAfACAAHgAgACEAHwAiACAAHgAhACMAFAAhACAAFAAgAAsAGAAkACEAGAAhABQACAAlAA8ACAAQABEAJgAnACgAKQAnACoAHwApACIAIAApACoAKwAqACcAKQAoACcAJgArACcAJgAnACsAIgApACAALAArACcALAAtACsALAArAC0ALgArACcAJgAuACcALQAnAC8AJgAnAC4AJgAvACcALAAtADAALAAwAC0ALAAnAC0ALgAnACsACwAqAAwAIAAqAAsAMQAyADMADQA0ADUADQA1ADQADQAzADQAJQANADQAJQA0AA0AMQAzAA0ANgAxAA0ANgANAAwAKwAMACoAKwA2AAwAKwAyADYAKgAMACUAMQANADIAMQANACUAMQAyAA0AMQAlAA0ANgAyADEALAAGADIALAAyACsALAAtAAYALQA3AAYAMgAGADMANwAHAAYAAAAzAAYAKgANAAwAJQA0ABAAJQAQAA8ACAANACUAJQAMAA0AKgAlAA0AOAA5ADoAOAA6ADsAOAA8ADkAOQA9ADoAOQA+AD0APwBAAD4APwA+ADwAOQA8AD4APwA+AEAAPwBBAEIAPwBAAEEAPwA8AEAAOwBDAEQAOwBEAEUAOgBGAEcAOgA9AEYAOwBHAEMAQwBHAEQAOwA6AEcARABHAEgASQBKAEsATABLAEoASQBNAEoASQBLAE4ASQBOAE0APwBNAD4APgBNAE4ATgBPAFAATgBLAE8AUQBGAFIAUQBSAEYAUwA9AFEATwBRAD0AUwBRAEYATwBUAD0AUwBGAD0ATwA9AFQATwA9AFAAPgBQAD0APgBOAFAAPwBVAE0AVgBXAFUAVgBVAEIAVgBCAFgAQQBYAEIAPwBCAFUAVQBXAEoAVwBZAEoATQBVAEoAEABaAFsANABaABAABAA0ADMABABcADQAAQBEAAMAAABEAAEABAAFAEQABQADAEQAAgADAAUABAAzAAIAAAABAEQAAAACADMABAAzAAUAMwACAAUABAAFAAIABAACADMAAAAzAAIAAQADAEQABABEAAUAXQBbAF4AXQBfAGAAXQBgAF8AXQBhAGIAXQBeAGEAXQBjAF8AYwBiAGQAXQBiAGMAXgBlAGEAZgBlAGEAXgBmAGEAXgBmAGUAXgBlAGYAXgBhAGUAXgBnAGgAaQBlAGEAXABmAFoAZgBbAFoAXgBmAGcAaABpAGEAXgBbAGYAZgBhAGUAXgBhAGYAXgBoAGEABABEAEgABABIAGoAaABnAGkAaQBrAGwAZwBrAGkAagBtAGcAZwBtAGsASABtAGoASABuAG0ASABHAG4ABABqAGcAXABqAGcABABnAGoABABqAFwADgARABcAWwARAFoAXgBmAFsAFwBvABEAYAAXABEAXQBgAFsANAAQABEAEABbABEAXABaADQANAARABAAXABnAGYAFwARAG8AYABfABcAYAARAFsAWwBaABEARwBGAG4AcABxAHIAcABzAHEAcAB0AHMAdQB2AHAAdQB3AHYAdgB4AHAAcAB4AHQAdgB3AHkAdgB5AHgAegBpAG0AegB4AGkAaQB4AHkAaQB5AGUAaQB0AHgAbABrAG0AbABtAGsAaQBrAG0AegBzAHQAegB0AHgAaQBsAGsAaQB0AGwAaQB4AHQAaQBsAHQAewBkAHwAewB8AH0AZABiAH4AYwBkAHsAfABkAH4AfwBiAIAAfwCAAGIAgABiAGUAeQBlAGEAeQBhAGUAeQCBAGEAeQBhAIEAYQCBAGUAeQBlAIEAYQBlAGIAeQCBAGUAYQBlAIEAfwCAAGUAeQB/AGUAfgBiAH8AcQBSAIIAcQCDAIQAcQCEAIMAcwBSAHEAcQCCAIMAegBtAHMAcwBtAEYAbQBuAEYAcwBGAFIAUQCCAFIAdQCFAHcAfwB3AIYAeQB3AH8AfgCHAIgAfAB+AIgAfgCGAIcAfwCGAIcAfgCHAIYAfgB/AIcAQQCJAIoAQQCKAIkAigCLAIkAigCJAIsAiwCJAIwAjQCJAIwAQQCJAFgAWACJAI0AjgCNAIwAQACJAEEAiwCMAIkAjwCQAJEAjwCSAJMAjwCTAJIAiQCQAI8AjACQAIkAjACJAI8AjACJAJAAkgCTAJQAjwCRAJMAkwCRAJQAjwCVAJYAPACUAJEAOACXAJEAigCRAIkAPACRAIoAigCJAJEAiQCRAJAAQACKAIkAkgCYAJUAmACVAJkAjwCSAJUAmACZAJUAPACaAJQAmgCbAJQAOwCUAJoAOwCbAJQANwCcAAcAnACbAAcAkgCbAJwAkgCUAJsAOAA7AJcAPAA7AJoAmgCUAJsAkgCcAJ0AmACdAJ4ALwCfAJ0ALQCdADcANwCdAJwAnQCfAJ4AkgCdAJgALQAvAJ0APACXADsAOACRADwAPACRAJcAOwCgAEQAAAA7AEQAOwBFAJsAmwBFAKAAOwCbAKAAAACgAJsAAACbADsAAAAHAKAAmwCgAAcAAACgAEQARACgAEUAAABEAKAALwChAJ8AoQCeAJ8AogCjAKQApQCmAKIApQCnAKgApQCoAKcAqQCnAKgAqQCoAKcApQCqAKYApQCoAKoApwCiAKQApQCiAKcAWQCrAKwAWQCsAEoAWQBKAKsASgCsAKsAWQCsAKsAWQCrAEoArACoAKsApQCrAKgApQCoAKsArACqAKgApwCtAK4ArQCvAK4ApQCvAK0ApwCuAKgApQCuAK8ArQCkALAApwCkAK0ApwCtAK8ApQCnAK8ApQCtAKcAsQCyAK0AsgCzALQArwCzAK4ArwC0ALMArQC0AK8AtQCzALQAsgC2ALcArQCyALQAsgC0ALgAuQCzALIAuQCyALcArQCwALQAsgC4ALQAtgC6ALcAsgC4ALYAtACwALgAsQCtALQAsQC0ALIAtQC0ALMATACrALsATAC7AEsAuwC8AL0ASwC7AL0ATABKAKsAqwCuALsApQCoAK4ApQCvAK4ApQCuAKsASwC9AE8AvACzAL0AvQC+AL8AuQC+ALMAggC9AL8AvQCzAL4ArgCzALwAuwCuALwAuQC/AL4AwADBAKQAowDCAMAAwADDAMEAowDAAKQAwADCAMMAwQDEAKQAwQCkAMQAwQDFAMQAxADFAMYAwQDHAMUAwQDIAMcAsADGAMUAsADFAMkAxADGALAApADEALAAsADJAMUAsADFAMYAygC6ALgAywDMALgAygC4AMwAywDNAMwAywDOAM0AxgDLALgAsADGALgAywDPANAAxQDPAMsAxgDLAMUAxgDFAMsAxwDPAMUAxwDQAM8AywDQAM4AywDOANAAywDQAM8AuAC6ALYATwCCAFEATwC9AIIA0QDSANMA1ADSANEA1ADRANUA0QDWANUA1ADVANYAewB9ANYA1gB9ANUAfADVAH0A1ADWANUA1ADVANcA1QDYANcA2ADZANoA1QDYANsA1QDbANgA2QCIANwAfAB9ANUAfQDbANUAfACIAH0AfQCIANsA2ADbAIgA3QDeAN8A3QDgAOEA3gDiAN8A4QDgAOIA4QDiAN4A3QDhAN4A3QDjAOQA1ADXAOMA1ADdAOUA1ADjAN0A3QDfAOUA1ADlAN8A1ADfANIA3QDkAOYA1wDlAOMA0gDnANMA0gDfAOcA1wDoAOMA1wDjAOUA3gDiAOkA6gDpAOIA6wDsAO0A6wDuAOwA7wDsAO4A3gDfAOIA8ADxAPIA8ADyAPEA8wDwAPQA8ADxAPQA0QD1APAA0QDTAPUA8AD1APEA9QDyAPEA9QDvAPIA9QDyAO8A6gD2AOkA3gDpAN8A0QDwAPMA0QDwANYAewDzAPcA0QDWAPAAewDRAPMAewDWANEA+AAdAPQA8QD4APQA8gD5APgA8gD4APEA8gD6APkA+wDnAPYA8gDvAPoA6gD8APYA7wD9AO0AOAA8AJcA8gDsAO8A8gD2AOwA6gDpAOcA3wDpAOcA7wDsAO0A9gDvAOwA9gD8AO8A7wDtAOwA7wDuAOwA9QD2APIA7QD9APwA7wD8AP0A6gDnAOkA+wD1AOcA0wDnAPUA7wDuAPoA+wD2APUA/QD+APwA/QD8AP4A6QD2AOcA/wAAAQEB/wABAQIBAAEDAQEBEgABAQQBAwEEAQEBEgAEAQMBGgADAQABEgAbAAQBEgAEAQEBGgASAAMBGAAAAQUBGAAaAAABAgEGAQcBAgEBAQYBCAEJAQcBBgEIAQcBBgEBAQgBGwAdAPgA+AAKAQQB+QAKAfgAGwD4AAQBCAEBAQoBAQEEAQoBCgELAQwBCAEKAQwBCAEMAQsBCAELAQ0BCAENAQkBCgEMAQsB+gAMAQoB+QD6AAoBCQEOAQ0BCQENAQ4BCQEPAQcBCQENAQ8BDQEOARABDQEQAQ8BCQERAQ4BCQENAQsB6wALAe4A6wARAQsBCQESAREBCwERARIB7gALAfoACQELARIB+gALAQwBAgEHARMB2gAUARUBFgHcABcBFAHcABYBFAEWARUB2QDcABQB6AAVARgB2gAVAegAGQEXARoBGwEcAeQAGwHkABgB4wDoAOQA3QDmAOAA4ADmAB0B6AAYAeQAHAHmAOQAHAEeAeYAHAEfAR4BHgEdAeYA2ACIANkAFgEVARcBFgEXARUB1wDaAOgA2QAUAdoA1wDYANoA3AAaARcB8wD0APcAXwD0ACABYwD0AF8A9AAdABwA9AAcACABXwAcABcAXwAgARwAFwAdABwAFwAcAB0AYwB7APcAYwD3APQAiAAaAdwAiAAhARoBiADcABoBGgEhASIBGQEaASIBPACKAEAAhgAhAYcAhwAhAYgAdQAjAYUAIQGFACMBIwEkASUBIQEjASYBIwElASYBIQEmASUBIQElASYBhgB3ACEBdwCFACEBJwElASQBIgEhASUBJAEoASkBJwEqASUBJAFyACsBLAFyAIQAcQAtAXIALQGEAHIALAGEAC4BIwFyACQBcAByACMBdQBwACMBKwFyAC8BLAEvAXIALAEuAS8BLQGDAIQAggCEAIMAggC/AIQAcQCDAC0BLwEwASkBJAErAS8BJAEvASgBKAEvASkBJwEkASkBKgExATIBKgEzATEBKgEyATEBMQEzATIBKQE0ATMBJwEpASoBKgEpATMBMwE0ATIBNQE2ATcBNwE2AboAOAE3AboAOQE6ATsBPAE3AcwANwE9AToBPgE1ATsBNQE5ATsBKQEwATQBPgE/ATUBPwEyATQBPAE9ATcBQAE2ATABNwE6ATkBNQE3ATkBLwEuAUABPgFBAT8BOAHMADcBOAG6AMwALwFAATABygC6AMwAygDMALoAPQHMAM0APAHMAD0BugA2AUIBNgEuAUIBugBCAbcANQE0ATABtwAuAUIBQgEuAUMBtwBCAUMBNQE/ATQBtwBCAS4BNQEwATYBuQC3AEMBtwC/AEMBtwBDAb8AQAEuATYBuQC3AL8AhABDAS4BhAC3AEMBhAC/ALcAuQC/ALcAuQBDAb8A"]];var Gg=`
attribute vec3 detail;
varying vec3 wp, N, data;
void main(){
  vec4 w=modelMatrix*vec4(position,1.);
  wp=position;
  N=normal;
  data=detail;
  gl_Position=projectionMatrix*viewMatrix*w;
}`,rs=`
varying vec3 wp;
uniform float travel, dawn, inverted;
uniform sampler2D noiseTex, slateMap;
uniform vec3 sunDir;
vec3 eye(){return cameraPosition*vec3(1.,inverted,1.);}
float sat(float x){return clamp(x,0.,1.);}
float bell(float x){return exp(-x*x);}
float hash2(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.005837))));}
float noise2(vec2 p){return texture2D(noiseTex,p).g;}
vec3 mist(vec3 p, vec3 rgb){
 vec3 ray=p-eye();
 float d=length(ray);
 float forward=max(0.,dot(ray/max(.001,d),sunDir));
 float v=exp(-d*mix(.025,.0165,dawn));
 // Layer high, cool air above the warmer low mist in the final exposure.
 v*=exp(-max(0.,d-18.)*.0053*smoothstep(.0,8.,p.y));
 vec3 tint=mix(vec3(.098,.145,.202),vec3(.463,.601,.719),dawn);
 tint+=vec3(.375,.253,.14)*pow(forward,34.)*dawn;
 tint+=vec3(.19,.106,.076)*(1.-dawn)*exp(-abs(p.y-2.)*.21)*smoothstep(8.,55.,d);
 return mix(tint,rgb,v);
}
`,Vg=rs+`
void main(){
 vec3 r=normalize(wp);
 float d=length(r-sunDir);
 float n=noise2(r.xz*.32+vec2(.1,r.y)*.56)+.41*noise2(vec2(r.x*.65,r.y*4.1));
 vec3 horizon=mix(vec3(.23,.32,.4),vec3(.048,.098,.146),smoothstep(-.05,.52,r.y));
 float nightCloud=noise2(r.xy*vec2(.28,1.6))*.6+.4*n;
 nightCloud+=.39*(noise2(r.xy*vec2(1.22,2.9))-.5);
 horizon+=vec3(.172,.149,.148)*(nightCloud-.43);
 horizon+=vec3(.163,.113,.084)*bell((r.y-.034)*9.);
 vec3 blue=mix(vec3(.934,.782,.64),vec3(.127,.294,.572),smoothstep(-.08,.34,r.y));
 blue=mix(blue,vec3(.895,.767,.732),smoothstep(.52,.99,n)*.36);
 blue+=vec3(1.,.6,.21)*(.294*exp(-4.8*d)+.58*exp(-18.*d));
 blue+=vec3(.39,.248,.155)*exp(-d*39.);
 blue=mix(blue,vec3(1.14,1.09,1.01),1.-smoothstep(.015,.024,d));
 vec3 c=mix(horizon,blue,dawn);
 gl_FragColor=vec4(c,1.);
}`,Hg=rs+nf,Wg=rs+`
uniform sampler2D summit;
varying vec3 N,data;
void main(){
 vec3 q=wp;
 vec3 baseN=normalize(N);
 vec3 axis=pow(abs(baseN),vec3(3.));
 axis/=max(.001,axis.x+axis.y+axis.z);
 float strata=noise2((q.xz+vec2(q.y,-q.y)*.66)*.063)-.5;
 vec2 uv=vec2(q.z+.17*q.x-.19*q.y,q.y+.175*q.z-.22*q.x)+vec2(.68,.36)*strata;
 vec3 block=texture2D(slateMap,uv*.157).rgb;
 vec3 chip=texture2D(slateMap,vec2(-uv.y+.37*q.x,uv.x)*.53).rgb;
 vec3 face=texture2D(slateMap,vec2(q.x+.17*q.y,q.y-.32*q.x)*.246+strata*.27).rgb;
 vec3 cap=texture2D(slateMap,q.xz*.42+strata*.11).rgb;
 vec3 stone=block*axis.x+cap*axis.y+face*axis.z;
 vec2 slope=(stone.xy-.5)*1.51+(chip.xy-.5)*.74;
 vec3 n=normalize(baseN+vec3(slope.x,slope.y,slope.x*.56));
 float exposure=.41+.63*data.y;
 float along=dot(n,normalize(vec3(.67,.54,-.41)));
 float facing=sat(.39+.73*along);
 float crack=smoothstep(.112,.68,stone.z*.93+.46*chip.z);
 float light=exposure*(.41+.67*crack)*(.49+stone.z*.75);
 float mass=step(.5,data.x)*(1.-step(1.5,data.x));
 float low=step(1.5,data.x);
 float bed=noise2(vec2(.12*q.z+.08*q.x,.147*q.y+strata*.094));
 float shelf=bell((q.y+.37*bed-.51)*1.5);
 float forest=sat(.41+.86*bed-.41*abs(n.x)-.26*abs(n.z))*low;
 vec3 stoneCold=vec3(.076,.106,.152),stoneLit=vec3(.415,.355,.326);
 vec3 c=mix(stoneCold,stoneLit,facing)*light;
 c=mix(c,mix(vec3(.032,.066,.041),vec3(.13,.18,.11),bed)*(.64+.62*facing),forest);
 c*=1.-.376*shelf;
 c+=vec3(.046,.081,.126)*smoothstep(1.,8.,q.y)*(.48+bed);
 // Snow collects in the shoulder gullies and on shallow rock ledges.
 float line=8.6+(bed-.5)*5.+(chip.z-.5)*2.78-1.65*data.z;
 // Reuse the project's alpine plate as mineral detail on actual relief.
 // Coordinates stop below the photographed skyline. No pasted sky.
 vec2 rock=vec2(.69+.136*sin(q.x*.097-.107*q.z+q.y*.014)+.078*strata,
               .105+.051*sin(q.y*.63+q.x*.23+q.z*.16)+.043*strata);
 rock.x=clamp(rock.x,.605,.861);
 rock.y+=.38*(rock.x-.706);
 vec3 sheet=texture2D(summit,rock).rgb;
 float fissure=sat((sheet.g-.233)*1.85);
 float catchment=sat(.21+.32*n.y+.27*strata+.28*(1.-data.y)+.5*fissure);
 float snow=mass*smoothstep(line-1.65,line+3.,q.y)*smoothstep(.49,.89,catchment);
 c*=mix(1.,.56+.78*fissure,mass);
 c=mix(c,mix(vec3(.38,.52,.71),vec3(1.,.876,.749),facing)*(.57+light*.49),snow);
 c+=vec3(.262,.292,.351)*mass*smoothstep(3.6,11.,q.y)*fissure;
 c+=mass*vec3(.174,.086,.037)*bell((q.y-line-3.)*.39)*facing*dawn;
 float wet=(1.-smoothstep(.01,.33,q.y))*(.41+.59*crack);
 vec3 v=normalize(eye()-q);
 float streak=pow(sat(dot(reflect(-v,n),sunDir)),18.);
 c*=1.-.49*wet;
 c+=vec3(.83,.69,.54)*wet*(.04+.57*streak);
 c+=vec3(.12,.166,.211)*mass*(1.-dawn)*smoothstep(.4,10.,wp.y);
 c*=.61+.39*dawn;
 float range=length(wp-eye());
 vec3 air=mist(wp,c);
 // Separate the distant ridges, retaining some weathered surface contrast.
 float haze=smoothstep(16.,88.,range);
 vec3 veil=mix(vec3(.147,.203,.273),vec3(.623,.722,.799),dawn);
 float forward=pow(sat(dot(-v,sunDir)),31.);
 veil+=vec3(.36,.193,.083)*forward*dawn;
 air=mix(air,mix(c*(.85+.24*light),veil,.124+.412*haze),mass*.88);
 gl_FragColor=vec4(air,1.);
}`,Xg=`
 varying vec2 v;varying float power;
 void main(){
   vec2 q=v*2.-1.;float r=length(q);
   float bloom=(exp(-r*4.94)*.78+exp(-r*r*74.)*.74)*(1.-smoothstep(.68,1.,r));
   float streak=exp(-abs(q.y)*92.-abs(q.x)*4.6);
   float halo=.19*exp(-r*2.86)*(1.-smoothstep(.54,1.,r));
   // Taller, pearly halation from the tungsten core.
   halo+=.22*exp(-dot(q*q,vec2(65.,34.)));
   gl_FragColor=vec4(vec3(1.,.551,.228)+vec3(.0,.145,.318)*exp(-r*r*99.),power*(bloom+.167*streak+halo));
 }`,qg=rs+`
 uniform sampler2D atlas;
 varying vec2 tex;
 varying vec3 variation;
 void main(){
   vec2 a=texture2D(atlas,tex).rg;
   if(a.r<.284)discard;
   float grass=variation.z;
   float key=sat(.063+1.12*a.g+.27*variation.y+.16*variation.x);
   float edge=pow(max(0.,dot(normalize(wp-eye()),sunDir)),9.)*dawn;
   vec3 cold=mix(vec3(.007,.022,.036),vec3(.067,.116,.11),variation.x);
   vec3 warm=mix(vec3(.116,.184,.128),vec3(.283,.28,.145),variation.x*variation.x+.21*grass);
   vec3 c=mix(cold,warm,key*key);
   c*=.65+.7*noise2(wp.xz*.077+wp.y*.038);
   c*=.62+.53*variation.y;
   c+=vec3(.21,.129,.057)*edge*key*key*(.51+.66*variation.y);
   c+=vec3(.036,.087,.147)*(1.-dawn)*key;
   gl_FragColor=vec4(mist(wp,c),1.);
 }`,Qg=rs+`
 varying vec3 N;
 void main(){
   vec3 n=normalize(N);
   vec3 viewDir=normalize(eye()-wp);
   float rim=pow(1.-abs(dot(n,viewDir)),2.);
   float shine=pow(abs(dot(n,vec3(.68,.29,.66))),4.);
   vec3 bronze=mix(vec3(.254,.092,.03),vec3(.828,.375,.101),shine);
   gl_FragColor=vec4(bronze+vec3(.92,.716,.462)*rim,.72);
 }`,Yg=rs+`
uniform sampler2D mirror;
uniform vec2 pixels;
uniform float clockPos;
uniform vec3 subject;
vec3 wetReflection(vec2 p,vec2 dy){
 vec2 u=gl_FragCoord.xy/pixels;
 vec2 m=clamp(u+dy,.004,.996);
 vec3 reflected=texture2D(mirror,m).rgb;
 reflected+=texture2D(mirror,clamp(m+dy*.84,.003,.997)).rgb;
 reflected+=texture2D(mirror,clamp(m-dy*.39,.003,.997)).rgb;
 reflected*=.333;
 float fleck=texture2D(noiseTex,p*vec2(.074,.224)).r;
 reflected*=.89+.24*fleck;
 return reflected;
}
vec3 onLake(vec2 p,vec3 dir,float dist,float f,float damp){
 vec2 uv=p*vec2(.17,.236);
 float t=clockPos*6.4;
 vec2 noise=texture2D(noiseTex,uv*vec2(.64,1.)+vec2(.0,t*.035)).rg-.5;
 vec2 swell=texture2D(noiseTex,uv*vec2(.066,.268)-vec2(0.,t*.023)).gr-.5;
 float wave=sin(p.x*4.4+p.y*11.-t)+.78*sin(p.y*19.+p.x*1.16+t*.54)+swell.x*2.;
 vec2 ring=p-vec2(.58,-69.);
 float rr=length(ring);
 float spread=max(0.,(travel-.79)*29.);
 float pulse=sin((rr-spread)*18.)*bell((rr-spread)*1.55)*smoothstep(.0,.72,spread);
 float choppy=noise2(vec2(.198*p.x,.84*p.y+t*.082));
 float capillary=texture2D(noiseTex,p*vec2(.172,.589)+vec2(0.,t*.004)).g-.5;
 vec2 waveWarp=vec2(wave*.0019+capillary*.014,.0035*wave+.031*noise.y+.025*(choppy-.5))+swell*.017+ring/max(.1,rr)*pulse*.021;
 vec2 dy=waveWarp*damp;
 vec3 reflected=wetReflection(p,dy);
 float sunRay=dot(sunDir,normalize(vec3(dir.x,-dir.y,dir.z)+vec3(dy.x*.96,dy.y*2.,0.)));
 float glitter=pow(max(.0,sunRay),468.)*(.186+2.1*smoothstep(.74,1.9,wave+noise.y+.95*capillary));
 glitter+=pow(max(0.,sunRay),80.)*.48*smoothstep(.15,.44,capillary);
 vec3 water=vec3(.027,.098,.149)*(.77+.54*swell.y)+reflected*(.34+.57*f*f);
 water+=vec3(.128,.181,.24)*.23*noise2(p*vec2(.095,.85));
 water+=vec3(1.,.688,.372)*glitter;
 water+=vec3(.54,.71,.84)*.116*smoothstep(.75,1.9,wave)*smoothstep(.3,1.,f);
 water=mix(water,vec3(.581,.659,.69),smoothstep(19.,91.,dist)*.66);
 return water;
}
vec3 onStreet(vec2 p,vec3 dir,float dist,float f,float damp){
 // Wet setts stay fixed in world space. Only water slopes and rain move.
 vec2 macro=texture2D(noiseTex,p*vec2(.061,.098)).rg;
 vec2 grit=texture2D(noiseTex,p*vec2(.437,.55)).rg;
 vec2 frost=texture2D(slateMap,p*vec2(.383,.411)).rg-.5;
 vec2 tiles=p*vec2(2.88,4.04);
 tiles.y+=.18*(grit.g-.5)+frost.y*.118+.056*sin(p.x*1.32+p.y*1.52);
 tiles.x+=.143*(grit.y-.5)+.139*frost.x+.146*sin(p.x*3.+p.y)+.16*noise2(.13*p);
 tiles.x+=floor(tiles.y)*.5+.04*(macro.r-.5)+.32*hash2(vec2(floor(tiles.y),4.));
 vec2 cell=fract(tiles)-.5;
 vec2 widths=fwidth(tiles);
 float clear=1.-smoothstep(.09,.7,widths.y);
 vec2 turn=abs(cell)*2.;
 float edge=max(turn.x,turn.y)+.11*min(turn.x,turn.y)*min(turn.x,turn.y);
 float bevel=smoothstep(.63,.994,edge);
 float crack=smoothstep(.91-widths.y*.27,.985+widths.y*.28,edge)*clear;
 vec2 block=vec2(hash2(floor(tiles)),hash2(floor(tiles).yx*1.718))-.5;
 float surface=macro.y+.275*(grit.y-.5)+.15*(macro.r-.5)+.094*block.y;
 float puddle=smoothstep(.515,.635,surface+.11*bell((abs(p.x)-3.92)*3.2));
 float rough=(1.-.936*puddle)*clear;
 vec2 slope=.54*frost+.37*block+.24*(grit-.5)+cell*bevel*.71;
 vec2 roadWarp=(.043+.957*rough)*slope*vec2(.061,.198);
 roadWarp+=vec2(.0018,.0085)*(macro-.5)+.0024*(grit-.5);
 // A few rain crowns freeze in the pools, then resume under the arch.
 vec2 cells=p*vec2(1.17,1.46);
 vec2 key=floor(cells);
 float phase=hash2(key);
 vec2 dd=fract(cells)-(.24+.48*vec2(phase,hash2(key.yx+11.)));
 float rad=length(dd);
 float speed=.77*smoothstep(.28,.442,travel)+1.27*smoothstep(.509,.64,travel);
 float life=fract(phase*5.55+speed);
 float crown=bell((rad-life*.242)*46.)*(1.-life)*smoothstep(.05,.19,life)*puddle*clear;
 roadWarp+=dd*crown*vec2(.079,.205);
 vec3 reflected=wetReflection(p,roadWarp*damp);
 // Specular streaks in the direction of the wet lane, from the same
 // positions and spacing as the lanterns in the reflected geometry.
 float spec=0., wash=0.;
 vec3 cam=eye();
 for(int i=0;i<2;i++){
   float s=float(i)*2.-1.;
   float x=s*4.17;
   float nearest=mod(p.y+16.2-float(i)*2.85+3.06,6.12)-3.06;
   wash+=1./(1.+.35*(x-p.x)*(x-p.x)+.31*nearest*nearest);
   float ratio=cam.y/(cam.y+3.61);
   float target=cam.z+(p.y-cam.z)/max(.1,ratio);
   float id=clamp(floor((target+16.2-float(i)*2.85)/6.12+.5),-5.,0.);
   float z=-16.2+6.12*id+float(i)*2.85;
   vec3 L=vec3(x,3.61,z)-wp;
   vec3 H=normalize(normalize(L)-dir);
   vec2 diff=H.xz-.096*slope*rough;
   float R=dot(diff,diff);
   float along=length(L);
   float visibility=1.-smoothstep(15.,35.,along);
   float a=.00067+rough*.0037;
   spec+=visibility*(.39*pow(a/(a+R),2.)+.103/(1.+23.*R));
 }
 float joint=1.-crack*(.57-.533*puddle);
 float mottling=1.+(.36*block.x+.27*grit.x+.44*frost.x-.121)*rough;
 float film=.326+.352*f+.371*puddle;
 vec3 stone=vec3(.061,.079,.103)*(.74+.31*grit.r+.25*bevel*rough);
 vec3 road=(stone+reflected*film*(.85+.52*reflected))*mottling;
 road+=vec3(1.,.617,.321)*(.146*wash*(.6+grit.y)+spec*(.6+grit.r));
 // Cool spill from the display and soft pools at each threshold.
 float pane=.53+.37*cos((p.y+15.)*2.655);
 road+=vec3(.197,.137,.093)*bell((abs(p.x)-4.31)*.766)*(.32+pane)*(.74+grit.r)*(.41+.68*puddle);
 road*=joint*(.96+.16*rough*bevel);
 // Gutter grooves cut into the two side strips.
 float gutter=abs(abs(p.x)-4.16);
 float drain=step(gutter,.117)*step(abs(fract(p.y/5.2)-.5),.064);
 road*=1.-drain*.82*smoothstep(.35,.46,abs(fract(p.y*12.)-.5))*clear;
 road+=vec3(.93,.697,.386)*bell((abs(p.x)-4.19)*8.)*.041;
 road=mix(road,vec3(.163,.216,.272),smoothstep(6.,46.,dist)*.38);
 road+=vec3(.113,.141,.16)*crown;
 return road;
}
void main(){
 vec2 p=wp.xz;
 vec3 dir=normalize(wp-eye());
 float dist=length(wp-eye());
 float poolEdge=-p.y+.94*noise2(.21*p)+.62*noise2(.62*p)-.38+.114*p.x;
 float lake=smoothstep(43.,51.,poolEdge);
 float f=1.-abs(dir.y);
 float damp=mix(1.,.27,smoothstep(6.,45.,dist));
 vec3 road=vec3(0.),water=vec3(0.);
 if(lake<1.)road=onStreet(p,dir,dist,f,damp);
 if(lake>0.)water=onLake(p,dir,dist,f,damp);
 vec2 gap=(p-subject.xz)*vec2(.91,.59);
 float penumbra=exp(-1.18*dot(gap,gap))*exp(-abs(subject.y-1.)*.73);
 gl_FragColor=vec4(mix(road,water,lake)*(1.-.32*penumbra),1.);
}`;function lf(i,e,t,n,s){let r=new ai,a=new _n,o=new _n,c=new _n;r.add(a),a.add(o,c);let l=new Jt(1,1,{depthTexture:new Ii(1,1,Jn),minFilter:Pn,generateMipmaps:!0}),h=new Jt(1,1),f={...t,inverted:{value:1},pixels:{value:new nt},mirror:{value:h.texture},clockPos:{value:0}};function d(j,Se=Gg,ke={}){return new Bt({uniforms:f,vertexShader:Se,fragmentShader:j,side:Lt,...ke})}let p=new pt(new di(138,24,16),d(Vg,"varying vec3 wp;void main(){wp=position;wp.y*=sign(modelMatrix[1][1]);gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);}",{depthWrite:!1,side:Lt}));p.renderOrder=-8,p.frustumCulled=!1,a.add(p);let g=new Zt(70,166,s?34:57,s?82:127);g.rotateX(-Math.PI/2),g.translate(0,0,-73);let v=new pt(g,d(Yg,`
 varying vec3 wp;uniform float clockPos;
 void main(){wp=position;float h=clockPos*6.4;
 wp.y+=smoothstep(47.,51.,-wp.z)*(.026*sin(wp.x*1.7+wp.z*1.16+h)+.019*sin(.93*wp.x-1.74*wp.z+h*.56));
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`));r.add(v),f.campaign={value:n("media/apres/paris.webp")};let m=s?"-sm.webp":".webp";f.summit={value:n("media/ridge.webp")},f.stores={value:n("media/apres/shops"+m)},f.rooms={value:n("media/apres/elevation"+m)};let u=document.createElement("canvas");u.width=768,u.height=384;let S=u.getContext("2d");S.fillStyle="black",S.fillRect(0,0,768,384),S.textAlign="center",S.textBaseline="middle",S.fillStyle="#fff",S.font="54px Times New Roman",["A P R \xC8 S   L A   P L U I E","C A F \xC9   D U   L A C","F L E U R I S T E","M A I S O N   D E   S O I E"].forEach((j,Se)=>S.fillText(j,384,48+Se*96)),f.signage=t.signage??{value:new ys(u)};let T=47835,_=()=>(T=T*16807%2147483647)/2147483647;function b(j,Se){let ke=[],C=[],Ie=[];function me(he,Ee,Ae,Pe=0,w=0,x=0){return Ie.push(Pe,w,x),ke.push(he,Ee,Ae),ke.length/3-1}function ce(he,Ee,Ae,Pe,w,x){let U=me(...he,w,x);me(...Ee,w,x),me(...Ae,w,x),me(...Pe,w,x),C.push(U,U+1,U+2,U,U+2,U+3)}function de(he,Ee,Ae,Pe,w,x,U=0,q=0){let ie=he-Pe*.5,Y=he+Pe*.5,xe=Ee-w*.5,te=Ee+w*.5,K=Ae-x*.5,be=Ae+x*.5;ce([ie,xe,be],[Y,xe,be],[Y,te,be],[ie,te,be],U,q),ce([Y,xe,K],[ie,xe,K],[ie,te,K],[Y,te,K],U,q),ce([Y,xe,be],[Y,xe,K],[Y,te,K],[Y,te,be],U,q),ce([ie,xe,K],[ie,xe,be],[ie,te,be],[ie,te,K],U,q),ce([ie,te,be],[Y,te,be],[Y,te,K],[ie,te,K],U,q),ce([ie,xe,K],[Y,xe,K],[Y,xe,be],[ie,xe,be],U,q)}function We(){let he=new Ut;he.setAttribute("position",new vt(ke,3)),he.setAttribute("detail",new vt(Ie,3)),he.setIndex(C),he.computeVertexNormals();let Ee=new pt(he,d(Se));return j.add(Ee),Ee}return{box:de,point:me,idx:C,quad:ce,pack:We}}let E=b(o,Hg),{box:R,quad:L,pack:M}=E,A=[],I=(j,Se,ke,C)=>A.push(j,Se,ke,C),N=b(o,rs+sf),O=rf(E,N,_,I,s),V=N.pack();V.material.transparent=!0,V.material.depthWrite=!1,V.material.forceSinglePass=!0,V.renderOrder=1;for(let j of[-1,1])R(9.5*j,5.6,-46.5,10,11.2,2.35,0,.4),R(j*4.65,1.62,-46.5,.47,3.24,2.41,0,.54),R(j*4.39,.367,-46.5,.136,.47,2.49,0,.56),R(j*4.373,.62,-46.5,.147,.063,2.49,4,.64),R(j*4.389,3.133,-46.5,.129,.097,2.438,0,.87),R(j*4.37,3.191,-46.5,.074,.021,2.435,5,.46),R(j*4.449,1.91,-47.621,.351,3.82,.253,0,.67),R(j*4.73,1.61,-45.16,.61,3.22,.37,0,.83),R(j*4.76,3.193,-45.18,.84,.167,.58,0,.62),R(j*4.77,.31,-45.02,.86,.62,.6,0,.46),R(j*4.412,1.66,-45.162,.033,3.1,.046,5,.56),R(j*5.58,4.81,-45.22,.541,9.62,.46,0,.751),R(j*5.58,3.39,-44.86,.164,.77,.19,12),R(j*5.58,3.51,-44.742,.124,.564,.078,5,.86),I(j*5.58,3.51,-44.61,2.64);let P=(j,Se,ke=4.5)=>[Math.cos(Math.PI*j/32)*ke,3.23+Math.sin(Math.PI*j/32)*ke,Se];for(let j=0;j<32;j++){let Se=P(j,-45.32),ke=P(j+1,-45.32);L(Se,ke,[ke[0],11.2,Se[2]],[Se[0],11.2,Se[2]],0,.16),L(Se,ke,P(j+1,-47.68),P(j,-47.68),0,.28);let C=(Ie,me,ce,de,We,he)=>{L(P(j,Ie,me),P(j+1,Ie,me),P(j+1,ce,de),P(j,ce,de),We,he)};C(-45.32,4.47,-45.04,4.47,4,.64),C(-45.28,4.46,-45.229,4.464,5,.45),C(-45.04,4.47,-44.99,4.55,0,.87),C(-44.99,4.55,-44.99,4.996,0,.413+.34*(j%2)),C(-44.99,4.996,-45.32,4.996,3,.4),C(-45.155,5.031,-45.155,5.123,0,.72),j%8===3&&I(...P(j+.43,-44.906,4.54),.85)}for(let j=-12;j<=12;j++)R(j*.53,9.83,-45.237,.067,2.16,.12,0,.276);for(let j of[8.53,8.71,10.87])R(0,j,-45.15,15,.135,.58,0,.57);R(0,8.01,-45.02,.52,.93,.74,0,.79),R(0,11.24,-46.5,29,.31,2.56,3),M();function B(j,Se,ke,C,Ie={}){let me=new Pi().copy(new Zt(1,1));me.setAttribute("root",new Yn(new Float32Array(Se),4)),me.instanceCount=Se.length/4;let ce=new pt(me,d(C,ke,Ie));j.add(ce),ce.frustumCulled=!1,j===o&&(ce.renderOrder=2)}B(o,A,`attribute vec4 root; varying vec2 v;varying float power;
 void main(){v=uv;vec4 mv=viewMatrix*modelMatrix*vec4(root.xyz,1.);
 // Bring the glow ahead of the metal frame to avoid a black cutout
 // down the middle of a lamp seen from the side.
 mv.z+=min(.185,.061*root.w);
 power=smoothstep(.3,2.,-mv.z)*mix(.225,.774,smoothstep(.58,2.43,root.w));mv.xy+=root.w*position.xy;gl_Position=projectionMatrix*mv;}`,Xg,{transparent:!0,depthWrite:!1,blending:is,forceSinglePass:!0});let Q=b(c,Wg),F=[],X=al[s?0:1].map(j=>Uint8Array.from(atob(j),Se=>Se.charCodeAt(0))),Z=X[0],oe=new Uint16Array(X[1].buffer);function se(j,Se,ke,C,Ie,me){let ce=.91*Math.sin(ke*25.34+j),de=Math.sin(ce),We=Math.cos(ce),he;for(let Ae=0;Ae<Z.length;Ae+=3){let Pe=Z[Ae]/255-.5,w=Z[Ae+1]/255,x=Z[Ae+2]/255-.5,U=Q.point(j-Math.sign(j)*(x*C*We+Pe*me*de),Se+(w-.38)*Ie,ke+Pe*me*We-x*C*de,0,.91,0);Ae||(he=U-1)}let Ee=j<0?2:1;for(let Ae=0;Ae<oe.length;Ae+=3)Q.idx.push(he+1+oe[Ae],he+1+oe[Ae+Ee],he+1+oe[Ae+3-Ee])}let He=af({rocks:Q,ledge:se,plant:(j,Se,ke,C,Ie)=>{let me=Ie??(_()<.08?2:[0,1,3][Math.floor(_()*3)]);F.push(j,Se,ke,(me+1)*20+C)},mobile:s,random:_}),Ke=F.filter((j,Se)=>Se%4===3&&j<100).length+He.length,ne=b(c,rs+`
   varying vec3 data;
   uniform sampler2D atlas;
   void main(){
     vec3 tone=vec3(.052,.045,.042);
     if(data.z>0.){
       vec2 a=texture2D(atlas,data.xy).rg;
       if(a.r<.44)discard;
       float key=a.g*(.66+.47*data.z);
       float edge=pow(max(0.,dot(normalize(wp-eye()),sunDir)),9.)*dawn;
       tone=mix(vec3(.011,.028,.033),vec3(.167,.256,.163),key)*(.64+.6*noise2(wp.xz*.23));
       tone+=vec3(.189,.127,.067)*edge*key;
     }
     gl_FragColor=vec4(mist(wp,tone),1.);
   }`);for(let[j,Se,ke,C]of He){let Ie=_()*Math.PI,me=(_()-.5)*C*.105;ne.box(j,Se+.31*C,ke,.014*C,.72*C,.014*C);let ce=s?4:6;for(let de=0;de<ce;de++){let We=Ie+2*Math.PI*de/ce,he=C*(.192+.13*_()),Ee=.23+.79*_(),Ae=[0,1,3][Math.floor(_()*3)],Pe=_()<.5?-1:1,w=C*(.88+_()*.135),x=0;for(let U=0;U<4;U++){let q=U/3,ie=Se+(q-.044)*w,Y=me*q*q,xe=(Ae+.5)*.25,te=.506+.488*q,K=he*(.91+.13*_()),be=We+.32*q,fe=ne.point(j+Y,ie,ke,xe,te,Ee);ne.point(j+Y+K*Math.sin(be),ie-C*.047,ke+K*Math.cos(be),xe+Pe*.121,te,Ee),U&&ne.idx.push(x,x+1,fe,fe,x+1,fe+1),x=fe}}}ne.pack(),Q.pack(),f.atlas={value:n(s?"media/firs-sm.webp":"media/firs.webp")},B(c,F,`attribute vec4 root;varying vec3 wp,variation;varying vec2 tex;
 uniform float travel;
 void main(){
 float h=mod(root.w,20.);float tile=floor(root.w/20.)-1.;
 float grass=step(3.5,tile);
 float seed=fract(17.17*root.x+root.z*9.31);
 float lean=(seed-.5)*.18+sin(root.z*.48+travel*10.)*(.008+grass*.088);
 variation=vec3(seed,uv.y,grass);
 wp=root.xyz;wp.y+=uv.y*h;
 float offset=position.x*h*(.348+.186*seed+grass*.912);
 wp.x+=offset+lean*h*uv.y*uv.y;
 wp.z+=(seed-.5)*offset*.81;
 vec2 local=.008+uv*.984;
 if(fract(seed*23.)<.5)local.x=1.-local.x;
 tex=grass>.5 ? vec2((tile-4.+local.x)*.5,.5*local.y) : vec2((tile+local.x)*.25,.5+.5*local.y);
 gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(wp,1.);
 }`,qg);let re=new yt,_e=new pt(new fi(1.56,1.97,.843,2,2,2),d(Qg,`varying vec3 wp,N;
 void main(){
 wp=(modelMatrix*vec4(position,1.)).xyz;wp.y=-wp.y;
 N=mat3(modelMatrix)*normal;N.y=-N.y;
 gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);
 }`,{side:zn,transparent:!0,depthWrite:!1}));_e.matrixAutoUpdate=!1,a.add(_e),f.subject={value:new z};function ze(j,Se,ke,C,Ie=!1){let me=Ie?1:Math.min(s?.79:.89,Math.sqrt((s?322e3:112e4)/(Se*ke))),ce=Math.max(1,Math.round(Se*me)),de=Math.max(1,Math.round(ke*me));l.setSize(ce,de),h.setSize(Math.max(1,Math.floor(ce*.53)),Math.max(1,Math.floor(de*.53))),f.pixels.value.set(ce,de),f.clockPos.value=j;let We=-e.position.z;o.visible=We<48.7,c.visible=!0;let he=i.getRenderTarget(),Ee=i.autoClear;i.getViewport(re);try{i.autoClear=!0,v.visible=!1,_e.visible=j>.393,_e.matrix.copy(C),_e.matrixWorldNeedsUpdate=!0,f.subject.value.setFromMatrixPosition(C),f.inverted.value=-1,a.scale.y=-1,i.setRenderTarget(h),i.render(r,e),v.visible=!0,_e.visible=!1,a.scale.y=1,f.inverted.value=1,i.setRenderTarget(l),i.render(r,e)}finally{i.setRenderTarget(he),i.setViewport(re),i.autoClear=Ee}}return{signs:O,draw:ze,ready:()=>!!(f.summit.value.image&&f.stores.value.image&&f.rooms.value.image&&f.campaign.value.image&&f.atlas.value.image&&f.slateMap.value.image),warm:()=>i.compileAsync(r,e),image:l.texture,depth:l.depthTexture,height:()=>l.height,stats:()=>({w:l.width,h:l.height,street:o.visible,valley:c.visible,trees:Ke,timber:He.length})}}var ao=new z;function Zn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;ao.copy(e),ao[n]=0,ao.normalize();let l=.5*a/(a+o),h=1-ao.angleTo(i)/c;return Math.sign(ao[t])===1?h*l:o/(a+o)+l+l*(1-h)}var vr=class i extends fi{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new z,l=new z,h=new z(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,g=f.length/6,v=new z,m=.5/a;for(let u=0,S=0;u<f.length;u+=3,S+=2)switch(c.fromArray(f,u),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[u+0]=h.x*Math.sign(c.x)+l.x*r,f[u+1]=h.y*Math.sign(c.y)+l.y*r,f[u+2]=h.z*Math.sign(c.z)+l.z*r,d[u+0]=l.x,d[u+1]=l.y,d[u+2]=l.z,Math.floor(u/g)){case 0:v.set(1,0,0),p[S+0]=Zn(v,l,"z","y",r,n),p[S+1]=1-Zn(v,l,"y","z",r,t);break;case 1:v.set(-1,0,0),p[S+0]=1-Zn(v,l,"z","y",r,n),p[S+1]=1-Zn(v,l,"y","z",r,t);break;case 2:v.set(0,1,0),p[S+0]=1-Zn(v,l,"x","z",r,e),p[S+1]=Zn(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),p[S+0]=1-Zn(v,l,"x","z",r,e),p[S+1]=1-Zn(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),p[S+0]=1-Zn(v,l,"x","y",r,e),p[S+1]=1-Zn(v,l,"y","x",r,t);break;case 5:v.set(0,0,-1),p[S+0]=Zn(v,l,"x","y",r,e),p[S+1]=1-Zn(v,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var ot=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},xr=(i,e,t)=>i+(e-i)*t,ll=`
uniform sampler2D plate;
uniform float night,sun,travel,amount,aspect,portrait,cloud,dawn,opening;
uniform vec2 center,star,resolution;
uniform vec3 sunDir;
uniform float yOffset;
varying vec2 st;
vec3 shoulder(vec3 c){
 vec3 high=max(c-vec3(.765),vec3(.0));
 return c+(high/(1.+high*3.48)-high);
}
float G(float x){return exp(-x*x);}
float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.005837))));}
float grain(){return hash(floor(gl_FragCoord.xy))-.5;}
vec2 frameUV(){return (gl_FragCoord.xy-vec2(0.,yOffset))/resolution;}
vec3 cityLight(vec2 s){return texture2D(plate,clamp(s,vec2(.002),vec2(.998))).rgb;}
vec3 cyc(vec2 uv){
 vec2 pos=(uv-center)*vec2(aspect,1.);
 float line=pos.x+.31*pos.y;
 float shaft=smoothstep(-.35,.08,line+.064)*(1.-smoothstep(.09,.6,line));
 vec3 c=vec3(.023,.017,.018)+vec3(.51,.264,.125)*shaft*.81+
 vec3(.62,.34,.142)*exp(-length(pos*vec2(1.54,.96)-vec2(.1,.02))*2.9);
 c+=vec3(.48,.36,.25)*G((line-.264)*10.)*smoothstep(.0,.7,uv.y);
 c+=vec3(.38,.24,.13)*G((line+.27)*21.)*.45;
 // Light transmitted through the amber base, cut by a narrow flag.
 float arc=pos.x-.053+pos.y*(.29+.12*pos.y)+.055*sin(travel*7.);
 float roll=.48+.52*G((pos.y+.09)*3.);
 c+=vec3(.36,.132,.052)*roll*(.54*G(arc*9.)+.16*G((arc+.047)*24.));
 c*=1.-.31*G((arc-.162)*8.1);
 c+=vec3(.105,.134,.206)*G((pos.x-.31)*6.)*G((pos.y-.19)*3.3);
 c*=.52+.48*smoothstep(-.12,.54,uv.y);
 c=shoulder(c);
 return c;
}
vec3 lightbox(vec3 ray){
 float a=atan(ray.x,ray.z)+travel*.72;
 float h=ray.y;
 float left=G((a+1.31)*3.2)*.48+G((a+1.41)*48.)+.7*G((a+1.18)*64.);
 float right=G((a-1.54)*2.9)*.52+G((a-1.65)*21.)*1.25;
 float seam=G((a-.41)*24.)+G((a+.32)*42.)*.22;
 float roof=G((h-.92)*6.)+.58*G((h-.55)*35.);
 float strip=.49*G((a-2.7)*8.)+.37*G((a+2.5)*7.)+.45*G((h+.49)*29.);
 vec3 rim=mix(vec3(1.,.69,.43),vec3(.75,.87,1.),sun);
 vec3 c=vec3(.047,.032,.022)+rim*(left+roof*.65+strip*1.12)
   +vec3(1.,.91,.74)*(right+.76*seam);
 if(opening>.0){
  vec3 surrounding=textureLod(plate,vec2(.5+.465*sin(a),.5+h*.456),1.45).rgb;
  c=mix(c,c*.62+surrounding*.95,opening);
  c+=vec3(1.,.825,.517)*pow(max(.0,dot(ray,sunDir)),106.)*sun*1.78;
 }
 return c;
}`,Jg=ll+ef+`
void main(){
 vec2 uv=st;
 vec3 c=cyc(uv);
 if(opening>0.){
   vec3 w=expose(uv);
   // A subtle local exposure adjustment keeps the copy legible across bright windows.
   float flag=(1.-smoothstep(.18,.48,uv.x))*G((uv.y-.49)*2.6);
   w*=1.-.295*flag*night*(1.-portrait)*smoothstep(.386,.436,travel);
   c=mix(c,w,opening);
 }
 c*=1.-.32*pow(length(uv-.5),1.36);
 c*=1.-.4*smoothstep(.8,.995,uv.y);
 gl_FragColor=vec4(c+.013*grain(),amount);
}`,cf=`
varying vec3 localP,wp,N;
varying vec2 st;
void main(){
 localP=position;st=uv;
 vec4 w=modelMatrix*vec4(position,1.);
 wp=w.xyz;
 N=normalize((vec4(normalMatrix*normal,0.)*viewMatrix).xyz);
 gl_Position=projectionMatrix*viewMatrix*w;
}`,Zg=ll+`
varying vec3 localP,wp,N;
uniform float metal;
uniform mat3 toBottle;
uniform vec3 surfaceUp;
uniform float slosh;
vec3 disperse(vec2 uv,vec2 ray){
 vec2 u=uv+ray;
 vec3 trans=textureLod(plate,u,1.37).rgb;
 #ifndef COARSE
 trans.r=textureLod(plate,u-ray*.016,1.37).r;
 trans.b=textureLod(plate,u+ray*.018,1.37).b;
 #endif
 return mix(cyc(u),trans,opening);
}
// Intersection of the refracted ray with the inner glass cavity.
vec2 inside(vec3 pos,vec3 dir,vec3 bounds){
 vec3 inv=mix(vec3(-1.),vec3(1.),step(0.,dir))/max(abs(dir),vec3(.0001));
 vec3 a=(-bounds-pos)*inv,b=(bounds-pos)*inv;
 vec3 low=min(a,b),high=max(a,b);
 return vec2(max(max(low.x,low.y),low.z),min(min(high.x,high.y),high.z));
}
void main(){
 vec3 n=normalize(N),v=normalize(cameraPosition-wp);
 vec3 reflected=reflect(-v,n);
 float cosV=clamp(abs(dot(n,v)),.0,1.);
 vec2 uv=frameUV();
 vec3 gold=vec3(1.,.716,.428),soft=vec3(1.,.94,.81);
 vec3 rgb;
 if(metal>0.){
   float lines=localP.y*720.+localP.x*31.;
   float cut=sin(lines)*.009*(1.-smoothstep(1.1,4.4,fwidth(lines)));
   vec3 sheen=lightbox(normalize(reflected+vec3(0.,cut,0.)));
   float fres=pow(1.-cosV,3.);
   rgb=vec3(.075,.048,.032)+mix(gold,soft,.51*sun)*(sheen*1.08+cut+grain()*.022)+soft*.42*fres;
   rgb+=gold*G((n.y-.99)*12.)*.19;
   float stripe=G((dot(reflected,vec3(.88,.0,.45))+.52)*5.);
   rgb+=stripe*vec3(.106,.12,.137);
   if(metal>1.5)rgb*=.095;
 }else{
   vec3 env=lightbox(reflected);
   vec3 refracted=refract(-v,n,1./1.515);
   vec3 ray=normalize(toBottle*refracted);
   vec3 p=localP;
   vec2 path=inside(p-vec3(0.,.025,0.),ray,vec3(.717,.881,.359));
   float dist=max(0.,path.y-max(.0,path.x));
   vec3 hit=p+ray*max(.0,path.x);
   vec3 e=abs(hit-vec3(0.,.025,0.))/vec3(.717,.881,.359);
   float wall=min(e.x,e.z);
   float bevel=length(max(vec2(wall,e.y)-vec2(.79,.82),vec2(0.)));
   float roundness=1.-smoothstep(.199,.241,bevel);
   float rim=G((bevel-.192)*96.)+G((p.y+.869)*59.)+.71*G((p.y-.924)*71.);
   float vertical=dot(surfaceUp,hit);
   float touch=pow(clamp(wall,0.,1.),9.);
   float level=.704+.014*touch+.013*sin(hit.x*9.+hit.z*8.+travel*55.)*slosh;
   float line=vertical-level;
   float fill=1.-smoothstep(-.005,.005,line);
   float dy=dot(surfaceUp,ray);
   float reach=dist*dy;
   float front=smoothstep(-.012,.012,dist-.015)*roundness;
   float exitRay=clamp(-line/(sign(dy)*max(.00001,abs(dy))+.000001),.0,dist);
   float submerged=dy>0.?exitRay:dist-exitRay;
   float depth=mix(submerged,dist*fill,.67)*front;
   vec3 internal=p+ray*path.y;
   float base=1.-smoothstep(-.946,-.825,p.y);
   float foot=G((p.y+.925)*42.);
   vec2 warp=(mat3(viewMatrix)*(refracted+v)).xy;
   vec2 bent=(warp*(.101+.127*dist)+vec2(internal.x*.019,internal.y*.014)+.068*n.xy*base)/vec2(aspect,1.);
   vec3 pass=disperse(uv,bent);
   // The shadow of the dip tube is visible in the clear glass.
   float stem=G((hit.x+.016+.083*hit.y+.034*sin(hit.y*3.9))*118.)*smoothstep(-.82,-.71,hit.y);
   pass*=1.-.134*stem*front;
   float lens=G((p.x+.34-.23*sin(travel*11.)+p.z*.18)*2.69);
   float highlight=G((p.x-.48+.1*p.y)*14.)+.48*G((p.y+.69)*8.);
   float lightwell=clamp(.73+.32*lens+.31*highlight-.21*(wall+base),.0,1.5);
   float heel=G((p.y+.917)*43.);
   float side=length((toBottle*n).xy);
   float stripe=G((wall-.89)*19.)*front;
   vec3 absorb=exp(-vec3(.66,1.47,2.84)*depth);
   vec3 scatter=(1.-exp(-2.88*depth))*vec3(.586,.224,.049)*lightwell;
   vec3 back=pass*(.72-.28*base)+vec3(.098,.061,.031)+gold*(.079+.06*lens);
   back+=soft*(.11*stripe+.065*heel);
   back+=gold*.087*G((p.z-.18)*11.)*side;
   rgb=back*absorb+scatter;
   float lower=G((p.y+.81)*17.);
   rgb*=1.-.28*G((p.y+.864)*46.)-.25*G((p.y+.94)*64.);
   rgb+=vec3(1.,.55,.176)*(.28*lower+.126*highlight)*front*fill;
   rgb*=1.-.27*stripe-.24*G((wall-.975)*42.);
   rgb+=gold*.154*G((wall-.818)*24.)*front*fill;
   rgb+=soft*(.18*foot+.245*rim*front+.145*G((wall-.957)*54.)*front);
   float border=G((line+.003)*269.)+.33*G((line+.021)*124.);
   rgb+=soft*border*.65*front;
   float meniscus=abs(fill-(1.-smoothstep(-.01,.01,line+reach)));
   rgb+=gold*.13*meniscus*front;
   float fres=.042+.958*pow(1.-cosV,5.);
   rgb=mix(rgb,env,min(.96,fres+.063+.143*base));
   rgb+=soft*.21*G((p.x+.45-.91*sin(travel*6.7)+.048*p.y)*33.);
   rgb+=gold*.12*G((p.x+.45-.91*sin(travel*6.7)+.05*p.y)*9.);
   rgb+=env*.224*smoothstep(.48,.91,length(n.xy));
   rgb+=gold*.24*(G((abs(p.x)-.746)*92.)+G((abs(p.z)-.408)*123.));
   rgb+=soft*.18*G((bevel-.174)*70.)*front;
   float caustic=G((p.x+.46-.105*sin(travel*24.)+.105*p.y)*5.4);
   rgb+=vec3(1.,.624,.246)*(.19*caustic+.115*sun*G((p.y+.39)*2.8)+.067)*front*fill;
   rgb=mix(rgb,rgb/(.88+.33*rgb),sun*.47);
   rgb+=grain()*.011;
 }
 // A diffuse kick on backlit edges instead of clipping the channels.
 vec2 dist=(uv-star)*vec2(aspect,1.);
 float veil=exp(-length(dist)*6.7)*sun;
 rgb+=vec3(1.,.803,.517)*veil*(.058+.265*pow(1.-cosV,2.));
 rgb=shoulder(rgb);
 gl_FragColor=vec4(rgb,amount);
}`,Kg=`
attribute vec4 seed;
uniform float travel,night,sun,aspect,opening,portrait;
uniform vec3 nozzleOrigin,jetAxis,sunDir;
uniform vec4 optical;
varying vec2 st;
varying float opacity,softness;
void main(){
 st=uv;
 float r=seed.w, z=fract(seed.x*41.315), kind=fract(seed.z*24.1);
 vec3 p;
 float radius=.012+.048*pow(r,5.);
 float fade=1.;
 float stretch=1.;
 if(kind<.32){
   float time=clamp((travel-.166-.044*z)*3.7,.0,.55);
   float len=(1.-exp(-6.*time))/6.;
   vec3 path=normalize(jetAxis+vec3(seed.x*.086,seed.y*.135,.0));
   p=nozzleOrigin+path*(len*(5.+5.*r))-vec3(0.,1.635*(time-len),0.);
   fade=smoothstep(.0,.045,time)*(1.-smoothstep(.26,.51,time));
   radius*=.225;
   stretch=1.+exp(-time*12.);
 }else if(kind<.73){
   // The street lights pass through a stationary curtain of rain.
   float tau=smoothstep(.216,.445,travel);
   float release=smoothstep(.52,.694,travel);
   float fall=1.78*tau+4.21*release;
   p=vec3(seed.x*(portrait>.5?.785:1.04)-.46,mod(2.+seed.y*2.-fall*(.6+.54*r)+14.,7.),-12.-(seed.z+6.)*3.06);
   fade=opening*(1.-smoothstep(.594,.71,travel))*smoothstep(.0,.56,p.y)*(1.-smoothstep(6.48,7.,p.y));
   float passing=smoothstep(.256,.31,travel)*(1.-smoothstep(.35,.439,travel));
   fade*=1.-.68*passing;
   stretch=1.+3.1*(1.-tau)+2.4*release;
 }else{
   float tau=clamp((travel-.608-.139*z)*2.64,.0,1.2);
   float lift=tau*(3.75+6.3*r)-2.94*tau*tau;
   p=vec3(seed.x*.91,.018+lift,-54.-(seed.z+6.)*2.84);
   p.x+=tau*(.78*sin(13.*z)+.18);
   float gather=smoothstep(.682,.917,travel)*smoothstep(.035,.414,tau);
   vec3 starWay=cameraPosition+sunDir*(6.+8.*z);
   starWay.xy+=.34*vec2(cos(seed.z*17.),sin(seed.z*17.));
   p=mix(p,starWay,gather*.952);
   fade=sun*smoothstep(.01,.12,tau)*(1.-smoothstep(.62,.95,tau))*(1.-.71*gather);
   stretch=1.+.74*exp(-7.*tau);
 }
 vec4 mv=viewMatrix*vec4(p,1.);
 float depth=-mv.z;
 float blur=min(.016,abs(1./max(.25,depth)-optical.x)*optical.y);
 float coc=blur*2.*max(.0,depth)/projectionMatrix[1][1];
 softness=smoothstep(.0,1.4,coc/max(.004,radius));
 opacity=fade*(1.-smoothstep(9.,21.,depth))*smoothstep(.25,.94,depth);
 float scale=sqrt(radius*radius+coc*coc);
 opacity*=mix(.46,.99,fract(seed.z*347.735))*mix(.93,.64,sun);
 opacity*=1.-.5*smoothstep(1.,3.,coc/max(radius,.002));
 stretch=mix(stretch,1.,softness*.78);
 mv.xy+=position.xy*vec2(1./sqrt(stretch),stretch)*scale*2.;
 gl_Position=projectionMatrix*mv;
 if(opacity<.001)gl_Position=vec4(2.,2.,2.,1.);
}`,$g=ll+`
varying float opacity,softness;
void main(){
 vec2 d=st*2.-1.;
 float r=length(d);
 if(r>1.)discard;
 float h=sqrt(max(.0,1.-r*r));
 vec3 n=vec3(d,h);
 float spec=pow(max(.0,dot(n,normalize(vec3(.43,.73,.47)))),28.);
 vec3 c=cityLight(frameUV()-d*.064);
 c=mix(vec3(.664,.347,.128),c,opening);
 c+=vec3(1.,.857,.623)*(1.036*spec+.242*pow(r,5.)+.508*G((r-.67)*8.)*smoothstep(.12,.92,-d.y-.31*d.x));
 float a=(1.-smoothstep(.841-softness*.342,1.,r))*(.87-softness*.512);
 vec3 bokeh=mix(vec3(1.,.694,.389),vec3(.885,.919,1.),sun);
 c=mix(c,bokeh*(.82+.071*G((r-.711)*9.)),softness);
 gl_FragColor=vec4(c+.085,opacity*amount*a);
}`,jg=ll+`
varying vec3 wp,N,localP;
uniform float beadFade;
void main(){
 vec3 n=normalize(N),v=normalize(cameraPosition-wp);
 float h=abs(dot(n,v));
 vec2 uv=frameUV();
 vec3 refraction=refract(-v,n,1./1.333);
 vec2 warp=(mat3(viewMatrix)*(refraction+v)).xy/vec2(aspect,1.);
 vec2 at=uv+warp*(.93+.28*h);
 // The reflected skyline is magnified into an upright image at entry.
 float magnify=smoothstep(.21,.264,travel);
 vec3 through=textureLod(plate,at,1.18*(1.-magnify)).rgb;
 // Use finite strip softboxes on the sphere. Infinite longitude strips
 // meet unnaturally at the poles in an extreme macro close-up.
 vec3 r=reflect(-v,n);
 vec3 local=mat3(viewMatrix)*r;
 float arc=local.x-.236*local.y+.08*local.z;
 float top=G((local.y-.832)*9.)*G((local.x-.25)*2.6);
 float left=G((arc+.721)*17.)*G((local.y-.16)*2.4);
 float fill=G((arc-.64)*7.)*G((local.y+.3)*2.);
 float gleam=G((local.y+.8+.24*local.x)*17.)*G((local.x+.36)*2.9);
 vec3 bounce=vec3(.081,.041,.028)+vec3(1.,.768,.52)*(top+.7*left+.32*fill+.66*gleam);
 bounce+=textureLod(plate,vec2(.5)+local.xy*.45,1.22).rgb*magnify*.64;
 vec3 c=mix(cyc(at),through,smoothstep(.172,.249,travel));
 // A short bright caustic opposite the key light, fading as we enter.
 float arcLight=G((h-.482-.108*n.x)*19.)*smoothstep(.31,.94,-n.y-.48*n.x);
 c+=vec3(1.,.639,.281)*arcLight*.52*(1.-magnify);
 float f=.021+.979*pow(1.-h,5.);
 c=mix(c,bounce,min(1.,f+.088));
 c+=vec3(1.,.841,.591)*(.42*G((h-.28)*34.)+.15*G((h-.18)*69.));
 c+=vec3(1.,.956,.891)*pow(max(.0,dot(n,normalize(vec3(.32,.77,.56)))),62.);
 float arrival=smoothstep(.234,.267,travel)*(1.-smoothstep(.279,.316,travel));
 c=mix(c,cityLight(uv),arrival*smoothstep(.06,.43,h));
 c+=vec3(.23,.141,.064)*G((h-.53)*4.3)*smoothstep(.26,.96,n.y+n.x*.37)*(1.-arrival);
 c=shoulder(c);
 gl_FragColor=vec4(c,amount*beadFade*(.916+.084*f));
}`;function hf(i,e,t,n,s){let r=new ai,a=new ai,o=new qt(36,1,.044,180),c={optical:{value:new yt(.17,.03,1/o.near,1/o.far)},gate:{value:.65},filmHeight:{value:1},noiseTex:{value:n},slateMap:{value:s},dawn:{value:0},opening:{value:0},sunDir:{value:new z(.101,.137,-1).normalize()},slosh:{value:0},toBottle:{value:new tt},surfaceUp:{value:new z(0,1,0)},beadFade:{value:0},nozzleOrigin:{value:new z},jetAxis:{value:new z},night:{value:0},sun:{value:0},travel:{value:0},amount:{value:1},center:{value:new nt},star:{value:new nt},portrait:{value:0},yOffset:{value:0},aspect:{value:1},resolution:{value:new nt}},l=lf(i,o,c,e,t);c.plate={value:l.image},c.sceneDepth={value:l.depth};let h=(Ae,Pe=cf,w={})=>new Bt({uniforms:{...c,...w},defines:t?{COARSE:1}:{},vertexShader:Pe,fragmentShader:Ae,transparent:!0}),f=(Ae,Pe=r,w=1)=>(Ae.renderOrder=w,Pe.add(Ae),Ae),d=f(new pt(new Zt(2,2),h(Jg,"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,.999,1.);}")),r,-5);d.frustumCulled=!1,d.material.depthTest=d.material.depthWrite=!1;let p=f(new _n,r,0),g=Ae=>h(Zg,cf,{metal:{value:Ae}}),v=g(0),m=g(1),u=g(2),S=f(new pt(new vr(1.58,2,.86,t?4:7,.137),v),p),T=(Ae,Pe,w,x=m,U=Ae)=>{let q=f(new pt(new es(U,Ae,Pe,t?48:80),x),p);return q.position.y=w,q};T(.323,.047,.995,m,.294),T(.265,.034,1.031,u),T(.24,.24,1.155),T(.243,.022,1.05),T(.24,.018,1.265,m,.223),T(.209,.038,1.281,u);let _=T(.184,.268,1.417),b=T(.184,.012,1.556,m,.173),E=T(.055,.015,1.44,u);E.rotation.x=Math.PI/2,E.position.z=.18;let R=T(.026,.018,1.44,m);R.rotation.x=Math.PI/2,R.position.z=.181;let L=T(.012,.022,1.44,u);L.rotation.x=Math.PI/2,L.position.z=.181;let M=document.createElement("canvas");M.width=1024,M.height=552;let A=M.getContext("2d");A.textAlign="center",A.fillStyle="#080503",A.font="500 156px Times New Roman",A.fillText("APR\xC8S",512,250),A.font="500 35px Arial",A.fillText("L  A     P  L  U  I  E",512,326),A.font="500 23px Arial",A.fillText("E A U    D E    P A R F U M",512,471);let I=new ys(M);I.anisotropy=4;let N=f(new pt(new Zt(1.55,.834),new As({map:I,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),p,2);N.position.set(0,-.1,.431);let O=f(new pt(new di(1,t?40:72,t?24:48),h(jg)),a,3),V=new Zt(1,1),P=new Pi;P.setIndex(V.index),P.setAttribute("position",V.attributes.position),P.setAttribute("uv",V.attributes.uv);let B=t?1060:2280,Q=new Float32Array(B*4),F=22,X=()=>(F=F*16807%2147483647)/2147483647;for(let Ae=0;Ae<B;Ae++){let Pe=Ae*4;Q[Pe]=(X()-.5)*12,Q[Pe+1]=(X()-.5)*7,Q[Pe+2]=X()*12-6,Q[Pe+3]=X()}P.setAttribute("seed",new Yn(Q,4)),P.instanceCount=B;let Z=f(new pt(P,h($g,Kg)),a,4);Z.frustumCulled=!1,Z.material.depthWrite=!1,Z.material.blending=Ei;let oe=[[-.2,7.4,-1.06,3.66,9.5,.131,.026,.69,.51,-.092,.11,.97],[0,2.61,-.48,3.06,6.15,.166,.06,.705,.49,-.034,.21,.452],[.1,-.67,.025,2.64,6.06,.113,.05,.68,.49,.006,.23,.121],[.186,-4.2,.34,2.92,3.63,.061,.01,.66,.47,.039,.918,-.027],[.242,-7.85,.5,3.04,1.73,.018,-.03,.623,.49,.028,1.315,-.07],[.275,-10.29,.647,3.07,1.31,.008,-.052,.565,.51,.014,1.343,-.073],[.318,-13.51,.82,2.96,2.96,.032,-.084,.546,.517,-.023,1.012,-.246],[.405,-19.4,1.21,2.66,6.64,.092,-.159,.595,.506,-.028,.33,-.645],[.474,-23.9,.88,2.06,7.03,.045,-.142,.61,.49,.006,.302,-.74],[.552,-30.76,-.36,1.77,6.43,.013,-.062,.656,.491,.035,.283,-.601],[.603,-36.5,-1.11,1.98,4.84,.051,.043,.69,.508,.012,.321,-.122],[.661,-44.38,-1.03,2.45,3.52,.137,.122,.697,.519,-.047,.354,.643],[.701,-49.58,-.53,2.61,4.32,.128,.152,.69,.49,-.045,.357,1.032],[.763,-56.32,.44,2.14,6.28,.052,.091,.674,.475,-.012,.295,.62],[.865,-65.25,.726,1.32,6.96,-.043,.014,.68,.473,.023,.22,-.265],[1,-72.87,.245,1.64,6.76,-.04,-.042,.664,.489,.012,.223,-.46]];function se(Ae,Pe){let w=0;for(;w<oe.length-2&&Ae>oe[w+1][0];)w++;let x=oe[Math.max(0,w-1)],U=oe[w],q=oe[w+1],ie=oe[Math.min(oe.length-1,w+2)],Y=q[0]-U[0],xe=(Ae-U[0])/Y,te=(q[Pe]-x[Pe])/(q[0]-x[0]),K=(ie[Pe]-U[Pe])/(ie[0]-U[0]);return xr(U[Pe],q[Pe],xe*xe*(3-2*xe))+Y*xe*(1-xe)*((1-xe)*te-xe*K)}let Te=new z,He=new z,Ke=new z,ne=new z,re=new z,_e=new z,ze=Ae=>Math.max(.28,_e.subVectors(Ae,o.position).dot(re)),j=new z,Se=new Jt(1,1,{minFilter:Pn,generateMipmaps:!0}),ke={value:0},C={value:1},Ie=new pt(d.geometry,h("uniform float aspect;"+tf,d.material.vertexShader,{negative:{value:Se.texture},circle:ke,negativeHeight:C}));Ie.frustumCulled=!1,Ie.material.depthTest=Ie.material.depthWrite=Ie.material.transparent=!1;let me=new yt;function ce(Ae,Pe){let w=Math.min(1,Math.sqrt((t?265e3:844e3)/(Ae*Pe)));Se.setSize(Math.max(1,Math.round(Ae*w)),Math.max(1,Math.round(Pe*w))),C.value=Se.height;let x=i.getRenderTarget(),U=c.yOffset.value;i.getViewport(me);try{i.setRenderTarget(Se),i.clearDepth(),c.resolution.value.set(Se.width,Se.height),c.yOffset.value=0,i.render(r,o)}finally{i.setRenderTarget(x),x||i.setViewport(me),c.resolution.value.set(Ae,Pe),c.yOffset.value=U}i.render(Ie,o)}let de=!1,We=!1,he=Ae=>window.requestIdleCallback?window.requestIdleCallback(Ae,{timeout:540}):setTimeout(Ae,94);he(()=>{if(i.getContext().isContextLost()||document.hidden||de)return;let Ae=i.domElement,Pe=performance.now()+1e3,w=()=>{if(de||i.getContext().isContextLost()||document.hidden)return;if(!l.ready()&&performance.now()<Pe){setTimeout(()=>he(w),64);return}let x=i.getContext(),U=new Jt(12,12,{samples:x.getParameter(x.SAMPLES)}),q=i.getRenderTarget(),ie=o.position.clone(),Y=o.quaternion.clone(),xe=p.position.clone(),te=O.position.clone(),K=c.travel.value,be=c.opening.value,fe=ke.value,ye=c.beadFade.value,Oe=O.visible,Le=Z.visible;try{o.position.set(0,2,-21),o.quaternion.identity(),o.updateMatrixWorld(),p.position.set(0,1.62,-25),p.updateMatrixWorld(),O.position.set(0,2,-23),O.visible=Z.visible=!0,c.travel.value=.44,c.beadFade.value=1,c.opening.value=1,ke.value=.009,l.draw(.445,Ae.width,Ae.height,p.matrixWorld),i.setRenderTarget(U),ce(Ae.width,Ae.height),i.render(a,o),We=!0}finally{i.setRenderTarget(q),U.dispose(),o.position.copy(ie),o.quaternion.copy(Y),o.updateMatrixWorld(),p.position.copy(xe),p.updateMatrixWorld(),O.position.copy(te),O.visible=Oe,Z.visible=Le,c.opening.value=be,c.travel.value=K,c.beadFade.value=ye,ke.value=fe}};Promise.all([i.compileAsync(r,o),i.compileAsync(a,o),i.compileAsync(Ie,o),l.warm()]).then(()=>he(w)).catch(()=>{})});function Ee(Ae,Pe,w,x,U,q=0){let ie=i.domElement.width,Y=i.domElement.height,xe=w/x,te=xe<1,K=Ae<1?-.2*(1-Ae)*(.33/.2-(.33/.2-1)*(1-Ae)):Pe<.87?Pe:.87+(Pe-.87)*(1-(Pe-.87)/.26),be=ot(.182,.27,K)*(1-ot(.278,.357,K)),fe=ot(.242,.266,K),ye=ot(.41,.745,K),Oe=ot(.59,.742,K),Le=fe*(1-Oe),Me=ot(.544,.659,K)*(1-ot(.691,.82,K)),qe=se(K,4)*(1+.072*ot(.34,.425,K)*(1-ot(.49,.59,K))+(te?1.14:.78)*ot(.54,.65,K)*(1-ot(.68,.76,K)))*(te?xr(Math.max(1.464,.745/xe),1.16,be):1),D=ot(.277,.405,K)*(1-ot(.492,.632,K)),le=ot(.253,.321,K)*(1-ot(.354,.464,K)),ve=ot(.315,.37,K)*(1-ot(.377,.445,K)),we=se(K,6)-(te?.313:.093)*D-(te?.595:.47)*le-(te?.035:.076)*ve-(te?.26:.092)*Me,pe=se(K,5)+(te?.039:.062)*Oe-(te?.289:.229)*le+(te?.234:.147)*ve-(te?.1:.035)*D-(te?.146:.065)*Me,ae=te?.5+.061*Le+.057*Me-.065*ve:se(K,7),Be=ot(.55,.655,K)*(1-ot(.685,.77,K)),$e=te?.68+.009*Le-.039*Be-.163*le-.064*Me-.065*ve:se(K,8)-.014*Be;c.sunDir.value.set(te?.077:-.125,te?.107:.136,-1).normalize();let xt=se(K,3)+(te?.51:0)+Oe*(te?.72:.46);o.position.set(se(K,2)-.41*ve,xt-.33*ve,se(K,1)),o.rotation.order="YXZ",o.rotation.set(-pe,-we,se(K,9),"YXZ"),o.aspect=xe;let lt=ot(.17,.223,K)*(1-ot(.228,.266,K));o.fov=36+4.3*be-.34*lt+(te?15.3:8.3)*le+(te?3.6:1.65)*D+(te?12:4.74)*Me,c.gate.value=2*Math.tan(o.fov*Math.PI/360),o.setViewOffset(w,x,(.5-ae)*w,($e-.5)*x,w,x),o.updateMatrixWorld(),o.getWorldDirection(re),c.yOffset.value=q,c.travel.value=K,c.aspect.value=xe,c.portrait.value=te?1:0,c.dawn.value=ye,c.night.value=Le,c.sun.value=Oe,c.opening.value=fe,c.amount.value=U,c.center.value.set(ae,$e),c.resolution.value.set(ie,Y),Ke.copy(o.position).addScaledVector(c.sunDir.value,85).project(o),c.star.value.set(Ke.x*.5+.5,Ke.y*.5+.5),p.position.copy(o.position).addScaledVector(re,qe);let ln=ot(.346,.45,K),Mn=(te?.97:.916)*(1-ln),vi=ot(.242,.266,K)*Mn;p.position.y-=se(K,10)+vi*qe,p.position.x+=.235*vi*qe,p.rotation.order="YXZ",p.rotation.y=se(K,11)-we,p.rotation.z=-.044+.115*Le-.136*Oe+.06*ot(.78,.94,K),p.rotation.x=-.016+.092*Oe;let Ct=.061*ot(.14,.199,K)*(1-ot(.237,.337,K));_.position.y=1.417-Ct,b.position.y=1.556-Ct,E.position.y=R.position.y=L.position.y=1.44-Ct,p.updateMatrixWorld(),N.material.opacity=U*.99,c.toBottle.value.setFromMatrix4(p.matrixWorld).transpose();let Gn=ot(.145,.219,K)*Math.exp(-Math.max(0,K-.211)*7)+.47*ot(.485,.68,K);c.slosh.value=Gn,ne.set(.035*Gn*Math.sin(K*49),1,.061*Gn*Math.sin(K*41+1.34)).normalize(),c.surfaceUp.value.copy(ne).applyMatrix3(c.toBottle.value),Te.set(0,1.44-Ct,.191).applyMatrix4(p.matrixWorld),Te.x-=.235*vi*qe,Te.y+=vi*qe,He.set(0,.111,1).normalize().transformDirection(p.matrixWorld),c.nozzleOrigin.value.copy(Te),c.jetAxis.value.copy(He);let Bi=Math.max(0,(K-.154)*2.18),Fi=(1-Math.exp(-5.2*Bi))/5.2,Ni=ot(.153,.193,K);O.position.copy(Te).addScaledVector(He,Fi*5.16),O.position.y-=9.81*(Bi-Fi)/5.2;let xi=.158*Math.exp(-Bi*3.7)*Math.sin(Bi*51-1.37),Kn=(.006+.104*Ni)*(1+2.22*ot(.213,.264,K));O.scale.set(Kn*(1-xi*.5),Kn*(1+xi),Kn*(1-xi*.5)),j.copy(N.position).applyMatrix4(p.matrixWorld);let Ar=1/ze(j),Oi=1/ze(Te),$n=1/Math.max(.32,ze(O.position)-.36*Kn),_r=ot(.222,.266,K)*(1-ot(.38,.435,K)),Is=ot(.552,.637,K)*(1-ot(.666,.766,K)),Vn=xr(Ar,Oi,ot(.089,.164,K)*(1-ot(.243,.281,K)));Vn=xr(Vn,$n,ot(.162,.208,K)*(1-ot(.24,.264,K))),Vn=xr(Vn,1/(14.8-4.2*le-1.93*ve),_r),Vn=xr(Vn,1/25,.72*Is),c.optical.value.x=Vn,c.optical.value.y=(.029+.012*Le-.004*Oe)*(te?1.24:1)*(1-.36*le),ke.value=lt*Math.min(.015,Math.abs($n-Oi)*.041),c.beadFade.value=Ni*(1-ot(.258,.277,K)),O.visible=K>.153&&K<.277,Z.visible=K>.163,p.visible=K<.269||K>=.355,K>.153&&(l.draw(K,ie,Y,p.matrixWorld),c.filmHeight.value=l.height(),de=!0);let jn=i.autoClear;try{i.autoClear=!1,i.clearDepth(),ke.value>0&&U>=.999?ce(ie,Y):i.render(r,o),(Z.visible||O.visible)&&i.render(a,o)}finally{i.autoClear=jn}}return{draw:Ee,stats:()=>({warmed:We,rise:ot(.346,.45,c.travel.value),p:c.travel.value,focus:1/c.optical.value.x,macro:ke.value,iris:c.optical.value.y,x:o.position.x,y:o.position.y,z:o.position.z,aim:re.toArray(),fov:o.fov,city:c.night.value,sun:c.sun.value,bottle:p.position.toArray(),droplet:O.visible?O.position.toArray():null,landscape:de?l.stats():null})}}function uf(i,e,t,n,s,r){let a=new Jt(1,1,{depthTexture:new Ii(1,1,Jn),generateMipmaps:!1,stencilBuffer:!1,samples:0}),o=new z,c=new z,l={plate:{value:a.texture},zMap:{value:a.depthTexture},ranges:{value:new nt(n.near,n.far)},focus:{value:10},height:{value:1},stop:{value:1},aspect:{value:1},key:{value:o},rayY:{value:c},warm:s.warmth,noiseMap:s.grain,time:s.time},h=new Bt({uniforms:l,depthTest:!1,depthWrite:!1,defines:{TAPS:r?6:12},vertexShader:`varying vec2 coord;
     void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
     varying vec2 coord;
     uniform sampler2D plate,zMap,noiseMap;
     uniform float time;
     uniform vec3 key,rayY;
     uniform vec2 ranges;
     uniform float focus,stop,height,aspect,warm;
     void main(){
       float z=texture2D(zMap,coord).r;
       float invZ=mix(1./ranges.x,1./ranges.y,z);
       vec2 uv=coord-.5;
       // A sky sphere has no depth. For its lake pixels intersect the
       // actual water plane with this ray (including roll and camera lift).
       float water=-dot(rayY,vec3(uv,1.))/height;
       if(z>=.999999) invZ=max(.012,water);
       // Break up the inverted shoreline in screen space. Sky reflections
       // already have waves. The banks meet those waves at a zero offset.
       vec2 sampleAt=coord;
       float reach=water-invZ;
       if(z<.999999 && reach>0.){
         vec2 wind=vec2(uv.x*aspect*.68,water*4.7-time*.036);
         float wave=texture2D(noiseMap,wind).g-.5;
         float swell=texture2D(noiseMap,wind*vec2(.43,3.1)+time*.073).g-.5;
         sampleAt+=vec2(.014*wave/aspect,.022*swell+.018*wave)*smoothstep(.0,.056,reach);
       }
       float coc=focus*invZ-1.;
       // Keep the distant silhouette legible, let the closest reeds
       // cross a softer plane. Uses the existing depth texture and taps.
       float radius=min(2.44,abs(coc))*stop*mix(.79,1.01,smoothstep(.15,.51,invZ));
       vec2 stride=vec2(1./aspect,1.)*radius;
       vec3 sum=texture2D(plate,sampleAt).rgb;
       float weight=1.;
       // Fixed golden-angle disc. Bright highlights keep their energy
       // through the aperture without frame-varying sampling noise.
       vec2 v=vec2(.983,.182);
       for(int i=0;i<TAPS;i++){
         float r=sqrt((float(i)+.47)/float(TAPS));
         vec3 t=texture2D(plate,sampleAt+v*r*stride).rgb;
         float w=1.+2.8*smoothstep(.52,.96,t.r);
         sum+=t*w;weight+=w;
         v=mat2(-.73737,.67549,-.67549,-.73737)*v;
       }
       vec3 c=sum/weight;
       vec2 d=(coord-key.xy)*vec2(aspect,1.);
       float x=d.x-.55*d.y;
       float depth=1.-smoothstep(.026,.134,invZ);
       float h=dot(d,d);
       float luma=dot(c,vec3(.24,.66,.10));
       vec3 tint=mix(vec3(.62,.79,1.),vec3(1.,.672,.348),warm);
       // Low winter sun: a veil in the valley, and a narrow anamorphic
       // scatter that stays attached to the projected light while banking.
       float halo=exp(-h*16.)*(.012+.076*depth)+.104*exp(-h*183.);
       float ray=exp(-46.*x*x)*smoothstep(.0,.20,-d.y)*(1.-smoothstep(.18,.65,-d.y));
       float spread=x/(.343+max(.0,-d.y)*.85);
       float shafts=.63+.27*sin(29.*spread)+.17*sin(67.*spread+.85)+.09*sin(132.*spread);
       float flare=.082*exp(-31000.*d.y*d.y-7.*d.x*d.x);
       c=(c-.205)*1.086+.205;
       c+=vec3(.003,.013,.027)*(1.-smoothstep(.02,.38,luma));
       c+=tint*(halo+flare+ray*shafts*depth*.127);
       c*=1.-.26*smoothstep(.115,.52,dot(uv,uv));
       float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
       gl_FragColor=vec4(c+(grain-.5)*.007,1.);
     }`}),f=new pt(new Zt(2,2),h);f.renderOrder=-100,f.frustumCulled=!1,e.add(f),i.info.autoReset=!1;let d=s.viewport.value;function p(v,m){let u=Math.min(r?.78:.88,Math.sqrt((r?4e5:15e5)/(v*m)));a.setSize(Math.max(1,Math.round(v*u)),Math.max(1,Math.round(m*u)))}function g(v,m,u){if(i.info.reset(),f.visible=v,v){let S=d.x,T=d.y,_=n.matrixWorld.elements,b=2/n.projectionMatrix.elements[5];o.copy(s.beacon.value).project(n).multiplyScalar(.5).addScalar(.5),c.set(_[1]*b*n.aspect,_[5]*b,-_[9]),l.aspect.value=n.aspect,l.focus.value=m,l.height.value=Math.max(.2,n.position.y-s.waterY.value),l.stop.value=u*(r?.0025:.0033),d.set(a.width,a.height),i.setRenderTarget(a),i.render(t,n),i.setRenderTarget(null),d.set(S,T),i.render(e,n)}else i.render(t,n),i.autoClear=!1,i.clearDepth(),i.render(e,n),i.autoClear=!0}return{size:p,expose:g,buffer:a}}function ff({world:i,bank:e,coords:t,indices:n,mobile:s,mat:r,texture:a,mesh:o}){let c=44831,l=()=>(c=c*16807%2147483647)/2147483647,h=[],f=[];function d(b,E,R,L,M=!1,A=0){let I=M?4+Math.floor(l()*2):Math.floor(l()*4),N=(M?1.09:I===2?.49:.62)*(.77+.47*l())*L*(l()<.5?-1:1),O=l()-.5;for(let V of[1,-1])h.push(b,E,R,A),f.push(N,L*V,I,O)}function p(b,E,R){let L=0,M=0;for(let A=2;A<E-2;A++){(l()<.14||!M)&&(L=l(),M=.5+l()*.9);let I=b[A*(R+1)+Math.round(R*.45)];if(I[1]<.39||I[2]<-86)continue;let N=.5+.31*Math.sin(.81*I[2]+.49*I[0])+.19*Math.cos(I[2]*1.87),O=s?3:5;for(let V=0;V<O;V++){let P=Math.round(R*(V===0?.46:.1+.43*l())),[B,Q,F]=b[A*(R+1)+P];if(l()>(.34+.65*L)*(.35+1.16*N)||Q<.22)continue;let X=(.32+l()**1.85*1.38)*M*(.57+.73*N);d(B,Q-.18*X,F,X)}}}function g(b,E,R,L,M,A,I){let N=[],O=s?6:9,V=l()-.5,P=l()-.5,B=l()*6.28,Q=Array.from({length:O},()=>.74+l()*.4);for(let[F,X]of[[0,1],[.63,.83],[.94,.48]])for(let Z=0;Z<O;Z++){let oe=B+6.283*Z/O,se=X*Q[Z]*(.86+l()*.23);N.push([b+R*(se*Math.cos(oe)+P*F*.58),F*L*(.89+.18*l()+V*Math.cos(oe)*.28),E+M*(se*Math.sin(oe)+V*F*.42)])}N.push([b+R*P*.58,L,E+M*V*.42]);for(let F=0;F<2;F++){let X=e.length/3;for(let[Z,oe,se]of N)e.push(Z,F?-oe:oe,se),t.push(F,A);for(let Z=0;Z<O;Z++){let oe=X+Z,se=X+(Z+1)%O,Te=O;n.push(oe,oe+Te,se,se,oe+Te,se+Te,oe+Te,oe+2*Te,se+Te,se+Te,oe+2*Te,se+2*Te,oe+2*Te,X+3*Te,se+2*Te)}}for(let F=0;F<I;F++){let[X,Z,oe]=N[O+Math.floor(l()*O*2)];d(X,Z*.92,oe,(.11+l()**2*.54)*Math.min(1.55,.42+R),!0,A)}}let v=b=>Uint8Array.from(atob(b),E=>E.charCodeAt(0)),[m,u]=al[s?0:1].map(v),S=new Uint16Array(u.buffer);function T(b,E,R,L,M,A,I=0,N=0){let O=Math.cos(A),V=Math.sin(A),P=Math.sign(b),B=e.length/3,Q=m.length/3;for(let F=0;F<2;F++){for(let X=0;X<Q;X++){let Z=m[3*X]/255-.5,oe=m[3*X+1]/255,se=m[3*X+2]/255-.5,Te=Z*R*(N%2?-1:1),He=(se+.09*oe-.18*oe*oe)*M,Ke=L*(oe-.218+.108*Z*Math.sin(5+N));e.push(b-P*(O*He+V*Te),Math.max(0,Ke)*(F?-1:1),E+O*Te-V*He),t.push(F,I)}for(let X=0;X<S.length;X+=3){let Z=B+Q*F,oe=P<0!=!!(N%2);n.push(Z+S[X],Z+S[X+(oe?2:1)],Z+S[X+(oe?1:2)])}}}function _(){[[-6.06,1.16,6.4,3.13,2.68,.13,.32],[6.12,.22,6.4,2.17,2.02,-.09,.37],[6.53,-5.95,7.5,3.76,3.45,.19,.23],[-5.8,-9.4,7.9,4.3,3.5,-.19,.22],[-7.85,-15.3,10.2,5.34,4.1,.12,.08],[6.76,-19.13,9.83,5.32,3.83,.03,.12],[-6.8,-26.4,9.4,6.05,5.64,.1,0],[6.92,-31.8,11.5,5.25,6.03,-.11,0]].forEach((M,A)=>T(...M,A));for(let[M,A,I,N,O,V]of[[-5.66,4.78,2.48,1.04,2.15,1],[5.67,5.28,1.78,.86,1.67,1],[4.6,-2,1.42,.64,2.96,.5],[-5.35,-5.4,1.89,1.24,2.41,.55],[-3.46,-11.2,1.15,.74,2.29,.36],[3.28,-13.9,1.18,.82,2.72,.31],[-5.28,-20.4,2.35,1.33,3.62,0],[4.64,-24,2.72,1.65,3.5,0],[-5.2,-31.7,2.7,1.18,4.12,0],[6.4,-35,3.71,2.3,5,0],[-7.5,-52,3.5,1.91,5,0],[5.9,-57,3.35,1.74,4.2,0],[-6.2,-68,3.5,1.31,4.52,0],[5.6,-74,3.12,2.4,4,0]]){let P=A>-20;g(M,A,I,N,O,V,P?12:1);let B=(P?17:7)*(s?.54:1);for(let Q=0;Q<B;Q++){let F=Q/B*6.28,X=.1+l()**1.6*.62,Z=M+Math.cos(F)*I*.92,oe=A+Math.sin(F)*O;g(Z,oe,I*X*(.47+l()*.54),N*X*(.52+l()*.65),O*X,V,P?3:0)}if(!V||A<-3)for(let Q=0;Q<7;Q++)d(M+(l()-.5)*I*.53,N*.58,A+(l()-.5)*O*.6,(.54+l()**1.5*1.66)*N,!1,V)}for(let M of[-1,1])for(let A=0;A<(s?11:23);A++)d(M*(3.26+l()*1.04),-.05,6.95+l()*.72,.48+l()*.84,!0,1);let E=new Pi().copy(new Zt(1,1));E.setAttribute("base",new Yn(new Float32Array(h),4)),E.setAttribute("plant",new Yn(new Float32Array(f),4)),E.instanceCount=h.length/4;let R=a(s?"media/firs-sm.webp":"media/firs.webp"),L=r(`
   uniform sampler2D atlas;
   varying vec3 detail;
   void main(){
      float reflection=step(detail.z,0.);
      vec2 coord=st;
      coord.x+=reflection*.0042*sin(wp.y*48.+time*1.7+wp.x*.76);
      vec2 leaf=texture2D(atlas,coord,.84*reflection).rg;
      float grass=detail.x;
      float alpha=smoothstep(.10,.76,leaf.r);
      if(alpha<.235)discard;
      vec3 eye=normalize(wp-cameraPosition);
      vec3 sun=normalize(beacon-cameraPosition);
      float dist=length(wp-cameraPosition);
      vec3 dir=vec3(eye.x,abs(eye.y),eye.z);
      float haze=1.-exp(-.025*max(0.,dist-5.));
      float beam=bell(dir.x-sun.x,10.);
      float crest=detail.y;
      float tuftTone=.5+.5*sin(wp.z*9.23+wp.x*3.11);
      float lit=leaf.g*leaf.g*(.09+.79*crest)*(.51+.66*tuftTone);
      float canopy=smoothstep(.22,.91,leaf.r);
      vec3 green=mix(vec3(.014,.032,.044),vec3(.119,.228,.129),lit);
      green+=vec3(.069,.104,.052)*lit*grass+vec3(.032,.053,.028)*grass*crest;
      green+=lightcol()*(.061+.48*beam)*lit*(.89+.25*grass);
      float edge=(1.-leaf.r)*(.16+.72*crest);
      float rim=bell(dir.x-sun.x,35.)*smoothstep(.014,.32,dir.y+.11*grass);
      green+=lightcol()*rim*(.26+.54*grass)*(edge+.43*lit)*(1.16-.42*canopy);
      green*=mix(.38,1.,smoothstep(.023,.81,crest));
      green+=lightcol()*rim*edge*crest*.12;
      green*=mix(1.,.27,stage);
      vec3 c=mix(green,dome(dir),haze*.59);
      c+=lightcol()*beam*(.01+.053*haze)*(1.-stage);
      if(detail.z<0.) c=lakeColor(c*.63+vec3(.033,.045,.056),eye,rippleAt(eye.xy));
      gl_FragColor=vec4(mix(filmic(c),porcelain,toneDay())+rnd(gl_FragCoord.xy),1.);
   }`,{atlas:R},{side:Lt});return L.vertexShader=`
    uniform float time;
    uniform vec2 viewport;
    attribute vec4 base,plant;
    varying vec2 st;
    varying vec3 wp,detail;
    void main(){
      float grass=step(3.5,plant.z);
      float t=uv.y,signY=sign(plant.y);
      float phone=1.-smoothstep(.46,1.55,viewport.x/viewport.y);
      vec3 p=base.xyz;
      float f=phone*base.w;
      // Compress the inlet in portrait, but keep grass blades legible.
      p.x*=1.-.69*f;
      p.y*=1.-.47*f;
      float h=abs(plant.y)*(1.-.45*f);
      if(p.z>cameraPosition.z+3. || p.z<cameraPosition.z-88.){gl_Position=vec4(0.,0.,2.,1.);return;}
      float lean=sin(time*1.07+base.z*3.+base.x)+.63*sin(time*1.85+.9*base.x);
      float sway=t*t*(.005+.026*grass)*lean;
      p.x+=position.x*plant.x*(1.-.53*f)+h*(plant.w*t*.17+sway);
      p.y=(p.y+t*h)*signY;
      if(signY<0.) p.x+=.069*sin(54.*p.y+1.3*time+base.x*.7)*smoothstep(0.,.7,-p.y);
      vec4 w=modelMatrix*vec4(p,1.);
      wp=w.xyz;
      detail=vec3(grass,t,signY);
      vec2 local=mix(vec2(.009),vec2(.991),uv);
      st=grass>.5 ? vec2((local.x+plant.z-4.)*.5,local.y*.5) : vec2((local.x+plant.z)*.25,.5+local.y*.5);
      gl_Position=projectionMatrix*viewMatrix*w;
    }`,o(i,E,L).frustumCulled=!1,R}return{grow:p,place:_}}var lo=document.documentElement,Nc=i=>Math.min(1,Math.max(0,i)),ut=(i,e,t)=>i+(e-i)*t;function Je(i,e,t){let n=Nc((t-i)/(e-i));return n*n*(3-2*n)}var Kt=Math.PI,ev=2*Kt,gn=i=>document.querySelector(i),cl=`
varying vec3 localPos;
varying vec3 wp; varying vec3 n; varying vec2 st;
void main(){
  vec4 w=modelMatrix*vec4(position,1.);
  wp=w.xyz;
  st=uv;localPos=position;
  n=normalize(vec3(vec4(normalMatrix*vec4(normal,0.).xyz,0.)*viewMatrix));
  gl_Position=projectionMatrix*viewMatrix*w;
}`,tv=`
varying vec3 wp; varying vec3 n; varying vec2 st;
uniform float time, day, stage, warmth, ignition;
uniform vec3 beacon;
uniform vec3 spill;
uniform float spillReach;
uniform vec2 viewport;
uniform float seam;
// The moving shadow tracks the exact boundary between light and dark copy.
float toneDay(){
  vec2 uv=gl_FragCoord.xy/viewport;
  float v=1.-uv.y+.067*(uv.x-.5);
  float feather=2./viewport.y;
  return day*(1.-smoothstep(seam-feather,seam+feather,v));
}
float hash(vec2 p){
  vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}

float rnd(vec2 p){ return (hash(p)-.5)/215.; }
const vec3 lime=vec3(.82,1.,.17);
const vec3 porcelain=vec3(.939,.941,.904);
uniform float move,flight;
uniform sampler2D grain;
vec3 lightcol(){return mix(vec3(.39,.61,.84),vec3(1.,.719,.416),warmth);}
float bell(float t,float w){return exp(-t*t*w);}
float field(vec2 p){return texture2D(grain,p*.5).r;}
float cloud(vec2 p){return texture2D(grain,p).g;}
uniform float waterY;
vec3 filmic(vec3 x){return x/(1.+max(x-.69,0.)*.97);}
vec3 dome(vec3 rd){
  vec3 sun=normalize(beacon-cameraPosition);
  vec2 a=rd.xy-sun.xy;
  float d=length(a*vec2(.91,1.22));
  float low=exp(-abs(rd.y)*5.75);
  vec3 base=mix(vec3(.009,.016,.039),vec3(.222,.336,.465),low);
  base+=vec3(.062,.142,.216)*bell(rd.y-.184,24.)*(.62+.36*rd.x);
  vec3 color=base+lightcol()*(.64*exp(-d*3.9)+.39*exp(-d*9.));
  color+=vec3(.63,.69,.731)*bell(rd.y-.012,750.)*.27;
  color+=lightcol()*(.14+.25*warmth)*low*bell(a.x,7.);
  color+=vec3(1.,.86,.71)*(.38*exp(-d*24.)+1.45*bell(d,3900.));
  return color*mix(1.,.34,stage);
}
// A long softbox above the product and two strips in the side walls.
// They remain in world coordinates as the camera crosses the set.
vec3 env(vec3 r){
  float roof=r.y+.32*r.z-.092*r.x;
  float a=r.x+.29*r.y-.38*r.z;
  vec3 c=mix(vec3(.009,.014,.022),vec3(.161,.185,.226),.5+.5*r.y);
  c+=vec3(.66,.81,1.0)*(.56*bell(roof-.41,44.)+1.19*bell(roof-.43,790.));
  c+=vec3(.92,.985,1.)*(.56*bell(roof+.22,267.)+.88*bell(a+.63,504.));
  c+=lightcol()*(.25*bell(a-.37,21.)+1.38*bell(a-.38,1116.));
  c+=vec3(.52,.6,.57)*bell(roof+.31,2600.);
  return c;
}
float chop(vec2 x){
  vec2 wind=vec2(time*.013,time*.055);
  return dot(vec3(field(x*.29+wind),field(x*.87-wind*.72),field(x*1.83+wind*1.16))-.5,vec3(.66,.26,.12));
}
float rippleAt(vec2 uv){
  float depth=abs(uv.y);
  float span=clamp((cameraPosition.y-waterY)/max(.05,depth),1.,48.);
  vec2 p=cameraPosition.xz+span*vec2(uv.x,-sqrt(max(.001,1.-dot(uv,uv))));
  vec2 u=vec2(p.x*.11-p.y*.009,p.y*.398+p.x*.025);
  float wave=chop(u)+.28*(field(u*vec2(2.7,3.25)-vec2(.065,.04)*time)-.5);
  return wave*smoothstep(.016,.128,depth);
}
vec3 lakeColor(vec3 color,vec3 dir,float rip){
  float depth=abs(dir.y);
  vec3 sun=normalize(beacon-cameraPosition);
  float dx=dir.x-sun.x+rip*(.262+depth*.49);
  float gloss=bell(dx,1340.)+.22*bell(dx,104.);
  float fresnel=pow(1.-clamp(depth+.071*rip,0.,1.),4.);
  vec3 water=mix(vec3(.012,.049,.059),color,.27+.69*fresnel);
  float glints=smoothstep(.16,.272,rip)*bell(depth-.22,22.);
  water+=vec3(.63,.57,.336)*glints*bell(dx,187.)*(1.-stage);
  water+=vec3(.021,.045,.047)*smoothstep(.05,.19,rip)*(.49+fresnel);
  float shine=smoothstep(.04,.23,rip+.062)*bell(depth-.15,18.);
  water+=lightcol()*gloss*(.031+shine*.89)*(1.-.77*stage);
  water+=vec3(.195,.221,.265)*rip*mix(.49,.12,stage);
  // Local reflection of the active gate in the ripples. The falloff
  // responds to portrait/landscape width and stays in lens coordinates.
  if(spillReach>.001){
    vec2 lens=gl_FragCoord.xy/viewport;
    float streak=bell((lens.x-.5+rip*.26)/spillReach,3.2);
    float taper=bell(lens.y-.203,68.)*(1.-smoothstep(.24,.31,lens.y));
    water+=spill*streak*taper*(.054+.29*smoothstep(-.06,.22,rip));
  }
  return water;
}
`,nv=`
uniform sampler2D filmMap,horizon;

uniform float reflection;
uniform mat4 objectInverse;
uniform vec3 glass;
vec3 bounced(vec3 dir,vec3 color,float ripple){
  vec3 o=(objectInverse*vec4(cameraPosition.x,2.*waterY-cameraPosition.y,cameraPosition.z,1.)).xyz;
  vec3 d=(objectInverse*vec4(dir.x+ripple*.126,-dir.y+ripple*.148,dir.z,0.)).xyz;
  if(d.z>=-.001)return color;
  vec2 q=o.xy+d.xy*((.101-o.z)/d.z);
  q.x-=glass.x*q.y;
  float b=max(abs(q.x),abs(q.y));
  float weight=reflection*(1.-smoothstep(-.52,.19,q.y));
  vec3 c=color+lime*.39*weight*exp(-abs(b-.5)*25.);
  if(b<.5){
    vec2 uv=vec2((q.x+glass.x*q.y)/(1.+glass.x),q.y);
    vec2 fit=min(vec2(1),vec2(glass.y,1./glass.y));
    uv=(uv+.5)*fit+(1.-fit)*vec2(glass.z,.5);
    c=mix(c,texture2D(filmMap,uv).rgb*.69+lime*.08,weight*.77);
  }
  return c;
}
void main(){
 vec3 eye=normalize(wp-cameraPosition);
 float daylight=toneDay();
 float vignette=smoothstep(.18,.82,length(gl_FragCoord.xy/viewport-.5));
 if(daylight>.999){
   // Raking daylight falling across the editing room floor.
   float band=eye.x-.34*eye.y+.033*cameraPosition.z;
   float sun=bell(band+.88,9.)+.5*bell(band+.23,56.);
   float line=sin((band+.01)*46.)*.5+.5;
   float foot=smoothstep(.05,.49,-eye.y);
   vec3 paper=porcelain+vec3(.047,.038,.029)*sun-vec3(.079,.065,.039)*foot;
   paper+=.027*foot*line*line*sun+.015*eye.y-.039*vignette;
   float glaze=1.-smoothstep(.795,1.,flight);
   float slit=gl_FragCoord.x/viewport.x-.19*eye.y-.15-.61*smoothstep(.756,.99,flight);
   paper+=vec3(.116,.085,.003)*glaze*(.62+bell(slit,24.));
   gl_FragColor=vec4(paper+rnd(gl_FragCoord.xy),1.);return;
 }
 bool lake=eye.y<0.;
 float rip=lake?rippleAt(eye.xy):0.;
 vec3 dir=normalize(vec3(eye.x+.048*rip,abs(eye.y)+.102*rip,eye.z));
 vec3 sun=normalize(beacon-cameraPosition);
 vec2 delta=dir.xy-sun.xy;
 vec3 c=dome(dir);
 vec2 q=dir.xy*vec2(.47,1.05)+vec2(time*.0018,.41);
 float vapor=cloud(q)*.71+cloud(q*2.65)*.29;
 float overcast=smoothstep(.32,.76,vapor+.08*dir.y);
 float border=bell(vapor-.51,240.);
 float shaft=delta.x-.54*delta.y;
 float fan=cloud(vec2(shaft*.94-time*.002,.55))*.64+cloud(vec2(shaft*3.4,.2))*.36;
 float sunbeam=bell(shaft,16.)*(.047+1.32*fan*fan);
 float light=(1.-stage)*smoothstep(.008,.175,dir.y);
 c*=1.-overcast*light*.34;
 c+=light*lightcol()*(.064*border*bell(delta.x,9.)+.48*sunbeam)*(1.-overcast*.77);
 c+=light*vec3(.045,.075,.15)*(vapor-.46);
 c+=lightcol()*(1.-stage)*(.078*bell(delta.y,15600.)+.066*bell(delta.y,1140.))*bell(delta.x,18.);
 // A distant alpine cirque beyond the moving banks. The same ray
 // samples its reflected image. Clouds and the sun stay in world space.
 float az=atan(dir.x,-dir.z);
 vec2 sampleDir=vec2(.46+.459*az+.0018*cameraPosition.x,.013+1.50*dir.y+.00042*(cameraPosition.z-12.));
 vec3 pass=texture2D(horizon,clamp(sampleDir,.001,.999)).rgb;
 float brightness=dot(pass,vec3(.21,.65,.14));
 float skylight=smoothstep(.53,.68,brightness)*smoothstep(.0,.155,dir.y);
 float veil=smoothstep(.57,.9,sampleDir.y)+.19*(1.-smoothstep(.065,.32,dir.y));
 vec3 massif=mix(vec3(.025,.058,.106),vec3(.53,.608,.72),clamp((brightness-.095)*1.6,0.,1.));
 massif+=vec3(.074,.105,.125)*exp(-dir.y*8.2);
 massif+=lightcol()*bell(delta.x,8.)*(.08+.22*brightness);
 massif*=mix(1.,.37,stage);
 c=mix(c,massif,(1.-veil)*(1.-skylight)*smoothstep(.001,.027,dir.y+.015));
 c+=vec3(.28,.313,.35)*bell(dir.y-.026,660.)*.19*(1.-stage);
 c+=lightcol()*bell(length(delta),720.)*.265*(1.-stage);
 if(lake){
   c=lakeColor(c,eye,rip);
   if(reflection>.01)c=bounced(eye,c,rip);
 }
 c+=ignition*vec3(.039,.042,.027);
 c*=1.-.37*vignette;
 gl_FragColor=vec4(mix(filmic(c),porcelain,daylight)+rnd(gl_FragCoord.xy),1.);
}
`,iv=`
uniform sampler2D graniteMap;
varying float mirror;
void main(){
 vec3 eye=normalize(wp-cameraPosition);
 float dist=length(wp-cameraPosition);
 float fog=1.-exp(-.024*max(0.,dist-4.));
 float h=abs(wp.y-waterY);
 float shore=exp(-h*2.);
 vec3 N=normalize(n);
 vec3 dir=vec3(eye.x,abs(eye.y),eye.z);
 vec3 sun=normalize(beacon-cameraPosition);
 float halo=bell(dir.x-sun.x,13.)*(1.-.7*stage);
 // Two scales of fractured granite, tilted bedding and a wet tide mark.
 if(mirror>.5) N.xz*=-1.;
 if(dot(N,vec3(eye.x,-abs(eye.y),eye.z))>0.)N=-N;
 // Use the steepest faces of each axis to hide stretched or repeating seams.
 vec3 axis=pow(abs(N),vec3(3.));
 axis/=max(.001,axis.x+axis.y+axis.z);
 float strata=cloud((wp.xz+vec2(h,-h)*.66)*.063)-.5;
 vec2 cliff=vec2(wp.z+.17*wp.x-.19*h,h+.175*wp.z-.22*wp.x)+vec2(.68,.36)*strata;
 vec3 block=texture2D(graniteMap,cliff*.157).rgb;
 vec3 chip=texture2D(graniteMap,vec2(-cliff.y+.37*wp.x,cliff.x)*.53).rgb;
 vec3 face=texture2D(graniteMap,vec2(wp.x+.17*h,h-.32*wp.x)*.246+strata*.27).rgb;
 vec3 cap=texture2D(graniteMap,wp.xz*.42+strata*.11).rgb;
 block=block*axis.x+cap*axis.y+face*axis.z;
 float lichen=cloud(cliff*.23);
 vec2 bevel=(block.xy-.5)*1.98+(chip.xy-.5)*.54;
 vec3 M=normalize(N+vec3(bevel.x*.68-.21*bevel.y,bevel.y,bevel.x));
 float grainy=clamp(block.z*.92+chip.z*.45-.15,.0,1.);
 float light=max(0.,dot(M,normalize(vec3(sun.x,.54,-.72))));
 float broken=smoothstep(.23,.65,cloud(vec2(wp.x-.43*h,wp.z+.55*h)*.069));
 float occlusion=smoothstep(.01,.8,block.z*.79+chip.z*.53);
 float back=pow(1.-min(abs(dot(eye,M)),1.),4.);
 float moss=smoothstep(.58,.95,lichen+.51*N.y-.19*strata)*smoothstep(.04,.39,h);
 float shine=dot(reflect(eye,M),sun);
 vec3 mineral=mix(vec3(.558,.554,.572),vec3(.302,.367,.192),moss);
 float shade=(.114+.50*light)*(.095+1.16*grainy)+.071*back*grainy;
 vec3 rock=vec3(.012,.017,.024)+mineral*shade;
 float fissure=smoothstep(.13,.72,grainy+.18*strata);
 rock*=(.43+.57*occlusion)*(.56+.52*fissure);
 rock+=vec3(.083,.078,.067)*fissure*grainy*(1.-moss);
 rock+=lightcol()*halo*(.015+.29*back+.34*light)*grainy*(.43+.89*broken);
 rock+=vec3(.063,.083,.113)*max(0.,M.y)*occlusion;
 rock+=lightcol()*(.05+.38*shore)*pow(max(0.,shine),39.);
 rock*=.69+.48*broken;
 rock*=mix(1.,.29,stage);
 vec3 air=dome(dir);
 // Diffuse the key over distant banks. Keep the near shore in silhouette.
 float shaft=dir.x-sun.x-.54*(dir.y-sun.y);
 float fan=cloud(vec2(shaft*.89-time*.002,.55));
 float veil=bell(shaft,15.)*smoothstep(8.,28.,dist)*(.027+fan*fan*.25);
 rock+=lightcol()*veil*(1.-stage);
 rock*=1.-.59*exp(-h*5.);
 float mist=(.009+.142*fog)*shore;
 // A thin polished band catches the sun just above the waterline.
 float seamWet=bell(h-.104-.058*strata,90.);
 rock+=lightcol()*seamWet*(.018+.28*halo*broken)*(.11+back+.65*grainy)*(1.-stage);
 rock*=.83+.17*smoothstep(.025,.31,h);
 rock*=.78+.31*smoothstep(.19,.57,block.z*.63+chip.z*.37);
 rock+=lightcol()*back*max(0.,M.y)*.12*broken*(1.-stage);
 mist+=.099*smoothstep(12.,32.,dist)*bell(h-1.1,.29)*(.44+halo);
 float drift=cloud(wp.xz*.041+vec2(.0,time*.0025));
 mist+=smoothstep(10.,39.,dist)*bell(h-.58,1.4)*(.16*drift);
 mist+=smoothstep(13.,38.,dist)*(.029+.095*halo)*bell(h-1.43,.83)*(.6+strata);
 vec3 c=mix(rock,air,min(.9,fog*.56+mist));
 c+=lightcol()*halo*exp(-h*.44)*(.009+fog*.067);
 if(mirror>.5){
    float rip=rippleAt(eye.xy);
    c=lakeColor(c*mix(.96,.74,fog),eye,rip);
 }
 c+=ignition*vec3(.019,.022,.018);
 float end=smoothstep(43.,75.,dist);
 c=mix(c,air*.63,end*.5);
 gl_FragColor=vec4(mix(filmic(c),porcelain,toneDay())+rnd(gl_FragCoord.xy),1.);
}
`,hl=`
uniform float acid,glow;
void main(){
 vec3 v=normalize(wp-cameraPosition),N=gl_FrontFacing?normalize(n):-normalize(n);
 vec3 r=reflect(v,N);
 float edge=pow(max(0.,1.-abs(dot(N,v))),3.);
 vec3 base=env(r)*(.64+.33*edge);
 base+=toneDay()*.22;
 base=mix(base,vec3(.46,.63,.035)+lime*(.94*edge+.52*env(r))+.15*env(r),acid);
 base=mix(base,lime*1.12,glow);
 gl_FragColor=vec4(base+rnd(gl_FragCoord.xy),1.);
}`,ul=`
 uniform float grade, brilliance, clap;
 varying vec3 localPos;
 void main(){
   vec3 V=normalize(cameraPosition-wp), N=gl_FrontFacing?normalize(n):-normalize(n);
   vec3 R=reflect(-V,N);
   float edge=pow(1.-clamp(dot(V,N),0.,1.),3.);
   vec3 L=env(R);
   float t=localPos.y+localPos.x*.052+.09*sin(.7*time);
   float strips=(.5+.5*sin(261.*localPos.y+localPos.z*7.))*(1.-smoothstep(.003,.021,fwidth(localPos.y)));
   float machining=field(localPos.yz*vec2(1.43,8.2));
   float bevel=1.-smoothstep(.002,.016,abs(localPos.z-.062));
   float gasket=1.-smoothstep(.0,.007,abs(localPos.z-.014));
   float line=exp(-abs(t-.13-.43*sin(.52*time))*21.);
   vec3 enamel=vec3(.112,.167,.012)+.49*L*lime+lime*(edge*.21+.19*line)+vec3(.03,.05,.01)*strips;
   vec3 obsidian=vec3(.017,.026,.039)+L*(.31+.48*edge)+vec3(.062,.085,.102)*line+.041*machining;
   vec3 color=mix(obsidian,enamel,brilliance*(.36+.53*smoothstep(.04,.072,localPos.z)));
   color=mix(color,obsidian*.5,brilliance*gasket);
   color+=brilliance*bevel*(lime*.245+L*.63);
   if(grade>1.5)color=mix(obsidian,vec3(.031,.043,.054)+L*.86+lime*.061,brilliance);
   else if(grade>.5)color=mix(obsidian,lime*(.93+.16*line)+.22*L,brilliance);
   color+=vec3(1.,1.,.86)*(.75*line+.44*clap)*brilliance*(.23+edge*.75);
   gl_FragColor=vec4(color+rnd(gl_FragCoord.xy),1.);
 }`,df=`
 uniform float opposite;
 varying vec3 localPos;
 void main(){
   vec3 N=normalize(n),V=normalize(cameraPosition-wp);
   float rate=(localPos.x+.49+(opposite-.5)*1.35*localPos.y)*6.;
   float wave=cos(rate*6.283185);
   float grooves=field(localPos.xy*vec2(.19,6.));
   float rim=smoothstep(.026,.036,abs(localPos.y));
   float pinShadow=smoothstep(.02,.15,localPos.x+.41);
   float d=max(.01,fwidth(wave));
   float ink=smoothstep(-d,d,wave);
   float first=1.-smoothstep(.26,.28,abs(localPos.x-.17));
   vec3 face=mix(vec3(.028,.032,.037),mix(vec3(.87,.86,.79),lime,first),ink);
   vec3 L=env(reflect(-V,N));
   face=mix(vec3(.027,.031,.033),face,smoothstep(.15,.82,N.z));
   float side=.77+.23*smoothstep(-.5,.36,localPos.x);
   float shine=bell(localPos.x-.32+(move-.44)*5.,49.);
   vec3 c=face*(.78+.26*N.y+.18*N.z+.067*grooves)*side;
   c+=L*(.105+rim*.33)+vec3(.16,.165,.19)*shine;
   c*=.48+.52*pinShadow;
   c+=rim*(.084+.15*shine)+.046*ignition;
   gl_FragColor=vec4(filmic(c)+rnd(gl_FragCoord.xy),1.);
 }`,sv=`
uniform sampler2D stillMap,filmMap;
uniform float prismatic,clap,splice,priorAspect,develop,monitor;
uniform sampler2D priorMap;
uniform float slant,playing,opacity,aspect,sourceAspect,focus,dim;
uniform vec4 crop;
void main(){
 vec2 uv=st*crop.zw+crop.xy;
 if(crop.w<0.){
   float rip=rippleAt((gl_FragCoord.xy/viewport-.5)*vec2(viewport.x/viewport.y,1.));
   uv+=rip*vec2(.044,.109)*smoothstep(0.,.31,uv.y);
 }
 uv.x+=slant*(st.y-.5);
 uv.x=(uv.x-.5)/(1.+slant)+.5;
 vec2 scale=min(vec2(1.),vec2(aspect/sourceAspect,sourceAspect/aspect));
 uv=uv*scale+(1.-scale)*vec2(focus,.5);
 vec3 color=texture2D(stillMap,uv).rgb;
 if(playing>.001){
   vec3 moving=texture2D(filmMap,uv).rgb;
   color=mix(color,moving,playing);
 }
 if(splice>.001){
    vec2 fit=min(vec2(1.),vec2(aspect/priorAspect,priorAspect/aspect));
    vec3 prev=texture2D(priorMap,(st-.5)*fit+.5).rgb;
    float blade=st.x-.22*(st.y-.5)-mix(1.14,-.14,splice);
    color=mix(color,prev,smoothstep(-.014,.014,blade))+lime*.51*bell(blade,7500.);
 }
 if(monitor>.5){
   // The blank glass reflects the sky. The scene remains visible around
   // the external monitor, even when an example has been selected.
   vec2 glass=st-vec2(.68,.6);
   float spec=bell(glass.x-.24*glass.y,13.)*bell(glass.y,3.);
   float scan=.5+.5*sin(st.y*470.);
   if(monitor>1.5){
     color=color*vec3(.127,.175,.21)+vec3(.013,.029,.044)+spec*vec3(.116,.081,.047);
     color+=vec3(.009,.011,.013)*scan;
   }else {
     // Show the entire selected composition inside the field monitor.
     vec2 windowUV=(st-.5)/scale.yx+.5;
     vec2 border=min(windowUV,1.-windowUV);
     float aperture=smoothstep(-.003,.002,min(border.x,border.y));
     vec3 pillar=vec3(.012,.017,.024)+color*.057;
     color=mix(pillar,texture2D(stillMap,windowUV).rgb,aperture);
     color+=spec*vec3(.032,.026,.011);
   }
   vec2 p=abs(st-.5)*vec2(aspect,1.);
   float axis=(1.-smoothstep(.0005,.003,min(p.x,p.y)))*(1.-smoothstep(.028,.031,max(p.x,p.y)));
   color=mix(color,vec3(.85,.9,.7),axis*.57*step(1.5,monitor));
 }
 // The same diagonal as the opening: the still develops in colour
 // as the brief enters. This pass is confined to the photo's own UVs.
 if(develop < .9999) {
   float bleed=.14/aspect+.017;
   float line=st.x-.259*(st.y-.5)/aspect-mix(-bleed,1.+bleed,develop);
   float old=smoothstep(-.004,.004,line);
   float grey=dot(color,vec3(.23,.66,.11));
   vec3 negative=vec3(.031,.045,.062)+vec3(.51,.57,.65)*grey;
   color=mix(color,negative,old);
   float beam=abs(line)*aspect;
   color+=lime*(.9*(1.-smoothstep(.002,.006,beam))+.16*exp(-beam*42.));
   color+=vec3(.4,.41,.31)*bell(st.y-.28-.55*develop,79.)*exp(-beam*35.);
 }
 float f=pow(max(0.,1.-abs(dot(normalize(n),normalize(cameraPosition-wp)))),3.);
 if(prismatic>0.001){
   vec2 m=min(st,1.-st);
   float b=min(m.x,m.y*.94);
   float sweep=exp(-abs(st.y+.13*st.x-.56-.51*sin(.56*time+.9))*30.);
   vec3 R=reflect(normalize(wp-cameraPosition),normalize(n));
   vec3 lobe=env(R+vec3(.0,(st.y-.5)*.8,.0));
   vec3 coating=lobe*vec3(.043,.051,.043)+.036*sweep+vec3(.06,.095,.038)*f;
   float ridge=1.-smoothstep(.001,.024,b);
   float scallop=1.-smoothstep(.001,.005,abs(b-.008));
   float pin=1.-smoothstep(.0003,.0038,abs(b-.005));
   float shadow=(1.-smoothstep(.0,.093,m.y))*step(.5,st.y)*smoothstep(.28,.35,move);
   color*=1.-shadow*(.42-.31*clap);
   float edgeFlash=bell(st.x-.46-5.*(move-.488),7.)*exp(-abs(1.-st.y)*7.);
   coating+=clap*edgeFlash*vec3(.37,.381,.25);
   color=mix(color,color*vec3(.94,.977,1.03)+coating+ridge*(lobe*.48+lime*.115)+pin*lime*.45+scallop*lobe*.22,prismatic);
 }
 color=color*dim+.15*f;
 if(crop.w<0.){
    float rip=rippleAt((gl_FragCoord.xy/viewport-.5)*vec2(viewport.x/viewport.y,1.));
    color*=.81+.43*rip;
    color+=spill*.09*st.y;
 }
 float fade=crop.w<0.?pow(st.y,3.2):1.;
 gl_FragColor=vec4(color,opacity*fade);
}`;function rv(){let i=gn("#space"),e=gn("#mode"),t={alpha:!1,antialias:!0,powerPreference:"high-performance",stencil:!1},n=i.getContext("webgl2",t);if(!n)return null;let s=new rl({canvas:i,context:n,...t});s.setClearColor(1118993);let r=new ai,a=new qt(48,1,.08,175),o,c,l,h,f=!0,d={},p=0,g=!1,v=!1,m=!0,u=0,S=0,T=0,_=0,b=0,E=0,R=0,L=0,M=0,A=active,I=active,N=performance.now(),O=0,V=scrollY,P=-1,B=-1,{grain:Q,rand:F}=$u(),X={spill:{value:new z},spillReach:{value:0},waterY:{value:0},grain:{value:Q},move:{value:0},flight:{value:0},time:{value:0},day:{value:0},ignition:{value:0},seam:{value:1},viewport:{value:new nt(1,1)},stage:{value:0},warmth:{value:1},beacon:{value:new z}};function Z(J,ue={},Ue={}){let Ne={...X};return Object.keys(ue).forEach(et=>Ne[et]={value:ue[et]}),new Bt({vertexShader:cl,fragmentShader:tv+J,uniforms:Ne,...Ue})}function oe(J,ue){return J.add(ue),ue}let se=(J,ue,Ue)=>oe(J,new pt(ue,Ue)),Te=J=>oe(J,new _n),He=Z(hl,{acid:0,glow:0},{side:Lt}),Ke=Z(hl,{acid:0,glow:.31}),ne=Z(hl,{acid:1,glow:0},{side:Lt}),re=Z(hl,{acid:1,glow:1}),_e=new ai,ze=se(_e,new di(120,32,24),Z(nv,{objectInverse:new St,glass:new z,reflection:0,filmMap:null},{side:an,depthWrite:!1}));ze.renderOrder=-10;let j=Te(_e),Se=new Kr,ke=new Map;function C(J,ue=!1){if(!ke.has(J)){let Ue=Se.load(J,Ne=>{if(ue){let et=()=>{!g||v||document.hidden||(s.initTexture(Ne),wn())};window.requestIdleCallback?requestIdleCallback(et,{timeout:220}):setTimeout(et,0)}wn()},void 0,()=>br());Ue.anisotropy=2,ke.set(J,Ue)}return ke.get(J)}let Ie=new Xr(film);Ie.minFilter=Yt,Ie.magFilter=Yt;let me=C(works[0].poster),ce=matchMedia("(pointer:coarse)").matches||compact,de,We=!1,he=C("media/ridge.webp");ze.material.uniforms.horizon={value:he};let Ee=C(ce?"media/slate-sm.webp":"media/slate.webp");Ee.wrapS=Ee.wrapT=$i;let Ae=Z(iv,{graniteMap:Ee},{side:Lt});Ae.vertexShader=`uniform vec2 viewport; uniform float time; varying float mirror;
`+cl.replace("wp=w.xyz;","mirror=uv.x; float narrow=uv.y*(1.-smoothstep(.46,1.55,viewport.x/viewport.y)); w.x*=1.-.69*narrow; w.y-=position.y*.47*narrow; wp=w.xyz; if(mirror>.5){float f=smoothstep(0.,.92,-position.y); wp.y+=f*(.038*sin(time+wp.z*25.)+.023*cos(wp.z*41.-time*1.32));wp.x+=f*.048*sin(wp.z*7.+time*.36); w.xyz=wp;}");let Pe=new Ut,w=[],x=[],U=[],q=uf(s,r,_e,a,X,ce),ie=ff({world:j,bank:w,coords:x,indices:U,mobile:ce,mat:Z,texture:C,mesh:se});function Y(J,ue,Ue,Ne,et,Xe,it){let at=ce?57:94,ht=ce?6:9,zt=[],Ai=(F()-.5)*.46;for(let kt=0;kt<=at;kt++){let Sn=kt/at,Ft=2*Sn-1,Tt=Ue+Ft*Ne,At=1.1*Math.sin(Tt*1.28+ue*7.6)+.52*Math.cos(Tt*3.18)+.27*Math.sin(Tt*6.34),Pt=Math.pow(Math.max(0,1-Math.abs(Ft)**1.6),.68),tn=Pt*it*(.81+At*.089+.116*F()+.195*Math.sin(Ft*4.1+ue*5.3)),Gi=et+Xe*(.72*Math.pow(Math.abs(Ft),1.62)+.095*At)+.11*F();for(let vn=0;vn<=ht;vn++){let Nt=vn/ht,Hn=Math.sin(Tt*1.15+Nt*3.1)*Math.sin(Tt*.65-Nt*5.7),ei=Xe*(Nt+.42*Nt*Nt+.117*Hn*Nt),Tn=tn*Math.sin(Nt*Kt)**(.77+.24*Math.cos(Tt*.87));Tn+=(F()-.48)*.194*it*Pt*(.3+Nt),Tn*=1+.112*Hn-.137*Math.max(0,Math.sin(5*Ft+ue*.7)),(!vn||!kt||kt===at||vn===ht)&&(Tn=0),zt.push([J*(Gi+ei*(.96+Ai*Nt)+(F()-.5)*.37),Math.max(0,Tn),Tt+Nt*(Ai+At*.15)+(F()-.5)*.145])}}ie.grow(zt,at,ht);for(let kt=0;kt<2;kt++){let Sn=w.length/3;for(let[Tt,At,Pt]of zt)w.push(Tt,kt?-At:At,Pt),x.push(kt,0);let Ft=Ue<-50?2:1;for(let Tt=0;Tt<at;Tt+=Ft)for(let At=0;At<ht;At++){let Pt=Sn+Tt*(ht+1)+At,tn=Pt+(ht+1)*Math.min(Ft,at-Tt);J>0?U.push(Pt,tn,Pt+1,Pt+1,tn,tn+1):U.push(Pt,Pt+1,tn,Pt+1,tn+1,tn)}}}for(let J of[-1,1]){let ue=0;for(let[Ue,Ne,et,Xe,it]of[[1,7.9,5.15,4.85,3.98],[-10,9.3,6.8,5.44,5.44],[-21,11.1,5.07,7,5.94],[-37,12,8.2,5.3,6.92],[-54,16,9.5,6.2,5.4],[-68,12,6.1,6.4,6.06],[-87,17,7.4,6,6.8],[-106,17,4.8,7,8.4]])Y(J,++ue+J,Ue+J*2.4,Ne,et+J*.6,Xe,it*(J<0?1.19:.85))}let xe=ie.place();Pe.setAttribute("position",new vt(w,3)),Pe.setAttribute("uv",new vt(x,2)),Pe.setIndex(U),Pe.computeVertexNormals(),se(j,Pe,Ae).renderOrder=-1;let te=new Float32Array(3*(ce?540:840));for(let J=0;J<te.length;J+=3)te[J]=(F()-.5)*22,te[J+1]=F()*11,te[J+2]=F()*80-65;let K=new Ut;K.setAttribute("position",new Qt(te,3));let be=oe(r,new _s(K,new Bt({uniforms:X,transparent:!0,depthWrite:!1,vertexShader:`
 uniform float time;uniform vec2 viewport;varying float fade;
 void main(){vec3 p=position;
 p.x+=.13*sin(time*.28+p.y);p.y+=.17*sin(time*.36+p.x);
 vec4 v=modelViewMatrix*vec4(p,1.);
 float nearBlur=1.-smoothstep(1.,5.6,-v.z);
 gl_PointSize=clamp((.013+.023*nearBlur)*viewport.y/max(1.2,-v.z),1.,18.);
 fade=smoothstep(.65,2.7,-v.z)*(1.-smoothstep(8.,23.,-v.z))*(1.-.73*nearBlur);
 gl_Position=projectionMatrix*v;}`,fragmentShader:`
 uniform float day;varying float fade;
 void main(){gl_FragColor=vec4(mix(vec3(.97,1.,.8),vec3(.39,.42,.25),day),.55*fade*(1.-smoothstep(.11,.5,length(gl_PointCoord-.5))));}`}))),fe=new Zt(1,1);function ye(J,ue,Ue){let Ne=Z(sv,{stillMap:C(ue),filmMap:me,slant:0,prismatic:0,monitor:0,clap:0,splice:0,develop:1,priorMap:me,priorAspect:1,playing:0,opacity:1,aspect:Ue,sourceAspect:1.77778,focus:.5,dim:1,crop:new yt(0,0,1,1)},{transparent:!0});return se(J,fe,Ne)}function Oe(){return source===active&&film.readyState>=2&&film.videoWidth>0&&film.videoHeight>0&&!film.error}let Le=0,Me=-1;function qe(J,ue,Ue,Ne=.5,et=!1){let Xe=J.material.uniforms,it=C(ue);Xe.stillMap.value=it,Xe.sourceAspect.value=it.image?it.image.width/it.image.height:1.77778,Xe.aspect.value=Ue,Xe.focus.value=Ne,Xe.playing.value=et&&Oe()?Le:0,Xe.filmMap.value=Xe.playing.value?Ie:it,Xe.playing.value&&(Xe.sourceAspect.value=film.videoWidth/film.videoHeight)}function D(J,ue,Ue,Ne=.024,et=0){let Xe=new vr(J,ue,Ue,ce?1:2,Ne);if(et){let it=new St().set(1,et,0,0,0,1,0,0,0,0,1,0,0,0,0,1);Xe.applyMatrix4(it)}return Xe}let le=Te(r),ve=Te(le),we={value:.62},pe={value:1},ae={value:0};function Be(J){let ue=J.material;return ue.uniforms.shear=we,ue.uniforms.brilliance=pe,ue.uniforms.clap=ae,ue.vertexShader=`uniform float shear;
`+cl.replace("vec4 w=modelMatrix*vec4(position,1.);","vec4 w=modelMatrix*vec4(position.x+shear*position.y,position.yz,1.);").replace("vec4(normal,0.)","vec4(normal.x,normal.y-shear*normal.x,normal.z,0.)"),J.frustumCulled=!1,J}let $e=Z(ul,{grade:0},{side:Lt}),xt=Z(ul,{grade:1},{side:Lt}),lt=Z(ul,{grade:2},{side:Lt});Be(se(ve,D(1,1,.188,.025),$e)),Be(se(ve,D(1.006,1.004,.022,.009),xt)).position.z=-.041,Be(se(ve,D(.988,.991,.014,.006),lt)).position.z=.093;let ln=Be(ye(le,works[0].poster,1));ln.position.z=.101,ln.material.uniforms.prismatic={value:1};let Mn=Z(df,{opposite:0}),vi=Z(df,{opposite:1}),Ct=Te(le),Gn=Te(Ct);se(Ct,D(1,.076,.1,.009),Mn).position.set(0,.038,0),Gn.position.set(-.46,.077,0);let Fi=se(Gn,D(1,.076,.1,.009),vi);Fi.position.set(.46,.038,0),se(Ct,D(.099,.141,.023,.011),He).position.set(-.451,.076,.061);let xi=[],Kn=Z(`varying vec3 localPos;
    void main(){
      vec2 p=localPos.xy;
      float r=length(p),a=atan(p.y,p.x);
      float shine=.49+.38*cos(a*2.-move*7.-.7)+.13*sin(a*8.);
      vec3 c=vec3(.73,.78,.83)*(.32+.78*shine);
      float screw=max(abs(p.y+.3*p.x)-.096,abs(p.x)-.48);
      c*=.11+.89*smoothstep(-.04,.052,screw);
      c*=1.-.81*smoothstep(.63,.78,r);
      c+=vec3(.48,.52,.56)*bell(r-.878,120.)*shine;
      gl_FragColor=vec4(c,1.);
    }`);for(let J=0;J<2;J++){let ue=se(Ct,new Qr(1,24),Kn);ue.position.set(-.453,.045+J*.061,.076),xi.push(ue)}se(Ct,D(.987,.004,.013,.001),re).position.set(.005,.005,.051);let Oi=Array.from({length:7},(J,ue)=>{let Ue=ue-3,Ne=Ue?Te(r):le;Ue&&(se(Ne,D(1,1,.026,.005),He),se(Ne,D(1,.003,.005,.001),ne).position.set(0,-.498,.014));let et=Ue?ye(Ne,works[0].poster,1):ln;Ue&&(et.position.z=.014);let Xe=ye(Ne,works[0].poster,1);return Xe.position.set(0,-1.018,.011),Xe.material.uniforms.crop.value.set(0,1,1,-1),Xe.material.depthWrite=!1,{node:Ne,face:et,echo:Xe,k:Ue}}),$n=Te(r),_r=se($n,D(1,1,.035,.008),He);_r.position.z=-.019;let Is=ye($n,works[8].poster,1),Vn=J=>{let ue=serviceWorks[J];return ue===5?works[ue].poster:"media/still-"+ue+".jpg"},jn=Te(r),Ps="media/evening.webp",y=ye(jn,works[0].poster,1),k=Te(jn),$=ye(k,works[0].poster,1),ee=Z(`
    void main(){
      vec3 viewDir=normalize(wp-cameraPosition);
      vec3 spec=env(reflect(viewDir,normalize(n)));
      float light=smoothstep(.02,.58,st.y+.32*st.x);
      vec3 metal=vec3(.03,.037,.04)+(.033+.185*light)*spec;
      metal+=lightcol()*bell(st.y-.989,1300.)*.48*st.x;
      gl_FragColor=vec4(metal+rnd(gl_FragCoord.xy),1.);
    }`),G=se(k,D(1.113,1.186,.109,.038),ee);G.position.z=-.061;let ge=se(k,D(1.023,1.04,.045,.012),He);ge.position.z=-.023;let Re=se(k,D(.055,1,.048,.009),ee),Fe=se(k,D(.007,1,.048,.003),He);se(k,D(.186,.073,.118,.02),He).position.set(0,-.616,-.02),se(k,D(.022,.172,.055,.009),He).position.set(.562,-.058,-.039),se(k,D(.036,.011,.006,.002),re).position.set(.449,.554,-.003);let De=-2,Ye=-1/0,Ge=Te(r),Ve=Te(Ge),je=(J,ue,Ue,Ne,et=Ge)=>{let Xe=se(et,new Jr(J,ue,10,96),Ne);return Xe.position.z=Ue,Xe},mt=new es(.455,.485,.38,96);mt.rotateX(Kt*.5),se(Ge,mt,He);let Rt=se(Ve,new es(.5,.5,.15,112,1,!0),Z(`
    void main(){
      vec3 V=normalize(cameraPosition-wp);
      float serration=sin(6.283185*st.x*112.)*(1.-smoothstep(.002,.01,fwidth(st.x)));
      vec3 L=env(reflect(-V,normalize(n)));
      gl_FragColor=vec4((.061+.39*L)*(.72+.28*serration)+.03,1.);
    }`));Rt.rotation.x=Kt*.5,je(.478,.013,-.134,Ke),je(.479,.006,-.114,ne),je(.478,.012,.081,Ke),je(.447,.014,.188,He),je(.423,.004,.19,Ke),je(.35,.012,.193,He),je(.336,.006,.196,ne),je(.304,.009,.197,Ke);let bt=se(Ve,new Yr(.357,.426,128),Z(`
    varying vec3 localPos;
    void main(){
      float rad=length(localPos.xy);
      float u=atan(localPos.y,localPos.x)/6.283185+.5;
      float major=step(.8,cos(6.283185*u*20.));
      float span=clamp(fwidth(u)*50.,.034,.46);
      float lines=1.-smoothstep(.14-span,.14+span,abs(fract(u*100.+.5)-.5));
      float ink=smoothstep(.386-major*.019,.389-major*.019,rad)*(1.-smoothstep(.408,.415,rad))*lines;
      vec3 tint=mix(vec3(.62,.68,.67),lime,step(.955,u));
      gl_FragColor=vec4(vec3(.048,.057,.061)+tint*ink,1.);
    }`));bt.position.z=.195;let gt=Z(`
  varying vec3 localPos;
  uniform float opening,spin;
  void main(){
    vec2 p=localPos.xy/.31;
    float r=length(p),a=atan(p.y,p.x)+spin;
    float seg=6.283185/11.;
    float f=mod(a+seg*.5,seg)-seg*.5;
    float hole=opening/cos(f);
    float vane=fract((a+r*1.57)/seg);
    vec3 N=normalize(n);
    vec3 R=reflect(normalize(wp-cameraPosition),N);
    vec3 coating=mix(vec3(.031,.048,.066),vec3(.045,.078,.067),r);
    coating+=.06*vec3(.34,.63,.79)*sin(r*34.+.36*sin(a));
    vec3 c=vec3(.007,.009,.023);
    c+=mix(vec3(.145,.181,.189),vec3(.026,.039,.05),vane)*smoothstep(hole-.01,hole+.01,r)*(.54+.46*cos(a));
    c+=coating*(.67+.31*cos(10.*r));
    c+=vec3(.081,.151,.211)*env(R);
    c+=vec3(.27,.44,.26)*bell(r-.755,490.)*max(0.,sin(a*2.));
    vec2 spot=p-vec2(-.32+.19*sin(spin),.44+.1*cos(spin));
    float softbox=max(abs(spot.x-.47*spot.y)-.083,abs(spot.y)-.031);
    c+=vec3(.58,.81,.94)*(.66*(1.-smoothstep(.0,.031,softbox))+.43*bell(length(spot),51.));
    float arc=bell(r-.827,540.)*bell(p.x-.14*p.y-.38,7.);
    c+=vec3(.41,.57,.72)*arc;
    c+=vec3(.33,.23,.09)*bell(r-.59,580.)*bell(p.x+.55,24.);
    c+=vec3(.09,.105,.131)*bell(r-hole-.011,2700.);
    c+=vec3(.31,.31,.59)*bell(length(p-vec2(.35,-.33)),22.);
    float slash=max(abs(p.x-.265*p.y)-.064,abs(p.y)-.318);
    c+=lime*(.98*(1.-smoothstep(0.,.016,slash))+.20*exp(-max(.0,slash)*9.));
    c*=1.-.74*smoothstep(.83,1.,r);
    gl_FragColor=vec4(c+rnd(gl_FragCoord.xy),1.);
  }`,{opening:.5,spin:0}),Qe=se(Ge,new di(.31,80,38,0,ev,0,Kt*.5).rotateX(Kt*.5),gt);Qe.scale.z=.29,Qe.position.z=.195,se(Ge,D(.013,.035,.014,.003,.265),re).position.set(0,.437,.197);let st=Te(r),cn=Z(ul,{grade:0,brilliance:1,clap:0},{side:Lt});se(st,D(.188,1,.123,.015,.265),cn);let zi=se(st,D(.167,.977,.005,.002,.265),ne);zi.position.z=.062,se(st,D(.013,.975,.01,.004,.265),re).position.set(-.072,0,.065);let ki=Te(r),wt=Z(`
 void main(){
   float f=toneDay();
   if(f<.003)discard;
   vec3 N=normalize(n),rd=normalize(wp-cameraPosition);
   float stripe=wp.y-wp.z*.54+wp.x*.072;
   float shafts=smoothstep(-.36,.46,sin(stripe*1.76));
   float edge=1.-abs(dot(rd,N));
   float diffuse=max(0.,dot(N,normalize(vec3(-.69,.37,.5))));
   float mood=.806+.069*diffuse+.038*shafts+.046*edge*edge+.022*field(wp.yz*.05);
   mood+=.022*cloud(wp.xy*.18)+.016*bell(wp.x-.3*wp.y-5.,4.);
   vec3 c=vec3(1.,.995,.953)*mood;
   float fog=smoothstep(7.,28.,length(wp-cameraPosition));
   gl_FragColor=vec4(mix(c,porcelain,fog)+rnd(gl_FragCoord.xy),f);
 }`,{},{side:zn,transparent:!0,depthWrite:!1});wt.vertexShader=cl.replace("modelMatrix*vec4(position,1.)","modelMatrix*instanceMatrix*vec4(position,1.)").replace("normalMatrix*vec4(normal,0.).xyz","normalMatrix*mat3(instanceMatrix)*normal");let $t=new Hr(D(.61,15,1.17,.073,.265),wt,32);$t.renderOrder=-3;let jt=new yn;for(let J=0;J<$t.count;J++){let ue=J%2?1:-1;jt.position.set(ue*(6.48+Math.sin(J*.14)*1.55)-.75,3,-23-Math.floor(J/2)*1.42),jt.rotation.y=ue*.35,jt.updateMatrix(),$t.setMatrixAt(J,jt.matrix)}ki.add($t);let en=compact?1e3:1750,Ht=new Float32Array(3*en);for(let J=0;J<Ht.length;J++)Ht[J]=F();let Ds=new Ut;Ds.setAttribute("position",new Qt(Ht,3));let hn=oe(r,new _s(Ds,new Bt({uniforms:{...X,amount:{value:1}},transparent:!0,depthWrite:!1,blending:is,vertexShader:`
  uniform float time,move,ignition; varying float alpha;
  void main(){
    float u=position.x,h=(position.y-.5),a=6.283*position.z+time*.084;
    float d=pow(position.z,3.);
    vec3 p=vec3(h*.71+.5*d*cos(a)+.07*cos(u*9.+time*.48),u-.5,.39*d*sin(a)+h*.26);
    float wake=smoothstep(.364,.638,move);
    float angle=6.28318*u+2.3*d+time*.31;
    vec3 arc=vec3(.52*cos(angle),.48*sin(angle)+.19*d,.19*d+.28*sin(angle+2.));
    p=mix(p,arc+.12*(position.yxz-.5),wake*.94);
    p.y+=sin(wake*3.14159)*(.37*(position.z-.5)+.11*cos(position.x*8.+a));
    p+=ignition*vec3(h*.22,d*.21,d*.36);
    p.x+=.265*p.y;
    vec4 v=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*v;
    gl_PointSize=clamp((2.3+1.4*cos(23.*u+time))*8./max(1.,-v.z),1.,4.);
    alpha=(.3+.5*d)*smoothstep(.0,.14,u)*(1.-smoothstep(.85,1.,u));
  }`,fragmentShader:`uniform float amount; varying float alpha;void main(){
  gl_FragColor=vec4(.93,1.,.45,amount*alpha*(1.-smoothstep(.1,.5,length(gl_PointCoord-.5))));
  }`})));hn.frustumCulled=!1;let Oc=new Ut,co=new Qt(new Float32Array(6),3);Oc.setAttribute("position",co);let fl=oe(le,new _s(Oc,new Bt({transparent:!0,depthTest:!1,depthWrite:!1,blending:is,uniforms:{...X,strength:pe},vertexShader:`
      uniform vec2 viewport;
      uniform float time,move,ignition,strength;
      varying float energy;
      void main(){
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        float top=step(.0,position.y);
        float phase=sin(time*.85+3.8*top+move*15.);
        energy=strength*(.1+.72*pow(.5+.5*phase,5.)+.9*ignition*top);
        gl_PointSize=clamp(viewport.x*(.086+.056*energy),42.,148.);
      }`,fragmentShader:`
      varying float energy;
      void main(){
        vec2 p=gl_PointCoord-.5;
        float d=length(p);
        float shaft=exp(-abs(p.y)*148.-abs(p.x)*6.);
        float power=exp(-d*16.)+.54*shaft+.58*exp(-d*83.);
        gl_FragColor=vec4(1.,.947,.713,power*energy*(1.-smoothstep(.35,.49,d)));
      }`})));fl.frustumCulled=!1,fl.renderOrder=5;let zc=new z,pf=new oi,mf=new Qn,dl=2*Math.tan(a.fov*Kt/360);function Ls(J,ue,Ue,Ne,et,Xe,it=0,at=0,ht=0){let zt=Ne*dl;J.position.set((ue-.5)*zt*l,(.5-Ue)*zt,-Ne).applyQuaternion(a.quaternion).add(a.position),J.quaternion.copy(a.quaternion).multiply(pf.setFromEuler(mf.set(at,it,ht,"YXZ"))),J.scale.set(et*zt*l,Xe*zt,zt*Math.min(Xe,et*l))}let kc=new z;function gf(J,ue,Ue){J.updateWorldMatrix(!0,!1);let Ne=ze.material.uniforms;Ne.objectInverse.value.copy(J.matrixWorld).invert(),Ne.glass.value.set(we.value,ue,Ue),kc.set(-we.value*.5,-.5,.101).applyMatrix4(J.matrixWorld);let et=kc.y-.103,Xe=a.position.y-.73,it=Math.max(0,.6-Math.abs(Xe-et));X.waterY.value=(Math.min(Xe,et)-it*it/2.4)*(1-Je(.5,.88,progress)),j.position.y=X.waterY.value}function Gc(J,ue){let Ue=ze.material.uniforms;Ue.reflection.value=J,Ue.filmMap.value=ue}let ho=gn(".launch"),yr=0,os=-1,pl=.18,Vc=new Float32Array(7),Mr=[[1,.49,.19],[.13,.39,1],[.56,.76,.97],[1,.84,.059],[1,.22,.09],[.96,.49,.073],[.36,.58,1],[1,.48,.12],[.66,1,.28],[.88,.68,.4],[1,.29,.05]].map(J=>new z(...J)),Us=new z;function vf(J,ue){let Ue=Je(.081,.348,J),Ne=Je(.106,.365,J),et=Je(.408,.488,J),Xe=Je(.493,.763,J),it=Je(.5,.622,J),at=Math.exp(-Math.pow((J-.488)/(J<.488?.013:.028),2)),ht=Je(.462,.87,J),zt=Je(galleryExit,.305,ue),Ai=h?.5:.729,kt=Math.min(c<715?.261:.311,.742*l),Sn=h?c<715?.277:.285:short?.5:.481,Ft=h?kt:Math.min(short?.565:.62,l*.58),Tt=Ft*(h?.53:.476)/l,At=Math.min(h?.688:.463,(short?.497:.642)/l),Pt=Math.min(At*l*(h?.88:.556),.37),tn=Math.sin(O*.52),Gi=ut(Ai+T*.014,.5,Ue)+(h?.017:.022)*Math.sin(2*Kt*Ue),vn=ut(Sn+tn*.005,.578,Ue)-.041*it,Nt=ut(Tt*(1+.04*yr),At,Ne),Hn=ut(Ft*(1+.02*yr),Pt,Ne);we.value=ut(.736,0,Ne);let ei=1-Je(.06,.32,J),Tn=1-Je(.486,.759,J),ls=source===active&&Oe(),xn=X.spill.value,Ln=Mr[active]||Mr[0];Us.copy(Mr[A]||Ln).lerp(Ln,1-Math.abs(b)),os>=0&&fine.matches&&canMove()&&os!==active&&Us.lerp(Mr[os]||Ln,.36),Us.multiplyScalar(Je(.42,.86,J)*(1-Je(.05,.36,ue))),ue>.12&&ue<.54&&Us.lerp(Mr[0],.63*Je(.12,.26,ue)*(1-Je(.29,.54,ue))),xn.lerp(Us,canMove()?pl:1),X.spillReach.value=ue>=.55?0:Math.min(.55,frameWidth/o*.47+.083),X.ignition.value=at,pe.value=Tn,ae.value=at;let Un=h?1.1:1,Dt=zt*Un,nn=film.currentTime,Wn=ls?nn<2.125?.515:ut(.702,.409,Je(2.125,8.1,nn)):.61,En=1+(.073*Je(.34,.49,J)+.125*it)*(1-Xe),sn=Math.abs(b),ti=Math.sign(b),Vi=Math.min(o*(compact&&!short?.79:.55),stageH*(works[A].portrait?.635:1.7778)),cs=compact?14:Math.max(21,o*.018),rn=(un,fn)=>{let Bn=0,Cn=fn/2;for(let Ze=1;Ze<=Math.abs(un);Ze++){let _i=Wt(Ze),wr=sw*.5*Math.cos(_i),po=sw*.5*dl*Math.abs(Math.sin(_i))/c;Bn=(Cn+cs)*(1+po)+wr,Cn=(Bn+wr)/(1-po)}return Math.sign(un)*Bn},Wt=un=>-Math.sign(un)*Math.min(29,Math.abs(un)*15)*Kt/180,Xn=un=>un?(short?.535:.488)+Math.abs(un)*.005:short?.535:.488,An=xn.distanceToSquared(Us)>9e-5&&ue<.55;for(let un=0;un<Oi.length;un++){let{node:fn,face:Bn,echo:Cn,k:Ze}=Oi[un],_i=list[(list.indexOf(active)+Ze+list.length*3)%list.length],wr=list.length/2,po=Math.abs(Ze)>wr||Ze&&Math.abs(Ze)===wr&&Math.sign(Ze)!==Math.sign(list.indexOf(_i)-list.indexOf(active)),hs=Math.sign(Ze),Xc=Math.abs(Ze)*.02,qc=Je(.483+Xc,.756+Xc,J),Ns=Ze?Un*Je(.016,.205,ue):Dt;if(fn.visible=ue<(Ze?.21:.312)&&!po&&(!Ze||qc>0),!fn.visible)continue;let Os=Ze+ti,Qc=ut(Ze?sw:frameWidth,Os?sw:Vi,sn),Yc=ut(Ze?sh:frameHeight,Os?sh:frameHeight,sn),Jc=os===_i&&J>=galleryEntry&&ue<.01&&!paused&&canMove()?1:0,Sr=Vc[un]=ut(Vc[un],Jc,pl);An||(An=Math.abs(Sr-Jc)>.008);let yf=ut(rn(Ze,frameWidth),rn(Os,Vi),sn)+R,Mf=ut(Xn(Ze),Xn(Os),sn),ci=Ze?qc:Xe,Zc=hs||-1,Kc=.5+yf/o,$c=Mf,jc=ut(Wt(Ze),Wt(Os),sn),bf=Math.sin(sn*Kt),wf=Ze?hs*(1-ci)*(.21+Math.abs(Ze)*.046):0,yl=ci*(1-ci)*4,Sf=(Ze?Kc+wf:ut(Gi,Kc,Xe))+Zc*Ns*(Ze?1.15:1.09),eh=(Ze?$c+hs*.056*yl:ut(vn,$c,Xe))-.034*Ns,Tf=(Ze?9+(1-ci)*10:ut(7.3-2.55*Ue,9,ci))+.26*Math.abs(Ze)-Sr*.15-bf*(Ze?-.26:.38)-5.2*Ns,th=(1+Ns*(Ze?.58:.71)+Sr*(Ze?.035:.014))*(Ze?1:En),Ml=(Ze?Qc/o*(.75+.25*ci):ut(Nt,Qc/o,Xe))*th,mo=(Ze?Yc/c*(.72+.28*ci):ut(Hn,Yc/c,Xe))*th,Ef=Ze?jc-hs*.63*(1-ci)+hs*.034*Sr:ut(((h?.274:.167)+T*.285+.067*tn)*ei-.215*Math.sin(Kt*Ne)+.104*yl,jc,Xe),Cf=Ze?0:-.097*ei+_*.116*ei-.041*Ue*(1-Xe),Rf=(Ze?-hs*.052*yl:-.055*Math.sin(Ue*Kt)+.024*ei)+.061*Ns;if(Ls(fn,Sf,eh,Tf,Ml,mo,Ef-Zc*.66*Ns,Cf,Rf),Ze&&J>=galleryEntry&&ue<=galleryExit){let us=cardEls[_i],zs=Wt(Ze),go=sw*.5*dl*Math.abs(Math.sin(zs))/c,ih=Math.abs(rn(Ze,frameWidth)),rh=sw*.5*Math.cos(zs),oh=(ih-rh)/(1+go),ah=(ih+rh)/(1-go),lh="translate(-50%,-50%) translate3d("+(hs*(oh+ah)*.5+R)+"px,"+(Xn(Ze)-.48)*c+"px,0) scaleX("+(ah-oh)/sw+")";us.style.transform!==lh&&(us.style.transform=lh)}if(!Ze){let us=ut(1.53,.085,Je(.408,.837,J));fn.scale.z*=us,Bn.material.uniforms.slant.value=we.value,Bn.material.uniforms.prismatic.value=Tn;let zs=Je(.236,.336,J)*(1-it);Ct.visible=zs>.001,Ct.scale.set(1,ut(.001,h?1.12:1.265,zs),ut(.65,1,zs)),Ct.position.set(we.value*.49,.495,.046);for(let go of xi)go.scale.set(.015,Math.min(.023,.015*fn.scale.x/(fn.scale.y*Ct.scale.y)),1);Gn.rotation.z=(h?.367:.265)*Je(.261,.366,J)*(1-et)+.021*Math.sin(Kt*Je(.486,.525,J)),Gc(.91*(1-ht),ls?Ie:me),fl.visible=hn.visible=Tn>.005,co.setXYZ(0,-.49+.497*we.value+.022*Math.sin(O*.65)+.93*Je(.431,.527,J),.497,.103),co.setXYZ(1,.49-.497*we.value,-.497,.103),co.needsUpdate=!0,hn.position.copy(fn.position),hn.quaternion.copy(fn.quaternion),hn.scale.copy(fn.scale),hn.scale.x*=2.1,hn.material.uniforms.amount.value=Tn*(.63+at*.34)}let bl=_i===0&&!Ze?ut(Wn,h?.666:.5,Xe):.5,nh=Ml*l/mo*(Ze?1:1+we.value);if(qe(Bn,works[_i].poster,nh,bl,!Ze),!Ze&&ht<1&&gf(fn,nh/Bn.material.uniforms.sourceAspect.value,bl),Bn.material.uniforms.dim.value=(ut(Ze?.6:1,Os?.6:1,sn)+Sr*(Ze?.26:.025))*(Ze?1-.78*Je(0,.153,ue):1-.56*Je(.06,.21,ue)),Bn.material.uniforms.opacity.value=1,Cn.visible=ci>.33&&ue<.21,Cn.visible){qe(Cn,works[_i].poster,Ml*l/mo,bl,!Ze);let us=Math.max(0,.742-(eh+.5*mo));Cn.scale.x=1+us*.4,Cn.material.uniforms.dim.value=Ze?.48:.78,Cn.material.uniforms.opacity.value=(Ze?.24:.42)*Je(.33,1,ci)*(1-Je(0,.21,ue))/(1+us*4)}}return ue>=.356&&(hn.visible=!1),An}let ml={priceTitle:gn(".priceintro h2"),faqTitle:gn(".ask h2"),intro:gn(".priceintro .body"),ask:gn(".ask .link"),services:gn("#services"),sample:gn(".stack"),pricing:gn("#pricing"),faq:gn("#faq"),contact:gn("#contact"),scene:gn(".scene"),field:gn(".viewfinder"),footer:gn("footer"),word:gn(".word i")};function xf(J){let ue=0,Ue=0;for(let Ne=J;Ne;Ne=Ne.offsetParent)ue+=Ne.offsetTop,Ue+=Ne.offsetLeft;return{x:Ue+J.offsetWidth*.5,y:ue+J.offsetHeight*.5,w:J.offsetWidth,h:J.offsetHeight,top:ue}}function gl(){if(!g)return;o=W,c=H,l=o/c,h=compact&&l<1,a.aspect=l,a.updateProjectionMatrix();let J=Math.min(devicePixelRatio||1,ce?1.5:1.32,Math.sqrt((ce?735e3:205e4)/(o*c)));(i.width!==Math.floor(J*o)||i.height!==Math.floor(J*c))&&s.setSize(Math.floor(J*o),Math.floor(J*c),!1),q.size(i.width,i.height);for(let[Ue,Ne]of Object.entries(ml))d[Ue]=xf(Ne);let ue=ml.field.getBoundingClientRect();d.field.x=ue.left+ue.width*.5,d.field.y=ue.top+ue.height*.5+scrollY,d.field.w=ue.width,d.field.h=ue.height,wn()}function Af(J,ue,Ue,Ne,et,Xe,it){let at=d,ht=Dt=>(at[Dt].y-J)/c,zt=X.day.value;if(ki.visible=zt>.01&&at.pricing.top-J>-.065*c,$n.visible=ht("sample")>-1&&ht("sample")<1.78&&ue>.76,$n.visible){let Dt=Je(1.35,.685,ht("sample")),nn=Je(.296,-.64,ht("sample")),Wn=ht("sample"),Fs=8+4.85*(1-Dt)-nn*3.6,En=.83+.17*Dt;Ls($n,at.sample.x/o,Wn,Fs,at.sample.w/o*En,at.sample.h/c*En,-.43*(1-Dt)+.32*nn,.11*nn,.075*(1-Dt));let sn=Is.material.uniforms,ti=C(Vn(Hc));qe(Is,Vn(service),at.sample.w/at.sample.h,.5),sn.priorMap.value=ti,sn.priorAspect.value=ti.image?ti.image.width/ti.image.height:1,sn.splice.value=Je(.04,1,Math.sqrt(as)),$n.rotateY(as*.086)}let Ai=(at.faq.top-J)/c,kt=ht("ask")+at.ask.h*.5/c,Sn=ht("intro")+at.intro.h*.5/c,Ft=(at.contact.top-J)/c,Tt=(J+c*.095-at.pricing.top)/Math.max(1,at.faq.top-at.pricing.top),At=compact?Je(.02,-.45,ht("priceTitle")):Je(.095,.59,Tt),Pt=compact?ht("faqTitle"):kt,tn=Math.max(0,Ft-Pt-.066),Gi=Math.max(0,Ai-Sn-.045),vn=compact?Math.min(.232*l,.235):Math.min(.141*l,Gi*.75,.194),Nt=compact?ht("priceTitle"):Sn+.041+vn*.58,Hn=compact?Math.min(.219*l,.235):Math.min(.318*l,.382,tn*.81),ei=compact?Pt:Math.min(Pt+.06+tn*.44,Math.max(Pt+.065+Hn*.53,Math.min(.599,Ft-Hn*.61-.04))),Tn=1-Je(.12,.496,At),ls=Je(.504,.88,At),xn=At<.5?Nt:ei,Ln=compact?.838:ut(.204,.217,At),Un=(vn*Tn+Hn*ls)*Je(.06,.77,Ne);if(Ge.visible=Un>.009&&xn>-Un&&xn<1+Un,Ge.visible){let Dt=6.4-1.36*At-.62*Ne;Ls(Ge,Ln,xn,Dt,Un/l,Un,-.31+.66*At+T*.23,.13+_*.19,.023*At),Ve.rotation.z=At*1.49+.19*L+Bs*.48+O*.037,gt.uniforms.opening.value=.49-.18*Math.sin(At*Kt)+.12*Bs+.075*Math.sin(.61*O+L*1.3),gt.uniforms.spin.value=At*.82+L*.14}if(jn.visible=ht("scene")<1.62&&ht("scene")>-.75,jn.visible){let Dt=at.scene,nn=ht("scene"),Wn=Je(1.42,.66,nn),Fs=Je(.39,-.49,nn),En=reference??-1,sn=En<0?Ps:works[En].portrait?works[En].poster:"media/still-"+En+".jpg",ti=C(sn),Vi=$.material.uniforms,cs=!canMove()||paused,rn=at.field,Wt=!!C(Ps).image;if(jn.visible=Wt&&rn.w>0&&rn.h>0,jn.visible){qe(y,Ps,Dt.w/Dt.h,.61);let Xn=y.material.uniforms,An=cs?1:.933+.048*Wn-.067*Fs;Xn.crop.value.set((1-An)*.62,(1-An)*.45,An,An),Xn.dim.value=.85,Ls(y,Dt.x/o,nn,13,(Dt.w+.6)/o,(Dt.h+.6)/c),ti.image&&De!==En&&(Ye=De===-2||cs?-1/0:O,De=En);let un=Je(0,.48,O-Ye),fn=De>=0;ti.image?qe($,sn,rn.w/rn.h,.6):De===-2&&qe($,Ps,rn.w/rn.h,.6),Vi.monitor.value=fn?1:2,Vi.develop.value=cs||!fn?1:Math.min(Je(.998,.54,(Dt.top-J)/c),un),Vi.dim.value=fn?.98:.88;let Bn=Math.max(.05,(Dt.top+Dt.h-rn.y)/rn.h-.578);for(let Cn of[Re,Fe])Cn.scale.y=Bn,Cn.position.set(Cn===Fe?.019:0,-.585-Bn*.5,Cn===Fe?-.023:-.03);Ls(k,rn.x/o,ht("field"),6.3,rn.w/o,rn.h/c)}}if(st.visible=it>0,st.visible){let Dt=at.word,nn=Dt.h/c,Wn=Je(.047,.96,it);Ls(st,Dt.x/o,ht("word"),5.7-2*Wn,nn/l,nn,-.23-.98*(1-Wn)+.19*T*Wn,0,-.38*(1-Wn)),cn.uniforms.brilliance.value=.95}}let Hc=service,as=0,uo=0,Bs=0;function Wc(J,ue=!1){if(p=0,!g||document.hidden||v||!ue&&document.querySelector("dialog[open]"))return;let Ue=Math.min(.04,Math.max(.001,(J-N)*.001));N=J;let Ne=V,et=progress,Xe=Nc((Ne-flightStart)/Math.max(1,benchStart-flightStart)),it=d;if(!c||!it.footer)return;let at=Je(travel*.66,flightStart+(benchStart-flightStart)*.24,Ne),ht=.884*Je(.006,1,et)+.116*at,zt=Je(0,.699,Xe),Ai=shotTime(Ne),kt=Je(benchStart,benchStart+benchTravel,Ne),Sn=Nc((Ne-benchStart-benchTravel)/c),Ft=Sn>=1?0:Je(.13,.55,Xe);if(!We&&(et>.075||Ft>0)&&Sn<1){We=!0;let Wt=ce?"-sm.webp":".webp";C("media/apres/shops"+Wt,!0),C("media/apres/elevation"+Wt,!0),C("media/apres/paris.webp",!0),C(ce?"media/firs-sm.webp":"media/firs.webp",!0)}if(!de&&(et>.48||Ft>0)&&Sn<1&&(de=hf(s,C,ce,Q,Ee)),de&&Ft>=1&&!Sn&&lo.classList.contains("spatial")){s.info.reset(),de.draw(Xe,Ai,o,c,Ft),f=!1;return}let Tt=Je(it.services.top-c*.88,it.services.top+c*.1,Ne),At=Je(it.pricing.top-c*.94,it.pricing.top-.05*c,Ne),Pt=Je(it.faq.top-.88*c,it.faq.top+.14*c,Ne),tn=Je(it.contact.top-.88*c,it.contact.top,Ne),Gi=Je(it.footer.top-c,it.footer.top+it.footer.h-c,Ne),vn=!paused&&!document.body.classList.contains("keys");vn&&(O+=Ue);let Nt=canMove()?1-Math.exp(-Ue*7.5):1;T=ut(T,u,Nt),_=ut(_,S,Nt),L=ut(L,M,Nt),P!==service&&(Hc=P<0?service:P,as=P>=0&&canMove()?1:0,P=service),B!==currentPricing&&(uo=B>=0&&canMove()?currentPricing?1:-1:0,B=currentPricing),as=ut(as,0,Nt),uo=ut(uo,0,Nt),Bs=ut(Bs,uo*2.5,Nt);let Hn=h?16:14,ei=Math.exp(-Hn*Ue),Tn=E+Hn*b;b=(b+Tn*Ue)*ei,E=(E-Hn*Tn*Ue)*ei,(!canMove()||Math.abs(b)<65e-5)&&(b=E=0),R=ut(R,offset,1-Math.exp(-Ue*(offset?32:18))),(!canMove()||Math.abs(R-offset)<.08)&&(R=offset),Me!==active&&(Le=0),Me=active,Oe()&&(Le=!canMove()||paused||film.currentTime>.25?1:Math.min(1,Le+Ue*6.5));let ls=os===-2&&vn&&et<.07?1:0;yr=ut(yr,ls,1-Math.exp(-Ue*13));let xn=Math.sin(ht*Kt),Ln=Math.sin(zt*Kt),Un=Je(.626,.75,Xe),Dt=Un;X.viewport.value.set(i.width,i.height),X.seam.value=(it.pricing.top-Ne)/c-.027,X.time.value=O,X.day.value=Dt,X.stage.value=Un,X.warmth.value=1-zt;let nn=12-10*ht-20*zt-4*kt-11*Tt-13*At-8*Pt-6*tn-5*Gi,Wn=(h?.77:1.69)*xn-(h?.61:1.64)*Ln-1.7*kt+4.66*Tt-4.3*At+2.13*Pt+.29*T,Fs=2.95+.52*xn-.53*Ln+.93*kt-1.42*Tt+.23*_,En=Math.sin(Kt*at),sn=b*Je(.704,.89,et)*(1-Je(0,.15,Xe));a.position.set(Wn+(h?.1:.24)*En+.21*sn,Fs-.12*En,nn),zc.set(-.62*xn+.38*sn+Ln*1.47+2.2*kt-4.3*Tt+3.16*At-2.6*Pt,2.95+.14*xn+.16*Ln,nn-10),a.lookAt(zc),a.rotateZ(.026*xn-.027*Ln+.005*_+.019*Math.sin(Tt*Kt)),a.updateMatrixWorld(),ze.position.copy(a.position),X.move.value=et,X.flight.value=Xe;let ti=ut(ut(Math.min(7.63,l*4.86),h?1.55:5.1,ht),-2.83,zt);X.beacon.value.set(ti,5.67+.26*xn-.67*zt,nn-14),j.visible=Un<1||X.seam.value<1.08,be.visible=Un<.4||At>.46,j.position.y=X.waterY.value=0,Gc(0,me),pl=1-Math.exp(-Ue*18);let Vi=vf(et,Xe);Af(Ne,Xe,Tt,At,Pt,tn,Gi);let cs=9.1-3.05*xn+3.9*ht+4.6*Ln;if(q.expose(Xe<.685,cs,.66+.38*xn+.31*ht+.24*Ln),de&&Ft>0){let Wt=i.width,Xn=i.height,An=Math.round(Sn*Xn);An&&s.setViewport(0,An,Wt,Xn);try{de.draw(Xe,Ai,o,c,Ft,An)}finally{An&&s.setViewport(0,0,Wt,Xn)}}if(et<galleryEntry&&le.visible){let Wt=Al(le,.5,.5,.101,we.value),Xn=Wt.map(An=>An[0].toFixed(1)+"px "+An[1].toFixed(1)+"px").join(",");ho.style.clipPath="polygon("+Xn+")",ho.style.setProperty("--cx",((Wt[0][0]+Wt[2][0])/2).toFixed(1)+"px"),ho.style.setProperty("--cy",((Wt[0][1]+Wt[2][1])/2).toFixed(1)+"px")}g&&!lo.classList.contains("spatial")&&(me.image||Oe()||et>.08)&&he.image&&Ee.image&&xe.image&&(lo.classList.add("spatial"),requestAnimationFrame(layout)),f=!1;let rn=Math.abs(yr-ls)+Math.abs(T-u)+Math.abs(_-S)+Math.abs(b)+Math.abs(R-offset)+Math.abs(as)+Math.abs(Bs)+Math.abs(L-M)>.002;(Vi||rn||jn.visible&&O-Ye<.5&&vn||vn&&(Xe<.595||Ge.visible||st.visible))&&vl()}function vl(){!p&&g&&!v&&!document.hidden&&(p=requestAnimationFrame(J=>{if(p=0,!scheduled){if(!f&&J-N<30&&Math.abs(b)+Math.abs(R-offset)+Math.abs(as)+Math.abs(Bs)+Math.abs(L-M)+Math.abs(T-u)+Math.abs(_-S)<.01){vl();return}try{Wc(J)}catch(ue){console.warn("3D rendering paused",ue),br()}}}))}function wn(){f=!0,vl()}function br(){g=!1,lo.classList.remove("spatial"),e.hidden=!0,cancelAnimationFrame(p),p=0,requestAnimationFrame(layout)}function fo(){let J=m&&!reduced.matches&&!v;g=J,e.hidden=reduced.matches||v,e.setAttribute("aria-pressed",String(J)),e.title=J?"\u0412\u0438\u043C\u043A\u043D\u0443\u0442\u0438 3D":"\u0423\u0432\u0456\u043C\u043A\u043D\u0443\u0442\u0438 3D",J||lo.classList.remove("spatial"),J?(gl(),wn()):(cancelAnimationFrame(p),p=0),requestAnimationFrame(layout)}e.onclick=()=>{m=!m,fo()},i.addEventListener("webglcontextlost",J=>{J.preventDefault(),v=!0,br()}),i.addEventListener("webglcontextrestored",()=>{v=!1,fo()}),reduced.addEventListener("change",fo),document.addEventListener("visibilitychange",wn),document.querySelectorAll("dialog").forEach(J=>J.addEventListener("close",wn)),["play","playing","pause","seeked","loadeddata"].forEach(J=>film.addEventListener(J,wn)),window.addEventListener("pointermove",J=>{!g||J.pointerType!=="mouse"||!fine.matches||paused||(u=J.clientX/o-.5,S=.5-J.clientY/c,wn())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{u=S=0,wn()});let xl=(J,ue)=>{J.addEventListener("pointerenter",Ue=>{Ue.pointerType==="mouse"&&fine.matches&&(os=ue(),wn())}),J.addEventListener("pointerleave",()=>{os=-1,wn()})};xl(ho,()=>-2),xl(hit,()=>active),cardEls.forEach((J,ue)=>xl(J,()=>ue));function Al(J,ue,Ue,Ne,et=0){return[[-ue,-Ue],[ue,-Ue],[ue,Ue],[-ue,Ue]].map(([Xe,it])=>{let at=new z(Xe+et*it,it,Ne).applyMatrix4(J.matrixWorld).project(a);return[(1+at.x)*o/2,(1-at.y)*c/2]})}function _l(...J){let ue=Al(...J),Ue=ue.map(et=>et[0]),Ne=ue.map(et=>et[1]);return[Math.min(...Ue),Math.min(...Ne),Math.max(...Ue),Math.max(...Ne)]}let _f=new ResizeObserver(gl);return Object.values(ml).forEach(J=>_f.observe(J)),s.debug.onShaderError=(J,ue,Ue,Ne)=>{console.warn("Scene shader",J.getShaderInfoLog(Ue),J.getShaderInfoLog(Ne)),br()},fo(),{get enabled(){return g},measure:gl,update(J,ue=!1){if(V=J,!ue||!g||v)return wn();p&&cancelAnimationFrame(p);try{Wc(performance.now(),!!document.querySelector("#player[data-closing]"))}catch(Ue){console.warn("3D rendering paused",Ue),br()}},answer(J){M=J+1,wn()},select(J){if(J){let ue=list.indexOf(active)-list.indexOf(I);Math.abs(ue)>list.length/2&&(ue-=Math.sign(ue)*list.length),A=I,E=0,b=list.includes(I)&&Math.abs(ue)===1?Math.sign(ue):Math.sign(ue)*.19}else b=E=0;I=active,wn()},projectedFocus(){return g?ln.material.uniforms.focus.value:null},projectedFace(){return g&&le.visible?Al(le,.5,.5,.101,we.value):null},stats(){return{take:de?.stats(),draws:s.info.render.calls,scenery:[q.buffer.width,q.buffer.height],triangles:s.info.render.triangles,z:a.position.z,time:O,arm:Ct.visible&&le.visible?Gn.rotation.z:0,slant:we.value,rail:Ct.visible&&le.visible?_l(Fi,.5,.038,.05):null,lens:Ge.visible?_l(Ge,.5,.5,.195):null,frame:le.visible?_l(le,.5,.5,.101,we.value):null}}}}window.buildStage=rv;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
