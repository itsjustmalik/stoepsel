var o=Object.create,vr=Object.defineProperty,ac=Object.getOwnPropertyDescriptor,cu=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,e=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)vr(n,r,{get:e[r],enumerable:!0});return t&1||vr(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)},s=(e,t,n,r)=>{if(t&&typeof t==`object`||typeof t==`function`)for(let i of cu(t))!a.call(e,i)&&i!==n&&(r=ac(t,i),vr(e,i,{get:r&&r.get&&!r.configurable?r.get:()=>t[i],enumerable:!r||r.enumerable}));return e};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var c=1e3,l=1001,u=1002,d=1003,f=1004,p=1005,m=1006,h=1007,g=1008,_=1009,v=1010,y=1011,b=1012,x=1013,S=1014,C=1015,ee=1016,w=1017,te=1018,ne=1020,T=35902,re=35899,E=1021,D=1022,ie=1023,ae=1026,oe=1027,O=1028,se=1029,ce=1030,le=1031,ue=1033,de=33776,fe=33777,pe=33778,me=33779,he=35840,ge=35841,_e=35842,ve=35843,ye=36196,be=37492,xe=37496,Se=37488,Ce=37489,we=37490,Te=37491,Ee=37808,et=37809,tt=37810,nt=37811,rt=37812,it=37813,at=37814,ot=37815,st=37816,ct=37817,lt=37818,ut=37819,dt=37820,ft=37821,pt=36492,mt=36494,ht=36495,gt=36283,k=36284,_t=36285,vt=36286,yt=2300,A=2301,bt=2302,xt=2303,St=2400,Ct=2401,wt=2402,Tt=3200,Et=`srgb`,en=`srgb-linear`,tn=`linear`,nn=`srgb`,rn=7680,an=35044,on=35048,sn=2e3;function cn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var ln={};function un(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function dn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function j(...e){e=dn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function M(...e){e=dn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function fn(...e){let t=e.join(` `);t in ln||(ln[t]=!0,j(...e))}var pn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},mn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},hn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),gn=Math.PI/180,_n=180/Math.PI;function vn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(hn[e&255]+hn[e>>8&255]+hn[e>>16&255]+hn[e>>24&255]+`-`+hn[t&255]+hn[t>>8&255]+`-`+hn[t>>16&15|64]+hn[t>>24&255]+`-`+hn[n&63|128]+hn[n>>8&255]+`-`+hn[n>>16&255]+hn[n>>24&255]+hn[r&255]+hn[r>>8&255]+hn[r>>16&255]+hn[r>>24&255]).toLowerCase()}function N(e,t,n){return Math.max(t,Math.min(n,e))}function yn(e,t,n){return(1-n)*e+n*t}function bn(e){return 2**Math.floor(Math.log2(e))}function xn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function Sn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=xn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Cn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=xn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var P=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=N(this.x,e.x,t.x),this.y=N(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=N(this.x,e,t),this.y=N(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(N(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(N(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:j(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(N(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(En.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(En.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=N(this.x,e.x,t.x),this.y=N(this.y,e.y,t.y),this.z=N(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=N(this.x,e,t),this.y=N(this.y,e,t),this.z=N(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(N(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tn.copy(this).projectOnVector(e),this.sub(Tn)}reflect(e){return this.sub(Tn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(N(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tn=new F,En=new wn,I=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return fn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(er.makeScale(e,t)),this}rotate(e){return fn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(er.makeRotation(-e)),this}translate(e,t){return fn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(er.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},er=new I,tr=new I().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nr=new I().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),rr=function(){let e={enabled:!0,workingColorSpace:en,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ir(e.r),e.g=ir(e.g),e.b=ir(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ar(e.r),e.g=ar(e.g),e.b=ar(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?tn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[en]:{primaries:t,whitePoint:r,transfer:tn,toXYZ:tr,fromXYZ:nr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:t,whitePoint:r,transfer:nn,toXYZ:tr,fromXYZ:nr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),e}();function ir(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ar(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var or,sr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{or===void 0&&(or=cn(`canvas`)),or.width=e.width,or.height=e.height;let t=or.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=or}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=cn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ir(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ir(t[e]/255)*255):t[e]=ir(t[e]);return{data:t,width:e.width,height:e.height}}return j(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},cr=0,lr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cr++}),this.uuid=vn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ur(r[t].image)):e.push(ur(r[t]))}else e=ur(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ur(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?sr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(j(`Texture: Unable to serialize Texture.`),{})}var dr=0,fr=new F,pr=class e extends mn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=l,i=l,a=m,o=g,s=ie,c=_,u=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dr++}),this.uuid=vn(),this.name=``,this.source=new lr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=u,this.format=s,this.internalFormat=null,this.type=c,this.offset=new P(0,0),this.repeat=new P(1,1),this.center=new P(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new I,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fr).x}get height(){return this.source.getSize(fr).y}get depth(){return this.source.getSize(fr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){j(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?j(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case c:e.x-=Math.floor(e.x);break;case l:e.x=e.x<0?0:1;break;case u:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case c:e.y-=Math.floor(e.y);break;case l:e.y=e.y<0?0:1;break;case u:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pr.DEFAULT_IMAGE=null,pr.DEFAULT_MAPPING=300,pr.DEFAULT_ANISOTROPY=1;var mr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=N(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=N(this.x,e.x,t.x),this.y=N(this.y,e.y,t.y),this.z=N(this.z,e.z,t.z),this.w=N(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=N(this.x,e,t),this.y=N(this.y,e,t),this.z=N(this.z,e,t),this.w=N(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(N(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hr=class extends mn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:m,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mr(0,0,e,t),this.scissorTest=!1,this.viewport=new mr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new pr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:m,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new lr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},gr=class extends hr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_r=class extends pr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=d,this.minFilter=d,this.wrapR=l,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},t=class extends pr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=d,this.minFilter=d,this.wrapR=l,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},yr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/br.setFromMatrixColumn(e,0).length(),i=1/br.setFromMatrixColumn(e,1).length(),a=1/br.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sr,e,Cr)}lookAt(e,t,n){let r=this.elements;return Er.subVectors(e,t),Er.lengthSq()===0&&(Er.z=1),Er.normalize(),wr.crossVectors(n,Er),wr.lengthSq()===0&&(Math.abs(n.z)===1?Er.x+=1e-4:Er.z+=1e-4,Er.normalize(),wr.crossVectors(n,Er)),wr.normalize(),Tr.crossVectors(Er,wr),r[0]=wr.x,r[4]=Tr.x,r[8]=Er.x,r[1]=wr.y,r[5]=Tr.y,r[9]=Er.y,r[2]=wr.z,r[6]=Tr.z,r[10]=Er.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],ee=r[12],w=r[1],te=r[5],ne=r[9],T=r[13],re=r[2],E=r[6],D=r[10],ie=r[14],ae=r[3],oe=r[7],O=r[11],se=r[15];return i[0]=a*x+o*w+s*re+c*ae,i[4]=a*S+o*te+s*E+c*oe,i[8]=a*C+o*ne+s*D+c*O,i[12]=a*ee+o*T+s*ie+c*se,i[1]=l*x+u*w+d*re+f*ae,i[5]=l*S+u*te+d*E+f*oe,i[9]=l*C+u*ne+d*D+f*O,i[13]=l*ee+u*T+d*ie+f*se,i[2]=p*x+m*w+h*re+g*ae,i[6]=p*S+m*te+h*E+g*oe,i[10]=p*C+m*ne+h*D+g*O,i[14]=p*ee+m*T+h*ie+g*se,i[3]=_*x+v*w+y*re+b*ae,i[7]=_*S+v*te+y*E+b*oe,i[11]=_*C+v*ne+y*D+b*O,i[15]=_*ee+v*T+y*ie+b*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,ee=l*h-d*p,w=l*g-f*p,te=u*h-d*m,ne=u*g-f*m,T=d*g-f*h,re=_*T-v*ne+y*te+b*w-x*ee+S*C;if(re===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/re;return e[0]=(o*T-s*ne+c*te)*E,e[1]=(r*ne-n*T-i*te)*E,e[2]=(m*S-h*x+g*b)*E,e[3]=(d*x-u*S-f*b)*E,e[4]=(s*w-a*T-c*ee)*E,e[5]=(t*T-r*w+i*ee)*E,e[6]=(h*y-p*S-g*v)*E,e[7]=(l*S-d*y+f*v)*E,e[8]=(a*ne-o*w+c*C)*E,e[9]=(n*w-t*ne-i*C)*E,e[10]=(p*x-m*y+g*_)*E,e[11]=(u*y-l*x-f*_)*E,e[12]=(o*ee-a*te-s*C)*E,e[13]=(t*te-n*ee+r*C)*E,e[14]=(m*v-p*b-h*_)*E,e[15]=(l*b-u*v+d*_)*E,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=br.set(r[0],r[1],r[2]).length(),o=br.set(r[4],r[5],r[6]).length(),s=br.set(r[8],r[9],r[10]).length();i<0&&(a=-a),xr.copy(this);let c=1/a,l=1/o,u=1/s;return xr.elements[0]*=c,xr.elements[1]*=c,xr.elements[2]*=c,xr.elements[4]*=l,xr.elements[5]*=l,xr.elements[6]*=l,xr.elements[8]*=u,xr.elements[9]*=u,xr.elements[10]*=u,t.setFromRotationMatrix(xr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=sn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=sn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},br=new F,xr=new yr,Sr=new F(0,0,0),Cr=new F(1,1,1),wr=new F,Tr=new F,Er=new F,ei=new yr,ti=new wn,ni=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(N(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-N(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(N(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-N(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(N(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-N(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:j(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ei.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ei,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ti.setFromEuler(this),this.setFromQuaternion(ti,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER=`XYZ`;var ri=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ii=0,ai=new F,oi=new wn,si=new yr,ci=new F,li=new F,ui=new F,di=new wn,fi=new F(1,0,0),pi=new F(0,1,0),mi=new F(0,0,1),hi={type:`added`},gi={type:`removed`},_i={type:`childadded`,child:null},vi={type:`childremoved`,child:null},yi=!0,bi=!0,xi=class e extends mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ii++}),this.uuid=vn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new F,n=new ni,r=new wn,i=new F(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new yr},normalMatrix:{value:new I}}),this.matrix=new yr,this.matrixWorld=new yr,this.matrixAutoUpdate=yi,this.matrixWorldAutoUpdate=bi,this.matrixWorldNeedsUpdate=!1,this.layers=new ri,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oi.setFromAxisAngle(e,t),this.quaternion.multiply(oi),this}rotateOnWorldAxis(e,t){return oi.setFromAxisAngle(e,t),this.quaternion.premultiply(oi),this}rotateX(e){return this.rotateOnAxis(fi,e)}rotateY(e){return this.rotateOnAxis(pi,e)}rotateZ(e){return this.rotateOnAxis(mi,e)}translateOnAxis(e,t){return ai.copy(e).applyQuaternion(this.quaternion),this.position.add(ai.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fi,e)}translateY(e){return this.translateOnAxis(pi,e)}translateZ(e){return this.translateOnAxis(mi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ci.copy(e):ci.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),li.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(li,ci,this.up):si.lookAt(ci,li,this.up),this.quaternion.setFromRotationMatrix(si),r&&(si.extractRotation(r.matrixWorld),oi.setFromRotationMatrix(si),this.quaternion.premultiply(oi.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?M(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hi),_i.child=e,this.dispatchEvent(_i),_i.child=null):M(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gi),vi.child=e,this.dispatchEvent(vi),vi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),si.multiply(e.parent.matrixWorld)),e.applyMatrix4(si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hi),_i.child=e,this.dispatchEvent(_i),_i.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(li,e,ui),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(li,di,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),yi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){fn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),yi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),bi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){fn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),bi=e}};xi.DEFAULT_UP=new F(0,1,0);var Si=class extends xi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ci={type:`move`},wi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ci)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Si;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ti={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Ei={h:0,s:0,l:0},ea={h:0,s:0,l:0};function ta(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var L=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=rr.workingColorSpace){return this.r=e,this.g=t,this.b=n,rr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=rr.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=N(t,0,1),n=N(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ta(i,r,e+1/3),this.g=ta(i,r,e),this.b=ta(i,r,e-1/3)}return rr.colorSpaceToWorking(this,r),this}setStyle(e,t=Et){function n(t){t!==void 0&&parseFloat(t)<1&&j(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:j(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);j(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let n=Ti[e.toLowerCase()];return n===void 0?j(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}copyLinearToSRGB(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return rr.workingToColorSpace(na.copy(this),e),Math.round(N(na.r*255,0,255))*65536+Math.round(N(na.g*255,0,255))*256+Math.round(N(na.b*255,0,255))}getHexString(e=Et){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rr.workingColorSpace){rr.workingToColorSpace(na.copy(this),t);let n=na.r,r=na.g,i=na.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=rr.workingColorSpace){return rr.workingToColorSpace(na.copy(this),t),e.r=na.r,e.g=na.g,e.b=na.b,e}getStyle(e=Et){rr.workingToColorSpace(na.copy(this),e);let t=na.r,n=na.g,r=na.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ei),this.setHSL(Ei.h+e,Ei.s+t,Ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ei),e.getHSL(ea),Ei.s===0&&(Ei.h=ea.h),ea.s===0&&(ea.h=Ei.h);let n=yn(Ei.h,ea.h,t),r=yn(Ei.s,ea.s,t),i=yn(Ei.l,ea.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},na=new L;L.NAMES=Ti;var ra=class extends xi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ia=new F,aa=new F,oa=new F,sa=new F,ca=new F,la=new F,ua=new F,da=new F,fa=new F,pa=new F,ma=new mr,ha=new mr,ga=new mr,_a=class e{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ia.subVectors(e,t),r.cross(ia);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ia.subVectors(r,t),aa.subVectors(n,t),oa.subVectors(e,t);let a=ia.dot(ia),o=ia.dot(aa),s=ia.dot(oa),c=aa.dot(aa),l=aa.dot(oa),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,sa)!==null&&sa.x>=0&&sa.y>=0&&sa.x+sa.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,sa)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,sa.x),s.addScaledVector(a,sa.y),s.addScaledVector(o,sa.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ma.setScalar(0),ha.setScalar(0),ga.setScalar(0),ma.fromBufferAttribute(e,t),ha.fromBufferAttribute(e,n),ga.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ma,i.x),a.addScaledVector(ha,i.y),a.addScaledVector(ga,i.z),a}static isFrontFacing(e,t,n,r){return ia.subVectors(n,t),aa.subVectors(e,t),ia.cross(aa).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ia.subVectors(this.c,this.b),aa.subVectors(this.a,this.b),ia.cross(aa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ca.subVectors(r,n),la.subVectors(i,n),da.subVectors(e,n);let s=ca.dot(da),c=la.dot(da);if(s<=0&&c<=0)return t.copy(n);fa.subVectors(e,r);let l=ca.dot(fa),u=la.dot(fa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ca,a);pa.subVectors(e,i);let f=ca.dot(pa),p=la.dot(pa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(la,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ua.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ua,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ca,a).addScaledVector(la,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},va=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ba.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ba.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ba.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ba):ba.fromBufferAttribute(r,t),ba.applyMatrix4(e.matrixWorld),this.expandByPoint(ba);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),xa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),xa.copy(e.boundingBox)),xa.applyMatrix4(e.matrixWorld),this.union(xa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ba),ba.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(to),no.subVectors(this.max,to),Sa.subVectors(e.a,to),Ca.subVectors(e.b,to),wa.subVectors(e.c,to),!oo(ao,Sa,Ca,wa,no)))return!1;Ta.subVectors(Ca,Sa),Ea.subVectors(wa,Ca),eo.subVectors(Sa,wa);let t=[0,-Ta.z,Ta.y,0,-Ea.z,Ea.y,0,-eo.z,eo.y,Ta.z,0,-Ta.x,Ea.z,0,-Ea.x,eo.z,0,-eo.x,-Ta.y,Ta.x,0,-Ea.y,Ea.x,0,-eo.y,eo.x,0];return oo(t,Sa,Ca,wa,no)?(ro.crossVectors(Ta,Ea),t=[ro.x,ro.y,ro.z],oo(t,Sa,Ca,wa,no)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ba).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ba).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ya[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ya[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ya[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ya[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ya[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ya[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ya[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ya[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ya)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ya=[new F,new F,new F,new F,new F,new F,new F,new F],ba=new F,xa=new va,Sa=new F,Ca=new F,wa=new F,Ta=new F,Ea=new F,eo=new F,to=new F,no=new F,ro=new F,io=new F,ao=[1,0,0,0,1,0,0,0,1];function oo(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){io.fromArray(e,a);let o=i.x*Math.abs(io.x)+i.y*Math.abs(io.y)+i.z*Math.abs(io.z),s=t.dot(io),c=n.dot(io),l=r.dot(io);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var so=new F,co=new P,lo=0,uo=class extends mn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=an,this.updateRanges=[],this.gpuType=C,this.version=0,this._normalizationScale=e===void 0?void 0:xn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXY(t,co.x,co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix3(e),this.setXYZ(t,so.x,so.y,so.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix4(e),this.setXYZ(t,so.x,so.y,so.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyNormalMatrix(e),this.setXYZ(t,so.x,so.y,so.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.transformDirection(e),this.setXYZ(t,so.x,so.y,so.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Sn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Cn(e,this.array):Math.round(e*t)}},fo=class extends uo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},po=class extends uo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},mo=class extends uo{constructor(e,t,n){super(new Float32Array(e),t,n)}},ho=new va,go=new F,_o=new F,vo=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ho.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;go.subVectors(e,this.center);let t=go.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(go,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_o.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(go.copy(e.center).add(_o)),this.expandByPoint(go.copy(e.center).sub(_o)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yo=0,bo=new yr,xo=new xi,So=new F,Co=new va,wo=new va,To=new F,Eo=new F,es=new F,ts=class e extends mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yo++}),this.uuid=vn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?po:fo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new I().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return bo.makeRotationFromQuaternion(e),this.applyMatrix4(bo),this}rotateX(e){return bo.makeRotationX(e),this.applyMatrix4(bo),this}rotateY(e){return bo.makeRotationY(e),this.applyMatrix4(bo),this}rotateZ(e){return bo.makeRotationZ(e),this.applyMatrix4(bo),this}translate(e,t,n){return bo.makeTranslation(e,t,n),this.applyMatrix4(bo),this}scale(e,t,n){return bo.makeScale(e,t,n),this.applyMatrix4(bo),this}lookAt(e){return xo.lookAt(e),xo.updateMatrix(),this.applyMatrix4(xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(So).negate(),this.translate(So.x,So.y,So.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new mo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&j(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new va);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)M(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Co.setFromBufferAttribute(n),this.morphTargetsRelative?(Eo.addVectors(this.boundingBox.min,Co.min),es.addVectors(this.boundingBox.max,Co.max),this.boundingBox.expandByPoint(Eo),this.boundingBox.expandByPoint(es)):(this.boundingBox.expandByPoint(Co.min),this.boundingBox.expandByPoint(Co.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&M(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)M(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new F,1/0);else if(e){let n=this.boundingSphere.center;if(Co.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];wo.setFromBufferAttribute(n),this.morphTargetsRelative?(Eo.addVectors(Co.min,wo.min),es.addVectors(Co.max,wo.max),Co.expandByPoint(Eo),Co.expandByPoint(es)):(Co.expandByPoint(wo.min),Co.expandByPoint(wo.max))}Co.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)To.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(To));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)To.fromBufferAttribute(a,t),o&&(So.fromBufferAttribute(e,t),To.add(So)),r=Math.max(r,n.distanceToSquared(To))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&M(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){M(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new uo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new F,s[e]=new F;let l=new F,u=new F,d=new F,f=new P,p=new P,m=new P,h=new F,g=new F;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new F,b=new F,x=new F,S=new F;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new uo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new F,i=new F,a=new F,o=new F,s=new F,c=new F,l=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)To.fromBufferAttribute(e,t),To.normalize(),e.setXYZ(t,To.x,To.y,To.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new uo(a,r,i)}if(this.index===null)return j(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ns=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=an,this.updateRanges=[],this.version=0,this.uuid=vn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=rs(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=rs(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function rs(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=vn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var is=new F,as=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:xn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)is.fromBufferAttribute(this,t),is.applyMatrix4(e),this.setXYZ(t,is.x,is.y,is.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)is.fromBufferAttribute(this,t),is.applyNormalMatrix(e),this.setXYZ(t,is.x,is.y,is.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)is.fromBufferAttribute(this,t),is.transformDirection(e),this.setXYZ(t,is.x,is.y,is.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){un(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new uo(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){un(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Sn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Cn(e,this.data.array):Math.round(e*t)}},os=new F,ss=new F,cs=new I,ls=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=os.subVectors(n,t).cross(ss.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(os),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||cs.getNormalMatrix(e),r=this.coplanarPoint(os).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},us=0,ds=class extends mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:us++}),this.uuid=vn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new L(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rn,this.stencilZFail=rn,this.stencilZPass=rn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){j(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?j(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new L().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ls().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new P().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new P().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},fs=class extends ds{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new L(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ps,ms=new F,hs=new F,gs=new F,_s=new P,vs=new P,ys=new yr,bs=new F,xs=new F,Ss=new F,Cs=new P,ws=new P,Ts=new P,Es=class extends xi{constructor(e=new fs){if(super(),this.isSprite=!0,this.type=`Sprite`,ps===void 0){ps=new ts;let e=new ns(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ps.setIndex([0,1,2,0,2,3]),ps.setAttribute(`position`,new as(e,3,0,!1)),ps.setAttribute(`uv`,new as(e,2,3,!1))}this.geometry=ps,this.material=e,this.center=new P(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&M(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),hs.setFromMatrixScale(this.matrixWorld),ys.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),gs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hs.multiplyScalar(-gs.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ec(bs.set(-.5,-.5,0),gs,a,hs,r,i),ec(xs.set(.5,-.5,0),gs,a,hs,r,i),ec(Ss.set(.5,.5,0),gs,a,hs,r,i),Cs.set(0,0),ws.set(1,0),Ts.set(1,1);let o=e.ray.intersectTriangle(bs,xs,Ss,!1,ms);if(o===null&&(ec(xs.set(-.5,.5,0),gs,a,hs,r,i),ws.set(0,1),(o=e.ray.intersectTriangle(bs,Ss,xs,!1,ms))===null))return;let s=e.ray.origin.distanceTo(ms);s<e.near||s>e.far||t.push({distance:s,point:ms.clone(),uv:_a.getInterpolation(ms,bs,xs,Ss,Cs,ws,Ts,new P),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ec(e,t,n,r,i,a){_s.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?vs.copy(_s):(vs.x=a*_s.x-i*_s.y,vs.y=i*_s.x+a*_s.y),e.copy(t),e.x+=vs.x,e.y+=vs.y,e.applyMatrix4(ys)}var tc=new F,nc=new F,rc=new F,ic=new F,n=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=tc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(tc.copy(this.origin).addScaledVector(this.direction,t),tc.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){nc.copy(e).add(t).multiplyScalar(.5),rc.copy(t).sub(e).normalize(),ic.copy(this.origin).sub(nc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(rc),o=ic.dot(this.direction),s=-ic.dot(rc),c=ic.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(nc).addScaledVector(rc,d),f}intersectSphere(e,t){if(e.radius<0)return null;tc.subVectors(e.center,this.origin);let n=tc.dot(this.direction),r=tc.dot(tc)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,tc)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,ee,w,te,ne,T,re,E,D,ie,ae;if(y>=b&&y>=x?(ee=s,ne=u,E=p,ae=g,s>=0?(S=c,C=l,w=d,te=f,T=m,re=h,D=_,ie=v):(S=l,C=c,w=f,te=d,T=h,re=m,D=v,ie=_)):b>=x?(ee=c,ne=d,E=m,ae=_,c>=0?(S=l,C=s,w=f,te=u,T=h,re=p,D=v,ie=g):(S=s,C=l,w=u,te=f,T=p,re=h,D=g,ie=v)):(ee=l,ne=f,E=h,ae=v,l>=0?(S=s,C=c,w=u,te=d,T=p,re=m,D=g,ie=_):(S=c,C=s,w=d,te=u,T=m,re=p,D=_,ie=g)),ee===0)return null;let oe=S/ee,O=C/ee,se=1/ee,ce=w-oe*ne,le=te-O*ne,ue=T-oe*E,de=re-O*E,fe=D-oe*ae,pe=ie-O*ae,me=fe*de-pe*ue,he=ce*pe-le*fe,ge=ue*le-de*ce;if(r){if(me<0||he<0||ge<0)return null}else if((me<0||he<0||ge<0)&&(me>0||he>0||ge>0))return null;let _e=me+he+ge;if(_e===0)return null;let ve=se*(me*ne+he*E+ge*ae);return(_e>0?ve<0:ve>0)?null:this.at(ve/_e,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oc=class extends ds{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new L(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sc=new yr,cc=new n,lc=new vo,uc=new F,dc=new F,fc=new F,pc=new F,mc=new F,hc=new F,gc=new F,_c=new P,vc=new P,yc=new P,bc=new mr,xc=new mr,Sc=new F,Cc=new F,wc=class extends xi{constructor(e=new ts,t=new oc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){xc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(bc.fromBufferAttribute(a[e],t),o?xc.addScaledVector(bc,r):xc.addScaledVector(bc.sub(n),r))}n.add(xc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lc.copy(n.boundingSphere),lc.applyMatrix4(i),cc.copy(e.ray).recast(e.near),lc.containsPoint(cc.origin)===!1&&(cc.intersectSphere(lc,uc)===null||cc.origin.distanceToSquared(uc)>(e.far-e.near)**2)||(sc.copy(i).invert(),cc.copy(e.ray).applyMatrix4(sc),(n.boundingBox===null||cc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,cc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Tc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Tc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Tc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Tc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Tc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,dc),e.getVertexAttribute(`position`,c,fc),e.getVertexAttribute(`position`,l,pc);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Cc.copy(s),Cc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Cc);return c<n.near||c>n.far?null:{distance:c,point:Cc.clone(),object:e}}(e,t,n,r,dc,fc,pc,Sc);if(u){let t=new F;_a.getBarycoord(Sc,dc,fc,pc,t),i&&(e.getVertexAttribute(`uv`,s,_c),e.getVertexAttribute(`uv`,c,vc),e.getVertexAttribute(`uv`,l,yc),u.uv=new P().addScaledVector(_c,t.x).addScaledVector(vc,t.y).addScaledVector(yc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,_c),e.getVertexAttribute(`uv1`,c,vc),e.getVertexAttribute(`uv1`,l,yc),u.uv1=new P().addScaledVector(_c,t.x).addScaledVector(vc,t.y).addScaledVector(yc,t.z)),o&&(e.getVertexAttribute(`normal`,s,mc),e.getVertexAttribute(`normal`,c,hc),e.getVertexAttribute(`normal`,l,gc),u.normal=new F().addScaledVector(mc,t.x).addScaledVector(hc,t.y).addScaledVector(gc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new F,materialIndex:0};_a.getNormal(dc,fc,pc,n.normal),u.face=n,u.barycoord=t}return u}var Ec=class extends pr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=d,l=d,u,f){super(null,a,o,s,c,l,r,i,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},el=class extends uo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},tl=new yr,nl=new yr,rl=[],il=new va,al=new yr,ol=new wc,sl=new vo,cl=class extends wc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new el(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,al)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new va),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tl),il.copy(e.boundingBox).applyMatrix4(tl),this.boundingBox.union(il)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tl),sl.copy(e.boundingSphere).applyMatrix4(tl),this.boundingSphere.union(sl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ol.geometry=this.geometry,ol.material=this.material,ol.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sl.copy(this.boundingSphere),sl.applyMatrix4(n),e.ray.intersectsSphere(sl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,tl),nl.multiplyMatrices(n,tl),ol.matrixWorld=nl,ol.raycast(e,rl);for(let e=0,n=rl.length;e<n;e++){let n=rl[e];n.instanceId=i,n.object=this,t.push(n)}rl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new el(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ec(new Float32Array(r*this.count),r,this.count,O,C));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ll=new vo,ul=new P(.5,.5),dl=new F,fl=class{constructor(e=new ls,t=new ls,n=new ls,r=new ls,i=new ls,a=new ls){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=sn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ll.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ll.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ll)}intersectsSprite(e){return ll.center.set(0,0,0),ll.radius=.7071067811865476+ul.distanceTo(e.center),ll.applyMatrix4(e.matrixWorld),this.intersectsSphere(ll)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(dl.x=r.normal.x>0?e.max.x:e.min.x,dl.y=r.normal.y>0?e.max.y:e.min.y,dl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(dl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pl=new yr,ml=class e{constructor(){this.coordinateSystem=sn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];pl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new fl),n[e].setFromProjectionMatrix(pl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new fl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},hl=class extends ds{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new L(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gl=new yr,_l=new n,vl=new vo,yl=new F,bl=class extends xi{constructor(e=new ts,t=new hl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vl.copy(n.boundingSphere),vl.applyMatrix4(r),vl.radius+=i,e.ray.intersectsSphere(vl)===!1)return;gl.copy(r).invert(),_l.copy(e.ray).applyMatrix4(gl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);yl.fromBufferAttribute(l,n),xl(yl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)yl.fromBufferAttribute(l,a),xl(yl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function xl(e,t,n,r,i,a,o){let s=_l.distanceSqToPoint(e);if(s<n){let n=new F;_l.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Sl=class extends pr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cl=class extends pr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},wl=class extends pr{constructor(e,t,n=S,r,i,a,o=d,s=d,c,l=ae,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Tl=class extends wl{constructor(e,t=S,n=301,r,i,a=d,o=d,s,c=ae){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},El=class extends pr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},eu=class e extends ts{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new mo(c,3)),this.setAttribute(`normal`,new mo(l,3)),this.setAttribute(`uv`,new mo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,ee=g+1,w=0,te=0,ne=new F;for(let a=0;a<ee;a++){let o=a*y-x;for(let s=0;s<C;s++)ne[e]=(s*v-b)*r,ne[t]=o*i,ne[n]=S,c.push(ne.x,ne.y,ne.z),ne[e]=0,ne[t]=0,ne[n]=m>0?1:-1,l.push(ne.x,ne.y,ne.z),u.push(s/h),u.push(1-a/g),w+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),te+=6}o.addGroup(f,te,_),f+=te,d+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},tu=class e extends ts{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new F,g=new F;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new mo(o,3)),this.setAttribute(`normal`,new mo(s,3)),this.setAttribute(`uv`,new mo(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},nu=class e extends ts{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new F,l=new P;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new mo(a,3)),this.setAttribute(`normal`,new mo(o,3)),this.setAttribute(`uv`,new mo(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ru=class e extends ts{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new F,_=new F,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new mo(u,3)),this.setAttribute(`normal`,new mo(d,3)),this.setAttribute(`uv`,new mo(f,2));function _(n){let i=p,a=new P,m=new F,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},iu=class e extends ru{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},au=class e extends ts{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new F,r=new F,i=new F;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new F;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new F;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new F,t=new F,n=new F,r=new F,o=new P,s=new P,c=new P;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new mo(i,3)),this.setAttribute(`normal`,new mo(i.slice(),3)),this.setAttribute(`uv`,new mo(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ou=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){j(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new P:new F);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,r=[],i=[],a=[],o=new F,s=new yr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new F)}i[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(N(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(N(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},su=class extends ou{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new P){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},r=class extends su{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function lu(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var uu=new F,du=new F,fu=new lu,pu=new lu,mu=new lu,hu=class extends ou{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new F){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(du.subVectors(n[0],n[1]).add(n[0]),s=du);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(uu.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=uu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),fu.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),pu.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),mu.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(fu.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),pu.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),mu.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(fu.calc(o),pu.calc(o),mu.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new F().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function _u(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function vu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var yu=class extends ou{constructor(e=new P,t=new P,n=new P,r=new P){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new P){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(vu(e,n.x,r.x,i.x,a.x),vu(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bu=class extends ou{constructor(e=new F,t=new F,n=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new F){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(vu(e,n.x,r.x,i.x,a.x),vu(e,n.y,r.y,i.y,a.y),vu(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xu=class extends ou{constructor(e=new P,t=new P){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new P){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Su=class extends ou{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new F){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cu=class extends ou{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=this.v0,r=this.v1,i=this.v2;return t.set(_u(e,n.x,r.x,i.x),_u(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wu=class extends ou{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=this.v0,r=this.v1,i=this.v2;return t.set(_u(e,n.x,r.x,i.x),_u(e,n.y,r.y,i.y),_u(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tu=Object.freeze({__proto__:null,ArcCurve:r,CatmullRomCurve3:hu,CubicBezierCurve:yu,CubicBezierCurve3:bu,EllipseCurve:su,LineCurve:xu,LineCurve3:Su,QuadraticBezierCurve:Cu,QuadraticBezierCurve3:wu,SplineCurve:class extends ou{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new P){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(gu(a,o.x,s.x,c.x,l.x),gu(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new P().fromArray(n))}return this}}}),Eu=class e extends au{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ed=class e extends ts{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new mo(p,3)),this.setAttribute(`normal`,new mo(m,3)),this.setAttribute(`uv`,new mo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},td=class e extends ts{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new F,p=new P;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new mo(s,3)),this.setAttribute(`normal`,new mo(c,3)),this.setAttribute(`uv`,new mo(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},nd=class e extends ts{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new F,d=new F,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new mo(p,3)),this.setAttribute(`normal`,new mo(m,3)),this.setAttribute(`uv`,new mo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},rd=class e extends ts{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new F,f=new F,p=new F;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new mo(c,3)),this.setAttribute(`normal`,new mo(l,3)),this.setAttribute(`uv`,new mo(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},id=class e extends ts{constructor(e=new wu(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,s=new F,c=new P,l=new F,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new mo(u,3)),this.setAttribute(`normal`,new mo(d,3)),this.setAttribute(`uv`,new mo(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Tu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ad(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(sd(i))i.isRenderTargetTexture?(j(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(sd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function od(e){let t={};for(let n=0;n<e.length;n++){let r=ad(e[n]);for(let e in r)t[e]=r[e]}return t}function sd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function cd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:rr.workingColorSpace}var ld={clone:ad,merge:od},ud=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fd=class extends ds{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ud,this.fragmentShader=dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ad(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new L().setHex(r.value);break;case`v2`:this.uniforms[n].value=new P().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new F().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new mr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new I().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new yr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},pd=class extends fd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},md=class extends ds{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new L(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new L(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new P(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hd=class extends ds{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Tt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gd=class extends ds{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _d(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function vd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var yd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},bd=class extends yd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:St,endingEnd:St}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ct:i=e,o=2*t-n;break;case wt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ct:a=e,s=2*n-t;break;case wt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},xd=class extends yd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Sd=class extends yd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Cd=class extends yd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Ed(n,t,g,y,r);i[p]=wd(x,o,_,b,m)}return i}};function wd(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Td(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ed(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=wd(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Td(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ef=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=_d(t,this.TimeBufferType),this.values=_d(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_d(e.times,Array),values:_d(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),vd(e.settings)&&(n.settings={inTangents:_d(e.settings.inTangents,Array),outTangents:_d(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Cd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case yt:t=this.InterpolantFactoryMethodDiscrete;break;case A:t=this.InterpolantFactoryMethodLinear;break;case bt:t=this.InterpolantFactoryMethodSmooth;break;case xt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return j(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yt;case this.InterpolantFactoryMethodLinear:return A;case this.InterpolantFactoryMethodSmooth:return bt;case this.InterpolantFactoryMethodBezier:return xt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;vd(this.settings)&&(tf(this.settings.inTangents,e),tf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;vd(this.settings)&&(nf(this.settings.inTangents,e),nf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(M(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(M(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){M(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){M(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){M(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===bt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,vd(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function tf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function nf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ef.prototype.ValueTypeName=``,ef.prototype.TimeBufferType=Float32Array,ef.prototype.ValueBufferType=Float32Array,ef.prototype.DefaultInterpolation=A;var rf=class extends ef{constructor(e,t,n){super(e,t,n)}};rf.prototype.ValueTypeName=`bool`,rf.prototype.ValueBufferType=Array,rf.prototype.DefaultInterpolation=yt,rf.prototype.InterpolantFactoryMethodLinear=void 0,rf.prototype.InterpolantFactoryMethodSmooth=void 0;var af=class extends ef{constructor(e,t,n,r){super(e,t,n,r)}};af.prototype.ValueTypeName=`color`;var of=class extends ef{constructor(e,t,n,r){super(e,t,n,r)}};of.prototype.ValueTypeName=`number`;var sf=class extends yd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)wn.slerpFlat(i,0,a,c-o,a,c,s);return i}},cf=class extends ef{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new sf(this.times,this.values,this.getValueSize(),e)}};cf.prototype.ValueTypeName=`quaternion`,cf.prototype.InterpolantFactoryMethodSmooth=void 0;var lf=class extends ef{constructor(e,t,n){super(e,t,n)}};lf.prototype.ValueTypeName=`string`,lf.prototype.ValueBufferType=Array,lf.prototype.DefaultInterpolation=yt,lf.prototype.InterpolantFactoryMethodLinear=void 0,lf.prototype.InterpolantFactoryMethodSmooth=void 0;var uf=class extends ef{constructor(e,t,n,r){super(e,t,n,r)}};uf.prototype.ValueTypeName=`vector`;var df=class extends xi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new L(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ff=class extends df{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(xi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new L(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},pf=new yr,mf=new F,hf=new F,gf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new P(512,512),this.mapType=_,this.map=null,this.mapPass=null,this.matrix=new yr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fl,this._frameExtents=new P(1,1),this._viewportCount=1,this._viewports=[new mr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;mf.setFromMatrixPosition(e.matrixWorld),t.position.copy(mf),hf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){pf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(pf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(pf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_f=new F,vf=new wn,yf=new F,bf=class extends xi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new yr,this.projectionMatrix=new yr,this.projectionMatrixInverse=new yr,this.coordinateSystem=sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_f,vf,yf),yf.x===1&&yf.y===1&&yf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_f,vf,yf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(_f,vf,yf),yf.x===1&&yf.y===1&&yf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_f,vf,yf.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},xf=new F,Sf=new P,Cf=new P,wf=class extends bf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_n*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _n*2*Math.atan(Math.tan(gn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xf.x,xf.y).multiplyScalar(-e/xf.z),xf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xf.x,xf.y).multiplyScalar(-e/xf.z)}getViewSize(e,t){return this.getViewBounds(e,Sf,Cf),t.subVectors(Cf,Sf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Tf=class extends bf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ef=class extends gf{constructor(){super(new Tf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ep=class extends df{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(xi.DEFAULT_UP),this.updateMatrix(),this.target=new xi,this.shadow=new Ef}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},tp=class extends ts{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},np=-90,rp=1,ip=class extends xi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new wf(np,rp,e,t);r.layers=this.layers,this.add(r);let i=new wf(np,rp,e,t);i.layers=this.layers,this.add(i);let a=new wf(np,rp,e,t);a.layers=this.layers,this.add(a);let o=new wf(np,rp,e,t);o.layers=this.layers,this.add(o);let s=new wf(np,rp,e,t);s.layers=this.layers,this.add(s);let c=new wf(np,rp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ap=class extends wf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},op=RegExp(`[\\[\\]\\.:\\/]`,`g`),sp=`[^\\[\\]\\.:\\/]`,cp=`((?:WC+[\\/:])*)`.replace(`WC`,sp),lp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,sp),up=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,sp),dp=RegExp(`^`+cp+`([^\\[\\]:\\/]+)?`+lp+up+`$`),fp=[`material`,`materials`,`bones`,`map`],pp=[`__proto__`,`constructor`,`prototype`],mp=class{constructor(e,t,n){let r=n||hp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},hp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(op,``)}static parseTrackName(e){let t=dp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);fp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){j(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(pp.includes(r)||pp.includes(n.objectIndex)||pp.includes(i)||pp.includes(a)){M(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){M(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){M(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){M(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){M(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){M(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){M(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){M(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){M(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){M(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){M(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){M(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function gp(e,t,n,r){let i=function(e){switch(e){case _:case v:return{byteLength:1,components:1};case b:case y:case ee:return{byteLength:2,components:1};case w:case te:return{byteLength:2,components:4};case S:case x:case C:return{byteLength:4,components:1};case T:case re:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case E:return e*t;case O:case se:return e*t/i.components*i.byteLength;case ce:case le:return e*t*2/i.components*i.byteLength;case D:return e*t*3/i.components*i.byteLength;case ie:case ue:return e*t*4/i.components*i.byteLength;case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ge:case ve:return Math.max(e,16)*Math.max(t,8)/4;case he:case _e:return Math.max(e,8)*Math.max(t,8)/2;case ye:case be:case Se:case Ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case xe:case we:case Te:case Ee:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case et:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case tt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case nt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case rt:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case it:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case at:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ot:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case st:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ct:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case lt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ut:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case dt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ft:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case pt:case mt:case ht:return Math.ceil(e/4)*Math.ceil(t/4)*16;case gt:case k:return Math.ceil(e/4)*Math.ceil(t/4)*8;case _t:case vt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}hp.Composite=mp,hp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},hp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},hp.prototype.GetterByBindingType=[hp.prototype._getValue_direct,hp.prototype._getValue_array,hp.prototype._getValue_arrayElement,hp.prototype._getValue_toArray],hp.prototype.SetterByBindingTypeAndVersioning=[[hp.prototype._setValue_direct,hp.prototype._setValue_direct_setNeedsUpdate,hp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hp.prototype._setValue_array,hp.prototype._setValue_array_setNeedsUpdate,hp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hp.prototype._setValue_arrayElement,hp.prototype._setValue_arrayElement_setNeedsUpdate,hp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hp.prototype._setValue_fromArray,hp.prototype._setValue_fromArray_setNeedsUpdate,hp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?j(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function _p(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function vp(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var yp={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},bp=class extends gr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Sl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new eu(5,5,5),i=new fd({name:`CubemapFromEquirect`,uniforms:ad(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new wc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=m),new ip(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},xp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ip(1,10,null),this._boxMesh=new wc(new eu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Sp(e,t,n){return new bp(e,{minFilter:g,generateMipmaps:t,type:ee,colorSpace:en,depthBuffer:n})}function Cp(e,t,n){return new fd({name:e,uniforms:t,vertexShader:yp.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function wp(e){return Cp(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Tp(e){return Cp(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ep=256,em=256,tm=512,nm=class{constructor(e){this._cubeMapGenerator=new xp(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(bn(6/i),16),Ep),o=Math.min(2*a,em),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Sp(a,!1,!1),n.texture.minFilter=m);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Cp(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(bn(n),em),tm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Sp(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},R={common:{diffuse:{value:new L(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new I},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new I}},envmap:{envMap:{value:null},envMapRotation:{value:new I},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new I}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new I}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new I},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new I},normalScale:{value:new P(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new I},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new I}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new I}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new I}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new L(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new L(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0},uvTransform:{value:new I}},sprite:{diffuse:{value:new L(0xffffff)},opacity:{value:1},center:{value:new P(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new I},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0}}},rm={basic:{uniforms:od([R.common,R.specularmap,R.envmap,R.aomap,R.lightmap,R.fog]),vertexShader:yp.meshbasic_vert,fragmentShader:yp.meshbasic_frag},lambert:{uniforms:od([R.common,R.specularmap,R.envmap,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.fog,R.lights,{emissive:{value:new L(0)},envMapIntensity:{value:1}}]),vertexShader:yp.meshlambert_vert,fragmentShader:yp.meshlambert_frag},phong:{uniforms:od([R.common,R.specularmap,R.envmap,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.fog,R.lights,{emissive:{value:new L(0)},specular:{value:new L(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yp.meshphong_vert,fragmentShader:yp.meshphong_frag},standard:{uniforms:od([R.common,R.envmap,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.roughnessmap,R.metalnessmap,R.fog,R.lights,{emissive:{value:new L(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yp.meshphysical_vert,fragmentShader:yp.meshphysical_frag},toon:{uniforms:od([R.common,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.gradientmap,R.fog,R.lights,{emissive:{value:new L(0)}}]),vertexShader:yp.meshtoon_vert,fragmentShader:yp.meshtoon_frag},matcap:{uniforms:od([R.common,R.bumpmap,R.normalmap,R.displacementmap,R.fog,{matcap:{value:null}}]),vertexShader:yp.meshmatcap_vert,fragmentShader:yp.meshmatcap_frag},points:{uniforms:od([R.points,R.fog]),vertexShader:yp.points_vert,fragmentShader:yp.points_frag},dashed:{uniforms:od([R.common,R.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yp.linedashed_vert,fragmentShader:yp.linedashed_frag},depth:{uniforms:od([R.common,R.displacementmap]),vertexShader:yp.depth_vert,fragmentShader:yp.depth_frag},normal:{uniforms:od([R.common,R.bumpmap,R.normalmap,R.displacementmap,{opacity:{value:1}}]),vertexShader:yp.meshnormal_vert,fragmentShader:yp.meshnormal_frag},sprite:{uniforms:od([R.sprite,R.fog]),vertexShader:yp.sprite_vert,fragmentShader:yp.sprite_frag},background:{uniforms:{uvTransform:{value:new I},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yp.background_vert,fragmentShader:yp.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new I}},vertexShader:yp.backgroundCube_vert,fragmentShader:yp.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yp.cube_vert,fragmentShader:yp.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yp.equirect_vert,fragmentShader:yp.equirect_frag},distance:{uniforms:od([R.common,R.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yp.distance_vert,fragmentShader:yp.distance_frag},shadow:{uniforms:od([R.lights,R.fog,{color:{value:new L(0)},opacity:{value:1}}]),vertexShader:yp.shadow_vert,fragmentShader:yp.shadow_frag}};rm.physical={uniforms:od([rm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new I},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new I},clearcoatNormalScale:{value:new P(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new I},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new I},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new I},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new I},sheen:{value:0},sheenColor:{value:new L(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new I},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new I},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new I},transmissionSamplerSize:{value:new P},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new I},attenuationDistance:{value:0},attenuationColor:{value:new L(0)},specularColor:{value:new L(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new I},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new I},anisotropyVector:{value:new P},anisotropyMap:{value:null},anisotropyMapTransform:{value:new I}}]),vertexShader:yp.meshphysical_vert,fragmentShader:yp.meshphysical_frag};var im={r:0,b:0,g:0},am=new yr,om=new I;om.set(-1,0,0,0,1,0,0,0,1);function sm(e,t,n,r,i,a){let o=new L(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new nm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(im,cd(e)),n.buffers.color.setClear(im.r,im.g,im.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new wc(new eu(1,1,1),new fd({name:`BackgroundCubeMaterial`,uniforms:ad(rm.backgroundCube.uniforms),vertexShader:rm.backgroundCube.vertexShader,fragmentShader:rm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(am.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(om),l.material.toneMapped=rr.getTransfer(i.colorSpace)!==nn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new wc(new ed(2,2),new fd({name:`BackgroundMaterial`,uniforms:ad(rm.background.uniforms),vertexShader:rm.background.vertexShader,fragmentShader:rm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=rr.getTransfer(i.colorSpace)!==nn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function cm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function lm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function um(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(j(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&j(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&j(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function dm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ls,s=new I,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var fm=256,pm=3,mm=20,hm=256,gm=16,_m=3,vm=new F,ym=new L,bm=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xp(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=vm}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ym));let h=new ip(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fm,bn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?fm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Sp(e,!1,!1),n=Math.log2(e)-pm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sp(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Cp(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hm}u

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
	`),this._integrationMaterial=Cp(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gm}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/gm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-_m)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(hm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Cp(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mm}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function xm(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new bm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new bm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new bp(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Sm(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&fn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Cm(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?po:fo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function wm(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Tm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:M(`WebGLInfo: Unknown draw mode:`,r)}}}}function Em(e,t,n){let r=new WeakMap,i=new mr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new _r(h,p,m,u);g.type=C,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new P(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function eh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var th={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function nh(e,t,n,r,i,a){let o=new gr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ts;u.setAttribute(`position`,new mo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new mo([0,2,0,0,2,0],2));let d=new pd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new wc(u,d),p=new Tf(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new gr(t,n,{type:ee,depthBuffer:!1,stencilBuffer:!1}),c=new gr(t,n,{type:ee,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new wl(t,n),a===!0&&(l.format=oe,l.type=ne)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},rr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=th[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var rh=new pr,ih=new wl(1,1),ah=new Tl(1),oh=new _r,sh=new t,ch=new Sl,lh=[],uh=[],dh=new Float32Array(16),fh=new Float32Array(9),ph=new Float32Array(4);function mh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=lh[i];if(a===void 0&&(a=new Float32Array(i),lh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function hh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function gh(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function _h(e,t){let n=uh[t];n===void 0&&(n=new Int32Array(t),uh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function vh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function yh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(hh(n,t))return;e.uniform2fv(this.addr,t),gh(n,t)}}function bh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(hh(n,t))return;e.uniform3fv(this.addr,t),gh(n,t)}}function xh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(hh(n,t))return;e.uniform4fv(this.addr,t),gh(n,t)}}function Sh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(hh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),gh(n,t)}else{if(hh(n,r))return;ph.set(r),e.uniformMatrix2fv(this.addr,!1,ph),gh(n,r)}}function Ch(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(hh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),gh(n,t)}else{if(hh(n,r))return;fh.set(r),e.uniformMatrix3fv(this.addr,!1,fh),gh(n,r)}}function wh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(hh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),gh(n,t)}else{if(hh(n,r))return;dh.set(r),e.uniformMatrix4fv(this.addr,!1,dh),gh(n,r)}}function Th(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Eh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(hh(n,t))return;e.uniform2iv(this.addr,t),gh(n,t)}}function eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(hh(n,t))return;e.uniform3iv(this.addr,t),gh(n,t)}}function tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(hh(n,t))return;e.uniform4iv(this.addr,t),gh(n,t)}}function ng(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function rg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(hh(n,t))return;e.uniform2uiv(this.addr,t),gh(n,t)}}function ig(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(hh(n,t))return;e.uniform3uiv(this.addr,t),gh(n,t)}}function ag(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(hh(n,t))return;e.uniform4uiv(this.addr,t),gh(n,t)}}function og(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function sg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?og(ih):rh,n.setTexture2D(t||a,i)}function cg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||sh,i)}function lg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?og(ah):ch,n.setTextureCube(t||a,i)}function ug(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||oh,i)}function dg(e,t){e.uniform1fv(this.addr,t)}function fg(e,t){let n=mh(t,this.size,2);e.uniform2fv(this.addr,n)}function pg(e,t){let n=mh(t,this.size,3);e.uniform3fv(this.addr,n)}function mg(e,t){let n=mh(t,this.size,4);e.uniform4fv(this.addr,n)}function hg(e,t){let n=mh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function gg(e,t){let n=mh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function _g(e,t){let n=mh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function vg(e,t){e.uniform1iv(this.addr,t)}function yg(e,t){e.uniform2iv(this.addr,t)}function bg(e,t){e.uniform3iv(this.addr,t)}function xg(e,t){e.uniform4iv(this.addr,t)}function Sg(e,t){e.uniform1uiv(this.addr,t)}function Cg(e,t){e.uniform2uiv(this.addr,t)}function wg(e,t){e.uniform3uiv(this.addr,t)}function Tg(e,t){e.uniform4uiv(this.addr,t)}function Eg(e,t,n){let r=this.cache,i=t.length,a=_h(n,i),o;hh(r,a)||(e.uniform1iv(this.addr,a),gh(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?og(ih):rh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function e_(e,t,n){let r=this.cache,i=t.length,a=_h(n,i);hh(r,a)||(e.uniform1iv(this.addr,a),gh(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||sh,a[e])}function t_(e,t,n){let r=this.cache,i=t.length,a=_h(n,i),o;hh(r,a)||(e.uniform1iv(this.addr,a),gh(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?og(ah):ch;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function n_(e,t,n){let r=this.cache,i=t.length,a=_h(n,i);hh(r,a)||(e.uniform1iv(this.addr,a),gh(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||oh,a[e])}var r_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return vh;case 35664:return yh;case 35665:return bh;case 35666:return xh;case 35674:return Sh;case 35675:return Ch;case 35676:return wh;case 5124:case 35670:return Th;case 35667:case 35671:return Eh;case 35668:case 35672:return eg;case 35669:case 35673:return tg;case 5125:return ng;case 36294:return rg;case 36295:return ig;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return sg;case 35679:case 36299:case 36307:return cg;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return ug}}(t.type)}},i_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return dg;case 35664:return fg;case 35665:return pg;case 35666:return mg;case 35674:return hg;case 35675:return gg;case 35676:return _g;case 5124:case 35670:return vg;case 35667:case 35671:return yg;case 35668:case 35672:return bg;case 35669:case 35673:return xg;case 5125:return Sg;case 36294:return Cg;case 36295:return wg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return e_;case 35680:case 36300:case 36308:case 36293:return t_;case 36289:case 36303:case 36311:case 36292:return n_}}(t.type)}},a_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},o_=/(\w+)(\])?(\[|\.)?/g;function s_(e,t){e.seq.push(t),e.map[t.id]=t}function c_(e,t,n){let r=e.name,i=r.length;for(o_.lastIndex=0;;){let a=o_.exec(r),o=o_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){s_(n,l===void 0?new r_(s,e,t):new i_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new a_(s),s_(n,e)),n=e}}}var l_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);c_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function u_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var d_=37297,f_=0,p_=new I;function m_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var h_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},g_=new F;function __(e){return e!==``}function v_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function y_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var b_=/^[ \t]*#include +<([\w\d./]+)>/gm;function x_(e){return e.replace(b_,S_)}function S_(e,t){let n=yp[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return x_(n)}var C_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function w_(e){return e.replace(C_,T_)}function T_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function E_(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var e1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},t1={302:`ENVMAP_MODE_REFRACTION`},n1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function r1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return e1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:t1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:n1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(__).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(__).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(__).join(`
`)).length>0&&(g+=`
`)):(h=[E_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(__).join(`
`),g=[E_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:yp.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=h_[t];return n===void 0?(j(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,yp.colorspace_pars_fragment,function(e,t){let n=function(e){rr._getMatrix(p_,rr.workingColorSpace,e);let t=`mat3( ${p_.elements.map(e=>e.toFixed(4))} )`;switch(rr.getTransfer(e)){case tn:return[t,`LinearTransferOETF`];case nn:return[t,`sRGBTransferOETF`];default:return j(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(rr.getLuminanceCoefficients(g_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${g_.x.toFixed(4)}, ${g_.y.toFixed(4)}, ${g_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(__).join(`
`)),o=x_(o),o=v_(o,n),o=y_(o,n),s=x_(s),s=v_(s,n),s=y_(s,n),o=w_(o),s=w_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=u_(i,i.VERTEX_SHADER,v),x=u_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=m_(i,b,`vertex`),n=m_(i,x,`fragment`);M(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):j(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new l_(i,m),ee=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let ee;this.getAttributes=function(){return ee===void 0&&S(this),ee};let w=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(m,d_)),w},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=f_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var i1=0,a1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new o1(e),t.set(e,n)),n}},o1=class{constructor(e){this.id=i1++,this.code=e,this.usedTimes=0}};function s1(e,t,n,r,i,a){let o=new ri,s=new a1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&j(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let ee=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,w=ee===void 0?0:ee.length,te=0,ne,T,re,E;if(v.morphAttributes.position!==void 0&&(te=1),v.morphAttributes.normal!==void 0&&(te=2),v.morphAttributes.color!==void 0&&(te=3),S){let e=rm[S];ne=e.vertexShader,T=e.fragmentShader}else{ne=i.vertexShader,T=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),re=e.id,E=t.id}let D=e.getRenderTarget(),ie=e.state.buffers.depth.getReversed(),ae=m.isInstancedMesh===!0,oe=m.isBatchedMesh===!0,O=!!i.map,se=!!i.matcap,ce=!!x,le=ce&&x.isPMREMTexture===!0,ue=!!i.aoMap,de=!!i.lightMap,fe=!!i.bumpMap&&i.wireframe===!1,pe=!!i.normalMap,me=!!i.displacementMap,he=!!i.emissiveMap,ge=!!i.metalnessMap,_e=!!i.roughnessMap,ve=i.anisotropy>0,ye=i.clearcoat>0,be=i.diffuseRoughness>0,xe=i.dispersion>0,Se=i.retroreflectivity>0,Ce=i.iridescence>0,we=i.sheen>0,Te=i.transmission>0,Ee=ve&&!!i.anisotropyMap,et=ye&&!!i.clearcoatMap,tt=ye&&!!i.clearcoatNormalMap,nt=ye&&!!i.clearcoatRoughnessMap,rt=be&&!!i.diffuseRoughnessMap,it=Ce&&!!i.iridescenceMap,at=Ce&&!!i.iridescenceThicknessMap,ot=we&&!!i.sheenColorMap,st=we&&!!i.sheenRoughnessMap,ct=!!i.specularMap,lt=!!i.specularColorMap,ut=!!i.specularIntensityMap,dt=Te&&!!i.transmissionMap,ft=Te&&!!i.thicknessMap,pt=!!i.gradientMap,mt=!!i.alphaMap,ht=i.alphaTest>0,gt=!!i.alphaHash,k=!!i.extensions,_t=0;i.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(_t=e.toneMapping);let vt=le?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,yt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:ne,fragmentShader:T,defines:i.defines,customVertexShaderID:re,customFragmentShaderID:E,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:oe,batchingColor:oe&&m._colorsTexture!==null,instancing:ae,instancingColor:ae&&m.instanceColor!==null,instancingMorph:ae&&m.morphTexture!==null,outputColorSpace:D===null?e.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:rr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:O,matcap:se,envMap:ce,envMapMode:ce&&x.mapping,envMapPMREM:le,envMapMaxLod:le?vt.length-1:null,envMapSize:le?vt[0].width:null,aoMap:ue,lightMap:de,bumpMap:fe,normalMap:pe,displacementMap:me,emissiveMap:he,normalMapObjectSpace:pe&&i.normalMapType===1,normalMapTangentSpace:pe&&i.normalMapType===0,packedNormalMap:pe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ge,roughnessMap:_e,anisotropy:ve,anisotropyMap:Ee,clearcoat:ye,clearcoatMap:et,clearcoatNormalMap:tt,clearcoatRoughnessMap:nt,diffuseRoughness:be,diffuseRoughnessMap:rt,dispersion:xe,retroreflection:Se,iridescence:Ce,iridescenceMap:it,iridescenceThicknessMap:at,sheen:we,sheenColorMap:ot,sheenRoughnessMap:st,specularMap:ct,specularColorMap:lt,specularIntensityMap:ut,transmission:Te,transmissionMap:dt,thicknessMap:ft,gradientMap:pt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:mt,alphaTest:ht,alphaHash:gt,combine:i.combine,mapUv:O&&p(i.map.channel),aoMapUv:ue&&p(i.aoMap.channel),lightMapUv:de&&p(i.lightMap.channel),bumpMapUv:fe&&p(i.bumpMap.channel),normalMapUv:pe&&p(i.normalMap.channel),displacementMapUv:me&&p(i.displacementMap.channel),emissiveMapUv:he&&p(i.emissiveMap.channel),metalnessMapUv:ge&&p(i.metalnessMap.channel),roughnessMapUv:_e&&p(i.roughnessMap.channel),anisotropyMapUv:Ee&&p(i.anisotropyMap.channel),clearcoatMapUv:et&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:tt&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:it&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:at&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:st&&p(i.sheenRoughnessMap.channel),specularMapUv:ct&&p(i.specularMap.channel),specularColorMapUv:lt&&p(i.specularColorMap.channel),specularIntensityMapUv:ut&&p(i.specularIntensityMap.channel),transmissionMapUv:dt&&p(i.transmissionMap.channel),thicknessMapUv:ft&&p(i.thicknessMap.channel),alphaMapUv:mt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(pe||ve),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(O||mt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&pe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ie,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:te,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:_t,decodeVideoTexture:O&&i.map.isVideoTexture===!0&&rr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:he&&i.emissiveMap.isVideoTexture===!0&&rr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:k&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(k&&i.extensions.multiDraw===!0||oe)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return yt.vertexUv1s=c.has(1),yt.vertexUv2s=c.has(2),yt.vertexUv3s=c.has(3),c.clear(),yt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=rm[t];n=ld.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new r1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function c1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function l1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function u1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function d1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||l1),r.length>1&&r.sort(t||u1),i.length>1&&i.sort(t||u1)}}}function f1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new d1,e.set(t,[i])):n>=r.length?(i=new d1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function p1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new F,color:new L};break;case`SpotLight`:n={position:new F,direction:new F,color:new L,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new F,color:new L,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new F,skyColor:new L,groundColor:new L};break;case`RectAreaLight`:n={color:new L,position:new F,halfWidth:new F,halfHeight:new F}}return e[t.id]=n,n}}}var m1=0;function h1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function g1(e){let t=new p1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new F,a=new yr,o=new yr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(h1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,ee=x.distance,w=null;if(x.shadow&&x.shadow.map&&(w=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=w;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=w,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=ee,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=w,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=w,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=R.LTC_FLOAT_1,r.rectAreaLTC2=R.LTC_FLOAT_2):(r.rectAreaLTC1=R.LTC_HALF_1,r.rectAreaLTC2=R.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=m1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function _1(e){let t=new g1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function v1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new _1(e),t.set(n,[a])):r>=i.length?(a=new _1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var y1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,x1=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],S1=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],C1=new yr,w1=new F,T1=new F;function E1(e,t,n){let r=new fl,i=new P,a=new P,o=new mr,s=new hd,c=new gd,l={},u=n.maxTextureSize,f={0:1,1:0,2:2},p=new fd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new P},radius:{value:4}},vertexShader:y1,fragmentShader:b1}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let g=new ts;g.setAttribute(`position`,new uo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new wc(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(j(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let h=y!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],f=l.shadow;if(f===void 0){j(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let g=f.getFrameExtents();i.multiply(g),a.copy(f.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/g.x),i.x=a.x*g.x,f.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/g.y),i.y=a.y*g.y,f.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=_,f.map===null||h===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(l.isPointLight){j(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new gr(i.x,i.y,{format:ce,type:ee,minFilter:m,magFilter:m,generateMipmaps:!1}),f.map.texture.name=l.name+`.shadowMap`,f.map.depthTexture=new wl(i.x,i.y,C),f.map.depthTexture.name=l.name+`.shadowMapDepth`,f.map.depthTexture.format=ae,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=d,f.map.depthTexture.magFilter=d}else l.isPointLight?(f.map=new bp(i.x),f.map.depthTexture=new Tl(i.x,S)):(f.map=new gr(i.x,i.y),f.map.depthTexture=new wl(i.x,i.y,S)),f.map.depthTexture.name=l.name+`.shadowMap`,f.map.depthTexture.format=ae,this.type===1?(f.map.depthTexture.compareFunction=_?518:515,f.map.depthTexture.minFilter=m,f.map.depthTexture.magFilter=m):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=d,f.map.depthTexture.magFilter=d);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let v=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();l.isPointLight!==!0&&f.updateMatrices(l,s);let y=f.camera.layers.mask&0xfffffffe?f.camera.layers:s.layers;for(let t=0;t<v;t++){let i=f.getCamera(t);if(l.isPointLight){let e=f.camera,n=f.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),w1.setFromMatrixPosition(l.matrixWorld),e.position.copy(w1),T1.copy(e.position),T1.add(x1[t]),e.up.copy(S1[t]),e.lookAt(T1),e.updateMatrixWorld(),n.makeTranslation(-w1.x,-w1.y,-w1.z),C1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(C1,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=f.getFrustum(t),w(n,s,i,l,y,this.type)}f.isPointLightShadow!==!0&&this.type===3&&b(f,s),f.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,f)};function b(n,r){let a=t.update(_);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new gr(i.x,i.y,{format:ce,type:ee}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,_,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,te)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function te(e){e.target.removeEventListener(`dispose`,te);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function e0(e,t){let n=new function(){let t=!1,n=new mr,r=null,i=new mr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?fe(e.DEPTH_TEST):pe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=pn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?fe(e.STENCIL_TEST):pe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new L(0,0,0),S=0,C=!1,ee=null,w=null,te=null,ne=null,T=null,re=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),E=!1,D=0,ie=e.getParameter(e.VERSION);ie.indexOf(`WebGL`)===-1?ie.indexOf(`OpenGL ES`)!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),E=D>=2):(D=parseFloat(/^WebGL (\d)/.exec(ie)[1]),E=D>=1);let ae=null,oe={},O=e.getParameter(e.SCISSOR_BOX),se=e.getParameter(e.VIEWPORT),ce=new mr().fromArray(O),le=new mr().fromArray(se);function ue(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let de={};de[e.TEXTURE_2D]=ue(e.TEXTURE_2D,e.TEXTURE_2D,1),de[e.TEXTURE_CUBE_MAP]=ue(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[e.TEXTURE_2D_ARRAY]=ue(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),de[e.TEXTURE_3D]=ue(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),fe(e.DEPTH_TEST),r.setFunc(3),_e(!1),ve(1),fe(e.CULL_FACE),ge(0);function fe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function pe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(pe(e.BLEND),p=!1);else if(p===!1&&(fe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:M(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:M(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:M(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:M(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(me[n],me[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function _e(t){ee!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),ee=t)}function ve(t){t===0?pe(e.CULL_FACE):(fe(e.CULL_FACE),t!==w&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),w=t}function ye(t,n,i){t?(fe(e.POLYGON_OFFSET_FILL),(ne!==n||T!==i)&&(ne=n,T=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):pe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:fe,disable:pe,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ge,setMaterial:function(t,a){t.side===2?pe(e.CULL_FACE):fe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),_e(o),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ye(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?fe(e.SAMPLE_ALPHA_TO_COVERAGE):pe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:_e,setCullFace:ve,setLineWidth:function(t){t!==te&&(E&&e.lineWidth(t),te=t)},setPolygonOffset:ye,setScissorTest:function(t){t?fe(e.SCISSOR_TEST):pe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+re-1),ae!==t&&(e.activeTexture(t),ae=t)},bindTexture:function(t,n,r){r===void 0&&(r=ae===null?e.TEXTURE0+re-1:ae);let i=oe[r];i===void 0&&(i={type:void 0,texture:void 0},oe[r]=i),(i.type!==t||i.texture!==n)&&(ae!==r&&(e.activeTexture(r),ae=r),e.bindTexture(t,n||de[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=oe[ae];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){M(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){M(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){M(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){M(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){M(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){M(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){M(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){M(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){M(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){M(`WebGLState:`,e)}},scissor:function(t){ce.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ce.copy(t))},viewport:function(t){le.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),le.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ae=null,oe={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new L(0,0,0),S=0,C=!1,ee=null,w=null,te=null,ne=null,T=null,ce.set(0,0,e.canvas.width,e.canvas.height),le.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function t0(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new P,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,ee=new FinalizationRegistry(e=>C.delete(e)),w=!1;try{w=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function te(e,t){return w?new OffscreenCanvas(e,t):cn(`canvas`)}function ne(e,t,n){let r=1,i=it(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=te(n,a));let o=t?te(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),j(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&j(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function re(t){e.generateMipmap(t)}function E(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function D(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];j(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||j(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?tn:rr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ie(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,j(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ae(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function O(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),ee.register(e,t,t)}function se(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),ee.unregister(t))}function ce(e){ue(e.target)}function le(e){de(e.target)}function ue(e){e.removeEventListener(`dispose`,ce),se(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&fe(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function de(t){t.removeEventListener(`dispose`,le),se(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ue(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function fe(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}let pe=0;function me(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)j(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)j(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function he(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=be(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=rr.getPrimaries(rr.workingColorSpace),r=o.colorSpace===``?null:rr.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=ne(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=rt(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=D(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=ae(o,h),C;if(ye(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=ie(o.format===oe,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?j(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=it(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(o)&&o.mipmapsAutoUpdate===!0&&re(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ge={[c]:e.REPEAT,[l]:e.CLAMP_TO_EDGE,[u]:e.MIRRORED_REPEAT},_e={[d]:e.NEAREST,[f]:e.NEAREST_MIPMAP_NEAREST,[p]:e.NEAREST_MIPMAP_LINEAR,[m]:e.LINEAR,[h]:e.LINEAR_MIPMAP_NEAREST,[g]:e.LINEAR_MIPMAP_LINEAR},ve={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ye(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&fn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=d,s=s!==1003&&s!==1006&&a.mipmaps.length>0?f:d),e.texParameteri(n,e.TEXTURE_WRAP_S,ge[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ge[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ge[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,_e[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,_e[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ve[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function be(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ce),O(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&fe(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function xe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Se(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=be(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=rr.getPrimaries(rr.workingColorSpace),r=o.colorSpace===``?null:rr.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=ne(o.image,!1,i.maxTextureSize);r=rt(o,r);let f=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=D(o.internalFormat,f,p,o.normalized,o.colorSpace,o.isVideoTexture);ye(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=d.__version===void 0||l===!0,y=u.dataReady,x=ae(o,r);if(o.isDepthTexture)m=ie(o.format===oe,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),y&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=xe(n.start,r.width,4),c=xe(t.start,r.width,4);n.start<=i+1&&a===c&&xe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,i=g.length;t<i;t++)if(h=g[t],o.format!==1023){if(f!==null){if(_){if(y){if(o.layerUpdates.size>0){let r=gp(h.width,h.height,o.format,o.type);for(let i of o.layerUpdates){let a=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,f,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else j(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?j(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),y){if(o.layerUpdates.size>0){let t=gp(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,f,p,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),b.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=it(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);o.generateMipmaps=!1}else if(_){if(v){let t=it(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);T(o)&&o.mipmapsAutoUpdate===!0&&re(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Ce(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=D(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),nt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,tt(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function we(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ie(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;nt(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,tt(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,tt(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=D(o.internalFormat,c,l,o.normalized,o.colorSpace);nt(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,tt(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,tt(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Te(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?he(i.depthTexture,0):me(i.depthTexture,0);let u=c.__webglTexture,d=tt(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)nt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)nt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ee(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Te(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Te(i.__webglFramebuffer[0],t,0):Te(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),we(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),we(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let et=[];function tt(e){return Math.min(i.maxSamples,e.samples)}function nt(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function rt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(rr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&j(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):M(`WebGLTextures: Unsupported texture color space:`,n)),t}function it(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=pe;return e>=i.maxTextures&&j(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),pe+=1,e},this.resetTextureUnits=function(){pe=0},this.getTextureUnits=function(){return pe},this.setTextureUnits=function(e){pe=e},this.setTexture2D=me,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=he,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&Ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Ee(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,le),O(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&nt(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=D(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=tt(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),we(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ye(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)Ce(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else Ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?re(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ye(c,a),Ce(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),T(a)&&re(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ye(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)Ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else Ce(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?re(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Ee(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=E(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),re(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(nt(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),_===!0&&(et.length=0,et.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&et.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,et))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=nt,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?de(t):ue(t))}C.clear(),b.clear()}}function n0(e,t){return{convert:function(n,r=``){let i,a=rr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var r0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i0=`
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

}`,a0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new El(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fd({vertexShader:r0,fragmentShader:i0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wc(new ed(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},o0=class extends mn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new a0,g={},v=t.getContextAttributes(),y=null,b=null,x=[],C=[],ee=new P,w=null,te=null,T=new wf;T.viewport=new mr;let re=new wf;re.viewport=new mr;let E=[T,re],D=new ap,O=null,se=null;function ce(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function le(){r.removeEventListener(`select`,ce),r.removeEventListener(`selectstart`,ce),r.removeEventListener(`selectend`,ce),r.removeEventListener(`squeeze`,ce),r.removeEventListener(`squeezestart`,ce),r.removeEventListener(`squeezeend`,ce),r.removeEventListener(`end`,le),r.removeEventListener(`inputsourceschange`,ue);for(let e=0;e<x.length;e++){let t=C[e];t!==null&&(C[e]=null,x[e].disconnect(t))}O=null,se=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,b=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(ee.width,ee.height,!1),te!==null){let e=te.camera;e.fov=te.fov,e.zoom=te.zoom,e.updateProjectionMatrix(),te=null}n.dispatchEvent({type:`sessionend`})}function ue(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function de(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new wi,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new wi,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new wi,x[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&j(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&j(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,ce),r.addEventListener(`selectstart`,ce),r.addEventListener(`selectend`,ce),r.addEventListener(`squeeze`,ce),r.addEventListener(`squeezestart`,ce),r.addEventListener(`squeezeend`,ce),r.addEventListener(`end`,le),r.addEventListener(`inputsourceschange`,ue),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(ee),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?oe:ae,a=v.stencil?ne:S);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new gr(d.textureWidth,d.textureHeight,{format:ie,type:_,depthTexture:new wl(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new gr(f.framebufferWidth,f.framebufferHeight,{format:ie,type:_,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),pe.setContext(r),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),D.near=re.near=T.near=t,D.far=re.far=T.far=n,(O!==D.near||se!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,se=D.far),D.layers.mask=e.layers.mask|6,T.layers.mask=D.layers.mask&-5,re.layers.mask=D.layers.mask&-3;let i=e.parent,a=D.cameras;de(D,i);for(let e=0;e<a.length;e++)de(a[e],i);D.projectionMatrix.copy(T.projectionMatrix),D.projectionMatrixInverse.copy(T.projectionMatrixInverse),te===null&&e.isPerspectiveCamera&&(te={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=_n*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,D,i)},this.getCamera=function(){return D},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(D)},this.getCameraTexture=function(e){return g[e]};let fe=null,pe=new _p;pe.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==D.cameras.length&&(D.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=E[n];o===void 0&&(o=new wf,o.layers.enable(n),o.viewport=new mr,E[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(D.matrix.copy(o.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),i===!0&&D.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new El,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=C[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}fe&&fe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){fe=e},this.dispose=function(){}}},s0=new yr,c0=new I;c0.set(-1,0,0,0,1,0,0,0,1);function l0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(s0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(c0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,cd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function u0(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?j(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):j(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var d0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),f0=null,p0=class{constructor(e={}){let{canvas:t=function(){let e=cn(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=_}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=n.getContextAttributes().alpha}else h=a;let v=p,y=new Set([ue,le,se]),x=new Set([_,S,b,ne,w,te]),C=new Uint32Array(4),T=new Int32Array(4),re={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,D=null,ie=[],ae=[],oe=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,de=!1,fe=null,pe=null,me=null,he=null;this._outputColorSpace=Et;let ge=0,_e=0,ve=null,ye=-1,be=null,xe=new mr,Se=new mr,Ce=null,we=new L(0),Te=0,Ee=t.width,et=t.height,tt=1,nt=null,rt=null,it=new mr(0,0,Ee,et),at=new mr(0,0,Ee,et),ot=!1,st=new fl,ct=new ml,lt=!1,ut=!1,dt=new yr,ft=new F,pt=new mr,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function gt(){return ve===null?tt:1}let k=n;function _t(e,n){return t.getContext(e,n)}let vt,yt,A,bt,xt,St,Ct,wt,Tt,en,tn,nn,rn,an,on,ln,dn,fn,pn,mn,hn,gn,_n;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,yn,!1),t.addEventListener(`webglcontextrestored`,bn,!1),t.addEventListener(`webglcontextcreationerror`,xn,!1),k===null){let t=`webgl2`;if((k=_t(t,e))===null)throw _t(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}vn()}catch(e){throw t.removeEventListener(`webglcontextlost`,yn,!1),t.removeEventListener(`webglcontextrestored`,bn,!1),t.removeEventListener(`webglcontextcreationerror`,xn,!1),M(`WebGLRenderer: `+e.message),e}function vn(){vt=new Sm(k),vt.init(),hn=new n0(k,vt),yt=new um(k,vt,e,hn),A=new e0(k,vt),yt.reversedDepthBuffer&&f&&A.buffers.depth.setReversed(!0),pe=k.createFramebuffer(),me=k.createFramebuffer(),he=k.createFramebuffer(),bt=new Tm(k),xt=new c1,St=new t0(k,vt,A,xt,yt,hn,bt),Ct=new xm(O),wt=new vp(k),gn=new cm(k,wt),Tt=new Cm(k,wt,bt,gn),en=new eh(k,Tt,wt,gn,bt),fn=new Em(k,yt,St),on=new dm(xt),tn=new s1(O,Ct,vt,yt,gn,on),nn=new l0(O,xt),rn=new f1,an=new v1(vt),dn=new sm(O,Ct,A,en,h,s),ln=new E1(O,en,yt),_n=new u0(k,bt,yt,A),pn=new lm(k,vt,bt),mn=new wm(k,vt,bt),bt.programs=tn.programs,O.capabilities=yt,O.extensions=vt,O.properties=xt,O.renderLists=rn,O.shadowMap=ln,O.state=A,O.info=bt}v!==1009&&(oe=new nh(v,t.width,t.height,o,r,i));let N=new o0(O,k);function yn(e){e.preventDefault(),un(`WebGLRenderer: Context Lost.`),de=!0}function bn(){un(`WebGLRenderer: Context Restored.`),de=!1;let e=bt.autoReset,t=ln.enabled,n=ln.autoUpdate,r=ln.needsUpdate,i=ln.type;vn(),bt.autoReset=e,ln.enabled=t,ln.autoUpdate=n,ln.needsUpdate=r,ln.type=i}function xn(e){M(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Sn(e){let t=e.target;t.removeEventListener(`dispose`,Sn),function(e){(function(e){let t=xt.get(e).programs;t!==void 0&&(t.forEach(function(e){tn.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&tn.releaseShaderCache(e)})(e),xt.remove(e)}(t)}function Cn(e,t,n,r){fe!==null&&e.isNodeMaterial&&fe.setObject(r,e),lt===!0&&on.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,or(e,t,r),e.side=0,e.needsUpdate=!0,or(e,t,r),e.side=2):or(e,t,r)}this.xr=N,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let e=vt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=vt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(e){e!==void 0&&e!==tt&&(tt=e,this.setSize(Ee,et,!1))},this.getSize=function(e){return e.set(Ee,et)},this.setSize=function(e,n,r=!0){N.isPresenting?j(`WebGLRenderer: Can't change size while VR device is presenting.`):(Ee=e,et=n,t.width=Math.floor(e*tt),t.height=Math.floor(n*tt),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),oe!==null&&oe.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(Ee*tt,et*tt).floor()},this.setDrawingBufferSize=function(e,n,r){Ee=e,et=n,tt=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),oe!==null&&oe.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(v===1009)M(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){j(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}oe.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(xe)},this.getViewport=function(e){return e.copy(it)},this.setViewport=function(e,t,n,r){e.isVector4?it.set(e.x,e.y,e.z,e.w):it.set(e,t,n,r),A.viewport(xe.copy(it).multiplyScalar(gt()).round())},this.getScissor=function(e){return e.copy(at)},this.setScissor=function(e,t,n,r){e.isVector4?at.set(e.x,e.y,e.z,e.w):at.set(e,t,n,r),A.scissor(Se.copy(at).multiplyScalar(gt()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(e){A.setScissorTest(ot=e)},this.setOpaqueSort=function(e){nt=e},this.setTransparentSort=function(e){rt=e},this.getClearColor=function(e){return e.copy(dn.getClearColor())},this.setClearColor=function(){dn.setClearColor(...arguments)},this.getClearAlpha=function(){return dn.getClearAlpha()},this.setClearAlpha=function(){dn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ve!==null){let t=ve.texture.format;e=y.has(t)}if(e){let e=ve.texture.type,t=x.has(e),n=dn.getClearColor(),r=dn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(C[0]=i,C[1]=a,C[2]=o,C[3]=r,k.clearBufferuiv(k.COLOR,0,C)):(T[0]=i,T[1]=a,T[2]=o,T[3]=r,k.clearBufferiv(k.COLOR,0,T))}else r|=k.COLOR_BUFFER_BIT}t&&(r|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&k.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),fe=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,yn,!1),t.removeEventListener(`webglcontextrestored`,bn,!1),t.removeEventListener(`webglcontextcreationerror`,xn,!1),oe!==null&&oe.dispose(),dn.dispose(),rn.dispose(),an.dispose(),St.dispose(),xt.dispose(),Ct.dispose(),en.dispose(),Tt.dispose(),gn.dispose(),_n.dispose(),tn.dispose(),N.dispose(),N.removeEventListener(`sessionstart`,wn),N.removeEventListener(`sessionend`,Tn),En.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=mt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=mt),St.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ve===null?O.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:rr.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=Ct.get(r.envMap||o,c),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,h=!!n.morphAttributes.normal,g=!!n.morphAttributes.color,_=0;r.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(_=O.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=xt.get(r),x=D.state.lights;if(lt===!0&&(ut===!0||e!==be)){let t=e===be&&r.id===ye;on.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==on.numPlanes||b.numIntersection!==on.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===h&&b.morphColors===g&&b.morphTargetsCount===y&&b.numLightProbeGrids===ar(D.state.lightProbeGridArray)?(b.outputColorSpace!==s||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=xt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=or(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,_):or(r,t,i),fe&&r.isNodeMaterial&&fe.onUpdateProgram(r,w,b));let te=!1,ne=!1,T=!1,E=w.getUniforms(),ie=b.uniforms;if(A.useProgram(w.program)&&(T=ne=te=!0),r.id!==ye&&(ye=r.id,ne=!0),te||be!==e){A.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(k,`projectionMatrix`,e.projectionMatrix),E.setValue(k,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(k,ft.setFromMatrixPosition(e.matrixWorld)),yt.logarithmicDepthBuffer&&E.setValue(k,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(k,`isOrthographic`,e.isOrthographicCamera===!0),be!==e&&(be=e,T=ne=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&E.setValue(k,`sunShadowMap`,x.state.sunShadowMap,St),x.state.directionalShadowMap.length>0&&E.setValue(k,`directionalShadowMap`,x.state.directionalShadowMap,St),x.state.spotShadowMap.length>0&&E.setValue(k,`spotShadowMap`,x.state.spotShadowMap,St),x.state.pointShadowMap.length>0&&E.setValue(k,`pointShadowMap`,x.state.pointShadowMap,St)),i.isSkinnedMesh){E.setOptional(k,i,`bindMatrix`),E.setOptional(k,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(k,`boneTexture`,e.boneTexture,St))}i.isBatchedMesh&&(E.setOptional(k,i,`batchingTexture`),E.setValue(k,`batchingTexture`,i._matricesTexture,St),E.setOptional(k,i,`batchingIdTexture`),E.setValue(k,`batchingIdTexture`,i._indirectTexture,St),E.setOptional(k,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(k,`batchingColorTexture`,i._colorsTexture,St));let ae=n.morphAttributes;if((ae.position!==void 0||ae.normal!==void 0||ae.color!==void 0)&&fn.update(i,n,w),(ne||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,E.setValue(k,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(ie.envMapIntensity.value=t.environmentIntensity),ie.dfgLUT!==void 0&&(ie.dfgLUT.value=(f0===null&&(f0=new Ec(d0,16,16,ce,ee),f0.name=`DFG_LUT`,f0.minFilter=m,f0.magFilter=m,f0.wrapS=l,f0.wrapT=l,f0.generateMipmaps=!1,f0.needsUpdate=!0),f0)),ne){if(E.setValue(k,`toneMappingExposure`,O.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(ie,T),a&&r.fog===!0&&nn.refreshFogUniforms(ie,a),nn.refreshMaterialUniforms(ie,r,tt,et,D.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=re,t=0;for(let n of D.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;ie.probesSH.value=e.textures,ie.probesMin.value=e.min,ie.probesMax.value=e.max,ie.probesResolution.value=e.resolution,ie.probesIntensity.value=e.intensity}l_.upload(k,sr(b),ie,St)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(l_.upload(k,sr(b),ie,St),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(k,`center`,i.center),E.setValue(k,`modelViewMatrix`,i.modelViewMatrix),E.setValue(k,`normalMatrix`,i.normalMatrix),E.setValue(k,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];_n.update(n,w),_n.bind(n,w)}}return w}(e,t,n,r,i);A.setMaterial(r,o);let c=n.index,u=1;if(r.wireframe===!0){if((c=Tt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,h=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),h=Math.min(h,(a.start+a.count)*u)),c===null?f!=null&&(p=Math.max(p,0),h=Math.min(h,f.count)):(p=Math.max(p,0),h=Math.min(h,c.count));let g=h-p;if(g<0||g===1/0)return;gn.setup(i,r,s,n,c);let _,v=pn;if(c!==null&&(_=wt.get(c),(v=mn).setIndex(_)),i.isMesh)r.wireframe===!0?(A.setLineWidth(r.wireframeLinewidth*gt()),v.setMode(k.LINES)):v.setMode(k.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),A.setLineWidth(e*gt()),i.isLineSegments?v.setMode(k.LINES):i.isLineLoop?v.setMode(k.LINE_LOOP):v.setMode(k.LINE_STRIP)}else i.isPoints?v.setMode(k.POINTS):i.isSprite&&v.setMode(k.TRIANGLES);if(i.isBatchedMesh){if(vt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?wt.get(c).bytesPerElement:1,o=xt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(k,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,g,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,g,t)}else v.render(p,g)},this.compile=function(e,t,n=null){n===null&&(n=e),fe!==null&&fe.renderStart(e,t,n),D=an.get(n),D.init(t),ae.push(D),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(D.pushLight(e),e.castShadow&&D.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(D.pushLight(e),e.castShadow&&D.pushShadow(e))}),D.setupLights(),fe!==null&&fe.updateLights(D.state.lightsArray),ut=this.localClippingEnabled,(lt=on.init(this.clippingPlanes,ut))===!0&&on.setGlobalState(this.clippingPlanes,t),fe!==null&&ln.render(D.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Cn(o,n,t,e),r.add(o)}else Cn(i,n,t,e),r.add(i)}}),D=ae.pop(),fe!==null&&fe.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=xt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}vt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let P=null;function wn(){En.stop()}function Tn(){En.start()}let En=new _p;function I(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)D.pushLight(e),e.castShadow&&D.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ct:st;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&pt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(dt);let i=en.update(e),a=e.material;a.visible&&E.push(e,i,a,n,pt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ct:st;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=en.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),pt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),pt.copy(e.boundingSphere.center)),pt.applyMatrix4(e.matrixWorld).applyMatrix4(dt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&E.push(e,i,c,n,pt.z,s,t)}}else a.visible&&E.push(e,i,a,n,pt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)I(i[e],t,n,r)}function er(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;D.setupLightsView(n),lt===!0&&on.setGlobalState(O.clippingPlanes,n),r&&A.viewport(xe.copy(r)),i.length>0&&nr(i,t,n),a.length>0&&nr(a,t,n),o.length>0&&nr(o,t,n),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function tr(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[r.id]===void 0){let e=vt.has(`EXT_color_buffer_half_float`)||vt.has(`EXT_color_buffer_float`);D.state.transmissionRenderTarget[r.id]=new gr(1,1,{generateMipmaps:!0,type:e?ee:_,minFilter:g,samples:Math.max(4,yt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rr.workingColorSpace})}let a=D.state.transmissionRenderTarget[r.id],o=r.viewport||xe;a.setSize(o.z*O.transmissionResolutionScale,o.w*O.transmissionResolutionScale);let s=O.getRenderTarget(),c=O.getActiveCubeFace(),l=O.getActiveMipmapLevel();O.setRenderTarget(a),O.getClearColor(we),(Te=O.getClearAlpha())<1&&O.setClearColor(0xffffff,.5),O.clear(),ht&&dn.render(n);let u=O.toneMapping;O.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),D.setupLightsView(r),lt===!0&&on.setGlobalState(O.clippingPlanes,r),nr(e,n,r),St.updateMultisampleRenderTarget(a),St.updateRenderTargetMipmap(a),vt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ir(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(St.updateMultisampleRenderTarget(a),St.updateRenderTargetMipmap(a))}O.setRenderTarget(s,c,l),O.setClearColor(we,Te),d!==void 0&&(r.viewport=d),O.toneMapping=u}function nr(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ir(o,t,n,s,l,c)}}function ir(e,t,n,r,i,a){fe!==null&&i.isNodeMaterial&&fe.setObject(e,i),e.onBeforeRender(O,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(O,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=2):O.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(O,t,n,r,i,a)}function ar(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function or(e,t,n){t.isScene!==!0&&(t=mt);let r=xt.get(e),i=D.state.lights,a=D.state.shadowsArray,o=i.state.version,s=tn.getParameters(e,i.state,a,t,n,D.state.lightProbeGridArray),c=tn.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ct.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Sn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return cr(e,s),d}else s.uniforms=tn.getUniforms(e),fe!==null&&e.isNodeMaterial&&fe.build(e,n,s),e.onBeforeCompile(s,O),d=tn.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=on.uniform),cr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ar(D.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function sr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=l_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function cr(e,t){let n=xt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function lr(e){let t=xt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=yt.textureFormatReadable(e.format),t.__typeReadable=yt.textureTypeReadable(e.type)),t}En.setAnimationLoop(function(e){P&&P(e)}),typeof self<`u`&&En.setContext(self),this.setAnimationLoop=function(e){P=e,N.setAnimationLoop(e),e===null?En.stop():En.start()},N.addEventListener(`sessionstart`,wn),N.addEventListener(`sessionend`,Tn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){M(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(de===!0)return;fe!==null&&fe.renderStart(e,t);let n=N.enabled===!0&&N.isPresenting===!0,r=oe!==null&&(ve===null||n)&&oe.begin(O,ve);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),N.enabled===!0&&N.isPresenting===!0&&(oe===null||oe.isCompositing()===!1)&&(N.cameraAutoUpdate===!0&&N.updateCamera(t),t=N.getCamera()),e.isScene===!0&&e.onBeforeRender(O,e,t,ve),D=an.get(e,ae.length),D.init(t),D.state.textureUnits=St.getTextureUnits(),ae.push(D),dt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ct.setFromArrayCamera(t):st.setFromProjectionMatrix(dt,sn,t.reversedDepth),ut=this.localClippingEnabled,lt=on.init(this.clippingPlanes,ut),E=rn.get(e,ie.length),E.init(),ie.push(E),this.info.render.frame++,N.enabled===!0&&N.isPresenting===!0){let e=O.xr.getDepthSensingMesh();e!==null&&I(e,t,-1/0,O.sortObjects)}I(e,t,0,O.sortObjects),E.finish(),fe!==null&&fe.updateLights(D.state.lightsArray),O.sortObjects===!0&&E.sort(nt,rt),(ht=N.enabled===!1||N.isPresenting===!1||N.hasDepthSensing()===!1)&&dn.addToRenderList(E,e),this.info.autoReset===!0&&this.info.reset(),lt===!0&&on.beginShadows();let i=D.state.shadowsArray;if(ln.render(i,e,t),lt===!0&&on.endShadows(),(r&&oe.hasRenderPass())===!1){let n=E.opaque,r=E.transmissive;if(D.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)tr(n,r,e,i[t]);ht&&dn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];er(E,e,n,n.viewport)}}else r.length>0&&tr(n,r,e,t),ht&&dn.render(e),er(E,e,t)}ve!==null&&_e===0&&(St.updateMultisampleRenderTarget(ve),St.updateRenderTargetMipmap(ve)),r&&oe.end(O),e.isScene===!0&&e.onAfterRender(O,e,t),gn.resetDefaultState(),ye=-1,be=null,ae.pop(),ae.length>0?(D=ae[ae.length-1],St.setTextureUnits(D.state.textureUnits),lt===!0&&on.setGlobalState(O.clippingPlanes,D.state.camera)):D=null,ie.pop(),E=ie.length>0?ie[ie.length-1]:null,fe!==null&&fe.renderEnd()},this.getActiveCubeFace=function(){return ge},this.getActiveMipmapLevel=function(){return _e},this.getRenderTarget=function(){return ve},this.setRenderTargetTextures=function(e,t,n){let r=xt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),xt.get(e.texture).__webglTexture=t,xt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=xt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ve=e,ge=t,_e=n;let r=null,i=!1,a=!1;if(e){let o=xt.get(e);if(o.__useDefaultFramebuffer!==void 0){A.bindFramebuffer(k.FRAMEBUFFER,o.__webglFramebuffer),xe.copy(e.viewport),Se.copy(e.scissor),Ce=e.scissorTest,A.viewport(xe),A.scissor(Se),A.setScissorTest(Ce),ye=-1;return}if(o.__webglFramebuffer===void 0)St.setupRenderTarget(e);else if(o.__hasExternalTextures)St.rebindTextures(e,xt.get(e.texture).__webglTexture,xt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&xt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);St.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=xt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&St.useMultisampledRTT(e)===!1?xt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,xe.copy(e.viewport),Se.copy(e.scissor),Ce=e.scissorTest}else xe.copy(it).multiplyScalar(tt).round(),Se.copy(at).multiplyScalar(tt).round(),Ce=ot;if(n!==0&&(r=pe),A.bindFramebuffer(k.FRAMEBUFFER,r)&&A.drawBuffers(e,r),A.viewport(xe),A.scissor(Se),A.setScissorTest(Ce),i){let r=xt.get(e.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=xt.get(e.textures[r]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=xt.get(e.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,t.__webglTexture,n)}ye=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){M(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=xt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=A.getBoundFramebuffer(k.READ_FRAMEBUFFER);A.bindFramebuffer(k.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+s);let u=lr(o);if(u.__formatReadable===!1){M(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){M(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&k.readPixels(t,n,r,i,hn.convert(c),hn.convert(l),a)}finally{A.bindFramebuffer(k.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=xt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=A.getBoundFramebuffer(k.READ_FRAMEBUFFER);A.bindFramebuffer(k.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+s);let f=lr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,p),k.bufferData(k.PIXEL_PACK_BUFFER,a.byteLength,k.STREAM_READ),k.readPixels(t,n,r,i,hn.convert(u),hn.convert(d),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),A.bindFramebuffer(k.READ_FRAMEBUFFER,o);let m=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(k,m,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,p),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,a),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(p),k.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;St.setTexture2D(e,0),A.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,n,0,0,o,s,i,a),A.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=hn.convert(t.format),_=hn.convert(t.type),v;t.isData3DTexture?(St.setTexture3D(t,0),v=k.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(St.setTexture2DArray(t,0),v=k.TEXTURE_2D_ARRAY):(St.setTexture2D(t,0),v=k.TEXTURE_2D),A.activeTexture(k.TEXTURE0),A.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,t.flipY),A.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),A.pixelStorei(k.UNPACK_ALIGNMENT,t.unpackAlignment);let y=A.getParameter(k.UNPACK_ROW_LENGTH),b=A.getParameter(k.UNPACK_IMAGE_HEIGHT),x=A.getParameter(k.UNPACK_SKIP_PIXELS),S=A.getParameter(k.UNPACK_SKIP_ROWS),C=A.getParameter(k.UNPACK_SKIP_IMAGES);A.pixelStorei(k.UNPACK_ROW_LENGTH,h.width),A.pixelStorei(k.UNPACK_IMAGE_HEIGHT,h.height),A.pixelStorei(k.UNPACK_SKIP_PIXELS,l),A.pixelStorei(k.UNPACK_SKIP_ROWS,u),A.pixelStorei(k.UNPACK_SKIP_IMAGES,d);let ee=e.isDataArrayTexture||e.isData3DTexture,w=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=xt.get(e),r=xt.get(t),h=xt.get(n.__renderTarget),g=xt.get(r.__renderTarget);A.bindFramebuffer(k.READ_FRAMEBUFFER,h.__webglFramebuffer),A.bindFramebuffer(k.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)ee&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,xt.get(e).__webglTexture,i,d+n),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,xt.get(t).__webglTexture,a,m+n)),k.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,k.DEPTH_BUFFER_BIT,k.NEAREST);A.bindFramebuffer(k.READ_FRAMEBUFFER,null),A.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||xt.has(e)){let n=xt.get(e),r=xt.get(t);A.bindFramebuffer(k.READ_FRAMEBUFFER,me),A.bindFramebuffer(k.DRAW_FRAMEBUFFER,he);for(let e=0;e<c;e++)ee?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,n.__webglTexture,i),w?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,r.__webglTexture,a),i===0?w?k.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):k.copyTexSubImage2D(v,a,f,p,l,u,o,s):k.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,k.COLOR_BUFFER_BIT,k.NEAREST);A.bindFramebuffer(k.READ_FRAMEBUFFER,null),A.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else w?e.isDataTexture||e.isData3DTexture?k.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?k.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):k.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):k.texSubImage2D(k.TEXTURE_2D,a,f,p,o,s,g,_,h);A.pixelStorei(k.UNPACK_ROW_LENGTH,y),A.pixelStorei(k.UNPACK_IMAGE_HEIGHT,b),A.pixelStorei(k.UNPACK_SKIP_PIXELS,x),A.pixelStorei(k.UNPACK_SKIP_ROWS,S),A.pixelStorei(k.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&k.generateMipmap(v),A.unbindTexture()},this.initRenderTarget=function(e){xt.get(e).__webglFramebuffer===void 0&&St.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?St.setTextureCube(e,0):e.isData3DTexture?St.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?St.setTexture2DArray(e,0):St.setTexture2D(e,0),A.unbindTexture()},this.resetState=function(){ge=0,_e=0,ve=null,A.reset(),gn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rr._getDrawingBufferColorSpace(e),t.unpackColorSpace=rr._getUnpackColorSpace()}},m0=localStorage.getItem(`stp.lang`)||(navigator.language?.startsWith(`de`)?`de`:`en`),h0=e=>{m0=e,localStorage.setItem(`stp.lang`,e)},z=(e,t)=>m0===`de`?e:t,g0=e=>m0===`de`?e[0]:e[1],_0=Math.PI*2,B=(e,t=0,n=1)=>e<t?t:e>n?n:e,V=(e,t,n)=>e+(t-e)*n,v0=(e,t,n)=>{let r=B((n-e)/(t-e));return r*r*(3-2*r)},y0=(e,t,n,r)=>V(e,t,1-Math.exp(-n*r)),b0=(e,t)=>{let n=(t-e)%_0;return n>Math.PI&&(n-=_0),n<-Math.PI&&(n+=_0),n};function x0(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var S0=(e,t=Math.random)=>e[t()*e.length|0],C0=new Uint8Array(512);{let e=x0(1337),t=[...Array(256).keys()];for(let n=255;n>0;n--){let r=e()*(n+1)|0;[t[n],t[r]]=[t[r],t[n]]}for(let e=0;e<512;e++)C0[e]=t[e&255]}var w0=(e,t,n,r)=>{e&=15;let i=e<8?t:n,a=e<4?n:e===12||e===14?t:r;return(e&1?-i:i)+(e&2?-a:a)};function T0(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=r&255,s=i&255,c=a&255;e-=r,t-=i,n-=a;let l=e*e*e*(e*(e*6-15)+10),u=t*t*t*(t*(t*6-15)+10),d=n*n*n*(n*(n*6-15)+10),f=C0[o]+s,p=C0[f]+c,m=C0[f+1]+c,h=C0[o+1]+s,g=C0[h]+c,_=C0[h+1]+c,v=(e,t,n)=>e+(t-e)*n;return v(v(v(w0(C0[p],e,t,n),w0(C0[g],e-1,t,n),l),v(w0(C0[m],e,t-1,n),w0(C0[_],e-1,t-1,n),l),u),v(v(w0(C0[p+1],e,t,n-1),w0(C0[g+1],e-1,t,n-1),l),v(w0(C0[m+1],e,t-1,n-1),w0(C0[_+1],e-1,t-1,n-1),l),u),d)}var E0=[``,`k`,`M`,`B`,`T`,`Qa`,`Qi`];function ev(e){if(e<1e3)return String(Math.floor(e));let t=0;for(;e>=1e3&&t<E0.length-1;)e/=1e3,t++;let n=e>=100?e.toFixed(0):e>=10?e.toFixed(1):e.toFixed(2);return(m0===`de`?n.replace(`.`,`,`):n)+E0[t]}var tv=e=>e<100?m0===`de`?e.toFixed(1).replace(`.`,`,`):e.toFixed(1):ev(e),nv=e=>Math.round(e).toLocaleString(m0===`de`?`de-DE`:`en-US`),rv=e=>{e=Math.floor(e);let t=e/3600|0,n=e%3600/60|0;return t?`${t} h ${n} min`:`${n}:${String(e%60).padStart(2,`0`)}`},iv=matchMedia(`(pointer: coarse)`).matches&&!matchMedia(`(pointer: fine)`).matches,av=[0,200,1e3,3e3,6500,11e3],ov=[[`Sonnenzone`,`Sunlight Zone`],[`Dämmerzone`,`Twilight Zone`],[`Mitternachtszone`,`Midnight Zone`],[`Abgrund`,`The Abyss`],[`Marianengraben`,`Mariana Trench`]];function sv(e){let t=Math.max(0,-e/45),n=Math.min(4,Math.floor(t));return av[n]+(av[n+1]-av[n])*Math.min(1.02,t-n)}var cv=e=>e===0?0:-45*e-(e===5?9:1),lv=e=>Math.max(0,Math.min(4,Math.floor(-e/45))),uv=(e,t,n,r,i,a,o,s,c)=>({id:e,name:[t,n],cat:`ore`,val:i,w:1,color:s,zone:r,hp:a,n:o,rare:c}),dv=[uv(`kupfer`,`Kupfer`,`Copper`,0,5,42,4,0xff8a4a,0),uv(`silber`,`Silber`,`Silver`,0,15,110,4,0xdff3ff,1),uv(`kobalt`,`Kobalt`,`Cobalt`,1,34,300,4,4160511,0),uv(`amethyst`,`Amethyst`,`Amethyst`,1,95,800,4,0xc06bff,1),uv(`gold`,`Gold`,`Gold`,2,220,2100,5,0xffc531,0),uv(`opal`,`Leuchtopal`,`Glow Opal`,2,610,5600,4,5111760,1),uv(`stinkstein`,`Stinkstein`,`Stinkstone`,3,1450,14500,5,0xe4ff3d,0),uv(`magma`,`Magmatit`,`Magmatite`,3,4e3,38e3,4,0xff5a1f,1),uv(`finsterit`,`Finsterit`,`Gloomite`,4,9500,98e3,5,9067519,0),uv(`stern`,`Sternensplitter`,`Star Shard`,4,26e3,26e4,4,0xfff2b0,1)],fv=(e,t,n,r,i,a)=>({id:e,name:[t,n],cat:`plant`,val:i,w:1,color:a,zone:r}),pv=[fv(`rose`,`Meerrose`,`Sea Rose`,0,9,0xff5f8f),fv(`blubber`,`Blubberbeere`,`Blubberberry`,1,60,8050687),fv(`pilz`,`Glimmpilz`,`Glowshroom`,2,390,6160304),fv(`schlot`,`Schlotkraut`,`Ventweed`,3,2500,0xffa12e),fv(`lilie`,`Seelenlilie`,`Soul Lily`,4,16500,0xff6bf0)],mv=(e,t,n,r,i,a,o,s,c,l,u,d,f=0)=>({id:e,name:[t,n],zone:r,ai:i,hp:a,dmg:o,speed:s,size:c,val:l,w:u,color:d,mon:o>0&&i!==`puff`,aggro:f}),hv=[mv(`kasper`,`Kasperfisch`,`Clownish Fish`,0,`fish`,24,0,4,.8,14,1,0xff7a2a),mv(`doktor`,`Doktorfisch`,`Doctorfish`,0,`fish`,40,0,5,1,24,2,3112447),mv(`kugel`,`Kugelfisch`,`Pufferfish`,0,`puff`,60,12,2.4,1.1,40,2,0xffd84a),mv(`hai`,`Riffhai`,`Reef Shark`,0,`shark`,190,16,7.2,3.4,170,4,8230054,15),mv(`rochen`,`Glitzerrochen`,`Glitter Ray`,1,`fish`,260,0,5,2,150,2,9403391),mv(`barrakuda`,`Barrakuda`,`Barracuda`,1,`shark`,720,22,10,2.6,520,3,0xa9c9d6,18),mv(`qualle`,`Zornqualle`,`Rage Jelly`,1,`jelly`,900,26,2.6,2.6,640,4,0xff62c4,14),mv(`laterne`,`Laternenfisch`,`Lanternfish`,2,`fish`,1700,0,6,1.1,980,2,6809855),mv(`angler`,`Anglerfisch`,`Anglerfish`,2,`lurk`,6400,36,11,3.4,4300,4,7031354,13),mv(`viper`,`Viperfisch`,`Viperfish`,2,`eel`,4600,28,9.5,3,3300,3,3956623,17),mv(`gespenst`,`Gespensterfisch`,`Ghostfish`,3,`fish`,12e3,0,6.5,1.5,6400,2,0xc9ffe9),mv(`schlund`,`Schlundaal`,`Gulper Eel`,3,`eel`,4e4,44,9,5,25e3,5,4400975,18),mv(`glutkrebs`,`Glutkrebs`,`Ember Crab`,3,`lurk`,34e3,38,8,2.4,21e3,4,0xff6a2c,11),mv(`urfisch`,`Urzeitfisch`,`Relic Fish`,4,`fish`,8e4,0,6.5,2,42e3,3,8022998),mv(`leviathan`,`Leviathan`,`Leviathan`,4,`eel`,42e4,58,10.5,9,26e4,8,2758472,24),mv(`schatten`,`Schattenhai`,`Shade Shark`,4,`shark`,24e4,50,11,4,15e4,6,3481690,20),mv(`arm`,`Krakenarm`,`Kraken Arm`,4,`arm`,23e4,45,0,13,0,0,0xb03a5e,15)],gv=Object.fromEntries(hv.map(e=>[e.id,e])),_v={};for(let e of[...dv,...pv])_v[e.id]=e;for(let e of hv)e.val&&(_v[e.id]={id:e.id,name:e.name,cat:`fish`,val:e.val,w:e.w,color:e.color,zone:e.zone});var vv=dv,yv=pv,bv=.03,xv=1.4,Sv=e=>`+${Math.round((e-1)*100)} %`,Cv=e=>e>=1e3?(e/1e3).toFixed(e>=1e4?0:1)+`k`:String(Math.round(e)),wv=[70,120,210,350,550,820,1200,1600,2050,2600,3050,3550,3950,4250,4600],Tv=e=>Math.min(4,Math.floor(e/6)),Ev=[[`Rostige Spitzhacke`,`Rusty Pickaxe`],[`Gute Spitzhacke`,`Good Pickaxe`],[`Presslufthammer`,`Jackhammer`],[`Diamantbohrer`,`Diamond Drill`],[`Sonnenlaser`,`Sun Laser`]],ey=[{id:`hacke`,shop:`kralle`,icon:`pick`,name:[`Werkzeug`,`Tool`],desc:[`Mehr Wumms pro Schlag. Alle 6 Stufen gibt es ein neues Gerät.`,`More oomph per hit. A new device every 6 levels.`],max:40,cost:26,grow:1.66,eff:e=>10*1.255**e*1.42**Tv(e),show:e=>Cv(10*1.255**e*1.42**Tv(e))},{id:`tempo`,shop:`kralle`,icon:`fast`,name:[`Kaffee`,`Coffee`],desc:[`Ihr schlagt schneller zu.`,`You swing faster.`],max:10,cost:90,grow:3.3,eff:e=>1+.09*e,show:e=>Sv(1+.09*e)},{id:`bag`,shop:`kralle`,icon:`bag`,name:[`Rucksack`,`Backpack`],desc:[`Mehr Beute pro Tauchgang.`,`More loot per dive.`],max:16,cost:45,grow:2.45,eff:e=>12+5*e+(e>8?(e-8)*3:0),show:e=>String(12+5*e+(e>8?(e-8)*3:0))+` kg`},{id:`krabben`,shop:`kralle`,icon:`crab`,name:[`Krabbenknechte`,`Crab Crew`],desc:[`Krabben fördern Erz von allein, auch wenn ihr weg seid.`,`Crabs haul ore on their own, even while you are away.`],max:25,cost:220,grow:1.8,eff:e=>e,show:e=>String(e)},{id:`dynamit`,shop:`kralle`,icon:`bomb`,zone:1,name:[`Unterwasserdynamit`,`Underwater Dynamite`],desc:[`Taste 3. Sprengt alles im Umkreis. Auch schlechte Laune.`,`Key 3. Blows up everything nearby. Bad moods included.`],max:10,cost:2500,grow:3,eff:e=>e?7+2*e:0,show:e=>e?`x${7+2*e}`:`-`},{id:`winde`,shop:`kralle`,icon:`winch`,name:[`Winde`,`Winch`],desc:[`Der Käpt'n glaubt, sie ist für Erz. Jede Stufe zieht einen Stöpsel mehr.`,`The captain thinks it is for ore. Each level can pull one more plug.`],max:5,cost:0,grow:1,costs:[1500,28e3,56e4,11e6,17e7],eff:e=>e,show:e=>String(e)},{id:`anzug`,shop:`miez`,icon:`suit`,name:[`Taucheranzug`,`Diving Suit`],desc:[`Hält mehr Druck aus. Damit kommt ihr tiefer.`,`Withstands more pressure. Lets you go deeper.`],max:14,cost:55,grow:2.85,eff:e=>wv[e],show:e=>wv[e]+` m`},{id:`luft`,shop:`miez`,icon:`air`,name:[`Sauerstoff`,`Oxygen`],desc:[`Größere Flasche, längere Tauchgänge.`,`Bigger tank, longer dives.`],max:14,cost:35,grow:2.6,eff:e=>50+12*e,show:e=>50+12*e+` s`},{id:`flossen`,shop:`miez`,icon:`fin`,name:[`Flossen`,`Fins`],desc:[`Ihr schwimmt schneller.`,`You swim faster.`],max:10,cost:70,grow:3.3,eff:e=>1+.08*e,show:e=>Sv(1+.08*e)},{id:`lampe`,shop:`miez`,icon:`lamp`,name:[`Stirnlampe`,`Headlamp`],desc:[`Heller und weiter. Unten braucht ihr das.`,`Brighter and further. You will need it down there.`],max:8,cost:110,grow:3.4,eff:e=>1+.3*e,show:e=>Sv(1+.3*e)},{id:`herz`,shop:`miez`,icon:`heart`,name:[`Dickes Fell`,`Thick Skin`],desc:[`Mehr Leben.`,`More health.`],max:12,cost:80,grow:2.8,eff:e=>100+25*e,show:e=>String(100+25*e)},{id:`farm`,shop:`miez`,icon:`farm`,name:[`Algenfarm`,`Algae Farm`],desc:[`Pflanzen wachsen auf der Insel und verkaufen sich selbst.`,`Plants grow on the rig and sell themselves.`],max:25,cost:600,grow:1.82,eff:e=>e,show:e=>String(e)},{id:`harpune`,shop:`pelle`,icon:`harpoon`,name:[`Harpune`,`Harpoon`],desc:[`Mehr Schaden gegen Fische und alles mit Zähnen.`,`More damage against fish and anything with teeth.`],max:40,cost:28,grow:1.64,eff:e=>26*1.345**e,show:e=>Cv(26*1.345**e)},{id:`laden`,shop:`pelle`,icon:`reload`,name:[`Nachladen`,`Reload`],desc:[`Die Harpune schießt schneller.`,`The harpoon fires faster.`],max:8,cost:120,grow:3.7,eff:e=>1.15*.9**e,show:e=>(1.15*.9**e).toFixed(2)+` s`},{id:`netz`,shop:`pelle`,icon:`net`,name:[`Fischernetz`,`Fishing Net`],desc:[`Fängt Fische, während ihr taucht.`,`Catches fish while you dive.`],max:25,cost:1300,grow:1.84,eff:e=>e,show:e=>String(e)},{id:`preis`,shop:`pelle`,icon:`coin`,name:[`Feilschen`,`Haggling`],desc:[`Alle Händler zahlen mehr.`,`All traders pay more.`],max:12,cost:260,grow:3.7,eff:e=>1+.1*e,show:e=>Sv(1+.1*e)},{id:`glueck`,shop:`pelle`,icon:`luck`,name:[`Glücksköder`,`Lucky Bait`],desc:[`Mehr seltene Erze und mehr goldene Fische.`,`More rare ore and more golden fish.`],max:8,cost:320,grow:3.9,eff:e=>1+.3*e,show:e=>Sv(1+.3*e)}],ty=Object.fromEntries(ey.map(e=>[e.id,e])),ny=(e,t,n=0)=>Math.round((e.costs?e.costs[t]??1/0:e.cost*e.grow**t)*(1+n*1.5)),H=(e,t)=>ty[t].eff(e[t]||0);function ry(e,t){let n=Math.min(4,t);return(e.krabben||0)*dv[n*2].val*.034+(e.farm||0)*pv[n].val*.024+(e.netz||0)*hv.find(e=>e.zone===n&&e.ai===`fish`).val*.02}var iy=[2600,21e3,165e3,115e4,75e5],ay=[55,32,13,5.5,3.2],oy=(e,t)=>1+e*ay[Math.max(0,Math.min(4,t))],sy=[45,55,65,75,90],cy=1.35,ly=[0xffb000,0xff4d5e,3525119,8118346,0xff7ad9,0xf4f1e6],uy=2,dy=-134,fy=-242,py=135,my=128,hy=new Float32Array(18225*my),gy=(e,t,n)=>e+py*(n+py*t),_y=(e,t)=>{let n=Math.atan2(t,e);return n<0?n+_0:n};function vy(e){let t=e/_0*5,n=Math.min(4,Math.floor(t)),r=t-n;return V(n===0?-9:-45*n-3.5,-45*(n+1),v0(.06,.3,r)*.36+v0(.36,.56,r)*.34+v0(.6,.8,r)*.3)}var yy=[...[,,,,,].keys()].map(function(e){let t=(e+.895)/5*_0;return new F(Math.cos(t)*66,-45*(e+1),Math.sin(t)*66)});async function by(e){let t=()=>new Promise(e=>setTimeout(e));for(let n=0;n<my;n++){let r=fy+n*uy;for(let e=0;e<py;e++){let t=dy+e*uy;for(let i=0;i<py;i++){let a=dy+i*uy,o=Math.hypot(a,t),s=vy(_y(a,t))+Math.max(0,o-84)*.22,c=Math.exp(-(((o-60)/13)**2)),l=Math.max(r-s,(29-o)*.9),u=Math.max(116+(r+60)*.02-o,r+5),d=r+234,f=Math.min(B(l,-7,50),u,d);if(a>25&&r<-8&&(t<=0?f=Math.min(f,Math.max(-t,r+8,27-o)):r>-222&&(f=Math.max(f,-t-.01))),Math.abs(f)<13){let e=1-c*.78*v0(9,2,Math.abs(r-s));f+=(T0(a*.035,r*.045,t*.035)*7+T0(a*.09+9,r*.1,t*.09)*3.2)*e+T0(a*.21,r*.21,t*.21+5)*1.1*e}hy[gy(i,n,e)]=f}}n%12==0&&(e(n/my*.5),await t())}(function(){let e=x0(77);for(let t=0;t<5;t++){let n=(e,n,r)=>{let i=(t+e)/5*_0;return[Math.cos(i)*n,vy(i)+r,Math.sin(i)*n]};for(let t=0;t<2;t++){let r=.22+t*.36+e()*.1,i=n(r,96,8+t*5),a=n(r+.05,123,9+t*4),o=Sy(i,a);xy(i.map((e,t)=>(e+a[t])/2),[24,14,24],(e,t,n,r,i)=>-Cy(-e,t-5.6-T0(n*.15,r*.15,i*.15)*2,3),o),wy.push(new F(...a))}for(let t=0;t<5;t++){let t=n(.1+e()*.62,e()<.5?36+e()*12:76+e()*22,-4),r=10+e()*17,i=Sy(t,[t[0]+(e()-.5)*9,t[1]+r,t[2]+(e()-.5)*9]),a=2.6+e()*2.8;xy([t[0],t[1]+r/2,t[2]],[14,r/2+8,14],(e,n,i,o,s)=>Cy(e,n-a*(1.25-.6*B((o-t[1])/r))-T0(i*.2,o*.2,s*.2)*1.6,3),i)}{let t=.42+e()*.1,r=n(t,44,-3),i=n(t+.02,78,-3),a=[(r[0]+i[0])/2,Math.max(r[1],i[1])+19,(r[2]+i[2])/2],o=Sy(r,a),s=Sy(a,i);xy([a[0],a[1]-10,a[2]],[28,22,28],(e,t,n,r,i)=>Cy(e,t-3.2-T0(n*.16,r*.16,i*.16)*2,3),(e,t,n)=>Cy(o(e,t,n),s(e,t,n),4))}let r=yy[t];xy([r.x,r.y+6,r.z],[17,12,17],(e,t,n,i,a)=>{let o=v0(16,10,Math.hypot(n-r.x,a-r.z));return V(e,i-r.y,o)},()=>0)}})(),await t()}function xy(e,t,n,r){let i=e.map((e,n)=>e-t[n]),a=e.map((e,n)=>e+t[n]),o=Math.max(0,Math.floor((i[0]-dy)/uy)),s=Math.min(134,Math.ceil((a[0]-dy)/uy)),c=Math.max(0,Math.floor((i[1]-fy)/uy)),l=Math.min(127,Math.ceil((a[1]-fy)/uy)),u=Math.max(0,Math.floor((i[2]-dy)/uy)),d=Math.min(134,Math.ceil((a[2]-dy)/uy));for(let e=c;e<=l;e++)for(let t=u;t<=d;t++)for(let i=o;i<=s;i++){let a=dy+i*uy,o=fy+e*uy,s=dy+t*uy,c=gy(i,e,t);hy[c]=n(hy[c],r(a,o,s),a,o,s)}}var Sy=(e,t)=>(n,r,i)=>{let a=t[0]-e[0],o=t[1]-e[1],s=t[2]-e[2],c=B(((n-e[0])*a+(r-e[1])*o+(i-e[2])*s)/(a*a+o*o+s*s));return Math.hypot(n-e[0]-a*c,r-e[1]-o*c,i-e[2]-s*c)},Cy=(e,t,n)=>{let r=B(.5+.5*(t-e)/n);return V(t,e,r)-n*r*(1-r)},wy=[];function Ty(e,t,n){let r=B((e-dy)/uy,0,133.999),i=(t-fy)/uy,a=B((n-dy)/uy,0,133.999);if(i>=126.999)return 20;let o=Math.max(0,i),s=r|0,c=o|0,l=a|0,u=r-s,d=o-c,f=a-l,p=gy(s,c,l),m=py,h=18225,g=V(V(V(hy[p],hy[p+1],u),V(hy[p+m],hy[p+m+1],u),f),V(V(hy[p+h],hy[p+h+1],u),V(hy[p+h+m],hy[p+h+m+1],u),f),d);return Math.hypot(e,n)>128?Math.min(g,t+5):g}function Ey(e,t,n,r){return r.set(Ty(e+.9,t,n)-Ty(e-.9,t,n),Ty(e,t+.9,n)-Ty(e,t-.9,n),Ty(e,t,n+.9)-Ty(e,t,n-.9)),r.lengthSq()<1e-9?r.set(0,1,0):r.normalize()}function e2(e,t,n){let r=0;for(let i=0;i<90&&r<n;i++){let n=Ty(e.x+t.x*r,e.y+t.y*r,e.z+t.z*r);if(n<.06)return r;r+=Math.max(.12,n*.65)}return Math.min(r,n)}function t2(e,t,n,r=60){let i=0;for(;i<r;){let r=Ty(e,t-i,n);if(r<.05)return t-i;i+=Math.max(.1,r*.6)}return NaN}async function n2(e,t){let n=new Si,r=new Int32Array(18225*my).fill(-1),i=[],a=[0,1,py,136,18225,18226,18360,18361],o=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let e=0;e<127;e++){for(let t=0;t<134;t++)for(let n=0;n<134;n++){let s=gy(n,e,t),c=0;for(let e=0;e<8;e++)hy[s+a[e]]<0&&(c|=1<<e);if(c===0||c===255)continue;let l=0,u=0,d=0,f=0;for(let[e,t]of o){if((c>>e&1)==(c>>t&1))continue;let n=hy[s+a[e]],r=n/(n-hy[s+a[t]]);l+=V(e&1,t&1,r),d+=V(e>>1&1,t>>1&1,r),u+=V(e>>2,t>>2,r),f++}r[s]=i.length/3,i.push(dy+(n+l/f)*uy,fy+(e+u/f)*uy,dy+(t+d/f)*uy)}e%24==0&&(t(.5+e/my*.25),await new Promise(e=>setTimeout(e)))}let s=new Map;for(let e=1;e<127;e++)for(let t=1;t<134;t++)for(let n=1;n<134;n++){let i=gy(n,e,t),a=hy[i]<0,o=(o,c,l,u)=>{if(hy[i+o]<0===a)return;let d=[r[i-c-l],r[i-l],r[i],r[i-c]];if(d.some(e=>e<0))return;let f=(n/27|0)+8*(t/27|0)+64*(e/27|0),p=s.get(f);p||s.set(f,p=[]),a===u?p.push(d[0],d[1],d[2],d[0],d[2],d[3]):p.push(d[0],d[2],d[1],d[0],d[3],d[2])};o(1,py,18225,!1),o(py,18225,1,!1),o(18225,1,py,!1)}let c=new F,l=0;for(let r of s.values()){let a=new Map,o=[],u=[],d=[],f=new Uint32Array(r.length);r.forEach((e,t)=>{let n=a.get(e);if(n===void 0){n=o.length/3,a.set(e,n);let t=i[e*3],r=i[e*3+1],s=i[e*3+2];o.push(t,r,s),Ey(t,r,s,c),u.push(c.x,c.y,c.z),d.push(B(.25+.75*B(Ty(t+c.x*5,r+c.y*5,s+c.z*5)/4.4)*B(.4+.6*Ty(t+c.x*11,r+c.y*11,s+c.z*11)/9)))}f[t]=n});let p=new ts;p.setAttribute(`position`,new mo(o,3)),p.setAttribute(`normal`,new mo(u,3)),p.setAttribute(`aAO`,new mo(d,1)),p.setIndex(new uo(f,1)),p.computeBoundingSphere();let m=new wc(p,e);m.receiveShadow=!0,m.matrixAutoUpdate=!1,n.add(m),++l%12==0&&(t(.75+.2*l/s.size),await new Promise(e=>setTimeout(e)))}let u=new td(126,1400,64,6);u.rotateX(-Math.PI/2),u.setAttribute(`aAO`,new mo(new Float32Array(u.attributes.position.count).fill(1),1));let d=new wc(u,e);return d.position.y=-5,n.add(d),n}function r2(e,t,n,r={}){let i=x0(n*7919+e*101),a=[],{rmin:o=33,rmax:s=106,v0:c=.03,v1:l=.97,slope:u=.72,gap:d=0}=r;for(let n=0;n<t*30&&a.length<t;n++){let t=V(c,l,i()),n=(e+t)/5*_0,r=Math.sqrt(V(o*o,s*s,i())),f=Math.cos(n)*r,p=Math.sin(n)*r,m=vy(n)+7+i()*12;if(Ty(f,m,p)<1)continue;let h=t2(f,m,p,40);if(!(h<0))continue;let g=Ey(f,h,p,new F);if(g.y<u)continue;let _=yy[e];if(Math.hypot(f-_.x,p-_.z)<11)continue;let v=new F(f,h,p);d&&a.some(e=>e.p.distanceToSquared(v)<d*d)||a.push({p:v,n:g,zone:e,v:t})}return a}var i2=()=>new F,a2={uTime:{value:0},uLevel:{value:0},uWater:{value:new L},uAbs:{value:i2()},uDen:{value:.02},uAmb:{value:new L},uAir:{value:new L(0xbfe3ee)},uPit:{value:1},uSun:{value:new F(.35,.8,.3).normalize()},uLP:{value:[...[,,,,]].map(i2)},uLD:{value:[...[,,,,]].map(i2)},uLC:{value:[...[,,,,]].map(i2)},uLR:{value:new Float32Array(4)},uPP:{value:[...Array(10)].map(()=>new mr(0,0,0,1))},uPC:{value:[...Array(10)].map(i2)},uNoise:{value:null}},o2=`
uniform float uTime, uLevel, uDen, uPit; uniform vec3 uWater, uAbs, uAir, uSun; uniform sampler2D uNoise;
vec3 waterCol(vec3 d){ return uWater * mix(.30, 1.75, smoothstep(-1., 1., d.y)); }
vec3 medium(vec3 c, vec3 wp){
  vec3 ray = wp - cameraPosition; float dist = length(ray); vec3 d = ray / max(dist, .001);
  float a = uLevel - cameraPosition.y, b = uLevel - wp.y, w;
  if (a > 0. && b > 0.) w = 1.; else if (a <= 0. && b <= 0.) w = 0.; else w = max(a, b) / (abs(a) + abs(b));
  float wd = dist * w, ad = dist - wd;
  c = c * exp(-wd * uAbs); c = mix(c, waterCol(d), 1. - exp(-pow(wd * uDen, 1.25)));
  return mix(c, uAir, 1. - exp(-ad * .0016));
}
float caustic(vec3 p){ vec2 q = p.xz * .045 + p.y * .02; float t = uTime * .035;
  float a = texture2D(uNoise, q + vec2(t, t * .7)).g, b = texture2D(uNoise, q * 1.27 - vec2(t * .8, t)).g; return pow(clamp(1. - abs(a - b) * 2.6, 0., 1.), 7.); }
`,s2=`
uniform vec3 uAmb, uLP[4], uLD[4], uLC[4], uPC[10]; uniform float uLR[4]; uniform vec4 uPP[10];
vec3 lamps(vec3 p, vec3 n, float gloss){ vec3 s = vec3(0.); vec3 v = normalize(cameraPosition - p);
  for (int i = 0; i < 4; i++) { if (uLR[i] <= 0.) continue; vec3 l = uLP[i] - p; float d = length(l); l /= d; float c = dot(-l, uLD[i]);
    float k = smoothstep(.80, .965, c) * .9 + smoothstep(.955, .995, c) * .6 + smoothstep(.2, .9, c) * .07; k *= smoothstep(-1., 7., d) / (1. + pow(d / uLR[i], 2.) * 1.6) * exp(-d / (uLR[i] * 3.));
    float nd = max(0., dot(n, l) * .8 + .2); s += uLC[i] * k * (nd + gloss * pow(max(0., dot(n, normalize(l + v))), 40.) * 3.); }
  for (int i = 0; i < 10; i++) { vec3 l = uPP[i].xyz - p; float d = length(l), r = uPP[i].w; float k = clamp(1. - d / r, 0., 1.); s += uPC[i] * k * k * max(0., dot(n, l / max(d, .01)) * .65 + .35); }
  return s; }
`;function c2(e,t={}){return e.customProgramCacheKey=()=>JSON.stringify(t),e.onBeforeCompile=e=>{Object.assign(e.uniforms,a2);let n=t.swim||t.pulse||t.arm;e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWP; varying vec4 vAn; uniform float uTime, uLevel;
${n?`attribute vec4 aAnim;`:``} ${t.glowAttr?`attribute float aGlow; varying float vGlow;`:``} ${t.terrain?`attribute float aAO; varying float vAO;`:``}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vAn = vec4(0.); ${n?`vAn = aAnim;`:``} ${t.glowAttr?`vGlow = aGlow;`:``} ${t.terrain?`vAO = aAO;`:``}
${t.swim?`float tz = clamp(.35 - position.z, 0., 1.6); transformed.x += sin(aAnim.x + position.z * 3.4) * aAnim.y * tz * tz * .42;`:``}
${t.pulse?`float pz = clamp(.35 - position.y, 0., 3.); float pu = sin(aAnim.x); transformed.xz *= 1. + pu * .16 * (1. - smoothstep(0., .7, pz)); transformed.y += pu * .06; transformed.x += sin(aAnim.x * .6 + position.y * 2.4) * pz * pz * .10; transformed.z += cos(aAnim.x * .5 + position.y * 2. + position.x * 3.) * pz * pz * .10;`:``}
${t.arm?`float ay = clamp(position.y, 0., 1.); float bend = aAnim.y * ay * ay * 1.15; float wob = sin(aAnim.x + ay * 5.) * .09 * ay; float cy = position.y; transformed.y = cy * (1. - .55 * abs(aAnim.y) * ay); transformed.z += bend * .85 + wob; transformed.x += cos(aAnim.x * .8 + ay * 4.) * .08 * ay;`:``}
${t.sway?`{ vec4 sw = vec4(transformed, 1.);
#ifdef USE_INSTANCING
 sw = instanceMatrix * sw;
#endif
 sw = modelMatrix * sw; float under = smoothstep(-.4, 1.2, uLevel - sw.y); float h = max(0., position.y);
 float ph = uTime * 1.1 + sw.x * .22 + sw.z * .17; transformed.x += (sin(ph + h * .5) + .5 * sin(ph * 1.7 + 1.)) * h * ${t.sway.toFixed(3)} * under; transformed.z += cos(ph * .8 + h * .4) * h * ${(t.sway*.8).toFixed(3)} * under;
 transformed.y = mix(min(transformed.y * .16, .5 + transformed.y * .08), transformed.y, under); transformed.xz *= mix(1.5, 1., under); }`:``}`).replace(`#include <project_vertex>`,`#include <project_vertex>
vec4 wp4 = vec4(transformed, 1.);
#ifdef USE_INSTANCING
wp4 = instanceMatrix * wp4;
#endif
vWP = (modelMatrix * wp4).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vWP; varying vec4 vAn; ${t.glowAttr?`varying float vGlow;`:``} ${t.terrain?`varying float vAO;`:``}
${o2}${s2}
${t.terrain?l2:``}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
vec3 wn = inverseTransformDirection(normal, viewMatrix); if (!(dot(wn, wn) > .01)) { wn = vec3(0., 1., 0.); normal = (viewMatrix * vec4(wn, 0.)).xyz; } float tao = 1.;
${t.terrain?`vec3 tcol, tglow; terrainMat(vWP, wn, tcol, tglow); diffuseColor.rgb = tcol; tao = vAO; normal = normalize((viewMatrix * vec4(wn, 0.)).xyz);`:``}`).replace(`#include <opaque_fragment>`,`
float dep = uLevel - vWP.y; float day = uPit * (dep > 0. ? exp(-dep / 24.) : 1.);
outgoingLight *= day * tao;
vec3 alb = diffuseColor.rgb;
if (dep > 0.) { outgoingLight += alb * caustic(vWP) * max(0., wn.y * .8 + .2) * 2.2 * uPit * exp(-dep / 17.) * tao; }
outgoingLight += alb * mix(vec3(.13, .125, .12) * uPit, uAmb, smoothstep(-.5, .8, dep)) * (.55 + .45 * wn.y) * tao + alb * lamps(vWP, wn, ${(t.gloss??.3).toFixed(2)});
${t.glowAttr?`outgoingLight += alb * vGlow;`:``} ${t.terrain?`outgoingLight += tglow;`:``}
outgoingLight += alb * vAn.w + vec3(1., .55, .45) * vAn.z;
#include <opaque_fragment>`).replace(`#include <fog_fragment>`,`gl_FragColor.rgb = medium(gl_FragColor.rgb, vWP);`)},e}var l2=`
vec3 pal(float z, vec3 a, vec3 b, vec3 c, vec3 d, vec3 e){ vec3 r = mix(a, b, smoothstep(.86, 1.04, z)); r = mix(r, c, smoothstep(1.86, 2.04, z)); r = mix(r, d, smoothstep(2.86, 3.04, z)); return mix(r, e, smoothstep(3.86, 4.04, z)); }
vec4 tri(vec3 p, vec3 w){ return texture2D(uNoise, p.zy) * w.x + texture2D(uNoise, p.xz) * w.y + texture2D(uNoise, p.xy) * w.z; }
void terrainMat(vec3 p, inout vec3 n, out vec3 col, out vec3 glow){
  vec3 w = pow(abs(n), vec3(4.)); w /= w.x + w.y + w.z; float z = -p.y / ${45 .toFixed(1)} + 0.02;
  vec4 a = tri(p * .021, w), b = tri(p * .085, w), c = tri(p * .31, w);
  float up = smoothstep(.5, .82, n.y + (b.r - .5) * .55);
  vec3 rock = pal(z, vec3(.36,.30,.30), vec3(.20,.21,.36), vec3(.10,.13,.24), vec3(.17,.14,.12), vec3(.13,.07,.17));
  vec3 rock2 = pal(z, vec3(.62,.44,.37), vec3(.34,.29,.54), vec3(.16,.24,.36), vec3(.32,.22,.15), vec3(.27,.12,.31));
  vec3 sand = pal(z, vec3(.93,.78,.52), vec3(.45,.50,.68), vec3(.23,.33,.44), vec3(.31,.33,.22), vec3(.32,.20,.40));
  vec3 moss = pal(z, vec3(.86,.30,.38), vec3(.16,.52,.60), vec3(.10,.44,.46), vec3(.55,.42,.10), vec3(.54,.13,.42));
  float strata = sin(p.y * .75 + a.r * 9. + b.r * 2.) * .5 + .5;
  col = mix(rock, rock2, smoothstep(.25, .8, strata * .55 + b.r * .5)); col *= .62 + c.r * .75; col *= mix(.45, 1., smoothstep(.02, .22, b.b));
  col = mix(col, moss * (.6 + c.g * .8), smoothstep(.56, .70, a.g * .7 + b.g * .45) * .75 * (1. - up));
  vec3 sd = sand * (.80 + .26 * sin((p.x * .8 + p.z * .5 + b.r * 7.) * 1.7) * .4 + c.r * .28); col = mix(col, sd, up);
  float dry = smoothstep(.3, 3.5, p.y - uLevel) * step(1., -uLevel) ; col = mix(col, col * vec3(1.12, 1.02, .86) + .05, dry * .8);
  float wet = smoothstep(2.5, .0, p.y - uLevel) * step(uLevel, p.y); col *= 1. - wet * .4;
  float vein = smoothstep(.055, .0, abs(b.a - .5)) * smoothstep(.52, .62, a.r) * (1. - up * .6);
  vec3 gc = pal(z, vec3(0.), vec3(.02,.10,.22), vec3(.0,.75,.85), vec3(1.7,.50,.05), vec3(1.1,.15,1.35));
  glow = gc * vein * (.65 + .35 * sin(uTime * 1.3 + p.x * .2 + p.y * .3)) * (1. - dry);
  vec3 g = vec3(c.r - .5, 0., c.g - .5); n = normalize(n + (g + g.zxy * .5) * .55 * (1. - up * .5) + vec3(b.r - .5, 0., b.g - .5) * .5);
}`,u2=e=>new L(e),d2=[[0,u2(2275524),.0145,.62],[.75,u2(754861),.0165,.5],[1,u2(1734848),.017,.48],[1.7,u2(2377116),.0195,.42],[2,u2(2049950),.0175,.55],[2.6,u2(1194624),.019,.62],[3,u2(3107434),.019,.55],[3.7,u2(3363135),.0205,.62],[4,u2(6960534),.0185,.58],[4.8,u2(4135526),.02,.66],[5.3,u2(3347022),.021,.66]],f2=new L,p2=`
vec3 skyCol(vec3 d, vec3 sun, float t, sampler2D nz){ float h = max(d.y, 0.); vec3 c = mix(vec3(1.0,.80,.60), vec3(.42,.78,.92), smoothstep(0., .22, h)); c = mix(c, vec3(.10,.38,.72), smoothstep(.15, .9, h));
  float s = max(dot(d, sun), 0.); c += vec3(1.,.75,.42) * (pow(s, 8.) * .28 + pow(s, 900.) * 14.);
  if (d.y > .02) { vec2 q = d.xz / (d.y + .12) * .055; float n = texture2D(nz, q + t * .0012).r * .65 + texture2D(nz, q * 2.7 - t * .002).g * .35; float cl = smoothstep(.55, .74, n) * smoothstep(.02, .2, d.y); c = mix(c, mix(vec3(.98,.86,.80), vec3(1.25,1.18,1.08), smoothstep(.55,.85,n)), cl * .85); }
  return c; }`,m2=class{mesh;shore;data=new Uint8Array(25600);at=NaN;constructor(){this.shore=new Ec(this.data,160,160,O),this.shore.magFilter=this.shore.minFilter=m,new nu(1300,96).rotateX(-Math.PI/2);let e=new ed(280,280,110,110);e.rotateX(-Math.PI/2);let t=new fd({transparent:!0,side:2,uniforms:{...a2,uShore:{value:this.shore}},vertexShader:`varying vec3 vP; uniform float uTime; float wv(vec2 p){ return sin(p.x*.21+uTime*1.1)*.16+sin(p.y*.17-uTime*.9+p.x*.06)*.18+sin((p.x+p.y)*.43+uTime*1.7)*.06; }
        void main(){ vec4 w = modelMatrix * vec4(position, 1.); w.y += wv(w.xz); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`varying vec3 vP; uniform sampler2D uShore; ${o2}${p2}
        void main(){ vec3 v = vP - cameraPosition; float dist = length(v); vec3 d = v / dist; bool under = cameraPosition.y < vP.y;
          vec2 p = vP.xz; vec4 a = texture2D(uNoise, p * .018 + uTime * .010), b = texture2D(uNoise, p * .047 - uTime * vec2(.016, .011)), c = texture2D(uNoise, p * .19 + uTime * .03);
          float fl = 1. / (1. + dist * .012); vec3 n = normalize(vec3((a.r + b.g - 1.) * .34 + (c.r - .5) * .22, 1. / fl, (a.g + b.r - 1.) * .34 + (c.g - .5) * .22));
          vec4 q = vec4(0.); 
          if (under) { float cs = max(dot(n, d), 0.); float sn = smoothstep(.62, .76, cs); vec3 sky = skyCol(normalize(vec3(d.x + n.x * .5, d.y, d.z + n.z * .5)), uSun, uTime, uNoise) * 1.15; vec3 rf = waterCol(vec3(0., .55, 0.)) * (1. + (a.r + c.r - 1.) * .9);
            vec3 col = mix(rf, sky, sn) + caustic(vP) * .35 * uPit; gl_FragColor = vec4(medium(col, vP + vec3(0., -.05, 0.)), 1.); return; }
          float f = .03 + .97 * pow(1. - max(dot(n, -d), 0.), 5.); vec3 r = reflect(d, n); r.y = abs(r.y); vec3 col = mix(skyCol(r, uSun, uTime, uNoise), vec3(.45, .74, .86), .45) * uPit;
          vec3 body = uWater * vec3(.35, .62, .72) * (.75 + .5 * (a.r + b.r - .8)); col = mix(body, col, f); float al = mix(.62, 1., clamp(f * 2. + dist * .004, 0., 1.));
          vec2 suv = (p + 132.) / 264.; float sh = (suv.x > 0. && suv.y > 0. && suv.x < 1. && suv.y < 1.) ? texture2D(uShore, suv).r : 1.;
          float foam = smoothstep(.62, .2, sh + (c.r - .5) * .55 + sin(sh * 26. - uTime * 1.6) * .13); foam += smoothstep(.93, 1.05, a.g * .5 + c.g * .45 + b.r * .16) * .45 * fl;
          col = mix(col, vec3(.95, 1., .98) * uPit, clamp(foam, 0., 1.) * .85); al = max(al, foam);
          gl_FragColor = vec4(mix(col, uAir, 1. - exp(-dist * .0016)), al); }`});this.mesh=new wc(e,t);let n=new wc(new td(139,1400,64,4).rotateX(-Math.PI/2),t);n.name=`far`,this.mesh.add(n),this.mesh.renderOrder=5,n.renderOrder=5,this.mesh.frustumCulled=n.frustumCulled=!1}update(e){if(this.mesh.position.y=e,this.mesh.children[0].visible=e>-4,Math.abs(e-this.at)>.35||this.at!==this.at){this.at=e;for(let t=0,n=0;t<160;t++)for(let r=0;r<160;r++,n++)this.data[n]=B(Ty(-132+r/159*264,e-.3,-132+t/159*264)/5)*255;this.shore.needsUpdate=!0}}};function h2(e=900){let t=new ts,n=new Float32Array(e*3),r=x0(3);for(let t=0;t<e*3;t++)n[t]=r();t.setAttribute(`position`,new uo(n,3));let i=new bl(t,new fd({transparent:!0,depthWrite:!1,blending:2,uniforms:{...a2,uPx:{value:1}},vertexShader:`uniform float uTime, uPx; varying float vA; varying vec3 vP; varying float vS; void main(){ vec3 b = vec3(38., 26., 38.); vec3 q = position * b; q.y -= uTime * (.18 + position.x * .3); q.x += sin(uTime * .3 + position.z * 40.) * .8; vec3 w = mod(q - cameraPosition, b) - b * .5 + cameraPosition; vP = w; vec4 v = viewMatrix * vec4(w, 1.); float d = -v.z; vS = fract(position.x * 91.7); vA = smoothstep(18., 8., length(w - cameraPosition)) * smoothstep(.4, 1.6, d); gl_PointSize = uPx * (1.3 + 2.6 * vS * vS) * 14. / max(d, .5) * .22; gl_Position = projectionMatrix * v; }`,fragmentShader:`varying float vA, vS; varying vec3 vP; ${o2}${s2} void main(){ if (vP.y > uLevel - .2) discard; float r = length(gl_PointCoord - .5); float a = smoothstep(.5, .1, r) * vA; float glow = step(.93, vS) * smoothstep(-60., -110., vP.y); vec3 c = uWater * 1.1 + lamps(vP, normalize(cameraPosition - vP), 0.) * .38 + glow * mix(vec3(.1, 1., .9), vec3(1., .3, 1.), smoothstep(-150., -200., vP.y)) * 1.6; gl_FragColor = vec4(c * a * .75, 1.); }`}));return i.frustumCulled=!1,i.renderOrder=6,i}var g2=class{N=700;mesh;p=new Float32Array(this.N*3);v=new Float32Array(this.N*3);c=new Float32Array(this.N*4);s=new Float32Array(this.N*2);life=new Float32Array(this.N);max=new Float32Array(this.N);kind=new Uint8Array(this.N);i=0;constructor(){let e=new ts;e.setAttribute(`position`,new uo(this.p,3)),e.setAttribute(`aC`,new uo(this.c,4)),e.setAttribute(`aS`,new uo(this.s,2));let t=new fd({transparent:!0,depthWrite:!1,uniforms:{...a2,uPx:{value:1}},vertexShader:`attribute vec4 aC; attribute vec2 aS; varying vec4 vC; varying float vK; varying vec3 vP; uniform float uPx; void main(){ vC = aC; vK = aS.y; vP = position; vec4 v = viewMatrix * vec4(position, 1.); gl_PointSize = min(220., aS.x * uPx * 520. / max(-v.z, .3)); gl_Position = projectionMatrix * v; }`,fragmentShader:`varying vec4 vC; varying float vK; varying vec3 vP; ${o2} void main(){ vec2 q = gl_PointCoord - .5; float r = length(q) * 2.; if (r > 1. || vC.a <= .001) discard; vec3 c = vC.rgb; float a;
        if (vK < .5) { a = (smoothstep(.55, .92, r) * .75 + .10) * smoothstep(1., .93, r) + smoothstep(.26, .1, length(q - vec2(-.17, -.17))) ; c = mix(uWater * 1.6 + .10, vec3(1.), .4); } else if (vK < 1.5) { a = smoothstep(1., .0, r); a *= a; c *= 2.6; } else { a = smoothstep(1., .15, r) * .55; c = mix(c, uWater * 1.2, .35); }
        gl_FragColor = vec4(medium(c, vP), a * vC.a); }`});this.mesh=new bl(e,t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8}add(e,t,n,r,i,a,o,s,c,l=0xffffff){let u=this.i=(this.i+1)%this.N;this.p.set([t,n,r],u*3),this.v.set([i,a,o],u*3),f2.set(l),this.c.set([f2.r,f2.g,f2.b,1],u*4),this.s.set([s,e],u*2),this.life[u]=this.max[u]=c,this.kind[u]=e}burst(e,t,n,r,i,a,o=0xffffff){for(let s=0;s<n;s++){let n=Math.random()*6.28,s=Math.random()*2-1,c=Math.sqrt(1-s*s),l=r*(.3+Math.random()*.7);this.add(e,t.x,t.y,t.z,Math.cos(n)*c*l,s*l,Math.sin(n)*c*l,i*(.5+Math.random()),a*(.5+Math.random()*.5),o)}}update(e,t){for(let n=0;n<this.N;n++){if(this.life[n]<=0)continue;this.life[n]-=e;let r=n*3,i=this.p[r+1]<t,a=Math.exp(-e*(i?2.6:.4));this.v[r]*=a,this.v[r+1]=this.v[r+1]*a+(this.kind[n]===0?i?9:-6:i?.1:-9)*e,this.v[r+2]*=a,this.p[r]+=this.v[r]*e+(this.kind[n]===0?Math.sin(this.life[n]*9+n)*e*.5:0),this.p[r+1]+=this.v[r+1]*e,this.p[r+2]+=this.v[r+2]*e,this.kind[n]===0&&this.p[r+1]>t-.1&&(this.life[n]=0),this.c[n*4+3]=this.life[n]<=0?0:Math.min(1,this.life[n]/this.max[n]*2)}let n=this.mesh.geometry.attributes;n.position.needsUpdate=n.aC.needsUpdate=n.aS.needsUpdate=!0}},_2=`varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0., 1.); }`,v2=class{r;scene=new ra;cam=new wf(74,1,.08,1500);vm=new ra;vmCam=new wf(58,1,.02,20);sun=new ep(0xffe9c8,2.5);hemi=new ff(0xbfe2f5,8022616,.95);vmKey=new ep(0xffffff,2);vmAmb=new ff(0xffffff,3359829,1.2);rt;mips=[];quad=new wc(new ed(2,2));oc=new Tf;down;up;out;scale=1;quality=2;fx={hurt:0,black:0,low:0,flash:0,wob:0,squeeze:0};pxUniforms=[];constructor(e){this.r=new p0({canvas:e,antialias:!1,powerPreference:`high-performance`}),this.r.autoClear=!1,this.r.shadowMap.enabled=!0,this.r.shadowMap.type=1,this.r.info.autoReset=!1,a2.uNoise.value=function(){let e=new Uint8Array(262144),t=x0(5),n=e=>{let n=new Float32Array(e*e);for(let e=0;e<n.length;e++)n[e]=t();return n},r=(e,t,n,r)=>{let i=Math.floor(n),a=Math.floor(r),o=v0(0,1,n-i),s=v0(0,1,r-a),c=(n,r)=>e[n%t+r%t*t];return V(V(c(i,a),c(i+1,a),o),V(c(i,a+1),c(i+1,a+1),o),s)},i=()=>{let e=[8,16,32,64].map(e=>({n:e,a:n(e)}));return(t,n)=>e.reduce((e,i,a)=>e+r(i.a,i.n,t/256*i.n,n/256*i.n)*[.5,.27,.15,.08][a],0)},a=i(),o=i(),s=i(),l=[];for(let e=0;e<100;e++)l.push([(e%10+t())/10,(Math.floor(e/10)+t())/10]);for(let t=0;t<256;t++)for(let n=0;n<256;n++){let r=9,i=9,c=n/256,u=t/256;for(let e of l){let t=Math.abs(c-e[0]),n=Math.abs(u-e[1]);t=Math.min(t,1-t),n=Math.min(n,1-n);let a=Math.hypot(t,n);a<r?(i=r,r=a):a<i&&(i=a)}let d=(t*256+n)*4,f=e=>B((e-.22)/.56)*255;e[d]=f(a(n,t)),e[d+1]=f(o(n,t)),e[d+2]=B((i-r)*10*1.1)*255,e[d+3]=f(s(n,t))}let u=new Ec(e,256,256);return u.wrapS=u.wrapT=c,u.magFilter=m,u.minFilter=g,u.generateMipmaps=!0,u.anisotropy=4,u.needsUpdate=!0,u}(),this.scene.add(this.sun,this.sun.target,this.hemi,this.cam),this.vm.add(this.vmKey,this.vmAmb),this.vmKey.position.set(-.5,.8,1.5),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);let t=this.sun.shadow.camera;t.left=t.bottom=-46,t.right=t.top=46,t.near=10,t.far=190,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.12;let n=(e,t)=>new fd({vertexShader:_2,fragmentShader:`varying vec2 vU;`+e,uniforms:t,depthTest:!1,depthWrite:!1});this.down=n(`uniform sampler2D t; uniform vec2 px; uniform float first; vec3 s(vec2 o){ vec3 c = texture2D(t, vU + o * px).rgb; if (first > .5) { c = clamp(c, vec3(0.), vec3(20.)); float l = max(c.r, max(c.g, c.b)); if (!(l < 21.)) c = vec3(0.); c *= smoothstep(1.15, 3.2, l); } return c; } void main(){ gl_FragColor = vec4(s(vec2(0.)) * .25 + (s(vec2(-1.,-1.)) + s(vec2(1.,-1.)) + s(vec2(-1.,1.)) + s(vec2(1.))) * .125 + (s(vec2(-2.,0.)) + s(vec2(2.,0.)) + s(vec2(0.,-2.)) + s(vec2(0.,2.))) * .0625, 1.); }`,{t:{value:null},px:{value:new P},first:{value:0}}),this.up=n(`uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = texture2D(t, vU).rgb * .25; c += (texture2D(t, vU + px * vec2(-1.,0.)).rgb + texture2D(t, vU + px * vec2(1.,0.)).rgb + texture2D(t, vU + px * vec2(0.,-1.)).rgb + texture2D(t, vU + px * vec2(0.,1.)).rgb) * .125; c += (texture2D(t, vU + px * vec2(-1.,-1.)).rgb + texture2D(t, vU + px).rgb + texture2D(t, vU + px * vec2(1.,-1.)).rgb + texture2D(t, vU + px * vec2(-1.,1.)).rgb) * .0625; gl_FragColor = vec4(c, 1.); }`,{t:{value:null},px:{value:new P}}),this.up.blending=2,this.up.transparent=!0,this.out=n(`uniform sampler2D t, b; uniform float time, hurt, black, low, flash, under, squeeze, asp; 
      vec3 tone(vec3 x){ x *= .92; return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
      void main(){ vec2 u = vU, c = u - .5; float r2 = dot(c, c); if (under > .5) { u += vec2(sin(u.y * 22. + time * 1.6), cos(u.x * 19. + time * 1.3)) * .0011; } u += c * squeeze * (.05 * sin(time * 9.) * r2 - .12 * r2);
        float ca = .0016 + r2 * .006 + hurt * .012 + squeeze * .01; vec3 col = vec3(texture2D(t, u + c * ca).r, texture2D(t, u).g, texture2D(t, u - c * ca).b); col += texture2D(b, u).rgb * .95;
        if (!(col.r + col.g + col.b < 1e4)) col = vec3(0.); col = tone(col); float l = dot(col, vec3(.3, .6, .1)); col = mix(vec3(l), col, 1.16 - low * .8); col = mix(col, col * col * (3. - 2. * col), .28);
        col *= 1. - smoothstep(.12, .62, r2 * (1. + low * 1.6 + squeeze)) * (.62 + low * .38); col = mix(col, vec3(.75, .04, .02), hurt * smoothstep(.05, .5, r2) * .85); col += flash;
        col += (fract(sin(dot(gl_FragCoord.xy + fract(time) * 61., vec2(12.9898, 78.233))) * 43758.5453) - .5) * (.006 + .016 * sqrt(l)); col *= 1. - black; gl_FragColor = vec4(pow(max(col, 0.), vec3(1. / 2.2)), 1.); }`,{t:{value:null},b:{value:null},time:{value:0},hurt:{value:0},black:{value:0},low:{value:0},flash:{value:0},under:{value:0},squeeze:{value:0},asp:{value:1}}),this.resize(),addEventListener(`resize`,()=>this.resize())}setQuality(e){this.quality=e,this.sun.castShadow=e>0,this.sun.shadow.mapSize.setScalar(e>1?2048:1024),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null,this.resize()}resize(){let e=innerWidth,t=innerHeight,n=Math.min(devicePixelRatio,[1,1.25,1.75][this.quality])*this.scale;this.r.setPixelRatio(n),this.r.setSize(e,t,!1);let r=Math.max(2,Math.floor(e*n)),i=Math.max(2,Math.floor(t*n));this.rt?.dispose(),this.mips.forEach(e=>e.dispose()),this.rt=new gr(r,i,{type:ee,samples:this.quality>0?4:0}),this.mips=[];for(let e=1;e<=6;e++)this.mips.push(new gr(Math.max(2,r>>e),Math.max(2,i>>e),{type:ee,depthBuffer:!1}));this.cam.aspect=this.vmCam.aspect=e/t,this.cam.updateProjectionMatrix(),this.vmCam.updateProjectionMatrix();for(let e of this.pxUniforms)e.value=n*t/1080*1.4}render(e,t){let n=this.r;n.info.reset(),n.setRenderTarget(this.rt),n.clear(),n.render(this.scene,this.cam),t&&(n.clearDepth(),n.render(this.vm,this.vmCam)),this.quad.frustumCulled=!1;let r=this.rt.texture,i=this.rt.width,a=this.rt.height;this.quad.material=this.down,this.mips.forEach((e,t)=>{this.down.uniforms.t.value=r,this.down.uniforms.px.value.set(1/i,1/a),this.down.uniforms.first.value=+!t,n.setRenderTarget(e),n.render(this.quad,this.oc),r=e.texture,i=e.width,a=e.height}),this.quad.material=this.up;for(let e=this.mips.length-1;e>0;e--){let t=this.mips[e];this.up.uniforms.t.value=t.texture,this.up.uniforms.px.value.set(1/t.width,1/t.height),n.setRenderTarget(this.mips[e-1]),n.render(this.quad,this.oc)}let o=this.out.uniforms;o.t.value=this.rt.texture,o.b.value=this.mips[0].texture,o.time.value=e,o.hurt.value=this.fx.hurt,o.black.value=this.fx.black,o.low.value=this.fx.low,o.flash.value=this.fx.flash,o.squeeze.value=this.fx.squeeze,o.under.value=+(this.cam.position.y<a2.uLevel.value),this.quad.material=this.out,n.setRenderTarget(null),n.render(this.quad,this.oc)}};function y2(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ts;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=b2(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=b2(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function b2(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?C:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new uo(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var x2=new F;function S2(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;x2.copy(t),x2[r]=0,x2.normalize();let l=.5*o/(o+s),u=1-x2.angleTo(e)/c;return Math.sign(x2[n])===1?u*l:s/(o+s)+l+l*(1-u)}var C2=class e extends eu{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new F,c=new F,l=new F(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new F,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=S2(m,c,`z`,`y`,i,n),f[a+1]=1-S2(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-S2(m,c,`z`,`y`,i,n),f[a+1]=1-S2(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-S2(m,c,`x`,`z`,i,e),f[a+1]=S2(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-S2(m,c,`x`,`z`,i,e),f[a+1]=1-S2(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-S2(m,c,`x`,`y`,i,e),f[a+1]=1-S2(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=S2(m,c,`x`,`y`,i,e),f[a+1]=1-S2(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},w2=new yr,T2=new ni,E2=new wn,e4=new L,t4=new L,U=class{parts=[];add(e,t,n={}){e=e.index?e.toNonIndexed():e.clone();for(let t of Object.keys(e.attributes))t!==`position`&&t!==`normal`&&e.deleteAttribute(t);let r=e.attributes.position.count,i=new Float32Array(r*3),a=new Float32Array(r),o=typeof n.s==`number`?[n.s,n.s,n.s]:n.s??[1,1,1];e4.set(t);for(let t=0;t<r;t++){let r=n.glow??0;if(t4.copy(e4),n.fn){let i=e.attributes.position,a=n.fn(i.getX(t),i.getY(t),i.getZ(t),t4);typeof a==`number`&&(r=a)}i.set([t4.r,t4.g,t4.b],t*3),a[t]=r}return e.setAttribute(`color`,new uo(i,3)),e.setAttribute(`aGlow`,new uo(a,1)),w2.compose(new F(...n.p??[0,0,0]),E2.setFromEuler(T2.set(...n.r??[0,0,0])),new F(o[0],o[1],o[2])),e.applyMatrix4(w2),this.parts.push(e),this}box(e,t,n,r,i={},a=.06){return this.add(new C2(e,t,n,2,Math.min(a,e/2.01,t/2.01,n/2.01)),r,i)}cyl(e,t,n,r,i={},a=16){return this.add(new ru(e,t,n,a),r,i)}ball(e,t,n={},r=18){return this.add(new nd(e,r,Math.ceil(r*.7)),t,n)}cone(e,t,n,r={},i=12){return this.add(new iu(e,t,i),n,r)}torus(e,t,n,r={},i=_0){return this.add(new rd(e,t,8,24,i),n,r)}cap(e,t,n,r={}){return this.add(new tu(e,t,6,14),n,r)}tube(e,t,n,r={},i=20){return this.add(new id(new hu(e.map(e=>new F(...e))),i,t,8),n,r)}rod(e,t,n,r,i={},a=8){let o=new F(...e),s=new F(...t).sub(o),c=new ru(n,n,s.length(),a);return c.applyQuaternion(new wn().setFromUnitVectors(new F(0,1,0),s.normalize())),c.translate((e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2),this.add(c,r,i)}fin(e,t,n={}){let r=[];for(let t=1;t<e.length-1;t++)r.push(...e[0],...e[t],...e[t+1],...e[0],...e[t+1],...e[t]);let i=new ts;return i.setAttribute(`position`,new mo(r,3)),i.computeVertexNormals(),this.add(i,t,n)}build(){let e=y2(this.parts);return e.computeBoundingSphere(),e}},n4=(e={})=>new md({vertexColors:!0,roughness:.62,metalness:.04,...e}),r4=c2(n4(),{glowAttr:!0,gloss:.5}),i4=n4();i4.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aGlow; varying float vGlow;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vGlow = aGlow;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vGlow;`).replace(`#include <opaque_fragment>`,`outgoingLight += diffuseColor.rgb * vGlow;
#include <opaque_fragment>`)};var a4=c2(new md({color:0x9fe8ff,transparent:!0,opacity:.32,roughness:.08,depthWrite:!1}),{gloss:2}),o4=c2(n4({side:2}),{swim:!0,glowAttr:!0,gloss:.8}),s4=c2(n4({side:2,transparent:!0,opacity:.82,roughness:.25}),{pulse:!0,glowAttr:!0,gloss:1}),c4=c2(n4({roughness:.4}),{arm:!0,glowAttr:!0,gloss:1.2}),l4=(e,t=r4,n=!0)=>{let r=new wc(e,t);return r.castShadow=r.receiveShadow=n,r};function u4(e,t,n,r=22,i=16,a=()=>0){let o=[],s=[];for(let e=0;e<=r;e++){let n=e/r,[s,c]=t(n);for(let e=0;e<i;e++){let t=e/i*_0;o.push(Math.sin(t)*s,Math.cos(t)*c+a(n),n-.5)}}for(let e=0;e<r;e++)for(let t=0;t<i;t++){let n=e*i+t,r=e*i+(t+1)%i;s.push(n,r,n+i,r,r+i,n+i)}let c=new ts;c.setAttribute(`position`,new mo(o,3)),c.setIndex(s),c.computeVertexNormals(),e.add(c,0xffffff,{fn:(e,r,i,o)=>{let s=i+.5,[c,l]=t(s);return n(s,(r-a(s))/(l||1),e/(c||1),o)}})}var d4=(e,t,n,r,i,a=0xffffff,o=1118481,s=0)=>{for(let c of[-1,1])e.ball(i,a,{p:[c*t,n,r],glow:s},12),e.ball(i*.56,o,{p:[c*(t+i*.52),n+i*.05,r+i*.36],glow:0},10),e.ball(i*.18,0xffffff,{p:[c*(t+i*.92),n+i*.32,r+i*.55],glow:.6},6)},f4=(e,t,n,r,i,a,o,s=0xfff6dc)=>{for(let c=0;c<t;c++){let l=c/(t-1)*2-1;e.cone(a*.24,a*(.7+.5*(c*7%3)/2),s,{p:[l*n,r+o*a*.4,i-Math.abs(l)**2*n*.9],r:[o>0?0:Math.PI,0,0],glow:.12},5)}},p4=(e,t)=>{e.set(t)},m4=(e,t,n,r)=>{e.set(t).lerp(new L(n),B(r))},h4={kasper(){let e=new U;u4(e,e=>{let t=Math.sin(Math.min(1,e*.96+.06)*Math.PI)**.7;return[t*.13,t*.25]},(e,t,n,r)=>{let i=Math.min(Math.abs(e-.74),Math.abs(e-.45),Math.abs(e-.16));i<.045?p4(r,0xffffff):i<.07?p4(r,2102028):m4(r,0xff6a1a,0xffa53a,e)}),e.fin([[0,0,-.42],[0,.22,-.72],[0,.12,-.66],[0,-.12,-.66],[0,-.22,-.72]],0xff8a2a),e.fin([[0,.2,.2],[0,.4,.02],[0,.34,-.2],[0,.16,-.28]],0xff7a20),e.fin([[0,-.2,0],[0,-.36,-.18],[0,-.14,-.28]],0xff7a20);for(let t of[-1,1])e.fin([[t*.11,-.03,.12],[t*.3,-.12,-.06],[t*.22,.06,-.08]],0xffb050);return d4(e,.105,.07,.3,.062),e.ball(.055,0xff2a2a,{p:[0,0,.52]},10),e.build()},doktor(){let e=new U;u4(e,e=>{let t=Math.sin(Math.min(1,e*.93+.06)*Math.PI)**.6;return[t*.1,t*.3]},(e,t,n,r)=>{m4(r,1858815,4628735,e),Math.abs(t-.25-.5*Math.sin(e*5))<.22&&e<.8&&p4(r,1056860),e<.1&&p4(r,0xffd83a)}),e.fin([[0,0,-.42],[0,.28,-.74],[0,0,-.6],[0,-.28,-.74]],0xffd83a),e.fin([[0,.24,.28],[0,.42,0],[0,.36,-.3],[0,.1,-.4]],2780415),e.fin([[0,-.24,.2],[0,-.4,-.06],[0,-.32,-.3],[0,-.1,-.4]],2780415);for(let t of[-1,1])e.fin([[t*.09,0,.1],[t*.28,-.1,-.08],[t*.2,.09,-.1]],0xffd83a);return d4(e,.08,.09,.32,.055),e.torus(.05,.012,0xe8edf2,{p:[0,-.24,.26]}),e.tube([[-.07,.02,.36],[-.09,-.14,.33],[0,-.2,.27],[.09,-.14,.33],[.07,.02,.36]],.012,3159612),e.build()},kugel(){let e=new U,t=x0(4);e.ball(.42,0xffd84a,{fn:(e,t,n,r)=>{m4(r,0xfff3cf,0xffc42e,v0(-.12,.1,t)),t>0&&Math.sin(e*26)*Math.sin(t*22+1)>.55&&p4(r,0xc97a16)}},24);for(let n=0;n<46;n++){let r=1-(n+.5)/23,i=n*2.4,a=Math.sqrt(1-r*r),o=new F(Math.cos(i)*a,r,Math.sin(i)*a);if(o.z>.72)continue;let s=new ni().setFromQuaternion(new wn().setFromUnitVectors(new F(0,1,0),o));e.cone(.03,.15+t()*.04,0xfff0c0,{p:[o.x*.46,o.y*.46,o.z*.46],r:[s.x,s.y,s.z]},5)}d4(e,.2,.15,.32,.11),e.torus(.07,.032,0xff8a5c,{p:[0,-.05,.42]}),e.fin([[0,0,-.38],[0,.16,-.6],[0,-.16,-.6]],0xffa82e);for(let t of[-1,1])e.fin([[t*.38,0,0],[t*.6,.1,-.12],[t*.58,-.12,-.1]],0xffa82e);return e.build()},hai(){return g4(7309208,0xe9eef0,1118481,0,0)},barrakuda(){let e=new U;return u4(e,e=>{let t=v0(-.05,.3,e)*v0(1.06,.62,e);return[.055*t+.012,.085*t+.016]},(e,t,n,r)=>{m4(r,0xe8f6ff,5933988,v0(-.3,.5,t)),t>.1&&Math.sin(e*50)>.4&&p4(r,3364459)}),e.fin([[0,0,-.46],[0,.17,-.66],[0,.02,-.55],[0,-.17,-.66]],4878982),e.fin([[0,.06,.05],[0,.16,-.05],[0,.06,-.1]],4878982),e.fin([[0,.05,-.25],[0,.14,-.33],[0,.04,-.36]],4878982),e.fin([[0,-.05,-.25],[0,-.14,-.33],[0,-.04,-.36]],4878982),d4(e,.042,.03,.3,.024,0xffe14a),e.box(.05,.018,.2,0xb9d3df,{p:[0,-.052,.41]},.008),f4(e,7,.024,-.036,.49,.035,1),f4(e,7,.02,-.008,.5,.03,-1),e.build()},schatten(){return g4(2890573,5913487,0xff3d6e,1.6,1)},rochen(){let e=new U,t=[],n=(e,t,n)=>{let r=e/14*2-1,i=t/14,a=1-Math.abs(r)**1.7,o=V(.48*a-Math.abs(r)*.06,-.42*a-Math.abs(r)*.1,i),s=r*.85;return[s,n*(.1*Math.exp(-(s*s)*16)*v0(-.5,-.1,o)*v0(.52,.2,o))+n*.012*a+Math.abs(r)**2*.07,o]};for(let e of[1,-1])for(let r=0;r<14;r++)for(let i=0;i<14;i++){let a=n(r,i,e),o=n(r+1,i,e),s=n(r+1,i+1,e),c=n(r,i+1,e);e>0?t.push(...a,...o,...s,...a,...s,...c):t.push(...a,...s,...o,...a,...c,...s)}let r=new ts;return r.setAttribute(`position`,new mo(t,3)),r.computeVertexNormals(),e.add(r,0xffffff,{fn:(e,t,n,r)=>{let i=Math.sin(e*21+1)*Math.sin(n*24)>.62;if(m4(r,5917408,0x9a7bff,Math.abs(e)),i)return p4(r,0x9ffcff),1.3}}),e.tube([[0,.02,-.4],[.02,.03,-.7],[-.02,.02,-1.05]],.014,6969576),d4(e,.1,.1,.28,.05),e.build()},qualle(){let e=new U;e.add(new nd(.44,26,14,0,_0,0,Math.PI*.56),0xff62c4,{fn:(e,t,n,r)=>{let i=Math.atan2(n,e);return m4(r,0xff3fae,0xffb1ec,t*2),.35+(Math.sin(i*8)>.6?.7:0)}}),e.ball(.2,0xffe08a,{p:[0,.1,0],glow:1.5});for(let t=0;t<14;t++){let n=t/14*_0,r=1.2+t%3*.5;e.tube([[Math.cos(n)*.36,-.06,Math.sin(n)*.36],[Math.cos(n)*.33,-r*.4,Math.sin(n)*.33],[Math.cos(n+.4)*.28,-r,Math.sin(n+.4)*.28]],.013,t%2?0xff8ad8:0xffd0f2,{glow:.5})}for(let t=0;t<4;t++){let n=t/4*_0+.3;e.tube([[Math.cos(n)*.1,0,Math.sin(n)*.1],[Math.cos(n)*.2,-.4,Math.sin(n)*.1],[Math.cos(n)*.06,-.8,Math.sin(n)*.18]],.055,0xffc2ee,{glow:.35})}for(let t of[-1,1])e.ball(.075,0xffffff,{p:[t*.15,.12,.38],glow:.4},12),e.ball(.04,2754080,{p:[t*.14,.11,.445]},10),e.box(.15,.035,.04,7999317,{p:[t*.15,.225,.4],r:[0,0,t*.45]},.01);return e.build()},laterne(){let e=new U;return u4(e,e=>{let t=Math.sin(Math.min(1,e*.9+.08)*Math.PI)**.7;return[t*.11,t*.19]},(e,t,n,r)=>{if(m4(r,1063516,3116974,t*.5+.5),Math.abs(t+.55)<.16&&Math.sin(e*44)>.1)return p4(r,8255231),3}),e.fin([[0,0,-.42],[0,.2,-.68],[0,0,-.56],[0,-.2,-.68]],4175568,{glow:.4}),e.fin([[0,.16,.1],[0,.3,-.06],[0,.12,-.2]],4175568,{glow:.3}),d4(e,.09,.05,.3,.075,0xd8ffff,401450,.8),e.build()},angler(){let e=new U;u4(e,e=>{let t=Math.sin(Math.min(1,e**1.35*.8+.05)*Math.PI)**.62;return[t*.27+.01,t*.31+.01]},(e,t,n,r)=>{m4(r,2824730,7030330,Math.sin(e*31+n*9)*Math.sin(t*13)*.5+.4)}),e.add(new nd(.25,18,10,0,_0,0,Math.PI/2),8000294,{p:[0,-.02,.38],r:[Math.PI/2+.5,0,0],s:[1,.3,.9],glow:.15}),e.box(.42,.09,.34,4860966,{p:[0,-.23,.4],r:[.22,0,0]},.04),f4(e,9,.2,-.2,.56,.17,1),f4(e,8,.19,.13,.54,.14,-1),d4(e,.17,.18,.33,.062,0xd9ffe0,657930,.7),e.tube([[0,.28,.1],[0,.56,.22],[0,.62,.5],[0,.5,.68]],.013,5913136),e.ball(.062,0xb8fff0,{p:[0,.47,.69],glow:9});for(let t of[-1,1])e.fin([[t*.22,-.05,-.02],[t*.44,.04,-.2],[t*.4,-.18,-.18]],5913136);e.fin([[0,0,-.44],[0,.22,-.68],[0,.06,-.62],[0,-.2,-.68]],5913136);for(let t=0;t<5;t++)e.cone(.02,.14,8018504,{p:[0,.3-t*.035,0-t*.09],r:[-.5,0,0]},5);return e.build()},viper(){return function(e,t,n,r){let i=new U;return u4(i,e=>{let t=v0(-.05,.4,e)*v0(1.05,.92,e);return[n*t+.006,n*1.25*t+.008]},(n,r,i,a)=>{if(m4(a,e,5932712,-r*.6+.1),Math.abs(r+.45)<.16&&Math.sin(n*100)>.2)return p4(a,t),3},40),i.box(.085,.022,.15,e,{p:[0,-.062,.45],r:[.34,0,0]},.01),f4(i,6,.032,-.056,.515,.095,1,0xe6fbff),f4(i,6,.034,0,.51,.085,-1,0xe6fbff),d4(i,.046,.035,.4,.026,0xf4ff9a,0,1.4),i.fin([[0,.06,.2],[0,.28,0],[0,.05,.06]],t,{glow:.5}),i.fin([[0,0,-.46],[0,.11,-.62],[0,-.11,-.62]],t,{glow:.4}),i.build()}(1454671,5232383,.058,1)},schlund(){let e=new U;return u4(e,e=>e<.72?[.012+e*.05,.014+e*.06]:[V(.05,.19,v0(.72,.92,e))*v0(1.04,.94,e),V(.06,.2,v0(.72,.92,e))*v0(1.05,.95,e)],(e,t,n,r)=>{if(m4(r,1904676,5977456,t*.5+.4),e<.7&&Math.sin(e*90)>.85)return p4(r,0xff9b3d),2.4},40),e.add(new nd(.17,18,12),0xd1355a,{p:[0,-.02,.43],s:[1,.95,.4],glow:.5}),f4(e,11,.15,-.17,.5,.06,1),f4(e,11,.15,.13,.5,.06,-1),d4(e,.1,.17,.4,.026,0xffd23d,0,2.5),e.build()},leviathan(){let e=new U;u4(e,e=>{let t=v0(-.02,.5,e)*v0(1.04,.9,e);return[.05*t+.006,.06*t+.006]},(e,t,n,r)=>{if(m4(r,1313066,4138096,Math.max(0,-t)+(Math.sin(e*130)>.3?.25:0)),Math.abs(t)<.13&&Math.sin(e*70)>.2)return p4(r,0xff48e8),3},60);for(let t=0;t<16;t++){let n=t/16,r=.34-n*.78,i=Math.sin((1-n)*2.6)*.05+.02;e.fin([[0,.045*(1-n)+.005,r+.03],[0,.05+i,r-.03],[0,.04*(1-n),r-.03]],8008904,{glow:.35})}e.box(.085,.025,.14,2889808,{p:[0,-.036,.43],r:[.18,0,0]},.01),e.add(new nd(.04,12,8),0xff3d6e,{p:[0,-.012,.455],s:[.9,.5,.6],glow:1.6}),f4(e,8,.036,-.03,.495,.034,1),f4(e,8,.036,.004,.5,.034,-1),d4(e,.036,.03,.42,.013,0xffe14a,0,5);for(let t of[-1,1])e.cone(.01,.11,0x9a7bd0,{p:[t*.03,.065,.36],r:[-1,0,t*-.4]},6),e.fin([[t*.04,-.01,.22],[t*.17,-.02,.1],[t*.05,0,.12]],8008904,{glow:.3});return e.build()},gespenst(){let e=new U;u4(e,e=>{let t=Math.sin(Math.min(1,e*.88+.08)*Math.PI)**.7;return[t*.12,t*.17]},(e,t,n,r)=>(m4(r,3824210,0xc9ffe9,t*.5+.5),.25+(e>.6?.35:0)));for(let t of[-1,1])e.ball(.055,8257418,{p:[t*.055,.1,.22],glow:3},12),e.ball(.03,532492,{p:[t*.055,.145,.23]},8);e.fin([[0,0,-.42],[0,.24,-.72],[0,0,-.55],[0,-.24,-.72]],0xaefadf,{glow:.6}),e.fin([[0,.14,0],[0,.32,-.2],[0,.06,-.3]],0xaefadf,{glow:.5});for(let t of[-1,1])e.fin([[t*.1,-.04,.05],[t*.4,-.02,-.16],[t*.3,-.1,-.2]],0xaefadf,{glow:.5});return e.build()},urfisch(){let e=new U;u4(e,e=>{let t=Math.sin(Math.min(1,e*.88+.09)*Math.PI)**.55;return[t*.13,t*.2]},(e,t,n,r)=>{if(m4(r,3878790,9404671,t*.4+.4),Math.sin(e*40)*Math.sin(t*9+n*5)>.7)return p4(r,0xffd97a),1.6});let t=(t,n,r=1)=>{e.cap(.03*r,.12*r,5983172,{p:t,r:n}),e.fin([[t[0],t[1],t[2]-.05],[t[0]+Math.sin(n[2])*-.13,t[1]-.1*Math.sign(-t[1]||1)*-1,t[2]-.22],[t[0],t[1],t[2]-.2]],0xb9a6ff,{glow:.3})};return t([.13,-.13,.12],[.8,0,.7]),t([-.13,-.13,.12],[.8,0,-.7]),t([.1,-.15,-.18],[.9,0,.5]),t([-.1,-.15,-.18],[.9,0,-.5]),e.fin([[0,.17,.12],[0,.36,0],[0,.16,-.1]],0xb9a6ff,{glow:.3}),e.fin([[0,.1,-.38],[0,.24,-.62],[0,.05,-.74],[0,-.05,-.74],[0,-.24,-.62],[0,-.1,-.38]],0xb9a6ff,{glow:.3}),d4(e,.11,.06,.3,.05,0xffe9a8,1118481,1),e.build()},glutkrebs(){let e=new U;e.ball(.34,4856336,{s:[1.15,.6,.85],fn:(e,t,n,r)=>{if(Math.sin(e*19)*Math.sin(n*21)>.45&&t>0)return p4(r,0xff7a20),3;m4(r,2887178,9056280,t*2+.4)}});for(let t of[-1,1]){for(let n=0;n<4;n++){let r=.2-n*.14;e.rod([t*.3,0,r],[t*.56,.16,r*1.4],.03,8006166),e.rod([t*.56,.16,r*1.4],[t*.72,-.24,r*1.7],.022,5905424)}e.rod([t*.28,.02,.24],[t*.48,.06,.5],.05,8006166),e.ball(.13,0xa8381a,{p:[t*.47,.08,.62],s:[.8,.8,1.2]}),e.cone(.06,.24,0xff8a30,{p:[t*.53,.1,.8],r:[Math.PI/2,0,0],glow:1}),e.cone(.05,.2,0xff8a30,{p:[t*.4,.06,.78],r:[Math.PI/2,0,0],glow:1}),e.rod([t*.1,.16,.24],[t*.12,.34,.3],.014,8006166),e.ball(.05,0xffe14a,{p:[t*.12,.36,.3],glow:2.5}),e.ball(.025,0,{p:[t*.12,.37,.345]},6)}return e.build()},arm(){let e=new ru(.018,.1,1,14,40);e.translate(0,.5,0);let t=new U;t.add(e,0xb03a5e,{fn:(e,t,n,r)=>{m4(r,7150660,0xd4557c,Math.sin(t*40+e*20)*.3+.4)}});for(let e=0;e<17;e++){let n=.05+e/17*.9,r=V(.1,.018,n);for(let e of[-1,1])t.torus(r*.3,r*.13,0xffc6d8,{p:[e*r*.42,n,r*.92],glow:.35})}return t.build()}};function g4(e,t,n,r,i){let a=new U;u4(a,e=>{let t=v0(-.04,.55,e)*v0(1.08,.66,e);return[.115*t+.008,.125*t+.01]},(n,r,a,o)=>{if(m4(o,t,e,v0(-.25,.05,r)),n>.62&&n<.72&&Math.sin((n-.62)*190)>.3&&Math.abs(a)>.75&&Math.abs(r)<.55&&p4(o,2766400),i&&Math.abs(r-.1-Math.sin(n*24)*.12)<.07)return p4(o,0xc04dff),2.6},26);let o={glow:i*.15};a.fin([[0,.1,.14],[0,.32,-.06],[0,.27,-.1],[0,.09,-.06]],e,o),a.fin([[0,0,-.45],[0,.3,-.72],[0,.24,-.72],[0,.02,-.56],[0,-.15,-.66],[0,-.12,-.6]],e,o),a.fin([[0,.05,-.25],[0,.12,-.34],[0,.04,-.34]],e,o);for(let t of[-1,1])a.fin([[t*.09,-.04,.16],[t*.36,-.13,-.06],[t*.32,-.13,-.1],[t*.08,-.04,0]],e,o);return d4(a,.078,.035,.33,.021,r?n:0xffffff,r?0:n,r*2),a.add(new nd(.06,14,8),8000294,{p:[0,-.055,.37],s:[1,.42,.9]}),f4(a,9,.05,-.052,.42,.032,-1),f4(a,9,.046,-.082,.41,.03,1),a.build()}var _4=e=>h4[e](),v4=e=>e===`qualle`?s4:e===`arm`?c4:o4;function y4(e,t){let n=new U,r=x0(t*31+7),i=new Eu(1,2),a=i.attributes.position;for(let e=0;e<a.count;e++){let n=a.getX(e),r=a.getY(e),i=a.getZ(e),o=1+.22*Math.sin(n*3+t)*Math.cos(i*3.7)+.13*Math.sin(r*7+n*4);a.setXYZ(e,n*o*1.15,r*o*.74,i*o*1.05)}i.computeVertexNormals();let o=[7166549,4672116,2766416,4866096,3153983][Math.floor(t/2)];n.add(i,o,{fn:(e,t,n,r)=>{r.multiplyScalar(.75+.5*B(t+.4)+.12*Math.sin(e*9))}});let s=[.12,.3,.3,.8,.25,1.6,.9,1.7,1.2,2.6][t],c=t%2?9:12;for(let i=0;i<c;i++){let a=i/c*_0+r()*.5,o=.15+r()*1.15,l=new F(Math.cos(a)*Math.cos(o),Math.sin(o),Math.sin(a)*Math.cos(o)),u=new ni().setFromQuaternion(new wn().setFromUnitVectors(new F(0,1,0),l.clone().add(new F((r()-.5)*.5,.2,(r()-.5)*.5)).normalize())),d=[l.x*1.02,l.y*.7,l.z*.98],f=.55+r()*.7,p=(e,t,n,r)=>(r.multiplyScalar(.7+.5*B(t+.5)),s*(.6+.6*B(t+.5)));t===0||t===4?n.add(new Eu(.27*f,0),e,{p:d,r:[u.x+r(),u.y,u.z],s:[1.1,.85,1],fn:p}):t===6||t===7?n.add(new eu(.3*f,.36*f,.3*f),e,{p:d,r:[r()*3,r()*3,r()],fn:p}):(n.cyl(.13*f,.17*f,.62*f,e,{p:d,r:[u.x,u.y,u.z],fn:p},6),l.clone().multiplyScalar(0),n.add(new iu(.13*f,.22*f,6).translate(0,.42*f,0),e,{p:d,r:[u.x,u.y,u.z],fn:(e,t,n,r)=>(r.lerp(new L(0xffffff),.3),s*1.4)}))}return n.build()}function b4(e){let t=new U;if(e===0){t.cyl(.06,.09,.5,4165466,{p:[0,.25,0]},8);for(let e=0;e<3;e++)for(let n=0;n<7;n++){let r=n/7*_0+e*.4,i=.34-e*.09;t.ball(.17,0xff5f8f,{p:[Math.cos(r)*i,.56+e*.09,Math.sin(r)*i],r:[0,-r,.55+e*.3],s:[1,.28,.75],glow:.22,fn:(t,n,r,i)=>{i.offsetHSL(0,0,e*.07+n)}},10)}t.ball(.12,0xffe27a,{p:[0,.78,0],glow:.9})}if(e===1)for(let e=0;e<7;e++){let n=e*2.4,r=.12+e*.05,i=.45+e%3*.28;t.tube([[0,0,0],[Math.cos(n)*r,i*.5,Math.sin(n)*r],[Math.cos(n)*r*1.8,i,Math.sin(n)*r*1.8]],.025,3115658),t.ball(.14+e%2*.05,8050687,{p:[Math.cos(n)*r*1.8,i+.1,Math.sin(n)*r*1.8],glow:1},14)}if(e===2)for(let[e,n,r]of[[0,0,1],[.36,.16,.62],[-.27,.27,.5],[.08,-.36,.55]])t.cyl(.07*r,.1*r,.75*r,0xc9ffe6,{p:[e,.37*r,n],glow:.4},10),t.add(new nd(.38*r,18,10,0,_0,0,Math.PI/2),3137690,{p:[e,.66*r,n],s:[1,.8,1],fn:(e,t,n,r)=>Math.sin(e*30)*Math.sin(n*30)>.4?(r.set(0xeafff4),2.2):1.1}),t.cyl(.37*r,.37*r,.02,0x9dffd6,{p:[e,.66*r,n],glow:1.6});if(e===3){for(let e=0;e<9;e++){let n=e/9*_0,r=.7+e%3*.3;t.add(new iu(.09,r,5).translate(0,r/2,0),6960144,{r:[Math.sin(n)*.5,0,-Math.cos(n)*.5],fn:(e,t,n,i)=>(i.lerp(new L(0xffa12e),B(t/r*1.3)),B(t/r-.3)*3.4)})}t.ball(.15,0xffd25a,{p:[0,.2,0],glow:2.4})}if(e===4){t.tube([[0,0,0],[.08,.4,.03],[0,.85,0]],.04,5909114,{glow:.2});for(let e=0;e<2;e++)for(let n=0;n<6;n++){let r=n/6*_0+e*.5;t.add(new nd(.3,10,8).scale(.34,1,.1).translate(0,.26,0),0xff6bf0,{p:[0,.84,0],r:[Math.sin(r)*(1-e*.45),0,-Math.cos(r)*(1-e*.45)],fn:(e,t,n,r)=>(r.lerp(new L(0xffffff),B(t*.8)),.7+t)})}t.ball(.09,0xfff3b0,{p:[0,.95,0],glow:4})}return t.build()}var x4=(e,t,n,r,i=0)=>{let a=new ed(e,t,1,n);a.translate(0,t/2,0);let o=a.attributes.position;for(let e=0;e<o.count;e++){let n=o.getY(e)/t;o.setX(e,o.getX(e)*V(1,r,n)+Math.sin(n*9)*i),o.setZ(e,Math.sin(n*6)*i*.8)}return a.computeVertexNormals(),a},S4={tang(){let e=new U,t=x0(2);for(let n=0;n<5;n++){let n=6+t()*7,r=t()*_0;e.add(x4(.42,n,14,.3,.22),5208614,{p:[Math.cos(r)*.5*t(),0,Math.sin(r)*.5*t()],r:[0,r,0],fn:(e,t,r,i)=>(i.lerp(new L(0xc9b23a),B(t/n*1.1)),.05)})}return e.build()},gras(){let e=new U,t=x0(9);for(let n=0;n<11;n++){let n=.5+t()*1.1,r=t()*_0,i=t()*.5;e.add(x4(.1,n,4,.1,.04),3116906,{p:[Math.cos(r)*i,0,Math.sin(r)*i],r:[0,r,(t()-.5)*.5],fn:(e,t,n,r)=>{r.lerp(new L(0x9fe06a),B(t))}})}return e.build()},ast(){let e=new U,t=x0(12),n=(r,i,a,o,s)=>{let c=r.clone().addScaledVector(i,a);if(e.rod([r.x,r.y,r.z],[c.x,c.y,c.z],o,0xff5d6c,{fn:(e,t,n,r)=>{r.lerp(new L(0xffb59a),B(t*.4))}},7),e.ball(o*1.25,0xffa28f,{p:[c.x,c.y,c.z],glow:.1},7),s)for(let e=0;e<3;e++)n(c,i.clone().add(new F((t()-.5)*1.5,t()*.5,(t()-.5)*1.5)).normalize(),a*.74,o*.7,s-1)};return n(new F,new F(0,1,0),.8,.16,3),e.build()},hirn(){let e=new U;return e.ball(1,0xe8a24a,{s:[1.1,.72,1],fn:(e,t,n,r)=>{let i=Math.sin(e*13+Math.sin(n*9)*2)*Math.sin(n*12+Math.sin(t*9)*2);r.multiplyScalar(i>0?1.1:.55)}},30),e.build()},rohr(){let e=new U,t=x0(3);for(let n=0;n<7;n++){let n=.7+t()*1.7,r=(t()-.5)*1.3,i=(t()-.5)*1.3,a=[r,n/2,i],o=.15+t()*.1;e.cyl(o*1.2,o*.8,n,0x9a5cff,{p:a,fn:(e,t,n,r)=>{r.offsetHSL(.05*t,0,t*.12)}},10),e.torus(o*1.15,.05,0xffc1f5,{p:[r,n,i],r:[Math.PI/2,0,0],glow:.3}),e.cyl(o,o,.02,2887760,{p:[r,n-.04,i]},10)}return e.build()},faecher(){let e=new U;for(let t=0;t<11;t++){let n=(t/10-.5)*2.1,r=1.7+Math.cos(n)*.7;e.tube([[0,0,0],[Math.sin(n)*r*.5,Math.cos(n)*r*.5,.05],[Math.sin(n)*r,Math.cos(n)*r,0]],.035,0xd64a9a)}for(let t=1;t<7;t++)e.torus(t*.33,.018,0xff7fc0,{s:[1,1,1],r:[0,0,.52]},2.1);return e.build()},anemone(){let e=new U;e.cyl(.35,.45,.4,8010378,{p:[0,.2,0]});for(let t=0;t<26;t++){let n=t*2.4,r=.06+t*.012,i=.5+t%4*.1;e.tube([[Math.cos(n)*r,.35,Math.sin(n)*r],[Math.cos(n)*r*1.8,.35+i*.6,Math.sin(n)*r*1.8],[Math.cos(n)*r*2.6,.35+i,Math.sin(n)*r*2.6]],.04,7208902,{glow:.22},6),e.ball(.06,0xffffff,{p:[Math.cos(n)*r*2.6,.35+i,Math.sin(n)*r*2.6],glow:.7},6)}return e.build()},stein(){let e=new U,t=new Eu(1,1),n=t.attributes.position;for(let e=0;e<n.count;e++){let t=1+.25*Math.sin(n.getX(e)*5)*Math.cos(n.getZ(e)*4);n.setXYZ(e,n.getX(e)*t,n.getY(e)*t*.7,n.getZ(e)*t)}return t.computeVertexNormals(),e.add(t,9075320),e.build()},stern(){let e=new U;for(let t=0;t<5;t++){let n=t/5*_0;e.add(new iu(.13,.5,7).translate(0,.22,0).scale(1,1,.5),0xff8f3a,{r:[Math.PI/2,0,n],p:[0,.05,0]})}return e.ball(.14,0xffa95a,{s:[1,.5,1],p:[0,.05,0]},10),e.build()},leucht(){let e=new U,t=x0(21);for(let n=0;n<6;n++){let n=1.2+t()*2.4,r=t()*_0,i=Math.cos(r)*.6,a=Math.sin(r)*.6;e.tube([[i*.3,0,a*.3],[i*.7,n*.6,a*.7],[i,n,a]],.04,1722970),e.ball(.16+t()*.1,5107967,{p:[i,n,a],glow:2.6},10)}return e.build()},kelch(){let e=new U;for(let t=0;t<3;t++){let n=[0,.7,-.5][t],r=[0,.3,.55][t],i=[2.2,1.3,1.6][t];e.cyl(.09,.14,i,2576490,{p:[n,i/2,r]},8),e.add(new ru(.62,.1,.5,16,1,!0),4161535,{p:[n,i+.2,r],glow:.8}),e.add(new ru(.6,.09,.48,16,1,!0).scale(-1,1,1),0xb0d0ff,{p:[n,i+.21,r],glow:1.2})}return e.build()},schlotturm(){let e=new U,t=x0(6);for(let n=0;n<3;n++){let r=[0,1.7,-1.2][n],i=[0,.8,1.3][n],a=[6,3.4,4.2][n],o=new ru(.42,1,a,11,9),s=o.attributes.position;for(let e=0;e<s.count;e++){let n=1+(t()-.5)*.35;s.setX(e,s.getX(e)*n),s.setZ(e,s.getZ(e)*n)}o.computeVertexNormals(),e.add(o,3813416,{p:[r,a/2,i],fn:(e,t,n,r)=>{let i=v0(.25,.5,t/a);return r.lerp(new L(0xff7a1a),i*.8),i*2}}),e.cyl(.36,.36,.05,0xffc04a,{p:[r,a,i],glow:5},11)}return e.build()},wurm(){let e=new U,t=x0(16);for(let n=0;n<12;n++){let n=.8+t()*1.8,r=t()*_0,i=t()*.8,a=Math.cos(r)*i,o=Math.sin(r)*i;e.cyl(.07,.08,n,0xe8dcc0,{p:[a,n/2,o]},7),e.cone(.12,.4,0xff3a2a,{p:[a,n+.15,o],glow:1.1},7)}return e.build()},rippe(){let e=new U;for(let t=0;t<6;t++){let n=t*1.5-4,r=1-Math.abs(t-2.5)*.12;for(let t of[-1,1])e.tube([[0,.2,n],[t*2.2*r,1.2,n],[t*2.5*r,3.2*r,n+.2],[t*.9*r,4.7*r,n+.4]],.17,0xcabfd6,{glow:.06})}return e.tube([[0,.2,-6],[0,.3,0],[0,.2,5.5]],.32,0xb8abc8),e.build()},dorn(){let e=new U,t=x0(26);for(let n=0;n<8;n++){let n=1.4+t()*3.4,r=t()*_0;e.add(new iu(.2+t()*.18,n,6).translate(0,n/2,0),2757952,{r:[Math.sin(r)*.5*t(),r,Math.cos(r)*.5],fn:(e,t,r,i)=>{let a=B(t/n);return i.lerp(new L(0xe05cff),a*a),a*a*3}})}return e.build()}},C4=c2(n4({side:2,roughness:.8}),{sway:.085,glowAttr:!0,gloss:.15}),w4=c2(n4({side:2}),{sway:.05,glowAttr:!0,gloss:.4}),T4=()=>{let e=new U,t=x0(66),n=new Eu(1,1),r=n.attributes.position;for(let e=0;e<r.count;e++){let t=1+.3*Math.sin(r.getX(e)*6)*Math.cos(r.getZ(e)*5);r.setXYZ(e,r.getX(e)*t,r.getY(e)*t*.62,r.getZ(e)*t)}n.computeVertexNormals(),e.add(n,0xb8a78e,{fn:(e,t,n,r)=>{r.multiplyScalar(.6+.5*B(t+.5))}});for(let n=0;n<7;n++){let n=t()*_0,r=.3+t();e.cone(.2,.3,0xefe6d2,{p:[Math.cos(n)*Math.cos(r)*.95,Math.sin(r)*.62,Math.sin(n)*Math.cos(r)*.95],r:[Math.sin(n)*.6,0,-Math.cos(n)*.6]},7),e.cyl(.06,.06,.04,3154972,{p:[Math.cos(n)*Math.cos(r)*1.06,Math.sin(r)*.78,Math.sin(n)*Math.cos(r)*1.06]},6)}return e.build()};function E4(){let e=new Si,t=new Si,n=new U,r=new U;n.box(1.5,.8,1,9064228,{p:[0,.4,0]});for(let e of[-.6,.6])n.box(.16,.84,1.06,0xffc531,{p:[e,.4,0],glow:.15});n.box(1.3,.1,.8,0xffd75a,{p:[0,.78,0],glow:1.4}),r.add(new ru(.5,.5,1.5,18,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateX(-Math.PI/2),0x9a5a2a,{p:[0,0,.5]});for(let e of[-.6,.6])r.add(new ru(.53,.53,.16,18,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateX(-Math.PI/2),0xffc531,{p:[e,0,.5],glow:.15});return r.box(.26,.3,.1,0xffe08a,{p:[0,-.04,1.03],glow:.5}),t.add(l4(r.build())),t.position.set(0,.82,-.5),e.add(l4(n.build()),t),e.userData.lid=t,e}var e3=()=>new U().ball(.45,0xc79a5a,{s:[1,.9,1],p:[0,.4,0]}).cyl(.14,.22,.25,0xb0843f,{p:[0,.86,0]}).torus(.17,.04,0xd8323a,{p:[0,.8,0],r:[Math.PI/2,0,0]}).build();function t3(e,t={}){let{w:n=512,h:r=128,bg:i=`#ffb000`,fg:a=`#1a1512`,sub:o,border:s=`#1a1512`}=t,c=document.createElement(`canvas`);c.width=n,c.height=r;let l=c.getContext(`2d`);l.fillStyle=i,l.fillRect(0,0,n,r),l.strokeStyle=s,l.lineWidth=r*.06,l.strokeRect(r*.06,r*.06,n-r*.12,r-r*.12),l.fillStyle=a,l.textAlign=`center`,l.textBaseline=`middle`;let u=r*(o?.42:.56);for(l.font=`${u}px "Bowlby One"`;l.measureText(e).width>n*.86&&u>8;)u-=2,l.font=`${u}px "Bowlby One"`;if(l.fillText(e,n/2,o?r*.4:r*.54),o){let e=r*.2;for(l.font=`800 ${e}px "Nunito Variable"`;l.measureText(o).width>n*.86&&e>7;)--e,l.font=`800 ${e}px "Nunito Variable"`;l.fillText(o,n/2,r*.76)}let d=new Cl(c);return d.colorSpace=Et,d.anisotropy=8,d}function n3(e,t,n,r={}){let i=r.lit??0,a=t3(e,{w:768,h:Math.round(768*n/t),...r}),o=c2(new md({map:a,roughness:.7,emissive:0xffffff,emissiveMap:a,emissiveIntensity:i}),{}),s=new wc(new ed(t,n),o);return s.castShadow=!1,s}function r3(e){let t=new U;if(e<2){let n=e?0xcfd9df:0x9a6a4a;t.cyl(.026,.032,.8,9067054,{p:[0,.16,0]},10),t.cyl(.036,.036,.2,3811872,{p:[0,-.12,0]},10),t.tube([[0,.47,-.38],[0,.57,-.18],[0,.585,0],[0,.56,.14],[0,.49,.29]],.036,n,{fn:(t,n,r,i)=>{!e&&Math.sin(r*40+t*30)>.2&&i.set(0xb8602a)}}),t.cone(.036,.14,e?0xf2f8fb:8015928,{p:[0,.43,-.43],r:[-2.25,0,0]},8),t.box(.1,.1,.11,e?0xffb000:5914672,{p:[0,.575,0]},.02)}if(e===2){t.cap(.1,.3,0xffb000,{p:[0,.12,-.05],r:[Math.PI/2,0,0]}),t.cyl(.075,.09,.16,3159612,{p:[0,.12,-.32],r:[Math.PI/2,0,0]}),t.cyl(.03,.035,.42,0xcfd9df,{p:[0,.12,-.58],r:[Math.PI/2,0,0]}),t.cone(.05,.14,0xf2f8fb,{p:[0,.12,-.84],r:[-Math.PI/2,0,0]},6);for(let e of[-1,1])t.rod([0,.14,.14],[e*.22,.16,.16],.028,3159612);t.cyl(.03,.035,.22,3811872,{p:[0,-.04,.06]}),t.box(.12,.04,.2,1709330,{p:[0,.23,-.05]},.01)}if(e===3){t.box(.2,.22,.4,3108751,{p:[0,.12,.02]},.05),t.cyl(.1,.13,.14,0xffd07a,{p:[0,.12,-.25],r:[Math.PI/2,0,0]});let e=new iu(.13,.5,18,14),n=e.attributes.position;for(let e=0;e<n.count;e++){let t=n.getY(e),r=Math.atan2(n.getZ(e),n.getX(e)),i=1+.22*Math.sin(r*3+t*34);n.setX(e,n.getX(e)*i),n.setZ(e,n.getZ(e)*i)}e.computeVertexNormals(),t.add(e,0xbdf6ff,{p:[0,.12,-.57],r:[-Math.PI/2,0,0],glow:.25}),t.cyl(.035,.04,.24,3811872,{p:[0,-.08,.08]}),t.torus(.13,.025,3159612,{p:[0,.26,.02],r:[0,Math.PI/2,0]},Math.PI),t.cyl(.05,.05,.02,8257418,{p:[.104,.14,.06],r:[0,0,Math.PI/2],glow:2})}if(e===4){t.cap(.09,.34,0xf4f1e6,{p:[0,.12,0],r:[Math.PI/2,0,0]});for(let e=0;e<3;e++)t.torus(.115,.022,0xffb000,{p:[0,.12,-.1-e*.1],glow:.45});t.cyl(.05,.1,.2,0xffd07a,{p:[0,.12,-.42],r:[-Math.PI/2,0,0]}),t.ball(.055,0xfff3b0,{p:[0,.12,-.53],glow:6}),t.cyl(.035,.04,.24,3159612,{p:[0,-.08,.08]});for(let e=0;e<8;e++){let n=e/8*_0;t.cone(.022,.1,0xffd23d,{p:[Math.cos(n)*.15,.12+Math.sin(n)*.15,.16],r:[0,0,n-Math.PI/2],glow:.3},5)}}return t.build()}var i3=()=>{let e=new U;for(let t=0;t<3;t++){let n=t/3*_0;e.cyl(.045,.045,.3,0xd8323a,{p:[Math.cos(n)*.05,0,Math.sin(n)*.05]},12)}return e.torus(.1,.014,1709330,{r:[Math.PI/2,0,0]}),e.tube([[0,.15,0],[.03,.22,0],[0,.28,.03]],.01,0xcabf9a),e.ball(.03,0xffd23d,{p:[0,.29,.03],glow:8},8),e.build()};function a3(e){let t=new U,n=new L(e).multiplyScalar(.5).getHex();t.cap(.075,.42,e,{p:[0,-.02,.34],r:[Math.PI/2-.12,0,0]}),t.cap(.09,1.3,e,{p:[.03,-.12,1.1],r:[Math.PI/2-.12,0,0]}),t.cyl(.088,.088,.05,n,{p:[0,0,.13],r:[Math.PI/2,0,0]}),t.ball(.082,3814448,{p:[0,.01,.02],s:[1,.85,1.1]},12);for(let e=0;e<4;e++)t.cap(.024,.06,4866620,{p:[-.045+e*.03,.055,-.035],r:[1.2,0,0]});return t.cap(.026,.05,4866620,{p:[-.085,.02,-.01],r:[.8,0,-.6]}),t.build()}var o3=()=>{let e=new Si,t=new Si,n=new Si;return e.add(t,n),{g:e,head:t,arm:n}},s3=(e,t,n,r,i,a)=>({x0:e-r/2,x1:e+r/2,y0:t-i/2,y1:t+i/2,z0:n-a/2,z1:n+a/2}),c3=[{id:`miez`,x:-8.6,z:-8.6,r:.28},{id:`kralle`,x:0,z:-9.8,r:0},{id:`pelle`,x:8.6,z:-8.6,r:-.28}],l3=new F(1.6,3.02,10.2),u3=[new F(6.8,3,-4.6),new F(9.6,4.35,-4.6),new F(14,4.35,-4.7),new F(30.5,0,-5)],d3=class{g=new Si;boxes=[];npcs;crane=new Si;drum;links;crabs=[];tanks=[];net;smoke=new F(10.4,9.9,1.2);lampPos=[new F(0,7,-5),new F(0,-1.5,4)];hook;talking={};craneYaw=0;bridge;lid=s3(0,2.75,4,6.2,.5,6.2);constructor(){let e=new U,t=0xb07a48,n=3951189,r=0xffb000,i=0xd8433a,a=0xf4ead2,o=(n,r,i)=>e.box(r-n-.05,.3,.94,t,{p:[(n+r)/2,2.85,i],fn:(e,t,r,a)=>{a.multiplyScalar(.82+.3*Math.abs(Math.sin(i*13.7+n*3.1))+.05*Math.sin(e*9+i))}},.04);for(let e=-13;e<13;e++){let t=e+.5;if(t>1&&t<7)o(-13,-8,t),o(-8,-3,t),o(3,8,t),o(8,13,t);else{let n=(e&1)*3;o(-13,-6+n,t),o(-6+n,3+n,t),o(3+n,13,t)}}for(let[t,r,i,a]of[[-8,4,10,6],[8,4,10,6],[0,-6,26,14],[0,10,26,6]])this.boxes.push(s3(t,2.75,r,i,.5,a)),e.box(i-.1,.5,a-.1,n,{p:[t,2.44,r]},.05);for(let t of[-1,1]){for(let n=0;n<26;n++)e.box(1,.36,.16,n&1?2040872:r,{p:[-12.5+n,2.8,t*13.05]},.02),e.box(.16,.36,1,n&1?2040872:r,{p:[t*13.05,2.8,-12.5+n]},.02);for(let n=0;n<6;n++)e.box(1,.16,.18,n&1?2040872:r,{p:[-2.5+n,3.04,4+t*3.08]},.02),e.box(.18,.16,1,n&1?2040872:r,{p:[t*3.08,3.04,1.5+n]},.02);e.add(new tu(1.75,21,8,20),r,{p:[t*9.6,.1,0],r:[Math.PI/2,0,0],fn:(e,t,n,r)=>{Math.abs(t)>8&&Math.abs(t)<9.6&&r.set(a),r.multiplyScalar(.92)}}),this.boxes.push(s3(t*9.6,.1,0,3.4,3.4,24));for(let r of[-9,-3,3,9])e.cyl(.34,.34,2.4,n,{p:[t*9.6,1.8,r]}),e.rod([t*9.6,.9,r],[t*4.5,2.4,r],.14,n),e.rod([t*9.6,1.2,r],[t*9.6,2.3,r+(r<9?3:-3)],.12,n);for(let n=0;n<5;n++)e.torus(.62,.24,1842722,{p:[t*13.25,1.6,-10+n*5],r:[0,Math.PI/2,0]});for(let n=0;n<7;n++)e.box(.9,.09,.12,0xdfe6ea,{p:[t*1.7,-1.4+n*.66,6.92]},.03);for(let n of[-.45,.45])e.rod([t*1.7+n,-1.8,6.92],[t*1.7+n,4,6.92],.06,0xdfe6ea)}let s=(t,n)=>{let r=Math.round(Math.hypot(n[0]-t[0],n[1]-t[1])/2.2);for(let i=0;i<=r;i++){let o=t[0]+(n[0]-t[0])*i/r,s=t[1]+(n[1]-t[1])*i/r;e.cyl(.055,.055,1.1,a,{p:[o,3.55,s]},8)}for(let r of[.6,1.08])e.rod([t[0],3+r,t[1]],[n[0],3+r,n[1]],.05,r>1?i:a)};s([-12.7,-12.7],[12.7,-12.7]),s([-12.7,-12.7],[-12.7,-3]),s([-12.7,4],[-12.7,12.7]),s([12.7,-12.7],[12.7,-3]),s([12.7,4],[12.7,12.7]),s([-12.7,12.7],[-3,12.7]),s([3,12.7],[12.7,12.7]),this.boxes.push(s3(0,3.55,-12.75,25.6,1.1,.2));let c=(t,n,r,i,a,o)=>{e.box(i,2.5,a,o,{p:[t,n+1.25,r]},.05);let s=Math.floor(a/.45);for(let c=0;c<s;c++)for(let s of[-1,1])e.box(.08,2.1,.2,o,{p:[t+s*i/2,n+1.25,r-a/2+.3+c*.45],fn:(e,t,n,r)=>{r.multiplyScalar(.8)}},.03);for(let o of[-1,1])for(let s of[-1,1])e.box(.16,2.56,.16,2765368,{p:[t+o*i/2,n+1.25,r+s*a/2]},.02);this.boxes.push(s3(t,n+1.25,r,i+.1,2.5,a+.1))};c(-11.3,3,.4,2.4,6,2064262),c(-11.3,5.52,-.4,2.4,5,0xe0662c),c(11.3,3,.4,2.4,6,i);for(let t of[-1.1,1.7])e.torus(.36,.08,0xffd07a,{p:[-10.05,4.5,t],r:[0,Math.PI/2,0]}),e.cyl(.33,.33,.05,0xffe9a8,{p:[-10.07,4.5,t],r:[0,0,Math.PI/2],glow:1.8});e.box(.06,1.9,1,8014378,{p:[10.06,3.9699999999999998,.4]}),e.ball(.06,0xffc531,{p:[9.98,3.95,.1]},8),e.cyl(.34,.42,3.6,3159612,{p:[10.4,7.3,1.2]}),e.cyl(.44,.44,.5,i,{p:[10.4,8.7,1.2]}),e.cyl(.5,.4,.24,3159612,{p:[10.4,9.2,1.2]}),e.cyl(.06,.06,2.4,a,{p:[-11.3,9.2,-2]},8),e.add(new nd(.9,20,8,0,_0,0,1),a,{p:[-11.3,10.2,-2.1],r:[-2.2,.4,0]}),e.rod([-11.3,10.4,-2],[-11.1,10.9,-1.4],.03,i),e.cyl(.05,.05,3.2,a,{p:[-5.2,4.6,9.8]},8);for(let t=0;t<10;t++)e.add(new iu(2,.8,4,1,!1,t/10*_0,_0/10+.01),t&1?0xffffff:i,{p:[-5.2,6.2,9.8]});for(let t=0;t<6;t++)e.box(1,.06,.3,t&1?0xffffff:3514569,{p:[-5.2,3.45+Math.max(0,t-3)*.26,11-t*.34],r:[t>3?.8:0,0,0]},.02);for(let n of[-1,1])e.rod([-5.2+n*.5,3,11],[-5.2+n*.5,4.3,9],.04,t),e.rod([-5.2+n*.5,3,9.3],[-5.2+n*.5,3.6,11],.04,t);e.add(new ru(.85,.7,.7,22,1,!0),0x9a6a3a,{p:[-2.6,3.35,11.1],fn:(e,t,n,r)=>{Math.sin(Math.atan2(n,e)*16)>.85&&r.multiplyScalar(.6)}}),e.torus(.86,.05,0xdfe6ea,{p:[-2.6,3.66,11.1],r:[Math.PI/2,0,0]}),e.cyl(.8,.8,.05,9431295,{p:[-2.6,3.58,11.1],glow:.4},22);for(let t=0;t<9;t++)e.ball(.12+t%3*.05,0xffffff,{p:[-2.6+Math.cos(t*2.4)*.06*t,3.64,11.1+Math.sin(t*2.4)*.06*t],glow:.2},10);this.boxes.push(s3(-2.6,3.35,11.1,1.7,.7,1.7));for(let[t,n,a]of[[11.6,5.4,i],[10.7,5.9,2064262],[11.7,6.5,r],[-11.8,4.9,r],[-11.6,-4,i]]){e.cyl(.42,.42,1.1,a,{p:[t,3.55,n]},20);for(let r of[.25,.55,.85])e.torus(.425,.03,2106924,{p:[t,3+r,n],r:[Math.PI/2,0,0]});this.boxes.push(s3(t,3.55,n,.8,1.1,.8))}for(let[t,n,r,i]of[[11.6,0,8,1],[11.9,0,7.1,.8],[11.7,1,7.9,.7]])e.box(i,i,i,0xc08a50,{p:[t,3+n+i/2,r],r:[0,t,0]},.03),this.boxes.push(s3(t,3+n+i/2,r,i,i,i));this.g.add(l4(e.build())),this.npcs={kralle:function(){let{g:e,head:t,arm:n}=o3(),r=9210512,i=3025971,a=new U;a.ball(.62,r,{p:[0,.78,0],s:[1,1.18,.88],fn:(e,t,n,r)=>{n>.22&&t>-.45&&r.set(0xbdbac0)}},24),a.add(new nd(.66,24,14,0,_0,.5,1.5),2046563,{p:[0,.78,-.02],s:[1,1.16,.9],fn:(e,t,n,r)=>{n>.5&&Math.abs(e)<.16&&r.set(0xf2efe8)}});for(let e=0;e<3;e++)for(let t of[-1,1])a.ball(.045,0xffc531,{p:[t*.2,1-e*.22,.57-e*.01],glow:.3},8);for(let e of[-1,1])a.ball(.2,i,{p:[e*.3,.12,.16],s:[1,.6,1.4]},12),a.box(.26,.07,.3,0xffc531,{p:[e*.5,1.27,-.02],glow:.2});a.cap(.13,.4,2046563,{p:[-.6,.92,.16],r:[-.7,0,-.35]}),a.ball(.13,i,{p:[-.68,.72,.42]},10),e.add(l4(a.build()));let o=new U;o.ball(.5,r,{s:[1.18,.92,.95],fn:(e,t,n,r)=>{let a=Math.hypot(Math.abs(e)-.2,t-.02);n>.1&&(a<.175?r.set(i):(t>.05&&t<.3||t<-.06)&&r.set(0xf2efe8))}},34),o.ball(.2,0xf2efe8,{p:[0,-.12,.42],s:[1,.75,1.1]},16),o.ball(.075,1446938,{p:[0,-.05,.635]},12);for(let e of[-1,1])o.ball(.17,r,{p:[e*.4,.4,-.03],s:[1,1.1,.5]},14),o.ball(.1,i,{p:[e*.4,.41,.05],s:[1,1.1,.4]},12),o.ball(.09,0xffffff,{p:[e*.22,.04,.4],glow:.15},12),o.ball(.05,1052688,{p:[e*.215,.035,.475]},10),o.ball(.016,0xffffff,{p:[e*.2,.06,.52],glow:1},6);o.cyl(.44,.47,.17,0xf4f1e6,{p:[0,.5,0],r:[-.12,0,0]},28),o.cyl(.58,.5,.14,0xf4f1e6,{p:[0,.63,-.02],r:[-.12,0,0]},28),o.add(new ru(.5,.5,.05,20,1,!1,-1.2,2.4),1446938,{p:[0,.43,.14],r:[.2,0,0],s:[1,1,1.1]}),o.torus(.09,.03,0xffc531,{p:[0,.55,.47],glow:.4}),o.box(.035,.16,.03,0xffc531,{p:[0,.54,.48],glow:.4}),o.tube([[.1,-.2,.58],[.3,-.24,.72],[.34,-.12,.8]],.03,5910552),o.cyl(.07,.05,.12,5910552,{p:[.345,-.04,.81]},10),t.add(l4(o.build())),t.position.y=1.78;let s=l4(new U().ball(.07,5903654,{s:[1.3,.7,.5]}).build());s.position.set(0,-.22,.56),t.add(s);let c=new U;c.cap(.13,.42,2046563,{p:[0,-.26,0]}),c.ball(.13,i,{p:[0,-.58,0]},10),n.add(l4(c.build())),n.position.set(.56,1.2,.08);let l=new Si,u=new U;for(let e=0;e<7;e++)u.ball(.19-Math.abs(e-3)*.014,e%2?i:r,{p:[0,.06+e*.13,-.18-Math.sin(e*.45)*.42]},12);return l.add(l4(u.build())),l.position.set(0,.3,-.4),e.add(l),{g:e,head:t,arm:n,tail:l,mouth:s}}(),miez:function(){let{g:e,head:t,arm:n}=o3(),r=0xe8d3c4,i=new U;i.ball(.52,0xf6f8f8,{p:[0,.74,0],s:[.95,1.3,.85]},22),i.box(.1,1,.05,0xd9e2e2,{p:[0,.75,.44]},.01);for(let e of[-1,1])i.box(.2,.24,.04,0xe4ecec,{p:[e*.22,.55,.42],r:[0,e*.4,0]},.02),i.ball(.16,r,{p:[e*.22,.1,.16],s:[1,.6,1.4]},12);i.rod([.2,.58,.46],[.2,.78,.47],.016,0xd8323a),i.rod([.26,.58,.45],[.26,.76,.46],.016,3112447),i.tube([[-.3,1.2,.2],[-.24,.95,.42],[0,.82,.47],[.24,.95,.42],[.3,1.2,.2]],.025,3159612),i.cyl(.08,.08,.035,0xdfe6ea,{p:[0,.78,.5],r:[Math.PI/2,0,0]}),i.cap(.11,.4,0xf6f8f8,{p:[.5,.95,.12],r:[-.9,0,.3]}),i.ball(.11,r,{p:[.55,.78,.42]},10),i.cyl(.09,.07,.24,8257456,{p:[.55,.96,.46],glow:1.4},12),i.cyl(.1,.1,.03,0xdfe6ea,{p:[.55,1.09,.46]},12),e.add(l4(i.build()));let a=new U;a.ball(.46,r,{s:[1.12,.95,.92],fn:(e,t,n,r)=>{t>.16&&Math.sin(e*24)>.35&&n>-.2&&r.set(0x9a8676),n>.2&&t<-.02&&r.set(0xfff6ee)}},30);for(let e of[-1,1]){a.cone(.19,.34,r,{p:[e*.3,.45,0],r:[0,0,-e*.26]},4),a.cone(.11,.22,0xff9db0,{p:[e*.3,.43,.07],r:[0,0,-e*.26]},4),a.ball(.12,0xffffff,{p:[e*.19,.04,.36],s:[1,1.05,.6],glow:.2},14),a.ball(.08,5620330,{p:[e*.185,.035,.405],s:[1,1.1,.5],glow:.3},12),a.ball(.045,657930,{p:[e*.183,.035,.435],s:[.6,1.2,.5]},10),a.ball(.02,0xffffff,{p:[e*.165,.08,.46],glow:1},6),a.torus(.155,.018,1709330,{p:[e*.19,.04,.42]}),a.ball(.085,0xfff6ee,{p:[e*.07,-.13,.41],s:[1,.8,.8]},12);for(let t=0;t<3;t++)a.rod([e*.12,-.12+t*.02,.45],[e*.5,-.17+t*.07,.4],.006,0xffffff)}a.box(.08,.02,.02,1709330,{p:[0,.05,.45]},.005),a.ball(.04,0xff7f98,{p:[0,-.06,.47],s:[1.3,.8,.8]},10),t.add(l4(a.build())),t.position.y=1.72;let o=l4(new U().ball(.055,8003640,{s:[1,.8,.5]}).build());o.position.set(0,-.2,.42),t.add(o);let s=new U;s.cap(.11,.4,0xf6f8f8,{p:[0,-.24,0]}),s.ball(.11,r,{p:[0,-.52,0]},10),n.add(l4(s.build())),n.position.set(-.48,1.15,.06);let c=new Si;return c.add(l4(new U().tube([[0,0,0],[0,.15,-.4],[0,.6,-.55],[.1,.95,-.4]],.075,r,{fn:(e,t,n,r)=>{Math.sin(t*24)>.3&&r.set(0x9a8676)}}).build())),c.position.set(0,.3,-.35),e.add(c),{g:e,head:t,arm:n,tail:c,mouth:o}}(),pelle:function(){let{g:e,head:t,arm:n}=o3(),r=0xf7f3ea,i=new U;i.ball(.62,r,{p:[0,.85,0],s:[.98,1.15,1]},24),i.add(new nd(.65,24,14,-1.1+Math.PI/2,2.2,.7,1.7),0xe8484e,{p:[0,.84,0],s:[1,1.14,1],fn:(e,t,n,r)=>{Math.sin(e*34)>0&&r.set(0xf7f3ea)}});for(let e of[-1,1])i.cyl(.045,.045,.3,0xff9a2a,{p:[e*.22,.12,.05]},8),i.ball(.17,0xff9a2a,{p:[e*.22,.02,.18],s:[1,.25,1.4]},10);i.ball(.3,0xd8d2c4,{p:[.6,.85,-.08],s:[.35,1.2,1.2],r:[.3,0,0]}),i.cap(.17,.3,r,{p:[0,1.6,.1]}),i.torus(.2,.05,0xffb000,{p:[0,1.44,.08],r:[Math.PI/2,0,0]}),e.add(l4(i.build()));let a=new U;a.ball(.32,r,{},22),a.add(new iu(.17,1,14).scale(1.1,1,.38),0xffb84a,{p:[0,-.03,.72],r:[Math.PI/2+.1,0,0]});for(let e of[-1,1])a.ball(.085,0xffffff,{p:[e*.2,.1,.2],glow:.2},12),a.ball(.045,1052688,{p:[e*.245,.1,.25]},10),a.box(.15,.035,.05,4866620,{p:[e*.2,.215,.23],r:[0,e*.4,-e*.3]},.01);a.cyl(.3,.24,.2,0xffffff,{p:[0,.36,-.02]},20);for(let e=0;e<7;e++){let t=e/7*_0;a.ball(.17,0xffffff,{p:[Math.cos(t)*.19,.56,Math.sin(t)*.19-.02]},12)}t.add(l4(a.build())),t.position.y=1.98;let o=l4(new U().ball(.24,0xff8f3a,{s:[.72,.6,1.7]}).build());o.position.set(0,-.17,.62),t.add(o);let s=new U;return s.ball(.3,0xe8e2d4,{p:[0,-.3,0],s:[.4,1.25,.8]}),s.cyl(.03,.03,.5,9067054,{p:[0,-.6,.3],r:[Math.PI/2,0,0]}),s.box(.3,.02,.32,0x9fb0ba,{p:[0,-.6,.66]},.01),n.add(l4(s.build())),n.position.set(-.6,1.22,0),{g:e,head:t,arm:n,mouth:o}}()};let l={kralle:[z(`KÄPT'N KRALLE`,`CAPTAIN CLAW`),z(`Erz und Werkzeug`,`Ore and tools`),0xffb000,`#ffb000`],miez:[z(`DR. MIEZ`,`DR. MEOW`),z(`Pflanzen und Anzüge`,`Plants and suits`),5232288,`#4fd6a0`],pelle:[z(`PELLE KAN`,`PELLY CAN`),z(`Fisch und Harpunen`,`Fish and harpoons`),0xff6a5c,`#ff6a5c`]};for(let e of c3){let t=new Si;t.position.set(e.x,3,e.z),t.rotation.y=e.r;let n=new U,[r,i,o,s]=l[e.id];n.box(4.6,1,.8,0x9a6438,{p:[0,.5,1.1],fn:(e,t,n,r)=>{r.multiplyScalar(.85+.2*Math.sin(Math.floor(e*3)*5))}},.04),n.box(4.9,.12,1.05,0xd8a868,{p:[0,1.04,1.1]},.04),n.box(5.2,3.4,.15,5916214,{p:[0,1.7,-1.7]},.04);for(let e of[-2.4,2.4])n.box(.16,3.1,.16,a,{p:[e,1.55,1.5]},.03),n.box(.16,3.4,.16,a,{p:[e,1.7,-1.6]},.03);let c=5.4/9;for(let e=0;e<9;e++){let t=-2.7+c*(e+.5),r=e&1?0xfdf6e6:o;n.box(.6100000000000001,.1,3.7,r,{p:[t,3.3,.1],r:[.16,0,0]},.02),n.add(new ru(c/2,c/2,.08,14,1,!1,0,Math.PI),r,{p:[t,2.98,1.93],r:[Math.PI/2+.1,Math.PI/2,0]})}if(e.id===`kralle`){for(let e=0;e<9;e++)n.add(new Eu(.16+e%3*.05,0),[0xff8a4a,0xdff3ff,0xffc531][e%3],{p:[-1.7+e%5*.22,1.2+(e>4?.2:0),1.1+e%2*.18],glow:.35});n.cyl(.05,.05,.7,0xffc531,{p:[1.6,1.45,1.1]}),n.rod([1.1,1.75,1.1],[2.1,1.85,1.1],.03,0xffc531);for(let e of[1.1,2.1])n.cyl(.24,.14,.08,0xffc531,{p:[e,1.42,1.1]})}if(e.id===`miez`)for(let e=0;e<6;e++){let t=-1.9+e*.34+(e>2?1.6:0);n.cyl(.12,.16,.34,[8257456,0xff7ad9,8050687][e%3],{p:[t,1.28,1.05],glow:1.2},12),n.cyl(.05,.06,.16,0xdfe6ea,{p:[t,1.52,1.05]},8)}if(e.id===`pelle`){n.box(1.7,.16,.8,0xe8f6ff,{p:[-1.3,1.16,1.1],glow:.1});for(let e=0;e<4;e++)n.ball(.13,[0xff8a4a,8230054,3525119,0xffd84a][e],{p:[-1.95+e*.42,1.32,1.1],s:[.8,.7,2]},12),n.cone(.12,.2,[0xff8a4a,8230054,3525119,0xffd84a][e],{p:[-1.95+e*.42,1.32,.78],r:[Math.PI/2,0,0],s:[1,1,.4]},6);n.cyl(.34,.3,.5,4871520,{p:[1.6,1.36,1.05]}),n.cyl(.31,.31,.03,0xffa94a,{p:[1.6,1.6,1.05],glow:.5})}t.add(l4(n.build()));let u=n3(r,4.2,.95,{bg:s,sub:i,lit:.22});u.position.set(0,3.95,1.3),u.rotation.x=-.08,t.add(u);let d=l4(new U().box(4.4,1.12,.1,1709330,{p:[0,3.95,1.2],r:[-.08,0,0]}).build());t.add(d);let f=this.npcs[e.id];f.g.position.set(0,.28,-.15),f.g.scale.setScalar(1.12),t.add(f.g),this.g.add(t),this.boxes.push(s3(e.x,3.55,e.z+(e.r?1:1.1),4.9,1.1,e.r?1.9:1),s3(e.x,4.7,e.z-1.7,5.2,3.4,e.r?1.5:.3))}let u=n3(z(`HIER KOMMT KEINER WEG`,`NOBODY LEAVES THIS PLACE`),5,1,{bg:`#d8433a`,fg:`#fff6e6`,border:`#fff6e6`,sub:z(`Außer er kann laufen. Die Leitung`,`Unless they can walk. The management`)});u.position.set(-10.04,6.9,-.4),u.rotation.y=Math.PI/2,u.scale.setScalar(.92),this.g.add(u);let d=new U,f=[[-12,8.6,-5.6],[-4.4,9.6,-6.4],[4.4,9.6,-6.4],[12,8.6,-5.6]];for(let e of f)d.rod([e[0],3,e[2]],[e[0],e[1]+.1,e[2]],.06,5916214);let p=[0xffd27a,0xff8f6a,9431295,0xffe9a8],m=(e,t)=>{let n=null;for(let r=0;r<=14;r++){let i=r/14,a=[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i-Math.sin(i*Math.PI)*1.1,e[2]+(t[2]-e[2])*i];n&&d.rod(n,a,.015,2106924,{},4),r&&r<14&&d.ball(.1,p[r%4],{p:[a[0],a[1]-.12,a[2]],glow:2.2},8),n=a}};m(f[0],f[1]),m(f[1],f[2]),m(f[2],f[3]),m(f[0],[-10,9,8.5]),m(f[3],[9.6,9,9.6]),d.rod([-10,3,8.5],[-10,9.1,8.5],.06,5916214),this.g.add(l4(d.build(),r4,!1));let h=new U;h.cyl(1.2,1.4,.8,n,{p:[9.6,3.4,9.6]},20),this.g.add(l4(h.build())),this.boxes.push(s3(9.6,4.5,9.6,2,3,2));let g=new U,_=(e,t,n,i)=>{let a=t.clone().sub(e),o=Math.abs(a.clone().normalize().y)>.8?new F(1,0,0):new F(0,1,0),s=a.clone().cross(o).normalize().multiplyScalar(n),c=a.clone().cross(s).normalize().multiplyScalar(n),l=[s.clone().add(c),s.clone().sub(c),s.clone().negate().sub(c),c.clone().sub(s)];for(let n=0;n<4;n++){let o=l[n],s=l[(n+1)%4];g.rod(e.clone().add(o).toArray(),t.clone().add(o).toArray(),.09,r);for(let t=0;t<i;t++)g.rod(e.clone().addScaledVector(a,t/i).add(t&1?o:s).toArray(),e.clone().addScaledVector(a,(t+1)/i).add(t&1?s:o).toArray(),.05,0xe09a00,{},5)}};_(new F(0,.8,0),new F(0,8.6,0),.55,7),_(new F(0,8.2,-2.6),new F(0,9.4,12.5),.42,12),g.box(1.7,1.5,1.7,i,{p:[0,8,-3]},.1),g.box(1.7,1.7,1.6,a,{p:[1.15,7,.9]},.1),g.box(1.3,.9,.1,0x9fe8ff,{p:[1.15,7.2,1.72],glow:.5},.03),g.rod([0,11,0],[0,9.4,12],.05,n),g.rod([0,11,0],[0,8.4,-3],.05,n),g.rod([0,8.6,0],[0,11,0],.1,r),g.ball(.2,0xff3a2a,{p:[0,9.95,12.5],glow:6},10),g.cyl(.5,.5,.3,n,{p:[0,9.1,12.5],r:[0,0,Math.PI/2]}),this.crane.add(l4(g.build())),this.crane.position.set(9.6,3,9.6);let v=new U;v.cyl(.62,.62,1.5,8029838,{r:[0,0,Math.PI/2],fn:(e,t,n,r)=>{Math.sin(t*40)>0&&r.multiplyScalar(.7)}},20);for(let e of[-1,1]){v.cyl(.9,.9,.12,i,{p:[e*.8,0,0],r:[0,0,Math.PI/2]},22);for(let t=0;t<5;t++)v.box(.14,.3,.16,r,{p:[e*.8,Math.cos(t/5*_0)*.6,Math.sin(t/5*_0)*.6],r:[t/5*_0,0,0]},.02)}this.drum=l4(v.build()),this.drum.position.set(0,1.5,1.35),this.crane.add(this.drum),this.g.add(this.crane),this.links=new cl(new U().add(new rd(.42,.13,8,18).scale(.72,1.25,1),0xb9c6cf).build(),r4,190),this.links.frustumCulled=!1,this.links.count=0,this.hook=l4(new U().cyl(.22,.3,.7,r,{p:[0,.5,0]}).add(new rd(.42,.13,8,18,4.4),0xcfd9df,{p:[0,-.25,0],r:[0,0,2.6]}).build()),this.bridge=l4(new ts),this.bridge.visible=!1,this.g.add(this.bridge);for(let e=0;e<10;e++){let t=new Si,n=new U;n.ball(.22,0xff6a3a,{p:[0,.24,0],s:[1.25,.65,1]},14);for(let e of[-1,1]){n.ball(.11,0xff8a5a,{p:[e*.3,.3,.2]},10),n.rod([e*.07,.34,.14],[e*.08,.5,.17],.014,0xff6a3a),n.ball(.045,0xffffff,{p:[e*.08,.52,.18]},8),n.ball(.024,1052688,{p:[e*.08,.52,.222]},6);for(let t=0;t<3;t++)n.rod([e*.2,.2,.1-t*.1],[e*.38,.02,.14-t*.14],.016,0xd8522a)}n.add(new Eu(.15,0),[0xff8a4a,0xffc531,8050687][e%3],{p:[0,.5,-.05],glow:.5}),t.add(l4(n.build())),t.visible=!1,this.g.add(t),this.crabs.push(t)}for(let e=0;e<5;e++){let t=new Si,r=new U;r.cyl(.5,.55,.16,n,{p:[0,.08,0]},20),r.cyl(.5,.5,.1,n,{p:[0,1.62,0]},20);for(let e=0;e<7;e++){let t=e*2.4;r.tube([[Math.cos(t)*.22,.15,Math.sin(t)*.22],[Math.cos(t+1)*.28,.7,Math.sin(t+1)*.28],[Math.cos(t+2)*.2,1.3,Math.sin(t+2)*.2]],.045,5234826,{glow:.9},8)}t.add(l4(r.build()));let i=new wc(new ru(.48,.48,1.45,20,1,!0),a4);i.position.y=.87,t.add(i),t.position.set(-9.3,3,-1.9+e*1.15),t.visible=!1,this.g.add(t),this.tanks.push(t)}let y=new U;for(let e=0;e<=8;e++)y.rod([e*.45-1.8,0,0],[e*.35-1.4,-2.6,.3],.018,0xf4ead2,{},4),y.rod([-1.8+e*.04,-e*.32,e*.035],[1.8-e*.04,-e*.32,e*.035],.018,0xf4ead2,{},4);y.rod([-2,0,0],[2,0,0],.06,t);for(let e=0;e<5;e++)y.ball(.12,[0xff8a4a,3525119,0xffd84a][e%3],{p:[-1.1+e*.5,-1-e%3*.5,.22],s:[.6,.8,1.9],r:[0,e,.5]},10);this.net=l4(y.build()),this.net.position.set(12.9,6.4,6.5),this.net.rotation.y=-Math.PI/2,this.net.visible=!1,this.g.add(this.net),this.boxes.push(s3(12.75,3.55,-7.9,.2,1.1,9.8),s3(-12.75,3.55,-7.9,.2,1.1,9.8),s3(12.75,3.55,8.4,.2,1.1,8.6),s3(-12.75,3.55,8.4,.2,1.1,8.6),s3(-7.9,3.55,12.75,9.6,1.1,.2),s3(7.9,3.55,12.75,9.6,1.1,.2))}setBridge(e){if(this.bridge.visible)return;u3[3].y=e;let t=new U;this.boxes.push(this.lid);for(let e=0;e<12;e++)t.box(6.1,.12,.44,e%4?0xb07a48:0xc98f58,{p:[0,2.93,1.27+e*.497]},.02);for(let e=0;e<3;e++){let n=u3[e],r=u3[e+1],i=Math.ceil(n.distanceTo(r)/.5),a=Math.atan2(r.y-n.y,Math.hypot(r.x-n.x,r.z-n.z));for(let e=0;e<i;e++){let o=n.clone().lerp(r,(e+.5)/i);t.box(.42,.1,2.2,e%6?0xb07a48:0xffb000,{p:[o.x,o.y-.05,o.z],r:[0,0,a]},.02)}for(let a of[-1,1])if(t.rod([n.x,n.y-.15,n.z+a],[r.x,r.y-.15,r.z+a],.07,3951189),e>0){t.rod([n.x,n.y+1,n.z+a*1.1],[r.x,r.y+1,r.z+a*1.1],.04,0xf4ead2);for(let e=0;e<=i;e+=5){let o=n.clone().lerp(r,Math.min(1,e/i));t.rod([o.x,o.y,o.z+a*1.1],[o.x,o.y+1,o.z+a*1.1],.035,0xd8433a)}}}this.bridge.geometry=t.build(),this.bridge.visible=!0}hideBridge(){this.bridge.visible=!1;let e=this.boxes.indexOf(this.lid);e>=0&&this.boxes.splice(e,1)}o=new xi;tip=new F;a=new F;b2=new F;update(e,t,n){let r=yy[Math.min(4,n.zone)],i=Math.atan2(r.x-this.crane.position.x,r.z-this.crane.position.z);this.craneYaw+=b0(this.craneYaw,i)*(1-Math.exp(-e*.8)),this.crane.rotation.y=this.craneYaw+Math.sin(t*.3)*.01,this.drum.rotation.x-=n.pull*e*3.5,this.crane.updateWorldMatrix(!0,!1),this.tip.set(0,8.7,12.5).applyMatrix4(this.crane.matrixWorld);let a=n.hang>0?this.b2.copy(r).setY(r.y+3.6+n.pull*Math.sin(t*31)*.06):this.b2.copy(this.tip).add(this.a.set(Math.sin(t*.8)*.2,-5.5,Math.cos(t*.7)*.2));n.hang>0&&n.hang<1&&a.lerp(this.a.copy(this.tip).setY(this.tip.y-5.5),1-n.hang);let o=this.tip.distanceTo(a),s=Math.min(190,Math.ceil(o/.82)),c=n.hang>0?(1-n.pull*.9)*Math.min(9,o*.1):0;for(let e=0;e<s;e++){let t=e/s,n=Math.sin(t*Math.PI)*c;this.o.position.lerpVectors(this.tip,a,t),this.o.position.y-=n,this.a.lerpVectors(this.tip,a,(e+1)/s),this.a.y-=Math.sin((e+1)/s*Math.PI)*c,this.o.up.set(0,0,1),this.o.lookAt(this.a),this.o.rotateX(Math.PI/2),this.o.rotateY((e&1)*Math.PI/2),this.o.updateMatrix(),this.links.setMatrixAt(e,this.o.matrix)}this.links.count=s,this.links.instanceMatrix.needsUpdate=!0,this.hook.position.copy(a),this.hook.visible=n.hang<1;for(let r of[`kralle`,`miez`,`pelle`]){let i=this.npcs[r],a=t*1.7+r.length;i.g.position.y=.28+Math.sin(a)*.018,i.head.rotation.z=Math.sin(a*.6)*.05,n.look&&(this.a.copy(n.look),i.g.worldToLocal(this.a),i.head.rotation.y=y0(i.head.rotation.y,B(Math.atan2(this.a.x,this.a.z),-.9,.9),5,e),i.head.rotation.x=y0(i.head.rotation.x,B((1.9-this.a.y)*.12,-.2,.3),5,e));let o=this.talking[r]||0;this.talking[r]=Math.max(0,o-e),i.mouth.scale.y=o>0?.4+Math.abs(Math.sin(t*17))*1.4:.25,i.arm.rotation.x=o>0?-.9+Math.sin(t*9)*.4:Math.sin(a*.8)*.1,i.arm.rotation.z=(i.arm.position.x>0?1:-1)*.2,i.tail&&(i.tail.rotation.y=Math.sin(a*.9)*.35)}let l=Math.min(10,Math.ceil((n.ups.krabben||0)/2));this.crabs.forEach((e,n)=>{if(e.visible=n<l,!e.visible)return;let r=(t*.045+n/10)%1*34,i,a;r<11?(i=5.5-r,a=-3.2):r<17?(i=-5.5,a=-3.2+(r-11)*1.8):r<28?(i=-5.5+(r-17),a=7.9):(i=5.5,a=7.9-(r-28)*1.85),e.position.set(i+Math.sin(n*7)*.4,3+Math.abs(Math.sin(t*11+n))*.05,a+Math.cos(n*5)*.4),e.rotation.y=r<11||r>17&&r<28?0:Math.PI/2,e.rotation.z=Math.sin(t*11+n)*.07}),this.tanks.forEach((e,t)=>e.visible=(n.ups.farm||0)>t*4),this.net.visible=(n.ups.netz||0)>0,this.net.rotation.x=Math.sin(t*.9)*.05}},f3=(e=0,t=0,n=0)=>new F(e,t,n),p3=new xi,m3=f3(),h3=f3(),g3=new L,_3=new L(1,1,1),v3=new L(2.4,1.6,.35),y3=[[[`tang`,54,.7,1.35,{gap:4}],[`gras`,260,.8,1.8],[`ast`,90,.6,1.5],[`hirn`,50,.5,1.5],[`rohr`,60,.6,1.5],[`faecher`,60,.6,1.4],[`anemone`,70,.7,1.4],[`stern`,60,.7,1.4],[`stein`,60,.4,1.6]],[[`tang`,26,.6,1.1,{v1:.3}],[`gras`,150,.8,1.6],[`kelch`,90,.6,1.7],[`rohr`,60,.8,1.8],[`faecher`,60,.8,1.9],[`anemone`,80,.8,1.8],[`leucht`,60,.6,1.4],[`stein`,60,.4,1.8]],[[`leucht`,150,.7,2.1],[`kelch`,40,.8,1.6],[`anemone`,90,.8,1.9],[`rippe`,5,.9,1.7,{gap:25}],[`stein`,80,.5,2.2],[`wurm`,30,.7,1.2,{v0:.6}]],[[`schlotturm`,34,.7,1.9,{gap:7}],[`wurm`,110,.8,1.8],[`stein`,100,.5,2.2],[`leucht`,30,.6,1.2,{v1:.3}],[`rippe`,5,1,1.8,{gap:25}]],[[`dorn`,150,.7,2.2],[`kelch`,50,.8,2],[`rippe`,11,1.2,2.6,{gap:18}],[`anemone`,80,1,2.2],[`stein`,80,.6,2.4]]],b3={leucht:[3528959,9,1],kelch:[5932799,8,.8],schlotturm:[0xff7a1a,15,2.2],dorn:[0xd04dff,9,.9],anemone:[6160326,5,.4]},x3=class{gfx;scene;rig;water=new m2;puffs=new g2;rays;mobs=new Map;level=0;mobMesh=[];anim=[];deco=[];glows=[];near=[];nearT=0;nodeMesh=[];wob=new Map;nodes;slot=[];plugs=[];crust;crustAt=[];crustShown=-1;chests=new Map;sacks=new Map;bits;bit=[];bi=0;flyers=[];pieceG={};schools=[];schoolM;schoolA;flash={p:f3(),k:0,c:new L(1,.6,.3)};swirl;home;homePos=f3();constructor(e){this.gfx=e,this.scene=e.scene}async build(e,t,n){await by(e=>n(e*.8));let r=await n2(c2(new md({roughness:.96}),{terrain:!0,gloss:.1}),e=>n(e*.8));this.scene.add(r),this.nodes=e();let i=h2(),a=e=>this.gfx.pxUniforms.push(e.material.uniforms.uPx);a(i),a(this.puffs.mesh),this.rays=function(){let e=new tp,t=new ed(1,1,1,8);e.index=t.index,e.setAttribute(`position`,t.attributes.position),e.setAttribute(`uv`,t.attributes.uv);let n=new Float32Array(66),r=x0(8);for(let e=0;e<66;e++)n[e]=r();e.setAttribute(`aR`,new el(n,3)),e.instanceCount=22;let i=new wc(e,new fd({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:a2,vertexShader:`attribute vec3 aR; uniform float uTime, uLevel; uniform vec3 uSun; varying vec2 vU; varying float vK; varying vec3 vP; void main(){ vec2 bx = vec2(90.); vec2 c = mod(aR.xy * bx - cameraPosition.xz, bx) - bx * .5 + cameraPosition.xz; vec3 top = vec3(c.x, uLevel, c.y); vec3 dir = -normalize(uSun * vec3(1.4, 1., 1.4)); float len = 46. + aR.z * 26.; vec3 ctr = top + dir * len * (1. - uv.y); vec3 side = normalize(cross(dir, ctr - cameraPosition)); float wd = (1.2 + aR.z * 4.) * (1. + (1. - uv.y) * 1.3); vec3 w = ctr + side * position.x * wd; vU = uv; vP = w; vK = (.5 + .5 * sin(uTime * (.3 + aR.x * .5) + aR.y * 40.)) * smoothstep(45., 22., distance(c, cameraPosition.xz)) * smoothstep(2., 9., distance(c, cameraPosition.xz)); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`,fragmentShader:`varying vec2 vU; varying float vK; varying vec3 vP; ${o2} void main(){ float e = smoothstep(0., .5, vU.x) * smoothstep(1., .5, vU.x); float n = texture2D(uNoise, vec2(vU.x * .35 + vK, uTime * .02)).r; float a = e * e * vK * pow(clamp(vU.y, 0., 1.), 1.6) * (.4 + n) * uPit; a *= smoothstep(0., 3., uLevel - cameraPosition.y) * exp(-(uLevel - cameraPosition.y) / 38.); gl_FragColor = vec4(mix(uWater, vec3(.8, 1., .9), .45) * a * .17, 1.); }`}));return i.frustumCulled=!1,i.renderOrder=7,i}(),this.rig=new d3,this.scene.add(function(){let e=new fd({side:1,depthWrite:!1,uniforms:a2,vertexShader:`varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 vD; ${o2}${p2} void main(){ vec3 d = normalize(vD); vec3 c = skyCol(d, uSun, uTime, uNoise);
      float dep = uLevel - cameraPosition.y; if (dep > 0.) { float path = d.y > .01 ? dep / d.y : 400.; float k = exp(-path * uDen * 1.1); c = mix(waterCol(d), c * .8 * exp(-path * uAbs), k); }
      else if (d.y < 0.) c = mix(c, uAir, .6); gl_FragColor = vec4(c, 1.); }`}),t=new wc(new nd(500,24,16),e);return t.frustumCulled=!1,t.renderOrder=-10,t}(),this.water.mesh,i,this.rays,this.puffs.mesh,this.rig.g,this.rig.links,this.rig.hook),n(.85),await new Promise(e=>setTimeout(e)),this.gfx.resize(),this.buildDeco(),n(.92),await new Promise(e=>setTimeout(e)),this.buildNodes(),this.buildMobs(),this.buildPlugs();for(let e of t()){let t=E4();t.position.copy(e.p),t.rotation.y=e.yaw,t.scale.setScalar(1.25),this.scene.add(t),this.chests.set(e.id,{g:t,open:0,p:e.p}),this.glows.push({p:e.p.clone().add(f3(0,1.4,0)),c:new L(0xffc34a),r:7,k:.7})}this.bits=new cl(new Eu(1,0),c2(new md({roughness:.8,flatShading:!0}),{}),160),this.bits.frustumCulled=!1;for(let e=0;e<160;e++)this.bit.push({p:f3(),v:f3(),r:f3(),l:0,s:0}),this.bits.setColorAt(e,_3);this.scene.add(this.bits),this.buildHome(),n(1)}buildDeco(){let e=x0(404),t=new L;for(let n=0;n<5;n++)y3[n].forEach(([r,i,a,o,s],c)=>{let l=r2(n,i,500+c*13,{slope:r===`tang`?.78:.6,...s}),u=S4[r]();for(let i=0;i<3;i++){let s=l.filter(e=>Math.min(2,Math.floor(e.v*3))===i);if(!s.length)continue;let c=new cl(u,C4,s.length);s.forEach((i,s)=>{let l=V(a,o,e());p3.position.copy(i.p).addScaledVector(i.n,-.08),p3.up.set(0,1,0),p3.quaternion.setFromUnitVectors(p3.up,m3.copy(i.n).lerp(p3.up,r===`tang`||r===`gras`?.85:.35).normalize()),p3.rotateY(e()*_0),p3.scale.set(l,l*V(.85,1.2,e()),l),p3.updateMatrix(),c.setMatrixAt(s,p3.matrix),t.setHSL(e(),.35,.72+e()*.2),c.setColorAt(s,r===`stein`?t.set([0xa09088,8028336,5269642,6969928,5783664][n]):t);let u=b3[r];u&&e()<.6&&this.glows.push({p:i.p.clone().addScaledVector(i.n,1.6*l),c:new L(u[0]),r:u[1]*Math.sqrt(l),k:u[2]})}),c.computeBoundingSphere(),c.castShadow=n===0&&r!==`gras`,this.scene.add(c),this.deco.push({m:c,c:c.boundingSphere.center.clone(),zone:n})}});let n=_4(`kasper`);this.schoolA=new el(new Float32Array(360),4),n.setAttribute(`aAnim`,this.schoolA),this.schoolM=new cl(n,o4,90),this.schoolM.frustumCulled=!1;for(let e=0;e<90;e++)this.schoolM.setColorAt(e,_3);this.scene.add(this.schoolM);for(let e=0;e<5;e++)this.schools.push({c:f3(0,999,0),g:f3(),n:18})}buildNodes(){for(let e=0;e<15;e++){let t=new cl(e<10?y4(vv[e].color,e):b4(e-10),e<10?r4:w4,40);t.count=0,t.frustumCulled=!1,t.castShadow=e<2,this.scene.add(t),this.nodeMesh.push(t),this.slot.push([])}this.syncNodes()}nodeMat(e,t=1,n=0){let r=this.nodes[e],i=e*7.31%_0,a=(r.kind?1.25:[1.15,1.35][r.t%2]*(1+e*3.7%1*.25))*t;return p3.up.set(0,1,0),p3.position.copy(r.spot.p).addScaledVector(r.spot.n,r.kind?-.05:.15),p3.quaternion.setFromUnitVectors(p3.up,m3.copy(r.spot.n).lerp(p3.up,r.kind?.7:.2).normalize()),p3.rotateY(i),n&&(p3.rotateX(Math.sin(n*40)*n*.22),p3.rotateZ(Math.cos(n*33)*n*.22)),p3.scale.setScalar(a*(r.kind?1:.72+.28*r.hp)),p3.updateMatrix(),p3.matrix}syncNodes(){this.slot.forEach(e=>e.length=0),this.nodes.forEach((e,t)=>{e.t>=0&&this.slot[e.t].push(t)}),this.slot.forEach((e,t)=>{let n=this.nodeMesh[t];e.slice(0,40).forEach((e,t)=>n.setMatrixAt(t,this.nodeMat(e))),n.count=Math.min(40,e.length),n.instanceMatrix.needsUpdate=!0})}hitNode(e){this.wob.set(e,1)}buildMobs(){for(let e of hv){let t=_4(e.id),n=new el(new Float32Array(128),4);n.setUsage(on),t.setAttribute(`aAnim`,n);let r=new cl(t,v4(e.id),32);r.count=0,r.frustumCulled=!1;for(let e=0;e<32;e++)r.setColorAt(e,_3);this.scene.add(r),this.mobMesh.push(r),this.anim.push(n)}}buildPlugs(){let e=function(){let e=new U;return e.cyl(6.2,5.3,2.4,0xd8323a,{p:[0,.3,0],fn:(e,t,n,r)=>{Math.sin(Math.atan2(n,e)*24)>.8&&r.multiplyScalar(.8)}},48),e.torus(5.75,.55,0xe8484e,{p:[0,1.5,0],r:[Math.PI/2,0,0]}),e.cyl(5.3,5.3,.2,0xb8242c,{p:[0,1.52,0]},48),e.cyl(1.5,1.9,.8,0xe8edf0,{p:[0,1.8,0]},24),e.torus(1.25,.28,0xdfe6ea,{p:[0,3.1,0]}),e.build()}(),t=function(){let e=new U;e.torus(6.7,.62,0xe8eef2,{r:[Math.PI/2,0,0],p:[0,.35,0]});for(let t=0;t<12;t++){let n=t/12*_0;e.cyl(.3,.3,.3,0x9fb0ba,{p:[Math.cos(n)*6.75,.95,Math.sin(n)*6.75]},6)}return e.build()}(),n=new wc(new nu(6.3,40).rotateX(-Math.PI/2),new oc({color:66051}));yy.forEach((r,i)=>{let a=new Si;a.position.copy(r),a.add(l4(t));let o=l4(e);a.add(o);let s=new Si,c=new U;for(let e=-4;e<=4;e++)c.box(.34,.26,2*Math.sqrt(36-(e*1.3)**2),0xb9c6cf,{p:[e*1.3,.55,0]},.05);c.box(12,.22,.5,0x9fb0ba,{p:[0,.5,0]},.05),s.add(n.clone(),l4(c.build())),s.children[0].position.y=.3,s.visible=!1,a.add(s),a.userData={pl:o,h:s},this.scene.add(a),this.plugs.push(a),this.glows.push({p:r.clone().add(f3(0,6,0)),c:new L([0xffffff,0x9fb8ff,8257520,0xffb060,0xff70f0][i]),r:15,k:.7})});let r=x0(9);for(let e=0;e<46;e++){let t=e*2.4,n=6.6*Math.sqrt((e+.5)/46);this.crustAt.push({p:f3(Math.cos(t)*n,1.6+(1-n/7)*1.5+r()*.5,Math.sin(t)*n),r:new ni(r()*.6,r()*6,r()*.6),s:1.25+r()*.9})}this.crust=new cl(T4(),r4,46),this.crust.frustumCulled=!1,this.scene.add(this.crust),this.swirl=new Si;let i=new fd({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:a2,vertexShader:`varying vec2 vU; varying float vH; void main(){ vU = uv; vH = position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 vU; uniform float uTime; uniform sampler2D uNoise; uniform vec3 uWater; void main(){ float n = texture2D(uNoise, vec2(vU.x * 2. + vU.y * 1.4 + uTime * .9, vU.y * .7 + uTime * .5)).r; float a = smoothstep(.45, .8, n) * smoothstep(0., .2, vU.y) * smoothstep(1., .7, vU.y); gl_FragColor = vec4((uWater * 1.4 + .25) * a * .8, 1.); }`});for(let e of[1,.7]){let t=new wc(new ru(15*e,4.5*e,34,40,12,!0).translate(0,17,0),i);this.swirl.add(t)}this.swirl.visible=!1,this.scene.add(this.swirl)}buildHome(){let e=Math.cos(.07)*99,t=Math.sin(.07)*99,n=-2;for(;n>-16&&Ty(e,n,t)>.05;)n-=.1;this.homePos.set(e,n,t);let r=new Si,i=new U;for(let e of[-1,1])i.box(.5,6,.5,0xf4ead2,{p:[e*3,3,0]});i.box(7,.5,.6,0xffb000,{p:[0,6.1,0]}),i.box(1.4,2.7,1.4,0xd8433a,{p:[4.6,1.35,1.2]},.08),i.box(1.05,1.7,.1,0xbfefff,{p:[4.6,1.6,1.92],glow:.5},.03),i.box(1.5,.3,1.5,0xb8322c,{p:[4.6,2.85,1.2]});for(let e=0;e<26;e++){let t=e/25;i.ball(.13,[0xffd27a,0xff8f6a,9431295][e%3],{p:[V(-2.9,2.9,t),5.6-Math.sin(t*Math.PI)*.7,.35],glow:2.5},8)}i.cyl(1.5,1.5,.03,0xc9a070,{p:[0,.03,1.2],s:[1,1,.6]}),r.add(l4(i.build()));let a=n3(z(`ZUHAUSE`,`HOME`),5.6,1.3,{bg:`#ffb000`,lit:.4});a.position.set(0,7,.1),r.add(a),r.position.copy(this.homePos),r.rotation.y=-Math.PI/2-.07,this.scene.add(r),this.home=r}shatter(e,t,n,r=5,i=.3){g3.set(n);for(let n=0;n<t;n++){let t=this.bi=(this.bi+1)%160,n=this.bit[t];n.p.copy(e).add(m3.set(Math.random()-.5,Math.random()*.6,Math.random()-.5)),n.v.set(Math.random()-.5,Math.random()*.9,Math.random()-.5).normalize().multiplyScalar(r*(.4+Math.random())),n.r.set(Math.random()*6,Math.random()*6,Math.random()*6),n.l=.8+Math.random()*1.1,n.s=i*(.35+Math.random()*.8),this.bits.setColorAt(t,g3)}this.bits.instanceColor.needsUpdate=!0}fly(e,t,n,r=0,i){let a=e.replace(`*`,``),o=_v[a],s=this.pieceG[a];s||(o.cat===`fish`?(s=_4(a)).setAttribute(`aAnim`,new el(new Float32Array([0,.6,0,.1]),4)):s=new U().add(o.cat===`ore`?new Eu(.19,0):new nd(.17,10,8),o.color,{glow:.7}).build(),this.pieceG[a]=s);let c=o.cat===`fish`?(()=>{let e=new cl(s,v4(a),1);return e.setMatrixAt(0,new yr),e.frustumCulled=!1,e})():new wc(s,r4);c.position.copy(t),c.scale.setScalar(o.cat===`fish`?Math.min(1.3,hv.find(e=>e.id===a).size):1),this.scene.add(c),this.flyers.push({m:c,from:t.clone(),to:n,t:-r,d:.42,done:i})}pop(e){let t=this.plugs[e],n=h3.copy(t.position).setY(t.position.y+2);this.puffs.burst(0,n,180,22,.5,3),this.puffs.burst(2,n,40,16,2.5,2.5,0xffffff),this.shatter(n,60,0xb8a78e,16,.8),this.flash.p.copy(n),this.flash.k=3,this.flash.c.set(1,1,1)}setMobs(e){let t=new Set;for(let[n,r,i,a,o,s,c,l,u,d,f]of e){t.add(n);let e=this.mobs.get(n);e||this.mobs.set(n,e={id:n,s:r,p:f3(i,a,o),tp:f3(i,a,o),yaw:s,ty:s,pitch:c,tpi:c,st:l,hp:u,gold:!!d,ph:Math.random()*9,flash:0,bend:.2,tm:f,v:f3()}),e.v.set(i,a,o).sub(e.tp).multiplyScalar(10),e.v.lengthSq()>900&&e.v.set(0,0,0),e.tp.set(i,a,o),e.ty=s,e.tpi=c,e.st=l,e.hp=u,e.tm=f}for(let e of this.mobs.keys())t.has(e)||this.mobs.delete(e)}setPlug(e,t,n){this.plugs.forEach((r,i)=>{let{pl:a,h:o}=r.userData,s=i<e.pulled||i===e.pulled&&e.phase===3;if(o.visible=s,s)a.position.x=y0(a.position.x,11.5,1.2,t),a.position.y=y0(a.position.y,3.4,1.2,t),a.rotation.z=y0(a.rotation.z,-1.15,1.2,t);else{let t=i===e.pulled&&e.phase===2?e.prog:0;a.position.set(t?Math.sin(n*47)*.07*t:0,t*.9,t?Math.cos(n*41)*.07*t:0),a.rotation.z=t?Math.sin(n*9)*.035*t:0}});let r=e.pulled>=5||e.phase>0?0:Math.ceil(46*e.crust);if(r!==this.crustShown||this.crust.userData.z!==e.pulled){let t=this.crust.userData.z===e.pulled&&r<this.crustShown,n=yy[Math.min(4,e.pulled)];if(t)for(let e=r;e<Math.min(46,this.crustShown);e++)h3.copy(n).add(this.crustAt[e].p),this.shatter(h3,5,0xb8a78e,6,.5),this.puffs.burst(2,h3,3,3,1.2,1,0xd8c8a8);this.crustShown=r,this.crust.userData.z=e.pulled;for(let e=0;e<r;e++){let t=this.crustAt[e];p3.position.copy(n).add(t.p),p3.rotation.copy(t.r),p3.scale.setScalar(t.s),p3.updateMatrix(),this.crust.setMatrixAt(e,p3.matrix)}this.crust.count=r,this.crust.instanceMatrix.needsUpdate=!0,this.crust.visible=r>0}this.swirl.visible=e.phase===3,e.phase===3&&(this.swirl.position.copy(yy[e.pulled]),this.swirl.scale.y=B((this.level-yy[e.pulled].y)/34,.05,1.3))}update(e,t,n,r){a2.uTime.value=t,this.water.update(this.level),this.rays.visible=n.y<this.level&&this.level-n.y<60,this.puffs.update(e,this.level);for(let e of this.deco)e.m.visible=e.c.distanceTo(n)-e.m.boundingSphere.radius<(n.y>this.level?170:95);this.nodeMesh.forEach((e,t)=>e.visible=e.count>0&&Math.abs((t<10?t>>1:t-10)-r)<2);for(let[t,n]of this.wob){let r=this.nodes[t],i=r.t<0?-1:this.slot[r.t].indexOf(t);if(i<0){this.wob.delete(t);continue}let a=Math.max(0,n-e*3.4);this.nodeMesh[r.t].setMatrixAt(i,this.nodeMat(t,1-Math.sin(a*3.14)*.06,a)),this.nodeMesh[r.t].instanceMatrix.needsUpdate=!0,a<=0?this.wob.delete(t):this.wob.set(t,a)}let i=hv.map(()=>0);for(let n of this.mobs.values()){let r=hv[n.s];n.tp.addScaledVector(n.v,e*.8),n.p.lerp(n.tp,1-Math.exp(-e*11)),n.yaw+=b0(n.yaw,n.ty)*(1-Math.exp(-e*9)),n.pitch=y0(n.pitch,n.tpi,8,e),n.flash=Math.max(0,n.flash-e*6);let a=n.v.length(),o=i[n.s]++;if(o>=32)continue;n.ph+=e*(r.ai===`arm`?1.4:r.ai===`jelly`?2.4:3+a*(2.2/Math.sqrt(r.size)));let s=.55+Math.min(1,a*.09),c=r.size;if(r.ai===`arm`){n.tm+=e;let r=n.st===1?-.75:n.st===2?1.35:.22+Math.sin(t*.9+n.id)*.2;n.bend=y0(n.bend,r,n.st===2?17:4,e),s=n.bend}r.ai===`puff`&&(n.bend=y0(n.bend,+!!n.st,7,e),c*=1+n.bend*.75),p3.position.copy(n.p),p3.rotation.set(n.pitch,n.yaw,0,`YXZ`),p3.scale.setScalar(c),r.ai===`arm`&&p3.scale.set(c*1.25,c,c*1.25),p3.updateMatrix(),this.mobMesh[n.s].setMatrixAt(o,p3.matrix),this.mobMesh[n.s].setColorAt(o,n.gold?v3:_3),this.anim[n.s].setXYZW(o,n.ph,s,n.flash*.9+(n.st===2&&r.mon||n.st===1&&r.ai===`arm`?.1+.1*Math.sin(t*24):0),n.gold?.35:0),n.gold&&Math.random()<e*14&&this.puffs.add(1,n.p.x+(Math.random()-.5),n.p.y+(Math.random()-.5),n.p.z+(Math.random()-.5),0,.5,0,.12,.9,0xffd23d)}this.mobMesh.forEach((e,t)=>{e.count=Math.min(32,i[t]),e.count&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0,this.anim[t].needsUpdate=!0)});let a=n.y<this.level;if(this.schoolM.visible=a,a){let i=0;this.schools.forEach((a,o)=>{if(a.c.distanceTo(n)>60||a.c.y>this.level-2)for(let e=0;e<8;e++){let e=Math.random()*_0,t=24+Math.random()*18;if(a.c.set(n.x+Math.cos(e)*t,Math.min(this.level-4,n.y+(Math.random()-.5)*14),n.z+Math.sin(e)*t),Ty(a.c.x,a.c.y,a.c.z)>4){a.g.copy(a.c);break}a.c.y=999}if(a.g.distanceTo(a.c)<3)for(let e=0;e<5&&(a.g.copy(a.c).add(m3.set(Math.random()-.5,(Math.random()-.5)*.3,Math.random()-.5).multiplyScalar(34)),!(Ty(a.g.x,a.g.y,a.g.z)>4&&a.g.y<this.level-3));e++)a.g.copy(a.c);m3.copy(a.g).sub(a.c);let s=m3.length()||1;m3.multiplyScalar(e*2.6/s),a.c.add(m3),a.c.distanceTo(n)<5&&a.c.addScaledVector(h3.copy(a.c).sub(n).normalize(),e*8);let c=Math.atan2(m3.x,m3.z);for(let e=0;e<a.n;e++,i++){let n=e*2.4+o,s=.7+e%6*.45;p3.position.set(a.c.x+Math.cos(n+t*.25)*s,a.c.y+Math.sin(e*1.7+t*.8)*1.1,a.c.z+Math.sin(n+t*.25)*s),p3.rotation.set(0,c+Math.sin(t*1.3+e)*.3,0),p3.scale.setScalar(.32+e%4*.06),p3.updateMatrix(),this.schoolM.setMatrixAt(i,p3.matrix),this.schoolA.setXYZW(i,t*12+e,1,0,r>1?.5:0),this.schoolM.setColorAt(i,g3.setHSL((o*.21+r*.13)%1,.8,r>1?.7:.62))}}),this.schoolM.instanceMatrix.needsUpdate=this.schoolA.needsUpdate=this.schoolM.instanceColor.needsUpdate=!0}for(let t=0;t<160;t++){let n=this.bit[t];if(n.l>0){n.l-=e;let t=n.p.y<this.level;if(n.v.multiplyScalar(Math.exp(-e*(t?1.9:.3))),n.v.y-=e*(t?3:16),n.p.addScaledVector(n.v,e),Ty(n.p.x,n.p.y,n.p.z)<.1){Ey(n.p.x,n.p.y,n.p.z,m3);let e=n.v.dot(m3);e<0&&n.v.addScaledVector(m3,-1.4*e)}p3.position.copy(n.p),p3.rotation.set(n.r.x+n.l*4,n.r.y+n.l*3,n.r.z),p3.scale.setScalar(n.s*B(n.l*3))}else p3.scale.setScalar(0);p3.updateMatrix(),this.bits.setMatrixAt(t,p3.matrix)}this.bits.instanceMatrix.needsUpdate=!0;for(let t of[...this.flyers]){if(t.t+=e,t.t<0){t.m.visible=!1;continue}t.m.visible=!0;let n=B(t.t/t.d),r=n*n;t.m.position.lerpVectors(t.from,t.to(),r),t.m.position.y+=Math.sin(n*Math.PI)*.8,t.m.rotation.y+=e*9,t.m.scale.multiplyScalar(1-e*n*3),n>=1&&(this.scene.remove(t.m),this.flyers.splice(this.flyers.indexOf(t),1),t.done?.())}for(let t of this.chests.values()){let n=t.g.userData.lid;n.rotation.x=y0(n.rotation.x,t.open?-1.9:0,5,e)}for(let n of this.sacks.values())n.rotation.y+=e,n.position.y+=Math.sin(t*2)*e*.15;(this.nearT-=e)<=0&&(this.nearT=.25,this.near=this.glows.filter(e=>e.p.distanceToSquared(n)<2700).sort((e,t)=>e.p.distanceToSquared(n)-t.p.distanceToSquared(n)).slice(0,7));for(let e=0;e<10;e++)a2.uPP.value[e].w=1,a2.uPC.value[e].set(0,0,0);if(this.near.forEach((e,t)=>{let r=e.k*v0(52,30,e.p.distanceTo(n));a2.uPP.value[t].set(e.p.x,e.p.y,e.p.z,e.r),a2.uPC.value[t].set(e.c.r,e.c.g,e.c.b).multiplyScalar(r)}),this.flash.k=Math.max(0,this.flash.k-e*4),this.flash.k>0){let e=this.flash;a2.uPP.value[9].set(e.p.x,e.p.y,e.p.z,34),a2.uPC.value[9].set(e.c.r,e.c.g,e.c.b).multiplyScalar(e.k*4)}let o=7;for(let e of this.mobs.values())o<9&&(hv[e.s].id===`angler`||e.gold)&&(a2.uPP.value[o].set(e.p.x+Math.sin(e.yaw)*2.3,e.p.y+1.5,e.p.z+Math.cos(e.yaw)*2.3,9),e.gold?a2.uPC.value[o].set(1.4,.9,.2):a2.uPC.value[o].set(.5,1.3,1.1),o++)}dry(e,t){return vy(_y(e,t))>this.level}},S3=()=>new F,C3=S3(),w3=S3(),T3=S3(),E3=S3(),e6=1.62,t6=class{boxes;p=S3();v=S3();yaw=0;pitch=0;swim=!1;ground=!1;hp=100;o2=50;ok=!0;ko=0;bag={};safe=0;run=!1;out=0;stepT=0;bob=0;depth=0;over=0;climb=0;cf=S3();ct=S3();canClimb=!1;onRig=!1;deepest=0;landed=0;walked=0;on=()=>{};constructor(e){this.boxes=e}spawn(e){this.p.copy(l3),this.p.y+=e+e6+.05,this.v.set(0,0,0),this.yaw=-.12,this.pitch=-.12,this.swim=!1,this.ok=!0,this.ko=0,this.climb=0,this.safe=2}get load(){let e=0;for(let t in this.bag)e+=this.bag[t]*_v[t.replace(`*`,``)].w;return e}worth(e){let t=0;for(let e in this.bag)t+=this.bag[e]*_v[e.replace(`*`,``)].val*(e[0]===`*`?10:1);return t*e}dir(e){let t=Math.cos(this.pitch);return e.set(-Math.sin(this.yaw)*t,Math.sin(this.pitch),-Math.cos(this.yaw)*t)}hurt(e,t,n){return!this.ok||this.safe>0?!1:(this.hp-=e,this.safe=.55,this.out=0,t&&(C3.copy(this.p).sub(t).normalize(),this.v.addScaledVector(C3,this.swim?9:4),this.swim||(this.v.y+=2.5)),!0)}update(e,t,n,r,i,a){let o=H(i,`luft`),s=H(i,`herz`),c=this.p.y-n,l=Math.abs(this.p.x)<13.4&&Math.abs(this.p.z)<13.4;if(this.safe-=e,this.out+=e,this.canClimb=!1,r&&l&&!this.swim&&c>2.4&&(this.p.y+=r),this.climb>0){this.climb=Math.max(0,this.climb-e*2.1);let t=1-this.climb,r=t*t*(3-2*t);return this.p.lerpVectors(this.cf,this.ct,r),this.p.y=V(this.cf.y,this.ct.y+n,Math.min(1,r*1.35))+Math.sin(t*3.14)*.5,this.climb===0&&(this.swim=!1,this.v.set(0,0,0),this.on(`step`)),this.vitals(e,n,i,o,s,a)}if(!this.ok){this.v.multiplyScalar(Math.exp(-e*1.5)),this.swim&&this.p.y<n-1.2&&(this.v.y+=e*.25),this.p.addScaledVector(this.v,e),this.collideSwim(n),this.ko+=e;return}if(T3.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),E3.set(-T3.z,0,T3.x),this.run=t.run&&(t.x!==0||t.z!==0),this.swim){let r=6.3*H(i,`flossen`)*(this.run?1.45:1);this.dir(C3);let o=w3.set(0,0,0).addScaledVector(C3,t.z).addScaledVector(E3,t.x);t.up&&(o.y+=.9),t.down&&(o.y-=.9);let s=o.length();s>1&&o.divideScalar(s),o.multiplyScalar(r);let c=1-Math.exp(-e*(s?3.6:1.9));if(this.v.lerp(o,c),a.phase===3&&a.pulled<5){let t=yy[a.pulled],n=Math.hypot(t.x-this.p.x,t.z-this.p.z);if(n<60&&n>9){let r=7*(1-n/60)*e;this.v.x+=(t.x-this.p.x)/n*r-(t.z-this.p.z)/n*r,this.v.z+=(t.z-this.p.z)/n*r+(t.x-this.p.x)/n*r}}this.p.addScaledVector(this.v,e);let u=n+.22;if(this.p.y>u&&(this.p.y=y0(this.p.y,u,9,e),this.p.y>u+1.2?this.v.y-=20*e:this.v.y=Math.min(this.v.y,0)),this.collideSwim(n),this.p.y>n-1.3){let e=Math.abs(this.p.x)<3.4&&Math.abs(this.p.z-4)<3.4,r=!e&&Math.max(Math.abs(this.p.x),Math.abs(this.p.z))<15.6&&Math.max(Math.abs(this.p.x),Math.abs(this.p.z))>10.8;if((e||r)&&(this.canClimb=!0,t.up&&this.p.y>n-.7&&this.vault(e)),!l){C3.set(this.p.x,this.p.y,this.p.z);let e=0;for(;e<1.62&&Ty(C3.x,C3.y-e,C3.z)>.06;)e+=.12;e<1.5&&(this.swim=!1,this.v.y=0,this.on(`step`))}}}else{let r=(this.run?9.4:6)*(a.pulled>=5?1.45:1),i=w3.set(0,0,0).addScaledVector(T3,t.z).addScaledVector(E3,t.x),o=i.length();o>1&&i.divideScalar(o),i.multiplyScalar(r);let s=1-Math.exp(-e*(this.ground?12:3));this.v.x=V(this.v.x,i.x,s),this.v.z=V(this.v.z,i.z,s),this.v.y=Math.max(-38,this.v.y-21*e),t.up&&this.ground&&(this.v.y=7.8,this.ground=!1,this.on(`jump`));let c=this.v.y,l=this.ground;this.ground=!1,this.moveBoxes(e,n),this.collideWalk(),this.bridge(n,a.pulled),this.ground&&!l&&c<-7&&(this.landed=Math.min(1,-c/22),this.on(`land`,-c)),this.landed=y0(this.landed,0,7,e),this.ground&&o>.1&&(this.bob+=e*(this.run?13:10),this.stepT-=e*(this.run?1.45:1),this.walked+=e*r,this.stepT<=0&&(this.stepT=.36,this.on(`step`))),a.pulled>=5&&this.p.y<n+2.4&&Math.max(Math.abs(this.p.x),Math.abs(this.p.z))<16&&(this.canClimb=!0,t.up&&this.vault(!1)),this.p.y<n-.12&&(this.swim=!0,this.on(`splash`,-this.v.y),this.v.y*=.45,this.v.x*=.8,this.v.z*=.8)}let u=Math.hypot(this.p.x,this.p.z);u>113&&(this.p.x*=113/u,this.p.z*=113/u),this.p.y>-260&&this.p.y===this.p.y||this.spawn(n),this.onRig=!this.swim&&l&&this.p.y-n>2,this.vitals(e,n,i,o,s,a)}vault(e){if(this.cf.copy(this.p),e)3-Math.abs(this.p.x)<3-Math.abs(this.p.z-4)?this.ct.set(Math.sign(this.p.x||1)*3.9,0,B(this.p.z,1.5,6.5)):this.ct.set(B(this.p.x,-2.4,2.4),0,this.p.z>4?8:0);else{let e=Math.abs(this.p.x)>Math.abs(this.p.z);this.ct.set(e?Math.sign(this.p.x)*7.4:B(this.p.x,-7,7),0,e?B(this.p.z,-3,7):this.p.z>0?9.8:-5.6)}this.ct.y=3+e6+.03,this.climb=1,this.on(`climb`)}vitals(e,t,n,r,i,a){let o=this.p.y<t-.1,s=Math.max(0,sv(this.p.y)-sv(t));this.depth=s;let c=H(n,`anzug`);this.over=o?Math.max(0,(s-c)/c):0,o&&(this.deepest=Math.max(this.deepest,s)),o?a.phase!==3&&(this.o2-=e*(this.run?1.9:1)):this.o2=Math.min(r,this.o2+e*r*.6),this.o2<=0&&(this.o2=0,this.hp-=i*.13*e,this.out=0),this.over>0&&a.phase!==3&&(this.hp-=e*i*(.05+this.over*.5),this.out=0),(this.out>5||this.onRig)&&(this.hp=Math.min(i,this.hp+e*i*(this.onRig?.3:.05))),this.hp=Math.min(this.hp,i),this.hp<=0&&this.ok&&(this.hp=0,this.ok=!1,this.ko=0,this.on(`ko`))}collideSwim(e){for(let e=0;e<2;e++){let e=Ty(this.p.x,this.p.y,this.p.z);if(e<.62){Ey(this.p.x,this.p.y,this.p.z,w3),this.p.addScaledVector(w3,.62-e);let t=this.v.dot(w3);t<0&&this.v.addScaledVector(w3,-t)}}if(Math.abs(this.p.x)<15&&Math.abs(this.p.z)<15)for(let t of this.boxes){let n=this.p.y-e,r=B(this.p.x,t.x0,t.x1),i=B(n,t.y0,t.y1),a=B(this.p.z,t.z0,t.z1),o=this.p.x-r,s=n-i,c=this.p.z-a,l=o*o+s*s+c*c;if(l>.2||t.y0>3)continue;if(l<1e-6){let r=[this.p.x-t.x0,t.x1-this.p.x,n-t.y0,t.y1-n,this.p.z-t.z0,t.z1-this.p.z],i=r.indexOf(Math.min(...r));i===0&&(this.p.x=t.x0-.45),i===1&&(this.p.x=t.x1+.45),(i===2||i===3)&&(this.p.y=e+t.y0-.45),i===4&&(this.p.z=t.z0-.45),i===5&&(this.p.z=t.z1+.45);continue}let u=Math.sqrt(l),d=(.447-u)/u;this.p.x+=o*d,this.p.y+=s*d,this.p.z+=c*d;let f=(this.v.x*o+this.v.y*s+this.v.z*c)/u;f<0&&(this.v.x-=o/u*f,this.v.y-=s/u*f,this.v.z-=c/u*f)}}hit(e,t,n){for(let r of this.boxes)if(e+.34>r.x0&&e-.34<r.x1&&n+.34>r.z0&&n-.34<r.z1&&t<r.y1&&t+1.62+.15>r.y0)return r;return null}moveBoxes(e,t){if(!(Math.abs(this.p.x)<16&&Math.abs(this.p.z)<16&&this.p.y-t>-2&&this.p.y-t<14)){this.p.addScaledVector(this.v,e);return}let n=this.p.y-e6-t,r,i=t=>{let i=this.p[t];if(this.p[t]+=this.v[t]*e,r=this.hit(this.p.x,n+.02,this.p.z)){if(r.y1-n<.42&&!this.hit(this.p.x,r.y1+.02,this.p.z)){n=r.y1+.01;return}this.p[t]=i,this.v[t]=0}};i(`x`),i(`z`),n+=this.v.y*e,(r=this.hit(this.p.x,n,this.p.z))&&(this.v.y<=0?(n=r.y1,this.ground=!0):n=r.y0-e6-.16,this.v.y=0),this.p.y=n+e6+t}collideWalk(){for(let[e,t]of[[.45,.45],[1.52,.32]])for(let n=0;n<2;n++){let n=this.p.y-e6+e,r=Ty(this.p.x,n,this.p.z);if(!(r>=t)){if(Ey(this.p.x,n,this.p.z,w3),e<1&&w3.y>.5)this.p.y+=(t-r)/w3.y,this.v.y<=.5&&(this.v.y=Math.max(-2,Math.min(0,this.v.y)),this.ground=!0);else{this.p.addScaledVector(w3,t-r);let e=this.v.dot(w3);e<0&&this.v.addScaledVector(w3,-e)}}}if(!this.ground&&this.v.y<=0&&this.v.y>-4){let e=this.p.y-e6,t=Ty(this.p.x,e,this.p.z);t<.35&&(this.p.y-=t*.8,this.ground=!0,this.v.y=0)}}bridge(e,t){if(t<5)return;let n=this.p.y-e6-e;for(let t=0;t<3;t++){let r=u3[t],i=u3[t+1],a=i.x-r.x,o=i.z-r.z,s=a*a+o*o,c=((this.p.x-r.x)*a+(this.p.z-r.z)*o)/s;if(c<0||c>1.02||Math.abs((this.p.x-r.x)*o-(this.p.z-r.z)*a)/Math.sqrt(s)>1.15)continue;let l=V(r.y,i.y,Math.min(1,c));n<l+.06&&n>l-1&&(this.p.y=l+e6+e,this.v.y<=0&&(this.v.y=0,this.ground=!0))}}},n6=e=>`#`+e.toString(16).padStart(6,`0`),r6=`stroke="#14202a" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"`,i6=e=>`<svg viewBox="0 0 48 48" aria-hidden="true">${e}</svg>`,a6=`fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="2.6" stroke-linecap="round"`,o6={pick:`<path d="M12 40 29 19" stroke="#14202a" stroke-width="10" stroke-linecap="round"/><path d="M12 40 29 19" stroke="#b07a48" stroke-width="4.5" stroke-linecap="round"/><path d="M14 9c10-4 22 1 27 17-7-7-14-11-23-10z" fill="#cfd9df" ${r6}/>`,fast:`<path d="M10 16h24v13a10 10 0 0 1-10 10h-4a10 10 0 0 1-10-10z" fill="#f4ead2" ${r6}/><path d="M34 20h3a5 5 0 0 1 0 11h-4" fill="none" ${r6}/><path d="M13 20h18v3H13z" fill="#7a4a2a"/><path d="M17 11c-2-3 2-4 0-7M25 11c-2-3 2-4 0-7" fill="none" ${r6}/>`,bag:`<path d="M16 14a8 8 0 0 1 16 0" fill="none" ${r6}/><rect x="9" y="13" width="30" height="28" rx="8" fill="#ff8a4a" ${r6}/><rect x="15" y="25" width="18" height="11" rx="3" fill="#ffb000" ${r6}/><path d="M14 19h5" ${a6}/>`,crab:`<ellipse cx="24" cy="29" rx="13" ry="9" fill="#ff6a3a" ${r6}/><path d="M12 25C5 22 6 14 11 12c0 4 3 4 5 3-1 5-1 7-1 9M36 25c7-3 6-11 1-13 0 4-3 4-5 3 1 5 1 7 1 9" fill="#ff8a5a" ${r6}/><circle cx="20" cy="20" r="3.4" fill="#fff" ${r6}/><circle cx="28" cy="20" r="3.4" fill="#fff" ${r6}/><path d="m13 36-4 4m26-4 4 4" ${r6}/>`,bomb:`<g ${r6}><rect x="9" y="17" width="9" height="24" rx="2" fill="#d8323a"/><rect x="19" y="15" width="9" height="26" rx="2" fill="#ff5a4a"/><rect x="29" y="17" width="9" height="24" rx="2" fill="#d8323a"/><path d="M8 26h31v6H8z" fill="#f4ead2"/><path d="M24 15c0-7 6-7 10-5" fill="none"/></g><circle cx="36" cy="9" r="4.5" fill="#ffd23d"/>`,winch:`<path d="M24 5v14" ${r6}/><circle cx="24" cy="8" r="4" fill="#ffb000" ${r6}/><path d="M24 18c8 0 12 6 12 12s-5 12-12 12-11-5-11-10h7c0 2 1 4 4 4s5-2 5-6-2-6-5-6z" fill="#cfd9df" ${r6}/>`,suit:`<circle cx="24" cy="20" r="14" fill="#d99a3a" ${r6}/><circle cx="24" cy="21" r="8" fill="#17323f" ${r6}/><path d="M20 18c1-2 3-3 5-3" ${a6}/><path d="M11 36h26v6H11z" fill="#ffd07a" ${r6}/>`,air:`<rect x="14" y="13" width="20" height="30" rx="9" fill="#35c9ff" ${r6}/><path d="M20 13V7h8v6M17 6h14" fill="none" ${r6}/><path d="M19 22v11" ${a6}/>`,fin:`<path d="M17 6c0 9-9 18-8 30 5 5 14 5 18 0C27 24 26 13 25 6z" fill="#7be04a" ${r6}/><path d="M16 20c-1 5-2 9-2 14M21 20v15" fill="none" stroke="#14202a" stroke-width="2.2"/><path d="M29 14c2 7 3 14 3 21 3 2 6 1 8-2 0-9-3-16-6-22" fill="#5cc02f" ${r6}/>`,lamp:`<path d="M26 14 44 5v38L26 32z" fill="#ffe98a" opacity=".85"/><rect x="6" y="15" width="16" height="17" rx="4" fill="#4a5560" ${r6}/><path d="M22 12h6v23h-6z" fill="#ffd23d" ${r6}/>`,heart:`<path d="M24 41C10 31 6 24 7 17c1-8 12-11 17-2 5-9 16-6 17 2 1 7-3 14-17 24z" fill="#ff4d5e" ${r6}/><path d="M13 18c1-3 3-4 5-4" ${a6}/>`,farm:`<path d="M24 43V20" ${r6}/><path d="M24 28C12 29 8 21 9 13c9 0 15 4 15 15zM24 24c0-10 5-16 16-16 0 10-5 16-16 16z" fill="#4fe08a" ${r6}/>`,harpoon:`<path d="M8 40 34 14" stroke="#14202a" stroke-width="8" stroke-linecap="round"/><path d="M8 40 34 14" stroke="#cfd9df" stroke-width="3.4" stroke-linecap="round"/><path d="m41 7-4 17-5-3-3-5-5-5z" fill="#ff6a5c" ${r6}/>`,reload:`<path d="M38 24a14 14 0 1 1-5-11" fill="none" stroke="#14202a" stroke-width="9" stroke-linecap="round"/><path d="M38 24a14 14 0 1 1-5-11" fill="none" stroke="#35c9ff" stroke-width="4" stroke-linecap="round"/><path d="m27 14 13 3-1-13z" fill="#35c9ff" ${r6}/>`,net:`<path d="M7 10c3 24 10 31 17 31s14-7 17-31z" fill="#9fe8ff" ${r6}/><path d="M10 20h28M13 30h22M17 10l3 30M31 10l-3 30M24 10v30" stroke="#14202a" stroke-width="1.8"/><path d="M5 10h38" ${r6}/>`,coin:`<circle cx="24" cy="24" r="17" fill="#ffc531" ${r6}/><circle cx="24" cy="24" r="11" fill="none" stroke="#c98a10" stroke-width="3"/><path d="M16 17c2-3 5-4 7-4" ${a6}/>`,luck:`<path d="M24 24C10 26 8 12 17 11c5 0 7 5 7 13zM24 24c14 2 16-12 7-13-5 0-7 5-7 13zM24 24C10 22 8 36 17 37c5 0 7-5 7-13zM24 24c14-2 16 12 7 13-5 0-7-5-7-13z" fill="#4fd66a" ${r6}/>`,plug:`<path d="M11 24h26l-4 15H15z" fill="#d8323a" ${r6}/><ellipse cx="24" cy="24" rx="14" ry="5" fill="#ff5a4a" ${r6}/><circle cx="24" cy="13" r="6" fill="none" stroke="#14202a" stroke-width="7"/><circle cx="24" cy="13" r="6" fill="none" stroke="#cfd9df" stroke-width="3"/>`,sack:`<path d="M19 13c-9 7-13 14-11 22 2 7 30 7 32 0 2-8-2-15-11-22z" fill="#c79a5a" ${r6}/><path d="M18 13h12l3-7H15z" fill="#e0b878" ${r6}/>`,chest:`<path d="M7 21C7 10 41 10 41 21v3H7z" fill="#a9632e" ${r6}/><path d="M7 24h34v16H7z" fill="#8a4f24" ${r6}/><rect x="20" y="20" width="8" height="10" rx="2" fill="#ffc531" ${r6}/>`,skull:`<path d="M24 6C12 6 7 14 8 23c0 5 4 7 6 8v7h20v-7c2-1 6-3 6-8C41 14 36 6 24 6z" fill="#f4f1e6" ${r6}/><circle cx="17" cy="22" r="4" fill="#14202a"/><circle cx="31" cy="22" r="4" fill="#14202a"/>`},s6=e=>i6(o6[e]||o6.coin);function c6(e,t=!0){let n=e[0]===`*`,r=_v[e.replace(`*`,``)];if(!r)return s6(`coin`);let i=n?`#ffc531`:t?n6(r.color):`#2b4654`,a=t?r6:`stroke="#1b3340" stroke-width="3.2" stroke-linejoin="round"`,o=t?a6:`display="none"`,s=Object.keys(_v).indexOf(r.id);return r.cat===`ore`?i6([`<path d="m24 5 15 12-5 22H14L9 17z" fill="${i}" ${a}/><path d="M24 5v34M9 17l15 6 15-6" fill="none" stroke="#14202a" stroke-opacity=".35" stroke-width="2"/><path d="m15 18 5-5" ${o}/>`,`<path d="m14 40-5-15 8-9 6 8v16zM23 40V15l8-10 7 11v24z" fill="${i}" ${a}/><path d="M29 14v11" ${o}/>`][s%2]):r.cat===`plant`?i6(`<path d="M24 42V24" ${a}/><path d="M24 36c-8 1-11-3-12-8 7-1 11 2 12 8zM24 33c1-6 5-8 11-7 0 6-4 9-11 7z" fill="${t?`#4fd66a`:i}" ${a}/>${[0,1,2,3,4].map(e=>`<circle cx="${24+Math.cos(e*1.257-1.57)*7}" cy="${15+Math.sin(e*1.257-1.57)*7}" r="5.4" fill="${i}" ${a}/>`).join(``)}<circle cx="24" cy="15" r="4" fill="${t?`#fff2b0`:i}"/>`):i6(`<path d="M33 24l11-10v20z" fill="${i}" ${a}/><path d="M${r.w>3?`17 13l7-9 4 9`:`20 13l5-5 3 6`}" fill="${i}" ${a}/><ellipse cx="20" cy="24" rx="${r.w>3?17:15}" ry="${r.w>3?11:10}" fill="${i}" ${a}/><circle cx="12" cy="21" r="4" fill="#fff" ${t?``:`display="none"`}/><circle cx="11.4" cy="21" r="2" fill="#14202a"/><path d="${r.w>2?`M6 28l4-2 2 3 3-3 2 3`:`M8 28c2 1 4 1 6 0`}" fill="none" stroke="#14202a" stroke-width="2.2" ${t?``:`display="none"`}/><path d="M22 18c3 0 5 1 6 2" ${o}/>`)}var l6={kralle:{name:[`Käpt'n Kralle`,`Captain Claw`],color:`#ffb000`},miez:{name:[`Dr. Miez`,`Dr. Meow`],color:`#4fd6a0`},pelle:{name:[`Pelle Kan`,`Pelly Can`],color:`#ff6a5c`},funk:{name:[`Unbekannte Nummer`,`Unknown Number`],color:`#b79cff`}},u6=[[`kralle`,[`Willkommen auf Bohrinsel 7! Euer Vertrag läuft bis... hm. Da steht "für immer".`,`Welcome to Rig 7! Your contract runs until... hm. It says "forever".`]],[`kralle`,[`Hier kommt keiner weg. Außer er kann laufen. Har har har!`,`Nobody leaves this place. Unless they can walk. Har har har!`]],[`miez`,[`Psst. Ich hab nachgesehen. Dieses Meer hat unten einen Stöpsel.`,`Psst. I checked. This sea has a plug at the bottom.`]],[`miez`,[`Kein Wasser, kein Problem. Dann laufen wir einfach nach Hause.`,`No water, no problem. Then we simply walk home.`]],[`kralle`,[`Was tuschelt ihr da? Ab ins Loch! Bringt mir Kupfer!`,`What are you whispering? Into the hole! Bring me copper!`]]],d6=[[`kralle`,[`Schön, dass ihr wieder da seid. Das Meer auch. Ist jetzt tiefer. Und wütender.`,`Good to have you back. The sea is back too. Deeper now. And angrier.`]],[`miez`,[`Ihr wisst, was zu tun ist.`,`You know what to do.`]]],f6={1:[[`kralle`,[`Sagt mal. War das Wasser nicht eben noch höher?`,`Say. Wasn't the water higher a moment ago?`]],[`miez`,[`Ebbe, Käpt'n. Ganz normale Ebbe.`,`Low tide, Captain. Perfectly normal low tide.`]],[`miez`,[`Darunter ist noch ein Stöpsel. Wer baut denn sowas?`,`There is another plug below. Who builds a thing like that?`]]],2:[[`kralle`,[`Schon wieder Ebbe? In meinem Kalender steht Flut!`,`Low tide again? My calendar says high tide!`]],[`pelle`,[`Meine Fische werden immer hässlicher. Verkaufen sich trotzdem.`,`My fish keep getting uglier. Still sell, though.`]]],3:[[`kralle`,[`Ich sehe eine Treppe. Wieso hat das Meer eine Treppe?`,`I can see stairs. Why does the sea have stairs?`]],[`pelle`,[`Frag nicht, Kralle. Iss deinen Fisch.`,`Don't ask, Claw. Eat your fish.`]]],4:[[`kralle`,[`IHR WART DAS! Ihr klaut mein Meer! Eimerweise!`,`IT WAS YOU! You are stealing my sea! By the bucket!`]],[`miez`,[`Einer noch. Aber irgendwas da unten hat gerade geblinzelt.`,`One to go. But something down there just blinked.`]]],5:[[`kralle`,[`Es ist weg. Mein ganzes Meer. Jetzt könntet ihr ja einfach...`,`It is gone. My whole sea. Now you could simply...`]],[`kralle`,[`Oh nein.`,`Oh no.`]],[`miez`,[`LAUFT! Über den Steg und immer die Rampe hoch!`,`RUN! Across the footbridge and up the ramp, all the way!`]]]},p6={3:[`kralle`,[`Halt! Kündigungsfrist! Drei Jahre!`,`Stop! Notice period! Three years!`]],2:[`pelle`,[`Nehmt mich mit! Ach nein. Ich kann ja fliegen.`,`Take me with you! Oh wait. I can fly.`]],1:[`kralle`,[`Na gut. Zwei Jahre! Und ein Gratiskaffee!`,`Fine. Two years! And a free coffee!`]],0:[`miez`,[`Ich rieche Land. Und Dosenfutter. Gleich seid ihr da!`,`I smell land. And canned food. You are almost there!`]]},m6=[[`funk`,[`G'day. Hier ist Australien. Habt IHR den Stöpsel gezogen?`,`G'day. Australia here. Did YOU pull the plug?`]],[`funk`,[`Es kommt nämlich alles bei uns wieder hoch.`,`Because it is all coming back up over here.`]],[`funk`,[`Wir stopfen jetzt unser Ende zu. Viel Spaß.`,`We are plugging our end now. Have fun.`]]],h6={kralle:[[`Glitzert es? Dann her damit.`,`Does it sparkle? Give it here.`],[`Ich hab das nicht gestohlen. Ich hab es gefunden. Nachts. In einem Tresor.`,`I did not steal it. I found it. At night. In a safe.`],[`Mülltonne oder Schatztruhe, ist alles dasselbe Prinzip.`,`Trash can or treasure chest, same principle.`],[`Pause? Kenn ich nicht. Ist das ein Fisch?`,`Break? Never heard of it. Is that a fish?`],[`Fasst die Waschwanne nicht an. Montag ist Badetag.`,`Hands off the washtub. Monday is bath day.`]],miez:[[`Ich bin Ärztin. Fragt nicht, wovon.`,`I am a doctor. Do not ask what kind.`],[`Der Anzug hält. Wahrscheinlich.`,`The suit will hold. Probably.`],[`Ich habe eine Flasche vom Tisch geschubst. Für die Wissenschaft.`,`I pushed a bottle off the table. For science.`],[`Atmen nicht vergessen. Klingt banal, passiert ständig.`,`Remember to breathe. Sounds trivial, happens all the time.`],[`Wasser ist nass und eklig. Weg damit.`,`Water is wet and disgusting. Get rid of it.`]],pelle:[[`Zwei Fische, ein Schnabel. Das ist mein Geschäftsplan.`,`Two fish, one beak. That is my business plan.`],[`Frisch? Der hat eben noch geflucht.`,`Fresh? It was swearing a minute ago.`],[`Goldene Fische zahlen zehnfach. Dafür rennen sie auch zehnfach.`,`Golden fish pay tenfold. They also run tenfold.`],[`Ich verschlucke nur die Quittungen.`,`I only swallow the receipts.`],[`Spitze Seite nach vorn. Das ist das ganze Training.`,`Pointy end forward. That is the whole training.`]]},g6={kralle:[[`Har! Das kommt in die Kiste.`,`Har! Straight into the chest.`],[`Schwer. Schön. Meins.`,`Heavy. Pretty. Mine.`]],miez:[[`Riecht nach Fortschritt.`,`Smells like progress.`],[`Das wird Medizin. Oder Tee.`,`This becomes medicine. Or tea.`]],pelle:[[`Schwupp, weg ist er.`,`Gulp, gone.`],[`Der war noch warm. Seltsam.`,`It was still warm. Odd.`]]},_6=[[`Dr. Miez hat dich mit dem Kescher rausgefischt.`,`Dr. Meow fished you out with a net.`],[`Du wachst auf. Jemand hat dir einen Hering auf die Stirn gelegt.`,`You wake up. Someone put a herring on your forehead.`],[`Pelle hat dich im Schnabel hochgetragen. Reden wir nicht drüber.`,`Pelly carried you up in the beak. Let us not talk about it.`]],v6,y6,b6,x6,S6,C6,w6,T6={sfx:+(localStorage.getItem(`stp.sfx`)??.8),mus:+(localStorage.getItem(`stp.mus`)??.55)};function E6(e,t){T6[e]=t,localStorage.setItem(`stp.`+e,String(t)),v6&&(e===`sfx`?b6:x6).gain.setTargetAtTime(t*(e===`mus`?.5:1),v6.currentTime,.05)}function eb(){if(v6){v6.resume();return}v6=new AudioContext,y6=v6.createGain();let e=v6.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=5,y6.gain.value=.9,y6.connect(e).connect(v6.destination),S6=v6.createBiquadFilter(),S6.type=`lowpass`,S6.frequency.value=18e3,S6.connect(y6),b6=v6.createGain(),b6.gain.value=T6.sfx,b6.connect(S6),x6=v6.createGain(),x6.gain.value=T6.mus*.5,x6.connect(y6);let t=v6.sampleRate*2.6,n=v6.createBuffer(2,t,v6.sampleRate);for(let e=0;e<2;e++){let r=n.getChannelData(e);for(let e=0;e<t;e++)r[e]=(Math.random()*2-1)*(1-e/t)**2.6}C6=v6.createConvolver(),C6.buffer=n;let r=v6.createGain();r.gain.value=.34,C6.connect(r).connect(y6),w6=v6.createBuffer(1,v6.sampleRate*2,v6.sampleRate);let i=w6.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1;{let e=(e,t)=>{let n=v6.createBufferSource(),r=v6.createBiquadFilter(),i=v6.createGain();return n.buffer=w6,n.loop=!0,r.type=t,r.frequency.value=e,i.gain.value=0,n.connect(r).connect(i).connect(b6),n.start(),[i,r]},t=e(520,`lowpass`);ab=t[0];let n=v6.createOscillator(),r=v6.createGain();n.frequency.value=.13,r.gain.value=190,n.connect(r).connect(t[1].frequency),n.start();let i=e(170,`lowpass`);ob=i[0],sb=i[1],cb=v6.createGain(),cb.gain.value=0,cb.connect(x6),[55,55.4,82.6].map(e=>{let t=v6.createOscillator();t.type=`sawtooth`,t.frequency.value=e;let n=v6.createBiquadFilter();return n.type=`lowpass`,n.frequency.value=170,t.connect(n).connect(cb),t.start(),t})}}function W(e,t,n={}){if(!v6)return;let r=v6.currentTime+(n.at||0),i=v6.createGain(),a=v6.createOscillator();a.type=n.type||`sine`,a.frequency.setValueAtTime(e,r),n.to&&a.frequency.exponentialRampToValueAtTime(Math.max(20,n.to),r+t),i.gain.setValueAtTime(0,r),i.gain.linearRampToValueAtTime(n.v??.2,r+(n.a??.005)),i.gain.exponentialRampToValueAtTime(8e-4,r+t);let o=a;if(n.lp){let e=v6.createBiquadFilter();e.type=`lowpass`,e.frequency.value=n.lp,o.connect(e),o=e}if(o.connect(i),i.connect(n.out||b6),n.rev){let e=v6.createGain();e.gain.value=n.rev,i.connect(e).connect(C6)}a.start(r),a.stop(r+t+.05)}function tb(e,t,n={}){if(!v6)return;let r=v6.currentTime+(n.at||0),i=v6.createBufferSource(),a=v6.createBiquadFilter(),o=v6.createGain();if(i.buffer=w6,i.loop=!0,a.type=n.ft||`bandpass`,a.Q.value=n.q??1,a.frequency.setValueAtTime(t,r),n.to&&a.frequency.exponentialRampToValueAtTime(n.to,r+e),o.gain.setValueAtTime(0,r),o.gain.linearRampToValueAtTime(n.v??.2,r+(n.a??.004)),o.gain.exponentialRampToValueAtTime(8e-4,r+e),i.connect(a).connect(o).connect(n.out||b6),n.rev){let e=v6.createGain();e.gain.value=n.rev,o.connect(e).connect(C6)}i.start(r,Math.random()),i.stop(r+e+.05)}var nb=(e,t)=>e+Math.random()*(t-e),rb=0,ib=0,G={hit(e,t=1){let n=nb(.94,1.06);e<2?(W(620*n,.13,{type:`triangle`,to:210,v:.26*t,rev:.25}),W(1840*n,.22,{v:.09*t,rev:.5}),tb(.07,2600,{v:.3*t})):e===2?(tb(.06,900,{v:.34*t}),W(120*n,.08,{type:`square`,v:.16*t,lp:900})):e===3?(W(240*n,.12,{type:`sawtooth`,to:320,v:.1*t,lp:1700}),tb(.1,3200,{v:.13*t})):(W(980*n,.16,{type:`sawtooth`,to:1500,v:.06*t,lp:3800,rev:.4}),W(2100*n,.1,{v:.05*t}))},crack(){tb(.4,700,{to:180,v:.55,rev:.4}),W(150,.3,{type:`triangle`,to:45,v:.45});for(let e=0;e<5;e++)W(nb(900,2600),.16,{at:nb(.02,.2),v:.05,rev:.5})},loot(){let e=v6?v6.currentTime:0;rb=e-ib<.9?Math.min(12,rb+1):0,ib=e;let t=520*2**(([0,2,4,7,9][rb%5]+12*Math.floor(rb/5))/12);W(t,.14,{type:`triangle`,v:.16}),W(t*2,.2,{v:.06,at:.03,rev:.3})},plant(){W(300,.16,{to:900,v:.16,rev:.3}),W(1200,.3,{at:.08,v:.06,rev:.6})},coin(e=0){W(1180*2**(e%9/12),.1,{type:`square`,v:.045,at:e*.045,lp:5200}),W(1770*2**(e%9/12),.22,{type:`square`,v:.04,at:e*.045+.05,lp:5200})},buy(){[0,4,7,12,16].forEach((e,t)=>W(392*2**(e/12),.26,{type:`triangle`,at:t*.06,v:.15,rev:.35})),tb(.3,5200,{at:.24,v:.07})},no(){W(190,.14,{type:`square`,v:.08,lp:800}),W(150,.2,{type:`square`,at:.11,v:.08,lp:700})},click(){W(760,.05,{type:`triangle`,v:.09})},shoot(){tb(.22,1500,{to:380,v:.4}),W(420,.16,{type:`triangle`,to:90,v:.3})},thunk(){W(210,.13,{type:`triangle`,to:70,v:.4}),tb(.06,1300,{v:.3})},reel(){for(let e=0;e<6;e++)W(820+e*45,.03,{type:`square`,at:e*.035,v:.035})},hurt(){W(170,.3,{type:`sawtooth`,to:55,v:.34,lp:900}),tb(.22,450,{v:.4})},faint(){W(320,1.4,{to:60,v:.3,rev:.6}),tb(1.6,600,{to:120,v:.25})},revive(){[0,5,9,12].forEach((e,t)=>W(330*2**(e/12),.5,{at:t*.1,v:.16,rev:.5}))},splash(){tb(.75,1800,{to:380,v:.55,ft:`lowpass`}),tb(.5,4200,{v:.14,at:.04});for(let e=0;e<6;e++)G.bubble(nb(.1,.8))},bubble(e=0){W(nb(260,700),nb(.05,.11),{to:nb(800,1700),v:nb(.025,.07),at:e})},breath(){tb(.75,950,{to:520,v:.055,a:.25});for(let e=0;e<6;e++)G.bubble(1.05+e*.085+nb(0,.06))},low(){W(880,.11,{type:`square`,v:.055,lp:2400}),W(880,.11,{type:`square`,v:.055,at:.17,lp:2400})},creak(){W(nb(70,110),1.1,{type:`sawtooth`,to:nb(45,65),v:.13,lp:420,a:.2,rev:.5}),W(nb(320,480),.5,{type:`triangle`,to:210,v:.04,a:.1,rev:.7})},step(e=!0){tb(.05,e?380:900,{v:e?.2:.1}),e&&W(nb(95,120),.07,{type:`triangle`,v:.13})},boom(){W(95,1.2,{to:26,v:.95}),tb(1.3,900,{to:70,v:.9,ft:`lowpass`,rev:.6});for(let e=0;e<16;e++)G.bubble(nb(.2,1.3))},fuse(){tb(1.5,5200,{v:.06,a:.02})},roar(e=1){let t=150/e;W(t,1.1,{type:`sawtooth`,to:t*.45,v:.24,lp:700,a:.08,rev:.8}),W(t*1.51,.9,{type:`square`,to:t*.6,v:.1,lp:500,a:.1,rev:.6}),tb(.8,420,{v:.2,a:.1})},pop(){W(60,.5,{to:520,v:.85}),W(90,2.4,{type:`sawtooth`,to:30,v:.4,lp:300,at:.35,rev:.5}),tb(2,500,{to:1600,v:.6,at:.3});for(let e=0;e<40;e++)G.bubble(nb(.2,3))},gurgle(e=22){tb(e,260,{v:.45,a:3,q:.8});for(let t=0;t<e*9;t++){let t=nb(.3,e);W(nb(70,190),nb(.09,.22),{to:nb(190,520),v:nb(.04,.15),at:t})}},winch(){W(nb(78,90),.16,{type:`square`,v:.07,lp:560}),tb(.05,2100,{v:.07})},fanfare(){[[0,0],[4,.13],[7,.26],[12,.4],[7,.62],[12,.76],[16,.94]].forEach(([e,t])=>{for(let n of[1,2,.5])W(262*n*2**(e/12),t>.9?1.4:.32,{type:`triangle`,at:t,v:.11,rev:.5})})},disc(){[0,7,12,19].forEach((e,t)=>W(523*2**(e/12),.5,{at:t*.08,v:.09,rev:.7}))},order(){[0,4,7,11,14].forEach((e,t)=>W(440*2**(e/12),.4,{type:`triangle`,at:t*.07,v:.1,rev:.5}))},ping(){W(1320,.5,{v:.14,rev:.9}),W(1320,.5,{v:.07,at:.24,rev:.9})},ring(){for(let e=0;e<2;e++)for(let t=0;t<12;t++)W(t&1?960:780,.05,{type:`square`,v:.05,at:e*.9+t*.05,lp:3200})},honk(){W(233,.62,{type:`sawtooth`,to:208,v:.2,lp:1300,a:.03,rev:.4}),W(294,.62,{type:`sawtooth`,to:262,v:.14,lp:1300,a:.03,rev:.4})},whale(){W(170,2.6,{to:330,v:.1,a:.5,rev:1.4}),W(330,2.4,{to:120,at:2.2,v:.1,a:.4,rev:1.4})},talk(e,t){let n={kralle:[135,`sawtooth`,1300],miez:[420,`triangle`,3600],pelle:[235,`square`,1500]}[e]||[220,`triangle`,2e3],r=Math.min(26,Math.ceil(t.length/3.2));for(let e=0;e<r;e++)if(Math.random()>.12){let t=n[0]*nb(.86,1.24)*(e>r-3?1.1:1);W(t,.075,{type:n[1],to:t*nb(.85,1.2),at:e*.072,v:.085,lp:n[2]})}return r*.072}},ab,ob,sb,cb,lb=0,ub=[{k:57,ch:[[0,4,7,11],[9,12,16,19],[5,9,12,16],[7,11,14,17]],bpm:84,br:1},{k:55,ch:[[0,3,7,10],[8,12,15,19],[3,7,10,14],[10,14,17,21]],bpm:72,br:.8},{k:50,ch:[[0,3,7,14],[-4,3,8,12],[5,8,12,15],[-2,5,10,14]],bpm:62,br:.6},{k:49,ch:[[0,3,6,10],[1,5,8,13],[0,3,6,10],[-2,1,6,10]],bpm:58,br:.45},{k:46,ch:[[0,1,7,8],[0,3,6,11],[-1,3,6,10],[0,1,7,13]],bpm:54,br:.4}],db={k:60,ch:[[0,4,7,9],[5,9,12,14],[7,11,14,17],[0,4,7,12]],bpm:104,br:1.3},fb=0,pb=0,mb=3,hb=e=>440*2**((e-69)/12),gb=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return function(e){let t=0;for(let n of e)t+=n.byteLength;let n=new Uint8Array(t),r=0;for(let t of e){let e=new Uint8Array(t.buffer,t.byteOffset,t.byteLength);n.set(e,r),r+=t.byteLength}return n}(e).buffer}};function _b(e){return new yb(e).unpack()}function vb(e){let t=new bb,n=t.pack(e);return n instanceof Promise?n.then(()=>t.getBuffer()):t.getBuffer()}var yb=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8(),t;if(e<128)return e;if((e^224)<32)return(e^224)-32;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:case 213:case 214:case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),n=0,r=``,i,a;for(;n<e;)(i=t[n])<160?(a=i,n++):(i^192)<32?(a=(i&31)<<6|t[n+1]&63,n+=2):(i^224)<16?(a=(i&15)<<12|(t[n+1]&63)<<6|t[n+2]&63,n+=3):(a=(i&7)<<18|(t[n+1]&63)<<12|(t[n+2]&63)<<6|t[n+3]&63,n+=4),r+=String.fromCodePoint(a);return this.index+=e,r}unpack_array(e){let t=Array(e);for(let n=0;n<e;n++)t[n]=this.unpack();return t}unpack_map(e){let t={};for(let n=0;n<e;n++){let e=this.unpack();t[e]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,n=(e>>23&255)-127,r=e&8388607|8388608;return(t===0?1:-1)*r*2**(n-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),n=e>>31,r=(e>>20&2047)-1023,i=(e&0xfffff|1048576)*2**(r-20)+t*2**(r-52);return(n===0?1:-1)*i}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw Error(`BinaryPackFailure: read index out of range`)}},bb=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e==`string`)this.pack_string(e);else if(typeof e==`number`)Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e==`boolean`)e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e==`object`){if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let t=this.pack_array(e);if(t instanceof Promise)return t.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if(`BYTES_PER_ELEMENT`in e)this.pack_bin(new Uint8Array(e.buffer,e.byteOffset,e.byteLength));else if(e instanceof Date)this.pack_string(e.toString());else if(e instanceof Blob)return e.arrayBuffer().then(e=>{this.pack_bin(new Uint8Array(e)),this._bufferBuilder.flush()});else if(t==Object||t.toString().startsWith(`class`)){let t=this.pack_object(e);if(t instanceof Promise)return t.then(()=>this._bufferBuilder.flush())}else throw Error(`Type "${t.toString()}" not yet supported`)}}else throw Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=0xffffffff)this._bufferBuilder.append(219),this.pack_uint32(t);else throw Error(`Invalid length`);this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),n=t.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=0xffffffff)this._bufferBuilder.append(217),this.pack_uint32(n);else throw Error(`Invalid length`);this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=0xffffffff)this._bufferBuilder.append(221),this.pack_uint32(t);else throw Error(`Invalid length`);let n=r=>{if(r<t){let t=this.pack(e[r]);return t instanceof Promise?t.then(()=>n(r+1)):n(r+1)}};return n(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=0xffffffff)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-0x80000000&&e<=0x7fffffff)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-0x8000000000000000&&e<=0x8000000000000000)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=0x10000000000000000)this._bufferBuilder.append(207),this.pack_uint64(e);else throw Error(`Invalid integer`)}pack_double(e){let t=0;e<0&&(t=1,e=-e);let n=Math.floor(Math.log(e)/Math.LN2),r=e/2**n-1,i=Math.floor(r*2**52),a=2**32,o=t<<31|n+1023<<20|i/a&0xfffff,s=i%a;this._bufferBuilder.append(203),this.pack_int32(o),this.pack_int32(s)}pack_object(e){let t=Object.keys(e),n=t.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=0xffffffff)this._bufferBuilder.append(223),this.pack_uint32(n);else throw Error(`Invalid length`);let r=n=>{if(n<t.length){let i=t[n];if(e.hasOwnProperty(i)){this.pack(i);let t=this.pack(e[i]);if(t instanceof Promise)return t.then(()=>r(n+1))}return r(n+1)}};return r(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e|0;this._bufferBuilder.append((t&0xff000000)>>>24),this._bufferBuilder.append((t&0xff0000)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/2**32,n=e%2**32;this._bufferBuilder.append((t&0xff000000)>>>24),this._bufferBuilder.append((t&0xff0000)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&0xff000000)>>>24),this._bufferBuilder.append((n&0xff0000)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&0xff0000)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/2**32),n=e%2**32;this._bufferBuilder.append((t&0xff000000)>>>24),this._bufferBuilder.append((t&0xff0000)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&0xff000000)>>>24),this._bufferBuilder.append((n&0xff0000)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new gb,this._textEncoder=new TextEncoder}},xb=!0,Sb=!0;function Cb(e,t,n){let r=e.match(t);return r&&r.length>=n&&parseFloat(r[n],10)}function wb(e,t,n){if(!e.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,`addEventListener`).writable){e8(`Unable to polyfill events`);return}let r=e.RTCPeerConnection.prototype,i=r.addEventListener;r.addEventListener=function(e,r){if(e!==t)return i.apply(this,arguments);let a=e=>{let t=n(e);t&&(r.handleEvent?r.handleEvent(t):r(t))};return this._eventMap=this._eventMap||{},this._eventMap[t]||(this._eventMap[t]=new Map),this._eventMap[t].set(r,a),i.apply(this,[e,a])};let a=r.removeEventListener;r.removeEventListener=function(e,n){if(e!==t||!this._eventMap||!this._eventMap[t]||!this._eventMap[t].has(n))return a.apply(this,arguments);let r=this._eventMap[t].get(n);return this._eventMap[t].delete(n),this._eventMap[t].size===0&&delete this._eventMap[t],Object.keys(this._eventMap).length===0&&delete this._eventMap,a.apply(this,[e,r])},Object.defineProperty(r,`on`+t,{get(){return this[`_on`+t]},set(e){this[`_on`+t]&&(this.removeEventListener(t,this[`_on`+t]),delete this[`_on`+t]),e&&this.addEventListener(t,this[`_on`+t]=e)},enumerable:!0,configurable:!0})}function Tb(e){return typeof e==`boolean`?(xb=e,e?`adapter.js logging disabled`:`adapter.js logging enabled`):Error(`Argument type: `+typeof e+`. Please use a boolean.`)}function Eb(e){return typeof e==`boolean`?(Sb=!e,`adapter.js deprecation warnings `+(e?`disabled`:`enabled`)):Error(`Argument type: `+typeof e+`. Please use a boolean.`)}function e8(){if(typeof window==`object`){if(xb)return;typeof console<`u`&&typeof console.log==`function`&&console.log.apply(console,arguments)}}function t8(e,t){Sb&&console.warn(e+` is deprecated, please use `+t+` instead.`)}function n8(e){return Object.prototype.toString.call(e)===`[object Object]`}function r8(e){return n8(e)?Object.keys(e).reduce(function(t,n){let r=n8(e[n]),i=r?r8(e[n]):e[n],a=r&&!Object.keys(i).length;return i===void 0||a?t:Object.assign(t,{[n]:i})},{}):e}function i8(e,t,n){t&&!n.has(t.id)&&(n.set(t.id,t),Object.keys(t).forEach(r=>{r.endsWith(`Id`)?i8(e,e.get(t[r]),n):r.endsWith(`Ids`)&&t[r].forEach(t=>{i8(e,e.get(t),n)})}))}function a8(e,t,n){let r=n?`outbound-rtp`:`inbound-rtp`,i=new Map;if(t===null)return i;let a=[];return e.forEach(e=>{e.type===`track`&&e.trackIdentifier===t.id&&a.push(e)}),a.forEach(t=>{e.forEach(n=>{n.type===r&&n.trackId===t.id&&i8(e,n,i)})}),i}var o8=e8;function s8(e,t){if(t.version>=64)return;let n=e&&e.navigator;if(!n.mediaDevices)return;let r=function(e){if(typeof e!=`object`||e.mandatory||e.optional)return e;let t={};return Object.keys(e).forEach(n=>{if(n===`require`||n===`advanced`||n===`mediaSource`)return;let r=typeof e[n]==`object`?e[n]:{ideal:e[n]};r.exact!==void 0&&typeof r.exact==`number`&&(r.min=r.max=r.exact);let i=function(e,t){return e?e+t.charAt(0).toUpperCase()+t.slice(1):t===`deviceId`?`sourceId`:t};if(r.ideal!==void 0){t.optional=t.optional||[];let e={};typeof r.ideal==`number`?(e[i(`min`,n)]=r.ideal,t.optional.push(e),e={},e[i(`max`,n)]=r.ideal):e[i(``,n)]=r.ideal,t.optional.push(e)}r.exact!==void 0&&typeof r.exact!=`number`?(t.mandatory=t.mandatory||{},t.mandatory[i(``,n)]=r.exact):[`min`,`max`].forEach(e=>{r[e]!==void 0&&(t.mandatory=t.mandatory||{},t.mandatory[i(e,n)]=r[e])})}),e.advanced&&(t.optional=(t.optional||[]).concat(e.advanced)),t},i=function(e,i){if(t.version>=61)return i(e);if((e=JSON.parse(JSON.stringify(e)))&&typeof e.audio==`object`){let t=function(e,t,n){t in e&&!(n in e)&&(e[n]=e[t],delete e[t])};e=JSON.parse(JSON.stringify(e)),t(e.audio,`autoGainControl`,`googAutoGainControl`),t(e.audio,`noiseSuppression`,`googNoiseSuppression`),e.audio=r(e.audio)}if(e&&typeof e.video==`object`){let a=e.video.facingMode;a&&=typeof a==`object`?a:{ideal:a};let o=t.version<66;if(a&&(a.exact===`user`||a.exact===`environment`||a.ideal===`user`||a.ideal===`environment`)&&!(n.mediaDevices.getSupportedConstraints&&n.mediaDevices.getSupportedConstraints().facingMode&&!o)){delete e.video.facingMode;let t;if(a.exact===`environment`||a.ideal===`environment`?t=[`back`,`rear`]:(a.exact===`user`||a.ideal===`user`)&&(t=[`front`]),t)return n.mediaDevices.enumerateDevices().then(n=>{n=n.filter(e=>e.kind===`videoinput`);let o=n.find(e=>t.some(t=>e.label.toLowerCase().includes(t)));return!o&&n.length&&t.includes(`back`)&&(o=n[n.length-1]),o&&(e.video.deviceId=a.exact?{exact:o.deviceId}:{ideal:o.deviceId}),e.video=r(e.video),o8(`chrome: `+JSON.stringify(e)),i(e)})}e.video=r(e.video)}return o8(`chrome: `+JSON.stringify(e)),i(e)},a=function(e){return t.version>=64?e:{name:{PermissionDeniedError:`NotAllowedError`,PermissionDismissedError:`NotAllowedError`,InvalidStateError:`NotAllowedError`,DevicesNotFoundError:`NotFoundError`,ConstraintNotSatisfiedError:`OverconstrainedError`,TrackStartError:`NotReadableError`,MediaDeviceFailedDueToShutdown:`NotAllowedError`,MediaDeviceKillSwitchOn:`NotAllowedError`,TabCaptureError:`AbortError`,ScreenCaptureError:`AbortError`,DeviceCaptureError:`AbortError`}[e.name]||e.name,message:e.message,constraint:e.constraint||e.constraintName,toString(){return this.name+(this.message&&`: `)+this.message}}};if(n.getUserMedia=function(e,t,r){i(e,e=>{n.webkitGetUserMedia(e,t,e=>{r&&r(a(e))})})}.bind(n),n.mediaDevices.getUserMedia){let e=n.mediaDevices.getUserMedia.bind(n.mediaDevices);n.mediaDevices.getUserMedia=function(t){return i(t,t=>e(t).then(e=>{if(t.audio&&!e.getAudioTracks().length||t.video&&!e.getVideoTracks().length)throw e.getTracks().forEach(e=>{e.stop()}),new DOMException(``,`NotFoundError`);return e},e=>Promise.reject(a(e))))}}}var c8=e({fixNegotiationNeeded:()=>g8,shimAddTrackRemoveTrack:()=>m8,shimAddTrackRemoveTrackWithNative:()=>p8,shimGetSendersWithDtmf:()=>d8,shimGetUserMedia:()=>s8,shimMediaStream:()=>l8,shimOnTrack:()=>u8,shimPeerConnection:()=>h8,shimSenderReceiverGetStats:()=>f8});function l8(e){e.MediaStream=e.MediaStream||e.webkitMediaStream}function u8(e,t){if(!(t.version>102)){if(typeof e==`object`&&e.RTCPeerConnection&&!(`ontrack`in e.RTCPeerConnection.prototype)){Object.defineProperty(e.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(e){this._ontrack&&this.removeEventListener(`track`,this._ontrack),this.addEventListener(`track`,this._ontrack=e)},enumerable:!0,configurable:!0});let t=e.RTCPeerConnection.prototype.setRemoteDescription;e.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=t=>{t.stream.addEventListener(`addtrack`,n=>{let r;r=e.RTCPeerConnection.prototype.getReceivers?this.getReceivers().find(e=>e.track&&e.track.id===n.track.id):{track:n.track};let i=new Event(`track`);i.track=n.track,i.receiver=r,i.transceiver={receiver:r},i.streams=[t.stream],this.dispatchEvent(i)}),t.stream.getTracks().forEach(n=>{let r;r=e.RTCPeerConnection.prototype.getReceivers?this.getReceivers().find(e=>e.track&&e.track.id===n.id):{track:n};let i=new Event(`track`);i.track=n,i.receiver=r,i.transceiver={receiver:r},i.streams=[t.stream],this.dispatchEvent(i)})},this.addEventListener(`addstream`,this._ontrackpoly)),t.apply(this,arguments)}}else wb(e,`track`,e=>(e.transceiver||Object.defineProperty(e,"transceiver",{value:{receiver:e.receiver}}),e))}}function d8(e){if(typeof e==`object`&&e.RTCPeerConnection&&!(`getSenders`in e.RTCPeerConnection.prototype)&&`createDTMFSender`in e.RTCPeerConnection.prototype){let t=function(e,t){return{track:t,get dtmf(){return this._dtmf===void 0&&(this._dtmf=t.kind===`audio`?e.createDTMFSender(t):null),this._dtmf},_pc:e}};if(!e.RTCPeerConnection.prototype.getSenders){e.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let n=e.RTCPeerConnection.prototype.addTrack;e.RTCPeerConnection.prototype.addTrack=function(e,r){let i=n.apply(this,arguments);return i||(i=t(this,e),this._senders.push(i)),i};let r=e.RTCPeerConnection.prototype.removeTrack;e.RTCPeerConnection.prototype.removeTrack=function(e){r.apply(this,arguments);let t=this._senders.indexOf(e);t!==-1&&this._senders.splice(t,1)}}let n=e.RTCPeerConnection.prototype.addStream;e.RTCPeerConnection.prototype.addStream=function(e){this._senders=this._senders||[],n.apply(this,[e]),e.getTracks().forEach(e=>{this._senders.push(t(this,e))})};let r=e.RTCPeerConnection.prototype.removeStream;e.RTCPeerConnection.prototype.removeStream=function(e){this._senders=this._senders||[],r.apply(this,[e]),e.getTracks().forEach(e=>{let t=this._senders.find(t=>t.track===e);t&&this._senders.splice(this._senders.indexOf(t),1)})}}else if(typeof e==`object`&&e.RTCPeerConnection&&`getSenders`in e.RTCPeerConnection.prototype&&`createDTMFSender`in e.RTCPeerConnection.prototype&&e.RTCRtpSender&&!(`dtmf`in e.RTCRtpSender.prototype)){let t=e.RTCPeerConnection.prototype.getSenders;e.RTCPeerConnection.prototype.getSenders=function(){let e=t.apply(this,[]);return e.forEach(e=>e._pc=this),e},Object.defineProperty(e.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this._dtmf=this.track.kind===`audio`?this._pc.createDTMFSender(this.track):null),this._dtmf}})}}function f8(e,t){if(t.version>=67||!(typeof e==`object`&&e.RTCPeerConnection&&e.RTCRtpSender&&e.RTCRtpReceiver))return;if(!(`getStats`in e.RTCRtpSender.prototype)){let t=e.RTCPeerConnection.prototype.getSenders;t&&(e.RTCPeerConnection.prototype.getSenders=function(){let e=t.apply(this,[]);return e.forEach(e=>e._pc=this),e});let n=e.RTCPeerConnection.prototype.addTrack;n&&(e.RTCPeerConnection.prototype.addTrack=function(){let e=n.apply(this,arguments);return e._pc=this,e}),e.RTCRtpSender.prototype.getStats=function(){let e=this;return this._pc.getStats().then(t=>a8(t,e.track,!0))}}if(!(`getStats`in e.RTCRtpReceiver.prototype)){let t=e.RTCPeerConnection.prototype.getReceivers;t&&(e.RTCPeerConnection.prototype.getReceivers=function(){let e=t.apply(this,[]);return e.forEach(e=>e._pc=this),e}),wb(e,`track`,e=>(e.receiver._pc=e.srcElement,e)),e.RTCRtpReceiver.prototype.getStats=function(){let e=this;return this._pc.getStats().then(t=>a8(t,e.track,!1))}}if(!(`getStats`in e.RTCRtpSender.prototype&&`getStats`in e.RTCRtpReceiver.prototype))return;let n=e.RTCPeerConnection.prototype.getStats;e.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof e.MediaStreamTrack){let e=arguments[0],t,n,r;return this.getSenders().forEach(n=>{n.track===e&&(t?r=!0:t=n)}),this.getReceivers().forEach(t=>(t.track===e&&(n?r=!0:n=t),t.track===e)),r||t&&n?Promise.reject(new DOMException(`There are more than one sender or receiver for the track.`,`InvalidAccessError`)):t?t.getStats():n?n.getStats():Promise.reject(new DOMException(`There is no sender or receiver for the track.`,`InvalidAccessError`))}return n.apply(this,arguments)}}function p8(e){e.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(e=>this._shimmedLocalStreams[e][0])};let t=e.RTCPeerConnection.prototype.addTrack;e.RTCPeerConnection.prototype.addTrack=function(e,n){if(!n)return t.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let r=t.apply(this,arguments);return this._shimmedLocalStreams[n.id]?this._shimmedLocalStreams[n.id].indexOf(r)===-1&&this._shimmedLocalStreams[n.id].push(r):this._shimmedLocalStreams[n.id]=[n,r],r};let n=e.RTCPeerConnection.prototype.addStream;e.RTCPeerConnection.prototype.addStream=function(e){this._shimmedLocalStreams=this._shimmedLocalStreams||{},e.getTracks().forEach(e=>{if(this.getSenders().find(t=>t.track===e))throw new DOMException(`Track already exists.`,`InvalidAccessError`)});let t=this.getSenders();n.apply(this,arguments);let r=this.getSenders().filter(e=>t.indexOf(e)===-1);this._shimmedLocalStreams[e.id]=[e].concat(r)};let r=e.RTCPeerConnection.prototype.removeStream;e.RTCPeerConnection.prototype.removeStream=function(e){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[e.id],r.apply(this,arguments)};let i=e.RTCPeerConnection.prototype.removeTrack;e.RTCPeerConnection.prototype.removeTrack=function(e){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},e&&Object.keys(this._shimmedLocalStreams).forEach(t=>{let n=this._shimmedLocalStreams[t].indexOf(e);n!==-1&&this._shimmedLocalStreams[t].splice(n,1),this._shimmedLocalStreams[t].length===1&&delete this._shimmedLocalStreams[t]}),i.apply(this,arguments)}}function m8(e,t){if(!e.RTCPeerConnection)return;if(e.RTCPeerConnection.prototype.addTrack&&t.version>=65)return p8(e);let n=e.RTCPeerConnection.prototype.getLocalStreams;e.RTCPeerConnection.prototype.getLocalStreams=function(){let e=n.apply(this);return this._reverseStreams=this._reverseStreams||{},e.map(e=>this._reverseStreams[e.id])};let r=e.RTCPeerConnection.prototype.addStream;e.RTCPeerConnection.prototype.addStream=function(t){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},t.getTracks().forEach(e=>{if(this.getSenders().find(t=>t.track===e))throw new DOMException(`Track already exists.`,`InvalidAccessError`)}),!this._reverseStreams[t.id]){let n=new e.MediaStream(t.getTracks());this._streams[t.id]=n,this._reverseStreams[n.id]=t,t=n}r.apply(this,[t])};let i=e.RTCPeerConnection.prototype.removeStream;function a(e,t){let n=t.sdp;return Object.keys(e._reverseStreams||[]).forEach(t=>{let r=e._reverseStreams[t],i=e._streams[r.id];n=n.replace(new RegExp(i.id,`g`),r.id)}),new RTCSessionDescription({type:t.type,sdp:n})}e.RTCPeerConnection.prototype.removeStream=function(e){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},i.apply(this,[this._streams[e.id]||e]),delete this._reverseStreams[this._streams[e.id]?this._streams[e.id].id:e.id],delete this._streams[e.id]},e.RTCPeerConnection.prototype.addTrack=function(t,n){if(this.signalingState===`closed`)throw new DOMException(`The RTCPeerConnection's signalingState is 'closed'.`,`InvalidStateError`);let r=[].slice.call(arguments,1);if(r.length!==1||!r[0].getTracks().find(e=>e===t))throw new DOMException(`The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.`,`NotSupportedError`);if(this.getSenders().find(e=>e.track===t))throw new DOMException(`Track already exists.`,`InvalidAccessError`);this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let i=this._streams[n.id];if(i)i.addTrack(t),Promise.resolve().then(()=>{this.dispatchEvent(new Event(`negotiationneeded`))});else{let r=new e.MediaStream([t]);this._streams[n.id]=r,this._reverseStreams[r.id]=n,this.addStream(r)}return this.getSenders().find(e=>e.track===t)},[`createOffer`,`createAnswer`].forEach(function(t){let n=e.RTCPeerConnection.prototype[t],r={[t](){let e=arguments;return arguments.length&&typeof arguments[0]==`function`?n.apply(this,[t=>{let n=a(this,t);e[0].apply(null,[n])},t=>{e[1]&&e[1].apply(null,t)},arguments[2]]):n.apply(this,arguments).then(e=>a(this,e))}};e.RTCPeerConnection.prototype[t]=r[t]});let o=e.RTCPeerConnection.prototype.setLocalDescription;e.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type||(arguments[0]=function(e,t){let n=t.sdp;return Object.keys(e._reverseStreams||[]).forEach(t=>{let r=e._reverseStreams[t],i=e._streams[r.id];n=n.replace(new RegExp(r.id,`g`),i.id)}),new RTCSessionDescription({type:t.type,sdp:n})}(this,arguments[0])),o.apply(this,arguments)};let s=Object.getOwnPropertyDescriptor(e.RTCPeerConnection.prototype,`localDescription`);Object.defineProperty(e.RTCPeerConnection.prototype,"localDescription",{get(){let e=s.get.apply(this);return e.type===``?e:a(this,e)}}),e.RTCPeerConnection.prototype.removeTrack=function(e){if(this.signalingState===`closed`)throw new DOMException(`The RTCPeerConnection's signalingState is 'closed'.`,`InvalidStateError`);if(!e._pc)throw new DOMException(`Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.`,`TypeError`);if(e._pc!==this)throw new DOMException(`Sender was not created by this connection.`,`InvalidAccessError`);this._streams=this._streams||{};let t;Object.keys(this._streams).forEach(n=>{this._streams[n].getTracks().find(t=>e.track===t)&&(t=this._streams[n])}),t&&(t.getTracks().length===1?this.removeStream(this._reverseStreams[t.id]):t.removeTrack(e.track),this.dispatchEvent(new Event(`negotiationneeded`)))}}function h8(e,t){!e.RTCPeerConnection&&e.webkitRTCPeerConnection&&(e.RTCPeerConnection=e.webkitRTCPeerConnection),e.RTCPeerConnection&&t.version<53&&[`setLocalDescription`,`setRemoteDescription`,`addIceCandidate`].forEach(function(t){let n=e.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t===`addIceCandidate`?e.RTCIceCandidate:e.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};e.RTCPeerConnection.prototype[t]=r[t]})}function g8(e,t){t.version>102||wb(e,`negotiationneeded`,e=>{let n=e.target;if(!((t.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics===`plan-b`)&&n.signalingState!==`stable`))return e})}function _8(e,t){let n=e&&e.navigator;if(!n.mediaDevices)return;let r=e&&e.MediaStreamTrack;if(n.getUserMedia=function(e,t,r){t8(`navigator.getUserMedia`,`navigator.mediaDevices.getUserMedia`),n.mediaDevices.getUserMedia(e).then(t,r)},!(t.version>55&&`autoGainControl`in n.mediaDevices.getSupportedConstraints())){let e=function(e,t,n){t in e&&!(n in e)&&(e[n]=e[t],delete e[t])},t=n.mediaDevices.getUserMedia.bind(n.mediaDevices);if(n.mediaDevices.getUserMedia=function(n){return typeof n==`object`&&typeof n.audio==`object`&&(n=JSON.parse(JSON.stringify(n)),e(n.audio,`autoGainControl`,`mozAutoGainControl`),e(n.audio,`noiseSuppression`,`mozNoiseSuppression`)),t(n)},r&&r.prototype.getSettings){let t=r.prototype.getSettings;r.prototype.getSettings=function(){let n=t.apply(this,arguments);return e(n,`mozAutoGainControl`,`autoGainControl`),e(n,`mozNoiseSuppression`,`noiseSuppression`),n}}if(r&&r.prototype.applyConstraints){let t=r.prototype.applyConstraints;r.prototype.applyConstraints=function(n){return this.kind===`audio`&&typeof n==`object`&&(n=JSON.parse(JSON.stringify(n)),e(n,`autoGainControl`,`mozAutoGainControl`),e(n,`noiseSuppression`,`mozNoiseSuppression`)),t.apply(this,[n])}}}}function v8(e,t){e.navigator.mediaDevices&&(e.navigator.mediaDevices&&`getDisplayMedia`in e.navigator.mediaDevices||(e.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){let e=new DOMException(`getDisplayMedia without video constraints is undefined`);return e.name=`NotFoundError`,e.code=8,Promise.reject(e)}return n.video===!0?n.video={mediaSource:t}:n.video.mediaSource=t,e.navigator.mediaDevices.getUserMedia(n)}))}var y8=e({shimAddTransceiver:()=>ex,shimCreateAnswer:()=>rx,shimCreateOffer:()=>nx,shimGetDisplayMedia:()=>v8,shimGetParameters:()=>tx,shimGetStats:()=>S8,shimGetUserMedia:()=>_8,shimOnTrack:()=>b8,shimPeerConnection:()=>x8,shimRTCDataChannel:()=>E8,shimReceiverGetStats:()=>w8,shimRemoveStream:()=>T8,shimSenderGetStats:()=>C8});function b8(e){typeof e==`object`&&e.RTCTrackEvent&&`receiver`in e.RTCTrackEvent.prototype&&!(`transceiver`in e.RTCTrackEvent.prototype)&&Object.defineProperty(e.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function x8(e,t){typeof e==`object`&&(e.RTCPeerConnection||e.mozRTCPeerConnection)&&(!e.RTCPeerConnection&&e.mozRTCPeerConnection&&(e.RTCPeerConnection=e.mozRTCPeerConnection),t.version<53&&[`setLocalDescription`,`setRemoteDescription`,`addIceCandidate`].forEach(function(t){let n=e.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t===`addIceCandidate`?e.RTCIceCandidate:e.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};e.RTCPeerConnection.prototype[t]=r[t]}))}function S8(e,t){if(typeof e!=`object`||!(e.RTCPeerConnection||e.mozRTCPeerConnection)||t.version>=151)return;let n={inboundrtp:`inbound-rtp`,outboundrtp:`outbound-rtp`,candidatepair:`candidate-pair`,localcandidate:`local-candidate`,remotecandidate:`remote-candidate`},r=e.RTCPeerConnection.prototype.getStats;e.RTCPeerConnection.prototype.getStats=function(){let[e,i,a]=arguments;return this.signalingState===`closed`?Promise.resolve(new Map):r.apply(this,[e||null]).then(e=>{if(t.version<53&&!i)try{e.forEach(e=>{e.type=n[e.type]||e.type})}catch(t){if(t.name!==`TypeError`)throw t;e.forEach((t,r)=>{e.set(r,Object.assign({},t,{type:n[t.type]||t.type}))})}return e}).then(i,a)}}function C8(e){if(!(typeof e==`object`&&e.RTCPeerConnection&&e.RTCRtpSender)||e.RTCRtpSender&&`getStats`in e.RTCRtpSender.prototype)return;let t=e.RTCPeerConnection.prototype.getSenders;t&&(e.RTCPeerConnection.prototype.getSenders=function(){let e=t.apply(this,[]);return e.forEach(e=>e._pc=this),e});let n=e.RTCPeerConnection.prototype.addTrack;n&&(e.RTCPeerConnection.prototype.addTrack=function(){let e=n.apply(this,arguments);return e._pc=this,e}),e.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function w8(e){if(!(typeof e==`object`&&e.RTCPeerConnection&&e.RTCRtpSender)||e.RTCRtpSender&&`getStats`in e.RTCRtpReceiver.prototype)return;let t=e.RTCPeerConnection.prototype.getReceivers;t&&(e.RTCPeerConnection.prototype.getReceivers=function(){let e=t.apply(this,[]);return e.forEach(e=>e._pc=this),e}),wb(e,`track`,e=>(e.receiver._pc=e.srcElement,e)),e.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function T8(e){!e.RTCPeerConnection||`removeStream`in e.RTCPeerConnection.prototype||(e.RTCPeerConnection.prototype.removeStream=function(e){t8(`removeStream`,`removeTrack`),this.getSenders().forEach(t=>{t.track&&e.getTracks().includes(t.track)&&this.removeTrack(t)})})}function E8(e){e.DataChannel&&!e.RTCDataChannel&&(e.RTCDataChannel=e.DataChannel)}function ex(e,t){if(!(typeof e==`object`&&e.RTCPeerConnection)||t.version>=110)return;let n=e.RTCPeerConnection.prototype.addTransceiver;n&&(e.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let e=arguments[1]&&arguments[1].sendEncodings;e===void 0&&(e=[]),e=[...e];let t=e.length>0;t&&e.forEach(e=>{if(`rid`in e&&!/^[a-z0-9]{0,16}$/i.test(e.rid))throw TypeError(`Invalid RID value provided.`);if(`scaleResolutionDownBy`in e&&!(parseFloat(e.scaleResolutionDownBy)>=1))throw RangeError(`scale_resolution_down_by must be >= 1.0`);if(`maxFramerate`in e&&!(parseFloat(e.maxFramerate)>=0))throw RangeError(`max_framerate must be >= 0.0`)});let r=n.apply(this,arguments);if(t){let{sender:t}=r,n=t.getParameters();(!(`encodings`in n)||n.encodings.length===1&&Object.keys(n.encodings[0]).length===0)&&(n.encodings=e,t.sendEncodings=e,this.setParametersPromises.push(t.setParameters(n).then(()=>{delete t.sendEncodings}).catch(()=>{delete t.sendEncodings})))}return r})}function tx(e,t){if(!(typeof e==`object`&&e.RTCRtpSender)||t.version>=110)return;let n=e.RTCRtpSender.prototype.getParameters;n&&(e.RTCRtpSender.prototype.getParameters=function(){let e=n.apply(this,arguments);return`encodings`in e||(e.encodings=[].concat(this.sendEncodings||[{}])),e})}function nx(e,t){if(!(typeof e==`object`&&e.RTCPeerConnection)||t.version>=110)return;let n=e.RTCPeerConnection.prototype.createOffer;e.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>n.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):n.apply(this,arguments)}}function rx(e,t){if(!(typeof e==`object`&&e.RTCPeerConnection)||t.version>=110)return;let n=e.RTCPeerConnection.prototype.createAnswer;e.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>n.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):n.apply(this,arguments)}}var ix=e({shimAudioContext:()=>px,shimCallbacksAPI:()=>sx,shimConstraints:()=>lx,shimCreateOfferLegacy:()=>fx,shimGetUserMedia:()=>cx,shimLocalStreamsAPI:()=>ax,shimRTCIceServerUrls:()=>ux,shimRemoteStreamsAPI:()=>ox,shimTrackEventTransceiver:()=>dx});function ax(e){if(typeof e==`object`&&e.RTCPeerConnection){if(`getLocalStreams`in e.RTCPeerConnection.prototype||(e.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||=[],this._localStreams}),!(`addStream`in e.RTCPeerConnection.prototype)){let t=e.RTCPeerConnection.prototype.addTrack;e.RTCPeerConnection.prototype.addStream=function(e){this._localStreams||=[],this._localStreams.includes(e)||this._localStreams.push(e),e.getAudioTracks().forEach(n=>t.call(this,n,e)),e.getVideoTracks().forEach(n=>t.call(this,n,e))},e.RTCPeerConnection.prototype.addTrack=function(e,...n){return n&&n.forEach(e=>{this._localStreams?this._localStreams.includes(e)||this._localStreams.push(e):this._localStreams=[e]}),t.apply(this,arguments)}}`removeStream`in e.RTCPeerConnection.prototype||(e.RTCPeerConnection.prototype.removeStream=function(e){this._localStreams||=[];let t=this._localStreams.indexOf(e);if(t===-1)return;this._localStreams.splice(t,1);let n=e.getTracks();this.getSenders().forEach(e=>{n.includes(e.track)&&this.removeTrack(e)})})}}function ox(e){if(typeof e==`object`&&e.RTCPeerConnection&&(`getRemoteStreams`in e.RTCPeerConnection.prototype||(e.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!(`onaddstream`in e.RTCPeerConnection.prototype))){Object.defineProperty(e.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(e){this._onaddstream&&(this.removeEventListener(`addstream`,this._onaddstream),this.removeEventListener(`track`,this._onaddstreampoly)),this.addEventListener(`addstream`,this._onaddstream=e),this.addEventListener(`track`,this._onaddstreampoly=e=>{e.streams.forEach(e=>{if(this._remoteStreams||=[],this._remoteStreams.includes(e))return;this._remoteStreams.push(e);let t=new Event(`addstream`);t.stream=e,this.dispatchEvent(t)})})}});let t=e.RTCPeerConnection.prototype.setRemoteDescription;e.RTCPeerConnection.prototype.setRemoteDescription=function(){let e=this;return this._onaddstreampoly||this.addEventListener(`track`,this._onaddstreampoly=function(t){t.streams.forEach(t=>{if(e._remoteStreams||=[],e._remoteStreams.indexOf(t)>=0)return;e._remoteStreams.push(t);let n=new Event(`addstream`);n.stream=t,e.dispatchEvent(n)})}),t.apply(e,arguments)}}}function sx(e){if(typeof e!=`object`||!e.RTCPeerConnection)return;let t=e.RTCPeerConnection.prototype,n=t.createOffer,r=t.createAnswer,i=t.setLocalDescription,a=t.setRemoteDescription,o=t.addIceCandidate;t.createOffer=function(e,t){let r=arguments.length>=2?arguments[2]:arguments[0],i=n.apply(this,[r]);return t?(i.then(e,t),Promise.resolve()):i},t.createAnswer=function(e,t){let n=arguments.length>=2?arguments[2]:arguments[0],i=r.apply(this,[n]);return t?(i.then(e,t),Promise.resolve()):i};let s=function(e,t,n){let r=i.apply(this,[e]);return n?(r.then(t,n),Promise.resolve()):r};t.setLocalDescription=s,s=function(e,t,n){let r=a.apply(this,[e]);return n?(r.then(t,n),Promise.resolve()):r},t.setRemoteDescription=s,s=function(e,t,n){let r=o.apply(this,[e]);return n?(r.then(t,n),Promise.resolve()):r},t.addIceCandidate=s}function cx(e){let t=e&&e.navigator;if(t.mediaDevices&&t.mediaDevices.getUserMedia){let e=t.mediaDevices,n=e.getUserMedia.bind(e);t.mediaDevices.getUserMedia=e=>n(lx(e))}!t.getUserMedia&&t.mediaDevices&&t.mediaDevices.getUserMedia&&(t.getUserMedia=function(e,n,r){t.mediaDevices.getUserMedia(e).then(n,r)}.bind(t))}function lx(e){return e&&e.video!==void 0?Object.assign({},e,{video:r8(e.video)}):e}function ux(e){if(!e.RTCPeerConnection)return;let t=e.RTCPeerConnection;e.RTCPeerConnection=function(e,n){if(e&&e.iceServers){let t=[];for(let n=0;n<e.iceServers.length;n++){let r=e.iceServers[n];r.urls===void 0&&r.url?(t8(`RTCIceServer.url`,`RTCIceServer.urls`),r=JSON.parse(JSON.stringify(r)),r.urls=r.url,delete r.url,t.push(r)):t.push(e.iceServers[n])}e.iceServers=t}return new t(e,n)},e.RTCPeerConnection.prototype=t.prototype,`generateCertificate`in t&&Object.defineProperty(e.RTCPeerConnection,"generateCertificate",{get(){return t.generateCertificate}})}function dx(e){typeof e==`object`&&e.RTCTrackEvent&&`receiver`in e.RTCTrackEvent.prototype&&!(`transceiver`in e.RTCTrackEvent.prototype)&&Object.defineProperty(e.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function fx(e){let t=e.RTCPeerConnection.prototype.createOffer;e.RTCPeerConnection.prototype.createOffer=function(e){if(e){e.offerToReceiveAudio!==void 0&&(e.offerToReceiveAudio=!!e.offerToReceiveAudio);let t=this.getTransceivers().find(e=>e.receiver.track.kind===`audio`);e.offerToReceiveAudio===!1&&t?t.direction===`sendrecv`?t.setDirection?t.setDirection(`sendonly`):t.direction=`sendonly`:t.direction===`recvonly`&&(t.setDirection?t.setDirection(`inactive`):t.direction=`inactive`):e.offerToReceiveAudio===!0&&!t&&this.addTransceiver(`audio`,{direction:`recvonly`}),e.offerToReceiveVideo!==void 0&&(e.offerToReceiveVideo=!!e.offerToReceiveVideo);let n=this.getTransceivers().find(e=>e.receiver.track.kind===`video`);e.offerToReceiveVideo===!1&&n?n.direction===`sendrecv`?n.setDirection?n.setDirection(`sendonly`):n.direction=`sendonly`:n.direction===`recvonly`&&(n.setDirection?n.setDirection(`inactive`):n.direction=`inactive`):e.offerToReceiveVideo===!0&&!n&&this.addTransceiver(`video`,{direction:`recvonly`})}return t.apply(this,arguments)}}function px(e){typeof e!=`object`||e.AudioContext||(e.AudioContext=e.webkitAudioContext)}var mx=((e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports))(((e,t)=>{var n={};n.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)},n.localCName=n.generateIdentifier(),n.splitLines=function(e){return e.trim().split(`
`).map(e=>e.trim())},n.splitSections=function(e){return e.split(`
m=`).map((e,t)=>(t>0?`m=`+e:e).trim()+`\r
`)},n.getDescription=function(e){let t=n.splitSections(e);return t&&t[0]},n.getMediaSections=function(e){let t=n.splitSections(e);return t.shift(),t},n.matchPrefix=function(e,t){return n.splitLines(e).filter(e=>e.indexOf(t)===0)},n.parseCandidate=function(e){let t;t=e.indexOf(`a=candidate:`)===0?e.substring(12).split(` `):e.substring(10).split(` `);let n={foundation:t[0],component:{1:`rtp`,2:`rtcp`}[t[1]]||t[1],protocol:t[2].toLowerCase(),priority:parseInt(t[3],10),ip:t[4],address:t[4],port:parseInt(t[5],10),type:t[7]};for(let e=8;e<t.length;e+=2)switch(t[e]){case`raddr`:n.relatedAddress=t[e+1];break;case`rport`:n.relatedPort=parseInt(t[e+1],10);break;case`tcptype`:n.tcpType=t[e+1];break;case`ufrag`:n.ufrag=t[e+1],n.usernameFragment=t[e+1];break;default:n[t[e]]===void 0&&(n[t[e]]=t[e+1])}return n},n.writeCandidate=function(e){let t=[];t.push(e.foundation);let n=e.component;n===`rtp`?t.push(1):n===`rtcp`?t.push(2):t.push(n),t.push(e.protocol.toUpperCase()),t.push(e.priority),t.push(e.address||e.ip),t.push(e.port);let r=e.type;return t.push(`typ`),t.push(r),r!==`host`&&e.relatedAddress&&e.relatedPort!==void 0&&(t.push(`raddr`),t.push(e.relatedAddress),t.push(`rport`),t.push(e.relatedPort)),e.tcpType&&e.protocol.toLowerCase()===`tcp`&&(t.push(`tcptype`),t.push(e.tcpType)),(e.usernameFragment||e.ufrag)&&(t.push(`ufrag`),t.push(e.usernameFragment||e.ufrag)),`candidate:`+t.join(` `)},n.parseIceOptions=function(e){return e.substring(14).split(` `)},n.parseRtpMap=function(e){let t=e.substring(9).split(` `),n={payloadType:parseInt(t.shift(),10)};return t=t[0].split(`/`),n.name=t[0],n.clockRate=parseInt(t[1],10),n.channels=t.length===3?parseInt(t[2],10):1,n.numChannels=n.channels,n},n.writeRtpMap=function(e){let t=e.payloadType;e.preferredPayloadType!==void 0&&(t=e.preferredPayloadType);let n=e.channels||e.numChannels||1;return`a=rtpmap:`+t+` `+e.name+`/`+e.clockRate+(n===1?``:`/`+n)+`\r
`},n.parseExtmap=function(e){let t=e.substring(9).split(` `);return{id:parseInt(t[0],10),direction:t[0].indexOf(`/`)>0?t[0].split(`/`)[1]:`sendrecv`,uri:t[1],attributes:t.slice(2).join(` `)}},n.writeExtmap=function(e){return`a=extmap:`+(e.id||e.preferredId)+(e.direction&&e.direction!==`sendrecv`?`/`+e.direction:``)+` `+e.uri+(e.attributes?` `+e.attributes:``)+`\r
`},n.parseFmtp=function(e){let t={},n=e.substring(e.indexOf(` `)+1).split(`;`);for(let e=0;e<n.length;e++){let[r,...i]=n[e].trim().split(`=`);t[r.trim()]=i.length?i.join(`=`):void 0}return t},n.writeFmtp=function(e){let t=``,n=e.payloadType;if(e.preferredPayloadType!==void 0&&(n=e.preferredPayloadType),e.parameters&&Object.keys(e.parameters).length){let r=[];Object.keys(e.parameters).forEach(t=>{e.parameters[t]===void 0?r.push(t):r.push(t+`=`+e.parameters[t])}),t+=`a=fmtp:`+n+` `+r.join(`;`)+`\r
`}return t},n.parseRtcpFb=function(e){let t=e.substring(e.indexOf(` `)+1).split(` `);return{type:t.shift(),parameter:t.join(` `)}},n.writeRtcpFb=function(e){let t=``,n=e.payloadType;return e.preferredPayloadType!==void 0&&(n=e.preferredPayloadType),e.rtcpFeedback&&e.rtcpFeedback.length&&e.rtcpFeedback.forEach(e=>{t+=`a=rtcp-fb:`+n+` `+e.type+(e.parameter&&e.parameter.length?` `+e.parameter:``)+`\r
`}),t},n.parseSsrcMedia=function(e){let t=e.indexOf(` `),n={ssrc:parseInt(e.substring(7,t),10)},r=e.indexOf(`:`,t);return r>-1?(n.attribute=e.substring(t+1,r),n.value=e.substring(r+1)):n.attribute=e.substring(t+1),n},n.parseSsrcGroup=function(e){let t=e.substring(13).split(` `);return{semantics:t.shift(),ssrcs:t.map(e=>parseInt(e,10))}},n.getMid=function(e){let t=n.matchPrefix(e,`a=mid:`)[0];if(t)return t.substring(6)},n.parseFingerprint=function(e){let t=e.substring(14).split(` `);return{algorithm:t[0].toLowerCase(),value:t[1].toUpperCase()}},n.getDtlsParameters=function(e,t){return{role:`auto`,fingerprints:n.matchPrefix(e+t,`a=fingerprint:`).map(n.parseFingerprint)}},n.writeDtlsParameters=function(e,t){let n=`a=setup:`+t+`\r
`;return e.fingerprints.forEach(e=>{n+=`a=fingerprint:`+e.algorithm+` `+e.value+`\r
`}),n},n.parseCryptoLine=function(e){let t=e.substring(9).split(` `);return{tag:parseInt(t[0],10),cryptoSuite:t[1],keyParams:t[2],sessionParams:t.slice(3)}},n.writeCryptoLine=function(e){return`a=crypto:`+e.tag+` `+e.cryptoSuite+` `+(typeof e.keyParams==`object`?n.writeCryptoKeyParams(e.keyParams):e.keyParams)+(e.sessionParams?` `+e.sessionParams.join(` `):``)+`\r
`},n.parseCryptoKeyParams=function(e){if(e.indexOf(`inline:`)!==0)return null;let t=e.substring(7).split(`|`);return{keyMethod:`inline`,keySalt:t[0],lifeTime:t[1],mkiValue:t[2]?t[2].split(`:`)[0]:void 0,mkiLength:t[2]?t[2].split(`:`)[1]:void 0}},n.writeCryptoKeyParams=function(e){return e.keyMethod+`:`+e.keySalt+(e.lifeTime?`|`+e.lifeTime:``)+(e.mkiValue&&e.mkiLength?`|`+e.mkiValue+`:`+e.mkiLength:``)},n.getCryptoParameters=function(e,t){return n.matchPrefix(e+t,`a=crypto:`).map(n.parseCryptoLine)},n.getIceParameters=function(e,t){let r=n.matchPrefix(e+t,`a=ice-ufrag:`)[0],i=n.matchPrefix(e+t,`a=ice-pwd:`)[0];return r&&i?{usernameFragment:r.substring(12),password:i.substring(10)}:null},n.writeIceParameters=function(e){let t=`a=ice-ufrag:`+e.usernameFragment+`\r
a=ice-pwd:`+e.password+`\r
`;return e.iceLite&&(t+=`a=ice-lite\r
`),t},n.parseRtpParameters=function(e){let t={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},r=n.splitLines(e)[0].split(` `);t.profile=r[2];for(let i=3;i<r.length;i++){let a=r[i],o=n.matchPrefix(e,`a=rtpmap:`+a+` `)[0];if(o){let r=n.parseRtpMap(o),i=n.matchPrefix(e,`a=fmtp:`+a+` `);switch(r.parameters=i.length?n.parseFmtp(i[0]):{},r.rtcpFeedback=n.matchPrefix(e,`a=rtcp-fb:`+a+` `).map(n.parseRtcpFb),t.codecs.push(r),r.name.toUpperCase()){case`RED`:case`ULPFEC`:t.fecMechanisms.push(r.name.toUpperCase())}}}n.matchPrefix(e,`a=extmap:`).forEach(e=>{t.headerExtensions.push(n.parseExtmap(e))});let i=n.matchPrefix(e,`a=rtcp-fb:* `).map(n.parseRtcpFb);return t.codecs.forEach(e=>{i.forEach(t=>{e.rtcpFeedback.find(e=>e.type===t.type&&e.parameter===t.parameter)||e.rtcpFeedback.push(t)})}),t},n.writeRtpDescription=function(e,t){let r=``;r+=`m=`+e+` `,r+=t.codecs.length>0?`9`:`0`,r+=` `+(t.profile||`UDP/TLS/RTP/SAVPF`)+` `,r+=t.codecs.map(e=>e.preferredPayloadType===void 0?e.payloadType:e.preferredPayloadType).join(` `)+`\r
`,r+=`c=IN IP4 0.0.0.0\r
`,r+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,t.codecs.forEach(e=>{r+=n.writeRtpMap(e),r+=n.writeFmtp(e),r+=n.writeRtcpFb(e)});let i=0;return t.codecs.forEach(e=>{e.maxptime>i&&(i=e.maxptime)}),i>0&&(r+=`a=maxptime:`+i+`\r
`),t.headerExtensions&&t.headerExtensions.forEach(e=>{r+=n.writeExtmap(e)}),r},n.parseRtpEncodingParameters=function(e){let t=[],r=n.parseRtpParameters(e),i=r.fecMechanisms.indexOf(`RED`)!==-1,a=r.fecMechanisms.indexOf(`ULPFEC`)!==-1,o=n.matchPrefix(e,`a=ssrc:`).map(e=>n.parseSsrcMedia(e)).filter(e=>e.attribute===`cname`),s=o.length>0&&o[0].ssrc,c,l=n.matchPrefix(e,`a=ssrc-group:FID`).map(e=>e.substring(17).split(` `).map(e=>parseInt(e,10)));l.length>0&&l[0].length>1&&l[0][0]===s&&(c=l[0][1]),r.codecs.forEach(e=>{if(e.name.toUpperCase()===`RTX`&&e.parameters.apt){let n={ssrc:s,codecPayloadType:parseInt(e.parameters.apt,10)};s&&c&&(n.rtx={ssrc:c}),t.push(n),i&&(n=JSON.parse(JSON.stringify(n)),n.fec={ssrc:s,mechanism:a?`red+ulpfec`:`red`},t.push(n))}}),t.length===0&&s&&t.push({ssrc:s});let u=n.matchPrefix(e,`b=`);return u.length&&(u=u[0].indexOf(`b=TIAS:`)===0?parseInt(u[0].substring(7),10):u[0].indexOf(`b=AS:`)===0?parseInt(u[0].substring(5),10)*1e3*.95-16e3:void 0,t.forEach(e=>{e.maxBitrate=u})),t},n.parseRtcpParameters=function(e){let t={},r=n.matchPrefix(e,`a=ssrc:`).map(e=>n.parseSsrcMedia(e)).filter(e=>e.attribute===`cname`)[0];r&&(t.cname=r.value,t.ssrc=r.ssrc);let i=n.matchPrefix(e,`a=rtcp-rsize`);return t.reducedSize=i.length>0,t.compound=i.length===0,t.mux=n.matchPrefix(e,`a=rtcp-mux`).length>0,t},n.writeRtcpParameters=function(e){let t=``;return e.reducedSize&&(t+=`a=rtcp-rsize\r
`),e.mux&&(t+=`a=rtcp-mux\r
`),e.ssrc!==void 0&&e.cname&&(t+=`a=ssrc:`+e.ssrc+` cname:`+e.cname+`\r
`),t},n.parseMsid=function(e){let t,r=n.matchPrefix(e,`a=msid:`);if(r.length===1)return t=r[0].substring(7).split(` `),{stream:t[0],track:t[1]};let i=n.matchPrefix(e,`a=ssrc:`).map(e=>n.parseSsrcMedia(e)).filter(e=>e.attribute===`msid`);if(i.length>0)return t=i[0].value.split(` `),{stream:t[0],track:t[1]}},n.parseSctpDescription=function(e){let t=n.parseMLine(e),r=n.matchPrefix(e,`a=max-message-size:`),i;r.length>0&&(i=parseInt(r[0].substring(19),10)),isNaN(i)&&(i=65536);let a=n.matchPrefix(e,`a=sctp-port:`);if(a.length>0)return{port:parseInt(a[0].substring(12),10),protocol:t.fmt,maxMessageSize:i};let o=n.matchPrefix(e,`a=sctpmap:`);if(o.length>0){let e=o[0].substring(10).split(` `);return{port:parseInt(e[0],10),protocol:e[1],maxMessageSize:i}}},n.writeSctpDescription=function(e,t){let n=[];return n=e.protocol===`DTLS/SCTP`?[`m=`+e.kind+` 9 `+e.protocol+` `+t.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,`a=sctpmap:`+t.port+` `+t.protocol+` 65535\r
`]:[`m=`+e.kind+` 9 `+e.protocol+` `+t.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,`a=sctp-port:`+t.port+`\r
`],t.maxMessageSize!==void 0&&n.push(`a=max-message-size:`+t.maxMessageSize+`\r
`),n.join(``)},n.generateSessionId=function(){return Math.random().toString().substr(2,22)},n.writeSessionBoilerplate=function(e,t,r){let i,a=t===void 0?2:t;return i=e||n.generateSessionId(),`v=0\r
o=`+(r||`thisisadapterortc`)+` `+i+` `+a+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`},n.getDirection=function(e,t){let r=n.splitLines(e);for(let e=0;e<r.length;e++)switch(r[e]){case`a=sendrecv`:case`a=sendonly`:case`a=recvonly`:case`a=inactive`:return r[e].substring(2)}return t?n.getDirection(t):`sendrecv`},n.getKind=function(e){return n.splitLines(e)[0].split(` `)[0].substring(2)},n.isRejected=function(e){return e.split(` `,2)[1]===`0`},n.parseMLine=function(e){let t=n.splitLines(e)[0].substring(2).split(` `);return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(` `)}},n.parseOLine=function(e){let t=n.matchPrefix(e,`o=`)[0].substring(2).split(` `);return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}},n.isValidSDP=function(e){if(typeof e!=`string`||e.length===0)return!1;let t=n.splitLines(e);for(let e=0;e<t.length;e++)if(t[e].length<2||t[e].charAt(1)!==`=`)return!1;return!0},typeof t==`object`&&(t.exports=n)})),hx=e({removeExtmapAllowMixed:()=>Sx,shimAddIceCandidateNullOrEmpty:()=>Cx,shimConnectionState:()=>xx,shimMaxMessageSize:()=>yx,shimParameterlessSetLocalDescription:()=>wx,shimRTCIceCandidate:()=>_x,shimRTCIceCandidateRelayProtocol:()=>vx,shimSendThrowTypeError:()=>bx}),gx=((e,t,n)=>(n=e==null?{}:o(i(e)),s(!e||!e.__esModule||!a.call(e,`default`)?vr(n,`default`,{value:e,enumerable:!0}):n,e)))(mx());function _x(e){if(!e.RTCIceCandidate||e.RTCIceCandidate&&`foundation`in e.RTCIceCandidate.prototype)return;let t=e.RTCIceCandidate;e.RTCIceCandidate=function(e){if(typeof e==`object`&&e.candidate&&e.candidate.indexOf(`a=`)===0&&(e=JSON.parse(JSON.stringify(e)),e.candidate=e.candidate.substring(2)),e.candidate&&e.candidate.length){let n=new t(e),r=gx.default.parseCandidate(e.candidate);for(let e in r)e in n||Object.defineProperty(n,e,{value:r[e]});return n.toJSON=function(){return{candidate:n.candidate,sdpMid:n.sdpMid,sdpMLineIndex:n.sdpMLineIndex,usernameFragment:n.usernameFragment}},n}return new t(e)},e.RTCIceCandidate.prototype=t.prototype,wb(e,`icecandidate`,t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new e.RTCIceCandidate(t.candidate),writable:`false`}),t))}function vx(e){!e.RTCIceCandidate||e.RTCIceCandidate&&`relayProtocol`in e.RTCIceCandidate.prototype||wb(e,`icecandidate`,e=>{if(e.candidate){let t=gx.default.parseCandidate(e.candidate.candidate);t.type===`relay`&&(e.candidate.relayProtocol={0:`tls`,1:`tcp`,2:`udp`}[t.priority>>24])}return e})}function yx(e,t){if(!e.RTCPeerConnection||t.browser===`chrome`&&t.version>102||t.browser===`firefox`&&t.version>=113)return;`sctp`in e.RTCPeerConnection.prototype||Object.defineProperty(e.RTCPeerConnection.prototype,"sctp",{get(){return this._sctp===void 0?null:this._sctp}});let n=function(e){if(!e||!e.sdp)return!1;let t=gx.default.splitSections(e.sdp);return t.shift(),t.some(e=>{let t=gx.default.parseMLine(e);return t&&t.kind===`application`&&t.protocol.indexOf(`SCTP`)!==-1})},r=function(e){let t=e.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(t===null||t.length<2)return-1;let n=parseInt(t[1],10);return n===n?n:-1},i=function(e){let n=65536;return t.browser===`firefox`&&(n=t.version<57?e===-1?16384:0x7ffffff5:t.version<60?t.version===57?65535:65536:0x7ffffff5),n},a=function(e,n){let r=65536;t.browser===`firefox`&&t.version===57&&(r=65535);let i=gx.default.matchPrefix(e.sdp,`a=max-message-size:`);return i.length>0?r=parseInt(i[0].substring(19),10):t.browser===`firefox`&&n!==-1&&(r=0x7ffffff5),r},o=e.RTCPeerConnection.prototype.setRemoteDescription;e.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,t.browser===`chrome`&&t.version>=76){let{sdpSemantics:e}=this.getConfiguration();e===`plan-b`&&Object.defineProperty(this,"sctp",{get(){return this._sctp===void 0?null:this._sctp},enumerable:!0,configurable:!0})}if(n(arguments[0])){let e=r(arguments[0]),t=i(e),n=a(arguments[0],e),o;o=t===0&&n===0?1/0:t===0||n===0?Math.max(t,n):Math.min(t,n);let s={};Object.defineProperty(s,"maxMessageSize",{get(){return o}}),this._sctp=s}return o.apply(this,arguments)}}function bx(e,t){if(!(e.RTCPeerConnection&&`createDataChannel`in e.RTCPeerConnection.prototype)||t.browser===`chrome`&&t.version>=149||t.browser===`firefox`&&t.version>60)return;function n(e,t){let n=e.send;e.send=function(){let r=arguments[0],i=r.length||r.size||r.byteLength;if(e.readyState===`open`&&t.sctp&&i>t.sctp.maxMessageSize)throw TypeError(`Message too large (can send a maximum of `+t.sctp.maxMessageSize+` bytes)`);return n.apply(e,arguments)}}let r=e.RTCPeerConnection.prototype.createDataChannel;e.RTCPeerConnection.prototype.createDataChannel=function(){let e=r.apply(this,arguments);return n(e,this),e},wb(e,`datachannel`,e=>(n(e.channel,e.target),e))}function xx(e){if(!e.RTCPeerConnection||`connectionState`in e.RTCPeerConnection.prototype)return;let t=e.RTCPeerConnection.prototype;Object.defineProperty(t,"connectionState",{get(){return{completed:`connected`,checking:`connecting`}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(t,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(e){this._onconnectionstatechange&&(this.removeEventListener(`connectionstatechange`,this._onconnectionstatechange),delete this._onconnectionstatechange),e&&this.addEventListener(`connectionstatechange`,this._onconnectionstatechange=e)},enumerable:!0,configurable:!0}),[`setLocalDescription`,`setRemoteDescription`].forEach(e=>{let n=t[e];t[e]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=e=>{let t=e.target;if(t._lastConnectionState!==t.connectionState){t._lastConnectionState=t.connectionState;let n=new Event(`connectionstatechange`,e);t.dispatchEvent(n)}return e},this.addEventListener(`iceconnectionstatechange`,this._connectionstatechangepoly)),n.apply(this,arguments)}})}function Sx(e,t){if(!e.RTCPeerConnection||t.browser===`chrome`&&t.version>=71||t.browser===`safari`&&t._safariVersion>=13.1)return;let n=e.RTCPeerConnection.prototype.setRemoteDescription;e.RTCPeerConnection.prototype.setRemoteDescription=function(t){if(t&&t.sdp&&t.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let n=t.sdp.split(`
`).filter(e=>e.trim()!==`a=extmap-allow-mixed`).join(`
`);e.RTCSessionDescription&&t instanceof e.RTCSessionDescription?arguments[0]=new e.RTCSessionDescription({type:t.type,sdp:n}):t.sdp=n}return n.apply(this,arguments)}}function Cx(e,t){if(!(e.RTCPeerConnection&&e.RTCPeerConnection.prototype))return;let n=e.RTCPeerConnection.prototype.addIceCandidate;n&&n.length!==0&&(e.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(t.browser===`chrome`&&t.version<78||t.browser===`firefox`&&t.version<68||t.browser===`safari`)&&arguments[0]&&arguments[0].candidate===``?Promise.resolve():n.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function wx(e,t){if(!(e.RTCPeerConnection&&e.RTCPeerConnection.prototype))return;let n=e.RTCPeerConnection.prototype.setLocalDescription;n&&n.length!==0&&(e.RTCPeerConnection.prototype.setLocalDescription=function(){let e=arguments[0]||{};if(typeof e!=`object`||e.type&&e.sdp)return n.apply(this,arguments);if(!(e={type:e.type,sdp:e.sdp}).type)switch(this.signalingState){case`stable`:case`have-local-offer`:case`have-remote-pranswer`:e.type=`offer`;break;default:e.type=`answer`}return e.sdp||e.type!==`offer`&&e.type!==`answer`?n.apply(this,[e]):(e.type===`offer`?this.createOffer:this.createAnswer).apply(this).then(e=>n.apply(this,[e]))})}var Tx=function({window:e}={},t={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let n=e8,r=function(e){let t={browser:null,version:null};if(e===void 0||!e.navigator||!e.navigator.userAgent)return t.browser=`Not a browser.`,t;let{navigator:n}=e;if(n.userAgentData&&n.userAgentData.brands){let e=n.userAgentData.brands.find(e=>e.brand===`Chromium`);if(e){let t=parseInt(e.version,10);if(t>=90)return{browser:`chrome`,version:t}}}if(n.mozGetUserMedia)t.browser=`firefox`,t.version=parseInt(Cb(n.userAgent,/Firefox\/(\d+)\./,1));else if(n.webkitGetUserMedia||e.isSecureContext===!1&&e.webkitRTCPeerConnection)t.browser=`chrome`,t.version=parseInt(Cb(n.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(e.RTCPeerConnection&&n.userAgent.match(/AppleWebKit\/(\d+)\./))t.browser=`safari`,t.version=parseInt(Cb(n.userAgent,/AppleWebKit\/(\d+)\./,1)),t.supportsUnifiedPlan=e.RTCRtpTransceiver&&`currentDirection`in e.RTCRtpTransceiver.prototype,t._safariVersion=Cb(n.userAgent,/Version\/(\d+(\.?\d+))/,1);else return t.browser=`Not a supported browser.`,t;return t}(e),i={browserDetails:r,commonShim:hx,extractVersion:Cb,disableLog:Tb,disableWarnings:Eb,sdp:gx};switch(r.browser){case`chrome`:if(!c8||!h8||!t.shimChrome)return n(`Chrome shim is not included in this adapter release.`),i;if(r.version===null)return n(`Chrome shim can not determine version, not shimming.`),i;n(`adapter.js shimming chrome.`),i.browserShim=c8,Cx(e,r),wx(e,r),s8(e,r),l8(e,r),h8(e,r),u8(e,r),m8(e,r),d8(e,r),f8(e,r),g8(e,r),_x(e,r),vx(e,r),xx(e,r),yx(e,r),bx(e,r),Sx(e,r);break;case`firefox`:if(!y8||!x8||!t.shimFirefox)return n(`Firefox shim is not included in this adapter release.`),i;n(`adapter.js shimming firefox.`),i.browserShim=y8,Cx(e,r),wx(e,r),_8(e,r),x8(e,r),S8(e,r),b8(e,r),T8(e,r),C8(e,r),w8(e,r),E8(e,r),ex(e,r),tx(e,r),nx(e,r),rx(e,r),_x(e,r),xx(e,r),yx(e,r),bx(e,r);break;case`safari`:if(!ix||!t.shimSafari)return n(`Safari shim is not included in this adapter release.`),i;n(`adapter.js shimming safari.`),i.browserShim=ix,Cx(e,r),wx(e,r),ux(e,r),fx(e,r),sx(e,r),ax(e,r),ox(e,r),dx(e,r),cx(e,r),px(e,r),_x(e,r),vx(e,r),yx(e,r),bx(e,r),Sx(e,r);break;default:n(`Unsupported browser!`)}return i}({window:typeof window>`u`?void 0:window});function Ex(e,t,n,r){Object.defineProperty(e,t,{get:n,set:r,enumerable:!0,configurable:!0})}var e5=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],n=e.byteLength,r=Math.ceil(n/this.chunkedMTU),i=0,a=0;for(;a<n;){let o=Math.min(n,a+this.chunkedMTU),s=e.slice(a,o),c={__peerData:this._dataCount,n:i,data:s,total:r};t.push(c),a=o,i++}return this._dataCount++,t}}},t5=Tx.default||Tx,n5=new class{isWebRTCSupported(){return typeof RTCPeerConnection<`u`}isBrowserSupported(){let e=this.getBrowser(),t=this.getVersion();return this.supportedBrowsers.includes(e)?e===`chrome`?t>=this.minChromeVersion:e===`firefox`?t>=this.minFirefoxVersion:e===`safari`&&!this.isIOS&&t>=this.minSafariVersion:!1}getBrowser(){return t5.browserDetails.browser}getVersion(){return t5.browserDetails.version||0}isUnifiedPlanSupported(){let e=this.getBrowser(),t=t5.browserDetails.version||0;if(e===`chrome`&&t<this.minChromeVersion)return!1;if(e===`firefox`&&t>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!(`currentDirection`in RTCRtpTransceiver.prototype))return!1;let n,r=!1;try{(n=new RTCPeerConnection).addTransceiver(`audio`),r=!0}catch{}finally{n&&n.close()}return r}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<`u`&&[`iPad`,`iPhone`,`iPod`].includes(navigator.platform),this.supportedBrowsers=[`firefox`,`chrome`,`safari`],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},r5=e=>!e||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(e),i5=()=>Math.random().toString(36).slice(2),a5={iceServers:[{urls:`stun:stun.l.google.com:19302`},{urls:[`turn:eu-0.turn.peerjs.com:3478`,`turn:us-0.turn.peerjs.com:3478`],username:`peerjs`,credential:`peerjsp`}],sdpSemantics:`unified-plan`},o5=new class extends e5{noop(){}blobToArrayBuffer(e,t){let n=new FileReader;return n.onload=function(e){e.target&&t(e.target.result)},n.readAsArrayBuffer(e),n}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n)&255;return t.buffer}isSecure(){return location.protocol===`https:`}constructor(...e){super(...e),this.CLOUD_HOST=`0.peerjs.com`,this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=a5,this.browser=n5.getBrowser(),this.browserVersion=n5.getVersion(),this.pack=vb,this.unpack=_b,this.supports=function(){let e={browser:n5.isBrowserSupported(),webRTC:n5.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1},t;if(!e.webRTC)return e;try{t=new RTCPeerConnection(a5),e.audioVideo=!0;let n;try{n=t.createDataChannel(`_PEERJSTEST`,{ordered:!0}),e.data=!0,e.reliable=!!n.ordered;try{n.binaryType=`blob`,e.binaryBlob=!n5.isIOS}catch{}}catch{}finally{n&&n.close()}}catch{}finally{t&&t.close()}return e}(),this.validateId=r5,this.randomToken=i5}},s5=`PeerJS: `,K=new class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let n=[s5,...t];for(let e in n)n[e]instanceof Error&&(n[e]=`(`+n[e].name+`) `+n[e].message);e>=3?console.log(...n):e>=2?console.warn(`WARNING`,...n):e>=1&&console.error(`ERROR`,...n)}constructor(){this._logLevel=0}},c5={},l5=Object.prototype.hasOwnProperty,u5=`~`;function d5(){}function f5(e,t,n){this.fn=e,this.context=t,this.once=n||!1}function p5(e,t,n,r,i){if(typeof n!=`function`)throw TypeError(`The listener must be a function`);var a=new f5(n,r||e,i),o=u5?u5+t:t;return e._events[o]?e._events[o].fn?e._events[o]=[e._events[o],a]:e._events[o].push(a):(e._events[o]=a,e._eventsCount++),e}function m5(e,t){--e._eventsCount===0?e._events=new d5:delete e._events[t]}function h5(){this._events=new d5,this._eventsCount=0}Object.create&&(d5.prototype=Object.create(null),new d5().__proto__||(u5=!1)),h5.prototype.eventNames=function(){var e=[],t,n;if(this._eventsCount===0)return e;for(n in t=this._events)l5.call(t,n)&&e.push(u5?n.slice(1):n);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e},h5.prototype.listeners=function(e){var t=u5?u5+e:e,n=this._events[t];if(!n)return[];if(n.fn)return[n.fn];for(var r=0,i=n.length,a=Array(i);r<i;r++)a[r]=n[r].fn;return a},h5.prototype.listenerCount=function(e){var t=u5?u5+e:e,n=this._events[t];return n?n.fn?1:n.length:0},h5.prototype.emit=function(e,t,n,r,i,a){var o=u5?u5+e:e;if(!this._events[o])return!1;var s=this._events[o],c=arguments.length,l,u;if(s.fn){switch(s.once&&this.removeListener(e,s.fn,void 0,!0),c){case 1:return s.fn.call(s.context),!0;case 2:return s.fn.call(s.context,t),!0;case 3:return s.fn.call(s.context,t,n),!0;case 4:return s.fn.call(s.context,t,n,r),!0;case 5:return s.fn.call(s.context,t,n,r,i),!0;case 6:return s.fn.call(s.context,t,n,r,i,a),!0}for(u=1,l=Array(c-1);u<c;u++)l[u-1]=arguments[u];s.fn.apply(s.context,l)}else{var d=s.length,f;for(u=0;u<d;u++)switch(s[u].once&&this.removeListener(e,s[u].fn,void 0,!0),c){case 1:s[u].fn.call(s[u].context);break;case 2:s[u].fn.call(s[u].context,t);break;case 3:s[u].fn.call(s[u].context,t,n);break;case 4:s[u].fn.call(s[u].context,t,n,r);break;default:if(!l)for(f=1,l=Array(c-1);f<c;f++)l[f-1]=arguments[f];s[u].fn.apply(s[u].context,l)}}return!0},h5.prototype.on=function(e,t,n){return p5(this,e,t,n,!1)},h5.prototype.once=function(e,t,n){return p5(this,e,t,n,!0)},h5.prototype.removeListener=function(e,t,n,r){var i=u5?u5+e:e;if(!this._events[i])return this;if(!t)return m5(this,i),this;var a=this._events[i];if(a.fn)a.fn!==t||r&&!a.once||n&&a.context!==n||m5(this,i);else{for(var o=0,s=[],c=a.length;o<c;o++)(a[o].fn!==t||r&&!a[o].once||n&&a[o].context!==n)&&s.push(a[o]);s.length?this._events[i]=s.length===1?s[0]:s:m5(this,i)}return this},h5.prototype.removeAllListeners=function(e){var t;return e?(t=u5?u5+e:e,this._events[t]&&m5(this,t)):(this._events=new d5,this._eventsCount=0),this},h5.prototype.off=h5.prototype.removeListener,h5.prototype.addListener=h5.prototype.on,h5.prefixed=u5,h5.EventEmitter=h5,c5=h5;var g5={};Ex(g5,`ConnectionType`,()=>_5),Ex(g5,`PeerErrorType`,()=>v5),Ex(g5,`BaseConnectionErrorType`,()=>y5),Ex(g5,`DataConnectionErrorType`,()=>b5),Ex(g5,`SerializationType`,()=>x5),Ex(g5,`SocketEventType`,()=>S5),Ex(g5,`ServerMessageType`,()=>C5);var _5=function(e){return e.Data=`data`,e.Media=`media`,e}({}),v5=function(e){return e.BrowserIncompatible=`browser-incompatible`,e.Disconnected=`disconnected`,e.InvalidID=`invalid-id`,e.InvalidKey=`invalid-key`,e.Network=`network`,e.PeerUnavailable=`peer-unavailable`,e.SslUnavailable=`ssl-unavailable`,e.ServerError=`server-error`,e.SocketError=`socket-error`,e.SocketClosed=`socket-closed`,e.UnavailableID=`unavailable-id`,e.WebRTC=`webrtc`,e}({}),y5=function(e){return e.NegotiationFailed=`negotiation-failed`,e.ConnectionClosed=`connection-closed`,e}({}),b5=function(e){return e.NotOpenYet=`not-open-yet`,e.MessageToBig=`message-too-big`,e}({}),x5=function(e){return e.Binary=`binary`,e.BinaryUTF8=`binary-utf8`,e.JSON=`json`,e.None=`raw`,e}({}),S5=function(e){return e.Message=`message`,e.Disconnected=`disconnected`,e.Error=`error`,e.Close=`close`,e}({}),C5=function(e){return e.Heartbeat=`HEARTBEAT`,e.Candidate=`CANDIDATE`,e.Offer=`OFFER`,e.Answer=`ANSWER`,e.Open=`OPEN`,e.Error=`ERROR`,e.IdTaken=`ID-TAKEN`,e.InvalidKey=`INVALID-KEY`,e.Leave=`LEAVE`,e.Expire=`EXPIRE`,e}({}),w5=`1.5.5`,T5=class extends c5.EventEmitter{constructor(e,t,n,r,i,a=5e3){super(),this.pingInterval=a,this._disconnected=!0,this._messagesQueue=[];let o=e?`wss://`:`ws://`;this._baseUrl=o+t+`:`+n+r+`peerjs?key=`+i}start(e,t){this._id=e;let n=`${this._baseUrl}&id=${e}&token=${t}`;!this._socket&&this._disconnected&&(this._socket=new WebSocket(n+`&version=1.5.5`),this._disconnected=!1,this._socket.onmessage=e=>{let t;try{t=JSON.parse(e.data),K.log(`Server message received:`,t)}catch{K.log(`Invalid server message`,e.data);return}this.emit(S5.Message,t)},this._socket.onclose=e=>{this._disconnected||(K.log(`Socket closed.`,e),this._cleanup(),this._disconnected=!0,this.emit(S5.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),K.log(`Socket open`),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){K.log(`Cannot send heartbeat, because socket closed`);return}let e=JSON.stringify({type:C5.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(S5.Error,`Invalid message`);return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||=(this._cleanup(),!0)}_cleanup(){this._socket&&=(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),void 0),clearTimeout(this._wsPingTimer)}},E5=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===_5.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let n=this.connection,r={ordered:!!e.reliable},i=t.createDataChannel(n.label,r);n._initializeDataChannel(i),this._makeOffer()}else this.handleSDP(`OFFER`,e.sdp)}_startPeerConnection(){K.log(`Creating RTCPeerConnection.`);let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,n=this.connection.connectionId,r=this.connection.type,i=this.connection.provider;K.log(`Listening for ICE candidates.`),e.onicecandidate=e=>{e.candidate&&e.candidate.candidate&&(K.log(`Received ICE candidates for ${t}:`,e.candidate),i.socket.send({type:C5.Candidate,payload:{candidate:e.candidate,type:r,connectionId:n},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case`failed`:K.log(`iceConnectionState is failed, closing connections to `+t),this.connection.emitError(y5.NegotiationFailed,`Negotiation of connection to `+t+` failed.`),this.connection.close();break;case`closed`:K.log(`iceConnectionState is closed, closing connections to `+t),this.connection.emitError(y5.ConnectionClosed,`Connection to `+t+` closed.`),this.connection.close();break;case`disconnected`:K.log(`iceConnectionState changed to disconnected on the connection with `+t);break;case`completed`:e.onicecandidate=()=>{}}this.connection.emit(`iceStateChanged`,e.iceConnectionState)},K.log(`Listening for data channel`),e.ondatachannel=e=>{K.log(`Received data channel`);let r=e.channel;i.getConnection(t,n)._initializeDataChannel(r)},K.log(`Listening for remote stream`),e.ontrack=e=>{K.log(`Received remote stream`);let r=e.streams[0],a=i.getConnection(t,n);a.type===_5.Media&&this._addStreamToMediaConnection(r,a)}}cleanup(){K.log(`Cleaning up PeerConnection to `+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!==`closed`,n=!1,r=this.connection.dataChannel;r&&(n=!!r.readyState&&r.readyState!==`closed`),(t||n)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createOffer(this.connection.options.constraints);K.log(`Created offer.`),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform==`function`&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),K.log(`Set localDescription:`,n,`for:${this.connection.peer}`);let r={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===_5.Data){let e=this.connection;r={...r,label:e.label,reliable:e.reliable,serialization:e.serialization}}t.socket.send({type:C5.Offer,payload:r,dst:this.connection.peer})}catch(e){e!=`OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer`&&(t.emitError(v5.WebRTC,e),K.log(`Failed to setLocalDescription, `,e))}}catch(e){t.emitError(v5.WebRTC,e),K.log(`Failed to createOffer, `,e)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createAnswer();K.log(`Created answer.`),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform==`function`&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),K.log(`Set localDescription:`,n,`for:${this.connection.peer}`),t.socket.send({type:C5.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(e){t.emitError(v5.WebRTC,e),K.log(`Failed to setLocalDescription, `,e)}}catch(e){t.emitError(v5.WebRTC,e),K.log(`Failed to create answer, `,e)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let n=this.connection.peerConnection,r=this.connection.provider;K.log(`Setting remote description`,t);let i=this;try{await n.setRemoteDescription(t),K.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e===`OFFER`&&await i._makeAnswer()}catch(e){r.emitError(v5.WebRTC,e),K.log(`Failed to setRemoteDescription, `,e)}}async handleCandidate(e){K.log(`handleCandidate:`,e);try{await this.connection.peerConnection.addIceCandidate(e),K.log(`Added ICE candidate for:${this.connection.peer}`)}catch(e){this.connection.provider.emitError(v5.WebRTC,e),K.log(`Failed to handleCandidate, `,e)}}_addTracksToConnection(e,t){if(K.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return K.error(`Your browser does't support RTCPeerConnection#addTrack. Ignored.`);e.getTracks().forEach(n=>{t.addTrack(n,e)})}_addStreamToMediaConnection(e,t){K.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},e7=class extends c5.EventEmitter{emitError(e,t){K.error(`Error:`,t),this.emit(`error`,new t7(`${e}`,t))}},t7=class extends Error{constructor(e,t){typeof t==`string`?super(t):(super(),Object.assign(this,t)),this.type=e}},n7=class extends e7{get open(){return this._open}constructor(e,t,n){super(),this.peer=e,this.provider=t,this.options=n,this._open=!1,this.metadata=n.metadata}},r7=class e extends n7{static#e=this.ID_PREFIX=`mc_`;get type(){return _5.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(t,n,r){super(t,n,r),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||e.ID_PREFIX+o5.randomToken(),this._negotiator=new E5(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{K.log(`DC#${this.connectionId} dc connection success`),this.emit(`willCloseOnRemote`)},this.dataChannel.onclose=()=>{K.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){K.log(`Receiving stream`,e),this._remoteStream=e,super.emit(`stream`,e)}handleMessage(e){let t=e.type,n=e.payload;switch(e.type){case C5.Answer:this._negotiator.handleSDP(t,n.sdp),this._open=!0;break;case C5.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:K.warn(`Unrecognized message type:${t} from peer:${this.peer}`)}}answer(e,t={}){if(this._localStream){K.warn(`Local stream already exists on this MediaConnection. Are you answering a call twice?`);return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let n=this.provider._getMessages(this.connectionId);for(let e of n)this.handleMessage(e);this._open=!0}close(){this._negotiator&&=(this._negotiator.cleanup(),null),this._localStream=null,this._remoteStream=null,this.provider&&=(this.provider._removeConnection(this),null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit(`close`))}},i7=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?`https`:`http`,{host:n,port:r,path:i,key:a}=this._options,o=new URL(`${t}://${n}:${r}${i}${a}/${e}`);return o.searchParams.set(`ts`,`${Date.now()}${Math.random()}`),o.searchParams.set(`version`,w5),fetch(o.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest(`id`);if(e.status!==200)throw Error(`Error. Status:${e.status}`);return e.text()}catch(e){K.error(`Error retrieving ID`,e);let t=``;throw this._options.path===`/`&&this._options.host!==o5.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),Error(`Could not get an ID from the server.`+t)}}async listAllPeers(){try{let e=await this._buildRequest(`peers`);if(e.status!==200){if(e.status===401){let e=``;throw e=this._options.host===o5.CLOUD_HOST?`It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.`:"You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",Error(`It doesn't look like you have permission to list peers IDs. `+e)}throw Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw K.error(`Error retrieving list peers`,e),Error(`Could not get list peers from the server.`+e)}}},a7=class e extends n7{static#e=this.ID_PREFIX=`dc_`;static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return _5.Data}constructor(t,n,r){super(t,n,r),this.connectionId=this.options.connectionId||e.ID_PREFIX+i5(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new E5(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{K.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit(`open`)},this.dataChannel.onmessage=e=>{K.log(`DC#${this.connectionId} dc onmessage:`,e.data)},this.dataChannel.onclose=()=>{K.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){e?.flush?this.send({__peerData:{type:`close`}}):(this._negotiator&&=(this._negotiator.cleanup(),null),this.provider&&=(this.provider._removeConnection(this),null),this.dataChannel&&=(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,null),this.open&&(this._open=!1,super.emit(`close`)))}send(e,t=!1){if(!this.open)this.emitError(b5.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");else return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case C5.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case C5.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:K.warn(`Unrecognized message type:`,e.type,`from peer:`,this.peer)}}},o7=class extends a7{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType=`arraybuffer`,this.dataChannel.addEventListener(`message`,e=>this._handleDataMessage(e))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>a7.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(e){return K.error(`DC#:${this.connectionId} Error when sending:`,e),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){e?.flush?this.send({__peerData:{type:`close`}}):(this._buffer=[],this._bufferSize=0,super.close())}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},s7=class extends o7{close(e){super.close(e),this._chunkedData={}}constructor(e,t,n){super(e,t,n),this.chunker=new e5,this.serialization=x5.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=_b(e),n=t.__peerData;if(n){if(n.type===`close`){this.close();return}this._handleChunk(t)}else this.emit(`data`,t)}_handleChunk(e){let t=e.__peerData,n=this._chunkedData[t]||{data:[],count:0,total:e.total};if(n.data[e.n]=new Uint8Array(e.data),n.count++,this._chunkedData[t]=n,n.total===n.count){delete this._chunkedData[t];let e=function(e){let t=0;for(let n of e)t+=n.byteLength;let n=new Uint8Array(t),r=0;for(let t of e)n.set(t,r),r+=t.byteLength;return n}(n.data);this._handleDataMessage({data:e})}}_send(e,t){let n=vb(e);if(n instanceof Promise)return this._send_blob(n);!t&&n.byteLength>this.chunker.chunkedMTU?this._sendChunks(n):this._bufferedSend(n)}async _send_blob(e){let t=await e;t.byteLength>this.chunker.chunkedMTU?this._sendChunks(t):this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);K.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let e of t)this.send(e,!0)}},c7=class extends o7{_handleDataMessage({data:e}){super.emit(`data`,e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=x5.None}},l7=class extends o7{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),n=t.__peerData;n&&n.type===`close`?this.close():this.emit(`data`,t)}_send(e,t){let n=this.encoder.encode(this.stringify(e));n.byteLength>=o5.chunkedMTU?this.emitError(b5.MessageToBig,`Message too big for JSON channel`):this._bufferedSend(n)}constructor(...e){super(...e),this.serialization=x5.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}},u7=class e extends e7{static#e=this.DEFAULT_KEY=`peerjs`;get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,n]of this._connections)e[t]=n;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(t,n){super(),this._serializers={raw:c7,json:l7,binary:s7,"binary-utf8":s7,default:s7},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let r;t&&t.constructor==Object?n=t:t&&(r=t.toString()),n={debug:0,host:o5.CLOUD_HOST,port:o5.CLOUD_PORT,path:`/`,key:e.DEFAULT_KEY,token:o5.randomToken(),config:o5.defaultConfig,referrerPolicy:`strict-origin-when-cross-origin`,serializers:{},...n},this._options=n,this._serializers={...this._serializers,...this.options.serializers},this._options.host===`/`&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!==`/`&&(this._options.path=`/`+this._options.path),this._options.path[this._options.path.length-1]!==`/`&&(this._options.path+=`/`)),this._options.secure===void 0&&this._options.host!==o5.CLOUD_HOST?this._options.secure=o5.isSecure():this._options.host==o5.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&K.setLogFunction(this._options.logFunction),K.logLevel=this._options.debug||0,this._api=new i7(n),this._socket=this._createServerConnection(),!o5.supports.audioVideo&&!o5.supports.data?this._delayedAbort(v5.BrowserIncompatible,`The current browser does not support WebRTC`):r&&!o5.validateId(r)?this._delayedAbort(v5.InvalidID,`ID "${r}" is invalid`):r?this._initialize(r):this._api.retrieveId().then(e=>this._initialize(e)).catch(e=>this._abort(v5.ServerError,e))}_createServerConnection(){let e=new T5(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(S5.Message,e=>{this._handleMessage(e)}),e.on(S5.Error,e=>{this._abort(v5.SocketError,e)}),e.on(S5.Disconnected,()=>{this.disconnected||(this.emitError(v5.Network,`Lost connection to server.`),this.disconnect())}),e.on(S5.Close,()=>{this.disconnected||this._abort(v5.SocketClosed,`Underlying socket is already closed.`)}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,n=e.payload,r=e.src;switch(t){case C5.Open:this._lastServerId=this.id,this._open=!0,this.emit(`open`,this.id);break;case C5.Error:this._abort(v5.ServerError,n.msg);break;case C5.IdTaken:this._abort(v5.UnavailableID,`ID "${this.id}" is taken`);break;case C5.InvalidKey:this._abort(v5.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case C5.Leave:K.log(`Received leave message from ${r}`),this._cleanupPeer(r),this._connections.delete(r);break;case C5.Expire:this.emitError(v5.PeerUnavailable,`Could not connect to peer ${r}`);break;case C5.Offer:{let e=n.connectionId,t=this.getConnection(r,e);if(t&&(t.close(),K.warn(`Offer received for existing Connection ID:${e}`)),n.type===_5.Media){let i=new r7(r,this,{connectionId:e,_payload:n,metadata:n.metadata});t=i,this._addConnection(r,t),this.emit(`call`,i)}else if(n.type===_5.Data){let i=new this._serializers[n.serialization](r,this,{connectionId:e,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});t=i,this._addConnection(r,t),this.emit(`connection`,i)}else{K.warn(`Received malformed connection type:${n.type}`);return}let i=this._getMessages(e);for(let e of i)t.handleMessage(e);break}default:{if(!n){K.warn(`You received a malformed message from ${r} of type ${t}`);return}let i=n.connectionId,a=this.getConnection(r,i);a&&a.peerConnection?a.handleMessage(e):i?this._storeMessage(i,e):K.warn(`You received an unrecognized message:`,e)}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:`default`,...t},this.disconnected){K.warn(`You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available.`),this.emitError(v5.Disconnected,`Cannot connect to new Peer after disconnecting from server.`);return}let n=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,n),n}call(e,t,n={}){if(this.disconnected){K.warn(`You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect.`),this.emitError(v5.Disconnected,`Cannot connect to new Peer after disconnecting from server.`);return}if(!t){K.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let r=new r7(e,this,{...n,_stream:t});return this._addConnection(e,r),r}_addConnection(e,t){K.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let n=t.indexOf(e);n!==-1&&t.splice(n,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let n=this._connections.get(e);if(!n)return null;for(let e of n)if(e.connectionId===t)return e;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){K.error(`Aborting!`),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(K.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit(`close`))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let e of t)e.close()}disconnect(){if(this.disconnected)return;let e=this.id;K.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit(`disconnected`,e)}reconnect(){if(this.disconnected&&!this.destroyed)K.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else if(this.destroyed)throw Error(`This peer cannot reconnect to the server. It has already been destroyed.`);else if(!this.disconnected&&!this.open)K.error(`In a hurry? We're still trying to make the initial connection!`);else throw Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}listAllPeers(e=e=>{}){this._api.listAllPeers().then(t=>e(t)).catch(e=>this._abort(v5.ServerError,e))}},d7=`stoepsel-v1-`,f7=`ABCDEFGHJKMNPQRSTUVWXYZ23456789`,p7=()=>[...crypto.getRandomValues(new Uint32Array(5))].map(e=>f7[e%31]).join(``),m7=e=>e.toUpperCase().replace(/[^A-Z0-9]/g,``).slice(0,5),h7=()=>{let e=new URLSearchParams(location.search).get(`broker`);return e?{host:`localhost`,port:+e,path:`/`}:{}},g7=class{id=`me`;peer;host=!0;code=``;conns=new Map;seen=new Map;iv;onMsg=()=>{};onJoin=()=>{};onLeave=()=>{};onLost=()=>{};open(e){return new Promise((t,n)=>{this.close(),this.host=!0,this.code=e;let r=this.peer=new u7(d7+e,h7()),i=setTimeout(()=>n(`network`),12e3);r.on(`open`,()=>{clearTimeout(i),this.beat(),t()}),r.on(`disconnected`,()=>setTimeout(()=>{this.peer===r&&!r.destroyed&&r.reconnect()},3e3)),r.on(`error`,e=>{clearTimeout(i),n(e.type===`unavailable-id`?`taken`:`network`)}),r.on(`connection`,e=>{e.on(`open`,()=>{this.conns.size>=3?(e.send({t:`full`}),setTimeout(()=>e.close(),500)):(this.conns.set(e.peer,e),this.seen.set(e.peer,Date.now()),this.onJoin(e.peer))}),e.on(`data`,t=>{this.conns.has(e.peer)&&t&&typeof t==`object`&&(this.seen.set(e.peer,Date.now()),t.t!==`hb`&&this.onMsg(e.peer,t))}),e.on(`close`,()=>this.drop(e.peer)),e.on(`error`,()=>this.drop(e.peer))})})}join(e){return new Promise((t,n)=>{this.close(),this.host=!1,this.code=e;let r=this.peer=new u7(h7()),i=!1,a=setTimeout(()=>n(`network`),15e3),o=e=>{clearTimeout(a),i||(n(e),this.close())};r.on(`error`,e=>o(e.type===`peer-unavailable`?`notfound`:`network`)),r.on(`open`,n=>{this.id=n;let s=r.connect(d7+e,{reliable:!0,serialization:`json`});s.on(`open`,()=>{this.conns.set(`host`,s),this.seen.set(`host`,Date.now())}),s.on(`data`,e=>{this.seen.set(`host`,Date.now());let n=e?.t;if(n===`full`)return o(`full`);n!==`hb`&&(i||(i=!0,clearTimeout(a),this.beat(),t()),this.onMsg(`host`,e))});let c=()=>{i?(i=!1,this.onLost()):o(`lost`)};s.on(`close`,c),s.on(`error`,c)})})}beat(){clearInterval(this.iv),this.iv=setInterval(()=>{for(let[e,t]of this.conns)t.open&&t.send({t:`hb`}),Date.now()-(this.seen.get(e)||0)>14e3&&(this.host?(t.close(),this.drop(e)):(this.conns.clear(),this.onLost()))},2500)}drop(e){this.conns.delete(e)&&this.onLeave(e)}send(e,t){if(e){let n=this.conns.get(e);n?.open&&n.send(t)}else for(let e of this.conns.values())e.open&&e.send(t)}close(){clearInterval(this.iv),this.conns.clear();let e=this.peer;this.peer=null,e?.destroy()}},_7=e=>String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),v7=e=>`#`+e.toString(16).padStart(6,`0`);function y7(e,t=``,n=``,r){let i=document.createElement(e);return t&&(t[0]===`#`?i.id=t.slice(1):i.className=t),n&&(i.innerHTML=n),r?.append(i),i}var b7=(e,t)=>{e&&e._t!==t&&(e._t=t,e.innerHTML=t)},x7=(e,t)=>{let n=(B(t)*100).toFixed(1)+`%`;e._w!==n&&(e._w=n,e.style.width=n)},S7={kralle:`<svg viewBox="0 0 48 48"><rect width="48" height="48" fill="#ffb000"/><path d="M8 12l5-8 7 7M40 12l-5-8-7 7" fill="#6b7680" stroke="#14202a" stroke-width="2.5"/><circle cx="24" cy="26" r="17" fill="#8a969f" stroke="#14202a" stroke-width="2.5"/><path d="M8 24c5-7 12-4 16 0 4-4 11-7 16 0-3 8-12 8-16 3-4 5-13 5-16-3z" fill="#23303a"/><circle cx="17" cy="25" r="3.2" fill="#fff"/><circle cx="31" cy="25" r="3.2" fill="#fff"/><circle cx="17" cy="25" r="1.6"/><circle cx="31" cy="25" r="1.6"/><ellipse cx="24" cy="35" rx="8" ry="6" fill="#e8eef2"/><circle cx="24" cy="32" r="2.6"/><path d="M9 12h30l-3-7H12z" fill="#17323f" stroke="#14202a" stroke-width="2"/></svg>`,miez:`<svg viewBox="0 0 48 48"><rect width="48" height="48" fill="#4fd6a0"/><path d="M8 20 9 4l11 8M40 20 39 4l-11 8" fill="#ffb35c" stroke="#14202a" stroke-width="2.5" stroke-linejoin="round"/><circle cx="24" cy="27" r="17" fill="#ffb35c" stroke="#14202a" stroke-width="2.5"/><circle cx="16" cy="25" r="6" fill="#dffcff" stroke="#14202a" stroke-width="2.2"/><circle cx="32" cy="25" r="6" fill="#dffcff" stroke="#14202a" stroke-width="2.2"/><path d="M22 25h4" stroke="#14202a" stroke-width="2.2"/><ellipse cx="16" cy="25" rx="1.7" ry="3.4"/><ellipse cx="32" cy="25" rx="1.7" ry="3.4"/><path d="m22 32 2 2 2-2zM24 34c-1 4-5 3-6 2m6-2c1 4 5 3 6 2" fill="none" stroke="#14202a" stroke-width="2" stroke-linecap="round"/></svg>`,pelle:`<svg viewBox="0 0 48 48"><rect width="48" height="48" fill="#ff6a5c"/><circle cx="24" cy="22" r="15" fill="#fdf6e6" stroke="#14202a" stroke-width="2.5"/><circle cx="18" cy="18" r="3.4" fill="#fff" stroke="#14202a" stroke-width="2"/><circle cx="31" cy="18" r="3.4" fill="#fff" stroke="#14202a" stroke-width="2"/><circle cx="18" cy="18" r="1.4"/><circle cx="31" cy="18" r="1.4"/><path d="M12 25h25c1 13-5 21-12 21S11 38 12 25z" fill="#ffa12e" stroke="#14202a" stroke-width="2.5"/><path d="M12 28c7 3 18 3 25 0" fill="none" stroke="#14202a" stroke-width="2"/><path d="M12 8h25l-3-6H15z" fill="#d8323a" stroke="#14202a" stroke-width="2"/></svg>`,funk:`<svg viewBox="0 0 48 48"><rect width="48" height="48" fill="#b79cff"/><path d="M12 9c8-4 9 7 6 10 2 5 6 9 11 11 3-3 14-2 10 6C31 48 0 17 12 9z" fill="#14202a"/></svg>`},C7=e=>m0===`de`?e.replace(/(\d)\.(\d{1,2})(?!\d)/g,`$1,$2`):e,w7=class{root=document.getElementById(`ui`);hud;e={};ov=null;ovKind=``;rows=[];lines=[];sayT=0;sayFull=``;sayN=0;marks=new Map;floats=[];bigT=0;last=0;onSpeak=()=>{};act=()=>{};onClose=()=>{};S;constructor(){this.hud=y7(`div`,`#hud`,``,this.root),this.hud.classList.add(`off`);let e=(e,t=``,n=``)=>{let r=y7(`div`,`#`+e,t,this.hud);return n&&(r.className=n),this.e[e]=r};e(`money`,`<i>${s6(`coin`)}</i><div class="ts"><b>0</b><small></small></div>`),e(`orders`),e(`goal`,`<small></small><b></b><div class="bar"><u></u></div>`),e(`gauge`,`<div class="in"><div class="w"></div><div class="lim"></div></div>${av.slice(1).map((e,t)=>`<div class="pl" style="top:${(t+1)/5*94+1}%">${s6(`plug`)}</div>`).join(``)}<div class="me ts"></div><div class="bs"></div>`),e(`vit`,`<div id="items"></div><div class="vb" id="bagb"><i>${s6(`bag`)}</i><div class="bar"><u></u><span class="ts"></span></div></div><div class="vb" id="o2"><i>${s6(`air`)}</i><div class="bar"><u></u><span class="ts"></span></div></div><div class="vb" id="hp"><i>${s6(`heart`)}</i><div class="bar"><u></u><span class="ts"></span></div></div>`),e(`tools`,[`pick`,`harpoon`,`bomb`].map((e,t)=>`<div class="tl" data-t="${t+1}">${s6(e)}<u style="height:0"></u><kbd>${t+1}</kbd></div>`).join(``)),e(`cross`),e(`tgt`,`<b class="ts"></b><div class="bar"><u></u></div>`),e(`act`),e(`toasts`),e(`buds`),e(`warnp`),e(`ko`),e(`big`),e(`mks`);for(let e of[`tgt`,`act`,`warnp`,`ko`,`big`])this.e[e].classList.add(`hide`);iv&&document.body.classList.add(`touch`)}show(e){this.hud.classList.toggle(`off`,!e)}update(e,t){if(t-this.last<.06)return;this.last=t;let{S:n}=e,r=this.e;this.S=n;let i=r.money.querySelector(`b`),a=ev(n.coins);i.textContent!==a&&(i.textContent=a),b7(r.money.querySelector(`small`),e.inc>0?z(`+${tv(e.inc)} pro Sekunde`,`+${tv(e.inc)} per second`):``),b7(r.orders,n.pulled>=5?``:n.orders.map(e=>`<div class="ord"><i>${c6(e.item)}</i><div><b>${g0(_v[e.item].name)} ${Math.min(e.have,e.need)}/${e.need}</b><small>${z(`Auftrag`,`Order`)}: +${ev(e.pay*H(n.ups,`preis`))}</small><div class="bar"><u style="width:${e.have/e.need*100}%"></u></div></div></div>`).join(``));let o=r.goal;o._k!==e.goal.t&&(o._k=e.goal.t,o.classList.remove(`pop`),o.offsetWidth,o.classList.add(`pop`)),b7(o.querySelector(`small`),e.goal.s),b7(o.querySelector(`b`),e.goal.t),o.querySelector(`.bar`).classList.toggle(`hide`,e.goal.bar===void 0),e.goal.bar!==void 0&&x7(o.querySelector(`.bar u`),e.goal.bar);let s=e=>B(-e/225)*94+1,c=r.gauge;c.querySelector(`.w`).style.height=100-s(e.level)+`%`;let l=this.yOf(e.lim,e.level);c.querySelector(`.lim`).style.top=s(l)+`%`,c.querySelectorAll(`.pl`).forEach((e,t)=>e.classList.toggle(`no`,t<n.pulled));let u=c.querySelector(`.me`);u.style.top=s(e.y)+`%`,b7(u,e.y<e.level-.2?nv(e.depth)+` m`:`0 m`),b7(c.querySelector(`.bs`),e.buds.map(e=>`<div class="bud" style="top:${s(e.y).toFixed(1)}%;background:${v7(e.color)}"></div>`).join(``));let d=(e,t,n,r)=>{let i=document.getElementById(e);x7(i.querySelector(`u`),t),b7(i.querySelector(`span`),n),i.classList.toggle(`warn`,r)};d(`o2`,e.o2/e.o2m,Math.ceil(e.o2)+` s`,e.o2/e.o2m<.28),d(`hp`,e.hp/e.hpm,String(Math.ceil(e.hp)),e.hp/e.hpm<.3),d(`bagb`,e.load/e.cap,e.load>=e.cap?z(`voll`,`full`):`${e.load} / ${e.cap} kg`,e.load>=e.cap),b7(document.getElementById(`items`),Object.keys(e.bag).filter(t=>e.bag[t]>0).map(t=>`<span class="${t[0]===`*`?`gold`:``}">${c6(t)}<b class="ts">${e.bag[t]}</b></span>`).join(``)),r.tools.querySelectorAll(`.tl`).forEach((t,r)=>{t.classList.toggle(`on`,e.tool===r+1),t.classList.toggle(`hide`,r===2&&!(n.ups.dynamit>0)),t.querySelector(`u`).style.height=B(e.cd[r])*100+`%`}),b7(r.buds,e.buds.map(e=>`<div class="bd ${e.near?`near`:``}"><b class="ts"><span style="color:${v7(e.color)}">${_7(e.name)}</span><span>${e.ok?``:z(`ohnmächtig`,`down`)}</span></b><div class="bar"><u style="width:${e.hp*100}%;background:#ff5d5d"></u></div><div class="bar"><u style="width:${e.o2*100}%;background:#4fc6f5"></u></div></div>`).join(``)+(e.boost?`<div id="boost" class="ts">${z(`Teambonus: +35 % Schaden`,`Team bonus: +35% damage`)}</div>`:``)),this.ovKind===`shop`&&this.syncShop()}yOf(e,t){let n=(e=>{let t=Math.max(0,-e/45),n=Math.min(4,Math.floor(t));return av[n]+(av[n+1]-av[n])*(t-n)})(t)+e;for(let e=0;e<5;e++)if(n<=av[e+1])return-(e+(n-av[e])/(av[e+1]-av[e]))*45;return-225}bumpMoney(){let e=this.e.money;e.classList.remove(`bump`),e.offsetWidth,e.classList.add(`bump`)}cross(e){let t=e===`m`?`t m`:e;this.e.cross.className!==t&&!this.e.cross.classList.contains(`hit`)&&(this.e.cross.className=t)}hit(){let e=this.e.cross;e.classList.remove(`hit`),e.offsetWidth,e.classList.add(`hit`),setTimeout(()=>e.classList.remove(`hit`),140)}target(e,t,n=!1){let r=this.e.tgt;r.classList.toggle(`hide`,!e),e&&(b7(r.querySelector(`b`),e),x7(r.querySelector(`u`),t),r.classList.toggle(`m`,n))}action(e,t,n=-1){let r=this.e.act;r.classList.toggle(`hide`,!t),t&&b7(r,`<kbd>${e}</kbd><span>${t}</span>${n>=0?`<div class="ring"><u style="width:${(n*100).toFixed(0)}%"></u></div>`:``}`)}warn(e){this.e.warnp.classList.toggle(`hide`,!e),e&&b7(this.e.warnp,e)}ko(e,t=``){this.e.ko.classList.toggle(`hide`,!e),e&&b7(this.e.ko,`<h2>${z(`Ohnmächtig`,`Passed out`)}</h2><p class="ts">${t}</p>`)}toast(e,t,n=``){let r=y7(`div`,`to `+n,`<i>${e}</i><span>${t}</span>`,this.e.toasts);for(;this.e.toasts.children.length>4;)this.e.toasts.firstElementChild.remove();setTimeout(()=>{r.classList.add(`out`),setTimeout(()=>r.remove(),400)},2600+t.length*28)}big(e,t=``,n=4){this.e.big.classList.remove(`hide`),this.e.big.innerHTML=`<h2>${e}</h2><p class="ts">${t}</p>`,clearTimeout(this.bigT),this.bigT=window.setTimeout(()=>this.e.big.classList.add(`hide`),n*1e3)}float(e,t,n=`#fff`,r=!1){this.floats.length>26&&(this.floats[0].e.remove(),this.floats.shift());let i=y7(`div`,`fl ts`+(r?` crit`:``),t,this.e.mks);i.style.color=n,this.floats.push({e:i,p:e.clone().add(new F((Math.random()-.5)*.8,.3+Math.random()*.4,(Math.random()-.5)*.8)),t:0,v:1.5})}pv=new F;place(e,t,n,r){this.pv.copy(t).project(n);let{x:i,y:a}=this.pv,o=this.pv.z>1;if(o){if(!r){e.style.opacity=`0`;return}i=-i,a=-a}if(r&&(Math.max(Math.abs(i)/.86,Math.abs(a)/.76,+!!o)>1||o)){let e=Math.max(Math.abs(i)/.86,Math.abs(a)/.76,.01);i/=e,a/=e}e.style.opacity=`1`,e.style.transform=`translate(${((i+1)/2*innerWidth).toFixed(1)}px,${((1-a)/2*innerHeight).toFixed(1)}px) translate(-50%,-50%)`}marker(e,t,n,r=``,i=``,a=`#fff`){let o=this.marks.get(e);t?(o||(o=y7(`div`,`mk ts`,`<i></i><b></b>`,this.e.mks),this.marks.set(e,o)),b7(o.children[0],r),b7(o.children[1],i),o.children[1].style.color=a,this.place(o,t,n,!0)):o&&(o.remove(),this.marks.delete(e))}tick(e,t){for(let n of[...this.floats])n.t+=e,n.p.y+=e*n.v*(1-n.t*.6),n.t>1?(n.e.remove(),this.floats.splice(this.floats.indexOf(n),1)):(this.place(n.e,n.p,t,!1),n.t>.6&&(n.e.style.opacity=String((1-n.t)/.4)));let n=document.getElementById(`say`);if(this.lines.length){let[t,r]=this.lines[0],i=g0(r);if(n){this.sayT+=e;let t=Math.min(i.length,Math.floor(this.sayT*48));t!==this.sayN&&(this.sayN=t,n.querySelector(`p`).textContent=i.slice(0,t)),this.sayT>1.7+i.length*.062&&this.nextLine()}else{let e=G.talk(t,i);this.onSpeak(t,e||1.5),this.sayFull=i,this.sayN=0,this.sayT=0,y7(`div`,`#say`,`<i>${S7[t]}</i><div><b style="color:#14202a">${g0(l6[t].name)}</b><p></p></div>`,this.root)}}}nextLine(){document.getElementById(`say`)?.remove(),this.lines.shift()}say(e,t=!1){t&&(this.lines=[],document.getElementById(`say`)?.remove()),this.lines.length<7&&this.lines.push(...e)}get speaking(){return this.lines.length>0}open(e,t,n){return this.close(!0),this.ovKind=e,this.ov=y7(`div`,`ov`,`<div class="card ${n}" role="dialog" aria-modal="true">${t}</div>`,this.root),this.ov.addEventListener(`pointerdown`,t=>{t.target===this.ov&&e!==`end`&&e!==`lost`&&this.close()}),this.ov.firstElementChild}close(e=!1){this.ov&&(this.ov.remove(),this.ov=null,this.ovKind=``,e||(G.click(),this.onClose()))}shop(e,t=``){let n=l6[e],r=h6[e][Math.random()*h6[e].length|0],i=this.open(`shop`,`<header style="background:${n.color}"><i>${S7[e]}</i><div><h2>${g0(n.name)}</h2><p>${t||g0(r)}</p></div><div class="cash"><i>${s6(`coin`)}</i><span></span></div></header><div class="ups"></div><footer><span>${z(`Alles, was ihr kauft, gilt für das ganze Team.`,`Everything you buy counts for the whole team.`)}</span><button class="btn sm sec x">${z(`Schließen`,`Close`)} (E)</button></footer>`,`shop`);i.querySelector(`.x`).onclick=()=>this.close();let a=i.querySelector(`.ups`);this.rows=ey.filter(t=>t.shop===e).map(e=>{let t=y7(`div`,`up`,`<i>${s6(e.icon)}</i><div><h3></h3><p>${g0(e.desc)}</p><div class="ef"></div></div><button class="btn"></button>`,a),n=t.querySelector(`button`);return n.onclick=()=>{this.act({t:`buy`,id:e.id})},{u:e,el:t,b:n}}),this.syncShop()}syncShop(){let e=this.S;if(e){b7(this.ov.querySelector(`.cash span`),ev(e.coins));for(let t of this.rows){let n=e.ups[t.u.id]||0,r=n>=t.u.max,i=(t.u.zone||0)>e.pulled,a=ny(t.u,n,e.ng),o=t.u.id===`hacke`?g0(Ev[Tv(n)]):g0(t.u.name);t.el.className=`up`+(r?` max`:i?` lock`:``),b7(t.el.querySelector(`h3`),`${o}<small>${z(`Stufe`,`Level`)} ${n}</small>`),b7(t.el.querySelector(`.ef`),r?`${C7(t.u.show(n))} · ${z(`Maximum`,`Maximum`)}`:i?z(`Kommt nach dem ersten Stöpsel`,`Unlocks after the first plug`):`${C7(t.u.show(n))} &rarr; ${C7(t.u.show(n+1))}`),b7(t.b,r?z(`Fertig`,`Done`):i?z(`Zu`,`Locked`):ev(a)),t.b.disabled=r||i||e.coins<a}}}log(e){let t=this.S,n=Object.keys(t.log).length,r=Object.keys(_v).length+1,i=e=>{let n=!!t.log[e];return`<div class="it ${n?``:`no`}"><i>${c6(e,n)}</i>${n?g0(_v[e].name):`???`}<br><small>${n?ev(_v[e].val*H(t.ups,`preis`)):`&nbsp;`}</small></div>`},a=this.open(`log`,`<div class="row"><h2>${z(`Logbuch`,`Logbook`)}</h2><button class="btn sm sec x">${z(`Schließen`,`Close`)} (Tab)</button></div><p>${z(`${n} von ${r} entdeckt. Jede Entdeckung bringt +${bv*100} % auf alle Verkäufe.`,`${n} of ${r} discovered. Each discovery adds +${bv*100}% to all sales.`)}</p>
      ${[...Array(Math.min(5,t.pulled+1)).keys()].map(e=>`<h3>${g0(ov[e])}</h3><div class="grid">${[...vv,...yv].filter(t=>t.zone===e).map(e=>i(e.id)).join(``)}${hv.filter(t=>t.zone===e&&t.val).map(e=>i(e.id)).join(``)}${e===0?`<div class="it ${t.log.gold?``:`no`}"><i>${c6(`*kasper`)}</i>${t.log.gold?z(`Goldener Fisch`,`Golden Fish`):`???`}<br><small>x10</small></div>`:``}</div>`).join(``)}
      <h3>${z(`Bisher`,`So far`)}</h3><div class="stats">${this.stats(t)}</div>${e?`<h3>${z(`Raumcode`,`Room code`)}</h3><div class="code">${e}</div>`:``}`,`log`);a.querySelector(`.x`).onclick=()=>this.close()}stats(e){return[[z(`Spielzeit`,`Play time`),rv(e.time)],[z(`Verdient`,`Earned`),ev(e.earned)],[z(`Erze`,`Ores`),nv(e.stats.ore)],[z(`Pflanzen`,`Plants`),nv(e.stats.plant)],[z(`Fische`,`Fish`),nv(e.stats.fish)],[z(`Monster`,`Monsters`),nv(e.stats.mon)],[z(`Ohnmachten`,`Faints`),nv(e.stats.faint)],[z(`Stöpsel`,`Plugs`),e.pulled+` / 5`]].map(([e,t])=>`<div><span>${e}</span><b>${t}</b></div>`).join(``)}menu(e){let t=this.open(`menu`,`<h2>${z(`Pause`,`Paused`)}</h2><button class="btn x">${z(`Weiterspielen`,`Resume`)}</button><div class="inv"></div>
      <div class="row"><label for="mv">${z(`Effekte`,`Effects`)}</label><input id="mv" type="range" min="0" max="1" step=".05" value="${T6.sfx}"></div><div class="row"><label for="mm">${z(`Musik`,`Music`)}</label><input id="mm" type="range" min="0" max="1" step=".05" value="${T6.mus}"></div><div class="row"><label for="ms">${z(`Mausgefühl`,`Mouse speed`)}</label><input id="ms" type="range" min=".3" max="2.5" step=".1" value="${e.sens}"></div>
      <div class="row"><label for="mq">${z(`Grafik`,`Graphics`)}</label><select id="mq"><option value="0">${z(`Schnell`,`Fast`)}</option><option value="1">${z(`Schön`,`Pretty`)}</option><option value="2">${z(`Lecker`,`Delicious`)}</option></select></div><div class="row"><label>${z(`Sprache`,`Language`)}</label><button class="btn sm sec lg">${m0===`de`?`English`:`Deutsch`}</button></div>
      <p style="font-size:.92em;line-height:1.55">${this.keys()}</p><button class="btn sm sec full">${z(`Vollbild`,`Fullscreen`)}</button><button class="btn sm red quit">${z(`Speichern und zum Titel`,`Save and quit to title`)}</button>`,`menu`),n=e=>t.querySelector(e);n(`.x`).onclick=()=>this.close(),n(`#mv`).oninput=e=>E6(`sfx`,+e.target.value),n(`#mm`).oninput=e=>E6(`mus`,+e.target.value),n(`#ms`).oninput=t=>e.onSens(+t.target.value),n(`#mq`).value=String(e.q),n(`#mq`).onchange=t=>e.onQ(+t.target.value),n(`.lg`).onclick=()=>{h0(m0===`de`?`en`:`de`),e.onQuit()},n(`.full`).onclick=()=>(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch(()=>{}),n(`.quit`).onclick=e.onQuit,this.invite(n(`.inv`),e)}invite(e,t){if(!t.code)e.innerHTML=`<button class="btn teal">${z(`Freund einladen`,`Invite a friend`)}</button>`,e.firstElementChild.onclick=e=>{e.target.disabled=!0,t.onInvite()};else{e.innerHTML=`<div class="code">${t.code}</div><button class="btn teal" style="margin-top:.7em">${z(`Einladungslink kopieren`,`Copy invite link`)}</button>`;let n=e.lastElementChild;n.onclick=()=>e9(t.code).then(e=>n.textContent=e?z(`Kopiert`,`Copied`):E7(t.code))}}keys(){let e=(e,t)=>`<span style="white-space:nowrap"><kbd>${e}</kbd> ${t}</span> `;return iv?z(`Links bewegen, rechts umsehen. Die Knöpfe rechts machen den Rest.`,`Move on the left, look on the right. The buttons do the rest.`):e(`WASD`,z(`bewegen`,`move`))+e(z(`Leertaste`,`Space`),z(`hoch`,`up`))+e(`C`,z(`runter`,`down`))+e(`Shift`,z(`schneller`,`faster`))+e(z(`Maus`,`Mouse`),z(`schlagen, schießen`,`hit, shoot`))+e(`E`,z(`benutzen`,`use`))+e(`1 2 3`,z(`Werkzeug`,`tool`))+e(`F`,z(`Lampe`,`lamp`))+e(`Q`,z(`zeigen`,`ping`))+e(`B`,z(`tröten`,`honk`))+e(`Tab`,z(`Logbuch`,`logbook`))}lost(e){let t=this.open(`lost`,`<h2>${z(`Verbindung weg`,`Connection lost`)}</h2><p>${z(`Der Gastgeber ist nicht mehr da. Euer Fortschritt ist auch bei dir gesichert.`,`The host is gone. Your progress is saved on your side too.`)}</p><button class="btn a">${z(`Nochmal verbinden`,`Reconnect`)}</button><button class="btn sec b">${z(`Hier als Gastgeber weiterspielen`,`Continue here as host`)}</button><p class="err"></p>`,`menu`);return t.querySelector(`.a`).onclick=e.again,t.querySelector(`.b`).onclick=e.solo,e=>{t.querySelector(`.err`).textContent=e}}end(e,t,n,r){let i=this.open(`end`,`<h1>${z(`Zu Hause!`,`Home!`)}</h1><p>${z(n?`${_7(t)} haben ein komplettes Meer abgelassen und sind zu Fuß nach Hause gegangen.`:`${_7(t)} hat ein komplettes Meer abgelassen und ist zu Fuß nach Hause gegangen.`,`${_7(t)} drained an entire sea and walked home.`)}</p><div class="stats">${this.stats(e)}</div><p>${z(`Das Telefon klingelt.`,`The phone is ringing.`)}</p><div class="two" style="grid-template-columns:1fr 1fr"><button class="btn a">${z(`Rangehen`,`Answer`)}</button><button class="btn sec b">${z(`Nochmal umsehen`,`Look around`)}</button></div>`,`end`);i.querySelector(`.a`).onclick=r.phone,i.querySelector(`.b`).onclick=()=>this.close(),r.again}title(e){let t=y7(`div`,`#title`,``,this.root),n=z(`STÖPSEL`,`PLUG IT!`),r=e.save,i=z(`Allein abtauchen`,`Dive alone`);t.innerHTML=`<div class="lft"><h1 class="logo" aria-label="${n}">${[...n].map((e,t)=>`<span style="animation-delay:${-t*.37}s">${e===` `?`&nbsp;`:e}</span>`).join(``)}</h1><p class="sub ts">${z(`Hier kommt keiner weg. Außer er kann laufen. Also lasst das Meer ab.`,`Nobody leaves this place. Unless they can walk. So drain the sea.`)}</p></div>
      <div class="card panel"><div><label for="nm">${z(`Dein Name`,`Your name`)}</label><input id="nm" type="text" maxlength="14" autocomplete="off" spellcheck="false"></div><div class="sws" role="radiogroup" aria-label="${z(`Farbe`,`Colour`)}">${ly.map((e,t)=>`<button class="sw" role="radio" aria-label="${z(`Farbe`,`Colour`)} ${t+1}" data-c="${e}" style="background:${v7(e)}"></button>`).join(``)}</div>
      <div class="mainb" style="display:grid;gap:.8em">${e.join?`<button class="btn jn">${z(`Raum`,`Join room`)} ${e.join} ${z(`beitreten`,``)}</button>`:``}<button class="btn ho ${e.join?`sec`:``}">${z(`Zusammen spielen`,`Play together`)}</button><button class="btn sec so">${r?z(`Weiterspielen`,`Continue`)+` (${g0(ov[Math.min(4,r.pulled)])})`:i}</button></div>
      <div class="two"><input id="cd" type="text" maxlength="5" placeholder="${z(`Raumcode`,`Room code`)}" aria-label="${z(`Raumcode`,`Room code`)}" autocomplete="off" style="text-transform:uppercase"><button class="btn sm teal jc">${z(`Beitreten`,`Join`)}</button></div>
      ${r||e.backup?`<div style="display:flex;gap:1em;flex-wrap:wrap">${r?`<button class="link nw">${z(`Neues Spiel`,`New game`)}</button>`:``}${e.backup?`<button class="link bk">${z(`Gemeinsamen Spielstand fortsetzen`,`Continue shared save`)}</button>`:``}</div>`:``}<p class="err" role="alert"></p></div>`;let a=y7(`div`,`#lang`,`<button class="btn sm sec">${m0===`de`?`English`:`Deutsch`}</button>`,this.root);a.firstElementChild.onclick=()=>{h0(m0===`de`?`en`:`de`),location.reload()};let o=e=>t.querySelector(e),s=o(`#nm`),c=e=>{o(`.err`).textContent=e};s.value=e.name;let l=e.color,u=()=>t.querySelectorAll(`.sw`).forEach(e=>{let t=+e.dataset.c===l;e.classList.toggle(`on`,t),e.setAttribute(`aria-checked`,t)});u();let d=()=>e.onLook(s.value.trim()||z(`Taucher`,`Diver`),l);s.oninput=d,t.querySelectorAll(`.sw`).forEach(e=>e.onclick=()=>{l=+e.dataset.c,u(),d()});let f=e=>t.querySelectorAll(`button`).forEach(t=>t.disabled=e),p=async t=>{if(d(),t.length!==5)c(z(`Der Raumcode hat 5 Zeichen.`,`The room code has 5 characters.`));else{f(!0),c(``);try{await e.onJoin(t)}catch(e){f(!1),c(T7(String(e)))}}};if(o(`.so`).onclick=()=>{d(),e.onSolo(!1)},o(`.ho`).onclick=()=>{d(),f(!0),e.onHost()},o(`.jn`)&&(o(`.jn`).onclick=()=>p(e.join)),o(`.jc`).onclick=()=>p(m7(o(`#cd`).value)),o(`#cd`).onkeydown=e=>{e.key===`Enter`&&p(m7(o(`#cd`).value))},o(`.nw`)){let t=!1;o(`.nw`).onclick=n=>{t?(d(),e.onSolo(!0)):(t=!0,n.target.textContent=z(`Wirklich? Alter Stand wird gelöscht. Nochmal klicken.`,`Sure? Old save will be deleted. Click again.`))}}return o(`.bk`)&&(o(`.bk`).onclick=()=>{d(),e.onBackup()}),{err:e=>{f(!1),c(e)},close:()=>{t.remove(),a.remove()}}}loading(){let e=y7(`div`,`#load`,`<h1>${z(`STÖPSEL`,`PLUG IT!`)}</h1><div class="bar"><u></u></div><p>${z(`Meer wird eingelassen`,`Filling the sea`)}</p>`,this.root);return t=>{e.querySelector(`u`).style.width=t*100+`%`,t>=1&&(e.style.opacity=`0`,e.style.pointerEvents=`none`,setTimeout(()=>e.remove(),700))}}},T7=e=>({full:z(`Der Raum ist voll. Maximal 4 Taucher.`,`The room is full. 4 divers max.`),notfound:z(`Diesen Raum gibt es gerade nicht. Ist der Gastgeber online?`,`This room does not exist right now. Is the host online?`),network:z(`Keine Verbindung. Prüf dein Internet oder schalte das VPN aus.`,`No connection. Check your internet or turn off your VPN.`),taken:z(`Der Raumcode ist belegt.`,`That room code is taken.`),lost:z(`Die Verbindung ist abgebrochen.`,`The connection dropped.`)})[e]||z(`Das hat nicht geklappt.`,`That did not work.`),E7=e=>{let t=new URL(location.href);return t.search=``,t.searchParams.set(`raum`,e),t.hash=``,t.toString()},e9=e=>navigator.clipboard?.writeText(E7(e)).then(()=>!0,()=>!1)??Promise.resolve(!1),t9=()=>({v:1,coins:0,earned:0,ups:{},pulled:0,ng:0,crust:1,phase:0,prog:0,log:{},chests:{},orders:[],time:0,stamp:Date.now(),name:``,done:0,stats:{ore:0,plant:0,fish:0,mon:0,faint:0},seen:{}}),n9=(e,t)=>typeof t==`string`&&Object.hasOwn(e,t)?e[t]:void 0,r9=()=>new F,i9=r9(),a9=r9(),o9=r9(),s9=class{S;nodes;chests;emit;pl=new Map;mobs=[];sacks=[];dirty=!0;level;drain=0;nid=1;spawnT=0;wave=0;sync=0;crank=new Map;kraken=0;goldT=160;r=x0(Date.now()&65535);constructor(e,t,n,r){this.S=e,this.nodes=t,this.chests=n,this.emit=r,this.level=cv(e.pulled),e.phase===3&&(e.phase=0,e.pulled=Math.min(5,e.pulled+1),this.level=cv(e.pulled)),e.phase===2&&(e.phase=1);let i=B((Date.now()-e.stamp)/1e3,0,7200),a=ry(e.ups,e.pulled)*this.mult()*.3*i;e.time>30&&i>60&&a>1&&(e.coins+=a,e.earned+=a,setTimeout(()=>this.emit(null,{t:`ev`,k:`offline`,n:a,s:i}),2500));for(let e of t)this.fill(e,!0);this.orders()}get zone(){return Math.min(4,this.S.pulled)}hpMul(e=this.zone){return oy(this.S.ng,e)}valMul(){return 1+this.S.ng*7}mult(){return H(this.S.ups,`preis`)*(1+Object.keys(this.S.log).length*bv)*this.valMul()}fill(e,t=!1){let n=e.spot.zone,r=n<this.S.pulled;e.hp=1,e.wait=0,r?(e.t=-1,e.wait=1e9):(e.t=e.kind===1?10+n:n*2+ +(this.r()<.16*H(this.S.ups,`glueck`)+e.spot.v*.12),t||this.emit(null,{t:`n`,i:this.nodes.indexOf(e),k:e.t,h:1}))}nodeState(){return this.nodes.map(e=>[e.t,+e.hp.toFixed(3)])}orders(){let e=this.S,t=this.zone;for(let n of[`kralle`,`miez`,`pelle`]){if(e.orders.some(e=>e.shop===n))continue;let r,i;if(n===`kralle`)r=vv[t*2+ +(this.r()<.35)].id,i=6+(this.r()*8|0);else if(n===`miez`)r=yv[t].id,i=4+(this.r()*4|0);else{let e=S0(hv.filter(e=>e.zone===t&&e.val&&(!e.mon||this.S.time>900)),this.r);r=e.id,i=e.mon?1+(this.r()*2|0):2+(this.r()*4|0)}e.orders.push({shop:n,item:r,need:i,have:0,pay:Math.round(_v[r].val*i*1.6)})}this.dirty=!0}earn(e){this.S.coins+=e,this.S.earned+=e,this.dirty=!0}disc(e,t){this.S.log[e]?this.S.log[e]++:(this.S.log[e]=1,this.emit(null,{t:`ev`,k:`new`,id:e,by:t})),this.dirty=!0}handle(e,t){let n=this.S,r=this.pl.get(e);if(r)switch(t.t){case`hit`:{let r=this.nodes[t.n];if(!r||r.t<0||r.kind)return;let i=vv[r.t],a=i.hp*this.hpMul(),o=r.hp;r.hp=Math.max(0,r.hp-Math.max(0,+t.d||0)/a);let s=Math.ceil(o*i.n-1e-6)-Math.ceil(r.hp*i.n-1e-6);s>0&&(this.emit(e,{t:`loot`,id:i.id,n:s,p:r.spot.p.toArray()}),this.disc(i.id,e),n.stats.ore+=s),r.hp<=0?(this.emit(null,{t:`n`,i:t.n,k:r.t,h:0,by:e}),r.t=-1,r.wait=45+this.r()*50):this.emit(null,{t:`n`,i:t.n,k:r.t,h:+r.hp.toFixed(3),by:e});break}case`pick`:{let r=this.nodes[t.n];if(!r||r.t<0||!r.kind)return;let i=yv[r.t-10];this.emit(e,{t:`loot`,id:i.id,n:1,p:r.spot.p.toArray()}),this.emit(null,{t:`n`,i:t.n,k:r.t,h:0,by:e}),r.t=-1,r.wait=60+this.r()*40,this.disc(i.id,e),n.stats.plant++;break}case`shot`:this.hurtMob(this.mobs.find(e=>e.id===t.c),+t.d||0,e);break;case`boom`:{let r=o9.fromArray(t.p);this.emit(null,{t:`boom`,p:t.p}),this.nodes.forEach((n,i)=>{n.t>=0&&!n.kind&&n.spot.p.distanceTo(r)<8&&this.handle(e,{t:`hit`,n:i,d:t.d})});for(let n of[...this.mobs])n.p.distanceTo(r)<8+n.c.size*.4&&this.hurtMob(n,t.d*1.6,e);let i=yy[this.zone];n.phase===0&&n.pulled<5&&i.distanceTo(r)<13&&this.handle(e,{t:`crust`,d:t.d*1.4,far:1});break}case`crust`:{if(n.phase!==0||n.pulled>=5||!(t.d>0))return;if(this.kraken>0){this.emit(e,{t:`ev`,k:`arms`});return}let r=this.zone;if(r===4&&!n.seen[`kr`+n.ng]){this.spawnKraken();return}n.crust=Math.max(0,n.crust-t.d/(iy[r]*this.hpMul())),this.dirty=!0,n.crust<=0&&(n.phase=1,this.emit(null,{t:`ev`,k:`crust`}));break}case`hook`:if(n.phase!==1)return;if((n.ups.winde||0)<=n.pulled){this.emit(e,{t:`ev`,k:`nowinch`});return}n.phase=2,n.prog=0,this.wave=3,this.dirty=!0,this.emit(null,{t:`ev`,k:`pull`,by:e});break;case`crank`:this.crank.set(e,.5);break;case`sell`:{let r=0,i=0,a=this.mult()*(this.pl.size<2?xv:1);for(let[e,o]of Object.entries(t.items)){let t=e.startsWith(`*`),s=n9(_v,t?e.slice(1):e),c=Math.max(0,Math.min(500,Math.floor(+o)||0));if(s&&c){r+=s.val*c*a*(t?10:1),i+=c;for(let e of n.orders)e.item===s.id&&(e.have+=c)}}if(!i)return;this.earn(r),this.emit(null,{t:`ev`,k:`sold`,n:r,c:i,by:e,shop:t.shop});for(let e of n.orders.filter(e=>e.have>=e.need)){let t=e.pay*a;this.earn(t),n.orders.splice(n.orders.indexOf(e),1),this.emit(null,{t:`ev`,k:`order`,shop:e.shop,n:t,item:e.item})}this.orders();break}case`buy`:{let r=n9(ty,t.id);if(!r)return;let i=n.ups[r.id]||0;if(i>=r.max||(r.zone||0)>n.pulled)return;let a=ny(r,i,n.ng);if(n.coins<a){this.emit(e,{t:`ev`,k:`poor`});return}n.coins-=a,n.ups[r.id]=i+1,this.dirty=!0,this.emit(null,{t:`ev`,k:`bought`,id:r.id,l:i+1,by:e});break}case`chest`:{let r=this.chests.find(e=>e.id===t.id),i=t.id+`.`+n.ng;if(!r||n.chests[i])return;n.chests[i]=1;let a=vv[r.zone*2].val*(r.id[1]===`c`?42:26)*this.valMul();this.earn(a),this.emit(null,{t:`ev`,k:`chest`,id:t.id,n:a,by:e});break}case`faint`:{n.stats.faint++,r.ok=!1;let i=t.items||{};Object.keys(i).length&&(this.sacks.push({id:this.nid++,p:t.p,items:i}),this.sacks.length>6&&this.sacks.shift()),this.dirty=!0,this.emit(null,{t:`ev`,k:`faint`,by:e});break}case`wake`:r.ok=!0;break;case`revive`:this.emit(t.to,{t:`revive`,by:e});break;case`air`:this.emit(t.to,{t:`air`,n:t.n,by:e});break;case`sack`:{let n=this.sacks.findIndex(e=>e.id===t.id);if(n<0)return;let[r]=this.sacks.splice(n,1);this.dirty=!0;for(let[t,n]of Object.entries(r.items))this.emit(e,{t:`loot`,id:t,n,p:r.p});break}case`ping`:case`emote`:this.emit(null,{...t,by:e});break;case`home`:n.pulled>=5&&!n.done&&(n.done=1,this.dirty=!0,this.emit(null,{t:`ev`,k:`end`,by:e}));break;case`ngplus`:if(n.done){n.ng++,n.pulled=0,n.crust=1,n.phase=0,n.prog=0,n.done=0,n.orders=[],n.ups.winde=0,n.ups.anzug=0,this.level=0,this.mobs=[],this.sacks=[];for(let e of this.nodes)this.fill(e);this.orders(),this.emit(null,{t:`ev`,k:`ng`})}}}hurtMob(e,t,n){!e||e.hp<=0||!(t>0)||(e.hp-=t,e.flash=1,this.emit(null,{t:`mh`,c:e.id,d:t,p:e.p.toArray(),by:n}),e.c.mon&&e.c.ai!==`arm`?(e.target=n,e.st=Math.max(e.st,1),e.tm=0):e.c.mon||(e.st=1,e.tm=3),e.hp>0||(this.mobs.splice(this.mobs.indexOf(e),1),this.emit(null,{t:`die`,c:e.id,s:e.c.id,p:e.p.toArray(),by:n,g:+!!e.gold}),e.c.ai===`arm`?(this.kraken--,this.kraken<=0&&(this.S.seen[`kr`+this.S.ng]=1,this.dirty=!0,this.emit(null,{t:`ev`,k:`krakenoff`}))):(this.emit(n,{t:`loot`,id:(e.gold?`*`:``)+e.c.id,n:1,p:e.p.toArray()}),this.disc(e.c.id,n),e.gold&&this.disc(`gold`,n),e.c.mon?this.S.stats.mon++:this.S.stats.fish++)))}spawnKraken(){let e=yy[4];for(let t=0;t<6;t++){let n=t/6*6.283+.3,r=new F(e.x+Math.cos(n)*11,e.y-1,e.z+Math.sin(n)*11),i=this.spawn(gv.arm,r);i.yaw=Math.atan2(e.x-r.x,e.z-r.z),i.cd=2+t*.8}this.kraken=6,this.emit(null,{t:`ev`,k:`kraken`})}spawn(e,t,n=!1){let r=e.hp*this.hpMul()*(n?2:1)*(e.mon&&this.pl.size>1?1.25:1),i={id:this.nid++,c:e,p:t.clone(),v:r9(),yaw:Math.random()*6.28,pitch:0,hp:r,max:r,home:t.clone(),st:0,tm:0,cd:1,gold:n,flash:0,anim:Math.random()*9,goal:t.clone(),target:``,plug:!1};return this.mobs.push(i),i}findWater(e,t,n,r){for(let i=0;i<24;i++){let i=Math.random()*6.283,a=V(t,n,Math.random());if(i9.set(e.x+Math.cos(i)*a,e.y+(Math.random()-.4)*16,e.z+Math.sin(i)*a),!(i9.y>this.level-3||i9.y<-45*(r+1)-4)&&Ty(i9.x,i9.y,i9.z)>2.6&&Math.hypot(i9.x,i9.z)>24)return i9.clone()}return null}tick(e){let t=this.S;t.time+=e;let n=[...this.pl.values()].filter(e=>e.ok&&e.wet),r=ry(t.ups,t.pulled)*this.mult();r>0&&(t.coins+=r*e,t.earned+=r*e);for(let t of this.nodes)t.t<0&&t.wait<1e8&&(t.wait-=e)<=0&&(n.some(e=>e.p.distanceTo(t.spot.p)<13)?t.wait=4:this.fill(t));if((this.spawnT-=e)<=0){this.spawnT=.8;let e=this.zone,r=hv.filter(t=>t.zone===e&&t.ai!==`arm`),i=r.filter(e=>!e.mon),a=r.filter(e=>e.mon);for(let e of[...this.mobs])e.c.ai!==`arm`&&!n.some(t=>t.p.distanceTo(e.p)<85)&&this.pl.size&&(this.mobs.splice(this.mobs.indexOf(e),1),this.emit(null,{t:`gone`,c:e.id}));if(n.length&&t.pulled<5){let r=S0(n),o=this.mobs.filter(e=>!e.c.mon).length,s=this.mobs.filter(e=>e.c.mon&&e.c.ai!==`arm`).length;if(this.goldT-=.8*H(t.ups,`glueck`),o<13+n.length*5){let t=this.findWater(r.p,22,50,e);if(t){let e=this.goldT<=0;e&&(this.goldT=210,this.emit(null,{t:`ev`,k:`gold`}));let n=S0(i),r=e?1:n.ai===`fish`?1+(Math.random()*3|0):1;for(let i=0;i<r;i++)this.spawn(n,t.clone().add(a9.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1)),e)}}let c=B((this.level-r.p.y)/40);if(s<(t.phase===2||t.time<150&&!t.ng?0:1+Math.round(c*1.5)+(n.length-1))&&Math.random()<.35){let t=this.findWater(r.p,32,58,e);if(t){let e=S0(a);if(e.ai===`lurk`){let e=t2(t.x,t.y,t.z,40);e===e&&(t.y=e+1.8)}this.spawn(e,t)}}}}if(t.phase===2){let n=this.zone,r=yy[n],i=0;for(let[t,n]of this.crank)n>0&&i++,this.crank.set(t,n-e);let a=this.mobs.filter(e=>e.plug&&e.p.distanceTo(r)<9).length;if(t.prog=B(t.prog+e/sy[n]*(1+i*.75)*(a?-.35*Math.min(2,a):1)),this.dirty=!0,(this.wave-=e)<=0){this.wave=V(8.5,5.5,t.prog)/Math.max(1,Math.sqrt(this.pl.size));let e=hv.filter(e=>e.zone===n&&e.mon&&e.ai!==`arm`&&e.ai!==`lurk`),i=this.findWater(a9.copy(r).setY(r.y+12),24,36,n);if(i&&this.mobs.filter(e=>e.plug).length<5){let t=this.spawn(S0(e),i);t.max=t.hp*=.55,t.plug=!0}}if(t.prog>=1){t.phase=3,this.drain=0;for(let e of[...this.mobs])e.plug&&(e.plug=!1,e.st=0);this.emit(null,{t:`ev`,k:`pop`})}}if(t.phase===3){let n=cv(t.pulled),r=cv(t.pulled+1);this.drain+=e;let i=t.pulled===4?26:22,a=B((this.drain-2.5)/i);if(this.level=V(n,r,a*a*(3-2*a)),this.dirty=!0,a>=1){t.pulled++,t.phase=0,t.crust=1,t.prog=0,t.orders=[],this.kraken=0,this.mobs=[],this.emit(null,{t:`mobs0`});for(let e of this.nodes)this.fill(e);this.orders(),this.emit(null,{t:`ev`,k:`drained`,z:t.pulled})}}for(let t of this.mobs)this.think(t,e,n);(this.sync-=e)<=0&&(this.sync=.1,this.emit(null,{t:`c`,l:this.mobs.map(e=>[e.id,hv.indexOf(e.c),+e.p.x.toFixed(2),+e.p.y.toFixed(2),+e.p.z.toFixed(2),+e.yaw.toFixed(2),+e.pitch.toFixed(2),e.st,+(e.hp/e.max).toFixed(3),+!!e.gold,+e.tm.toFixed(2)])}))}think(e,t,n){let r=e.c;e.cd-=t,e.flash=Math.max(0,e.flash-t*5);let i=null,a=1e9;for(let t of n){let n=t.p.distanceTo(e.p);n<a&&(a=n,i=t)}if(r.ai===`arm`){if(e.tm+=t,i&&e.st===0){let n=Math.atan2(i.p.x-e.p.x,i.p.z-e.p.z);e.yaw+=Math.atan2(Math.sin(n-e.yaw),Math.cos(n-e.yaw))*Math.min(1,t*2)}if(e.st===0&&e.cd<=0&&i&&a<r.aggro)e.st=1,e.tm=0;else if(e.st===1&&e.tm>.95){e.st=2,e.tm=0;let t=e.yaw;for(let i of n){i9.copy(i.p).sub(e.p);let n=i9.x*Math.sin(t)+i9.z*Math.cos(t),a=Math.abs(i9.x*Math.cos(t)-i9.z*Math.sin(t));n>0&&n<12.5&&a<3&&i9.y<9&&this.emit(i.id,{t:`hurt`,d:r.dmg,p:e.p.toArray()})}this.emit(null,{t:`slam`,p:[e.p.x+Math.sin(t)*8,e.p.y,e.p.z+Math.cos(t)*8]})}else e.st===2&&e.tm>.8&&(e.st=0,e.cd=1.8+Math.random()*2.6);return}let o=r.speed*.35,s=e.goal,c=r.size*.42+1.1;if(!r.mon)r.ai===`puff`?(e.st=i&&a<5?1:0,e.st&&a<1.5&&e.cd<=0&&(e.cd=1.2,this.emit(i.id,{t:`hurt`,d:r.dmg,p:e.p.toArray()}))):i&&a<(e.gold?11:6.5)&&(e.st=1,e.tm=1.6),e.st===1&&r.ai===`fish`&&(e.tm-=t,e.tm<=0&&(e.st=0),o=r.speed*(e.gold?1.5:1.15),i&&a<16&&(a9.copy(e.p).sub(i.p).normalize().multiplyScalar(9).add(e.p),a9.y=V(a9.y,e.home.y,.5),e.goal.copy(a9)));else if(e.plug)s=a9.copy(yy[this.zone]).setY(yy[this.zone].y+3),o=r.speed*.7,i&&a<7&&e.target?(s=i.p,o=r.speed,a<c&&e.cd<=0&&(e.cd=1.5,this.emit(i.id,{t:`hurt`,d:r.dmg*.8,p:e.p.toArray()}))):e.p.distanceTo(s)<5&&(e.st=2,o*=.4);else{let l=e.target?n.find(t=>t.id===e.target):null;if(l&&l.p.distanceTo(e.p)>42&&(l=null,e.target=``,e.st=0),l||(e.target=``,e.st>0&&(e.st=0),i&&a<r.aggro&&this.see(e.p,i.p)&&(l=i,e.target=i.id,e.st=1,e.tm=0,this.emit(null,{t:`aggro`,c:e.id,s:r.id,p:e.p.toArray(),to:i.id}))),l){let n=l.p.distanceTo(e.p);e.tm+=t,s=l.p;let i=()=>{if(n<c&&e.cd<=0)return e.cd=1.4,this.emit(l.id,{t:`hurt`,d:r.dmg,p:e.p.toArray()}),!0};if(r.ai===`jelly`)o=r.speed*1.25,i();else if(r.ai===`eel`)a9.copy(l.p),a9.x+=Math.sin(e.tm*2.6+e.id)*2.4,a9.y+=Math.cos(e.tm*2.1+e.id)*1.8,s=a9,o=r.speed*(e.cd>.5?.35:.92),i();else if(r.ai===`lurk`)e.st===1?(o=r.speed*.22,n<8&&e.tm>.55&&(e.st=2,e.tm=0)):(o=r.speed*(e.tm<.7?1.7:.2),(i()||e.tm>1.5)&&(e.st=1,e.tm=-.8));else if(e.st===1){let t=e.tm*1.1+e.id;a9.set(l.p.x+Math.cos(t)*9,l.p.y+Math.sin(t*.7)*2.5,l.p.z+Math.sin(t)*9),s=a9,o=r.speed*.9,e.tm>2.4+e.id%3*.6&&(e.st=2,e.tm=0)}else o=r.speed*1.45,(i()||e.tm>1.9)&&(e.st=1,e.tm=0)}}if(s===e.goal&&e.p.distanceTo(e.goal)<2.5||s===e.goal&&Math.random()<t*.08){for(let t=0;t<6&&(e.goal.set(e.home.x+(Math.random()-.5)*26,e.home.y+(Math.random()-.5)*9,e.home.z+(Math.random()-.5)*26),!(e.goal.y<this.level-2.5&&Ty(e.goal.x,e.goal.y,e.goal.z)>2));t++);r.ai===`lurk`&&e.goal.copy(e.home).add(o9.set(Math.random()*6-3,0,Math.random()*6-3))}i9.copy(s).sub(e.p);let l=i9.length()||1;i9.multiplyScalar(o/l);let u=1-Math.exp(-t*(e.st===2?4:2.2));e.v.lerp(i9,u),e.p.addScaledVector(e.v,t);let d=Math.min(2.2,r.size*.3+.35),f=Ty(e.p.x,e.p.y,e.p.z);if(f<d){Ey(e.p.x,e.p.y,e.p.z,o9),e.p.addScaledVector(o9,(d-f)*.9);let n=e.v.dot(o9);n<0&&e.v.addScaledVector(o9,-n*1.2),s===e.goal&&Math.random()<t*3&&e.goal.copy(e.home)}let p=this.level-.6-r.size*.2;e.p.y>p&&(e.p.y=p,e.v.y=Math.min(0,e.v.y));let m=Math.hypot(e.v.x,e.v.z);if(m>.15){let n=Math.atan2(e.v.x,e.v.z);e.yaw+=Math.atan2(Math.sin(n-e.yaw),Math.cos(n-e.yaw))*(1-Math.exp(-t*6))}e.pitch=y0(e.pitch,r.ai===`jelly`?0:B(-Math.atan2(e.v.y,m+.3),-1,1),5,t)}see(e,t){for(let n=1;n<6;n++)if(o9.lerpVectors(e,t,n/6),Ty(o9.x,o9.y,o9.z)<0)return!1;return!0}},c9={get:e=>{try{return JSON.parse(localStorage.getItem(`stp.`+e))}catch{return null}},set:(e,t)=>{try{localStorage.setItem(`stp.`+e,JSON.stringify(t))}catch{}},del:e=>localStorage.removeItem(`stp.`+e)},l9=new URLSearchParams(location.search),u9=l9.has(`debug`),d9=()=>new F,f9=e=>`#`+e.toString(16).padStart(6,`0`),q=new v2(document.getElementById(`c`)),J=new x3(q),Y=new w7,p9=new g7,m9={q:c9.get(`q`)??(iv?0:2),sens:c9.get(`sens`)??1,name:c9.get(`name`)||``,color:c9.get(`color`)||ly[0]};q.quality=m9.q,q.setQuality(m9.q);var X=t9(),h9=null,g9,_9,v9=`host`,Z=0,y9=0,b9=0,x9=!1,S9=[],C9=0,w9=0,T9=0,Q,E9=new Map,eS=()=>X.ups,tS=e=>{if(h9)try{h9.handle(`host`,e)}catch(e){console.error(e)}else p9.send(`host`,e)};Y.act=tS;var nS=Y.loading();await Promise.all([document.fonts.load(`20px "Bowlby One"`),document.fonts.load(`800 20px "Nunito Variable"`)]),await J.build(()=>g9=function(){let e=[];for(let t=0;t<5;t++){for(let n of r2(t,34,11,{gap:5,v0:.02,v1:.86}))e.push({spot:n,kind:0,t:-1,hp:1,wait:0});for(let n of r2(t,14,23,{gap:6,slope:.8}))e.push({spot:n,kind:1,t:-1,hp:1,wait:0})}return e}(),()=>_9=function(){let e=[];for(let t=0;t<5;t++){for(let n=0;n<2;n++){let r=wy[t*2+n],i=t2(r.x*.97,r.y,r.z*.97,14);e.push({id:t+`c`+n,p:new F(r.x*.97,i===i?i:r.y-5,r.z*.97),zone:t,yaw:Math.atan2(-r.x,-r.z)})}r2(t,2,91,{gap:25,slope:.85,v0:.2,v1:.8}).forEach((n,r)=>e.push({id:t+`s`+r,p:n.p,zone:t,yaw:r*2+t}))}return e}(),nS),Q=new t6(J.rig.boxes);var rS=(e,t)=>{e===null?(p9.send(null,t),iC(t)):e===`host`?iC(t):p9.send(e,t)},iS=()=>[...h9.pl.values()].map(e=>[e.id,e.name,e.color]),aS=()=>({t:`S`,S:X,lv:+h9.level.toFixed(3),sk:h9.sacks});function oS(){return{t:`p`,p:[+Q.p.x.toFixed(2),+Q.p.y.toFixed(2),+Q.p.z.toFixed(2)],r:[+Q.yaw.toFixed(2),+Q.pitch.toFixed(2)],f:!!Q.swim|(mC?2:0)|(lC>0||dC?4:0)|(Q.ok?8:0)|(hC?16:0),k:cC===1?Tv(X.ups.hacke||0):cC===2?5:6,h:+(Q.hp/H(eS(),`herz`)).toFixed(2),o:+(Q.o2/H(eS(),`luft`)).toFixed(2)}}var sS=new Map;function cS(e,t){let n=h9.pl.get(e);n&&Array.isArray(t.p)&&t.p.every(Number.isFinite)&&(n.p.fromArray(t.p),n.ok=!!(t.f&8),n.wet=n.p.y<h9.level-.1,sS.set(e,t))}p9.onJoin=e=>{h9&&(h9.pl.set(e,{id:e,p:d9().set(0,5,10),ok:!0,wet:!1,name:`?`,color:ly[1]}),p9.send(e,{...aS(),t:`hi`,id:e,nodes:h9.nodeState()}))},p9.onLeave=e=>{if(!h9)return;let t=h9.pl.get(e);h9.pl.delete(e),sS.delete(e),rS(null,{t:`who`,l:iS(),out:t?.name})},p9.onMsg=(e,t)=>{if(h9)try{if(t.t===`p`)cS(e,t);else if(t.t===`me`){let n=h9.pl.get(e);if(n){let e=n.name===`?`;n.name=String(t.name||`Taucher`).slice(0,14),n.color=ly.includes(t.color)?t.color:ly[1],rS(null,{t:`who`,l:iS(),in:e?n.name:``})}}else t.t===`fx`?rS(null,{...t,by:e}):h9.handle(e,t)}catch(e){console.error(e)}else iC(t)},p9.onLost=()=>{if(!x9)return;c9.set(`backup`,X),document.exitPointerLock?.();let e=Y.lost({again:()=>{e(z(`Verbinde...`,`Connecting...`)),p9.join(p9.code).then(()=>Y.close(!0),t=>e(T7(String(t))))},solo:()=>{Y.close(!0),v9=`host`,E9.forEach(bS),E9.clear(),dS(X),pS()}})};function lS(e){X=e.S,y9=e.lv,S9=e.sk,Math.abs(Z-y9)>60&&(Z=y9);for(let e of _9)J.chests.get(e.id).open=+!!X.chests[e.id+`.`+X.ng]}function uS(){X.stamp=Date.now(),X.name=[m9.name,...[...E9.values()].map(e=>e.name)].join(` + `),c9.set(h9?`save`:`backup`,X)}function dS(e){X=e;for(let e of g9)e.t=-1;(h9=new s9(X,g9,_9,rS)).pl.set(`host`,{id:`host`,p:d9(),ok:!0,wet:!1,name:m9.name,color:m9.color}),v9=`host`,Z=y9=h9.level,lS(aS()),J.syncNodes(),fS(),X.time<1&&!X.ng&&setTimeout(()=>Y.say(u6),1400)}function fS(){x9=!0,J.rig.links.visible=!0,Q.spawn(Z),Q.hp=H(eS(),`herz`),Q.o2=H(eS(),`luft`),Y.show(!0),Cw(),Q.on=aw,!iv&&!u9&&rT()}async function pS(){let e=c9.get(`code`)||p7();for(let t=0;t<4;t++)try{return await p9.open(e),c9.set(`code`,e),Y.toast(s6(`plug`),z(`Raum ${e} ist offen`,`Room ${e} is open`),`good`),e}catch(n){if(String(n)===`taken`)t>0?e=p7():await new Promise(e=>setTimeout(e,1500));else return Y.toast(s6(`skull`),T7(String(n)),`bad`),p9.code=``,``}return``}async function mS(e){h9=null,await p9.join(e)}var hS=performance.now(),gS=0,_S=new Worker(URL.createObjectURL(new Blob([`setInterval(()=>postMessage(0),33)`],{type:`text/javascript`})));_S.onmessage=()=>{let e=performance.now(),t=Math.min(.25,(e-hS)/1e3);if(hS=e,x9){if(gS++,h9){if(vS())return;if(cS(`host`,oS()),h9.tick(t),y9=h9.level,S9=h9.sacks,gS%3==0&&rS(null,{t:`P`,l:[...sS]}),h9.dirty&&gS%6==0){h9.dirty=!1;let e=aS();p9.send(null,e),lS(e)}else X.phase>=2&&gS%2==0&&p9.send(null,{t:`lv`,v:+h9.level.toFixed(3),g:+X.prog.toFixed(3)})}else gS%3==0&&p9.send(`host`,oS());gS%150==0&&uS()}};var vS=()=>Y.ovKind===`menu`&&!p9.conns.size&&!!h9;addEventListener(`pagehide`,()=>{x9&&uS()});function yS(e,t,n){let r=function(e){let t=new Si,n=new Si,r=new Si;t.add(n);let i=new L(e).multiplyScalar(.45).getHex(),a=0xd99a3a,o=new U;o.cap(.36,.5,e,{p:[0,1.05,0],s:[1,1,.82]}),o.cyl(.38,.4,.14,i,{p:[0,.78,0],s:[1,1,.85]}),o.box(.16,.14,.1,a,{p:[0,.78,.33]}),o.cyl(.32,.4,.16,a,{p:[0,1.5,0]});for(let e=0;e<6;e++){let t=e/6*_0;o.ball(.04,0xffe0a0,{p:[Math.cos(t)*.37,1.5,Math.sin(t)*.37]},8)}for(let e of[-1,1])o.cap(.15,.58,0xf0c23a,{p:[e*.17,1.12,-.42]}),o.cyl(.06,.06,.12,0x9fb0ba,{p:[e*.17,1.62,-.42]});o.box(.5,.1,.1,3159612,{p:[0,1.2,-.34]}),o.tube([[.17,1.66,-.42],[.42,1.8,-.2],[.32,1.75,.12]],.035,2238508),n.add(l4(o.build()));let s=new U;s.ball(.42,a,{fn:(e,t,n,r)=>{n>.28&&Math.abs(t)<.3?r.set(1057324):r.multiplyScalar(.85+t*.5)}},26),s.torus(.27,.055,0xffd07a,{p:[0,0,.33]});for(let e of[-1,1])s.torus(.13,.035,0xffd07a,{p:[e*.39,.02,.04],r:[0,Math.PI/2,0]}),s.ball(.12,1057324,{p:[e*.34,.02,.04]},10);s.cyl(.05,.07,.14,0xffd07a,{p:[0,.44,0]}),s.box(.2,.13,.16,3159612,{p:[0,.4,.22]}),s.cyl(.075,.075,.04,0xfff6d0,{p:[0,.4,.315],r:[Math.PI/2,0,0],glow:6});for(let e of[-1,1])s.ball(.075,0xffffff,{p:[e*.1,.04,.345],glow:.5},10),s.ball(.038,1052688,{p:[e*.1,.04,.41]},8);r.add(l4(s.build()));let c=new wc(new nd(.3,16,10,0,_0,0,1.1).rotateX(Math.PI/2),a4);c.position.z=.16,r.add(c),r.position.y=1.92,n.add(r);let l=[],u=[];for(let t of[-1,1]){let r=new Si,a=new U;a.cap(.12,.46,e,{p:[0,-.28,0]}),a.cyl(.13,.13,.08,i,{p:[0,-.52,0]}),a.ball(.14,3814448,{p:[0,-.66,0]},12),r.add(l4(a.build())),r.position.set(t*.42,1.38,0),n.add(r),l.push(r);let o=new Si,s=new U;s.cap(.15,.42,e,{p:[0,-.3,0]}),s.ball(.15,3814448,{p:[0,-.62,.02]},12),s.box(.27,.05,.62,i,{p:[0,-.7,.26],r:[.06,0,0]},.02),o.add(l4(s.build())),o.position.set(t*.18,.74,0),n.add(o),u.push(o)}let d=new Si;return d.position.set(0,-.7,.1),d.rotation.x=Math.PI/2,d.scale.setScalar(1.25),l[1].add(d),{g:t,tilt:n,head:r,arms:l,legs:u,tool:d}}(n),i=function(e,t){let n=document.createElement(`canvas`);n.width=384,n.height=80;let r=n.getContext(`2d`);r.font=`44px "Bowlby One"`,r.textAlign=`center`,r.textBaseline=`middle`,r.lineWidth=11,r.lineJoin=`round`,r.strokeStyle=`#0c1a22`,r.strokeText(e,192,42),r.fillStyle=`#`+t.toString(16).padStart(6,`0`),r.fillText(e,192,42);let i=new Cl(n);i.colorSpace=Et;let a=new Es(new fs({map:i,depthTest:!1,transparent:!0}));return a.scale.set(2.4,.5,1),a.renderOrder=20,a}(t,n),a=l4(r3(0));r.tool.add(a),J.scene.add(r.g,i),E9.set(e,{id:e,name:t,color:n,d:r,tag:i,tool:a,tk:0,p:d9().set(0,-500,0),tp:d9().set(0,-500,0),yaw:0,ty:0,pitch:0,tpi:0,f:8,hp:1,o2:1,ph:0,sp:0,act:0})}function bS(e){J.scene.remove(e.d.g,e.tag),Y.marker(`p`+e.id,null)}function xS(e){let t=new Set(e.map(e=>e[0]));for(let[e,n]of E9)t.has(e)||(bS(n),E9.delete(e));for(let[t,n,r]of e){if(t===v9||n===`?`)continue;let e=E9.get(t);e&&(e.name!==n||e.color!==r)&&(bS(e),E9.delete(t)),E9.has(t)||yS(t,n,r)}}var SS=[0,1,2,3,4].map(e=>r3(e)).concat([new U().cyl(.045,.045,.62,3108751,{p:[0,.12,-.1],r:[Math.PI/2,0,0]}).box(.08,.1,.3,0xffb000,{p:[0,.08,.08]},.02).cyl(.03,.035,.22,3811872,{p:[0,-.06,.1],r:[.25,0,0]}).torus(.13,.012,3159612,{p:[0,.12,-.36],r:[Math.PI/2,0,0]},Math.PI).rod([-.13,.12,-.36],[0,.14,.04],.007,0xf4f1e6).rod([.13,.12,-.36],[0,.14,.04],.007,0xf4f1e6).cyl(.05,.05,.07,0xd8323a,{p:[0,.02,-.12],r:[0,0,Math.PI/2]}).build(),i3()]),$=d9(),CS=d9(),wS=d9(),TS=d9(),ES=d9(),eC=(e,t)=>(Array.isArray(e)?TS.fromArray(e):TS.copy(e)).distanceTo(Q.p)<t,tC=e=>e===v9?z(`Du`,`You`):_7(E9.get(e)?.name||z(`Jemand`,`Someone`)),nC=e=>_9.find(t=>t.id===e).p,rC=[];function iC(e){switch(e.t){case`hi`:{v9=e.id,p9.send(`host`,{t:`me`,name:m9.name,color:m9.color});let t=!x9;e.nodes.forEach(([e,t],n)=>{g9[n].t=e,g9[n].hp=t}),Z=e.lv,lS(e),J.syncNodes(),t&&fS();break}case`S`:lS(e);break;case`lv`:y9=e.v,X.prog=e.g;break;case`who`:xS(e.l),e.in&&e.in!==m9.name&&(Y.toast(s6(`heart`),z(`${_7(e.in)} ist da`,`${_7(e.in)} joined`),`good`),G.revive()),e.out&&Y.toast(s6(`heart`),z(`${_7(e.out)} ist weg`,`${_7(e.out)} left`));break;case`P`:for(let[t,n]of e.l){let e=E9.get(t);e&&(e.tp.fromArray(n.p),e.ty=n.r[0],e.tpi=n.r[1],e.f=n.f,e.tk=n.k,e.hp=n.h,e.o2=n.o)}break;case`c`:J.setMobs(e.l);break;case`mobs0`:J.mobs.clear();break;case`gone`:J.mobs.delete(e.c);break;case`n`:{let t=g9[e.i];if(!t)return;let n=t.t;if(e.by){let n=$.copy(t.spot.p).addScaledVector(t.spot.n,.7),r=e.k<10?vv[e.k].color:yv[e.k-10].color,i=n.distanceTo(Q.p);i<50&&(J.shatter(n,e.h?5:16,r,e.h?5:8,e.h?.16:.3),J.puffs.burst(1,n,e.h?3:9,5,.1,.5,r),e.h===0&&e.k<10&&(J.puffs.burst(2,n,6,3,1.1,1.2,0xc8b89a),G.crack())),e.by!==v9&&e.h&&i<26&&G.hit(Tv(X.ups.hacke||0),.4)}t.hp=e.h,t.t=e.h===0?-1:e.k,n===t.t?J.hitNode(e.i):J.syncNodes();break}case`loot`:sC(e.id,e.n,$.fromArray(e.p));break;case`mh`:{let t=J.mobs.get(e.c);t&&(t.flash=1);let n=$.fromArray(e.p);eC(n,45)&&(J.puffs.burst(1,n,5,6,.12,.4,0xffe0c0),Y.float(n,ev(e.d),e.by===v9?`#ffd23d`:`#cfe9f2`,e.by===v9&&e.d>EC.har*1.8),G.thunk()),e.by===v9&&Y.hit();break}case`die`:{let t=$.fromArray(e.p),n=hv.find(t=>t.id===e.s);J.mobs.get(e.c),J.mobs.delete(e.c),eC(t,60)&&(J.puffs.burst(0,t,14+n.size*5,5,.22,2),J.shatter(t,n.mon?22:9,e.g?0xffd23d:n.color,6,.16+n.size*.05),n.mon&&(G.roar(n.size/2),T9+=.15));break}case`hurt`:Q.hurt(e.d,$.fromArray(e.p),eS())&&(q.fx.hurt=1,T9+=.4,G.hurt(),Y.float(CS.copy(Q.p).addScaledVector(ES,2),`-`+e.d,`#ff6a5c`));break;case`slam`:{let t=$.fromArray(e.p);eC(t,45)&&(T9+=.7,G.boom(),J.puffs.burst(2,t,26,9,2,1.6,0xb9a0c8));break}case`aggro`:{let t=hv.find(t=>t.id===e.s);eC(e.p,45)&&G.roar(t.size/2.2),e.to===v9&&!X.seen[`w`+e.s]&&(X.seen[`w`+e.s]=1,Y.toast(s6(`skull`),g0(t.name)+`!`,`bad`)),gC=1;break}case`boom`:{let t=$.fromArray(e.p);J.puffs.burst(0,t,60,14,.4,2.4),J.puffs.burst(1,t,40,16,.3,.7,0xffa040),J.puffs.burst(2,t,24,9,2.6,1.8,0xc8b89a),J.flash.p.copy(t),J.flash.k=2.4,J.flash.c.set(1,.6,.25);let n=t.distanceTo(Q.p);n<70&&(G.boom(),T9+=B(1.3-n/40)),n<6&&(CS.copy(Q.p).sub(t).normalize(),Q.v.addScaledVector(CS,14));break}case`fx`:if(e.by===v9||!Array.isArray(e.p)||!Array.isArray(e.d))return;e.k===`bolt`&&hw(d9().fromArray(e.p),d9().fromArray(e.d),!1),e.k===`dyn`&&gw(d9().fromArray(e.p),d9().fromArray(e.d),!1);break;case`ping`:if(!Array.isArray(e.p))return;rC.push({id:`ping`+Math.random(),p:d9().fromArray(e.p),t:7,by:e.by,col:e.by===v9?m9.color:E9.get(e.by)?.color||0xffffff}),G.ping();break;case`emote`:G.honk();{let t=E9.get(e.by),n=t?$.copy(t.p):$.copy(Q.p).addScaledVector(ES,2);n.y+=.6,J.puffs.burst(0,n,16,3,.2,2),Y.float(n,z(`Tröööt`,`Hoooonk`),f9(t?.color||m9.color),!0)}break;case`revive`:Q.ok||(Q.ok=!0,Q.ko=0,Q.hp=H(eS(),`herz`)*.5,Q.o2=Math.max(Q.o2,H(eS(),`luft`)*.5),Q.safe=2.5,G.revive(),Y.toast(s6(`heart`),z(`${tC(e.by)} hat dich wiederbelebt`,`${tC(e.by)} revived you`),`good`),tS({t:`wake`}));break;case`air`:Q.o2=Math.min(H(eS(),`luft`),Q.o2+(+e.n||0)),G.bubble(),Y.toast(s6(`air`),z(`${tC(e.by)} teilt Luft mit dir`,`${tC(e.by)} shares air with you`),`good`);break;case`ev`:aC(e)}}function aC(e){switch(e.k){case`offline`:Y.toast(s6(`crab`),z(`Während ihr weg wart: +${ev(e.n)}`,`While you were away: +${ev(e.n)}`),`good`),G.coin();break;case`new`:{let t=e.id===`gold`?z(`Goldener Fisch`,`Golden Fish`):g0(_v[e.id].name);Y.toast(c6(e.id===`gold`?`*kasper`:e.id),z(`Neu im Logbuch: ${t}`,`New in the logbook: ${t}`)+` (+${bv*100} %)`,`good`),G.disc();break}case`sold`:Y.bumpMoney();for(let t=0;t<Math.min(9,e.c);t++)G.coin(t);e.by===v9?Y.float($.copy(Q.p).addScaledVector(ES,2.4),`+`+ev(e.n),`#ffd23d`,!0):Y.toast(s6(`coin`),`${tC(e.by)}: +${ev(e.n)}`);break;case`order`:Y.toast(c6(e.item),z(`Auftrag erledigt: +${ev(e.n)}`,`Order complete: +${ev(e.n)}`),`good`),G.order();break;case`bought`:{G.buy(),Y.bumpMoney();let t=ty[e.id];e.by!==v9&&Y.toast(s6(t.icon),z(`${tC(e.by)} kauft ${g0(t.name)} ${e.l}`,`${tC(e.by)} buys ${g0(t.name)} ${e.l}`)),e.id===`hacke`&&e.l%6==0&&e.l/6<5&&Y.big(g0(Ev[e.l/6]),z(`Neues Werkzeug!`,`New tool!`),3),e.id===`dynamit`&&e.l===1&&Y.toast(s6(`bomb`),z(`Dynamit liegt auf Taste 3`,`Dynamite is on key 3`),`good`),setTimeout(Cw,60);break}case`poor`:G.no(),Y.toast(s6(`coin`),z(`Zu teuer. Noch.`,`Too expensive. For now.`),`bad`);break;case`chest`:J.chests.get(e.id).open=1,J.puffs.burst(1,$.copy(nC(e.id)).setY(nC(e.id).y+1),40,6,.16,1.2,0xffd23d),Y.toast(s6(`chest`),z(`${tC(e.by)}: Schatztruhe! +${ev(e.n)}`,`${tC(e.by)}: Treasure chest! +${ev(e.n)}`),`good`),G.fanfare();break;case`faint`:e.by!==v9&&(Y.toast(s6(`skull`),z(`${tC(e.by)} ist ohnmächtig. Schwimm hin und hilf!`,`${tC(e.by)} passed out. Swim over and help!`),`bad`),G.faint());break;case`crust`:G.crack(),G.fanfare(),T9+=.5,Y.big(z(`Kruste ist weg!`,`Crust is gone!`),z(`Jetzt den Haken einhängen`,`Now attach the hook`),3.5);break;case`nowinch`:G.no(),Y.toast(s6(`winch`),z(`Die Winde ist zu schwach. Kralle hat eine bessere.`,`The winch is too weak. Claw sells a better one.`),`bad`);break;case`pull`:G.winch(),Y.big(z(`ZIEHT!`,`PULL!`),z(`Einer kurbelt oben am Kran, einer beschützt den Stöpsel`,`One cranks at the crane up top, one protects the plug`),4.5);break;case`arms`:G.no(),Y.toast(s6(`skull`),z(`Erst die Arme!`,`The arms first!`),`bad`);break;case`kraken`:T9+=1.4,G.roar(6),Y.big(z(`Da wohnt jemand`,`Someone lives here`),z(`Sechs Arme. Harpune raus!`,`Six arms. Harpoons out!`),4.5);break;case`krakenoff`:G.fanfare(),Y.big(z(`Ausgezogen`,`Moved out`),z(`Der Stöpsel ist frei`,`The plug is clear`),3.5);break;case`gold`:G.disc(),Y.toast(c6(`*kasper`),z(`Ein goldener Fisch ist in der Nähe!`,`A golden fish is nearby!`),`good`);break;case`pop`:G.pop(),G.gurgle(22),T9+=1.6,J.pop(X.pulled),Y.big(z(`PLOPP!`,`POP!`),z(`Das Meer läuft ab`,`The sea is draining`),5);break;case`drained`:{G.fanfare();let t=e.z;t<5?Y.big(g0(ov[t]),z(`Stöpsel ${t} von 5 gezogen`,`Plug ${t} of 5 pulled`),5):Y.big(z(`DAS MEER IST WEG`,`THE SEA IS GONE`),z(`Jetzt lauft!`,`Now walk!`),6),setTimeout(()=>Y.say(f6[t],!0),2500),h9&&uS();break}case`end`:oC();break;case`ng`:Y.close(!0),Z=y9=0,Q.spawn(0),Q.bag={},cT.clear(),Y.say(d6,!0),J.rig.hideBridge(),Y.big(z(`Meer ${X.ng+1}`,`Sea ${X.ng+1}`),z(`Alles härter. Alles wertvoller.`,`Everything tougher. Everything more valuable.`),5),Cw()}}function oC(){document.exitPointerLock?.(),G.fanfare(),uS();let e=[m9.name,...[...E9.values()].map(e=>e.name)].join(z(` und `,` and `));Y.end(X,e,E9.size>0,{phone:()=>{G.ring(),Y.close(!0),Y.say(m6,!0);let e=setInterval(()=>{Y.speaking||(clearInterval(e),tS({t:`ngplus`}),iv||rT())},300)},again:()=>{}})}function sC(e,t,n){let r=e[0]===`*`,i=_v[e.replace(`*`,``)],a=H(eS(),`bag`),o=0;for(let n=0;n<t;n++){if(Q.load>=a&&!r){Y.toast(s6(`bag`),z(`Rucksack voll. ${g0(i.name)} treibt weg.`,`Backpack full. ${g0(i.name)} drifts off.`),`bad`);break}Q.bag[e]=(Q.bag[e]||0)+1,o++}for(let t=0;t<Math.min(6,o);t++)J.fly(e,CS.copy(n).add(wS.set(Math.random()-.5,.6+Math.random()*.5,Math.random()-.5)),()=>TS.copy(q.cam.position).addScaledVector(ES,.5).setY(q.cam.position.y-.5),t*.07,()=>{i.cat===`plant`?G.plant():G.loot()});o&&Y.float(n,`+${o} ${g0(i.name)}`,f9(i.color))}var cC=1,lC=0,uC=!1,dC=!1,fC=[0,0,0],pC=[1,1,1],mC=!0,hC=!1,gC=0,_C=0,vC=0,yC=0,bC=0,xC=0,SC=0,CC=0,wC=0,TC=0,EC={pick:10,har:26},ew=new Set,tw={x:0,z:0,up:!1,down:!1,fire:!1,e:!1},nw=!1,rw=!1,iw=0;function aw(e,t=0){if(e===`step`&&G.step(Q.onRig),e===`jump`&&G.step(!1),e===`land`&&(G.step(Q.onRig),T9+=Math.min(.3,t/60)),e===`climb`&&G.splash(),e===`splash`&&(G.splash(),$.copy(Q.p).setY(Z),J.puffs.burst(0,$.setY(Z-.8),46,5,.2,1.8),J.puffs.burst(2,$.setY(Z+.2),12,5,.7,.7,0xffffff)),e===`ko`){G.faint(),Y.close(!0);let e=Q.bag;Q.bag={},tS({t:`faint`,items:e,p:[Q.p.x,Q.p.y,Q.p.z]})}}var ow=null,sw=d9(),cw=()=>{for(let e of E9.values())if(e.f&8&&e.p.distanceTo(Q.p)<12)return cy;return 1};function lw(){let e=Tv(X.ups.hacke||0),t=ow;if(!t)return;let n=Math.random()<.1,r=EC.pick*(e>=2?.5:1)*cw()*(n?2:1)*(.92+Math.random()*.16);if(t.k===`node`){let e=g9[t.i];if(e.kind){tS({t:`pick`,n:t.i});return}if(Q.load>=H(eS(),`bag`)){dw();return}Y.float(t.p,ev(r),n?`#ffd23d`:`#fff`,n),J.puffs.burst(1,$.copy(t.p).addScaledVector(ES,-.4),4,4,.1,.35,vv[e.t].color),tS({t:`hit`,n:t.i,d:r})}else t.k===`crust`?(Y.float(t.p,ev(r),n?`#ffd23d`:`#fff`,n),J.shatter(t.p,5,0xb8a78e,5,.2),J.puffs.burst(2,t.p,2,2,.8,.8,0xc8b89a),tS({t:`crust`,d:r})):tS({t:`shot`,c:t.i,d:r*.8});G.hit(e),Y.hit(),T9+=e<2?.05:.025}var uw=0,dw=()=>{C9-uw<2.2||(uw=C9,G.no(),Y.toast(s6(`bag`),z(`Rucksack voll. Ab nach oben und verkaufen!`,`Backpack full. Head up and sell!`),`bad`))},fw=new U().cyl(.013,.013,.72,0xdfe6ea,{r:[Math.PI/2,0,0]}).cone(.035,.13,0xf2f8fb,{p:[0,0,-.42],r:[-Math.PI/2,0,0],glow:.4},5).build(),pw=[],mw=[];function hw(e,t,n){let r=l4(fw);r.scale.setScalar(1.5),r.position.copy(e),r.quaternion.setFromUnitVectors($.set(0,0,-1),t.normalize()),J.scene.add(r),pw.push({m:r,v:t.clone().multiplyScalar(62),t:0,mine:n,d:EC.har*cw()*(Math.random()<.12?2:1)*(.92+Math.random()*.16)})}function gw(e,t,n){let r=l4(SS[6]);r.scale.setScalar(1.6),r.position.copy(e),J.scene.add(r),mw.push({m:r,v:t.clone(),t:1.7,mine:n}),G.fuse()}var _w=new Si,vw=new Si;q.vm.add(_w,vw);var yw,bw,xw=``,Sw=new wc(new ru(.045,.02,1,8,1,!0).translate(0,.5,0).rotateX(Math.PI/2),new oc({color:new L(6,4.6,1.6),transparent:!0,blending:2,depthWrite:!1}));Sw.visible=!1,J.scene.add(Sw);function Cw(){EC.pick=H(eS(),`hacke`),EC.har=H(eS(),`harpune`);let e=cC===1?Tv(X.ups.hacke||0):cC===2?5:6,t=e+`:`+m9.color;if(t===xw)return;xw=t,_w.clear(),vw.clear();let n=l4(a3(m9.color),i4,!1),r=l4(a3(m9.color),i4,!1);yw=l4(SS[e],i4,!1),r.scale.x=-1,_w.add(n,yw),vw.add(r),bw=null,e===5&&((bw=l4(fw,i4,!1)).position.set(0,.16,-.2),_w.add(bw)),e===6&&yw.position.set(0,.1,-.02)}var ww=``;function Tw(e){document.exitPointerLock?.(),Y.S=X,Y.shop(e,ww),ww=``,G.click(),J.rig.talking[e]=1.4}function Ew(){let e=X.ups,t=Math.min(4,X.pulled),n=H(e,`bag`),r=z(`Stöpsel ${X.pulled+1} von 5`,`Plug ${X.pulled+1} of 5`);if(X.pulled>=5)return X.done?{s:z(`Geschafft`,`Done`),t:z(`Ihr seid zu Hause`,`You are home`)}:{s:z(`Das Meer ist leer`,`The sea is empty`),t:z(`Lauft nach Hause! Über den Steg und immer die Rampe hoch`,`Walk home! Over the footbridge and up the ramp all the way`)};if(X.phase===3)return{s:r,t:z(`Das Meer läuft ab. Genießt es.`,`The sea is draining. Enjoy.`)};if(X.phase===2)return{s:r,t:z(`Kurbeln und den Stöpsel beschützen`,`Crank and protect the plug`),bar:X.prog,mk:`plug`};if(Q.load>=n)return{s:z(`Rucksack voll`,`Backpack full`),t:z(`Zurück zur Insel und an den Ständen verkaufen`,`Back to the rig and sell at the stalls`),mk:`rig`};if(!X.stats.ore&&!X.earned)return{s:r,t:Q.load?z(`Mehr Kupfer! Dann oben bei Kralle verkaufen`,`More copper! Then sell to Claw up top`):z(`Spring durchs Loch im Deck und schlag Kupfer ab`,`Jump through the hole in the deck and mine copper`)};if(!X.earned)return{s:r,t:z(`Bring die Beute hoch zu den Ständen`,`Bring your loot up to the stalls`)};if(!Object.values(e).some(e=>e>0)&&X.coins>=28)return{s:r,t:z(`Kauf dir was Schönes: E an einem Stand`,`Buy something nice: E at a stall`)};let i=Math.ceil(sv(yy[t].y+4)-sv(cv(t)));return H(e,`anzug`)<i?{s:r,t:z(`Der Stöpsel liegt ${i} m tief. Der Anzug hält ${H(e,`anzug`)} m`,`The plug is ${i} m deep. Your suit holds ${H(e,`anzug`)} m`)}:X.phase===0&&X.crust>0&&(X.crust<1||EC.pick*220>iy[t]*oy(X.ng,t))?{s:r,t:t===4&&!X.seen[`kr`+X.ng]?z(`Kratzt am letzten Stöpsel. Was soll schon passieren`,`Scratch at the last plug. What could go wrong`):z(`Schlagt die Kruste vom Stöpsel`,`Break the crust off the plug`),bar:X.crust,mk:`plug`}:(e.winde||0)<=X.pulled?{s:r,t:z(`Spart auf die Winde: ${ev(ny(ty.winde,e.winde||0,X.ng))} bei Käpt'n Kralle`,`Save up for the winch: ${ev(ny(ty.winde,e.winde||0,X.ng))} at Captain Claw`),bar:void 0}:X.phase===0?{s:r,t:z(`Werkzeug verbessern, dann die Kruste vom Stöpsel schlagen`,`Upgrade the tool, then break the crust off the plug`),bar:X.crust,mk:`plug`}:{s:r,t:z(`Haken am Stöpsel einhängen`,`Attach the hook to the plug`),mk:`plug`}}var eT=q.r.domElement,tT=()=>document.pointerLockElement===eT,nT=!1;function rT(){try{eT.requestPointerLock()?.catch?.(()=>{nT=!0})}catch{nT=!0}}function iT(){document.exitPointerLock?.(),Y.menu({code:p9.code,host:!!h9,n:E9.size,sens:m9.sens,q:m9.q,onInvite:async()=>{let e=await pS();Y.ovKind===`menu`&&iT(),e&&e9(e)},onSens:e=>{m9.sens=e,c9.set(`sens`,e)},onQ:e=>{m9.q=e,c9.set(`q`,e),q.scale=1,q.setQuality(e)},onQuit:()=>{uS(),x9=!1,p9.close(),location.href=location.pathname}})}Y.onClose=()=>{x9&&!iv&&!u9&&rT()},Y.onSpeak=(e,t)=>{e in J.rig.npcs&&(J.rig.talking[e]=t)},eT.addEventListener(`pointerdown`,e=>{eb(),x9&&!iv&&(!tT()&&!u9?rT():(e.button===0&&(nw=!0),e.button===1&&sT()))}),addEventListener(`pointerup`,()=>nw=!1),addEventListener(`blur`,()=>{nw=!1,ew.clear(),rw=!1}),addEventListener(`contextmenu`,e=>e.preventDefault()),document.addEventListener(`mousemove`,e=>{if(!tT()||!Q.ok)return;let t=.0021*m9.sens,n=B(e.movementX,-220,220),r=B(e.movementY,-220,220);aT(n*t,r*t)});var aT=(e,t)=>{Q.yaw-=e,Q.pitch=B(Q.pitch-t,-1.5,1.5),bC=B(bC+e*.25,-.16,.16),xC=B(xC+t*.25,-.12,.12)};function oT(e){e===3&&!X.ups.dynamit||e===cC||(cC=e,lC=0,yC=.8,G.click(),Cw())}function sT(){let e=e2(q.cam.position,ES,70);tS({t:`ping`,p:$.copy(q.cam.position).addScaledVector(ES,Math.max(1,e-.3)).toArray()})}document.addEventListener(`pointerlockchange`,()=>{nT=!1,!tT()&&x9&&!Y.ov&&Q.ok&&iT()}),addEventListener(`wheel`,e=>{if(!x9||Y.ov||!tT())return;let t=[1,2,...X.ups.dynamit?[3]:[]];oT(t[(t.indexOf(cC)+(e.deltaY>0?1:t.length-1))%t.length])},{passive:!0}),addEventListener(`keydown`,e=>{if(!x9||e.target.tagName===`INPUT`||([`Tab`,`Space`].includes(e.code)&&e.preventDefault(),e.repeat))return;eb();let t=e.code;Y.ov?(t===`Escape`&&![`end`,`lost`].includes(Y.ovKind)||t===`KeyE`&&Y.ovKind===`shop`||t===`Tab`&&Y.ovKind===`log`)&&Y.close():(ew.add(t),t===`KeyE`&&(rw=!0,iw=.3),t===`Digit1`&&oT(1),t===`Digit2`&&oT(2),t===`Digit3`&&oT(3),t===`KeyF`&&(mC=!mC,G.click()),t===`KeyQ`&&sT(),t===`KeyB`&&tS({t:`emote`}),t===`Tab`&&(document.exitPointerLock?.(),Y.S=X,Y.log(p9.code),G.click()),(t===`Escape`||t===`KeyP`)&&iT(),t===`Enter`&&Y.speaking&&Y.nextLine())}),addEventListener(`keyup`,e=>{ew.delete(e.code),e.code===`KeyE`&&(rw=!1)}),iv&&function(){let e=document.createElement(`div`);e.id=`touch`,e.innerHTML=`<div id="look"></div><div id="stick"><u></u></div><div id="tb"><button data-k="up">${z(`hoch`,`up`)}</button><button data-k="e">E</button><button data-k="menu">II</button><button data-k="down">${z(`runter`,`down`)}</button><button data-k="log">?</button><button data-k="fire" class="fire">${s6(`pick`)}</button></div>`,Y.hud.prepend(e);let t=e.querySelector(`#stick`),n=t.firstElementChild,r=e.querySelector(`#look`),i=-1,a=-1,o=0,s=0,c=e=>{let r=t.getBoundingClientRect(),i=r.width/2,a=(e.clientX-r.left-i)/i,o=(e.clientY-r.top-i)/i,s=Math.hypot(a,o);s>1&&(a/=s,o/=s),tw.x=a,tw.z=-o,n.style.transform=`translate(${a*i*.6}px,${o*i*.6}px)`};t.onpointerdown=e=>{i=e.pointerId,t.setPointerCapture(i),c(e),eb()},t.onpointermove=e=>{e.pointerId===i&&c(e)},t.onpointerup=t.onpointercancel=()=>{i=-1,tw.x=tw.z=0,n.style.transform=``},r.onpointerdown=e=>{a=e.pointerId,o=e.clientX,s=e.clientY,r.setPointerCapture(a),eb()},r.onpointermove=e=>{e.pointerId===a&&Q.ok&&(aT((e.clientX-o)*.006*m9.sens,(e.clientY-s)*.006*m9.sens),o=e.clientX,s=e.clientY)},r.onpointerup=r.onpointercancel=()=>a=-1,e.querySelectorAll(`button`).forEach(e=>{let t=e.dataset.k;e.onpointerdown=n=>{e.setPointerCapture(n.pointerId),eb(),t===`e`?(rw=!0,iw=.3):t===`menu`?iT():t===`log`?(Y.S=X,Y.log(p9.code)):tw[t]=!0},e.onpointerup=e.onpointercancel=()=>{t===`e`?rw=!1:tw[t]=!1}}),Y.hud.querySelectorAll(`.tl`).forEach(e=>e.onpointerdown=()=>oT(+e.dataset.t))}();var cT=new Set,lT=0,uT=performance.now(),dT=16,fT=0,pT=0,mT=74,hT=0;function gT(e){requestAnimationFrame(gT);let t=e-uT;uT=e;let n=Math.min(.05,t/1e3);_T(n),t<200&&document.hasFocus()&&((dT=V(dT,t,.04))>21?(fT+=n,pT=0,fT>1.6&&q.scale>.5&&(q.scale=Math.max(.5,q.scale-.13),q.resize(),fT=0,dT=16)):(fT=Math.max(0,fT-n),dT<10.5&&q.scale<1&&(pT+=n)>20&&(q.scale=Math.min(1,q.scale+.1),q.resize(),pT=0)))}function _T(e){C9+=e;let t=vS();t&&(e=0);let n=Z;Z=X.phase===3||Math.abs(Z-y9)<2?y0(Z,y9,9,e):y9,b9=Z-n,J.level=Z;let r=q.cam,i=x9?lv(Math.min(Q.p.y,Z-1)):Math.min(4,X.pulled);if(J.rig.g.position.y=Z,J.rig.g.rotation.set(Math.sin(C9*.5)*.004,0,Math.cos(C9*.43)*.005),w9=y0(w9,+(X.phase===2),2.2,e),X.pulled>=5&&!J.rig.bridge.visible&&J.rig.setBridge(t2(31,-212,-5,25)+.12-cv(5)),J.rig.update(e,C9,{zone:X.pulled,hang:w9>.97?1:w9<.03?0:w9,pull:+(X.phase===2),ups:X.ups,look:x9?Q.p:r.position}),x9&&!t)(function(e){let t=!Y.ov,n=(...e)=>t&&e.some(e=>ew.has(e)),r={x:+!!n(`KeyD`,`ArrowRight`)-!!n(`KeyA`,`ArrowLeft`)+tw.x,z:+!!n(`KeyW`,`ArrowUp`)-!!n(`KeyS`,`ArrowDown`)+tw.z,up:n(`Space`)||tw.up,down:n(`KeyC`,`ControlLeft`)||tw.down,run:n(`ShiftLeft`,`ShiftRight`)||Math.hypot(tw.x,tw.z)>.96};if(Q.update(e,r,Z,b9,eS(),X),!Q.ok){lC=0,hC=dC=!1;let t=[...E9.values()].some(e=>e.f&8),n=t?30:3.6;Y.ko(!0,t?z(`Hilfe holen oder aufgeben: E halten (${Math.ceil(n-Q.ko)})`,`Wait for help or give up: hold E (${Math.ceil(n-Q.ko)})`):z(`Gleich geht es weiter`,`Hang on`)),q.fx.black=B(t?.55:(Q.ko-1.6)/1.6),t&&rw?(_C+=e)>1&&(Q.ko=99):_C=0,Q.ko>n&&(_C=0,Q.spawn(Z),Y.toast(s6(`heart`),g0(S0(_6))),Q.hp=H(eS(),`herz`),Q.o2=H(eS(),`luft`),tS({t:`wake`}),Y.ko(!1)),iw=0,ow=null,Y.action(``,``),Y.target(``,0),Y.warn(``);return}Y.ko(!1),T9=Math.min(1.6,y0(T9,0,4.5,e));let i=q.cam,a=T9*.06;i.position.copy(Q.p),Q.swim?i.position.y+=Math.sin(C9*1.1)*.05:i.position.y+=Math.abs(Math.sin(Q.bob*.5))*.07-Q.landed*.35,i.rotation.set(Q.pitch+(Math.random()-.5)*a,Q.yaw+(Math.random()-.5)*a,(Q.swim?Math.sin(C9*.7)*.012-r.x*.022:0)+(Math.random()-.5)*a*.6,`YXZ`),mT=y0(mT,74+(Q.run?7:0)+(X.phase===3?4:0),6,e),Math.abs(i.fov-mT)>.05&&(i.fov=mT,i.updateProjectionMatrix()),i.updateMatrixWorld(),Q.dir(ES),ow=function(){let e=cC===1?Tv(X.ups.hacke||0)===4?8:4.6:42,t=q.cam.position,n=null,r=0;for(let i=0;i<g9.length;i++){let a=g9[i];if(a.t<0)continue;$.copy(a.spot.p).addScaledVector(a.spot.n,a.kind?.9:.7).sub(t);let o=$.length();if(o>Math.min(e,8)+.6)continue;let s=$.dot(ES)/o;if(s<Math.cos(Math.atan2(1.15,o)))continue;let c=s+(e-o)*.01;c>r&&(r=c,n={k:`node`,i,d:o,p:sw.copy($).add(t)})}if(X.phase===0&&X.pulled<5){let r=$.copy(yy[X.pulled]);r.y+=1.5,r.sub(t);let i=r.length(),a=r.dot(ES)/i;i<(e>6?13:10.5)&&a>(i<7?.2:.72)&&!n&&(n={k:`crust`,i:0,d:Math.max(1,i-6),p:sw.copy(t).addScaledVector(ES,Math.min(e2(t,ES,9),Math.max(1.5,i-5.5)))})}let i=e+1,a=-1;for(let r of J.mobs.values()){let o=hv[r.s],s=o.ai===`arm`?1.7:o.size*.42+.35;$.copy(r.p),o.ai===`arm`&&($.y+=B(t.y-r.p.y+ES.y*5,1,10)),$.sub(t);let c=$.length();if(c-s>i)continue;let l=$.dot(ES);l<0||Math.sqrt(Math.max(0,c*c-l*l))>s+c*.012||(a<0&&(a=e2(t,ES,e+2)),l-s>a||(!n||c-s<n.d||n.k===`crust`)&&(i=c-s,n={k:`mob`,i:r.id,d:Math.max(.5,c-s),p:sw.copy($).add(t)}))}return n}();let o=Tv(X.ups.hacke||0),s=H(eS(),`tempo`),c=t&&(nw||tw.fire||u9&&ew.has(`KeyX`))&&!hC;for(let t=0;t<3;t++)fC[t]=Math.max(0,fC[t]-e);if(dC=c&&cC===1,cC===1)lC>0&&(lC-=e*s/(o<2?.56:.28),!uC&&lC<.46&&(uC=!0,lw()),lC<=0&&(lC=0)),c&&lC<=0&&(lC=1,uC=!1);else if(cC===2&&c&&fC[1]<=0){fC[1]=pC[1]=H(eS(),`laden`),vC=1,G.shoot(),setTimeout(()=>G.reel(),pC[1]*500),$.set(.2,-.16,-.7).applyMatrix4(i.matrixWorld);let e=ow?.k===`mob`?ow.d+1.5:38;CS.copy(i.position).addScaledVector(ES,e).sub($).normalize(),hw($.clone(),CS.clone(),!0),tS({t:`fx`,k:`bolt`,p:$.toArray(),d:CS.toArray()}),Q.onRig||Q.v.addScaledVector(ES,-.7)}else cC===3&&c&&fC[2]<=0&&(fC[2]=pC[2]=8,yC=1,$.copy(i.position).addScaledVector(ES,.8),CS.copy(ES).multiplyScalar(17).add(Q.v),CS.y+=2,gw($.clone(),CS.clone(),!0),tS({t:`fx`,k:`dyn`,p:$.toArray(),d:CS.toArray()}));let l=``,u=1,d=!1;if(ow?.k===`node`&&g9[ow.i].t>=0){let e=g9[ow.i];l=g0((e.kind?yv[e.t-10]:vv[e.t]).name),u=e.hp}else if(ow?.k===`crust`)l=z(`Kruste`,`Crust`),u=X.crust;else if(ow?.k===`mob`){let e=J.mobs.get(ow.i);e&&(l=(e.gold?z(`Goldener `,`Golden `):``)+g0(hv[e.s].name),u=e.hp,d=!0)}Y.target(l,u,d),Y.cross(d?`m`:ow&&(cC===1||ow.k===`mob`)?`t`:``);let f=t?function(){if(!Q.ok)return null;let e=q.cam.position,t=(t,n,r=.6)=>{$.copy(t).sub(e);let i=$.length();return i<n&&(i<1.4||$.dot(ES)/i>r)};for(let e of E9.values())if(!(e.f&8)&&t(e.p,4.2,.3))return{id:`rev`+e.id,text:z(`${_7(e.name)} wiederbeleben`,`Revive ${_7(e.name)}`),hold:1.8,run:()=>tS({t:`revive`,to:e.id})};for(let e of S9)if(t(CS.fromArray(e.p),4,.3))return{id:`sack`+e.id,text:z(`Beutel aufheben`,`Pick up bag`),hold:0,run:()=>tS({t:`sack`,id:e.id})};for(let e of _9)if(!J.chests.get(e.id).open&&t(CS.copy(e.p).setY(e.p.y+.5),4.2,.5))return{id:`ch`+e.id,text:z(`Truhe öffnen`,`Open chest`),hold:.9,run:()=>tS({t:`chest`,id:e.id})};if(X.phase===1&&X.pulled<5&&CS.copy(yy[X.pulled]).setY(yy[X.pulled].y+3).distanceTo(e)<9.5)return{id:`hook`,text:z(`Haken einhängen`,`Attach hook`),hold:1.2,run:()=>tS({t:`hook`})};if(Q.onRig&&X.phase===2&&Math.hypot(Q.p.x-9.6,Q.p.z-9.6)<4.4)return{id:`crank`,text:z(`Kurbeln (gedrückt halten)`,`Crank (hold)`),hold:99,run:()=>{}};if(Q.onRig){for(let t of c3)if(Math.hypot(Q.p.x-t.x,Q.p.z-t.z)<5&&($.set(t.x-e.x,0,t.z-e.z).normalize(),$.x*ES.x+$.z*ES.z>.45))return{id:`shop`+t.id,text:z(`Laden öffnen`,`Open shop`),hold:0,run:()=>Tw(t.id)}}if(ow?.k===`node`&&g9[ow.i].t>=0&&g9[ow.i].kind&&ow.d<5){let e=ow.i;return{id:`pl`+e,text:z(`${g0(yv[g9[e].t-10].name)} pflücken`,`Pick ${g0(yv[g9[e].t-10].name)}`),hold:0,run:()=>{Q.load>=H(eS(),`bag`)?dw():tS({t:`pick`,n:e})}}}if(Q.swim){for(let e of E9.values())if(e.f&8&&e.f&1&&e.o2<.35&&Q.o2>18&&t(e.p,4,.5))return{id:`air`+e.id,text:z(`Luft mit ${_7(e.name)} teilen`,`Share air with ${_7(e.name)}`),hold:.8,run:()=>{Q.o2-=12,tS({t:`air`,to:e.id,n:14})}}}return null}():null;(hC=f?.id===`crank`&&rw)&&(wC-=e)<=0&&(wC=.16,tS({t:`crank`}),G.winch()),f&&f.id!==`crank`&&(f.hold?rw:iw>0)?(_C+=e)>=f.hold&&(iw=_C=0,rw=!1,f.run()):_C=0,iw-=e,f?Y.action(`E`,f.text,f.hold&&f.hold<50?_C/f.hold:-1):Q.canClimb&&(Q.p.y>Z-1||X.pulled>=5)?Y.action(z(`Leertaste`,`Space`),z(`Hochklettern`,`Climb up`)):nT||!iv&&!u9&&t&&!tT()?Y.action(z(`Klick`,`Click`),z(`Weiterspielen`,`Resume`)):Y.action(``,``),function(e){if(!((CC-=e)>0||!Q.onRig)){for(let e of c3)if(Math.hypot(Q.p.x-e.x,Q.p.z-e.z)<4.8){let t={kralle:`ore`,miez:`plant`,pelle:`fish`}[e.id],n={},r=0;for(let e in Q.bag)_v[e.replace(`*`,``)].cat===t&&(n[e]=Q.bag[e],r+=Q.bag[e],delete Q.bag[e]);if(!r)continue;CC=.8;let i=0;for(let t in n)for(let r=0;r<Math.min(5,n[t]);r++)J.fly(t,$.copy(q.cam.position).addScaledVector(ES,1.5).setY(q.cam.position.y-.75),()=>TS.set(e.x,Z+3+1.6,e.z),i++*.05);tS({t:`sell`,items:n,shop:e.id}),ww=g0(S0(g6[e.id])),J.rig.talking[e.id]=G.talk(e.id,ww);return}}}(e);let p=H(eS(),`luft`),m=Q.p.y<Z-.1,h=``;if(Q.over>0&&X.phase!==3?h=z(`Zu tief! Der Anzug hält das nicht`,`Too deep! The suit cannot take it`):Q.o2<=0?h=z(`Keine Luft!`,`No air!`):m&&Q.o2/p<.28&&(h=z(`Luft wird knapp`,`Air is running low`)),Y.warn(h),h&&(SC-=e)<=0&&(SC=Q.o2/p<.12||Q.over>.2?.8:1.8,G.low(),Q.over>0&&G.creak()),q.fx.low=y0(q.fx.low,m?v0(.2,0,Q.o2/p):0,3,e),q.fx.squeeze=y0(q.fx.squeeze,B(Q.over*3+(Q.over>0?.35:0)),4,e),q.fx.hurt=y0(q.fx.hurt,Q.hp<H(eS(),`herz`)*.28?.35:0,3,e),q.fx.black=y0(q.fx.black,0,3,e),gC=y0(gC,+!![...J.mobs.values()].some(e=>hv[e.s].mon&&e.st>0&&e.p.distanceTo(Q.p)<26),1.5,e),m&&Math.random()<e*2.4&&J.puffs.add(0,Q.p.x+(Math.random()-.5)*.5,Q.p.y-.25,Q.p.z+(Math.random()-.5)*.5,0,.6,0,.05+Math.random()*.06,3),X.pulled>=5&&!X.done){let e=lv(Q.p.y);e in p6&&!cT.has(e)&&!Q.swim&&Math.hypot(Q.p.x,Q.p.z)>35&&(cT.add(e),Y.say([p6[e]],!0),Y.big(g0(ov[e]),z(`Trockengelegt`,`Drained`),3)),Q.p.distanceTo(J.homePos)<7&&C9>lT&&(lT=C9+2,tS({t:`home`}))}})(e),function(e){for(let t of[...pw]){t.t+=e;let n=()=>{J.scene.remove(t.m),pw.splice(pw.indexOf(t),1)};if(t.t>.9){n();continue}if(t.v.lengthSq()<1)continue;let r=t.v.length()*e,i=CS.copy(t.v).normalize(),a=null,o=r;for(let e of J.mobs.values()){let n=hv[e.s],s=n.ai===`arm`?1.7:n.size*.36+.4;if($.copy(e.p),n.ai===`arm`)$.y+=B(t.m.position.y-e.p.y,1,11);else if(n.size>2.4){wS.set(Math.sin(e.yaw),0,Math.cos(e.yaw));let r=B(TS.copy(t.m.position).sub($).dot(wS),-n.size*.4,n.size*.4);$.addScaledVector(wS,r)}$.sub(t.m.position);let c=$.dot(i);c<-s||c>r+s||Math.sqrt(Math.max(0,$.lengthSq()-c*c))<s&&c<o+s&&(o=c,a=e)}if(a){t.mine&&tS({t:`shot`,c:a.id,d:t.d}),J.puffs.burst(0,t.m.position,6,3,.12,1),n();continue}let s=e2(t.m.position,i,r);s<r?(t.m.position.addScaledVector(i,s),t.v.set(0,0,0),t.t=Math.max(t.t,.2),J.puffs.burst(2,t.m.position,4,2,.7,.8,0xc8b89a),G.thunk()):(t.m.position.addScaledVector(i,r),t.m.position.y<Z&&J.puffs.add(0,t.m.position.x,t.m.position.y,t.m.position.z,0,0,0,.07,1.2))}for(let t of[...mw]){t.t-=e;let n=t.m.position.y<Z;t.v.multiplyScalar(Math.exp(-e*(n?1.6:.1))),t.v.y-=e*(n?5:18),t.m.position.addScaledVector(t.v,e),Ty(t.m.position.x,t.m.position.y,t.m.position.z)<.3&&(t.v.multiplyScalar(.2),t.m.position.y+=e*4),t.m.rotation.x+=e*5,t.m.rotation.z+=e*3,J.puffs.add(1,t.m.position.x,t.m.position.y+.4,t.m.position.z,0,1,0,.16,.3,0xffd23d),t.t<=0&&(J.scene.remove(t.m),mw.splice(mw.indexOf(t),1),t.mine&&tS({t:`boom`,p:t.m.position.toArray(),d:EC.pick*H(eS(),`dynamit`)*cw()}))}}(e),function(e){let t=Tv(X.ups.hacke||0),n=Q.swim?Q.v.length()/7:Q.ground?B(Math.hypot(Q.v.x,Q.v.z)/6):0,r=Math.sin(Q.bob)*.018*n,i=Math.abs(Math.cos(Q.bob))*.022*n;if(bC=y0(bC,0,9,e),xC=y0(xC,0,9,e),vC=y0(vC,0,9,e),yC=Math.max(0,yC-e*2),_w.scale.setScalar(.72),vw.scale.setScalar(.8),_w.position.set(.36+r-bC*.5,-.33+i+xC*.4+Math.sin(C9*1.3)*.006-yC*.5,-.62+vC*.16),_w.rotation.set(.08-xC,.1-bC*1.2,0),cC===1&&t<2){let e=1-lC;if(lC>0){let t=e<.42?V(0,.75,v0(0,.42,e)):e<.58?V(.75,-1.05,v0(.42,.58,e)):V(-1.05,0,v0(.58,1,e));_w.rotation.x+=t,_w.position.y+=t>0?t*.13:t*-.03,_w.position.z+=t<0?t*.13:0,_w.position.x-=Math.max(0,-t)*.16}}else dC&&cC===1&&(_w.position.x+=(Math.random()-.5)*.014,_w.position.z+=Math.sin(C9*60)*(t===2?.035:.01),t===3&&(yw.rotation.z=Math.sin(C9*70)*.05));bw&&(bw.visible=fC[1]<.25*pC[1],bw.position.z=-.2+B(fC[1]/pC[1]*4)*.3,_w.rotation.x+=vC*.35),TC+=e*(Q.swim?2+n*3:0);let a=Q.swim&&n>.2&&!dC?Math.sin(TC):-1;if(vw.visible=Q.swim||hC,vw.position.set(-.4-a*.12,-.42+a*.13,-.55-a*.1),vw.rotation.set(.3+a*.3,-.4-a*.5,.3),hC){let e=C9*7;_w.position.y+=Math.sin(e)*.1,_w.position.z+=Math.cos(e)*.1,vw.position.y=-.35+Math.sin(e)*.1,vw.position.z=-.6+Math.cos(e)*.1}let o=dC&&cC===1&&t===4&&!!ow;Sw.visible=o,o&&($.set(.26,-.22,-.9).applyMatrix4(q.cam.matrixWorld),Sw.position.copy($),Sw.lookAt(ow.p),Sw.scale.set(1+Math.random()*.6,1+Math.random()*.6,$.distanceTo(ow.p)));let s=B((Z-Q.p.y)/40-X.pulled*0)*+(Q.p.y<Z),c=Q.p.y<Z;if(q.vmKey.intensity=c?V(1.5,1.05,s):2,q.vmAmb.intensity=c?.75:1.2,c){let e=a2.uWater.value;q.vmAmb.color.setRGB(.45+e.r,.5+e.g,.55+e.b)}else q.vmAmb.color.set(0xffffff)}(e);else if(!x9){hT+=e*.035;let t=.62+Math.sin(hT)*.55;J.rig.links.visible=J.rig.hook.visible=!1,r.position.set(Math.sin(t)*26,Z+9.5+Math.sin(C9*.2),Math.cos(t)*26),r.lookAt(0,Z+4,0),innerWidth>800&&r.rotateY(.3),r.updateMatrixWorld()}(function(e){let t=1;for(let n of E9.values()){let r=n.d,i=n.p.x,a=n.p.y,o=n.p.z;n.p.distanceTo(n.tp)>25&&n.p.copy(n.tp),n.p.lerp(n.tp,1-Math.exp(-e*10)),n.yaw+=b0(n.yaw,n.ty)*(1-Math.exp(-e*12)),n.pitch=y0(n.pitch,n.tpi,12,e);let s=Math.hypot(n.p.x-i,n.p.y-a,n.p.z-o)/Math.max(e,.001);n.sp=y0(n.sp,s,6,e);let c=n.f&1,l=n.f&8,u=B(n.sp/6);n.ph+=e*(c?3+u*6:1+n.sp*1.75),r.g.position.copy(n.p),r.g.rotation.y=n.yaw+Math.PI;let d=l?c?V(.35,1.25,u)-n.pitch*u*.9:0:1.5;r.tilt.rotation.x=y0(r.tilt.rotation.x,d,7,e),r.tilt.position.y=-1.72,r.tilt.rotation.z=l?0:Math.sin(C9)*.3,r.head.rotation.x=c?-r.tilt.rotation.x*.75-n.pitch*.5:-n.pitch;let f=Math.sin(n.ph);r.legs[0].rotation.x=f*(c?.5:.75*u),r.legs[1].rotation.x=-f*(c?.5:.75*u),r.arms[0].rotation.x=c?-.5-f*.4:-f*.6*u,n.act=y0(n.act,n.f&20?1:0,12,e),r.arms[1].rotation.x=V(c?-.8:-.55,-1.35+Math.sin(C9*13)*.55,n.act)+n.pitch*-.5,n.f&16&&(r.arms[0].rotation.x=r.arms[1].rotation.x);let p=B(n.tk,0,6);n.tool.userData.k!==p&&(n.tool.geometry=SS[p],n.tool.userData.k=p);let m=n.p.distanceTo(q.cam.position);if(n.tag.position.copy(n.p),n.tag.position.y+=1,n.tag.scale.setScalar(1).multiplyScalar(B(m*.075,.42,7)),n.tag.scale.x*=2.4,n.tag.scale.y*=.5,t<4){let e=n.f&2&&n.p.y<Z+2;a2.uLP.value[t].copy(n.p),$.set(-Math.sin(n.yaw)*Math.cos(n.pitch),Math.sin(n.pitch),-Math.cos(n.yaw)*Math.cos(n.pitch)),a2.uLP.value[t].addScaledVector($,.5),a2.uLD.value[t].copy($),a2.uLC.value[t].set(1,.93,.78).multiplyScalar(e?1.5*(1+(H(eS(),`lampe`)-1)*.35)*V(.35,1,v0(25,70,-n.p.y)):0),a2.uLR.value[t]=e?13*Math.sqrt(H(eS(),`lampe`)):0,t++}n.p.y<Z&&Math.random()<e*5&&J.puffs.add(0,n.p.x,n.p.y+.3,n.p.z,0,1,0,.06+Math.random()*.08,3),l?Y.marker(`p`+n.id,null):Y.marker(`p`+n.id,CS.copy(n.p),q.cam,s6(`heart`),`${_7(n.name)} ${Math.round(m)} m`,f9(n.color))}for(;t<4;t++)a2.uLR.value[t]=0})(e),function(e,t){let n=Math.min(e,t-.2),r=B(-n/45,0,5.3),i=0;for(;i<d2.length-2&&d2[i+1][0]<r;)i++;let a=d2[i],o=d2[i+1],s=B((r-a[0])/(o[0]-a[0]));f2.copy(a[1]).lerp(o[1],s);let c=Math.exp(-(t-n)/11)*.8;a2.uWater.value.copy(f2).multiplyScalar(1+c),a2.uDen.value=V(a[2],o[2],s);let l=V(a[3],o[3],s);a2.uAmb.value.copy(f2).multiplyScalar(l*1.5).addScalar(.012),a2.uAbs.value.set(.03,.01,.006).multiplyScalar(V(1,.55,B(r/3))),a2.uPit.value=V(1,.62,B(-t/200)),a2.uLevel.value=t}(r.position.y,Z);for(let e of S9){let t=J.sacks.get(e.id);t||(t=l4(e3()),t.scale.setScalar(1.5),t.position.fromArray(e.p),J.scene.add(t),J.sacks.set(e.id,t)),Y.marker(`s`+e.id,t.position,r,s6(`sack`),`${Math.round(t.position.distanceTo(r.position))} m`)}for(let[e,t]of J.sacks)S9.some(t=>t.id===e)||(J.scene.remove(t),J.sacks.delete(e),Y.marker(`s`+e,null));J.setPlug({pulled:X.pulled,crust:X.crust,phase:X.phase,prog:X.prog,ng:X.ng},e,C9),J.update(e,C9,r.position,i);let a=H(eS(),`lampe`),o=x9&&mC&&Q.p.y<Z+1.5;a2.uLP.value[0].copy(r.position).addScaledVector(ES,-.1),a2.uLP.value[0].y+=.12,a2.uLD.value[0].copy(ES),a2.uLC.value[0].set(1,.94,.8).multiplyScalar(o?1.7*(1+(a-1)*.4)*V(.22,1,v0(25,70,-r.position.y)):0),a2.uLR.value[0]=o?14*Math.sqrt(a):0;let s=Math.round(r.position.x/3)*3,c=Math.round(r.position.z/3)*3,l=Math.round(Math.max(Z-28,Math.min(Z+6,r.position.y))/3)*3;if(q.sun.target.position.set(s,l,c),q.sun.position.copy(a2.uSun.value).multiplyScalar(90).add(q.sun.target.position),q.r.shadowMap.autoUpdate=r.position.y>Z-60,x9){Y.tick(e,r);let t=Ew(),n=$.set(0,Z+3,4),i=Q.p.y<Z;Y.marker(`rig`,i&&(t.mk===`rig`||Q.o2/H(eS(),`luft`)<.45)?n:null,r,s6(`air`),`${Math.round(n.distanceTo(r.position))} m`);let a=CS.copy(yy[Math.min(4,X.pulled)]);a.y+=4,Y.marker(`plug`,t.mk===`plug`&&a.distanceTo(r.position)>13?a:null,r,s6(`plug`),`${Math.round(a.distanceTo(r.position))} m`),Y.marker(`home`,X.pulled>=5&&!X.done&&!Y.ov?Q.onRig?wS.set(9.6,Z+5.6,-4.6):wS.copy(J.homePos).setY(J.homePos.y+4):null,r,s6(`heart`),Q.onRig?z(`Steg`,`Footbridge`):z(`Zuhause`,`Home`)),X.phase===2?Y.marker(`crane`,Q.onRig?null:wS.set(9.6,Z+6,9.6),r,s6(`winch`),z(`Kran`,`Crane`)):Y.marker(`crane`,null);for(let t of[...rC])t.t-=e,t.t<=0?(Y.marker(t.id,null),rC.splice(rC.indexOf(t),1)):Y.marker(t.id,t.p,r,`<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="${12+t.t*9%9}" fill="none" stroke="${f9(t.col)}" stroke-width="5"/><circle cx="24" cy="24" r="6" fill="${f9(t.col)}"/></svg>`,`${tC(t.by)} ${Math.round(t.p.distanceTo(r.position))} m`,f9(t.col));let o=ry(X.ups,X.pulled)*H(X.ups,`preis`)*(1+Object.keys(X.log).length*bv)*(1+X.ng*7);Y.update({S:X,bag:Q.bag,load:Q.load,cap:H(eS(),`bag`),o2:Q.o2,o2m:H(eS(),`luft`),hp:Q.hp,hpm:H(eS(),`herz`),depth:Q.depth,lim:H(eS(),`anzug`),y:Q.p.y,level:Z,tool:cC,cd:fC.map((e,t)=>e/pC[t]),inc:o,goal:t,buds:[...E9.values()].map(e=>({id:e.id,name:e.name,color:e.color,hp:e.hp,o2:e.o2,y:e.p.y,near:e.p.distanceTo(Q.p)<12,ok:!!(e.f&8)})),boost:cw()>1,fuse:0},C9)}(function(e,t){if(!v6||v6.state!==`running`)return;let n=v6.currentTime;lb=y0(lb,t.danger,t.danger>lb?3:.5,e),S6.frequency.setTargetAtTime(t.ko?260:t.wet?3400:18e3,n,.12),ab.gain.setTargetAtTime(t.wet?0:.13,n,.3),ob.gain.setTargetAtTime(t.wet?.2:0,n,.3),sb.frequency.setTargetAtTime(230-t.depth*120,n,1),cb.gain.setTargetAtTime(t.wet?t.depth*.05+lb*.16:0,n,.6),t.wet&&!t.ko&&(mb-=e)<=0&&(G.breath(),mb=t.low?2.1:4.2),t.wet&&Math.random()<e*.012&&G.whale(),t.wet&&t.depth>.55&&Math.random()<e*.05&&G.creak();let r=t.wet?ub[t.zone]:db,i=60/(t.pull?132:r.bpm)/2;for(pb<n&&(pb=n+.05);pb<n+.25;){let e=pb-n,a=Math.floor(fb/16),o=r.ch[a%4],s=fb%16,c={out:x6,at:e},l=(e,t)=>{W(hb(r.k+e),i*17,{...c,type:`triangle`,a:i*5,v:t,rev:.7,lp:700+r.br*900})};if(s===0&&(o.forEach(e=>l(e,.055)),W(hb(r.k+o[0]-24),i*14,{...c,v:.2,a:.06,type:`triangle`,lp:420})),t.wet?Math.random()<.3*r.br+.05&&W(hb(r.k+S0(o)+12*(1+(Math.random()*2|0))),1.6,{...c,v:.05*r.br+.02,rev:1.1}):((s%2==0||Math.random()<.25)&&W(hb(r.k+o[[0,2,1,3,2,1,3,2][(s/2|0)%8]]+12),.5,{...c,type:`triangle`,v:.085,rev:.35,lp:3200}),s%8==4&&tb(.12,6e3,{...c,v:.035}),s%8==0&&W(110,.2,{...c,to:48,v:.24})),t.pull||lb>.25){let e=t.pull?1:lb;s%4==0&&W(120,.24,{...c,to:42,v:.5*e}),s%4==2&&tb(.05,7e3,{...c,v:.06*e}),s%8==4&&tb(.16,1700,{...c,v:.17*e}),s%2==0&&W(hb(r.k-24+(s%8==6?3:0)),.17,{...c,type:`sawtooth`,v:.15*e,lp:520})}fb++,pb+=i}})(e,{wet:x9&&Q.p.y<Z-.05,zone:i,depth:B(-Q.p.y/225),danger:gC,pull:X.phase===2,low:Q.o2/H(eS(),`luft`)<.28,ko:!Q.ok}),q.render(C9,x9&&Q.ok&&Q.climb<=0)}requestAnimationFrame(gT);var vT=c9.get(`save`),yT=c9.get(`backup`),bT=e=>e&&e.v===1&&e.time>5?e:null;bT(vT)?(X=vT,Z=y9=cv(X.pulled)):X=t9();var xT=Y.title({save:bT(vT),backup:bT(yT),name:m9.name,color:m9.color,join:m7(l9.get(`raum`)||``),onLook:(e,t)=>{m9.name=e,m9.color=t,c9.set(`name`,e),c9.set(`color`,t)},onSolo:e=>{eb(),xT.close(),e&&(c9.del(`save`),c9.del(`code`)),dS(e||!bT(vT)?t9():vT)},onHost:async()=>{eb(),xT.close(),dS(bT(vT)||t9());let e=await pS();if(e){let t=await e9(e);Y.toast(s6(`heart`),t?z(`Einladungslink ist kopiert`,`Invite link copied`):`${z(`Raumcode`,`Room code`)}: ${e}`,`good`)}},onJoin:async e=>{eb();let t=X;X=t9();try{await mS(e),xT.close()}catch(e){throw X=t,e}},onBackup:()=>{eb(),xT.close(),dS(bT(yT)),pS()}});u9&&(window.G={P:Q,world:J,gfx:q,ui:Y,net:p9,U:a2,CREATURES:hv,PLUGS:yy,UPS:ey,UP:ty,chests:_9,sdf:Ty,groundY:t2,get S(){return X},get sim(){return h9},get nodes(){return g9},get level(){return Z},get me(){return v9},others:E9,keys:ew,act:tS,goal:Ew,step:_T,setTool:oT,strike:lw,get tgt(){return ow},eff:H,SUIT:wv,PULL:sy,meters:sv,EYE:e6,GOLD_MULT:10,inviteUrl:E7,say:e=>Y.say(e,!0),jump:(e,t)=>{Object.assign(X.ups,t||{}),X.pulled=e,X.phase=0,X.crust=1,X.time=Math.max(X.time,200),h9.level=Z=y9=cv(e),h9.mobs=[],J.mobs.clear(),X.orders=[],h9.orders();for(let e of g9)h9.fill(e);J.syncNodes(),Q.spawn(Z),Q.hp=H(eS(),`herz`),Q.o2=H(eS(),`luft`),Cw()}}),window.ready=!0;