(()=>{var xc="170";var mu=0,Yc=1,gu=2;var Ql=1,xu=2,Un=3,ti=0,Je=1,cn=2,jn=0,Zi=1,Zc=2,$c=3,Jc=4,vu=5,mi=100,yu=101,_u=102,bu=103,Mu=104,Su=200,wu=201,Au=202,Tu=203,Jo=204,Ko=205,Eu=206,Cu=207,Ru=208,Pu=209,Iu=210,Lu=211,Du=212,Uu=213,Nu=214,jo=0,Qo=1,ta=2,ji=3,ea=4,na=5,ia=6,sa=7,th=0,Fu=1,Ou=2,Qn=0,zu=1,Bu=2,ku=3,Vu=4,Hu=5,Gu=6,Wu=7;var eh=300,Qi=301,ts=302,ra=303,oa=304,eo=306,aa=1e3,vi=1001,ca=1002,vn=1003,Xu=1004;var Ks=1005;var en=1006,xo=1007;var yi=1008,nh=1008,Bn=1009,ih=1010,sh=1011,Ls=1012,vc=1013,_i=1014,Fn=1015,Vs=1016,yc=1017,_c=1018,es=1020,rh=35902,oh=1021,ah=1022,gn=1023,ch=1024,lh=1025,$i=1026,ns=1027,hh=1028,bc=1029,uh=1030,Mc=1031;var Sc=1033,Mr=33776,Sr=33777,wr=33778,Ar=33779,la=35840,ha=35841,ua=35842,fa=35843,da=36196,pa=37492,ma=37496,ga=37808,xa=37809,va=37810,ya=37811,_a=37812,ba=37813,Ma=37814,Sa=37815,wa=37816,Aa=37817,Ta=37818,Ea=37819,Ca=37820,Ra=37821,Tr=36492,Pa=36494,Ia=36495,fh=36283,La=36284,Da=36285,Ua=36286;var Er=2300,Na=2301,vo=2302,Kc=2400,jc=2401,Qc=2402;var qu=3200,Yu=3201;var Zu=0,$u=1,Kn="",an="srgb",ls="srgb-linear",no="linear",he="srgb";var Li=7680;var tl=519,Ju=512,Ku=513,ju=514,dh=515,Qu=516,tf=517,ef=518,nf=519,el=35044;var nl="300 es",On=2e3,Cr=2001,ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yo=Math.PI/180,Fa=180/Math.PI;function hs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function Ge(i,t,e){return Math.max(t,Math.min(e,i))}function sf(i,t){return(i%t+t)%t}function _o(i,t,e){return(1-e)*i+e*t}function bs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $e(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ft=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],p=n[2],f=n[5],g=n[8],v=s[0],m=s[3],d=s[6],_=s[1],y=s[4],x=s[7],T=s[2],w=s[5],R=s[8];return r[0]=o*v+a*_+c*T,r[3]=o*m+a*y+c*w,r[6]=o*d+a*x+c*R,r[1]=l*v+u*_+h*T,r[4]=l*m+u*y+h*w,r[7]=l*d+u*x+h*R,r[2]=p*v+f*_+g*T,r[5]=p*m+f*y+g*w,r[8]=p*d+f*x+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,p=a*c-u*r,f=l*r-o*c,g=e*h+n*p+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=h*v,t[1]=(s*l-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=p*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(bo.makeScale(t,e)),this}rotate(t){return this.premultiply(bo.makeRotation(-t)),this}translate(t,e){return this.premultiply(bo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},bo=new Jt;function ph(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rf(){let i=Rr("canvas");return i.style.display="block",i}var il={};function Ts(i){i in il||(il[i]=!0,console.warn(i))}function of(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function af(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function cf(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ne={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===he&&(i.r=zn(i.r),i.g=zn(i.g),i.b=zn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===he&&(i.r=Ji(i.r),i.g=Ji(i.g),i.b=Ji(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Kn?no:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var sl=[.64,.33,.3,.6,.15,.06],rl=[.2126,.7152,.0722],ol=[.3127,.329],al=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cl=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[ls]:{primaries:sl,whitePoint:ol,transfer:no,toXYZ:al,fromXYZ:cl,luminanceCoefficients:rl,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:sl,whitePoint:ol,transfer:he,toXYZ:al,fromXYZ:cl,luminanceCoefficients:rl,outputColorSpaceConfig:{drawingBufferColorSpace:an}}});var Di,Oa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Di===void 0&&(Di=Rr("canvas")),Di.width=t.width,Di.height=t.height;let n=Di.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Di}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Rr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zn(e[n]/255)*255):e[n]=zn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lf=0,Pr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=hs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Mo(s[o].image)):r.push(Mo(s[o]))}else r=Mo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Mo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hf=0,nn=class i extends ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=vi,s=vi,r=en,o=yi,a=gn,c=Bn,l=i.DEFAULT_ANISOTROPY,u=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=hs(),this.name="",this.source=new Pr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case aa:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case ca:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case aa:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case ca:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=eh;nn.DEFAULT_ANISOTROPY=1;var we=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],p=c[1],f=c[5],g=c[9],v=c[2],m=c[6],d=c[10];if(Math.abs(u-p)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,x=(f+1)/2,T=(d+1)/2,w=(u+p)/4,R=(h+v)/4,D=(g+m)/4;return y>x&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=R/n):x>T?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=D/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=R/r,s=D/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(p-u)*(p-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(h-v)/_,this.z=(p-u)/_,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},za=class extends ei{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new nn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Pr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends za{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ir=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ba=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ni=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],p=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=p,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(h!==v||c!==p||l!==f||u!==g){let m=1-a,d=c*p+l*f+u*g+h*v,_=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let T=Math.sqrt(y),w=Math.atan2(T,d*_);m=Math.sin(m*w)/T,a=Math.sin(a*w)/T}let x=a*_;if(c=c*m+p*x,l=l*m+f*x,u=u*m+g*x,h=h*m+v*x,m===1-a){let T=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=T,l*=T,u*=T,h*=T}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],p=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+u*h+c*f-l*p,t[e+1]=c*g+u*p+l*h-a*f,t[e+2]=l*g+u*f+a*p-c*h,t[e+3]=u*g-a*h-c*p-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),p=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=p*u*h+l*f*g,this._y=l*f*h-p*u*g,this._z=l*u*g+p*f*h,this._w=l*u*h-p*f*g;break;case"YXZ":this._x=p*u*h+l*f*g,this._y=l*f*h-p*u*g,this._z=l*u*g-p*f*h,this._w=l*u*h+p*f*g;break;case"ZXY":this._x=p*u*h-l*f*g,this._y=l*f*h+p*u*g,this._z=l*u*g+p*f*h,this._w=l*u*h-p*f*g;break;case"ZYX":this._x=p*u*h-l*f*g,this._y=l*f*h+p*u*g,this._z=l*u*g-p*f*h,this._w=l*u*h+p*f*g;break;case"YZX":this._x=p*u*h+l*f*g,this._y=l*f*h+p*u*g,this._z=l*u*g-p*f*h,this._w=l*u*h-p*f*g;break;case"XZY":this._x=p*u*h-l*f*g,this._y=l*f*h-p*u*g,this._z=l*u*g+p*f*h,this._w=l*u*h+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],p=n+a+h;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ge(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,p=Math.sin(e*u)/l;return this._w=o*h+this._w*p,this._x=n*h+this._x*p,this._y=s*h+this._y*p,this._z=r*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ll.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ll.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return So.copy(this).projectOnVector(t),this.sub(So)}reflect(t){return this.sub(So.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},So=new q,ll=new ni,bi=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,dn):dn.fromBufferAttribute(r,o),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),js.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),js.copy(n.boundingBox)),js.applyMatrix4(t.matrixWorld),this.union(js)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ms),Qs.subVectors(this.max,Ms),Ui.subVectors(t.a,Ms),Ni.subVectors(t.b,Ms),Fi.subVectors(t.c,Ms),Xn.subVectors(Ni,Ui),qn.subVectors(Fi,Ni),ci.subVectors(Ui,Fi);let e=[0,-Xn.z,Xn.y,0,-qn.z,qn.y,0,-ci.z,ci.y,Xn.z,0,-Xn.x,qn.z,0,-qn.x,ci.z,0,-ci.x,-Xn.y,Xn.x,0,-qn.y,qn.x,0,-ci.y,ci.x,0];return!wo(e,Ui,Ni,Fi,Qs)||(e=[1,0,0,0,1,0,0,0,1],!wo(e,Ui,Ni,Fi,Qs))?!1:(tr.crossVectors(Xn,qn),e=[tr.x,tr.y,tr.z],wo(e,Ui,Ni,Fi,Qs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Rn=[new q,new q,new q,new q,new q,new q,new q,new q],dn=new q,js=new bi,Ui=new q,Ni=new q,Fi=new q,Xn=new q,qn=new q,ci=new q,Ms=new q,Qs=new q,tr=new q,li=new q;function wo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){li.fromArray(i,r);let a=s.x*Math.abs(li.x)+s.y*Math.abs(li.y)+s.z*Math.abs(li.z),c=t.dot(li),l=e.dot(li),u=n.dot(li);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var uf=new bi,Ss=new q,Ao=new q,Ds=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):uf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ss.subVectors(t,this.center);let e=Ss.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ss,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ao.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ss.copy(t.center).add(Ao)),this.expandByPoint(Ss.copy(t.center).sub(Ao))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Pn=new q,To=new q,er=new q,Yn=new q,Eo=new q,nr=new q,Co=new q,Lr=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pn.copy(this.origin).addScaledVector(this.direction,e),Pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){To.copy(t).add(e).multiplyScalar(.5),er.copy(e).sub(t).normalize(),Yn.copy(this.origin).sub(To);let r=t.distanceTo(e)*.5,o=-this.direction.dot(er),a=Yn.dot(this.direction),c=-Yn.dot(er),l=Yn.lengthSq(),u=Math.abs(1-o*o),h,p,f,g;if(u>0)if(h=o*c-a,p=o*a-c,g=r*u,h>=0)if(p>=-g)if(p<=g){let v=1/u;h*=v,p*=v,f=h*(h+o*p+2*a)+p*(o*h+p+2*c)+l}else p=r,h=Math.max(0,-(o*p+a)),f=-h*h+p*(p+2*c)+l;else p=-r,h=Math.max(0,-(o*p+a)),f=-h*h+p*(p+2*c)+l;else p<=-g?(h=Math.max(0,-(-o*r+a)),p=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+p*(p+2*c)+l):p<=g?(h=0,p=Math.min(Math.max(-r,-c),r),f=p*(p+2*c)+l):(h=Math.max(0,-(o*r+a)),p=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+p*(p+2*c)+l);else p=o>0?-r:r,h=Math.max(0,-(o*p+a)),f=-h*h+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(To).addScaledVector(er,p),f}intersectSphere(t,e){Pn.subVectors(t.center,this.origin);let n=Pn.dot(this.direction),s=Pn.dot(Pn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),u>=0?(r=(t.min.y-p.y)*u,o=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,o=(t.min.y-p.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-p.z)*h,c=(t.max.z-p.z)*h):(a=(t.max.z-p.z)*h,c=(t.min.z-p.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Pn)!==null}intersectTriangle(t,e,n,s,r){Eo.subVectors(e,t),nr.subVectors(n,t),Co.crossVectors(Eo,nr);let o=this.direction.dot(Co),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yn.subVectors(this.origin,t);let c=a*this.direction.dot(nr.crossVectors(Yn,nr));if(c<0)return null;let l=a*this.direction.dot(Eo.cross(Yn));if(l<0||c+l>o)return null;let u=-a*Yn.dot(Co);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class i{constructor(t,e,n,s,r,o,a,c,l,u,h,p,f,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,h,p,f,g,v,m)}set(t,e,n,s,r,o,a,c,l,u,h,p,f,g,v,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=p,d[3]=f,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Oi.setFromMatrixColumn(t,0).length(),r=1/Oi.setFromMatrixColumn(t,1).length(),o=1/Oi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let p=o*u,f=o*h,g=a*u,v=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=f+g*l,e[5]=p-v*l,e[9]=-a*c,e[2]=v-p*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let p=c*u,f=c*h,g=l*u,v=l*h;e[0]=p+v*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-g,e[6]=v+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*u,f=c*h,g=l*u,v=l*h;e[0]=p-v*a,e[4]=-o*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*u,e[9]=v-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*u,f=o*h,g=a*u,v=a*h;e[0]=c*u,e[4]=g*l-f,e[8]=p*l+v,e[1]=c*h,e[5]=v*l+p,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*u,e[4]=v-p*h,e[8]=g*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=f*h+g,e[10]=p-v*h}else if(t.order==="XZY"){let p=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=p*h+v,e[5]=o*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*u,e[10]=v*h+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ff,t,df)}lookAt(t,e,n){let s=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),Zn.crossVectors(n,Qe),Zn.lengthSq()===0&&(Math.abs(n.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),Zn.crossVectors(n,Qe)),Zn.normalize(),ir.crossVectors(Qe,Zn),s[0]=Zn.x,s[4]=ir.x,s[8]=Qe.x,s[1]=Zn.y,s[5]=ir.y,s[9]=Qe.y,s[2]=Zn.z,s[6]=ir.z,s[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],p=n[9],f=n[13],g=n[2],v=n[6],m=n[10],d=n[14],_=n[3],y=n[7],x=n[11],T=n[15],w=s[0],R=s[4],D=s[8],b=s[12],M=s[1],E=s[5],z=s[9],O=s[13],W=s[2],K=s[6],I=s[10],V=s[14],N=s[3],Y=s[7],tt=s[11],ot=s[15];return r[0]=o*w+a*M+c*W+l*N,r[4]=o*R+a*E+c*K+l*Y,r[8]=o*D+a*z+c*I+l*tt,r[12]=o*b+a*O+c*V+l*ot,r[1]=u*w+h*M+p*W+f*N,r[5]=u*R+h*E+p*K+f*Y,r[9]=u*D+h*z+p*I+f*tt,r[13]=u*b+h*O+p*V+f*ot,r[2]=g*w+v*M+m*W+d*N,r[6]=g*R+v*E+m*K+d*Y,r[10]=g*D+v*z+m*I+d*tt,r[14]=g*b+v*O+m*V+d*ot,r[3]=_*w+y*M+x*W+T*N,r[7]=_*R+y*E+x*K+T*Y,r[11]=_*D+y*z+x*I+T*tt,r[15]=_*b+y*O+x*V+T*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],p=t[10],f=t[14],g=t[3],v=t[7],m=t[11],d=t[15];return g*(+r*c*h-s*l*h-r*a*p+n*l*p+s*a*f-n*c*f)+v*(+e*c*f-e*l*p+r*o*p-s*o*f+s*l*u-r*c*u)+m*(+e*l*h-e*a*f-r*o*h+n*o*f+r*a*u-n*l*u)+d*(-s*a*u-e*c*h+e*a*p+s*o*h-n*o*p+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],p=t[10],f=t[11],g=t[12],v=t[13],m=t[14],d=t[15],_=h*m*l-v*p*l+v*c*f-a*m*f-h*c*d+a*p*d,y=g*p*l-u*m*l-g*c*f+o*m*f+u*c*d-o*p*d,x=u*v*l-g*h*l+g*a*f-o*v*f-u*a*d+o*h*d,T=g*h*c-u*v*c-g*a*p+o*v*p+u*a*m-o*h*m,w=e*_+n*y+s*x+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return t[0]=_*R,t[1]=(v*p*r-h*m*r-v*s*f+n*m*f+h*s*d-n*p*d)*R,t[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*d+n*c*d)*R,t[3]=(h*c*r-a*p*r-h*s*l+n*p*l+a*s*f-n*c*f)*R,t[4]=y*R,t[5]=(u*m*r-g*p*r+g*s*f-e*m*f-u*s*d+e*p*d)*R,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*d-e*c*d)*R,t[7]=(o*p*r-u*c*r+u*s*l-e*p*l-o*s*f+e*c*f)*R,t[8]=x*R,t[9]=(g*h*r-u*v*r-g*n*f+e*v*f+u*n*d-e*h*d)*R,t[10]=(o*v*r-g*a*r+g*n*l-e*v*l-o*n*d+e*a*d)*R,t[11]=(u*a*r-o*h*r-u*n*l+e*h*l+o*n*f-e*a*f)*R,t[12]=T*R,t[13]=(u*v*s-g*h*s+g*n*p-e*v*p-u*n*m+e*h*m)*R,t[14]=(g*a*s-o*v*s-g*n*c+e*v*c+o*n*m-e*a*m)*R,t[15]=(o*h*s-u*a*s+u*n*c-e*h*c-o*n*p+e*a*p)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,p=r*l,f=r*u,g=r*h,v=o*u,m=o*h,d=a*h,_=c*l,y=c*u,x=c*h,T=n.x,w=n.y,R=n.z;return s[0]=(1-(v+d))*T,s[1]=(f+x)*T,s[2]=(g-y)*T,s[3]=0,s[4]=(f-x)*w,s[5]=(1-(p+d))*w,s[6]=(m+_)*w,s[7]=0,s[8]=(g+y)*R,s[9]=(m-_)*R,s[10]=(1-(p+v))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Oi.set(s[0],s[1],s[2]).length(),o=Oi.set(s[4],s[5],s[6]).length(),a=Oi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],pn.copy(this);let l=1/r,u=1/o,h=1/a;return pn.elements[0]*=l,pn.elements[1]*=l,pn.elements[2]*=l,pn.elements[4]*=u,pn.elements[5]*=u,pn.elements[6]*=u,pn.elements[8]*=h,pn.elements[9]*=h,pn.elements[10]*=h,e.setFromRotationMatrix(pn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=On){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),p=(n+s)/(n-s),f,g;if(a===On)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Cr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=On){let c=this.elements,l=1/(e-t),u=1/(n-s),h=1/(o-r),p=(e+t)*l,f=(n+s)*u,g,v;if(a===On)g=(o+r)*h,v=-2*h;else if(a===Cr)g=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Oi=new q,pn=new ge,ff=new q(0,0,0),df=new q(1,1,1),Zn=new q,ir=new q,Qe=new q,hl=new ge,ul=new ni,yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ul.setFromEuler(this),this.setFromQuaternion(ul,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var Us=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pf=0,fl=new q,zi=new ni,In=new ge,sr=new q,ws=new q,mf=new q,gf=new ni,dl=new q(1,0,0),pl=new q(0,1,0),ml=new q(0,0,1),gl={type:"added"},xf={type:"removed"},Bi={type:"childadded",child:null},Ro={type:"childremoved",child:null},_n=class i extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new q,e=new yn,n=new ni,s=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new Jt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Us,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.multiply(zi),this}rotateOnWorldAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.premultiply(zi),this}rotateX(t){return this.rotateOnAxis(dl,t)}rotateY(t){return this.rotateOnAxis(pl,t)}rotateZ(t){return this.rotateOnAxis(ml,t)}translateOnAxis(t,e){return fl.copy(t).applyQuaternion(this.quaternion),this.position.add(fl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dl,t)}translateY(t){return this.translateOnAxis(pl,t)}translateZ(t){return this.translateOnAxis(ml,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?sr.copy(t):sr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(ws,sr,this.up):In.lookAt(sr,ws,this.up),this.quaternion.setFromRotationMatrix(In),s&&(In.extractRotation(s.matrixWorld),zi.setFromRotationMatrix(In),this.quaternion.premultiply(zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gl),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xf),Ro.child=t,this.dispatchEvent(Ro),Ro.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),In.multiply(t.parent.matrixWorld)),t.applyMatrix4(In),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gl),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,t,mf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,gf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),p=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};_n.DEFAULT_UP=new q(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mn=new q,Ln=new q,Po=new q,Dn=new q,ki=new q,Vi=new q,xl=new q,Io=new q,Lo=new q,Do=new q,Uo=new we,No=new we,Fo=new we,gi=class i{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),mn.subVectors(t,e),s.cross(mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){mn.subVectors(s,e),Ln.subVectors(n,e),Po.subVectors(t,e);let o=mn.dot(mn),a=mn.dot(Ln),c=mn.dot(Po),l=Ln.dot(Ln),u=Ln.dot(Po),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let p=1/h,f=(l*c-a*u)*p,g=(o*u-a*c)*p;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Dn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Dn.x),c.addScaledVector(o,Dn.y),c.addScaledVector(a,Dn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Uo.setScalar(0),No.setScalar(0),Fo.setScalar(0),Uo.fromBufferAttribute(t,e),No.fromBufferAttribute(t,n),Fo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Uo,r.x),o.addScaledVector(No,r.y),o.addScaledVector(Fo,r.z),o}static isFrontFacing(t,e,n,s){return mn.subVectors(n,e),Ln.subVectors(t,e),mn.cross(Ln).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),mn.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ki.subVectors(s,n),Vi.subVectors(r,n),Io.subVectors(t,n);let c=ki.dot(Io),l=Vi.dot(Io);if(c<=0&&l<=0)return e.copy(n);Lo.subVectors(t,s);let u=ki.dot(Lo),h=Vi.dot(Lo);if(u>=0&&h<=u)return e.copy(s);let p=c*h-u*l;if(p<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(ki,o);Do.subVectors(t,r);let f=ki.dot(Do),g=Vi.dot(Do);if(g>=0&&f<=g)return e.copy(r);let v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Vi,a);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return xl.subVectors(r,s),a=(h-u)/(h-u+(f-g)),e.copy(s).addScaledVector(xl,a);let d=1/(m+v+p);return o=v*d,a=p*d,e.copy(n).addScaledVector(ki,o).addScaledVector(Vi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},rr={h:0,s:0,l:0};function Oo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ce=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=sf(t,1),e=Ge(e,0,1),n=Ge(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Oo(o,r,t+1/3),this.g=Oo(o,r,t),this.b=Oo(o,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=an){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let n=mh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zn(t.r),this.g=zn(t.g),this.b=zn(t.b),this}copyLinearToSRGB(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return ne.fromWorkingColorSpace(He.copy(this),t),Math.round(Ge(He.r*255,0,255))*65536+Math.round(Ge(He.g*255,0,255))*256+Math.round(Ge(He.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(He.copy(this),e);let n=He.r,s=He.g,r=He.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=an){ne.fromWorkingColorSpace(He.copy(this),t);let e=He.r,n=He.g,s=He.b;return t!==an?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($n),this.setHSL($n.h+t,$n.s+e,$n.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($n),t.getHSL(rr);let n=_o($n.h,rr.h,e),s=_o($n.s,rr.s,e),r=_o($n.l,rr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},He=new ce;ce.NAMES=mh;var vf=0,is=class extends ei{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=hs(),this.name="",this.blending=Zi,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jo,this.blendDst=Ko,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Li,this.stencilZFail=Li,this.stencilZPass=Li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zi&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Jo&&(n.blendSrc=this.blendSrc),this.blendDst!==Ko&&(n.blendDst=this.blendDst),this.blendEquation!==mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Li&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Li&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Li&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Dr=class extends is{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Te=new q,or=new Ft,Ae=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=el,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)or.fromBufferAttribute(this,e),or.applyMatrix3(t),this.setXY(e,or.x,or.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=bs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bs(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bs(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bs(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array),r=$e(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==el&&(t.usage=this.usage),t}};var Ur=class extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Nr=class extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Me=class extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}},yf=0,on=new ge,zo=new _n,Hi=new q,tn=new bi,As=new bi,Pe=new q,Ne=class i extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ph(t)?Nr:Ur)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return zo.lookAt(t),zo.updateMatrix(),this.applyMatrix4(zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Me(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ds);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];As.setFromBufferAttribute(a),this.morphTargetsRelative?(Pe.addVectors(tn.min,As.min),tn.expandByPoint(Pe),Pe.addVectors(tn.max,As.max),tn.expandByPoint(Pe)):(tn.expandByPoint(As.min),tn.expandByPoint(As.max))}tn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Pe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Pe.fromBufferAttribute(a,l),c&&(Hi.fromBufferAttribute(t,l),Pe.add(Hi)),s=Math.max(s,n.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new q,c[D]=new q;let l=new q,u=new q,h=new q,p=new Ft,f=new Ft,g=new Ft,v=new q,m=new q;function d(D,b,M){l.fromBufferAttribute(n,D),u.fromBufferAttribute(n,b),h.fromBufferAttribute(n,M),p.fromBufferAttribute(r,D),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),u.sub(l),h.sub(l),f.sub(p),g.sub(p);let E=1/(f.x*g.y-g.x*f.y);isFinite(E)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(E),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(E),a[D].add(v),a[b].add(v),a[M].add(v),c[D].add(m),c[b].add(m),c[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let D=0,b=_.length;D<b;++D){let M=_[D],E=M.start,z=M.count;for(let O=E,W=E+z;O<W;O+=3)d(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let y=new q,x=new q,T=new q,w=new q;function R(D){T.fromBufferAttribute(s,D),w.copy(T);let b=a[D];y.copy(b),y.sub(T.multiplyScalar(T.dot(b))).normalize(),x.crossVectors(w,b);let E=x.dot(c[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,E)}for(let D=0,b=_.length;D<b;++D){let M=_[D],E=M.start,z=M.count;for(let O=E,W=E+z;O<W;O+=3)R(t.getX(O+0)),R(t.getX(O+1)),R(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new q,r=new q,o=new q,a=new q,c=new q,l=new q,u=new q,h=new q;if(t)for(let p=0,f=t.count;p<f;p+=3){let g=t.getX(p+0),v=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,h=a.normalized,p=new l.constructor(c.length*u),f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*u;for(let d=0;d<u;d++)p[g++]=l[f++]}return new Ae(p,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let p=l[u],f=t(p,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,p=l.length;h<p;h++){let f=l[h];u.push(f.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let p=0,f=h.length;p<f;p++)u.push(h[p].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vl=new ge,hi=new Lr,ar=new Ds,yl=new q,cr=new q,lr=new q,hr=new q,Bo=new q,ur=new q,_l=new q,fr=new q,Ie=class extends _n{constructor(t=new Ne,e=new Dr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ur.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Bo.fromBufferAttribute(h,t),o?ur.addScaledVector(Bo,u):ur.addScaledVector(Bo.sub(e),u))}e.add(ur)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ar.copy(n.boundingSphere),ar.applyMatrix4(r),hi.copy(t.ray).recast(t.near),!(ar.containsPoint(hi.origin)===!1&&(hi.intersectSphere(ar,yl)===null||hi.origin.distanceToSquared(yl)>(t.far-t.near)**2))&&(vl.copy(r).invert(),hi.copy(t.ray).applyMatrix4(vl),!(n.boundingBox!==null&&hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,hi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let m=p[g],d=o[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,T=y;x<T;x+=3){let w=a.getX(x),R=a.getX(x+1),D=a.getX(x+2);s=dr(this,d,t,n,l,u,h,w,R,D),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,d=v;m<d;m+=3){let _=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);s=dr(this,o,t,n,l,u,h,_,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let m=p[g],d=o[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,T=y;x<T;x+=3){let w=x,R=x+1,D=x+2;s=dr(this,d,t,n,l,u,h,w,R,D),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,d=v;m<d;m+=3){let _=m,y=m+1,x=m+2;s=dr(this,o,t,n,l,u,h,_,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function _f(i,t,e,n,s,r,o,a){let c;if(t.side===Je?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ti,a),c===null)return null;fr.copy(a),fr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(fr);return l<e.near||l>e.far?null:{distance:l,point:fr.clone(),object:i}}function dr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,cr),i.getVertexPosition(c,lr),i.getVertexPosition(l,hr);let u=_f(i,t,e,n,cr,lr,hr,_l);if(u){let h=new q;gi.getBarycoord(_l,cr,lr,hr,h),s&&(u.uv=gi.getInterpolatedAttribute(s,a,c,l,h,new Ft)),r&&(u.uv1=gi.getInterpolatedAttribute(r,a,c,l,h,new Ft)),o&&(u.normal=gi.getInterpolatedAttribute(o,a,c,l,h,new q),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new q,materialIndex:0};gi.getNormal(cr,lr,hr,p.normal),u.face=p,u.barycoord=h}return u}var Ns=class i extends Ne{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],p=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(u,3)),this.setAttribute("uv",new Me(h,2));function g(v,m,d,_,y,x,T,w,R,D,b){let M=x/R,E=T/D,z=x/2,O=T/2,W=w/2,K=R+1,I=D+1,V=0,N=0,Y=new q;for(let tt=0;tt<I;tt++){let ot=tt*E-O;for(let bt=0;bt<K;bt++){let gt=bt*M-z;Y[v]=gt*_,Y[m]=ot*y,Y[d]=W,l.push(Y.x,Y.y,Y.z),Y[v]=0,Y[m]=0,Y[d]=w>0?1:-1,u.push(Y.x,Y.y,Y.z),h.push(bt/R),h.push(1-tt/D),V+=1}}for(let tt=0;tt<D;tt++)for(let ot=0;ot<R;ot++){let bt=p+ot+K*tt,gt=p+ot+K*(tt+1),k=p+(ot+1)+K*(tt+1),j=p+(ot+1)+K*tt;c.push(bt,gt,j),c.push(gt,k,j),N+=6}a.addGroup(f,N,b),f+=N,p+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ss(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Xe(i){let t={};for(let e=0;e<i.length;e++){let n=ss(i[e]);for(let s in n)t[s]=n[s]}return t}function bf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function gh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var Mf={clone:ss,merge:Xe},Sf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fe=class extends is{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sf,this.fragmentShader=wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ss(t.uniforms),this.uniformsGroups=bf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Fr=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=On}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Jn=new q,bl=new Ft,Ml=new Ft,Ue=class extends Fr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fa*2*Math.atan(Math.tan(yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z)}getViewSize(t,e){return this.getViewBounds(t,bl,Ml),e.subVectors(Ml,bl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Gi=-90,Wi=1,ka=class extends _n{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ue(Gi,Wi,t,e);s.layers=this.layers,this.add(s);let r=new Ue(Gi,Wi,t,e);r.layers=this.layers,this.add(r);let o=new Ue(Gi,Wi,t,e);o.layers=this.layers,this.add(o);let a=new Ue(Gi,Wi,t,e);a.layers=this.layers,this.add(a);let c=new Ue(Gi,Wi,t,e);c.layers=this.layers,this.add(c);let l=new Ue(Gi,Wi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,p,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Or=class extends nn{constructor(t,e,n,s,r,o,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:Qi,super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Va=class extends kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Or(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:en}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ns(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:jn});r.uniforms.tEquirect.value=e;let o=new Ie(s,r),a=e.minFilter;return e.minFilter===yi&&(e.minFilter=en),new ka(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ko=new q,Af=new q,Tf=new Jt,Nn=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ko.subVectors(n,e).cross(Af.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ko),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Tf.getNormalMatrix(t),s=this.coplanarPoint(ko).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ui=new Ds,pr=new q,zr=class{constructor(t=new Nn,e=new Nn,n=new Nn,s=new Nn,r=new Nn,o=new Nn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],h=s[6],p=s[7],f=s[8],g=s[9],v=s[10],m=s[11],d=s[12],_=s[13],y=s[14],x=s[15];if(n[0].setComponents(c-r,p-l,m-f,x-d).normalize(),n[1].setComponents(c+r,p+l,m+f,x+d).normalize(),n[2].setComponents(c+o,p+u,m+g,x+_).normalize(),n[3].setComponents(c-o,p-u,m-g,x-_).normalize(),n[4].setComponents(c-a,p-h,m-v,x-y).normalize(),e===On)n[5].setComponents(c+a,p+h,m+v,x+y).normalize();else if(e===Cr)n[5].setComponents(a,h,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(t){return ui.center.set(0,0,0),ui.radius=.7071067811865476,ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(pr.x=s.normal.x>0?t.max.x:t.min.x,pr.y=s.normal.y>0?t.max.y:t.min.y,pr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function xh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ef(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,h=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<h.length;f++){let g=h[p],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,h[p]=v)}h.length=p+1;for(let f=0,g=h.length;f<g;f++){let v=h[f];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var rs=class i extends Ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,p=e/c,f=[],g=[],v=[],m=[];for(let d=0;d<u;d++){let _=d*p-o;for(let y=0;y<l;y++){let x=y*h-r;g.push(x,-_,0),v.push(0,0,1),m.push(y/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let _=0;_<a;_++){let y=_+l*d,x=_+l*(d+1),T=_+1+l*(d+1),w=_+1+l*d;f.push(y,x,w),f.push(x,T,w)}this.setIndex(f),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(v,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Cf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rf=`#ifdef USE_ALPHAHASH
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
#endif`,Pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,If=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Df=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Uf=`#ifdef USE_AOMAP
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
#endif`,Nf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ff=`#ifdef USE_BATCHING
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
#endif`,Of=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vf=`#ifdef USE_IRIDESCENCE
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
#endif`,Hf=`#ifdef USE_BUMPMAP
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
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$f=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Kf=`#define PI 3.141592653589793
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
} // validated`,jf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qf=`vec3 transformedNormal = objectNormal;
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
#endif`,td=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ed=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,id=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sd="gl_FragColor = linearToOutputTexel( gl_FragColor );",rd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,od=`#ifdef USE_ENVMAP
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
#endif`,ad=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cd=`#ifdef USE_ENVMAP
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
#endif`,ld=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hd=`#ifdef USE_ENVMAP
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
#endif`,ud=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,md=`#ifdef USE_GRADIENTMAP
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
}`,gd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yd=`uniform bool receiveShadow;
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
#endif`,_d=`#ifdef USE_ENVMAP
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
#endif`,bd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Md=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ad=`PhysicalMaterial material;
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
#endif`,Td=`struct PhysicalMaterial {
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
}`,Ed=`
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
#endif`,Cd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Id=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ld=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ud=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Od=`#if defined( USE_POINTS_UV )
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
#endif`,zd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gd=`#ifdef USE_MORPHTARGETS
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
#endif`,Wd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$d=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jd=`#ifdef USE_NORMALMAP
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
#endif`,Kd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ep=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,np=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ip=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,op=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ap=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,up=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fp=`float getShadowMask() {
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
}`,dp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pp=`#ifdef USE_SKINNING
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
#endif`,mp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gp=`#ifdef USE_SKINNING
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
#endif`,xp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_p=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bp=`#ifdef USE_TRANSMISSION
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
#endif`,Mp=`#ifdef USE_TRANSMISSION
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
#endif`,Sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ep=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cp=`uniform sampler2D t2D;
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
}`,Rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dp=`#include <common>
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
}`,Up=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Np=`#define DISTANCE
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
}`,Fp=`#define DISTANCE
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bp=`uniform float scale;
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
}`,kp=`uniform vec3 diffuse;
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
}`,Vp=`#include <common>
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
}`,Hp=`uniform vec3 diffuse;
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
}`,Gp=`#define LAMBERT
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
}`,Wp=`#define LAMBERT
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
}`,Xp=`#define MATCAP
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
}`,qp=`#define MATCAP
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
}`,Yp=`#define NORMAL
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
}`,Zp=`#define NORMAL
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
}`,$p=`#define PHONG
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
}`,Jp=`#define PHONG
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
}`,Kp=`#define STANDARD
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
}`,jp=`#define STANDARD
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
}`,Qp=`#define TOON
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
}`,tm=`#define TOON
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
}`,em=`uniform float size;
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
}`,nm=`uniform vec3 diffuse;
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
}`,im=`#include <common>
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
}`,sm=`uniform vec3 color;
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
}`,rm=`uniform float rotation;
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
}`,om=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Cf,alphahash_pars_fragment:Rf,alphamap_fragment:Pf,alphamap_pars_fragment:If,alphatest_fragment:Lf,alphatest_pars_fragment:Df,aomap_fragment:Uf,aomap_pars_fragment:Nf,batching_pars_vertex:Ff,batching_vertex:Of,begin_vertex:zf,beginnormal_vertex:Bf,bsdfs:kf,iridescence_fragment:Vf,bumpmap_pars_fragment:Hf,clipping_planes_fragment:Gf,clipping_planes_pars_fragment:Wf,clipping_planes_pars_vertex:Xf,clipping_planes_vertex:qf,color_fragment:Yf,color_pars_fragment:Zf,color_pars_vertex:$f,color_vertex:Jf,common:Kf,cube_uv_reflection_fragment:jf,defaultnormal_vertex:Qf,displacementmap_pars_vertex:td,displacementmap_vertex:ed,emissivemap_fragment:nd,emissivemap_pars_fragment:id,colorspace_fragment:sd,colorspace_pars_fragment:rd,envmap_fragment:od,envmap_common_pars_fragment:ad,envmap_pars_fragment:cd,envmap_pars_vertex:ld,envmap_physical_pars_fragment:_d,envmap_vertex:hd,fog_vertex:ud,fog_pars_vertex:fd,fog_fragment:dd,fog_pars_fragment:pd,gradientmap_pars_fragment:md,lightmap_pars_fragment:gd,lights_lambert_fragment:xd,lights_lambert_pars_fragment:vd,lights_pars_begin:yd,lights_toon_fragment:bd,lights_toon_pars_fragment:Md,lights_phong_fragment:Sd,lights_phong_pars_fragment:wd,lights_physical_fragment:Ad,lights_physical_pars_fragment:Td,lights_fragment_begin:Ed,lights_fragment_maps:Cd,lights_fragment_end:Rd,logdepthbuf_fragment:Pd,logdepthbuf_pars_fragment:Id,logdepthbuf_pars_vertex:Ld,logdepthbuf_vertex:Dd,map_fragment:Ud,map_pars_fragment:Nd,map_particle_fragment:Fd,map_particle_pars_fragment:Od,metalnessmap_fragment:zd,metalnessmap_pars_fragment:Bd,morphinstance_vertex:kd,morphcolor_vertex:Vd,morphnormal_vertex:Hd,morphtarget_pars_vertex:Gd,morphtarget_vertex:Wd,normal_fragment_begin:Xd,normal_fragment_maps:qd,normal_pars_fragment:Yd,normal_pars_vertex:Zd,normal_vertex:$d,normalmap_pars_fragment:Jd,clearcoat_normal_fragment_begin:Kd,clearcoat_normal_fragment_maps:jd,clearcoat_pars_fragment:Qd,iridescence_pars_fragment:tp,opaque_fragment:ep,packing:np,premultiplied_alpha_fragment:ip,project_vertex:sp,dithering_fragment:rp,dithering_pars_fragment:op,roughnessmap_fragment:ap,roughnessmap_pars_fragment:cp,shadowmap_pars_fragment:lp,shadowmap_pars_vertex:hp,shadowmap_vertex:up,shadowmask_pars_fragment:fp,skinbase_vertex:dp,skinning_pars_vertex:pp,skinning_vertex:mp,skinnormal_vertex:gp,specularmap_fragment:xp,specularmap_pars_fragment:vp,tonemapping_fragment:yp,tonemapping_pars_fragment:_p,transmission_fragment:bp,transmission_pars_fragment:Mp,uv_pars_fragment:Sp,uv_pars_vertex:wp,uv_vertex:Ap,worldpos_vertex:Tp,background_vert:Ep,background_frag:Cp,backgroundCube_vert:Rp,backgroundCube_frag:Pp,cube_vert:Ip,cube_frag:Lp,depth_vert:Dp,depth_frag:Up,distanceRGBA_vert:Np,distanceRGBA_frag:Fp,equirect_vert:Op,equirect_frag:zp,linedashed_vert:Bp,linedashed_frag:kp,meshbasic_vert:Vp,meshbasic_frag:Hp,meshlambert_vert:Gp,meshlambert_frag:Wp,meshmatcap_vert:Xp,meshmatcap_frag:qp,meshnormal_vert:Yp,meshnormal_frag:Zp,meshphong_vert:$p,meshphong_frag:Jp,meshphysical_vert:Kp,meshphysical_frag:jp,meshtoon_vert:Qp,meshtoon_frag:tm,points_vert:em,points_frag:nm,shadow_vert:im,shadow_frag:sm,sprite_vert:rm,sprite_frag:om},Ut={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},wn={basic:{uniforms:Xe([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Xe([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ce(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Xe([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Xe([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Xe([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new ce(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Xe([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Xe([Ut.points,Ut.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Xe([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Xe([Ut.common,Ut.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Xe([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Xe([Ut.sprite,Ut.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Xe([Ut.common,Ut.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Xe([Ut.lights,Ut.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};wn.physical={uniforms:Xe([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var mr={r:0,b:0,g:0},fi=new yn,am=new ge;function cm(i,t,e,n,s,r,o){let a=new ce(0),c=r===!0?0:1,l,u,h=null,p=0,f=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function v(_){let y=!1,x=g(_);x===null?d(a,c):x&&x.isColor&&(d(x,1),y=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,y){let x=g(y);x&&(x.isCubeTexture||x.mapping===eo)?(u===void 0&&(u=new Ie(new Ns(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:ss(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),fi.copy(y.backgroundRotation),fi.x*=-1,fi.y*=-1,fi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(am.makeRotationFromEuler(fi)),u.material.toneMapped=ne.getTransfer(x.colorSpace)!==he,(h!==x||p!==x.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=x,p=x.version,f=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ie(new rs(2,2),new Fe({name:"BackgroundMaterial",uniforms:ss(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ne.getTransfer(x.colorSpace)!==he,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||p!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,p=x.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function d(_,y){_.getRGB(mr,gh(i)),n.buffers.color.setClear(mr.r,mr.g,mr.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,d(a,c)},render:v,addToRenderList:m}}function lm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(M,E,z,O,W){let K=!1,I=h(O,z,E);r!==I&&(r=I,l(r.object)),K=f(M,O,z,W),K&&g(M,O,z,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,x(M,E,z,O),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,E,z){let O=z.wireframe===!0,W=n[M.id];W===void 0&&(W={},n[M.id]=W);let K=W[E.id];K===void 0&&(K={},W[E.id]=K);let I=K[O];return I===void 0&&(I=p(c()),K[O]=I),I}function p(M){let E=[],z=[],O=[];for(let W=0;W<e;W++)E[W]=0,z[W]=0,O[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:z,attributeDivisors:O,object:M,attributes:{},index:null}}function f(M,E,z,O){let W=r.attributes,K=E.attributes,I=0,V=z.getAttributes();for(let N in V)if(V[N].location>=0){let tt=W[N],ot=K[N];if(ot===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor)),tt===void 0||tt.attribute!==ot||ot&&tt.data!==ot.data)return!0;I++}return r.attributesNum!==I||r.index!==O}function g(M,E,z,O){let W={},K=E.attributes,I=0,V=z.getAttributes();for(let N in V)if(V[N].location>=0){let tt=K[N];tt===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(tt=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(tt=M.instanceColor));let ot={};ot.attribute=tt,tt&&tt.data&&(ot.data=tt.data),W[N]=ot,I++}r.attributes=W,r.attributesNum=I,r.index=O}function v(){let M=r.newAttributes;for(let E=0,z=M.length;E<z;E++)M[E]=0}function m(M){d(M,0)}function d(M,E){let z=r.newAttributes,O=r.enabledAttributes,W=r.attributeDivisors;z[M]=1,O[M]===0&&(i.enableVertexAttribArray(M),O[M]=1),W[M]!==E&&(i.vertexAttribDivisor(M,E),W[M]=E)}function _(){let M=r.newAttributes,E=r.enabledAttributes;for(let z=0,O=E.length;z<O;z++)E[z]!==M[z]&&(i.disableVertexAttribArray(z),E[z]=0)}function y(M,E,z,O,W,K,I){I===!0?i.vertexAttribIPointer(M,E,z,W,K):i.vertexAttribPointer(M,E,z,O,W,K)}function x(M,E,z,O){v();let W=O.attributes,K=z.getAttributes(),I=E.defaultAttributeValues;for(let V in K){let N=K[V];if(N.location>=0){let Y=W[V];if(Y===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(Y=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(Y=M.instanceColor)),Y!==void 0){let tt=Y.normalized,ot=Y.itemSize,bt=t.get(Y);if(bt===void 0)continue;let gt=bt.buffer,k=bt.type,j=bt.bytesPerElement,ft=k===i.INT||k===i.UNSIGNED_INT||Y.gpuType===vc;if(Y.isInterleavedBufferAttribute){let ut=Y.data,wt=ut.stride,pt=Y.offset;if(ut.isInstancedInterleavedBuffer){for(let St=0;St<N.locationSize;St++)d(N.location+St,ut.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let St=0;St<N.locationSize;St++)m(N.location+St);i.bindBuffer(i.ARRAY_BUFFER,gt);for(let St=0;St<N.locationSize;St++)y(N.location+St,ot/N.locationSize,k,tt,wt*j,(pt+ot/N.locationSize*St)*j,ft)}else{if(Y.isInstancedBufferAttribute){for(let ut=0;ut<N.locationSize;ut++)d(N.location+ut,Y.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ut=0;ut<N.locationSize;ut++)m(N.location+ut);i.bindBuffer(i.ARRAY_BUFFER,gt);for(let ut=0;ut<N.locationSize;ut++)y(N.location+ut,ot/N.locationSize,k,tt,ot*j,ot/N.locationSize*ut*j,ft)}}else if(I!==void 0){let tt=I[V];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(N.location,tt);break;case 3:i.vertexAttrib3fv(N.location,tt);break;case 4:i.vertexAttrib4fv(N.location,tt);break;default:i.vertexAttrib1fv(N.location,tt)}}}}_()}function T(){D();for(let M in n){let E=n[M];for(let z in E){let O=E[z];for(let W in O)u(O[W].object),delete O[W];delete E[z]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;let E=n[M.id];for(let z in E){let O=E[z];for(let W in O)u(O[W].object),delete O[W];delete E[z]}delete n[M.id]}function R(M){for(let E in n){let z=n[E];if(z[M.id]===void 0)continue;let O=z[M.id];for(let W in O)u(O[W].object),delete O[W];delete z[M.id]}}function D(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function hm(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];e.update(f,n,1)}function c(l,u,h,p){if(h===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,p,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*p[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function um(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==gn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let D=R===Vs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Bn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Fn&&!D)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:w}}function fm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Nn,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let f=h.length!==0||p||n!==0||s;return s=p,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){e=u(h,p,0)},this.setState=function(h,p,f){let g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,d=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let _=r?0:n,y=_*4,x=d.clippingState||null;c.value=x,x=u(g,p,y,f);for(let T=0;T!==y;++T)x[T]=e[T];d.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,p,f,g){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let d=f+v*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,x=f;y!==v;++y,x+=4)o.copy(h[y]).applyMatrix4(_,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function dm(i){let t=new WeakMap;function e(o,a){return a===ra?o.mapping=Qi:a===oa&&(o.mapping=ts),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ra||a===oa)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Va(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ha=class extends Fr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qi=4,Sl=[.125,.215,.35,.446,.526,.582],xi=20,Vo=new Ha,wl=new ce,Ho=null,Go=0,Wo=0,Xo=!1,pi=(1+Math.sqrt(5))/2,Xi=1/pi,Al=[new q(-pi,Xi,0),new q(pi,Xi,0),new q(-Xi,0,pi),new q(Xi,0,pi),new q(0,pi,-Xi),new q(0,pi,Xi),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],Br=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ho=this._renderer.getRenderTarget(),Go=this._renderer.getActiveCubeFace(),Wo=this._renderer.getActiveMipmapLevel(),Xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=El(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ho,Go,Wo),this._renderer.xr.enabled=Xo,t.scissorTest=!1,gr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qi||t.mapping===ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ho=this._renderer.getRenderTarget(),Go=this._renderer.getActiveCubeFace(),Wo=this._renderer.getActiveMipmapLevel(),Xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:Vs,format:gn,colorSpace:ls,depthBuffer:!1},s=Tl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tl(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pm(r)),this._blurMaterial=mm(r,t,e)}return s}_compileMaterial(t){let e=new Ie(this._lodPlanes[0],t);this._renderer.compile(e,Vo)}_sceneToCubeUV(t,e,n,s){let a=new Ue(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,p=u.toneMapping;u.getClearColor(wl),u.toneMapping=Qn,u.autoClear=!1;let f=new Dr({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),g=new Ie(new Ns,f),v=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(wl),v=!0);for(let d=0;d<6;d++){let _=d%3;_===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):_===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let y=this._cubeSize;gr(s,_*y,d>2?y:0,y,y),u.setRenderTarget(s),v&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=h,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Qi||t.mapping===ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=El());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;gr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Vo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Al[(s-r-1)%Al.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ie(this._lodPlanes[s],l),p=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*xi-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):xi;m>xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xi}`);let d=[],_=0;for(let R=0;R<xi;++R){let D=R/v,b=Math.exp(-D*D/2);d.push(b),R===0?_+=b:R<m&&(_+=2*b)}for(let R=0;R<d.length;R++)d[R]=d[R]/_;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:y}=this;p.dTheta.value=g,p.mipInt.value=y-n;let x=this._sizeLods[s],T=3*x*(s>y-qi?s-y+qi:0),w=4*(this._cubeSize-x);gr(e,T,w,3*x,2*x),c.setRenderTarget(e),c.render(h,Vo)}};function pm(i){let t=[],e=[],n=[],s=i,r=i-qi+1+Sl.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-qi?c=Sl[o-i+qi-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,p=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,v=3,m=2,d=1,_=new Float32Array(v*g*f),y=new Float32Array(m*g*f),x=new Float32Array(d*g*f);for(let w=0;w<f;w++){let R=w%3*2/3-1,D=w>2?0:-1,b=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];_.set(b,v*g*w),y.set(p,m*g*w);let M=[w,w,w,w,w,w];x.set(M,d*g*w)}let T=new Ne;T.setAttribute("position",new Ae(_,v)),T.setAttribute("uv",new Ae(y,m)),T.setAttribute("faceIndex",new Ae(x,d)),t.push(T),s>qi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Tl(i,t,e){let n=new kn(i,t,e);return n.texture.mapping=eo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function mm(i,t,e){let n=new Float32Array(xi),s=new q(0,1,0);return new Fe({name:"SphericalGaussianBlur",defines:{n:xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wc(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function El(){return new Fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wc(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Cl(){return new Fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function wc(){return`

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
	`}function gm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ra||c===oa,u=c===Qi||c===ts;if(l||u){let h=t.get(a),p=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Br(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new Br(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function xm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ts("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function vm(i,t,e,n){let s={},r=new WeakMap;function o(h){let p=h.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);for(let g in p.morphAttributes){let v=p.morphAttributes[g];for(let m=0,d=v.length;m<d;m++)t.remove(v[m])}p.removeEventListener("dispose",o),delete s[p.id];let f=r.get(p);f&&(t.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(h,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function c(h){let p=h.attributes;for(let g in p)t.update(p[g],i.ARRAY_BUFFER);let f=h.morphAttributes;for(let g in f){let v=f[g];for(let m=0,d=v.length;m<d;m++)t.update(v[m],i.ARRAY_BUFFER)}}function l(h){let p=[],f=h.index,g=h.attributes.position,v=0;if(f!==null){let _=f.array;v=f.version;for(let y=0,x=_.length;y<x;y+=3){let T=_[y+0],w=_[y+1],R=_[y+2];p.push(T,w,w,R,R,T)}}else if(g!==void 0){let _=g.array;v=g.version;for(let y=0,x=_.length/3-1;y<x;y+=3){let T=y+0,w=y+1,R=y+2;p.push(T,w,w,R,R,T)}}else return;let m=new(ph(p)?Nr:Ur)(p,1);m.version=v;let d=r.get(h);d&&t.remove(d),r.set(h,m)}function u(h){let p=r.get(h);if(p){let f=h.index;f!==null&&p.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function ym(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,f){i.drawElements(n,f,r,p*o),e.update(f,n,1)}function l(p,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,p*o,g),e.update(f,n,g))}function u(p,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,g);let m=0;for(let d=0;d<g;d++)m+=f[d];e.update(m,n,1)}function h(p,f,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)l(p[d]/o,f[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,p,0,v,0,g);let d=0;for(let _=0;_<g;_++)d+=f[_]*v[_];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function _m(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function bm(i,t,e){let n=new WeakMap,s=new we;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,p=n.get(a);if(p===void 0||p.count!==h){let b=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",b)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let x=a.attributes.position.count*y,T=1;x>t.maxTextureSize&&(T=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let w=new Float32Array(x*T*4*h),R=new Ir(w,x,T,h);R.type=Fn,R.needsUpdate=!0;let D=y*4;for(let M=0;M<h;M++){let E=m[M],z=d[M],O=_[M],W=x*T*4*M;for(let K=0;K<E.count;K++){let I=K*D;f===!0&&(s.fromBufferAttribute(E,K),w[W+I+0]=s.x,w[W+I+1]=s.y,w[W+I+2]=s.z,w[W+I+3]=0),g===!0&&(s.fromBufferAttribute(z,K),w[W+I+4]=s.x,w[W+I+5]=s.y,w[W+I+6]=s.z,w[W+I+7]=0),v===!0&&(s.fromBufferAttribute(O,K),w[W+I+8]=s.x,w[W+I+9]=s.y,w[W+I+10]=s.z,w[W+I+11]=O.itemSize===4?s.w:1)}}p={count:h,texture:R,size:new Ft(x,T)},n.set(a,p),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Mm(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var kr=class extends nn{constructor(t,e,n,s,r,o,a,c,l,u=$i){if(u!==$i&&u!==ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===$i&&(n=_i),n===void 0&&u===ns&&(n=es),super(null,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:vn,this.minFilter=c!==void 0?c:vn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},vh=new nn,Rl=new kr(1,1),yh=new Ir,_h=new Ba,bh=new Or,Pl=[],Il=[],Ll=new Float32Array(16),Dl=new Float32Array(9),Ul=new Float32Array(4);function us(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Pl[s];if(r===void 0&&(r=new Float32Array(s),Pl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ee(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function io(i,t){let e=Il[t];e===void 0&&(e=new Int32Array(t),Il[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Sm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function Am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function Tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function Em(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Ee(e,n))return;Ul.set(n),i.uniformMatrix2fv(this.addr,!1,Ul),Ce(e,n)}}function Cm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Ee(e,n))return;Dl.set(n),i.uniformMatrix3fv(this.addr,!1,Dl),Ce(e,n)}}function Rm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Ee(e,n))return;Ll.set(n),i.uniformMatrix4fv(this.addr,!1,Ll),Ce(e,n)}}function Pm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function Lm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function Dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function Um(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function Fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function Om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function zm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Rl.compareFunction=dh,r=Rl):r=vh,e.setTexture2D(t||r,s)}function Bm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||_h,s)}function km(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||bh,s)}function Vm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||yh,s)}function Hm(i){switch(i){case 5126:return Sm;case 35664:return wm;case 35665:return Am;case 35666:return Tm;case 35674:return Em;case 35675:return Cm;case 35676:return Rm;case 5124:case 35670:return Pm;case 35667:case 35671:return Im;case 35668:case 35672:return Lm;case 35669:case 35673:return Dm;case 5125:return Um;case 36294:return Nm;case 36295:return Fm;case 36296:return Om;case 35678:case 36198:case 36298:case 36306:case 35682:return zm;case 35679:case 36299:case 36307:return Bm;case 35680:case 36300:case 36308:case 36293:return km;case 36289:case 36303:case 36311:case 36292:return Vm}}function Gm(i,t){i.uniform1fv(this.addr,t)}function Wm(i,t){let e=us(t,this.size,2);i.uniform2fv(this.addr,e)}function Xm(i,t){let e=us(t,this.size,3);i.uniform3fv(this.addr,e)}function qm(i,t){let e=us(t,this.size,4);i.uniform4fv(this.addr,e)}function Ym(i,t){let e=us(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Zm(i,t){let e=us(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $m(i,t){let e=us(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Jm(i,t){i.uniform1iv(this.addr,t)}function Km(i,t){i.uniform2iv(this.addr,t)}function jm(i,t){i.uniform3iv(this.addr,t)}function Qm(i,t){i.uniform4iv(this.addr,t)}function tg(i,t){i.uniform1uiv(this.addr,t)}function eg(i,t){i.uniform2uiv(this.addr,t)}function ng(i,t){i.uniform3uiv(this.addr,t)}function ig(i,t){i.uniform4uiv(this.addr,t)}function sg(i,t,e){let n=this.cache,s=t.length,r=io(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||vh,r[o])}function rg(i,t,e){let n=this.cache,s=t.length,r=io(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||_h,r[o])}function og(i,t,e){let n=this.cache,s=t.length,r=io(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||bh,r[o])}function ag(i,t,e){let n=this.cache,s=t.length,r=io(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||yh,r[o])}function cg(i){switch(i){case 5126:return Gm;case 35664:return Wm;case 35665:return Xm;case 35666:return qm;case 35674:return Ym;case 35675:return Zm;case 35676:return $m;case 5124:case 35670:return Jm;case 35667:case 35671:return Km;case 35668:case 35672:return jm;case 35669:case 35673:return Qm;case 5125:return tg;case 36294:return eg;case 36295:return ng;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return sg;case 35679:case 36299:case 36307:return rg;case 35680:case 36300:case 36308:case 36293:return og;case 36289:case 36303:case 36311:case 36292:return ag}}var Ga=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Hm(e.type)}},Wa=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cg(e.type)}},Xa=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},qo=/(\w+)(\])?(\[|\.)?/g;function Nl(i,t){i.seq.push(t),i.map[t.id]=t}function lg(i,t,e){let n=i.name,s=n.length;for(qo.lastIndex=0;;){let r=qo.exec(n),o=qo.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Nl(e,l===void 0?new Ga(a,i,t):new Wa(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Xa(a),Nl(e,h)),e=h}}}var Ki=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);lg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Fl(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var hg=37297,ug=0;function fg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ol=new Jt;function dg(i){ne._getMatrix(Ol,ne.workingColorSpace,i);let t=`mat3( ${Ol.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case no:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function zl(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+fg(i.getShaderSource(t),o)}else return s}function pg(i,t){let e=dg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function mg(i,t){let e;switch(t){case zu:e="Linear";break;case Bu:e="Reinhard";break;case ku:e="Cineon";break;case Vu:e="ACESFilmic";break;case Gu:e="AgX";break;case Wu:e="Neutral";break;case Hu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xr=new q;function gg(){ne.getLuminanceCoefficients(xr);let i=xr.x.toFixed(4),t=xr.y.toFixed(4),e=xr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Es).join(`
`)}function vg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function yg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Es(i){return i!==""}function Bl(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function kl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _g=/^[ \t]*#include +<([\w\d./]+)>/gm;function qa(i){return i.replace(_g,Mg)}var bg=new Map;function Mg(i,t){let e=Qt[t];if(e===void 0){let n=bg.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return qa(e)}var Sg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vl(i){return i.replace(Sg,wg)}function wg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Ag(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ql?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===xu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Un&&(t="SHADOWMAP_TYPE_VSM"),t}function Tg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qi:case ts:t="ENVMAP_TYPE_CUBE";break;case eo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Eg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ts:t="ENVMAP_MODE_REFRACTION";break}return t}function Cg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case th:t="ENVMAP_BLENDING_MULTIPLY";break;case Fu:t="ENVMAP_BLENDING_MIX";break;case Ou:t="ENVMAP_BLENDING_ADD";break}return t}function Rg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Pg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Ag(e),l=Tg(e),u=Eg(e),h=Cg(e),p=Rg(e),f=xg(e),g=vg(r),v=s.createProgram(),m,d,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Es).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Es).join(`
`),d.length>0&&(d+=`
`)):(m=[Hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Es).join(`
`),d=[Hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Qn?mg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,pg("linearToOutputTexel",e.outputColorSpace),gg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Es).join(`
`)),o=qa(o),o=Bl(o,e),o=kl(o,e),a=qa(a),a=Bl(a,e),a=kl(a,e),o=Vl(o),a=Vl(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===nl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=_+m+o,x=_+d+a,T=Fl(s,s.VERTEX_SHADER,y),w=Fl(s,s.FRAGMENT_SHADER,x);s.attachShader(v,T),s.attachShader(v,w),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(E){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(v).trim(),O=s.getShaderInfoLog(T).trim(),W=s.getShaderInfoLog(w).trim(),K=!0,I=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,T,w);else{let V=zl(s,T,"vertex"),N=zl(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+z+`
`+V+`
`+N)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(O===""||W==="")&&(I=!1);I&&(E.diagnostics={runnable:K,programLog:z,vertexShader:{log:O,prefix:m},fragmentShader:{log:W,prefix:d}})}s.deleteShader(T),s.deleteShader(w),D=new Ki(s,v),b=yg(s,v)}let D;this.getUniforms=function(){return D===void 0&&R(this),D};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,hg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ug++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=w,this}var Ig=0,Ya=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Za(t),e.set(t,n)),n}},Za=class{constructor(t){this.id=Ig++,this.code=t,this.usedTimes=0}};function Lg(i,t,e,n,s,r,o){let a=new Us,c=new Ya,l=new Set,u=[],h=s.logarithmicDepthBuffer,p=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,M,E,z,O){let W=z.fog,K=O.geometry,I=b.isMeshStandardMaterial?z.environment:null,V=(b.isMeshStandardMaterial?e:t).get(b.envMap||I),N=V&&V.mapping===eo?V.image.height:null,Y=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let tt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ot=tt!==void 0?tt.length:0,bt=0;K.morphAttributes.position!==void 0&&(bt=1),K.morphAttributes.normal!==void 0&&(bt=2),K.morphAttributes.color!==void 0&&(bt=3);let gt,k,j,ft;if(Y){let zt=wn[Y];gt=zt.vertexShader,k=zt.fragmentShader}else gt=b.vertexShader,k=b.fragmentShader,c.update(b),j=c.getVertexShaderID(b),ft=c.getFragmentShaderID(b);let ut=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),pt=O.isInstancedMesh===!0,St=O.isBatchedMesh===!0,At=!!b.map,L=!!b.matcap,F=!!V,A=!!b.aoMap,X=!!b.lightMap,G=!!b.bumpMap,it=!!b.normalMap,Q=!!b.displacementMap,yt=!!b.emissiveMap,lt=!!b.metalnessMap,P=!!b.roughnessMap,S=b.anisotropy>0,B=b.clearcoat>0,Z=b.dispersion>0,et=b.iridescence>0,U=b.sheen>0,nt=b.transmission>0,at=S&&!!b.anisotropyMap,mt=B&&!!b.clearcoatMap,Ct=B&&!!b.clearcoatNormalMap,dt=B&&!!b.clearcoatRoughnessMap,Pt=et&&!!b.iridescenceMap,Nt=et&&!!b.iridescenceThicknessMap,vt=U&&!!b.sheenColorMap,Lt=U&&!!b.sheenRoughnessMap,Wt=!!b.specularMap,Mt=!!b.specularColorMap,Zt=!!b.specularIntensityMap,H=nt&&!!b.transmissionMap,_t=nt&&!!b.thicknessMap,ct=!!b.gradientMap,xt=!!b.alphaMap,Dt=b.alphaTest>0,ht=!!b.alphaHash,Rt=!!b.extensions,Gt=Qn;b.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Gt=i.toneMapping);let Xt={shaderID:Y,shaderType:b.type,shaderName:b.name,vertexShader:gt,fragmentShader:k,defines:b.defines,customVertexShaderID:j,customFragmentShaderID:ft,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:St,batchingColor:St&&O._colorsTexture!==null,instancing:pt,instancingColor:pt&&O.instanceColor!==null,instancingMorph:pt&&O.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:ls,alphaToCoverage:!!b.alphaToCoverage,map:At,matcap:L,envMap:F,envMapMode:F&&V.mapping,envMapCubeUVHeight:N,aoMap:A,lightMap:X,bumpMap:G,normalMap:it,displacementMap:p&&Q,emissiveMap:yt,normalMapObjectSpace:it&&b.normalMapType===$u,normalMapTangentSpace:it&&b.normalMapType===Zu,metalnessMap:lt,roughnessMap:P,anisotropy:S,anisotropyMap:at,clearcoat:B,clearcoatMap:mt,clearcoatNormalMap:Ct,clearcoatRoughnessMap:dt,dispersion:Z,iridescence:et,iridescenceMap:Pt,iridescenceThicknessMap:Nt,sheen:U,sheenColorMap:vt,sheenRoughnessMap:Lt,specularMap:Wt,specularColorMap:Mt,specularIntensityMap:Zt,transmission:nt,transmissionMap:H,thicknessMap:_t,gradientMap:ct,opaque:b.transparent===!1&&b.blending===Zi&&b.alphaToCoverage===!1,alphaMap:xt,alphaTest:Dt,alphaHash:ht,combine:b.combine,mapUv:At&&v(b.map.channel),aoMapUv:A&&v(b.aoMap.channel),lightMapUv:X&&v(b.lightMap.channel),bumpMapUv:G&&v(b.bumpMap.channel),normalMapUv:it&&v(b.normalMap.channel),displacementMapUv:Q&&v(b.displacementMap.channel),emissiveMapUv:yt&&v(b.emissiveMap.channel),metalnessMapUv:lt&&v(b.metalnessMap.channel),roughnessMapUv:P&&v(b.roughnessMap.channel),anisotropyMapUv:at&&v(b.anisotropyMap.channel),clearcoatMapUv:mt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Ct&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&v(b.sheenRoughnessMap.channel),specularMapUv:Wt&&v(b.specularMap.channel),specularColorMapUv:Mt&&v(b.specularColorMap.channel),specularIntensityMapUv:Zt&&v(b.specularIntensityMap.channel),transmissionMapUv:H&&v(b.transmissionMap.channel),thicknessMapUv:_t&&v(b.thicknessMap.channel),alphaMapUv:xt&&v(b.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(it||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!K.attributes.uv&&(At||xt),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:wt,skinning:O.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:bt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Gt,decodeVideoTexture:At&&b.map.isVideoTexture===!0&&ne.getTransfer(b.map.colorSpace)===he,decodeVideoTextureEmissive:yt&&b.emissiveMap.isVideoTexture===!0&&ne.getTransfer(b.emissiveMap.colorSpace)===he,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===cn,flipSided:b.side===Je,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Rt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&b.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function d(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let E in b.defines)M.push(E),M.push(b.defines[E]);return b.isRawShaderMaterial===!1&&(_(M,b),y(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){let M=g[b.type],E;if(M){let z=wn[M];E=Mf.clone(z.uniforms)}else E=b.uniforms;return E}function T(b,M){let E;for(let z=0,O=u.length;z<O;z++){let W=u[z];if(W.cacheKey===M){E=W,++E.usedTimes;break}}return E===void 0&&(E=new Pg(i,M,b,r),u.push(E)),E}function w(b){if(--b.usedTimes===0){let M=u.indexOf(b);u[M]=u[u.length-1],u.pop(),b.destroy()}}function R(b){c.remove(b)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:T,releaseProgram:w,releaseShaderCache:R,programs:u,dispose:D}}function Dg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ug(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Gl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Wl(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,p,f,g,v,m){let d=i[t];return d===void 0?(d={id:h.id,object:h,geometry:p,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[t]=d):(d.id=h.id,d.object=h,d.geometry=p,d.material=f,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=v,d.group=m),t++,d}function a(h,p,f,g,v,m){let d=o(h,p,f,g,v,m);f.transmission>0?n.push(d):f.transparent===!0?s.push(d):e.push(d)}function c(h,p,f,g,v,m){let d=o(h,p,f,g,v,m);f.transmission>0?n.unshift(d):f.transparent===!0?s.unshift(d):e.unshift(d)}function l(h,p){e.length>1&&e.sort(h||Ug),n.length>1&&n.sort(p||Gl),s.length>1&&s.sort(p||Gl)}function u(){for(let h=t,p=i.length;h<p;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Ng(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Wl,i.set(n,[o])):s>=r.length?(o=new Wl,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Fg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new q,color:new ce};break;case"SpotLight":e={position:new q,direction:new q,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function Og(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var zg=0;function Bg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function kg(i){let t=new Fg,e=Og(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new q);let s=new q,r=new ge,o=new ge;function a(l){let u=0,h=0,p=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,v=0,m=0,d=0,_=0,y=0,x=0,T=0,w=0,R=0;l.sort(Bg);for(let b=0,M=l.length;b<M;b++){let E=l[b],z=E.color,O=E.intensity,W=E.distance,K=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=z.r*O,h+=z.g*O,p+=z.b*O;else if(E.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(E.sh.coefficients[I],O);R++}else if(E.isDirectionalLight){let I=t.get(E);if(I.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let V=E.shadow,N=e.get(E);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,n.directionalShadow[f]=N,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=E.shadow.matrix,_++}n.directional[f]=I,f++}else if(E.isSpotLight){let I=t.get(E);I.position.setFromMatrixPosition(E.matrixWorld),I.color.copy(z).multiplyScalar(O),I.distance=W,I.coneCos=Math.cos(E.angle),I.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),I.decay=E.decay,n.spot[v]=I;let V=E.shadow;if(E.map&&(n.spotLightMap[T]=E.map,T++,V.updateMatrices(E),E.castShadow&&w++),n.spotLightMatrix[v]=V.matrix,E.castShadow){let N=e.get(E);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,n.spotShadow[v]=N,n.spotShadowMap[v]=K,x++}v++}else if(E.isRectAreaLight){let I=t.get(E);I.color.copy(z).multiplyScalar(O),I.halfWidth.set(E.width*.5,0,0),I.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=I,m++}else if(E.isPointLight){let I=t.get(E);if(I.color.copy(E.color).multiplyScalar(E.intensity),I.distance=E.distance,I.decay=E.decay,E.castShadow){let V=E.shadow,N=e.get(E);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,N.shadowCameraNear=V.camera.near,N.shadowCameraFar=V.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=E.shadow.matrix,y++}n.point[g]=I,g++}else if(E.isHemisphereLight){let I=t.get(E);I.skyColor.copy(E.color).multiplyScalar(O),I.groundColor.copy(E.groundColor).multiplyScalar(O),n.hemi[d]=I,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=p;let D=n.hash;(D.directionalLength!==f||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==m||D.hemiLength!==d||D.numDirectionalShadows!==_||D.numPointShadows!==y||D.numSpotShadows!==x||D.numSpotMaps!==T||D.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,D.directionalLength=f,D.pointLength=g,D.spotLength=v,D.rectAreaLength=m,D.hemiLength=d,D.numDirectionalShadows=_,D.numPointShadows=y,D.numSpotShadows=x,D.numSpotMaps=T,D.numLightProbes=R,n.version=zg++)}function c(l,u){let h=0,p=0,f=0,g=0,v=0,m=u.matrixWorldInverse;for(let d=0,_=l.length;d<_;d++){let y=l[d];if(y.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(y.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let x=n.point[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Xl(i){let t=new kg(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Vg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Xl(i),t.set(s,[a])):r>=o.length?(a=new Xl(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var $a=class extends is{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ja=class extends is{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Hg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gg=`uniform sampler2D shadow_pass;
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
}`;function Wg(i,t,e){let n=new zr,s=new Ft,r=new Ft,o=new we,a=new $a({depthPacking:Yu}),c=new Ja,l={},u=e.maxTextureSize,h={[ti]:Je,[Je]:ti,[cn]:cn},p=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:Hg,fragmentShader:Gg}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ne;g.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ie(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ql;let d=this.type;this.render=function(w,R,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),z=i.state;z.setBlending(jn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let O=d!==Un&&this.type===Un,W=d===Un&&this.type!==Un;for(let K=0,I=w.length;K<I;K++){let V=w[K],N=V.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let Y=N.getFrameExtents();if(s.multiply(Y),r.copy(N.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,N.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,N.mapSize.y=r.y)),N.map===null||O===!0||W===!0){let ot=this.type!==Un?{minFilter:vn,magFilter:vn}:{};N.map!==null&&N.map.dispose(),N.map=new kn(s.x,s.y,ot),N.map.texture.name=V.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();let tt=N.getViewportCount();for(let ot=0;ot<tt;ot++){let bt=N.getViewport(ot);o.set(r.x*bt.x,r.y*bt.y,r.x*bt.z,r.y*bt.w),z.viewport(o),N.updateMatrices(V,ot),n=N.getFrustum(),x(R,D,N.camera,V,this.type)}N.isPointLightShadow!==!0&&this.type===Un&&_(N,D),N.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(b,M,E)};function _(w,R){let D=t.update(v);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new kn(s.x,s.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(R,null,D,p,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(R,null,D,f,v,null)}function y(w,R,D,b){let M=null,E=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)M=E;else if(M=D.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let z=M.uuid,O=R.uuid,W=l[z];W===void 0&&(W={},l[z]=W);let K=W[O];K===void 0&&(K=M.clone(),W[O]=K,R.addEventListener("dispose",T)),M=K}if(M.visible=R.visible,M.wireframe=R.wireframe,b===Un?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:h[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,D.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let z=i.properties.get(M);z.light=D}return M}function x(w,R,D,b,M){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Un)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);let O=t.update(w),W=w.material;if(Array.isArray(W)){let K=O.groups;for(let I=0,V=K.length;I<V;I++){let N=K[I],Y=W[N.materialIndex];if(Y&&Y.visible){let tt=y(w,Y,b,M);w.onBeforeShadow(i,w,R,D,O,tt,N),i.renderBufferDirect(D,null,O,tt,w,N),w.onAfterShadow(i,w,R,D,O,tt,N)}}}else if(W.visible){let K=y(w,W,b,M);w.onBeforeShadow(i,w,R,D,O,K,null),i.renderBufferDirect(D,null,O,K,w,null),w.onAfterShadow(i,w,R,D,O,K,null)}}let z=w.children;for(let O=0,W=z.length;O<W;O++)x(z[O],R,D,b,M)}function T(w){w.target.removeEventListener("dispose",T);for(let D in l){let b=l[D],M=w.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var Xg={[jo]:Qo,[ta]:ia,[ea]:sa,[ji]:na,[Qo]:jo,[ia]:ta,[sa]:ea,[na]:ji};function qg(i,t){function e(){let H=!1,_t=new we,ct=null,xt=new we(0,0,0,0);return{setMask:function(Dt){ct!==Dt&&!H&&(i.colorMask(Dt,Dt,Dt,Dt),ct=Dt)},setLocked:function(Dt){H=Dt},setClear:function(Dt,ht,Rt,Gt,Xt){Xt===!0&&(Dt*=Gt,ht*=Gt,Rt*=Gt),_t.set(Dt,ht,Rt,Gt),xt.equals(_t)===!1&&(i.clearColor(Dt,ht,Rt,Gt),xt.copy(_t))},reset:function(){H=!1,ct=null,xt.set(-1,0,0,0)}}}function n(){let H=!1,_t=!1,ct=null,xt=null,Dt=null;return{setReversed:function(ht){if(_t!==ht){let Rt=t.get("EXT_clip_control");_t?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT);let Gt=Dt;Dt=null,this.setClear(Gt)}_t=ht},getReversed:function(){return _t},setTest:function(ht){ht?ut(i.DEPTH_TEST):wt(i.DEPTH_TEST)},setMask:function(ht){ct!==ht&&!H&&(i.depthMask(ht),ct=ht)},setFunc:function(ht){if(_t&&(ht=Xg[ht]),xt!==ht){switch(ht){case jo:i.depthFunc(i.NEVER);break;case Qo:i.depthFunc(i.ALWAYS);break;case ta:i.depthFunc(i.LESS);break;case ji:i.depthFunc(i.LEQUAL);break;case ea:i.depthFunc(i.EQUAL);break;case na:i.depthFunc(i.GEQUAL);break;case ia:i.depthFunc(i.GREATER);break;case sa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=ht}},setLocked:function(ht){H=ht},setClear:function(ht){Dt!==ht&&(_t&&(ht=1-ht),i.clearDepth(ht),Dt=ht)},reset:function(){H=!1,ct=null,xt=null,Dt=null,_t=!1}}}function s(){let H=!1,_t=null,ct=null,xt=null,Dt=null,ht=null,Rt=null,Gt=null,Xt=null;return{setTest:function(zt){H||(zt?ut(i.STENCIL_TEST):wt(i.STENCIL_TEST))},setMask:function(zt){_t!==zt&&!H&&(i.stencilMask(zt),_t=zt)},setFunc:function(zt,te,jt){(ct!==zt||xt!==te||Dt!==jt)&&(i.stencilFunc(zt,te,jt),ct=zt,xt=te,Dt=jt)},setOp:function(zt,te,jt){(ht!==zt||Rt!==te||Gt!==jt)&&(i.stencilOp(zt,te,jt),ht=zt,Rt=te,Gt=jt)},setLocked:function(zt){H=zt},setClear:function(zt){Xt!==zt&&(i.clearStencil(zt),Xt=zt)},reset:function(){H=!1,_t=null,ct=null,xt=null,Dt=null,ht=null,Rt=null,Gt=null,Xt=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},p=new WeakMap,f=[],g=null,v=!1,m=null,d=null,_=null,y=null,x=null,T=null,w=null,R=new ce(0,0,0),D=0,b=!1,M=null,E=null,z=null,O=null,W=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,V=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(N)[1]),I=V>=1):N.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),I=V>=2);let Y=null,tt={},ot=i.getParameter(i.SCISSOR_BOX),bt=i.getParameter(i.VIEWPORT),gt=new we().fromArray(ot),k=new we().fromArray(bt);function j(H,_t,ct,xt){let Dt=new Uint8Array(4),ht=i.createTexture();i.bindTexture(H,ht),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rt=0;Rt<ct;Rt++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,Dt):i.texImage2D(_t+Rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Dt);return ht}let ft={};ft[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),ft[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ft[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(i.DEPTH_TEST),o.setFunc(ji),G(!1),it(Yc),ut(i.CULL_FACE),A(jn);function ut(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function wt(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function pt(H,_t){return h[H]!==_t?(i.bindFramebuffer(H,_t),h[H]=_t,H===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=_t),H===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function St(H,_t){let ct=f,xt=!1;if(H){ct=p.get(_t),ct===void 0&&(ct=[],p.set(_t,ct));let Dt=H.textures;if(ct.length!==Dt.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Rt=Dt.length;ht<Rt;ht++)ct[ht]=i.COLOR_ATTACHMENT0+ht;ct.length=Dt.length,xt=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,xt=!0);xt&&i.drawBuffers(ct)}function At(H){return g!==H?(i.useProgram(H),g=H,!0):!1}let L={[mi]:i.FUNC_ADD,[yu]:i.FUNC_SUBTRACT,[_u]:i.FUNC_REVERSE_SUBTRACT};L[bu]=i.MIN,L[Mu]=i.MAX;let F={[Su]:i.ZERO,[wu]:i.ONE,[Au]:i.SRC_COLOR,[Jo]:i.SRC_ALPHA,[Iu]:i.SRC_ALPHA_SATURATE,[Ru]:i.DST_COLOR,[Eu]:i.DST_ALPHA,[Tu]:i.ONE_MINUS_SRC_COLOR,[Ko]:i.ONE_MINUS_SRC_ALPHA,[Pu]:i.ONE_MINUS_DST_COLOR,[Cu]:i.ONE_MINUS_DST_ALPHA,[Lu]:i.CONSTANT_COLOR,[Du]:i.ONE_MINUS_CONSTANT_COLOR,[Uu]:i.CONSTANT_ALPHA,[Nu]:i.ONE_MINUS_CONSTANT_ALPHA};function A(H,_t,ct,xt,Dt,ht,Rt,Gt,Xt,zt){if(H===jn){v===!0&&(wt(i.BLEND),v=!1);return}if(v===!1&&(ut(i.BLEND),v=!0),H!==vu){if(H!==m||zt!==b){if((d!==mi||x!==mi)&&(i.blendEquation(i.FUNC_ADD),d=mi,x=mi),zt)switch(H){case Zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zc:i.blendFunc(i.ONE,i.ONE);break;case $c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case $c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}_=null,y=null,T=null,w=null,R.set(0,0,0),D=0,m=H,b=zt}return}Dt=Dt||_t,ht=ht||ct,Rt=Rt||xt,(_t!==d||Dt!==x)&&(i.blendEquationSeparate(L[_t],L[Dt]),d=_t,x=Dt),(ct!==_||xt!==y||ht!==T||Rt!==w)&&(i.blendFuncSeparate(F[ct],F[xt],F[ht],F[Rt]),_=ct,y=xt,T=ht,w=Rt),(Gt.equals(R)===!1||Xt!==D)&&(i.blendColor(Gt.r,Gt.g,Gt.b,Xt),R.copy(Gt),D=Xt),m=H,b=!1}function X(H,_t){H.side===cn?wt(i.CULL_FACE):ut(i.CULL_FACE);let ct=H.side===Je;_t&&(ct=!ct),G(ct),H.blending===Zi&&H.transparent===!1?A(jn):A(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let xt=H.stencilWrite;a.setTest(xt),xt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),yt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function G(H){M!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),M=H)}function it(H){H!==mu?(ut(i.CULL_FACE),H!==E&&(H===Yc?i.cullFace(i.BACK):H===gu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):wt(i.CULL_FACE),E=H}function Q(H){H!==z&&(I&&i.lineWidth(H),z=H)}function yt(H,_t,ct){H?(ut(i.POLYGON_OFFSET_FILL),(O!==_t||W!==ct)&&(i.polygonOffset(_t,ct),O=_t,W=ct)):wt(i.POLYGON_OFFSET_FILL)}function lt(H){H?ut(i.SCISSOR_TEST):wt(i.SCISSOR_TEST)}function P(H){H===void 0&&(H=i.TEXTURE0+K-1),Y!==H&&(i.activeTexture(H),Y=H)}function S(H,_t,ct){ct===void 0&&(Y===null?ct=i.TEXTURE0+K-1:ct=Y);let xt=tt[ct];xt===void 0&&(xt={type:void 0,texture:void 0},tt[ct]=xt),(xt.type!==H||xt.texture!==_t)&&(Y!==ct&&(i.activeTexture(ct),Y=ct),i.bindTexture(H,_t||ft[H]),xt.type=H,xt.texture=_t)}function B(){let H=tt[Y];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function et(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function U(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function nt(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function at(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ct(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function dt(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Pt(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Nt(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function vt(H){gt.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),gt.copy(H))}function Lt(H){k.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),k.copy(H))}function Wt(H,_t){let ct=l.get(_t);ct===void 0&&(ct=new WeakMap,l.set(_t,ct));let xt=ct.get(H);xt===void 0&&(xt=i.getUniformBlockIndex(_t,H.name),ct.set(H,xt))}function Mt(H,_t){let xt=l.get(_t).get(H);c.get(_t)!==xt&&(i.uniformBlockBinding(_t,xt,H.__bindingPointIndex),c.set(_t,xt))}function Zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Y=null,tt={},h={},p=new WeakMap,f=[],g=null,v=!1,m=null,d=null,_=null,y=null,x=null,T=null,w=null,R=new ce(0,0,0),D=0,b=!1,M=null,E=null,z=null,O=null,W=null,gt.set(0,0,i.canvas.width,i.canvas.height),k.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:wt,bindFramebuffer:pt,drawBuffers:St,useProgram:At,setBlending:A,setMaterial:X,setFlipSided:G,setCullFace:it,setLineWidth:Q,setPolygonOffset:yt,setScissorTest:lt,activeTexture:P,bindTexture:S,unbindTexture:B,compressedTexImage2D:Z,compressedTexImage3D:et,texImage2D:Pt,texImage3D:Nt,updateUBOMapping:Wt,uniformBlockBinding:Mt,texStorage2D:Ct,texStorage3D:dt,texSubImage2D:U,texSubImage3D:nt,compressedTexSubImage2D:at,compressedTexSubImage3D:mt,scissor:vt,viewport:Lt,reset:Zt}}function ql(i,t,e,n){let s=Yg(n);switch(e){case oh:return i*t;case ch:return i*t;case lh:return i*t*2;case hh:return i*t/s.components*s.byteLength;case bc:return i*t/s.components*s.byteLength;case uh:return i*t*2/s.components*s.byteLength;case Mc:return i*t*2/s.components*s.byteLength;case ah:return i*t*3/s.components*s.byteLength;case gn:return i*t*4/s.components*s.byteLength;case Sc:return i*t*4/s.components*s.byteLength;case Mr:case Sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wr:case Ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ha:case fa:return Math.max(i,16)*Math.max(t,8)/4;case la:case ua:return Math.max(i,8)*Math.max(t,8)/2;case da:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case va:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ya:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _a:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ba:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Sa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ta:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ea:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ca:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ra:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Tr:case Pa:case Ia:return Math.ceil(i/4)*Math.ceil(t/4)*16;case fh:case La:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Da:case Ua:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Yg(i){switch(i){case Bn:case ih:return{byteLength:1,components:1};case Ls:case sh:case Vs:return{byteLength:2,components:1};case yc:case _c:return{byteLength:2,components:4};case _i:case vc:case Fn:return{byteLength:4,components:1};case rh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Zg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ft,u=new WeakMap,h,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return f?new OffscreenCanvas(P,S):Rr("canvas")}function v(P,S,B){let Z=1,et=lt(P);if((et.width>B||et.height>B)&&(Z=B/Math.max(et.width,et.height)),Z<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let U=Math.floor(Z*et.width),nt=Math.floor(Z*et.height);h===void 0&&(h=g(U,nt));let at=S?g(U,nt):h;return at.width=U,at.height=nt,at.getContext("2d").drawImage(P,0,0,U,nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+U+"x"+nt+")."),at}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),P;return P}function m(P){return P.generateMipmaps}function d(P){i.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,S,B,Z,et=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let U=S;if(S===i.RED&&(B===i.FLOAT&&(U=i.R32F),B===i.HALF_FLOAT&&(U=i.R16F),B===i.UNSIGNED_BYTE&&(U=i.R8)),S===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(U=i.R8UI),B===i.UNSIGNED_SHORT&&(U=i.R16UI),B===i.UNSIGNED_INT&&(U=i.R32UI),B===i.BYTE&&(U=i.R8I),B===i.SHORT&&(U=i.R16I),B===i.INT&&(U=i.R32I)),S===i.RG&&(B===i.FLOAT&&(U=i.RG32F),B===i.HALF_FLOAT&&(U=i.RG16F),B===i.UNSIGNED_BYTE&&(U=i.RG8)),S===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(U=i.RG8UI),B===i.UNSIGNED_SHORT&&(U=i.RG16UI),B===i.UNSIGNED_INT&&(U=i.RG32UI),B===i.BYTE&&(U=i.RG8I),B===i.SHORT&&(U=i.RG16I),B===i.INT&&(U=i.RG32I)),S===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(U=i.RGB8UI),B===i.UNSIGNED_SHORT&&(U=i.RGB16UI),B===i.UNSIGNED_INT&&(U=i.RGB32UI),B===i.BYTE&&(U=i.RGB8I),B===i.SHORT&&(U=i.RGB16I),B===i.INT&&(U=i.RGB32I)),S===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(U=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(U=i.RGBA16UI),B===i.UNSIGNED_INT&&(U=i.RGBA32UI),B===i.BYTE&&(U=i.RGBA8I),B===i.SHORT&&(U=i.RGBA16I),B===i.INT&&(U=i.RGBA32I)),S===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(U=i.RGB9_E5),S===i.RGBA){let nt=et?no:ne.getTransfer(Z);B===i.FLOAT&&(U=i.RGBA32F),B===i.HALF_FLOAT&&(U=i.RGBA16F),B===i.UNSIGNED_BYTE&&(U=nt===he?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(U=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(U=i.RGB5_A1)}return(U===i.R16F||U===i.R32F||U===i.RG16F||U===i.RG32F||U===i.RGBA16F||U===i.RGBA32F)&&t.get("EXT_color_buffer_float"),U}function x(P,S){let B;return P?S===null||S===_i||S===es?B=i.DEPTH24_STENCIL8:S===Fn?B=i.DEPTH32F_STENCIL8:S===Ls&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===_i||S===es?B=i.DEPTH_COMPONENT24:S===Fn?B=i.DEPTH_COMPONENT32F:S===Ls&&(B=i.DEPTH_COMPONENT16),B}function T(P,S){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==vn&&P.minFilter!==en?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function w(P){let S=P.target;S.removeEventListener("dispose",w),D(S),S.isVideoTexture&&u.delete(S)}function R(P){let S=P.target;S.removeEventListener("dispose",R),M(S)}function D(P){let S=n.get(P);if(S.__webglInit===void 0)return;let B=P.source,Z=p.get(B);if(Z){let et=Z[S.__cacheKey];et.usedTimes--,et.usedTimes===0&&b(P),Object.keys(Z).length===0&&p.delete(B)}n.remove(P)}function b(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let B=P.source,Z=p.get(B);delete Z[S.__cacheKey],o.memory.textures--}function M(P){let S=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let et=0;et<S.__webglFramebuffer[Z].length;et++)i.deleteFramebuffer(S.__webglFramebuffer[Z][et]);else i.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)i.deleteFramebuffer(S.__webglFramebuffer[Z]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let B=P.textures;for(let Z=0,et=B.length;Z<et;Z++){let U=n.get(B[Z]);U.__webglTexture&&(i.deleteTexture(U.__webglTexture),o.memory.textures--),n.remove(B[Z])}n.remove(P)}let E=0;function z(){E=0}function O(){let P=E;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),E+=1,P}function W(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function K(P,S){let B=n.get(P);if(P.isVideoTexture&&Q(P),P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){let Z=P.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(B,P,S);return}}e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+S)}function I(P,S){let B=n.get(P);if(P.version>0&&B.__version!==P.version){k(B,P,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+S)}function V(P,S){let B=n.get(P);if(P.version>0&&B.__version!==P.version){k(B,P,S);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+S)}function N(P,S){let B=n.get(P);if(P.version>0&&B.__version!==P.version){j(B,P,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+S)}let Y={[aa]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[ca]:i.MIRRORED_REPEAT},tt={[vn]:i.NEAREST,[Xu]:i.NEAREST_MIPMAP_NEAREST,[Ks]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[xo]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},ot={[Ju]:i.NEVER,[nf]:i.ALWAYS,[Ku]:i.LESS,[dh]:i.LEQUAL,[ju]:i.EQUAL,[ef]:i.GEQUAL,[Qu]:i.GREATER,[tf]:i.NOTEQUAL};function bt(P,S){if(S.type===Fn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===en||S.magFilter===xo||S.magFilter===Ks||S.magFilter===yi||S.minFilter===en||S.minFilter===xo||S.minFilter===Ks||S.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Y[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Y[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Y[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,tt[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,tt[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ot[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===vn||S.minFilter!==Ks&&S.minFilter!==yi||S.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function gt(P,S){let B=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",w));let Z=S.source,et=p.get(Z);et===void 0&&(et={},p.set(Z,et));let U=W(S);if(U!==P.__cacheKey){et[U]===void 0&&(et[U]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),et[U].usedTimes++;let nt=et[P.__cacheKey];nt!==void 0&&(et[P.__cacheKey].usedTimes--,nt.usedTimes===0&&b(S)),P.__cacheKey=U,P.__webglTexture=et[U].texture}return B}function k(P,S,B){let Z=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=i.TEXTURE_3D);let et=gt(P,S),U=S.source;e.bindTexture(Z,P.__webglTexture,i.TEXTURE0+B);let nt=n.get(U);if(U.version!==nt.__version||et===!0){e.activeTexture(i.TEXTURE0+B);let at=ne.getPrimaries(ne.workingColorSpace),mt=S.colorSpace===Kn?null:ne.getPrimaries(S.colorSpace),Ct=S.colorSpace===Kn||at===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let dt=v(S.image,!1,s.maxTextureSize);dt=yt(S,dt);let Pt=r.convert(S.format,S.colorSpace),Nt=r.convert(S.type),vt=y(S.internalFormat,Pt,Nt,S.colorSpace,S.isVideoTexture);bt(Z,S);let Lt,Wt=S.mipmaps,Mt=S.isVideoTexture!==!0,Zt=nt.__version===void 0||et===!0,H=U.dataReady,_t=T(S,dt);if(S.isDepthTexture)vt=x(S.format===ns,S.type),Zt&&(Mt?e.texStorage2D(i.TEXTURE_2D,1,vt,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,vt,dt.width,dt.height,0,Pt,Nt,null));else if(S.isDataTexture)if(Wt.length>0){Mt&&Zt&&e.texStorage2D(i.TEXTURE_2D,_t,vt,Wt[0].width,Wt[0].height);for(let ct=0,xt=Wt.length;ct<xt;ct++)Lt=Wt[ct],Mt?H&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,Lt.width,Lt.height,Pt,Nt,Lt.data):e.texImage2D(i.TEXTURE_2D,ct,vt,Lt.width,Lt.height,0,Pt,Nt,Lt.data);S.generateMipmaps=!1}else Mt?(Zt&&e.texStorage2D(i.TEXTURE_2D,_t,vt,dt.width,dt.height),H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt.width,dt.height,Pt,Nt,dt.data)):e.texImage2D(i.TEXTURE_2D,0,vt,dt.width,dt.height,0,Pt,Nt,dt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Mt&&Zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,vt,Wt[0].width,Wt[0].height,dt.depth);for(let ct=0,xt=Wt.length;ct<xt;ct++)if(Lt=Wt[ct],S.format!==gn)if(Pt!==null)if(Mt){if(H)if(S.layerUpdates.size>0){let Dt=ql(Lt.width,Lt.height,S.format,S.type);for(let ht of S.layerUpdates){let Rt=Lt.data.subarray(ht*Dt/Lt.data.BYTES_PER_ELEMENT,(ht+1)*Dt/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,ht,Lt.width,Lt.height,1,Pt,Rt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,Lt.width,Lt.height,dt.depth,Pt,Lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,vt,Lt.width,Lt.height,dt.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?H&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,Lt.width,Lt.height,dt.depth,Pt,Nt,Lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,vt,Lt.width,Lt.height,dt.depth,0,Pt,Nt,Lt.data)}else{Mt&&Zt&&e.texStorage2D(i.TEXTURE_2D,_t,vt,Wt[0].width,Wt[0].height);for(let ct=0,xt=Wt.length;ct<xt;ct++)Lt=Wt[ct],S.format!==gn?Pt!==null?Mt?H&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,Lt.width,Lt.height,Pt,Lt.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,vt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?H&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,Lt.width,Lt.height,Pt,Nt,Lt.data):e.texImage2D(i.TEXTURE_2D,ct,vt,Lt.width,Lt.height,0,Pt,Nt,Lt.data)}else if(S.isDataArrayTexture)if(Mt){if(Zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,vt,dt.width,dt.height,dt.depth),H)if(S.layerUpdates.size>0){let ct=ql(dt.width,dt.height,S.format,S.type);for(let xt of S.layerUpdates){let Dt=dt.data.subarray(xt*ct/dt.data.BYTES_PER_ELEMENT,(xt+1)*ct/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xt,dt.width,dt.height,1,Pt,Nt,Dt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Pt,Nt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,vt,dt.width,dt.height,dt.depth,0,Pt,Nt,dt.data);else if(S.isData3DTexture)Mt?(Zt&&e.texStorage3D(i.TEXTURE_3D,_t,vt,dt.width,dt.height,dt.depth),H&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Pt,Nt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,vt,dt.width,dt.height,dt.depth,0,Pt,Nt,dt.data);else if(S.isFramebufferTexture){if(Zt)if(Mt)e.texStorage2D(i.TEXTURE_2D,_t,vt,dt.width,dt.height);else{let ct=dt.width,xt=dt.height;for(let Dt=0;Dt<_t;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,vt,ct,xt,0,Pt,Nt,null),ct>>=1,xt>>=1}}else if(Wt.length>0){if(Mt&&Zt){let ct=lt(Wt[0]);e.texStorage2D(i.TEXTURE_2D,_t,vt,ct.width,ct.height)}for(let ct=0,xt=Wt.length;ct<xt;ct++)Lt=Wt[ct],Mt?H&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,Pt,Nt,Lt):e.texImage2D(i.TEXTURE_2D,ct,vt,Pt,Nt,Lt);S.generateMipmaps=!1}else if(Mt){if(Zt){let ct=lt(dt);e.texStorage2D(i.TEXTURE_2D,_t,vt,ct.width,ct.height)}H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,Nt,dt)}else e.texImage2D(i.TEXTURE_2D,0,vt,Pt,Nt,dt);m(S)&&d(Z),nt.__version=U.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function j(P,S,B){if(S.image.length!==6)return;let Z=gt(P,S),et=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+B);let U=n.get(et);if(et.version!==U.__version||Z===!0){e.activeTexture(i.TEXTURE0+B);let nt=ne.getPrimaries(ne.workingColorSpace),at=S.colorSpace===Kn?null:ne.getPrimaries(S.colorSpace),mt=S.colorSpace===Kn||nt===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Ct=S.isCompressedTexture||S.image[0].isCompressedTexture,dt=S.image[0]&&S.image[0].isDataTexture,Pt=[];for(let xt=0;xt<6;xt++)!Ct&&!dt?Pt[xt]=v(S.image[xt],!0,s.maxCubemapSize):Pt[xt]=dt?S.image[xt].image:S.image[xt],Pt[xt]=yt(S,Pt[xt]);let Nt=Pt[0],vt=r.convert(S.format,S.colorSpace),Lt=r.convert(S.type),Wt=y(S.internalFormat,vt,Lt,S.colorSpace),Mt=S.isVideoTexture!==!0,Zt=U.__version===void 0||Z===!0,H=et.dataReady,_t=T(S,Nt);bt(i.TEXTURE_CUBE_MAP,S);let ct;if(Ct){Mt&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,Wt,Nt.width,Nt.height);for(let xt=0;xt<6;xt++){ct=Pt[xt].mipmaps;for(let Dt=0;Dt<ct.length;Dt++){let ht=ct[Dt];S.format!==gn?vt!==null?Mt?H&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Dt,0,0,ht.width,ht.height,vt,ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Dt,Wt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Dt,0,0,ht.width,ht.height,vt,Lt,ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Dt,Wt,ht.width,ht.height,0,vt,Lt,ht.data)}}}else{if(ct=S.mipmaps,Mt&&Zt){ct.length>0&&_t++;let xt=lt(Pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,Wt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(dt){Mt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Pt[xt].width,Pt[xt].height,vt,Lt,Pt[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,Wt,Pt[xt].width,Pt[xt].height,0,vt,Lt,Pt[xt].data);for(let Dt=0;Dt<ct.length;Dt++){let Rt=ct[Dt].image[xt].image;Mt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Dt+1,0,0,Rt.width,Rt.height,vt,Lt,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Dt+1,Wt,Rt.width,Rt.height,0,vt,Lt,Rt.data)}}else{Mt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,vt,Lt,Pt[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,Wt,vt,Lt,Pt[xt]);for(let Dt=0;Dt<ct.length;Dt++){let ht=ct[Dt];Mt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Dt+1,0,0,vt,Lt,ht.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Dt+1,Wt,vt,Lt,ht.image[xt])}}}m(S)&&d(i.TEXTURE_CUBE_MAP),U.__version=et.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function ft(P,S,B,Z,et,U){let nt=r.convert(B.format,B.colorSpace),at=r.convert(B.type),mt=y(B.internalFormat,nt,at,B.colorSpace),Ct=n.get(S),dt=n.get(B);if(dt.__renderTarget=S,!Ct.__hasExternalTextures){let Pt=Math.max(1,S.width>>U),Nt=Math.max(1,S.height>>U);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,U,mt,Pt,Nt,S.depth,0,nt,at,null):e.texImage2D(et,U,mt,Pt,Nt,0,nt,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),it(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,et,dt.__webglTexture,0,G(S)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,et,dt.__webglTexture,U),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(P,S,B){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let Z=S.depthTexture,et=Z&&Z.isDepthTexture?Z.type:null,U=x(S.stencilBuffer,et),nt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=G(S);it(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,U,S.width,S.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,U,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,U,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,P)}else{let Z=S.textures;for(let et=0;et<Z.length;et++){let U=Z[et],nt=r.convert(U.format,U.colorSpace),at=r.convert(U.type),mt=y(U.internalFormat,nt,at,U.colorSpace),Ct=G(S);B&&it(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,mt,S.width,S.height):it(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct,mt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,mt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(S.depthTexture);Z.__renderTarget=S,(!Z.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),K(S.depthTexture,0);let et=Z.__webglTexture,U=G(S);if(S.depthTexture.format===$i)it(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(S.depthTexture.format===ns)it(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function pt(P){let S=n.get(P),B=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let Z=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Z){let et=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Z.removeEventListener("dispose",et)};Z.addEventListener("dispose",et),S.__depthDisposeCallback=et}S.__boundDepthTexture=Z}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");wt(S.__webglFramebuffer,P)}else if(B){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]===void 0)S.__webglDepthbuffer[Z]=i.createRenderbuffer(),ut(S.__webglDepthbuffer[Z],P,!1);else{let et=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=S.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,U),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,U)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ut(S.__webglDepthbuffer,P,!1);else{let Z=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function St(P,S,B){let Z=n.get(P);S!==void 0&&ft(Z.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&pt(P)}function At(P){let S=P.texture,B=n.get(P),Z=n.get(S);P.addEventListener("dispose",R);let et=P.textures,U=P.isWebGLCubeRenderTarget===!0,nt=et.length>1;if(nt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=S.version,o.memory.textures++),U){B.__webglFramebuffer=[];for(let at=0;at<6;at++)if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[at]=[];for(let mt=0;mt<S.mipmaps.length;mt++)B.__webglFramebuffer[at][mt]=i.createFramebuffer()}else B.__webglFramebuffer[at]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let at=0;at<S.mipmaps.length;at++)B.__webglFramebuffer[at]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(nt)for(let at=0,mt=et.length;at<mt;at++){let Ct=n.get(et[at]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&it(P)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let at=0;at<et.length;at++){let mt=et[at];B.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[at]);let Ct=r.convert(mt.format,mt.colorSpace),dt=r.convert(mt.type),Pt=y(mt.internalFormat,Ct,dt,mt.colorSpace,P.isXRRenderTarget===!0),Nt=G(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,Pt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,B.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(B.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(U){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),bt(i.TEXTURE_CUBE_MAP,S);for(let at=0;at<6;at++)if(S.mipmaps&&S.mipmaps.length>0)for(let mt=0;mt<S.mipmaps.length;mt++)ft(B.__webglFramebuffer[at][mt],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,mt);else ft(B.__webglFramebuffer[at],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);m(S)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(nt){for(let at=0,mt=et.length;at<mt;at++){let Ct=et[at],dt=n.get(Ct);e.bindTexture(i.TEXTURE_2D,dt.__webglTexture),bt(i.TEXTURE_2D,Ct),ft(B.__webglFramebuffer,P,Ct,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,0),m(Ct)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(at=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,Z.__webglTexture),bt(at,S),S.mipmaps&&S.mipmaps.length>0)for(let mt=0;mt<S.mipmaps.length;mt++)ft(B.__webglFramebuffer[mt],P,S,i.COLOR_ATTACHMENT0,at,mt);else ft(B.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,at,0);m(S)&&d(at),e.unbindTexture()}P.depthBuffer&&pt(P)}function L(P){let S=P.textures;for(let B=0,Z=S.length;B<Z;B++){let et=S[B];if(m(et)){let U=_(P),nt=n.get(et).__webglTexture;e.bindTexture(U,nt),d(U),e.unbindTexture()}}}let F=[],A=[];function X(P){if(P.samples>0){if(it(P)===!1){let S=P.textures,B=P.width,Z=P.height,et=i.COLOR_BUFFER_BIT,U=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=n.get(P),at=S.length>1;if(at)for(let mt=0;mt<S.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,nt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,nt.__webglFramebuffer);for(let mt=0;mt<S.length;mt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,nt.__webglColorRenderbuffer[mt]);let Ct=n.get(S[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ct,0)}i.blitFramebuffer(0,0,B,Z,0,0,B,Z,et,i.NEAREST),c===!0&&(F.length=0,A.length=0,F.push(i.COLOR_ATTACHMENT0+mt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(F.push(U),A.push(U),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,A)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,F))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let mt=0;mt<S.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,nt.__webglColorRenderbuffer[mt]);let Ct=n.get(S[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,Ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,nt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function G(P){return Math.min(s.maxSamples,P.samples)}function it(P){let S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Q(P){let S=o.render.frame;u.get(P)!==S&&(u.set(P,S),P.update())}function yt(P,S){let B=P.colorSpace,Z=P.format,et=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||B!==ls&&B!==Kn&&(ne.getTransfer(B)===he?(Z!==gn||et!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),S}function lt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=z,this.setTexture2D=K,this.setTexture2DArray=I,this.setTexture3D=V,this.setTextureCube=N,this.rebindTextures=St,this.setupRenderTarget=At,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=X,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=it}function $g(i,t){function e(n,s=Kn){let r,o=ne.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===yc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_c)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ih)return i.BYTE;if(n===sh)return i.SHORT;if(n===Ls)return i.UNSIGNED_SHORT;if(n===vc)return i.INT;if(n===_i)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===Vs)return i.HALF_FLOAT;if(n===oh)return i.ALPHA;if(n===ah)return i.RGB;if(n===gn)return i.RGBA;if(n===ch)return i.LUMINANCE;if(n===lh)return i.LUMINANCE_ALPHA;if(n===$i)return i.DEPTH_COMPONENT;if(n===ns)return i.DEPTH_STENCIL;if(n===hh)return i.RED;if(n===bc)return i.RED_INTEGER;if(n===uh)return i.RG;if(n===Mc)return i.RG_INTEGER;if(n===Sc)return i.RGBA_INTEGER;if(n===Mr||n===Sr||n===wr||n===Ar)if(o===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===la||n===ha||n===ua||n===fa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===la)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ha)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ua)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===da||n===pa||n===ma)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===da||n===pa)return o===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ma)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ga||n===xa||n===va||n===ya||n===_a||n===ba||n===Ma||n===Sa||n===wa||n===Aa||n===Ta||n===Ea||n===Ca||n===Ra)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ga)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===va)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ya)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_a)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ba)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ma)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Aa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ta)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ea)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ca)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ra)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tr||n===Pa||n===Ia)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Tr)return o===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ia)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fh||n===La||n===Da||n===Ua)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ua)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ka=class extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},xn=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jg={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),d=this._getHandJoint(l,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],p=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&p>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new xn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Kg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jg=`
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

}`,ja=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new nn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fe({vertexShader:Kg,fragmentShader:jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new rs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qa=class extends ei{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,p=null,f=null,g=null,v=new ja,m=e.getContextAttributes(),d=null,_=null,y=[],x=[],T=new Ft,w=null,R=new Ue;R.viewport=new we;let D=new Ue;D.viewport=new we;let b=[R,D],M=new Ka,E=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let j=y[k];return j===void 0&&(j=new Cs,y[k]=j),j.getTargetRaySpace()},this.getControllerGrip=function(k){let j=y[k];return j===void 0&&(j=new Cs,y[k]=j),j.getGripSpace()},this.getHand=function(k){let j=y[k];return j===void 0&&(j=new Cs,y[k]=j),j.getHandSpace()};function O(k){let j=x.indexOf(k.inputSource);if(j===-1)return;let ft=y[j];ft!==void 0&&(ft.update(k.inputSource,k.frame,l||o),ft.dispatchEvent({type:k.type,data:k.inputSource}))}function W(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",K);for(let k=0;k<y.length;k++){let j=x[k];j!==null&&(x[k]=null,y[k].disconnect(j))}E=null,z=null,v.reset(),t.setRenderTarget(d),f=null,p=null,h=null,s=null,_=null,gt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",W),s.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){let j={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new kn(f.framebufferWidth,f.framebufferHeight,{format:gn,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let j=null,ft=null,ut=null;m.depth&&(ut=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=m.stencil?ns:$i,ft=m.stencil?es:_i);let wt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};h=new XRWebGLBinding(s,e),p=h.createProjectionLayer(wt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),_=new kn(p.textureWidth,p.textureHeight,{format:gn,type:Bn,depthTexture:new kr(p.textureWidth,p.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),gt.setContext(s),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function K(k){for(let j=0;j<k.removed.length;j++){let ft=k.removed[j],ut=x.indexOf(ft);ut>=0&&(x[ut]=null,y[ut].disconnect(ft))}for(let j=0;j<k.added.length;j++){let ft=k.added[j],ut=x.indexOf(ft);if(ut===-1){for(let pt=0;pt<y.length;pt++)if(pt>=x.length){x.push(ft),ut=pt;break}else if(x[pt]===null){x[pt]=ft,ut=pt;break}if(ut===-1)break}let wt=y[ut];wt&&wt.connect(ft)}}let I=new q,V=new q;function N(k,j,ft){I.setFromMatrixPosition(j.matrixWorld),V.setFromMatrixPosition(ft.matrixWorld);let ut=I.distanceTo(V),wt=j.projectionMatrix.elements,pt=ft.projectionMatrix.elements,St=wt[14]/(wt[10]-1),At=wt[14]/(wt[10]+1),L=(wt[9]+1)/wt[5],F=(wt[9]-1)/wt[5],A=(wt[8]-1)/wt[0],X=(pt[8]+1)/pt[0],G=St*A,it=St*X,Q=ut/(-A+X),yt=Q*-A;if(j.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(yt),k.translateZ(Q),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),wt[10]===-1)k.projectionMatrix.copy(j.projectionMatrix),k.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let lt=St+Q,P=At+Q,S=G-yt,B=it+(ut-yt),Z=L*At/P*lt,et=F*At/P*lt;k.projectionMatrix.makePerspective(S,B,Z,et,lt,P),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function Y(k,j){j===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(j.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let j=k.near,ft=k.far;v.texture!==null&&(v.depthNear>0&&(j=v.depthNear),v.depthFar>0&&(ft=v.depthFar)),M.near=D.near=R.near=j,M.far=D.far=R.far=ft,(E!==M.near||z!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),E=M.near,z=M.far),R.layers.mask=k.layers.mask|2,D.layers.mask=k.layers.mask|4,M.layers.mask=R.layers.mask|D.layers.mask;let ut=k.parent,wt=M.cameras;Y(M,ut);for(let pt=0;pt<wt.length;pt++)Y(wt[pt],ut);wt.length===2?N(M,R,D):M.projectionMatrix.copy(R.projectionMatrix),tt(k,M,ut)};function tt(k,j,ft){ft===null?k.matrix.copy(j.matrixWorld):(k.matrix.copy(ft.matrixWorld),k.matrix.invert(),k.matrix.multiply(j.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(j.projectionMatrix),k.projectionMatrixInverse.copy(j.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Fa*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function(k){c=k,p!==null&&(p.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let ot=null;function bt(k,j){if(u=j.getViewerPose(l||o),g=j,u!==null){let ft=u.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let ut=!1;ft.length!==M.cameras.length&&(M.cameras.length=0,ut=!0);for(let pt=0;pt<ft.length;pt++){let St=ft[pt],At=null;if(f!==null)At=f.getViewport(St);else{let F=h.getViewSubImage(p,St);At=F.viewport,pt===0&&(t.setRenderTargetTextures(_,F.colorTexture,p.ignoreDepthValues?void 0:F.depthStencilTexture),t.setRenderTarget(_))}let L=b[pt];L===void 0&&(L=new Ue,L.layers.enable(pt),L.viewport=new we,b[pt]=L),L.matrix.fromArray(St.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(St.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(At.x,At.y,At.width,At.height),pt===0&&(M.matrix.copy(L.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ut===!0&&M.cameras.push(L)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")){let pt=h.getDepthInformation(ft[0]);pt&&pt.isValid&&pt.texture&&v.init(t,pt,s.renderState)}}for(let ft=0;ft<y.length;ft++){let ut=x[ft],wt=y[ft];ut!==null&&wt!==void 0&&wt.update(ut,j,l||o)}ot&&ot(k,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let gt=new xh;gt.setAnimationLoop(bt),this.setAnimationLoop=function(k){ot=k},this.dispose=function(){}}},di=new yn,Qg=new ge;function t0(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,gh(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,_,y,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),h(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&f(m,d,x)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,_,y):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Je&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Je&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let _=t.get(d),y=_.envMap,x=_.envMapRotation;y&&(m.envMap.value=y,di.copy(x),di.x*=-1,di.y*=-1,di.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),m.envMapRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(di)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,_,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=y*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Je&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let _=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function e0(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){let x=y.program;n.uniformBlockBinding(_,x)}function l(_,y){let x=s[_.id];x===void 0&&(g(_),x=u(_),s[_.id]=x,_.addEventListener("dispose",m));let T=y.program;n.updateUBOMapping(_,T);let w=t.render.frame;r[_.id]!==w&&(p(_),r[_.id]=w)}function u(_){let y=h();_.__bindingPointIndex=y;let x=i.createBuffer(),T=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){let y=s[_.id],x=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,R=x.length;w<R;w++){let D=Array.isArray(x[w])?x[w]:[x[w]];for(let b=0,M=D.length;b<M;b++){let E=D[b];if(f(E,w,b,T)===!0){let z=E.__offset,O=Array.isArray(E.value)?E.value:[E.value],W=0;for(let K=0;K<O.length;K++){let I=O[K],V=v(I);typeof I=="number"||typeof I=="boolean"?(E.__data[0]=I,i.bufferSubData(i.UNIFORM_BUFFER,z+W,E.__data)):I.isMatrix3?(E.__data[0]=I.elements[0],E.__data[1]=I.elements[1],E.__data[2]=I.elements[2],E.__data[3]=0,E.__data[4]=I.elements[3],E.__data[5]=I.elements[4],E.__data[6]=I.elements[5],E.__data[7]=0,E.__data[8]=I.elements[6],E.__data[9]=I.elements[7],E.__data[10]=I.elements[8],E.__data[11]=0):(I.toArray(E.__data,W),W+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,y,x,T){let w=_.value,R=y+"_"+x;if(T[R]===void 0)return typeof w=="number"||typeof w=="boolean"?T[R]=w:T[R]=w.clone(),!0;{let D=T[R];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return T[R]=w,!0}else if(D.equals(w)===!1)return D.copy(w),!0}return!1}function g(_){let y=_.uniforms,x=0,T=16;for(let R=0,D=y.length;R<D;R++){let b=Array.isArray(y[R])?y[R]:[y[R]];for(let M=0,E=b.length;M<E;M++){let z=b[M],O=Array.isArray(z.value)?z.value:[z.value];for(let W=0,K=O.length;W<K;W++){let I=O[W],V=v(I),N=x%T,Y=N%V.boundary,tt=N+Y;x+=Y,tt!==0&&T-tt<V.storage&&(x+=T-tt),z.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=x,x+=V.storage}}}let w=x%T;return w>0&&(x+=T-w),_.__size=x,_.__cache={},this}function v(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var os=class{constructor(t={}){let{canvas:e=rf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,_=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=an,this.toneMapping=Qn,this.toneMappingExposure=1;let x=this,T=!1,w=0,R=0,D=null,b=-1,M=null,E=new we,z=new we,O=null,W=new ce(0),K=0,I=e.width,V=e.height,N=1,Y=null,tt=null,ot=new we(0,0,I,V),bt=new we(0,0,I,V),gt=!1,k=new zr,j=!1,ft=!1,ut=new ge,wt=new ge,pt=new q,St=new we,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},L=!1;function F(){return D===null?N:1}let A=n;function X(C,$){return e.getContext(C,$)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${xc}`),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",ht,!1),A===null){let $="webgl2";if(A=X($,C),A===null)throw X($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let G,it,Q,yt,lt,P,S,B,Z,et,U,nt,at,mt,Ct,dt,Pt,Nt,vt,Lt,Wt,Mt,Zt,H;function _t(){G=new xm(A),G.init(),Mt=new $g(A,G),it=new um(A,G,t,Mt),Q=new qg(A,G),it.reverseDepthBuffer&&p&&Q.buffers.depth.setReversed(!0),yt=new _m(A),lt=new Dg,P=new Zg(A,G,Q,lt,it,Mt,yt),S=new dm(x),B=new gm(x),Z=new Ef(A),Zt=new lm(A,Z),et=new vm(A,Z,yt,Zt),U=new Mm(A,et,Z,yt),vt=new bm(A,it,P),dt=new fm(lt),nt=new Lg(x,S,B,G,it,Zt,dt),at=new t0(x,lt),mt=new Ng,Ct=new Vg(G),Nt=new cm(x,S,B,Q,U,f,c),Pt=new Wg(x,U,it),H=new e0(A,yt,it,Q),Lt=new hm(A,G,yt),Wt=new ym(A,G,yt),yt.programs=nt.programs,x.capabilities=it,x.extensions=G,x.properties=lt,x.renderLists=mt,x.shadowMap=Pt,x.state=Q,x.info=yt}_t();let ct=new Qa(x,A);this.xr=ct,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let C=G.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=G.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(C){C!==void 0&&(N=C,this.setSize(I,V,!1))},this.getSize=function(C){return C.set(I,V)},this.setSize=function(C,$,st=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=C,V=$,e.width=Math.floor(C*N),e.height=Math.floor($*N),st===!0&&(e.style.width=C+"px",e.style.height=$+"px"),this.setViewport(0,0,C,$)},this.getDrawingBufferSize=function(C){return C.set(I*N,V*N).floor()},this.setDrawingBufferSize=function(C,$,st){I=C,V=$,N=st,e.width=Math.floor(C*st),e.height=Math.floor($*st),this.setViewport(0,0,C,$)},this.getCurrentViewport=function(C){return C.copy(E)},this.getViewport=function(C){return C.copy(ot)},this.setViewport=function(C,$,st,rt){C.isVector4?ot.set(C.x,C.y,C.z,C.w):ot.set(C,$,st,rt),Q.viewport(E.copy(ot).multiplyScalar(N).round())},this.getScissor=function(C){return C.copy(bt)},this.setScissor=function(C,$,st,rt){C.isVector4?bt.set(C.x,C.y,C.z,C.w):bt.set(C,$,st,rt),Q.scissor(z.copy(bt).multiplyScalar(N).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(C){Q.setScissorTest(gt=C)},this.setOpaqueSort=function(C){Y=C},this.setTransparentSort=function(C){tt=C},this.getClearColor=function(C){return C.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(C=!0,$=!0,st=!0){let rt=0;if(C){let J=!1;if(D!==null){let Et=D.texture.format;J=Et===Sc||Et===Mc||Et===bc}if(J){let Et=D.texture.type,Ot=Et===Bn||Et===_i||Et===Ls||Et===es||Et===yc||Et===_c,Bt=Nt.getClearColor(),kt=Nt.getClearAlpha(),Yt=Bt.r,$t=Bt.g,Vt=Bt.b;Ot?(g[0]=Yt,g[1]=$t,g[2]=Vt,g[3]=kt,A.clearBufferuiv(A.COLOR,0,g)):(v[0]=Yt,v[1]=$t,v[2]=Vt,v[3]=kt,A.clearBufferiv(A.COLOR,0,v))}else rt|=A.COLOR_BUFFER_BIT}$&&(rt|=A.DEPTH_BUFFER_BIT),st&&(rt|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),mt.dispose(),Ct.dispose(),lt.dispose(),S.dispose(),B.dispose(),U.dispose(),Zt.dispose(),H.dispose(),nt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",le),ct.removeEventListener("sessionend",ve),Se.stop()};function xt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let C=yt.autoReset,$=Pt.enabled,st=Pt.autoUpdate,rt=Pt.needsUpdate,J=Pt.type;_t(),yt.autoReset=C,Pt.enabled=$,Pt.autoUpdate=st,Pt.needsUpdate=rt,Pt.type=J}function ht(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Rt(C){let $=C.target;$.removeEventListener("dispose",Rt),Gt($)}function Gt(C){Xt(C),lt.remove(C)}function Xt(C){let $=lt.get(C).programs;$!==void 0&&($.forEach(function(st){nt.releaseProgram(st)}),C.isShaderMaterial&&nt.releaseShaderCache(C))}this.renderBufferDirect=function(C,$,st,rt,J,Et){$===null&&($=At);let Ot=J.isMesh&&J.matrixWorld.determinant()<0,Bt=fu(C,$,st,rt,J);Q.setMaterial(rt,Ot);let kt=st.index,Yt=1;if(rt.wireframe===!0){if(kt=et.getWireframeAttribute(st),kt===void 0)return;Yt=2}let $t=st.drawRange,Vt=st.attributes.position,se=$t.start*Yt,fe=($t.start+$t.count)*Yt;Et!==null&&(se=Math.max(se,Et.start*Yt),fe=Math.min(fe,(Et.start+Et.count)*Yt)),kt!==null?(se=Math.max(se,0),fe=Math.min(fe,kt.count)):Vt!=null&&(se=Math.max(se,0),fe=Math.min(fe,Vt.count));let pe=fe-se;if(pe<0||pe===1/0)return;Zt.setup(J,rt,Bt,st,kt);let Ze,oe=Lt;if(kt!==null&&(Ze=Z.get(kt),oe=Wt,oe.setIndex(Ze)),J.isMesh)rt.wireframe===!0?(Q.setLineWidth(rt.wireframeLinewidth*F()),oe.setMode(A.LINES)):oe.setMode(A.TRIANGLES);else if(J.isLine){let Ht=rt.linewidth;Ht===void 0&&(Ht=1),Q.setLineWidth(Ht*F()),J.isLineSegments?oe.setMode(A.LINES):J.isLineLoop?oe.setMode(A.LINE_LOOP):oe.setMode(A.LINE_STRIP)}else J.isPoints?oe.setMode(A.POINTS):J.isSprite&&oe.setMode(A.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)oe.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(G.get("WEBGL_multi_draw"))oe.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Ht=J._multiDrawStarts,Cn=J._multiDrawCounts,ae=J._multiDrawCount,fn=kt?Z.get(kt).bytesPerElement:1,Ii=lt.get(rt).currentProgram.getUniforms();for(let je=0;je<ae;je++)Ii.setValue(A,"_gl_DrawID",je),oe.render(Ht[je]/fn,Cn[je])}else if(J.isInstancedMesh)oe.renderInstances(se,pe,J.count);else if(st.isInstancedBufferGeometry){let Ht=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Cn=Math.min(st.instanceCount,Ht);oe.renderInstances(se,pe,Cn)}else oe.render(se,pe)};function zt(C,$,st){C.transparent===!0&&C.side===cn&&C.forceSinglePass===!1?(C.side=Je,C.needsUpdate=!0,Mn(C,$,st),C.side=ti,C.needsUpdate=!0,Mn(C,$,st),C.side=cn):Mn(C,$,st)}this.compile=function(C,$,st=null){st===null&&(st=C),d=Ct.get(st),d.init($),y.push(d),st.traverseVisible(function(J){J.isLight&&J.layers.test($.layers)&&(d.pushLight(J),J.castShadow&&d.pushShadow(J))}),C!==st&&C.traverseVisible(function(J){J.isLight&&J.layers.test($.layers)&&(d.pushLight(J),J.castShadow&&d.pushShadow(J))}),d.setupLights();let rt=new Set;return C.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Et=J.material;if(Et)if(Array.isArray(Et))for(let Ot=0;Ot<Et.length;Ot++){let Bt=Et[Ot];zt(Bt,st,J),rt.add(Bt)}else zt(Et,st,J),rt.add(Et)}),y.pop(),d=null,rt},this.compileAsync=function(C,$,st=null){let rt=this.compile(C,$,st);return new Promise(J=>{function Et(){if(rt.forEach(function(Ot){lt.get(Ot).currentProgram.isReady()&&rt.delete(Ot)}),rt.size===0){J(C);return}setTimeout(Et,10)}G.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let te=null;function jt(C){te&&te(C)}function le(){Se.stop()}function ve(){Se.start()}let Se=new xh;Se.setAnimationLoop(jt),typeof self<"u"&&Se.setContext(self),this.setAnimationLoop=function(C){te=C,ct.setAnimationLoop(C),C===null?Se.stop():Se.start()},ct.addEventListener("sessionstart",le),ct.addEventListener("sessionend",ve),this.render=function(C,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera($),$=ct.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,$,D),d=Ct.get(C,y.length),d.init($),y.push(d),wt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),k.setFromProjectionMatrix(wt),ft=this.localClippingEnabled,j=dt.init(this.clippingPlanes,ft),m=mt.get(C,_.length),m.init(),_.push(m),ct.enabled===!0&&ct.isPresenting===!0){let Et=x.xr.getDepthSensingMesh();Et!==null&&Ke(Et,$,-1/0,x.sortObjects)}Ke(C,$,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(Y,tt),L=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,L&&Nt.addToRenderList(m,C),this.info.render.frame++,j===!0&&dt.beginShadows();let st=d.state.shadowsArray;Pt.render(st,C,$),j===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();let rt=m.opaque,J=m.transmissive;if(d.setupLights(),$.isArrayCamera){let Et=$.cameras;if(J.length>0)for(let Ot=0,Bt=Et.length;Ot<Bt;Ot++){let kt=Et[Ot];Tn(rt,J,C,kt)}L&&Nt.render(C);for(let Ot=0,Bt=Et.length;Ot<Bt;Ot++){let kt=Et[Ot];Ye(m,C,kt,kt.viewport)}}else J.length>0&&Tn(rt,J,C,$),L&&Nt.render(C),Ye(m,C,$);D!==null&&(P.updateMultisampleRenderTarget(D),P.updateRenderTargetMipmap(D)),C.isScene===!0&&C.onAfterRender(x,C,$),Zt.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(d=y[y.length-1],j===!0&&dt.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Ke(C,$,st,rt){if(C.visible===!1)return;if(C.layers.test($.layers)){if(C.isGroup)st=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update($);else if(C.isLight)d.pushLight(C),C.castShadow&&d.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||k.intersectsSprite(C)){rt&&St.setFromMatrixPosition(C.matrixWorld).applyMatrix4(wt);let Ot=U.update(C),Bt=C.material;Bt.visible&&m.push(C,Ot,Bt,st,St.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||k.intersectsObject(C))){let Ot=U.update(C),Bt=C.material;if(rt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),St.copy(C.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),St.copy(Ot.boundingSphere.center)),St.applyMatrix4(C.matrixWorld).applyMatrix4(wt)),Array.isArray(Bt)){let kt=Ot.groups;for(let Yt=0,$t=kt.length;Yt<$t;Yt++){let Vt=kt[Yt],se=Bt[Vt.materialIndex];se&&se.visible&&m.push(C,Ot,se,st,St.z,Vt)}}else Bt.visible&&m.push(C,Ot,Bt,st,St.z,null)}}let Et=C.children;for(let Ot=0,Bt=Et.length;Ot<Bt;Ot++)Ke(Et[Ot],$,st,rt)}function Ye(C,$,st,rt){let J=C.opaque,Et=C.transmissive,Ot=C.transparent;d.setupLightsView(st),j===!0&&dt.setGlobalState(x.clippingPlanes,st),rt&&Q.viewport(E.copy(rt)),J.length>0&&En(J,$,st),Et.length>0&&En(Et,$,st),Ot.length>0&&En(Ot,$,st),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Tn(C,$,st,rt){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[rt.id]===void 0&&(d.state.transmissionRenderTarget[rt.id]=new kn(1,1,{generateMipmaps:!0,type:G.has("EXT_color_buffer_half_float")||G.has("EXT_color_buffer_float")?Vs:Bn,minFilter:yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let Et=d.state.transmissionRenderTarget[rt.id],Ot=rt.viewport||E;Et.setSize(Ot.z,Ot.w);let Bt=x.getRenderTarget();x.setRenderTarget(Et),x.getClearColor(W),K=x.getClearAlpha(),K<1&&x.setClearColor(16777215,.5),x.clear(),L&&Nt.render(st);let kt=x.toneMapping;x.toneMapping=Qn;let Yt=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),d.setupLightsView(rt),j===!0&&dt.setGlobalState(x.clippingPlanes,rt),En(C,st,rt),P.updateMultisampleRenderTarget(Et),P.updateRenderTargetMipmap(Et),G.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Vt=0,se=$.length;Vt<se;Vt++){let fe=$[Vt],pe=fe.object,Ze=fe.geometry,oe=fe.material,Ht=fe.group;if(oe.side===cn&&pe.layers.test(rt.layers)){let Cn=oe.side;oe.side=Je,oe.needsUpdate=!0,Hn(pe,st,rt,Ze,oe,Ht),oe.side=Cn,oe.needsUpdate=!0,$t=!0}}$t===!0&&(P.updateMultisampleRenderTarget(Et),P.updateRenderTargetMipmap(Et))}x.setRenderTarget(Bt),x.setClearColor(W,K),Yt!==void 0&&(rt.viewport=Yt),x.toneMapping=kt}function En(C,$,st){let rt=$.isScene===!0?$.overrideMaterial:null;for(let J=0,Et=C.length;J<Et;J++){let Ot=C[J],Bt=Ot.object,kt=Ot.geometry,Yt=rt===null?Ot.material:rt,$t=Ot.group;Bt.layers.test(st.layers)&&Hn(Bt,$,st,kt,Yt,$t)}}function Hn(C,$,st,rt,J,Et){C.onBeforeRender(x,$,st,rt,J,Et),C.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),J.onBeforeRender(x,$,st,rt,C,Et),J.transparent===!0&&J.side===cn&&J.forceSinglePass===!1?(J.side=Je,J.needsUpdate=!0,x.renderBufferDirect(st,$,rt,J,C,Et),J.side=ti,J.needsUpdate=!0,x.renderBufferDirect(st,$,rt,J,C,Et),J.side=cn):x.renderBufferDirect(st,$,rt,J,C,Et),C.onAfterRender(x,$,st,rt,J,Et)}function Mn(C,$,st){$.isScene!==!0&&($=At);let rt=lt.get(C),J=d.state.lights,Et=d.state.shadowsArray,Ot=J.state.version,Bt=nt.getParameters(C,J.state,Et,$,st),kt=nt.getProgramCacheKey(Bt),Yt=rt.programs;rt.environment=C.isMeshStandardMaterial?$.environment:null,rt.fog=$.fog,rt.envMap=(C.isMeshStandardMaterial?B:S).get(C.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&C.envMap===null?$.environmentRotation:C.envMapRotation,Yt===void 0&&(C.addEventListener("dispose",Rt),Yt=new Map,rt.programs=Yt);let $t=Yt.get(kt);if($t!==void 0){if(rt.currentProgram===$t&&rt.lightsStateVersion===Ot)return Xc(C,Bt),$t}else Bt.uniforms=nt.getUniforms(C),C.onBeforeCompile(Bt,x),$t=nt.acquireProgram(Bt,kt),Yt.set(kt,$t),rt.uniforms=Bt.uniforms;let Vt=rt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Vt.clippingPlanes=dt.uniform),Xc(C,Bt),rt.needsLights=pu(C),rt.lightsStateVersion=Ot,rt.needsLights&&(Vt.ambientLightColor.value=J.state.ambient,Vt.lightProbe.value=J.state.probe,Vt.directionalLights.value=J.state.directional,Vt.directionalLightShadows.value=J.state.directionalShadow,Vt.spotLights.value=J.state.spot,Vt.spotLightShadows.value=J.state.spotShadow,Vt.rectAreaLights.value=J.state.rectArea,Vt.ltc_1.value=J.state.rectAreaLTC1,Vt.ltc_2.value=J.state.rectAreaLTC2,Vt.pointLights.value=J.state.point,Vt.pointLightShadows.value=J.state.pointShadow,Vt.hemisphereLights.value=J.state.hemi,Vt.directionalShadowMap.value=J.state.directionalShadowMap,Vt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Vt.spotShadowMap.value=J.state.spotShadowMap,Vt.spotLightMatrix.value=J.state.spotLightMatrix,Vt.spotLightMap.value=J.state.spotLightMap,Vt.pointShadowMap.value=J.state.pointShadowMap,Vt.pointShadowMatrix.value=J.state.pointShadowMatrix),rt.currentProgram=$t,rt.uniformsList=null,$t}function go(C){if(C.uniformsList===null){let $=C.currentProgram.getUniforms();C.uniformsList=Ki.seqWithValue($.seq,C.uniforms)}return C.uniformsList}function Xc(C,$){let st=lt.get(C);st.outputColorSpace=$.outputColorSpace,st.batching=$.batching,st.batchingColor=$.batchingColor,st.instancing=$.instancing,st.instancingColor=$.instancingColor,st.instancingMorph=$.instancingMorph,st.skinning=$.skinning,st.morphTargets=$.morphTargets,st.morphNormals=$.morphNormals,st.morphColors=$.morphColors,st.morphTargetsCount=$.morphTargetsCount,st.numClippingPlanes=$.numClippingPlanes,st.numIntersection=$.numClipIntersection,st.vertexAlphas=$.vertexAlphas,st.vertexTangents=$.vertexTangents,st.toneMapping=$.toneMapping}function fu(C,$,st,rt,J){$.isScene!==!0&&($=At),P.resetTextureUnits();let Et=$.fog,Ot=rt.isMeshStandardMaterial?$.environment:null,Bt=D===null?x.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ls,kt=(rt.isMeshStandardMaterial?B:S).get(rt.envMap||Ot),Yt=rt.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,$t=!!st.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Vt=!!st.morphAttributes.position,se=!!st.morphAttributes.normal,fe=!!st.morphAttributes.color,pe=Qn;rt.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(pe=x.toneMapping);let Ze=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,oe=Ze!==void 0?Ze.length:0,Ht=lt.get(rt),Cn=d.state.lights;if(j===!0&&(ft===!0||C!==M)){let rn=C===M&&rt.id===b;dt.setState(rt,C,rn)}let ae=!1;rt.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==Cn.state.version||Ht.outputColorSpace!==Bt||J.isBatchedMesh&&Ht.batching===!1||!J.isBatchedMesh&&Ht.batching===!0||J.isBatchedMesh&&Ht.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Ht.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Ht.instancing===!1||!J.isInstancedMesh&&Ht.instancing===!0||J.isSkinnedMesh&&Ht.skinning===!1||!J.isSkinnedMesh&&Ht.skinning===!0||J.isInstancedMesh&&Ht.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ht.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ht.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ht.instancingMorph===!1&&J.morphTexture!==null||Ht.envMap!==kt||rt.fog===!0&&Ht.fog!==Et||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==dt.numPlanes||Ht.numIntersection!==dt.numIntersection)||Ht.vertexAlphas!==Yt||Ht.vertexTangents!==$t||Ht.morphTargets!==Vt||Ht.morphNormals!==se||Ht.morphColors!==fe||Ht.toneMapping!==pe||Ht.morphTargetsCount!==oe)&&(ae=!0):(ae=!0,Ht.__version=rt.version);let fn=Ht.currentProgram;ae===!0&&(fn=Mn(rt,$,J));let Ii=!1,je=!1,ys=!1,me=fn.getUniforms(),Sn=Ht.uniforms;if(Q.useProgram(fn.program)&&(Ii=!0,je=!0,ys=!0),rt.id!==b&&(b=rt.id,je=!0),Ii||M!==C){Q.buffers.depth.getReversed()?(ut.copy(C.projectionMatrix),af(ut),cf(ut),me.setValue(A,"projectionMatrix",ut)):me.setValue(A,"projectionMatrix",C.projectionMatrix),me.setValue(A,"viewMatrix",C.matrixWorldInverse);let Gn=me.map.cameraPosition;Gn!==void 0&&Gn.setValue(A,pt.setFromMatrixPosition(C.matrixWorld)),it.logarithmicDepthBuffer&&me.setValue(A,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&me.setValue(A,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,je=!0,ys=!0)}if(J.isSkinnedMesh){me.setOptional(A,J,"bindMatrix"),me.setOptional(A,J,"bindMatrixInverse");let rn=J.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),me.setValue(A,"boneTexture",rn.boneTexture,P))}J.isBatchedMesh&&(me.setOptional(A,J,"batchingTexture"),me.setValue(A,"batchingTexture",J._matricesTexture,P),me.setOptional(A,J,"batchingIdTexture"),me.setValue(A,"batchingIdTexture",J._indirectTexture,P),me.setOptional(A,J,"batchingColorTexture"),J._colorsTexture!==null&&me.setValue(A,"batchingColorTexture",J._colorsTexture,P));let _s=st.morphAttributes;if((_s.position!==void 0||_s.normal!==void 0||_s.color!==void 0)&&vt.update(J,st,fn),(je||Ht.receiveShadow!==J.receiveShadow)&&(Ht.receiveShadow=J.receiveShadow,me.setValue(A,"receiveShadow",J.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(Sn.envMap.value=kt,Sn.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&$.environment!==null&&(Sn.envMapIntensity.value=$.environmentIntensity),je&&(me.setValue(A,"toneMappingExposure",x.toneMappingExposure),Ht.needsLights&&du(Sn,ys),Et&&rt.fog===!0&&at.refreshFogUniforms(Sn,Et),at.refreshMaterialUniforms(Sn,rt,N,V,d.state.transmissionRenderTarget[C.id]),Ki.upload(A,go(Ht),Sn,P)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Ki.upload(A,go(Ht),Sn,P),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&me.setValue(A,"center",J.center),me.setValue(A,"modelViewMatrix",J.modelViewMatrix),me.setValue(A,"normalMatrix",J.normalMatrix),me.setValue(A,"modelMatrix",J.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){let rn=rt.uniformsGroups;for(let Gn=0,Wn=rn.length;Gn<Wn;Gn++){let qc=rn[Gn];H.update(qc,fn),H.bind(qc,fn)}}return fn}function du(C,$){C.ambientLightColor.needsUpdate=$,C.lightProbe.needsUpdate=$,C.directionalLights.needsUpdate=$,C.directionalLightShadows.needsUpdate=$,C.pointLights.needsUpdate=$,C.pointLightShadows.needsUpdate=$,C.spotLights.needsUpdate=$,C.spotLightShadows.needsUpdate=$,C.rectAreaLights.needsUpdate=$,C.hemisphereLights.needsUpdate=$}function pu(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(C,$,st){lt.get(C.texture).__webglTexture=$,lt.get(C.depthTexture).__webglTexture=st;let rt=lt.get(C);rt.__hasExternalTextures=!0,rt.__autoAllocateDepthBuffer=st===void 0,rt.__autoAllocateDepthBuffer||G.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),rt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,$){let st=lt.get(C);st.__webglFramebuffer=$,st.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(C,$=0,st=0){D=C,w=$,R=st;let rt=!0,J=null,Et=!1,Ot=!1;if(C){let kt=lt.get(C);if(kt.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(A.FRAMEBUFFER,null),rt=!1;else if(kt.__webglFramebuffer===void 0)P.setupRenderTarget(C);else if(kt.__hasExternalTextures)P.rebindTextures(C,lt.get(C.texture).__webglTexture,lt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Vt=C.depthTexture;if(kt.__boundDepthTexture!==Vt){if(Vt!==null&&lt.has(Vt)&&(C.width!==Vt.image.width||C.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(C)}}let Yt=C.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Ot=!0);let $t=lt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($t[$])?J=$t[$][st]:J=$t[$],Et=!0):C.samples>0&&P.useMultisampledRTT(C)===!1?J=lt.get(C).__webglMultisampledFramebuffer:Array.isArray($t)?J=$t[st]:J=$t,E.copy(C.viewport),z.copy(C.scissor),O=C.scissorTest}else E.copy(ot).multiplyScalar(N).floor(),z.copy(bt).multiplyScalar(N).floor(),O=gt;if(Q.bindFramebuffer(A.FRAMEBUFFER,J)&&rt&&Q.drawBuffers(C,J),Q.viewport(E),Q.scissor(z),Q.setScissorTest(O),Et){let kt=lt.get(C.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+$,kt.__webglTexture,st)}else if(Ot){let kt=lt.get(C.texture),Yt=$||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,kt.__webglTexture,st||0,Yt)}b=-1},this.readRenderTargetPixels=function(C,$,st,rt,J,Et,Ot){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=lt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ot!==void 0&&(Bt=Bt[Ot]),Bt){Q.bindFramebuffer(A.FRAMEBUFFER,Bt);try{let kt=C.texture,Yt=kt.format,$t=kt.type;if(!it.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=C.width-rt&&st>=0&&st<=C.height-J&&A.readPixels($,st,rt,J,Mt.convert(Yt),Mt.convert($t),Et)}finally{let kt=D!==null?lt.get(D).__webglFramebuffer:null;Q.bindFramebuffer(A.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(C,$,st,rt,J,Et,Ot){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=lt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ot!==void 0&&(Bt=Bt[Ot]),Bt){let kt=C.texture,Yt=kt.format,$t=kt.type;if(!it.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=C.width-rt&&st>=0&&st<=C.height-J){Q.bindFramebuffer(A.FRAMEBUFFER,Bt);let Vt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Vt),A.bufferData(A.PIXEL_PACK_BUFFER,Et.byteLength,A.STREAM_READ),A.readPixels($,st,rt,J,Mt.convert(Yt),Mt.convert($t),0);let se=D!==null?lt.get(D).__webglFramebuffer:null;Q.bindFramebuffer(A.FRAMEBUFFER,se);let fe=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await of(A,fe,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Vt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,Et),A.deleteBuffer(Vt),A.deleteSync(fe),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,$=null,st=0){C.isTexture!==!0&&(Ts("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,C=arguments[1]);let rt=Math.pow(2,-st),J=Math.floor(C.image.width*rt),Et=Math.floor(C.image.height*rt),Ot=$!==null?$.x:0,Bt=$!==null?$.y:0;P.setTexture2D(C,0),A.copyTexSubImage2D(A.TEXTURE_2D,st,0,0,Ot,Bt,J,Et),Q.unbindTexture()},this.copyTextureToTexture=function(C,$,st=null,rt=null,J=0){C.isTexture!==!0&&(Ts("WebGLRenderer: copyTextureToTexture function signature has changed."),rt=arguments[0]||null,C=arguments[1],$=arguments[2],J=arguments[3]||0,st=null);let Et,Ot,Bt,kt,Yt,$t,Vt,se,fe,pe=C.isCompressedTexture?C.mipmaps[J]:C.image;st!==null?(Et=st.max.x-st.min.x,Ot=st.max.y-st.min.y,Bt=st.isBox3?st.max.z-st.min.z:1,kt=st.min.x,Yt=st.min.y,$t=st.isBox3?st.min.z:0):(Et=pe.width,Ot=pe.height,Bt=pe.depth||1,kt=0,Yt=0,$t=0),rt!==null?(Vt=rt.x,se=rt.y,fe=rt.z):(Vt=0,se=0,fe=0);let Ze=Mt.convert($.format),oe=Mt.convert($.type),Ht;$.isData3DTexture?(P.setTexture3D($,0),Ht=A.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(P.setTexture2DArray($,0),Ht=A.TEXTURE_2D_ARRAY):(P.setTexture2D($,0),Ht=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,$.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,$.unpackAlignment);let Cn=A.getParameter(A.UNPACK_ROW_LENGTH),ae=A.getParameter(A.UNPACK_IMAGE_HEIGHT),fn=A.getParameter(A.UNPACK_SKIP_PIXELS),Ii=A.getParameter(A.UNPACK_SKIP_ROWS),je=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,pe.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,pe.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,kt),A.pixelStorei(A.UNPACK_SKIP_ROWS,Yt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,$t);let ys=C.isDataArrayTexture||C.isData3DTexture,me=$.isDataArrayTexture||$.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let Sn=lt.get(C),_s=lt.get($),rn=lt.get(Sn.__renderTarget),Gn=lt.get(_s.__renderTarget);Q.bindFramebuffer(A.READ_FRAMEBUFFER,rn.__webglFramebuffer),Q.bindFramebuffer(A.DRAW_FRAMEBUFFER,Gn.__webglFramebuffer);for(let Wn=0;Wn<Bt;Wn++)ys&&A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,lt.get(C).__webglTexture,J,$t+Wn),C.isDepthTexture?(me&&A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,lt.get($).__webglTexture,J,fe+Wn),A.blitFramebuffer(kt,Yt,Et,Ot,Vt,se,Et,Ot,A.DEPTH_BUFFER_BIT,A.NEAREST)):me?A.copyTexSubImage3D(Ht,J,Vt,se,fe+Wn,kt,Yt,Et,Ot):A.copyTexSubImage2D(Ht,J,Vt,se,fe+Wn,kt,Yt,Et,Ot);Q.bindFramebuffer(A.READ_FRAMEBUFFER,null),Q.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else me?C.isDataTexture||C.isData3DTexture?A.texSubImage3D(Ht,J,Vt,se,fe,Et,Ot,Bt,Ze,oe,pe.data):$.isCompressedArrayTexture?A.compressedTexSubImage3D(Ht,J,Vt,se,fe,Et,Ot,Bt,Ze,pe.data):A.texSubImage3D(Ht,J,Vt,se,fe,Et,Ot,Bt,Ze,oe,pe):C.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,J,Vt,se,Et,Ot,Ze,oe,pe.data):C.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,J,Vt,se,pe.width,pe.height,Ze,pe.data):A.texSubImage2D(A.TEXTURE_2D,J,Vt,se,Et,Ot,Ze,oe,pe);A.pixelStorei(A.UNPACK_ROW_LENGTH,Cn),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ae),A.pixelStorei(A.UNPACK_SKIP_PIXELS,fn),A.pixelStorei(A.UNPACK_SKIP_ROWS,Ii),A.pixelStorei(A.UNPACK_SKIP_IMAGES,je),J===0&&$.generateMipmaps&&A.generateMipmap(Ht),Q.unbindTexture()},this.copyTextureToTexture3D=function(C,$,st=null,rt=null,J=0){return C.isTexture!==!0&&(Ts("WebGLRenderer: copyTextureToTexture3D function signature has changed."),st=arguments[0]||null,rt=arguments[1]||null,C=arguments[2],$=arguments[3],J=arguments[4]||0),Ts('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,$,st,rt,J)},this.initRenderTarget=function(C){lt.get(C).__webglFramebuffer===void 0&&P.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?P.setTextureCube(C,0):C.isData3DTexture?P.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?P.setTexture2DArray(C,0):P.setTexture2D(C,0),Q.unbindTexture()},this.resetState=function(){w=0,R=0,D=null,Q.reset(),Zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var as=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var An=class extends Ae{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Vr=class extends nn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],p=n[s+1]-u,f=(o-u)/p;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Ft:new q);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new q,s=[],r=[],o=[],a=new q,c=new ge;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new q)}r[0]=new q,o[0]=new q;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ge(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ge(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Fs=class extends ln{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=c-this.aX,f=l-this.aY;c=p*u-f*h+this.aX,l=p*h+f*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},tc=class extends Fs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ac(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let p=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;p*=u,f*=u,s(o,a,p,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var vr=new q,Yo=new Ac,Zo=new Ac,$o=new Ac,Mi=class extends ln{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new q){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(vr.subVectors(s[0],s[1]).add(s[0]),l=vr);let h=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(vr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=vr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Yo.initNonuniformCatmullRom(l.x,h.x,p.x,u.x,g,v,m),Zo.initNonuniformCatmullRom(l.y,h.y,p.y,u.y,g,v,m),$o.initNonuniformCatmullRom(l.z,h.z,p.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(Yo.initCatmullRom(l.x,h.x,p.x,u.x,this.tension),Zo.initCatmullRom(l.y,h.y,p.y,u.y,this.tension),$o.initCatmullRom(l.z,h.z,p.z,u.z,this.tension));return n.set(Yo.calc(c),Zo.calc(c),$o.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yl(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function n0(i,t){let e=1-i;return e*e*t}function i0(i,t){return 2*(1-i)*i*t}function s0(i,t){return i*i*t}function Rs(i,t,e,n){return n0(i,t)+i0(i,e)+s0(i,n)}function r0(i,t){let e=1-i;return e*e*e*t}function o0(i,t){let e=1-i;return 3*e*e*i*t}function a0(i,t){return 3*(1-i)*i*i*t}function c0(i,t){return i*i*i*t}function Ps(i,t,e,n,s){return r0(i,t)+o0(i,e)+a0(i,n)+c0(i,s)}var Hr=class extends ln{constructor(t=new Ft,e=new Ft,n=new Ft,s=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ps(t,s.x,r.x,o.x,a.x),Ps(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ec=class extends ln{constructor(t=new q,e=new q,n=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new q){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ps(t,s.x,r.x,o.x,a.x),Ps(t,s.y,r.y,o.y,a.y),Ps(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gr=class extends ln{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nc=class extends ln{constructor(t=new q,e=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wr=class extends ln{constructor(t=new Ft,e=new Ft,n=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Rs(t,s.x,r.x,o.x),Rs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xr=class extends ln{constructor(t=new q,e=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new q){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Rs(t,s.x,r.x,o.x),Rs(t,s.y,r.y,o.y),Rs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qr=class extends ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Yl(a,c.x,l.x,u.x,h.x),Yl(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ft().fromArray(s))}return this}},Yr=Object.freeze({__proto__:null,ArcCurve:tc,CatmullRomCurve3:Mi,CubicBezierCurve:Hr,CubicBezierCurve3:ec,EllipseCurve:Fs,LineCurve:Gr,LineCurve3:nc,QuadraticBezierCurve:Wr,QuadraticBezierCurve3:Xr,SplineCurve:qr}),ic=class extends ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yr[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Yr[s.type]().fromJSON(s))}return this}},Zr=class extends ic{constructor(t){super(),this.type="Path",this.currentPoint=new Ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Gr(this.currentPoint.clone(),new Ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Wr(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Hr(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s),new Ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new qr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Fs(t,e,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Os=class extends Zr{constructor(t){super(t),this.uuid=hs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Zr().fromJSON(s))}return this}},l0={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Mh(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,h,p,f;if(n&&(r=p0(i,t,r,e)),i.length>80*e){a=l=i[0],c=u=i[1];for(let g=e;g<s;g+=e)h=i[g],p=i[g+1],h<a&&(a=h),p<c&&(c=p),h>l&&(l=h),p>u&&(u=p);f=Math.max(l-a,u-c),f=f!==0?32767/f:0}return zs(r,o,e,a,c,f,0),o}};function Mh(i,t,e,n,s){let r,o;if(s===A0(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Zl(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Zl(r,i[r],i[r+1],o);return o&&so(o,o.next)&&(ks(o),o=o.next),o}function Si(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(so(e,e.next)||be(e.prev,e,e.next)===0)){if(ks(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function zs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&y0(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?u0(i,n,s,r):h0(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),ks(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=f0(Si(i),t,e),zs(i,t,e,n,s,r,2)):o===2&&d0(i,t,e,n,s,r):zs(Si(i),t,e,n,s,r,1);break}}}function h0(i){let t=i.prev,e=i,n=i.next;if(be(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=s<r?s<o?s:o:r<o?r:o,h=a<c?a<l?a:l:c<l?c:l,p=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=p&&g.y>=h&&g.y<=f&&Yi(s,a,r,c,o,l,g.x,g.y)&&be(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function u0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(be(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,p=o.y,f=a<c?a<l?a:l:c<l?c:l,g=u<h?u<p?u:p:h<p?h:p,v=a>c?a>l?a:l:c>l?c:l,m=u>h?u>p?u:p:h>p?h:p,d=sc(f,g,t,e,n),_=sc(v,m,t,e,n),y=i.prevZ,x=i.nextZ;for(;y&&y.z>=d&&x&&x.z<=_;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Yi(a,u,c,h,l,p,y.x,y.y)&&be(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Yi(a,u,c,h,l,p,x.x,x.y)&&be(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=d;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Yi(a,u,c,h,l,p,y.x,y.y)&&be(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=_;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Yi(a,u,c,h,l,p,x.x,x.y)&&be(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function f0(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!so(s,r)&&Sh(s,n,n.next,r)&&Bs(s,r)&&Bs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ks(n),ks(n.next),n=i=r),n=n.next}while(n!==i);return Si(n)}function d0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&M0(o,a)){let c=wh(o,a);o=Si(o,o.next),c=Si(c,c.next),zs(o,t,e,n,s,r,0),zs(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function p0(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Mh(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(b0(l));for(s.sort(m0),r=0;r<s.length;r++)e=g0(s[r],e);return e}function m0(i,t){return i.x-t.x}function g0(i,t){let e=x0(i,t);if(!e)return t;let n=wh(e,i);return Si(n,n.next),Si(e,e.next)}function x0(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let p=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>n&&(n=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,u=1/0,h;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Yi(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),Bs(e,i)&&(h<u||h===u&&(e.x>s.x||e.x===s.x&&v0(s,e)))&&(s=e,u=h)),e=e.next;while(e!==a);return s}function v0(i,t){return be(i.prev,i,t.prev)<0&&be(t.next,i,i.next)<0}function y0(i,t,e,n){let s=i;do s.z===0&&(s.z=sc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,_0(s)}function _0(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function sc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function b0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Yi(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function M0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!S0(i,t)&&(Bs(i,t)&&Bs(t,i)&&w0(i,t)&&(be(i.prev,i,t.prev)||be(i,t.prev,t))||so(i,t)&&be(i.prev,i,i.next)>0&&be(t.prev,t,t.next)>0)}function be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function so(i,t){return i.x===t.x&&i.y===t.y}function Sh(i,t,e,n){let s=_r(be(i,t,e)),r=_r(be(i,t,n)),o=_r(be(e,n,i)),a=_r(be(e,n,t));return!!(s!==r&&o!==a||s===0&&yr(i,e,t)||r===0&&yr(i,n,t)||o===0&&yr(e,i,n)||a===0&&yr(e,t,n))}function yr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function _r(i){return i>0?1:i<0?-1:0}function S0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Sh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Bs(i,t){return be(i.prev,i,i.next)<0?be(i,t,i.next)>=0&&be(i,i.prev,t)>=0:be(i,t,i.prev)<0||be(i,i.next,t)<0}function w0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function wh(i,t){let e=new rc(i.i,i.x,i.y),n=new rc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Zl(i,t,e,n){let s=new rc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ks(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function rc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function A0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Is=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];$l(t),Jl(n,t);let o=t.length;e.forEach($l);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Jl(n,e[c]);let a=l0.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function $l(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Jl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var $r=class i extends Ne{constructor(t=new Os([new Ft(.5,.5),new Ft(-.5,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Me(s,3)),this.setAttribute("uv",new Me(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:T0,y,x=!1,T,w,R,D;d&&(y=d.getSpacedPoints(u),x=!0,p=!1,T=d.computeFrenetFrames(u,!1),w=new q,R=new q,D=new q),p||(m=0,f=0,g=0,v=0);let b=a.extractPoints(l),M=b.shape,E=b.holes;if(!Is.isClockWise(M)){M=M.reverse();for(let L=0,F=E.length;L<F;L++){let A=E[L];Is.isClockWise(A)&&(E[L]=A.reverse())}}let O=Is.triangulateShape(M,E),W=M;for(let L=0,F=E.length;L<F;L++){let A=E[L];M=M.concat(A)}function K(L,F,A){return F||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(F,A)}let I=M.length,V=O.length;function N(L,F,A){let X,G,it,Q=L.x-F.x,yt=L.y-F.y,lt=A.x-L.x,P=A.y-L.y,S=Q*Q+yt*yt,B=Q*P-yt*lt;if(Math.abs(B)>Number.EPSILON){let Z=Math.sqrt(S),et=Math.sqrt(lt*lt+P*P),U=F.x-yt/Z,nt=F.y+Q/Z,at=A.x-P/et,mt=A.y+lt/et,Ct=((at-U)*P-(mt-nt)*lt)/(Q*P-yt*lt);X=U+Q*Ct-L.x,G=nt+yt*Ct-L.y;let dt=X*X+G*G;if(dt<=2)return new Ft(X,G);it=Math.sqrt(dt/2)}else{let Z=!1;Q>Number.EPSILON?lt>Number.EPSILON&&(Z=!0):Q<-Number.EPSILON?lt<-Number.EPSILON&&(Z=!0):Math.sign(yt)===Math.sign(P)&&(Z=!0),Z?(X=-yt,G=Q,it=Math.sqrt(S)):(X=Q,G=yt,it=Math.sqrt(S/2))}return new Ft(X/it,G/it)}let Y=[];for(let L=0,F=W.length,A=F-1,X=L+1;L<F;L++,A++,X++)A===F&&(A=0),X===F&&(X=0),Y[L]=N(W[L],W[A],W[X]);let tt=[],ot,bt=Y.concat();for(let L=0,F=E.length;L<F;L++){let A=E[L];ot=[];for(let X=0,G=A.length,it=G-1,Q=X+1;X<G;X++,it++,Q++)it===G&&(it=0),Q===G&&(Q=0),ot[X]=N(A[X],A[it],A[Q]);tt.push(ot),bt=bt.concat(ot)}for(let L=0;L<m;L++){let F=L/m,A=f*Math.cos(F*Math.PI/2),X=g*Math.sin(F*Math.PI/2)+v;for(let G=0,it=W.length;G<it;G++){let Q=K(W[G],Y[G],X);ut(Q.x,Q.y,-A)}for(let G=0,it=E.length;G<it;G++){let Q=E[G];ot=tt[G];for(let yt=0,lt=Q.length;yt<lt;yt++){let P=K(Q[yt],ot[yt],X);ut(P.x,P.y,-A)}}}let gt=g+v;for(let L=0;L<I;L++){let F=p?K(M[L],bt[L],gt):M[L];x?(R.copy(T.normals[0]).multiplyScalar(F.x),w.copy(T.binormals[0]).multiplyScalar(F.y),D.copy(y[0]).add(R).add(w),ut(D.x,D.y,D.z)):ut(F.x,F.y,0)}for(let L=1;L<=u;L++)for(let F=0;F<I;F++){let A=p?K(M[F],bt[F],gt):M[F];x?(R.copy(T.normals[L]).multiplyScalar(A.x),w.copy(T.binormals[L]).multiplyScalar(A.y),D.copy(y[L]).add(R).add(w),ut(D.x,D.y,D.z)):ut(A.x,A.y,h/u*L)}for(let L=m-1;L>=0;L--){let F=L/m,A=f*Math.cos(F*Math.PI/2),X=g*Math.sin(F*Math.PI/2)+v;for(let G=0,it=W.length;G<it;G++){let Q=K(W[G],Y[G],X);ut(Q.x,Q.y,h+A)}for(let G=0,it=E.length;G<it;G++){let Q=E[G];ot=tt[G];for(let yt=0,lt=Q.length;yt<lt;yt++){let P=K(Q[yt],ot[yt],X);x?ut(P.x,P.y+y[u-1].y,y[u-1].x+A):ut(P.x,P.y,h+A)}}}k(),j();function k(){let L=s.length/3;if(p){let F=0,A=I*F;for(let X=0;X<V;X++){let G=O[X];wt(G[2]+A,G[1]+A,G[0]+A)}F=u+m*2,A=I*F;for(let X=0;X<V;X++){let G=O[X];wt(G[0]+A,G[1]+A,G[2]+A)}}else{for(let F=0;F<V;F++){let A=O[F];wt(A[2],A[1],A[0])}for(let F=0;F<V;F++){let A=O[F];wt(A[0]+I*u,A[1]+I*u,A[2]+I*u)}}n.addGroup(L,s.length/3-L,0)}function j(){let L=s.length/3,F=0;ft(W,F),F+=W.length;for(let A=0,X=E.length;A<X;A++){let G=E[A];ft(G,F),F+=G.length}n.addGroup(L,s.length/3-L,1)}function ft(L,F){let A=L.length;for(;--A>=0;){let X=A,G=A-1;G<0&&(G=L.length-1);for(let it=0,Q=u+m*2;it<Q;it++){let yt=I*it,lt=I*(it+1),P=F+X+yt,S=F+G+yt,B=F+G+lt,Z=F+X+lt;pt(P,S,B,Z)}}}function ut(L,F,A){c.push(L),c.push(F),c.push(A)}function wt(L,F,A){St(L),St(F),St(A);let X=s.length/3,G=_.generateTopUV(n,s,X-3,X-2,X-1);At(G[0]),At(G[1]),At(G[2])}function pt(L,F,A,X){St(L),St(F),St(X),St(F),St(A),St(X);let G=s.length/3,it=_.generateSideWallUV(n,s,G-6,G-3,G-2,G-1);At(it[0]),At(it[1]),At(it[3]),At(it[1]),At(it[2]),At(it[3])}function St(L){s.push(c[L*3+0]),s.push(c[L*3+1]),s.push(c[L*3+2])}function At(L){r.push(L.x),r.push(L.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return E0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Yr[s.type]().fromJSON(s)),new i(n,t.options)}},T0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new Ft(r,o),new Ft(a,c),new Ft(l,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],p=t[s*3],f=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Ft(o,1-c),new Ft(l,1-h),new Ft(p,1-g),new Ft(v,1-d)]:[new Ft(a,1-c),new Ft(u,1-h),new Ft(f,1-g),new Ft(m,1-d)]}};function E0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Jr=class i extends Ne{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new q,p=new q,f=[],g=[],v=[],m=[];for(let d=0;d<=n;d++){let _=[],y=d/n,x=0;d===0&&o===0?x=.5/e:d===n&&c===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){let w=T/e;h.x=-t*Math.cos(s+w*r)*Math.sin(o+y*a),h.y=t*Math.cos(o+y*a),h.z=t*Math.sin(s+w*r)*Math.sin(o+y*a),g.push(h.x,h.y,h.z),p.copy(h).normalize(),v.push(p.x,p.y,p.z),m.push(w+x,1-y),_.push(l++)}u.push(_)}for(let d=0;d<n;d++)for(let _=0;_<e;_++){let y=u[d][_+1],x=u[d][_],T=u[d+1][_],w=u[d+1][_+1];(d!==0||o>0)&&f.push(y,x,w),(d!==n-1||c<Math.PI)&&f.push(x,T,w)}this.setIndex(f),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(v,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Kr=class i extends Ne{constructor(t=new Xr(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new q,c=new q,l=new Ft,u=new q,h=[],p=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Me(h,3)),this.setAttribute("normal",new Me(p,3)),this.setAttribute("uv",new Me(f,2));function v(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),_(),d()}function m(y){u=t.getPointAt(y/e,u);let x=o.normals[y],T=o.binormals[y];for(let w=0;w<=s;w++){let R=w/s*Math.PI*2,D=Math.sin(R),b=-Math.cos(R);c.x=b*x.x+D*T.x,c.y=b*x.y+D*T.y,c.z=b*x.z+D*T.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function d(){for(let y=1;y<=e;y++)for(let x=1;x<=s;x++){let T=(s+1)*(y-1)+(x-1),w=(s+1)*y+(x-1),R=(s+1)*y+x,D=(s+1)*(y-1)+x;g.push(T,w,D),g.push(w,R,D)}}function _(){for(let y=0;y<=e;y++)for(let x=0;x<=s;x++)l.x=y/e,l.y=x/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Yr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function br(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function C0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var cs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oc=class extends cs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kc,endingEnd:Kc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case jc:r=t,a=2*e-n;break;case Qc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case jc:o=t,c=2*n-e;break;case Qc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,d=-p*m+2*p*v-p*g,_=(1+p)*m+(-1.5-2*p)*v+(-.5+p)*g+1,y=(-1-f)*m+(1.5+f)*v+.5*g,x=f*m-f*v;for(let T=0;T!==a;++T)r[T]=d*o[u+T]+_*o[l+T]+y*o[c+T]+x*o[h+T];return r}},ac=class extends cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),h=1-u;for(let p=0;p!==a;++p)r[p]=o[l+p]*h+o[c+p]*u;return r}},cc=class extends cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},bn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=br(e,this.TimeBufferType),this.values=br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:br(t.times,Array),values:br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Er:e=this.InterpolantFactoryMethodDiscrete;break;case Na:e=this.InterpolantFactoryMethodLinear;break;case vo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Er;case this.InterpolantFactoryMethodLinear:return Na;case this.InterpolantFactoryMethodSmooth:return vo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&C0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*n,p=h-n,f=h+n;for(let g=0;g!==n;++g){let v=e[h+g];if(v!==e[p+g]||v!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,p=o*n;for(let f=0;f!==n;++f)e[p+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=Na;var wi=class extends bn{constructor(t,e,n){super(t,e,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=Er;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var lc=class extends bn{};lc.prototype.ValueTypeName="color";var hc=class extends bn{};hc.prototype.ValueTypeName="number";var uc=class extends cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)ni.slerpFlat(r,0,o,l-a,o,l,c);return r}},jr=class extends bn{InterpolantFactoryMethodLinear(t){return new uc(this.times,this.values,this.getValueSize(),t)}};jr.prototype.ValueTypeName="quaternion";jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends bn{constructor(t,e,n){super(t,e,n)}};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=Er;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var fc=class extends bn{};fc.prototype.ValueTypeName="vector";var dc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=l.length;h<p;h+=2){let f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},R0=new dc,pc=class{constructor(t){this.manager=t!==void 0?t:R0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};pc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qr=class extends Ne{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Tc="\\[\\]\\.:\\/",P0=new RegExp("["+Tc+"]","g"),Ec="[^"+Tc+"]",I0="[^"+Tc.replace("\\.","")+"]",L0=/((?:WC+[\/:])*)/.source.replace("WC",Ec),D0=/(WCOD+)?/.source.replace("WCOD",I0),U0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ec),N0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ec),F0=new RegExp("^"+L0+D0+U0+N0+"$"),O0=["material","materials","bones","map"],mc=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(P0,"")}static parseTrackName(t){let e=F0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);O0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=mc;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vx=new Float32Array(1);var Kl=new ge,to=class{constructor(t,e,n=0,s=1/0){this.ray=new Lr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Us,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Kl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kl),this}intersectObject(t,e=!0,n=[]){return gc(t,this,n,e),n.sort(jl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)gc(t[s],this,n,e);return n.sort(jl),n}};function jl(i,t){return i.distance-t.distance}function gc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)gc(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xc);var{PI:z0,cos:Ah,sin:Th,max:Eh,min:yx,sqrt:_x,abs:bx}=Math,hn=1220,Ch=380;function Rh(i=0,t=0){let e=hn*Ah(t);return{x:-e*Th(i),y:-hn*Th(t),z:Eh(54,e*Ah(i))}}function Ph(i,t){let{x:e,y:n,z:s}=t,r=Ch*.5,o=i.near/s;i.position.set(e,n,s),i.projectionMatrix.makePerspective((-r-e)*o,(r-e)*o,(r-n)*o,(-r-n)*o,i.near,i.far),i.projectionMatrixInverse.copy(i.projectionMatrix).invert()}function Ih(i,t){let e=new Path2D(i.querySelector("#broche-cloud").getAttribute("d")),n=new Image;n.onload=t,n.src=i.querySelector("#recto-sky").getAttribute("href");let s=[],r=7225,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let h=0;h<(i.dataset.no==="05"?295:112);h++)s.push([o()*1260-630,o()*574-287,200+o()*215,.31+o()*.95,.15+.65*o()]);let a=[[-149,59,212,5.5],[-168,18,125,3],[87,143,218,4.6],[167,-26,157,6.2],[151,-81,290,3.9],[-155,-91,249,4],[11,175,283,5.4],[211,63,241,4.2],[-247,59,259,3.8],[326,-20,341,5.2],[-344,101,338,5.2]];function c(h,p,f,g){let v=h.createRadialGradient(p,f,0,p,f,g*3);v.addColorStop(0,"#fff9d6ea"),v.addColorStop(.35,"#fad79939"),v.addColorStop(1,"#ffd89400"),h.fillStyle=v,h.fillRect(p-3*g,f-3*g,g*6,g*6),h.fillStyle="#ffefc7",h.save(),h.translate(p,f),h.beginPath(),h.moveTo(0,-g*1.45),h.quadraticCurveTo(.5,-.5,g,0),h.quadraticCurveTo(.5,.5,0,g*1.45),h.quadraticCurveTo(-.5,.5,-g,0),h.quadraticCurveTo(-.5,-.5,0,-g*1.45),h.fill(),h.restore()}let l=(h,p,f,g,v)=>{if(n.naturalWidth!==0){h.save(),h.translate(p,f);for(let m=-2;m<=2;m++)for(let d=-1;d<=1;d++){let _=p+m*g,y=f+d*v;_-g/2>380||_+g/2<20||y-v/2>456||y+v/2<98||(h.save(),h.translate(m*g,d*v),h.scale(m%2?-1:1,d?-1:1),h.drawImage(n,-g*.5-.4,-v*.5-.4,g+.8,v+.8),h.restore())}h.restore()}};function u(h,p,f,g,v,m){let d=h.createRadialGradient(p,f,0,p,f,g);d.addColorStop(0,"rgba(255,218,205,"+m+")"),d.addColorStop(.41,"rgba(255,196,219,"+m*.44+")"),d.addColorStop(1,"#dfbfff00"),h.save(),h.translate(0,f),h.scale(1,v/g),h.translate(0,-f),h.fillStyle=d,h.fillRect(p-g,f-g,g*2,g*2),h.restore()}return{art:n,compose(h,p,f,g,v){let{x:m,y:d,z:_}=f;function y(Y,tt,ot){let bt=_/(_+ot);return[200+Y*bt+m*(1-bt),290-tt*bt-d*(1-bt),bt]}let x=g/Ch;h.setTransform(x,0,0,x,-10*x,-100*x),h.clearRect(10,100,380,380),h.save(),h.clip(e);let[T,w,R]=y(0,0,35),D=new DOMMatrix().translate(T,w).scale(R).translate(-200,-290),b=new Path2D;b.addPath(e,D);let M=h.createLinearGradient(50+79*m/hn,100,365,438);[[0,"#46445e"],[.24,"#69637e"],[.42,"#a795ad"],[.7,"#615378"],[1,"#514260"]].forEach(([Y,tt])=>M.addColorStop(Y,tt)),h.fillStyle=M,h.fillRect(9,96,382,388),h.lineJoin="round";let E=Y=>{let[tt,ot,bt]=y(0,0,Y),gt=new Path2D;return gt.addPath(e,new DOMMatrix().translate(tt,ot).scale(bt).translate(-200,-290)),gt};for(let[Y,tt,ot]of[[8,"#2c244478",1],[10,"#f7e3dfba",.61],[31,"#ecd5d5ad",.75],[34,"#2b2249",1.31]])h.strokeStyle=tt,h.lineWidth=ot,h.stroke(E(Y));h.save(),h.clip(b),h.fillStyle="#20244c",h.fillRect(10,99,380,381);let[z,O,W]=y(0,9,305);l(h,z,O,575*W,575*W);for(let[Y,tt,ot,bt,gt]of s){let[k,j,ft]=y(Y,tt,ot);k<30||k>370||j<100||j>452||(h.globalAlpha=gt,h.fillStyle="#fff6de",h.beginPath(),h.arc(k,j,Eh(.17,ft*bt),0,2*z0),h.fill())}h.globalAlpha=1;for(let[Y,tt,ot,bt]of a){let[gt,k,j]=y(Y,tt,ot);c(h,gt,k,j*bt*.71)}let[K,I,V]=y(3,-144,157);u(h,K,I,144*V,35*V,.84);function N(Y,tt,ot,bt){let[gt,k,j]=y(Y.x,Y.y,-Y.z);h.save(),h.translate(gt,k),h.scale(j*tt,j*ot);let ft=h.createRadialGradient(0,0,0,0,0,1);ft.addColorStop(0,"#251935"),ft.addColorStop(.42,"#44264591"),ft.addColorStop(1,"#5e425d00"),h.globalAlpha=bt,h.fillStyle=ft,h.fillRect(-1,-1,2,2),h.restore()}for(let[Y,tt]of v.entries())N(tt,Y?46:100,Y?12:19,Y?.44:.52),N(tt,Y?27:71,Y?5:8,Y?.72:.54);h.save(),h.shadowColor="rgba(15,10,49,.39)",h.shadowBlur=10.5*x,h.shadowOffsetX=(3.2+13*m/hn)*x,h.shadowOffsetY=5.4*x,h.drawImage(p,10,100,380,380),h.restore(),h.strokeStyle="#1d14304c",h.lineWidth=4,h.shadowColor="#140d33dd",h.shadowBlur=11*x,h.shadowOffsetX=2*x,h.shadowOffsetY=4*x,h.stroke(b),h.restore(),h.strokeStyle="#4936539b",h.lineWidth=1.08,h.stroke(b),h.strokeStyle="#20133742",h.lineWidth=4.4,h.stroke(e),_<280&&(h.fillStyle="rgba(20,17,34,"+.64*(280-_)/226+")",h.fillRect(10,100,380,380)),h.restore(),h.setTransform(1,0,0,1,0,0)}}}var ii=Math.PI/180,{sin:si,cos:Hs,max:Gs,min:Lh,abs:Rc,atan2:B0,sign:k0,tanh:Pc,exp:V0}=Math,fs=Number.isFinite;function H0({alpha:i,beta:t,gamma:e}){if(!fs(t)||!fs(e))return null;let n=fs(i)?i*ii:0,s=t*ii,r=e*ii,o=Hs(n),a=si(n),c=Hs(s),l=si(s),u=Hs(r),h=si(r);return[[o*u-a*l*h,a*u+o*l*h,-c*h],[-a*c,o*c,l],[o*h+a*l*u,a*h-o*l*u,c*u]]}var Cc=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Dh=(i,t,e)=>[i*Hs(e*ii)-t*si(e*ii),i*si(e*ii)+t*Hs(e*ii)];function G0(i,t,e=0){let n=t[2],s=Gs(.15,Cc(n,i[2])),[r,o]=Dh(Cc(n,i[0]),Cc(n,i[1]),e),a=(c,l)=>k0(c)*l*Pc(Gs(0,Rc(B0(c,s)/ii)-.48)*.83/l);return[a(r,16),a(o,10)]}function W0(i,t,e){let n=Gs(0,e)/1e3,s=n>.78?0:1.6*V0(-6.8*n)*si(20*n);return[i*s,t*s]}function Uh({button:i,label:t,status:e,available:n,wake:s,reduced:r,win:o=window,doc:a=document}){let c=o.screen?.orientation,l=()=>c?.angle??o.orientation??0,u=o.DeviceOrientationEvent,h=o.DeviceMotionEvent,p=typeof u?.requestPermission=="function"?u:h,f=!1,g=!1,v=!1,m=null,d=null,_=[0,0],y,x=-1e5,T=[0,0],w=l(),R=0,D=!1,b=()=>o.performance.now(),M=new URLSearchParams(o.location?.search||"").get("motion")==="demo",E=0,z=M||typeof p?.requestPermission=="function"||o.navigator.maxTouchPoints>0&&(/Mobile|iPhone|iPad|iPod|Android/i.test(o.navigator.userAgent)||o.matchMedia?.("(pointer: coarse)").matches);function O(k=""){e.textContent=k,e.hidden=!k,t.textContent=M?f?"\u505C\u6B62\u9884\u6F14":"\u4F53\u611F\u9884\u6F14":g?"\u7B49\u5F85\u6388\u6743":f?"\u4F53\u611F\u5DF2\u5F00":"\u5F00\u542F\u4F53\u611F",i.setAttribute("aria-pressed",String(f)),i.disabled=g}function W(){m=d=null,_=[0,0],x=-1e5,w=l()}function K(){m=d,_=[0,0],x=-1e5,s()}function I(){l()!==w&&(W(),s())}function V(k){let j=H0(k);if(!v||!j)return;I(),d=j,m||(m=j,o.clearTimeout(y),O(M?"\u6A21\u62DF\u624B\u673A\u503E\u659C\u4E0E\u8F7B\u6447":r()?"\u8F7B\u503E\u624B\u673A \xB7 \u53CC\u51FB\u6821\u51C6":"\u8F7B\u503E\u6216\u8F7B\u6447\u624B\u673A \xB7 \u53CC\u51FB\u6821\u51C6"));let ft=G0(m,j,w);Rc(ft[0]-_[0])+Rc(ft[1]-_[1])<.075&&(ft[0]||ft[1])||(_=ft,s())}function N(k){if(!v||!m||r())return;let j=k.acceleration,ft=b();if(!fs(j?.x)||!fs(j?.y)||ft-x<240)return;let[ut,wt]=Dh(j.x,j.y,w),pt=fs(j.z)?j.z:0;Math.hypot(ut,wt,pt)<2.15||(T=[-7.8*Pc(ut*.19),5.7*Pc((wt-.67*pt)*.21)],x=ft,s())}function Y(){if(!v||!m)return[0,0];if(r())return[_[0]*.32,_[1]*.32];let[k,j]=W0(...T,b()-x);return[Gs(-19,Lh(19,_[0]+k)),Gs(-12,Lh(12,_[1]+j))]}function tt(){let k=b(),j=0;function ft(){if(!v)return;let ut=(b()-k)/1e3,wt=ut*Math.PI/3.2;V({beta:64+11.2*si(2*wt),gamma:23*si(wt),alpha:0}),Math.floor((ut+3.2)/6.4)>j&&(j++,N({acceleration:{x:7,y:-3,z:0}})),E=o.requestAnimationFrame(ft)}ft()}function ot(){let k=f&&n()&&!D&&!a.hidden;k!==v&&(v=k,W(),o.clearTimeout(y),M?k?tt():o.cancelAnimationFrame(E):k?(o.addEventListener("deviceorientation",V),o.addEventListener("devicemotion",N),c?.addEventListener?.("change",I),o.addEventListener("orientationchange",I),y=o.setTimeout(()=>{!m&&v&&bt("\u672A\u6536\u5230\u65B9\u5411\u6570\u636E\uFF0C\u4ECD\u53EF\u624B\u52A8\u7FFB\u5361\u3002\u8F7B\u70B9\u91CD\u8BD5\u3002")},4500)):(o.removeEventListener("deviceorientation",V),o.removeEventListener("devicemotion",N),c?.removeEventListener?.("change",I),o.removeEventListener("orientationchange",I)),s())}function bt(k=""){R++,f=g=!1,ot(),O(k),s()}async function gt(){if(g)return;if(f)return bt();if(M){f=!0,ot();return}if(!o.isSecureContext)return bt("\u8BF7\u7528 Safari \u6253\u5F00 HTTPS \u9875\u9762\u3002\u5F53\u524D\u53EF\u624B\u52A8\u7FFB\u5361\u3002");if(!u&&!("ondeviceorientation"in o))return bt("\u6B64\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u4F53\u611F\uFF0C\u4ECD\u53EF\u624B\u52A8\u7FFB\u5361\u3002");let k=++R;g=!0,O("\u8BF7\u5141\u8BB8\u8BBF\u95EE\u52A8\u4F5C\u4E0E\u65B9\u5411");try{let j=typeof p?.requestPermission=="function"?await p.requestPermission():"granted";if(k!==R)return;if(j!=="granted")return bt("\u672A\u83B7\u6388\u6743\uFF0C\u8BF7\u5141\u8BB8\u7F51\u7AD9\u4F7F\u7528\u52A8\u4F5C\u4E0E\u65B9\u5411\u3002");g=!1,f=!0,O("\u63E1\u7A33\u624B\u673A\uFF0C\u6B63\u5728\u6821\u51C6\u2026"),ot()}catch{k===R&&bt("\u4F53\u611F\u672A\u80FD\u5F00\u542F\u3002\u53EF\u5728 Safari \u4E2D\u91CD\u8BD5\u6216\u624B\u52A8\u7FFB\u5361\u3002")}}if(i.hidden=!z,z){i.parentElement.classList.add("cc-mobile"),i.addEventListener("click",gt),M&&(O(),r()||gt()),a.addEventListener("visibilitychange",ot);for(let k of["pagehide","beforeprint","pageshow","afterprint"])o.addEventListener(k,()=>{D=k==="pagehide"||k==="beforeprint",ot()})}return{sync:ot,stop:bt,center:K,sample:Y,get active(){return v},detail(k){i.hidden=k||!z,e.hidden=k||!e.textContent,ot()}}}var Ci=.74,Vn=400,Ei=580,Ic=6.5,ri=.225,Lc=Ci-ri,Dc=Lc*2+Math.PI*ri;function Uc(i,t){let e=Math.sin(i),n=Math.cos(i),s=Math.sin(t),r=Math.cos(t),o=1;for(let a of[-Vn/2,Vn/2])for(let c of[-Ei/2,Ei/2])for(let l of[-Ci,Ci]){let u=-a*e+l*n,h=hn/(hn-u*r+c*s);o=Math.max(o,Math.abs(a*n+l*e)*h/(Vn*.519),Math.abs(c*r+u*s)*h/(Ei*.512))}return 1/o}function X0(){let i=[],t=[],e=[],n=[],s=[];for(let u=0;u<4;u++){let h=(u===0||u===3?1:-1)*(Vn/2-Ic),p=(u<2?1:-1)*(Ei/2-Ic);for(let f=0;f<=16;f++){let g=(u+f/16)*Math.PI/2;s.push([h,p,Math.cos(g),Math.sin(g)])}}let r=s.length;function o(u,h,p){let f=Math.cos(u),g=Math.sin(u),v=Ic-ri+ri*f,m=i.length/3;for(let[d,_,y,x]of s)i.push(d+v*y,_+v*x,h+ri*g),t.push(f*y,f*x,g),e.push(y,x,p/Dc);if(m>0)for(let d=0;d<r;d++){let _=m+d,y=m+(d+1)%r;n.push(_-r,y-r,_,y-r,y,_)}}let a=12;for(let u=0;u<=a;u++){let h=(u/a-1)*Math.PI/2;o(h,-Lc,(h+Math.PI/2)*ri)}for(let u=0;u<=a;u++){let h=u/a*Math.PI/2;o(h,Lc,Dc-ri*(Math.PI/2-h))}let c=i.length/3-r;for(let u of[-1,1]){let h=i.length/3;i.push(0,0,u*Ci),t.push(0,0,u),e.push(0,0,u>0?1:0);for(let p=0;p<r;p++){let f=(p+1)%r;u>0?n.push(h,c+p,c+f):n.push(h,f,p)}}let l=new Ne;for(let[u,h]of[["position",i],["normal",t],["trim",e]])l.setAttribute(u,new Me(h,3));return l.setIndex(n),l.computeBoundingSphere(),l}var q0=`
attribute vec3 trim;
varying vec3 base, localN, edge;
varying vec3 vNormal, vToEye;
void main(){
  base=position;localN=normal;edge=trim;
  vec4 eye=modelViewMatrix*vec4(position,1.);
  vToEye=-eye.xyz;
  vNormal=normalMatrix*normal;
  gl_Position=projectionMatrix*eye;
}`,Y0=`
uniform sampler2D recto, verso, inlay, figure, highlights;
uniform vec2 parallax;
uniform float turn;
varying vec3 base,localN,edge,vNormal,vToEye;
const vec2 size=vec2(400.,580.);
const float foldLength=${Dc.toFixed(6)};
float light(float v){return exp(-v*v);}
float noise21(vec2 p){
 vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);
}
vec3 over(vec3 dst,vec4 src){return mix(dst,src.rgb,src.a);}
vec3 screen(vec3 dst,vec4 src){return dst+src.rgb*src.a*(1.-dst);}
// Continue the last fraction of a print unit through the rounded cut.
vec2 paper(vec2 xy,float margin){
 vec2 at=smoothstep(size*.5-vec2(7.),size*.5-vec2(${ri.toFixed(4)}),abs(xy));
 return xy-sign(xy)*at*margin;
}
void main(){
 vec3 N=normalize(vNormal),V=normalize(vToEye),N0=normalize(localN);
 vec3 reflection=reflect(-V,N);
 float incidence=clamp(dot(V,N),0.,1.);
 float grazing=pow(1.-incidence,3.);
 float side=1.-abs(N0.z);
 float t=edge.z;
 float backEdge=min(t,.69);
 vec2 backPoint=paper(base.xy,.92)+edge.xy*(backEdge*foldLength);
 vec2 uvB=vec2(.5)+vec2(-1.,1.)*backPoint/size;
 vec2 uvF=.5+(base.xy+edge.xy*min(1.-t,.15)*foldLength)/size;
 vec3 ink=texture2D(verso,uvB).rgb;
 vec3 ivory=texture2D(recto,uvF).rgb;
 float roll=smoothstep(.0,.07,t)*(1.-smoothstep(.925,1.,t));
 float border=smoothstep(.0,.08,side);
 float feature=max(roll,border);
 vec3 outColor;
 if(t>=.99998){
    vec2 decal=(base.xy/380.)+.5;
    vec4 cut=texture2D(figure,decal);
    vec4 enamel=texture2D(inlay,uvF+parallax);
    // A broad, low-contrast satin reflection on the cotton alone.
    // Keep the window, lettering and the separate enamel highlights clear.
    float fibre=smoothstep(.68,.92,min(ivory.r,min(ivory.g,ivory.b)));
    float flow=reflection.x-.52*reflection.y+.0019*base.x-.0003*base.y;
    vec3 pearl=vec3(.043,.019,.006)*light((flow+.41)/.29)
              +vec3(.005,.021,.046)*light((flow-.49)/.36);
    ivory+=fibre*(pearl-.012)*(.4+.6*smoothstep(.04,.58,abs(reflection.x)));
    outColor=over(over(ivory,cut),enamel);
    outColor=screen(outColor,texture2D(highlights,uvF));
 }else if(t<.00002){
    outColor=screen(ink,texture2D(highlights,uvB));
 }else{
    // The night ink is carried over the edge of the backing. At this
    // thickness the fibres read as a single satin cut, without a separate trim.
    float d=base.y-.39*base.x;
    float grain=noise21(floor(vec2(d*6.5,t*10.)))-.5;
    float fine=1.-smoothstep(.15,.8,fwidth(d));
    vec3 core=mix(ink,vec3(.76,.72,.78),.22);
    vec3 fibre=mix(core,ivory,.46);
    vec3 cut=mix(ink,core,smoothstep(.04,.55,t));
    cut=mix(cut,fibre,smoothstep(.47,.86,t));
    outColor=mix(cut,ivory,smoothstep(.76,1.,t));
    float shine=light((d-202.*sin(2.84*turn+.6))/113.);
    float pearl=light((reflection.x-.35*reflection.y+.19)/.34);
    float diffuse=.81+.15*max(0.,dot(N,normalize(vec3(-.63,.77,.68))));
    outColor*=mix(1.,diffuse,feature);
    outColor+=feature*(vec3(.94,.94,1.)*(.035+.20*pearl)*(.32+.68*shine)+.029*grain*fine);
 }
 // Both printed faces and the edge share the grazing-angle response.
 float nd=abs(N0.z);
 float fabric=1.-.115*(1.-incidence);
 float sheen=pow(max(0.,dot(reflection,normalize(vec3(.67,.75,.25)))),10.);
 outColor*=mix(1.,fabric,nd);
 outColor+=vec3(.84,.89,1.)*(grazing*.105+.042*sheen);
 gl_FragColor=vec4(outColor,1.);
}`;async function Z0(i,t){let e=i.cloneNode(!0),n=Math.round(t*Ei/Vn);e.setAttribute("width",t),e.setAttribute("height",n);let s=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(e)],{type:"image/svg+xml;charset=utf-8"}));try{let r=new Image;r.src=s,await r.decode();let o=document.createElement("canvas");return o.width=t,o.height=n,o.getContext("2d").drawImage(r,0,0,t,n),o}finally{URL.revokeObjectURL(s)}}function Ws(i,t=!1){let e=new Vr(i);return e.generateMipmaps=!t,e.magFilter=en,e.minFilter=t?en:nh,e.anisotropy=t?1:4,e}async function Nh(i,t,e){let n=i.querySelector(".volume"),s,r=matchMedia("(pointer:coarse)").matches,o=i.querySelector("#cc-front"),a=i.querySelector("#cc-back"),c=i.querySelector("#portrait"),[l,u,h]=await Promise.all([o.querySelector("svg"),a.querySelector("svg"),i.querySelector(".setting")].map(I=>Z0(I,r?1e3:1320))),p=c.hidden?i.querySelector("#archival"):c;if(!p)return null;p.tagName==="IMG"&&await p.decode();let f=[...i.querySelectorAll(".spark")].map(I=>Ws(I,!0)),g=!1,v=()=>{g=!0,i.classList.remove("bound","macro"),e();let I=document.getElementById("inspect-edge");I&&(I.hidden=!0)};n.addEventListener("webglcontextlost",v);let m=n.getContext("webgl2",{antialias:!0,alpha:!0,depth:!0,stencil:!1,premultipliedAlpha:!0,powerPreference:"low-power"});if(!m)return null;s=new os({canvas:n,context:m,alpha:!0,antialias:!0}),s.debug&&(s.debug.onShaderError=(I,V,N,Y)=>{console.error("Card edge",I.getShaderInfoLog(N),I.getShaderInfoLog(Y),I.getProgramInfoLog(V)),v()}),s.setClearColor(0,0);let d=new as,_=new Ue(32,1,1,2600),y=I=>({value:I}),x={recto:y(Ws(l)),verso:y(Ws(u)),inlay:y(Ws(h)),figure:y(null),highlights:y(f[0]),parallax:y(new Ft),turn:y(0)},T=new Fe({uniforms:x,vertexShader:q0,fragmentShader:Y0}),w=new Ie(X0(),T);d.add(w),_.position.z=hn;let R=new Map,D=!0,b=!0;function M(){let I=c.hidden?i.querySelector("#archival"):c;if(!I||!I.width||!I.height)return;let V=I===c?I.width+"x"+I.height:"archive",N=R.get(V);N?(D||N!==x.figure.value)&&(N.needsUpdate=!0):(N=Ws(I),R.set(V,N)),x.figure.value=N,D=!1}function E(I,V,N,Y=!1,tt=0,ot=!1,bt=null){if(g)return;let gt=i.clientWidth;if(!gt&&!bt)return;let k=i.clientHeight,j=Math.cos(I)<0,ft=Math.min(2.5,Math.max(r?1.5:1.6,devicePixelRatio||1)),ut=Y?400:496,wt=Y?580:754,pt=bt?bt[0]:Math.round(gt*ft*ut/Vn),St=bt?bt[1]:Math.round(k*ft*wt/Ei);(n.width!==pt||n.height!==St)&&s.setSize(pt,St,!1);let At=f[j?1:0];At.needsUpdate=!0,x.highlights.value=At,M(),x.turn.value=I,x.parallax.value.set(-Math.sin(I)*1.8/400,-Math.sin(V)*1.4/580),w.rotation.set(-V,I,0,"XYZ"),_.rotation.z=Y?-.12:0,_.updateMatrixWorld(),w.updateMatrixWorld();let L=0,F=0,A=Y?3:Uc(I,V);if(Y){let Q=new q(Math.sin(I)>0?-Vn/2:Vn/2,tt,0).applyMatrix4(w.matrixWorld).applyMatrix4(_.matrixWorldInverse),yt=-hn/Q.z;L=Q.x*yt,F=Q.y*yt}let X=_.near/hn,G=ut/(2*A),it=wt/(2*A);if(_.projectionMatrix.makePerspective((L-G)*X,(L+G)*X,(F+it)*X,(F-it)*X,_.near,_.far),_.projectionMatrixInverse.copy(_.projectionMatrix).invert(),s.render(d,_),b&&!g){b=!1,i.classList.add("bound");let Q=document.getElementById("inspect-edge");Q&&(Q.hidden=!1)}}let z=new to,O=new ge,W=new q;function K(I,V){let N=n.getBoundingClientRect();if(!N.width||!N.height)return null;z.setFromCamera({x:2*(I-N.left)/N.width-1,y:1-2*(V-N.top)/N.height},_);let Y=z.ray.applyMatrix4(O.copy(w.matrixWorld).invert());return Y.direction.z>=-1e-5?null:(Y.at((Ci-Y.origin.z)/Y.direction.z,W),[Vn/2+W.x,Ei/2-W.y])}return{draw:E,paperPoint:K,refresh(){D=!0,t()},flag(){D=!0}}}function Fh(i,t,e,n){let s=t?24:455,r=t?124:102,o=document.createElement("canvas");o.width=Math.round(400*n),o.height=Math.round(r*n);let a=o.getContext("2d");a.setTransform(o.width/400,0,0,o.height/r,0,-s*o.height/r),a.fillStyle=a.strokeStyle="white",a.lineJoin="round";let c=t?e?["name","anni"]:["maison","salon"]:e?["title","number"]:["kanji","zh","line","edition"];for(let l of i.querySelectorAll("g[data-foil]")){let u=l.dataset.foil;if(!c.includes(u)||l.getAttribute("fill")==="white")continue;let h={maison:.79,salon:.75,kanji:.63,edition:.5,zh:.49,line:.415,name:.98,anni:.95,title:.67,number:.76}[u];for(let p of l.querySelectorAll("path")){let f=new Path2D(p.getAttribute("d"));a.save();for(let g of[l,p]){let v=g.transform.baseVal;for(let m=0;m<v.numberOfItems;m++){let{a:d,b:_,c:y,d:x,e:T,f:w}=v.getItem(m).matrix;a.transform(d,_,y,x,T,w)}}a.globalAlpha=h,a.fill(f),e&&t?(a.globalAlpha=.31,a.lineWidth=u==="name"?2.4:3.5,a.stroke(f)):(a.globalAlpha=.32*h,a.lineWidth=1,a.stroke(f)),a.restore()}}if(e&&!t){a.globalAlpha=.87,a.lineWidth=1.03,a.setLineDash([4,5]),a.lineCap="round",a.stroke(new Path2D("M29 521H371")),a.setLineDash([]);let l=i.querySelector('[id$="-paper-tag"]>g:last-of-type path');l&&!l.closest("[data-foil]")&&a.fill(new Path2D(l.getAttribute("d")))}return{mask:o,y0:s,h:r}}function Oh(i,t){let e=["cc-front","cc-back"].map((s,r)=>{let o=i.querySelector("#"+s+">svg");return[Fh(o,!0,r,t),Fh(o,!1,r,t)]}),n=[new Path2D("M163 567H49Q13 567 13 531V49Q13 13 49 13H351Q387 13 387 49V531Q387 567 351 567H237"),new Path2D("M49 13H351Q387 13 387 49V531Q387 567 351 567H49Q13 567 13 531V49Q13 13 49 13Z")];return(s,r,o,a,c)=>{let l=r?1:0,u=a*(r?-1:1),h=.232+.075*Math.sin(o*.71)+.31*u,p=200+309*Math.sin(o*.603-.95+l*.34)+u*704+c*97,f=(g,v)=>{let m=s.createLinearGradient(p-g,290-h*g,p+g,290+h*g);for(let[d,_]of[[0,0],[.2,.09],[.38,.36],[.48,.91],[.51,1],[.57,.71],[.71,.15],[1,0]])m.addColorStop(d,"rgba(255,249,237,"+v*_+")");return m};s.save();for(let{mask:g,y0:v,h:m}of e[l])s.drawImage(g,0,v,400,m);s.globalCompositeOperation="source-in",s.fillStyle=f(83,.95),s.fillRect(-1,-1,402,582),s.globalCompositeOperation="source-over",s.lineCap="round",s.strokeStyle=f(87,1),s.lineWidth=1.14,s.stroke(n[l]),s.strokeStyle=f(24,.64),s.lineWidth=1.87,s.stroke(n[l]),s.restore()}}var $0=["M25.8 19.8C24 12.2 12 15 5.4 23.5C-1.1 32 2.3 38.7 9 36.9C14 35.5 18.2 30.9 20.7 27.6C17 36.5 21.4 39.5 29 35.1C32.7 32.9 35.8 29.9 38.5 26.4L37.3 25.6C33.4 30.1 27.8 34.7 25.9 33.9C23.4 32.7 29.2 22.7 32.7 16.8L43.2 0.6L36.1 2.1ZM24.3 20.3C23.2 16 17.2 17.2 11.4 25.3C5 34.3 8.4 38 16.8 29.9C20.4 26.6 22.6 23.3 24.3 20.3Z","M33.1 30.5C37.9 24.6 41.5 16.5 46.8 15.6C50.8 14.9 52.4 17.6 50 21.6C47 27 41.6 34 44.7 34.3C48.9 34.6 56.7 25.6 62.8 16.4L69.3 15.7L58.3 33.6C62.8 32.3 68.7 28.6 73.1 24.7L74.1 25.9C69.1 30.6 62.8 34.1 56.9 36.2C48.9 48.7 41.2 53.8 33.8 52.2C26.4 50.6 30.4 40.7 50.7 35.7L55.2 28.8C50.4 34.2 46.6 36.8 42.6 36.7C36.8 36.6 36.3 32.8 41.4 25.3C46.7 17.6 45.7 16.3 41.6 21C39.3 23.6 36.4 28.8 34.2 31.6ZM49.1 38.1C36.3 41.8 28.7 50.4 35.2 50.7C39.8 50.9 44.4 45.6 49.1 38.1Z","M68.1 30.8L67 29.8C72.2 24.5 74.9 20.7 77.4 16.5L84.2 15.8C80.5 21.1 72.2 33.5 76.2 34.1C80.1 34.7 86.7 29.4 91.1 24.3L92.3 25.3C87.1 31.4 79.8 37.1 73.7 36.8C68 36.4 68.2 32.5 71.9 26.6Z","M86.8 4.4Q86.6 8.2 90.4 9.2Q86.1 10.2 83.3 14Q83.2 10.7 79.7 9.2Q83.1 8.5 86.8 4.4Z","M96.3 14.1L96 12.6C103.1 10.4 108.5 7.6 113.9 4.5L116.5 4.5L101.1 32.3Q100 34.4 108.8 34.6L108.1 36L84.1 36L85 34.5Q92.7 34 94.5 31.1L106.8 10.1Z","M50 46Q79 35 111.2 42C119.6 43.8 124.9 43 130.2 40.2C124.8 45.9 117.6 46.1 109.2 44.8C90.4 41.4 72.1 40.1 50 46Z","M130 23.9Q130.8 32.4 138.3 33Q131.2 34 129.6 41Q128.9 34 122 33Q128.9 32.5 130 23.9Z","M138.4 20.4L139.6 23L142.1 24.1L139.5 25L138.5 27.6L137.5 25L134.9 24.1L137.5 23Z"],J0=i=>i?[300,531.5,.447]:[179.3,553.65,.37];function zh(){let i=$0.map(t=>new Path2D(t));return(t,e,n,s,r)=>{let[o,a,c]=J0(e),l=1.03*n+(e?.89:0)+(e?-1:1)*s*9+r*4,u=70+103*Math.sin(l);if(u<-28||u>169)return;t.save(),t.translate(o,a),t.scale(c,c);let h=16+s*18,p=t.createLinearGradient(u-39,25-h,u+39,25+h);for(let[f,g]of[[0,0],[.2,.065],[.4,.43],[.5,.94],[.6,.43],[.8,.065],[1,0]])p.addColorStop(f,"rgba(255,255,255,"+g+")");t.globalAlpha=.92,t.fillStyle=t.strokeStyle=p,t.lineWidth=.52,t.lineJoin="round";for(let f of i)t.fill(f,"evenodd"),t.stroke(f);t.restore()}}var{sin:ro,cos:oo,abs:Px,PI:Xs,exp:K0}=Math,Fc=i=>Math.min(1,Math.max(0,i)),Bh=i=>K0(-i*i);var kh=[[19,19,.55],[381,19,.55],[381,561,.55],[19,561,.55]];function Vh(i,t,e,n,s,r=!1,o=0){if(s<.044)return;i.save(),i.translate(t,e),i.rotate(o),i.scale(n,n);let a=i.createRadialGradient(0,0,.1,0,0,21);a.addColorStop(0,"#fff"),a.addColorStop(.09,r?"#e4f4ffea":"#fff7cee3"),a.addColorStop(.29,r?"#b1dcff6e":"#ffca7d69"),a.addColorStop(1,r?"#a4d4ff00":"#ffbf7b00"),i.globalAlpha=Fc(s),i.fillStyle=a,i.fillRect(-22,-22,44,44),i.globalAlpha=Fc(s*1.53),i.fillStyle="#fffef4";for(let c=0;c<8;c++){i.rotate(Xs/4);let l=c%2?1.18:.56,u=(c%2?c%4===3?10:14:5.7)*(.48+s*.74);i.beginPath(),i.moveTo(-l,0),i.quadraticCurveTo(-.39,-1.5,0,-u),i.quadraticCurveTo(.39,-1.5,l,0),i.fill()}i.restore()}function Nc(i,t,e,n,s=.35){let r=i.createLinearGradient(t-e,235-s*e,t+e,235+s*e);return r.addColorStop(0,"#ffbcdf00"),r.addColorStop(.24,"#f3bfff49"),r.addColorStop(.48,"#fff4c8"),r.addColorStop(.57,"#fffef5"),r.addColorStop(.75,"#b6f1ff7d"),r.addColorStop(1,"#aaaeff00"),i.globalAlpha=n,r}function Oc(i){let t=zh(),[e,n]=Array.from(i.querySelectorAll(".spark")).map(p=>{let f=Math.min(devicePixelRatio||1,2)*1.1;p.width=Math.round(400*f),p.height=Math.round(580*f);let g=p.getContext("2d");return g.setTransform(p.width/400,0,0,p.height/580,0,0),g}),s=i.querySelector("#broche-cloud"),r=new Path2D(s.getAttribute("d")),o=new Path2D;o.rect(0,0,400,580),o.addPath(r);let a=Array.from({length:123},(p,f)=>s.getPointAtLength(s.getTotalLength()*f/123)),c=Oh(i,e.canvas.width/400),l=[...i.querySelectorAll(".setting [data-glint]")].map(p=>p.dataset.glint.split(",").map(Number)),u=[...l,...kh],h=Array.from(i.querySelectorAll("#cc-back [data-twinkle]"),p=>p.getAttribute("data-twinkle").split(",").map(Number));return function(f,g,v,m,d){let _=f?n:e;_.clearRect(0,0,400,580),_.save(),c(_,f,g,v,m);let y=210+211*ro(g*.68-.81)+v*480+m*83,x=ro(g*.46)*.1+v*.44;if(_.lineJoin="round",_.lineCap="round",!f){_.save(),_.translate(v*1.8,-m*1.4),_.strokeStyle=Nc(_,y,83,.66,.35+x),_.lineWidth=2.47,_.stroke(r),_.strokeStyle=Nc(_,y-13,23,.73,.35+x),_.lineWidth=1.76,_.stroke(r);for(let T=0;T<a.length;T++){let{x:w,y:R}=a[T],D=Bh((w+(R-235)*(.35+x)-y)/51);if(D<.07)continue;let b=D*Math.pow(.5+.5*oo(T*7.63+1.9*g+v*12),3);b>.55&&T%6===0?Vh(_,w,R,.6,b,!1,x):(_.fillStyle="#fffbd3",_.globalAlpha=b*.55,_.beginPath(),_.arc(w-.4,R-.67,.72,0,2*Xs),_.fill())}if(i.dataset.no==="05"){_.save(),_.translate(325,187),_.rotate(14*Xs/180);for(let T=0;T<10;T++){let w=R=>[ro(R*Xs/5)*(R%2?11:22.8),-oo(R*Xs/5)*(R%2?11:22.8)];_.beginPath(),_.moveTo(0,0),_.lineTo(...w(T)),_.lineTo(...w(T+1)),_.closePath(),_.globalAlpha=.58*Math.pow(.5+.5*oo(g*1.19+T*1.88+v*13-m*8),7),_.fillStyle=T%2?"#ccfaff":"#fff",_.fill()}_.restore()}_.restore()}(f?h.concat(kh):u).forEach(([T,w,R],D)=>{let b=ro(.83*g+D*2.4+v*3.6),M=.5+.5*oo(g*(1.63+D%4*.221)+D*4.082+v*8+m*6),E=.05+.18*b*b+.79*Math.pow(M,8)+.64*Bh((T+(w-235)*.35-y)/43),z=!f&&D<l.length;Vh(_,T+(z?v*1.8:0),w-(z?m*1.4:0),R,Fc(E),D===2||D===3||D===11,.17*b+x)}),d>.02&&!f&&(_.fillStyle=Nc(_,208+v*645+m*44,79,.17*d,.44+x),_.fill(o,"evenodd")),_.restore(),t(_,f,g,v,m)}}var{min:Ys,max:co,abs:Le,sin:qs,cos:ao,PI:lo}=Math,We=lo/180,oi=(i,t=-1,e=1)=>Ys(e,co(t,i));function Hh({card:i,dlg:t,show:e,project:n,reset:s,restore:r,rotate:o,ready:a}){let c=i.querySelector(".sheet"),l=i.querySelector(".shade"),u=i.querySelector("#cc-front"),h=i.querySelector("#cc-back"),p=i.querySelector(".setting"),f=matchMedia("(prefers-reduced-motion: reduce)"),g=0,v=0,m=0,d=0,_=0,y=null,x=null,T=!1,w=0,R=0,D,b=-200,M=-200,E=!0,z=!1,O=()=>{!w&&!document.hidden&&z&&(!t||t.open)&&(w=requestAnimationFrame(lt))},W=null,K=!1,I=!1,V=104,N=0,Y=!1,tt,ot=U=>document.getElementById(U),bt=ot("inspect-edge"),gt=ot("edge-angle"),k=Uh({button:ot("cc-motion"),label:ot("cc-motion").querySelector("span"),status:ot("cc-motion-status"),available:()=>z&&!I&&(!t||t.open),wake:O,reduced:()=>f.matches}),j=()=>ot("cc-hint"),ft=i.getAttribute("aria-label"),ut=i.querySelector("#broche-cloud"),wt=new Path2D(ut.getAttribute("d")),pt=document.createElement("canvas").getContext("2d"),St=null;function At(U){if(!a()||T||I||x)return!1;let nt;if(W&&i.classList.contains("bound"))nt=W.paperPoint(U.clientX,U.clientY);else{let at=ut.getScreenCTM();if(at){let mt=new DOMPoint(U.clientX,U.clientY).matrixTransform(at.inverse());nt=[mt.x,mt.y]}else{let mt=i.getBoundingClientRect();nt=[400*(U.clientX-mt.left)/mt.width,580*(U.clientY-mt.top)/mt.height]}}return!!nt&&pt.isPointInPath(wt,...nt)}function L(){k.center(),St=x=y=null,v=g=m=d=_=0,Q(!1,!0),a()&&r(),!t&&location.hash==="#illustration"&&history.replaceState(history.state,"",location.pathname+location.search),A()}function F(U,nt){let at=St,mt=U.timeStamp;if(mt-nt.down>400)return St=null,!1;let Ct=U.pointerType==="touch"?26:11;return at&&at.kind===U.pointerType&&mt-at.t<360&&Math.hypot(U.clientX-at.x,U.clientY-at.y)<=Ct?(L(),!0):(St={t:mt,x:U.clientX,y:U.clientY,kind:U.pointerType},!1)}function A(){E=!0,O()}function X(){K||(K=!0,Nh(i,A,()=>{W=null,it(!1)}).then(U=>{W=U,W&&(location.hash==="#edge"&&!t?it(!0):A())}).catch(U=>console.warn("\u5361\u8FB9\u6682\u7528\u7EB8\u5F20\u9884\u89C8",U.message)))}function G(U){V=oi(Math.round(U*2)/2,39,141),gt.value=String(V),gt.setAttribute("aria-valuetext",V+" \u5EA6"),A()}function it(U){U&&!W||U===I||(U&&(Y=T),I=U,k.detail(I),tt=y=x=St=null,m=d=_=0,N=0,i.classList.remove("toy-hit"),i.classList.toggle("macro",I),ot("cc-switch").hidden=I,ot("edge-ui").hidden=!I,bt.setAttribute("aria-pressed",String(I)),i.setAttribute("aria-label",I?"\u5361\u8FB9\u7279\u5199\u3002\u5DE6\u53F3\u952E\u6539\u53D8\u89D2\u5EA6\uFF0C\u4E0A\u4E0B\u952E\u67E5\u770B\u5706\u89D2\uFF0C\u6309 Esc \u8FD4\u56DE\u6574\u5361\u3002":ft),!t&&!I&&location.hash==="#edge"&&history.replaceState(history.state,"",location.pathname+location.search+(Y?"#illustration":"")),I?(G(Y?129:121),j()&&(j().textContent="3\xD7\u3000\xB7\u3000\u5DE6\u53F3\u8F6C\u52A8\u3000\xB7\u3000\u4E0A\u4E0B\u770B\u5706\u89D2")):(v=g=Y?180:0,Q(Y,!0),a()&&s()),A())}bt.onclick=()=>it(!I),ot("edge-exit").onclick=()=>it(!1),ot("edge-mid").onclick=()=>{N=0,G(90)},gt.oninput=()=>G(Number(gt.value));let Q=(U,nt=!1)=>{(T!==U||nt)&&(T=U,u.setAttribute("aria-hidden",String(T)),h.setAttribute("aria-hidden",String(!T)),e(T))};function yt(U,nt=!1){if(X(),I){let vt=V*We;V<90&&n(vt,0,!0),D||(D=Oc(i)),D(V>90,f.matches?1.4:U/1e3,Math.sin(vt),0,.18),b=U,W.draw(vt,0,U,!0,N,f.matches);return}let at=ao(v*We),mt=qs(v*We),Ct=qs(m*We),dt=T?-mt:mt,Pt=Uc(v*We,m*We);c.style.transform=`scale(${Pt}) rotateX(${m}deg) rotateY(${v}deg)`;let Nt=i.clientWidth/400;i.style.setProperty("--distance",Nt*hn+"px"),i.style.setProperty("--leaf-half",Nt*Ci+"px"),l.style.transform=`translate(${Nt*(3+5*dt)}px,${Nt*(9+5*Le(mt))}px) scale(${co(.004,Le(at)**.92)*Pt},${Pt})`,l.style.opacity=1-.88*Le(mt),T||(p.style.transform=`translate(${Nt*1.8*dt}px,${-Nt*1.4*Ct}px)`,(nt||U-M>15||y)&&(n(Math.atan2(mt,at),m*We,nt),M=U)),D||(D=Oc(i)),D(T,f.matches?1.4:U/1e3,dt,Ct,Ys(1,Le(dt)*4+Le(Ct)*6)),b=U,W?.draw(v*We,m*We,U,!1,0,f.matches)}function lt(U){if(w=0,!z||document.hidden||t&&!t.open)return;let nt=E,at=!1;if(E=!1,I){(nt||!f.matches&&U-b>71)&&yt(U),f.matches||O();return}let mt=Ys(64,co(1,U-R));if(R=U,x){let Ct=oi((U-x.at)/x.ms,0,1),dt=x.click?Ct*Ct*(3-2*Ct):1-(1-Ct)**3;v=x.from+(g-x.from)*dt,m=x.pitch*(1-dt)+qs(lo*Ct)*(x.click?3:1.2),Ct===1&&(x=null,v=g=g%360,m=0,at=!0),nt=!0}else if(y)nt&&(v=y.angle,m=y.pitch,y.model&&y.moved&&y.to!==y.px&&(o((y.to-y.px)*lo*1.68/y.w,!1),y.px=y.to));else{let Ct=f.matches?1:1-Math.exp(-mt*(k.active?.021:.015)),[dt,Pt]=k.sample(),Nt=g+(k.active?dt:d),vt=k.active?Pt:_,Lt=Nt-v,Wt=vt-m;Le(Lt)+Le(Wt)>.027?(v+=Lt*Ct,m+=Wt*Ct,nt=!0):(v!==Nt||m!==vt)&&(v=Nt,m=vt,nt=at=!0)}if(nt)Q(ao(v*We)<0),yt(U,at);else if(!f.matches&&U-b>46&&D){let Ct=qs(v*We)*(T?-1:1),dt=qs(m*We);D(T,U/1e3,Ct,dt,Ys(1,Le(Ct)*4+Le(dt)*6)),b=U,W?.draw(v*We,m*We,U,!1,0,f.matches)}(!f.matches||x||E)&&O()}function P(U,nt){let at=Le(U-v);d=_=0,y=null,g=U,f.matches||at<.28?(x=null,v=g,m=0,Q(ao(v*We)<0),E=!0,a()&&s()):x={from:v,at:performance.now(),pitch:m,click:nt,ms:nt?685:Ys(486,204+at*1.89)},O()}function S(U,nt=!0,at=-1){St=null,i.classList.remove("toy-hit"),I&&it(!1);let mt=U?180:0;if(!nt){v=g=mt,m=d=_=0,x=y=null,Q(U,!0),E=!0,O();return}let Ct=mt+Math.round((v-mt)/360)*360;Le(Ct-v)>159&&Math.sign(Ct-v)!==at&&(Ct+=at*360),P(Ct,!0)}function B(U,nt=!1){if(I){tt=null;return}if(!y||y.id!==U.pointerId)return;let at=y;if(y=null,nt||Z(U,at),nt||at.moved)St=null;else if(F(U,at))return;if(at.model){at.moved&&o(nt?0:(at.to-at.px)*lo*1.68/at.w,!0),(U.pointerType!=="mouse"||nt||!At(U))&&i.classList.remove("toy-hit"),A();return}if(!at.moved&&!at.interrupted){O();return}v=at.angle,m=at.pitch;let mt=v-at.anchor,Ct=performance.now()-at.last<130&&Le(at.speed)>.54&&Le(mt)>25&&at.speed*mt>0,dt=!nt&&(Ct||Le(mt)>=89.98);P(at.anchor+(dt?Math.sign(mt)*180:0),!1)}function Z(U,nt){let at=U.clientX-nt.x,mt=U.clientY-nt.y,Ct=performance.now(),dt=U.clientX-nt.px;if((Le(at)>nt.slop||Le(mt)>nt.slop)&&(nt.moved=!0),!!nt.moved){if(nt.model){nt.to=U.clientX;return}Le(dt)>.5&&(nt.speed=dt/co(Ct-nt.last,10),nt.last=Ct,nt.px=U.clientX),nt.angle=nt.anchor+oi(nt.orig-nt.anchor+at/nt.w*198,-180,180),nt.pitch=f.matches?0:oi(nt.origTip-mt/nt.w*35,-14,14)}}i.addEventListener("pointerdown",U=>{if(!U.isPrimary||U.button!==0)return;if(I){tt={x:U.clientX,y:U.clientY,a:V,h:N,id:U.pointerId},i.setPointerCapture(U.pointerId);return}let nt=At(U),at=!!x;i.classList.toggle("toy-hit",nt),nt||(d=_=0),x=null,y={id:U.pointerId,model:nt,interrupted:at,down:U.timeStamp,slop:U.pointerType==="touch"?6:3,x:U.clientX,y:U.clientY,px:U.clientX,to:U.clientX,w:i.clientWidth,last:performance.now(),speed:0,anchor:Math.round(v/180)*180,orig:v,origTip:m,angle:v,pitch:m,moved:!1},i.setPointerCapture(U.pointerId),O()}),i.addEventListener("pointermove",U=>{if(I){tt?.id===U.pointerId&&(N=oi(tt.h+(U.clientY-tt.y)*690/i.clientHeight,-278,278),G(tt.a+(U.clientX-tt.x)*131/i.clientWidth));return}if(y&&y.id===U.pointerId){Z(U,y),E=!0,O();return}if(!y&&!x&&U.pointerType==="mouse"){if(i.classList.toggle("toy-hit",At(U)),f.matches)return;let nt=i.getBoundingClientRect();d=oi((U.clientX-nt.left)/nt.width-.5,-.5,.5)*37,_=oi(.5-(U.clientY-nt.top)/nt.height,-.5,.5)*18.8,O()}}),i.addEventListener("pointerleave",()=>{i.classList.remove("toy-hit"),d=_=0,O()}),i.addEventListener("pointerup",U=>B(U));for(let U of["pointercancel","lostpointercapture"])i.addEventListener(U,nt=>B(nt,!0));i.addEventListener("dragstart",U=>U.preventDefault()),i.addEventListener("keydown",U=>{if(!(U.metaKey||U.ctrlKey||U.altKey)){if(I){let nt={ArrowLeft:-2,ArrowRight:2,ArrowUp:1,ArrowDown:-1}[U.key];U.key==="Escape"&&(U.preventDefault(),it(!1)),nt&&(U.preventDefault(),Le(nt)===1?(N=oi(N+nt*23,-278,278),A()):G(V+nt));return}if(U.key==="ArrowLeft"||U.key==="ArrowRight"){U.preventDefault();let nt=U.key==="ArrowLeft"?-1:1;U.shiftKey&&!T?o(nt*.18):x||S(!T,!0,nt)}else U.key===" "||U.key==="Enter"?(U.preventDefault(),x||S(!T)):(U.key==="Home"||U.key==="End")&&(U.preventDefault(),U.key==="Home"?L():S(!0))}});function et(){I&&it(!1),x=y=St=null,d=_=m=0,v=g=Math.round(v/180)*180%360,Q(ao(v*We)<0,!0),E=!0,a()&&s(),O()}return new IntersectionObserver(([U])=>{z=U.isIntersecting,k.sync(),E=!0,z?O():(cancelAnimationFrame(w),w=0)}).observe(i),new ResizeObserver(()=>{E=!0,O()}).observe(i),document.addEventListener("visibilitychange",O),window.addEventListener("beforeprint",et),f.addEventListener("change",et),t&&t.addEventListener("close",()=>{k.stop(),et()}),Q(!1,!0),O(),{go:S,settle:et,detail:it,repaint(U){U?W?.flag():W?.refresh()}}}function Gh(i){let t=pt=>document.getElementById(pt),e=t("collector"),n=t("artwork"),s=n.dataset.no,r=s==="01",o=s==="03",a=t("portrait"),c=a.getContext("2d"),l=t("archival"),u=t("save-status"),h,p,f,g,v,m,d,_=0,y=!1,x=0,T=0,{PI:w,cos:R,sin:D,abs:b}=Math,M=matchMedia("(pointer:coarse)").matches?520:710,E=s==="07"||s==="05"?0:s==="04"?.025:o?.083:r?-.084:-.135,z=1520,O=pt=>{u.textContent=pt,u.hidden=!pt},W=Ih(n,()=>{y&&f&&Y(_)}),K=[],I=[];function V(){if(!f){let F=function(A,X,G,it,Q){K.push(new q(A,.06,X)),I.push(new q);let yt=new Fe({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){vec2 q=2.*v-1.;gl_FragColor=vec4(.29,.105,.16,"+Q+"*exp(-4.*dot(q,q))*(1.-smoothstep(.6,1.,length(q))));}"}),lt=new Ie(new rs(G*2,it*2),yt);lt.rotation.x=-w/2,lt.position.set(A,.06,X),lt.renderOrder=-3,L.add(lt)};if(f=i(),!f?.renderer||!f?.model)throw Error("WebGL 2 unavailable");v=new as,g=new xn,v.add(g);let St=f.model.clone();St.position.set(0,0,0);let At=new Map;St.traverse(A=>{A.visible=!0;let X=A.material;if(s==="05"&&/^(内层|外层)/.test(A.name)){let G=f.model.getObjectByName(A.name)?.drape;G&&(A.geometry=G.rest)}if(X?.isShaderMaterial){if(!At.has(X)){let G=X.clone();G.vertexShader.includes("attribute vec3 pileN;")&&(G.vertexShader=G.vertexShader.replace("if(tip.w>1.){",`
            float key=dot(n,normalize(vec3(-.63,.79,.43)));
            float rim=pow(1.-clamp(dot(n,v),0.,1.),2.8);
            float tone=dot(dye,vec3(.26,.64,.10));
            float shade=1.-smoothstep(-.77,.47,key);
            dye*=1.-shade*vec3(.096,.089,.063);
            dye+=tone*vec3(.054,.025,.014)*smoothstep(.16,.93,key);
            dye+=rim*vec3(.096,.092,.146)*(.39+.61*smoothstep(-.8,.16,n.x));
            dye+=vec3(.062,.026,.018)*smoothstep(.38,.96,-n.y);
            dye+=.014*smoothstep(.86,.97,pigment.g);
            // Preserve directional variation in the tips inside the highlight.
            vec3 high=max(dye-.888,vec3(0.));
            dye=min(dye,vec3(.888))+.107*(1.-exp(-high*8.85));
            dye+=.038*(t-.60)+.017*clamp(tip.w,-.5,.5);
            if(tip.w>1.){`)),G.uniforms.silkEye?.value&&+s<=3?G.fragmentShader=G.fragmentShader.replace("rgb=mix(rgb,vec3(.367,.324,.354)",`
              vec2 glintAt=vec2(u+.284-.136*r.x,f-.345-.088*r.y);
              float gloss=exp(-dot(glintAt,glintAt*vec2(36.,67.)));
              rgb*=vec3(.855,.824,.893);
              rgb+=vec3(.611,.554,.482)*gloss+vec3(.058,.038,.074)*exp(-27.*pow(abs(f+.47-.151*u*u),2.));
              rgb=mix(rgb,vec3(.367,.324,.354)`):G.uniforms.silkEye?.value&&(G.fragmentShader=G.fragmentShader.replace("float windowLine=f+",`
              vec2 lens=vec2(u,f);
              vec2 pin=lens-vec2(-.308+.145*r.x,.395+.086*r.y);
              vec2 bloom=pin*vec2(.91,1.29);
              float glint=exp(-43.*dot(bloom,bloom));
              float soft=exp(-7.*dot(bloom,bloom));
              rgb*=vec3(.844,.80,.874);
              rgb+=vec3(.75,.69,.61)*glint+vec3(.115,.096,.076)*soft;
              rgb+=vec3(.089,.066,.113)*exp(-24.*pow(abs(f+.53-.16*u*u),2.)-2.9*u*u);
              float windowLine=f+`)),G.uniforms.viewGroup&&(G.uniforms.viewGroup.value=0),G.fragmentShader=G.fragmentShader.replace(/}\s*$/,`
           vec3 baseInk = clamp(gl_FragColor.rgb, 0.0, 1.0);
           vec3 levels = baseInk * (1.0 - .63 * (1.0-baseInk) * (1.0-baseInk));
           gl_FragColor.rgb = clamp(mix(vec3(dot(levels,vec3(.299,.587,.114))),levels,1.105),0.,1.);
         }`),At.set(X,G)}A.material=At.get(X)}}),g.add(St),m=new Ue(28,1,1,4e3),g.scale.setScalar(.878);let L=new xn;F(0,-8,95,80,.25),F(-25,46,32,26,.39),F(27,46,32,26,.39),g.add(L)}let pt=f.renderer;d={ratio:pt.getPixelRatio(),size:pt.getSize(new Ft)},pt.setPixelRatio(1),p=0}function N(pt,St,At=0,L=!1,F=0){if(x=F,T=At,!f||!y)return;let A=f.renderer;pt!==p&&(A.setSize(pt,pt,!1),a.width=a.height=pt,p=pt);let X=Rh(.216*Math.tanh(F/.227),.122*Math.tanh(At/.125));g.rotation.set(.115,St,0,"XYZ"),g.position.set(g.scale.x*(2*R(St)-6*D(St)),-128,-131),Ph(m,X),A.render(v,m);if(window.collectRaw?.(A.domElement))return;for(let it=0;it<I.length;it++)I[it].copy(K[it]).applyMatrix4(g.matrixWorld);if(W.compose(c,A.domElement,X,pt,I),h?.repaint(L),a.hidden=!1,l&&(l.hidden=!0),L)return;let G=Math.atan2(D(St),R(St));t("faceA").setAttribute("aria-pressed",String(b(G-E)<.02)),t("sideCard")&&t("sideCard").setAttribute("aria-pressed",String(b(b(G)-1.19)<.02)),t("faceB").setAttribute("aria-pressed",String(b(b(G)-w)<.02))}function Y(pt,St=z){_=pt,f&&N(St,pt)}function tt(){if(!y){e&&!e.open&&e.showModal(),y=!0;try{V();let pt=f.reviewYaw?.()??(location.hash==="#back-card"?w:location.hash==="#side-card"?-1.19:E);Y(pt),t("pose").hidden=t("cc-front").getAttribute("aria-hidden")==="true"}catch(pt){console.warn("\u4F7F\u7528\u9759\u6001\u6536\u85CF\u5361",pt),f=null,a.hidden=!0,l&&(l.hidden=!1),t("pose").hidden=!0,O("\u5F53\u524D\u8BBE\u5907\u4F7F\u7528\u6A21\u578B\u7684\u6B63\u9762\u6E32\u67D3\u56FE\u3002")}h&&gt(bt)}}e?(t("showCard").onclick=tt,t("cardEnd").onclick=()=>e.close(),e.addEventListener("close",()=>{y=!1,f&&d&&(f.renderer.setPixelRatio(d.ratio),f.renderer.setSize(d.size.x,d.size.y,!1),f.refresh())}),e.addEventListener("click",pt=>{pt.target===e&&e.close()}),["#card","#side-card"].includes(location.hash)&&tt(),window.addEventListener("hashchange",()=>{["#card","#side-card"].includes(location.hash)&&tt()})):tt(),(window.drawDoll=Y,window.startDoll=E,t("faceA").onclick=()=>Y(E)),t("sideCard")&&(t("sideCard").onclick=()=>Y(-1.19)),t("faceB").onclick=()=>Y(w);let ot=t("turnCard"),bt=!1;function gt(pt){bt=pt,t("pose").hidden=bt||!f,ot.setAttribute("aria-pressed",String(bt)),ot.querySelector("span").textContent=bt?"\u7FFB\u56DE\u7ED2\u5076":"\u7FFB\u5230\u63D2\u753B",t("cc-hint")&&(t("cc-hint").textContent=bt?"\u5DE6\u53F3\u62D6\u52A8\u7FFB\u56DE\u7ED2\u5076\u3000\xB7\u3000\u53CC\u51FB\u56DE\u6B63":f?"\u7A97\u5185\u8F6C\u73A9\u5076\u3000\xB7\u3000\u7A97\u5916\u7FFB\u5361\u3000\xB7\u3000\u53CC\u51FB\u56DE\u6B63":"\u5DE6\u53F3\u62D6\u52A8\u7FFB\u5361\u3000\xB7\u3000\u53CC\u51FB\u56DE\u6B63")}function k(pt,St,At){if(!y||!f)return;let L=(A,X,G)=>b(A)<=X?A:Math.sign(A)*(X+G*Math.tanh((b(A)-X)/G));pt=L(pt,.22,.094),St=L(St,.105,.053),!(b(pt-x)+b(St-T)<(At?1e-4:.006)&&(!At||p===z))&&N(At?z:M,_,St,!0,pt)}function j(pt,St=!0){!y||!f||(_=Math.atan2(D(_+pt),R(_+pt)),N(St?z:M,_,T,!St,x))}h=Hh({card:n,dlg:e,show:gt,project:k,reset:()=>Y(_),restore:()=>Y(E),rotate:j,ready:()=>y&&!!f});let ft=h.go;if(ot.onclick=()=>ft(!bt),!e){let pt=t("tagCompare"),St=t("ref-label"),At=t("real-tag"),L=t("ref-progress"),F=t("cc-others");F.onclick=()=>{let X=t("cc-other");X.hidden=!X.hidden,F.setAttribute("aria-expanded",String(!X.hidden))};let A=X=>{St.hidden=!X,pt.setAttribute("aria-expanded",String(X)),pt.textContent=X?"\u6536\u8D77\u539F\u56FE":"\u5BF9\u7167\u539F\u56FE",St.parentElement.classList.toggle("inspecting",X),X&&!At.getAttribute("src")&&(At.onload=()=>{L.hidden=!0,At.hidden=!1},At.onerror=()=>{L.hidden=!1,L.textContent="\u539F\u56FE\u8F7D\u5165\u5931\u8D25\uFF0C\u53EF\u6253\u5F00\u9650\u5B9A\u51FA\u5904\u67E5\u770B\u3002",At.removeAttribute("src")},At.src=At.dataset.src),matchMedia("(max-width: 741px)").matches&&(matchMedia("(orientation: landscape)").matches&&X?St:n).scrollIntoView({block:"start"})};pt.onclick=()=>A(St.hidden),t("hide-ref").onclick=()=>{A(!1),pt.focus({preventScroll:!0})},document.addEventListener("keydown",X=>{X.key==="Escape"&&!St.hidden&&A(!1)}),location.hash==="#tag"&&A(!0),ft(location.hash==="#illustration",!1),window.addEventListener("hashchange",()=>location.hash==="#edge"?h.detail(!0):ft(location.hash==="#illustration"))}async function ut(pt=bt,St=0){await document.fonts.ready,pt||(await W.art.decode(),f||await l.decode());let At=document.createElement("canvas");At.width=1600,At.height=2320;let L=At.getContext("2d"),F=t(pt?"cc-back":"cc-front").querySelector("svg").cloneNode(!0);F.setAttribute("width","1600"),F.setAttribute("height","2320");let A=new Image,X=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(F)],{type:"image/svg+xml;charset=utf-8"}));try{A.src=X,await A.decode(),L.drawImage(A,0,0,1600,2320)}finally{URL.revokeObjectURL(X)}if(!pt){f&&N(z,_,0,!1,St),L.drawImage(f?a:l,40,400,1520,1520);let G=n.querySelector("svg.setting").cloneNode(!0);G.setAttribute("width","1600"),G.setAttribute("height","2320");let it=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(G)],{type:"image/svg+xml;charset=utf-8"}));try{let Q=new Image;Q.src=it,await Q.decode(),L.drawImage(Q,0,0,1600,2320)}finally{URL.revokeObjectURL(it)}}return At}let wt=(pt,St="image/png")=>new Promise((At,L)=>pt.toBlob(F=>F?At(F):L(Error(St)),St,.98));t("saveCard").onclick=async function(){if(!this.disabled){this.disabled=!0;try{h.settle();let pt=bt,St=await ut(pt),At=await wt(St),L=URL.createObjectURL(At),F=document.createElement("a");F.download=s+"-"+n.dataset.name+(pt?"\xB7\u63D2\u753B\u80CC\u9762":"\xB7\u6536\u85CF\u5361")+".png",F.href=L,document.body.appendChild(F),F.click(),F.remove(),setTimeout(()=>URL.revokeObjectURL(L),45e3)}catch(pt){O("\u4FDD\u5B58\u672A\u5B8C\u6210\uFF0C\u53EF\u5355\u72EC\u6253\u5F00\u540E\u9009\u62E9\u6253\u5370\u3002"),console.error(pt)}finally{this.disabled=!1}}},t("printer")&&(t("printer").onclick=()=>window.print())}function Wh(i,t,e,n){let c=new Float32Array(2737152),l=new Int8Array(i.length),u=(v,m,d)=>Math.floor(v)+132*Math.floor(m)+25344*Math.floor(d),h=1/2.02,p=(v,m,d,_)=>{let y=u(v,m,d),x=v-Math.floor(v),T=m-Math.floor(m),w=d-Math.floor(d),R=_*(1-T)*(1-w),D=_*T*(1-w),b=_*(1-T)*w,M=_*T*w;c[y]+=R*(1-x),c[y+1]+=R*x,c[y+132]+=D*(1-x),c[y+132+1]+=D*x,c[y+25344]+=b*(1-x),c[y+25344+1]+=b*x,c[y+25344+132]+=M*(1-x),c[y+25344+132+1]+=M*x},f=(v,m,d)=>{let _=u(v,m,d),y=v-Math.floor(v),x=m-Math.floor(m),T=d-Math.floor(d),w=_+25344;return(1-T)*((1-x)*((1-y)*c[_]+y*c[_+1])+x*((1-y)*c[_+132]+y*c[_+132+1]))+T*((1-x)*((1-y)*c[w]+y*c[w+1])+x*((1-y)*c[w+132]+y*c[w+132+1]))};for(let v=0;v<i.length;v+=4){if(!i[v+3])continue;let m=66+h*i[v],d=10+h*i[v+1],_=54+h*i[v+2],y=h*t[v],x=h*t[v+1],T=h*t[v+2];p(m+y,d+x,_+T,.57),p(m+.68*y,d+.68*x,_+.68*T,.43)}for(let v of[1,132,25344])for(let m=0;m<v;m++){let d=0;for(let _=m;_<c.length-v;_+=v){let y=c[_];c[_]=.25*(d+2*y+c[_+v]),d=y}}let g=v=>Math.max(-127,Math.min(127,Math.round(v*127)));for(let v=0,m=0;v<i.length;v+=4,m+=3){if(!i[v+3])continue;let d=e[m]/127,_=e[m+1]/127,y=e[m+2]/127,x=66+h*(i[v]+t[v])+.38*d,T=10+h*(i[v+1]+t[v+1])+.38*_,w=54+h*(i[v+2]+t[v+2])+.38*y,R=f(x+.6*d,T+.6*_,w+.6*y),D=f(x-.88,T,w)-f(x+.88,T,w),b=f(x,T-.88,w)-f(x,T+.88,w),M=f(x,T,w-.88)-f(x,T,w+.88),E=D*d+b*_+M*y,z=1/Math.sqrt(9*n*n+D*D+b*b+M*M);l[v]=g((D-E*d)*z),l[v+1]=g((b-E*_)*z),l[v+2]=g((M-E*y)*z),l[v+3]=g(R/(R+2.65*n))}return l}function qh(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ne,l=0;for(let u=0;u<i.length;++u){let h=i[u],p=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(e){let u=0,h=[];for(let p=0;p<i.length;++p){let f=i[p].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=i[p].attributes.position.count}c.setIndex(h)}for(let u in r){let h=Xh(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let p=0;p<h;++p){let f=[];for(let v=0;v<o[u].length;++v)f.push(o[u][v][p]);let g=Xh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Xh(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new Ae(o,e,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/e;for(let p=0,f=u.count;p<f;p++)for(let g=0;g<e;g++){let v=u.getComponent(p,g);a.setComponent(p+h,g,v)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var j0=(i,t,e)=>new q(i,t,e),{sin:un,cos:Zs,sqrt:ds,min:Oe,max:xe,floor:ai}=Math,ps=(i,t)=>new Me(i,t),Q0=2*Math.PI,zc=7121995,Re=()=>(zc=Math.imul(1664525,zc)+1013904223>>>0)/4294967296,qe=i=>[0,2,4].map(t=>parseInt(i.slice(t,t+2),16)/255),ho=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Yh=`
float hash(vec3 p){
 p=fract(p*vec3(.1031,.1030,.0973));
 p+=dot(p,p.yxz+33.33);
 return fract((p.x+p.y)*p.z);
}
vec3 lightCloth(vec3 pigment,vec3 n,vec3 view,float oc,float lustre,float velvet){
 float s=clamp(dot(n,view),0.,1.);
 vec3 key=normalize(vec3(-.54,.94,.675));
 vec3 fill=normalize(vec3(.68,.29,.46));
 vec3 window=normalize(vec3(.46,.77,-.78));
 float a=dot(n,key),b=dot(n,fill),c=dot(n,window);
 float d=pow(max(.5+.5*a,0.),1.58);
 float edge=pow(1.-s,3.);
 vec3 base=pigment*(vec3(.722,.687,.684)+d*vec3(.302,.341,.36)+(.5+.5*b)*vec3(.055,.06,.069)+.07*max(0.,c));
 base+=vec3(.045,.028,.016)*max(0.,-n.y);
 float gleam=pow(max(0.,dot(n,normalize(key+view))),mix(9.,39.,lustre));
 base+=(.011+.126*lustre)*gleam*vec3(1.,.98,.93);
 base+=vec3(1.,.98,.943)*edge*(.038+.088*velvet+.134*pow(max(c,0.),2.));
 return base*mix(vec3(.72,.641,.669),vec3(1.),oc);
}
`;function tx(i){let t=i.velvet||0,e=i.sheen||0,n=i.metal||0,s=i.glass||0,r=i.alpha!=null;return new Fe({defines:i.napDir===5?{MITTEN:1}:i.snowNet?{SNOW_NET:1}:i.sheerSleeve?{SHEER_SLEEVE:1}:{},side:cn,transparent:r,depthWrite:!r||i.weave===18,uniforms:{sheen:{value:e},nap:{value:t},metal:{value:n},glass:{value:s},alpha:{value:i.alpha??1},sparkle:{value:i.shimmer||0},diffuseVeil:{value:i.veil||0},silkEye:{value:i.eye?1:0},clothType:{value:i.weave||0}},vertexShader:`attribute vec2 loomUV;varying vec2 silkUV;attribute vec3 tint;attribute float clearance;varying vec3 P,N,V,C;varying float ao;varying vec2 st;
 void main(){vec4 eye=modelViewMatrix*vec4(position,1.);N=normalMatrix*normal;V=-eye.xyz;P=position;C=tint;ao=clearance;st=uv;silkUV=loomUV;
 gl_Position=projectionMatrix*eye;}`,fragmentShader:Yh+`
 varying vec3 P,N,V,C;varying float ao;varying vec2 st;varying vec2 silkUV;
 uniform float nap,metal,sheen,glass,alpha,sparkle,diffuseVeil,silkEye,clothType;
 void main(){
    vec3 n=normalize(N),v=normalize(V);
    if(dot(n,v)<0.)n=-n;
    float grain=hash(floor(P*3.9));
    float edge=1.-clamp(dot(n,v),0.,1.);
    float speckle=hash(floor(P*1.68));
    vec3 rgb=lightCloth(C,n,v,ao,sheen,nap);
    rgb=mix(rgb,C*(.957+.035*dot(n,v))+.04*edge,diffuseVeil);
    rgb+=vec3(.023+nap*.076)*(grain-.5);
    if(metal>.01){
      vec3 r=reflect(-v,n);
      float f=.55+.25*r.y+.33*smoothstep(.1,.23,r.y)+.38*exp(-92.*pow(abs(r.y+.34),2.))+.22*pow(abs(r.x),6.);
      rgb=mix(rgb,C*f+.265*pow(abs(r.z),11.)+.135*edge,metal);
    }
    if(glass>.01){
      vec3 r=reflect(-v,n);
      float spec=pow(max(0.,dot(r,normalize(vec3(-.46,.5,1.)))),23.);
      float softSpot=exp(-23.*(r.x-.27)*(r.x-.27)-5.83*(r.y-.43)*(r.y-.43));
      float ribbon=exp(-75.*pow(abs(r.y-.36+.16*r.x),2.))*smoothstep(-.88,.11,r.x);
      rgb=mix(rgb,vec3(.953,.678,.775)*(.886+.19*n.y),.42);
      rgb+=glass*(spec*.39+.172*pow(edge,2.3)+.26*softSpot+.29*ribbon);
      float arc=exp(-128.*pow(abs(r.y+.194+.255*r.x*r.x+.177*r.x),2.));
      float catchLight=exp(-26.*pow(abs(r.x+.39),2.)-54.*pow(abs(r.y-.044),2.));
      rgb+=glass*(.293*arc+.321*catchLight)*smoothstep(.47,.92,r.z);
    }

    if(clothType>7.5&&clothType<8.5){
       float flash=pow(max(0.,dot(n,normalize(v+vec3(-.47,.67,.88)))),16.);
       rgb+=vec3(.42,.38,.295)*flash;
    }
    if(clothType>=5.5&&clothType<=7.5)rgb*=.958;
    float opacity=alpha;
    if(silkEye>.5){
      float u=(P.x-(P.x<0.?-47.83:47.22))/9.34;
      float f=(P.y-(P.x<0.?159.48:159.32))/13.76;
      float rim=smoothstep(.58,.96,st.y);
      vec3 r=reflect(-v,n);
      float lower=.5+.5*dot(n,normalize(vec3(-.52,-.37,.72)));
      float bank=f+.142*u-.121*u*u+.069*r.y+.06;
      float pane=smoothstep(-.49,.52,bank)*(1.-smoothstep(.47,1.28,bank));
      float gleam=exp(-6.1*pow(abs(r.x+.31),2.)-13.2*pow(abs(r.y-.281),2.));
      float side=smoothstep(.18,.84,-u)*smoothstep(.22,.62,f);
      rgb=vec3(.396,.384,.427)+vec3(.106,.108,.115)*pow(lower,2.8)-.007*f;
      rgb-=vec3(.028,.028,.028)*pane+.061*rim;
      rgb+=vec3(.051,.052,.059)*gleam+.072*side+.022*(grain-.5)+.057*exp(-6.8*(u+.39)*(u+.39)-14.*(f-.52)*(f-.52));
      rgb+=.111*exp(-16.*(u+.25)*(u+.25)-29.*(f-.54)*(f-.54));
      float windowLine=f+.18*u-.154*u*u+.12;
      rgb-=.043*smoothstep(-.04,.041,windowLine)*(1.-smoothstep(.29,.96,abs(u+.11)));
      rgb+=.079*exp(-90.*pow(abs(f-.67-.05*u),2.))*smoothstep(.05,.64,-u);
      rgb+=.019*exp(-70.*(r.x+.11)*(r.x+.11))*pane;
      rgb=mix(rgb,vec3(.367,.324,.354),smoothstep(.74,1.,st.y)*.642);
    }
    if(clothType>.5&&clothType<26.5){
      vec2 loom=vec2(P.x+.35*P.y+.22*P.z,P.y+.28*P.z-.27*P.x);
      vec2 rate=1.-smoothstep(vec2(.24),vec2(.72),fwidth(loom));
      vec2 threadWave=cos(loom*vec2(10.2,11.8))*rate;
      float weave=threadWave.x*threadWave.y;
      float fuzz=hash(floor(P*1.68)+floor(P*3.53))-.5;
      if(clothType<1.5){
         rgb+=vec3(.057*weave+.022*(threadWave.x+threadWave.y)+.071*fuzz+.023*rate.x*rate.y*sin(loom.x*6.24)*sin(loom.y*6.27));
         rgb+=vec3(.025,.016,.023)*pow(1.-abs(n.y),5.);
         opacity*=.925+.055*weave+.055*fuzz;
      }else if(clothType<2.5){
         float thread=sin(17.21*(P.y-.055*P.x+.038*P.z+.04*sin(P.x*3.)));
         rgb+=vec3(.045*thread*rate.y+.044*weave+.141*fuzz);
         rgb+=vec3(.13,.085,.112)*pow(max(0.,dot(n,normalize(vec3(-.23,.52,1.)))),8.);
      }else if(clothType<3.5){
         // Fine honeycomb net, with denser scalloped headings.
         vec2 p=loom*vec2(1.05,.81);
         vec2 i=vec2(1.732,1.);
         vec2 a=mod(p,i)-i*.5,b=mod(p+i*.5,i)-i*.5;
         vec2 f=abs(dot(a,a)<dot(b,b)?a:b);
         float w=max(f.y,dot(f,vec2(.866,.5)));
         float thread=mix(.46,smoothstep(.295,.49,w),rate.y);
         opacity*=.32+.98*thread+.27*smoothstep(.78,.93,st.y);
         rgb+=.032+.06*thread;
      }else if(clothType<4.5){
         float ridge=cos(6.28318*(st.x*175.+st.y*2.));
         rgb+=.278*fuzz+.086*ridge+.139*weave+.065*pow(abs(n.z),6.);
      }else if(clothType<5.5){
         // Dyed organza on a bias. The brushed satin glints travel over
         // the folds with the viewer while the mesh stays fixed to the cloth.
         vec3 R=reflect(-v,n);
         float band=.435*R.x-.794*R.y+.18*R.z;
         float shift=.5+.5*sin(4.33*band+.088*abs(P.x)+.071*P.y);
         float sheen1=exp(-38.*pow(abs(band-.16),2.));
         float sheen2=exp(-66.*pow(abs(.82*R.x+.31*R.y-.49),2.));
         vec3 colour=mix(vec3(.974,.707,.824),vec3(.786,.976,.702),shift);
         float shade=.72+.195*max(0.,dot(n,normalize(vec3(-.54,.74,.91))))+.069*ao;
         vec2 bias=vec2(abs(P.x)+.32*P.y,P.y-.32*abs(P.x))*1.067;
         vec2 screen=1.-smoothstep(vec2(.17),vec2(.61),fwidth(bias));
         vec2 gauze=cos(6.283185*bias)*screen;
         rgb=C*shade*mix(vec3(1.),colour,.53);
         rgb+=.187*sheen1*mix(colour,vec3(1.),.32)+.131*sheen2*vec3(.85,1.,.69);
         rgb+=.022*(gauze.x+gauze.y)+.144*fuzz+.087*pow(edge,.72);
         opacity*=.954+.034*(gauze.x+gauze.y)+.116*fuzz;
      }else if(clothType<6.5){
         float pattern=sin(loom.x*6.2+P.y*1.6)*sin(loom.y*6.2-P.x*1.1);
         rgb+=.084*fuzz+.045*pattern*rate.x*rate.y+.049*weave+.062*max(0.,n.y);
         float satin=pow(max(0.,dot(n,normalize(vec3(-.4,.82,1.1)))),13.);
         rgb+=.088*satin+vec3(.026,.01,.022)*pow(edge,1.14);
      }else if(clothType>18.5){
         vec3 H=normalize(v+vec3(-.56,.74,.66));
         vec3 R=reflect(-v,n);
         float top=clamp(dot(n,normalize(vec3(-.48,.86,.46))),-1.,1.);
         float lobe=pow(max(0.,dot(n,H)),17.);
         if(clothType<19.5){
           // A lam\xE9 jersey has courses, wales and short specular floats.
           // Unroll the cone with the join at the back. The star uses the
           // corresponding pattern piece, measured before padding and tilt.
           vec2 cloth;
           if(P.y>190.){
             float a=6.2831853*st.x-1.57079633;
             float theta=atan(sin(a),cos(a))*.446;
             float slant=77.8*(1.-st.y);
             cloth=vec2(sin(theta)*slant,77.8-cos(theta)*slant);
             cloth=mat2(.583,-.812,.812,.583)*cloth;
           }else{
             cloth=mat2(.448,.894,-.894,.448)*silkUV;
           }
           vec2 stitch=cloth*vec2(1.03,1.42);
           stitch+=vec2(.058*sin(stitch.y*.826)+.04*cos(stitch.y*1.66),.058*cos(stitch.x*1.43));
           vec2 foot=fwidth(stitch);
           vec2 resolved=1.-smoothstep(vec2(.28),vec2(.81),foot);
           vec2 cell=fract(stitch)-.5;
           float row=abs(cell.x);
           float pitch=cell.y+.56*row-.37;
           float loop=cos(6.2831853*pitch)*resolved.y;
           float thread=cos(6.2831853*cell.x)*resolved.x;
           float returnLeg=cos(12.56637*cell.x+1.02*sin(pitch*6.2831853))*resolved.x*resolved.y;
           float gap=smoothstep(.306,.496,row)*resolved.x;
           float twist=sign(cell.x)*.17*sin(6.2831853*pitch);
           vec2 id=floor(stitch);
           float randomYarn=hash(id.xyy+vec3(4.3,2.2,17.9));
           float spec=hash(vec3(id,step(0.,cell.x)+step(.04,cell.y)*3.));
           float shine=smoothstep(.63,.965,spec+.19*R.x+twist+.14*R.y);
           float shoulder=exp(-4.8*pow(abs(R.x+.56),2.)-3.7*pow(abs(R.y-.23),2.));
           float window=exp(-35.*pow(abs(R.x+.655+.23*R.y),2.));
           float pale=.709+.043*top+.081*lobe+.093*shoulder+.094*window+.084*edge;
           float fine=1.-smoothstep(.42,1.,min(foot.x,foot.y));
           float silver=pale+.062*loop+.077*thread-.041*returnLeg-.082*gap;
           if(P.y<190.)silver+=.028+.054*gap+.042*(spec-.5)+.048*loop-.028*thread;
           silver+=(.146*(randomYarn-.5)+.16*(spec-.5)+.198*shine-.037)*(.09+.91*fine);
           silver+=.067*fuzz+.045*(grain-.5)+.041*hash(floor(P*3.1))-.023;
           rgb=vec3(.987,.996,1.043)*silver*(.82+.18*ao);
         }else if(clothType<20.5||clothType>22.5&&clothType<23.5){
           // Two oppositely inclined chains share each junction. Analytic
           // thread coverage tends to the mean opacity when zoomed out.
           vec2 cloth=silkUV;
           vec2 xy=mat2(.772,.636,-.636,.772)*cloth;
           vec2 tex=vec2(xy.x+.19*xy.y,xy.y-.04*xy.x)*vec2(.963,.987);
           if(clothType<20.5){
             // Bias-cut open net. Rows interlock in pairs; soften both
             // directions separately when their pitch is sub-pixel.
             tex=mat2(.897,.75,-.724,.897)*cloth*1.21;
             tex.x+=.108*sin(tex.y*3.141593);
             tex.y+=.066*cos(tex.x*3.141593);
           }
           tex+=.042*sin(1.19*tex.yx+.47)+.034*cos(.57*tex.yx);
           vec2 width=fwidth(tex);
           vec2 alive=1.-smoothstep(vec2(.24),vec2(.84),width);
           vec2 fromWire=abs(fract(tex+.5)-.5);
           vec2 wire=1.-smoothstep(vec2(.045)-.38*width,vec2(.114)+.38*width,fromWire);
           wire=mix(vec2(.167),wire,alive);
           float inter=wire.x+wire.y-wire.x*wire.y;
           float crossover=wire.x*wire.y;
           float sel=1.-smoothstep(.002,.009+fwidth(st.y),1.-st.y);
           float glint=hash(floor(tex.xyx*vec3(1.,1.,.47)));
           float fleck=cos(tex.x*6.283+tex.y*12.566)*alive.x*alive.y;
           rgb=C*(.823+.106*top+.068*ao)+.11*crossover+.058*fleck+.053*fuzz+.101*edge+.084*sel+.041*wire.y;
           opacity=clamp(.039+.918*inter+.081*crossover+.094*sel+.19*edge,.03,.95);
           if(clothType<20.5){
             float knot=smoothstep(.38,.89,crossover);
             float filament=.77+.067*top+.082*ao+.051*edge+.074*knot+.018*fleck+.036*fuzz;
             rgb=vec3(1.,.961,.993)*filament+vec3(.04,.035,.053)*pow(abs(R.x),4.);
             opacity=.018+.685*inter+.056*knot+.034*sel+.084*edge;
             #ifdef SHEER_SLEEVE
             // Let the pale pile show through an open diamond mesh while
             // leaving the stamped stars opaque. A tiny crimp at the cuff.
             float gather=smoothstep(.91,.995,st.y);
             opacity=.005+.51*inter+.054*knot+.046*edge+.06*gather;
             rgb+=vec3(.051,.047,.061)+.044*gather;
             #endif
             float speck=hash(floor(vec3(cloth*1.7,1.8)));
             float frost=smoothstep(.973,1.,speck)*(.28+.72*pow(abs(R.x),2.));
             rgb=C*(.85+.077*top+.092*ao)+.109*edge+.08*crossover+.07*fuzz+vec3(.57,.59,.7)*frost;
             opacity=.073+.657*inter+.106*edge+.147*sel+.53*frost; if(P.y>130.) {opacity=.264+.62*inter+.067*edge+.081*sel+.28*frost;rgb=mix(rgb,vec3(.842,.888,1.),.49)+.086*frost;}
           }else{
             float pin=smoothstep(.96,.998,glint);
             rgb=mix(rgb,vec3(.84,.9,1.)+.19*R.y,pin*.57);
             opacity+=pin*.42;
           }
         }else if(clothType<21.5||clothType>24.5){
           // Warp runs from the gather to the cut edge. Highlight ribbons
           // travel along the material frame and break at the darts.
           vec3 along=dFdx(V)*dFdy(st.x)-dFdy(V)*dFdx(st.x);
           vec3 d=along*inversesqrt(max(1.e-14,dot(along,along)));
           vec3 across=cross(n,d);
           float weft=exp(-38.*pow(abs(dot(d,H)),2.))*max(0.,dot(n,H));
           vec3 H2=normalize(v+vec3(.84,.23,-.32));
           float fill=exp(-29.*pow(abs(dot(d,H2)),2.))*max(0.,dot(n,H2));
           float satin=pow(max(0.,dot(n,H)),9.);
           float bounce=exp(-21.*pow(abs(R.y-.27),2.));
           float roll=pow(max(0.,dot(n,v)),2.);
           vec2 twill=vec2(P.y+P.z*.38-P.x*.28,P.x+P.z*.26);
           vec2 silk=cos(twill*14.2)*(1.-smoothstep(vec2(.08),vec2(.31),fwidth(twill)));
           float sel=1.-smoothstep(.001,.009+fwidth(st.y),1.-st.y);
           float plush=exp(-12.*pow(abs(dot(across,H)),2.))*pow(max(0.,dot(n,H)),2.);
           float luxury=.133*weft+.067*fill+.066*satin+.059*bounce+.054*edge+.061*plush+.016*silk.x+.012*silk.y+.019*fuzz;
           float value=.526+.143*top+.301*ao+.021*roll;
           // Broad bounced light and narrow warp highlights. Keep the
           // underside in the shade of the hem and the folded lining.
           value-=.036*(1.-smoothstep(35.,73.,P.y));
           if(clothType>24.5){
              // A bias-cut satin panel, with the grain continuing across
              // the underside instead of converging at the pole.
              vec2 grainAxis=vec2(.815*P.x+.418*P.y+.51*P.z,-.36*P.x+.78*P.y+.59*P.z);
              vec2 weave=grainAxis*vec2(2.09,1.83);
              vec2 resolvable=1.-smoothstep(vec2(.21),vec2(.71),fwidth(weave));
              vec2 yarn=cos(weave*6.283185)*resolvable;
              float angle=dot(n,normalize(vec3(.67,.22,.72)));
              float specular=pow(max(dot(n,H),0.),17.);
              float warpLine=exp(-18.*pow(abs(angle-.43),2.));
              float base=1.-smoothstep(1.,22.,P.y);
              value=.62+.318*ao+.066*top+.047*base+.032*roll;
              luxury=.114*specular+.073*warpLine+.039*bounce+.017*edge+.022*fuzz+.014*yarn.x+.011*yarn.y;
              float stitch=P.y-6.01-.0026*P.x*P.x+.51*sin(.16*P.x)+.015*P.x;
              float seam=exp(-pow(abs(stitch)*1.39,2.))*smoothstep(6.,16.,-P.z);
              value-=.029*seam-.022*seam*cos(4.*P.x);
              float occlusion=smoothstep(17.,47.,P.y)*.098+smoothstep(6.,20.,-P.z)*.047;
              value-=occlusion;
           }else{
              // Fine satin, broad reflected softbox spanning several folds.
              // The tangent comes from the pattern along the actual warp.
              vec3 lamp=normalize(v+vec3(-.26,.65,.88));
              vec3 window=normalize(v+vec3(.82,.21,.44));
              float spec1=exp(-31.*pow(abs(dot(d,lamp)),2.)-5.7*pow(abs(dot(across,lamp)),2.));
              float spec2=exp(-24.*pow(abs(dot(d,window)),2.)-9.2*pow(abs(dot(across,window)),2.));
              float silkSheen=pow(max(0.,dot(n,lamp)),10.);
              vec2 yarn=vec2(P.x+.36*P.z,.56*P.y+.44*P.z-.44*P.x)*2.46;
              vec2 resolution=1.-smoothstep(vec2(.19),vec2(.68),fwidth(yarn));
              vec2 fine=cos(yarn*6.283185)*resolution;
              float wisp=.027*fine.y+.017*fine.x+.035*fuzz;
              luxury=.183*spec1+.159*spec2+.071*silkSheen+.046*bounce+.046*edge+.029*sel+.031*fill+wisp;
              value=.544+.269*ao+.119*top+.037*roll;
              value+=.048*(1.-smoothstep(.31,.79,ao))+.043*(1.-smoothstep(32.,54.,P.y));
              value+=.016*pow(abs(R.x),5.)-.086*exp(-.35*max(P.y,0.));
              float shot=dot(P,vec3(.96,.48,.13));
              float warp=sin(shot*17.6)*cos(shot*1.4)*(1.-smoothstep(.11,.46,fwidth(shot)));
              luxury+=.016*warp;
              if(P.y<83.)value-=.059*exp(-pow(abs(length(P.xz)-51.)/13.,2.));
           }
           rgb=C*value+vec3(.018,.03,.055)+vec3(1.,.994,1.)*luxury*(.59+.41*ao);

         }else{
           float shift=dot(n,v)*5.46+.074*P.x-.144*P.y+R.y*2.2;
           vec3 spectral=.55+.45*cos(shift+vec3(0.,2.1,4.24));
           rgb=mix(C,vec3(.46,.53,.49)+spectral*.52,.27)+.078*top+.21*lobe+.066*fuzz;
           opacity=.57+.19*edge+.143*lobe;
         }
      }else if(clothType>17.5){
         // Plain weave chiffon. Threads sit in the material frame, and are
         // integrated at pixel scale rather than drawn as glitter or stripes.
         vec2 tex=silkUV;
         // A silk filament is thinner across its width. Filter along each
         // axis separately, retaining the near, oblique highlights.
         vec3 tangent=normalize(dFdx(V)*dFdy(st.y)-dFdy(V)*dFdx(st.y)+vec3(0.00000001));
         vec3 halfV=normalize(v+vec3(-.44,.64,.51));
         float lustre=pow(max(0.,1.-abs(dot(tangent,halfV))),14.);
         tex+=.093*sin(vec2(5.3,6.2)*tex.yx*.072)+.027*sin(tex.yx*1.9);
         vec2 fw=max(fwidth(tex),vec2(.0001));
         vec2 len=abs(fract(tex+.5)-.5);
         vec2 line=1.-smoothstep(vec2(.044)-.44*fw,vec2(.175)+.44*fw,len);
         line=mix(line,vec2(.219),smoothstep(.24,.88,fw));
         float crossSection=line.x+line.y-line.x*line.y;
         float tuft=hash(floor(tex.xyx*vec3(1.,1.,.37)))-.5;
         float fibre=(crossSection-.39)+.14*tuft;
         float incidence=clamp(dot(n,v),0.,1.);
         float slope=pow(1.-incidence,1.61);
         vec3 lightDir=normalize(vec3(-.52,.87,.58));
         float light=dot(n,lightDir);
         float wrap=.5+.5*light;
         float scattered=.56+.44*wrap;
         float rim=1.-smoothstep(.002,.009+min(.006,fwidth(st.y)),1.-st.y);
         float roll=pow(max(.0,1.-abs(dot(n,normalize(v+lightDir)))),3.);
         // Pink fibres carry light through the shaded side of an open pleat.
         // The folded edge has two thicknesses, giving a narrow pearly lip.
         float closed=1.-ao;
         vec3 shade=vec3(.804,.737,.741)+vec3(.231,.305,.302)*wrap;
         shade*=vec3(1.)-closed*vec3(.24,.35,.33);
         vec3 bounced=vec3(.121,.026,.053)*(1.-wrap)*(.62+.38*ao);
         vec3 halo=vec3(1.,.88,.92)*(.092*slope+.029*roll+.039*pow(wrap,6.));
         rgb=C*shade+bounced+halo+.053*fibre+.049*fuzz+.016*tuft+.046*lustre;
         float foldLight=smoothstep(.68,1.,st.y);
         rgb+=foldLight*vec3(.022,.013,.01);
         rgb-=vec3(.12,.152,.117)*(1.-smoothstep(.18,.64,st.y))*(1.-.4*slope);
         rgb=mix(rgb,vec3(1.,.891,.929)*(.948+.052*scattered),rim*.37);
         float grazing=1.-exp(-.984/(.24+.85*incidence));
         opacity=clamp(grazing+.054+.238*fibre+.049*fuzz+.099*rim+.034*slope,.33,.968);
         // The sewn edge is buried behind the previous flounce. Reduce
         // the optical transition at this junction, not at the free hem.
         opacity*=.61+.39*smoothstep(.0,.215,st.y);
         float compression=1.-smoothstep(.5,4.2,P.y);
         float foldLine=sin(.496*P.x+.192*P.z+.73*cos(.24*P.z-.122*P.x));
         rgb+=compression*(.037*foldLine+.035*lustre+.046*slope);
         opacity+=.14*compression*(1.-opacity);
      }else if(clothType>15.5){
         // Faille ribbon, woven edges, and a finer rib in the wrapped centre.
         vec3 warp=dFdx(V)*dFdy(st.x)-dFdy(V)*dFdx(st.x);
         warp/=max(length(warp),1e-8);
         vec3 H=normalize(v+vec3(-.54,.83,.68));
         vec3 L=normalize(v+vec3(.67,.23,.36));
         bool knot=clothType>16.5;
         vec2 loomUV=st*(knot?vec2(64.,142.):vec2(76.,314.));
         vec2 filterWeight=1.-smoothstep(vec2(.17),vec2(.6),fwidth(loomUV));
         vec2 strands=cos(loomUV*6.2831853)*filterWeight;
         float rib=cos(loomUV.x*3.14159)*filterWeight.x;
         float broad=exp(-13.*pow(abs(dot(warp,H)),2.))*pow(max(0.,dot(n,H)),3.);
         float side=exp(-28.*pow(abs(dot(warp,L)),2.))*pow(max(0.,dot(n,L)),5.);
         float glow=pow(max(0.,dot(n,L)),8.);
         float sel=min(st.x,1.-st.x);
         float fw=max(.0007,fwidth(st.x));
         float brim=1.-smoothstep(.007-fw,.012+fw,sel);
         float hem=1.-smoothstep(.002,.006+fw,abs(sel-.022));
         float k=.784+.120*ao+.064*dot(n,H)+.021*max(n.y,0.);
         rgb=C*k+.023*edge+vec3(.97,.92,.94)*(.051*broad+.052*side+.021*glow);
         rgb+=(.02*strands.x+.012*strands.y+.009*rib+.064*fuzz+.025*(grain-.5));
         float satin=pow(max(0.,dot(n,normalize(v+vec3(-.48,.65,.47)))),18.);
         float lip=exp(-66.*pow(abs(dot(n,normalize(vec3(.57,.66,.83)))-.796),2.));
         rgb+=(knot?.046:.068)*satin+.026*lip;
         vec3 key=normalize(vec3(-.48,.85,.7));
         vec3 refl=reflect(-v,n);
         float band=dot(refl,normalize(vec3(.18,.92,.24)));
         float line=exp(-62.*pow(abs(band-.62),2.));
         float silklight=.049*line+.151*pow(max(0.,dot(refl,key)),14.);
         rgb+=vec3(1.,.972,.945)*(silklight*(knot?.58:.94)-.029);
         rgb+=vec3(.012,.012,.016)*smoothstep(.7,1.,grain)*smoothstep(.2,.95,abs(band));
         rgb+=.19*brim-.034*hem;
         if(!knot)rgb+=.021*cos(loomUV.x*.66)*strands.y+.013*strands.x+.024*fuzz;
      }else if(clothType>14.5){
         // Filament satin. The specular band bends with the grain of the ribbon.
         vec3 warp=dFdx(V)*dFdy(st.x)-dFdy(V)*dFdx(st.x);
         warp/=max(length(warp),1e-8);
         vec3 H=normalize(v+vec3(-.48,.58,.83));
         vec3 H2=normalize(v+vec3(.75,.21,.67));
         float band=exp(-37.*pow(abs(dot(warp,H)),2.))*max(0.,dot(n,H));
         float fill=exp(-22.*pow(abs(dot(warp,H2)),2.))*max(0.,dot(n,H2));
         vec2 loomUV=st*vec2(29.,127.);
         vec2 mask=1.-smoothstep(vec2(.17),vec2(.57),fwidth(loomUV));
         vec2 lines=cos(loomUV*6.283185)*mask;
         float border=min(st.x,1.-st.x);
         float blur=max(.005,fwidth(st.x));
         float hem=1.-smoothstep(.016-blur,.031+blur,border);
         float bind=1.-smoothstep(.004,.011+blur,abs(border-.041));
         float shadow=1.-.065*smoothstep(98.,112.,P.y);
         float light=.645+.173*ao+.163*n.z+.136*dot(n,H);
         float sheenBand=band*.228+fill*.14+.054*edge;
         rgb=(C*light+vec3(1.,.946,.975)*sheenBand*(.4+.6*ao))*shadow;
         rgb+=.026*lines.x+.014*lines.y+.024*fuzz+.036*(grain-.5);
         rgb+=.097*hem-.097*bind+.059*hem*lines.y;
      }else if(clothType>12.5){
         // Two different thread counts, both attached to their pattern pieces.
         // At a distance integrate each thread width over the pixel footprint.
         bool outer=clothType>13.5;
         vec2 g=st*(outer?vec2(614.,89.):vec2(683.,94.));
         g.x+=.071*sin(6.283185*g.y*.5);
         vec2 fw=fwidth(g);
         vec2 nearest=abs(fract(g+.5)-.5);
         vec2 halfYarn=outer?vec2(.092,.091):vec2(.15,.127);
         vec2 feather=clamp(.42*fw,vec2(.019),vec2(.26));
         vec2 threads=1.-smoothstep(halfYarn-feather,halfYarn+feather,nearest);
         threads=mix(threads,2.*halfYarn,smoothstep(vec2(.28),vec2(.93),fw));
         float net=threads.x+threads.y-threads.x*threads.y;
         float glancing=pow(edge,1.55);
         float hem=smoothstep(.956,.996,st.y);
         float light=clamp(.48+.52*dot(n,normalize(vec3(-.38,.86,.53))),0.,1.);
         float topShade=1.-smoothstep(.0,.31,st.y);
         vec3 R=reflect(-v,n);
         if(!outer){
           // Violet tulle. The denser net is porous even at the hem.
           rgb=C*(.705+.189*light+.098*ao)+vec3(.05,.036,.052)*glancing;
           rgb+=.084*(net-.46)+.066*fuzz+.018*hem-.083*topShade;
           opacity*=.644+.511*net+.119*hem+.042*fuzz;
         }else{
           // Spectral sheen of transparent yarns, independent of the purple net.
           float incidence=dot(R,normalize(vec3(.58,.73,.43)));
           float lobe=exp(-67.*pow(abs(incidence-.32),2.));
           float streak=exp(-88.*pow(abs(.7*R.y+.51*R.x-.4*R.z-.11),2.));
           float hue=incidence*7.5+P.y*.063-P.x*.031;
           vec3 pearl=.5+.5*cos(hue+vec3(.04,2.74,2.19));
           vec3 rainbow=mix(vec3(.83,.726,.836),vec3(1.,1.,.986),pearl);
           float curve=exp(-43.*pow(abs(incidence+.18+.09*sin(.124*P.x+P.y*.21)),2.));
           rgb=mix(C,rainbow,.57)*(.814+.088*light+.074*ao);
           rgb+=vec3(.24,.246,.25)*(lobe+.64*streak)*(.48+.52*pearl);
           rgb+=curve*vec3(-.087,.145,.122)+.121*(net-.325)+.103*fuzz+.086*glancing-.05*topShade;
           opacity*=.587+.789*net+.135*hem+.162*lobe+.097*streak+.148*curve+.073*fuzz;
         }
      }else if(clothType>10.5){
         // Silvery, colour-shifting polyester yarns woven into the lavender layers.
         vec3 r=reflect(-v,n);
         vec2 tex=vec2(P.x+.24*P.y-.3*P.z,P.y+.48*P.z-.17*P.x)*1.77;
         vec2 filt=1.-smoothstep(vec2(.17),vec2(.57),fwidth(tex));
         vec2 strands=sin(6.283185*tex)*filt;
         float tilt=dot(r,normalize(vec3(.61,.71,.41)));
         float arc=exp(-74.*pow(abs(tilt-.3),2.));
         float lip=exp(-96.*pow(abs(.73*r.y+.49*r.x-.39*r.z-.183),2.));
         float phase=.5+.5*sin(9.1*tilt+.067*P.y-.047*P.x);
         vec3 sheenTint=mix(vec3(1.,.56,.91),vec3(.12,1.33,1.17),phase);
         float occlude=clamp(.651+.268*ao+.072*dot(n,normalize(vec3(-.43,.82,.5))),.61,1.);
         if(clothType<11.5){
            rgb=C*occlude+(.176*arc+.177*lip)*sheenTint-vec3(.051,.071,.057)+.061*vec3(phase-1.,.8-phase,1.);
            float satinFlash=exp(-34.*pow(abs(tilt+.19+.15*sin(P.x*.125+P.y*.23)),2.));
            rgb+=.046*(strands.x+strands.y)+.107*fuzz+.027*edge;
            if(P.y<84. && P.z>35.){
              rgb=mix(rgb,rgb*vec3(.82,.977,1.)+vec3(.09,.32,.35),satinFlash*.93);
              rgb+=vec3(.055,-.047,-.064)*cos(.11*P.x+.24*P.y+tilt*3.);
            }
            opacity*=.94+.115*(strands.x+strands.y)+.092*edge+.18*arc;
         }else{
            float lobe=pow(max(0.,dot(n,normalize(v+vec3(-.57,.63,.27)))),13.);
            float warp=pow(1.-abs(dot(n,normalize(vec3(.06,.92,.31)))),6.);
            rgb=C*(.785+.18*ao+.045*n.y)+vec3(.146,.138,.132)*lobe+.068*warp-.062*(1.-ao);
            rgb+=.024*weave+.069*fuzz+.021*(strands.x+strands.y)+.052*edge;
            if(P.y>180.){
               float basin=sin(7.*st.y+.52*cos(P.x*.18))*.5+.5;
               float fold=exp(-49.*pow(abs(tilt-.17),2.));
               vec3 reflected=vec3(.141,.134,.129)*fold;
               rgb+=reflected-vec3(.105,.121,.084)*basin+.026*edge;
            }
         }
      }else if(clothType>9.5){
         float glint=pow(max(0.,dot(n,normalize(vec3(.33,.45,.83)))),6.);
         float roll=smoothstep(.0,.7,dot(n,v));
         rgb=C*(.81+.151*roll)+.075*glint+.151*fuzz+.023*weave;
         rgb+=vec3(.014,.011,.012)*sin(P.x*4.4+P.y*4.2)*max(.0,1.-2.*fwidth(P.x));
         if(P.y<55.&&P.z>39.){
            vec3 H=normalize(v+vec3(-.39,.74,.6));
            float strand=pow(max(0.,dot(n,H)),13.);
            float flash=exp(-12.*pow(abs(dot(n,normalize(vec3(-.41,-.34,.499)))-.37),2.));
            float thread=sin(P.x*28.+P.y*4.6+P.z*9.)*(1.-smoothstep(.055,.25,fwidth(P.x)));
            rgb=C*(.838+.13*roll+.044*thread+.074*fuzz)+vec3(1.,.918,.907)*(.161*strand+.097*flash+.041*glint)+.021*fuzz;
         }
      }else if(clothType>8.5){
         // Chiffon. Filter warp and weft at viewing distance; the upward
         // return of the cut edge catches a fine, broken line of light.
         vec2 silk=vec2(P.x+.39*P.y+.16*P.z,P.y+.34*P.z-.27*P.x)*1.49;
         vec2 cover=1.-smoothstep(vec2(.16),vec2(.63),fwidth(silk));
         float warp=cos(6.283*silk.x)*cover.x;
         float weft=sin(6.283*silk.y)*cover.y;
         float face=.5+.5*dot(n,normalize(vec3(-.58,.54,.8)));
         float glow=pow(max(.0,face),2.);
         float lip=smoothstep(.972,1.,st.y);
         rgb=C*(vec3(.886,.858,.84)+glow*vec3(.129,.156,.177))*(.74+.26*ao);
         rgb+=vec3(.027,.028,.033)*edge+.037*lip+.019*(warp+weft)+.048*fuzz;
         rgb+=(1.-st.y)*vec3(.019,-.015,-.013);
      }else if(clothType>7.5){
         // Pearl silk. Filter the two thread directions independently and
         // keep the soft longitudinal sheen off the rolled selvedges.
         vec2 yarn=st*vec2(43.,103.);
         vec2 grainFade=1.-smoothstep(vec2(.24),vec2(.51),fwidth(yarn));
         float warp=cos(6.283185*yarn.x)*grainFade.x;
         float weft=sin(6.283185*(yarn.y+.17*warp))*grainFade.y;
         float margin=min(st.x,1.-st.x);
         float bound=1.-smoothstep(.012,.044,margin);
         float sheenAxis=dot(n,normalize(vec3(.968,0.,.251)));
         float silkReflection=exp(-16.*sheenAxis*sheenAxis)*(1.-bound);
         float fineYarn=hash(vec3(floor(st.x*81.),floor(st.y*7.),6.))-.5;
         rgb+=.028*warp+.016*weft+.036*fuzz+.032*fineYarn*grainFade.x;
         rgb+=vec3(.052,.052,.048)*silkReflection;
         rgb+=bound*(.008+.017*weft)-.015*exp(-8500.*(margin-.036)*(margin-.036));
      }else{
         // Crossed warp and weft with subpixel area averaging. Optical
         // coverage is tied to the yarn, independent from the liner below.
         vec2 uv=vec2(.94*P.x+.27*P.y+.72*P.z,.98*P.y-.08*P.x-.18*P.z);
         uv*=1.436;
         vec2 wid=fwidth(uv);
         vec2 dist=abs(fract(uv+.5)-.5);
         vec2 threads=1.-smoothstep(vec2(.05),vec2(.156)+.17*wid,dist);
         threads=mix(threads,vec2(.306),smoothstep(vec2(.19),vec2(.77),wid));
         float inter=threads.x+threads.y-threads.x*threads.y;
         float silk=pow(max(0.,dot(n,normalize(v+vec3(-.55,1.,.37)))),19.);
         rgb+=vec3(.052,.048,.051)*(inter-.48)+.073*fuzz+.022*weave;
         rgb+=vec3(.037,.035,.041)*silk+.04*edge;
         if(alpha<.65 && P.y<107.){
            float roll=smoothstep(.83,.995,st.y);
            rgb-=.036*roll+.049*pow(1.-clamp(dot(n,v),0.,1.),1.7);
            opacity+=.07*roll;
         }
         opacity*=.524+inter*.626+.088*fuzz;
      
      }
    }
    if(P.x< -74.&&P.y>121.&&P.y<175.&&P.z>51.&&clothType>9.5&&clothType<10.5){
       float snowThread=dot(n,normalize(vec3(-.46,.724,.33)));
       rgb=C*(.868+.078*snowThread+.066*ao)+.037*(grain-.5);
    }
    if(sparkle>.01){
      float twinkle=smoothstep(.91,1.,speckle)*(.4+.6*pow(max(0.,dot(n,normalize(vec3(.4,.3,.7)))),2.));
      rgb+=sparkle*(.031*sin(P.x*16.)*sin(P.y*19.)+.23*twinkle);
    }
    float organza=sin(P.x*9.+P.z*4.)*sin(P.y*10.+P.z*2.);
    rgb+=organza*.018*diffuseVeil;
    if(P.y<121.&&P.y>9.){
       float chin=smoothstep(77.,114.,P.y)*(1.-smoothstep(110.,121.,P.y))*(1.-smoothstep(29.,77.,length(P.xz)));
       float cuff=exp(-pow(abs(abs(P.x)-53.)/15.,2.)-pow(abs(P.z-20.)/28.,2.))*smoothstep(44.,77.,P.y);
       #ifdef MITTEN
       // The white backing in between the roots receives the same scattered
       // light as the pile. The occlusion pass already includes the dress.
       vec3 cotton=lightCloth(C,n,v,.55+.45*ao,0.,.86);
       rgb=mix(cotton,vec3(.917,.907,.947),.57)+.023*(grain-.5);
       rgb=min(rgb,vec3(.917,.915,.951))+.025*max(rgb-.91,vec3(0.));
       rgb-=vec3(.047,.033,.015)*(1.-smoothstep(0.,.142,st.y));
       #else
       rgb*=1.-.194*chin-.139*cuff;
       #endif
       if(clothType>23.5&&clothType<24.5)rgb=vec3(1.,.899,.435)*(.865+.139*ao+.14*n.y)+vec3(.23)*pow(abs(n.z),12.)+.051*(hash(floor(P*22.))-.5);
    }
    if(clothType>23.5)opacity=1.;
    if(clothType<17.5)opacity=alpha==1.?1.:min(1.,opacity*(.82+grain*.22+.48*edge));
    if(clothType>26.5){
      vec3 reflected=reflect(-v,n);
      float shine=dot(n,normalize(v+vec3(-.5,.83,.52)));
      float key=dot(n,normalize(vec3(-.5,.72,.47)));
      float sideRim=pow(1.-abs(dot(n,v)),2.);
      float depth=1.-ao;
      float light=.51+.49*key;
      float local=hash(floor(P*vec3(4.,4.3,4.8)))-.5;
      vec2 warp=vec2(P.x+.43*P.y+.26*P.z,P.z*.82-.27*P.x+.97*P.y)*2.31;
      vec2 grainMask=1.-smoothstep(vec2(.23),vec2(.61),fwidth(warp));
      vec2 crossGrain=grainMask*cos(warp*6.283185);
      if(clothType<27.5){
        // Light blue bridal satin. The reflection is stretched in the warp
        // direction, a broad cool shoulder with a narrow warm satin return.
        float arc=dot(reflected,normalize(vec3(-.17,.83,-.51)));
        float lobe=exp(-23.*pow(abs(arc-.51-.049*sin(P.x*.084)),2.));
        float streak=exp(-114.*pow(abs(arc-.57),2.));
        float cool=exp(-12.*pow(abs(arc+.43),2.));
        float so=pow(max(0.,shine),8.);
        float fine=.58*crossGrain.x+.29*crossGrain.y+.13*crossGrain.x*crossGrain.y;
        vec3 color=C*(.826+.196*light+.044*n.y)-vec3(.012,.008,.008);
        color+=vec3(.123,.104,.081)*so+vec3(.076,.093,.103)*cool;
        color+=(.078*lobe+.068*streak)*vec3(1.,.988,.91)*(.89+.11*crossGrain.y);
        color+=.036*fine+.034*local+.018*(grain-.5)+.033*sideRim;
        rgb=color*(1.-.26*depth);
        rgb+=vec3(.014,.036,.036)*smoothstep(53.,90.,P.z);
        if(P.y>74.)rgb*=1.-.169*smoothstep(76.,108.,P.y);
        if(P.y<21.)rgb*=.97+.03*smoothstep(.2,20.,P.y);
        if(P.y<28.&&length(P.xz)<48.){
          vec3 seamColor=vec3(.76,.852,.949)*(.868+.082*light+.038*ao)+.047*local+.036*fine;
          float gusset=P.x+.53*sin(.12*P.z)+.13*sin(.29*P.z);
          float tuck=smoothstep(14.,35.,abs(P.z));
          seamColor-=.088*exp(-pow(abs(gusset/.61),2.));
          seamColor+=.044*exp(-pow(abs((abs(gusset)-1.7)/1.17),2.));
          seamColor-=tuck*.065*exp(-pow(abs(gusset*.27),2.));
          seamColor+=.042*sin(.51*P.x-.11*P.z)*tuck;
          rgb=mix(rgb,seamColor,.85*(1.-smoothstep(3.,26.,P.y)));
        }
      }else if(clothType<28.5){
        // A bobbinet cell consists of two bias threads and a short cross-tie.
        // Fade toward measured mean coverage below pixel size.
        bool band=P.y>123.;
        vec2 tex=silkUV*(band?.67:.621);
        #ifdef SNOW_NET
        tex*=1.34;
        #endif
        tex.x+=.082*sin(tex.y*1.76);
        vec2 dirs=vec2(tex.x*.852+tex.y*.624,tex.x*.852-tex.y*.624);
        vec2 fw=fwidth(dirs);
        vec2 coord=abs(fract(dirs+.5)-.5);
        vec2 cov=1.-smoothstep(vec2(.007),vec2(.099)+.31*fw,coord);
        cov=mix(cov,vec2(.162),smoothstep(.15,.8,fw));
        float thread=cov.x+cov.y-cov.x*cov.y;
        float join=clamp(cov.x*cov.y,0.,1.);
        float incidence=1.-abs(dot(n,v));
        float bright=pow(max(0.,shine),17.)+.47*sideRim;
        float pin=hash(vec3(floor(silkUV*1.86),.62));
        float glint=smoothstep(.961,.998,pin)*(.34+.66*pow(.5+.5*cos(15.*reflected.y+6.*reflected.z+2.8*pin),3.));
        float shadow=1.-.23*depth;
        rgb=(C*(.896+.119*light)+vec3(.05,.061,.066)*incidence+.082*bright+.064*join+.048*local)*shadow;
        rgb+=vec3(.47,.54,.61)*glint+.031*(grain-.5);
        opacity=alpha*(.287+1.19*thread+.27*join+.132*bright+.45*incidence*incidence+.042*local);
        opacity=clamp(opacity+.41*glint,.029,.94);
        #ifdef SNOW_NET
        // Tinted monofilaments on the same bias as the hem. Colour is
        // strongest on the crossing threads and at grazing incidence.
        float phase=.091*silkUV.x+.044*silkUV.y+.62*sin(.133*silkUV.y+.081*silkUV.x)
                    +1.45*reflected.x+1.03*reflected.y+incidence*2.6;
        vec3 frost=mix(vec3(.512,.887,1.),vec3(.802,.701,1.),.5+.5*sin(phase));
        frost=mix(frost,vec3(1.,.784,.912),pow(max(0.,cos(phase*1.36+1.81)),5.)*.58);
        float shimmer=.398+.298*thread+.14*sideRim;
        rgb=mix(rgb,frost*(.921+.142*light)*shadow,shimmer)+.045*thread+.023*join;
        // Iridescent silver flecks anchored to the cloth, not the screen.
        // Filter the footprint at a distance to avoid salt-and-pepper noise.
        vec2 grainUV=silkUV*.388;
        vec2 grid=floor(grainUV);
        float seed=hash(vec3(grid,17.));
        vec2 centre=.24+.52*vec2(hash(vec3(grid,2.)),hash(vec3(grid,5.)));
        vec2 delta=fract(grainUV)-centre;
        float s=.086+.104*hash(vec3(grid,3.));
        float px=min(.44,max(.02,.51*length(fwidth(grainUV))));
        float disk=1.-smoothstep(s-px,s+px,length(delta));
        float reflectedPin=pow(.5+.5*cos(6.72*reflected.x+4.42*reflected.y+seed*29.),3.);
        float fleck=disk*(.73+.27*reflectedPin)*smoothstep(.648,.786,seed)*min(1.,s*2.21/px);
        vec3 pearl=vec3(1.035,1.034,1.055)+.069*cos(17.*seed+vec3(0.,2.1,4.2));
        rgb=mix(rgb,pearl,fleck);
        opacity=mix(opacity,.99,fleck);
        #endif
      }else if(clothType<29.5){
        // Ivory fold-over tape catches light at each millimetre-scale turn.
        float angle=reflected.y+.22*reflected.x;
        float ribbon=exp(-26.*pow(abs(angle-.16),2.));
        float bright=.054*crossGrain.x+.03*crossGrain.y+.058*local+.029*(grain-.5);
        rgb=(C*(.813+.134*light+.04*sideRim)+vec3(1.,.96,.92)*(.136*ribbon+.04*pow(max(0.,shine),16.))+bright)*(1.-.21*depth);
      }else{
        float napSoft=hash(floor(P*6.8));
        rgb=C*(.824+.184*light)+vec3(.04,.045,.052)*sideRim+.072*local+.045*(napSoft-.5)+.024*crossGrain.y;
        rgb*=1.-.254*depth;
      }
    }

    gl_FragColor=vec4(clamp(rgb,0.,1.),opacity);
 }`})}function ex(i){let r=new Uint8Array(2290176),o=(l,u,h)=>ai(l/2.34+72)+144*(ai(u/2.34+9)+142*ai(h/2.34+53)),a=(l,u,h,p)=>{let f=o(l,u,h);f>=0&&f<r.length&&(r[f]=xe(r[f],p))};for(let{geometry:l,style:u}of i){if(u.alpha&&u.weave!==18||u.ignore)continue;let h=l.attributes.position.array,p=l.index.array,f=u.weight||241;for(let g=0;g<p.length;g+=3){let v=p[g]*3,m=p[g+1]*3,d=p[g+2]*3,_=h[v],y=h[v+1],x=h[v+2],T=h[m]-_,w=h[m+1]-y,R=h[m+2]-x,D=h[d]-_,b=h[d+1]-y,M=h[d+2]-x,E=Oe(16,1+ai(xe(Math.abs(T),Math.abs(w),Math.abs(R),Math.abs(D),Math.abs(b),Math.abs(M))/1.75));if(E===1){a(_,y,x,f);continue}for(let z=0;z<=E;z++)for(let O=0;O<=E-z;O++)a(_+(T*z+D*O)/E,y+(w*z+b*O)/E,x+(R*z+M*O)/E,f)}}let c=[];for(let[l,u]of[[4.42,.62],[8,.47],[14.9,.43],[24,.45]])for(let h=0;h<24;h++){let p=h*2.39996,f=(h+.5)/12-1,g=ds(1-f*f);c.push([l*g*Zs(p),l*f,l*g*un(p),u/l])}for(let{geometry:l,style:u}of i){let h=l.attributes.position.array,p=l.attributes.normal.array,f=new Float32Array(h.length/3);for(let v=0,m=0;v<h.length;v+=3,m++){let d=h[v],_=h[v+1],y=h[v+2],x=p[v],T=p[v+1],w=p[v+2],R=0;if(!u.ignore)for(let D=0;D<c.length;D++){let b=c[D],M=x*b[0]+T*b[1]+w*b[2];if(M<1.27)continue;let E=r[o(d+b[0],_+b[1],y+b[2])];E&&(R+=E*b[3]*M)}f[m]=xe(.13,Oe(1,1-R*774e-6-.45*Math.exp(-xe(0,_)/5.3)))}let g=l.index.array;for(let v=0;v<2;v++){let m=new Float32Array(f.length),d=new Uint16Array(f.length);for(let _=0;_<g.length;_+=3){let y=g[_],x=g[_+1],T=g[_+2];m[y]+=f[x]+f[T],m[x]+=f[T]+f[y],m[T]+=f[y]+f[x],d[y]+=2,d[x]+=2,d[T]+=2}for(let _=0;_<f.length;_++)f[_]=f[_]*.38+.62*(d[_]?m[_]/d[_]:f[_])}l.setAttribute("clearance",ps(f,1))}}function Bc(){zc=7121995;let i=[],t=new xn,e=(c,l,u)=>{c.index||c.setIndex(Array.from({length:c.attributes.position.count},(f,g)=>g)),c.attributes.normal||c.computeVertexNormals();let h=c.attributes.position;if(!c.attributes.tint){let f=typeof l.color=="string"?qe(l.color):l.color,g=new Float32Array(h.count*3);for(let v=0;v<h.count;v++)g.set(f,3*v);c.setAttribute("tint",ps(g,3))}let p=new Ie(c,tx(l));return p.name=u||"Detail",p.renderOrder=l.order||0,t.add(p),i.push({geometry:c,style:l,mesh:p}),p},n=(c,l,u,h,p,f=!1,g=!0)=>{let v=[],m=[],d=[],_=[],y=g?u:u+1,x=typeof l.color=="string"?qe(l.color):l.color;for(let w=0;w<=h;w++)for(let R=0;R<y;R++){let D=Q0*R/u,b=w/h,M=p(D,b);if(v.push(...M.slice(0,3)),d.push(R/u,b),m.push(...M[3]||x),w===h||!g&&R===u)continue;let E=w*y+R,z=w*y+(R+1)%y;f?_.push(E,E+y,z,z,E+y,z+y):_.push(E,z,E+y,z,z+y,E+y)}let T=new Ne;return T.setAttribute("position",ps(v,3)),T.setAttribute("uv",ps(d,2)),T.setAttribute("tint",ps(m,3)),T.setIndex(_),e(T,l,c)},s=(c,l,u,h,p=[0,0,0],f=35)=>{let g=new Jr(1,f,Math.max(12,Math.ceil(f*.66))).scale(...h);return g.applyMatrix4(new ge().makeRotationFromEuler(new yn(...p))),g.translate(...u),e(g,l,c)},r=(c,l,u,h,p=!1,f=0,g=8)=>{let v=new Mi(u.map(d=>j0(...d)),p,"catmullrom",.48),m=new Kr(v,f||xe(16,u.length*2),h,g,p);return e(m,l,c)};function o(){let c=i.filter(u=>u.mesh.name==="\u8D34\u9762\u5E73\u7EE3");if(!c.length)return;let l=qh(c.map(u=>u.geometry));for(let u of c)i.splice(i.indexOf(u),1),t.remove(u.mesh),u.geometry.dispose(),u.mesh.material.dispose();e(l,c[0].style,"\u8D34\u9762\u5E73\u7EE3")}function a(c=1){o(),ex(i);let l=ix(i,c);return t.add(l),t.name="05 \xB7 \u661F\u306E\u30D5\u30A7\u30A2\u30EA\u30FC",t}return{ell:s,put:e,sheet:n,pipe:r,finish:a,pieces:i}}function nx(i,t,e,n){let s=ai(i),r=ai(t),o=ai(e),a=4;for(let c=s-1;c<=s+1;c++)for(let l=r-1;l<=r+1;l++)for(let u=o-1;u<=o+1;u++){let h=Math.imul(c,73856093)^Math.imul(l,19349663)^Math.imul(u,83492791);h=Math.imul(h^h>>>16,2146121005),h=Math.imul(h^h>>>15,2221713035),h^=h>>>16;let p=c+.13+.0029*(h&255)-i,f=l+.13+.0029*(h>>>8&255)-t,g=u+.13+.0029*(h>>>16&255)-e,v=p*p+f*f+g*g;v<a&&(a=v,n[0]=p,n[1]=f,n[2]=g,n[3]=(h>>>24)/255-.5)}}function ix(i,t){let e=[0,0,0,0],n=[],s=0;for(let{geometry:d,style:_,mesh:y}of i){if(!_.pile)continue;let x=d.attributes.position.array,T=d.index.array,w=new Uint16Array(T.length/3),R=t*(_.density||2.9);for(let D=0;D<T.length;D+=3){let b=T[D]*3,M=T[D+1]*3,E=T[D+2]*3,z=x[M]-x[b],O=x[M+1]-x[b+1],W=x[M+2]-x[b+2],K=x[E]-x[b],I=x[E+1]-x[b+1],V=x[E+2]-x[b+2],N=.5*ds((O*V-W*I)**2+(W*K-z*V)**2+(z*I-O*K)**2),Y=_.napDir===5?1.32+.34*xe(0,1-2*d.attributes.uv.getY(T[D])):1,tt=ai(N*R*Y+Re());w[D/3]=tt,s+=tt}n.push([d,_,w,y.name])}let r=new Qr,o=4,a=[],c=[];for(let d=0;d<=o;d++)if(c.push(-1,d/o,0,1,d/o,0),d<o){let _=2*d;a.push(_,_+1,_+2,_+2,_+1,_+3)}r.setAttribute("position",ps(c,3)),r.setIndex(a);let l=new Uint8Array(s),u=new Float32Array(s*4),h=new Float32Array(s*4),p=new Int8Array(s*3),f=new Uint8Array(s*4),g=0;r.userData.furIntervals=[];for(let[d,_,y,x]of n){let T=g,w=d.index.array,R=d.attributes.position.array,D=d.attributes.normal.array,b=d.attributes.tint.array,M=d.attributes.clearance.array;for(let E=0;E<w.length;E+=3){let z=w[E],O=w[E+1],W=w[E+2],K=3*z,I=3*O,V=3*W;for(let N=0;N<y[E/3];N++,g++){let Y=ds(Re()),tt=1-Y,ot=Y*Re(),bt=Y-ot,gt=R[K]*tt+R[I]*ot+R[V]*bt,k=R[K+1]*tt+R[I+1]*ot+R[V+1]*bt,j=R[K+2]*tt+R[I+2]*ot+R[V+2]*bt,ft=D[K]*tt+D[I]*ot+D[V]*bt,ut=D[K+1]*tt+D[I+1]*ot+D[V+1]*bt,wt=D[K+2]*tt+D[I+2]*ot+D[V+2]*bt,pt=1/(ds(ft*ft+ut*ut+wt*wt)||1);ft*=pt,ut*=pt,wt*=pt;let St=M[z]*tt+M[O]*ot+M[W]*bt,At=un(k*.16+.91*Zs(gt*.17)+j*.11),L=Zs(gt*.19+2.12*At+j*.17),F=un(.44*gt+.096*k+2.3*Zs(j*.287)+1.44*L),A=Zs(.351*k-.29*j+.8*F+L),X=_.napDir||0,G=X!==0&&_.lock,it=X===5?d.attributes.uv.getY(z)*tt+d.attributes.uv.getY(O)*ot+d.attributes.uv.getY(W)*bt:1,Q=Math.max(0,1-it*2.08),yt=Re(),lt=G&&yt<(X===2?.32:.367),P=G&&yt>.968,S=lt?.48:P?.28:.153,B=.248*F+.255*L+.128*un(j*.21)+S*(Re()-.5),Z=-(_.fall||.59)+.207*A+S*(Re()-.5),et=.231*un(gt*.26+A)+S*(Re()-.5),U=_.lock?un(.749*gt-.161*k+.625*j+.982*At+.73*L+1.3*un(.106*gt+.041*k-.213*j)):0,nt=0,at=0;if(G){let ht=X===1?6.82:X===3?5.4:X===2?5.46:4.84;nx((gt+.96*At+1.21*L)/ht,(k+.88*F+1.17*At)/(ht*1.11),(j+.84*A+.52*L)/ht,e);let Rt=lt?.092:P?.079:X===2?.123:X>=4?.174:.182;at=e[3],nt=Math.sqrt(e[0]**2+e[1]**2+e[2]**2)-.5,B=.64*B+Rt*e[0]-.112*U+.163*at,Z+=Rt*e[1]-.061*U,et+=Rt*e[2]-.09*U}if(_.napDir===1&&j>8){let ht=xe(-.62,Oe(1,(k-158)/28));B+=gt*.0027+.057,Z+=1.284*ht+.08*un(gt*.166+j*.19)}else if(X===1){let ht=un(.086*k-.129*gt+.34*At);B+=ft*.15+.21*ht,Z+=.32+.22*L-.25*ht}else if(X===6)B+=.026*(k-22.1)+.086*ut,Z+=.22-.022*gt+.131*F,et-=.111;else if(_.napDir===2)B+=gt*.006+.043,Z+=.506+.011*(k-150.4)+.102*L-.295*xe(0,Oe(1,(140-k)/13));else if(_.napDir===3){let ht=xe(0,Oe(1,(k-138)/42));B+=Math.sign(gt)*(.03+ht*(gt<0?.37:.247))+.197*U+.159*At,Z-=.073+.18*ht+.122*F,et+=.177*A}else _.napDir===4?(B+=.142*un(k*.11+j*.21)+.112*ft,Z+=.131*L+.147*ut+(k>208?.96:0)):X===5&&(Z+=.24+.24*ut,B+=.26*ft,B+=Math.sign(gt)*(.18*Q+.11)+.094*F,Z-=.26+.064*Q+.096*At,et+=.125*Q+.136*L);let mt=G&&(X===1||X===2)?xe(0,Oe(1,(143-k)/31))*xe(0,Oe(1,(j+5)/22)):0,Ct=X===2,dt=Ct?un(.39*gt+.119*k+1.43*At+.74*A)*.52+.28*F+.2*L:0,Pt=Ct?Math.exp(-(((Math.abs(gt)-43)/28)**2+((k-135)/23)**2)):0;if(G&&(B=.81*B+mt*(.095*At+.071*un(.22*gt)+.0016*gt),Z*=.85-.43*mt,et*=.78,Ct)){B+=.095*dt+.074*At+.045*Math.tanh(gt*.052),Z+=.174*L+.102*dt+.061*At-.143*mt;let ht=Math.max(0,Math.min(1,(Math.abs(gt)-55)/13));B-=ht*.33*Math.sign(gt),Z-=ht*.14}let Nt=B*ft+Z*ut+et*wt;if(B-=Nt*ft,Z-=Nt*ut,et-=Nt*wt,G){let ht=1/ds(1+.66*(B*B+Z*Z+et*et));B*=ht,Z*=ht,et*=ht}let vt=(typeof _.pile=="function"?_.pile(gt,k,j):_.pile)*(G?lt?.47+.24*Re():P?1.08+.208*Re():1.007+.096*at+.286*(Re()-.5)-.128*nt:.65+.48*Re())*(.69+.31*St);if(k<10&&(vt=Oe(vt,xe(.06,k-.075)*.886)),_.napDir===2){let ht=.99339478*k-.114746688*(j-33.5),Rt=gt<0?-47.83:47.22,Gt=(ht-(gt<0?154.6:154.53))/13.76,Xt=(gt-Rt+(gt<0?-.13:.21)*Gt)/9.34,zt=ds(Xt*Xt+Gt*Gt),te=Math.hypot((gt-.8)/6.02,(ht-141.28)/5.28),jt=zt<te,le=jt?zt:te,ve=xe(-8.97,Oe(9.29,gt)),Se=128.32+2.82*(ve/8.3)**2-.009*ve,Ke=Math.hypot(gt-ve,ht-Se);if(Ke<12&&(vt=Oe(vt,.61+xe(.04,Ke-.8)*1.08)),le<1.72){let Ye=xe(0,Oe(1,(le-.77)*4))*xe(0,1-(le-1.08)*1.74),Tn=jt?Xt:(gt-.8)/6.02,En=jt?Gt:(ht-141.28)/5.28,Hn=Ye*(.53+Re()*.47);B=B*(1-.81*Ye)-Tn*Hn*(jt?.335:.46),Z=Z*(1-.83*Ye)-En*Hn*(jt?.32:.42)-.115*Ye;let Mn=B*ft+Z*ut+et*wt;B-=Mn*ft,Z-=Mn*ut,et-=Mn*wt,vt=Oe(vt,.52+xe(0,le-(jt?.787:.719))*(jt?8.55:6.64)),vt+=Ye*(jt?.29:.33)*Re()}}_.ruff&&k<118&&(vt=Oe(vt,xe(.26,(k-94.9)*.747)));let Lt=_.lock&&vt>2.71&&Re()<.0014;if(G&&(vt*=(lt?1.039:P?.83:.956)*(1-.1*mt)),Ct&&(vt*=(lt?1.055:P?.97:1.048)+.032*dt),X===5){let ht=Oe(1,it*6.7);vt*=.22+.78*ht*ht*(3-2*ht)}let Wt=.5*(_.thick||.44)*(.79+.354*Re())*(lt?1.37:P?.49:1.024)/Math.pow(t,.32),Mt=(X===2?.467:_.lock?.37:.7)+.115*Re()-.093*mt;if(G){let ht=Oe(1,xe(0,(vt-1.3)*.25)),Rt=.46*F+.31*A+.23*At;Mt+=ht*(P?-.024:lt?.044:(X===5?.12:X===2?.021:.063)+.074*Rt-.121*nt+.053*at)}if(G&&(Mt+=mt*(.034+.064*At+.047*F)),Ct){let ht=Math.min(1,Math.max(0,(vt-1.4)/5.8));Mt+=ht*((lt?.146:P?.037:.127)+.071*Pt+.058*dt+.034*L-.053*nt)}if(_.napDir===2){let ht=.99339478*k-.114746688*(j-33.5),Rt=gt<0?-47.83:47.22,Gt=(ht-(gt<0?154.6:154.53))/13.76,Xt=(gt-Rt+(gt<0?-.13:.21)*Gt)/9.34,zt=Math.hypot(Xt,Gt);if(zt<2.84&&zt>.82){let te=((ut*Mt+Z)*.99339478-(wt*Mt+et)*.114746688)/13.76,jt=(ft*Mt+B+(gt<0?-.13:.21)*te)/9.34,le=-(te*Gt+jt*Xt)/zt;le>0&&(vt=Oe(vt,xe(.39,(zt-.945+.071*Math.abs(F)+.029*A)/le)))}}if(_.ruff&&k<126){let ht=ft*Mt+B,Rt=ut*Mt+Z,Gt=wt*Mt+et,Xt=Math.hypot(ht,Rt,Gt),zt=vt;for(let te=0;te<=zt;te+=.36)if(k+te*Rt-_.ruff(gt+te*ht,j+te*Gt)-Wt-.32<.14+.174*zt*Xt*xe(0,-ut)){zt=xe(.04,te-.54);break}for(let te=0;te<9&&zt>.045;te++){let jt=!0;for(let le=1;le<=9;le++){let ve=le/9,Se=ve*(1-ve),Ke=zt*Xt*.695*Se-.065,Ye=k+ve*zt*Rt+ut*Ke,Tn=_.ruff(gt+ve*zt*ht+ft*Ke,j+ve*zt*Gt+wt*Ke);if(Ye-Tn<Wt+.44){jt=!1;break}}if(jt)break;zt*=.74}vt=zt}let Zt=_.pinLimit&&k>154&&j>-46&&j<69,H=_.wingLimit&&k<145&&j<-18&&Math.abs(gt)<66;if(Zt||H){let ht=H?_.wingLimit:_.pinLimit,Rt=H?-1:1,Gt=ft*Mt+B,Xt=ut*Mt+Z,zt=wt*Mt+et,te=Math.hypot(Gt,Xt,zt);for(let jt=0;jt<14&&vt>.04;jt++){let le=!0;for(let ve=1;ve<=9;ve++){let Se=ve/9,Ke=Se*(1-Se),Ye=Ke*vt*te*.695-.065,Tn=gt+vt*Se*Gt+ft*Ye,En=k+vt*Se*Xt+ut*Ye,Hn=j+vt*Se*zt+wt*Ye,Mn=H?ht(Tn,En):ht(Tn,Hn);if((H?-Hn:En)+Wt+(H?.68:.42)>Mn){le=!1;break}}if(le)break;vt*=.76}}if(_.padMask&&j>47){let ht=ft*Mt+B,Rt=ut*Mt+Z,Gt=wt*Mt+et,Xt=Math.hypot(ht,Rt,Gt),zt=_.padMask(gt,k,j),te=.677+.366*F+.109*A+.286*U;if(zt<-.28)vt=.036;else if(zt<Xt*vt+1.28)for(let jt=1;jt<=10;jt++){let le=jt*.1,ve=vt*le,Se=.695*le*(1-le)*vt*Xt;if(_.padMask(gt+ht*ve+ft*Se,k+Rt*ve+ut*Se,j+Gt*ve+wt*Se)<-te+Wt*.12){vt=Math.max(.04,vt*(jt-1)/10);break}}}if(_.rouge){let ht=gt+.28*vt*(ft*Mt+B),Rt=.99339478*k-.114746688*(j-33.5)+.28*vt*(ut*Mt+Z);l[g]=Math.min(255,255*_.rouge(ht,Rt)*(.975+.027*F+.021*At))}if(k<18){let ht=ft*Mt+B,Rt=ut*Mt+Z,Gt=wt*Mt+et,Xt=xe(.05,-Rt)+Math.hypot(ht,Rt,Gt)*xe(0,-ut)*.174;vt=Oe(vt,xe(0,(k-.085-Wt)/Xt))}if(_.atSkirt&&vt>.055){let ht=ft*Mt+B,Rt=ut*Mt+Z,Gt=wt*Mt+et,Xt=vt*Math.hypot(ht,Rt,Gt),zt=3+Math.ceil(Xt*3.7),te=X===5&&it<.115&&k>81&&k<107;for(let jt=0;jt<=zt;jt++){let le=jt/zt,ve=Xt*le*(1-le)*.695-.065;if(!(te&&jt/zt*Xt<.62&&Math.sign(gt)*ht>-.06)&&_.atSkirt(gt+vt*le*ht+ft*ve,k+vt*le*Rt+ut*ve,j+vt*le*Gt+wt*ve,te)){vt=Math.max(0,vt*(jt-2)/zt);break}}}let _t=4*g,ct=3*g,xt=1.021+.045*(Re()-.5)+.019*F+.015*A+.013*At+.014*U+.024*at-.027*nt-(lt?.045:0)+(X===3||X===1?.011*F+.014*A+.011*U+.011*at:0),Dt=Ct?1.007+(xt-1.012)*.76+.022*dt-.021*nt:G?1.012+(xt-1.012)*.626:xt;u[_t]=gt,u[_t+1]=k,u[_t+2]=j,u[_t+3]=vt===0?0:Wt,h[_t]=vt*(ft*Mt+B),h[_t+1]=vt*(ut*Mt+Z),h[_t+2]=vt*(wt*Mt+et),h[_t+3]=Lt?1.7+Re():.65*(Re()-.5)+.34*at,p[ct]=ft*127,p[ct+1]=ut*127,p[ct+2]=wt*127;for(let ht=0;ht<3;ht++)f[_t+ht]=Math.min(255,(b[K+ht]*tt+b[I+ht]*ot+b[V+ht]*bt)*255*Dt);f[_t+3]=(X===5?St+.26*Q*(1-St):St)*255}}r.userData.furIntervals.push([x,T,g])}r.setAttribute("rootWidth",new An(u,4)),r.setAttribute("tip",new An(h,4)),r.setAttribute("cheekTone",new An(l,1,!0)),r.setAttribute("pileN",new An(p,3,!0)),r.setAttribute("pigment",new An(f,4,!0)),r.setAttribute("envelope",new An(Wh(u,h,p,t),4,!0)),r.instanceCount=s;let v=new Fe({side:cn,vertexShader:Yh+`
 attribute float cheekTone;attribute vec4 rootWidth,tip,pigment;attribute vec3 pileN;
 attribute vec4 envelope;
 centroid varying vec3 dye;centroid varying float across;
 void main(){
   across=position.x;
   float t=position.y;vec3 n=normalize(normalMatrix*pileN),end=normalMatrix*tip.xyz;
   vec3 p=(modelViewMatrix*vec4(rootWidth.xyz,1.)).xyz;
   vec3 v=normalize(-p);
   vec3 widthAxis=cross(v,end+vec3(.0001,.0001,.0001));
   vec3 right=widthAxis*inversesqrt(max(dot(widthAxis,widthAxis),.00000001));
   float bend=t*(1.-t);
   // The tufts roll back towards the fabric. Sideways curl follows the
   // object, even in profile, so it doesn't shimmer as the card turns.
   vec3 curl=cross(n,end);
   vec3 centre=p+end*t+n*(bend*length(end)*.695-.065)+curl*min(tip.w,.5)*bend*.48;
   centre+=position.x*right*rootWidth.w*(1.-.957*smoothstep(.19,.968,t));
   if(rootWidth.y<17.){
      vec3 up=normalize(normalMatrix*vec3(0.,1.,0.));
      centre+=up*max(0.,.016-rootWidth.y-dot(centre-p,up));
   }
   gl_Position=projectionMatrix*vec4(centre,1.);
   dye=lightCloth(pigment.rgb,n,v,pigment.a,0.,.86)*(.951+.064*t+.012*min(.5,tip.w))+.009*t;
   float white=smoothstep(.852,.94,pigment.g);if(rootWidth.y>213.)dye=mix(dye,vec3(1.,.86,.92),.257*smoothstep(205.,246.,rootWidth.y));
   dye+=vec3(.021,.025,.031)*(1.-max(0.,n.y))*white;
   if(rootWidth.y>104.){
      float outside=smoothstep(74.,105.,abs(rootWidth.x));
      float dusk=(1.-white)*smoothstep(193.,232.,rootWidth.y);
      dye-=vec3(.013,.015,.014)*dusk;
      dye+=vec3(.009,.004,.008)*(1.-white)*(.74+.57*outside);
   }else{
      dye=mix(dye,vec3(.969,.962,.987),.28*white);
      if(rootWidth.z>55.&&rootWidth.y<48.)dye=mix(dye,vec3(.98,.956,.979),.16*white);
      dye-=vec3(.044,.041,.03)*white*smoothstep(57.,78.,rootWidth.y);
   }
   if(rootWidth.y>99. && rootWidth.y<198. && rootWidth.z>12. && abs(rootWidth.x)<79.){
      float face=smoothstep(.84,.912,pigment.g)*smoothstep(12.,33.,rootWidth.z)
                  *smoothstep(99.,107.,rootWidth.y)*(1.-smoothstep(177.,198.,rootWidth.y))
                  *(1.-smoothstep(69.,79.,abs(rootWidth.x)));
      float bounce=.22*face;
      dye=mix(dye,vec3(.955,.965,1.),bounce);
      float underChin=1.-smoothstep(111.,158.,rootWidth.y);
      float loft=clamp((length(end)-1.)*.14,0.,1.);
      dye+=face*(vec3(.005,.018,.049)*underChin+(.055*(t-.51)+.015*(loft-.58)));
   }
   if(cheekTone>.0){
      float velvet=.029*(tip.w-.25)+.045*(t-.52);
      vec3 powder=vec3(.996,.789,.843)+velvet;
      dye=mix(dye,powder,clamp(.743*cheekTone+.104*sqrt(cheekTone),0.,.938));
   }
   // Re-light the local slopes in eye space. The lower third is chiefly
   // lit by diffuse fill, while the rounded crowns take a soft grazing key.
   vec3 relief=normalMatrix*envelope.xyz;
   vec3 keyDir=normalize(vec3(-.71,.83,.52));
   vec3 surface=normalize(n+relief*.52);
   float rollLight=dot(surface,keyDir)-dot(n,keyDir);
   float hair=smoothstep(.8,3.,length(end));
   float inPile=envelope.w*(1.-.25*t);
   float grazing=pow(max(0.,1.-abs(dot(surface,v))),2.);
   vec3 pearlShade=vec3(1.,.935,.801);
   vec3 bloom=max(vec3(0.),dye-.87);
   dye-=bloom*bloom*.93;
   float cheeks=white*smoothstep(102.,122.,rootWidth.y)*(1.-smoothstep(174.,203.,rootWidth.y));
   vec3 coldFill=vec3(.005,.011,.022)*white+.005;
   dye+=hair*(.137*rollLight+.066*(t-.51)+.014*grazing
              +pearlShade*(.018-.091*inPile)+coldFill)*(1.-.32*cheeks);
   if(tip.w>1.){
      float flash=pow(.5+.5*sin(18.3*dot(n,v)+tip.w*34.),2.);
      dye=mix(dye,vec3(1.,.984,1.),flash*.28);
   }
 }`,fragmentShader:"centroid varying vec3 dye;centroid varying float across;void main(){float velvet=.003-.009*min(1.,across*across);gl_FragColor=vec4(dye+velvet,1.);}"}),m=new Ie(r,v);return m.name="\u7ED2\u9762",m.frustumCulled=!1,m}var{sin:It,cos:qt,PI:ue,sqrt:ms,pow:jx,min:Be,max:re,exp:De,abs:_e}=Math,ze=2*ue,de=(...i)=>new q(...i),gs=(i,t)=>Array.from({length:i},(e,n)=>t(n*ze/i)),Ri=(i,t)=>Array.from({length:i+1},(e,n)=>t(n/i)),ee=(i,t,e)=>i+(t-i)*e,fo=i=>re(0,Be(1,i)),Tt=i=>(i=fo(i),i*i*(3-2*i)),sn=(i,t)=>Math.sign(i)*_e(i)**t;function kc(i,t=!1,e=.46){let n=new Mi(i.map(s=>de(...s)),t,"catmullrom",e);return s=>n.getPoint(s)}var sx={color:"ffdae2",velvet:1,pile:11.8,thick:.446,density:4.89,lock:!0,fall:.44,napDir:1},po={color:"fffffe",pile:7,velvet:1,thick:.473,density:3.91,lock:!0,fall:.63};var Kh=.115,Vc=It(Kh),Hc=qt(Kh),$s=(i,t)=>(i+Vc*(t-33.5))/Hc,xs=(i,t)=>i*Hc-Vc*(t-33.5);function jh(i){for(let{geometry:t,style:e}of i){let{position:n,normal:s}=t.attributes;if(typeof e.pile=="function"&&!e.adjusted){let r=e.pile;e.pile=(o,a,c)=>r(o,xs(a,c),c),e.adjusted=!0}for(let r=0;r<n.count;r++){let o=n.getY(r),a=n.getZ(r),c=$s(o,a),l=e.foot?Tt((o-1)/11)*Tt((a-23)/18):Tt((o-9)/25);n.setY(r,re(.035,ee(re(.06,1.004*(o-1.48)),c,l)));let u=s.getX(r),h=s.getY(r)*ee(1,Hc,l),p=s.getZ(r)-Vc*s.getY(r)*l,f=Math.hypot(u,h,p)||1;s.setXYZ(r,u/f,h/f,p/f)}t.computeBoundingSphere()}}function Qh(i){let s=new Float32Array(133225).fill(150);for(let{geometry:r,mesh:o}of i){if(!/头巾|脸颊/.test(o.name))continue;let a=r.attributes.position.array,c=r.index.array;for(let l=0;l<c.length;l+=3){let u=3*c[l],h=3*c[l+1],p=3*c[l+2];if(Be(a[u+1],a[h+1],a[p+1])>134)continue;let f=182+2*a[u],g=182+2*a[u+2],v=2*(a[h]-a[u]),m=2*(a[h+2]-a[u+2]),d=2*(a[p]-a[u]),_=2*(a[p+2]-a[u+2]),y=v*_-m*d;if(_e(y)<1e-7)continue;let x=Be(364,Math.floor(g+re(0,m,_))),T=Be(364,Math.floor(f+re(0,v,d)));for(let w=re(0,Math.ceil(g+Be(0,m,_)));w<=x;w++)for(let R=re(0,Math.ceil(f+Be(0,v,d)));R<=T;R++){let D=((R-f)*_-(w-g)*d)/y,b=((w-g)*v-(R-f)*m)/y;if(D<0||b<0||D+b>1)continue;let M=R+365*w;s[M]=Be(s[M],a[u+1]*(1-D-b)+a[h+1]*D+a[p+1]*b)}}}return(r,o,a=0)=>{let c=182+r*2,l=182+o*2,u=Math.floor(c),h=Math.floor(l),p=u+365*h;if(u<=a||h<=a||u+a>=363||h+a>=363)return 146;if(!a)return ee(ee(s[p],s[p+1],c-u),ee(s[p+365],s[p+365+1],c-u),l-h);let f=145;for(let g=-a;g<=a;g++)for(let v=-a;v<=a;v++)f=Be(f,s[p+g*365+v]);return f}}function Zh(i,t,e=1,n=!1){let o=new Float32Array(103874).fill(-160);for(let{geometry:a,mesh:c}of i){if(!t.test(c.name))continue;let l=a.attributes.position.array,u=a.index.array,h=p=>n?xs(l[p+1],l[p+2]):l[p+1];for(let p=0;p<u.length;p+=3){let f=u[p]*3,g=u[p+1]*3,v=u[p+2]*3,m=l[f]+167,d=h(f),_=l[f+2]*e,y=l[g]-l[f],x=h(g)-d,T=l[v]-l[f],w=h(v)-d,R=y*w-x*T;if(!(_e(R)<1e-7))for(let D=Math.ceil(m+Be(0,y,T));D<=m+re(0,y,T);D++)for(let b=Math.ceil(d+Be(0,x,w));b<=d+re(0,x,w);b++){let M=((D-m)*w-(b-d)*T)/R,E=((b-d)*y-(D-m)*x)/R;if(M<0||E<0||M+E>1||b<0||b>=311)continue;let z=D+334*b;o[z]=re(o[z],(1-M-E)*_+e*(l[g+2]*M+l[v+2]*E))}}}return(a,c,l=0)=>{let u=Math.round(a)+167,h=Math.round(c);if(!l)return o[u+334*h]??-160;let p=-160;for(let f=-l;f<=l;f++)for(let g=-l;g<=l;g++)p=re(p,o[u+g+334*(h+f)]??-160);return p}}function tu(i){let{sheet:t}=i,e=288,n=83,s=179.6,r=79.98,o=.2,a=I=>[92.6-5.05*I-3.15*I*I,s+I*(r+o*I)],c=I=>2*(I-s)/(r+ms(re(1,r**2+4*o*(I-s)))),l=(I,V)=>{let N=c(V),Y=(I+1.1*N)/a(N)[0];return ms(re(0,1-_e(Y)**2.33-_e(N)**(N<0?2.69:2.18)))},u=I=>2.5+.74*Tt((I-135)/50)-2.82*Tt((I-187)/53),h=(I,V)=>{let N=l(I,V),Y=4.1*De(-(((_e(I)-46)/28)**2+((V-141)/26)**2)),tt=3.39*De(-((I/32)**2+((V-152)/28)**2));return u(V)+N*(66.62+Y+tt+1.5*Tt((V-195)/44))},p=(I,V)=>{let N=0,Y=82;for(let tt=0;tt<22;tt++){let ot=.5*(N+Y);ot<h(I,$s(V,ot))?N=ot:Y=ot}return .5*(N+Y)},f=I=>74.62-3.85*I-2.2*I*I,g=149.74,v=45.87,m=(I,V)=>{let N=sn(qt(I),.955),Y=sn(It(I),It(I)>0?.919:.86),tt=V*(N*f(Y)-.95*re(Y,0))-.4,ot=g+V*(v*Y-.16*N-.61*N*N*Be(Y,0));return[tt,ot,p(tt,ot)]},d=[[-47.83,154.6,.13],[47.22,154.53,-.21]],_=140.85,y=126.32,x=(I,V)=>{let N=fo((V-g+.0023*I)/(2*v)+.5)*2-1;return _e((I+.4+.95*re(N,0))/f(N))**(2/.955)+_e(N)**(2/(N<0?.86:.919))},T=(I,V)=>{let[N,Y,tt]=d[+(I>=0)],ot=(V-Y)/13.71;return Be(Math.hypot((I-N-tt*ot)/9.13,ot),Math.hypot((I-.54)/6.08,(V-_)/5.05),Math.hypot(re(0,_e(I)-7.9)/1.68,(V-y-2.82*(I/8.3)**2)/1.36))},w=(I,V)=>{let N=I-(I>0?53.4:-54.26),Y=V-(I>0?130.4:129.55)+N*(I>0?.17:-.136),tt=(N/11.5)**2+(Y/6.85)**2;return(.58*De(-tt)+.16*De(-.5*tt))*(1-Tt((x(I,V)-.744)/.257))},R=qe("fffefd"),D=qe("ffa9c2"),M=t("\u767D\u7ED2\u8138\u988A\u4E0E\u816E\u7EA2",{...po,napDir:2,pile:(I,V)=>{let N=T(I,V);return .18+(4.52*Tt((N-.81)/.32)+7.52*Tt((N-1.08)/.83))*(1-.22*Tt((x(I,V)-.7)/.35))*(1+.11*Tt((132-V)/13))},rouge:w,density:7.45,thick:.386},e,n,(I,V)=>{let[N,Y,tt]=m(I,V),ot=T(N,Y),bt=1-.177*De(-(((ot-.96)/.2)**2));return[N,Y,tt,ho(R,D,.34*w(N,Y)+.078*Tt((V-.88)/.12)).map(gt=>gt*bt)]},!0),z=t("\u7C89\u7ED2\u5934\u5DFE\u4E0E\u540E\u8111",{...sx,pile:(I,V,N)=>{let Y=1-Tt((x(I,V)-1.08)/.62);return 3.08+Tt(($s(V,N)-104)/12)*(9.96-3.77*Y*Tt((N-3)/24)-2.77*Tt((V-235)/22))}},e,155,(I,V)=>{let N=sn(qt(I),.8583690987124464),Y=sn(It(I),It(I)<0?2/2.69:2/2.18),[tt,ot]=a(Y),bt=tt*N-1.1*Y;if(V<=.5){let[pt,St,At]=m(I,1),L=It(ue*V),F=ee(pt,bt,L),A=ee($s(St,At),ot,L),X=V===0?At:h(F,A),G=1-.092*Tt((_e(F)-69)/18)-.024*Tt((A-231)/22)-.059*Tt((125-A)/12);return[F,xs(A,X),X,ho(qe("ffdae1"),qe("fff7f8"),.38*(1-Tt(L/.18))).map(it=>it*G)]}let gt=ue*(V-.5),k=V===1?0:qt(gt),j=bt*k,ft=s+(ot-s)*k,ut=De(-((j/3.94)**2))*It(gt)**2,wt=u(ft)-(59.4+3.68*Tt((ft-130)/47))*l(j,ft)+1.17*ut;return[j,xs(ft,wt),wt,qe("ffdae1").map(pt=>pt*(1-.071*ut-.08*Tt((_e(j)-72)/19)))]},!0),O=M.geometry.attributes,W=z.geometry.attributes;for(let I=0;I<e;I++){let V=n*e+I,N=de().fromBufferAttribute(O.normal,V).add(de().fromBufferAttribute(W.normal,I)).normalize();O.normal.setXYZ(V,N.x,N.y,N.z),W.normal.setXYZ(I,N.x,N.y,N.z),W.position.copyAt(I,O.position,V)}for(let[I,V,N]of d)t("\u5D4C\u5165\u5F0F\u70DF\u7D2B\u773C",{color:"85808b",eye:!0,weight:94},104,46,(Y,tt)=>{let ot=It(Y)*It(tt*ue*.5),bt=sn(qt(Y),.924)*It(tt*ue*.5),gt=I+9.34*bt*(1-.051*ot)+N*ot,k=V+ot*13.76;return[gt,k,p(gt,k)+2.85*re(0,qt(tt*ue*.5))**.79-.24]},!0);t("\u6D45\u7C89\u7EE3\u9F3B",{color:"ffc8d6",weave:1,pile:.81,density:5.3,thick:.27,velvet:.75},80,30,(I,V)=>{let N=.54+6.3*sn(qt(I),1.12)*V,Y=_+5.28*sn(It(I),1.14)*V-.054*N;return[N,Y,p(N,Y)+2.44*ms(re(0,1-V*V))-.16]},!0);let K=I=>{let V=(2*I-1)*8.48,N=y+2.82*(V/8.3)**2;return[V,N,p(V,N)+.63]};i.pipe("\u5FAE\u7B11\u7EE3\u7EBF",{color:"685963",weave:10},Ri(28,K),1.1,!1,52,12);for(let I of[0,1])i.ell("\u56DE\u9488",{color:"685963",weave:10},K(I),[1.1,1.1,1.1])}var $h={color:"c4d8ff",weave:28,alpha:.53,order:5,snowNet:!0},uo={color:"9fccf4",weave:27,sheen:.42};function Gc(i,t){let{ell:e,sheet:n,pipe:s}=i,r=t<0,o=r?-28.2:27.55,a=r?25.16:25.31,c=r?25.88:26.15,l=x=>(r?26.02:25.94)-1.17*x+.26*x*x,u=x=>x*(r?1.25:-1.69)+t*.31*(1-x*x)-t*1.29*Tt((-x-.21)/.62),h=(x,T,w)=>46.5+27.18*w+2.82*T+(r?-1.24:-1.33)*t*x-10.84*re(0,-w)**1.4,p=(x,T)=>{let w=(T-a)/c,R=(x-o-u(w))/l(w);return[R,w,ms(re(0,1-R*R-w*w))]},g=(r?[[563.1,1186.72,19.02,23.1,-.36],[528.02,1140.19,10.07,14.36,-.28],[566.97,1119.71,11.01,15.69,.12],[601.83,1143.4,10.96,14.5,.156]]:[[821.6,1181.21,16.11,22.53,.699],[791.21,1141.36,9.09,15.6,.321],[827.91,1111.63,8.4,15.62,-.21],[855.65,1129.1,5.79,13.88,.209]]).map(([x,T,w,R,D],b)=>{let M=o+(x-(r?563.1:821.6))/3.92,E=21.79+((r?1186.72:1181.21)-T)/3.76,z=E;for(let O=0;O<8;O++){let W=h(...p(M,z)),K=Tt((z-1)/11),I=xs(ee(1.004*(z-1.48),$s(z,W),K),W);z+=(E-I)*.85}return{x:M,y:z,a:b?w/3.71:6.13,b:b?R/3.71:8.02,ca:qt(D*.26),sa:It(D*.26),pad:!b}}),v=(x,T)=>{let w=99;for(let R of g){let D=x-R.x,b=T-R.y,M=(D*R.ca-b*R.sa)/R.a,E=(b*R.ca+D*R.sa)/R.b,z=ms(M*M+E*E);w=Be(w,(z-1)*R.a)}return w},m=(x,T)=>-.29*De(-((v(x,T)/1.41)**2))-.16*De(-((v(x,T)/3.28)**2)),d=(x,T)=>h(...p(x,T))+m(x,T);n("\u524D\u4F38\u7684\u7ED2\u811A",{...po,foot:!0,pile:(x,T,w)=>{let R=9.42+1.14*Tt((T-12)/12);return w<46?R:.019+(R-.019)*Tt((v(x,T)+.72)/2.45)},density:5.63,thick:.446,napDir:4,padMask:(x,T,w)=>{if(w<47)return 25;let R=xs(T,w),D=Tt((R-1)/11);return v(x,ee(T/1.004+1.48,R,D))},fall:.34},188,141,(x,T)=>{let w=qt(T*ue),R=It(T*ue)*qt(x),D=It(T*ue)*It(x),b=o+l(w)*R+u(w),M=a+c*w+2.29*Tt((-w-.76)/.24),E=D>.37?De(-((v(b,M)/1.63)**2)):0;return[b,M,h(R,w,D)+(D>0?m(b,M)*Tt(D/.39):0),qe("fffcfd").map(z=>z*(1-.057*E))]});for(let[x,T]of g.entries()){let w=(E,z,O=0)=>{let W=T.a*E*(1+(T.pad?-.094:.061)*z+.024*E*z),K=T.b*z*(1-.016*E),I=T.x+W*T.ca+K*T.sa,V=T.y+K*T.ca-W*T.sa,N=d(I,V)+.157+.217*re(0,1-E*E-z*z);return[I,V,N+O]},R=T.pad?"e7b5be":"e2b8c0",D=T.pad?"f8dbe3":"fbdce2";n("\u8DB3\u5E95\u7EE3\u9762",{color:R,weave:10,foot:!0,sheen:.19,weight:29},96,25,(E,z)=>w(z*qt(E),z*It(E)),!0);let b=T.pad?32:19,M={weave:10,foot:!0,weight:9,sheen:.33};for(let E=0;E<b;E++){let z=(E+.5)/b*2-1,O=ms(1-z*z),W=Ri(20,I=>{let V=O*(2*I-1),N=It(ue*I),Y=.061*V*(1-z*z)+N*.096*O,tt=E*.861;return w(.991*V,z+Y+.007*N*It(tt+7*I),.117+.114*N+.039*It(7*I+tt)-.139*(1-Tt(Be(I,1-I)/.113)))}),K=ho(qe(R),qe(D),.34+.113*qt(3.73*E)+.124*It(E));s("\u8D34\u9762\u5E73\u7EE3",{...M,color:K},W,T.b*1.065/b,!1,23,8)}for(let E of[-1,1]){let z=(O,W)=>{let K=ue*2*W,I=O*(T.pad?44:29),V=.987+(E*.019*It(I)+.035*qt(K))*(T.pad?1:1.48);return w(qt(O)*V,It(O)*V,.366+.088*E*qt(I)+.161*It(K))};n("\u7EE3\u7EBF\u56DE\u9488",{...M,color:E===1?D:R},T.pad?264:174,8,z,!0)}}}function eu(i,t,e){let n=i.geometry,s=n.attributes.uv,r=new Float32Array(s.count*2);for(let o=0;o<s.count;o++){let a=s.getY(o),c=ze*s.getX(o);if(t>400){let l=49+a*e;r[2*o]=l*It(c),r[2*o+1]=l*qt(c)}else r[2*o]=s.getX(o)*t,r[2*o+1]=a*e}return n.setAttribute("loomUV",new Ae(r,2)),i}function Wc(i,t,e,n,s,r,o=0){let a=kc(n.map(l=>l.toArray()),!1,.44),c=(l,u)=>{let h=a(u),p=a(Be(1,u+.001)).sub(a(re(0,u-.001))).normalize(),f=p.clone().cross(de(0,0,1)).normalize(),g=f.clone().cross(p).normalize(),v=l/ue-1,m=r(u),d=v*s;return h.addScaledVector(f,qt(m)*d).addScaledVector(g,It(m)*d+.128*qt(l)+.036*qt(l*2)).addScaledVector(p,o*Tt((u-.87)/.13)*v).toArray()};i.sheet(t,e,22,164,c,!1,!1)}function nu(i){for(let t of[-1,1]){let e=t<0,n=Qh(i.pieces),s=e?de(-57.9,89.8,22):de(58.9,89.2,17),r=e?de(-.79,-.469,.51):de(.8,-.537,.33);r.normalize();let o=de(0,1,0).cross(r).normalize(),a=r.clone().cross(o),c=(b,M,E=0)=>{let z=It(ue*M),O=-qt(ue*M),W=(e?14.68:15.03)*z**.79*(1+.079*O)+E,K=s.clone().addScaledVector(r,O*(e?28.65:24.2)).addScaledVector(a,qt(b)*W).addScaledVector(o,It(b)*W*1.075),I=Tt((.44-O)/1.39);K.z-=15.8*I,K.x-=t*(e?6.85:12.63)*I,K.y+=z*z*(e?2.11:1.53)+1.71*I;let V=n(K.x,K.z)-3.5;return K.y-=re(0,K.y-V)*.94,K.toArray()},l=i.pieces.find(b=>b.mesh.name==="\u51B0\u84DD\u7F0E\u8EAB").geometry,u=540,h=e?429:112,p=31,f=28,g=20,v=4*(f+g),m=l.attributes.position,d=m.clone(),_=l.index.array,y=[],x=[];for(let b=0;b<_.length;b+=6){let M=_[b],E=M%u-h,z=Math.floor(M/u)-p;if(!(E>=-f&&E<f&&z>=-g&&z<g))for(let O=0;O<6;O++)y.push(_[b+O])}let T=(b,M)=>new q().fromBufferAttribute(d,b+u*M);for(let b=-27;b<=27;b++)for(let M=-39;M<=39;M++){let E=M/f,z=b/g,O=re(_e(E),_e(z));if(O<1||O>1.32)continue;let W=ee(O/Math.hypot(E,z),1,Tt((O-1)/.32)),K=h+M*W,I=p+b*W,V=Math.floor(K),N=Math.floor(I),Y=T(V,N).lerp(T(V+1,N),K-V).lerp(T(V,N+1).lerp(T(V+1,N+1),K-V),I-N),tt=(p+b)*u+h+M;m.setXYZ(tt,Y.x,Y.y,Y.z),O===1&&x.push({a:(Math.atan2(E,z)+ze)%ze,pt:new q().fromBufferAttribute(m,tt),l:tt})}x.sort((b,M)=>b.a-M.a),l.setIndex(y),l.computeVertexNormals();let w=x.map(({a:b,pt:M,l:E})=>{let z=.538+.012*It(4*b+t)+.009*qt(3*b-.4),O=de(...c(b,z)),W=qt(b),K=It(b),I=a.clone().multiplyScalar(W).addScaledVector(o,K),V=O.clone().sub(M);return{l:E,a:b,plush:N=>{if(N>=1)return c(b,z+(1-z)*(N-1));let Y=M.clone().addScaledVector(V,N),tt=It(ue*N),ot=re(0,-W);return Y.addScaledVector(I,tt*(.14-1.58*ot*ot+.31*It(ue*N))),Y.y+=.14*tt,Y.toArray()}}}),R=b=>w[Math.round(v*b/ze)%v],D=i.sheet(e?"\u6301\u6756\u7ED2\u624B":"\u7ED2\u624B",{...po,pile:8.47,density:5.23,napDir:5,fall:.41},v,124,(b,M)=>{let E=Math.round(124*M);return R(b).plush(E<60?E/60:1+(E-60)/64)},!0);D.userData.closingLoop=w.map(b=>b.l)}}var rx=.268,Jh=.204;function iu(i,t,e){let n=Math.hypot(i,e),s=Tt((t-44)/31),r=Jh+(rx-Jh)*Tt((t-79)/24)+.048*Tt((t-83)/10)*(1-Tt((t-93)/12));return i*(1+r*s*(1-Tt((n-41.7)/40)))}function su(i){for(let{mesh:n,geometry:s}of i){if(!/^(冰蓝缎身|绸缎坐身|持杖绒手|绒手|外层|内层|抽褶腰缝|珍珠白腰封|腰封锁边)/.test(n.name))continue;let r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o),c=r.getY(o),l=r.getZ(o);r.setX(o,iu(a,c,l))}r.needsUpdate=!0,s.computeVertexNormals(),s.computeBoundingSphere()}let t=i.find(n=>n.mesh.name==="\u51B0\u84DD\u7F0E\u8EAB").geometry,e=t.attributes.position;for(let{mesh:n,geometry:s}of i){if(!n.userData.closingLoop)continue;let r=n.userData.closingLoop,o=r.length,a=s.attributes.position,c=a.array.slice(0,3*o);for(let l=0;l<o;l++){let u=de(),h=0;for(let f=-13;f<=13;f++){let g=De(-.5*(f/4.6)**2);u.addScaledVector(de().fromArray(c,3*((l+f+o)%o)),g),h+=g}u.multiplyScalar(1/h);let p=u.sub(de().fromArray(c,3*l));for(let f=0;f<=16;f++){let g=l+f*o,v=1-Tt(f/16);a.setXYZ(g,a.getX(g)+v*p.x,a.getY(g)+v*p.y,a.getZ(g)+v*p.z)}e.copyAt(r[l],a,l)}ox(a,o),s.computeVertexNormals(),s.computeBoundingSphere()}t.computeVertexNormals(),t.computeBoundingSphere()}function ox(i,t){let e=i.array,n=e.slice(),s=3*t,r=(o,a)=>De(-.5*(o/a)**2);for(let o=1;o<84;o++){let a=Tt(o/13)*(1-Tt((o-67)/17)),c=2.2+5.4*Tt(o/38),l=Be(o,Math.ceil(2.85*c)),u=0;for(let h=-l;h<=l;h++)u+=r(h,c);for(let h=o*s;h<(o+1)*s;h++){let p=0;for(let f=-l;f<=l;f++)p+=r(f,c)*n[h+f*s];e[h]=ee(n[h],p/u,a)}}n.set(e);for(let o=1;o<84;o++){let a=Tt(o/9)*(1-Tt((o-60)/24));for(let c=0;c<t;c++)for(let l=0;l<3;l++){let u=0,h=0;for(let f=-10;f<=10;f++){let g=r(f,3.5);u+=g*n[o*s+3*((c+f+t)%t)+l],h+=g}let p=o*s+3*c+l;e[p]=ee(n[p],u/h,a)}}}function ru(i){let{sheet:t}=i,e=Qh(i.pieces),n=540,s=(L,F,A=3)=>re(L,F)+re(0,A-_e(L-F))**2/(4*A),r=(L,F,A=3)=>-s(-L,-F,A);function o(L,F){let A=[];for(let{geometry:G,mesh:it}of i.pieces)if(L.test(it.name)){let Q=G.attributes.position.array,yt=new Float32Array(Q.length);for(let lt=0;lt<Q.length;lt+=3)yt[lt]=Q[lt],yt[lt+1]=Q[lt+2]+130,yt[lt+2]=Q[lt+1];A.push({mesh:it,geometry:{index:G.index,attributes:{position:{array:yt}}}})}let X=Zh(A,L,F);return(G,it,Q=1)=>F*X(G,it+130,Q)}function a(L){let F=qt(L),A=It(L)**2,X=39.78+1.2*qt(L*2)+.84*It(L*9)+.61*qt(L*16),G=X*It(L),it=X*F,Q=79.5+1.21*F-3.3*A+.28*It(6*L);return[G,Q,it]}t("\u51B0\u84DD\u7F0E\u8EAB",uo,n,60,(L,F)=>{let[A,X,G]=a(L),it=1-.169*F+.009*It(F*ue),Q=e(iu(A*.831,110,G*.831),G*.831)-.2,yt=it+.025*It(ue*F)*It(5*L+.83*F);return[A*yt,ee(X,Q,F),G*yt]},!1);function c(L){let F=L.map(([A,X],G)=>{if(!G||G===L.length-1)return 0;let[it,Q]=L[G-1],[yt,lt]=L[G+1],P=(X-Q)/(A-it),S=(lt-X)/(yt-A);return P*S>0?2*P*S/(P+S):0});return A=>{if(A<=L[0][0])return L[0][1];for(let X=1;X<L.length;X++)if(A<=L[X][0]){let[G,it]=L[X-1],[Q,yt]=L[X],lt=(A-G)/(Q-G);return ee(it,yt,Tt(lt))+lt*(1-lt)*(Q-G)*((1-lt)*F[X-1]-lt*F[X])}return L.at(-1)[1]}}let l={color:"99bfeb",weave:27,sheen:.42},u=qe(l.color),h=c([[0,0],[.14,15.49],[.23,24.69],[.32,32.14],[.418,39.33],[.56,44.36],[.65,42.96],[.81,39.81],[1,39.24]]),p=c([[0,0],[.14,13.15],[.23,19.35],[.32,26.07],[.418,33.71],[.56,37.05],[.65,36.49],[.815,36.6],[1,40.53]]),f=c([[0,.13],[.14,.142],[.225,.17],[.294,.58],[.35,3.26],[.421,9.85],[.5,15.86],[.61,30.4],[.73,46.6],[.88,65.2],[1,81]]),g=(L,F)=>{let[A,X,G]=a(L),it=1-F,Q=Tt((it-.73)/.27),yt=It(L),lt=qt(L),P=Tt((lt+.068)/.98),S=Tt((.12-lt)/.91),B=f(it),Z=Tt(it/.43)*(1-Tt((it-.62)/.34)),et=h(it)*yt*(1+.053*lt*lt-.032*P*Z)+.28*Z,U=p(it)*lt*(1+.048*yt*yt-.236*P*Z)-2.27*Z,nt=B-6.01-.0026*et*et+.51*It(.16*et)+.015*et,at=S*Tt((it-.19)/.125)*(1-Tt((it-.51)/.09)),mt=De(-((nt/.66)**2))*at,Ct=De(-((nt/3.96)**2))*at,dt=.72*It(et*.426+B*.112)+.38*It(et*.69-B*.214)+.33*qt(.77*et+.125*B),Pt=.56*qt(5*L+.13*B)+.49*It(6*L-.087*B)+.16*It(15*L-.19*B),Nt=De(-(((_e(et+.18*B)-28)/2.9)**2))*S*De(-(((B-15)/11)**2)),vt=.59*Pt*Z-.99*Nt-.34*mt+.49*Ct*dt,Lt=et+yt*vt,Wt=U+lt*vt,Mt=B+P*Z*1.28+.11*mt+.23*Ct*dt+.32*Pt*Z*Tt((it-.24)/.22),Zt=1-.036*mt-.025*Ct-.049*Nt-.073*Tt((B-27)/43)-.091*S*De(-((et/20)**2+((B-21)/17)**2));return[ee(Lt,A,Q),Mt+(X-81)*Q,ee(Wt,G,Q),u.map(H=>H*Zt)]},v=140,m=t("\u7EF8\u7F0E\u5750\u8EAB",l,n,v,g,!0).geometry,d=n/2-20,_=n/2+20,y=54,x=74,T=[];for(let L=x;L>y;L--)T.push([d,L]);for(let L=d;L<_;L++)T.push([L,y]);for(let L=y;L<x;L++)T.push([_,L]);for(let L=_;L>d;L--)T.push([L,x]);let w=[];for(let L=0;L<v;L++)for(let F=0;F<n;F++){if(F>=d&&F<_&&L>=y&&L<x)continue;let A=6*(L*n+F);for(let X=0;X<6;X++)w.push(m.index.getX(A+X))}m.setIndex(w),m.computeVertexNormals();let R=T.map(([L,F])=>g(ze*L/n,F/v)),D=20.45,b=R.map(([L,F])=>Math.atan2(F-D,L)),M=c([[0,0],[.17,4.35],[.3,8.59],[.5,15.38],[.69,22.49],[.84,26.42],[.95,28.17],[1,28.39]]),E=c([[0,10],[.21,15.67],[.4,18.55],[.59,19.46],[.76,17.1],[.909,10.68],[.97,6.58],[1,0]]);t("\u88D9\u540E\u7ED2\u5C3E",{...po,pile:10.68,density:5.68,thick:.496,napDir:6,fall:.36},T.length,82,(L,F)=>{let A=Math.round(L*T.length/ze)%T.length,[X,G,it]=R[A],Q=b[A],yt=It(ue*F),lt=Tt(F/.36),P=It(Q),S=qt(Q),B=E(F)+yt*(.33*It(3*Q+.42)+.31*qt(5*Q-F*3.44)+.21*It(8*Q+3*F)),Z=B*1.058*S+1.81*F+.87*yt+.91*P*yt,et=D+B*(.875+.023*P)*P+.73*yt*S-1.33*F;return[ee(X,Z,lt),ee(G,et,lt),ee(it,-38.42,Tt(F/.34))-M(F)*.86-.63*yt*P-.33*yt*S]},!0);let z=Zh(i.pieces,/绸缎坐身/);for(let{mesh:L,geometry:F}of i.pieces)if(L.name==="\u524D\u4F38\u7684\u7ED2\u811A"){let A=F.attributes.position;for(let X=0;X<A.count;X++){let G=A.getX(X),it=A.getY(X),Q=A.getZ(X);if(Q>49)continue;let yt=Tt((49-Q)/31),lt=1-Tt((it-11)/30),P=Q+yt*(4.22-1.7*lt),S=s(it-yt*(3.85+1.65*lt)*Tt((it-1)/9),.14,1.23);A.setY(X,S);let B=Math.floor(G),Z=Math.floor(S),et=(nt,at)=>z(B+nt,Z+at,1),U=ee(ee(et(0,0),et(1,0),G-B),ee(et(0,1),et(1,1),G-B),S-Z);A.setZ(X,s(U+.72,P,4))}F.computeVertexNormals(),F.computeBoundingSphere()}let O=o(/绒脚/,1),W=[[-180,77,16,.966,4],[-162,79,17,.99,3],[-146,84,13,.94,6],[-128,82,10,.98,4],[-111,93,9,.953,5],[-102,96,10,.86,9],[-91,100,12,.92,11],[-81,94,16,.87,16],[-71,103,19,.96,14],[-62,99,18,.89,18],[-55,102,14,.83,13],[-46,95,19,.96,9],[-38,94,35,.904,12],[-31,91,42,.86,17],[-26,87,43,.87,16],[-20,86,43,.936,12],[-9,89,42,.99,4],[1,87,41,1.012,3],[10,85,42,.965,7],[21,89,43,.88,21],[28,94,41,.84,21],[36,92,37,.92,12],[44,98,26,.99,7],[51,92,18,.91,15],[60,102,17,.86,20],[68,100,19,.935,12],[78,104,24,.974,14],[89,97,17,.88,11],[101,94,13,.944,6],[113,93,10,.986,4],[133,80,12,.96,3],[148,82,17,.945,6],[161,76,17,.982,3],[173,78,16,.97,4],[180,77,16,.966,4]],[K,I,V,N]=[1,2,3,4].map(L=>c(W.map(F=>[F[0],F[L]]))),Y=o(/裙后绒尾|前伸的绒脚|绸缎坐身/,1),tt=c([[0,41.7],[12,43],[23,43.8],[32,40.9],[38,31],[43,21],[50,15.8],[57,17.6],[63,15.7],[74,19.3],[87,13.2],[98,9.7],[111,5.3],[123,4.3],[141,6.2],[155,7.4],[168,8.1],[180,8.94]]),ot=gs(n,L=>{let F=L>ue?L/ze*360-360:L/ze*360,A=It(L),X=qt(L),[G,it,Q]=a(L),yt=Math.hypot(G,Q),lt=Tt((X-.4)/.48),P=Tt((.08-X)/.9),S=1-lt-P,B=Tt((_e(F)-41)/19)*Tt((147-_e(F))/18),Z=B*(.74+.26*qt(L*13-.75)),et=K(F)+Z*1.29,U=tt(_e(F))-3.87*B*Tt((X+.34)/.7)+.95*It(7*L)+1.1*It(13*L+.36),nt=V(F)+.029*lt+.036*B*It(11*L+.44)+.029*B,at=N(F)+B*(8.05+4.6*P)+lt*1.94,mt=De(-(((_e(F)-47)/10)**2)),Ct=[];for(let Mt=30;Mt<=115;Mt++)Ct.push(Y(A*Mt,X*Mt,1));let dt=Mt=>{let Zt=Math.round(Mt)-30,H=-90;for(let _t=-5;_t<=5;_t++)H=re(H,(Ct[Zt+_t]??-130)-.37*_t*_t);return H},Pt=10*L+1.36*qt(3*L+.46)+.48*qt(5*L),Nt=17*L+.9*It(4*L+.4)-.77*qt(7*L),vt=Mt=>qt(Pt-.79*Mt)+.49*It(Nt+Mt*1.29)+.23*qt(27*L+.91*It(9*L)+Mt*3.6),Lt=Mt=>ee(yt,et,Mt),Wt=[];for(let Mt=0;Mt<152;Mt++){let Zt=Mt/140,H=Lt(Zt),_t=Be(1,Zt),ct=It(_t*ue),xt=4*_t*(1-_t),Dt=vt(_t),ht=.46*lt+2.18*S+3.89*P,Rt=Dt*(.45*lt+2.91*P+3.39*S+2.54)+1.36*It(21*L+1.94*It(6*L)+_t*1.12),Gt=Tt(_t/.15)*Math.pow(1-_t,3)*(1.35*It(34*L+.36*qt(7*L))+.9*It(52*L+_t*5.8)),Xt=ee(it,U,Zt)+(ht+Rt)*xt+Gt;Xt+=S*(3.05*It(ue*_t)-1.7*It(2*ue*_t))+2.78*P*ct,Xt+=6.3*mt*ct*qt(14*L-.8),Xt-=2.18*lt*Tt((_t-.59)/.41);let zt=Tt((Zt-.595)/.367)*B;Xt=ee(Xt,re(U,U+1.44*(1-_t)+52*(1-_t)**2)+.36*It(8*L)*ct,zt*.293),Xt+=B*Tt((_t-.86)/.14)*1.04*(1+qt(9*L+.66));let te=dt(H)+ee(2.1,3.12,lt);Wt.push(s(Xt,te,4.5))}return{s:A,c:X,r0:yt,r1:et,y1:U,h0:it,length:nt,rise:at,side:S,b:P,f:lt,crestA:Pt,crestB:Nt,pleatProfile:vt,radiusAt:Lt,guide:Wt}});for(let L of ot)L.heights=L.guide.map((F,A)=>A?A===140||A>148?F:.29*F+.21*(L.guide[A+1]+L.guide[A-1])+.145*(L.guide[A+2]+L.guide[re(A-2,0)]):L.h0);let bt=(L,F,A)=>{let X=Math.round(L*n/ze)%n,G=ot[X],{s:it,c:Q,r0:yt,r1:lt,h0:P,side:S,b:B,f:Z,length:et,rise:U,crestA:nt,crestB:at}=G,mt=F*(A?et:1),Ct=Tt((F-.28)/.63),dt=Tt((F-.76)/.24),Pt=A?((S*4.04+Z*3.75+B*.69)*It(14*L+1.21*qt(6*L)+3.58*F)+S*3.9)*Ct:0,Nt=G.radiusAt(mt)+Pt,vt=fo((Nt-yt)/(lt-yt)/1.065)*149.1,Lt=Math.floor(vt),Wt=vt-Lt,Mt=0;for(let Rt=-2;Rt<=2;Rt++){let Gt=ot[(X+n+Rt)%n],Xt=ee(Gt.heights[Lt],Gt.heights[Lt+1],Wt);Mt+=(Rt===0?.46:_e(Rt)===1?.22:.05)*Xt}if(Mt=ee(P,Mt,Tt(F/.072)),A){let Rt=It(ue*Tt((F-.52)/.48)),Gt=It(15*L-.85*It(8*L)+2*F)+.53*qt(23*L+It(7*L)-F*3.4),Xt=Rt*(2.21+.88*Z+S*.52)*Gt,zt=1.28*It(37*L+.83*qt(9*L)-4*F)*It(ue*F)**2,te=U*Tt((F-.35)/.626)+Xt+zt+1.36*It(21*L+It(11*L))*dt,jt=1.02+Tt(F/.24)*1.46+re(0,te);Mt+=jt+2.12*Rt;let le=(1.43+It(L*12+2.65))*S*2.35;Mt+=le*It(ue*F)**2+S*2.11*Rt,Mt-=3.17*Z*Tt((F-.61)/.39)*De(-((L>ue?ze-L:L)**2)/.036),Mt+=It(L*11+.51)*Z*dt*1.24}let Zt=Tt((_e(it)-.59)/.28)*Tt((Nt-72)/15),H=Tt((18-Mt)/18)*Zt,_t=Tt((_e(it)-.21)/.32)*Tt((.86-_e(it))/.24)*Tt((Q-.25)/.43),ct=Zt*Tt((Mt-4)/23)*Tt((72-Mt)/39),xt=Nt+ct*(2.57+2.46*qt(12*L+.51))-H*(.12+.48*It(11*L+.22))+_t*Tt((mt-.58)/.38)*(3.47*qt(16*L+.94)-.68);Mt<18&&Zt>.01&&(Mt=ee(Mt,.53+(Mt-.53)*.55,H));let Dt=(.058+.025*qt(at))*Math.exp(-F*5.82),ht=qe(A?$h.color:uo.color).map(Rt=>Rt*(.993-Dt-.029*(1-F)*It(at+1.8*F)));return[xt*it,Mt,xt*Q,ht]},gt=t("\u5185\u5C42\u971C\u84DD\u7F0E\u88D9",uo,n,140,(L,F)=>bt(L,F,!1),!0),k=t("\u5916\u5C42\u94F6\u95EA\u8584\u7EB1",$h,n,136,(L,F)=>bt(L,F,!0),!0);function j(L,F,A){let X=L.geometry,G=X.attributes.position,it=new Float32Array(G.count*2),Q=new Float32Array(G.count);for(let yt=0;yt<n;yt++){let lt=ze*yt/n,P=ot[yt],S=0;for(let B=F;B>=0;B--){let Z=yt+B*n,et=B/F,U=42+et*(A?86:80);B!==F&&(S+=Math.hypot(G.getX(Z)-G.getX(Z+n),G.getY(Z)-G.getY(Z+n),G.getZ(Z)-G.getZ(Z+n))),it[2*Z]=U*It(lt),it[2*Z+1]=U*qt(lt),Q[Z]=S}}return X.setAttribute("loomUV",new Ae(it,2)),Q}j(gt,140,!1);let ft=j(k,136,!0),ut=k.geometry,wt=ut.attributes.position,pt=ut.attributes.normal,St=t("\u5916\u5C42\u73CD\u73E0\u767D\u7F0E\u5305\u8FB9",{color:"fcfaff",weave:29,sheen:.36},n,12,(L,F)=>{let X=Math.round(L*n/ze)%n+136*n,G=F*2.85;for(;X>n&&ft[X-n]<G;)X-=n;let it=de().fromBufferAttribute(wt,X),Q=de().fromBufferAttribute(wt,X-n),yt=fo((G-ft[X])/(ft[X-n]-ft[X]+1e-4)),lt=de().fromBufferAttribute(pt,X).lerp(de().fromBufferAttribute(pt,X-n),yt);return lt.y<0&&lt.negate(),it.lerp(Q,yt).addScaledVector(lt,.109+.114*It(F*ue)).toArray()});for(let[L,F,A,X,G]of[[St,0,"\u5916\u5C42\u6298\u53E3",{color:"f1f3fc",weave:29},.194],[gt,140,"\u5185\u5C42\u6298\u53E3",{color:"a2c4f1",weave:27},.266]]){let it=L.geometry.attributes.position;i.pipe(A,X,gs(n,Q=>de().fromBufferAttribute(it,Math.round(n*Q/ze)%n+F*n).toArray()),G,!0,840,6)}t("\u62BD\u8936\u8170\u7F1D",uo,n,10,(L,F)=>{let[A,X,G]=a(L),it=Math.hypot(A,G);return[A*(1+.44*qt(F*ze)/it),X+.52+.65*It(F*ze),G*(1+.44*qt(F*ze)/it)]},!0)}function ou(i){let r=new Uint8Array(37762200),o=(c,l,u)=>Math.floor(c/.88+185)+370*(Math.floor(l/.88+4)+378*Math.floor(u/.88+135));for(let{mesh:c,geometry:l}of i){if(!/^(内层|外层|绸缎坐身|冰蓝缎身|雪杖|雪花|发箍|耳际|胸前|烟紫缎带|结心内褶|星杖|烫金|银丝尖帽|香槟纱|帽尖|琉璃|背翼|烟紫缎面头箍)/.test(c.name))continue;let u=l.attributes.position.array,h=l.index.array;for(let p=0;p<h.length;p+=3){let f=h[p]*3,g=h[p+1]*3,v=h[p+2]*3,m=u[f],d=u[f+1],_=u[f+2],y=u[g]-m,x=u[g+1]-d,T=u[g+2]-_,w=u[v]-m,R=u[v+1]-d,D=u[v+2]-_,b=1+Math.floor(3.5*re(Math.hypot(y,x,T),Math.hypot(w,R,D)));for(let M=0;M<=b;M++)for(let E=0;E<=b-M;E++){let z=o(m+(M*y+E*w)/b,d+(M*x+E*R)/b,_+(M*T+E*D)/b);if(!(r[z]>=2)){for(let O=-1;O<=1;O++)for(let W=-1;W<=1;W++){let K=z+O+W*370*378;r[K-370]|=1,r[K]|=1,r[K+370]|=1}r[z]=2}}}}let a=(c,l,u,h=!1)=>_e(c)<158&&l<322&&l>-1&&u>-112&&u<112&&r[o(c,l,u)]>=(h?2:1);for(let{mesh:c,style:l}of i)/前伸的绒脚|裙底接腿|裙后绒尾|绒手|头巾|立耳|白绒脸颊/.test(c.name)&&(l.atSkirt=a)}var{sin:Pi,cos:ax,PI:cx,hypot:au,min:Js,max:lx}=Math,mo=i=>(i=Js(1,lx(0,i)),i*i*(3-2*i));function cu(i){let t=i.pieces.find(d=>d.mesh.name==="\u51B0\u84DD\u7F0E\u8EAB").geometry,{position:e,uv:n}=t.attributes,s=n.array.findIndex((d,_)=>_%2===1&&d>0)>>1,r=e.count/s-1,o=s>>1,a=t.clone(),c=a.attributes.position,l=new Float32Array(e.count),u=new Uint8Array(e.count);for(let d of i.pieces)for(let _ of d.mesh.userData.closingLoop||[])u[_]=1;let h=new Uint8Array(e.count);for(let d of t.index.array)h[d]=1;for(let d=0;d<=r;d++)for(let _=0;_<s;_++){let y=_+d*s;l[y]=h[y]?Js(d,r-d,32):0,_&&d&&(l[y]=Js(l[y],l[y-1]+1,l[y-s]+1))}for(let d=e.count-s-2;d>=0;d--)l[d]=Js(l[d],l[d+1]+1,l[d+s]+1);let p=new Float32Array(2*e.count),f=new Float32Array(s+1),g=s*Math.round(r*.49);for(let d=0;d<s;d++){let _=g+(d+o)%s,y=g+(d+o+1)%s;f[d+1]=f[d]+au(e.getX(y)-e.getX(_),e.getZ(y)-e.getZ(_))}for(let d=0;d<=r;d++)for(let _=0;_<s;_++){let y=_+d*s,x=e.getX(y),T=e.getY(y),w=e.getZ(y),R=au(x,w),D=f[(_+o)%s]-f[o],b=d/r,M=2*cx*_/s,E=mo((l[y]-1)/8)*mo((d-6)/7)*mo((r-d)/7),z=Pi(M*15+1.25*b+.48*Pi(6*M))*.24+ax(9*M-1.7*b)*.145,O=(.5+.5*Pi(M*26+.9*Pi(M*11)-2.5*b))**3,W=1-mo((b-.21)/.44),K=u[y]?0:.032+E*(.59+z+(.12+.41*W)*O);c.setXYZ(y,x+x*K/R,T,w+w*K/R),p[2*y]=D+.36*Pi(M*15+2*b)+.19*Pi(M*26-2.5*b),p[2*y+1]=(T-e.getY(_))*1.026+.38*Pi(M*7+b)}a.computeVertexNormals();let v=e.count,m=Array.from(a.index.array);for(let d=0;d<m.length;d+=3)if(Js(m[d]%s,m[d+1]%s,m[d+2]%s)===o-1)for(let y=d;y<d+3;y++)m[y]%s===o&&(m[y]=v+Math.floor(m[y]/s));a.setIndex(m),a.deleteAttribute("tint"),a.setAttribute("loomUV",new Ae(p,2));for(let[d,_]of Object.entries(a.attributes)){let y=_.itemSize,x=new Float32Array((v+r+1)*y);x.set(_.array);for(let T=0;T<=r;T++){let w=o+T*s;x.set(x.subarray(y*w,y*(w+1)),(v+T)*y),d==="loomUV"&&(x[(v+T)*y]+=f[s])}a.setAttribute(d,new Ae(x,y))}a.computeBoundingSphere(),i.put(a,{color:"aacafa",weave:28,alpha:.615,order:4,snowNet:!0},"\u5916\u5C42\u8863\u8EAB\u5E7B\u5F69\u7F51\u7EB1")}var{sin:Kt,cos:ie,PI:ke,sqrt:hx,pow:ux,min:sv,max:vs,exp:fx,abs:dx}=Math,lu=2*ke,hu={color:"c4bead",weave:4,metal:.43,shimmer:.61};function px(i){for(let n of[-1,1]){let s={color:"ffdae4",napDir:4,velvet:1,pile:12.05,thick:.416,density:5.19,fall:.27,lock:!0},r=qe(s.color),o=(a,c)=>{let l=sn(ie(ke*c),.84),u=ux(vs(0,Kt(ke*c)),.615),h=n*(39.48+1.09*c+.9*Kt(ke*c))+35.7*u*sn(ie(a),.855),p=-4+5*c+23.8*u*sn(Kt(a),.94)+n*(h-n*37)*.08+4.3*Kt(ke*c),f=267-(55.9+n*.79)*l-1.64*u*n*ie(a),g=fx(-((ie(a)/.073)**2))*Tt(-Kt(a));return[h,f,p+.65*g,r.map(v=>v*(1-.041*g-.091*(1-Tt((f-233)/30))-.048*vs(0,-n*ie(a))))]};i.sheet(n<0?"\u5DE6\u7ACB\u8033":"\u53F3\u7ACB\u8033",s,158,136,o,!0)}let t=(n,s,r)=>{let o=(n/lu-.5)*4.115,a=dx(o),c=ie(o),l=Kt(o),u=.74+.26*Tt((2.0575-a)/.24),h=27.45*o+1.115*Kt(6*o)+1.59*Kt(3*o+.54)+.59*Kt(11*o+.3)+1.08*r,p=h+1.13*s+.8*Kt(4*o-.54*s)+.295*Kt(h+.66*s),f=Kt(p)+.15*Kt(2*p+1),g=T=>s*u*(1+.058*Kt(6*o-.6*r)+T*.037*Kt(3*o+.3*s)),v=(r===0?24.7:28.2)+2.76*ie(3*o+.22)+1.28*ie(10*o),m=g(1)*(v+1.41*ie(p)+.83*ie(13*o)),d=g(0)*(2.3*Kt(p+.53)+1.33*ie(8*o)+.97*Kt(15*o))+.43*ie(h),_=(90.52+m-5.71*c)*l+d*c,y=178.4+(70.25+m)*c-d*l-2.14*vs(0,-c),x=12.1+23.31*c+1.85*vs(0,l)+1.58*f+g(0)*((7.22+1.55*Kt(5*o))*f+2.82*Kt(7*o+.28*r)-r*10.53+3.69)+3.3*(1-r);return[_,y,x]},e=i.sheet("\u8033\u9645\u62BD\u8936\u6839\u90E8",{color:"c4d6fa",weave:29},318,9,(n,s)=>{let[r,o,a]=t(n,.069*s,0);return[r,o,a-6.6*s+1.21]},!1,!1);for(let n of[1,0]){let s=i.sheet(n?"\u8033\u9645\u540E\u5C42\u96FE\u84DD\u7EB1":"\u8033\u9645\u524D\u5C42\u51B0\u6676\u7EB1",{color:n?"bbcffb":"d6deff",alpha:n?.57:.468,order:9-n,weave:28},820,40,(r,o)=>t(r,o,n),!1,!1);eu(s,571,31)}}function mx(i){let t=de(-76.6,78.6,39.24),e=de(-98.1,149.1,57.4),n=e.clone().sub(t).normalize(),s=n.clone().cross(de(0,0,1)).normalize(),r=s.clone().cross(n).normalize(),o=(y,x,T)=>t.clone().lerp(e,y).addScaledVector(s,x).addScaledVector(r,T).toArray(),a={color:"c9c7ce",weave:30,metal:.13};i.sheet("\u96EA\u6756\u7070\u94F6\u6BE1\u67C4",a,50,134,(y,x)=>o(x,3.71*sn(ie(y),.49),1.79*sn(Kt(y),.43))),i.ell("\u96EA\u6756\u5706\u6298\u7AEF",a,t.toArray(),[3.69,2.87,1.77]);for(let y of[-1,1])for(let x of[-1,1]){let T=y*2.12;i.pipe("\u96EA\u6756\u538B\u7EBF",{color:"8d8e99",weave:10},Ri(52,w=>o(w,T,x*1.78)),.268,!1,68,6);for(let w=0;w<20;w++){let R=(w+.13)/20;i.pipe("\u8D34\u9762\u5E73\u7EE3",{...hu,color:"d9dce2",weave:10},Ri(5,D=>o(R+.036*D,T+.03*Kt(ke*D),x*(1.8+.23*Kt(ke*D)))),.198,!1,7,5)}}let c={color:"80b4e9",weave:30},l={color:"f5f6fe",weave:10,sheen:.21},u=(y,x,T,w)=>[e.x+x*Kt(y)+T*ie(y),e.y+x*ie(y)-T*Kt(y),e.z+w-.117*x*ie(y)-.069*T*ie(y)],h=.284,p=new Os,f=[[6.39,-3.69],[9.3,-4.26],[12.11,-7.16],[13.7,-7.63],[14.9,-7.13],[15.72,-5.64],[15.1,-3.91],[13.91,-2.54],[17.43,-2.88],[19.68,-2.39],[20.92,-.86],[20.98,0],[20.92,.86],[19.68,2.39],[17.43,2.88],[13.91,2.54],[15.1,3.91],[15.72,5.64],[14.9,7.13],[13.7,7.63],[12.11,7.16],[9.3,4.26]],g=[];for(let y=0;y<6;y++){let x=ke*y/3+h;for(let[T,w]of f)g.push([T*Kt(x)+w*ie(x),T*ie(x)-w*Kt(x)])}let v=(y,x)=>[(y[0]+x[0])*.5,(y[1]+x[1])*.5];p.moveTo(...v(g[0],g.at(-1))),g.forEach((y,x)=>p.quadraticCurveTo(...y,...v(y,g[(x+1)%g.length]))),p.closePath();let m=new $r(p,{depth:2.62,steps:1,bevelThickness:.65,bevelSize:.35,bevelSegments:4,curveSegments:4}),d=m.attributes.position;for(let y=0;y<d.count;y++)d.setZ(y,d.getZ(y)-1.31-.117*d.getY(y)-.069*d.getX(y));m.translate(...e.toArray()),m.computeVertexNormals(),i.put(m,c,"\u96EA\u82B1\u84DD\u6BE1\u8D34\u5E03");let _=(y,x,T,w)=>{let R=x*Kt(y)+T*ie(y),D=x*ie(y)-T*Kt(y);return[e.x+R,e.y+D,e.z+w-.117*D-.069*R]};i.sheet("\u96EA\u82B1\u6BE1\u82AF",c,78,18,(y,x)=>_(y,10.1*Kt(x*ke),0,1.8*ie(x*ke)));for(let y=0;y<6;y++){let x=y*ke/3+h;for(let T of[-1,1]){let w=T*1.93,R=(E,z,O=0)=>_(x,E,z,w+T*O),D=(E,z,O,W,K)=>{i.pipe("\u96EA\u82B1\u767D\u7EE3\u679D",l,[R(E,z),R(O,W)],K*.95,!1,10,12);let I=Math.hypot(O-E,W-z),V=Math.ceil(I/.408);for(let N=0;N<V;N++){let Y=(N+.5)/V,tt=ee(E,O,Y),ot=ee(z,W,Y),bt=Ri(6,gt=>{let k=ie(ke*gt)*K,j=.21+Kt(ke*gt)*K*.9;return R(tt-k*(W-z)/I+.21*(gt-.5),ot+k*(O-E)/I,j)});i.pipe("\u8D34\u9762\u5E73\u7EE3",l,bt,.182,!1,6,4)}i.ell("\u96EA\u82B1\u7EE3\u70B9",l,R(O,W),[K,K,K],void 0,12)};D(6,0,18.22,0,1.18),D(10.83,0,13.91,5.06,.96),D(10.83,0,13.91,-5.06,.96),i.ell("\u96EA\u82B1\u7EE3\u73E0",l,R(18.13,0),[1.75,1.79,1.17],void 0,16);let b=de(...R(6.48,0)),M=de(..._(x+ke/3,6.48,0,w));i.pipe("\u96EA\u82B1\u516D\u89D2\u9501\u7EE3",l,[b.toArray(),M.toArray()],2.08,!1,12,12),i.ell("\u96EA\u82B1\u89D2\u70B9",l,b.toArray(),[2.08,2.08,2.08],void 0,14);for(let E=0;E<16;E++){let z=b.clone().lerp(M,(E+.5)/16).sub(e),O=Ri(6,W=>{let K=ke*W;return[e.x+z.x*(1+.309*ie(K)),e.y+z.y*(1+.309*ie(K)),e.z+z.z+T*(.49+1.5*Kt(K))]});i.pipe("\u8D34\u9762\u5E73\u7EE3",l,O,.196,!1,7,5)}}}Wc(i,"\u96EA\u6756\u4E73\u767D\u4E1D\u5E26",{color:"fffaf6",weave:29},[[-95,136,56],[-96,117,52],[-95,93,45],[-96,80,42],[-92,63,36]].map(y=>de(...y)),1.64,y=>.27+1.08*Kt(y*5+.46),.58),Wc(i,"\u96EA\u6756\u4E1D\u5E26\u56DE\u6298",{color:"fcfcff",weave:29},[[-96,136,55],[-92,116,50],[-88,102,44],[-84,86,36]].map(y=>de(...y)),1.38,y=>.71+.74*Kt(y*6),.57)}function gx(i){for(let n of[-1,1])for(let s of[!1,!0]){let o=kc((s?[[0,0],[7,12],[22,27],[45,36],[51,31],[49,19],[44,14],[41,5],[32,-6],[22,-3],[12,-2]]:[[1,1],[12,1],[26,-4],[34,-10],[33,-16],[30,-20],[30,-23],[26,-27],[21,-26],[13,-20],[7,-12]]).map(([c,l])=>[c,l,0]),!0,.51),a=(c,l)=>{let u=o(c/lu),h=ee(s?21:15,u.x,l),p=ee(s?14:-8,u.y,l),f=-(44.1+.063*h+.92*Kt(ke*l)*Kt(.16*h+.48)+(s?4.95*Tt((p-7)/24):1.3+.812*vs(0,-p)));return[(h+1.32)*n,85.5+(s?p+1.36:1.265*p-.15),f+(s?-1:1.36)]};i.sheet(s?"\u7409\u7483\u4E0A\u7FFC":"\u7409\u7483\u4E0B\u7FFC",{color:"a2c2ff",weave:22,alpha:.7,order:s?11:10},156,42,a,n<0),i.pipe("\u80CC\u7FFC\u7EC6\u91D1\u9501\u8FB9",{...hu,color:"ddccab"},gs(192,c=>a(c,1)),.52,!0,204,9)}let e=(n,s)=>[11.67*s*Kt(n)**3,85.5+s*.698*(13*ie(n)-5*ie(2*n)-2*ie(3*n)-ie(4*n)+2),-49.87-3.93*hx(vs(0,1-s*s))];i.sheet("\u80CC\u7FFC\u7C89\u7F0E\u5FC3\u6263",{color:"feb8ce",weave:15,sheen:.39},144,32,e,!0),i.pipe("\u80CC\u7FFC\u7C89\u5FC3\u523A\u7EE3",{color:"ffd7ea",weave:10},gs(125,n=>e(n,.9)),.88,!0,154,8),i.ell("\u80CC\u7FFC\u5FC3\u6263\u5E95\u5EA7",{color:"f6b2ca",weave:1},[0,85.5,-46.49],[7.55,6.9,4.52]),i.ell("\u80CC\u7FFC\u7F0E\u7ED3",{color:"bed2f0",weave:1},[0,85.5,-42.5],[8.24,6.95,4.28])}function xx(i){let t=(e,n)=>{let s=79.5+1.21*ie(e)-3.3*Kt(e)**2+.28*Kt(6*e)+n*4.08,r=40.64+1.2*ie(e*2)+.84*Kt(e*9)+.61*ie(e*16)-.87*n+.3*Kt(n*ke);return[r*Kt(e),s,r*ie(e)]};i.sheet("\u73CD\u73E0\u767D\u8170\u5C01",{color:"fbf9ff",weave:29},380,16,t);for(let e of[0,1])i.pipe("\u8170\u5C01\u9501\u8FB9",{color:"e8e6f1",weave:10},gs(400,n=>t(n,e)),.22,!0,428,7)}function uu(i=.8){let t=Bc();tu(t),Gc(t,-1),Gc(t,1),jh(t.pieces),px(t),ru(t),nu(t),mx(t),gx(t),xx(t),su(t.pieces),cu(t),ou(t.pieces);let e=t.finish(i);return e.name="\u96EA\u306E\u30D5\u30A7\u30A2\u30EA\u30FC",e}Gh(()=>{let i=new os({alpha:!0,antialias:!0,powerPreference:"high-performance"});return i.setClearColor(0,0),{renderer:i,model:uu(matchMedia("(pointer:coarse)").matches?.54:.92)}});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
