(()=>{var dc="170";var cu=0,Hc=1,lu=2;var Zl=1,hu=2,Nn=3,ti=0,$e=1,an=2,jn=0,Zi=1,Gc=2,Wc=3,Xc=4,uu=5,mi=100,fu=101,du=102,pu=103,mu=104,gu=200,vu=201,xu=202,yu=203,qo=204,Yo=205,_u=206,bu=207,Mu=208,Su=209,wu=210,Tu=211,Au=212,Eu=213,Cu=214,Zo=0,$o=1,Jo=2,ji=3,Ko=4,jo=5,Qo=6,ta=7,$l=0,Ru=1,Pu=2,Qn=0,Iu=1,Lu=2,Du=3,Uu=4,Nu=5,Fu=6,Ou=7;var Jl=300,Qi=301,ts=302,ea=303,na=304,jr=306,ia=1e3,xi=1001,sa=1002,yn=1003,zu=1004;var Zs=1005;var tn=1006,fo=1007;var yi=1008,Kl=1008,kn=1009,jl=1010,Ql=1011,Ls=1012,pc=1013,_i=1014,On=1015,Vs=1016,mc=1017,gc=1018,es=1020,th=35902,eh=1021,nh=1022,vn=1023,ih=1024,sh=1025,$i=1026,ns=1027,rh=1028,vc=1029,oh=1030,xc=1031;var yc=1033,yr=33776,_r=33777,br=33778,Mr=33779,ra=35840,oa=35841,aa=35842,ca=35843,la=36196,ha=37492,ua=37496,fa=37808,da=37809,pa=37810,ma=37811,ga=37812,va=37813,xa=37814,ya=37815,_a=37816,ba=37817,Ma=37818,Sa=37819,wa=37820,Ta=37821,Sr=36492,Aa=36494,Ea=36495,ah=36283,Ca=36284,Ra=36285,Pa=36286;var wr=2300,Ia=2301,po=2302,qc=2400,Yc=2401,Zc=2402;var Bu=3200,ku=3201;var Vu=0,Hu=1,Kn="",on="srgb",ls="srgb-linear",Qr="linear",he="srgb";var Li=7680;var $c=519,Gu=512,Wu=513,Xu=514,ch=515,qu=516,Yu=517,Zu=518,$u=519,Jc=35044;var Kc="300 es",zn=2e3,Tr=2001,ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mo=Math.PI/180,La=180/Math.PI;function hs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function Ge(i,t,e){return Math.max(t,Math.min(e,i))}function Ju(i,t){return(i%t+t)%t}function go(i,t,e){return(1-e)*i+e*t}function bs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ut=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],p=n[2],f=n[5],g=n[8],y=s[0],m=s[3],d=s[6],_=s[1],v=s[4],x=s[7],A=s[2],T=s[5],P=s[8];return r[0]=o*y+a*_+c*A,r[3]=o*m+a*v+c*T,r[6]=o*d+a*x+c*P,r[1]=l*y+u*_+h*A,r[4]=l*m+u*v+h*T,r[7]=l*d+u*x+h*P,r[2]=p*y+f*_+g*A,r[5]=p*m+f*v+g*T,r[8]=p*d+f*x+g*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,p=a*c-u*r,f=l*r-o*c,g=e*h+n*p+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=h*y,t[1]=(s*l-u*n)*y,t[2]=(a*n-s*o)*y,t[3]=p*y,t[4]=(u*e-s*c)*y,t[5]=(s*r-a*e)*y,t[6]=f*y,t[7]=(n*c-l*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(vo.makeScale(t,e)),this}rotate(t){return this.premultiply(vo.makeRotation(-t)),this}translate(t,e){return this.premultiply(vo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vo=new Jt;function lh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ku(){let i=Ar("canvas");return i.style.display="block",i}var jc={};function As(i){i in jc||(jc[i]=!0,console.warn(i))}function ju(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Qu(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function tf(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ne={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===he&&(i.r=Bn(i.r),i.g=Bn(i.g),i.b=Bn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===he&&(i.r=Ji(i.r),i.g=Ji(i.g),i.b=Ji(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Kn?Qr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qc=[.64,.33,.3,.6,.15,.06],tl=[.2126,.7152,.0722],el=[.3127,.329],nl=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),il=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[ls]:{primaries:Qc,whitePoint:el,transfer:Qr,toXYZ:nl,fromXYZ:il,luminanceCoefficients:tl,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:Qc,whitePoint:el,transfer:he,toXYZ:nl,fromXYZ:il,luminanceCoefficients:tl,outputColorSpaceConfig:{drawingBufferColorSpace:on}}});var Di,Da=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Di===void 0&&(Di=Ar("canvas")),Di.width=t.width,Di.height=t.height;let n=Di.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Di}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ar("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bn(e[n]/255)*255):e[n]=Bn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ef=0,Er=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=hs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xo(s[o].image)):r.push(xo(s[o]))}else r=xo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function xo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Da.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var nf=0,en=class i extends ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=xi,s=xi,r=tn,o=yi,a=vn,c=kn,l=i.DEFAULT_ANISOTROPY,u=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=hs(),this.name="",this.source=new Er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ia:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case sa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ia:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case sa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Jl;en.DEFAULT_ANISOTROPY=1;var Te=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],p=c[1],f=c[5],g=c[9],y=c[2],m=c[6],d=c[10];if(Math.abs(u-p)<.01&&Math.abs(h-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,x=(f+1)/2,A=(d+1)/2,T=(u+p)/4,P=(h+y)/4,L=(g+m)/4;return v>x&&v>A?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=P/n):x>A?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=L/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=P/r,s=L/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(h-y)*(h-y)+(p-u)*(p-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(h-y)/_,this.z=(p-u)/_,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ua=class extends ei{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new en(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Er(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Ua{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Cr=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Na=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ni=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],p=r[o+0],f=r[o+1],g=r[o+2],y=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=p,t[e+1]=f,t[e+2]=g,t[e+3]=y;return}if(h!==y||c!==p||l!==f||u!==g){let m=1-a,d=c*p+l*f+u*g+h*y,_=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let A=Math.sqrt(v),T=Math.atan2(A,d*_);m=Math.sin(m*T)/A,a=Math.sin(a*T)/A}let x=a*_;if(c=c*m+p*x,l=l*m+f*x,u=u*m+g*x,h=h*m+y*x,m===1-a){let A=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=A,l*=A,u*=A,h*=A}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],p=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+u*h+c*f-l*p,t[e+1]=c*g+u*p+l*h-a*f,t[e+2]=l*g+u*f+a*p-c*h,t[e+3]=u*g-a*h-c*p-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),p=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=p*u*h+l*f*g,this._y=l*f*h-p*u*g,this._z=l*u*g+p*f*h,this._w=l*u*h-p*f*g;break;case"YXZ":this._x=p*u*h+l*f*g,this._y=l*f*h-p*u*g,this._z=l*u*g-p*f*h,this._w=l*u*h+p*f*g;break;case"ZXY":this._x=p*u*h-l*f*g,this._y=l*f*h+p*u*g,this._z=l*u*g+p*f*h,this._w=l*u*h-p*f*g;break;case"ZYX":this._x=p*u*h-l*f*g,this._y=l*f*h+p*u*g,this._z=l*u*g-p*f*h,this._w=l*u*h+p*f*g;break;case"YZX":this._x=p*u*h+l*f*g,this._y=l*f*h+p*u*g,this._z=l*u*g-p*f*h,this._w=l*u*h-p*f*g;break;case"XZY":this._x=p*u*h-l*f*g,this._y=l*f*h-p*u*g,this._z=l*u*g+p*f*h,this._w=l*u*h+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],p=n+a+h;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ge(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,p=Math.sin(e*u)/l;return this._w=o*h+this._w*p,this._x=n*h+this._x*p,this._y=s*h+this._y*p,this._z=r*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yo.copy(this).projectOnVector(t),this.sub(yo)}reflect(t){return this.sub(yo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yo=new Z,sl=new ni,bi=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,pn):pn.fromBufferAttribute(r,o),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$s.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$s.copy(n.boundingBox)),$s.applyMatrix4(t.matrixWorld),this.union($s)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ms),Js.subVectors(this.max,Ms),Ui.subVectors(t.a,Ms),Ni.subVectors(t.b,Ms),Fi.subVectors(t.c,Ms),Xn.subVectors(Ni,Ui),qn.subVectors(Fi,Ni),ci.subVectors(Ui,Fi);let e=[0,-Xn.z,Xn.y,0,-qn.z,qn.y,0,-ci.z,ci.y,Xn.z,0,-Xn.x,qn.z,0,-qn.x,ci.z,0,-ci.x,-Xn.y,Xn.x,0,-qn.y,qn.x,0,-ci.y,ci.x,0];return!_o(e,Ui,Ni,Fi,Js)||(e=[1,0,0,0,1,0,0,0,1],!_o(e,Ui,Ni,Fi,Js))?!1:(Ks.crossVectors(Xn,qn),e=[Ks.x,Ks.y,Ks.z],_o(e,Ui,Ni,Fi,Js))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Pn=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],pn=new Z,$s=new bi,Ui=new Z,Ni=new Z,Fi=new Z,Xn=new Z,qn=new Z,ci=new Z,Ms=new Z,Js=new Z,Ks=new Z,li=new Z;function _o(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){li.fromArray(i,r);let a=s.x*Math.abs(li.x)+s.y*Math.abs(li.y)+s.z*Math.abs(li.z),c=t.dot(li),l=e.dot(li),u=n.dot(li);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var sf=new bi,Ss=new Z,bo=new Z,Ds=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):sf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ss.subVectors(t,this.center);let e=Ss.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ss,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ss.copy(t.center).add(bo)),this.expandByPoint(Ss.copy(t.center).sub(bo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},In=new Z,Mo=new Z,js=new Z,Yn=new Z,So=new Z,Qs=new Z,wo=new Z,Rr=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Mo.copy(t).add(e).multiplyScalar(.5),js.copy(e).sub(t).normalize(),Yn.copy(this.origin).sub(Mo);let r=t.distanceTo(e)*.5,o=-this.direction.dot(js),a=Yn.dot(this.direction),c=-Yn.dot(js),l=Yn.lengthSq(),u=Math.abs(1-o*o),h,p,f,g;if(u>0)if(h=o*c-a,p=o*a-c,g=r*u,h>=0)if(p>=-g)if(p<=g){let y=1/u;h*=y,p*=y,f=h*(h+o*p+2*a)+p*(o*h+p+2*c)+l}else p=r,h=Math.max(0,-(o*p+a)),f=-h*h+p*(p+2*c)+l;else p=-r,h=Math.max(0,-(o*p+a)),f=-h*h+p*(p+2*c)+l;else p<=-g?(h=Math.max(0,-(-o*r+a)),p=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+p*(p+2*c)+l):p<=g?(h=0,p=Math.min(Math.max(-r,-c),r),f=p*(p+2*c)+l):(h=Math.max(0,-(o*r+a)),p=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+p*(p+2*c)+l);else p=o>0?-r:r,h=Math.max(0,-(o*p+a)),f=-h*h+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Mo).addScaledVector(js,p),f}intersectSphere(t,e){In.subVectors(t.center,this.origin);let n=In.dot(this.direction),s=In.dot(In)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),u>=0?(r=(t.min.y-p.y)*u,o=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,o=(t.min.y-p.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-p.z)*h,c=(t.max.z-p.z)*h):(a=(t.max.z-p.z)*h,c=(t.min.z-p.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,n,s,r){So.subVectors(e,t),Qs.subVectors(n,t),wo.crossVectors(So,Qs);let o=this.direction.dot(wo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yn.subVectors(this.origin,t);let c=a*this.direction.dot(Qs.crossVectors(Yn,Qs));if(c<0)return null;let l=a*this.direction.dot(So.cross(Yn));if(l<0||c+l>o)return null;let u=-a*Yn.dot(wo);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class i{constructor(t,e,n,s,r,o,a,c,l,u,h,p,f,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,h,p,f,g,y,m)}set(t,e,n,s,r,o,a,c,l,u,h,p,f,g,y,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=p,d[3]=f,d[7]=g,d[11]=y,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Oi.setFromMatrixColumn(t,0).length(),r=1/Oi.setFromMatrixColumn(t,1).length(),o=1/Oi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let p=o*u,f=o*h,g=a*u,y=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=f+g*l,e[5]=p-y*l,e[9]=-a*c,e[2]=y-p*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let p=c*u,f=c*h,g=l*u,y=l*h;e[0]=p+y*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-g,e[6]=y+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*u,f=c*h,g=l*u,y=l*h;e[0]=p-y*a,e[4]=-o*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*u,e[9]=y-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*u,f=o*h,g=a*u,y=a*h;e[0]=c*u,e[4]=g*l-f,e[8]=p*l+y,e[1]=c*h,e[5]=y*l+p,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,f=o*l,g=a*c,y=a*l;e[0]=c*u,e[4]=y-p*h,e[8]=g*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=f*h+g,e[10]=p-y*h}else if(t.order==="XZY"){let p=o*c,f=o*l,g=a*c,y=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=p*h+y,e[5]=o*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*u,e[10]=y*h+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rf,t,of)}lookAt(t,e,n){let s=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),Zn.crossVectors(n,je),Zn.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),Zn.crossVectors(n,je)),Zn.normalize(),tr.crossVectors(je,Zn),s[0]=Zn.x,s[4]=tr.x,s[8]=je.x,s[1]=Zn.y,s[5]=tr.y,s[9]=je.y,s[2]=Zn.z,s[6]=tr.z,s[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],p=n[9],f=n[13],g=n[2],y=n[6],m=n[10],d=n[14],_=n[3],v=n[7],x=n[11],A=n[15],T=s[0],P=s[4],L=s[8],S=s[12],M=s[1],E=s[5],O=s[9],F=s[13],q=s[2],X=s[6],I=s[10],k=s[14],U=s[3],nt=s[7],rt=s[11],at=s[15];return r[0]=o*T+a*M+c*q+l*U,r[4]=o*P+a*E+c*X+l*nt,r[8]=o*L+a*O+c*I+l*rt,r[12]=o*S+a*F+c*k+l*at,r[1]=u*T+h*M+p*q+f*U,r[5]=u*P+h*E+p*X+f*nt,r[9]=u*L+h*O+p*I+f*rt,r[13]=u*S+h*F+p*k+f*at,r[2]=g*T+y*M+m*q+d*U,r[6]=g*P+y*E+m*X+d*nt,r[10]=g*L+y*O+m*I+d*rt,r[14]=g*S+y*F+m*k+d*at,r[3]=_*T+v*M+x*q+A*U,r[7]=_*P+v*E+x*X+A*nt,r[11]=_*L+v*O+x*I+A*rt,r[15]=_*S+v*F+x*k+A*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],p=t[10],f=t[14],g=t[3],y=t[7],m=t[11],d=t[15];return g*(+r*c*h-s*l*h-r*a*p+n*l*p+s*a*f-n*c*f)+y*(+e*c*f-e*l*p+r*o*p-s*o*f+s*l*u-r*c*u)+m*(+e*l*h-e*a*f-r*o*h+n*o*f+r*a*u-n*l*u)+d*(-s*a*u-e*c*h+e*a*p+s*o*h-n*o*p+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],p=t[10],f=t[11],g=t[12],y=t[13],m=t[14],d=t[15],_=h*m*l-y*p*l+y*c*f-a*m*f-h*c*d+a*p*d,v=g*p*l-u*m*l-g*c*f+o*m*f+u*c*d-o*p*d,x=u*y*l-g*h*l+g*a*f-o*y*f-u*a*d+o*h*d,A=g*h*c-u*y*c-g*a*p+o*y*p+u*a*m-o*h*m,T=e*_+n*v+s*x+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/T;return t[0]=_*P,t[1]=(y*p*r-h*m*r-y*s*f+n*m*f+h*s*d-n*p*d)*P,t[2]=(a*m*r-y*c*r+y*s*l-n*m*l-a*s*d+n*c*d)*P,t[3]=(h*c*r-a*p*r-h*s*l+n*p*l+a*s*f-n*c*f)*P,t[4]=v*P,t[5]=(u*m*r-g*p*r+g*s*f-e*m*f-u*s*d+e*p*d)*P,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*d-e*c*d)*P,t[7]=(o*p*r-u*c*r+u*s*l-e*p*l-o*s*f+e*c*f)*P,t[8]=x*P,t[9]=(g*h*r-u*y*r-g*n*f+e*y*f+u*n*d-e*h*d)*P,t[10]=(o*y*r-g*a*r+g*n*l-e*y*l-o*n*d+e*a*d)*P,t[11]=(u*a*r-o*h*r-u*n*l+e*h*l+o*n*f-e*a*f)*P,t[12]=A*P,t[13]=(u*y*s-g*h*s+g*n*p-e*y*p-u*n*m+e*h*m)*P,t[14]=(g*a*s-o*y*s-g*n*c+e*y*c+o*n*m-e*a*m)*P,t[15]=(o*h*s-u*a*s+u*n*c-e*h*c-o*n*p+e*a*p)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,p=r*l,f=r*u,g=r*h,y=o*u,m=o*h,d=a*h,_=c*l,v=c*u,x=c*h,A=n.x,T=n.y,P=n.z;return s[0]=(1-(y+d))*A,s[1]=(f+x)*A,s[2]=(g-v)*A,s[3]=0,s[4]=(f-x)*T,s[5]=(1-(p+d))*T,s[6]=(m+_)*T,s[7]=0,s[8]=(g+v)*P,s[9]=(m-_)*P,s[10]=(1-(p+y))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Oi.set(s[0],s[1],s[2]).length(),o=Oi.set(s[4],s[5],s[6]).length(),a=Oi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],mn.copy(this);let l=1/r,u=1/o,h=1/a;return mn.elements[0]*=l,mn.elements[1]*=l,mn.elements[2]*=l,mn.elements[4]*=u,mn.elements[5]*=u,mn.elements[6]*=u,mn.elements[8]*=h,mn.elements[9]*=h,mn.elements[10]*=h,e.setFromRotationMatrix(mn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=zn){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),p=(n+s)/(n-s),f,g;if(a===zn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Tr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=zn){let c=this.elements,l=1/(e-t),u=1/(n-s),h=1/(o-r),p=(e+t)*l,f=(n+s)*u,g,y;if(a===zn)g=(o+r)*h,y=-2*h;else if(a===Tr)g=r*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=y,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Oi=new Z,mn=new ge,rf=new Z(0,0,0),of=new Z(1,1,1),Zn=new Z,tr=new Z,je=new Z,rl=new ge,ol=new ni,bn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ol.setFromEuler(this),this.setFromQuaternion(ol,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var Us=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},af=0,al=new Z,zi=new ni,Ln=new ge,er=new Z,ws=new Z,cf=new Z,lf=new ni,cl=new Z(1,0,0),ll=new Z(0,1,0),hl=new Z(0,0,1),ul={type:"added"},hf={type:"removed"},Bi={type:"childadded",child:null},To={type:"childremoved",child:null},Mn=class i extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Z,e=new bn,n=new ni,s=new Z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new Jt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Us,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.multiply(zi),this}rotateOnWorldAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.premultiply(zi),this}rotateX(t){return this.rotateOnAxis(cl,t)}rotateY(t){return this.rotateOnAxis(ll,t)}rotateZ(t){return this.rotateOnAxis(hl,t)}translateOnAxis(t,e){return al.copy(t).applyQuaternion(this.quaternion),this.position.add(al.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cl,t)}translateY(t){return this.translateOnAxis(ll,t)}translateZ(t){return this.translateOnAxis(hl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?er.copy(t):er.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(ws,er,this.up):Ln.lookAt(er,ws,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),zi.setFromRotationMatrix(Ln),this.quaternion.premultiply(zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ul),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hf),To.child=t,this.dispatchEvent(To),To.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ul),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,t,cf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,lf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),p=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Mn.DEFAULT_UP=new Z(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gn=new Z,Dn=new Z,Ao=new Z,Un=new Z,ki=new Z,Vi=new Z,fl=new Z,Eo=new Z,Co=new Z,Ro=new Z,Po=new Te,Io=new Te,Lo=new Te,gi=class i{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gn.subVectors(t,e),s.cross(gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){gn.subVectors(s,e),Dn.subVectors(n,e),Ao.subVectors(t,e);let o=gn.dot(gn),a=gn.dot(Dn),c=gn.dot(Ao),l=Dn.dot(Dn),u=Dn.dot(Ao),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let p=1/h,f=(l*c-a*u)*p,g=(o*u-a*c)*p;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Un)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Un.x),c.addScaledVector(o,Un.y),c.addScaledVector(a,Un.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Po.setScalar(0),Io.setScalar(0),Lo.setScalar(0),Po.fromBufferAttribute(t,e),Io.fromBufferAttribute(t,n),Lo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Po,r.x),o.addScaledVector(Io,r.y),o.addScaledVector(Lo,r.z),o}static isFrontFacing(t,e,n,s){return gn.subVectors(n,e),Dn.subVectors(t,e),gn.cross(Dn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),gn.cross(Dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ki.subVectors(s,n),Vi.subVectors(r,n),Eo.subVectors(t,n);let c=ki.dot(Eo),l=Vi.dot(Eo);if(c<=0&&l<=0)return e.copy(n);Co.subVectors(t,s);let u=ki.dot(Co),h=Vi.dot(Co);if(u>=0&&h<=u)return e.copy(s);let p=c*h-u*l;if(p<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(ki,o);Ro.subVectors(t,r);let f=ki.dot(Ro),g=Vi.dot(Ro);if(g>=0&&f<=g)return e.copy(r);let y=f*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Vi,a);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return fl.subVectors(r,s),a=(h-u)/(h-u+(f-g)),e.copy(s).addScaledVector(fl,a);let d=1/(m+y+p);return o=y*d,a=p*d,e.copy(n).addScaledVector(ki,o).addScaledVector(Vi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},nr={h:0,s:0,l:0};function Do(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ce=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=Ju(t,1),e=Ge(e,0,1),n=Ge(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Do(o,r,t+1/3),this.g=Do(o,r,t),this.b=Do(o,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let n=hh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return ne.fromWorkingColorSpace(He.copy(this),t),Math.round(Ge(He.r*255,0,255))*65536+Math.round(Ge(He.g*255,0,255))*256+Math.round(Ge(He.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(He.copy(this),e);let n=He.r,s=He.g,r=He.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=on){ne.fromWorkingColorSpace(He.copy(this),t);let e=He.r,n=He.g,s=He.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($n),this.setHSL($n.h+t,$n.s+e,$n.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($n),t.getHSL(nr);let n=go($n.h,nr.h,e),s=go($n.s,nr.s,e),r=go($n.l,nr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},He=new ce;ce.NAMES=hh;var uf=0,is=class extends ei{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=hs(),this.name="",this.blending=Zi,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qo,this.blendDst=Yo,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$c,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Li,this.stencilZFail=Li,this.stencilZPass=Li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zi&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qo&&(n.blendSrc=this.blendSrc),this.blendDst!==Yo&&(n.blendDst=this.blendDst),this.blendEquation!==mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$c&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Li&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Li&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Li&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Pr=class extends is{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=$l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ae=new Z,ir=new Ut,Me=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Jc,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ir.fromBufferAttribute(this,e),ir.applyMatrix3(t),this.setXY(e,ir.x,ir.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=bs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),s=Ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),s=Ze(s,this.array),r=Ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Jc&&(t.usage=this.usage),t}};var Ir=class extends Me{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Lr=class extends Me{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Se=class extends Me{constructor(t,e,n){super(new Float32Array(t),e,n)}},ff=0,rn=new ge,Uo=new Mn,Hi=new Z,Qe=new bi,Ts=new bi,Pe=new Z,Ue=class i extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lh(t)?Lr:Ir)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return rn.makeRotationFromQuaternion(t),this.applyMatrix4(rn),this}rotateX(t){return rn.makeRotationX(t),this.applyMatrix4(rn),this}rotateY(t){return rn.makeRotationY(t),this.applyMatrix4(rn),this}rotateZ(t){return rn.makeRotationZ(t),this.applyMatrix4(rn),this}translate(t,e,n){return rn.makeTranslation(t,e,n),this.applyMatrix4(rn),this}scale(t,e,n){return rn.makeScale(t,e,n),this.applyMatrix4(rn),this}lookAt(t){return Uo.lookAt(t),Uo.updateMatrix(),this.applyMatrix4(Uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Se(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ds);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ts.setFromBufferAttribute(a),this.morphTargetsRelative?(Pe.addVectors(Qe.min,Ts.min),Qe.expandByPoint(Pe),Pe.addVectors(Qe.max,Ts.max),Qe.expandByPoint(Pe)):(Qe.expandByPoint(Ts.min),Qe.expandByPoint(Ts.max))}Qe.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Pe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Pe.fromBufferAttribute(a,l),c&&(Hi.fromBufferAttribute(t,l),Pe.add(Hi)),s=Math.max(s,n.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Me(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new Z,c[L]=new Z;let l=new Z,u=new Z,h=new Z,p=new Ut,f=new Ut,g=new Ut,y=new Z,m=new Z;function d(L,S,M){l.fromBufferAttribute(n,L),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,M),p.fromBufferAttribute(r,L),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),u.sub(l),h.sub(l),f.sub(p),g.sub(p);let E=1/(f.x*g.y-g.x*f.y);isFinite(E)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(E),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(E),a[L].add(y),a[S].add(y),a[M].add(y),c[L].add(m),c[S].add(m),c[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let L=0,S=_.length;L<S;++L){let M=_[L],E=M.start,O=M.count;for(let F=E,q=E+O;F<q;F+=3)d(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let v=new Z,x=new Z,A=new Z,T=new Z;function P(L){A.fromBufferAttribute(s,L),T.copy(A);let S=a[L];v.copy(S),v.sub(A.multiplyScalar(A.dot(S))).normalize(),x.crossVectors(T,S);let E=x.dot(c[L])<0?-1:1;o.setXYZW(L,v.x,v.y,v.z,E)}for(let L=0,S=_.length;L<S;++L){let M=_[L],E=M.start,O=M.count;for(let F=E,q=E+O;F<q;F+=3)P(t.getX(F+0)),P(t.getX(F+1)),P(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new Z,r=new Z,o=new Z,a=new Z,c=new Z,l=new Z,u=new Z,h=new Z;if(t)for(let p=0,f=t.count;p<f;p+=3){let g=t.getX(p+0),y=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,h=a.normalized,p=new l.constructor(c.length*u),f=0,g=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?f=c[y]*a.data.stride+a.offset:f=c[y]*u;for(let d=0;d<u;d++)p[g++]=l[f++]}return new Me(p,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let p=l[u],f=t(p,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,p=l.length;h<p;h++){let f=l[h];u.push(f.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let p=0,f=h.length;p<f;p++)u.push(h[p].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dl=new ge,hi=new Rr,sr=new Ds,pl=new Z,rr=new Z,or=new Z,ar=new Z,No=new Z,cr=new Z,ml=new Z,lr=new Z,Ie=class extends Mn{constructor(t=new Ue,e=new Pr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){cr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(No.fromBufferAttribute(h,t),o?cr.addScaledVector(No,u):cr.addScaledVector(No.sub(e),u))}e.add(cr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sr.copy(n.boundingSphere),sr.applyMatrix4(r),hi.copy(t.ray).recast(t.near),!(sr.containsPoint(hi.origin)===!1&&(hi.intersectSphere(sr,pl)===null||hi.origin.distanceToSquared(pl)>(t.far-t.near)**2))&&(dl.copy(r).invert(),hi.copy(t.ray).applyMatrix4(dl),!(n.boundingBox!==null&&hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,hi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=p.length;g<y;g++){let m=p[g],d=o[m.materialIndex],_=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,A=v;x<A;x+=3){let T=a.getX(x),P=a.getX(x+1),L=a.getX(x+2);s=hr(this,d,t,n,l,u,h,T,P,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=g,d=y;m<d;m+=3){let _=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);s=hr(this,o,t,n,l,u,h,_,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=p.length;g<y;g++){let m=p[g],d=o[m.materialIndex],_=Math.max(m.start,f.start),v=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,A=v;x<A;x+=3){let T=x,P=x+1,L=x+2;s=hr(this,d,t,n,l,u,h,T,P,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let m=g,d=y;m<d;m+=3){let _=m,v=m+1,x=m+2;s=hr(this,o,t,n,l,u,h,_,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function df(i,t,e,n,s,r,o,a){let c;if(t.side===$e?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ti,a),c===null)return null;lr.copy(a),lr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(lr);return l<e.near||l>e.far?null:{distance:l,point:lr.clone(),object:i}}function hr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,rr),i.getVertexPosition(c,or),i.getVertexPosition(l,ar);let u=df(i,t,e,n,rr,or,ar,ml);if(u){let h=new Z;gi.getBarycoord(ml,rr,or,ar,h),s&&(u.uv=gi.getInterpolatedAttribute(s,a,c,l,h,new Ut)),r&&(u.uv1=gi.getInterpolatedAttribute(r,a,c,l,h,new Ut)),o&&(u.normal=gi.getInterpolatedAttribute(o,a,c,l,h,new Z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new Z,materialIndex:0};gi.getNormal(rr,or,ar,p.normal),u.face=p,u.barycoord=h}return u}var Ns=class i extends Ue{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],p=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(h,2));function g(y,m,d,_,v,x,A,T,P,L,S){let M=x/P,E=A/L,O=x/2,F=A/2,q=T/2,X=P+1,I=L+1,k=0,U=0,nt=new Z;for(let rt=0;rt<I;rt++){let at=rt*E-F;for(let St=0;St<X;St++){let yt=St*M-O;nt[y]=yt*_,nt[m]=at*v,nt[d]=q,l.push(nt.x,nt.y,nt.z),nt[y]=0,nt[m]=0,nt[d]=T>0?1:-1,u.push(nt.x,nt.y,nt.z),h.push(St/P),h.push(1-rt/L),k+=1}}for(let rt=0;rt<L;rt++)for(let at=0;at<P;at++){let St=p+at+X*rt,yt=p+at+X*(rt+1),B=p+(at+1)+X*(rt+1),et=p+(at+1)+X*rt;c.push(St,yt,et),c.push(yt,B,et),U+=6}a.addGroup(f,U,S),f+=U,p+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ss(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function We(i){let t={};for(let e=0;e<i.length;e++){let n=ss(i[e]);for(let s in n)t[s]=n[s]}return t}function pf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function uh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var mf={clone:ss,merge:We},gf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends is{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gf,this.fragmentShader=vf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ss(t.uniforms),this.uniformsGroups=pf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Dr=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=zn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Jn=new Z,gl=new Ut,vl=new Ut,De=class extends Dr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=La*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return La*2*Math.atan(Math.tan(mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z)}getViewSize(t,e){return this.getViewBounds(t,gl,vl),e.subVectors(vl,gl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Gi=-90,Wi=1,Fa=class extends Mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new De(Gi,Wi,t,e);s.layers=this.layers,this.add(s);let r=new De(Gi,Wi,t,e);r.layers=this.layers,this.add(r);let o=new De(Gi,Wi,t,e);o.layers=this.layers,this.add(o);let a=new De(Gi,Wi,t,e);a.layers=this.layers,this.add(a);let c=new De(Gi,Wi,t,e);c.layers=this.layers,this.add(c);let l=new De(Gi,Wi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,p,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ur=class extends en{constructor(t,e,n,s,r,o,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:Qi,super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Oa=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ur(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:tn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ns(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:jn});r.uniforms.tEquirect.value=e;let o=new Ie(s,r),a=e.minFilter;return e.minFilter===yi&&(e.minFilter=tn),new Fa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Fo=new Z,xf=new Z,yf=new Jt,Fn=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Fo.subVectors(n,e).cross(xf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Fo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||yf.getNormalMatrix(t),s=this.coplanarPoint(Fo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ui=new Ds,ur=new Z,Nr=class{constructor(t=new Fn,e=new Fn,n=new Fn,s=new Fn,r=new Fn,o=new Fn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],h=s[6],p=s[7],f=s[8],g=s[9],y=s[10],m=s[11],d=s[12],_=s[13],v=s[14],x=s[15];if(n[0].setComponents(c-r,p-l,m-f,x-d).normalize(),n[1].setComponents(c+r,p+l,m+f,x+d).normalize(),n[2].setComponents(c+o,p+u,m+g,x+_).normalize(),n[3].setComponents(c-o,p-u,m-g,x-_).normalize(),n[4].setComponents(c-a,p-h,m-y,x-v).normalize(),e===zn)n[5].setComponents(c+a,p+h,m+y,x+v).normalize();else if(e===Tr)n[5].setComponents(a,h,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(t){return ui.center.set(0,0,0),ui.radius=.7071067811865476,ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ur.x=s.normal.x>0?t.max.x:t.min.x,ur.y=s.normal.y>0?t.max.y:t.min.y,ur.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ur)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function fh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _f(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,h=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<h.length;f++){let g=h[p],y=h[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++p,h[p]=y)}h.length=p+1;for(let f=0,g=h.length;f<g;f++){let y=h[f];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var rs=class i extends Ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,p=e/c,f=[],g=[],y=[],m=[];for(let d=0;d<u;d++){let _=d*p-o;for(let v=0;v<l;v++){let x=v*h-r;g.push(x,-_,0),y.push(0,0,1),m.push(v/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let _=0;_<a;_++){let v=_+l*d,x=_+l*(d+1),A=_+1+l*(d+1),T=_+1+l*d;f.push(v,x,T),f.push(x,A,T)}this.setIndex(f),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(y,3)),this.setAttribute("uv",new Se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mf=`#ifdef USE_ALPHAHASH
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
#endif`,Sf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Af=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ef=`#ifdef USE_AOMAP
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
#endif`,Cf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rf=`#ifdef USE_BATCHING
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
#endif`,Pf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,If=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Df=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Uf=`#ifdef USE_IRIDESCENCE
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
#endif`,Nf=`#ifdef USE_BUMPMAP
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
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Wf=`#define PI 3.141592653589793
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
} // validated`,Xf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qf=`vec3 transformedNormal = objectNormal;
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
#endif`,Yf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$f=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kf="gl_FragColor = linearToOutputTexel( gl_FragColor );",jf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qf=`#ifdef USE_ENVMAP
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
#endif`,td=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ed=`#ifdef USE_ENVMAP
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
#endif`,nd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,id=`#ifdef USE_ENVMAP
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
#endif`,sd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,od=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ad=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cd=`#ifdef USE_GRADIENTMAP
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
}`,ld=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fd=`uniform bool receiveShadow;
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
#endif`,dd=`#ifdef USE_ENVMAP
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
#endif`,pd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,md=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xd=`PhysicalMaterial material;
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
#endif`,yd=`struct PhysicalMaterial {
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
}`,_d=`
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
#endif`,bd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Md=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Td=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ad=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ed=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pd=`#if defined( USE_POINTS_UV )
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
#endif`,Id=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ld=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ud=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fd=`#ifdef USE_MORPHTARGETS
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
#endif`,Od=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gd=`#ifdef USE_NORMALMAP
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
#endif`,Wd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$d=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ep=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ip=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rp=`float getShadowMask() {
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
}`,op=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ap=`#ifdef USE_SKINNING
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
#endif`,cp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lp=`#ifdef USE_SKINNING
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
#endif`,hp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,up=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pp=`#ifdef USE_TRANSMISSION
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
#endif`,mp=`#ifdef USE_TRANSMISSION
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
#endif`,gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_p=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bp=`uniform sampler2D t2D;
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
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ap=`#include <common>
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
}`,Ep=`#if DEPTH_PACKING == 3200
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
}`,Cp=`#define DISTANCE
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
}`,Rp=`#define DISTANCE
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
}`,Pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ip=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lp=`uniform float scale;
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
}`,Dp=`uniform vec3 diffuse;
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
}`,Up=`#include <common>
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
}`,Np=`uniform vec3 diffuse;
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
}`,Fp=`#define LAMBERT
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
}`,Op=`#define LAMBERT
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
}`,zp=`#define MATCAP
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
}`,Bp=`#define MATCAP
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
}`,kp=`#define NORMAL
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
}`,Vp=`#define NORMAL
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
}`,Hp=`#define PHONG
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
}`,Gp=`#define PHONG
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
}`,Wp=`#define STANDARD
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
}`,Xp=`#define STANDARD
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
}`,qp=`#define TOON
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
}`,Yp=`#define TOON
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
}`,Zp=`uniform float size;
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
}`,$p=`uniform vec3 diffuse;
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
}`,Jp=`#include <common>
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
}`,Kp=`uniform vec3 color;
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
}`,jp=`uniform float rotation;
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
}`,Qp=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:bf,alphahash_pars_fragment:Mf,alphamap_fragment:Sf,alphamap_pars_fragment:wf,alphatest_fragment:Tf,alphatest_pars_fragment:Af,aomap_fragment:Ef,aomap_pars_fragment:Cf,batching_pars_vertex:Rf,batching_vertex:Pf,begin_vertex:If,beginnormal_vertex:Lf,bsdfs:Df,iridescence_fragment:Uf,bumpmap_pars_fragment:Nf,clipping_planes_fragment:Ff,clipping_planes_pars_fragment:Of,clipping_planes_pars_vertex:zf,clipping_planes_vertex:Bf,color_fragment:kf,color_pars_fragment:Vf,color_pars_vertex:Hf,color_vertex:Gf,common:Wf,cube_uv_reflection_fragment:Xf,defaultnormal_vertex:qf,displacementmap_pars_vertex:Yf,displacementmap_vertex:Zf,emissivemap_fragment:$f,emissivemap_pars_fragment:Jf,colorspace_fragment:Kf,colorspace_pars_fragment:jf,envmap_fragment:Qf,envmap_common_pars_fragment:td,envmap_pars_fragment:ed,envmap_pars_vertex:nd,envmap_physical_pars_fragment:dd,envmap_vertex:id,fog_vertex:sd,fog_pars_vertex:rd,fog_fragment:od,fog_pars_fragment:ad,gradientmap_pars_fragment:cd,lightmap_pars_fragment:ld,lights_lambert_fragment:hd,lights_lambert_pars_fragment:ud,lights_pars_begin:fd,lights_toon_fragment:pd,lights_toon_pars_fragment:md,lights_phong_fragment:gd,lights_phong_pars_fragment:vd,lights_physical_fragment:xd,lights_physical_pars_fragment:yd,lights_fragment_begin:_d,lights_fragment_maps:bd,lights_fragment_end:Md,logdepthbuf_fragment:Sd,logdepthbuf_pars_fragment:wd,logdepthbuf_pars_vertex:Td,logdepthbuf_vertex:Ad,map_fragment:Ed,map_pars_fragment:Cd,map_particle_fragment:Rd,map_particle_pars_fragment:Pd,metalnessmap_fragment:Id,metalnessmap_pars_fragment:Ld,morphinstance_vertex:Dd,morphcolor_vertex:Ud,morphnormal_vertex:Nd,morphtarget_pars_vertex:Fd,morphtarget_vertex:Od,normal_fragment_begin:zd,normal_fragment_maps:Bd,normal_pars_fragment:kd,normal_pars_vertex:Vd,normal_vertex:Hd,normalmap_pars_fragment:Gd,clearcoat_normal_fragment_begin:Wd,clearcoat_normal_fragment_maps:Xd,clearcoat_pars_fragment:qd,iridescence_pars_fragment:Yd,opaque_fragment:Zd,packing:$d,premultiplied_alpha_fragment:Jd,project_vertex:Kd,dithering_fragment:jd,dithering_pars_fragment:Qd,roughnessmap_fragment:tp,roughnessmap_pars_fragment:ep,shadowmap_pars_fragment:np,shadowmap_pars_vertex:ip,shadowmap_vertex:sp,shadowmask_pars_fragment:rp,skinbase_vertex:op,skinning_pars_vertex:ap,skinning_vertex:cp,skinnormal_vertex:lp,specularmap_fragment:hp,specularmap_pars_fragment:up,tonemapping_fragment:fp,tonemapping_pars_fragment:dp,transmission_fragment:pp,transmission_pars_fragment:mp,uv_pars_fragment:gp,uv_pars_vertex:vp,uv_vertex:xp,worldpos_vertex:yp,background_vert:_p,background_frag:bp,backgroundCube_vert:Mp,backgroundCube_frag:Sp,cube_vert:wp,cube_frag:Tp,depth_vert:Ap,depth_frag:Ep,distanceRGBA_vert:Cp,distanceRGBA_frag:Rp,equirect_vert:Pp,equirect_frag:Ip,linedashed_vert:Lp,linedashed_frag:Dp,meshbasic_vert:Up,meshbasic_frag:Np,meshlambert_vert:Fp,meshlambert_frag:Op,meshmatcap_vert:zp,meshmatcap_frag:Bp,meshnormal_vert:kp,meshnormal_frag:Vp,meshphong_vert:Hp,meshphong_frag:Gp,meshphysical_vert:Wp,meshphysical_frag:Xp,meshtoon_vert:qp,meshtoon_frag:Yp,points_vert:Zp,points_frag:$p,shadow_vert:Jp,shadow_frag:Kp,sprite_vert:jp,sprite_frag:Qp},Lt={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},An={basic:{uniforms:We([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:We([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ce(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:We([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:We([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:We([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new ce(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:We([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:We([Lt.points,Lt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:We([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:We([Lt.common,Lt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:We([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:We([Lt.sprite,Lt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:We([Lt.common,Lt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:We([Lt.lights,Lt.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};An.physical={uniforms:We([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var fr={r:0,b:0,g:0},fi=new bn,tm=new ge;function em(i,t,e,n,s,r,o){let a=new ce(0),c=r===!0?0:1,l,u,h=null,p=0,f=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function y(_){let v=!1,x=g(_);x===null?d(a,c):x&&x.isColor&&(d(x,1),v=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,v){let x=g(v);x&&(x.isCubeTexture||x.mapping===jr)?(u===void 0&&(u=new Ie(new Ns(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:ss(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),fi.copy(v.backgroundRotation),fi.x*=-1,fi.y*=-1,fi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(tm.makeRotationFromEuler(fi)),u.material.toneMapped=ne.getTransfer(x.colorSpace)!==he,(h!==x||p!==x.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=x,p=x.version,f=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ie(new rs(2,2),new Ne({name:"BackgroundMaterial",uniforms:ss(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ne.getTransfer(x.colorSpace)!==he,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||p!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,p=x.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function d(_,v){_.getRGB(fr,uh(i)),n.buffers.color.setClear(fr.r,fr.g,fr.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),c=v,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,d(a,c)},render:y,addToRenderList:m}}function nm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(M,E,O,F,q){let X=!1,I=h(F,O,E);r!==I&&(r=I,l(r.object)),X=f(M,F,O,q),X&&g(M,F,O,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,x(M,E,O,F),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,E,O){let F=O.wireframe===!0,q=n[M.id];q===void 0&&(q={},n[M.id]=q);let X=q[E.id];X===void 0&&(X={},q[E.id]=X);let I=X[F];return I===void 0&&(I=p(c()),X[F]=I),I}function p(M){let E=[],O=[],F=[];for(let q=0;q<e;q++)E[q]=0,O[q]=0,F[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:O,attributeDivisors:F,object:M,attributes:{},index:null}}function f(M,E,O,F){let q=r.attributes,X=E.attributes,I=0,k=O.getAttributes();for(let U in k)if(k[U].location>=0){let rt=q[U],at=X[U];if(at===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(at=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(at=M.instanceColor)),rt===void 0||rt.attribute!==at||at&&rt.data!==at.data)return!0;I++}return r.attributesNum!==I||r.index!==F}function g(M,E,O,F){let q={},X=E.attributes,I=0,k=O.getAttributes();for(let U in k)if(k[U].location>=0){let rt=X[U];rt===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor));let at={};at.attribute=rt,rt&&rt.data&&(at.data=rt.data),q[U]=at,I++}r.attributes=q,r.attributesNum=I,r.index=F}function y(){let M=r.newAttributes;for(let E=0,O=M.length;E<O;E++)M[E]=0}function m(M){d(M,0)}function d(M,E){let O=r.newAttributes,F=r.enabledAttributes,q=r.attributeDivisors;O[M]=1,F[M]===0&&(i.enableVertexAttribArray(M),F[M]=1),q[M]!==E&&(i.vertexAttribDivisor(M,E),q[M]=E)}function _(){let M=r.newAttributes,E=r.enabledAttributes;for(let O=0,F=E.length;O<F;O++)E[O]!==M[O]&&(i.disableVertexAttribArray(O),E[O]=0)}function v(M,E,O,F,q,X,I){I===!0?i.vertexAttribIPointer(M,E,O,q,X):i.vertexAttribPointer(M,E,O,F,q,X)}function x(M,E,O,F){y();let q=F.attributes,X=O.getAttributes(),I=E.defaultAttributeValues;for(let k in X){let U=X[k];if(U.location>=0){let nt=q[k];if(nt===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(nt=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(nt=M.instanceColor)),nt!==void 0){let rt=nt.normalized,at=nt.itemSize,St=t.get(nt);if(St===void 0)continue;let yt=St.buffer,B=St.type,et=St.bytesPerElement,pt=B===i.INT||B===i.UNSIGNED_INT||nt.gpuType===pc;if(nt.isInterleavedBufferAttribute){let dt=nt.data,bt=dt.stride,Ft=nt.offset;if(dt.isInstancedInterleavedBuffer){for(let Dt=0;Dt<U.locationSize;Dt++)d(U.location+Dt,dt.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Dt=0;Dt<U.locationSize;Dt++)m(U.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,yt);for(let Dt=0;Dt<U.locationSize;Dt++)v(U.location+Dt,at/U.locationSize,B,rt,bt*et,(Ft+at/U.locationSize*Dt)*et,pt)}else{if(nt.isInstancedBufferAttribute){for(let dt=0;dt<U.locationSize;dt++)d(U.location+dt,nt.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let dt=0;dt<U.locationSize;dt++)m(U.location+dt);i.bindBuffer(i.ARRAY_BUFFER,yt);for(let dt=0;dt<U.locationSize;dt++)v(U.location+dt,at/U.locationSize,B,rt,at*et,at/U.locationSize*dt*et,pt)}}else if(I!==void 0){let rt=I[k];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(U.location,rt);break;case 3:i.vertexAttrib3fv(U.location,rt);break;case 4:i.vertexAttrib4fv(U.location,rt);break;default:i.vertexAttrib1fv(U.location,rt)}}}}_()}function A(){L();for(let M in n){let E=n[M];for(let O in E){let F=E[O];for(let q in F)u(F[q].object),delete F[q];delete E[O]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let E=n[M.id];for(let O in E){let F=E[O];for(let q in F)u(F[q].object),delete F[q];delete E[O]}delete n[M.id]}function P(M){for(let E in n){let O=n[E];if(O[M.id]===void 0)continue;let F=O[M.id];for(let q in F)u(F[q].object),delete F[q];delete O[M.id]}}function L(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:P,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function im(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];e.update(f,n,1)}function c(l,u,h,p){if(h===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,p,0,h);let g=0;for(let y=0;y<h;y++)g+=u[y]*p[y];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function sm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==vn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let L=P===Vs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==kn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==On&&!L)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:A,maxSamples:T}}function rm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Fn,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let f=h.length!==0||p||n!==0||s;return s=p,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){e=u(h,p,0)},this.setState=function(h,p,f){let g=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,d=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let _=r?0:n,v=_*4,x=d.clippingState||null;c.value=x,x=u(g,p,v,f);for(let A=0;A!==v;++A)x[A]=e[A];d.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,p,f,g){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let d=f+y*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let v=0,x=f;v!==y;++v,x+=4)o.copy(h[v]).applyMatrix4(_,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function om(i){let t=new WeakMap;function e(o,a){return a===ea?o.mapping=Qi:a===na&&(o.mapping=ts),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ea||a===na)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Oa(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var za=class extends Dr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qi=4,xl=[.125,.215,.35,.446,.526,.582],vi=20,Oo=new za,yl=new ce,zo=null,Bo=0,ko=0,Vo=!1,pi=(1+Math.sqrt(5))/2,Xi=1/pi,_l=[new Z(-pi,Xi,0),new Z(pi,Xi,0),new Z(-Xi,0,pi),new Z(Xi,0,pi),new Z(0,pi,-Xi),new Z(0,pi,Xi),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],Fr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){zo=this._renderer.getRenderTarget(),Bo=this._renderer.getActiveCubeFace(),ko=this._renderer.getActiveMipmapLevel(),Vo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ml(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(zo,Bo,ko),this._renderer.xr.enabled=Vo,t.scissorTest=!1,dr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qi||t.mapping===ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),zo=this._renderer.getRenderTarget(),Bo=this._renderer.getActiveCubeFace(),ko=this._renderer.getActiveMipmapLevel(),Vo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:Vs,format:vn,colorSpace:ls,depthBuffer:!1},s=bl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bl(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=am(r)),this._blurMaterial=cm(r,t,e)}return s}_compileMaterial(t){let e=new Ie(this._lodPlanes[0],t);this._renderer.compile(e,Oo)}_sceneToCubeUV(t,e,n,s){let a=new De(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,p=u.toneMapping;u.getClearColor(yl),u.toneMapping=Qn,u.autoClear=!1;let f=new Pr({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),g=new Ie(new Ns,f),y=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,y=!0):(f.color.copy(yl),y=!0);for(let d=0;d<6;d++){let _=d%3;_===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):_===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let v=this._cubeSize;dr(s,_*v,d>2?v:0,v,v),u.setRenderTarget(s),y&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=h,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Qi||t.mapping===ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ml());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;dr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Oo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=_l[(s-r-1)%_l.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ie(this._lodPlanes[s],l),p=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*vi-1),y=r/g,m=isFinite(r)?1+Math.floor(u*y):vi;m>vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vi}`);let d=[],_=0;for(let P=0;P<vi;++P){let L=P/y,S=Math.exp(-L*L/2);d.push(S),P===0?_+=S:P<m&&(_+=2*S)}for(let P=0;P<d.length;P++)d[P]=d[P]/_;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:v}=this;p.dTheta.value=g,p.mipInt.value=v-n;let x=this._sizeLods[s],A=3*x*(s>v-qi?s-v+qi:0),T=4*(this._cubeSize-x);dr(e,A,T,3*x,2*x),c.setRenderTarget(e),c.render(h,Oo)}};function am(i){let t=[],e=[],n=[],s=i,r=i-qi+1+xl.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-qi?c=xl[o-i+qi-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,p=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,y=3,m=2,d=1,_=new Float32Array(y*g*f),v=new Float32Array(m*g*f),x=new Float32Array(d*g*f);for(let T=0;T<f;T++){let P=T%3*2/3-1,L=T>2?0:-1,S=[P,L,0,P+2/3,L,0,P+2/3,L+1,0,P,L,0,P+2/3,L+1,0,P,L+1,0];_.set(S,y*g*T),v.set(p,m*g*T);let M=[T,T,T,T,T,T];x.set(M,d*g*T)}let A=new Ue;A.setAttribute("position",new Me(_,y)),A.setAttribute("uv",new Me(v,m)),A.setAttribute("faceIndex",new Me(x,d)),t.push(A),s>qi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function bl(i,t,e){let n=new _n(i,t,e);return n.texture.mapping=jr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function dr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function cm(i,t,e){let n=new Float32Array(vi),s=new Z(0,1,0);return new Ne({name:"SphericalGaussianBlur",defines:{n:vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_c(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Ml(){return new Ne({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_c(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Sl(){return new Ne({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function _c(){return`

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
	`}function lm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ea||c===na,u=c===Qi||c===ts;if(l||u){let h=t.get(a),p=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Fr(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new Fr(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function hm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&As("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function um(i,t,e,n){let s={},r=new WeakMap;function o(h){let p=h.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);for(let g in p.morphAttributes){let y=p.morphAttributes[g];for(let m=0,d=y.length;m<d;m++)t.remove(y[m])}p.removeEventListener("dispose",o),delete s[p.id];let f=r.get(p);f&&(t.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(h,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function c(h){let p=h.attributes;for(let g in p)t.update(p[g],i.ARRAY_BUFFER);let f=h.morphAttributes;for(let g in f){let y=f[g];for(let m=0,d=y.length;m<d;m++)t.update(y[m],i.ARRAY_BUFFER)}}function l(h){let p=[],f=h.index,g=h.attributes.position,y=0;if(f!==null){let _=f.array;y=f.version;for(let v=0,x=_.length;v<x;v+=3){let A=_[v+0],T=_[v+1],P=_[v+2];p.push(A,T,T,P,P,A)}}else if(g!==void 0){let _=g.array;y=g.version;for(let v=0,x=_.length/3-1;v<x;v+=3){let A=v+0,T=v+1,P=v+2;p.push(A,T,T,P,P,A)}}else return;let m=new(lh(p)?Lr:Ir)(p,1);m.version=y;let d=r.get(h);d&&t.remove(d),r.set(h,m)}function u(h){let p=r.get(h);if(p){let f=h.index;f!==null&&p.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function fm(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,f){i.drawElements(n,f,r,p*o),e.update(f,n,1)}function l(p,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,p*o,g),e.update(f,n,g))}function u(p,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,g);let m=0;for(let d=0;d<g;d++)m+=f[d];e.update(m,n,1)}function h(p,f,g,y){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)l(p[d]/o,f[d],y[d]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,p,0,y,0,g);let d=0;for(let _=0;_<g;_++)d+=f[_]*y[_];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function dm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function pm(i,t,e){let n=new WeakMap,s=new Te;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,p=n.get(a);if(p===void 0||p.count!==h){let S=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),y===!0&&(v=3);let x=a.attributes.position.count*v,A=1;x>t.maxTextureSize&&(A=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let T=new Float32Array(x*A*4*h),P=new Cr(T,x,A,h);P.type=On,P.needsUpdate=!0;let L=v*4;for(let M=0;M<h;M++){let E=m[M],O=d[M],F=_[M],q=x*A*4*M;for(let X=0;X<E.count;X++){let I=X*L;f===!0&&(s.fromBufferAttribute(E,X),T[q+I+0]=s.x,T[q+I+1]=s.y,T[q+I+2]=s.z,T[q+I+3]=0),g===!0&&(s.fromBufferAttribute(O,X),T[q+I+4]=s.x,T[q+I+5]=s.y,T[q+I+6]=s.z,T[q+I+7]=0),y===!0&&(s.fromBufferAttribute(F,X),T[q+I+8]=s.x,T[q+I+9]=s.y,T[q+I+10]=s.z,T[q+I+11]=F.itemSize===4?s.w:1)}}p={count:h,texture:P,size:new Ut(x,A)},n.set(a,p),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function mm(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Or=class extends en{constructor(t,e,n,s,r,o,a,c,l,u=$i){if(u!==$i&&u!==ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===$i&&(n=_i),n===void 0&&u===ns&&(n=es),super(null,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:yn,this.minFilter=c!==void 0?c:yn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},dh=new en,wl=new Or(1,1),ph=new Cr,mh=new Na,gh=new Ur,Tl=[],Al=[],El=new Float32Array(16),Cl=new Float32Array(9),Rl=new Float32Array(4);function us(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Tl[s];if(r===void 0&&(r=new Float32Array(s),Tl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ee(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function to(i,t){let e=Al[t];e===void 0&&(e=new Int32Array(t),Al[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function gm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function _m(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Ee(e,n))return;Rl.set(n),i.uniformMatrix2fv(this.addr,!1,Rl),Ce(e,n)}}function bm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Ee(e,n))return;Cl.set(n),i.uniformMatrix3fv(this.addr,!1,Cl),Ce(e,n)}}function Mm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Ee(e,n))return;El.set(n),i.uniformMatrix4fv(this.addr,!1,El),Ce(e,n)}}function Sm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function Tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function Am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function Em(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function Rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function Pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function Im(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(wl.compareFunction=ch,r=wl):r=dh,e.setTexture2D(t||r,s)}function Lm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||mh,s)}function Dm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||gh,s)}function Um(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ph,s)}function Nm(i){switch(i){case 5126:return gm;case 35664:return vm;case 35665:return xm;case 35666:return ym;case 35674:return _m;case 35675:return bm;case 35676:return Mm;case 5124:case 35670:return Sm;case 35667:case 35671:return wm;case 35668:case 35672:return Tm;case 35669:case 35673:return Am;case 5125:return Em;case 36294:return Cm;case 36295:return Rm;case 36296:return Pm;case 35678:case 36198:case 36298:case 36306:case 35682:return Im;case 35679:case 36299:case 36307:return Lm;case 35680:case 36300:case 36308:case 36293:return Dm;case 36289:case 36303:case 36311:case 36292:return Um}}function Fm(i,t){i.uniform1fv(this.addr,t)}function Om(i,t){let e=us(t,this.size,2);i.uniform2fv(this.addr,e)}function zm(i,t){let e=us(t,this.size,3);i.uniform3fv(this.addr,e)}function Bm(i,t){let e=us(t,this.size,4);i.uniform4fv(this.addr,e)}function km(i,t){let e=us(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Vm(i,t){let e=us(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Hm(i,t){let e=us(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Gm(i,t){i.uniform1iv(this.addr,t)}function Wm(i,t){i.uniform2iv(this.addr,t)}function Xm(i,t){i.uniform3iv(this.addr,t)}function qm(i,t){i.uniform4iv(this.addr,t)}function Ym(i,t){i.uniform1uiv(this.addr,t)}function Zm(i,t){i.uniform2uiv(this.addr,t)}function $m(i,t){i.uniform3uiv(this.addr,t)}function Jm(i,t){i.uniform4uiv(this.addr,t)}function Km(i,t,e){let n=this.cache,s=t.length,r=to(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||dh,r[o])}function jm(i,t,e){let n=this.cache,s=t.length,r=to(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||mh,r[o])}function Qm(i,t,e){let n=this.cache,s=t.length,r=to(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||gh,r[o])}function tg(i,t,e){let n=this.cache,s=t.length,r=to(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ph,r[o])}function eg(i){switch(i){case 5126:return Fm;case 35664:return Om;case 35665:return zm;case 35666:return Bm;case 35674:return km;case 35675:return Vm;case 35676:return Hm;case 5124:case 35670:return Gm;case 35667:case 35671:return Wm;case 35668:case 35672:return Xm;case 35669:case 35673:return qm;case 5125:return Ym;case 36294:return Zm;case 36295:return $m;case 36296:return Jm;case 35678:case 36198:case 36298:case 36306:case 35682:return Km;case 35679:case 36299:case 36307:return jm;case 35680:case 36300:case 36308:case 36293:return Qm;case 36289:case 36303:case 36311:case 36292:return tg}}var Ba=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Nm(e.type)}},ka=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=eg(e.type)}},Va=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ho=/(\w+)(\])?(\[|\.)?/g;function Pl(i,t){i.seq.push(t),i.map[t.id]=t}function ng(i,t,e){let n=i.name,s=n.length;for(Ho.lastIndex=0;;){let r=Ho.exec(n),o=Ho.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Pl(e,l===void 0?new Ba(a,i,t):new ka(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Va(a),Pl(e,h)),e=h}}}var Ki=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);ng(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Il(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ig=37297,sg=0;function rg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ll=new Jt;function og(i){ne._getMatrix(Ll,ne.workingColorSpace,i);let t=`mat3( ${Ll.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case Qr:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Dl(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+rg(i.getShaderSource(t),o)}else return s}function ag(i,t){let e=og(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function cg(i,t){let e;switch(t){case Iu:e="Linear";break;case Lu:e="Reinhard";break;case Du:e="Cineon";break;case Uu:e="ACESFilmic";break;case Fu:e="AgX";break;case Ou:e="Neutral";break;case Nu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pr=new Z;function lg(){ne.getLuminanceCoefficients(pr);let i=pr.x.toFixed(4),t=pr.y.toFixed(4),e=pr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Es).join(`
`)}function ug(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function fg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Es(i){return i!==""}function Ul(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ha(i){return i.replace(dg,mg)}var pg=new Map;function mg(i,t){let e=Qt[t];if(e===void 0){let n=pg.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ha(e)}var gg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fl(i){return i.replace(gg,vg)}function vg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ol(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function xg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Zl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===hu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Nn&&(t="SHADOWMAP_TYPE_VSM"),t}function yg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qi:case ts:t="ENVMAP_TYPE_CUBE";break;case jr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _g(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ts:t="ENVMAP_MODE_REFRACTION";break}return t}function bg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $l:t="ENVMAP_BLENDING_MULTIPLY";break;case Ru:t="ENVMAP_BLENDING_MIX";break;case Pu:t="ENVMAP_BLENDING_ADD";break}return t}function Mg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Sg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=xg(e),l=yg(e),u=_g(e),h=bg(e),p=Mg(e),f=hg(e),g=ug(r),y=s.createProgram(),m,d,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Es).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Es).join(`
`),d.length>0&&(d+=`
`)):(m=[Ol(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Es).join(`
`),d=[Ol(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Qn?cg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,ag("linearToOutputTexel",e.outputColorSpace),lg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Es).join(`
`)),o=Ha(o),o=Ul(o,e),o=Nl(o,e),a=Ha(a),a=Ul(a,e),a=Nl(a,e),o=Fl(o),a=Fl(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=_+m+o,x=_+d+a,A=Il(s,s.VERTEX_SHADER,v),T=Il(s,s.FRAGMENT_SHADER,x);s.attachShader(y,A),s.attachShader(y,T),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function P(E){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(y).trim(),F=s.getShaderInfoLog(A).trim(),q=s.getShaderInfoLog(T).trim(),X=!0,I=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,A,T);else{let k=Dl(s,A,"vertex"),U=Dl(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+O+`
`+k+`
`+U)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(F===""||q==="")&&(I=!1);I&&(E.diagnostics={runnable:X,programLog:O,vertexShader:{log:F,prefix:m},fragmentShader:{log:q,prefix:d}})}s.deleteShader(A),s.deleteShader(T),L=new Ki(s,y),S=fg(s,y)}let L;this.getUniforms=function(){return L===void 0&&P(this),L};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(y,ig)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sg++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=A,this.fragmentShader=T,this}var wg=0,Ga=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wa(t),e.set(t,n)),n}},Wa=class{constructor(t){this.id=wg++,this.code=t,this.usedTimes=0}};function Tg(i,t,e,n,s,r,o){let a=new Us,c=new Ga,l=new Set,u=[],h=s.logarithmicDepthBuffer,p=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,M,E,O,F){let q=O.fog,X=F.geometry,I=S.isMeshStandardMaterial?O.environment:null,k=(S.isMeshStandardMaterial?e:t).get(S.envMap||I),U=k&&k.mapping===jr?k.image.height:null,nt=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let rt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,at=rt!==void 0?rt.length:0,St=0;X.morphAttributes.position!==void 0&&(St=1),X.morphAttributes.normal!==void 0&&(St=2),X.morphAttributes.color!==void 0&&(St=3);let yt,B,et,pt;if(nt){let zt=An[nt];yt=zt.vertexShader,B=zt.fragmentShader}else yt=S.vertexShader,B=S.fragmentShader,c.update(S),et=c.getVertexShaderID(S),pt=c.getFragmentShaderID(S);let dt=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),Ft=F.isInstancedMesh===!0,Dt=F.isBatchedMesh===!0,Ot=!!S.map,D=!!S.matcap,G=!!k,C=!!S.aoMap,z=!!S.lightMap,W=!!S.bumpMap,J=!!S.normalMap,it=!!S.displacementMap,ut=!!S.emissiveMap,Q=!!S.metalnessMap,w=!!S.roughnessMap,b=S.anisotropy>0,N=S.clearcoat>0,V=S.dispersion>0,tt=S.iridescence>0,st=S.sheen>0,Et=S.transmission>0,_t=b&&!!S.anisotropyMap,wt=N&&!!S.clearcoatMap,$=N&&!!S.clearcoatNormalMap,Y=N&&!!S.clearcoatRoughnessMap,mt=tt&&!!S.iridescenceMap,Mt=tt&&!!S.iridescenceThicknessMap,ft=st&&!!S.sheenColorMap,Tt=st&&!!S.sheenRoughnessMap,Ht=!!S.specularMap,xt=!!S.specularColorMap,Yt=!!S.specularIntensityMap,H=Et&&!!S.transmissionMap,vt=Et&&!!S.thicknessMap,ot=!!S.gradientMap,gt=!!S.alphaMap,Pt=S.alphaTest>0,ht=!!S.alphaHash,Rt=!!S.extensions,Wt=Qn;S.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Wt=i.toneMapping);let Xt={shaderID:nt,shaderType:S.type,shaderName:S.name,vertexShader:yt,fragmentShader:B,defines:S.defines,customVertexShaderID:et,customFragmentShaderID:pt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Dt,batchingColor:Dt&&F._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&F.instanceColor!==null,instancingMorph:Ft&&F.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:ls,alphaToCoverage:!!S.alphaToCoverage,map:Ot,matcap:D,envMap:G,envMapMode:G&&k.mapping,envMapCubeUVHeight:U,aoMap:C,lightMap:z,bumpMap:W,normalMap:J,displacementMap:p&&it,emissiveMap:ut,normalMapObjectSpace:J&&S.normalMapType===Hu,normalMapTangentSpace:J&&S.normalMapType===Vu,metalnessMap:Q,roughnessMap:w,anisotropy:b,anisotropyMap:_t,clearcoat:N,clearcoatMap:wt,clearcoatNormalMap:$,clearcoatRoughnessMap:Y,dispersion:V,iridescence:tt,iridescenceMap:mt,iridescenceThicknessMap:Mt,sheen:st,sheenColorMap:ft,sheenRoughnessMap:Tt,specularMap:Ht,specularColorMap:xt,specularIntensityMap:Yt,transmission:Et,transmissionMap:H,thicknessMap:vt,gradientMap:ot,opaque:S.transparent===!1&&S.blending===Zi&&S.alphaToCoverage===!1,alphaMap:gt,alphaTest:Pt,alphaHash:ht,combine:S.combine,mapUv:Ot&&y(S.map.channel),aoMapUv:C&&y(S.aoMap.channel),lightMapUv:z&&y(S.lightMap.channel),bumpMapUv:W&&y(S.bumpMap.channel),normalMapUv:J&&y(S.normalMap.channel),displacementMapUv:it&&y(S.displacementMap.channel),emissiveMapUv:ut&&y(S.emissiveMap.channel),metalnessMapUv:Q&&y(S.metalnessMap.channel),roughnessMapUv:w&&y(S.roughnessMap.channel),anisotropyMapUv:_t&&y(S.anisotropyMap.channel),clearcoatMapUv:wt&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:$&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&y(S.sheenRoughnessMap.channel),specularMapUv:Ht&&y(S.specularMap.channel),specularColorMapUv:xt&&y(S.specularColorMap.channel),specularIntensityMapUv:Yt&&y(S.specularIntensityMap.channel),transmissionMapUv:H&&y(S.transmissionMap.channel),thicknessMapUv:vt&&y(S.thicknessMap.channel),alphaMapUv:gt&&y(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(J||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!X.attributes.uv&&(Ot||gt),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:bt,skinning:F.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:St,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Wt,decodeVideoTexture:Ot&&S.map.isVideoTexture===!0&&ne.getTransfer(S.map.colorSpace)===he,decodeVideoTextureEmissive:ut&&S.emissiveMap.isVideoTexture===!0&&ne.getTransfer(S.emissiveMap.colorSpace)===he,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===an,flipSided:S.side===$e,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Rt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&S.extensions.multiDraw===!0||Dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function d(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let E in S.defines)M.push(E),M.push(S.defines[E]);return S.isRawShaderMaterial===!1&&(_(M,S),v(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function _(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function v(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){let M=g[S.type],E;if(M){let O=An[M];E=mf.clone(O.uniforms)}else E=S.uniforms;return E}function A(S,M){let E;for(let O=0,F=u.length;O<F;O++){let q=u[O];if(q.cacheKey===M){E=q,++E.usedTimes;break}}return E===void 0&&(E=new Sg(i,M,S,r),u.push(E)),E}function T(S){if(--S.usedTimes===0){let M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function P(S){c.remove(S)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:A,releaseProgram:T,releaseShaderCache:P,programs:u,dispose:L}}function Ag(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Eg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function zl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bl(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,p,f,g,y,m){let d=i[t];return d===void 0?(d={id:h.id,object:h,geometry:p,material:f,groupOrder:g,renderOrder:h.renderOrder,z:y,group:m},i[t]=d):(d.id=h.id,d.object=h,d.geometry=p,d.material=f,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=y,d.group=m),t++,d}function a(h,p,f,g,y,m){let d=o(h,p,f,g,y,m);f.transmission>0?n.push(d):f.transparent===!0?s.push(d):e.push(d)}function c(h,p,f,g,y,m){let d=o(h,p,f,g,y,m);f.transmission>0?n.unshift(d):f.transparent===!0?s.unshift(d):e.unshift(d)}function l(h,p){e.length>1&&e.sort(h||Eg),n.length>1&&n.sort(p||zl),s.length>1&&s.sort(p||zl)}function u(){for(let h=t,p=i.length;h<p;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Cg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Bl,i.set(n,[o])):s>=r.length?(o=new Bl,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Rg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Z,color:new ce};break;case"SpotLight":e={position:new Z,direction:new Z,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function Pg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ig=0;function Lg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Dg(i){let t=new Rg,e=Pg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new Z);let s=new Z,r=new ge,o=new ge;function a(l){let u=0,h=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,y=0,m=0,d=0,_=0,v=0,x=0,A=0,T=0,P=0;l.sort(Lg);for(let S=0,M=l.length;S<M;S++){let E=l[S],O=E.color,F=E.intensity,q=E.distance,X=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=O.r*F,h+=O.g*F,p+=O.b*F;else if(E.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(E.sh.coefficients[I],F);P++}else if(E.isDirectionalLight){let I=t.get(E);if(I.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let k=E.shadow,U=e.get(E);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,n.directionalShadow[f]=U,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=E.shadow.matrix,_++}n.directional[f]=I,f++}else if(E.isSpotLight){let I=t.get(E);I.position.setFromMatrixPosition(E.matrixWorld),I.color.copy(O).multiplyScalar(F),I.distance=q,I.coneCos=Math.cos(E.angle),I.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),I.decay=E.decay,n.spot[y]=I;let k=E.shadow;if(E.map&&(n.spotLightMap[A]=E.map,A++,k.updateMatrices(E),E.castShadow&&T++),n.spotLightMatrix[y]=k.matrix,E.castShadow){let U=e.get(E);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,n.spotShadow[y]=U,n.spotShadowMap[y]=X,x++}y++}else if(E.isRectAreaLight){let I=t.get(E);I.color.copy(O).multiplyScalar(F),I.halfWidth.set(E.width*.5,0,0),I.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=I,m++}else if(E.isPointLight){let I=t.get(E);if(I.color.copy(E.color).multiplyScalar(E.intensity),I.distance=E.distance,I.decay=E.decay,E.castShadow){let k=E.shadow,U=e.get(E);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,U.shadowCameraNear=k.camera.near,U.shadowCameraFar=k.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=E.shadow.matrix,v++}n.point[g]=I,g++}else if(E.isHemisphereLight){let I=t.get(E);I.skyColor.copy(E.color).multiplyScalar(F),I.groundColor.copy(E.groundColor).multiplyScalar(F),n.hemi[d]=I,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=p;let L=n.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==y||L.rectAreaLength!==m||L.hemiLength!==d||L.numDirectionalShadows!==_||L.numPointShadows!==v||L.numSpotShadows!==x||L.numSpotMaps!==A||L.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=P,L.directionalLength=f,L.pointLength=g,L.spotLength=y,L.rectAreaLength=m,L.hemiLength=d,L.numDirectionalShadows=_,L.numPointShadows=v,L.numSpotShadows=x,L.numSpotMaps=A,L.numLightProbes=P,n.version=Ig++)}function c(l,u){let h=0,p=0,f=0,g=0,y=0,m=u.matrixWorldInverse;for(let d=0,_=l.length;d<_;d++){let v=l[d];if(v.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(v.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let x=n.point[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),p++}else if(v.isHemisphereLight){let x=n.hemi[y];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),y++}}}return{setup:a,setupView:c,state:n}}function kl(i){let t=new Dg(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ug(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new kl(i),t.set(s,[a])):r>=o.length?(a=new kl(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Xa=class extends is{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Bu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qa=class extends is{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ng=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fg=`uniform sampler2D shadow_pass;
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
}`;function Og(i,t,e){let n=new Nr,s=new Ut,r=new Ut,o=new Te,a=new Xa({depthPacking:ku}),c=new qa,l={},u=e.maxTextureSize,h={[ti]:$e,[$e]:ti,[an]:an},p=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:Ng,fragmentShader:Fg}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ue;g.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ie(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zl;let d=this.type;this.render=function(T,P,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),O=i.state;O.setBlending(jn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=d!==Nn&&this.type===Nn,q=d===Nn&&this.type!==Nn;for(let X=0,I=T.length;X<I;X++){let k=T[X],U=k.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let nt=U.getFrameExtents();if(s.multiply(nt),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/nt.x),s.x=r.x*nt.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/nt.y),s.y=r.y*nt.y,U.mapSize.y=r.y)),U.map===null||F===!0||q===!0){let at=this.type!==Nn?{minFilter:yn,magFilter:yn}:{};U.map!==null&&U.map.dispose(),U.map=new _n(s.x,s.y,at),U.map.texture.name=k.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let rt=U.getViewportCount();for(let at=0;at<rt;at++){let St=U.getViewport(at);o.set(r.x*St.x,r.y*St.y,r.x*St.z,r.y*St.w),O.viewport(o),U.updateMatrices(k,at),n=U.getFrustum(),x(P,L,U.camera,k,this.type)}U.isPointLightShadow!==!0&&this.type===Nn&&_(U,L),U.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,E)};function _(T,P){let L=t.update(y);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new _n(s.x,s.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(P,null,L,p,y,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(P,null,L,f,y,null)}function v(T,P,L,S){let M=null,E=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)M=E;else if(M=L.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let O=M.uuid,F=P.uuid,q=l[O];q===void 0&&(q={},l[O]=q);let X=q[F];X===void 0&&(X=M.clone(),q[F]=X,P.addEventListener("dispose",A)),M=X}if(M.visible=P.visible,M.wireframe=P.wireframe,S===Nn?M.side=P.shadowSide!==null?P.shadowSide:P.side:M.side=P.shadowSide!==null?P.shadowSide:h[P.side],M.alphaMap=P.alphaMap,M.alphaTest=P.alphaTest,M.map=P.map,M.clipShadows=P.clipShadows,M.clippingPlanes=P.clippingPlanes,M.clipIntersection=P.clipIntersection,M.displacementMap=P.displacementMap,M.displacementScale=P.displacementScale,M.displacementBias=P.displacementBias,M.wireframeLinewidth=P.wireframeLinewidth,M.linewidth=P.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let O=i.properties.get(M);O.light=L}return M}function x(T,P,L,S,M){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Nn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);let F=t.update(T),q=T.material;if(Array.isArray(q)){let X=F.groups;for(let I=0,k=X.length;I<k;I++){let U=X[I],nt=q[U.materialIndex];if(nt&&nt.visible){let rt=v(T,nt,S,M);T.onBeforeShadow(i,T,P,L,F,rt,U),i.renderBufferDirect(L,null,F,rt,T,U),T.onAfterShadow(i,T,P,L,F,rt,U)}}}else if(q.visible){let X=v(T,q,S,M);T.onBeforeShadow(i,T,P,L,F,X,null),i.renderBufferDirect(L,null,F,X,T,null),T.onAfterShadow(i,T,P,L,F,X,null)}}let O=T.children;for(let F=0,q=O.length;F<q;F++)x(O[F],P,L,S,M)}function A(T){T.target.removeEventListener("dispose",A);for(let L in l){let S=l[L],M=T.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var zg={[Zo]:$o,[Jo]:Qo,[Ko]:ta,[ji]:jo,[$o]:Zo,[Qo]:Jo,[ta]:Ko,[jo]:ji};function Bg(i,t){function e(){let H=!1,vt=new Te,ot=null,gt=new Te(0,0,0,0);return{setMask:function(Pt){ot!==Pt&&!H&&(i.colorMask(Pt,Pt,Pt,Pt),ot=Pt)},setLocked:function(Pt){H=Pt},setClear:function(Pt,ht,Rt,Wt,Xt){Xt===!0&&(Pt*=Wt,ht*=Wt,Rt*=Wt),vt.set(Pt,ht,Rt,Wt),gt.equals(vt)===!1&&(i.clearColor(Pt,ht,Rt,Wt),gt.copy(vt))},reset:function(){H=!1,ot=null,gt.set(-1,0,0,0)}}}function n(){let H=!1,vt=!1,ot=null,gt=null,Pt=null;return{setReversed:function(ht){if(vt!==ht){let Rt=t.get("EXT_clip_control");vt?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT);let Wt=Pt;Pt=null,this.setClear(Wt)}vt=ht},getReversed:function(){return vt},setTest:function(ht){ht?dt(i.DEPTH_TEST):bt(i.DEPTH_TEST)},setMask:function(ht){ot!==ht&&!H&&(i.depthMask(ht),ot=ht)},setFunc:function(ht){if(vt&&(ht=zg[ht]),gt!==ht){switch(ht){case Zo:i.depthFunc(i.NEVER);break;case $o:i.depthFunc(i.ALWAYS);break;case Jo:i.depthFunc(i.LESS);break;case ji:i.depthFunc(i.LEQUAL);break;case Ko:i.depthFunc(i.EQUAL);break;case jo:i.depthFunc(i.GEQUAL);break;case Qo:i.depthFunc(i.GREATER);break;case ta:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=ht}},setLocked:function(ht){H=ht},setClear:function(ht){Pt!==ht&&(vt&&(ht=1-ht),i.clearDepth(ht),Pt=ht)},reset:function(){H=!1,ot=null,gt=null,Pt=null,vt=!1}}}function s(){let H=!1,vt=null,ot=null,gt=null,Pt=null,ht=null,Rt=null,Wt=null,Xt=null;return{setTest:function(zt){H||(zt?dt(i.STENCIL_TEST):bt(i.STENCIL_TEST))},setMask:function(zt){vt!==zt&&!H&&(i.stencilMask(zt),vt=zt)},setFunc:function(zt,te,jt){(ot!==zt||gt!==te||Pt!==jt)&&(i.stencilFunc(zt,te,jt),ot=zt,gt=te,Pt=jt)},setOp:function(zt,te,jt){(ht!==zt||Rt!==te||Wt!==jt)&&(i.stencilOp(zt,te,jt),ht=zt,Rt=te,Wt=jt)},setLocked:function(zt){H=zt},setClear:function(zt){Xt!==zt&&(i.clearStencil(zt),Xt=zt)},reset:function(){H=!1,vt=null,ot=null,gt=null,Pt=null,ht=null,Rt=null,Wt=null,Xt=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},p=new WeakMap,f=[],g=null,y=!1,m=null,d=null,_=null,v=null,x=null,A=null,T=null,P=new ce(0,0,0),L=0,S=!1,M=null,E=null,O=null,F=null,q=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,k=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(U)[1]),I=k>=1):U.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),I=k>=2);let nt=null,rt={},at=i.getParameter(i.SCISSOR_BOX),St=i.getParameter(i.VIEWPORT),yt=new Te().fromArray(at),B=new Te().fromArray(St);function et(H,vt,ot,gt){let Pt=new Uint8Array(4),ht=i.createTexture();i.bindTexture(H,ht),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rt=0;Rt<ot;Rt++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,Pt):i.texImage2D(vt+Rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pt);return ht}let pt={};pt[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),pt[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pt[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(i.DEPTH_TEST),o.setFunc(ji),W(!1),J(Hc),dt(i.CULL_FACE),C(jn);function dt(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function bt(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function Ft(H,vt){return h[H]!==vt?(i.bindFramebuffer(H,vt),h[H]=vt,H===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=vt),H===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function Dt(H,vt){let ot=f,gt=!1;if(H){ot=p.get(vt),ot===void 0&&(ot=[],p.set(vt,ot));let Pt=H.textures;if(ot.length!==Pt.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Rt=Pt.length;ht<Rt;ht++)ot[ht]=i.COLOR_ATTACHMENT0+ht;ot.length=Pt.length,gt=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,gt=!0);gt&&i.drawBuffers(ot)}function Ot(H){return g!==H?(i.useProgram(H),g=H,!0):!1}let D={[mi]:i.FUNC_ADD,[fu]:i.FUNC_SUBTRACT,[du]:i.FUNC_REVERSE_SUBTRACT};D[pu]=i.MIN,D[mu]=i.MAX;let G={[gu]:i.ZERO,[vu]:i.ONE,[xu]:i.SRC_COLOR,[qo]:i.SRC_ALPHA,[wu]:i.SRC_ALPHA_SATURATE,[Mu]:i.DST_COLOR,[_u]:i.DST_ALPHA,[yu]:i.ONE_MINUS_SRC_COLOR,[Yo]:i.ONE_MINUS_SRC_ALPHA,[Su]:i.ONE_MINUS_DST_COLOR,[bu]:i.ONE_MINUS_DST_ALPHA,[Tu]:i.CONSTANT_COLOR,[Au]:i.ONE_MINUS_CONSTANT_COLOR,[Eu]:i.CONSTANT_ALPHA,[Cu]:i.ONE_MINUS_CONSTANT_ALPHA};function C(H,vt,ot,gt,Pt,ht,Rt,Wt,Xt,zt){if(H===jn){y===!0&&(bt(i.BLEND),y=!1);return}if(y===!1&&(dt(i.BLEND),y=!0),H!==uu){if(H!==m||zt!==S){if((d!==mi||x!==mi)&&(i.blendEquation(i.FUNC_ADD),d=mi,x=mi),zt)switch(H){case Zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gc:i.blendFunc(i.ONE,i.ONE);break;case Wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}_=null,v=null,A=null,T=null,P.set(0,0,0),L=0,m=H,S=zt}return}Pt=Pt||vt,ht=ht||ot,Rt=Rt||gt,(vt!==d||Pt!==x)&&(i.blendEquationSeparate(D[vt],D[Pt]),d=vt,x=Pt),(ot!==_||gt!==v||ht!==A||Rt!==T)&&(i.blendFuncSeparate(G[ot],G[gt],G[ht],G[Rt]),_=ot,v=gt,A=ht,T=Rt),(Wt.equals(P)===!1||Xt!==L)&&(i.blendColor(Wt.r,Wt.g,Wt.b,Xt),P.copy(Wt),L=Xt),m=H,S=!1}function z(H,vt){H.side===an?bt(i.CULL_FACE):dt(i.CULL_FACE);let ot=H.side===$e;vt&&(ot=!ot),W(ot),H.blending===Zi&&H.transparent===!1?C(jn):C(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let gt=H.stencilWrite;a.setTest(gt),gt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ut(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function W(H){M!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),M=H)}function J(H){H!==cu?(dt(i.CULL_FACE),H!==E&&(H===Hc?i.cullFace(i.BACK):H===lu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):bt(i.CULL_FACE),E=H}function it(H){H!==O&&(I&&i.lineWidth(H),O=H)}function ut(H,vt,ot){H?(dt(i.POLYGON_OFFSET_FILL),(F!==vt||q!==ot)&&(i.polygonOffset(vt,ot),F=vt,q=ot)):bt(i.POLYGON_OFFSET_FILL)}function Q(H){H?dt(i.SCISSOR_TEST):bt(i.SCISSOR_TEST)}function w(H){H===void 0&&(H=i.TEXTURE0+X-1),nt!==H&&(i.activeTexture(H),nt=H)}function b(H,vt,ot){ot===void 0&&(nt===null?ot=i.TEXTURE0+X-1:ot=nt);let gt=rt[ot];gt===void 0&&(gt={type:void 0,texture:void 0},rt[ot]=gt),(gt.type!==H||gt.texture!==vt)&&(nt!==ot&&(i.activeTexture(ot),nt=ot),i.bindTexture(H,vt||pt[H]),gt.type=H,gt.texture=vt)}function N(){let H=rt[nt];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function V(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function st(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Et(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function _t(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function wt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function $(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Y(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function mt(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Mt(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ft(H){yt.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),yt.copy(H))}function Tt(H){B.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),B.copy(H))}function Ht(H,vt){let ot=l.get(vt);ot===void 0&&(ot=new WeakMap,l.set(vt,ot));let gt=ot.get(H);gt===void 0&&(gt=i.getUniformBlockIndex(vt,H.name),ot.set(H,gt))}function xt(H,vt){let gt=l.get(vt).get(H);c.get(vt)!==gt&&(i.uniformBlockBinding(vt,gt,H.__bindingPointIndex),c.set(vt,gt))}function Yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},nt=null,rt={},h={},p=new WeakMap,f=[],g=null,y=!1,m=null,d=null,_=null,v=null,x=null,A=null,T=null,P=new ce(0,0,0),L=0,S=!1,M=null,E=null,O=null,F=null,q=null,yt.set(0,0,i.canvas.width,i.canvas.height),B.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:bt,bindFramebuffer:Ft,drawBuffers:Dt,useProgram:Ot,setBlending:C,setMaterial:z,setFlipSided:W,setCullFace:J,setLineWidth:it,setPolygonOffset:ut,setScissorTest:Q,activeTexture:w,bindTexture:b,unbindTexture:N,compressedTexImage2D:V,compressedTexImage3D:tt,texImage2D:mt,texImage3D:Mt,updateUBOMapping:Ht,uniformBlockBinding:xt,texStorage2D:$,texStorage3D:Y,texSubImage2D:st,texSubImage3D:Et,compressedTexSubImage2D:_t,compressedTexSubImage3D:wt,scissor:ft,viewport:Tt,reset:Yt}}function Vl(i,t,e,n){let s=kg(n);switch(e){case eh:return i*t;case ih:return i*t;case sh:return i*t*2;case rh:return i*t/s.components*s.byteLength;case vc:return i*t/s.components*s.byteLength;case oh:return i*t*2/s.components*s.byteLength;case xc:return i*t*2/s.components*s.byteLength;case nh:return i*t*3/s.components*s.byteLength;case vn:return i*t*4/s.components*s.byteLength;case yc:return i*t*4/s.components*s.byteLength;case yr:case _r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case br:case Mr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oa:case ca:return Math.max(i,16)*Math.max(t,8)/4;case ra:case aa:return Math.max(i,8)*Math.max(t,8)/2;case la:case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case da:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case pa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ma:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ga:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case va:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case xa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ya:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _a:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ba:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case wa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ta:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Sr:case Aa:case Ea:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ah:case Ca:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ra:case Pa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kg(i){switch(i){case kn:case jl:return{byteLength:1,components:1};case Ls:case Ql:case Vs:return{byteLength:2,components:1};case mc:case gc:return{byteLength:2,components:4};case _i:case pc:case On:return{byteLength:4,components:1};case th:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Vg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ut,u=new WeakMap,h,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,b){return f?new OffscreenCanvas(w,b):Ar("canvas")}function y(w,b,N){let V=1,tt=Q(w);if((tt.width>N||tt.height>N)&&(V=N/Math.max(tt.width,tt.height)),V<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let st=Math.floor(V*tt.width),Et=Math.floor(V*tt.height);h===void 0&&(h=g(st,Et));let _t=b?g(st,Et):h;return _t.width=st,_t.height=Et,_t.getContext("2d").drawImage(w,0,0,st,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+st+"x"+Et+")."),_t}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),w;return w}function m(w){return w.generateMipmaps}function d(w){i.generateMipmap(w)}function _(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(w,b,N,V,tt=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let st=b;if(b===i.RED&&(N===i.FLOAT&&(st=i.R32F),N===i.HALF_FLOAT&&(st=i.R16F),N===i.UNSIGNED_BYTE&&(st=i.R8)),b===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(st=i.R8UI),N===i.UNSIGNED_SHORT&&(st=i.R16UI),N===i.UNSIGNED_INT&&(st=i.R32UI),N===i.BYTE&&(st=i.R8I),N===i.SHORT&&(st=i.R16I),N===i.INT&&(st=i.R32I)),b===i.RG&&(N===i.FLOAT&&(st=i.RG32F),N===i.HALF_FLOAT&&(st=i.RG16F),N===i.UNSIGNED_BYTE&&(st=i.RG8)),b===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(st=i.RG8UI),N===i.UNSIGNED_SHORT&&(st=i.RG16UI),N===i.UNSIGNED_INT&&(st=i.RG32UI),N===i.BYTE&&(st=i.RG8I),N===i.SHORT&&(st=i.RG16I),N===i.INT&&(st=i.RG32I)),b===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(st=i.RGB8UI),N===i.UNSIGNED_SHORT&&(st=i.RGB16UI),N===i.UNSIGNED_INT&&(st=i.RGB32UI),N===i.BYTE&&(st=i.RGB8I),N===i.SHORT&&(st=i.RGB16I),N===i.INT&&(st=i.RGB32I)),b===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),N===i.UNSIGNED_INT&&(st=i.RGBA32UI),N===i.BYTE&&(st=i.RGBA8I),N===i.SHORT&&(st=i.RGBA16I),N===i.INT&&(st=i.RGBA32I)),b===i.RGB&&N===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),b===i.RGBA){let Et=tt?Qr:ne.getTransfer(V);N===i.FLOAT&&(st=i.RGBA32F),N===i.HALF_FLOAT&&(st=i.RGBA16F),N===i.UNSIGNED_BYTE&&(st=Et===he?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function x(w,b){let N;return w?b===null||b===_i||b===es?N=i.DEPTH24_STENCIL8:b===On?N=i.DEPTH32F_STENCIL8:b===Ls&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===_i||b===es?N=i.DEPTH_COMPONENT24:b===On?N=i.DEPTH_COMPONENT32F:b===Ls&&(N=i.DEPTH_COMPONENT16),N}function A(w,b){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==yn&&w.minFilter!==tn?Math.log2(Math.max(b.width,b.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?b.mipmaps.length:1}function T(w){let b=w.target;b.removeEventListener("dispose",T),L(b),b.isVideoTexture&&u.delete(b)}function P(w){let b=w.target;b.removeEventListener("dispose",P),M(b)}function L(w){let b=n.get(w);if(b.__webglInit===void 0)return;let N=w.source,V=p.get(N);if(V){let tt=V[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&S(w),Object.keys(V).length===0&&p.delete(N)}n.remove(w)}function S(w){let b=n.get(w);i.deleteTexture(b.__webglTexture);let N=w.source,V=p.get(N);delete V[b.__cacheKey],o.memory.textures--}function M(w){let b=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(b.__webglFramebuffer[V]))for(let tt=0;tt<b.__webglFramebuffer[V].length;tt++)i.deleteFramebuffer(b.__webglFramebuffer[V][tt]);else i.deleteFramebuffer(b.__webglFramebuffer[V]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[V])}else{if(Array.isArray(b.__webglFramebuffer))for(let V=0;V<b.__webglFramebuffer.length;V++)i.deleteFramebuffer(b.__webglFramebuffer[V]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let V=0;V<b.__webglColorRenderbuffer.length;V++)b.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[V]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let N=w.textures;for(let V=0,tt=N.length;V<tt;V++){let st=n.get(N[V]);st.__webglTexture&&(i.deleteTexture(st.__webglTexture),o.memory.textures--),n.remove(N[V])}n.remove(w)}let E=0;function O(){E=0}function F(){let w=E;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),E+=1,w}function q(w){let b=[];return b.push(w.wrapS),b.push(w.wrapT),b.push(w.wrapR||0),b.push(w.magFilter),b.push(w.minFilter),b.push(w.anisotropy),b.push(w.internalFormat),b.push(w.format),b.push(w.type),b.push(w.generateMipmaps),b.push(w.premultiplyAlpha),b.push(w.flipY),b.push(w.unpackAlignment),b.push(w.colorSpace),b.join()}function X(w,b){let N=n.get(w);if(w.isVideoTexture&&it(w),w.isRenderTargetTexture===!1&&w.version>0&&N.__version!==w.version){let V=w.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(N,w,b);return}}e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+b)}function I(w,b){let N=n.get(w);if(w.version>0&&N.__version!==w.version){B(N,w,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+b)}function k(w,b){let N=n.get(w);if(w.version>0&&N.__version!==w.version){B(N,w,b);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+b)}function U(w,b){let N=n.get(w);if(w.version>0&&N.__version!==w.version){et(N,w,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+b)}let nt={[ia]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[sa]:i.MIRRORED_REPEAT},rt={[yn]:i.NEAREST,[zu]:i.NEAREST_MIPMAP_NEAREST,[Zs]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[fo]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},at={[Gu]:i.NEVER,[$u]:i.ALWAYS,[Wu]:i.LESS,[ch]:i.LEQUAL,[Xu]:i.EQUAL,[Zu]:i.GEQUAL,[qu]:i.GREATER,[Yu]:i.NOTEQUAL};function St(w,b){if(b.type===On&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===tn||b.magFilter===fo||b.magFilter===Zs||b.magFilter===yi||b.minFilter===tn||b.minFilter===fo||b.minFilter===Zs||b.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,nt[b.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,nt[b.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,nt[b.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,rt[b.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,rt[b.minFilter]),b.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,at[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===yn||b.minFilter!==Zs&&b.minFilter!==yi||b.type===On&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function yt(w,b){let N=!1;w.__webglInit===void 0&&(w.__webglInit=!0,b.addEventListener("dispose",T));let V=b.source,tt=p.get(V);tt===void 0&&(tt={},p.set(V,tt));let st=q(b);if(st!==w.__cacheKey){tt[st]===void 0&&(tt[st]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),tt[st].usedTimes++;let Et=tt[w.__cacheKey];Et!==void 0&&(tt[w.__cacheKey].usedTimes--,Et.usedTimes===0&&S(b)),w.__cacheKey=st,w.__webglTexture=tt[st].texture}return N}function B(w,b,N){let V=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(V=i.TEXTURE_3D);let tt=yt(w,b),st=b.source;e.bindTexture(V,w.__webglTexture,i.TEXTURE0+N);let Et=n.get(st);if(st.version!==Et.__version||tt===!0){e.activeTexture(i.TEXTURE0+N);let _t=ne.getPrimaries(ne.workingColorSpace),wt=b.colorSpace===Kn?null:ne.getPrimaries(b.colorSpace),$=b.colorSpace===Kn||_t===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let Y=y(b.image,!1,s.maxTextureSize);Y=ut(b,Y);let mt=r.convert(b.format,b.colorSpace),Mt=r.convert(b.type),ft=v(b.internalFormat,mt,Mt,b.colorSpace,b.isVideoTexture);St(V,b);let Tt,Ht=b.mipmaps,xt=b.isVideoTexture!==!0,Yt=Et.__version===void 0||tt===!0,H=st.dataReady,vt=A(b,Y);if(b.isDepthTexture)ft=x(b.format===ns,b.type),Yt&&(xt?e.texStorage2D(i.TEXTURE_2D,1,ft,Y.width,Y.height):e.texImage2D(i.TEXTURE_2D,0,ft,Y.width,Y.height,0,mt,Mt,null));else if(b.isDataTexture)if(Ht.length>0){xt&&Yt&&e.texStorage2D(i.TEXTURE_2D,vt,ft,Ht[0].width,Ht[0].height);for(let ot=0,gt=Ht.length;ot<gt;ot++)Tt=Ht[ot],xt?H&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Tt.width,Tt.height,mt,Mt,Tt.data):e.texImage2D(i.TEXTURE_2D,ot,ft,Tt.width,Tt.height,0,mt,Mt,Tt.data);b.generateMipmaps=!1}else xt?(Yt&&e.texStorage2D(i.TEXTURE_2D,vt,ft,Y.width,Y.height),H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Y.width,Y.height,mt,Mt,Y.data)):e.texImage2D(i.TEXTURE_2D,0,ft,Y.width,Y.height,0,mt,Mt,Y.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){xt&&Yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,ft,Ht[0].width,Ht[0].height,Y.depth);for(let ot=0,gt=Ht.length;ot<gt;ot++)if(Tt=Ht[ot],b.format!==vn)if(mt!==null)if(xt){if(H)if(b.layerUpdates.size>0){let Pt=Vl(Tt.width,Tt.height,b.format,b.type);for(let ht of b.layerUpdates){let Rt=Tt.data.subarray(ht*Pt/Tt.data.BYTES_PER_ELEMENT,(ht+1)*Pt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,ht,Tt.width,Tt.height,1,mt,Rt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Tt.width,Tt.height,Y.depth,mt,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,ft,Tt.width,Tt.height,Y.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?H&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Tt.width,Tt.height,Y.depth,mt,Mt,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,ft,Tt.width,Tt.height,Y.depth,0,mt,Mt,Tt.data)}else{xt&&Yt&&e.texStorage2D(i.TEXTURE_2D,vt,ft,Ht[0].width,Ht[0].height);for(let ot=0,gt=Ht.length;ot<gt;ot++)Tt=Ht[ot],b.format!==vn?mt!==null?xt?H&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,Tt.width,Tt.height,mt,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,ft,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?H&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Tt.width,Tt.height,mt,Mt,Tt.data):e.texImage2D(i.TEXTURE_2D,ot,ft,Tt.width,Tt.height,0,mt,Mt,Tt.data)}else if(b.isDataArrayTexture)if(xt){if(Yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,ft,Y.width,Y.height,Y.depth),H)if(b.layerUpdates.size>0){let ot=Vl(Y.width,Y.height,b.format,b.type);for(let gt of b.layerUpdates){let Pt=Y.data.subarray(gt*ot/Y.data.BYTES_PER_ELEMENT,(gt+1)*ot/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,gt,Y.width,Y.height,1,mt,Mt,Pt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,mt,Mt,Y.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ft,Y.width,Y.height,Y.depth,0,mt,Mt,Y.data);else if(b.isData3DTexture)xt?(Yt&&e.texStorage3D(i.TEXTURE_3D,vt,ft,Y.width,Y.height,Y.depth),H&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,mt,Mt,Y.data)):e.texImage3D(i.TEXTURE_3D,0,ft,Y.width,Y.height,Y.depth,0,mt,Mt,Y.data);else if(b.isFramebufferTexture){if(Yt)if(xt)e.texStorage2D(i.TEXTURE_2D,vt,ft,Y.width,Y.height);else{let ot=Y.width,gt=Y.height;for(let Pt=0;Pt<vt;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,ft,ot,gt,0,mt,Mt,null),ot>>=1,gt>>=1}}else if(Ht.length>0){if(xt&&Yt){let ot=Q(Ht[0]);e.texStorage2D(i.TEXTURE_2D,vt,ft,ot.width,ot.height)}for(let ot=0,gt=Ht.length;ot<gt;ot++)Tt=Ht[ot],xt?H&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,mt,Mt,Tt):e.texImage2D(i.TEXTURE_2D,ot,ft,mt,Mt,Tt);b.generateMipmaps=!1}else if(xt){if(Yt){let ot=Q(Y);e.texStorage2D(i.TEXTURE_2D,vt,ft,ot.width,ot.height)}H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,Mt,Y)}else e.texImage2D(i.TEXTURE_2D,0,ft,mt,Mt,Y);m(b)&&d(V),Et.__version=st.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function et(w,b,N){if(b.image.length!==6)return;let V=yt(w,b),tt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+N);let st=n.get(tt);if(tt.version!==st.__version||V===!0){e.activeTexture(i.TEXTURE0+N);let Et=ne.getPrimaries(ne.workingColorSpace),_t=b.colorSpace===Kn?null:ne.getPrimaries(b.colorSpace),wt=b.colorSpace===Kn||Et===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let $=b.isCompressedTexture||b.image[0].isCompressedTexture,Y=b.image[0]&&b.image[0].isDataTexture,mt=[];for(let gt=0;gt<6;gt++)!$&&!Y?mt[gt]=y(b.image[gt],!0,s.maxCubemapSize):mt[gt]=Y?b.image[gt].image:b.image[gt],mt[gt]=ut(b,mt[gt]);let Mt=mt[0],ft=r.convert(b.format,b.colorSpace),Tt=r.convert(b.type),Ht=v(b.internalFormat,ft,Tt,b.colorSpace),xt=b.isVideoTexture!==!0,Yt=st.__version===void 0||V===!0,H=tt.dataReady,vt=A(b,Mt);St(i.TEXTURE_CUBE_MAP,b);let ot;if($){xt&&Yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Ht,Mt.width,Mt.height);for(let gt=0;gt<6;gt++){ot=mt[gt].mipmaps;for(let Pt=0;Pt<ot.length;Pt++){let ht=ot[Pt];b.format!==vn?ft!==null?xt?H&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Pt,0,0,ht.width,ht.height,ft,ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Pt,Ht,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Pt,0,0,ht.width,ht.height,ft,Tt,ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Pt,Ht,ht.width,ht.height,0,ft,Tt,ht.data)}}}else{if(ot=b.mipmaps,xt&&Yt){ot.length>0&&vt++;let gt=Q(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Ht,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(Y){xt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,mt[gt].width,mt[gt].height,ft,Tt,mt[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,Ht,mt[gt].width,mt[gt].height,0,ft,Tt,mt[gt].data);for(let Pt=0;Pt<ot.length;Pt++){let Rt=ot[Pt].image[gt].image;xt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Pt+1,0,0,Rt.width,Rt.height,ft,Tt,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Pt+1,Ht,Rt.width,Rt.height,0,ft,Tt,Rt.data)}}else{xt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,ft,Tt,mt[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,Ht,ft,Tt,mt[gt]);for(let Pt=0;Pt<ot.length;Pt++){let ht=ot[Pt];xt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Pt+1,0,0,ft,Tt,ht.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Pt+1,Ht,ft,Tt,ht.image[gt])}}}m(b)&&d(i.TEXTURE_CUBE_MAP),st.__version=tt.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function pt(w,b,N,V,tt,st){let Et=r.convert(N.format,N.colorSpace),_t=r.convert(N.type),wt=v(N.internalFormat,Et,_t,N.colorSpace),$=n.get(b),Y=n.get(N);if(Y.__renderTarget=b,!$.__hasExternalTextures){let mt=Math.max(1,b.width>>st),Mt=Math.max(1,b.height>>st);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,st,wt,mt,Mt,b.depth,0,Et,_t,null):e.texImage2D(tt,st,wt,mt,Mt,0,Et,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),J(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,tt,Y.__webglTexture,0,W(b)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,tt,Y.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(w,b,N){if(i.bindRenderbuffer(i.RENDERBUFFER,w),b.depthBuffer){let V=b.depthTexture,tt=V&&V.isDepthTexture?V.type:null,st=x(b.stencilBuffer,tt),Et=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=W(b);J(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t,st,b.width,b.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,st,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,st,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,w)}else{let V=b.textures;for(let tt=0;tt<V.length;tt++){let st=V[tt],Et=r.convert(st.format,st.colorSpace),_t=r.convert(st.type),wt=v(st.internalFormat,Et,_t,st.colorSpace),$=W(b);N&&J(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$,wt,b.width,b.height):J(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$,wt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,wt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(w,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let V=n.get(b.depthTexture);V.__renderTarget=b,(!V.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),X(b.depthTexture,0);let tt=V.__webglTexture,st=W(b);if(b.depthTexture.format===$i)J(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(b.depthTexture.format===ns)J(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Ft(w){let b=n.get(w),N=w.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==w.depthTexture){let V=w.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),V){let tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,V.removeEventListener("dispose",tt)};V.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=V}if(w.depthTexture&&!b.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");bt(b.__webglFramebuffer,w)}else if(N){b.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[V]),b.__webglDepthbuffer[V]===void 0)b.__webglDepthbuffer[V]=i.createRenderbuffer(),dt(b.__webglDepthbuffer[V],w,!1);else{let tt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=b.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,st)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),dt(b.__webglDepthbuffer,w,!1);else{let V=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(w,b,N){let V=n.get(w);b!==void 0&&pt(V.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Ft(w)}function Ot(w){let b=w.texture,N=n.get(w),V=n.get(b);w.addEventListener("dispose",P);let tt=w.textures,st=w.isWebGLCubeRenderTarget===!0,Et=tt.length>1;if(Et||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=b.version,o.memory.textures++),st){N.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(b.mipmaps&&b.mipmaps.length>0){N.__webglFramebuffer[_t]=[];for(let wt=0;wt<b.mipmaps.length;wt++)N.__webglFramebuffer[_t][wt]=i.createFramebuffer()}else N.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){N.__webglFramebuffer=[];for(let _t=0;_t<b.mipmaps.length;_t++)N.__webglFramebuffer[_t]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(Et)for(let _t=0,wt=tt.length;_t<wt;_t++){let $=n.get(tt[_t]);$.__webglTexture===void 0&&($.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&J(w)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let _t=0;_t<tt.length;_t++){let wt=tt[_t];N.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[_t]);let $=r.convert(wt.format,wt.colorSpace),Y=r.convert(wt.type),mt=v(wt.internalFormat,$,Y,wt.colorSpace,w.isXRRenderTarget===!0),Mt=W(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,mt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,N.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),dt(N.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),St(i.TEXTURE_CUBE_MAP,b);for(let _t=0;_t<6;_t++)if(b.mipmaps&&b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)pt(N.__webglFramebuffer[_t][wt],w,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,wt);else pt(N.__webglFramebuffer[_t],w,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);m(b)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let _t=0,wt=tt.length;_t<wt;_t++){let $=tt[_t],Y=n.get($);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture),St(i.TEXTURE_2D,$),pt(N.__webglFramebuffer,w,$,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,0),m($)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(_t=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,V.__webglTexture),St(_t,b),b.mipmaps&&b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)pt(N.__webglFramebuffer[wt],w,b,i.COLOR_ATTACHMENT0,_t,wt);else pt(N.__webglFramebuffer,w,b,i.COLOR_ATTACHMENT0,_t,0);m(b)&&d(_t),e.unbindTexture()}w.depthBuffer&&Ft(w)}function D(w){let b=w.textures;for(let N=0,V=b.length;N<V;N++){let tt=b[N];if(m(tt)){let st=_(w),Et=n.get(tt).__webglTexture;e.bindTexture(st,Et),d(st),e.unbindTexture()}}}let G=[],C=[];function z(w){if(w.samples>0){if(J(w)===!1){let b=w.textures,N=w.width,V=w.height,tt=i.COLOR_BUFFER_BIT,st=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(w),_t=b.length>1;if(_t)for(let wt=0;wt<b.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let wt=0;wt<b.length;wt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),_t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[wt]);let $=n.get(b[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$,0)}i.blitFramebuffer(0,0,N,V,0,0,N,V,tt,i.NEAREST),c===!0&&(G.length=0,C.length=0,G.push(i.COLOR_ATTACHMENT0+wt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(G.push(st),C.push(st),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,G))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let wt=0;wt<b.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[wt]);let $=n.get(b[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,$,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){let b=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function W(w){return Math.min(s.maxSamples,w.samples)}function J(w){let b=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function it(w){let b=o.render.frame;u.get(w)!==b&&(u.set(w,b),w.update())}function ut(w,b){let N=w.colorSpace,V=w.format,tt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||N!==ls&&N!==Kn&&(ne.getTransfer(N)===he?(V!==vn||tt!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),b}function Q(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=O,this.setTexture2D=X,this.setTexture2DArray=I,this.setTexture3D=k,this.setTextureCube=U,this.rebindTextures=Dt,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=z,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=J}function Hg(i,t){function e(n,s=Kn){let r,o=ne.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===mc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===th)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jl)return i.BYTE;if(n===Ql)return i.SHORT;if(n===Ls)return i.UNSIGNED_SHORT;if(n===pc)return i.INT;if(n===_i)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===Vs)return i.HALF_FLOAT;if(n===eh)return i.ALPHA;if(n===nh)return i.RGB;if(n===vn)return i.RGBA;if(n===ih)return i.LUMINANCE;if(n===sh)return i.LUMINANCE_ALPHA;if(n===$i)return i.DEPTH_COMPONENT;if(n===ns)return i.DEPTH_STENCIL;if(n===rh)return i.RED;if(n===vc)return i.RED_INTEGER;if(n===oh)return i.RG;if(n===xc)return i.RG_INTEGER;if(n===yc)return i.RGBA_INTEGER;if(n===yr||n===_r||n===br||n===Mr)if(o===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ra||n===oa||n===aa||n===ca)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===aa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ca)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===la||n===ha||n===ua)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===la||n===ha)return o===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ua)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fa||n===da||n===pa||n===ma||n===ga||n===va||n===xa||n===ya||n===_a||n===ba||n===Ma||n===Sa||n===wa||n===Ta)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===da)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ma)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ga)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===va)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ya)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_a)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ba)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ma)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ta)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sr||n===Aa||n===Ea)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Sr)return o===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Aa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ea)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ah||n===Ca||n===Ra||n===Pa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ya=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},xn=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gg={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),d=this._getHandJoint(l,y);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],p=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&p>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Gg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new xn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Wg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xg=`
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

}`,Za=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new en,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ne({vertexShader:Wg,fragmentShader:Xg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new rs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$a=class extends ei{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,p=null,f=null,g=null,y=new Za,m=e.getContextAttributes(),d=null,_=null,v=[],x=[],A=new Ut,T=null,P=new De;P.viewport=new Te;let L=new De;L.viewport=new Te;let S=[P,L],M=new Ya,E=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let et=v[B];return et===void 0&&(et=new Cs,v[B]=et),et.getTargetRaySpace()},this.getControllerGrip=function(B){let et=v[B];return et===void 0&&(et=new Cs,v[B]=et),et.getGripSpace()},this.getHand=function(B){let et=v[B];return et===void 0&&(et=new Cs,v[B]=et),et.getHandSpace()};function F(B){let et=x.indexOf(B.inputSource);if(et===-1)return;let pt=v[et];pt!==void 0&&(pt.update(B.inputSource,B.frame,l||o),pt.dispatchEvent({type:B.type,data:B.inputSource}))}function q(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",X);for(let B=0;B<v.length;B++){let et=x[B];et!==null&&(x[B]=null,v[B].disconnect(et))}E=null,O=null,y.reset(),t.setRenderTarget(d),f=null,p=null,h=null,s=null,_=null,yt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",q),s.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){let et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new _n(f.framebufferWidth,f.framebufferHeight,{format:vn,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,pt=null,dt=null;m.depth&&(dt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?ns:$i,pt=m.stencil?es:_i);let bt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};h=new XRWebGLBinding(s,e),p=h.createProjectionLayer(bt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),_=new _n(p.textureWidth,p.textureHeight,{format:vn,type:kn,depthTexture:new Or(p.textureWidth,p.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),yt.setContext(s),yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function X(B){for(let et=0;et<B.removed.length;et++){let pt=B.removed[et],dt=x.indexOf(pt);dt>=0&&(x[dt]=null,v[dt].disconnect(pt))}for(let et=0;et<B.added.length;et++){let pt=B.added[et],dt=x.indexOf(pt);if(dt===-1){for(let Ft=0;Ft<v.length;Ft++)if(Ft>=x.length){x.push(pt),dt=Ft;break}else if(x[Ft]===null){x[Ft]=pt,dt=Ft;break}if(dt===-1)break}let bt=v[dt];bt&&bt.connect(pt)}}let I=new Z,k=new Z;function U(B,et,pt){I.setFromMatrixPosition(et.matrixWorld),k.setFromMatrixPosition(pt.matrixWorld);let dt=I.distanceTo(k),bt=et.projectionMatrix.elements,Ft=pt.projectionMatrix.elements,Dt=bt[14]/(bt[10]-1),Ot=bt[14]/(bt[10]+1),D=(bt[9]+1)/bt[5],G=(bt[9]-1)/bt[5],C=(bt[8]-1)/bt[0],z=(Ft[8]+1)/Ft[0],W=Dt*C,J=Dt*z,it=dt/(-C+z),ut=it*-C;if(et.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(ut),B.translateZ(it),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),bt[10]===-1)B.projectionMatrix.copy(et.projectionMatrix),B.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let Q=Dt+it,w=Ot+it,b=W-ut,N=J+(dt-ut),V=D*Ot/w*Q,tt=G*Ot/w*Q;B.projectionMatrix.makePerspective(b,N,V,tt,Q,w),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function nt(B,et){et===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(et.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let et=B.near,pt=B.far;y.texture!==null&&(y.depthNear>0&&(et=y.depthNear),y.depthFar>0&&(pt=y.depthFar)),M.near=L.near=P.near=et,M.far=L.far=P.far=pt,(E!==M.near||O!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),E=M.near,O=M.far),P.layers.mask=B.layers.mask|2,L.layers.mask=B.layers.mask|4,M.layers.mask=P.layers.mask|L.layers.mask;let dt=B.parent,bt=M.cameras;nt(M,dt);for(let Ft=0;Ft<bt.length;Ft++)nt(bt[Ft],dt);bt.length===2?U(M,P,L):M.projectionMatrix.copy(P.projectionMatrix),rt(B,M,dt)};function rt(B,et,pt){pt===null?B.matrix.copy(et.matrixWorld):(B.matrix.copy(pt.matrixWorld),B.matrix.invert(),B.matrix.multiply(et.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(et.projectionMatrix),B.projectionMatrixInverse.copy(et.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=La*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function(B){c=B,p!==null&&(p.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(M)};let at=null;function St(B,et){if(u=et.getViewerPose(l||o),g=et,u!==null){let pt=u.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let dt=!1;pt.length!==M.cameras.length&&(M.cameras.length=0,dt=!0);for(let Ft=0;Ft<pt.length;Ft++){let Dt=pt[Ft],Ot=null;if(f!==null)Ot=f.getViewport(Dt);else{let G=h.getViewSubImage(p,Dt);Ot=G.viewport,Ft===0&&(t.setRenderTargetTextures(_,G.colorTexture,p.ignoreDepthValues?void 0:G.depthStencilTexture),t.setRenderTarget(_))}let D=S[Ft];D===void 0&&(D=new De,D.layers.enable(Ft),D.viewport=new Te,S[Ft]=D),D.matrix.fromArray(Dt.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(Dt.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),Ft===0&&(M.matrix.copy(D.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),dt===!0&&M.cameras.push(D)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")){let Ft=h.getDepthInformation(pt[0]);Ft&&Ft.isValid&&Ft.texture&&y.init(t,Ft,s.renderState)}}for(let pt=0;pt<v.length;pt++){let dt=x[pt],bt=v[pt];dt!==null&&bt!==void 0&&bt.update(dt,et,l||o)}at&&at(B,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}let yt=new fh;yt.setAnimationLoop(St),this.setAnimationLoop=function(B){at=B},this.dispose=function(){}}},di=new bn,qg=new ge;function Yg(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,uh(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,_,v,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),h(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&f(m,d,x)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),y(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,_,v):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===$e&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===$e&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let _=t.get(d),v=_.envMap,x=_.envMapRotation;v&&(m.envMap.value=v,di.copy(x),di.x*=-1,di.y*=-1,di.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),m.envMapRotation.value.setFromMatrix4(qg.makeRotationFromEuler(di)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,_,v){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=v*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===$e&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function y(m,d){let _=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Zg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let x=v.program;n.uniformBlockBinding(_,x)}function l(_,v){let x=s[_.id];x===void 0&&(g(_),x=u(_),s[_.id]=x,_.addEventListener("dispose",m));let A=v.program;n.updateUBOMapping(_,A);let T=t.render.frame;r[_.id]!==T&&(p(_),r[_.id]=T)}function u(_){let v=h();_.__bindingPointIndex=v;let x=i.createBuffer(),A=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){let v=s[_.id],x=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,P=x.length;T<P;T++){let L=Array.isArray(x[T])?x[T]:[x[T]];for(let S=0,M=L.length;S<M;S++){let E=L[S];if(f(E,T,S,A)===!0){let O=E.__offset,F=Array.isArray(E.value)?E.value:[E.value],q=0;for(let X=0;X<F.length;X++){let I=F[X],k=y(I);typeof I=="number"||typeof I=="boolean"?(E.__data[0]=I,i.bufferSubData(i.UNIFORM_BUFFER,O+q,E.__data)):I.isMatrix3?(E.__data[0]=I.elements[0],E.__data[1]=I.elements[1],E.__data[2]=I.elements[2],E.__data[3]=0,E.__data[4]=I.elements[3],E.__data[5]=I.elements[4],E.__data[6]=I.elements[5],E.__data[7]=0,E.__data[8]=I.elements[6],E.__data[9]=I.elements[7],E.__data[10]=I.elements[8],E.__data[11]=0):(I.toArray(E.__data,q),q+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,v,x,A){let T=_.value,P=v+"_"+x;if(A[P]===void 0)return typeof T=="number"||typeof T=="boolean"?A[P]=T:A[P]=T.clone(),!0;{let L=A[P];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return A[P]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function g(_){let v=_.uniforms,x=0,A=16;for(let P=0,L=v.length;P<L;P++){let S=Array.isArray(v[P])?v[P]:[v[P]];for(let M=0,E=S.length;M<E;M++){let O=S[M],F=Array.isArray(O.value)?O.value:[O.value];for(let q=0,X=F.length;q<X;q++){let I=F[q],k=y(I),U=x%A,nt=U%k.boundary,rt=U+nt;x+=nt,rt!==0&&A-rt<k.storage&&(x+=A-rt),O.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=k.storage}}}let T=x%A;return T>0&&(x+=A-T),_.__size=x,_.__cache={},this}function y(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function m(_){let v=_.target;v.removeEventListener("dispose",m);let x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function d(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var zr=class{constructor(t={}){let{canvas:e=Ku(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,d=null,_=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=on,this.toneMapping=Qn,this.toneMappingExposure=1;let x=this,A=!1,T=0,P=0,L=null,S=-1,M=null,E=new Te,O=new Te,F=null,q=new ce(0),X=0,I=e.width,k=e.height,U=1,nt=null,rt=null,at=new Te(0,0,I,k),St=new Te(0,0,I,k),yt=!1,B=new Nr,et=!1,pt=!1,dt=new ge,bt=new ge,Ft=new Z,Dt=new Te,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},D=!1;function G(){return L===null?U:1}let C=n;function z(R,K){return e.getContext(R,K)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${dc}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",ht,!1),C===null){let K="webgl2";if(C=z(K,R),C===null)throw z(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let W,J,it,ut,Q,w,b,N,V,tt,st,Et,_t,wt,$,Y,mt,Mt,ft,Tt,Ht,xt,Yt,H;function vt(){W=new hm(C),W.init(),xt=new Hg(C,W),J=new sm(C,W,t,xt),it=new Bg(C,W),J.reverseDepthBuffer&&p&&it.buffers.depth.setReversed(!0),ut=new dm(C),Q=new Ag,w=new Vg(C,W,it,Q,J,xt,ut),b=new om(x),N=new lm(x),V=new _f(C),Yt=new nm(C,V),tt=new um(C,V,ut,Yt),st=new mm(C,tt,V,ut),ft=new pm(C,J,w),Y=new rm(Q),Et=new Tg(x,b,N,W,J,Yt,Y),_t=new Yg(x,Q),wt=new Cg,$=new Ug(W),Mt=new em(x,b,N,it,st,f,c),mt=new Og(x,st,J),H=new Zg(C,ut,J,it),Tt=new im(C,W,ut),Ht=new fm(C,W,ut),ut.programs=Et.programs,x.capabilities=J,x.extensions=W,x.properties=Q,x.renderLists=wt,x.shadowMap=mt,x.state=it,x.info=ut}vt();let ot=new $a(x,C);this.xr=ot,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let R=W.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=W.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(R){R!==void 0&&(U=R,this.setSize(I,k,!1))},this.getSize=function(R){return R.set(I,k)},this.setSize=function(R,K,ct=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=R,k=K,e.width=Math.floor(R*U),e.height=Math.floor(K*U),ct===!0&&(e.style.width=R+"px",e.style.height=K+"px"),this.setViewport(0,0,R,K)},this.getDrawingBufferSize=function(R){return R.set(I*U,k*U).floor()},this.setDrawingBufferSize=function(R,K,ct){I=R,k=K,U=ct,e.width=Math.floor(R*ct),e.height=Math.floor(K*ct),this.setViewport(0,0,R,K)},this.getCurrentViewport=function(R){return R.copy(E)},this.getViewport=function(R){return R.copy(at)},this.setViewport=function(R,K,ct,lt){R.isVector4?at.set(R.x,R.y,R.z,R.w):at.set(R,K,ct,lt),it.viewport(E.copy(at).multiplyScalar(U).round())},this.getScissor=function(R){return R.copy(St)},this.setScissor=function(R,K,ct,lt){R.isVector4?St.set(R.x,R.y,R.z,R.w):St.set(R,K,ct,lt),it.scissor(O.copy(St).multiplyScalar(U).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(R){it.setScissorTest(yt=R)},this.setOpaqueSort=function(R){nt=R},this.setTransparentSort=function(R){rt=R},this.getClearColor=function(R){return R.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor.apply(Mt,arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha.apply(Mt,arguments)},this.clear=function(R=!0,K=!0,ct=!0){let lt=0;if(R){let j=!1;if(L!==null){let Ct=L.texture.format;j=Ct===yc||Ct===xc||Ct===vc}if(j){let Ct=L.texture.type,Nt=Ct===kn||Ct===_i||Ct===Ls||Ct===es||Ct===mc||Ct===gc,Bt=Mt.getClearColor(),kt=Mt.getClearAlpha(),Zt=Bt.r,$t=Bt.g,Vt=Bt.b;Nt?(g[0]=Zt,g[1]=$t,g[2]=Vt,g[3]=kt,C.clearBufferuiv(C.COLOR,0,g)):(y[0]=Zt,y[1]=$t,y[2]=Vt,y[3]=kt,C.clearBufferiv(C.COLOR,0,y))}else lt|=C.COLOR_BUFFER_BIT}K&&(lt|=C.DEPTH_BUFFER_BIT),ct&&(lt|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),wt.dispose(),$.dispose(),Q.dispose(),b.dispose(),N.dispose(),st.dispose(),Yt.dispose(),H.dispose(),Et.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",le),ot.removeEventListener("sessionend",xe),we.stop()};function gt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let R=ut.autoReset,K=mt.enabled,ct=mt.autoUpdate,lt=mt.needsUpdate,j=mt.type;vt(),ut.autoReset=R,mt.enabled=K,mt.autoUpdate=ct,mt.needsUpdate=lt,mt.type=j}function ht(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Rt(R){let K=R.target;K.removeEventListener("dispose",Rt),Wt(K)}function Wt(R){Xt(R),Q.remove(R)}function Xt(R){let K=Q.get(R).programs;K!==void 0&&(K.forEach(function(ct){Et.releaseProgram(ct)}),R.isShaderMaterial&&Et.releaseShaderCache(R))}this.renderBufferDirect=function(R,K,ct,lt,j,Ct){K===null&&(K=Ot);let Nt=j.isMesh&&j.matrixWorld.determinant()<0,Bt=ru(R,K,ct,lt,j);it.setMaterial(lt,Nt);let kt=ct.index,Zt=1;if(lt.wireframe===!0){if(kt=tt.getWireframeAttribute(ct),kt===void 0)return;Zt=2}let $t=ct.drawRange,Vt=ct.attributes.position,se=$t.start*Zt,fe=($t.start+$t.count)*Zt;Ct!==null&&(se=Math.max(se,Ct.start*Zt),fe=Math.min(fe,(Ct.start+Ct.count)*Zt)),kt!==null?(se=Math.max(se,0),fe=Math.min(fe,kt.count)):Vt!=null&&(se=Math.max(se,0),fe=Math.min(fe,Vt.count));let pe=fe-se;if(pe<0||pe===1/0)return;Yt.setup(j,lt,Bt,ct,kt);let Ye,oe=Tt;if(kt!==null&&(Ye=V.get(kt),oe=Ht,oe.setIndex(Ye)),j.isMesh)lt.wireframe===!0?(it.setLineWidth(lt.wireframeLinewidth*G()),oe.setMode(C.LINES)):oe.setMode(C.TRIANGLES);else if(j.isLine){let Gt=lt.linewidth;Gt===void 0&&(Gt=1),it.setLineWidth(Gt*G()),j.isLineSegments?oe.setMode(C.LINES):j.isLineLoop?oe.setMode(C.LINE_LOOP):oe.setMode(C.LINE_STRIP)}else j.isPoints?oe.setMode(C.POINTS):j.isSprite&&oe.setMode(C.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)oe.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(W.get("WEBGL_multi_draw"))oe.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Gt=j._multiDrawStarts,Rn=j._multiDrawCounts,ae=j._multiDrawCount,dn=kt?V.get(kt).bytesPerElement:1,Ii=Q.get(lt).currentProgram.getUniforms();for(let Ke=0;Ke<ae;Ke++)Ii.setValue(C,"_gl_DrawID",Ke),oe.render(Gt[Ke]/dn,Rn[Ke])}else if(j.isInstancedMesh)oe.renderInstances(se,pe,j.count);else if(ct.isInstancedBufferGeometry){let Gt=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Rn=Math.min(ct.instanceCount,Gt);oe.renderInstances(se,pe,Rn)}else oe.render(se,pe)};function zt(R,K,ct){R.transparent===!0&&R.side===an&&R.forceSinglePass===!1?(R.side=$e,R.needsUpdate=!0,wn(R,K,ct),R.side=ti,R.needsUpdate=!0,wn(R,K,ct),R.side=an):wn(R,K,ct)}this.compile=function(R,K,ct=null){ct===null&&(ct=R),d=$.get(ct),d.init(K),v.push(d),ct.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(d.pushLight(j),j.castShadow&&d.pushShadow(j))}),R!==ct&&R.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(d.pushLight(j),j.castShadow&&d.pushShadow(j))}),d.setupLights();let lt=new Set;return R.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Ct=j.material;if(Ct)if(Array.isArray(Ct))for(let Nt=0;Nt<Ct.length;Nt++){let Bt=Ct[Nt];zt(Bt,ct,j),lt.add(Bt)}else zt(Ct,ct,j),lt.add(Ct)}),v.pop(),d=null,lt},this.compileAsync=function(R,K,ct=null){let lt=this.compile(R,K,ct);return new Promise(j=>{function Ct(){if(lt.forEach(function(Nt){Q.get(Nt).currentProgram.isReady()&&lt.delete(Nt)}),lt.size===0){j(R);return}setTimeout(Ct,10)}W.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let te=null;function jt(R){te&&te(R)}function le(){we.stop()}function xe(){we.start()}let we=new fh;we.setAnimationLoop(jt),typeof self<"u"&&we.setContext(self),this.setAnimationLoop=function(R){te=R,ot.setAnimationLoop(R),R===null?we.stop():we.start()},ot.addEventListener("sessionstart",le),ot.addEventListener("sessionend",xe),this.render=function(R,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(K),K=ot.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,K,L),d=$.get(R,v.length),d.init(K),v.push(d),bt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),B.setFromProjectionMatrix(bt),pt=this.localClippingEnabled,et=Y.init(this.clippingPlanes,pt),m=wt.get(R,_.length),m.init(),_.push(m),ot.enabled===!0&&ot.isPresenting===!0){let Ct=x.xr.getDepthSensingMesh();Ct!==null&&Je(Ct,K,-1/0,x.sortObjects)}Je(R,K,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(nt,rt),D=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,D&&Mt.addToRenderList(m,R),this.info.render.frame++,et===!0&&Y.beginShadows();let ct=d.state.shadowsArray;mt.render(ct,R,K),et===!0&&Y.endShadows(),this.info.autoReset===!0&&this.info.reset();let lt=m.opaque,j=m.transmissive;if(d.setupLights(),K.isArrayCamera){let Ct=K.cameras;if(j.length>0)for(let Nt=0,Bt=Ct.length;Nt<Bt;Nt++){let kt=Ct[Nt];En(lt,j,R,kt)}D&&Mt.render(R);for(let Nt=0,Bt=Ct.length;Nt<Bt;Nt++){let kt=Ct[Nt];qe(m,R,kt,kt.viewport)}}else j.length>0&&En(lt,j,R,K),D&&Mt.render(R),qe(m,R,K);L!==null&&(w.updateMultisampleRenderTarget(L),w.updateRenderTargetMipmap(L)),R.isScene===!0&&R.onAfterRender(x,R,K),Yt.resetDefaultState(),S=-1,M=null,v.pop(),v.length>0?(d=v[v.length-1],et===!0&&Y.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Je(R,K,ct,lt){if(R.visible===!1)return;if(R.layers.test(K.layers)){if(R.isGroup)ct=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(K);else if(R.isLight)d.pushLight(R),R.castShadow&&d.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||B.intersectsSprite(R)){lt&&Dt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(bt);let Nt=st.update(R),Bt=R.material;Bt.visible&&m.push(R,Nt,Bt,ct,Dt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||B.intersectsObject(R))){let Nt=st.update(R),Bt=R.material;if(lt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Dt.copy(R.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),Dt.copy(Nt.boundingSphere.center)),Dt.applyMatrix4(R.matrixWorld).applyMatrix4(bt)),Array.isArray(Bt)){let kt=Nt.groups;for(let Zt=0,$t=kt.length;Zt<$t;Zt++){let Vt=kt[Zt],se=Bt[Vt.materialIndex];se&&se.visible&&m.push(R,Nt,se,ct,Dt.z,Vt)}}else Bt.visible&&m.push(R,Nt,Bt,ct,Dt.z,null)}}let Ct=R.children;for(let Nt=0,Bt=Ct.length;Nt<Bt;Nt++)Je(Ct[Nt],K,ct,lt)}function qe(R,K,ct,lt){let j=R.opaque,Ct=R.transmissive,Nt=R.transparent;d.setupLightsView(ct),et===!0&&Y.setGlobalState(x.clippingPlanes,ct),lt&&it.viewport(E.copy(lt)),j.length>0&&Cn(j,K,ct),Ct.length>0&&Cn(Ct,K,ct),Nt.length>0&&Cn(Nt,K,ct),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function En(R,K,ct,lt){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[lt.id]===void 0&&(d.state.transmissionRenderTarget[lt.id]=new _n(1,1,{generateMipmaps:!0,type:W.has("EXT_color_buffer_half_float")||W.has("EXT_color_buffer_float")?Vs:kn,minFilter:yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let Ct=d.state.transmissionRenderTarget[lt.id],Nt=lt.viewport||E;Ct.setSize(Nt.z,Nt.w);let Bt=x.getRenderTarget();x.setRenderTarget(Ct),x.getClearColor(q),X=x.getClearAlpha(),X<1&&x.setClearColor(16777215,.5),x.clear(),D&&Mt.render(ct);let kt=x.toneMapping;x.toneMapping=Qn;let Zt=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),d.setupLightsView(lt),et===!0&&Y.setGlobalState(x.clippingPlanes,lt),Cn(R,ct,lt),w.updateMultisampleRenderTarget(Ct),w.updateRenderTargetMipmap(Ct),W.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Vt=0,se=K.length;Vt<se;Vt++){let fe=K[Vt],pe=fe.object,Ye=fe.geometry,oe=fe.material,Gt=fe.group;if(oe.side===an&&pe.layers.test(lt.layers)){let Rn=oe.side;oe.side=$e,oe.needsUpdate=!0,Hn(pe,ct,lt,Ye,oe,Gt),oe.side=Rn,oe.needsUpdate=!0,$t=!0}}$t===!0&&(w.updateMultisampleRenderTarget(Ct),w.updateRenderTargetMipmap(Ct))}x.setRenderTarget(Bt),x.setClearColor(q,X),Zt!==void 0&&(lt.viewport=Zt),x.toneMapping=kt}function Cn(R,K,ct){let lt=K.isScene===!0?K.overrideMaterial:null;for(let j=0,Ct=R.length;j<Ct;j++){let Nt=R[j],Bt=Nt.object,kt=Nt.geometry,Zt=lt===null?Nt.material:lt,$t=Nt.group;Bt.layers.test(ct.layers)&&Hn(Bt,K,ct,kt,Zt,$t)}}function Hn(R,K,ct,lt,j,Ct){R.onBeforeRender(x,K,ct,lt,j,Ct),R.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),j.onBeforeRender(x,K,ct,lt,R,Ct),j.transparent===!0&&j.side===an&&j.forceSinglePass===!1?(j.side=$e,j.needsUpdate=!0,x.renderBufferDirect(ct,K,lt,j,R,Ct),j.side=ti,j.needsUpdate=!0,x.renderBufferDirect(ct,K,lt,j,R,Ct),j.side=an):x.renderBufferDirect(ct,K,lt,j,R,Ct),R.onAfterRender(x,K,ct,lt,j,Ct)}function wn(R,K,ct){K.isScene!==!0&&(K=Ot);let lt=Q.get(R),j=d.state.lights,Ct=d.state.shadowsArray,Nt=j.state.version,Bt=Et.getParameters(R,j.state,Ct,K,ct),kt=Et.getProgramCacheKey(Bt),Zt=lt.programs;lt.environment=R.isMeshStandardMaterial?K.environment:null,lt.fog=K.fog,lt.envMap=(R.isMeshStandardMaterial?N:b).get(R.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&R.envMap===null?K.environmentRotation:R.envMapRotation,Zt===void 0&&(R.addEventListener("dispose",Rt),Zt=new Map,lt.programs=Zt);let $t=Zt.get(kt);if($t!==void 0){if(lt.currentProgram===$t&&lt.lightsStateVersion===Nt)return kc(R,Bt),$t}else Bt.uniforms=Et.getUniforms(R),R.onBeforeCompile(Bt,x),$t=Et.acquireProgram(Bt,kt),Zt.set(kt,$t),lt.uniforms=Bt.uniforms;let Vt=lt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Vt.clippingPlanes=Y.uniform),kc(R,Bt),lt.needsLights=au(R),lt.lightsStateVersion=Nt,lt.needsLights&&(Vt.ambientLightColor.value=j.state.ambient,Vt.lightProbe.value=j.state.probe,Vt.directionalLights.value=j.state.directional,Vt.directionalLightShadows.value=j.state.directionalShadow,Vt.spotLights.value=j.state.spot,Vt.spotLightShadows.value=j.state.spotShadow,Vt.rectAreaLights.value=j.state.rectArea,Vt.ltc_1.value=j.state.rectAreaLTC1,Vt.ltc_2.value=j.state.rectAreaLTC2,Vt.pointLights.value=j.state.point,Vt.pointLightShadows.value=j.state.pointShadow,Vt.hemisphereLights.value=j.state.hemi,Vt.directionalShadowMap.value=j.state.directionalShadowMap,Vt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Vt.spotShadowMap.value=j.state.spotShadowMap,Vt.spotLightMatrix.value=j.state.spotLightMatrix,Vt.spotLightMap.value=j.state.spotLightMap,Vt.pointShadowMap.value=j.state.pointShadowMap,Vt.pointShadowMatrix.value=j.state.pointShadowMatrix),lt.currentProgram=$t,lt.uniformsList=null,$t}function uo(R){if(R.uniformsList===null){let K=R.currentProgram.getUniforms();R.uniformsList=Ki.seqWithValue(K.seq,R.uniforms)}return R.uniformsList}function kc(R,K){let ct=Q.get(R);ct.outputColorSpace=K.outputColorSpace,ct.batching=K.batching,ct.batchingColor=K.batchingColor,ct.instancing=K.instancing,ct.instancingColor=K.instancingColor,ct.instancingMorph=K.instancingMorph,ct.skinning=K.skinning,ct.morphTargets=K.morphTargets,ct.morphNormals=K.morphNormals,ct.morphColors=K.morphColors,ct.morphTargetsCount=K.morphTargetsCount,ct.numClippingPlanes=K.numClippingPlanes,ct.numIntersection=K.numClipIntersection,ct.vertexAlphas=K.vertexAlphas,ct.vertexTangents=K.vertexTangents,ct.toneMapping=K.toneMapping}function ru(R,K,ct,lt,j){K.isScene!==!0&&(K=Ot),w.resetTextureUnits();let Ct=K.fog,Nt=lt.isMeshStandardMaterial?K.environment:null,Bt=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ls,kt=(lt.isMeshStandardMaterial?N:b).get(lt.envMap||Nt),Zt=lt.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,$t=!!ct.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Vt=!!ct.morphAttributes.position,se=!!ct.morphAttributes.normal,fe=!!ct.morphAttributes.color,pe=Qn;lt.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(pe=x.toneMapping);let Ye=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,oe=Ye!==void 0?Ye.length:0,Gt=Q.get(lt),Rn=d.state.lights;if(et===!0&&(pt===!0||R!==M)){let sn=R===M&&lt.id===S;Y.setState(lt,R,sn)}let ae=!1;lt.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Rn.state.version||Gt.outputColorSpace!==Bt||j.isBatchedMesh&&Gt.batching===!1||!j.isBatchedMesh&&Gt.batching===!0||j.isBatchedMesh&&Gt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Gt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Gt.instancing===!1||!j.isInstancedMesh&&Gt.instancing===!0||j.isSkinnedMesh&&Gt.skinning===!1||!j.isSkinnedMesh&&Gt.skinning===!0||j.isInstancedMesh&&Gt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Gt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Gt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Gt.instancingMorph===!1&&j.morphTexture!==null||Gt.envMap!==kt||lt.fog===!0&&Gt.fog!==Ct||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==Y.numPlanes||Gt.numIntersection!==Y.numIntersection)||Gt.vertexAlphas!==Zt||Gt.vertexTangents!==$t||Gt.morphTargets!==Vt||Gt.morphNormals!==se||Gt.morphColors!==fe||Gt.toneMapping!==pe||Gt.morphTargetsCount!==oe)&&(ae=!0):(ae=!0,Gt.__version=lt.version);let dn=Gt.currentProgram;ae===!0&&(dn=wn(lt,K,j));let Ii=!1,Ke=!1,ys=!1,me=dn.getUniforms(),Tn=Gt.uniforms;if(it.useProgram(dn.program)&&(Ii=!0,Ke=!0,ys=!0),lt.id!==S&&(S=lt.id,Ke=!0),Ii||M!==R){it.buffers.depth.getReversed()?(dt.copy(R.projectionMatrix),Qu(dt),tf(dt),me.setValue(C,"projectionMatrix",dt)):me.setValue(C,"projectionMatrix",R.projectionMatrix),me.setValue(C,"viewMatrix",R.matrixWorldInverse);let Gn=me.map.cameraPosition;Gn!==void 0&&Gn.setValue(C,Ft.setFromMatrixPosition(R.matrixWorld)),J.logarithmicDepthBuffer&&me.setValue(C,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&me.setValue(C,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,Ke=!0,ys=!0)}if(j.isSkinnedMesh){me.setOptional(C,j,"bindMatrix"),me.setOptional(C,j,"bindMatrixInverse");let sn=j.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),me.setValue(C,"boneTexture",sn.boneTexture,w))}j.isBatchedMesh&&(me.setOptional(C,j,"batchingTexture"),me.setValue(C,"batchingTexture",j._matricesTexture,w),me.setOptional(C,j,"batchingIdTexture"),me.setValue(C,"batchingIdTexture",j._indirectTexture,w),me.setOptional(C,j,"batchingColorTexture"),j._colorsTexture!==null&&me.setValue(C,"batchingColorTexture",j._colorsTexture,w));let _s=ct.morphAttributes;if((_s.position!==void 0||_s.normal!==void 0||_s.color!==void 0)&&ft.update(j,ct,dn),(Ke||Gt.receiveShadow!==j.receiveShadow)&&(Gt.receiveShadow=j.receiveShadow,me.setValue(C,"receiveShadow",j.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(Tn.envMap.value=kt,Tn.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&K.environment!==null&&(Tn.envMapIntensity.value=K.environmentIntensity),Ke&&(me.setValue(C,"toneMappingExposure",x.toneMappingExposure),Gt.needsLights&&ou(Tn,ys),Ct&&lt.fog===!0&&_t.refreshFogUniforms(Tn,Ct),_t.refreshMaterialUniforms(Tn,lt,U,k,d.state.transmissionRenderTarget[R.id]),Ki.upload(C,uo(Gt),Tn,w)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Ki.upload(C,uo(Gt),Tn,w),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&me.setValue(C,"center",j.center),me.setValue(C,"modelViewMatrix",j.modelViewMatrix),me.setValue(C,"normalMatrix",j.normalMatrix),me.setValue(C,"modelMatrix",j.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){let sn=lt.uniformsGroups;for(let Gn=0,Wn=sn.length;Gn<Wn;Gn++){let Vc=sn[Gn];H.update(Vc,dn),H.bind(Vc,dn)}}return dn}function ou(R,K){R.ambientLightColor.needsUpdate=K,R.lightProbe.needsUpdate=K,R.directionalLights.needsUpdate=K,R.directionalLightShadows.needsUpdate=K,R.pointLights.needsUpdate=K,R.pointLightShadows.needsUpdate=K,R.spotLights.needsUpdate=K,R.spotLightShadows.needsUpdate=K,R.rectAreaLights.needsUpdate=K,R.hemisphereLights.needsUpdate=K}function au(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(R,K,ct){Q.get(R.texture).__webglTexture=K,Q.get(R.depthTexture).__webglTexture=ct;let lt=Q.get(R);lt.__hasExternalTextures=!0,lt.__autoAllocateDepthBuffer=ct===void 0,lt.__autoAllocateDepthBuffer||W.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),lt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,K){let ct=Q.get(R);ct.__webglFramebuffer=K,ct.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(R,K=0,ct=0){L=R,T=K,P=ct;let lt=!0,j=null,Ct=!1,Nt=!1;if(R){let kt=Q.get(R);if(kt.__useDefaultFramebuffer!==void 0)it.bindFramebuffer(C.FRAMEBUFFER,null),lt=!1;else if(kt.__webglFramebuffer===void 0)w.setupRenderTarget(R);else if(kt.__hasExternalTextures)w.rebindTextures(R,Q.get(R.texture).__webglTexture,Q.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Vt=R.depthTexture;if(kt.__boundDepthTexture!==Vt){if(Vt!==null&&Q.has(Vt)&&(R.width!==Vt.image.width||R.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(R)}}let Zt=R.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Nt=!0);let $t=Q.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray($t[K])?j=$t[K][ct]:j=$t[K],Ct=!0):R.samples>0&&w.useMultisampledRTT(R)===!1?j=Q.get(R).__webglMultisampledFramebuffer:Array.isArray($t)?j=$t[ct]:j=$t,E.copy(R.viewport),O.copy(R.scissor),F=R.scissorTest}else E.copy(at).multiplyScalar(U).floor(),O.copy(St).multiplyScalar(U).floor(),F=yt;if(it.bindFramebuffer(C.FRAMEBUFFER,j)&&lt&&it.drawBuffers(R,j),it.viewport(E),it.scissor(O),it.setScissorTest(F),Ct){let kt=Q.get(R.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+K,kt.__webglTexture,ct)}else if(Nt){let kt=Q.get(R.texture),Zt=K||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,kt.__webglTexture,ct||0,Zt)}S=-1},this.readRenderTargetPixels=function(R,K,ct,lt,j,Ct,Nt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=Q.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(Bt=Bt[Nt]),Bt){it.bindFramebuffer(C.FRAMEBUFFER,Bt);try{let kt=R.texture,Zt=kt.format,$t=kt.type;if(!J.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=R.width-lt&&ct>=0&&ct<=R.height-j&&C.readPixels(K,ct,lt,j,xt.convert(Zt),xt.convert($t),Ct)}finally{let kt=L!==null?Q.get(L).__webglFramebuffer:null;it.bindFramebuffer(C.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(R,K,ct,lt,j,Ct,Nt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=Q.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(Bt=Bt[Nt]),Bt){let kt=R.texture,Zt=kt.format,$t=kt.type;if(!J.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=R.width-lt&&ct>=0&&ct<=R.height-j){it.bindFramebuffer(C.FRAMEBUFFER,Bt);let Vt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Vt),C.bufferData(C.PIXEL_PACK_BUFFER,Ct.byteLength,C.STREAM_READ),C.readPixels(K,ct,lt,j,xt.convert(Zt),xt.convert($t),0);let se=L!==null?Q.get(L).__webglFramebuffer:null;it.bindFramebuffer(C.FRAMEBUFFER,se);let fe=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await ju(C,fe,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Vt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Ct),C.deleteBuffer(Vt),C.deleteSync(fe),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,K=null,ct=0){R.isTexture!==!0&&(As("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,R=arguments[1]);let lt=Math.pow(2,-ct),j=Math.floor(R.image.width*lt),Ct=Math.floor(R.image.height*lt),Nt=K!==null?K.x:0,Bt=K!==null?K.y:0;w.setTexture2D(R,0),C.copyTexSubImage2D(C.TEXTURE_2D,ct,0,0,Nt,Bt,j,Ct),it.unbindTexture()},this.copyTextureToTexture=function(R,K,ct=null,lt=null,j=0){R.isTexture!==!0&&(As("WebGLRenderer: copyTextureToTexture function signature has changed."),lt=arguments[0]||null,R=arguments[1],K=arguments[2],j=arguments[3]||0,ct=null);let Ct,Nt,Bt,kt,Zt,$t,Vt,se,fe,pe=R.isCompressedTexture?R.mipmaps[j]:R.image;ct!==null?(Ct=ct.max.x-ct.min.x,Nt=ct.max.y-ct.min.y,Bt=ct.isBox3?ct.max.z-ct.min.z:1,kt=ct.min.x,Zt=ct.min.y,$t=ct.isBox3?ct.min.z:0):(Ct=pe.width,Nt=pe.height,Bt=pe.depth||1,kt=0,Zt=0,$t=0),lt!==null?(Vt=lt.x,se=lt.y,fe=lt.z):(Vt=0,se=0,fe=0);let Ye=xt.convert(K.format),oe=xt.convert(K.type),Gt;K.isData3DTexture?(w.setTexture3D(K,0),Gt=C.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(w.setTexture2DArray(K,0),Gt=C.TEXTURE_2D_ARRAY):(w.setTexture2D(K,0),Gt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,K.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,K.unpackAlignment);let Rn=C.getParameter(C.UNPACK_ROW_LENGTH),ae=C.getParameter(C.UNPACK_IMAGE_HEIGHT),dn=C.getParameter(C.UNPACK_SKIP_PIXELS),Ii=C.getParameter(C.UNPACK_SKIP_ROWS),Ke=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,pe.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,pe.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,kt),C.pixelStorei(C.UNPACK_SKIP_ROWS,Zt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,$t);let ys=R.isDataArrayTexture||R.isData3DTexture,me=K.isDataArrayTexture||K.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let Tn=Q.get(R),_s=Q.get(K),sn=Q.get(Tn.__renderTarget),Gn=Q.get(_s.__renderTarget);it.bindFramebuffer(C.READ_FRAMEBUFFER,sn.__webglFramebuffer),it.bindFramebuffer(C.DRAW_FRAMEBUFFER,Gn.__webglFramebuffer);for(let Wn=0;Wn<Bt;Wn++)ys&&C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Q.get(R).__webglTexture,j,$t+Wn),R.isDepthTexture?(me&&C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Q.get(K).__webglTexture,j,fe+Wn),C.blitFramebuffer(kt,Zt,Ct,Nt,Vt,se,Ct,Nt,C.DEPTH_BUFFER_BIT,C.NEAREST)):me?C.copyTexSubImage3D(Gt,j,Vt,se,fe+Wn,kt,Zt,Ct,Nt):C.copyTexSubImage2D(Gt,j,Vt,se,fe+Wn,kt,Zt,Ct,Nt);it.bindFramebuffer(C.READ_FRAMEBUFFER,null),it.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else me?R.isDataTexture||R.isData3DTexture?C.texSubImage3D(Gt,j,Vt,se,fe,Ct,Nt,Bt,Ye,oe,pe.data):K.isCompressedArrayTexture?C.compressedTexSubImage3D(Gt,j,Vt,se,fe,Ct,Nt,Bt,Ye,pe.data):C.texSubImage3D(Gt,j,Vt,se,fe,Ct,Nt,Bt,Ye,oe,pe):R.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,j,Vt,se,Ct,Nt,Ye,oe,pe.data):R.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,j,Vt,se,pe.width,pe.height,Ye,pe.data):C.texSubImage2D(C.TEXTURE_2D,j,Vt,se,Ct,Nt,Ye,oe,pe);C.pixelStorei(C.UNPACK_ROW_LENGTH,Rn),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ae),C.pixelStorei(C.UNPACK_SKIP_PIXELS,dn),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ii),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ke),j===0&&K.generateMipmaps&&C.generateMipmap(Gt),it.unbindTexture()},this.copyTextureToTexture3D=function(R,K,ct=null,lt=null,j=0){return R.isTexture!==!0&&(As("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ct=arguments[0]||null,lt=arguments[1]||null,R=arguments[2],K=arguments[3],j=arguments[4]||0),As('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,K,ct,lt,j)},this.initRenderTarget=function(R){Q.get(R).__webglFramebuffer===void 0&&w.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?w.setTextureCube(R,0):R.isData3DTexture?w.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?w.setTexture2DArray(R,0):w.setTexture2D(R,0),it.unbindTexture()},this.resetState=function(){T=0,P=0,L=null,it.reset(),Yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var os=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var cn=class extends Me{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Br=class extends en{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],p=n[s+1]-u,f=(o-u)/p;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Ut:new Z);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new Z,s=[],r=[],o=[],a=new Z,c=new ge;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new Z)}r[0]=new Z,o[0]=new Z;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ge(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ge(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Fs=class extends ln{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=c-this.aX,f=l-this.aY;c=p*u-f*h+this.aX,l=p*h+f*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ja=class extends Fs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function bc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let p=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;p*=u,f*=u,s(o,a,p,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var mr=new Z,Go=new bc,Wo=new bc,Xo=new bc,Mi=class extends ln{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Z){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(mr.subVectors(s[0],s[1]).add(s[0]),l=mr);let h=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(mr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=mr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),f),y=Math.pow(h.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(u),f);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Go.initNonuniformCatmullRom(l.x,h.x,p.x,u.x,g,y,m),Wo.initNonuniformCatmullRom(l.y,h.y,p.y,u.y,g,y,m),Xo.initNonuniformCatmullRom(l.z,h.z,p.z,u.z,g,y,m)}else this.curveType==="catmullrom"&&(Go.initCatmullRom(l.x,h.x,p.x,u.x,this.tension),Wo.initCatmullRom(l.y,h.y,p.y,u.y,this.tension),Xo.initCatmullRom(l.z,h.z,p.z,u.z,this.tension));return n.set(Go.calc(c),Wo.calc(c),Xo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Hl(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function $g(i,t){let e=1-i;return e*e*t}function Jg(i,t){return 2*(1-i)*i*t}function Kg(i,t){return i*i*t}function Rs(i,t,e,n){return $g(i,t)+Jg(i,e)+Kg(i,n)}function jg(i,t){let e=1-i;return e*e*e*t}function Qg(i,t){let e=1-i;return 3*e*e*i*t}function t0(i,t){return 3*(1-i)*i*i*t}function e0(i,t){return i*i*i*t}function Ps(i,t,e,n,s){return jg(i,t)+Qg(i,e)+t0(i,n)+e0(i,s)}var kr=class extends ln{constructor(t=new Ut,e=new Ut,n=new Ut,s=new Ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ut){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ps(t,s.x,r.x,o.x,a.x),Ps(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ka=class extends ln{constructor(t=new Z,e=new Z,n=new Z,s=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Z){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ps(t,s.x,r.x,o.x,a.x),Ps(t,s.y,r.y,o.y,a.y),Ps(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vr=class extends ln{constructor(t=new Ut,e=new Ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ja=class extends ln{constructor(t=new Z,e=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hr=class extends ln{constructor(t=new Ut,e=new Ut,n=new Ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ut){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Rs(t,s.x,r.x,o.x),Rs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gr=class extends ln{constructor(t=new Z,e=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Z){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Rs(t,s.x,r.x,o.x),Rs(t,s.y,r.y,o.y),Rs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wr=class extends ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ut){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Hl(a,c.x,l.x,u.x,h.x),Hl(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ut().fromArray(s))}return this}},Xr=Object.freeze({__proto__:null,ArcCurve:Ja,CatmullRomCurve3:Mi,CubicBezierCurve:kr,CubicBezierCurve3:Ka,EllipseCurve:Fs,LineCurve:Vr,LineCurve3:ja,QuadraticBezierCurve:Hr,QuadraticBezierCurve3:Gr,SplineCurve:Wr}),Qa=class extends ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xr[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Xr[s.type]().fromJSON(s))}return this}},qr=class extends Qa{constructor(t){super(),this.type="Path",this.currentPoint=new Ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Vr(this.currentPoint.clone(),new Ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Hr(this.currentPoint.clone(),new Ut(t,e),new Ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new kr(this.currentPoint.clone(),new Ut(t,e),new Ut(n,s),new Ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Wr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Fs(t,e,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Os=class extends qr{constructor(t){super(t),this.uuid=hs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new qr().fromJSON(s))}return this}},n0={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=vh(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,h,p,f;if(n&&(r=a0(i,t,r,e)),i.length>80*e){a=l=i[0],c=u=i[1];for(let g=e;g<s;g+=e)h=i[g],p=i[g+1],h<a&&(a=h),p<c&&(c=p),h>l&&(l=h),p>u&&(u=p);f=Math.max(l-a,u-c),f=f!==0?32767/f:0}return zs(r,o,e,a,c,f,0),o}};function vh(i,t,e,n,s){let r,o;if(s===x0(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Gl(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Gl(r,i[r],i[r+1],o);return o&&eo(o,o.next)&&(ks(o),o=o.next),o}function Si(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(eo(e,e.next)||be(e.prev,e,e.next)===0)){if(ks(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function zs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&f0(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?s0(i,n,s,r):i0(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),ks(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=r0(Si(i),t,e),zs(i,t,e,n,s,r,2)):o===2&&o0(i,t,e,n,s,r):zs(Si(i),t,e,n,s,r,1);break}}}function i0(i){let t=i.prev,e=i,n=i.next;if(be(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=s<r?s<o?s:o:r<o?r:o,h=a<c?a<l?a:l:c<l?c:l,p=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=p&&g.y>=h&&g.y<=f&&Yi(s,a,r,c,o,l,g.x,g.y)&&be(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function s0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(be(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,p=o.y,f=a<c?a<l?a:l:c<l?c:l,g=u<h?u<p?u:p:h<p?h:p,y=a>c?a>l?a:l:c>l?c:l,m=u>h?u>p?u:p:h>p?h:p,d=tc(f,g,t,e,n),_=tc(y,m,t,e,n),v=i.prevZ,x=i.nextZ;for(;v&&v.z>=d&&x&&x.z<=_;){if(v.x>=f&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Yi(a,u,c,h,l,p,v.x,v.y)&&be(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=f&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Yi(a,u,c,h,l,p,x.x,x.y)&&be(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=d;){if(v.x>=f&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Yi(a,u,c,h,l,p,v.x,v.y)&&be(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=_;){if(x.x>=f&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Yi(a,u,c,h,l,p,x.x,x.y)&&be(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function r0(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!eo(s,r)&&xh(s,n,n.next,r)&&Bs(s,r)&&Bs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ks(n),ks(n.next),n=i=r),n=n.next}while(n!==i);return Si(n)}function o0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&m0(o,a)){let c=yh(o,a);o=Si(o,o.next),c=Si(c,c.next),zs(o,t,e,n,s,r,0),zs(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function a0(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=vh(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(p0(l));for(s.sort(c0),r=0;r<s.length;r++)e=l0(s[r],e);return e}function c0(i,t){return i.x-t.x}function l0(i,t){let e=h0(i,t);if(!e)return t;let n=yh(e,i);return Si(n,n.next),Si(e,e.next)}function h0(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let p=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>n&&(n=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,u=1/0,h;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Yi(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),Bs(e,i)&&(h<u||h===u&&(e.x>s.x||e.x===s.x&&u0(s,e)))&&(s=e,u=h)),e=e.next;while(e!==a);return s}function u0(i,t){return be(i.prev,i,t.prev)<0&&be(t.next,i,i.next)<0}function f0(i,t,e,n){let s=i;do s.z===0&&(s.z=tc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,d0(s)}function d0(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function tc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function p0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Yi(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function m0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!g0(i,t)&&(Bs(i,t)&&Bs(t,i)&&v0(i,t)&&(be(i.prev,i,t.prev)||be(i,t.prev,t))||eo(i,t)&&be(i.prev,i,i.next)>0&&be(t.prev,t,t.next)>0)}function be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function eo(i,t){return i.x===t.x&&i.y===t.y}function xh(i,t,e,n){let s=vr(be(i,t,e)),r=vr(be(i,t,n)),o=vr(be(e,n,i)),a=vr(be(e,n,t));return!!(s!==r&&o!==a||s===0&&gr(i,e,t)||r===0&&gr(i,n,t)||o===0&&gr(e,i,n)||a===0&&gr(e,t,n))}function gr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function vr(i){return i>0?1:i<0?-1:0}function g0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&xh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Bs(i,t){return be(i.prev,i,i.next)<0?be(i,t,i.next)>=0&&be(i,i.prev,t)>=0:be(i,t,i.prev)<0||be(i,i.next,t)<0}function v0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function yh(i,t){let e=new ec(i.i,i.x,i.y),n=new ec(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Gl(i,t,e,n){let s=new ec(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ks(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ec(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function x0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Is=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Wl(t),Xl(n,t);let o=t.length;e.forEach(Wl);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Xl(n,e[c]);let a=n0.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Wl(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Xl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Yr=class i extends Ue{constructor(t=new Os([new Ut(.5,.5),new Ut(-.5,.5),new Ut(-.5,-.5),new Ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Se(s,3)),this.setAttribute("uv",new Se(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:y0,v,x=!1,A,T,P,L;d&&(v=d.getSpacedPoints(u),x=!0,p=!1,A=d.computeFrenetFrames(u,!1),T=new Z,P=new Z,L=new Z),p||(m=0,f=0,g=0,y=0);let S=a.extractPoints(l),M=S.shape,E=S.holes;if(!Is.isClockWise(M)){M=M.reverse();for(let D=0,G=E.length;D<G;D++){let C=E[D];Is.isClockWise(C)&&(E[D]=C.reverse())}}let F=Is.triangulateShape(M,E),q=M;for(let D=0,G=E.length;D<G;D++){let C=E[D];M=M.concat(C)}function X(D,G,C){return G||console.error("THREE.ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(G,C)}let I=M.length,k=F.length;function U(D,G,C){let z,W,J,it=D.x-G.x,ut=D.y-G.y,Q=C.x-D.x,w=C.y-D.y,b=it*it+ut*ut,N=it*w-ut*Q;if(Math.abs(N)>Number.EPSILON){let V=Math.sqrt(b),tt=Math.sqrt(Q*Q+w*w),st=G.x-ut/V,Et=G.y+it/V,_t=C.x-w/tt,wt=C.y+Q/tt,$=((_t-st)*w-(wt-Et)*Q)/(it*w-ut*Q);z=st+it*$-D.x,W=Et+ut*$-D.y;let Y=z*z+W*W;if(Y<=2)return new Ut(z,W);J=Math.sqrt(Y/2)}else{let V=!1;it>Number.EPSILON?Q>Number.EPSILON&&(V=!0):it<-Number.EPSILON?Q<-Number.EPSILON&&(V=!0):Math.sign(ut)===Math.sign(w)&&(V=!0),V?(z=-ut,W=it,J=Math.sqrt(b)):(z=it,W=ut,J=Math.sqrt(b/2))}return new Ut(z/J,W/J)}let nt=[];for(let D=0,G=q.length,C=G-1,z=D+1;D<G;D++,C++,z++)C===G&&(C=0),z===G&&(z=0),nt[D]=U(q[D],q[C],q[z]);let rt=[],at,St=nt.concat();for(let D=0,G=E.length;D<G;D++){let C=E[D];at=[];for(let z=0,W=C.length,J=W-1,it=z+1;z<W;z++,J++,it++)J===W&&(J=0),it===W&&(it=0),at[z]=U(C[z],C[J],C[it]);rt.push(at),St=St.concat(at)}for(let D=0;D<m;D++){let G=D/m,C=f*Math.cos(G*Math.PI/2),z=g*Math.sin(G*Math.PI/2)+y;for(let W=0,J=q.length;W<J;W++){let it=X(q[W],nt[W],z);dt(it.x,it.y,-C)}for(let W=0,J=E.length;W<J;W++){let it=E[W];at=rt[W];for(let ut=0,Q=it.length;ut<Q;ut++){let w=X(it[ut],at[ut],z);dt(w.x,w.y,-C)}}}let yt=g+y;for(let D=0;D<I;D++){let G=p?X(M[D],St[D],yt):M[D];x?(P.copy(A.normals[0]).multiplyScalar(G.x),T.copy(A.binormals[0]).multiplyScalar(G.y),L.copy(v[0]).add(P).add(T),dt(L.x,L.y,L.z)):dt(G.x,G.y,0)}for(let D=1;D<=u;D++)for(let G=0;G<I;G++){let C=p?X(M[G],St[G],yt):M[G];x?(P.copy(A.normals[D]).multiplyScalar(C.x),T.copy(A.binormals[D]).multiplyScalar(C.y),L.copy(v[D]).add(P).add(T),dt(L.x,L.y,L.z)):dt(C.x,C.y,h/u*D)}for(let D=m-1;D>=0;D--){let G=D/m,C=f*Math.cos(G*Math.PI/2),z=g*Math.sin(G*Math.PI/2)+y;for(let W=0,J=q.length;W<J;W++){let it=X(q[W],nt[W],z);dt(it.x,it.y,h+C)}for(let W=0,J=E.length;W<J;W++){let it=E[W];at=rt[W];for(let ut=0,Q=it.length;ut<Q;ut++){let w=X(it[ut],at[ut],z);x?dt(w.x,w.y+v[u-1].y,v[u-1].x+C):dt(w.x,w.y,h+C)}}}B(),et();function B(){let D=s.length/3;if(p){let G=0,C=I*G;for(let z=0;z<k;z++){let W=F[z];bt(W[2]+C,W[1]+C,W[0]+C)}G=u+m*2,C=I*G;for(let z=0;z<k;z++){let W=F[z];bt(W[0]+C,W[1]+C,W[2]+C)}}else{for(let G=0;G<k;G++){let C=F[G];bt(C[2],C[1],C[0])}for(let G=0;G<k;G++){let C=F[G];bt(C[0]+I*u,C[1]+I*u,C[2]+I*u)}}n.addGroup(D,s.length/3-D,0)}function et(){let D=s.length/3,G=0;pt(q,G),G+=q.length;for(let C=0,z=E.length;C<z;C++){let W=E[C];pt(W,G),G+=W.length}n.addGroup(D,s.length/3-D,1)}function pt(D,G){let C=D.length;for(;--C>=0;){let z=C,W=C-1;W<0&&(W=D.length-1);for(let J=0,it=u+m*2;J<it;J++){let ut=I*J,Q=I*(J+1),w=G+z+ut,b=G+W+ut,N=G+W+Q,V=G+z+Q;Ft(w,b,N,V)}}}function dt(D,G,C){c.push(D),c.push(G),c.push(C)}function bt(D,G,C){Dt(D),Dt(G),Dt(C);let z=s.length/3,W=_.generateTopUV(n,s,z-3,z-2,z-1);Ot(W[0]),Ot(W[1]),Ot(W[2])}function Ft(D,G,C,z){Dt(D),Dt(G),Dt(z),Dt(G),Dt(C),Dt(z);let W=s.length/3,J=_.generateSideWallUV(n,s,W-6,W-3,W-2,W-1);Ot(J[0]),Ot(J[1]),Ot(J[3]),Ot(J[1]),Ot(J[2]),Ot(J[3])}function Dt(D){s.push(c[D*3+0]),s.push(c[D*3+1]),s.push(c[D*3+2])}function Ot(D){r.push(D.x),r.push(D.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return _0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Xr[s.type]().fromJSON(s)),new i(n,t.options)}},y0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new Ut(r,o),new Ut(a,c),new Ut(l,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],p=t[s*3],f=t[s*3+1],g=t[s*3+2],y=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Ut(o,1-c),new Ut(l,1-h),new Ut(p,1-g),new Ut(y,1-d)]:[new Ut(a,1-c),new Ut(u,1-h),new Ut(f,1-g),new Ut(m,1-d)]}};function _0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Zr=class i extends Ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new Z,p=new Z,f=[],g=[],y=[],m=[];for(let d=0;d<=n;d++){let _=[],v=d/n,x=0;d===0&&o===0?x=.5/e:d===n&&c===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){let T=A/e;h.x=-t*Math.cos(s+T*r)*Math.sin(o+v*a),h.y=t*Math.cos(o+v*a),h.z=t*Math.sin(s+T*r)*Math.sin(o+v*a),g.push(h.x,h.y,h.z),p.copy(h).normalize(),y.push(p.x,p.y,p.z),m.push(T+x,1-v),_.push(l++)}u.push(_)}for(let d=0;d<n;d++)for(let _=0;_<e;_++){let v=u[d][_+1],x=u[d][_],A=u[d+1][_],T=u[d+1][_+1];(d!==0||o>0)&&f.push(v,x,T),(d!==n-1||c<Math.PI)&&f.push(x,A,T)}this.setIndex(f),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(y,3)),this.setAttribute("uv",new Se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $r=class i extends Ue{constructor(t=new Gr(new Z(-1,-1,0),new Z(-1,1,0),new Z(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new Z,c=new Z,l=new Ut,u=new Z,h=[],p=[],f=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new Se(h,3)),this.setAttribute("normal",new Se(p,3)),this.setAttribute("uv",new Se(f,2));function y(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),_(),d()}function m(v){u=t.getPointAt(v/e,u);let x=o.normals[v],A=o.binormals[v];for(let T=0;T<=s;T++){let P=T/s*Math.PI*2,L=Math.sin(P),S=-Math.cos(P);c.x=S*x.x+L*A.x,c.y=S*x.y+L*A.y,c.z=S*x.z+L*A.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function d(){for(let v=1;v<=e;v++)for(let x=1;x<=s;x++){let A=(s+1)*(v-1)+(x-1),T=(s+1)*v+(x-1),P=(s+1)*v+x,L=(s+1)*(v-1)+x;g.push(A,T,L),g.push(T,P,L)}}function _(){for(let v=0;v<=e;v++)for(let x=0;x<=s;x++)l.x=v/e,l.y=x/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Xr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function xr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function b0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var as=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nc=class extends as{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qc,endingEnd:qc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yc:r=t,a=2*e-n;break;case Zc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Yc:o=t,c=2*n-e;break;case Zc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),y=g*g,m=y*g,d=-p*m+2*p*y-p*g,_=(1+p)*m+(-1.5-2*p)*y+(-.5+p)*g+1,v=(-1-f)*m+(1.5+f)*y+.5*g,x=f*m-f*y;for(let A=0;A!==a;++A)r[A]=d*o[u+A]+_*o[l+A]+v*o[c+A]+x*o[h+A];return r}},ic=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),h=1-u;for(let p=0;p!==a;++p)r[p]=o[l+p]*h+o[c+p]*u;return r}},sc=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Sn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xr(e,this.TimeBufferType),this.values=xr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:xr(t.times,Array),values:xr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case wr:e=this.InterpolantFactoryMethodDiscrete;break;case Ia:e=this.InterpolantFactoryMethodLinear;break;case po:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return Ia;case this.InterpolantFactoryMethodSmooth:return po}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&b0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===po,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*n,p=h-n,f=h+n;for(let g=0;g!==n;++g){let y=e[h+g];if(y!==e[p+g]||y!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,p=o*n;for(let f=0;f!==n;++f)e[p+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Ia;var wi=class extends Sn{constructor(t,e,n){super(t,e,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=wr;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var rc=class extends Sn{};rc.prototype.ValueTypeName="color";var oc=class extends Sn{};oc.prototype.ValueTypeName="number";var ac=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)ni.slerpFlat(r,0,o,l-a,o,l,c);return r}},Jr=class extends Sn{InterpolantFactoryMethodLinear(t){return new ac(this.times,this.values,this.getValueSize(),t)}};Jr.prototype.ValueTypeName="quaternion";Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends Sn{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=wr;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends Sn{};cc.prototype.ValueTypeName="vector";var lc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=l.length;h<p;h+=2){let f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},M0=new lc,hc=class{constructor(t){this.manager=t!==void 0?t:M0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};hc.DEFAULT_MATERIAL_NAME="__DEFAULT";var cs=class extends Ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Mc="\\[\\]\\.:\\/",S0=new RegExp("["+Mc+"]","g"),Sc="[^"+Mc+"]",w0="[^"+Mc.replace("\\.","")+"]",T0=/((?:WC+[\/:])*)/.source.replace("WC",Sc),A0=/(WCOD+)?/.source.replace("WCOD",w0),E0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sc),C0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sc),R0=new RegExp("^"+T0+A0+E0+C0+"$"),P0=["material","materials","bones","map"],uc=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(S0,"")}static parseTrackName(t){let e=R0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);P0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=uc;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fv=new Float32Array(1);var ql=new ge,Kr=class{constructor(t,e,n=0,s=1/0){this.ray=new Rr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Us,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ql.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ql),this}intersectObject(t,e=!0,n=[]){return fc(t,this,n,e),n.sort(Yl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)fc(t[s],this,n,e);return n.sort(Yl),n}};function Yl(i,t){return i.distance-t.distance}function fc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)fc(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dc);var{PI:I0,cos:_h,sin:bh,max:Mh,min:dv,sqrt:pv,abs:mv}=Math,hn=1220,Sh=380;function wh(i=0,t=0){let e=hn*_h(t);return{x:-e*bh(i),y:-hn*bh(t),z:Mh(54,e*_h(i))}}function Th(i,t){let{x:e,y:n,z:s}=t,r=Sh*.5,o=i.near/s;i.position.set(e,n,s),i.projectionMatrix.makePerspective((-r-e)*o,(r-e)*o,(r-n)*o,(-r-n)*o,i.near,i.far),i.projectionMatrixInverse.copy(i.projectionMatrix).invert()}function Ah(i,t){let e=new Path2D(i.querySelector("#broche-cloud").getAttribute("d")),n=new Image;n.onload=t,n.src=i.querySelector("#recto-sky").getAttribute("href");let s=[],r=7225,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let h=0;h<(i.dataset.no==="05"?295:112);h++)s.push([o()*1260-630,o()*574-287,200+o()*215,.31+o()*.95,.15+.65*o()]);let a=[[-149,59,212,5.5],[-168,18,125,3],[87,143,218,4.6],[167,-26,157,6.2],[151,-81,290,3.9],[-155,-91,249,4],[11,175,283,5.4],[211,63,241,4.2],[-247,59,259,3.8],[326,-20,341,5.2],[-344,101,338,5.2]];function c(h,p,f,g){let y=h.createRadialGradient(p,f,0,p,f,g*3);y.addColorStop(0,"#fff9d6ea"),y.addColorStop(.35,"#fad79939"),y.addColorStop(1,"#ffd89400"),h.fillStyle=y,h.fillRect(p-3*g,f-3*g,g*6,g*6),h.fillStyle="#ffefc7",h.save(),h.translate(p,f),h.beginPath(),h.moveTo(0,-g*1.45),h.quadraticCurveTo(.5,-.5,g,0),h.quadraticCurveTo(.5,.5,0,g*1.45),h.quadraticCurveTo(-.5,.5,-g,0),h.quadraticCurveTo(-.5,-.5,0,-g*1.45),h.fill(),h.restore()}let l=(h,p,f,g,y)=>{if(n.naturalWidth!==0){h.save(),h.translate(p,f);for(let m=-2;m<=2;m++)for(let d=-1;d<=1;d++){let _=p+m*g,v=f+d*y;_-g/2>380||_+g/2<20||v-y/2>456||v+y/2<98||(h.save(),h.translate(m*g,d*y),h.scale(m%2?-1:1,d?-1:1),h.drawImage(n,-g*.5-.4,-y*.5-.4,g+.8,y+.8),h.restore())}h.restore()}};function u(h,p,f,g,y,m){let d=h.createRadialGradient(p,f,0,p,f,g);d.addColorStop(0,"rgba(255,218,205,"+m+")"),d.addColorStop(.41,"rgba(255,196,219,"+m*.44+")"),d.addColorStop(1,"#dfbfff00"),h.save(),h.translate(0,f),h.scale(1,y/g),h.translate(0,-f),h.fillStyle=d,h.fillRect(p-g,f-g,g*2,g*2),h.restore()}return{art:n,compose(h,p,f,g,y){let{x:m,y:d,z:_}=f;function v(nt,rt,at){let St=_/(_+at);return[200+nt*St+m*(1-St),290-rt*St-d*(1-St),St]}let x=g/Sh;h.setTransform(x,0,0,x,-10*x,-100*x),h.clearRect(10,100,380,380),h.save(),h.clip(e);let[A,T,P]=v(0,0,35),L=new DOMMatrix().translate(A,T).scale(P).translate(-200,-290),S=new Path2D;S.addPath(e,L);let M=h.createLinearGradient(50+79*m/hn,100,365,438);[[0,"#f4dfcb"],[.24,"#b6a2ac"],[.42,"#eadfdc"],[.7,"#ccbace"],[1,"#e7d2c1"]].forEach(([nt,rt])=>M.addColorStop(nt,rt)),h.fillStyle=M,h.fillRect(9,96,382,388),h.lineJoin="round";let E=nt=>{let[rt,at,St]=v(0,0,nt),yt=new Path2D;return yt.addPath(e,new DOMMatrix().translate(rt,at).scale(St).translate(-200,-290)),yt};for(let[nt,rt,at]of[[8,"#9a849a42",1],[10,"#f7e3dfba",.61],[31,"#ecd5d5ad",.75],[34,"#d2bbc3",1.31]])h.strokeStyle=rt,h.lineWidth=at,h.stroke(E(nt));h.save(),h.clip(S),h.fillStyle="#20244c",h.fillRect(10,99,380,381);let[O,F,q]=v(0,9,305);l(h,O,F,575*q,575*q);for(let[nt,rt,at,St,yt]of s){let[B,et,pt]=v(nt,rt,at);B<30||B>370||et<100||et>452||(h.globalAlpha=yt,h.fillStyle="#fff6de",h.beginPath(),h.arc(B,et,Mh(.17,pt*St),0,2*I0),h.fill())}h.globalAlpha=1;for(let[nt,rt,at,St]of a){let[yt,B,et]=v(nt,rt,at);c(h,yt,B,et*St*.71)}let[X,I,k]=v(3,-144,157);u(h,X,I,144*k,35*k,.84);function U(nt,rt,at,St){let[yt,B,et]=v(nt.x,nt.y,-nt.z);h.save(),h.translate(yt,B),h.scale(et*rt,et*at);let pt=h.createRadialGradient(0,0,0,0,0,1);pt.addColorStop(0,"#251935"),pt.addColorStop(.42,"#44264591"),pt.addColorStop(1,"#5e425d00"),h.globalAlpha=St,h.fillStyle=pt,h.fillRect(-1,-1,2,2),h.restore()}for(let[nt,rt]of y.entries())U(rt,nt?46:100,nt?12:19,nt?.44:.52),U(rt,nt?27:71,nt?5:8,nt?.72:.54);h.save(),h.shadowColor="rgba(15,10,49,.39)",h.shadowBlur=10.5*x,h.shadowOffsetX=(3.2+13*m/hn)*x,h.shadowOffsetY=5.4*x,p&&h.drawImage(p,10,100,380,380),h.restore(),h.strokeStyle="#91758931",h.lineWidth=4,h.shadowColor="#947e9538",h.shadowBlur=11*x,h.shadowOffsetX=2*x,h.shadowOffsetY=4*x,h.stroke(S),h.restore(),h.strokeStyle="#bb9aa85c",h.lineWidth=1.08,h.stroke(S),h.strokeStyle="#86687619",h.lineWidth=4.4,h.stroke(e),_<280&&(h.fillStyle="rgba(20,17,34,"+.64*(280-_)/226+")",h.fillRect(10,100,380,380)),h.restore(),h.setTransform(1,0,0,1,0,0)}}}var ii=Math.PI/180,{sin:si,cos:Hs,max:Gs,min:Eh,abs:Tc,atan2:L0,sign:D0,tanh:Ac,exp:U0}=Math,fs=Number.isFinite;function N0({alpha:i,beta:t,gamma:e}){if(!fs(t)||!fs(e))return null;let n=fs(i)?i*ii:0,s=t*ii,r=e*ii,o=Hs(n),a=si(n),c=Hs(s),l=si(s),u=Hs(r),h=si(r);return[[o*u-a*l*h,a*u+o*l*h,-c*h],[-a*c,o*c,l],[o*h+a*l*u,a*h-o*l*u,c*u]]}var wc=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Ch=(i,t,e)=>[i*Hs(e*ii)-t*si(e*ii),i*si(e*ii)+t*Hs(e*ii)];function F0(i,t,e=0){let n=t[2],s=Gs(.15,wc(n,i[2])),[r,o]=Ch(wc(n,i[0]),wc(n,i[1]),e),a=(c,l)=>D0(c)*l*Ac(Gs(0,Tc(L0(c,s)/ii)-.48)*.83/l);return[a(r,16),a(o,10)]}function O0(i,t,e){let n=Gs(0,e)/1e3,s=n>.78?0:1.6*U0(-6.8*n)*si(20*n);return[i*s,t*s]}function Rh({button:i,label:t,status:e,available:n,wake:s,reduced:r,win:o=window,doc:a=document}){let c=o.screen?.orientation,l=()=>c?.angle??o.orientation??0,u=o.DeviceOrientationEvent,h=o.DeviceMotionEvent,p=typeof u?.requestPermission=="function"?u:h,f=!1,g=!1,y=!1,m=null,d=null,_=[0,0],v,x=-1e5,A=[0,0],T=l(),P=0,L=!1,S=()=>o.performance.now(),M=new URLSearchParams(o.location?.search||"").get("motion")==="demo",E=0,O=M||typeof p?.requestPermission=="function"||o.navigator.maxTouchPoints>0&&(/Mobile|iPhone|iPad|iPod|Android/i.test(o.navigator.userAgent)||o.matchMedia?.("(pointer: coarse)").matches);function F(B=""){e.textContent=B,e.hidden=!B,t.textContent=M?f?"\u505C\u6B62\u9884\u6F14":"\u4F53\u611F\u9884\u6F14":g?"\u7B49\u5F85\u6388\u6743":f?"\u4F53\u611F\u5DF2\u5F00":"\u5F00\u542F\u4F53\u611F",i.setAttribute("aria-pressed",String(f)),i.disabled=g}function q(){m=d=null,_=[0,0],x=-1e5,T=l()}function X(){m=d,_=[0,0],x=-1e5,s()}function I(){l()!==T&&(q(),s())}function k(B){let et=N0(B);if(!y||!et)return;I(),d=et,m||(m=et,o.clearTimeout(v),F(M?"\u6A21\u62DF\u624B\u673A\u503E\u659C\u4E0E\u8F7B\u6447":r()?"\u8F7B\u503E\u624B\u673A \xB7 \u53CC\u51FB\u6821\u51C6":"\u8F7B\u503E\u6216\u8F7B\u6447\u624B\u673A \xB7 \u53CC\u51FB\u6821\u51C6"));let pt=F0(m,et,T);Tc(pt[0]-_[0])+Tc(pt[1]-_[1])<.075&&(pt[0]||pt[1])||(_=pt,s())}function U(B){if(!y||!m||r())return;let et=B.acceleration,pt=S();if(!fs(et?.x)||!fs(et?.y)||pt-x<240)return;let[dt,bt]=Ch(et.x,et.y,T),Ft=fs(et.z)?et.z:0;Math.hypot(dt,bt,Ft)<2.15||(A=[-7.8*Ac(dt*.19),5.7*Ac((bt-.67*Ft)*.21)],x=pt,s())}function nt(){if(!y||!m)return[0,0];if(r())return[_[0]*.32,_[1]*.32];let[B,et]=O0(...A,S()-x);return[Gs(-19,Eh(19,_[0]+B)),Gs(-12,Eh(12,_[1]+et))]}function rt(){let B=S(),et=0;function pt(){if(!y)return;let dt=(S()-B)/1e3,bt=dt*Math.PI/3.2;k({beta:64+11.2*si(2*bt),gamma:23*si(bt),alpha:0}),Math.floor((dt+3.2)/6.4)>et&&(et++,U({acceleration:{x:7,y:-3,z:0}})),E=o.requestAnimationFrame(pt)}pt()}function at(){let B=f&&n()&&!L&&!a.hidden;B!==y&&(y=B,q(),o.clearTimeout(v),M?B?rt():o.cancelAnimationFrame(E):B?(o.addEventListener("deviceorientation",k),o.addEventListener("devicemotion",U),c?.addEventListener?.("change",I),o.addEventListener("orientationchange",I),v=o.setTimeout(()=>{!m&&y&&St("\u672A\u6536\u5230\u65B9\u5411\u6570\u636E\uFF0C\u4ECD\u53EF\u624B\u52A8\u7FFB\u5361\u3002\u8F7B\u70B9\u91CD\u8BD5\u3002")},4500)):(o.removeEventListener("deviceorientation",k),o.removeEventListener("devicemotion",U),c?.removeEventListener?.("change",I),o.removeEventListener("orientationchange",I)),s())}function St(B=""){P++,f=g=!1,at(),F(B),s()}async function yt(){if(g)return;if(f)return St();if(M){f=!0,at();return}if(!o.isSecureContext)return St("\u8BF7\u7528 Safari \u6253\u5F00 HTTPS \u9875\u9762\u3002\u5F53\u524D\u53EF\u624B\u52A8\u7FFB\u5361\u3002");if(!u&&!("ondeviceorientation"in o))return St("\u6B64\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u4F53\u611F\uFF0C\u4ECD\u53EF\u624B\u52A8\u7FFB\u5361\u3002");let B=++P;g=!0,F("\u8BF7\u5141\u8BB8\u8BBF\u95EE\u52A8\u4F5C\u4E0E\u65B9\u5411");try{let et=typeof p?.requestPermission=="function"?await p.requestPermission():"granted";if(B!==P)return;if(et!=="granted")return St("\u672A\u83B7\u6388\u6743\uFF0C\u8BF7\u5141\u8BB8\u7F51\u7AD9\u4F7F\u7528\u52A8\u4F5C\u4E0E\u65B9\u5411\u3002");g=!1,f=!0,F("\u63E1\u7A33\u624B\u673A\uFF0C\u6B63\u5728\u6821\u51C6\u2026"),at()}catch{B===P&&St("\u4F53\u611F\u672A\u80FD\u5F00\u542F\u3002\u53EF\u5728 Safari \u4E2D\u91CD\u8BD5\u6216\u624B\u52A8\u7FFB\u5361\u3002")}}if(i.hidden=!O,O){i.parentElement.classList.add("cc-mobile"),i.addEventListener("click",yt),M&&(F(),r()||yt()),a.addEventListener("visibilitychange",at);for(let B of["pagehide","beforeprint","pageshow","afterprint"])o.addEventListener(B,()=>{L=B==="pagehide"||B==="beforeprint",at()})}return{sync:at,stop:St,center:X,sample:nt,get active(){return y},detail(B){i.hidden=B||!O,e.hidden=B||!e.textContent,at()}}}var Ci=.74,Vn=400,Ei=580,Ec=6.5,ri=.225,Cc=Ci-ri,Rc=Cc*2+Math.PI*ri;function Pc(i,t){let e=Math.sin(i),n=Math.cos(i),s=Math.sin(t),r=Math.cos(t),o=1;for(let a of[-Vn/2,Vn/2])for(let c of[-Ei/2,Ei/2])for(let l of[-Ci,Ci]){let u=-a*e+l*n,h=hn/(hn-u*r+c*s);o=Math.max(o,Math.abs(a*n+l*e)*h/(Vn*.519),Math.abs(c*r+u*s)*h/(Ei*.512))}return 1/o}function z0(){let i=[],t=[],e=[],n=[],s=[];for(let u=0;u<4;u++){let h=(u===0||u===3?1:-1)*(Vn/2-Ec),p=(u<2?1:-1)*(Ei/2-Ec);for(let f=0;f<=16;f++){let g=(u+f/16)*Math.PI/2;s.push([h,p,Math.cos(g),Math.sin(g)])}}let r=s.length;function o(u,h,p){let f=Math.cos(u),g=Math.sin(u),y=Ec-ri+ri*f,m=i.length/3;for(let[d,_,v,x]of s)i.push(d+y*v,_+y*x,h+ri*g),t.push(f*v,f*x,g),e.push(v,x,p/Rc);if(m>0)for(let d=0;d<r;d++){let _=m+d,v=m+(d+1)%r;n.push(_-r,v-r,_,v-r,v,_)}}let a=12;for(let u=0;u<=a;u++){let h=(u/a-1)*Math.PI/2;o(h,-Cc,(h+Math.PI/2)*ri)}for(let u=0;u<=a;u++){let h=u/a*Math.PI/2;o(h,Cc,Rc-ri*(Math.PI/2-h))}let c=i.length/3-r;for(let u of[-1,1]){let h=i.length/3;i.push(0,0,u*Ci),t.push(0,0,u),e.push(0,0,u>0?1:0);for(let p=0;p<r;p++){let f=(p+1)%r;u>0?n.push(h,c+p,c+f):n.push(h,f,p)}}let l=new Ue;for(let[u,h]of[["position",i],["normal",t],["trim",e]])l.setAttribute(u,new Se(h,3));return l.setIndex(n),l.computeBoundingSphere(),l}var B0=`
attribute vec3 trim;
varying vec3 base, localN, edge;
varying vec3 vNormal, vToEye;
void main(){
  base=position;localN=normal;edge=trim;
  vec4 eye=modelViewMatrix*vec4(position,1.);
  vToEye=-eye.xyz;
  vNormal=normalMatrix*normal;
  gl_Position=projectionMatrix*eye;
}`,k0=`
uniform sampler2D recto, verso, inlay, figure, highlights;
uniform vec2 parallax;
uniform float turn;
uniform sampler2D plush;
uniform float moving;
uniform vec2 sweep;
vec3 paperInk(sampler2D layer,vec2 uv){
  vec4 ink=texture2D(layer,uv);
  return mix(vec3(.996,.979,.954),ink.rgb,ink.a);
}
vec3 foil(vec3 col,vec2 uv){
  if(moving<.01)return col;
  vec4 metal=texture2D(highlights,uv);
  float dx=uv.x-.5+(uv.y-.5)*.39-.71*sin(2.6*sweep.x+sweep.y*1.68);
  float gleam=exp(-dx*dx*52.)+.38*exp(-dx*dx*620.);
  return col+(1.-col)*metal.rgb*metal.a*min(1.,gleam)*.96;
}

varying vec3 base,localN,edge,vNormal,vToEye;
const vec2 size=vec2(400.,580.);
const float foldLength=${Rc.toFixed(6)};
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
 vec3 ink=paperInk(verso,uvB);
 vec3 ivory=paperInk(recto,uvF);
 float roll=smoothstep(.0,.07,t)*(1.-smoothstep(.925,1.,t));
 float border=smoothstep(.0,.08,side);
 float feature=max(roll,border);
 vec3 outColor;
 if(t>=.99998){
    vec2 decal=(base.xy/380.)+.5;
    vec4 cut=texture2D(figure,decal);
    if(all(greaterThan(decal,vec2(.001)))&&all(lessThan(decal,vec2(.999)))){
      vec4 model=texture2D(plush,decal);
      float ao=texture2D(plush,decal+vec2(-.009,.017)).a;
      cut.rgb=model.rgb+(1.-model.a)*cut.rgb*(1.-.14*ao);
    }else cut=vec4(0.);
    vec4 enamel=texture2D(inlay,uvF+parallax);
    // A broad, low-contrast satin reflection on the cotton alone.
    // Keep the window, lettering and the separate enamel highlights clear.
    float fibre=smoothstep(.68,.92,min(ivory.r,min(ivory.g,ivory.b)));
    float flow=reflection.x-.52*reflection.y+.0019*base.x-.0003*base.y;
    vec3 pearl=vec3(.043,.019,.006)*light((flow+.41)/.29)
              +vec3(.005,.021,.046)*light((flow-.49)/.36);
    ivory+=fibre*(pearl-.012)*(.4+.6*smoothstep(.04,.58,abs(reflection.x)));
    outColor=over(over(ivory,cut),enamel);
    outColor=foil(outColor,uvF);
 }else if(t<.00002){
    outColor=foil(ink,uvB);
 }else{
    // The night ink is carried over the edge of the backing. At this
    // thickness the fibres read as a single satin cut, without a separate trim.
    float d=base.y-.39*base.x;
    float grain=noise21(floor(vec2(d*6.5,t*10.)))-.5;
    float fine=1.-smoothstep(.15,.8,fwidth(d));
    vec3 core=mix(ink,vec3(.974,.907,.84),.7);
    vec3 fibre=mix(core,ivory,.46);
    vec3 cut=core;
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
}`;async function V0(i,t){let e=i.cloneNode(!0),n=Math.round(t*Ei/Vn);e.setAttribute("width",t),e.setAttribute("height",n);let s=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(e)],{type:"image/svg+xml;charset=utf-8"}));try{let r=new Image;r.src=s,await r.decode();let o=document.createElement("canvas");return o.width=t,o.height=n,o.getContext("2d").drawImage(r,0,0,t,n),o}finally{URL.revokeObjectURL(s)}}function Ws(i,t=!1){let e=new Br(i);return e.generateMipmaps=!t,e.magFilter=tn,e.minFilter=t?tn:Kl,e.anisotropy=t?1:4,e}async function Ph(i,t,e){let n=i.querySelector(".volume"),s,r=matchMedia("(pointer:coarse)").matches,o=i.querySelector("#cc-front"),a=i.querySelector("#cc-back"),c=i.querySelector("#portrait"),[l,u,h]=await Promise.all([o.querySelector("svg"),a.querySelector("svg"),i.querySelector(".setting")].map(X=>V0(X,r?1e3:1320))),p=c.hidden?i.querySelector("#archival"):c;if(!p)return null;p.tagName==="IMG"&&await p.decode();let f=i.foilSheets.map(X=>Ws(X,!0)),g=!1,y=()=>{g=!0,i.classList.remove("bound","macro"),e();let X=document.getElementById("inspect-edge");X&&(X.hidden=!0)};if(n.addEventListener("webglcontextlost",y),s=i.engine,!s)return null;s.debug&&(s.debug.onShaderError=(X,I,k,U)=>{console.error("Card edge",X.getShaderInfoLog(k),X.getShaderInfoLog(U),X.getProgramInfoLog(I)),y()}),s.setClearColor(0,0);let m=new os,d=new De(32,1,1,2600),_=X=>({value:X}),v={plush:_(null),moving:_(0),sweep:_(new Ut),recto:_(Ws(l)),verso:_(Ws(u)),inlay:_(Ws(h)),figure:_(null),highlights:_(f[0]),parallax:_(new Ut),turn:_(0)},x=new Ne({uniforms:v,vertexShader:B0,fragmentShader:k0}),A=new Ie(z0(),x);m.add(A),d.position.z=hn;let T=new Map,P=!0,L=!0;function S(){let X=c.hidden?i.querySelector("#archival"):c;if(!X||!X.width||!X.height)return;let I=X===c?X.width+"x"+X.height:"archive",k=T.get(I);k?(P||k!==v.figure.value)&&(k.needsUpdate=!0):(k=Ws(X,X.width<=500),T.set(I,k)),v.figure.value=k,P=!1}function M(X,I,k,U=!1,nt=0,rt=!1,at=null){if(g||!i.plush||document.body.classList.contains("solo"))return;let St=i.cachedW||i.clientWidth;if(!St&&!at)return;let yt=i.cachedH||i.clientHeight,B=Math.cos(X)<0,et=Math.min(r?1.7:1.85,Math.max(1.55,devicePixelRatio||1)),pt=U?400:496,dt=U?580:754,bt=at?at[0]:Math.round(St*et*pt/Vn),Ft=at?at[1]:Math.round(yt*et*dt/Ei);(n.width!==bt||n.height!==Ft)&&s.setSize(bt,Ft,!1);let Dt=f[B?1:0];Dt.userData.revision!==Dt.image.revision&&(Dt.needsUpdate=!0,Dt.userData.revision=Dt.image.revision),v.highlights.value=Dt,v.plush.value=i.plush,v.moving.value=i.illumination||0,v.sweep.value.set((B?-1:1)*Math.sin(X),Math.sin(I)),S(),v.turn.value=X,v.parallax.value.set(-Math.sin(X)*1.8/400,-Math.sin(I)*1.4/580),A.rotation.set(-I,X,0,"XYZ"),d.rotation.z=U?-.12:0,d.updateMatrixWorld(),A.updateMatrixWorld();let Ot=0,D=0,G=U?3:Pc(X,I);if(U){let J=new Z(Math.sin(X)>0?-Vn/2:Vn/2,nt,0).applyMatrix4(A.matrixWorld).applyMatrix4(d.matrixWorldInverse),it=-hn/J.z;Ot=J.x*it,D=J.y*it}let C=d.near/hn,z=pt/(2*G),W=dt/(2*G);if(d.projectionMatrix.makePerspective((Ot-z)*C,(Ot+z)*C,(D+W)*C,(D-W)*C,d.near,d.far),d.projectionMatrixInverse.copy(d.projectionMatrix).invert(),s.render(m,d),L&&!g){L=!1,i.classList.add("bound");let J=document.getElementById("inspect-edge");J&&(J.hidden=!1)}}let E=new Kr,O=new ge,F=new Z;function q(X,I){let k=n.getBoundingClientRect();if(!k.width||!k.height)return null;E.setFromCamera({x:2*(X-k.left)/k.width-1,y:1-2*(I-k.top)/k.height},d);let U=E.ray.applyMatrix4(O.copy(A.matrixWorld).invert());return U.direction.z>=-1e-5?null:(U.at((Ci-U.origin.z)/U.direction.z,F),[Vn/2+F.x,Ei/2-F.y])}return{draw:M,paperPoint:q,refresh(){P=!0,t()},flag(){P=!0}}}function Ih(i,t,e,n){let s=t?24:455,r=t?124:102,o=document.createElement("canvas");o.width=Math.round(400*n),o.height=Math.round(r*n);let a=o.getContext("2d");a.setTransform(o.width/400,0,0,o.height/r,0,-s*o.height/r),a.fillStyle=a.strokeStyle="white",a.lineJoin="round";let c=t?e?["name","anni"]:["maison","salon"]:e?["title","number"]:["kanji","zh","line","edition"];for(let l of i.querySelectorAll("g[data-foil]")){let u=l.dataset.foil;if(!c.includes(u)||l.getAttribute("fill")==="white")continue;let h={maison:.79,salon:.75,kanji:.63,edition:.5,zh:.49,line:.415,name:.98,anni:.95,title:.67,number:.76}[u];for(let p of l.querySelectorAll("path")){let f=new Path2D(p.getAttribute("d"));a.save();for(let g of[l,p]){let y=g.transform.baseVal;for(let m=0;m<y.numberOfItems;m++){let{a:d,b:_,c:v,d:x,e:A,f:T}=y.getItem(m).matrix;a.transform(d,_,v,x,A,T)}}a.globalAlpha=h,a.fill(f),e&&t?(a.globalAlpha=.31,a.lineWidth=u==="name"?2.4:3.5,a.stroke(f)):(a.globalAlpha=.32*h,a.lineWidth=1,a.stroke(f)),a.restore()}}if(e&&!t){a.globalAlpha=.87,a.lineWidth=1.03,a.setLineDash([4,5]),a.lineCap="round",a.stroke(new Path2D("M29 521H371")),a.setLineDash([]);let l=i.querySelector('[id$="-paper-tag"]>g:last-of-type path');l&&!l.closest("[data-foil]")&&a.fill(new Path2D(l.getAttribute("d")))}return{mask:o,y0:s,h:r}}var H0=["M25.8 19.8C24 12.2 12 15 5.4 23.5C-1.1 32 2.3 38.7 9 36.9C14 35.5 18.2 30.9 20.7 27.6C17 36.5 21.4 39.5 29 35.1C32.7 32.9 35.8 29.9 38.5 26.4L37.3 25.6C33.4 30.1 27.8 34.7 25.9 33.9C23.4 32.7 29.2 22.7 32.7 16.8L43.2 0.6L36.1 2.1ZM24.3 20.3C23.2 16 17.2 17.2 11.4 25.3C5 34.3 8.4 38 16.8 29.9C20.4 26.6 22.6 23.3 24.3 20.3Z","M33.1 30.5C37.9 24.6 41.5 16.5 46.8 15.6C50.8 14.9 52.4 17.6 50 21.6C47 27 41.6 34 44.7 34.3C48.9 34.6 56.7 25.6 62.8 16.4L69.3 15.7L58.3 33.6C62.8 32.3 68.7 28.6 73.1 24.7L74.1 25.9C69.1 30.6 62.8 34.1 56.9 36.2C48.9 48.7 41.2 53.8 33.8 52.2C26.4 50.6 30.4 40.7 50.7 35.7L55.2 28.8C50.4 34.2 46.6 36.8 42.6 36.7C36.8 36.6 36.3 32.8 41.4 25.3C46.7 17.6 45.7 16.3 41.6 21C39.3 23.6 36.4 28.8 34.2 31.6ZM49.1 38.1C36.3 41.8 28.7 50.4 35.2 50.7C39.8 50.9 44.4 45.6 49.1 38.1Z","M68.1 30.8L67 29.8C72.2 24.5 74.9 20.7 77.4 16.5L84.2 15.8C80.5 21.1 72.2 33.5 76.2 34.1C80.1 34.7 86.7 29.4 91.1 24.3L92.3 25.3C87.1 31.4 79.8 37.1 73.7 36.8C68 36.4 68.2 32.5 71.9 26.6Z","M86.8 4.4Q86.6 8.2 90.4 9.2Q86.1 10.2 83.3 14Q83.2 10.7 79.7 9.2Q83.1 8.5 86.8 4.4Z","M96.3 14.1L96 12.6C103.1 10.4 108.5 7.6 113.9 4.5L116.5 4.5L101.1 32.3Q100 34.4 108.8 34.6L108.1 36L84.1 36L85 34.5Q92.7 34 94.5 31.1L106.8 10.1Z","M50 46Q79 35 111.2 42C119.6 43.8 124.9 43 130.2 40.2C124.8 45.9 117.6 46.1 109.2 44.8C90.4 41.4 72.1 40.1 50 46Z","M130 23.9Q130.8 32.4 138.3 33Q131.2 34 129.6 41Q128.9 34 122 33Q128.9 32.5 130 23.9Z","M138.4 20.4L139.6 23L142.1 24.1L139.5 25L138.5 27.6L137.5 25L134.9 24.1L137.5 23Z"],G0=i=>i?[300,531.5,.447]:[179.3,553.65,.37];function Lh(){let i=H0.map(t=>new Path2D(t));return(t,e,n,s,r)=>{let[o,a,c]=G0(e),l=1.03*n+(e?.89:0)+(e?-1:1)*s*9+r*4,u=70+103*Math.sin(l);if(u<-28||u>169)return;t.save(),t.translate(o,a),t.scale(c,c);let h=16+s*18,p=t.createLinearGradient(u-39,25-h,u+39,25+h);for(let[f,g]of[[0,0],[.2,.065],[.4,.43],[.5,.94],[.6,.43],[.8,.065],[1,0]])p.addColorStop(f,"rgba(255,255,255,"+g+")");t.globalAlpha=.92,t.fillStyle=t.strokeStyle=p,t.lineWidth=.52,t.lineJoin="round";for(let f of i)t.fill(f,"evenodd"),t.stroke(f);t.restore()}}var{sin:wv,cos:Tv,abs:Av,PI:W0,exp:Ev}=Math,Dh=i=>Math.min(1,Math.max(0,i));var Uh=[[19,19,.55],[381,19,.55],[381,561,.55],[19,561,.55]];function X0(i,t,e,n,s,r=!1,o=0){if(s<.044)return;i.save(),i.translate(t,e),i.rotate(o),i.scale(n,n);let a=i.createRadialGradient(0,0,.1,0,0,21);a.addColorStop(0,"#fff"),a.addColorStop(.09,r?"#e4f4ffea":"#fff7cee3"),a.addColorStop(.29,r?"#b1dcff6e":"#ffca7d69"),a.addColorStop(1,r?"#a4d4ff00":"#ffbf7b00"),i.globalAlpha=Dh(s),i.fillStyle=a,i.fillRect(-22,-22,44,44),i.globalAlpha=Dh(s*1.53),i.fillStyle="#fffef4";for(let c=0;c<8;c++){i.rotate(W0/4);let l=c%2?1.18:.56,u=(c%2?c%4===3?10:14:5.7)*(.48+s*.74);i.beginPath(),i.moveTo(-l,0),i.quadraticCurveTo(-.39,-1.5,0,-u),i.quadraticCurveTo(.39,-1.5,l,0),i.fill()}i.restore()}function Ic(i){let t=Lh(),[e,n]=Array.from(i.querySelectorAll(".spark")).map(h=>{let p=Math.min(devicePixelRatio||1,1.3);h.width=Math.round(400*p),h.height=Math.round(580*p);let f=h.getContext("2d");return f.setTransform(h.width/400,0,0,h.height/580,0,0),f}),s=i.querySelector("#broche-cloud"),r=new Path2D(s.getAttribute("d")),o=new Path2D;o.rect(0,0,400,580),o.addPath(r);let a=Array.from({length:123},(h,p)=>s.getPointAtLength(s.getTotalLength()*p/123)),l=[...[...i.querySelectorAll(".setting [data-glint]")].map(h=>h.dataset.glint.split(",").map(Number)),...Uh],u=Array.from(i.querySelectorAll("#cc-back [data-twinkle]"),h=>h.getAttribute("data-twinkle").split(",").map(Number));return i.foilSheets=[e,n].map((h,p)=>{let f=document.createElement("canvas");f.width=h.canvas.width,f.height=h.canvas.height;let g=f.getContext("2d");g.setTransform(f.width/400,0,0,f.height/580,0,0),g.strokeStyle="#fff3cc",g.fillStyle="#fff",g.lineWidth=1.2;let y=i.querySelector(p?"#cc-back>svg":"#cc-front>svg");for(let d of[!0,!1]){let{mask:_,y0:v,h:x}=Ih(y,d,p,f.width/400);g.drawImage(_,0,v,400,x)}let m=y.querySelector("[data-watermark]");if(m){g.save();for(let d of Array.from(m.transform.baseVal)){let _=d.matrix;g.transform(_.a,_.b,_.c,_.d,_.e,_.f)}for(let d of m.querySelectorAll("path"))g.fill(new Path2D(d.getAttribute("d")),"evenodd");g.restore()}g.beginPath(),g.roundRect(13,13,374,554,20),g.stroke(),p||(g.lineWidth=2,g.stroke(r));for(let[d,_,v]of p?u.concat(Uh):l)X0(g,d,_,v,1,!1,.1);return f}),(h,p,f,g,y)=>{i.illumination=y<0?0:1}}var{min:io,max:so,abs:Fe,sin:Lc,cos:no,PI:ro}=Math,un=ro/180,oi=(i,t=-1,e=1)=>io(e,so(t,i));function Nh({card:i,dlg:t,show:e,project:n,reset:s,restore:r,rotate:o,ready:a}){let c=i.querySelector(".sheet"),l=i.querySelector(".shade"),u=i.querySelector("#cc-front"),h=i.querySelector("#cc-back"),p=i.querySelector(".setting"),f=matchMedia("(prefers-reduced-motion: reduce)"),g=0,y=0,m=0,d=0,_=0,v=null,x=null,A=!1,T=0,P=0,L,S=-200,M=-200,E=!0,O=!1,F=()=>{!T&&!document.hidden&&O&&(!t||t.open)&&(T=requestAnimationFrame(V))},q=null,X=!1,I=!1,k=104,U=0,nt=!1,rt,at=$=>document.getElementById($),St=at("inspect-edge"),yt=at("edge-angle"),B=Rh({button:at("cc-motion"),label:at("cc-motion").querySelector("span"),status:at("cc-motion-status"),available:()=>O&&!I&&(!t||t.open),wake:F,reduced:()=>f.matches}),et=()=>at("cc-hint"),pt=i.getAttribute("aria-label"),dt=i.querySelector("#broche-cloud"),bt=new Path2D(dt.getAttribute("d")),Ft=document.createElement("canvas").getContext("2d"),Dt=null;function Ot($){if(!a()||A||I||x)return!1;let Y;if(q&&i.classList.contains("bound"))Y=q.paperPoint($.clientX,$.clientY);else{let mt=dt.getScreenCTM();if(mt){let Mt=new DOMPoint($.clientX,$.clientY).matrixTransform(mt.inverse());Y=[Mt.x,Mt.y]}else{let Mt=i.getBoundingClientRect();Y=[400*($.clientX-Mt.left)/Mt.width,580*($.clientY-Mt.top)/Mt.height]}}return!!Y&&Ft.isPointInPath(bt,...Y)}function D(){B.center(),Dt=x=v=null,y=g=m=d=_=0,it(!1,!0),a()&&r(),!t&&location.hash==="#illustration"&&history.replaceState(history.state,"",location.pathname+location.search),C()}function G($,Y){let mt=Dt,Mt=$.timeStamp;if(Mt-Y.down>400)return Dt=null,!1;let ft=$.pointerType==="touch"?26:11;return mt&&mt.kind===$.pointerType&&Mt-mt.t<360&&Math.hypot($.clientX-mt.x,$.clientY-mt.y)<=ft?(D(),!0):(Dt={t:Mt,x:$.clientX,y:$.clientY,kind:$.pointerType},!1)}function C(){E=!0,F()}function z(){X||(X=!0,Ph(i,C,()=>{q=null,J(!1)}).then($=>{q=$,q&&(i.boundScene=!0,s()),q&&(location.hash==="#edge"&&!t?J(!0):C())}).catch($=>console.warn("\u5361\u8FB9\u6682\u7528\u7EB8\u5F20\u9884\u89C8",$.message)))}function W($){k=oi(Math.round($*2)/2,39,141),yt.value=String(k),yt.setAttribute("aria-valuetext",k+" \u5EA6"),C()}function J($){$&&!q||$===I||($&&(nt=A),I=$,B.detail(I),rt=v=x=Dt=null,m=d=_=0,U=0,i.classList.remove("toy-hit"),i.classList.toggle("macro",I),at("cc-switch").hidden=I,at("edge-ui").hidden=!I,St.setAttribute("aria-pressed",String(I)),i.setAttribute("aria-label",I?"\u5361\u8FB9\u7279\u5199\u3002\u5DE6\u53F3\u952E\u6539\u53D8\u89D2\u5EA6\uFF0C\u4E0A\u4E0B\u952E\u67E5\u770B\u5706\u89D2\uFF0C\u6309 Esc \u8FD4\u56DE\u6574\u5361\u3002":pt),!t&&!I&&location.hash==="#edge"&&history.replaceState(history.state,"",location.pathname+location.search+(nt?"#illustration":"")),I?(W(nt?129:121),et()&&(et().textContent="3\xD7\u3000\xB7\u3000\u5DE6\u53F3\u8F6C\u52A8\u3000\xB7\u3000\u4E0A\u4E0B\u770B\u5706\u89D2")):(y=g=nt?180:0,it(nt,!0),a()&&s()),C())}St.onclick=()=>J(!I),at("edge-exit").onclick=()=>J(!1),at("edge-mid").onclick=()=>{U=0,W(90)},yt.oninput=()=>W(Number(yt.value));let it=($,Y=!1)=>{(A!==$||Y)&&(A=$,u.setAttribute("aria-hidden",String(A)),h.setAttribute("aria-hidden",String(!A)),e(A))},ut=0,Q=0,w=!1,b=0;function N($,Y=!1){let mt=I?k:y,Mt=Math.abs(mt-ut)+Math.abs(m-Q),ft=!f.matches&&!Y&&Mt>(B.active&&!v&&!x?.07:.018);ut=mt,Q=m;function Tt(gt,Pt,ht){!ft&&!w&&S>=0||(w=ft,L(gt,1.5+Pt*2.7+ht*.7,Pt,ht,ft?io(1,Fe(Pt)*4+Fe(ht)*6):-1),S=$)}if(z(),I){let gt=k*un;k<90&&n(gt,0,!0),L||(L=Ic(i)),Tt(k>90,Math.sin(gt),0),q.draw(gt,0,$,!0,U,f.matches);return}let Ht=no(y*un),xt=Lc(y*un),Yt=Lc(m*un),H=A?-xt:xt,vt=Pc(y*un,m*un);q||(c.style.transform=`scale(${vt}) rotateX(${m}deg) rotateY(${y}deg)`);let ot=(i.cachedW||i.clientWidth)/400;q||i.style.setProperty("--distance",ot*hn+"px"),q||i.style.setProperty("--leaf-half",ot*Ci+"px"),l.style.transform=`translate(${ot*(3+5*H)}px,${ot*(9+5*Fe(xt))}px) scale(${so(.004,Fe(Ht)**.92)*vt},${vt})`,l.style.opacity=1-.88*Fe(xt),A||(q||(p.style.transform=`translate(${ot*1.8*H}px,${-ot*1.4*Yt}px)`),!v?.model&&(Y||!x?.click&&Fe(xt)<.53&&$-M>22)&&(n(Math.atan2(xt,Ht),m*un,Y),M=$)),L||(L=Ic(i)),Tt(A,H,Yt),q?.draw(y*un,m*un,$,!1,0,f.matches)}function V($){if(T=0,!O||document.hidden||t&&!t.open)return;if($+.35<b){F();return}b=Math.max(b,$-10.4)+1e3/90;let Y=E,mt=!1;if(E=!1,I){(Y||w)&&N($),(w||E)&&F();return}let Mt=io(64,so(1,$-P));if(P=$,x){let ft=oi(($-x.at)/x.ms,0,1),Tt=x.click?ft*ft*(3-2*ft):1-(1-ft)**3;y=x.from+(g-x.from)*Tt,m=x.pitch*(1-Tt)+Lc(ro*ft)*(x.click?3:1.2),ft===1&&(x=null,y=g=g%360,m=0,mt=!0),Y=!0}else if(v)Y&&(y=v.angle,m=v.pitch,v.model&&v.moved&&v.to!==v.px&&(o((v.to-v.px)*ro*1.68/v.w,!1),v.px=v.to));else{let ft=f.matches?1:1-Math.exp(-Mt*(B.active?.021:.015)),[Tt,Ht]=B.sample(),xt=g+(B.active?Tt:d),Yt=B.active?Ht:_,H=xt-y,vt=Yt-m;Fe(H)+Fe(vt)>.027?(y+=H*ft,m+=vt*ft,Y=!0):(y!==xt||m!==Yt)&&(y=xt,m=Yt,Y=mt=!0)}Y?(it(no(y*un)<0),N($,mt)):w&&N($),(x||E||w||Y&&!v&&!mt)&&F()}function tt($,Y){let mt=Fe($-y);d=_=0,v=null,g=$,f.matches||mt<.28?(x=null,y=g,m=0,it(no(y*un)<0),E=!0,a()&&s()):x={from:y,at:performance.now(),pitch:m,click:Y,ms:Y?685:io(486,204+mt*1.89)},F()}function st($,Y=!0,mt=-1){Dt=null,i.classList.remove("toy-hit"),I&&J(!1);let Mt=$?180:0;if(!Y){y=g=Mt,m=d=_=0,x=v=null,it($,!0),E=!0,F();return}let ft=Mt+Math.round((y-Mt)/360)*360;Fe(ft-y)>159&&Math.sign(ft-y)!==mt&&(ft+=mt*360),tt(ft,!0)}function Et($,Y=!1){if(I){rt=null;return}if(!v||v.id!==$.pointerId)return;let mt=v;if(v=null,Y||_t($,mt),Y||mt.moved)Dt=null;else if(G($,mt))return;if(mt.model){mt.moved&&o(Y?0:(mt.to-mt.px)*ro*1.68/mt.w,!0),($.pointerType!=="mouse"||Y||!Ot($))&&i.classList.remove("toy-hit"),C();return}if(!mt.moved&&!mt.interrupted){F();return}y=mt.angle,m=mt.pitch;let Mt=y-mt.anchor,ft=performance.now()-mt.last<130&&Fe(mt.speed)>.54&&Fe(Mt)>25&&mt.speed*Mt>0,Tt=!Y&&(ft||Fe(Mt)>=89.98);tt(mt.anchor+(Tt?Math.sign(Mt)*180:0),!1)}function _t($,Y){let mt=$.clientX-Y.x,Mt=$.clientY-Y.y,ft=performance.now(),Tt=$.clientX-Y.px;if((Fe(mt)>Y.slop||Fe(Mt)>Y.slop)&&(Y.moved=!0),!!Y.moved){if(Y.model){Y.to=$.clientX;return}Fe(Tt)>.5&&(Y.speed=Tt/so(ft-Y.last,10),Y.last=ft,Y.px=$.clientX),Y.angle=Y.anchor+oi(Y.orig-Y.anchor+mt/Y.w*198,-180,180),Y.pitch=f.matches?0:oi(Y.origTip-Mt/Y.w*35,-14,14)}}i.addEventListener("pointerdown",$=>{if(!$.isPrimary||$.button!==0)return;if(I){rt={x:$.clientX,y:$.clientY,a:k,h:U,id:$.pointerId},i.setPointerCapture($.pointerId);return}let Y=Ot($),mt=!!x;i.classList.toggle("toy-hit",Y),Y||(d=_=0),x=null,v={id:$.pointerId,model:Y,interrupted:mt,down:$.timeStamp,slop:$.pointerType==="touch"?6:3,x:$.clientX,y:$.clientY,px:$.clientX,to:$.clientX,w:i.clientWidth,last:performance.now(),speed:0,anchor:Math.round(y/180)*180,orig:y,origTip:m,angle:y,pitch:m,moved:!1},i.setPointerCapture($.pointerId),F()}),i.addEventListener("pointermove",$=>{if(I){rt?.id===$.pointerId&&(U=oi(rt.h+($.clientY-rt.y)*690/i.clientHeight,-278,278),W(rt.a+($.clientX-rt.x)*131/i.clientWidth));return}if(v&&v.id===$.pointerId){_t($,v),E=!0,F();return}if(!v&&!x&&$.pointerType==="mouse"){if(i.classList.toggle("toy-hit",Ot($)),f.matches)return;let Y=i.getBoundingClientRect();d=oi(($.clientX-Y.left)/Y.width-.5,-.5,.5)*37,_=oi(.5-($.clientY-Y.top)/Y.height,-.5,.5)*18.8,F()}}),i.addEventListener("pointerleave",()=>{i.classList.remove("toy-hit"),d=_=0,F()}),i.addEventListener("pointerup",$=>Et($));for(let $ of["pointercancel","lostpointercapture"])i.addEventListener($,Y=>Et(Y,!0));i.addEventListener("dragstart",$=>$.preventDefault()),i.addEventListener("keydown",$=>{if(!($.metaKey||$.ctrlKey||$.altKey)){if(I){let Y={ArrowLeft:-2,ArrowRight:2,ArrowUp:1,ArrowDown:-1}[$.key];$.key==="Escape"&&($.preventDefault(),J(!1)),Y&&($.preventDefault(),Fe(Y)===1?(U=oi(U+Y*23,-278,278),C()):W(k+Y));return}if($.key==="ArrowLeft"||$.key==="ArrowRight"){$.preventDefault();let Y=$.key==="ArrowLeft"?-1:1;$.shiftKey&&!A?o(Y*.18):x||st(!A,!0,Y)}else $.key===" "||$.key==="Enter"?($.preventDefault(),x||st(!A)):($.key==="Home"||$.key==="End")&&($.preventDefault(),$.key==="Home"?D():st(!0))}});function wt(){I&&J(!1),x=v=Dt=null,d=_=m=0,y=g=Math.round(y/180)*180%360,it(no(y*un)<0,!0),E=!0,a()&&s(),F()}return new IntersectionObserver(([$])=>{O=$.isIntersecting,B.sync(),E=!0,O?F():(cancelAnimationFrame(T),T=0)}).observe(i),new ResizeObserver(()=>{i.cachedW=i.clientWidth,i.cachedH=i.clientHeight,E=!0,F()}).observe(i),document.addEventListener("visibilitychange",F),window.addEventListener("beforeprint",wt),f.addEventListener("change",wt),t&&t.addEventListener("close",()=>{B.stop(),wt()}),it(!1,!0),F(),{go:st,settle:wt,detail:J,repaint($){$?q?.flag():q?.refresh()}}}function Fh(i){let t=z=>document.getElementById(z),e=t("collector"),n=t("artwork"),s=n.dataset.no,r=s==="01",o=s==="03",a=t("portrait"),c=a.getContext("2d"),l=t("archival"),u=t("save-status"),h,p,f,g,y,m,d,_=0,v=!1,x=0,A=0,{PI:T,cos:P,sin:L,abs:S}=Math,M=matchMedia("(pointer:coarse)").matches?384:500,E=s==="07"||s==="05"?0:s==="04"?.025:o?.083:r?-.084:-.135,O=Math.min(1120,Math.max(760,Math.round(innerHeight*1.05))),F=z=>{u.textContent=z,u.hidden=!z},q=Ah(n,()=>{v&&f&&et(_)}),X=new Map,I,k=[],U=[],nt=[];function rt(z){z.traverse(W=>{let J=W.geometry;if(!J?.index)return;let it=J.userData.weave;if(it&&J.index.count>3600){let{n:ut,m:Q,columns:w,flip:b}=it;if(J.attributes.position.count!==w*(Q+1)||J.index.count!==6*Q*ut)return;let N=ut>=120?3:ut>=46?2:1,V=Q>=105?3:Q>=32?2:1;if(N*V===1)return;let tt=[];for(let _t=0;_t<Q;_t+=V){let wt=_t*w,$=Math.min(_t+V,Q)*w;for(let Y=0;Y<ut;Y+=N){let mt=Math.min(Y+N,ut)%w,Mt=wt+Y,ft=wt+mt,Tt=$+Y,Ht=$+mt;b?tt.push(Mt,Tt,ft,ft,Tt,Ht):tt.push(Mt,ft,Tt,ft,Ht,Tt)}}let st=J.index,Et=new Me(new st.array.constructor(tt),1);nt.push(_t=>{J.setIndex(_t?Et:st)})}else if(J.isInstancedBufferGeometry&&J.attributes.rootWidth){let ut=new cs,Q=matchMedia("(pointer:coarse)").matches?3:4,w=Math.floor(J.instanceCount/Q);ut.instanceCount=w;for(let[V,tt]of Object.entries(J.attributes)){if(!tt.isInstancedBufferAttribute){ut.setAttribute(V,tt);continue}let st=tt.itemSize,Et=new tt.array.constructor(st*w);for(let _t=0,wt=0;_t<w;_t++,wt+=Q*st){for(let $=0;$<st;$++)Et[_t*st+$]=tt.array[wt+$];V==="rootWidth"&&(Et[_t*st+3]*=Q===3?1.42:1.55)}ut.setAttribute(V,new cn(Et,st,tt.normalized))}let b=J.attributes.position.count-2,N=2*Math.round(b/4);ut.setIndex([0,1,N,N,1,N+1,N,N+1,b,b,N+1,b+1]),ut.boundingSphere=J.boundingSphere,nt.push(V=>{W.geometry=V?ut:J})}})}let at=!1;function St(z){if(z!==at){at=z;for(let W of nt)W(z)}}function yt(){if(!f){let ut=function(Q,w,b,N,V){k.push(new Z(Q,.06,w)),U.push(new Z);let tt=new Ne({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){vec2 q=2.*v-1.;gl_FragColor=vec4(.29,.105,.16,"+V+"*exp(-4.*dot(q,q))*(1.-smoothstep(.6,1.,length(q))));}"}),st=new Ie(new rs(b*2,N*2),tt);st.rotation.x=-T/2,st.position.set(Q,.06,w),st.renderOrder=-3,it.add(st)};if(f=i(),n.engine=f.renderer,!f?.renderer||!f?.model)throw Error("WebGL 2 unavailable");y=new os,g=new xn,y.add(g);let W=f.model.clone();W.position.set(0,0,0);let J=new Map;W.traverse(Q=>{Q.visible=!0;let w=Q.material;if(s==="05"&&/^(内层|外层)/.test(Q.name)){let b=f.model.getObjectByName(Q.name)?.drape;b&&(Q.geometry=b.rest)}if(w?.isShaderMaterial){if(!J.has(w)){let b=w.clone();b.vertexShader.includes("attribute vec3 pileN;")&&(b.vertexShader=b.vertexShader.replace("if(tip.w>1.){",`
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
            if(tip.w>1.){`)),b.uniforms.silkEye?.value&&+s<=3?b.fragmentShader=b.fragmentShader.replace("rgb=mix(rgb,vec3(.367,.324,.354)",`
              vec2 glintAt=vec2(u+.284-.136*r.x,f-.345-.088*r.y);
              float gloss=exp(-dot(glintAt,glintAt*vec2(36.,67.)));
              rgb*=vec3(.855,.824,.893);
              rgb+=vec3(.611,.554,.482)*gloss+vec3(.058,.038,.074)*exp(-27.*pow(abs(f+.47-.151*u*u),2.));
              rgb=mix(rgb,vec3(.367,.324,.354)`):b.uniforms.silkEye?.value&&(b.fragmentShader=b.fragmentShader.replace("float windowLine=f+",`
              vec2 lens=vec2(u,f);
              vec2 pin=lens-vec2(-.308+.145*r.x,.395+.086*r.y);
              vec2 bloom=pin*vec2(.91,1.29);
              float glint=exp(-43.*dot(bloom,bloom));
              float soft=exp(-7.*dot(bloom,bloom));
              rgb*=vec3(.844,.80,.874);
              rgb+=vec3(.75,.69,.61)*glint+vec3(.115,.096,.076)*soft;
              rgb+=vec3(.089,.066,.113)*exp(-24.*pow(abs(f+.53-.16*u*u),2.)-2.9*u*u);
              float windowLine=f+`)),b.uniforms.viewGroup&&(b.uniforms.viewGroup.value=0),b.fragmentShader=b.fragmentShader.replace(/}\s*$/,`
           vec3 baseInk = clamp(gl_FragColor.rgb, 0.0, 1.0);
           vec3 levels = baseInk * (1.0 - .63 * (1.0-baseInk) * (1.0-baseInk));
           gl_FragColor.rgb = clamp(mix(vec3(dot(levels,vec3(.299,.587,.114))),levels,1.105),0.,1.);
         }`),J.set(w,b)}Q.material=J.get(w)}}),rt(W),g.add(W),m=new De(28,1,1,4e3),g.scale.setScalar(.878);let it=new xn;ut(0,-8,95,80,.25),ut(-25,46,32,26,.39),ut(27,46,32,26,.39),g.add(it)}let z=f.renderer;d={ratio:z.getPixelRatio(),size:z.getSize(new Ut)},z.setPixelRatio(1),p=0}function B(z,W,J=0,it=!1,ut=0){if(x=ut,A=J,!f||!v)return;let Q=f.renderer,w=wh(.216*Math.tanh(ut/.227),.122*Math.tanh(J/.125));if(g.rotation.set(.115,W,0,"XYZ"),g.position.set(g.scale.x*(2*P(W)-6*L(W)),-128,-131),Th(m,w),St(z<=500),n.boundScene&&!document.body.classList.contains("solo")&&z!==1520){let V=X.get(z);V||(V=new _n(z,z,{samples:2,generateMipmaps:!1}),X.set(z,V)),Q.setRenderTarget(V),Q.render(y,m),Q.setRenderTarget(null),n.plush=V.texture;let tt=!I||!it||z!==p||Math.abs(ut-I.a)+Math.abs(J-I.p)>.045;if(p=z,tt){let st=z<=500?408:Math.min(z,860);a.width!==st&&(a.width=a.height=st);for(let Et=0;Et<U.length;Et++)U[Et].copy(k[Et]).applyMatrix4(g.matrixWorld);q.compose(c,null,w,st,U),I={a:ut,p:J},h?.repaint(it)}if(a.hidden=!1,l&&(l.hidden=!0),it)return}else{if(I=null,p=0,(Q.domElement.width!==z||Q.domElement.height!==z)&&Q.setSize(z,z,!1),Q.render(y,m),window.collectRaw?.(Q.domElement))return;a.width!==z&&(a.width=a.height=z);for(let V=0;V<U.length;V++)U[V].copy(k[V]).applyMatrix4(g.matrixWorld);if(q.compose(c,Q.domElement,w,z,U),a.hidden=!1,l&&(l.hidden=!0),it)return}let N=Math.atan2(L(W),P(W));t("faceA").setAttribute("aria-pressed",String(S(N-E)<.02)),t("sideCard")&&t("sideCard").setAttribute("aria-pressed",String(S(S(N)-1.19)<.02)),t("faceB").setAttribute("aria-pressed",String(S(S(N)-T)<.02))}function et(z,W=O){_=z,f&&B(W,z)}function pt(){if(!v){e&&!e.open&&e.showModal(),v=!0;try{yt();let z=f.reviewYaw?.()??(location.hash==="#back-card"?T:location.hash==="#side-card"?-1.19:E);et(z),t("pose").hidden=t("cc-front").getAttribute("aria-hidden")==="true"}catch(z){console.warn("\u4F7F\u7528\u9759\u6001\u6536\u85CF\u5361",z),f=null,a.hidden=!0,l&&(l.hidden=!1),t("pose").hidden=!0,F("\u5F53\u524D\u8BBE\u5907\u4F7F\u7528\u6A21\u578B\u7684\u6B63\u9762\u6E32\u67D3\u56FE\u3002")}h&&Ft(bt)}}e?(t("showCard").onclick=pt,t("cardEnd").onclick=()=>e.close(),e.addEventListener("close",()=>{v=!1,f&&d&&(f.renderer.setPixelRatio(d.ratio),f.renderer.setSize(d.size.x,d.size.y,!1),f.refresh())}),e.addEventListener("click",z=>{z.target===e&&e.close()}),["#card","#side-card"].includes(location.hash)&&pt(),window.addEventListener("hashchange",()=>{["#card","#side-card"].includes(location.hash)&&pt()})):pt(),window.drawDoll=et,window.startDoll=E,t("faceA").onclick=()=>et(E),t("sideCard")&&(t("sideCard").onclick=()=>et(-1.19)),t("faceB").onclick=()=>et(T);let dt=t("turnCard"),bt=!1;function Ft(z){bt=z,t("pose").hidden=bt||!f,dt.setAttribute("aria-pressed",String(bt)),dt.querySelector("span").textContent=bt?"\u7FFB\u56DE\u7ED2\u5076":"\u7FFB\u5230\u63D2\u753B",t("cc-hint")&&(t("cc-hint").textContent=bt?"\u5DE6\u53F3\u62D6\u52A8\u7FFB\u56DE\u7ED2\u5076\u3000\xB7\u3000\u53CC\u51FB\u56DE\u6B63":f?"\u7A97\u5185\u8F6C\u73A9\u5076\u3000\xB7\u3000\u7A97\u5916\u7FFB\u5361\u3000\xB7\u3000\u53CC\u51FB\u56DE\u6B63":"\u5DE6\u53F3\u62D6\u52A8\u7FFB\u5361\u3000\xB7\u3000\u53CC\u51FB\u56DE\u6B63")}function Dt(z,W,J){if(!v||!f)return;let it=(Q,w,b)=>S(Q)<=w?Q:Math.sign(Q)*(w+b*Math.tanh((S(Q)-w)/b));z=it(z,.22,.094),W=it(W,.105,.053),!(S(z-x)+S(W-A)<(J?1e-4:.006)&&(!J||p===O))&&B(J?O:M,_,W,!0,z)}function Ot(z,W=!0){!v||!f||(_=Math.atan2(L(_+z),P(_+z)),B(W?O:M,_,A,!W,x))}h=Nh({card:n,dlg:e,show:Ft,project:Dt,reset:()=>et(_),restore:()=>et(E),rotate:Ot,ready:()=>v&&!!f});let D=h.go;if(dt.onclick=()=>D(!bt),!e){let z=t("tagCompare"),W=t("ref-label"),J=t("real-tag"),it=t("ref-progress"),ut=t("cc-others");ut.onclick=()=>{let w=t("cc-other");w.hidden=!w.hidden,ut.setAttribute("aria-expanded",String(!w.hidden))};let Q=w=>{W.hidden=!w,z.setAttribute("aria-expanded",String(w)),z.textContent=w?"\u6536\u8D77\u539F\u56FE":"\u5BF9\u7167\u539F\u56FE",W.parentElement.classList.toggle("inspecting",w),w&&!J.getAttribute("src")&&(J.onload=()=>{it.hidden=!0,J.hidden=!1},J.onerror=()=>{it.hidden=!1,it.textContent="\u539F\u56FE\u8F7D\u5165\u5931\u8D25\uFF0C\u53EF\u6253\u5F00\u9650\u5B9A\u51FA\u5904\u67E5\u770B\u3002",J.removeAttribute("src")},J.src=J.dataset.src),matchMedia("(max-width: 741px)").matches&&(matchMedia("(orientation: landscape)").matches&&w?W:n).scrollIntoView({block:"start"})};z.onclick=()=>Q(W.hidden),t("hide-ref").onclick=()=>{Q(!1),z.focus({preventScroll:!0})},document.addEventListener("keydown",w=>{w.key==="Escape"&&!W.hidden&&Q(!1)}),location.hash==="#tag"&&Q(!0),D(location.hash==="#illustration",!1),window.addEventListener("hashchange",()=>location.hash==="#edge"?h.detail(!0):D(location.hash==="#illustration"))}async function G(z=bt,W=0){await document.fonts.ready,z||(await q.art.decode(),f||await l.decode());let J=document.createElement("canvas");J.width=1600,J.height=2320;let it=J.getContext("2d"),ut=t(z?"cc-back":"cc-front").querySelector("svg").cloneNode(!0);ut.setAttribute("width","1600"),ut.setAttribute("height","2320");let Q=new Image,w=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(ut)],{type:"image/svg+xml;charset=utf-8"}));try{Q.src=w,await Q.decode(),it.drawImage(Q,0,0,1600,2320)}finally{URL.revokeObjectURL(w)}if(!z){f&&B(1520,_,0,!1,W),it.drawImage(f?a:l,40,400,1520,1520);let b=n.querySelector("svg.setting").cloneNode(!0);b.setAttribute("width","1600"),b.setAttribute("height","2320");let N=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(b)],{type:"image/svg+xml;charset=utf-8"}));try{let V=new Image;V.src=N,await V.decode(),it.drawImage(V,0,0,1600,2320)}finally{URL.revokeObjectURL(N)}}return z||(et(_),h?.repaint(!1)),J}let C=(z,W="image/png")=>new Promise((J,it)=>z.toBlob(ut=>ut?J(ut):it(Error(W)),W,.98));t("saveCard").onclick=async function(){if(!this.disabled){this.disabled=!0;try{h.settle();let z=bt,W=await G(z),J=await C(W),it=URL.createObjectURL(J),ut=document.createElement("a");ut.download=s+"-"+n.dataset.name+(z?"\xB7\u63D2\u753B\u80CC\u9762":"\xB7\u6536\u85CF\u5361")+".png",ut.href=it,document.body.appendChild(ut),ut.click(),ut.remove(),setTimeout(()=>URL.revokeObjectURL(it),45e3)}catch(z){F("\u4FDD\u5B58\u672A\u5B8C\u6210\uFF0C\u53EF\u5355\u72EC\u6253\u5F00\u540E\u9009\u62E9\u6253\u5370\u3002"),console.error(z)}finally{this.disabled=!1}}},t("printer")&&(t("printer").onclick=()=>window.print())}function Oh(i,t,e,n){let c=new Float32Array(2737152),l=new Int8Array(i.length),u=(y,m,d)=>Math.floor(y)+132*Math.floor(m)+25344*Math.floor(d),h=1/2.02,p=(y,m,d,_)=>{let v=u(y,m,d),x=y-Math.floor(y),A=m-Math.floor(m),T=d-Math.floor(d),P=_*(1-A)*(1-T),L=_*A*(1-T),S=_*(1-A)*T,M=_*A*T;c[v]+=P*(1-x),c[v+1]+=P*x,c[v+132]+=L*(1-x),c[v+132+1]+=L*x,c[v+25344]+=S*(1-x),c[v+25344+1]+=S*x,c[v+25344+132]+=M*(1-x),c[v+25344+132+1]+=M*x},f=(y,m,d)=>{let _=u(y,m,d),v=y-Math.floor(y),x=m-Math.floor(m),A=d-Math.floor(d),T=_+25344;return(1-A)*((1-x)*((1-v)*c[_]+v*c[_+1])+x*((1-v)*c[_+132]+v*c[_+132+1]))+A*((1-x)*((1-v)*c[T]+v*c[T+1])+x*((1-v)*c[T+132]+v*c[T+132+1]))};for(let y=0;y<i.length;y+=4){if(!i[y+3])continue;let m=66+h*i[y],d=10+h*i[y+1],_=54+h*i[y+2],v=h*t[y],x=h*t[y+1],A=h*t[y+2];p(m+v,d+x,_+A,.57),p(m+.68*v,d+.68*x,_+.68*A,.43)}for(let y of[1,132,25344])for(let m=0;m<y;m++){let d=0;for(let _=m;_<c.length-y;_+=y){let v=c[_];c[_]=.25*(d+2*v+c[_+y]),d=v}}let g=y=>Math.max(-127,Math.min(127,Math.round(y*127)));for(let y=0,m=0;y<i.length;y+=4,m+=3){if(!i[y+3])continue;let d=e[m]/127,_=e[m+1]/127,v=e[m+2]/127,x=66+h*(i[y]+t[y])+.38*d,A=10+h*(i[y+1]+t[y+1])+.38*_,T=54+h*(i[y+2]+t[y+2])+.38*v,P=f(x+.6*d,A+.6*_,T+.6*v),L=f(x-.88,A,T)-f(x+.88,A,T),S=f(x,A-.88,T)-f(x,A+.88,T),M=f(x,A,T-.88)-f(x,A,T+.88),E=L*d+S*_+M*v,O=1/Math.sqrt(9*n*n+L*L+S*S+M*M);l[y]=g((L-E*d)*O),l[y+1]=g((S-E*_)*O),l[y+2]=g((M-E*v)*O),l[y+3]=g(P/(P+2.65*n))}return l}function Bh(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ue,l=0;for(let u=0;u<i.length;++u){let h=i[u],p=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(e){let u=0,h=[];for(let p=0;p<i.length;++p){let f=i[p].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=i[p].attributes.position.count}c.setIndex(h)}for(let u in r){let h=zh(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let p=0;p<h;++p){let f=[];for(let y=0;y<o[u].length;++y)f.push(o[u][y][p]);let g=zh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function zh(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new Me(o,e,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/e;for(let p=0,f=u.count;p<f;p++)for(let g=0;g<e;g++){let y=u.getComponent(p,g);a.setComponent(p+h,g,y)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var q0=(i,t,e)=>new Z(i,t,e),{sin:fn,cos:Xs,sqrt:ds,min:Oe,max:ve,floor:ai}=Math,ps=(i,t)=>new Se(i,t),Y0=2*Math.PI,Dc=7121995,Re=()=>(Dc=Math.imul(1664525,Dc)+1013904223>>>0)/4294967296,Xe=i=>[0,2,4].map(t=>parseInt(i.slice(t,t+2),16)/255),oo=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),kh=`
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
`;function Z0(i){let t=i.velvet||0,e=i.sheen||0,n=i.metal||0,s=i.glass||0,r=i.alpha!=null;return new Ne({defines:i.napDir===5?{MITTEN:1}:i.snowNet?{SNOW_NET:1}:i.sheerSleeve?{SHEER_SLEEVE:1}:{},side:an,transparent:r,depthWrite:!r||i.weave===18,uniforms:{sheen:{value:e},nap:{value:t},metal:{value:n},glass:{value:s},alpha:{value:i.alpha??1},sparkle:{value:i.shimmer||0},diffuseVeil:{value:i.veil||0},silkEye:{value:i.eye?1:0},clothType:{value:i.weave||0}},vertexShader:`attribute vec2 loomUV;varying vec2 silkUV;attribute vec3 tint;attribute float clearance;varying vec3 P,N,V,C;varying float ao;varying vec2 st;
 void main(){vec4 eye=modelViewMatrix*vec4(position,1.);N=normalMatrix*normal;V=-eye.xyz;P=position;C=tint;ao=clearance;st=uv;silkUV=loomUV;
 gl_Position=projectionMatrix*eye;}`,fragmentShader:kh+`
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
 }`})}function $0(i){let r=new Uint8Array(2290176),o=(l,u,h)=>ai(l/2.34+72)+144*(ai(u/2.34+9)+142*ai(h/2.34+53)),a=(l,u,h,p)=>{let f=o(l,u,h);f>=0&&f<r.length&&(r[f]=ve(r[f],p))};for(let{geometry:l,style:u}of i){if(u.alpha&&u.weave!==18||u.ignore)continue;let h=l.attributes.position.array,p=l.index.array,f=u.weight||241;for(let g=0;g<p.length;g+=3){let y=p[g]*3,m=p[g+1]*3,d=p[g+2]*3,_=h[y],v=h[y+1],x=h[y+2],A=h[m]-_,T=h[m+1]-v,P=h[m+2]-x,L=h[d]-_,S=h[d+1]-v,M=h[d+2]-x,E=Oe(16,1+ai(ve(Math.abs(A),Math.abs(T),Math.abs(P),Math.abs(L),Math.abs(S),Math.abs(M))/1.75));if(E===1){a(_,v,x,f);continue}for(let O=0;O<=E;O++)for(let F=0;F<=E-O;F++)a(_+(A*O+L*F)/E,v+(T*O+S*F)/E,x+(P*O+M*F)/E,f)}}let c=[];for(let[l,u]of[[4.42,.62],[8,.47],[14.9,.43],[24,.45]])for(let h=0;h<24;h++){let p=h*2.39996,f=(h+.5)/12-1,g=ds(1-f*f);c.push([l*g*Xs(p),l*f,l*g*fn(p),u/l])}for(let{geometry:l,style:u}of i){let h=l.attributes.position.array,p=l.attributes.normal.array,f=new Float32Array(h.length/3);for(let y=0,m=0;y<h.length;y+=3,m++){let d=h[y],_=h[y+1],v=h[y+2],x=p[y],A=p[y+1],T=p[y+2],P=0;if(!u.ignore)for(let L=0;L<c.length;L++){let S=c[L],M=x*S[0]+A*S[1]+T*S[2];if(M<1.27)continue;let E=r[o(d+S[0],_+S[1],v+S[2])];E&&(P+=E*S[3]*M)}f[m]=ve(.13,Oe(1,1-P*774e-6-.45*Math.exp(-ve(0,_)/5.3)))}let g=l.index.array;for(let y=0;y<2;y++){let m=new Float32Array(f.length),d=new Uint16Array(f.length);for(let _=0;_<g.length;_+=3){let v=g[_],x=g[_+1],A=g[_+2];m[v]+=f[x]+f[A],m[x]+=f[A]+f[v],m[A]+=f[v]+f[x],d[v]+=2,d[x]+=2,d[A]+=2}for(let _=0;_<f.length;_++)f[_]=f[_]*.38+.62*(d[_]?m[_]/d[_]:f[_])}l.setAttribute("clearance",ps(f,1))}}function Uc(){Dc=7121995;let i=[],t=new xn,e=(c,l,u)=>{c.index||c.setIndex(Array.from({length:c.attributes.position.count},(f,g)=>g)),c.attributes.normal||c.computeVertexNormals();let h=c.attributes.position;if(!c.attributes.tint){let f=typeof l.color=="string"?Xe(l.color):l.color,g=new Float32Array(h.count*3);for(let y=0;y<h.count;y++)g.set(f,3*y);c.setAttribute("tint",ps(g,3))}let p=new Ie(c,Z0(l));return p.name=u||"Detail",p.renderOrder=l.order||0,t.add(p),i.push({geometry:c,style:l,mesh:p}),p},n=(c,l,u,h,p,f=!1,g=!0)=>{let y=[],m=[],d=[],_=[],v=g?u:u+1,x=typeof l.color=="string"?Xe(l.color):l.color;for(let T=0;T<=h;T++)for(let P=0;P<v;P++){let L=Y0*P/u,S=T/h,M=p(L,S);if(y.push(...M.slice(0,3)),d.push(P/u,S),m.push(...M[3]||x),T===h||!g&&P===u)continue;let E=T*v+P,O=T*v+(P+1)%v;f?_.push(E,E+v,O,O,E+v,O+v):_.push(E,O,E+v,O,O+v,E+v)}let A=new Ue;return A.setAttribute("position",ps(y,3)),A.setAttribute("uv",ps(d,2)),A.setAttribute("tint",ps(m,3)),A.userData.weave={n:u,m:h,columns:v,flip:f},A.setIndex(_),e(A,l,c)},s=(c,l,u,h,p=[0,0,0],f=35)=>{let g=new Zr(1,f,Math.max(12,Math.ceil(f*.66))).scale(...h);return g.applyMatrix4(new ge().makeRotationFromEuler(new bn(...p))),g.translate(...u),e(g,l,c)},r=(c,l,u,h,p=!1,f=0,g=8)=>{let y=new Mi(u.map(d=>q0(...d)),p,"catmullrom",.48),m=new $r(y,f||ve(16,u.length*2),h,g,p);return e(m,l,c)};function o(){let c=i.filter(u=>u.mesh.name==="\u8D34\u9762\u5E73\u7EE3");if(!c.length)return;let l=Bh(c.map(u=>u.geometry));for(let u of c)i.splice(i.indexOf(u),1),t.remove(u.mesh),u.geometry.dispose(),u.mesh.material.dispose();e(l,c[0].style,"\u8D34\u9762\u5E73\u7EE3")}function a(c=1){o(),$0(i);let l=K0(i,c);return t.add(l),t.name="05 \xB7 \u661F\u306E\u30D5\u30A7\u30A2\u30EA\u30FC",t}return{ell:s,put:e,sheet:n,pipe:r,finish:a,pieces:i}}function J0(i,t,e,n){let s=ai(i),r=ai(t),o=ai(e),a=4;for(let c=s-1;c<=s+1;c++)for(let l=r-1;l<=r+1;l++)for(let u=o-1;u<=o+1;u++){let h=Math.imul(c,73856093)^Math.imul(l,19349663)^Math.imul(u,83492791);h=Math.imul(h^h>>>16,2146121005),h=Math.imul(h^h>>>15,2221713035),h^=h>>>16;let p=c+.13+.0029*(h&255)-i,f=l+.13+.0029*(h>>>8&255)-t,g=u+.13+.0029*(h>>>16&255)-e,y=p*p+f*f+g*g;y<a&&(a=y,n[0]=p,n[1]=f,n[2]=g,n[3]=(h>>>24)/255-.5)}}function K0(i,t){let e=[0,0,0,0],n=[],s=0;for(let{geometry:d,style:_,mesh:v}of i){if(!_.pile)continue;let x=d.attributes.position.array,A=d.index.array,T=new Uint16Array(A.length/3),P=t*(_.density||2.9);for(let L=0;L<A.length;L+=3){let S=A[L]*3,M=A[L+1]*3,E=A[L+2]*3,O=x[M]-x[S],F=x[M+1]-x[S+1],q=x[M+2]-x[S+2],X=x[E]-x[S],I=x[E+1]-x[S+1],k=x[E+2]-x[S+2],U=.5*ds((F*k-q*I)**2+(q*X-O*k)**2+(O*I-F*X)**2),nt=_.napDir===5?1.32+.34*ve(0,1-2*d.attributes.uv.getY(A[L])):1,rt=ai(U*P*nt+Re());T[L/3]=rt,s+=rt}n.push([d,_,T,v.name])}let r=new cs,o=4,a=[],c=[];for(let d=0;d<=o;d++)if(c.push(-1,d/o,0,1,d/o,0),d<o){let _=2*d;a.push(_,_+1,_+2,_+2,_+1,_+3)}r.setAttribute("position",ps(c,3)),r.setIndex(a);let l=new Uint8Array(s),u=new Float32Array(s*4),h=new Float32Array(s*4),p=new Int8Array(s*3),f=new Uint8Array(s*4),g=0;r.userData.furIntervals=[];for(let[d,_,v,x]of n){let A=g,T=d.index.array,P=d.attributes.position.array,L=d.attributes.normal.array,S=d.attributes.tint.array,M=d.attributes.clearance.array;for(let E=0;E<T.length;E+=3){let O=T[E],F=T[E+1],q=T[E+2],X=3*O,I=3*F,k=3*q;for(let U=0;U<v[E/3];U++,g++){let nt=ds(Re()),rt=1-nt,at=nt*Re(),St=nt-at,yt=P[X]*rt+P[I]*at+P[k]*St,B=P[X+1]*rt+P[I+1]*at+P[k+1]*St,et=P[X+2]*rt+P[I+2]*at+P[k+2]*St,pt=L[X]*rt+L[I]*at+L[k]*St,dt=L[X+1]*rt+L[I+1]*at+L[k+1]*St,bt=L[X+2]*rt+L[I+2]*at+L[k+2]*St,Ft=1/(ds(pt*pt+dt*dt+bt*bt)||1);pt*=Ft,dt*=Ft,bt*=Ft;let Dt=M[O]*rt+M[F]*at+M[q]*St,Ot=fn(B*.16+.91*Xs(yt*.17)+et*.11),D=Xs(yt*.19+2.12*Ot+et*.17),G=fn(.44*yt+.096*B+2.3*Xs(et*.287)+1.44*D),C=Xs(.351*B-.29*et+.8*G+D),z=_.napDir||0,W=z!==0&&_.lock,J=z===5?d.attributes.uv.getY(O)*rt+d.attributes.uv.getY(F)*at+d.attributes.uv.getY(q)*St:1,it=Math.max(0,1-J*2.08),ut=Re(),Q=W&&ut<(z===2?.32:.367),w=W&&ut>.968,b=Q?.48:w?.28:.153,N=.248*G+.255*D+.128*fn(et*.21)+b*(Re()-.5),V=-(_.fall||.59)+.207*C+b*(Re()-.5),tt=.231*fn(yt*.26+C)+b*(Re()-.5),st=_.lock?fn(.749*yt-.161*B+.625*et+.982*Ot+.73*D+1.3*fn(.106*yt+.041*B-.213*et)):0,Et=0,_t=0;if(W){let ht=z===1?6.82:z===3?5.4:z===2?5.46:4.84;J0((yt+.96*Ot+1.21*D)/ht,(B+.88*G+1.17*Ot)/(ht*1.11),(et+.84*C+.52*D)/ht,e);let Rt=Q?.092:w?.079:z===2?.123:z>=4?.174:.182;_t=e[3],Et=Math.sqrt(e[0]**2+e[1]**2+e[2]**2)-.5,N=.64*N+Rt*e[0]-.112*st+.163*_t,V+=Rt*e[1]-.061*st,tt+=Rt*e[2]-.09*st}if(_.napDir===1&&et>8){let ht=ve(-.62,Oe(1,(B-158)/28));N+=yt*.0027+.057,V+=1.284*ht+.08*fn(yt*.166+et*.19)}else if(z===1){let ht=fn(.086*B-.129*yt+.34*Ot);N+=pt*.15+.21*ht,V+=.32+.22*D-.25*ht}else if(z===6)N+=.026*(B-22.1)+.086*dt,V+=.22-.022*yt+.131*G,tt-=.111;else if(_.napDir===2)N+=yt*.006+.043,V+=.506+.011*(B-150.4)+.102*D-.295*ve(0,Oe(1,(140-B)/13));else if(_.napDir===3){let ht=ve(0,Oe(1,(B-138)/42));N+=Math.sign(yt)*(.03+ht*(yt<0?.37:.247))+.197*st+.159*Ot,V-=.073+.18*ht+.122*G,tt+=.177*C}else _.napDir===4?(N+=.142*fn(B*.11+et*.21)+.112*pt,V+=.131*D+.147*dt+(B>208?.96:0)):z===5&&(V+=.24+.24*dt,N+=.26*pt,N+=Math.sign(yt)*(.18*it+.11)+.094*G,V-=.26+.064*it+.096*Ot,tt+=.125*it+.136*D);let wt=W&&(z===1||z===2)?ve(0,Oe(1,(143-B)/31))*ve(0,Oe(1,(et+5)/22)):0,$=z===2,Y=$?fn(.39*yt+.119*B+1.43*Ot+.74*C)*.52+.28*G+.2*D:0,mt=$?Math.exp(-(((Math.abs(yt)-43)/28)**2+((B-135)/23)**2)):0;if(W&&(N=.81*N+wt*(.095*Ot+.071*fn(.22*yt)+.0016*yt),V*=.85-.43*wt,tt*=.78,$)){N+=.095*Y+.074*Ot+.045*Math.tanh(yt*.052),V+=.174*D+.102*Y+.061*Ot-.143*wt;let ht=Math.max(0,Math.min(1,(Math.abs(yt)-55)/13));N-=ht*.33*Math.sign(yt),V-=ht*.14}let Mt=N*pt+V*dt+tt*bt;if(N-=Mt*pt,V-=Mt*dt,tt-=Mt*bt,W){let ht=1/ds(1+.66*(N*N+V*V+tt*tt));N*=ht,V*=ht,tt*=ht}let ft=(typeof _.pile=="function"?_.pile(yt,B,et):_.pile)*(W?Q?.47+.24*Re():w?1.08+.208*Re():1.007+.096*_t+.286*(Re()-.5)-.128*Et:.65+.48*Re())*(.69+.31*Dt);if(B<10&&(ft=Oe(ft,ve(.06,B-.075)*.886)),_.napDir===2){let ht=.99339478*B-.114746688*(et-33.5),Rt=yt<0?-47.83:47.22,Wt=(ht-(yt<0?154.6:154.53))/13.76,Xt=(yt-Rt+(yt<0?-.13:.21)*Wt)/9.34,zt=ds(Xt*Xt+Wt*Wt),te=Math.hypot((yt-.8)/6.02,(ht-141.28)/5.28),jt=zt<te,le=jt?zt:te,xe=ve(-8.97,Oe(9.29,yt)),we=128.32+2.82*(xe/8.3)**2-.009*xe,Je=Math.hypot(yt-xe,ht-we);if(Je<12&&(ft=Oe(ft,.61+ve(.04,Je-.8)*1.08)),le<1.72){let qe=ve(0,Oe(1,(le-.77)*4))*ve(0,1-(le-1.08)*1.74),En=jt?Xt:(yt-.8)/6.02,Cn=jt?Wt:(ht-141.28)/5.28,Hn=qe*(.53+Re()*.47);N=N*(1-.81*qe)-En*Hn*(jt?.335:.46),V=V*(1-.83*qe)-Cn*Hn*(jt?.32:.42)-.115*qe;let wn=N*pt+V*dt+tt*bt;N-=wn*pt,V-=wn*dt,tt-=wn*bt,ft=Oe(ft,.52+ve(0,le-(jt?.787:.719))*(jt?8.55:6.64)),ft+=qe*(jt?.29:.33)*Re()}}_.ruff&&B<118&&(ft=Oe(ft,ve(.26,(B-94.9)*.747)));let Tt=_.lock&&ft>2.71&&Re()<.0014;if(W&&(ft*=(Q?1.039:w?.83:.956)*(1-.1*wt)),$&&(ft*=(Q?1.055:w?.97:1.048)+.032*Y),z===5){let ht=Oe(1,J*6.7);ft*=.22+.78*ht*ht*(3-2*ht)}let Ht=.5*(_.thick||.44)*(.79+.354*Re())*(Q?1.37:w?.49:1.024)/Math.pow(t,.32),xt=(z===2?.467:_.lock?.37:.7)+.115*Re()-.093*wt;if(W){let ht=Oe(1,ve(0,(ft-1.3)*.25)),Rt=.46*G+.31*C+.23*Ot;xt+=ht*(w?-.024:Q?.044:(z===5?.12:z===2?.021:.063)+.074*Rt-.121*Et+.053*_t)}if(W&&(xt+=wt*(.034+.064*Ot+.047*G)),$){let ht=Math.min(1,Math.max(0,(ft-1.4)/5.8));xt+=ht*((Q?.146:w?.037:.127)+.071*mt+.058*Y+.034*D-.053*Et)}if(_.napDir===2){let ht=.99339478*B-.114746688*(et-33.5),Rt=yt<0?-47.83:47.22,Wt=(ht-(yt<0?154.6:154.53))/13.76,Xt=(yt-Rt+(yt<0?-.13:.21)*Wt)/9.34,zt=Math.hypot(Xt,Wt);if(zt<2.84&&zt>.82){let te=((dt*xt+V)*.99339478-(bt*xt+tt)*.114746688)/13.76,jt=(pt*xt+N+(yt<0?-.13:.21)*te)/9.34,le=-(te*Wt+jt*Xt)/zt;le>0&&(ft=Oe(ft,ve(.39,(zt-.945+.071*Math.abs(G)+.029*C)/le)))}}if(_.ruff&&B<126){let ht=pt*xt+N,Rt=dt*xt+V,Wt=bt*xt+tt,Xt=Math.hypot(ht,Rt,Wt),zt=ft;for(let te=0;te<=zt;te+=.36)if(B+te*Rt-_.ruff(yt+te*ht,et+te*Wt)-Ht-.32<.14+.174*zt*Xt*ve(0,-dt)){zt=ve(.04,te-.54);break}for(let te=0;te<9&&zt>.045;te++){let jt=!0;for(let le=1;le<=9;le++){let xe=le/9,we=xe*(1-xe),Je=zt*Xt*.695*we-.065,qe=B+xe*zt*Rt+dt*Je,En=_.ruff(yt+xe*zt*ht+pt*Je,et+xe*zt*Wt+bt*Je);if(qe-En<Ht+.44){jt=!1;break}}if(jt)break;zt*=.74}ft=zt}let Yt=_.pinLimit&&B>154&&et>-46&&et<69,H=_.wingLimit&&B<145&&et<-18&&Math.abs(yt)<66;if(Yt||H){let ht=H?_.wingLimit:_.pinLimit,Rt=H?-1:1,Wt=pt*xt+N,Xt=dt*xt+V,zt=bt*xt+tt,te=Math.hypot(Wt,Xt,zt);for(let jt=0;jt<14&&ft>.04;jt++){let le=!0;for(let xe=1;xe<=9;xe++){let we=xe/9,Je=we*(1-we),qe=Je*ft*te*.695-.065,En=yt+ft*we*Wt+pt*qe,Cn=B+ft*we*Xt+dt*qe,Hn=et+ft*we*zt+bt*qe,wn=H?ht(En,Cn):ht(En,Hn);if((H?-Hn:Cn)+Ht+(H?.68:.42)>wn){le=!1;break}}if(le)break;ft*=.76}}if(_.padMask&&et>47){let ht=pt*xt+N,Rt=dt*xt+V,Wt=bt*xt+tt,Xt=Math.hypot(ht,Rt,Wt),zt=_.padMask(yt,B,et),te=.677+.366*G+.109*C+.286*st;if(zt<-.28)ft=.036;else if(zt<Xt*ft+1.28)for(let jt=1;jt<=10;jt++){let le=jt*.1,xe=ft*le,we=.695*le*(1-le)*ft*Xt;if(_.padMask(yt+ht*xe+pt*we,B+Rt*xe+dt*we,et+Wt*xe+bt*we)<-te+Ht*.12){ft=Math.max(.04,ft*(jt-1)/10);break}}}if(_.rouge){let ht=yt+.28*ft*(pt*xt+N),Rt=.99339478*B-.114746688*(et-33.5)+.28*ft*(dt*xt+V);l[g]=Math.min(255,255*_.rouge(ht,Rt)*(.975+.027*G+.021*Ot))}if(B<18){let ht=pt*xt+N,Rt=dt*xt+V,Wt=bt*xt+tt,Xt=ve(.05,-Rt)+Math.hypot(ht,Rt,Wt)*ve(0,-dt)*.174;ft=Oe(ft,ve(0,(B-.085-Ht)/Xt))}if(_.atSkirt&&ft>.055){let ht=pt*xt+N,Rt=dt*xt+V,Wt=bt*xt+tt,Xt=ft*Math.hypot(ht,Rt,Wt),zt=3+Math.ceil(Xt*3.7),te=z===5&&J<.115&&B>81&&B<107;for(let jt=0;jt<=zt;jt++){let le=jt/zt,xe=Xt*le*(1-le)*.695-.065;if(!(te&&jt/zt*Xt<.62&&Math.sign(yt)*ht>-.06)&&_.atSkirt(yt+ft*le*ht+pt*xe,B+ft*le*Rt+dt*xe,et+ft*le*Wt+bt*xe,te)){ft=Math.max(0,ft*(jt-2)/zt);break}}}let vt=4*g,ot=3*g,gt=1.021+.045*(Re()-.5)+.019*G+.015*C+.013*Ot+.014*st+.024*_t-.027*Et-(Q?.045:0)+(z===3||z===1?.011*G+.014*C+.011*st+.011*_t:0),Pt=$?1.007+(gt-1.012)*.76+.022*Y-.021*Et:W?1.012+(gt-1.012)*.626:gt;u[vt]=yt,u[vt+1]=B,u[vt+2]=et,u[vt+3]=ft===0?0:Ht,h[vt]=ft*(pt*xt+N),h[vt+1]=ft*(dt*xt+V),h[vt+2]=ft*(bt*xt+tt),h[vt+3]=Tt?1.7+Re():.65*(Re()-.5)+.34*_t,p[ot]=pt*127,p[ot+1]=dt*127,p[ot+2]=bt*127;for(let ht=0;ht<3;ht++)f[vt+ht]=Math.min(255,(S[X+ht]*rt+S[I+ht]*at+S[k+ht]*St)*255*Pt);f[vt+3]=(z===5?Dt+.26*it*(1-Dt):Dt)*255}}r.userData.furIntervals.push([x,A,g])}r.setAttribute("rootWidth",new cn(u,4)),r.setAttribute("tip",new cn(h,4)),r.setAttribute("cheekTone",new cn(l,1,!0)),r.setAttribute("pileN",new cn(p,3,!0)),r.setAttribute("pigment",new cn(f,4,!0)),r.setAttribute("envelope",new cn(Oh(u,h,p,t),4,!0)),r.instanceCount=s;let y=new Ne({side:an,vertexShader:kh+`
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
 }`,fragmentShader:"centroid varying vec3 dye;centroid varying float across;void main(){float velvet=.003-.009*min(1.,across*across);gl_FragColor=vec4(dye+velvet,1.);}"}),m=new Ie(r,y);return m.name="\u7ED2\u9762",m.frustumCulled=!1,m}var{sin:It,cos:qt,PI:ue,sqrt:ms,pow:$v,min:Be,max:re,exp:Le,abs:_e}=Math,ze=2*ue,de=(...i)=>new Z(...i),gs=(i,t)=>Array.from({length:i},(e,n)=>t(n*ze/i)),Ri=(i,t)=>Array.from({length:i+1},(e,n)=>t(n/i)),ee=(i,t,e)=>i+(t-i)*e,co=i=>re(0,Be(1,i)),At=i=>(i=co(i),i*i*(3-2*i)),nn=(i,t)=>Math.sign(i)*_e(i)**t;function Nc(i,t=!1,e=.46){let n=new Mi(i.map(s=>de(...s)),t,"catmullrom",e);return s=>n.getPoint(s)}var j0={color:"ffdae2",velvet:1,pile:11.8,thick:.446,density:4.89,lock:!0,fall:.44,napDir:1},lo={color:"fffffe",pile:7,velvet:1,thick:.473,density:3.91,lock:!0,fall:.63};var Wh=.115,Fc=It(Wh),Oc=qt(Wh),qs=(i,t)=>(i+Fc*(t-33.5))/Oc,vs=(i,t)=>i*Oc-Fc*(t-33.5);function Xh(i){for(let{geometry:t,style:e}of i){let{position:n,normal:s}=t.attributes;if(typeof e.pile=="function"&&!e.adjusted){let r=e.pile;e.pile=(o,a,c)=>r(o,vs(a,c),c),e.adjusted=!0}for(let r=0;r<n.count;r++){let o=n.getY(r),a=n.getZ(r),c=qs(o,a),l=e.foot?At((o-1)/11)*At((a-23)/18):At((o-9)/25);n.setY(r,re(.035,ee(re(.06,1.004*(o-1.48)),c,l)));let u=s.getX(r),h=s.getY(r)*ee(1,Oc,l),p=s.getZ(r)-Fc*s.getY(r)*l,f=Math.hypot(u,h,p)||1;s.setXYZ(r,u/f,h/f,p/f)}t.computeBoundingSphere()}}function qh(i){let s=new Float32Array(133225).fill(150);for(let{geometry:r,mesh:o}of i){if(!/头巾|脸颊/.test(o.name))continue;let a=r.attributes.position.array,c=r.index.array;for(let l=0;l<c.length;l+=3){let u=3*c[l],h=3*c[l+1],p=3*c[l+2];if(Be(a[u+1],a[h+1],a[p+1])>134)continue;let f=182+2*a[u],g=182+2*a[u+2],y=2*(a[h]-a[u]),m=2*(a[h+2]-a[u+2]),d=2*(a[p]-a[u]),_=2*(a[p+2]-a[u+2]),v=y*_-m*d;if(_e(v)<1e-7)continue;let x=Be(364,Math.floor(g+re(0,m,_))),A=Be(364,Math.floor(f+re(0,y,d)));for(let T=re(0,Math.ceil(g+Be(0,m,_)));T<=x;T++)for(let P=re(0,Math.ceil(f+Be(0,y,d)));P<=A;P++){let L=((P-f)*_-(T-g)*d)/v,S=((T-g)*y-(P-f)*m)/v;if(L<0||S<0||L+S>1)continue;let M=P+365*T;s[M]=Be(s[M],a[u+1]*(1-L-S)+a[h+1]*L+a[p+1]*S)}}}return(r,o,a=0)=>{let c=182+r*2,l=182+o*2,u=Math.floor(c),h=Math.floor(l),p=u+365*h;if(u<=a||h<=a||u+a>=363||h+a>=363)return 146;if(!a)return ee(ee(s[p],s[p+1],c-u),ee(s[p+365],s[p+365+1],c-u),l-h);let f=145;for(let g=-a;g<=a;g++)for(let y=-a;y<=a;y++)f=Be(f,s[p+g*365+y]);return f}}function Vh(i,t,e=1,n=!1){let o=new Float32Array(103874).fill(-160);for(let{geometry:a,mesh:c}of i){if(!t.test(c.name))continue;let l=a.attributes.position.array,u=a.index.array,h=p=>n?vs(l[p+1],l[p+2]):l[p+1];for(let p=0;p<u.length;p+=3){let f=u[p]*3,g=u[p+1]*3,y=u[p+2]*3,m=l[f]+167,d=h(f),_=l[f+2]*e,v=l[g]-l[f],x=h(g)-d,A=l[y]-l[f],T=h(y)-d,P=v*T-x*A;if(!(_e(P)<1e-7))for(let L=Math.ceil(m+Be(0,v,A));L<=m+re(0,v,A);L++)for(let S=Math.ceil(d+Be(0,x,T));S<=d+re(0,x,T);S++){let M=((L-m)*T-(S-d)*A)/P,E=((S-d)*v-(L-m)*x)/P;if(M<0||E<0||M+E>1||S<0||S>=311)continue;let O=L+334*S;o[O]=re(o[O],(1-M-E)*_+e*(l[g+2]*M+l[y+2]*E))}}}return(a,c,l=0)=>{let u=Math.round(a)+167,h=Math.round(c);if(!l)return o[u+334*h]??-160;let p=-160;for(let f=-l;f<=l;f++)for(let g=-l;g<=l;g++)p=re(p,o[u+g+334*(h+f)]??-160);return p}}function Yh(i){let{sheet:t}=i,e=288,n=83,s=179.6,r=79.98,o=.2,a=I=>[92.6-5.05*I-3.15*I*I,s+I*(r+o*I)],c=I=>2*(I-s)/(r+ms(re(1,r**2+4*o*(I-s)))),l=(I,k)=>{let U=c(k),nt=(I+1.1*U)/a(U)[0];return ms(re(0,1-_e(nt)**2.33-_e(U)**(U<0?2.69:2.18)))},u=I=>2.5+.74*At((I-135)/50)-2.82*At((I-187)/53),h=(I,k)=>{let U=l(I,k),nt=4.1*Le(-(((_e(I)-46)/28)**2+((k-141)/26)**2)),rt=3.39*Le(-((I/32)**2+((k-152)/28)**2));return u(k)+U*(66.62+nt+rt+1.5*At((k-195)/44))},p=(I,k)=>{let U=0,nt=82;for(let rt=0;rt<22;rt++){let at=.5*(U+nt);at<h(I,qs(k,at))?U=at:nt=at}return .5*(U+nt)},f=I=>74.62-3.85*I-2.2*I*I,g=149.74,y=45.87,m=(I,k)=>{let U=nn(qt(I),.955),nt=nn(It(I),It(I)>0?.919:.86),rt=k*(U*f(nt)-.95*re(nt,0))-.4,at=g+k*(y*nt-.16*U-.61*U*U*Be(nt,0));return[rt,at,p(rt,at)]},d=[[-47.83,154.6,.13],[47.22,154.53,-.21]],_=140.85,v=126.32,x=(I,k)=>{let U=co((k-g+.0023*I)/(2*y)+.5)*2-1;return _e((I+.4+.95*re(U,0))/f(U))**(2/.955)+_e(U)**(2/(U<0?.86:.919))},A=(I,k)=>{let[U,nt,rt]=d[+(I>=0)],at=(k-nt)/13.71;return Be(Math.hypot((I-U-rt*at)/9.13,at),Math.hypot((I-.54)/6.08,(k-_)/5.05),Math.hypot(re(0,_e(I)-7.9)/1.68,(k-v-2.82*(I/8.3)**2)/1.36))},T=(I,k)=>{let U=I-(I>0?53.4:-54.26),nt=k-(I>0?130.4:129.55)+U*(I>0?.17:-.136),rt=(U/11.5)**2+(nt/6.85)**2;return(.58*Le(-rt)+.16*Le(-.5*rt))*(1-At((x(I,k)-.744)/.257))},P=Xe("fffefd"),L=Xe("ffa9c2"),M=t("\u767D\u7ED2\u8138\u988A\u4E0E\u816E\u7EA2",{...lo,napDir:2,pile:(I,k)=>{let U=A(I,k);return .18+(4.52*At((U-.81)/.32)+7.52*At((U-1.08)/.83))*(1-.22*At((x(I,k)-.7)/.35))*(1+.11*At((132-k)/13))},rouge:T,density:7.45,thick:.386},e,n,(I,k)=>{let[U,nt,rt]=m(I,k),at=A(U,nt),St=1-.177*Le(-(((at-.96)/.2)**2));return[U,nt,rt,oo(P,L,.34*T(U,nt)+.078*At((k-.88)/.12)).map(yt=>yt*St)]},!0),O=t("\u7C89\u7ED2\u5934\u5DFE\u4E0E\u540E\u8111",{...j0,pile:(I,k,U)=>{let nt=1-At((x(I,k)-1.08)/.62);return 3.08+At((qs(k,U)-104)/12)*(9.96-3.77*nt*At((U-3)/24)-2.77*At((k-235)/22))}},e,155,(I,k)=>{let U=nn(qt(I),.8583690987124464),nt=nn(It(I),It(I)<0?2/2.69:2/2.18),[rt,at]=a(nt),St=rt*U-1.1*nt;if(k<=.5){let[Ft,Dt,Ot]=m(I,1),D=It(ue*k),G=ee(Ft,St,D),C=ee(qs(Dt,Ot),at,D),z=k===0?Ot:h(G,C),W=1-.092*At((_e(G)-69)/18)-.024*At((C-231)/22)-.059*At((125-C)/12);return[G,vs(C,z),z,oo(Xe("ffdae1"),Xe("fff7f8"),.38*(1-At(D/.18))).map(J=>J*W)]}let yt=ue*(k-.5),B=k===1?0:qt(yt),et=St*B,pt=s+(at-s)*B,dt=Le(-((et/3.94)**2))*It(yt)**2,bt=u(pt)-(59.4+3.68*At((pt-130)/47))*l(et,pt)+1.17*dt;return[et,vs(pt,bt),bt,Xe("ffdae1").map(Ft=>Ft*(1-.071*dt-.08*At((_e(et)-72)/19)))]},!0),F=M.geometry.attributes,q=O.geometry.attributes;for(let I=0;I<e;I++){let k=n*e+I,U=de().fromBufferAttribute(F.normal,k).add(de().fromBufferAttribute(q.normal,I)).normalize();F.normal.setXYZ(k,U.x,U.y,U.z),q.normal.setXYZ(I,U.x,U.y,U.z),q.position.copyAt(I,F.position,k)}for(let[I,k,U]of d)t("\u5D4C\u5165\u5F0F\u70DF\u7D2B\u773C",{color:"85808b",eye:!0,weight:94},104,46,(nt,rt)=>{let at=It(nt)*It(rt*ue*.5),St=nn(qt(nt),.924)*It(rt*ue*.5),yt=I+9.34*St*(1-.051*at)+U*at,B=k+at*13.76;return[yt,B,p(yt,B)+2.85*re(0,qt(rt*ue*.5))**.79-.24]},!0);t("\u6D45\u7C89\u7EE3\u9F3B",{color:"ffc8d6",weave:1,pile:.81,density:5.3,thick:.27,velvet:.75},80,30,(I,k)=>{let U=.54+6.3*nn(qt(I),1.12)*k,nt=_+5.28*nn(It(I),1.14)*k-.054*U;return[U,nt,p(U,nt)+2.44*ms(re(0,1-k*k))-.16]},!0);let X=I=>{let k=(2*I-1)*8.48,U=v+2.82*(k/8.3)**2;return[k,U,p(k,U)+.63]};i.pipe("\u5FAE\u7B11\u7EE3\u7EBF",{color:"685963",weave:10},Ri(28,X),1.1,!1,52,12);for(let I of[0,1])i.ell("\u56DE\u9488",{color:"685963",weave:10},X(I),[1.1,1.1,1.1])}var Hh={color:"c4d8ff",weave:28,alpha:.53,order:5,snowNet:!0},ao={color:"9fccf4",weave:27,sheen:.42};function zc(i,t){let{ell:e,sheet:n,pipe:s}=i,r=t<0,o=r?-28.2:27.55,a=r?25.16:25.31,c=r?25.88:26.15,l=x=>(r?26.02:25.94)-1.17*x+.26*x*x,u=x=>x*(r?1.25:-1.69)+t*.31*(1-x*x)-t*1.29*At((-x-.21)/.62),h=(x,A,T)=>46.5+27.18*T+2.82*A+(r?-1.24:-1.33)*t*x-10.84*re(0,-T)**1.4,p=(x,A)=>{let T=(A-a)/c,P=(x-o-u(T))/l(T);return[P,T,ms(re(0,1-P*P-T*T))]},g=(r?[[563.1,1186.72,19.02,23.1,-.36],[528.02,1140.19,10.07,14.36,-.28],[566.97,1119.71,11.01,15.69,.12],[601.83,1143.4,10.96,14.5,.156]]:[[821.6,1181.21,16.11,22.53,.699],[791.21,1141.36,9.09,15.6,.321],[827.91,1111.63,8.4,15.62,-.21],[855.65,1129.1,5.79,13.88,.209]]).map(([x,A,T,P,L],S)=>{let M=o+(x-(r?563.1:821.6))/3.92,E=21.79+((r?1186.72:1181.21)-A)/3.76,O=E;for(let F=0;F<8;F++){let q=h(...p(M,O)),X=At((O-1)/11),I=vs(ee(1.004*(O-1.48),qs(O,q),X),q);O+=(E-I)*.85}return{x:M,y:O,a:S?T/3.71:6.13,b:S?P/3.71:8.02,ca:qt(L*.26),sa:It(L*.26),pad:!S}}),y=(x,A)=>{let T=99;for(let P of g){let L=x-P.x,S=A-P.y,M=(L*P.ca-S*P.sa)/P.a,E=(S*P.ca+L*P.sa)/P.b,O=ms(M*M+E*E);T=Be(T,(O-1)*P.a)}return T},m=(x,A)=>-.29*Le(-((y(x,A)/1.41)**2))-.16*Le(-((y(x,A)/3.28)**2)),d=(x,A)=>h(...p(x,A))+m(x,A);n("\u524D\u4F38\u7684\u7ED2\u811A",{...lo,foot:!0,pile:(x,A,T)=>{let P=9.42+1.14*At((A-12)/12);return T<46?P:.019+(P-.019)*At((y(x,A)+.72)/2.45)},density:5.63,thick:.446,napDir:4,padMask:(x,A,T)=>{if(T<47)return 25;let P=vs(A,T),L=At((P-1)/11);return y(x,ee(A/1.004+1.48,P,L))},fall:.34},188,141,(x,A)=>{let T=qt(A*ue),P=It(A*ue)*qt(x),L=It(A*ue)*It(x),S=o+l(T)*P+u(T),M=a+c*T+2.29*At((-T-.76)/.24),E=L>.37?Le(-((y(S,M)/1.63)**2)):0;return[S,M,h(P,T,L)+(L>0?m(S,M)*At(L/.39):0),Xe("fffcfd").map(O=>O*(1-.057*E))]});for(let[x,A]of g.entries()){let T=(E,O,F=0)=>{let q=A.a*E*(1+(A.pad?-.094:.061)*O+.024*E*O),X=A.b*O*(1-.016*E),I=A.x+q*A.ca+X*A.sa,k=A.y+X*A.ca-q*A.sa,U=d(I,k)+.157+.217*re(0,1-E*E-O*O);return[I,k,U+F]},P=A.pad?"e7b5be":"e2b8c0",L=A.pad?"f8dbe3":"fbdce2";n("\u8DB3\u5E95\u7EE3\u9762",{color:P,weave:10,foot:!0,sheen:.19,weight:29},96,25,(E,O)=>T(O*qt(E),O*It(E)),!0);let S=A.pad?32:19,M={weave:10,foot:!0,weight:9,sheen:.33};for(let E=0;E<S;E++){let O=(E+.5)/S*2-1,F=ms(1-O*O),q=Ri(20,I=>{let k=F*(2*I-1),U=It(ue*I),nt=.061*k*(1-O*O)+U*.096*F,rt=E*.861;return T(.991*k,O+nt+.007*U*It(rt+7*I),.117+.114*U+.039*It(7*I+rt)-.139*(1-At(Be(I,1-I)/.113)))}),X=oo(Xe(P),Xe(L),.34+.113*qt(3.73*E)+.124*It(E));s("\u8D34\u9762\u5E73\u7EE3",{...M,color:X},q,A.b*1.065/S,!1,23,8)}for(let E of[-1,1]){let O=(F,q)=>{let X=ue*2*q,I=F*(A.pad?44:29),k=.987+(E*.019*It(I)+.035*qt(X))*(A.pad?1:1.48);return T(qt(F)*k,It(F)*k,.366+.088*E*qt(I)+.161*It(X))};n("\u7EE3\u7EBF\u56DE\u9488",{...M,color:E===1?L:P},A.pad?264:174,8,O,!0)}}}function Zh(i,t,e){let n=i.geometry,s=n.attributes.uv,r=new Float32Array(s.count*2);for(let o=0;o<s.count;o++){let a=s.getY(o),c=ze*s.getX(o);if(t>400){let l=49+a*e;r[2*o]=l*It(c),r[2*o+1]=l*qt(c)}else r[2*o]=s.getX(o)*t,r[2*o+1]=a*e}return n.setAttribute("loomUV",new Me(r,2)),i}function Bc(i,t,e,n,s,r,o=0){let a=Nc(n.map(l=>l.toArray()),!1,.44),c=(l,u)=>{let h=a(u),p=a(Be(1,u+.001)).sub(a(re(0,u-.001))).normalize(),f=p.clone().cross(de(0,0,1)).normalize(),g=f.clone().cross(p).normalize(),y=l/ue-1,m=r(u),d=y*s;return h.addScaledVector(f,qt(m)*d).addScaledVector(g,It(m)*d+.128*qt(l)+.036*qt(l*2)).addScaledVector(p,o*At((u-.87)/.13)*y).toArray()};i.sheet(t,e,22,164,c,!1,!1)}function $h(i){for(let t of[-1,1]){let e=t<0,n=qh(i.pieces),s=e?de(-57.9,89.8,22):de(58.9,89.2,17),r=e?de(-.79,-.469,.51):de(.8,-.537,.33);r.normalize();let o=de(0,1,0).cross(r).normalize(),a=r.clone().cross(o),c=(S,M,E=0)=>{let O=It(ue*M),F=-qt(ue*M),q=(e?14.68:15.03)*O**.79*(1+.079*F)+E,X=s.clone().addScaledVector(r,F*(e?28.65:24.2)).addScaledVector(a,qt(S)*q).addScaledVector(o,It(S)*q*1.075),I=At((.44-F)/1.39);X.z-=15.8*I,X.x-=t*(e?6.85:12.63)*I,X.y+=O*O*(e?2.11:1.53)+1.71*I;let k=n(X.x,X.z)-3.5;return X.y-=re(0,X.y-k)*.94,X.toArray()},l=i.pieces.find(S=>S.mesh.name==="\u51B0\u84DD\u7F0E\u8EAB").geometry,u=540,h=e?429:112,p=31,f=28,g=20,y=4*(f+g),m=l.attributes.position,d=m.clone(),_=l.index.array,v=[],x=[];for(let S=0;S<_.length;S+=6){let M=_[S],E=M%u-h,O=Math.floor(M/u)-p;if(!(E>=-f&&E<f&&O>=-g&&O<g))for(let F=0;F<6;F++)v.push(_[S+F])}let A=(S,M)=>new Z().fromBufferAttribute(d,S+u*M);for(let S=-27;S<=27;S++)for(let M=-39;M<=39;M++){let E=M/f,O=S/g,F=re(_e(E),_e(O));if(F<1||F>1.32)continue;let q=ee(F/Math.hypot(E,O),1,At((F-1)/.32)),X=h+M*q,I=p+S*q,k=Math.floor(X),U=Math.floor(I),nt=A(k,U).lerp(A(k+1,U),X-k).lerp(A(k,U+1).lerp(A(k+1,U+1),X-k),I-U),rt=(p+S)*u+h+M;m.setXYZ(rt,nt.x,nt.y,nt.z),F===1&&x.push({a:(Math.atan2(E,O)+ze)%ze,pt:new Z().fromBufferAttribute(m,rt),l:rt})}x.sort((S,M)=>S.a-M.a),l.setIndex(v),l.computeVertexNormals();let T=x.map(({a:S,pt:M,l:E})=>{let O=.538+.012*It(4*S+t)+.009*qt(3*S-.4),F=de(...c(S,O)),q=qt(S),X=It(S),I=a.clone().multiplyScalar(q).addScaledVector(o,X),k=F.clone().sub(M);return{l:E,a:S,plush:U=>{if(U>=1)return c(S,O+(1-O)*(U-1));let nt=M.clone().addScaledVector(k,U),rt=It(ue*U),at=re(0,-q);return nt.addScaledVector(I,rt*(.14-1.58*at*at+.31*It(ue*U))),nt.y+=.14*rt,nt.toArray()}}}),P=S=>T[Math.round(y*S/ze)%y],L=i.sheet(e?"\u6301\u6756\u7ED2\u624B":"\u7ED2\u624B",{...lo,pile:8.47,density:5.23,napDir:5,fall:.41},y,124,(S,M)=>{let E=Math.round(124*M);return P(S).plush(E<60?E/60:1+(E-60)/64)},!0);L.userData.closingLoop=T.map(S=>S.l)}}var Q0=.268,Gh=.204;function Jh(i,t,e){let n=Math.hypot(i,e),s=At((t-44)/31),r=Gh+(Q0-Gh)*At((t-79)/24)+.048*At((t-83)/10)*(1-At((t-93)/12));return i*(1+r*s*(1-At((n-41.7)/40)))}function Kh(i){for(let{mesh:n,geometry:s}of i){if(!/^(冰蓝缎身|绸缎坐身|持杖绒手|绒手|外层|内层|抽褶腰缝|珍珠白腰封|腰封锁边)/.test(n.name))continue;let r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o),c=r.getY(o),l=r.getZ(o);r.setX(o,Jh(a,c,l))}r.needsUpdate=!0,s.computeVertexNormals(),s.computeBoundingSphere()}let t=i.find(n=>n.mesh.name==="\u51B0\u84DD\u7F0E\u8EAB").geometry,e=t.attributes.position;for(let{mesh:n,geometry:s}of i){if(!n.userData.closingLoop)continue;let r=n.userData.closingLoop,o=r.length,a=s.attributes.position,c=a.array.slice(0,3*o);for(let l=0;l<o;l++){let u=de(),h=0;for(let f=-13;f<=13;f++){let g=Le(-.5*(f/4.6)**2);u.addScaledVector(de().fromArray(c,3*((l+f+o)%o)),g),h+=g}u.multiplyScalar(1/h);let p=u.sub(de().fromArray(c,3*l));for(let f=0;f<=16;f++){let g=l+f*o,y=1-At(f/16);a.setXYZ(g,a.getX(g)+y*p.x,a.getY(g)+y*p.y,a.getZ(g)+y*p.z)}e.copyAt(r[l],a,l)}tv(a,o),s.computeVertexNormals(),s.computeBoundingSphere()}t.computeVertexNormals(),t.computeBoundingSphere()}function tv(i,t){let e=i.array,n=e.slice(),s=3*t,r=(o,a)=>Le(-.5*(o/a)**2);for(let o=1;o<84;o++){let a=At(o/13)*(1-At((o-67)/17)),c=2.2+5.4*At(o/38),l=Be(o,Math.ceil(2.85*c)),u=0;for(let h=-l;h<=l;h++)u+=r(h,c);for(let h=o*s;h<(o+1)*s;h++){let p=0;for(let f=-l;f<=l;f++)p+=r(f,c)*n[h+f*s];e[h]=ee(n[h],p/u,a)}}n.set(e);for(let o=1;o<84;o++){let a=At(o/9)*(1-At((o-60)/24));for(let c=0;c<t;c++)for(let l=0;l<3;l++){let u=0,h=0;for(let f=-10;f<=10;f++){let g=r(f,3.5);u+=g*n[o*s+3*((c+f+t)%t)+l],h+=g}let p=o*s+3*c+l;e[p]=ee(n[p],u/h,a)}}}function jh(i){let{sheet:t}=i,e=qh(i.pieces),n=540,s=(D,G,C=3)=>re(D,G)+re(0,C-_e(D-G))**2/(4*C),r=(D,G,C=3)=>-s(-D,-G,C);function o(D,G){let C=[];for(let{geometry:W,mesh:J}of i.pieces)if(D.test(J.name)){let it=W.attributes.position.array,ut=new Float32Array(it.length);for(let Q=0;Q<it.length;Q+=3)ut[Q]=it[Q],ut[Q+1]=it[Q+2]+130,ut[Q+2]=it[Q+1];C.push({mesh:J,geometry:{index:W.index,attributes:{position:{array:ut}}}})}let z=Vh(C,D,G);return(W,J,it=1)=>G*z(W,J+130,it)}function a(D){let G=qt(D),C=It(D)**2,z=39.78+1.2*qt(D*2)+.84*It(D*9)+.61*qt(D*16),W=z*It(D),J=z*G,it=79.5+1.21*G-3.3*C+.28*It(6*D);return[W,it,J]}t("\u51B0\u84DD\u7F0E\u8EAB",ao,n,60,(D,G)=>{let[C,z,W]=a(D),J=1-.169*G+.009*It(G*ue),it=e(Jh(C*.831,110,W*.831),W*.831)-.2,ut=J+.025*It(ue*G)*It(5*D+.83*G);return[C*ut,ee(z,it,G),W*ut]},!1);function c(D){let G=D.map(([C,z],W)=>{if(!W||W===D.length-1)return 0;let[J,it]=D[W-1],[ut,Q]=D[W+1],w=(z-it)/(C-J),b=(Q-z)/(ut-C);return w*b>0?2*w*b/(w+b):0});return C=>{if(C<=D[0][0])return D[0][1];for(let z=1;z<D.length;z++)if(C<=D[z][0]){let[W,J]=D[z-1],[it,ut]=D[z],Q=(C-W)/(it-W);return ee(J,ut,At(Q))+Q*(1-Q)*(it-W)*((1-Q)*G[z-1]-Q*G[z])}return D.at(-1)[1]}}let l={color:"99bfeb",weave:27,sheen:.42},u=Xe(l.color),h=c([[0,0],[.14,15.49],[.23,24.69],[.32,32.14],[.418,39.33],[.56,44.36],[.65,42.96],[.81,39.81],[1,39.24]]),p=c([[0,0],[.14,13.15],[.23,19.35],[.32,26.07],[.418,33.71],[.56,37.05],[.65,36.49],[.815,36.6],[1,40.53]]),f=c([[0,.13],[.14,.142],[.225,.17],[.294,.58],[.35,3.26],[.421,9.85],[.5,15.86],[.61,30.4],[.73,46.6],[.88,65.2],[1,81]]),g=(D,G)=>{let[C,z,W]=a(D),J=1-G,it=At((J-.73)/.27),ut=It(D),Q=qt(D),w=At((Q+.068)/.98),b=At((.12-Q)/.91),N=f(J),V=At(J/.43)*(1-At((J-.62)/.34)),tt=h(J)*ut*(1+.053*Q*Q-.032*w*V)+.28*V,st=p(J)*Q*(1+.048*ut*ut-.236*w*V)-2.27*V,Et=N-6.01-.0026*tt*tt+.51*It(.16*tt)+.015*tt,_t=b*At((J-.19)/.125)*(1-At((J-.51)/.09)),wt=Le(-((Et/.66)**2))*_t,$=Le(-((Et/3.96)**2))*_t,Y=.72*It(tt*.426+N*.112)+.38*It(tt*.69-N*.214)+.33*qt(.77*tt+.125*N),mt=.56*qt(5*D+.13*N)+.49*It(6*D-.087*N)+.16*It(15*D-.19*N),Mt=Le(-(((_e(tt+.18*N)-28)/2.9)**2))*b*Le(-(((N-15)/11)**2)),ft=.59*mt*V-.99*Mt-.34*wt+.49*$*Y,Tt=tt+ut*ft,Ht=st+Q*ft,xt=N+w*V*1.28+.11*wt+.23*$*Y+.32*mt*V*At((J-.24)/.22),Yt=1-.036*wt-.025*$-.049*Mt-.073*At((N-27)/43)-.091*b*Le(-((tt/20)**2+((N-21)/17)**2));return[ee(Tt,C,it),xt+(z-81)*it,ee(Ht,W,it),u.map(H=>H*Yt)]},y=140,m=t("\u7EF8\u7F0E\u5750\u8EAB",l,n,y,g,!0).geometry,d=n/2-20,_=n/2+20,v=54,x=74,A=[];for(let D=x;D>v;D--)A.push([d,D]);for(let D=d;D<_;D++)A.push([D,v]);for(let D=v;D<x;D++)A.push([_,D]);for(let D=_;D>d;D--)A.push([D,x]);let T=[];for(let D=0;D<y;D++)for(let G=0;G<n;G++){if(G>=d&&G<_&&D>=v&&D<x)continue;let C=6*(D*n+G);for(let z=0;z<6;z++)T.push(m.index.getX(C+z))}m.setIndex(T),m.computeVertexNormals();let P=A.map(([D,G])=>g(ze*D/n,G/y)),L=20.45,S=P.map(([D,G])=>Math.atan2(G-L,D)),M=c([[0,0],[.17,4.35],[.3,8.59],[.5,15.38],[.69,22.49],[.84,26.42],[.95,28.17],[1,28.39]]),E=c([[0,10],[.21,15.67],[.4,18.55],[.59,19.46],[.76,17.1],[.909,10.68],[.97,6.58],[1,0]]);t("\u88D9\u540E\u7ED2\u5C3E",{...lo,pile:10.68,density:5.68,thick:.496,napDir:6,fall:.36},A.length,82,(D,G)=>{let C=Math.round(D*A.length/ze)%A.length,[z,W,J]=P[C],it=S[C],ut=It(ue*G),Q=At(G/.36),w=It(it),b=qt(it),N=E(G)+ut*(.33*It(3*it+.42)+.31*qt(5*it-G*3.44)+.21*It(8*it+3*G)),V=N*1.058*b+1.81*G+.87*ut+.91*w*ut,tt=L+N*(.875+.023*w)*w+.73*ut*b-1.33*G;return[ee(z,V,Q),ee(W,tt,Q),ee(J,-38.42,At(G/.34))-M(G)*.86-.63*ut*w-.33*ut*b]},!0);let O=Vh(i.pieces,/绸缎坐身/);for(let{mesh:D,geometry:G}of i.pieces)if(D.name==="\u524D\u4F38\u7684\u7ED2\u811A"){let C=G.attributes.position;for(let z=0;z<C.count;z++){let W=C.getX(z),J=C.getY(z),it=C.getZ(z);if(it>49)continue;let ut=At((49-it)/31),Q=1-At((J-11)/30),w=it+ut*(4.22-1.7*Q),b=s(J-ut*(3.85+1.65*Q)*At((J-1)/9),.14,1.23);C.setY(z,b);let N=Math.floor(W),V=Math.floor(b),tt=(Et,_t)=>O(N+Et,V+_t,1),st=ee(ee(tt(0,0),tt(1,0),W-N),ee(tt(0,1),tt(1,1),W-N),b-V);C.setZ(z,s(st+.72,w,4))}G.computeVertexNormals(),G.computeBoundingSphere()}let F=o(/绒脚/,1),q=[[-180,77,16,.966,4],[-162,79,17,.99,3],[-146,84,13,.94,6],[-128,82,10,.98,4],[-111,93,9,.953,5],[-102,96,10,.86,9],[-91,100,12,.92,11],[-81,94,16,.87,16],[-71,103,19,.96,14],[-62,99,18,.89,18],[-55,102,14,.83,13],[-46,95,19,.96,9],[-38,94,35,.904,12],[-31,91,42,.86,17],[-26,87,43,.87,16],[-20,86,43,.936,12],[-9,89,42,.99,4],[1,87,41,1.012,3],[10,85,42,.965,7],[21,89,43,.88,21],[28,94,41,.84,21],[36,92,37,.92,12],[44,98,26,.99,7],[51,92,18,.91,15],[60,102,17,.86,20],[68,100,19,.935,12],[78,104,24,.974,14],[89,97,17,.88,11],[101,94,13,.944,6],[113,93,10,.986,4],[133,80,12,.96,3],[148,82,17,.945,6],[161,76,17,.982,3],[173,78,16,.97,4],[180,77,16,.966,4]],[X,I,k,U]=[1,2,3,4].map(D=>c(q.map(G=>[G[0],G[D]]))),nt=o(/裙后绒尾|前伸的绒脚|绸缎坐身/,1),rt=c([[0,41.7],[12,43],[23,43.8],[32,40.9],[38,31],[43,21],[50,15.8],[57,17.6],[63,15.7],[74,19.3],[87,13.2],[98,9.7],[111,5.3],[123,4.3],[141,6.2],[155,7.4],[168,8.1],[180,8.94]]),at=gs(n,D=>{let G=D>ue?D/ze*360-360:D/ze*360,C=It(D),z=qt(D),[W,J,it]=a(D),ut=Math.hypot(W,it),Q=At((z-.4)/.48),w=At((.08-z)/.9),b=1-Q-w,N=At((_e(G)-41)/19)*At((147-_e(G))/18),V=N*(.74+.26*qt(D*13-.75)),tt=X(G)+V*1.29,st=rt(_e(G))-3.87*N*At((z+.34)/.7)+.95*It(7*D)+1.1*It(13*D+.36),Et=k(G)+.029*Q+.036*N*It(11*D+.44)+.029*N,_t=U(G)+N*(8.05+4.6*w)+Q*1.94,wt=Le(-(((_e(G)-47)/10)**2)),$=[];for(let xt=30;xt<=115;xt++)$.push(nt(C*xt,z*xt,1));let Y=xt=>{let Yt=Math.round(xt)-30,H=-90;for(let vt=-5;vt<=5;vt++)H=re(H,($[Yt+vt]??-130)-.37*vt*vt);return H},mt=10*D+1.36*qt(3*D+.46)+.48*qt(5*D),Mt=17*D+.9*It(4*D+.4)-.77*qt(7*D),ft=xt=>qt(mt-.79*xt)+.49*It(Mt+xt*1.29)+.23*qt(27*D+.91*It(9*D)+xt*3.6),Tt=xt=>ee(ut,tt,xt),Ht=[];for(let xt=0;xt<152;xt++){let Yt=xt/140,H=Tt(Yt),vt=Be(1,Yt),ot=It(vt*ue),gt=4*vt*(1-vt),Pt=ft(vt),ht=.46*Q+2.18*b+3.89*w,Rt=Pt*(.45*Q+2.91*w+3.39*b+2.54)+1.36*It(21*D+1.94*It(6*D)+vt*1.12),Wt=At(vt/.15)*Math.pow(1-vt,3)*(1.35*It(34*D+.36*qt(7*D))+.9*It(52*D+vt*5.8)),Xt=ee(J,st,Yt)+(ht+Rt)*gt+Wt;Xt+=b*(3.05*It(ue*vt)-1.7*It(2*ue*vt))+2.78*w*ot,Xt+=6.3*wt*ot*qt(14*D-.8),Xt-=2.18*Q*At((vt-.59)/.41);let zt=At((Yt-.595)/.367)*N;Xt=ee(Xt,re(st,st+1.44*(1-vt)+52*(1-vt)**2)+.36*It(8*D)*ot,zt*.293),Xt+=N*At((vt-.86)/.14)*1.04*(1+qt(9*D+.66));let te=Y(H)+ee(2.1,3.12,Q);Ht.push(s(Xt,te,4.5))}return{s:C,c:z,r0:ut,r1:tt,y1:st,h0:J,length:Et,rise:_t,side:b,b:w,f:Q,crestA:mt,crestB:Mt,pleatProfile:ft,radiusAt:Tt,guide:Ht}});for(let D of at)D.heights=D.guide.map((G,C)=>C?C===140||C>148?G:.29*G+.21*(D.guide[C+1]+D.guide[C-1])+.145*(D.guide[C+2]+D.guide[re(C-2,0)]):D.h0);let St=(D,G,C)=>{let z=Math.round(D*n/ze)%n,W=at[z],{s:J,c:it,r0:ut,r1:Q,h0:w,side:b,b:N,f:V,length:tt,rise:st,crestA:Et,crestB:_t}=W,wt=G*(C?tt:1),$=At((G-.28)/.63),Y=At((G-.76)/.24),mt=C?((b*4.04+V*3.75+N*.69)*It(14*D+1.21*qt(6*D)+3.58*G)+b*3.9)*$:0,Mt=W.radiusAt(wt)+mt,ft=co((Mt-ut)/(Q-ut)/1.065)*149.1,Tt=Math.floor(ft),Ht=ft-Tt,xt=0;for(let Rt=-2;Rt<=2;Rt++){let Wt=at[(z+n+Rt)%n],Xt=ee(Wt.heights[Tt],Wt.heights[Tt+1],Ht);xt+=(Rt===0?.46:_e(Rt)===1?.22:.05)*Xt}if(xt=ee(w,xt,At(G/.072)),C){let Rt=It(ue*At((G-.52)/.48)),Wt=It(15*D-.85*It(8*D)+2*G)+.53*qt(23*D+It(7*D)-G*3.4),Xt=Rt*(2.21+.88*V+b*.52)*Wt,zt=1.28*It(37*D+.83*qt(9*D)-4*G)*It(ue*G)**2,te=st*At((G-.35)/.626)+Xt+zt+1.36*It(21*D+It(11*D))*Y,jt=1.02+At(G/.24)*1.46+re(0,te);xt+=jt+2.12*Rt;let le=(1.43+It(D*12+2.65))*b*2.35;xt+=le*It(ue*G)**2+b*2.11*Rt,xt-=3.17*V*At((G-.61)/.39)*Le(-((D>ue?ze-D:D)**2)/.036),xt+=It(D*11+.51)*V*Y*1.24}let Yt=At((_e(J)-.59)/.28)*At((Mt-72)/15),H=At((18-xt)/18)*Yt,vt=At((_e(J)-.21)/.32)*At((.86-_e(J))/.24)*At((it-.25)/.43),ot=Yt*At((xt-4)/23)*At((72-xt)/39),gt=Mt+ot*(2.57+2.46*qt(12*D+.51))-H*(.12+.48*It(11*D+.22))+vt*At((wt-.58)/.38)*(3.47*qt(16*D+.94)-.68);xt<18&&Yt>.01&&(xt=ee(xt,.53+(xt-.53)*.55,H));let Pt=(.058+.025*qt(_t))*Math.exp(-G*5.82),ht=Xe(C?Hh.color:ao.color).map(Rt=>Rt*(.993-Pt-.029*(1-G)*It(_t+1.8*G)));return[gt*J,xt,gt*it,ht]},yt=t("\u5185\u5C42\u971C\u84DD\u7F0E\u88D9",ao,n,140,(D,G)=>St(D,G,!1),!0),B=t("\u5916\u5C42\u94F6\u95EA\u8584\u7EB1",Hh,n,136,(D,G)=>St(D,G,!0),!0);function et(D,G,C){let z=D.geometry,W=z.attributes.position,J=new Float32Array(W.count*2),it=new Float32Array(W.count);for(let ut=0;ut<n;ut++){let Q=ze*ut/n,w=at[ut],b=0;for(let N=G;N>=0;N--){let V=ut+N*n,tt=N/G,st=42+tt*(C?86:80);N!==G&&(b+=Math.hypot(W.getX(V)-W.getX(V+n),W.getY(V)-W.getY(V+n),W.getZ(V)-W.getZ(V+n))),J[2*V]=st*It(Q),J[2*V+1]=st*qt(Q),it[V]=b}}return z.setAttribute("loomUV",new Me(J,2)),it}et(yt,140,!1);let pt=et(B,136,!0),dt=B.geometry,bt=dt.attributes.position,Ft=dt.attributes.normal,Dt=t("\u5916\u5C42\u73CD\u73E0\u767D\u7F0E\u5305\u8FB9",{color:"fcfaff",weave:29,sheen:.36},n,12,(D,G)=>{let z=Math.round(D*n/ze)%n+136*n,W=G*2.85;for(;z>n&&pt[z-n]<W;)z-=n;let J=de().fromBufferAttribute(bt,z),it=de().fromBufferAttribute(bt,z-n),ut=co((W-pt[z])/(pt[z-n]-pt[z]+1e-4)),Q=de().fromBufferAttribute(Ft,z).lerp(de().fromBufferAttribute(Ft,z-n),ut);return Q.y<0&&Q.negate(),J.lerp(it,ut).addScaledVector(Q,.109+.114*It(G*ue)).toArray()});for(let[D,G,C,z,W]of[[Dt,0,"\u5916\u5C42\u6298\u53E3",{color:"f1f3fc",weave:29},.194],[yt,140,"\u5185\u5C42\u6298\u53E3",{color:"a2c4f1",weave:27},.266]]){let J=D.geometry.attributes.position;i.pipe(C,z,gs(n,it=>de().fromBufferAttribute(J,Math.round(n*it/ze)%n+G*n).toArray()),W,!0,840,6)}t("\u62BD\u8936\u8170\u7F1D",ao,n,10,(D,G)=>{let[C,z,W]=a(D),J=Math.hypot(C,W);return[C*(1+.44*qt(G*ze)/J),z+.52+.65*It(G*ze),W*(1+.44*qt(G*ze)/J)]},!0)}function Qh(i){let r=new Uint8Array(37762200),o=(c,l,u)=>Math.floor(c/.88+185)+370*(Math.floor(l/.88+4)+378*Math.floor(u/.88+135));for(let{mesh:c,geometry:l}of i){if(!/^(内层|外层|绸缎坐身|冰蓝缎身|雪杖|雪花|发箍|耳际|胸前|烟紫缎带|结心内褶|星杖|烫金|银丝尖帽|香槟纱|帽尖|琉璃|背翼|烟紫缎面头箍)/.test(c.name))continue;let u=l.attributes.position.array,h=l.index.array;for(let p=0;p<h.length;p+=3){let f=h[p]*3,g=h[p+1]*3,y=h[p+2]*3,m=u[f],d=u[f+1],_=u[f+2],v=u[g]-m,x=u[g+1]-d,A=u[g+2]-_,T=u[y]-m,P=u[y+1]-d,L=u[y+2]-_,S=1+Math.floor(3.5*re(Math.hypot(v,x,A),Math.hypot(T,P,L)));for(let M=0;M<=S;M++)for(let E=0;E<=S-M;E++){let O=o(m+(M*v+E*T)/S,d+(M*x+E*P)/S,_+(M*A+E*L)/S);if(!(r[O]>=2)){for(let F=-1;F<=1;F++)for(let q=-1;q<=1;q++){let X=O+F+q*370*378;r[X-370]|=1,r[X]|=1,r[X+370]|=1}r[O]=2}}}}let a=(c,l,u,h=!1)=>_e(c)<158&&l<322&&l>-1&&u>-112&&u<112&&r[o(c,l,u)]>=(h?2:1);for(let{mesh:c,style:l}of i)/前伸的绒脚|裙底接腿|裙后绒尾|绒手|头巾|立耳|白绒脸颊/.test(c.name)&&(l.atSkirt=a)}var{sin:Pi,cos:ev,PI:nv,hypot:tu,min:Ys,max:iv}=Math,ho=i=>(i=Ys(1,iv(0,i)),i*i*(3-2*i));function eu(i){let t=i.pieces.find(d=>d.mesh.name==="\u51B0\u84DD\u7F0E\u8EAB").geometry,{position:e,uv:n}=t.attributes,s=n.array.findIndex((d,_)=>_%2===1&&d>0)>>1,r=e.count/s-1,o=s>>1,a=t.clone(),c=a.attributes.position,l=new Float32Array(e.count),u=new Uint8Array(e.count);for(let d of i.pieces)for(let _ of d.mesh.userData.closingLoop||[])u[_]=1;let h=new Uint8Array(e.count);for(let d of t.index.array)h[d]=1;for(let d=0;d<=r;d++)for(let _=0;_<s;_++){let v=_+d*s;l[v]=h[v]?Ys(d,r-d,32):0,_&&d&&(l[v]=Ys(l[v],l[v-1]+1,l[v-s]+1))}for(let d=e.count-s-2;d>=0;d--)l[d]=Ys(l[d],l[d+1]+1,l[d+s]+1);let p=new Float32Array(2*e.count),f=new Float32Array(s+1),g=s*Math.round(r*.49);for(let d=0;d<s;d++){let _=g+(d+o)%s,v=g+(d+o+1)%s;f[d+1]=f[d]+tu(e.getX(v)-e.getX(_),e.getZ(v)-e.getZ(_))}for(let d=0;d<=r;d++)for(let _=0;_<s;_++){let v=_+d*s,x=e.getX(v),A=e.getY(v),T=e.getZ(v),P=tu(x,T),L=f[(_+o)%s]-f[o],S=d/r,M=2*nv*_/s,E=ho((l[v]-1)/8)*ho((d-6)/7)*ho((r-d)/7),O=Pi(M*15+1.25*S+.48*Pi(6*M))*.24+ev(9*M-1.7*S)*.145,F=(.5+.5*Pi(M*26+.9*Pi(M*11)-2.5*S))**3,q=1-ho((S-.21)/.44),X=u[v]?0:.032+E*(.59+O+(.12+.41*q)*F);c.setXYZ(v,x+x*X/P,A,T+T*X/P),p[2*v]=L+.36*Pi(M*15+2*S)+.19*Pi(M*26-2.5*S),p[2*v+1]=(A-e.getY(_))*1.026+.38*Pi(M*7+S)}a.computeVertexNormals();let y=e.count,m=Array.from(a.index.array);for(let d=0;d<m.length;d+=3)if(Ys(m[d]%s,m[d+1]%s,m[d+2]%s)===o-1)for(let v=d;v<d+3;v++)m[v]%s===o&&(m[v]=y+Math.floor(m[v]/s));a.setIndex(m),a.deleteAttribute("tint"),a.setAttribute("loomUV",new Me(p,2));for(let[d,_]of Object.entries(a.attributes)){let v=_.itemSize,x=new Float32Array((y+r+1)*v);x.set(_.array);for(let A=0;A<=r;A++){let T=o+A*s;x.set(x.subarray(v*T,v*(T+1)),(y+A)*v),d==="loomUV"&&(x[(y+A)*v]+=f[s])}a.setAttribute(d,new Me(x,v))}a.computeBoundingSphere(),i.put(a,{color:"aacafa",weave:28,alpha:.615,order:4,snowNet:!0},"\u5916\u5C42\u8863\u8EAB\u5E7B\u5F69\u7F51\u7EB1")}var{sin:Kt,cos:ie,PI:ke,sqrt:sv,pow:rv,min:ex,max:xs,exp:ov,abs:av}=Math,nu=2*ke,iu={color:"c4bead",weave:4,metal:.43,shimmer:.61};function cv(i){for(let n of[-1,1]){let s={color:"ffdae4",napDir:4,velvet:1,pile:12.05,thick:.416,density:5.19,fall:.27,lock:!0},r=Xe(s.color),o=(a,c)=>{let l=nn(ie(ke*c),.84),u=rv(xs(0,Kt(ke*c)),.615),h=n*(39.48+1.09*c+.9*Kt(ke*c))+35.7*u*nn(ie(a),.855),p=-4+5*c+23.8*u*nn(Kt(a),.94)+n*(h-n*37)*.08+4.3*Kt(ke*c),f=267-(55.9+n*.79)*l-1.64*u*n*ie(a),g=ov(-((ie(a)/.073)**2))*At(-Kt(a));return[h,f,p+.65*g,r.map(y=>y*(1-.041*g-.091*(1-At((f-233)/30))-.048*xs(0,-n*ie(a))))]};i.sheet(n<0?"\u5DE6\u7ACB\u8033":"\u53F3\u7ACB\u8033",s,158,136,o,!0)}let t=(n,s,r)=>{let o=(n/nu-.5)*4.115,a=av(o),c=ie(o),l=Kt(o),u=.74+.26*At((2.0575-a)/.24),h=27.45*o+1.115*Kt(6*o)+1.59*Kt(3*o+.54)+.59*Kt(11*o+.3)+1.08*r,p=h+1.13*s+.8*Kt(4*o-.54*s)+.295*Kt(h+.66*s),f=Kt(p)+.15*Kt(2*p+1),g=A=>s*u*(1+.058*Kt(6*o-.6*r)+A*.037*Kt(3*o+.3*s)),y=(r===0?24.7:28.2)+2.76*ie(3*o+.22)+1.28*ie(10*o),m=g(1)*(y+1.41*ie(p)+.83*ie(13*o)),d=g(0)*(2.3*Kt(p+.53)+1.33*ie(8*o)+.97*Kt(15*o))+.43*ie(h),_=(90.52+m-5.71*c)*l+d*c,v=178.4+(70.25+m)*c-d*l-2.14*xs(0,-c),x=12.1+23.31*c+1.85*xs(0,l)+1.58*f+g(0)*((7.22+1.55*Kt(5*o))*f+2.82*Kt(7*o+.28*r)-r*10.53+3.69)+3.3*(1-r);return[_,v,x]},e=i.sheet("\u8033\u9645\u62BD\u8936\u6839\u90E8",{color:"c4d6fa",weave:29},318,9,(n,s)=>{let[r,o,a]=t(n,.069*s,0);return[r,o,a-6.6*s+1.21]},!1,!1);for(let n of[1,0]){let s=i.sheet(n?"\u8033\u9645\u540E\u5C42\u96FE\u84DD\u7EB1":"\u8033\u9645\u524D\u5C42\u51B0\u6676\u7EB1",{color:n?"bbcffb":"d6deff",alpha:n?.57:.468,order:9-n,weave:28},820,40,(r,o)=>t(r,o,n),!1,!1);Zh(s,571,31)}}function lv(i){let t=de(-76.6,78.6,39.24),e=de(-98.1,149.1,57.4),n=e.clone().sub(t).normalize(),s=n.clone().cross(de(0,0,1)).normalize(),r=s.clone().cross(n).normalize(),o=(v,x,A)=>t.clone().lerp(e,v).addScaledVector(s,x).addScaledVector(r,A).toArray(),a={color:"c9c7ce",weave:30,metal:.13};i.sheet("\u96EA\u6756\u7070\u94F6\u6BE1\u67C4",a,50,134,(v,x)=>o(x,3.71*nn(ie(v),.49),1.79*nn(Kt(v),.43))),i.ell("\u96EA\u6756\u5706\u6298\u7AEF",a,t.toArray(),[3.69,2.87,1.77]);for(let v of[-1,1])for(let x of[-1,1]){let A=v*2.12;i.pipe("\u96EA\u6756\u538B\u7EBF",{color:"8d8e99",weave:10},Ri(52,T=>o(T,A,x*1.78)),.268,!1,68,6);for(let T=0;T<20;T++){let P=(T+.13)/20;i.pipe("\u8D34\u9762\u5E73\u7EE3",{...iu,color:"d9dce2",weave:10},Ri(5,L=>o(P+.036*L,A+.03*Kt(ke*L),x*(1.8+.23*Kt(ke*L)))),.198,!1,7,5)}}let c={color:"80b4e9",weave:30},l={color:"f5f6fe",weave:10,sheen:.21},u=(v,x,A,T)=>[e.x+x*Kt(v)+A*ie(v),e.y+x*ie(v)-A*Kt(v),e.z+T-.117*x*ie(v)-.069*A*ie(v)],h=.284,p=new Os,f=[[6.39,-3.69],[9.3,-4.26],[12.11,-7.16],[13.7,-7.63],[14.9,-7.13],[15.72,-5.64],[15.1,-3.91],[13.91,-2.54],[17.43,-2.88],[19.68,-2.39],[20.92,-.86],[20.98,0],[20.92,.86],[19.68,2.39],[17.43,2.88],[13.91,2.54],[15.1,3.91],[15.72,5.64],[14.9,7.13],[13.7,7.63],[12.11,7.16],[9.3,4.26]],g=[];for(let v=0;v<6;v++){let x=ke*v/3+h;for(let[A,T]of f)g.push([A*Kt(x)+T*ie(x),A*ie(x)-T*Kt(x)])}let y=(v,x)=>[(v[0]+x[0])*.5,(v[1]+x[1])*.5];p.moveTo(...y(g[0],g.at(-1))),g.forEach((v,x)=>p.quadraticCurveTo(...v,...y(v,g[(x+1)%g.length]))),p.closePath();let m=new Yr(p,{depth:2.62,steps:1,bevelThickness:.65,bevelSize:.35,bevelSegments:4,curveSegments:4}),d=m.attributes.position;for(let v=0;v<d.count;v++)d.setZ(v,d.getZ(v)-1.31-.117*d.getY(v)-.069*d.getX(v));m.translate(...e.toArray()),m.computeVertexNormals(),i.put(m,c,"\u96EA\u82B1\u84DD\u6BE1\u8D34\u5E03");let _=(v,x,A,T)=>{let P=x*Kt(v)+A*ie(v),L=x*ie(v)-A*Kt(v);return[e.x+P,e.y+L,e.z+T-.117*L-.069*P]};i.sheet("\u96EA\u82B1\u6BE1\u82AF",c,78,18,(v,x)=>_(v,10.1*Kt(x*ke),0,1.8*ie(x*ke)));for(let v=0;v<6;v++){let x=v*ke/3+h;for(let A of[-1,1]){let T=A*1.93,P=(E,O,F=0)=>_(x,E,O,T+A*F),L=(E,O,F,q,X)=>{i.pipe("\u96EA\u82B1\u767D\u7EE3\u679D",l,[P(E,O),P(F,q)],X*.95,!1,10,12);let I=Math.hypot(F-E,q-O),k=Math.ceil(I/.408);for(let U=0;U<k;U++){let nt=(U+.5)/k,rt=ee(E,F,nt),at=ee(O,q,nt),St=Ri(6,yt=>{let B=ie(ke*yt)*X,et=.21+Kt(ke*yt)*X*.9;return P(rt-B*(q-O)/I+.21*(yt-.5),at+B*(F-E)/I,et)});i.pipe("\u8D34\u9762\u5E73\u7EE3",l,St,.182,!1,6,4)}i.ell("\u96EA\u82B1\u7EE3\u70B9",l,P(F,q),[X,X,X],void 0,12)};L(6,0,18.22,0,1.18),L(10.83,0,13.91,5.06,.96),L(10.83,0,13.91,-5.06,.96),i.ell("\u96EA\u82B1\u7EE3\u73E0",l,P(18.13,0),[1.75,1.79,1.17],void 0,16);let S=de(...P(6.48,0)),M=de(..._(x+ke/3,6.48,0,T));i.pipe("\u96EA\u82B1\u516D\u89D2\u9501\u7EE3",l,[S.toArray(),M.toArray()],2.08,!1,12,12),i.ell("\u96EA\u82B1\u89D2\u70B9",l,S.toArray(),[2.08,2.08,2.08],void 0,14);for(let E=0;E<16;E++){let O=S.clone().lerp(M,(E+.5)/16).sub(e),F=Ri(6,q=>{let X=ke*q;return[e.x+O.x*(1+.309*ie(X)),e.y+O.y*(1+.309*ie(X)),e.z+O.z+A*(.49+1.5*Kt(X))]});i.pipe("\u8D34\u9762\u5E73\u7EE3",l,F,.196,!1,7,5)}}}Bc(i,"\u96EA\u6756\u4E73\u767D\u4E1D\u5E26",{color:"fffaf6",weave:29},[[-95,136,56],[-96,117,52],[-95,93,45],[-96,80,42],[-92,63,36]].map(v=>de(...v)),1.64,v=>.27+1.08*Kt(v*5+.46),.58),Bc(i,"\u96EA\u6756\u4E1D\u5E26\u56DE\u6298",{color:"fcfcff",weave:29},[[-96,136,55],[-92,116,50],[-88,102,44],[-84,86,36]].map(v=>de(...v)),1.38,v=>.71+.74*Kt(v*6),.57)}function hv(i){for(let n of[-1,1])for(let s of[!1,!0]){let o=Nc((s?[[0,0],[7,12],[22,27],[45,36],[51,31],[49,19],[44,14],[41,5],[32,-6],[22,-3],[12,-2]]:[[1,1],[12,1],[26,-4],[34,-10],[33,-16],[30,-20],[30,-23],[26,-27],[21,-26],[13,-20],[7,-12]]).map(([c,l])=>[c,l,0]),!0,.51),a=(c,l)=>{let u=o(c/nu),h=ee(s?21:15,u.x,l),p=ee(s?14:-8,u.y,l),f=-(44.1+.063*h+.92*Kt(ke*l)*Kt(.16*h+.48)+(s?4.95*At((p-7)/24):1.3+.812*xs(0,-p)));return[(h+1.32)*n,85.5+(s?p+1.36:1.265*p-.15),f+(s?-1:1.36)]};i.sheet(s?"\u7409\u7483\u4E0A\u7FFC":"\u7409\u7483\u4E0B\u7FFC",{color:"a2c2ff",weave:22,alpha:.7,order:s?11:10},156,42,a,n<0),i.pipe("\u80CC\u7FFC\u7EC6\u91D1\u9501\u8FB9",{...iu,color:"ddccab"},gs(192,c=>a(c,1)),.52,!0,204,9)}let e=(n,s)=>[11.67*s*Kt(n)**3,85.5+s*.698*(13*ie(n)-5*ie(2*n)-2*ie(3*n)-ie(4*n)+2),-49.87-3.93*sv(xs(0,1-s*s))];i.sheet("\u80CC\u7FFC\u7C89\u7F0E\u5FC3\u6263",{color:"feb8ce",weave:15,sheen:.39},144,32,e,!0),i.pipe("\u80CC\u7FFC\u7C89\u5FC3\u523A\u7EE3",{color:"ffd7ea",weave:10},gs(125,n=>e(n,.9)),.88,!0,154,8),i.ell("\u80CC\u7FFC\u5FC3\u6263\u5E95\u5EA7",{color:"f6b2ca",weave:1},[0,85.5,-46.49],[7.55,6.9,4.52]),i.ell("\u80CC\u7FFC\u7F0E\u7ED3",{color:"bed2f0",weave:1},[0,85.5,-42.5],[8.24,6.95,4.28])}function uv(i){let t=(e,n)=>{let s=79.5+1.21*ie(e)-3.3*Kt(e)**2+.28*Kt(6*e)+n*4.08,r=40.64+1.2*ie(e*2)+.84*Kt(e*9)+.61*ie(e*16)-.87*n+.3*Kt(n*ke);return[r*Kt(e),s,r*ie(e)]};i.sheet("\u73CD\u73E0\u767D\u8170\u5C01",{color:"fbf9ff",weave:29},380,16,t);for(let e of[0,1])i.pipe("\u8170\u5C01\u9501\u8FB9",{color:"e8e6f1",weave:10},gs(400,n=>t(n,e)),.22,!0,428,7)}function su(i=.8){let t=Uc();Yh(t),zc(t,-1),zc(t,1),Xh(t.pieces),cv(t),jh(t),$h(t),lv(t),hv(t),uv(t),Kh(t.pieces),eu(t),Qh(t.pieces);let e=t.finish(i);return e.name="\u96EA\u306E\u30D5\u30A7\u30A2\u30EA\u30FC",e}Fh(()=>{let i=new zr({canvas:document.querySelector(".volume"),alpha:!0,antialias:!0,powerPreference:"high-performance"});return i.setClearColor(0,0),{renderer:i,model:su(matchMedia("(pointer:coarse)").matches?.5:.81)}});})();
