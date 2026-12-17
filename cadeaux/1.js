(()=>{var qa="170";var Lh=0,Tc=1,Dh=2;var Rl=1,Uh=2,Mn=3,Vn=0,Oe=1,Ze=2,zn=0,Fi=1,Ac=2,Cc=3,Rc=4,Nh=5,oi=100,Fh=101,Oh=102,Bh=103,zh=104,kh=200,Vh=201,Hh=202,Gh=203,wo=204,Eo=205,Wh=206,Xh=207,qh=208,Yh=209,Zh=210,$h=211,Jh=212,Kh=213,Qh=214,To=0,Ao=1,Co=2,ki=3,Ro=4,Po=5,Io=6,Lo=7,Pl=0,jh=1,tu=2,kn=0,eu=1,nu=2,iu=3,su=4,ru=5,ou=6,au=7;var Il=300,Vi=301,Hi=302,Do=303,Uo=304,Pr=306,No=1e3,li=1001,Fo=1002,rn=1003,cu=1004;var Us=1005;var He=1006,Wr=1007;var hi=1008,Ll=1008,Tn=1009,Dl=1010,Ul=1011,ms=1012,Ya=1013,ui=1014,Sn=1015,xs=1016,Za=1017,$a=1018,Gi=1020,Nl=35902,Fl=1021,Ol=1022,nn=1023,Bl=1024,zl=1025,Oi=1026,Wi=1027,kl=1028,Ja=1029,Vl=1030,Ka=1031;var Qa=1033,ir=33776,sr=33777,rr=33778,or=33779,Oo=35840,Bo=35841,zo=35842,ko=35843,Vo=36196,Ho=37492,Go=37496,Wo=37808,Xo=37809,qo=37810,Yo=37811,Zo=37812,$o=37813,Jo=37814,Ko=37815,Qo=37816,jo=37817,ta=37818,ea=37819,na=37820,ia=37821,ar=36492,sa=36494,ra=36495,Hl=36283,oa=36284,aa=36285,ca=36286;var cr=2300,la=2301,Xr=2302,Pc=2400,Ic=2401,Lc=2402;var lu=3200,hu=3201;var uu=0,fu=1,Bn="",Ye="srgb",Ki="srgb-linear",Ir="linear",se="srgb";var Mi=7680;var Dc=519,du=512,pu=513,mu=514,Gl=515,gu=516,_u=517,vu=518,xu=519,Uc=35044;var Nc="300 es",wn=2e3,lr=2001,Hn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Te=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var qr=Math.PI/180,ha=180/Math.PI;function ys(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Te[i&255]+Te[i>>8&255]+Te[i>>16&255]+Te[i>>24&255]+"-"+Te[t&255]+Te[t>>8&255]+"-"+Te[t>>16&15|64]+Te[t>>24&255]+"-"+Te[e&63|128]+Te[e>>8&255]+"-"+Te[e>>16&255]+Te[e>>24&255]+Te[n&255]+Te[n>>8&255]+Te[n>>16&255]+Te[n>>24&255]).toLowerCase()}function Ce(i,t,e){return Math.max(t,Math.min(e,i))}function yu(i,t){return(i%t+t)%t}function Yr(i,t,e){return(1-e)*i+e*t}function rs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ht=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class i{constructor(t,e,n,s,r,a,o,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h)}set(t,e,n,s,r,a,o,c,h){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],f=n[4],l=n[7],m=n[2],p=n[5],g=n[8],_=s[0],d=s[3],u=s[6],y=s[1],x=s[4],v=s[7],A=s[2],T=s[5],C=s[8];return r[0]=a*_+o*y+c*A,r[3]=a*d+o*x+c*T,r[6]=a*u+o*v+c*C,r[1]=h*_+f*y+l*A,r[4]=h*d+f*x+l*T,r[7]=h*u+f*v+l*C,r[2]=m*_+p*y+g*A,r[5]=m*d+p*x+g*T,r[8]=m*u+p*v+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],f=t[8];return e*a*f-e*o*h-n*r*f+n*o*c+s*r*h-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],f=t[8],l=f*a-o*h,m=o*c-f*r,p=h*r-a*c,g=e*l+n*m+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=l*_,t[1]=(s*h-f*n)*_,t[2]=(o*n-s*a)*_,t[3]=m*_,t[4]=(f*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(n*c-h*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*o)+a+t,-s*h,s*c,-s*(-h*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Zr.makeScale(t,e)),this}rotate(t){return this.premultiply(Zr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Zr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Zr=new qt;function Wl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mu(){let i=hr("canvas");return i.style.display="block",i}var Fc={};function hs(i){i in Fc||(Fc[i]=!0,console.warn(i))}function bu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Su(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function wu(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Kt={enabled:!0,workingColorSpace:Ki,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===se&&(i.r=En(i.r),i.g=En(i.g),i.b=En(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===se&&(i.r=Bi(i.r),i.g=Bi(i.g),i.b=Bi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Bn?Ir:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function En(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Oc=[.64,.33,.3,.6,.15,.06],Bc=[.2126,.7152,.0722],zc=[.3127,.329],kc=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vc=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Kt.define({[Ki]:{primaries:Oc,whitePoint:zc,transfer:Ir,toXYZ:kc,fromXYZ:Vc,luminanceCoefficients:Bc,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:Oc,whitePoint:zc,transfer:se,toXYZ:kc,fromXYZ:Vc,luminanceCoefficients:Bc,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}});var bi,ua=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{bi===void 0&&(bi=hr("canvas")),bi.width=t.width,bi.height=t.height;let n=bi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=bi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=hr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=En(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(En(e[n]/255)*255):e[n]=En(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Eu=0,ur=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=ys(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($r(s[a].image)):r.push($r(s[a]))}else r=$r(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function $r(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ua.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Tu=0,Ge=class i extends Hn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=li,s=li,r=He,a=hi,o=nn,c=Tn,h=i.DEFAULT_ANISOTROPY,f=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=ys(),this.name="",this.source=new ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Il)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case No:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case Fo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case No:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case Fo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=Il;Ge.DEFAULT_ANISOTROPY=1;var pe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],f=c[4],l=c[8],m=c[1],p=c[5],g=c[9],_=c[2],d=c[6],u=c[10];if(Math.abs(f-m)<.01&&Math.abs(l-_)<.01&&Math.abs(g-d)<.01){if(Math.abs(f+m)<.1&&Math.abs(l+_)<.1&&Math.abs(g+d)<.1&&Math.abs(h+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(h+1)/2,v=(p+1)/2,A=(u+1)/2,T=(f+m)/4,C=(l+_)/4,L=(g+d)/4;return x>v&&x>A?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=T/n,r=C/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=L/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=C/r,s=L/r),this.set(n,s,r,e),this}let y=Math.sqrt((d-g)*(d-g)+(l-_)*(l-_)+(m-f)*(m-f));return Math.abs(y)<.001&&(y=1),this.x=(d-g)/y,this.y=(l-_)/y,this.z=(m-f)/y,this.w=Math.acos((h+p+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fa=class extends Hn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:He,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ge(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ur(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends fa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},fr=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var da=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],h=n[s+1],f=n[s+2],l=n[s+3],m=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=h,t[e+2]=f,t[e+3]=l;return}if(o===1){t[e+0]=m,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(l!==_||c!==m||h!==p||f!==g){let d=1-o,u=c*m+h*p+f*g+l*_,y=u>=0?1:-1,x=1-u*u;if(x>Number.EPSILON){let A=Math.sqrt(x),T=Math.atan2(A,u*y);d=Math.sin(d*T)/A,o=Math.sin(o*T)/A}let v=o*y;if(c=c*d+m*v,h=h*d+p*v,f=f*d+g*v,l=l*d+_*v,d===1-o){let A=1/Math.sqrt(c*c+h*h+f*f+l*l);c*=A,h*=A,f*=A,l*=A}}t[e]=c,t[e+1]=h,t[e+2]=f,t[e+3]=l}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],h=n[s+2],f=n[s+3],l=r[a],m=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+f*l+c*p-h*m,t[e+1]=c*g+f*m+h*l-o*p,t[e+2]=h*g+f*p+o*m-c*l,t[e+3]=f*g-o*l-c*m-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,h=o(n/2),f=o(s/2),l=o(r/2),m=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=m*f*l+h*p*g,this._y=h*p*l-m*f*g,this._z=h*f*g+m*p*l,this._w=h*f*l-m*p*g;break;case"YXZ":this._x=m*f*l+h*p*g,this._y=h*p*l-m*f*g,this._z=h*f*g-m*p*l,this._w=h*f*l+m*p*g;break;case"ZXY":this._x=m*f*l-h*p*g,this._y=h*p*l+m*f*g,this._z=h*f*g+m*p*l,this._w=h*f*l-m*p*g;break;case"ZYX":this._x=m*f*l-h*p*g,this._y=h*p*l+m*f*g,this._z=h*f*g-m*p*l,this._w=h*f*l+m*p*g;break;case"YZX":this._x=m*f*l+h*p*g,this._y=h*p*l+m*f*g,this._z=h*f*g-m*p*l,this._w=h*f*l-m*p*g;break;case"XZY":this._x=m*f*l-h*p*g,this._y=h*p*l-m*f*g,this._z=h*f*g+m*p*l,this._w=h*f*l+m*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],h=e[2],f=e[6],l=e[10],m=n+o+l;if(m>0){let p=.5/Math.sqrt(m+1);this._w=.25/p,this._x=(f-c)*p,this._y=(r-h)*p,this._z=(a-s)*p}else if(n>o&&n>l){let p=2*Math.sqrt(1+n-o-l);this._w=(f-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+h)/p}else if(o>l){let p=2*Math.sqrt(1+o-n-l);this._w=(r-h)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+f)/p}else{let p=2*Math.sqrt(1+l-n-o);this._w=(a-s)/p,this._x=(r+h)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,h=e._z,f=e._w;return this._x=n*f+a*o+s*h-r*c,this._y=s*f+a*c+r*o-n*h,this._z=r*f+a*h+n*c-s*o,this._w=a*f-n*o-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let h=Math.sqrt(c),f=Math.atan2(h,o),l=Math.sin((1-e)*f)/h,m=Math.sin(e*f)/h;return this._w=a*l+this._w*m,this._x=n*l+this._x*m,this._y=s*l+this._y*m,this._z=r*l+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,h=2*(a*s-o*n),f=2*(o*e-r*s),l=2*(r*n-a*e);return this.x=e+c*h+a*l-o*f,this.y=n+c*f+o*h-r*l,this.z=s+c*l+r*f-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Jr.copy(this).projectOnVector(t),this.sub(Jr)}reflect(t){return this.sub(Jr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jr=new W,Hc=new Gn,fi=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(je.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(je.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=je.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,je):je.fromBufferAttribute(r,a),je.applyMatrix4(t.matrixWorld),this.expandByPoint(je);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ns.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ns.copy(n.boundingBox)),Ns.applyMatrix4(t.matrixWorld),this.union(Ns)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,je),je.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(os),Fs.subVectors(this.max,os),Si.subVectors(t.a,os),wi.subVectors(t.b,os),Ei.subVectors(t.c,os),Ln.subVectors(wi,Si),Dn.subVectors(Ei,wi),jn.subVectors(Si,Ei);let e=[0,-Ln.z,Ln.y,0,-Dn.z,Dn.y,0,-jn.z,jn.y,Ln.z,0,-Ln.x,Dn.z,0,-Dn.x,jn.z,0,-jn.x,-Ln.y,Ln.x,0,-Dn.y,Dn.x,0,-jn.y,jn.x,0];return!Kr(e,Si,wi,Ei,Fs)||(e=[1,0,0,0,1,0,0,0,1],!Kr(e,Si,wi,Ei,Fs))?!1:(Os.crossVectors(Ln,Dn),e=[Os.x,Os.y,Os.z],Kr(e,Si,wi,Ei,Fs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,je).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(je).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},gn=[new W,new W,new W,new W,new W,new W,new W,new W],je=new W,Ns=new fi,Si=new W,wi=new W,Ei=new W,Ln=new W,Dn=new W,jn=new W,os=new W,Fs=new W,Os=new W,ti=new W;function Kr(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ti.fromArray(i,r);let o=s.x*Math.abs(ti.x)+s.y*Math.abs(ti.y)+s.z*Math.abs(ti.z),c=t.dot(ti),h=e.dot(ti),f=n.dot(ti);if(Math.max(-Math.max(c,h,f),Math.min(c,h,f))>o)return!1}return!0}var Au=new fi,as=new W,Qr=new W,gs=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Au.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;as.subVectors(t,this.center);let e=as.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(as,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(as.copy(t.center).add(Qr)),this.expandByPoint(as.copy(t.center).sub(Qr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},_n=new W,jr=new W,Bs=new W,Un=new W,to=new W,zs=new W,eo=new W,dr=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_n.copy(this.origin).addScaledVector(this.direction,e),_n.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){jr.copy(t).add(e).multiplyScalar(.5),Bs.copy(e).sub(t).normalize(),Un.copy(this.origin).sub(jr);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Bs),o=Un.dot(this.direction),c=-Un.dot(Bs),h=Un.lengthSq(),f=Math.abs(1-a*a),l,m,p,g;if(f>0)if(l=a*c-o,m=a*o-c,g=r*f,l>=0)if(m>=-g)if(m<=g){let _=1/f;l*=_,m*=_,p=l*(l+a*m+2*o)+m*(a*l+m+2*c)+h}else m=r,l=Math.max(0,-(a*m+o)),p=-l*l+m*(m+2*c)+h;else m=-r,l=Math.max(0,-(a*m+o)),p=-l*l+m*(m+2*c)+h;else m<=-g?(l=Math.max(0,-(-a*r+o)),m=l>0?-r:Math.min(Math.max(-r,-c),r),p=-l*l+m*(m+2*c)+h):m<=g?(l=0,m=Math.min(Math.max(-r,-c),r),p=m*(m+2*c)+h):(l=Math.max(0,-(a*r+o)),m=l>0?r:Math.min(Math.max(-r,-c),r),p=-l*l+m*(m+2*c)+h);else m=a>0?-r:r,l=Math.max(0,-(a*m+o)),p=-l*l+m*(m+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,l),s&&s.copy(jr).addScaledVector(Bs,m),p}intersectSphere(t,e){_n.subVectors(t.center,this.origin);let n=_n.dot(this.direction),s=_n.dot(_n)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,h=1/this.direction.x,f=1/this.direction.y,l=1/this.direction.z,m=this.origin;return h>=0?(n=(t.min.x-m.x)*h,s=(t.max.x-m.x)*h):(n=(t.max.x-m.x)*h,s=(t.min.x-m.x)*h),f>=0?(r=(t.min.y-m.y)*f,a=(t.max.y-m.y)*f):(r=(t.max.y-m.y)*f,a=(t.min.y-m.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),l>=0?(o=(t.min.z-m.z)*l,c=(t.max.z-m.z)*l):(o=(t.max.z-m.z)*l,c=(t.min.z-m.z)*l),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,_n)!==null}intersectTriangle(t,e,n,s,r){to.subVectors(e,t),zs.subVectors(n,t),eo.crossVectors(to,zs);let a=this.direction.dot(eo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Un.subVectors(this.origin,t);let c=o*this.direction.dot(zs.crossVectors(Un,zs));if(c<0)return null;let h=o*this.direction.dot(to.cross(Un));if(h<0||c+h>a)return null;let f=-o*Un.dot(eo);return f<0?null:this.at(f/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class i{constructor(t,e,n,s,r,a,o,c,h,f,l,m,p,g,_,d){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h,f,l,m,p,g,_,d)}set(t,e,n,s,r,a,o,c,h,f,l,m,p,g,_,d){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=c,u[2]=h,u[6]=f,u[10]=l,u[14]=m,u[3]=p,u[7]=g,u[11]=_,u[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ti.setFromMatrixColumn(t,0).length(),r=1/Ti.setFromMatrixColumn(t,1).length(),a=1/Ti.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),h=Math.sin(s),f=Math.cos(r),l=Math.sin(r);if(t.order==="XYZ"){let m=a*f,p=a*l,g=o*f,_=o*l;e[0]=c*f,e[4]=-c*l,e[8]=h,e[1]=p+g*h,e[5]=m-_*h,e[9]=-o*c,e[2]=_-m*h,e[6]=g+p*h,e[10]=a*c}else if(t.order==="YXZ"){let m=c*f,p=c*l,g=h*f,_=h*l;e[0]=m+_*o,e[4]=g*o-p,e[8]=a*h,e[1]=a*l,e[5]=a*f,e[9]=-o,e[2]=p*o-g,e[6]=_+m*o,e[10]=a*c}else if(t.order==="ZXY"){let m=c*f,p=c*l,g=h*f,_=h*l;e[0]=m-_*o,e[4]=-a*l,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*f,e[9]=_-m*o,e[2]=-a*h,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let m=a*f,p=a*l,g=o*f,_=o*l;e[0]=c*f,e[4]=g*h-p,e[8]=m*h+_,e[1]=c*l,e[5]=_*h+m,e[9]=p*h-g,e[2]=-h,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let m=a*c,p=a*h,g=o*c,_=o*h;e[0]=c*f,e[4]=_-m*l,e[8]=g*l+p,e[1]=l,e[5]=a*f,e[9]=-o*f,e[2]=-h*f,e[6]=p*l+g,e[10]=m-_*l}else if(t.order==="XZY"){let m=a*c,p=a*h,g=o*c,_=o*h;e[0]=c*f,e[4]=-l,e[8]=h*f,e[1]=m*l+_,e[5]=a*f,e[9]=p*l-g,e[2]=g*l-p,e[6]=o*f,e[10]=_*l+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cu,t,Ru)}lookAt(t,e,n){let s=this.elements;return ke.subVectors(t,e),ke.lengthSq()===0&&(ke.z=1),ke.normalize(),Nn.crossVectors(n,ke),Nn.lengthSq()===0&&(Math.abs(n.z)===1?ke.x+=1e-4:ke.z+=1e-4,ke.normalize(),Nn.crossVectors(n,ke)),Nn.normalize(),ks.crossVectors(ke,Nn),s[0]=Nn.x,s[4]=ks.x,s[8]=ke.x,s[1]=Nn.y,s[5]=ks.y,s[9]=ke.y,s[2]=Nn.z,s[6]=ks.z,s[10]=ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],f=n[1],l=n[5],m=n[9],p=n[13],g=n[2],_=n[6],d=n[10],u=n[14],y=n[3],x=n[7],v=n[11],A=n[15],T=s[0],C=s[4],L=s[8],S=s[12],b=s[1],R=s[5],$=s[9],N=s[13],Z=s[2],J=s[6],G=s[10],st=s[14],H=s[3],P=s[7],B=s[11],D=s[15];return r[0]=a*T+o*b+c*Z+h*H,r[4]=a*C+o*R+c*J+h*P,r[8]=a*L+o*$+c*G+h*B,r[12]=a*S+o*N+c*st+h*D,r[1]=f*T+l*b+m*Z+p*H,r[5]=f*C+l*R+m*J+p*P,r[9]=f*L+l*$+m*G+p*B,r[13]=f*S+l*N+m*st+p*D,r[2]=g*T+_*b+d*Z+u*H,r[6]=g*C+_*R+d*J+u*P,r[10]=g*L+_*$+d*G+u*B,r[14]=g*S+_*N+d*st+u*D,r[3]=y*T+x*b+v*Z+A*H,r[7]=y*C+x*R+v*J+A*P,r[11]=y*L+x*$+v*G+A*B,r[15]=y*S+x*N+v*st+A*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],h=t[13],f=t[2],l=t[6],m=t[10],p=t[14],g=t[3],_=t[7],d=t[11],u=t[15];return g*(+r*c*l-s*h*l-r*o*m+n*h*m+s*o*p-n*c*p)+_*(+e*c*p-e*h*m+r*a*m-s*a*p+s*h*f-r*c*f)+d*(+e*h*l-e*o*p-r*a*l+n*a*p+r*o*f-n*h*f)+u*(-s*o*f-e*c*l+e*o*m+s*a*l-n*a*m+n*c*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],f=t[8],l=t[9],m=t[10],p=t[11],g=t[12],_=t[13],d=t[14],u=t[15],y=l*d*h-_*m*h+_*c*p-o*d*p-l*c*u+o*m*u,x=g*m*h-f*d*h-g*c*p+a*d*p+f*c*u-a*m*u,v=f*_*h-g*l*h+g*o*p-a*_*p-f*o*u+a*l*u,A=g*l*c-f*_*c-g*o*m+a*_*m+f*o*d-a*l*d,T=e*y+n*x+s*v+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return t[0]=y*C,t[1]=(_*m*r-l*d*r-_*s*p+n*d*p+l*s*u-n*m*u)*C,t[2]=(o*d*r-_*c*r+_*s*h-n*d*h-o*s*u+n*c*u)*C,t[3]=(l*c*r-o*m*r-l*s*h+n*m*h+o*s*p-n*c*p)*C,t[4]=x*C,t[5]=(f*d*r-g*m*r+g*s*p-e*d*p-f*s*u+e*m*u)*C,t[6]=(g*c*r-a*d*r-g*s*h+e*d*h+a*s*u-e*c*u)*C,t[7]=(a*m*r-f*c*r+f*s*h-e*m*h-a*s*p+e*c*p)*C,t[8]=v*C,t[9]=(g*l*r-f*_*r-g*n*p+e*_*p+f*n*u-e*l*u)*C,t[10]=(a*_*r-g*o*r+g*n*h-e*_*h-a*n*u+e*o*u)*C,t[11]=(f*o*r-a*l*r-f*n*h+e*l*h+a*n*p-e*o*p)*C,t[12]=A*C,t[13]=(f*_*s-g*l*s+g*n*m-e*_*m-f*n*d+e*l*d)*C,t[14]=(g*o*s-a*_*s-g*n*c+e*_*c+a*n*d-e*o*d)*C,t[15]=(a*l*s-f*o*s+f*n*c-e*l*c-a*n*m+e*o*m)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,h=r*a,f=r*o;return this.set(h*a+n,h*o-s*c,h*c+s*o,0,h*o+s*c,f*o+n,f*c-s*a,0,h*c-s*o,f*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,h=r+r,f=a+a,l=o+o,m=r*h,p=r*f,g=r*l,_=a*f,d=a*l,u=o*l,y=c*h,x=c*f,v=c*l,A=n.x,T=n.y,C=n.z;return s[0]=(1-(_+u))*A,s[1]=(p+v)*A,s[2]=(g-x)*A,s[3]=0,s[4]=(p-v)*T,s[5]=(1-(m+u))*T,s[6]=(d+y)*T,s[7]=0,s[8]=(g+x)*C,s[9]=(d-y)*C,s[10]=(1-(m+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ti.set(s[0],s[1],s[2]).length(),a=Ti.set(s[4],s[5],s[6]).length(),o=Ti.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],tn.copy(this);let h=1/r,f=1/a,l=1/o;return tn.elements[0]*=h,tn.elements[1]*=h,tn.elements[2]*=h,tn.elements[4]*=f,tn.elements[5]*=f,tn.elements[6]*=f,tn.elements[8]*=l,tn.elements[9]*=l,tn.elements[10]*=l,e.setFromRotationMatrix(tn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=wn){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),l=(e+t)/(e-t),m=(n+s)/(n-s),p,g;if(o===wn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===lr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=l,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=wn){let c=this.elements,h=1/(e-t),f=1/(n-s),l=1/(a-r),m=(e+t)*h,p=(n+s)*f,g,_;if(o===wn)g=(a+r)*l,_=-2*l;else if(o===lr)g=r*l,_=-1*l;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-m,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ti=new W,tn=new le,Cu=new W(0,0,0),Ru=new W(1,1,1),Nn=new W,ks=new W,ke=new W,Gc=new le,Wc=new Gn,an=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],f=s[9],l=s[2],m=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-l,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-l,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(m,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-l,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wc.setFromEuler(this),this.setFromQuaternion(Wc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var _s=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pu=0,Xc=new W,Ai=new Gn,vn=new le,Vs=new W,cs=new W,Iu=new W,Lu=new Gn,qc=new W(1,0,0),Yc=new W(0,1,0),Zc=new W(0,0,1),$c={type:"added"},Du={type:"removed"},Ci={type:"childadded",child:null},no={type:"childremoved",child:null},cn=class i extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new an,n=new Gn,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new qt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.multiply(Ai),this}rotateOnWorldAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.premultiply(Ai),this}rotateX(t){return this.rotateOnAxis(qc,t)}rotateY(t){return this.rotateOnAxis(Yc,t)}rotateZ(t){return this.rotateOnAxis(Zc,t)}translateOnAxis(t,e){return Xc.copy(t).applyQuaternion(this.quaternion),this.position.add(Xc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qc,t)}translateY(t){return this.translateOnAxis(Yc,t)}translateZ(t){return this.translateOnAxis(Zc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vs.copy(t):Vs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vn.lookAt(cs,Vs,this.up):vn.lookAt(Vs,cs,this.up),this.quaternion.setFromRotationMatrix(vn),s&&(vn.extractRotation(s.matrixWorld),Ai.setFromRotationMatrix(vn),this.quaternion.premultiply(Ai.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($c),Ci.child=t,this.dispatchEvent(Ci),Ci.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Du),no.child=t,this.dispatchEvent(no),no.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($c),Ci.child=t,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,t,Iu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,Lu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,f=c.length;h<f;h++){let l=c[h];r(t.shapes,l)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),h=a(t.textures),f=a(t.images),l=a(t.shapes),m=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),l.length>0&&(n.shapes=l),m.length>0&&(n.skeletons=m),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let h in o){let f=o[h];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};cn.DEFAULT_UP=new W(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var en=new W,xn=new W,io=new W,yn=new W,Ri=new W,Pi=new W,Jc=new W,so=new W,ro=new W,oo=new W,ao=new pe,co=new pe,lo=new pe,ai=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),en.subVectors(t,e),s.cross(en);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){en.subVectors(s,e),xn.subVectors(n,e),io.subVectors(t,e);let a=en.dot(en),o=en.dot(xn),c=en.dot(io),h=xn.dot(xn),f=xn.dot(io),l=a*h-o*o;if(l===0)return r.set(0,0,0),null;let m=1/l,p=(h*c-o*f)*m,g=(a*f-o*c)*m;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,yn)===null?!1:yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,yn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,yn.x),c.addScaledVector(a,yn.y),c.addScaledVector(o,yn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return ao.setScalar(0),co.setScalar(0),lo.setScalar(0),ao.fromBufferAttribute(t,e),co.fromBufferAttribute(t,n),lo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ao,r.x),a.addScaledVector(co,r.y),a.addScaledVector(lo,r.z),a}static isFrontFacing(t,e,n,s){return en.subVectors(n,e),xn.subVectors(t,e),en.cross(xn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return en.subVectors(this.c,this.b),xn.subVectors(this.a,this.b),en.cross(xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ri.subVectors(s,n),Pi.subVectors(r,n),so.subVectors(t,n);let c=Ri.dot(so),h=Pi.dot(so);if(c<=0&&h<=0)return e.copy(n);ro.subVectors(t,s);let f=Ri.dot(ro),l=Pi.dot(ro);if(f>=0&&l<=f)return e.copy(s);let m=c*l-f*h;if(m<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(n).addScaledVector(Ri,a);oo.subVectors(t,r);let p=Ri.dot(oo),g=Pi.dot(oo);if(g>=0&&p<=g)return e.copy(r);let _=p*h-c*g;if(_<=0&&h>=0&&g<=0)return o=h/(h-g),e.copy(n).addScaledVector(Pi,o);let d=f*g-p*l;if(d<=0&&l-f>=0&&p-g>=0)return Jc.subVectors(r,s),o=(l-f)/(l-f+(p-g)),e.copy(s).addScaledVector(Jc,o);let u=1/(d+_+m);return a=_*u,o=m*u,e.copy(n).addScaledVector(Ri,a).addScaledVector(Pi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Hs={h:0,s:0,l:0};function ho(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ne=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=yu(t,1),e=Ce(e,0,1),n=Ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ho(a,r,t+1/3),this.g=ho(a,r,t),this.b=ho(a,r,t-1/3)}return Kt.toWorkingColorSpace(this,s),this}setStyle(t,e=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let n=Xl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=En(t.r),this.g=En(t.g),this.b=En(t.b),this}copyLinearToSRGB(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return Kt.fromWorkingColorSpace(Ae.copy(this),t),Math.round(Ce(Ae.r*255,0,255))*65536+Math.round(Ce(Ae.g*255,0,255))*256+Math.round(Ce(Ae.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(Ae.copy(this),e);let n=Ae.r,s=Ae.g,r=Ae.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,h,f=(o+a)/2;if(o===a)c=0,h=0;else{let l=a-o;switch(h=f<=.5?l/(a+o):l/(2-a-o),a){case n:c=(s-r)/l+(s<r?6:0);break;case s:c=(r-n)/l+2;break;case r:c=(n-s)/l+4;break}c/=6}return t.h=c,t.s=h,t.l=f,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(Ae.copy(this),e),t.r=Ae.r,t.g=Ae.g,t.b=Ae.b,t}getStyle(t=Ye){Kt.fromWorkingColorSpace(Ae.copy(this),t);let e=Ae.r,n=Ae.g,s=Ae.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Fn),this.setHSL(Fn.h+t,Fn.s+e,Fn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fn),t.getHSL(Hs);let n=Yr(Fn.h,Hs.h,e),s=Yr(Fn.s,Hs.s,e),r=Yr(Fn.l,Hs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ae=new ne;ne.NAMES=Xl;var Uu=0,Xi=class extends Hn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=ys(),this.name="",this.blending=Fi,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wo,this.blendDst=Eo,this.blendEquation=oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mi,this.stencilZFail=Mi,this.stencilZPass=Mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fi&&(n.blending=this.blending),this.side!==Vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==wo&&(n.blendSrc=this.blendSrc),this.blendDst!==Eo&&(n.blendDst=this.blendDst),this.blendEquation!==oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ki&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},pr=class extends Xi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var me=new W,Gs=new Ht,Le=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uc,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Gs.fromBufferAttribute(this,e),Gs.applyMatrix3(t),this.setXY(e,Gs.x,Gs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix3(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix4(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyNormalMatrix(t),this.setXYZ(e,me.x,me.y,me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.transformDirection(t),this.setXYZ(e,me.x,me.y,me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=rs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=rs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=rs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=rs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=rs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array),r=Fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Uc&&(t.usage=this.usage),t}};var mr=class extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var gr=class extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ge=class extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}},Nu=0,qe=new le,uo=new cn,Ii=new W,Ve=new fi,ls=new fi,ye=new W,Be=class i extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wl(t)?gr:mr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qe.makeRotationFromQuaternion(t),this.applyMatrix4(qe),this}rotateX(t){return qe.makeRotationX(t),this.applyMatrix4(qe),this}rotateY(t){return qe.makeRotationY(t),this.applyMatrix4(qe),this}rotateZ(t){return qe.makeRotationZ(t),this.applyMatrix4(qe),this}translate(t,e,n){return qe.makeTranslation(t,e,n),this.applyMatrix4(qe),this}scale(t,e,n){return qe.makeScale(t,e,n),this.applyMatrix4(qe),this}lookAt(t){return uo.lookAt(t),uo.updateMatrix(),this.applyMatrix4(uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ge(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ve.setFromBufferAttribute(r),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,Ve.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,Ve.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(Ve.min),this.boundingBox.expandByPoint(Ve.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(Ve.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ls.setFromBufferAttribute(o),this.morphTargetsRelative?(ye.addVectors(Ve.min,ls.min),Ve.expandByPoint(ye),ye.addVectors(Ve.max,ls.max),Ve.expandByPoint(ye)):(Ve.expandByPoint(ls.min),Ve.expandByPoint(ls.max))}Ve.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ye.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ye));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let h=0,f=o.count;h<f;h++)ye.fromBufferAttribute(o,h),c&&(Ii.fromBufferAttribute(t,h),ye.add(Ii)),s=Math.max(s,n.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Le(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let L=0;L<n.count;L++)o[L]=new W,c[L]=new W;let h=new W,f=new W,l=new W,m=new Ht,p=new Ht,g=new Ht,_=new W,d=new W;function u(L,S,b){h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,S),l.fromBufferAttribute(n,b),m.fromBufferAttribute(r,L),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),f.sub(h),l.sub(h),p.sub(m),g.sub(m);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(_.copy(f).multiplyScalar(g.y).addScaledVector(l,-p.y).multiplyScalar(R),d.copy(l).multiplyScalar(p.x).addScaledVector(f,-g.x).multiplyScalar(R),o[L].add(_),o[S].add(_),o[b].add(_),c[L].add(d),c[S].add(d),c[b].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,S=y.length;L<S;++L){let b=y[L],R=b.start,$=b.count;for(let N=R,Z=R+$;N<Z;N+=3)u(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let x=new W,v=new W,A=new W,T=new W;function C(L){A.fromBufferAttribute(s,L),T.copy(A);let S=o[L];x.copy(S),x.sub(A.multiplyScalar(A.dot(S))).normalize(),v.crossVectors(T,S);let R=v.dot(c[L])<0?-1:1;a.setXYZW(L,x.x,x.y,x.z,R)}for(let L=0,S=y.length;L<S;++L){let b=y[L],R=b.start,$=b.count;for(let N=R,Z=R+$;N<Z;N+=3)C(t.getX(N+0)),C(t.getX(N+1)),C(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,p=n.count;m<p;m++)n.setXYZ(m,0,0,0);let s=new W,r=new W,a=new W,o=new W,c=new W,h=new W,f=new W,l=new W;if(t)for(let m=0,p=t.count;m<p;m+=3){let g=t.getX(m+0),_=t.getX(m+1),d=t.getX(m+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,d),f.subVectors(a,r),l.subVectors(s,r),f.cross(l),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),h.fromBufferAttribute(n,d),o.add(f),c.add(f),h.add(f),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(d,h.x,h.y,h.z)}else for(let m=0,p=e.count;m<p;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),f.subVectors(a,r),l.subVectors(s,r),f.cross(l),n.setXYZ(m+0,f.x,f.y,f.z),n.setXYZ(m+1,f.x,f.y,f.z),n.setXYZ(m+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(o,c){let h=o.array,f=o.itemSize,l=o.normalized,m=new h.constructor(c.length*f),p=0,g=0;for(let _=0,d=c.length;_<d;_++){o.isInterleavedBufferAttribute?p=c[_]*o.data.stride+o.offset:p=c[_]*f;for(let u=0;u<f;u++)m[g++]=h[p++]}return new Le(m,f,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=t(c,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let f=0,l=h.length;f<l;f++){let m=h[f],p=t(m,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],f=[];for(let l=0,m=h.length;l<m;l++){let p=h[l];f.push(p.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(e))}let r=t.morphAttributes;for(let h in r){let f=[],l=r[h];for(let m=0,p=l.length;m<p;m++)f.push(l[m].clone(e));this.morphAttributes[h]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,f=a.length;h<f;h++){let l=a[h];this.addGroup(l.start,l.count,l.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kc=new le,ei=new dr,Ws=new gs,Qc=new W,Xs=new W,qs=new W,Ys=new W,fo=new W,Zs=new W,jc=new W,$s=new W,Me=class extends cn{constructor(t=new Be,e=new pr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Zs.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let f=o[c],l=r[c];f!==0&&(fo.fromBufferAttribute(l,t),a?Zs.addScaledVector(fo,f):Zs.addScaledVector(fo.sub(e),f))}e.add(Zs)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ws.copy(n.boundingSphere),Ws.applyMatrix4(r),ei.copy(t.ray).recast(t.near),!(Ws.containsPoint(ei.origin)===!1&&(ei.intersectSphere(Ws,Qc)===null||ei.origin.distanceToSquared(Qc)>(t.far-t.near)**2))&&(Kc.copy(r).invert(),ei.copy(t.ray).applyMatrix4(Kc),!(n.boundingBox!==null&&ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ei)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,f=r.attributes.uv1,l=r.attributes.normal,m=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=m.length;g<_;g++){let d=m[g],u=a[d.materialIndex],y=Math.max(d.start,p.start),x=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let v=y,A=x;v<A;v+=3){let T=o.getX(v),C=o.getX(v+1),L=o.getX(v+2);s=Js(this,u,t,n,h,f,l,T,C,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let d=g,u=_;d<u;d+=3){let y=o.getX(d),x=o.getX(d+1),v=o.getX(d+2);s=Js(this,a,t,n,h,f,l,y,x,v),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=m.length;g<_;g++){let d=m[g],u=a[d.materialIndex],y=Math.max(d.start,p.start),x=Math.min(c.count,Math.min(d.start+d.count,p.start+p.count));for(let v=y,A=x;v<A;v+=3){let T=v,C=v+1,L=v+2;s=Js(this,u,t,n,h,f,l,T,C,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let d=g,u=_;d<u;d+=3){let y=d,x=d+1,v=d+2;s=Js(this,a,t,n,h,f,l,y,x,v),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function Fu(i,t,e,n,s,r,a,o){let c;if(t.side===Oe?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Vn,o),c===null)return null;$s.copy(o),$s.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo($s);return h<e.near||h>e.far?null:{distance:h,point:$s.clone(),object:i}}function Js(i,t,e,n,s,r,a,o,c,h){i.getVertexPosition(o,Xs),i.getVertexPosition(c,qs),i.getVertexPosition(h,Ys);let f=Fu(i,t,e,n,Xs,qs,Ys,jc);if(f){let l=new W;ai.getBarycoord(jc,Xs,qs,Ys,l),s&&(f.uv=ai.getInterpolatedAttribute(s,o,c,h,l,new Ht)),r&&(f.uv1=ai.getInterpolatedAttribute(r,o,c,h,l,new Ht)),a&&(f.normal=ai.getInterpolatedAttribute(a,o,c,h,l,new W),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let m={a:o,b:c,c:h,normal:new W,materialIndex:0};ai.getNormal(Xs,qs,Ys,m.normal),f.face=m,f.barycoord=l}return f}var vs=class i extends Be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],f=[],l=[],m=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ge(h,3)),this.setAttribute("normal",new ge(f,3)),this.setAttribute("uv",new ge(l,2));function g(_,d,u,y,x,v,A,T,C,L,S){let b=v/C,R=A/L,$=v/2,N=A/2,Z=T/2,J=C+1,G=L+1,st=0,H=0,P=new W;for(let B=0;B<G;B++){let D=B*R-N;for(let Y=0;Y<J;Y++){let Q=Y*b-$;P[_]=Q*y,P[d]=D*x,P[u]=Z,h.push(P.x,P.y,P.z),P[_]=0,P[d]=0,P[u]=T>0?1:-1,f.push(P.x,P.y,P.z),l.push(Y/C),l.push(1-B/L),st+=1}}for(let B=0;B<L;B++)for(let D=0;D<C;D++){let Y=m+D+J*B,Q=m+D+J*(B+1),I=m+(D+1)+J*(B+1),O=m+(D+1)+J*B;c.push(Y,Q,O),c.push(Q,I,O),H+=6}o.addGroup(p,H,S),p+=H,m+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function qi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ie(i){let t={};for(let e=0;e<i.length;e++){let n=qi(i[e]);for(let s in n)t[s]=n[s]}return t}function Ou(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ql(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var Bu={clone:qi,merge:Ie},zu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ku=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Se=class extends Xi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zu,this.fragmentShader=ku,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qi(t.uniforms),this.uniformsGroups=Ou(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},_r=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=wn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},On=new W,tl=new Ht,el=new Ht,be=class extends _r{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ha*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ha*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){On.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(On.x,On.y).multiplyScalar(-t/On.z),On.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(On.x,On.y).multiplyScalar(-t/On.z)}getViewSize(t,e){return this.getViewBounds(t,tl,el),e.subVectors(el,tl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Li=-90,Di=1,pa=class extends cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new be(Li,Di,t,e);s.layers=this.layers,this.add(s);let r=new be(Li,Di,t,e);r.layers=this.layers,this.add(r);let a=new be(Li,Di,t,e);a.layers=this.layers,this.add(a);let o=new be(Li,Di,t,e);o.layers=this.layers,this.add(o);let c=new be(Li,Di,t,e);c.layers=this.layers,this.add(c);let h=new be(Li,Di,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let h of e)this.remove(h);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,f]=this.children,l=t.getRenderTarget(),m=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(l,m,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},vr=class extends Ge{constructor(t,e,n,s,r,a,o,c,h,f){t=t!==void 0?t:[],e=e!==void 0?e:Vi,super(t,e,n,s,r,a,o,c,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ma=class extends on{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new vr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:He}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vs(5,5,5),r=new Se({name:"CubemapFromEquirect",uniforms:qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Oe,blending:zn});r.uniforms.tEquirect.value=e;let a=new Me(s,r),o=e.minFilter;return e.minFilter===hi&&(e.minFilter=He),new pa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},po=new W,Vu=new W,Hu=new qt,bn=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=po.subVectors(n,e).cross(Vu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(po),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Hu.getNormalMatrix(t),s=this.coplanarPoint(po).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ni=new gs,Ks=new W,xr=class{constructor(t=new bn,e=new bn,n=new bn,s=new bn,r=new bn,a=new bn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],h=s[4],f=s[5],l=s[6],m=s[7],p=s[8],g=s[9],_=s[10],d=s[11],u=s[12],y=s[13],x=s[14],v=s[15];if(n[0].setComponents(c-r,m-h,d-p,v-u).normalize(),n[1].setComponents(c+r,m+h,d+p,v+u).normalize(),n[2].setComponents(c+a,m+f,d+g,v+y).normalize(),n[3].setComponents(c-a,m-f,d-g,v-y).normalize(),n[4].setComponents(c-o,m-l,d-_,v-x).normalize(),e===wn)n[5].setComponents(c+o,m+l,d+_,v+x).normalize();else if(e===lr)n[5].setComponents(o,l,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ni)}intersectsSprite(t){return ni.center.set(0,0,0),ni.radius=.7071067811865476,ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(ni)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ks.x=s.normal.x>0?t.max.x:t.min.x,Ks.y=s.normal.y>0?t.max.y:t.min.y,Ks.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ks)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Yl(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Gu(i){let t=new WeakMap;function e(o,c){let h=o.array,f=o.usage,l=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,f),o.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:l}}function n(o,c,h){let f=c.array,l=c.updateRanges;if(i.bindBuffer(h,o),l.length===0)i.bufferSubData(h,0,f);else{l.sort((p,g)=>p.start-g.start);let m=0;for(let p=1;p<l.length;p++){let g=l[m],_=l[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++m,l[m]=_)}l.length=m+1;for(let p=0,g=l.length;p<g;p++){let _=l[p];i.bufferSubData(h,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:s,remove:r,update:a}}var Yi=class i extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),h=o+1,f=c+1,l=t/o,m=e/c,p=[],g=[],_=[],d=[];for(let u=0;u<f;u++){let y=u*m-a;for(let x=0;x<h;x++){let v=x*l-r;g.push(v,-y,0),_.push(0,0,1),d.push(x/o),d.push(1-u/c)}}for(let u=0;u<c;u++)for(let y=0;y<o;y++){let x=y+h*u,v=y+h*(u+1),A=y+1+h*(u+1),T=y+1+h*u;p.push(x,v,T),p.push(v,A,T)}this.setIndex(p),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(_,3)),this.setAttribute("uv",new ge(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Wu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xu=`#ifdef USE_ALPHAHASH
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
#endif`,qu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$u=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ju=`#ifdef USE_AOMAP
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
#endif`,Ku=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qu=`#ifdef USE_BATCHING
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
#endif`,ju=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ef=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sf=`#ifdef USE_IRIDESCENCE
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
#endif`,rf=`#ifdef USE_BUMPMAP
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
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pf=`#define PI 3.141592653589793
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
} // validated`,mf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gf=`vec3 transformedNormal = objectNormal;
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
#endif`,_f=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mf="gl_FragColor = linearToOutputTexel( gl_FragColor );",bf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sf=`#ifdef USE_ENVMAP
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
#endif`,wf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ef=`#ifdef USE_ENVMAP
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
#endif`,Tf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Af=`#ifdef USE_ENVMAP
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
#endif`,Cf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,If=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lf=`#ifdef USE_GRADIENTMAP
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
}`,Df=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Uf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ff=`uniform bool receiveShadow;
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
#endif`,Of=`#ifdef USE_ENVMAP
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
#endif`,Bf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hf=`PhysicalMaterial material;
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
#endif`,Gf=`struct PhysicalMaterial {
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
}`,Wf=`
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
#endif`,Xf=`#if defined( RE_IndirectDiffuse )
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
#endif`,qf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$f=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,td=`#if defined( USE_POINTS_UV )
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
#endif`,ed=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,id=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,od=`#ifdef USE_MORPHTARGETS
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
#endif`,ad=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ld=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ud=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dd=`#ifdef USE_NORMALMAP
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
#endif`,pd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,md=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_d=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Md=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ed=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Td=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ad=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rd=`float getShadowMask() {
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
}`,Pd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Id=`#ifdef USE_SKINNING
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
#endif`,Ld=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dd=`#ifdef USE_SKINNING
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
#endif`,Ud=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Od=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bd=`#ifdef USE_TRANSMISSION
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
#endif`,zd=`#ifdef USE_TRANSMISSION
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
#endif`,kd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xd=`uniform sampler2D t2D;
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
}`,qd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$d=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jd=`#include <common>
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
}`,Kd=`#if DEPTH_PACKING == 3200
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
}`,Qd=`#define DISTANCE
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
}`,jd=`#define DISTANCE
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
}`,tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ep=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,np=`uniform float scale;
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
}`,ip=`uniform vec3 diffuse;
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
}`,sp=`#include <common>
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
}`,rp=`uniform vec3 diffuse;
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
}`,op=`#define LAMBERT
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
}`,ap=`#define LAMBERT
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
}`,cp=`#define MATCAP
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
}`,lp=`#define MATCAP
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
}`,hp=`#define NORMAL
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
}`,up=`#define NORMAL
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
}`,fp=`#define PHONG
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
}`,dp=`#define PHONG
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
}`,pp=`#define STANDARD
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
}`,mp=`#define STANDARD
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
}`,gp=`#define TOON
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
}`,_p=`#define TOON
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
}`,vp=`uniform float size;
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
}`,xp=`uniform vec3 diffuse;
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
}`,yp=`#include <common>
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
}`,Mp=`uniform vec3 color;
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
}`,bp=`uniform float rotation;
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
}`,Sp=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Wu,alphahash_pars_fragment:Xu,alphamap_fragment:qu,alphamap_pars_fragment:Yu,alphatest_fragment:Zu,alphatest_pars_fragment:$u,aomap_fragment:Ju,aomap_pars_fragment:Ku,batching_pars_vertex:Qu,batching_vertex:ju,begin_vertex:tf,beginnormal_vertex:ef,bsdfs:nf,iridescence_fragment:sf,bumpmap_pars_fragment:rf,clipping_planes_fragment:of,clipping_planes_pars_fragment:af,clipping_planes_pars_vertex:cf,clipping_planes_vertex:lf,color_fragment:hf,color_pars_fragment:uf,color_pars_vertex:ff,color_vertex:df,common:pf,cube_uv_reflection_fragment:mf,defaultnormal_vertex:gf,displacementmap_pars_vertex:_f,displacementmap_vertex:vf,emissivemap_fragment:xf,emissivemap_pars_fragment:yf,colorspace_fragment:Mf,colorspace_pars_fragment:bf,envmap_fragment:Sf,envmap_common_pars_fragment:wf,envmap_pars_fragment:Ef,envmap_pars_vertex:Tf,envmap_physical_pars_fragment:Of,envmap_vertex:Af,fog_vertex:Cf,fog_pars_vertex:Rf,fog_fragment:Pf,fog_pars_fragment:If,gradientmap_pars_fragment:Lf,lightmap_pars_fragment:Df,lights_lambert_fragment:Uf,lights_lambert_pars_fragment:Nf,lights_pars_begin:Ff,lights_toon_fragment:Bf,lights_toon_pars_fragment:zf,lights_phong_fragment:kf,lights_phong_pars_fragment:Vf,lights_physical_fragment:Hf,lights_physical_pars_fragment:Gf,lights_fragment_begin:Wf,lights_fragment_maps:Xf,lights_fragment_end:qf,logdepthbuf_fragment:Yf,logdepthbuf_pars_fragment:Zf,logdepthbuf_pars_vertex:$f,logdepthbuf_vertex:Jf,map_fragment:Kf,map_pars_fragment:Qf,map_particle_fragment:jf,map_particle_pars_fragment:td,metalnessmap_fragment:ed,metalnessmap_pars_fragment:nd,morphinstance_vertex:id,morphcolor_vertex:sd,morphnormal_vertex:rd,morphtarget_pars_vertex:od,morphtarget_vertex:ad,normal_fragment_begin:cd,normal_fragment_maps:ld,normal_pars_fragment:hd,normal_pars_vertex:ud,normal_vertex:fd,normalmap_pars_fragment:dd,clearcoat_normal_fragment_begin:pd,clearcoat_normal_fragment_maps:md,clearcoat_pars_fragment:gd,iridescence_pars_fragment:_d,opaque_fragment:vd,packing:xd,premultiplied_alpha_fragment:yd,project_vertex:Md,dithering_fragment:bd,dithering_pars_fragment:Sd,roughnessmap_fragment:wd,roughnessmap_pars_fragment:Ed,shadowmap_pars_fragment:Td,shadowmap_pars_vertex:Ad,shadowmap_vertex:Cd,shadowmask_pars_fragment:Rd,skinbase_vertex:Pd,skinning_pars_vertex:Id,skinning_vertex:Ld,skinnormal_vertex:Dd,specularmap_fragment:Ud,specularmap_pars_fragment:Nd,tonemapping_fragment:Fd,tonemapping_pars_fragment:Od,transmission_fragment:Bd,transmission_pars_fragment:zd,uv_pars_fragment:kd,uv_pars_vertex:Vd,uv_vertex:Hd,worldpos_vertex:Gd,background_vert:Wd,background_frag:Xd,backgroundCube_vert:qd,backgroundCube_frag:Yd,cube_vert:Zd,cube_frag:$d,depth_vert:Jd,depth_frag:Kd,distanceRGBA_vert:Qd,distanceRGBA_frag:jd,equirect_vert:tp,equirect_frag:ep,linedashed_vert:np,linedashed_frag:ip,meshbasic_vert:sp,meshbasic_frag:rp,meshlambert_vert:op,meshlambert_frag:ap,meshmatcap_vert:cp,meshmatcap_frag:lp,meshnormal_vert:hp,meshnormal_frag:up,meshphong_vert:fp,meshphong_frag:dp,meshphysical_vert:pp,meshphysical_frag:mp,meshtoon_vert:gp,meshtoon_frag:_p,points_vert:vp,points_frag:xp,shadow_vert:yp,shadow_frag:Mp,sprite_vert:bp,sprite_frag:Sp},Pt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},fn={basic:{uniforms:Ie([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Ie([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new ne(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Ie([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Ie([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Ie([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new ne(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Ie([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Ie([Pt.points,Pt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Ie([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Ie([Pt.common,Pt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Ie([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Ie([Pt.sprite,Pt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:Ie([Pt.common,Pt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:Ie([Pt.lights,Pt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};fn.physical={uniforms:Ie([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Qs={r:0,b:0,g:0},ii=new an,wp=new le;function Ep(i,t,e,n,s,r,a){let o=new ne(0),c=r===!0?0:1,h,f,l=null,m=0,p=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function _(y){let x=!1,v=g(y);v===null?u(o,c):v&&v.isColor&&(u(v,1),x=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(y,x){let v=g(x);v&&(v.isCubeTexture||v.mapping===Pr)?(f===void 0&&(f=new Me(new vs(1,1,1),new Se({name:"BackgroundCubeMaterial",uniforms:qi(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(A,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),ii.copy(x.backgroundRotation),ii.x*=-1,ii.y*=-1,ii.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ii.y*=-1,ii.z*=-1),f.material.uniforms.envMap.value=v,f.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(wp.makeRotationFromEuler(ii)),f.material.toneMapped=Kt.getTransfer(v.colorSpace)!==se,(l!==v||m!==v.version||p!==i.toneMapping)&&(f.material.needsUpdate=!0,l=v,m=v.version,p=i.toneMapping),f.layers.enableAll(),y.unshift(f,f.geometry,f.material,0,0,null)):v&&v.isTexture&&(h===void 0&&(h=new Me(new Yi(2,2),new Se({name:"BackgroundMaterial",uniforms:qi(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=v,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.toneMapped=Kt.getTransfer(v.colorSpace)!==se,v.matrixAutoUpdate===!0&&v.updateMatrix(),h.material.uniforms.uvTransform.value.copy(v.matrix),(l!==v||m!==v.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,l=v,m=v.version,p=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}function u(y,x){y.getRGB(Qs,ql(i)),n.buffers.color.setClear(Qs.r,Qs.g,Qs.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),c=x,u(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,u(o,c)},render:_,addToRenderList:d}}function Tp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,a=!1;function o(b,R,$,N,Z){let J=!1,G=l(N,$,R);r!==G&&(r=G,h(r.object)),J=p(b,N,$,Z),J&&g(b,N,$,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,v(b,R,$,N),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function c(){return i.createVertexArray()}function h(b){return i.bindVertexArray(b)}function f(b){return i.deleteVertexArray(b)}function l(b,R,$){let N=$.wireframe===!0,Z=n[b.id];Z===void 0&&(Z={},n[b.id]=Z);let J=Z[R.id];J===void 0&&(J={},Z[R.id]=J);let G=J[N];return G===void 0&&(G=m(c()),J[N]=G),G}function m(b){let R=[],$=[],N=[];for(let Z=0;Z<e;Z++)R[Z]=0,$[Z]=0,N[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:$,attributeDivisors:N,object:b,attributes:{},index:null}}function p(b,R,$,N){let Z=r.attributes,J=R.attributes,G=0,st=$.getAttributes();for(let H in st)if(st[H].location>=0){let B=Z[H],D=J[H];if(D===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(D=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(D=b.instanceColor)),B===void 0||B.attribute!==D||D&&B.data!==D.data)return!0;G++}return r.attributesNum!==G||r.index!==N}function g(b,R,$,N){let Z={},J=R.attributes,G=0,st=$.getAttributes();for(let H in st)if(st[H].location>=0){let B=J[H];B===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(B=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(B=b.instanceColor));let D={};D.attribute=B,B&&B.data&&(D.data=B.data),Z[H]=D,G++}r.attributes=Z,r.attributesNum=G,r.index=N}function _(){let b=r.newAttributes;for(let R=0,$=b.length;R<$;R++)b[R]=0}function d(b){u(b,0)}function u(b,R){let $=r.newAttributes,N=r.enabledAttributes,Z=r.attributeDivisors;$[b]=1,N[b]===0&&(i.enableVertexAttribArray(b),N[b]=1),Z[b]!==R&&(i.vertexAttribDivisor(b,R),Z[b]=R)}function y(){let b=r.newAttributes,R=r.enabledAttributes;for(let $=0,N=R.length;$<N;$++)R[$]!==b[$]&&(i.disableVertexAttribArray($),R[$]=0)}function x(b,R,$,N,Z,J,G){G===!0?i.vertexAttribIPointer(b,R,$,Z,J):i.vertexAttribPointer(b,R,$,N,Z,J)}function v(b,R,$,N){_();let Z=N.attributes,J=$.getAttributes(),G=R.defaultAttributeValues;for(let st in J){let H=J[st];if(H.location>=0){let P=Z[st];if(P===void 0&&(st==="instanceMatrix"&&b.instanceMatrix&&(P=b.instanceMatrix),st==="instanceColor"&&b.instanceColor&&(P=b.instanceColor)),P!==void 0){let B=P.normalized,D=P.itemSize,Y=t.get(P);if(Y===void 0)continue;let Q=Y.buffer,I=Y.type,O=Y.bytesPerElement,et=I===i.INT||I===i.UNSIGNED_INT||P.gpuType===Ya;if(P.isInterleavedBufferAttribute){let ct=P.data,pt=ct.stride,xt=P.offset;if(ct.isInstancedInterleavedBuffer){for(let Mt=0;Mt<H.locationSize;Mt++)u(H.location+Mt,ct.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Mt=0;Mt<H.locationSize;Mt++)d(H.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Mt=0;Mt<H.locationSize;Mt++)x(H.location+Mt,D/H.locationSize,I,B,pt*O,(xt+D/H.locationSize*Mt)*O,et)}else{if(P.isInstancedBufferAttribute){for(let ct=0;ct<H.locationSize;ct++)u(H.location+ct,P.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let ct=0;ct<H.locationSize;ct++)d(H.location+ct);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let ct=0;ct<H.locationSize;ct++)x(H.location+ct,D/H.locationSize,I,B,D*O,D/H.locationSize*ct*O,et)}}else if(G!==void 0){let B=G[st];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(H.location,B);break;case 3:i.vertexAttrib3fv(H.location,B);break;case 4:i.vertexAttrib4fv(H.location,B);break;default:i.vertexAttrib1fv(H.location,B)}}}}y()}function A(){L();for(let b in n){let R=n[b];for(let $ in R){let N=R[$];for(let Z in N)f(N[Z].object),delete N[Z];delete R[$]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;let R=n[b.id];for(let $ in R){let N=R[$];for(let Z in N)f(N[Z].object),delete N[Z];delete R[$]}delete n[b.id]}function C(b){for(let R in n){let $=n[R];if($[b.id]===void 0)continue;let N=$[b.id];for(let Z in N)f(N[Z].object),delete N[Z];delete $[b.id]}}function L(){S(),a=!0,r!==s&&(r=s,h(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:d,disableUnusedAttributes:y}}function Ap(i,t,e){let n;function s(h){n=h}function r(h,f){i.drawArrays(n,h,f),e.update(f,n,1)}function a(h,f,l){l!==0&&(i.drawArraysInstanced(n,h,f,l),e.update(f,n,l))}function o(h,f,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,f,0,l);let p=0;for(let g=0;g<l;g++)p+=f[g];e.update(p,n,1)}function c(h,f,l,m){if(l===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<h.length;g++)a(h[g],f[g],m[g]);else{p.multiDrawArraysInstancedWEBGL(n,h,0,f,0,m,0,l);let g=0;for(let _=0;_<l;_++)g+=f[_]*m[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Cp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==nn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let L=C===xs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Tn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Sn&&!L)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",f=c(h);f!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let l=e.logarithmicDepthBuffer===!0,m=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:l,reverseDepthBuffer:m,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:d,maxAttributes:u,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:A,maxSamples:T}}function Rp(i){let t=this,e=null,n=0,s=!1,r=!1,a=new bn,o=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(l,m){let p=l.length!==0||m||n!==0||s;return s=m,n=l.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,m){e=f(l,m,0)},this.setState=function(l,m,p){let g=l.clippingPlanes,_=l.clipIntersection,d=l.clipShadows,u=i.get(l);if(!s||g===null||g.length===0||r&&!d)r?f(null):h();else{let y=r?0:n,x=y*4,v=u.clippingState||null;c.value=v,v=f(g,m,x,p);for(let A=0;A!==x;++A)v[A]=e[A];u.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(l,m,p,g){let _=l!==null?l.length:0,d=null;if(_!==0){if(d=c.value,g!==!0||d===null){let u=p+_*4,y=m.matrixWorldInverse;o.getNormalMatrix(y),(d===null||d.length<u)&&(d=new Float32Array(u));for(let x=0,v=p;x!==_;++x,v+=4)a.copy(l[x]).applyMatrix4(y,o),a.normal.toArray(d,v),d[v+3]=a.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,d}}function Pp(i){let t=new WeakMap;function e(a,o){return o===Do?a.mapping=Vi:o===Uo&&(a.mapping=Hi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Do||o===Uo)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let h=new ma(c.height);return h.fromEquirectangularTexture(i,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ga=class extends _r{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ni=4,nl=[.125,.215,.35,.446,.526,.582],ci=20,mo=new ga,il=new ne,go=null,_o=0,vo=0,xo=!1,ri=(1+Math.sqrt(5))/2,Ui=1/ri,sl=[new W(-ri,Ui,0),new W(ri,Ui,0),new W(-Ui,0,ri),new W(Ui,0,ri),new W(0,ri,-Ui),new W(0,ri,Ui),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],yr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){go=this._renderer.getRenderTarget(),_o=this._renderer.getActiveCubeFace(),vo=this._renderer.getActiveMipmapLevel(),xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=al(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ol(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(go,_o,vo),this._renderer.xr.enabled=xo,t.scissorTest=!1,js(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Vi||t.mapping===Hi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),go=this._renderer.getRenderTarget(),_o=this._renderer.getActiveCubeFace(),vo=this._renderer.getActiveMipmapLevel(),xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:He,minFilter:He,generateMipmaps:!1,type:xs,format:nn,colorSpace:Ki,depthBuffer:!1},s=rl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rl(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ip(r)),this._blurMaterial=Lp(r,t,e)}return s}_compileMaterial(t){let e=new Me(this._lodPlanes[0],t);this._renderer.compile(e,mo)}_sceneToCubeUV(t,e,n,s){let o=new be(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,l=f.autoClear,m=f.toneMapping;f.getClearColor(il),f.toneMapping=kn,f.autoClear=!1;let p=new pr({name:"PMREM.Background",side:Oe,depthWrite:!1,depthTest:!1}),g=new Me(new vs,p),_=!1,d=t.background;d?d.isColor&&(p.color.copy(d),t.background=null,_=!0):(p.color.copy(il),_=!0);for(let u=0;u<6;u++){let y=u%3;y===0?(o.up.set(0,c[u],0),o.lookAt(h[u],0,0)):y===1?(o.up.set(0,0,c[u]),o.lookAt(0,h[u],0)):(o.up.set(0,c[u],0),o.lookAt(0,0,h[u]));let x=this._cubeSize;js(s,y*x,u>2?x:0,x,x),f.setRenderTarget(s),_&&f.render(g,o),f.render(t,o)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=m,f.autoClear=l,t.background=d}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Vi||t.mapping===Hi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=al()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ol());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Me(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;js(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,mo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=sl[(s-r-1)%sl.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,l=new Me(this._lodPlanes[s],h),m=h.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ci-1),_=r/g,d=isFinite(r)?1+Math.floor(f*_):ci;d>ci&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${ci}`);let u=[],y=0;for(let C=0;C<ci;++C){let L=C/_,S=Math.exp(-L*L/2);u.push(S),C===0?y+=S:C<d&&(y+=2*S)}for(let C=0;C<u.length;C++)u[C]=u[C]/y;m.envMap.value=t.texture,m.samples.value=d,m.weights.value=u,m.latitudinal.value=a==="latitudinal",o&&(m.poleAxis.value=o);let{_lodMax:x}=this;m.dTheta.value=g,m.mipInt.value=x-n;let v=this._sizeLods[s],A=3*v*(s>x-Ni?s-x+Ni:0),T=4*(this._cubeSize-v);js(e,A,T,3*v,2*v),c.setRenderTarget(e),c.render(l,mo)}};function Ip(i){let t=[],e=[],n=[],s=i,r=i-Ni+1+nl.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Ni?c=nl[a-i+Ni-1]:a===0&&(c=0),n.push(c);let h=1/(o-2),f=-h,l=1+h,m=[f,f,l,f,l,l,f,f,l,l,f,l],p=6,g=6,_=3,d=2,u=1,y=new Float32Array(_*g*p),x=new Float32Array(d*g*p),v=new Float32Array(u*g*p);for(let T=0;T<p;T++){let C=T%3*2/3-1,L=T>2?0:-1,S=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];y.set(S,_*g*T),x.set(m,d*g*T);let b=[T,T,T,T,T,T];v.set(b,u*g*T)}let A=new Be;A.setAttribute("position",new Le(y,_)),A.setAttribute("uv",new Le(x,d)),A.setAttribute("faceIndex",new Le(v,u)),t.push(A),s>Ni&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function rl(i,t,e){let n=new on(i,t,e);return n.texture.mapping=Pr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function js(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Lp(i,t,e){let n=new Float32Array(ci),s=new W(0,1,0);return new Se({name:"SphericalGaussianBlur",defines:{n:ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ja(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function ol(){return new Se({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ja(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function al(){return new Se({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ja(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function ja(){return`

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
	`}function Dp(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,h=c===Do||c===Uo,f=c===Vi||c===Hi;if(h||f){let l=t.get(o),m=l!==void 0?l.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==m)return e===null&&(e=new yr(i)),l=h?e.fromEquirectangular(o,l):e.fromCubemap(o,l),l.texture.pmremVersion=o.pmremVersion,t.set(o,l),l.texture;if(l!==void 0)return l.texture;{let p=o.image;return h&&p&&p.height>0||f&&p&&s(p)?(e===null&&(e=new yr(i)),l=h?e.fromEquirectangular(o):e.fromCubemap(o),l.texture.pmremVersion=o.pmremVersion,t.set(o,l),o.addEventListener("dispose",r),l.texture):null}}}return o}function s(o){let c=0,h=6;for(let f=0;f<h;f++)o[f]!==void 0&&c++;return c===h}function r(o){let c=o.target;c.removeEventListener("dispose",r);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Up(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&hs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Np(i,t,e,n){let s={},r=new WeakMap;function a(l){let m=l.target;m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);for(let g in m.morphAttributes){let _=m.morphAttributes[g];for(let d=0,u=_.length;d<u;d++)t.remove(_[d])}m.removeEventListener("dispose",a),delete s[m.id];let p=r.get(m);p&&(t.remove(p),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function o(l,m){return s[m.id]===!0||(m.addEventListener("dispose",a),s[m.id]=!0,e.memory.geometries++),m}function c(l){let m=l.attributes;for(let g in m)t.update(m[g],i.ARRAY_BUFFER);let p=l.morphAttributes;for(let g in p){let _=p[g];for(let d=0,u=_.length;d<u;d++)t.update(_[d],i.ARRAY_BUFFER)}}function h(l){let m=[],p=l.index,g=l.attributes.position,_=0;if(p!==null){let y=p.array;_=p.version;for(let x=0,v=y.length;x<v;x+=3){let A=y[x+0],T=y[x+1],C=y[x+2];m.push(A,T,T,C,C,A)}}else if(g!==void 0){let y=g.array;_=g.version;for(let x=0,v=y.length/3-1;x<v;x+=3){let A=x+0,T=x+1,C=x+2;m.push(A,T,T,C,C,A)}}else return;let d=new(Wl(m)?gr:mr)(m,1);d.version=_;let u=r.get(l);u&&t.remove(u),r.set(l,d)}function f(l){let m=r.get(l);if(m){let p=l.index;p!==null&&m.version<p.version&&h(l)}else h(l);return r.get(l)}return{get:o,update:c,getWireframeAttribute:f}}function Fp(i,t,e){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function c(m,p){i.drawElements(n,p,r,m*a),e.update(p,n,1)}function h(m,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,m*a,g),e.update(p,n,g))}function f(m,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,m,0,g);let d=0;for(let u=0;u<g;u++)d+=p[u];e.update(d,n,1)}function l(m,p,g,_){if(g===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<m.length;u++)h(m[u]/a,p[u],_[u]);else{d.multiDrawElementsInstancedWEBGL(n,p,0,r,m,0,_,0,g);let u=0;for(let y=0;y<g;y++)u+=p[y]*_[y];e.update(u,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=f,this.renderMultiDrawInstances=l}function Op(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Bp(i,t,e){let n=new WeakMap,s=new pe;function r(a,o,c){let h=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,l=f!==void 0?f.length:0,m=n.get(o);if(m===void 0||m.count!==l){let S=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",S)};m!==void 0&&m.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],x=0;p===!0&&(x=1),g===!0&&(x=2),_===!0&&(x=3);let v=o.attributes.position.count*x,A=1;v>t.maxTextureSize&&(A=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*A*4*l),C=new fr(T,v,A,l);C.type=Sn,C.needsUpdate=!0;let L=x*4;for(let b=0;b<l;b++){let R=d[b],$=u[b],N=y[b],Z=v*A*4*b;for(let J=0;J<R.count;J++){let G=J*L;p===!0&&(s.fromBufferAttribute(R,J),T[Z+G+0]=s.x,T[Z+G+1]=s.y,T[Z+G+2]=s.z,T[Z+G+3]=0),g===!0&&(s.fromBufferAttribute($,J),T[Z+G+4]=s.x,T[Z+G+5]=s.y,T[Z+G+6]=s.z,T[Z+G+7]=0),_===!0&&(s.fromBufferAttribute(N,J),T[Z+G+8]=s.x,T[Z+G+9]=s.y,T[Z+G+10]=s.z,T[Z+G+11]=N.itemSize===4?s.w:1)}}m={count:l,texture:C,size:new Ht(v,A)},n.set(o,m),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let _=0;_<h.length;_++)p+=h[_];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function zp(i,t,e,n){let s=new WeakMap;function r(c){let h=n.render.frame,f=c.geometry,l=t.get(c,f);if(s.get(l)!==h&&(t.update(l),s.set(l,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;s.get(m)!==h&&(m.update(),s.set(m,h))}return l}function a(){s=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}var Mr=class extends Ge{constructor(t,e,n,s,r,a,o,c,h,f=Oi){if(f!==Oi&&f!==Wi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===Oi&&(n=ui),n===void 0&&f===Wi&&(n=Gi),super(null,s,r,a,o,c,f,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:rn,this.minFilter=c!==void 0?c:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Zl=new Ge,cl=new Mr(1,1),$l=new fr,Jl=new da,Kl=new vr,ll=[],hl=[],ul=new Float32Array(16),fl=new Float32Array(9),dl=new Float32Array(4);function Qi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ll[s];if(r===void 0&&(r=new Float32Array(s),ll[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function _e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Lr(i,t){let e=hl[t];e===void 0&&(e=new Int32Array(t),hl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function kp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Vp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;i.uniform2fv(this.addr,t),ve(e,t)}}function Hp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_e(e,t))return;i.uniform3fv(this.addr,t),ve(e,t)}}function Gp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;i.uniform4fv(this.addr,t),ve(e,t)}}function Wp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ve(e,t)}else{if(_e(e,n))return;dl.set(n),i.uniformMatrix2fv(this.addr,!1,dl),ve(e,n)}}function Xp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ve(e,t)}else{if(_e(e,n))return;fl.set(n),i.uniformMatrix3fv(this.addr,!1,fl),ve(e,n)}}function qp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ve(e,t)}else{if(_e(e,n))return;ul.set(n),i.uniformMatrix4fv(this.addr,!1,ul),ve(e,n)}}function Yp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Zp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;i.uniform2iv(this.addr,t),ve(e,t)}}function $p(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;i.uniform3iv(this.addr,t),ve(e,t)}}function Jp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;i.uniform4iv(this.addr,t),ve(e,t)}}function Kp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Qp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;i.uniform2uiv(this.addr,t),ve(e,t)}}function jp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;i.uniform3uiv(this.addr,t),ve(e,t)}}function tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;i.uniform4uiv(this.addr,t),ve(e,t)}}function em(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(cl.compareFunction=Gl,r=cl):r=Zl,e.setTexture2D(t||r,s)}function nm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Jl,s)}function im(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Kl,s)}function sm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||$l,s)}function rm(i){switch(i){case 5126:return kp;case 35664:return Vp;case 35665:return Hp;case 35666:return Gp;case 35674:return Wp;case 35675:return Xp;case 35676:return qp;case 5124:case 35670:return Yp;case 35667:case 35671:return Zp;case 35668:case 35672:return $p;case 35669:case 35673:return Jp;case 5125:return Kp;case 36294:return Qp;case 36295:return jp;case 36296:return tm;case 35678:case 36198:case 36298:case 36306:case 35682:return em;case 35679:case 36299:case 36307:return nm;case 35680:case 36300:case 36308:case 36293:return im;case 36289:case 36303:case 36311:case 36292:return sm}}function om(i,t){i.uniform1fv(this.addr,t)}function am(i,t){let e=Qi(t,this.size,2);i.uniform2fv(this.addr,e)}function cm(i,t){let e=Qi(t,this.size,3);i.uniform3fv(this.addr,e)}function lm(i,t){let e=Qi(t,this.size,4);i.uniform4fv(this.addr,e)}function hm(i,t){let e=Qi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function um(i,t){let e=Qi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function fm(i,t){let e=Qi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function dm(i,t){i.uniform1iv(this.addr,t)}function pm(i,t){i.uniform2iv(this.addr,t)}function mm(i,t){i.uniform3iv(this.addr,t)}function gm(i,t){i.uniform4iv(this.addr,t)}function _m(i,t){i.uniform1uiv(this.addr,t)}function vm(i,t){i.uniform2uiv(this.addr,t)}function xm(i,t){i.uniform3uiv(this.addr,t)}function ym(i,t){i.uniform4uiv(this.addr,t)}function Mm(i,t,e){let n=this.cache,s=t.length,r=Lr(e,s);_e(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Zl,r[a])}function bm(i,t,e){let n=this.cache,s=t.length,r=Lr(e,s);_e(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Jl,r[a])}function Sm(i,t,e){let n=this.cache,s=t.length,r=Lr(e,s);_e(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Kl,r[a])}function wm(i,t,e){let n=this.cache,s=t.length,r=Lr(e,s);_e(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||$l,r[a])}function Em(i){switch(i){case 5126:return om;case 35664:return am;case 35665:return cm;case 35666:return lm;case 35674:return hm;case 35675:return um;case 35676:return fm;case 5124:case 35670:return dm;case 35667:case 35671:return pm;case 35668:case 35672:return mm;case 35669:case 35673:return gm;case 5125:return _m;case 36294:return vm;case 36295:return xm;case 36296:return ym;case 35678:case 36198:case 36298:case 36306:case 35682:return Mm;case 35679:case 36299:case 36307:return bm;case 35680:case 36300:case 36308:case 36293:return Sm;case 36289:case 36303:case 36311:case 36292:return wm}}var _a=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=rm(e.type)}},va=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Em(e.type)}},xa=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},yo=/(\w+)(\])?(\[|\.)?/g;function pl(i,t){i.seq.push(t),i.map[t.id]=t}function Tm(i,t,e){let n=i.name,s=n.length;for(yo.lastIndex=0;;){let r=yo.exec(n),a=yo.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){pl(e,h===void 0?new _a(o,i,t):new va(o,i,t));break}else{let l=e.map[o];l===void 0&&(l=new xa(o),pl(e,l)),e=l}}}var zi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Tm(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function ml(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Am=37297,Cm=0;function Rm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var gl=new qt;function Pm(i){Kt._getMatrix(gl,Kt.workingColorSpace,i);let t=`mat3( ${gl.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case Ir:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function _l(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Rm(i.getShaderSource(t),a)}else return s}function Im(i,t){let e=Pm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Lm(i,t){let e;switch(t){case eu:e="Linear";break;case nu:e="Reinhard";break;case iu:e="Cineon";break;case su:e="ACESFilmic";break;case ou:e="AgX";break;case au:e="Neutral";break;case ru:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var tr=new W;function Dm(){Kt.getLuminanceCoefficients(tr);let i=tr.x.toFixed(4),t=tr.y.toFixed(4),e=tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Um(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(us).join(`
`)}function Nm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Fm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function us(i){return i!==""}function vl(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Om=/^[ \t]*#include +<([\w\d./]+)>/gm;function ya(i){return i.replace(Om,zm)}var Bm=new Map;function zm(i,t){let e=Yt[t];if(e===void 0){let n=Bm.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ya(e)}var km=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yl(i){return i.replace(km,Vm)}function Vm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ml(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Hm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Rl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Uh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Mn&&(t="SHADOWMAP_TYPE_VSM"),t}function Gm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Vi:case Hi:t="ENVMAP_TYPE_CUBE";break;case Pr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Wm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Hi:t="ENVMAP_MODE_REFRACTION";break}return t}function Xm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Pl:t="ENVMAP_BLENDING_MULTIPLY";break;case jh:t="ENVMAP_BLENDING_MIX";break;case tu:t="ENVMAP_BLENDING_ADD";break}return t}function qm(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Ym(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Hm(e),h=Gm(e),f=Wm(e),l=Xm(e),m=qm(e),p=Um(e),g=Nm(r),_=s.createProgram(),d,u,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(us).join(`
`),d.length>0&&(d+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(us).join(`
`),u.length>0&&(u+=`
`)):(d=[Ml(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(us).join(`
`),u=[Ml(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMap?"#define "+l:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==kn?"#define TONE_MAPPING":"",e.toneMapping!==kn?Yt.tonemapping_pars_fragment:"",e.toneMapping!==kn?Lm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Im("linearToOutputTexel",e.outputColorSpace),Dm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(us).join(`
`)),a=ya(a),a=vl(a,e),a=xl(a,e),o=ya(o),o=vl(o,e),o=xl(o,e),a=yl(a),o=yl(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,d=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,u=["#define varying in",e.glslVersion===Nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let x=y+d+a,v=y+u+o,A=ml(s,s.VERTEX_SHADER,x),T=ml(s,s.FRAGMENT_SHADER,v);s.attachShader(_,A),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(R){if(i.debug.checkShaderErrors){let $=s.getProgramInfoLog(_).trim(),N=s.getShaderInfoLog(A).trim(),Z=s.getShaderInfoLog(T).trim(),J=!0,G=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,T);else{let st=_l(s,A,"vertex"),H=_l(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+$+`
`+st+`
`+H)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(N===""||Z==="")&&(G=!1);G&&(R.diagnostics={runnable:J,programLog:$,vertexShader:{log:N,prefix:d},fragmentShader:{log:Z,prefix:u}})}s.deleteShader(A),s.deleteShader(T),L=new zi(s,_),S=Fm(s,_)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,Am)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=T,this}var Zm=0,Ma=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ba(t),e.set(t,n)),n}},ba=class{constructor(t){this.id=Zm++,this.code=t,this.usedTimes=0}};function $m(i,t,e,n,s,r,a){let o=new _s,c=new Ma,h=new Set,f=[],l=s.logarithmicDepthBuffer,m=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return h.add(S),S===0?"uv":`uv${S}`}function d(S,b,R,$,N){let Z=$.fog,J=N.geometry,G=S.isMeshStandardMaterial?$.environment:null,st=(S.isMeshStandardMaterial?e:t).get(S.envMap||G),H=st&&st.mapping===Pr?st.image.height:null,P=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let B=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,D=B!==void 0?B.length:0,Y=0;J.morphAttributes.position!==void 0&&(Y=1),J.morphAttributes.normal!==void 0&&(Y=2),J.morphAttributes.color!==void 0&&(Y=3);let Q,I,O,et;if(P){let ie=fn[P];Q=ie.vertexShader,I=ie.fragmentShader}else Q=S.vertexShader,I=S.fragmentShader,c.update(S),O=c.getVertexShaderID(S),et=c.getFragmentShaderID(S);let ct=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),xt=N.isInstancedMesh===!0,Mt=N.isBatchedMesh===!0,Rt=!!S.map,Et=!!S.matcap,Nt=!!st,U=!!S.aoMap,ut=!!S.lightMap,gt=!!S.bumpMap,ft=!!S.normalMap,lt=!!S.displacementMap,Ct=!!S.emissiveMap,mt=!!S.metalnessMap,w=!!S.roughnessMap,M=S.anisotropy>0,k=S.clearcoat>0,j=S.dispersion>0,tt=S.iridescence>0,K=S.sheen>0,St=S.transmission>0,_t=M&&!!S.anisotropyMap,vt=k&&!!S.clearcoatMap,V=k&&!!S.clearcoatNormalMap,z=k&&!!S.clearcoatRoughnessMap,ot=tt&&!!S.iridescenceMap,yt=tt&&!!S.iridescenceThicknessMap,wt=K&&!!S.sheenColorMap,bt=K&&!!S.sheenRoughnessMap,Vt=!!S.specularMap,Ft=!!S.specularColorMap,Jt=!!S.specularIntensityMap,F=St&&!!S.transmissionMap,At=St&&!!S.thicknessMap,at=!!S.gradientMap,dt=!!S.alphaMap,It=S.alphaTest>0,Lt=!!S.alphaHash,Wt=!!S.extensions,de=kn;S.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(de=i.toneMapping);let Ee={shaderID:P,shaderType:S.type,shaderName:S.name,vertexShader:Q,fragmentShader:I,defines:S.defines,customVertexShaderID:O,customFragmentShaderID:et,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Mt,batchingColor:Mt&&N._colorsTexture!==null,instancing:xt,instancingColor:xt&&N.instanceColor!==null,instancingMorph:xt&&N.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Ki,alphaToCoverage:!!S.alphaToCoverage,map:Rt,matcap:Et,envMap:Nt,envMapMode:Nt&&st.mapping,envMapCubeUVHeight:H,aoMap:U,lightMap:ut,bumpMap:gt,normalMap:ft,displacementMap:m&&lt,emissiveMap:Ct,normalMapObjectSpace:ft&&S.normalMapType===fu,normalMapTangentSpace:ft&&S.normalMapType===uu,metalnessMap:mt,roughnessMap:w,anisotropy:M,anisotropyMap:_t,clearcoat:k,clearcoatMap:vt,clearcoatNormalMap:V,clearcoatRoughnessMap:z,dispersion:j,iridescence:tt,iridescenceMap:ot,iridescenceThicknessMap:yt,sheen:K,sheenColorMap:wt,sheenRoughnessMap:bt,specularMap:Vt,specularColorMap:Ft,specularIntensityMap:Jt,transmission:St,transmissionMap:F,thicknessMap:At,gradientMap:at,opaque:S.transparent===!1&&S.blending===Fi&&S.alphaToCoverage===!1,alphaMap:dt,alphaTest:It,alphaHash:Lt,combine:S.combine,mapUv:Rt&&_(S.map.channel),aoMapUv:U&&_(S.aoMap.channel),lightMapUv:ut&&_(S.lightMap.channel),bumpMapUv:gt&&_(S.bumpMap.channel),normalMapUv:ft&&_(S.normalMap.channel),displacementMapUv:lt&&_(S.displacementMap.channel),emissiveMapUv:Ct&&_(S.emissiveMap.channel),metalnessMapUv:mt&&_(S.metalnessMap.channel),roughnessMapUv:w&&_(S.roughnessMap.channel),anisotropyMapUv:_t&&_(S.anisotropyMap.channel),clearcoatMapUv:vt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:V&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ot&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:bt&&_(S.sheenRoughnessMap.channel),specularMapUv:Vt&&_(S.specularMap.channel),specularColorMapUv:Ft&&_(S.specularColorMap.channel),specularIntensityMapUv:Jt&&_(S.specularIntensityMap.channel),transmissionMapUv:F&&_(S.transmissionMap.channel),thicknessMapUv:At&&_(S.thicknessMap.channel),alphaMapUv:dt&&_(S.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(ft||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!J.attributes.uv&&(Rt||dt),fog:!!Z,useFog:S.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:l,reverseDepthBuffer:pt,skinning:N.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:Y,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:Rt&&S.map.isVideoTexture===!0&&Kt.getTransfer(S.map.colorSpace)===se,decodeVideoTextureEmissive:Ct&&S.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(S.emissiveMap.colorSpace)===se,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ze,flipSided:S.side===Oe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Wt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&S.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ee.vertexUv1s=h.has(1),Ee.vertexUv2s=h.has(2),Ee.vertexUv3s=h.has(3),h.clear(),Ee}function u(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)b.push(R),b.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(y(b,S),x(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function y(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function x(S,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){let b=g[S.type],R;if(b){let $=fn[b];R=Bu.clone($.uniforms)}else R=S.uniforms;return R}function A(S,b){let R;for(let $=0,N=f.length;$<N;$++){let Z=f[$];if(Z.cacheKey===b){R=Z,++R.usedTimes;break}}return R===void 0&&(R=new Ym(i,b,S,r),f.push(R)),R}function T(S){if(--S.usedTimes===0){let b=f.indexOf(S);f[b]=f[f.length-1],f.pop(),S.destroy()}}function C(S){c.remove(S)}function L(){c.dispose()}return{getParameters:d,getProgramCacheKey:u,getUniforms:v,acquireProgram:A,releaseProgram:T,releaseShaderCache:C,programs:f,dispose:L}}function Jm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Km(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function bl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Sl(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(l,m,p,g,_,d){let u=i[t];return u===void 0?(u={id:l.id,object:l,geometry:m,material:p,groupOrder:g,renderOrder:l.renderOrder,z:_,group:d},i[t]=u):(u.id=l.id,u.object=l,u.geometry=m,u.material=p,u.groupOrder=g,u.renderOrder=l.renderOrder,u.z=_,u.group=d),t++,u}function o(l,m,p,g,_,d){let u=a(l,m,p,g,_,d);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):e.push(u)}function c(l,m,p,g,_,d){let u=a(l,m,p,g,_,d);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):e.unshift(u)}function h(l,m){e.length>1&&e.sort(l||Km),n.length>1&&n.sort(m||bl),s.length>1&&s.sort(m||bl)}function f(){for(let l=t,m=i.length;l<m;l++){let p=i[l];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:f,sort:h}}function Qm(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Sl,i.set(n,[a])):s>=r.length?(a=new Sl,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function jm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new ne};break;case"SpotLight":e={position:new W,direction:new W,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function tg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var eg=0;function ng(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ig(i){let t=new jm,e=tg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new W);let s=new W,r=new le,a=new le;function o(h){let f=0,l=0,m=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,_=0,d=0,u=0,y=0,x=0,v=0,A=0,T=0,C=0;h.sort(ng);for(let S=0,b=h.length;S<b;S++){let R=h[S],$=R.color,N=R.intensity,Z=R.distance,J=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)f+=$.r*N,l+=$.g*N,m+=$.b*N;else if(R.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(R.sh.coefficients[G],N);C++}else if(R.isDirectionalLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let st=R.shadow,H=e.get(R);H.shadowIntensity=st.intensity,H.shadowBias=st.bias,H.shadowNormalBias=st.normalBias,H.shadowRadius=st.radius,H.shadowMapSize=st.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=R.shadow.matrix,y++}n.directional[p]=G,p++}else if(R.isSpotLight){let G=t.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy($).multiplyScalar(N),G.distance=Z,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,n.spot[_]=G;let st=R.shadow;if(R.map&&(n.spotLightMap[A]=R.map,A++,st.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[_]=st.matrix,R.castShadow){let H=e.get(R);H.shadowIntensity=st.intensity,H.shadowBias=st.bias,H.shadowNormalBias=st.normalBias,H.shadowRadius=st.radius,H.shadowMapSize=st.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=J,v++}_++}else if(R.isRectAreaLight){let G=t.get(R);G.color.copy($).multiplyScalar(N),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),n.rectArea[d]=G,d++}else if(R.isPointLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){let st=R.shadow,H=e.get(R);H.shadowIntensity=st.intensity,H.shadowBias=st.bias,H.shadowNormalBias=st.normalBias,H.shadowRadius=st.radius,H.shadowMapSize=st.mapSize,H.shadowCameraNear=st.camera.near,H.shadowCameraFar=st.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=R.shadow.matrix,x++}n.point[g]=G,g++}else if(R.isHemisphereLight){let G=t.get(R);G.skyColor.copy(R.color).multiplyScalar(N),G.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[u]=G,u++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=l,n.ambient[2]=m;let L=n.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==d||L.hemiLength!==u||L.numDirectionalShadows!==y||L.numPointShadows!==x||L.numSpotShadows!==v||L.numSpotMaps!==A||L.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=d,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,L.directionalLength=p,L.pointLength=g,L.spotLength=_,L.rectAreaLength=d,L.hemiLength=u,L.numDirectionalShadows=y,L.numPointShadows=x,L.numSpotShadows=v,L.numSpotMaps=A,L.numLightProbes=C,n.version=eg++)}function c(h,f){let l=0,m=0,p=0,g=0,_=0,d=f.matrixWorldInverse;for(let u=0,y=h.length;u<y;u++){let x=h[u];if(x.isDirectionalLight){let v=n.directional[l];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(d),l++}else if(x.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(d),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(d),p++}else if(x.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(d),a.identity(),r.copy(x.matrixWorld),r.premultiply(d),a.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){let v=n.point[m];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(d),m++}else if(x.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(d),_++}}}return{setup:o,setupView:c,state:n}}function wl(i){let t=new ig(i),e=[],n=[];function s(f){h.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function a(f){n.push(f)}function o(){t.setup(e)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function sg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new wl(i),t.set(s,[o])):r>=a.length?(o=new wl(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Sa=class extends Xi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=lu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wa=class extends Xi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},rg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,og=`uniform sampler2D shadow_pass;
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
}`;function ag(i,t,e){let n=new xr,s=new Ht,r=new Ht,a=new pe,o=new Sa({depthPacking:hu}),c=new wa,h={},f=e.maxTextureSize,l={[Vn]:Oe,[Oe]:Vn,[Ze]:Ze},m=new Se({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:rg,fragmentShader:og}),p=m.clone();p.defines.HORIZONTAL_PASS=1;let g=new Be;g.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Me(g,m),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rl;let u=this.type;this.render=function(T,C,L){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),b=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),$=i.state;$.setBlending(zn),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let N=u!==Mn&&this.type===Mn,Z=u===Mn&&this.type!==Mn;for(let J=0,G=T.length;J<G;J++){let st=T[J],H=st.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let P=H.getFrameExtents();if(s.multiply(P),r.copy(H.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/P.x),s.x=r.x*P.x,H.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/P.y),s.y=r.y*P.y,H.mapSize.y=r.y)),H.map===null||N===!0||Z===!0){let D=this.type!==Mn?{minFilter:rn,magFilter:rn}:{};H.map!==null&&H.map.dispose(),H.map=new on(s.x,s.y,D),H.map.texture.name=st.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let B=H.getViewportCount();for(let D=0;D<B;D++){let Y=H.getViewport(D);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),$.viewport(a),H.updateMatrices(st,D),n=H.getFrustum(),v(C,L,H.camera,st,this.type)}H.isPointLightShadow!==!0&&this.type===Mn&&y(H,L),H.needsUpdate=!1}u=this.type,d.needsUpdate=!1,i.setRenderTarget(S,b,R)};function y(T,C){let L=t.update(_);m.defines.VSM_SAMPLES!==T.blurSamples&&(m.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,m.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new on(s.x,s.y)),m.uniforms.shadow_pass.value=T.map.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,L,m,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,L,p,_,null)}function x(T,C,L,S){let b=null,R=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)b=R;else if(b=L.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let $=b.uuid,N=C.uuid,Z=h[$];Z===void 0&&(Z={},h[$]=Z);let J=Z[N];J===void 0&&(J=b.clone(),Z[N]=J,C.addEventListener("dispose",A)),b=J}if(b.visible=C.visible,b.wireframe=C.wireframe,S===Mn?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:l[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let $=i.properties.get(b);$.light=L}return b}function v(T,C,L,S,b){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===Mn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);let N=t.update(T),Z=T.material;if(Array.isArray(Z)){let J=N.groups;for(let G=0,st=J.length;G<st;G++){let H=J[G],P=Z[H.materialIndex];if(P&&P.visible){let B=x(T,P,S,b);T.onBeforeShadow(i,T,C,L,N,B,H),i.renderBufferDirect(L,null,N,B,T,H),T.onAfterShadow(i,T,C,L,N,B,H)}}}else if(Z.visible){let J=x(T,Z,S,b);T.onBeforeShadow(i,T,C,L,N,J,null),i.renderBufferDirect(L,null,N,J,T,null),T.onAfterShadow(i,T,C,L,N,J,null)}}let $=T.children;for(let N=0,Z=$.length;N<Z;N++)v($[N],C,L,S,b)}function A(T){T.target.removeEventListener("dispose",A);for(let L in h){let S=h[L],b=T.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var cg={[To]:Ao,[Co]:Io,[Ro]:Lo,[ki]:Po,[Ao]:To,[Io]:Co,[Lo]:Ro,[Po]:ki};function lg(i,t){function e(){let F=!1,At=new pe,at=null,dt=new pe(0,0,0,0);return{setMask:function(It){at!==It&&!F&&(i.colorMask(It,It,It,It),at=It)},setLocked:function(It){F=It},setClear:function(It,Lt,Wt,de,Ee){Ee===!0&&(It*=de,Lt*=de,Wt*=de),At.set(It,Lt,Wt,de),dt.equals(At)===!1&&(i.clearColor(It,Lt,Wt,de),dt.copy(At))},reset:function(){F=!1,at=null,dt.set(-1,0,0,0)}}}function n(){let F=!1,At=!1,at=null,dt=null,It=null;return{setReversed:function(Lt){if(At!==Lt){let Wt=t.get("EXT_clip_control");At?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT);let de=It;It=null,this.setClear(de)}At=Lt},getReversed:function(){return At},setTest:function(Lt){Lt?ct(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(Lt){at!==Lt&&!F&&(i.depthMask(Lt),at=Lt)},setFunc:function(Lt){if(At&&(Lt=cg[Lt]),dt!==Lt){switch(Lt){case To:i.depthFunc(i.NEVER);break;case Ao:i.depthFunc(i.ALWAYS);break;case Co:i.depthFunc(i.LESS);break;case ki:i.depthFunc(i.LEQUAL);break;case Ro:i.depthFunc(i.EQUAL);break;case Po:i.depthFunc(i.GEQUAL);break;case Io:i.depthFunc(i.GREATER);break;case Lo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=Lt}},setLocked:function(Lt){F=Lt},setClear:function(Lt){It!==Lt&&(At&&(Lt=1-Lt),i.clearDepth(Lt),It=Lt)},reset:function(){F=!1,at=null,dt=null,It=null,At=!1}}}function s(){let F=!1,At=null,at=null,dt=null,It=null,Lt=null,Wt=null,de=null,Ee=null;return{setTest:function(ie){F||(ie?ct(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(ie){At!==ie&&!F&&(i.stencilMask(ie),At=ie)},setFunc:function(ie,Ke,pn){(at!==ie||dt!==Ke||It!==pn)&&(i.stencilFunc(ie,Ke,pn),at=ie,dt=Ke,It=pn)},setOp:function(ie,Ke,pn){(Lt!==ie||Wt!==Ke||de!==pn)&&(i.stencilOp(ie,Ke,pn),Lt=ie,Wt=Ke,de=pn)},setLocked:function(ie){F=ie},setClear:function(ie){Ee!==ie&&(i.clearStencil(ie),Ee=ie)},reset:function(){F=!1,At=null,at=null,dt=null,It=null,Lt=null,Wt=null,de=null,Ee=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,h=new WeakMap,f={},l={},m=new WeakMap,p=[],g=null,_=!1,d=null,u=null,y=null,x=null,v=null,A=null,T=null,C=new ne(0,0,0),L=0,S=!1,b=null,R=null,$=null,N=null,Z=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,st=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=st>=1):H.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=st>=2);let P=null,B={},D=i.getParameter(i.SCISSOR_BOX),Y=i.getParameter(i.VIEWPORT),Q=new pe().fromArray(D),I=new pe().fromArray(Y);function O(F,At,at,dt){let It=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(F,Lt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<at;Wt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(At+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Lt}let et={};et[i.TEXTURE_2D]=O(i.TEXTURE_2D,i.TEXTURE_2D,1),et[i.TEXTURE_CUBE_MAP]=O(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[i.TEXTURE_2D_ARRAY]=O(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),et[i.TEXTURE_3D]=O(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(i.DEPTH_TEST),a.setFunc(ki),gt(!1),ft(Tc),ct(i.CULL_FACE),U(zn);function ct(F){f[F]!==!0&&(i.enable(F),f[F]=!0)}function pt(F){f[F]!==!1&&(i.disable(F),f[F]=!1)}function xt(F,At){return l[F]!==At?(i.bindFramebuffer(F,At),l[F]=At,F===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=At),F===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=At),!0):!1}function Mt(F,At){let at=p,dt=!1;if(F){at=m.get(At),at===void 0&&(at=[],m.set(At,at));let It=F.textures;if(at.length!==It.length||at[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,Wt=It.length;Lt<Wt;Lt++)at[Lt]=i.COLOR_ATTACHMENT0+Lt;at.length=It.length,dt=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,dt=!0);dt&&i.drawBuffers(at)}function Rt(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let Et={[oi]:i.FUNC_ADD,[Fh]:i.FUNC_SUBTRACT,[Oh]:i.FUNC_REVERSE_SUBTRACT};Et[Bh]=i.MIN,Et[zh]=i.MAX;let Nt={[kh]:i.ZERO,[Vh]:i.ONE,[Hh]:i.SRC_COLOR,[wo]:i.SRC_ALPHA,[Zh]:i.SRC_ALPHA_SATURATE,[qh]:i.DST_COLOR,[Wh]:i.DST_ALPHA,[Gh]:i.ONE_MINUS_SRC_COLOR,[Eo]:i.ONE_MINUS_SRC_ALPHA,[Yh]:i.ONE_MINUS_DST_COLOR,[Xh]:i.ONE_MINUS_DST_ALPHA,[$h]:i.CONSTANT_COLOR,[Jh]:i.ONE_MINUS_CONSTANT_COLOR,[Kh]:i.CONSTANT_ALPHA,[Qh]:i.ONE_MINUS_CONSTANT_ALPHA};function U(F,At,at,dt,It,Lt,Wt,de,Ee,ie){if(F===zn){_===!0&&(pt(i.BLEND),_=!1);return}if(_===!1&&(ct(i.BLEND),_=!0),F!==Nh){if(F!==d||ie!==S){if((u!==oi||v!==oi)&&(i.blendEquation(i.FUNC_ADD),u=oi,v=oi),ie)switch(F){case Fi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ac:i.blendFunc(i.ONE,i.ONE);break;case Cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Fi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ac:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,x=null,A=null,T=null,C.set(0,0,0),L=0,d=F,S=ie}return}It=It||At,Lt=Lt||at,Wt=Wt||dt,(At!==u||It!==v)&&(i.blendEquationSeparate(Et[At],Et[It]),u=At,v=It),(at!==y||dt!==x||Lt!==A||Wt!==T)&&(i.blendFuncSeparate(Nt[at],Nt[dt],Nt[Lt],Nt[Wt]),y=at,x=dt,A=Lt,T=Wt),(de.equals(C)===!1||Ee!==L)&&(i.blendColor(de.r,de.g,de.b,Ee),C.copy(de),L=Ee),d=F,S=!1}function ut(F,At){F.side===Ze?pt(i.CULL_FACE):ct(i.CULL_FACE);let at=F.side===Oe;At&&(at=!at),gt(at),F.blending===Fi&&F.transparent===!1?U(zn):U(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let dt=F.stencilWrite;o.setTest(dt),dt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ct(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function gt(F){b!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),b=F)}function ft(F){F!==Lh?(ct(i.CULL_FACE),F!==R&&(F===Tc?i.cullFace(i.BACK):F===Dh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),R=F}function lt(F){F!==$&&(G&&i.lineWidth(F),$=F)}function Ct(F,At,at){F?(ct(i.POLYGON_OFFSET_FILL),(N!==At||Z!==at)&&(i.polygonOffset(At,at),N=At,Z=at)):pt(i.POLYGON_OFFSET_FILL)}function mt(F){F?ct(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function w(F){F===void 0&&(F=i.TEXTURE0+J-1),P!==F&&(i.activeTexture(F),P=F)}function M(F,At,at){at===void 0&&(P===null?at=i.TEXTURE0+J-1:at=P);let dt=B[at];dt===void 0&&(dt={type:void 0,texture:void 0},B[at]=dt),(dt.type!==F||dt.texture!==At)&&(P!==at&&(i.activeTexture(at),P=at),i.bindTexture(F,At||et[F]),dt.type=F,dt.texture=At)}function k(){let F=B[P];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function St(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _t(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function vt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function V(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function z(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ot(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function yt(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function wt(F){Q.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Q.copy(F))}function bt(F){I.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),I.copy(F))}function Vt(F,At){let at=h.get(At);at===void 0&&(at=new WeakMap,h.set(At,at));let dt=at.get(F);dt===void 0&&(dt=i.getUniformBlockIndex(At,F.name),at.set(F,dt))}function Ft(F,At){let dt=h.get(At).get(F);c.get(At)!==dt&&(i.uniformBlockBinding(At,dt,F.__bindingPointIndex),c.set(At,dt))}function Jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},P=null,B={},l={},m=new WeakMap,p=[],g=null,_=!1,d=null,u=null,y=null,x=null,v=null,A=null,T=null,C=new ne(0,0,0),L=0,S=!1,b=null,R=null,$=null,N=null,Z=null,Q.set(0,0,i.canvas.width,i.canvas.height),I.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:pt,bindFramebuffer:xt,drawBuffers:Mt,useProgram:Rt,setBlending:U,setMaterial:ut,setFlipSided:gt,setCullFace:ft,setLineWidth:lt,setPolygonOffset:Ct,setScissorTest:mt,activeTexture:w,bindTexture:M,unbindTexture:k,compressedTexImage2D:j,compressedTexImage3D:tt,texImage2D:ot,texImage3D:yt,updateUBOMapping:Vt,uniformBlockBinding:Ft,texStorage2D:V,texStorage3D:z,texSubImage2D:K,texSubImage3D:St,compressedTexSubImage2D:_t,compressedTexSubImage3D:vt,scissor:wt,viewport:bt,reset:Jt}}function El(i,t,e,n){let s=hg(n);switch(e){case Fl:return i*t;case Bl:return i*t;case zl:return i*t*2;case kl:return i*t/s.components*s.byteLength;case Ja:return i*t/s.components*s.byteLength;case Vl:return i*t*2/s.components*s.byteLength;case Ka:return i*t*2/s.components*s.byteLength;case Ol:return i*t*3/s.components*s.byteLength;case nn:return i*t*4/s.components*s.byteLength;case Qa:return i*t*4/s.components*s.byteLength;case ir:case sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rr:case or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bo:case ko:return Math.max(i,16)*Math.max(t,8)/4;case Oo:case zo:return Math.max(i,8)*Math.max(t,8)/2;case Vo:case Ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case qo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case $o:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ko:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case jo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ta:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ea:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case na:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ia:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ar:case sa:case ra:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Hl:case oa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case aa:case ca:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hg(i){switch(i){case Tn:case Dl:return{byteLength:1,components:1};case ms:case Ul:case xs:return{byteLength:2,components:1};case Za:case $a:return{byteLength:2,components:4};case ui:case Ya:case Sn:return{byteLength:4,components:1};case Nl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function ug(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ht,f=new WeakMap,l,m=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,M){return p?new OffscreenCanvas(w,M):hr("canvas")}function _(w,M,k){let j=1,tt=mt(w);if((tt.width>k||tt.height>k)&&(j=k/Math.max(tt.width,tt.height)),j<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let K=Math.floor(j*tt.width),St=Math.floor(j*tt.height);l===void 0&&(l=g(K,St));let _t=M?g(K,St):l;return _t.width=K,_t.height=St,_t.getContext("2d").drawImage(w,0,0,K,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+K+"x"+St+")."),_t}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),w;return w}function d(w){return w.generateMipmaps}function u(w){i.generateMipmap(w)}function y(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(w,M,k,j,tt=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let K=M;if(M===i.RED&&(k===i.FLOAT&&(K=i.R32F),k===i.HALF_FLOAT&&(K=i.R16F),k===i.UNSIGNED_BYTE&&(K=i.R8)),M===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.R8UI),k===i.UNSIGNED_SHORT&&(K=i.R16UI),k===i.UNSIGNED_INT&&(K=i.R32UI),k===i.BYTE&&(K=i.R8I),k===i.SHORT&&(K=i.R16I),k===i.INT&&(K=i.R32I)),M===i.RG&&(k===i.FLOAT&&(K=i.RG32F),k===i.HALF_FLOAT&&(K=i.RG16F),k===i.UNSIGNED_BYTE&&(K=i.RG8)),M===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RG8UI),k===i.UNSIGNED_SHORT&&(K=i.RG16UI),k===i.UNSIGNED_INT&&(K=i.RG32UI),k===i.BYTE&&(K=i.RG8I),k===i.SHORT&&(K=i.RG16I),k===i.INT&&(K=i.RG32I)),M===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGB8UI),k===i.UNSIGNED_SHORT&&(K=i.RGB16UI),k===i.UNSIGNED_INT&&(K=i.RGB32UI),k===i.BYTE&&(K=i.RGB8I),k===i.SHORT&&(K=i.RGB16I),k===i.INT&&(K=i.RGB32I)),M===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),k===i.UNSIGNED_INT&&(K=i.RGBA32UI),k===i.BYTE&&(K=i.RGBA8I),k===i.SHORT&&(K=i.RGBA16I),k===i.INT&&(K=i.RGBA32I)),M===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),M===i.RGBA){let St=tt?Ir:Kt.getTransfer(j);k===i.FLOAT&&(K=i.RGBA32F),k===i.HALF_FLOAT&&(K=i.RGBA16F),k===i.UNSIGNED_BYTE&&(K=St===se?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(w,M){let k;return w?M===null||M===ui||M===Gi?k=i.DEPTH24_STENCIL8:M===Sn?k=i.DEPTH32F_STENCIL8:M===ms&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ui||M===Gi?k=i.DEPTH_COMPONENT24:M===Sn?k=i.DEPTH_COMPONENT32F:M===ms&&(k=i.DEPTH_COMPONENT16),k}function A(w,M){return d(w)===!0||w.isFramebufferTexture&&w.minFilter!==rn&&w.minFilter!==He?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function T(w){let M=w.target;M.removeEventListener("dispose",T),L(M),M.isVideoTexture&&f.delete(M)}function C(w){let M=w.target;M.removeEventListener("dispose",C),b(M)}function L(w){let M=n.get(w);if(M.__webglInit===void 0)return;let k=w.source,j=m.get(k);if(j){let tt=j[M.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&S(w),Object.keys(j).length===0&&m.delete(k)}n.remove(w)}function S(w){let M=n.get(w);i.deleteTexture(M.__webglTexture);let k=w.source,j=m.get(k);delete j[M.__cacheKey],a.memory.textures--}function b(w){let M=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let tt=0;tt<M.__webglFramebuffer[j].length;tt++)i.deleteFramebuffer(M.__webglFramebuffer[j][tt]);else i.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)i.deleteFramebuffer(M.__webglFramebuffer[j]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let k=w.textures;for(let j=0,tt=k.length;j<tt;j++){let K=n.get(k[j]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(k[j])}n.remove(w)}let R=0;function $(){R=0}function N(){let w=R;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),R+=1,w}function Z(w){let M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function J(w,M){let k=n.get(w);if(w.isVideoTexture&&lt(w),w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){let j=w.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{I(k,w,M);return}}e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+M)}function G(w,M){let k=n.get(w);if(w.version>0&&k.__version!==w.version){I(k,w,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+M)}function st(w,M){let k=n.get(w);if(w.version>0&&k.__version!==w.version){I(k,w,M);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+M)}function H(w,M){let k=n.get(w);if(w.version>0&&k.__version!==w.version){O(k,w,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+M)}let P={[No]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[Fo]:i.MIRRORED_REPEAT},B={[rn]:i.NEAREST,[cu]:i.NEAREST_MIPMAP_NEAREST,[Us]:i.NEAREST_MIPMAP_LINEAR,[He]:i.LINEAR,[Wr]:i.LINEAR_MIPMAP_NEAREST,[hi]:i.LINEAR_MIPMAP_LINEAR},D={[du]:i.NEVER,[xu]:i.ALWAYS,[pu]:i.LESS,[Gl]:i.LEQUAL,[mu]:i.EQUAL,[vu]:i.GEQUAL,[gu]:i.GREATER,[_u]:i.NOTEQUAL};function Y(w,M){if(M.type===Sn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===He||M.magFilter===Wr||M.magFilter===Us||M.magFilter===hi||M.minFilter===He||M.minFilter===Wr||M.minFilter===Us||M.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,P[M.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,P[M.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,P[M.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,B[M.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,B[M.minFilter]),M.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,D[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===rn||M.minFilter!==Us&&M.minFilter!==hi||M.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Q(w,M){let k=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",T));let j=M.source,tt=m.get(j);tt===void 0&&(tt={},m.set(j,tt));let K=Z(M);if(K!==w.__cacheKey){tt[K]===void 0&&(tt[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),tt[K].usedTimes++;let St=tt[w.__cacheKey];St!==void 0&&(tt[w.__cacheKey].usedTimes--,St.usedTimes===0&&S(M)),w.__cacheKey=K,w.__webglTexture=tt[K].texture}return k}function I(w,M,k){let j=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(j=i.TEXTURE_3D);let tt=Q(w,M),K=M.source;e.bindTexture(j,w.__webglTexture,i.TEXTURE0+k);let St=n.get(K);if(K.version!==St.__version||tt===!0){e.activeTexture(i.TEXTURE0+k);let _t=Kt.getPrimaries(Kt.workingColorSpace),vt=M.colorSpace===Bn?null:Kt.getPrimaries(M.colorSpace),V=M.colorSpace===Bn||_t===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);let z=_(M.image,!1,s.maxTextureSize);z=Ct(M,z);let ot=r.convert(M.format,M.colorSpace),yt=r.convert(M.type),wt=x(M.internalFormat,ot,yt,M.colorSpace,M.isVideoTexture);Y(j,M);let bt,Vt=M.mipmaps,Ft=M.isVideoTexture!==!0,Jt=St.__version===void 0||tt===!0,F=K.dataReady,At=A(M,z);if(M.isDepthTexture)wt=v(M.format===Wi,M.type),Jt&&(Ft?e.texStorage2D(i.TEXTURE_2D,1,wt,z.width,z.height):e.texImage2D(i.TEXTURE_2D,0,wt,z.width,z.height,0,ot,yt,null));else if(M.isDataTexture)if(Vt.length>0){Ft&&Jt&&e.texStorage2D(i.TEXTURE_2D,At,wt,Vt[0].width,Vt[0].height);for(let at=0,dt=Vt.length;at<dt;at++)bt=Vt[at],Ft?F&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,bt.width,bt.height,ot,yt,bt.data):e.texImage2D(i.TEXTURE_2D,at,wt,bt.width,bt.height,0,ot,yt,bt.data);M.generateMipmaps=!1}else Ft?(Jt&&e.texStorage2D(i.TEXTURE_2D,At,wt,z.width,z.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,z.width,z.height,ot,yt,z.data)):e.texImage2D(i.TEXTURE_2D,0,wt,z.width,z.height,0,ot,yt,z.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ft&&Jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,wt,Vt[0].width,Vt[0].height,z.depth);for(let at=0,dt=Vt.length;at<dt;at++)if(bt=Vt[at],M.format!==nn)if(ot!==null)if(Ft){if(F)if(M.layerUpdates.size>0){let It=El(bt.width,bt.height,M.format,M.type);for(let Lt of M.layerUpdates){let Wt=bt.data.subarray(Lt*It/bt.data.BYTES_PER_ELEMENT,(Lt+1)*It/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,Lt,bt.width,bt.height,1,ot,Wt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,bt.width,bt.height,z.depth,ot,bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,wt,bt.width,bt.height,z.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,bt.width,bt.height,z.depth,ot,yt,bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,wt,bt.width,bt.height,z.depth,0,ot,yt,bt.data)}else{Ft&&Jt&&e.texStorage2D(i.TEXTURE_2D,At,wt,Vt[0].width,Vt[0].height);for(let at=0,dt=Vt.length;at<dt;at++)bt=Vt[at],M.format!==nn?ot!==null?Ft?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,bt.width,bt.height,ot,bt.data):e.compressedTexImage2D(i.TEXTURE_2D,at,wt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?F&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,bt.width,bt.height,ot,yt,bt.data):e.texImage2D(i.TEXTURE_2D,at,wt,bt.width,bt.height,0,ot,yt,bt.data)}else if(M.isDataArrayTexture)if(Ft){if(Jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,wt,z.width,z.height,z.depth),F)if(M.layerUpdates.size>0){let at=El(z.width,z.height,M.format,M.type);for(let dt of M.layerUpdates){let It=z.data.subarray(dt*at/z.data.BYTES_PER_ELEMENT,(dt+1)*at/z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,dt,z.width,z.height,1,ot,yt,It)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,ot,yt,z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,wt,z.width,z.height,z.depth,0,ot,yt,z.data);else if(M.isData3DTexture)Ft?(Jt&&e.texStorage3D(i.TEXTURE_3D,At,wt,z.width,z.height,z.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,ot,yt,z.data)):e.texImage3D(i.TEXTURE_3D,0,wt,z.width,z.height,z.depth,0,ot,yt,z.data);else if(M.isFramebufferTexture){if(Jt)if(Ft)e.texStorage2D(i.TEXTURE_2D,At,wt,z.width,z.height);else{let at=z.width,dt=z.height;for(let It=0;It<At;It++)e.texImage2D(i.TEXTURE_2D,It,wt,at,dt,0,ot,yt,null),at>>=1,dt>>=1}}else if(Vt.length>0){if(Ft&&Jt){let at=mt(Vt[0]);e.texStorage2D(i.TEXTURE_2D,At,wt,at.width,at.height)}for(let at=0,dt=Vt.length;at<dt;at++)bt=Vt[at],Ft?F&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,ot,yt,bt):e.texImage2D(i.TEXTURE_2D,at,wt,ot,yt,bt);M.generateMipmaps=!1}else if(Ft){if(Jt){let at=mt(z);e.texStorage2D(i.TEXTURE_2D,At,wt,at.width,at.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,yt,z)}else e.texImage2D(i.TEXTURE_2D,0,wt,ot,yt,z);d(M)&&u(j),St.__version=K.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function O(w,M,k){if(M.image.length!==6)return;let j=Q(w,M),tt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+k);let K=n.get(tt);if(tt.version!==K.__version||j===!0){e.activeTexture(i.TEXTURE0+k);let St=Kt.getPrimaries(Kt.workingColorSpace),_t=M.colorSpace===Bn?null:Kt.getPrimaries(M.colorSpace),vt=M.colorSpace===Bn||St===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let V=M.isCompressedTexture||M.image[0].isCompressedTexture,z=M.image[0]&&M.image[0].isDataTexture,ot=[];for(let dt=0;dt<6;dt++)!V&&!z?ot[dt]=_(M.image[dt],!0,s.maxCubemapSize):ot[dt]=z?M.image[dt].image:M.image[dt],ot[dt]=Ct(M,ot[dt]);let yt=ot[0],wt=r.convert(M.format,M.colorSpace),bt=r.convert(M.type),Vt=x(M.internalFormat,wt,bt,M.colorSpace),Ft=M.isVideoTexture!==!0,Jt=K.__version===void 0||j===!0,F=tt.dataReady,At=A(M,yt);Y(i.TEXTURE_CUBE_MAP,M);let at;if(V){Ft&&Jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Vt,yt.width,yt.height);for(let dt=0;dt<6;dt++){at=ot[dt].mipmaps;for(let It=0;It<at.length;It++){let Lt=at[It];M.format!==nn?wt!==null?Ft?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,It,0,0,Lt.width,Lt.height,wt,Lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,It,Vt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,It,0,0,Lt.width,Lt.height,wt,bt,Lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,It,Vt,Lt.width,Lt.height,0,wt,bt,Lt.data)}}}else{if(at=M.mipmaps,Ft&&Jt){at.length>0&&At++;let dt=mt(ot[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Vt,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(z){Ft?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,ot[dt].width,ot[dt].height,wt,bt,ot[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Vt,ot[dt].width,ot[dt].height,0,wt,bt,ot[dt].data);for(let It=0;It<at.length;It++){let Wt=at[It].image[dt].image;Ft?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,It+1,0,0,Wt.width,Wt.height,wt,bt,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,It+1,Vt,Wt.width,Wt.height,0,wt,bt,Wt.data)}}else{Ft?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,wt,bt,ot[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Vt,wt,bt,ot[dt]);for(let It=0;It<at.length;It++){let Lt=at[It];Ft?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,It+1,0,0,wt,bt,Lt.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,It+1,Vt,wt,bt,Lt.image[dt])}}}d(M)&&u(i.TEXTURE_CUBE_MAP),K.__version=tt.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function et(w,M,k,j,tt,K){let St=r.convert(k.format,k.colorSpace),_t=r.convert(k.type),vt=x(k.internalFormat,St,_t,k.colorSpace),V=n.get(M),z=n.get(k);if(z.__renderTarget=M,!V.__hasExternalTextures){let ot=Math.max(1,M.width>>K),yt=Math.max(1,M.height>>K);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,K,vt,ot,yt,M.depth,0,St,_t,null):e.texImage2D(tt,K,vt,ot,yt,0,St,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),ft(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,tt,z.__webglTexture,0,gt(M)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,tt,z.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(w,M,k){if(i.bindRenderbuffer(i.RENDERBUFFER,w),M.depthBuffer){let j=M.depthTexture,tt=j&&j.isDepthTexture?j.type:null,K=v(M.stencilBuffer,tt),St=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=gt(M);ft(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t,K,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,K,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,K,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,w)}else{let j=M.textures;for(let tt=0;tt<j.length;tt++){let K=j[tt],St=r.convert(K.format,K.colorSpace),_t=r.convert(K.type),vt=x(K.internalFormat,St,_t,K.colorSpace),V=gt(M);k&&ft(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,V,vt,M.width,M.height):ft(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,V,vt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,vt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pt(w,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(M.depthTexture);j.__renderTarget=M,(!j.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),J(M.depthTexture,0);let tt=j.__webglTexture,K=gt(M);if(M.depthTexture.format===Oi)ft(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(M.depthTexture.format===Wi)ft(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function xt(w){let M=n.get(w),k=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){let j=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),j){let tt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,j.removeEventListener("dispose",tt)};j.addEventListener("dispose",tt),M.__depthDisposeCallback=tt}M.__boundDepthTexture=j}if(w.depthTexture&&!M.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");pt(M.__webglFramebuffer,w)}else if(k){M.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[j]),M.__webglDepthbuffer[j]===void 0)M.__webglDepthbuffer[j]=i.createRenderbuffer(),ct(M.__webglDepthbuffer[j],w,!1);else{let tt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ct(M.__webglDepthbuffer,w,!1);else{let j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(w,M,k){let j=n.get(w);M!==void 0&&et(j.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&xt(w)}function Rt(w){let M=w.texture,k=n.get(w),j=n.get(M);w.addEventListener("dispose",C);let tt=w.textures,K=w.isWebGLCubeRenderTarget===!0,St=tt.length>1;if(St||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=M.version,a.memory.textures++),K){k.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer[_t]=[];for(let vt=0;vt<M.mipmaps.length;vt++)k.__webglFramebuffer[_t][vt]=i.createFramebuffer()}else k.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer=[];for(let _t=0;_t<M.mipmaps.length;_t++)k.__webglFramebuffer[_t]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(St)for(let _t=0,vt=tt.length;_t<vt;_t++){let V=n.get(tt[_t]);V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&ft(w)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let _t=0;_t<tt.length;_t++){let vt=tt[_t];k.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[_t]);let V=r.convert(vt.format,vt.colorSpace),z=r.convert(vt.type),ot=x(vt.internalFormat,V,z,vt.colorSpace,w.isXRRenderTarget===!0),yt=gt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,ot,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,k.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(k.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Y(i.TEXTURE_CUBE_MAP,M);for(let _t=0;_t<6;_t++)if(M.mipmaps&&M.mipmaps.length>0)for(let vt=0;vt<M.mipmaps.length;vt++)et(k.__webglFramebuffer[_t][vt],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,vt);else et(k.__webglFramebuffer[_t],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);d(M)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let _t=0,vt=tt.length;_t<vt;_t++){let V=tt[_t],z=n.get(V);e.bindTexture(i.TEXTURE_2D,z.__webglTexture),Y(i.TEXTURE_2D,V),et(k.__webglFramebuffer,w,V,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,0),d(V)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(_t=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,j.__webglTexture),Y(_t,M),M.mipmaps&&M.mipmaps.length>0)for(let vt=0;vt<M.mipmaps.length;vt++)et(k.__webglFramebuffer[vt],w,M,i.COLOR_ATTACHMENT0,_t,vt);else et(k.__webglFramebuffer,w,M,i.COLOR_ATTACHMENT0,_t,0);d(M)&&u(_t),e.unbindTexture()}w.depthBuffer&&xt(w)}function Et(w){let M=w.textures;for(let k=0,j=M.length;k<j;k++){let tt=M[k];if(d(tt)){let K=y(w),St=n.get(tt).__webglTexture;e.bindTexture(K,St),u(K),e.unbindTexture()}}}let Nt=[],U=[];function ut(w){if(w.samples>0){if(ft(w)===!1){let M=w.textures,k=w.width,j=w.height,tt=i.COLOR_BUFFER_BIT,K=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(w),_t=M.length>1;if(_t)for(let vt=0;vt<M.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let vt=0;vt<M.length;vt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),_t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[vt]);let V=n.get(M[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,k,j,0,0,k,j,tt,i.NEAREST),c===!0&&(Nt.length=0,U.length=0,Nt.push(i.COLOR_ATTACHMENT0+vt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Nt.push(K),U.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let vt=0;vt<M.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,St.__webglColorRenderbuffer[vt]);let V=n.get(M[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,V,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){let M=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function gt(w){return Math.min(s.maxSamples,w.samples)}function ft(w){let M=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function lt(w){let M=a.render.frame;f.get(w)!==M&&(f.set(w,M),w.update())}function Ct(w,M){let k=w.colorSpace,j=w.format,tt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||k!==Ki&&k!==Bn&&(Kt.getTransfer(k)===se?(j!==nn||tt!==Tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),M}function mt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(h.width=w.naturalWidth||w.width,h.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(h.width=w.displayWidth,h.height=w.displayHeight):(h.width=w.width,h.height=w.height),h}this.allocateTextureUnit=N,this.resetTextureUnits=$,this.setTexture2D=J,this.setTexture2DArray=G,this.setTexture3D=st,this.setTextureCube=H,this.rebindTextures=Mt,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=Et,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=ft}function fg(i,t){function e(n,s=Bn){let r,a=Kt.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===Za)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$a)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dl)return i.BYTE;if(n===Ul)return i.SHORT;if(n===ms)return i.UNSIGNED_SHORT;if(n===Ya)return i.INT;if(n===ui)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===xs)return i.HALF_FLOAT;if(n===Fl)return i.ALPHA;if(n===Ol)return i.RGB;if(n===nn)return i.RGBA;if(n===Bl)return i.LUMINANCE;if(n===zl)return i.LUMINANCE_ALPHA;if(n===Oi)return i.DEPTH_COMPONENT;if(n===Wi)return i.DEPTH_STENCIL;if(n===kl)return i.RED;if(n===Ja)return i.RED_INTEGER;if(n===Vl)return i.RG;if(n===Ka)return i.RG_INTEGER;if(n===Qa)return i.RGBA_INTEGER;if(n===ir||n===sr||n===rr||n===or)if(a===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oo||n===Bo||n===zo||n===ko)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vo||n===Ho||n===Go)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vo||n===Ho)return a===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Go)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wo||n===Xo||n===qo||n===Yo||n===Zo||n===$o||n===Jo||n===Ko||n===Qo||n===jo||n===ta||n===ea||n===na||n===ia)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$o)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ko)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ta)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ea)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===na)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ia)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ar||n===sa||n===ra)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ar)return a===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ra)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hl||n===oa||n===aa||n===ca)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ar)return r.COMPRESSED_RED_RGTC1_EXT;if(n===oa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ca)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ea=class extends be{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},sn=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},dg={type:"move"},fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let _ of t.hand.values()){let d=e.getJointPose(_,n),u=this._getHandJoint(h,_);d!==null&&(u.matrix.fromArray(d.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=d.radius),u.visible=d!==null}let f=h.joints["index-finger-tip"],l=h.joints["thumb-tip"],m=f.position.distanceTo(l.position),p=.02,g=.005;h.inputState.pinching&&m>p+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&m<=p-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new sn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},pg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mg=`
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

}`,Ta=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ge,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Se({vertexShader:pg,fragmentShader:mg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new Yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Aa=class extends Hn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,f=null,l=null,m=null,p=null,g=null,_=new Ta,d=e.getContextAttributes(),u=null,y=null,x=[],v=[],A=new Ht,T=null,C=new be;C.viewport=new pe;let L=new be;L.viewport=new pe;let S=[C,L],b=new Ea,R=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let O=x[I];return O===void 0&&(O=new fs,x[I]=O),O.getTargetRaySpace()},this.getControllerGrip=function(I){let O=x[I];return O===void 0&&(O=new fs,x[I]=O),O.getGripSpace()},this.getHand=function(I){let O=x[I];return O===void 0&&(O=new fs,x[I]=O),O.getHandSpace()};function N(I){let O=v.indexOf(I.inputSource);if(O===-1)return;let et=x[O];et!==void 0&&(et.update(I.inputSource,I.frame,h||a),et.dispatchEvent({type:I.type,data:I.inputSource}))}function Z(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",J);for(let I=0;I<x.length;I++){let O=v[I];O!==null&&(v[I]=null,x[I].disconnect(O))}R=null,$=null,_.reset(),t.setRenderTarget(u),p=null,m=null,l=null,s=null,y=null,Q.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){r=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){o=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(I){h=I},this.getBaseLayer=function(){return m!==null?m:p},this.getBinding=function(){return l},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(I){if(s=I,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",J),d.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){let O={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,O),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new on(p.framebufferWidth,p.framebufferHeight,{format:nn,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:d.stencil})}else{let O=null,et=null,ct=null;d.depth&&(ct=d.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,O=d.stencil?Wi:Oi,et=d.stencil?Gi:ui);let pt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};l=new XRWebGLBinding(s,e),m=l.createProjectionLayer(pt),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),y=new on(m.textureWidth,m.textureHeight,{format:nn,type:Tn,depthTexture:new Mr(m.textureWidth,m.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:d.stencil,colorSpace:t.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),Q.setContext(s),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function J(I){for(let O=0;O<I.removed.length;O++){let et=I.removed[O],ct=v.indexOf(et);ct>=0&&(v[ct]=null,x[ct].disconnect(et))}for(let O=0;O<I.added.length;O++){let et=I.added[O],ct=v.indexOf(et);if(ct===-1){for(let xt=0;xt<x.length;xt++)if(xt>=v.length){v.push(et),ct=xt;break}else if(v[xt]===null){v[xt]=et,ct=xt;break}if(ct===-1)break}let pt=x[ct];pt&&pt.connect(et)}}let G=new W,st=new W;function H(I,O,et){G.setFromMatrixPosition(O.matrixWorld),st.setFromMatrixPosition(et.matrixWorld);let ct=G.distanceTo(st),pt=O.projectionMatrix.elements,xt=et.projectionMatrix.elements,Mt=pt[14]/(pt[10]-1),Rt=pt[14]/(pt[10]+1),Et=(pt[9]+1)/pt[5],Nt=(pt[9]-1)/pt[5],U=(pt[8]-1)/pt[0],ut=(xt[8]+1)/xt[0],gt=Mt*U,ft=Mt*ut,lt=ct/(-U+ut),Ct=lt*-U;if(O.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(Ct),I.translateZ(lt),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert(),pt[10]===-1)I.projectionMatrix.copy(O.projectionMatrix),I.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{let mt=Mt+lt,w=Rt+lt,M=gt-Ct,k=ft+(ct-Ct),j=Et*Rt/w*mt,tt=Nt*Rt/w*mt;I.projectionMatrix.makePerspective(M,k,j,tt,mt,w),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}}function P(I,O){O===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(O.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(s===null)return;let O=I.near,et=I.far;_.texture!==null&&(_.depthNear>0&&(O=_.depthNear),_.depthFar>0&&(et=_.depthFar)),b.near=L.near=C.near=O,b.far=L.far=C.far=et,(R!==b.near||$!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),R=b.near,$=b.far),C.layers.mask=I.layers.mask|2,L.layers.mask=I.layers.mask|4,b.layers.mask=C.layers.mask|L.layers.mask;let ct=I.parent,pt=b.cameras;P(b,ct);for(let xt=0;xt<pt.length;xt++)P(pt[xt],ct);pt.length===2?H(b,C,L):b.projectionMatrix.copy(C.projectionMatrix),B(I,b,ct)};function B(I,O,et){et===null?I.matrix.copy(O.matrixWorld):(I.matrix.copy(et.matrixWorld),I.matrix.invert(),I.matrix.multiply(O.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(O.projectionMatrix),I.projectionMatrixInverse.copy(O.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=ha*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(m===null&&p===null))return c},this.setFoveation=function(I){c=I,m!==null&&(m.fixedFoveation=I),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=I)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let D=null;function Y(I,O){if(f=O.getViewerPose(h||a),g=O,f!==null){let et=f.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let ct=!1;et.length!==b.cameras.length&&(b.cameras.length=0,ct=!0);for(let xt=0;xt<et.length;xt++){let Mt=et[xt],Rt=null;if(p!==null)Rt=p.getViewport(Mt);else{let Nt=l.getViewSubImage(m,Mt);Rt=Nt.viewport,xt===0&&(t.setRenderTargetTextures(y,Nt.colorTexture,m.ignoreDepthValues?void 0:Nt.depthStencilTexture),t.setRenderTarget(y))}let Et=S[xt];Et===void 0&&(Et=new be,Et.layers.enable(xt),Et.viewport=new pe,S[xt]=Et),Et.matrix.fromArray(Mt.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(Mt.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),xt===0&&(b.matrix.copy(Et.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ct===!0&&b.cameras.push(Et)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")){let xt=l.getDepthInformation(et[0]);xt&&xt.isValid&&xt.texture&&_.init(t,xt,s.renderState)}}for(let et=0;et<x.length;et++){let ct=v[et],pt=x[et];ct!==null&&pt!==void 0&&pt.update(ct,O,h||a)}D&&D(I,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),g=null}let Q=new Yl;Q.setAnimationLoop(Y),this.setAnimationLoop=function(I){D=I},this.dispose=function(){}}},si=new an,gg=new le;function _g(i,t){function e(d,u){d.matrixAutoUpdate===!0&&d.updateMatrix(),u.value.copy(d.matrix)}function n(d,u){u.color.getRGB(d.fogColor.value,ql(i)),u.isFog?(d.fogNear.value=u.near,d.fogFar.value=u.far):u.isFogExp2&&(d.fogDensity.value=u.density)}function s(d,u,y,x,v){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(d,u):u.isMeshToonMaterial?(r(d,u),l(d,u)):u.isMeshPhongMaterial?(r(d,u),f(d,u)):u.isMeshStandardMaterial?(r(d,u),m(d,u),u.isMeshPhysicalMaterial&&p(d,u,v)):u.isMeshMatcapMaterial?(r(d,u),g(d,u)):u.isMeshDepthMaterial?r(d,u):u.isMeshDistanceMaterial?(r(d,u),_(d,u)):u.isMeshNormalMaterial?r(d,u):u.isLineBasicMaterial?(a(d,u),u.isLineDashedMaterial&&o(d,u)):u.isPointsMaterial?c(d,u,y,x):u.isSpriteMaterial?h(d,u):u.isShadowMaterial?(d.color.value.copy(u.color),d.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(d,u){d.opacity.value=u.opacity,u.color&&d.diffuse.value.copy(u.color),u.emissive&&d.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(d.map.value=u.map,e(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.bumpMap&&(d.bumpMap.value=u.bumpMap,e(u.bumpMap,d.bumpMapTransform),d.bumpScale.value=u.bumpScale,u.side===Oe&&(d.bumpScale.value*=-1)),u.normalMap&&(d.normalMap.value=u.normalMap,e(u.normalMap,d.normalMapTransform),d.normalScale.value.copy(u.normalScale),u.side===Oe&&d.normalScale.value.negate()),u.displacementMap&&(d.displacementMap.value=u.displacementMap,e(u.displacementMap,d.displacementMapTransform),d.displacementScale.value=u.displacementScale,d.displacementBias.value=u.displacementBias),u.emissiveMap&&(d.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,d.emissiveMapTransform)),u.specularMap&&(d.specularMap.value=u.specularMap,e(u.specularMap,d.specularMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest);let y=t.get(u),x=y.envMap,v=y.envMapRotation;x&&(d.envMap.value=x,si.copy(v),si.x*=-1,si.y*=-1,si.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),d.envMapRotation.value.setFromMatrix4(gg.makeRotationFromEuler(si)),d.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=u.reflectivity,d.ior.value=u.ior,d.refractionRatio.value=u.refractionRatio),u.lightMap&&(d.lightMap.value=u.lightMap,d.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,d.lightMapTransform)),u.aoMap&&(d.aoMap.value=u.aoMap,d.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,d.aoMapTransform))}function a(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,u.map&&(d.map.value=u.map,e(u.map,d.mapTransform))}function o(d,u){d.dashSize.value=u.dashSize,d.totalSize.value=u.dashSize+u.gapSize,d.scale.value=u.scale}function c(d,u,y,x){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.size.value=u.size*y,d.scale.value=x*.5,u.map&&(d.map.value=u.map,e(u.map,d.uvTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function h(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.rotation.value=u.rotation,u.map&&(d.map.value=u.map,e(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function f(d,u){d.specular.value.copy(u.specular),d.shininess.value=Math.max(u.shininess,1e-4)}function l(d,u){u.gradientMap&&(d.gradientMap.value=u.gradientMap)}function m(d,u){d.metalness.value=u.metalness,u.metalnessMap&&(d.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,d.metalnessMapTransform)),d.roughness.value=u.roughness,u.roughnessMap&&(d.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,d.roughnessMapTransform)),u.envMap&&(d.envMapIntensity.value=u.envMapIntensity)}function p(d,u,y){d.ior.value=u.ior,u.sheen>0&&(d.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),d.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(d.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,d.sheenColorMapTransform)),u.sheenRoughnessMap&&(d.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,d.sheenRoughnessMapTransform))),u.clearcoat>0&&(d.clearcoat.value=u.clearcoat,d.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(d.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,d.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(d.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Oe&&d.clearcoatNormalScale.value.negate())),u.dispersion>0&&(d.dispersion.value=u.dispersion),u.iridescence>0&&(d.iridescence.value=u.iridescence,d.iridescenceIOR.value=u.iridescenceIOR,d.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(d.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,d.iridescenceMapTransform)),u.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),u.transmission>0&&(d.transmission.value=u.transmission,d.transmissionSamplerMap.value=y.texture,d.transmissionSamplerSize.value.set(y.width,y.height),u.transmissionMap&&(d.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,d.transmissionMapTransform)),d.thickness.value=u.thickness,u.thicknessMap&&(d.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=u.attenuationDistance,d.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(d.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(d.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=u.specularIntensity,d.specularColor.value.copy(u.specularColor),u.specularColorMap&&(d.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,d.specularColorMapTransform)),u.specularIntensityMap&&(d.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,u){u.matcap&&(d.matcap.value=u.matcap)}function _(d,u){let y=t.get(u).light;d.referencePosition.value.setFromMatrixPosition(y.matrixWorld),d.nearDistance.value=y.shadow.camera.near,d.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vg(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,x){let v=x.program;n.uniformBlockBinding(y,v)}function h(y,x){let v=s[y.id];v===void 0&&(g(y),v=f(y),s[y.id]=v,y.addEventListener("dispose",d));let A=x.program;n.updateUBOMapping(y,A);let T=t.render.frame;r[y.id]!==T&&(m(y),r[y.id]=T)}function f(y){let x=l();y.__bindingPointIndex=x;let v=i.createBuffer(),A=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function l(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(y){let x=s[y.id],v=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let T=0,C=v.length;T<C;T++){let L=Array.isArray(v[T])?v[T]:[v[T]];for(let S=0,b=L.length;S<b;S++){let R=L[S];if(p(R,T,S,A)===!0){let $=R.__offset,N=Array.isArray(R.value)?R.value:[R.value],Z=0;for(let J=0;J<N.length;J++){let G=N[J],st=_(G);typeof G=="number"||typeof G=="boolean"?(R.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,$+Z,R.__data)):G.isMatrix3?(R.__data[0]=G.elements[0],R.__data[1]=G.elements[1],R.__data[2]=G.elements[2],R.__data[3]=0,R.__data[4]=G.elements[3],R.__data[5]=G.elements[4],R.__data[6]=G.elements[5],R.__data[7]=0,R.__data[8]=G.elements[6],R.__data[9]=G.elements[7],R.__data[10]=G.elements[8],R.__data[11]=0):(G.toArray(R.__data,Z),Z+=st.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,$,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,x,v,A){let T=y.value,C=x+"_"+v;if(A[C]===void 0)return typeof T=="number"||typeof T=="boolean"?A[C]=T:A[C]=T.clone(),!0;{let L=A[C];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return A[C]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function g(y){let x=y.uniforms,v=0,A=16;for(let C=0,L=x.length;C<L;C++){let S=Array.isArray(x[C])?x[C]:[x[C]];for(let b=0,R=S.length;b<R;b++){let $=S[b],N=Array.isArray($.value)?$.value:[$.value];for(let Z=0,J=N.length;Z<J;Z++){let G=N[Z],st=_(G),H=v%A,P=H%st.boundary,B=H+P;v+=P,B!==0&&A-B<st.storage&&(v+=A-B),$.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=v,v+=st.storage}}}let T=v%A;return T>0&&(v+=A-T),y.__size=v,y.__cache={},this}function _(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function d(y){let x=y.target;x.removeEventListener("dispose",d);let v=a.indexOf(x.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function u(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:c,update:h,dispose:u}}var br=class{constructor(t={}){let{canvas:e=Mu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:l=!1,reverseDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),_=new Int32Array(4),d=null,u=null,y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ye,this.toneMapping=kn,this.toneMappingExposure=1;let v=this,A=!1,T=0,C=0,L=null,S=-1,b=null,R=new pe,$=new pe,N=null,Z=new ne(0),J=0,G=e.width,st=e.height,H=1,P=null,B=null,D=new pe(0,0,G,st),Y=new pe(0,0,G,st),Q=!1,I=new xr,O=!1,et=!1,ct=new le,pt=new le,xt=new W,Mt=new pe,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Et=!1;function Nt(){return L===null?H:1}let U=n;function ut(E,X){return e.getContext(E,X)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:l};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${qa}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),U===null){let X="webgl2";if(U=ut(X,E),U===null)throw ut(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let gt,ft,lt,Ct,mt,w,M,k,j,tt,K,St,_t,vt,V,z,ot,yt,wt,bt,Vt,Ft,Jt,F;function At(){gt=new Up(U),gt.init(),Ft=new fg(U,gt),ft=new Cp(U,gt,t,Ft),lt=new lg(U,gt),ft.reverseDepthBuffer&&m&&lt.buffers.depth.setReversed(!0),Ct=new Op(U),mt=new Jm,w=new ug(U,gt,lt,mt,ft,Ft,Ct),M=new Pp(v),k=new Dp(v),j=new Gu(U),Jt=new Tp(U,j),tt=new Np(U,j,Ct,Jt),K=new zp(U,tt,j,Ct),wt=new Bp(U,ft,w),z=new Rp(mt),St=new $m(v,M,k,gt,ft,Jt,z),_t=new _g(v,mt),vt=new Qm,V=new sg(gt),yt=new Ep(v,M,k,lt,K,p,c),ot=new ag(v,K,ft),F=new vg(U,Ct,ft,lt),bt=new Ap(U,gt,Ct),Vt=new Fp(U,gt,Ct),Ct.programs=St.programs,v.capabilities=ft,v.extensions=gt,v.properties=mt,v.renderLists=vt,v.shadowMap=ot,v.state=lt,v.info=Ct}At();let at=new Aa(v,U);this.xr=at,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=gt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=gt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(G,st,!1))},this.getSize=function(E){return E.set(G,st)},this.setSize=function(E,X,nt=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=E,st=X,e.width=Math.floor(E*H),e.height=Math.floor(X*H),nt===!0&&(e.style.width=E+"px",e.style.height=X+"px"),this.setViewport(0,0,E,X)},this.getDrawingBufferSize=function(E){return E.set(G*H,st*H).floor()},this.setDrawingBufferSize=function(E,X,nt){G=E,st=X,H=nt,e.width=Math.floor(E*nt),e.height=Math.floor(X*nt),this.setViewport(0,0,E,X)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(D)},this.setViewport=function(E,X,nt,it){E.isVector4?D.set(E.x,E.y,E.z,E.w):D.set(E,X,nt,it),lt.viewport(R.copy(D).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(Y)},this.setScissor=function(E,X,nt,it){E.isVector4?Y.set(E.x,E.y,E.z,E.w):Y.set(E,X,nt,it),lt.scissor($.copy(Y).multiplyScalar(H).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(E){lt.setScissorTest(Q=E)},this.setOpaqueSort=function(E){P=E},this.setTransparentSort=function(E){B=E},this.getClearColor=function(E){return E.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor.apply(yt,arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha.apply(yt,arguments)},this.clear=function(E=!0,X=!0,nt=!0){let it=0;if(E){let q=!1;if(L!==null){let Tt=L.texture.format;q=Tt===Qa||Tt===Ka||Tt===Ja}if(q){let Tt=L.texture.type,Ut=Tt===Tn||Tt===ui||Tt===ms||Tt===Gi||Tt===Za||Tt===$a,Ot=yt.getClearColor(),Bt=yt.getClearAlpha(),Gt=Ot.r,Xt=Ot.g,zt=Ot.b;Ut?(g[0]=Gt,g[1]=Xt,g[2]=zt,g[3]=Bt,U.clearBufferuiv(U.COLOR,0,g)):(_[0]=Gt,_[1]=Xt,_[2]=zt,_[3]=Bt,U.clearBufferiv(U.COLOR,0,_))}else it|=U.COLOR_BUFFER_BIT}X&&(it|=U.DEPTH_BUFFER_BIT),nt&&(it|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),vt.dispose(),V.dispose(),mt.dispose(),M.dispose(),k.dispose(),K.dispose(),Jt.dispose(),F.dispose(),St.dispose(),at.dispose(),at.removeEventListener("sessionstart",vc),at.removeEventListener("sessionend",xc),Qn.stop()};function dt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let E=Ct.autoReset,X=ot.enabled,nt=ot.autoUpdate,it=ot.needsUpdate,q=ot.type;At(),Ct.autoReset=E,ot.enabled=X,ot.autoUpdate=nt,ot.needsUpdate=it,ot.type=q}function Lt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Wt(E){let X=E.target;X.removeEventListener("dispose",Wt),de(X)}function de(E){Ee(E),mt.remove(E)}function Ee(E){let X=mt.get(E).programs;X!==void 0&&(X.forEach(function(nt){St.releaseProgram(nt)}),E.isShaderMaterial&&St.releaseShaderCache(E))}this.renderBufferDirect=function(E,X,nt,it,q,Tt){X===null&&(X=Rt);let Ut=q.isMesh&&q.matrixWorld.determinant()<0,Ot=Rh(E,X,nt,it,q);lt.setMaterial(it,Ut);let Bt=nt.index,Gt=1;if(it.wireframe===!0){if(Bt=tt.getWireframeAttribute(nt),Bt===void 0)return;Gt=2}let Xt=nt.drawRange,zt=nt.attributes.position,Qt=Xt.start*Gt,re=(Xt.start+Xt.count)*Gt;Tt!==null&&(Qt=Math.max(Qt,Tt.start*Gt),re=Math.min(re,(Tt.start+Tt.count)*Gt)),Bt!==null?(Qt=Math.max(Qt,0),re=Math.min(re,Bt.count)):zt!=null&&(Qt=Math.max(Qt,0),re=Math.min(re,zt.count));let ae=re-Qt;if(ae<0||ae===1/0)return;Jt.setup(q,it,Ot,nt,Bt);let Ne,te=bt;if(Bt!==null&&(Ne=j.get(Bt),te=Vt,te.setIndex(Ne)),q.isMesh)it.wireframe===!0?(lt.setLineWidth(it.wireframeLinewidth*Nt()),te.setMode(U.LINES)):te.setMode(U.TRIANGLES);else if(q.isLine){let kt=it.linewidth;kt===void 0&&(kt=1),lt.setLineWidth(kt*Nt()),q.isLineSegments?te.setMode(U.LINES):q.isLineLoop?te.setMode(U.LINE_LOOP):te.setMode(U.LINE_STRIP)}else q.isPoints?te.setMode(U.POINTS):q.isSprite&&te.setMode(U.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)te.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(gt.get("WEBGL_multi_draw"))te.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let kt=q._multiDrawStarts,mn=q._multiDrawCounts,ee=q._multiDrawCount,Qe=Bt?j.get(Bt).bytesPerElement:1,yi=mt.get(it).currentProgram.getUniforms();for(let ze=0;ze<ee;ze++)yi.setValue(U,"_gl_DrawID",ze),te.render(kt[ze]/Qe,mn[ze])}else if(q.isInstancedMesh)te.renderInstances(Qt,ae,q.count);else if(nt.isInstancedBufferGeometry){let kt=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,mn=Math.min(nt.instanceCount,kt);te.renderInstances(Qt,ae,mn)}else te.render(Qt,ae)};function ie(E,X,nt){E.transparent===!0&&E.side===Ze&&E.forceSinglePass===!1?(E.side=Oe,E.needsUpdate=!0,Ds(E,X,nt),E.side=Vn,E.needsUpdate=!0,Ds(E,X,nt),E.side=Ze):Ds(E,X,nt)}this.compile=function(E,X,nt=null){nt===null&&(nt=E),u=V.get(nt),u.init(X),x.push(u),nt.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(u.pushLight(q),q.castShadow&&u.pushShadow(q))}),E!==nt&&E.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(u.pushLight(q),q.castShadow&&u.pushShadow(q))}),u.setupLights();let it=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Tt=q.material;if(Tt)if(Array.isArray(Tt))for(let Ut=0;Ut<Tt.length;Ut++){let Ot=Tt[Ut];ie(Ot,nt,q),it.add(Ot)}else ie(Tt,nt,q),it.add(Tt)}),x.pop(),u=null,it},this.compileAsync=function(E,X,nt=null){let it=this.compile(E,X,nt);return new Promise(q=>{function Tt(){if(it.forEach(function(Ut){mt.get(Ut).currentProgram.isReady()&&it.delete(Ut)}),it.size===0){q(E);return}setTimeout(Tt,10)}gt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Ke=null;function pn(E){Ke&&Ke(E)}function vc(){Qn.stop()}function xc(){Qn.start()}let Qn=new Yl;Qn.setAnimationLoop(pn),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(E){Ke=E,at.setAnimationLoop(E),E===null?Qn.stop():Qn.start()},at.addEventListener("sessionstart",vc),at.addEventListener("sessionend",xc),this.render=function(E,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(X),X=at.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,X,L),u=V.get(E,x.length),u.init(X),x.push(u),pt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),I.setFromProjectionMatrix(pt),et=this.localClippingEnabled,O=z.init(this.clippingPlanes,et),d=vt.get(E,y.length),d.init(),y.push(d),at.enabled===!0&&at.isPresenting===!0){let Tt=v.xr.getDepthSensingMesh();Tt!==null&&Gr(Tt,X,-1/0,v.sortObjects)}Gr(E,X,0,v.sortObjects),d.finish(),v.sortObjects===!0&&d.sort(P,B),Et=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Et&&yt.addToRenderList(d,E),this.info.render.frame++,O===!0&&z.beginShadows();let nt=u.state.shadowsArray;ot.render(nt,E,X),O===!0&&z.endShadows(),this.info.autoReset===!0&&this.info.reset();let it=d.opaque,q=d.transmissive;if(u.setupLights(),X.isArrayCamera){let Tt=X.cameras;if(q.length>0)for(let Ut=0,Ot=Tt.length;Ut<Ot;Ut++){let Bt=Tt[Ut];Mc(it,q,E,Bt)}Et&&yt.render(E);for(let Ut=0,Ot=Tt.length;Ut<Ot;Ut++){let Bt=Tt[Ut];yc(d,E,Bt,Bt.viewport)}}else q.length>0&&Mc(it,q,E,X),Et&&yt.render(E),yc(d,E,X);L!==null&&(w.updateMultisampleRenderTarget(L),w.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(v,E,X),Jt.resetDefaultState(),S=-1,b=null,x.pop(),x.length>0?(u=x[x.length-1],O===!0&&z.setGlobalState(v.clippingPlanes,u.state.camera)):u=null,y.pop(),y.length>0?d=y[y.length-1]:d=null};function Gr(E,X,nt,it){if(E.visible===!1)return;if(E.layers.test(X.layers)){if(E.isGroup)nt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(X);else if(E.isLight)u.pushLight(E),E.castShadow&&u.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||I.intersectsSprite(E)){it&&Mt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(pt);let Ut=K.update(E),Ot=E.material;Ot.visible&&d.push(E,Ut,Ot,nt,Mt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||I.intersectsObject(E))){let Ut=K.update(E),Ot=E.material;if(it&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Mt.copy(E.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Mt.copy(Ut.boundingSphere.center)),Mt.applyMatrix4(E.matrixWorld).applyMatrix4(pt)),Array.isArray(Ot)){let Bt=Ut.groups;for(let Gt=0,Xt=Bt.length;Gt<Xt;Gt++){let zt=Bt[Gt],Qt=Ot[zt.materialIndex];Qt&&Qt.visible&&d.push(E,Ut,Qt,nt,Mt.z,zt)}}else Ot.visible&&d.push(E,Ut,Ot,nt,Mt.z,null)}}let Tt=E.children;for(let Ut=0,Ot=Tt.length;Ut<Ot;Ut++)Gr(Tt[Ut],X,nt,it)}function yc(E,X,nt,it){let q=E.opaque,Tt=E.transmissive,Ut=E.transparent;u.setupLightsView(nt),O===!0&&z.setGlobalState(v.clippingPlanes,nt),it&&lt.viewport(R.copy(it)),q.length>0&&Ls(q,X,nt),Tt.length>0&&Ls(Tt,X,nt),Ut.length>0&&Ls(Ut,X,nt),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Mc(E,X,nt,it){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[it.id]===void 0&&(u.state.transmissionRenderTarget[it.id]=new on(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float")?xs:Tn,minFilter:hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));let Tt=u.state.transmissionRenderTarget[it.id],Ut=it.viewport||R;Tt.setSize(Ut.z,Ut.w);let Ot=v.getRenderTarget();v.setRenderTarget(Tt),v.getClearColor(Z),J=v.getClearAlpha(),J<1&&v.setClearColor(16777215,.5),v.clear(),Et&&yt.render(nt);let Bt=v.toneMapping;v.toneMapping=kn;let Gt=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),u.setupLightsView(it),O===!0&&z.setGlobalState(v.clippingPlanes,it),Ls(E,nt,it),w.updateMultisampleRenderTarget(Tt),w.updateRenderTargetMipmap(Tt),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let zt=0,Qt=X.length;zt<Qt;zt++){let re=X[zt],ae=re.object,Ne=re.geometry,te=re.material,kt=re.group;if(te.side===Ze&&ae.layers.test(it.layers)){let mn=te.side;te.side=Oe,te.needsUpdate=!0,bc(ae,nt,it,Ne,te,kt),te.side=mn,te.needsUpdate=!0,Xt=!0}}Xt===!0&&(w.updateMultisampleRenderTarget(Tt),w.updateRenderTargetMipmap(Tt))}v.setRenderTarget(Ot),v.setClearColor(Z,J),Gt!==void 0&&(it.viewport=Gt),v.toneMapping=Bt}function Ls(E,X,nt){let it=X.isScene===!0?X.overrideMaterial:null;for(let q=0,Tt=E.length;q<Tt;q++){let Ut=E[q],Ot=Ut.object,Bt=Ut.geometry,Gt=it===null?Ut.material:it,Xt=Ut.group;Ot.layers.test(nt.layers)&&bc(Ot,X,nt,Bt,Gt,Xt)}}function bc(E,X,nt,it,q,Tt){E.onBeforeRender(v,X,nt,it,q,Tt),E.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(v,X,nt,it,E,Tt),q.transparent===!0&&q.side===Ze&&q.forceSinglePass===!1?(q.side=Oe,q.needsUpdate=!0,v.renderBufferDirect(nt,X,it,q,E,Tt),q.side=Vn,q.needsUpdate=!0,v.renderBufferDirect(nt,X,it,q,E,Tt),q.side=Ze):v.renderBufferDirect(nt,X,it,q,E,Tt),E.onAfterRender(v,X,nt,it,q,Tt)}function Ds(E,X,nt){X.isScene!==!0&&(X=Rt);let it=mt.get(E),q=u.state.lights,Tt=u.state.shadowsArray,Ut=q.state.version,Ot=St.getParameters(E,q.state,Tt,X,nt),Bt=St.getProgramCacheKey(Ot),Gt=it.programs;it.environment=E.isMeshStandardMaterial?X.environment:null,it.fog=X.fog,it.envMap=(E.isMeshStandardMaterial?k:M).get(E.envMap||it.environment),it.envMapRotation=it.environment!==null&&E.envMap===null?X.environmentRotation:E.envMapRotation,Gt===void 0&&(E.addEventListener("dispose",Wt),Gt=new Map,it.programs=Gt);let Xt=Gt.get(Bt);if(Xt!==void 0){if(it.currentProgram===Xt&&it.lightsStateVersion===Ut)return wc(E,Ot),Xt}else Ot.uniforms=St.getUniforms(E),E.onBeforeCompile(Ot,v),Xt=St.acquireProgram(Ot,Bt),Gt.set(Bt,Xt),it.uniforms=Ot.uniforms;let zt=it.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(zt.clippingPlanes=z.uniform),wc(E,Ot),it.needsLights=Ih(E),it.lightsStateVersion=Ut,it.needsLights&&(zt.ambientLightColor.value=q.state.ambient,zt.lightProbe.value=q.state.probe,zt.directionalLights.value=q.state.directional,zt.directionalLightShadows.value=q.state.directionalShadow,zt.spotLights.value=q.state.spot,zt.spotLightShadows.value=q.state.spotShadow,zt.rectAreaLights.value=q.state.rectArea,zt.ltc_1.value=q.state.rectAreaLTC1,zt.ltc_2.value=q.state.rectAreaLTC2,zt.pointLights.value=q.state.point,zt.pointLightShadows.value=q.state.pointShadow,zt.hemisphereLights.value=q.state.hemi,zt.directionalShadowMap.value=q.state.directionalShadowMap,zt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,zt.spotShadowMap.value=q.state.spotShadowMap,zt.spotLightMatrix.value=q.state.spotLightMatrix,zt.spotLightMap.value=q.state.spotLightMap,zt.pointShadowMap.value=q.state.pointShadowMap,zt.pointShadowMatrix.value=q.state.pointShadowMatrix),it.currentProgram=Xt,it.uniformsList=null,Xt}function Sc(E){if(E.uniformsList===null){let X=E.currentProgram.getUniforms();E.uniformsList=zi.seqWithValue(X.seq,E.uniforms)}return E.uniformsList}function wc(E,X){let nt=mt.get(E);nt.outputColorSpace=X.outputColorSpace,nt.batching=X.batching,nt.batchingColor=X.batchingColor,nt.instancing=X.instancing,nt.instancingColor=X.instancingColor,nt.instancingMorph=X.instancingMorph,nt.skinning=X.skinning,nt.morphTargets=X.morphTargets,nt.morphNormals=X.morphNormals,nt.morphColors=X.morphColors,nt.morphTargetsCount=X.morphTargetsCount,nt.numClippingPlanes=X.numClippingPlanes,nt.numIntersection=X.numClipIntersection,nt.vertexAlphas=X.vertexAlphas,nt.vertexTangents=X.vertexTangents,nt.toneMapping=X.toneMapping}function Rh(E,X,nt,it,q){X.isScene!==!0&&(X=Rt),w.resetTextureUnits();let Tt=X.fog,Ut=it.isMeshStandardMaterial?X.environment:null,Ot=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ki,Bt=(it.isMeshStandardMaterial?k:M).get(it.envMap||Ut),Gt=it.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,Xt=!!nt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),zt=!!nt.morphAttributes.position,Qt=!!nt.morphAttributes.normal,re=!!nt.morphAttributes.color,ae=kn;it.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ae=v.toneMapping);let Ne=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,te=Ne!==void 0?Ne.length:0,kt=mt.get(it),mn=u.state.lights;if(O===!0&&(et===!0||E!==b)){let Xe=E===b&&it.id===S;z.setState(it,E,Xe)}let ee=!1;it.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==mn.state.version||kt.outputColorSpace!==Ot||q.isBatchedMesh&&kt.batching===!1||!q.isBatchedMesh&&kt.batching===!0||q.isBatchedMesh&&kt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&kt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&kt.instancing===!1||!q.isInstancedMesh&&kt.instancing===!0||q.isSkinnedMesh&&kt.skinning===!1||!q.isSkinnedMesh&&kt.skinning===!0||q.isInstancedMesh&&kt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&kt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&kt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&kt.instancingMorph===!1&&q.morphTexture!==null||kt.envMap!==Bt||it.fog===!0&&kt.fog!==Tt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==z.numPlanes||kt.numIntersection!==z.numIntersection)||kt.vertexAlphas!==Gt||kt.vertexTangents!==Xt||kt.morphTargets!==zt||kt.morphNormals!==Qt||kt.morphColors!==re||kt.toneMapping!==ae||kt.morphTargetsCount!==te)&&(ee=!0):(ee=!0,kt.__version=it.version);let Qe=kt.currentProgram;ee===!0&&(Qe=Ds(it,X,q));let yi=!1,ze=!1,is=!1,ce=Qe.getUniforms(),un=kt.uniforms;if(lt.useProgram(Qe.program)&&(yi=!0,ze=!0,is=!0),it.id!==S&&(S=it.id,ze=!0),yi||b!==E){lt.buffers.depth.getReversed()?(ct.copy(E.projectionMatrix),Su(ct),wu(ct),ce.setValue(U,"projectionMatrix",ct)):ce.setValue(U,"projectionMatrix",E.projectionMatrix),ce.setValue(U,"viewMatrix",E.matrixWorldInverse);let Pn=ce.map.cameraPosition;Pn!==void 0&&Pn.setValue(U,xt.setFromMatrixPosition(E.matrixWorld)),ft.logarithmicDepthBuffer&&ce.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&ce.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,ze=!0,is=!0)}if(q.isSkinnedMesh){ce.setOptional(U,q,"bindMatrix"),ce.setOptional(U,q,"bindMatrixInverse");let Xe=q.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),ce.setValue(U,"boneTexture",Xe.boneTexture,w))}q.isBatchedMesh&&(ce.setOptional(U,q,"batchingTexture"),ce.setValue(U,"batchingTexture",q._matricesTexture,w),ce.setOptional(U,q,"batchingIdTexture"),ce.setValue(U,"batchingIdTexture",q._indirectTexture,w),ce.setOptional(U,q,"batchingColorTexture"),q._colorsTexture!==null&&ce.setValue(U,"batchingColorTexture",q._colorsTexture,w));let ss=nt.morphAttributes;if((ss.position!==void 0||ss.normal!==void 0||ss.color!==void 0)&&wt.update(q,nt,Qe),(ze||kt.receiveShadow!==q.receiveShadow)&&(kt.receiveShadow=q.receiveShadow,ce.setValue(U,"receiveShadow",q.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(un.envMap.value=Bt,un.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&X.environment!==null&&(un.envMapIntensity.value=X.environmentIntensity),ze&&(ce.setValue(U,"toneMappingExposure",v.toneMappingExposure),kt.needsLights&&Ph(un,is),Tt&&it.fog===!0&&_t.refreshFogUniforms(un,Tt),_t.refreshMaterialUniforms(un,it,H,st,u.state.transmissionRenderTarget[E.id]),zi.upload(U,Sc(kt),un,w)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(zi.upload(U,Sc(kt),un,w),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&ce.setValue(U,"center",q.center),ce.setValue(U,"modelViewMatrix",q.modelViewMatrix),ce.setValue(U,"normalMatrix",q.normalMatrix),ce.setValue(U,"modelMatrix",q.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let Xe=it.uniformsGroups;for(let Pn=0,In=Xe.length;Pn<In;Pn++){let Ec=Xe[Pn];F.update(Ec,Qe),F.bind(Ec,Qe)}}return Qe}function Ph(E,X){E.ambientLightColor.needsUpdate=X,E.lightProbe.needsUpdate=X,E.directionalLights.needsUpdate=X,E.directionalLightShadows.needsUpdate=X,E.pointLights.needsUpdate=X,E.pointLightShadows.needsUpdate=X,E.spotLights.needsUpdate=X,E.spotLightShadows.needsUpdate=X,E.rectAreaLights.needsUpdate=X,E.hemisphereLights.needsUpdate=X}function Ih(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,X,nt){mt.get(E.texture).__webglTexture=X,mt.get(E.depthTexture).__webglTexture=nt;let it=mt.get(E);it.__hasExternalTextures=!0,it.__autoAllocateDepthBuffer=nt===void 0,it.__autoAllocateDepthBuffer||gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),it.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,X){let nt=mt.get(E);nt.__webglFramebuffer=X,nt.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(E,X=0,nt=0){L=E,T=X,C=nt;let it=!0,q=null,Tt=!1,Ut=!1;if(E){let Bt=mt.get(E);if(Bt.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(U.FRAMEBUFFER,null),it=!1;else if(Bt.__webglFramebuffer===void 0)w.setupRenderTarget(E);else if(Bt.__hasExternalTextures)w.rebindTextures(E,mt.get(E.texture).__webglTexture,mt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let zt=E.depthTexture;if(Bt.__boundDepthTexture!==zt){if(zt!==null&&mt.has(zt)&&(E.width!==zt.image.width||E.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(E)}}let Gt=E.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Ut=!0);let Xt=mt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Xt[X])?q=Xt[X][nt]:q=Xt[X],Tt=!0):E.samples>0&&w.useMultisampledRTT(E)===!1?q=mt.get(E).__webglMultisampledFramebuffer:Array.isArray(Xt)?q=Xt[nt]:q=Xt,R.copy(E.viewport),$.copy(E.scissor),N=E.scissorTest}else R.copy(D).multiplyScalar(H).floor(),$.copy(Y).multiplyScalar(H).floor(),N=Q;if(lt.bindFramebuffer(U.FRAMEBUFFER,q)&&it&&lt.drawBuffers(E,q),lt.viewport(R),lt.scissor($),lt.setScissorTest(N),Tt){let Bt=mt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+X,Bt.__webglTexture,nt)}else if(Ut){let Bt=mt.get(E.texture),Gt=X||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bt.__webglTexture,nt||0,Gt)}S=-1},this.readRenderTargetPixels=function(E,X,nt,it,q,Tt,Ut){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ot=Ot[Ut]),Ot){lt.bindFramebuffer(U.FRAMEBUFFER,Ot);try{let Bt=E.texture,Gt=Bt.format,Xt=Bt.type;if(!ft.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ft.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=E.width-it&&nt>=0&&nt<=E.height-q&&U.readPixels(X,nt,it,q,Ft.convert(Gt),Ft.convert(Xt),Tt)}finally{let Bt=L!==null?mt.get(L).__webglFramebuffer:null;lt.bindFramebuffer(U.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(E,X,nt,it,q,Tt,Ut){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ot=Ot[Ut]),Ot){let Bt=E.texture,Gt=Bt.format,Xt=Bt.type;if(!ft.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ft.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=E.width-it&&nt>=0&&nt<=E.height-q){lt.bindFramebuffer(U.FRAMEBUFFER,Ot);let zt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,zt),U.bufferData(U.PIXEL_PACK_BUFFER,Tt.byteLength,U.STREAM_READ),U.readPixels(X,nt,it,q,Ft.convert(Gt),Ft.convert(Xt),0);let Qt=L!==null?mt.get(L).__webglFramebuffer:null;lt.bindFramebuffer(U.FRAMEBUFFER,Qt);let re=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await bu(U,re,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,zt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Tt),U.deleteBuffer(zt),U.deleteSync(re),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,X=null,nt=0){E.isTexture!==!0&&(hs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1]);let it=Math.pow(2,-nt),q=Math.floor(E.image.width*it),Tt=Math.floor(E.image.height*it),Ut=X!==null?X.x:0,Ot=X!==null?X.y:0;w.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,nt,0,0,Ut,Ot,q,Tt),lt.unbindTexture()},this.copyTextureToTexture=function(E,X,nt=null,it=null,q=0){E.isTexture!==!0&&(hs("WebGLRenderer: copyTextureToTexture function signature has changed."),it=arguments[0]||null,E=arguments[1],X=arguments[2],q=arguments[3]||0,nt=null);let Tt,Ut,Ot,Bt,Gt,Xt,zt,Qt,re,ae=E.isCompressedTexture?E.mipmaps[q]:E.image;nt!==null?(Tt=nt.max.x-nt.min.x,Ut=nt.max.y-nt.min.y,Ot=nt.isBox3?nt.max.z-nt.min.z:1,Bt=nt.min.x,Gt=nt.min.y,Xt=nt.isBox3?nt.min.z:0):(Tt=ae.width,Ut=ae.height,Ot=ae.depth||1,Bt=0,Gt=0,Xt=0),it!==null?(zt=it.x,Qt=it.y,re=it.z):(zt=0,Qt=0,re=0);let Ne=Ft.convert(X.format),te=Ft.convert(X.type),kt;X.isData3DTexture?(w.setTexture3D(X,0),kt=U.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(w.setTexture2DArray(X,0),kt=U.TEXTURE_2D_ARRAY):(w.setTexture2D(X,0),kt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,X.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,X.unpackAlignment);let mn=U.getParameter(U.UNPACK_ROW_LENGTH),ee=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Qe=U.getParameter(U.UNPACK_SKIP_PIXELS),yi=U.getParameter(U.UNPACK_SKIP_ROWS),ze=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ae.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ae.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Bt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Gt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Xt);let is=E.isDataArrayTexture||E.isData3DTexture,ce=X.isDataArrayTexture||X.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let un=mt.get(E),ss=mt.get(X),Xe=mt.get(un.__renderTarget),Pn=mt.get(ss.__renderTarget);lt.bindFramebuffer(U.READ_FRAMEBUFFER,Xe.__webglFramebuffer),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Pn.__webglFramebuffer);for(let In=0;In<Ot;In++)is&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,mt.get(E).__webglTexture,q,Xt+In),E.isDepthTexture?(ce&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,mt.get(X).__webglTexture,q,re+In),U.blitFramebuffer(Bt,Gt,Tt,Ut,zt,Qt,Tt,Ut,U.DEPTH_BUFFER_BIT,U.NEAREST)):ce?U.copyTexSubImage3D(kt,q,zt,Qt,re+In,Bt,Gt,Tt,Ut):U.copyTexSubImage2D(kt,q,zt,Qt,re+In,Bt,Gt,Tt,Ut);lt.bindFramebuffer(U.READ_FRAMEBUFFER,null),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ce?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(kt,q,zt,Qt,re,Tt,Ut,Ot,Ne,te,ae.data):X.isCompressedArrayTexture?U.compressedTexSubImage3D(kt,q,zt,Qt,re,Tt,Ut,Ot,Ne,ae.data):U.texSubImage3D(kt,q,zt,Qt,re,Tt,Ut,Ot,Ne,te,ae):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,q,zt,Qt,Tt,Ut,Ne,te,ae.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,q,zt,Qt,ae.width,ae.height,Ne,ae.data):U.texSubImage2D(U.TEXTURE_2D,q,zt,Qt,Tt,Ut,Ne,te,ae);U.pixelStorei(U.UNPACK_ROW_LENGTH,mn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ee),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Qe),U.pixelStorei(U.UNPACK_SKIP_ROWS,yi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ze),q===0&&X.generateMipmaps&&U.generateMipmap(kt),lt.unbindTexture()},this.copyTextureToTexture3D=function(E,X,nt=null,it=null,q=0){return E.isTexture!==!0&&(hs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),nt=arguments[0]||null,it=arguments[1]||null,E=arguments[2],X=arguments[3],q=arguments[4]||0),hs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,X,nt,it,q)},this.initRenderTarget=function(E){mt.get(E).__webglFramebuffer===void 0&&w.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?w.setTextureCube(E,0):E.isData3DTexture?w.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?w.setTexture2DArray(E,0):w.setTexture2D(E,0),lt.unbindTexture()},this.resetState=function(){T=0,C=0,L=null,lt.reset(),Jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var Zi=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var An=class extends Le{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Sr=class extends Ge{constructor(t,e,n,s,r,a,o,c,h){super(t,e,n,s,r,a,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,h;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let f=n[s],m=n[s+1]-f,p=(a-f)/m;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Ht:new W);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new W,s=[],r=[],a=[],o=new W,c=new le;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new W)}r[0]=new W,a[0]=new W;let h=Number.MAX_VALUE,f=Math.abs(s[0].x),l=Math.abs(s[0].y),m=Math.abs(s[0].z);f<=h&&(h=f,n.set(1,0,0)),l<=h&&(h=l,n.set(0,1,0)),m<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ce(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ce(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},wr=class extends ln{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Ht){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),l=Math.sin(this.aRotation),m=c-this.aX,p=h-this.aY;c=m*f-p*l+this.aX,h=m*l+p*f+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ca=class extends wr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function tc(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,h){s(a,o,h*(o-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,h,f,l){let m=(a-r)/h-(o-r)/(h+f)+(o-a)/f,p=(o-a)/f-(c-a)/(f+l)+(c-o)/l;m*=f,p*=f,s(a,o,m,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var er=new W,Mo=new tc,bo=new tc,So=new tc,di=class extends ln{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let h,f;this.closed||o>0?h=s[(o-1)%r]:(er.subVectors(s[0],s[1]).add(s[0]),h=er);let l=s[o%r],m=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(er.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=er),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(l),p),_=Math.pow(l.distanceToSquared(m),p),d=Math.pow(m.distanceToSquared(f),p);_<1e-4&&(_=1),g<1e-4&&(g=_),d<1e-4&&(d=_),Mo.initNonuniformCatmullRom(h.x,l.x,m.x,f.x,g,_,d),bo.initNonuniformCatmullRom(h.y,l.y,m.y,f.y,g,_,d),So.initNonuniformCatmullRom(h.z,l.z,m.z,f.z,g,_,d)}else this.curveType==="catmullrom"&&(Mo.initCatmullRom(h.x,l.x,m.x,f.x,this.tension),bo.initCatmullRom(h.y,l.y,m.y,f.y,this.tension),So.initCatmullRom(h.z,l.z,m.z,f.z,this.tension));return n.set(Mo.calc(c),bo.calc(c),So.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Tl(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function xg(i,t){let e=1-i;return e*e*t}function yg(i,t){return 2*(1-i)*i*t}function Mg(i,t){return i*i*t}function ds(i,t,e,n){return xg(i,t)+yg(i,e)+Mg(i,n)}function bg(i,t){let e=1-i;return e*e*e*t}function Sg(i,t){let e=1-i;return 3*e*e*i*t}function wg(i,t){return 3*(1-i)*i*i*t}function Eg(i,t){return i*i*i*t}function ps(i,t,e,n,s){return bg(i,t)+Sg(i,e)+wg(i,n)+Eg(i,s)}var Ra=class extends ln{constructor(t=new Ht,e=new Ht,n=new Ht,s=new Ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ht){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ps(t,s.x,r.x,a.x,o.x),ps(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pa=class extends ln{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ps(t,s.x,r.x,a.x,o.x),ps(t,s.y,r.y,a.y,o.y),ps(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ia=class extends ln{constructor(t=new Ht,e=new Ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},La=class extends ln{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Da=class extends ln{constructor(t=new Ht,e=new Ht,n=new Ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ht){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ds(t,s.x,r.x,a.x),ds(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Er=class extends ln{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ds(t,s.x,r.x,a.x),ds(t,s.y,r.y,a.y),ds(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ht){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],h=s[a],f=s[a>s.length-2?s.length-1:a+1],l=s[a>s.length-3?s.length-1:a+2];return n.set(Tl(o,c.x,h.x,f.x,l.x),Tl(o,c.y,h.y,f.y,l.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ht().fromArray(s))}return this}},Tg=Object.freeze({__proto__:null,ArcCurve:Ca,CatmullRomCurve3:di,CubicBezierCurve:Ra,CubicBezierCurve3:Pa,EllipseCurve:wr,LineCurve:Ia,LineCurve3:La,QuadraticBezierCurve:Da,QuadraticBezierCurve3:Er,SplineCurve:Ua});var Tr=class i extends Be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),h=0,f=[],l=new W,m=new W,p=[],g=[],_=[],d=[];for(let u=0;u<=n;u++){let y=[],x=u/n,v=0;u===0&&a===0?v=.5/e:u===n&&c===Math.PI&&(v=-.5/e);for(let A=0;A<=e;A++){let T=A/e;l.x=-t*Math.cos(s+T*r)*Math.sin(a+x*o),l.y=t*Math.cos(a+x*o),l.z=t*Math.sin(s+T*r)*Math.sin(a+x*o),g.push(l.x,l.y,l.z),m.copy(l).normalize(),_.push(m.x,m.y,m.z),d.push(T+v,1-x),y.push(h++)}f.push(y)}for(let u=0;u<n;u++)for(let y=0;y<e;y++){let x=f[u][y+1],v=f[u][y],A=f[u+1][y],T=f[u+1][y+1];(u!==0||a>0)&&p.push(x,v,T),(u!==n-1||c<Math.PI)&&p.push(v,A,T)}this.setIndex(p),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(_,3)),this.setAttribute("uv",new ge(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ar=class i extends Be{constructor(t=new Er(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new W,c=new W,h=new Ht,f=new W,l=[],m=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(m,3)),this.setAttribute("uv",new ge(p,2));function _(){for(let x=0;x<e;x++)d(x);d(r===!1?e:0),y(),u()}function d(x){f=t.getPointAt(x/e,f);let v=a.normals[x],A=a.binormals[x];for(let T=0;T<=s;T++){let C=T/s*Math.PI*2,L=Math.sin(C),S=-Math.cos(C);c.x=S*v.x+L*A.x,c.y=S*v.y+L*A.y,c.z=S*v.z+L*A.z,c.normalize(),m.push(c.x,c.y,c.z),o.x=f.x+n*c.x,o.y=f.y+n*c.y,o.z=f.z+n*c.z,l.push(o.x,o.y,o.z)}}function u(){for(let x=1;x<=e;x++)for(let v=1;v<=s;v++){let A=(s+1)*(x-1)+(v-1),T=(s+1)*x+(v-1),C=(s+1)*x+v,L=(s+1)*(x-1)+v;g.push(A,T,L),g.push(T,C,L)}}function y(){for(let x=0;x<=e;x++)for(let v=0;v<=s;v++)h.x=x/e,h.y=v/s,p.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Tg[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function nr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ag(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var $i=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Na=class extends $i{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pc,endingEnd:Pc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ic:r=t,o=2*e-n;break;case Lc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ic:a=t,c=2*n-e;break;case Lc:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let h=(n-e)*.5,f=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(c-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,f=this._offsetPrev,l=this._offsetNext,m=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),_=g*g,d=_*g,u=-m*d+2*m*_-m*g,y=(1+m)*d+(-1.5-2*m)*_+(-.5+m)*g+1,x=(-1-p)*d+(1.5+p)*_+.5*g,v=p*d-p*_;for(let A=0;A!==o;++A)r[A]=u*a[f+A]+y*a[h+A]+x*a[c+A]+v*a[l+A];return r}},Fa=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,f=(n-e)/(s-e),l=1-f;for(let m=0;m!==o;++m)r[m]=a[h+m]*l+a[c+m]*f;return r}},Oa=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=nr(e,this.TimeBufferType),this.values=nr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:nr(t.times,Array),values:nr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Na(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case cr:e=this.InterpolantFactoryMethodDiscrete;break;case la:e=this.InterpolantFactoryMethodLinear;break;case Xr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cr;case this.InterpolantFactoryMethodLinear:return la;case this.InterpolantFactoryMethodSmooth:return Xr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Ag(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xr,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=t[o],f=t[o+1];if(h!==f&&(o!==1||h!==t[0]))if(s)c=!0;else{let l=o*n,m=l-n,p=l+n;for(let g=0;g!==n;++g){let _=e[l+g];if(_!==e[m+g]||_!==e[p+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let l=o*n,m=a*n;for(let p=0;p!==n;++p)e[m+p]=e[l+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,h=0;h!==n;++h)e[c+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=la;var pi=class extends hn{constructor(t,e,n){super(t,e,n)}};pi.prototype.ValueTypeName="bool";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=cr;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends hn{};Ba.prototype.ValueTypeName="color";var za=class extends hn{};za.prototype.ValueTypeName="number";var ka=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),h=t*o;for(let f=h+o;h!==f;h+=4)Gn.slerpFlat(r,0,a,h-o,a,h,c);return r}},Cr=class extends hn{InterpolantFactoryMethodLinear(t){return new ka(this.times,this.values,this.getValueSize(),t)}};Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var mi=class extends hn{constructor(t,e,n){super(t,e,n)}};mi.prototype.ValueTypeName="string";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=cr;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends hn{};Va.prototype.ValueTypeName="vector";var Ha=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,l){return h.push(f,l),this},this.removeHandler=function(f){let l=h.indexOf(f);return l!==-1&&h.splice(l,2),this},this.getHandler=function(f){for(let l=0,m=h.length;l<m;l+=2){let p=h[l],g=h[l+1];if(p.global&&(p.lastIndex=0),p.test(f))return g}return null}}},Cg=new Ha,Ga=class{constructor(t){this.manager=t!==void 0?t:Cg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ga.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ji=class extends Be{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ec="\\[\\]\\.:\\/",Rg=new RegExp("["+ec+"]","g"),nc="[^"+ec+"]",Pg="[^"+ec.replace("\\.","")+"]",Ig=/((?:WC+[\/:])*)/.source.replace("WC",nc),Lg=/(WCOD+)?/.source.replace("WCOD",Pg),Dg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nc),Ug=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nc),Ng=new RegExp("^"+Ig+Lg+Dg+Ug+"$"),Fg=["material","materials","bones","map"],Wa=class{constructor(t,e,n){let s=n||ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rg,"")}static parseTrackName(t){let e=Ng.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Fg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===h){h=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=Wa;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var m0=new Float32Array(1);var Al=new le,Rr=class{constructor(t,e,n=0,s=1/0){this.ray=new dr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new _s,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Al.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Al),this}intersectObject(t,e=!0,n=[]){return Xa(t,this,n,e),n.sort(Cl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Xa(t[s],this,n,e);return n.sort(Cl),n}};function Cl(i,t){return i.distance-t.distance}function Xa(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Xa(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qa);var{PI:Og,cos:Ql,sin:jl,max:th,min:g0,sqrt:_0,abs:v0}=Math,$e=1220,eh=380;function nh(i=0,t=0){let e=$e*Ql(t);return{x:-e*jl(i),y:-$e*jl(t),z:th(54,e*Ql(i))}}function ih(i,t){let{x:e,y:n,z:s}=t,r=eh*.5,a=i.near/s;i.position.set(e,n,s),i.projectionMatrix.makePerspective((-r-e)*a,(r-e)*a,(r-n)*a,(-r-n)*a,i.near,i.far),i.projectionMatrixInverse.copy(i.projectionMatrix).invert()}function sh(i,t){let e=new Path2D(i.querySelector("#broche-cloud").getAttribute("d")),n=new Image;n.onload=t,n.src=i.querySelector("#recto-sky").getAttribute("href");let s=[],r=7225,a=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let l=0;l<(i.dataset.no==="05"?295:112);l++)s.push([a()*1260-630,a()*574-287,200+a()*215,.31+a()*.95,.15+.65*a()]);let o=[[-149,59,212,5.5],[-168,18,125,3],[87,143,218,4.6],[167,-26,157,6.2],[151,-81,290,3.9],[-155,-91,249,4],[11,175,283,5.4],[211,63,241,4.2],[-247,59,259,3.8],[326,-20,341,5.2],[-344,101,338,5.2]];function c(l,m,p,g){let _=l.createRadialGradient(m,p,0,m,p,g*3);_.addColorStop(0,"#fff9d6ea"),_.addColorStop(.35,"#fad79939"),_.addColorStop(1,"#ffd89400"),l.fillStyle=_,l.fillRect(m-3*g,p-3*g,g*6,g*6),l.fillStyle="#ffefc7",l.save(),l.translate(m,p),l.beginPath(),l.moveTo(0,-g*1.45),l.quadraticCurveTo(.5,-.5,g,0),l.quadraticCurveTo(.5,.5,0,g*1.45),l.quadraticCurveTo(-.5,.5,-g,0),l.quadraticCurveTo(-.5,-.5,0,-g*1.45),l.fill(),l.restore()}let h=(l,m,p,g,_)=>{if(n.naturalWidth!==0){l.save(),l.translate(m,p);for(let d=-2;d<=2;d++)for(let u=-1;u<=1;u++){let y=m+d*g,x=p+u*_;y-g/2>380||y+g/2<20||x-_/2>456||x+_/2<98||(l.save(),l.translate(d*g,u*_),l.scale(d%2?-1:1,u?-1:1),l.drawImage(n,-g*.5-.4,-_*.5-.4,g+.8,_+.8),l.restore())}l.restore()}};function f(l,m,p,g,_,d){let u=l.createRadialGradient(m,p,0,m,p,g);u.addColorStop(0,"rgba(255,218,205,"+d+")"),u.addColorStop(.41,"rgba(255,196,219,"+d*.44+")"),u.addColorStop(1,"#dfbfff00"),l.save(),l.translate(0,p),l.scale(1,_/g),l.translate(0,-p),l.fillStyle=u,l.fillRect(m-g,p-g,g*2,g*2),l.restore()}return{art:n,compose(l,m,p,g,_){let{x:d,y:u,z:y}=p;function x(P,B,D){let Y=y/(y+D);return[200+P*Y+d*(1-Y),290-B*Y-u*(1-Y),Y]}let v=g/eh;l.setTransform(v,0,0,v,-10*v,-100*v),l.clearRect(10,100,380,380),l.save(),l.clip(e);let[A,T,C]=x(0,0,35),L=new DOMMatrix().translate(A,T).scale(C).translate(-200,-290),S=new Path2D;S.addPath(e,L);let b=l.createLinearGradient(50+79*d/$e,100,365,438);[[0,"#f4dfcb"],[.24,"#b6a2ac"],[.42,"#eadfdc"],[.7,"#ccbace"],[1,"#e7d2c1"]].forEach(([P,B])=>b.addColorStop(P,B)),l.fillStyle=b,l.fillRect(9,96,382,388),l.lineJoin="round";let R=P=>{let[B,D,Y]=x(0,0,P),Q=new Path2D;return Q.addPath(e,new DOMMatrix().translate(B,D).scale(Y).translate(-200,-290)),Q};for(let[P,B,D]of[[8,"#9a849a42",1],[10,"#f7e3dfba",.61],[31,"#ecd5d5ad",.75],[34,"#d2bbc3",1.31]])l.strokeStyle=B,l.lineWidth=D,l.stroke(R(P));l.save(),l.clip(S),l.fillStyle="#20244c",l.fillRect(10,99,380,381);let[$,N,Z]=x(0,9,305);h(l,$,N,575*Z,575*Z);for(let[P,B,D,Y,Q]of s){let[I,O,et]=x(P,B,D);I<30||I>370||O<100||O>452||(l.globalAlpha=Q,l.fillStyle="#fff6de",l.beginPath(),l.arc(I,O,th(.17,et*Y),0,2*Og),l.fill())}l.globalAlpha=1;for(let[P,B,D,Y]of o){let[Q,I,O]=x(P,B,D);c(l,Q,I,O*Y*.71)}let[J,G,st]=x(3,-144,157);f(l,J,G,144*st,35*st,.84);function H(P,B,D,Y){let[Q,I,O]=x(P.x,P.y,-P.z);l.save(),l.translate(Q,I),l.scale(O*B,O*D);let et=l.createRadialGradient(0,0,0,0,0,1);et.addColorStop(0,"#251935"),et.addColorStop(.42,"#44264591"),et.addColorStop(1,"#5e425d00"),l.globalAlpha=Y,l.fillStyle=et,l.fillRect(-1,-1,2,2),l.restore()}for(let[P,B]of _.entries())H(B,P?46:100,P?12:19,P?.44:.52),H(B,P?27:71,P?5:8,P?.72:.54);l.save(),l.shadowColor="rgba(15,10,49,.39)",l.shadowBlur=10.5*v,l.shadowOffsetX=(3.2+13*d/$e)*v,l.shadowOffsetY=5.4*v,m&&l.drawImage(m,10,100,380,380),l.restore(),l.strokeStyle="#91758931",l.lineWidth=4,l.shadowColor="#947e9538",l.shadowBlur=11*v,l.shadowOffsetX=2*v,l.shadowOffsetY=4*v,l.stroke(S),l.restore(),l.strokeStyle="#bb9aa85c",l.lineWidth=1.08,l.stroke(S),l.strokeStyle="#86687619",l.lineWidth=4.4,l.stroke(e),y<280&&(l.fillStyle="rgba(20,17,34,"+.64*(280-y)/226+")",l.fillRect(10,100,380,380)),l.restore(),l.setTransform(1,0,0,1,0,0)}}}var Wn=Math.PI/180,{sin:Xn,cos:bs,max:Ss,min:rh,abs:sc,atan2:Bg,sign:zg,tanh:rc,exp:kg}=Math,ji=Number.isFinite;function Vg({alpha:i,beta:t,gamma:e}){if(!ji(t)||!ji(e))return null;let n=ji(i)?i*Wn:0,s=t*Wn,r=e*Wn,a=bs(n),o=Xn(n),c=bs(s),h=Xn(s),f=bs(r),l=Xn(r);return[[a*f-o*h*l,o*f+a*h*l,-c*l],[-o*c,a*c,h],[a*l+o*h*f,o*l-a*h*f,c*f]]}var ic=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],oh=(i,t,e)=>[i*bs(e*Wn)-t*Xn(e*Wn),i*Xn(e*Wn)+t*bs(e*Wn)];function Hg(i,t,e=0){let n=t[2],s=Ss(.15,ic(n,i[2])),[r,a]=oh(ic(n,i[0]),ic(n,i[1]),e),o=(c,h)=>zg(c)*h*rc(Ss(0,sc(Bg(c,s)/Wn)-.48)*.83/h);return[o(r,16),o(a,10)]}function Gg(i,t,e){let n=Ss(0,e)/1e3,s=n>.78?0:1.6*kg(-6.8*n)*Xn(20*n);return[i*s,t*s]}function ah({button:i,label:t,status:e,available:n,wake:s,reduced:r,win:a=window,doc:o=document}){let c=a.screen?.orientation,h=()=>c?.angle??a.orientation??0,f=a.DeviceOrientationEvent,l=a.DeviceMotionEvent,m=typeof f?.requestPermission=="function"?f:l,p=!1,g=!1,_=!1,d=null,u=null,y=[0,0],x,v=-1e5,A=[0,0],T=h(),C=0,L=!1,S=()=>a.performance.now(),b=new URLSearchParams(a.location?.search||"").get("motion")==="demo",R=0,$=b||typeof m?.requestPermission=="function"||a.navigator.maxTouchPoints>0&&(/Mobile|iPhone|iPad|iPod|Android/i.test(a.navigator.userAgent)||a.matchMedia?.("(pointer: coarse)").matches);function N(I=""){e.textContent=I,e.hidden=!I,t.textContent=b?p?"\u505C\u6B62\u9884\u6F14":"\u4F53\u611F\u9884\u6F14":g?"\u7B49\u5F85\u6388\u6743":p?"\u4F53\u611F\u5DF2\u5F00":"\u5F00\u542F\u4F53\u611F",i.setAttribute("aria-pressed",String(p)),i.disabled=g}function Z(){d=u=null,y=[0,0],v=-1e5,T=h()}function J(){d=u,y=[0,0],v=-1e5,s()}function G(){h()!==T&&(Z(),s())}function st(I){let O=Vg(I);if(!_||!O)return;G(),u=O,d||(d=O,a.clearTimeout(x),N(b?"\u6A21\u62DF\u624B\u673A\u503E\u659C\u4E0E\u8F7B\u6447":r()?"\u8F7B\u503E\u624B\u673A \xB7 \u53CC\u51FB\u6821\u51C6":"\u8F7B\u503E\u6216\u8F7B\u6447\u624B\u673A \xB7 \u53CC\u51FB\u6821\u51C6"));let et=Hg(d,O,T);sc(et[0]-y[0])+sc(et[1]-y[1])<.075&&(et[0]||et[1])||(y=et,s())}function H(I){if(!_||!d||r())return;let O=I.acceleration,et=S();if(!ji(O?.x)||!ji(O?.y)||et-v<240)return;let[ct,pt]=oh(O.x,O.y,T),xt=ji(O.z)?O.z:0;Math.hypot(ct,pt,xt)<2.15||(A=[-7.8*rc(ct*.19),5.7*rc((pt-.67*xt)*.21)],v=et,s())}function P(){if(!_||!d)return[0,0];if(r())return[y[0]*.32,y[1]*.32];let[I,O]=Gg(...A,S()-v);return[Ss(-19,rh(19,y[0]+I)),Ss(-12,rh(12,y[1]+O))]}function B(){let I=S(),O=0;function et(){if(!_)return;let ct=(S()-I)/1e3,pt=ct*Math.PI/3.2;st({beta:64+11.2*Xn(2*pt),gamma:23*Xn(pt),alpha:0}),Math.floor((ct+3.2)/6.4)>O&&(O++,H({acceleration:{x:7,y:-3,z:0}})),R=a.requestAnimationFrame(et)}et()}function D(){let I=p&&n()&&!L&&!o.hidden;I!==_&&(_=I,Z(),a.clearTimeout(x),b?I?B():a.cancelAnimationFrame(R):I?(a.addEventListener("deviceorientation",st),a.addEventListener("devicemotion",H),c?.addEventListener?.("change",G),a.addEventListener("orientationchange",G),x=a.setTimeout(()=>{!d&&_&&Y("\u672A\u6536\u5230\u65B9\u5411\u6570\u636E\uFF0C\u4ECD\u53EF\u624B\u52A8\u7FFB\u5361\u3002\u8F7B\u70B9\u91CD\u8BD5\u3002")},4500)):(a.removeEventListener("deviceorientation",st),a.removeEventListener("devicemotion",H),c?.removeEventListener?.("change",G),a.removeEventListener("orientationchange",G)),s())}function Y(I=""){C++,p=g=!1,D(),N(I),s()}async function Q(){if(g)return;if(p)return Y();if(b){p=!0,D();return}if(!a.isSecureContext)return Y("\u8BF7\u7528 Safari \u6253\u5F00 HTTPS \u9875\u9762\u3002\u5F53\u524D\u53EF\u624B\u52A8\u7FFB\u5361\u3002");if(!f&&!("ondeviceorientation"in a))return Y("\u6B64\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u4F53\u611F\uFF0C\u4ECD\u53EF\u624B\u52A8\u7FFB\u5361\u3002");let I=++C;g=!0,N("\u8BF7\u5141\u8BB8\u8BBF\u95EE\u52A8\u4F5C\u4E0E\u65B9\u5411");try{let O=typeof m?.requestPermission=="function"?await m.requestPermission():"granted";if(I!==C)return;if(O!=="granted")return Y("\u672A\u83B7\u6388\u6743\uFF0C\u8BF7\u5141\u8BB8\u7F51\u7AD9\u4F7F\u7528\u52A8\u4F5C\u4E0E\u65B9\u5411\u3002");g=!1,p=!0,N("\u63E1\u7A33\u624B\u673A\uFF0C\u6B63\u5728\u6821\u51C6\u2026"),D()}catch{I===C&&Y("\u4F53\u611F\u672A\u80FD\u5F00\u542F\u3002\u53EF\u5728 Safari \u4E2D\u91CD\u8BD5\u6216\u624B\u52A8\u7FFB\u5361\u3002")}}if(i.hidden=!$,$){i.parentElement.classList.add("cc-mobile"),i.addEventListener("click",Q),b&&(N(),r()||Q()),o.addEventListener("visibilitychange",D);for(let I of["pagehide","beforeprint","pageshow","afterprint"])a.addEventListener(I,()=>{L=I==="pagehide"||I==="beforeprint",D()})}return{sync:D,stop:Y,center:J,sample:P,get active(){return _},detail(I){i.hidden=I||!$,e.hidden=I||!e.textContent,D()}}}var _i=.74,Cn=400,gi=580,oc=6.5,qn=.225,ac=_i-qn,cc=ac*2+Math.PI*qn;function lc(i,t){let e=Math.sin(i),n=Math.cos(i),s=Math.sin(t),r=Math.cos(t),a=1;for(let o of[-Cn/2,Cn/2])for(let c of[-gi/2,gi/2])for(let h of[-_i,_i]){let f=-o*e+h*n,l=$e/($e-f*r+c*s);a=Math.max(a,Math.abs(o*n+h*e)*l/(Cn*.519),Math.abs(c*r+f*s)*l/(gi*.512))}return 1/a}function Wg(){let i=[],t=[],e=[],n=[],s=[];for(let f=0;f<4;f++){let l=(f===0||f===3?1:-1)*(Cn/2-oc),m=(f<2?1:-1)*(gi/2-oc);for(let p=0;p<=16;p++){let g=(f+p/16)*Math.PI/2;s.push([l,m,Math.cos(g),Math.sin(g)])}}let r=s.length;function a(f,l,m){let p=Math.cos(f),g=Math.sin(f),_=oc-qn+qn*p,d=i.length/3;for(let[u,y,x,v]of s)i.push(u+_*x,y+_*v,l+qn*g),t.push(p*x,p*v,g),e.push(x,v,m/cc);if(d>0)for(let u=0;u<r;u++){let y=d+u,x=d+(u+1)%r;n.push(y-r,x-r,y,x-r,x,y)}}let o=12;for(let f=0;f<=o;f++){let l=(f/o-1)*Math.PI/2;a(l,-ac,(l+Math.PI/2)*qn)}for(let f=0;f<=o;f++){let l=f/o*Math.PI/2;a(l,ac,cc-qn*(Math.PI/2-l))}let c=i.length/3-r;for(let f of[-1,1]){let l=i.length/3;i.push(0,0,f*_i),t.push(0,0,f),e.push(0,0,f>0?1:0);for(let m=0;m<r;m++){let p=(m+1)%r;f>0?n.push(l,c+m,c+p):n.push(l,p,m)}}let h=new Be;for(let[f,l]of[["position",i],["normal",t],["trim",e]])h.setAttribute(f,new ge(l,3));return h.setIndex(n),h.computeBoundingSphere(),h}var Xg=`
attribute vec3 trim;
varying vec3 base, localN, edge;
varying vec3 vNormal, vToEye;
void main(){
  base=position;localN=normal;edge=trim;
  vec4 eye=modelViewMatrix*vec4(position,1.);
  vToEye=-eye.xyz;
  vNormal=normalMatrix*normal;
  gl_Position=projectionMatrix*eye;
}`,qg=`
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
const float foldLength=${cc.toFixed(6)};
float light(float v){return exp(-v*v);}
float noise21(vec2 p){
 vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);
}
vec3 over(vec3 dst,vec4 src){return mix(dst,src.rgb,src.a);}
vec3 screen(vec3 dst,vec4 src){return dst+src.rgb*src.a*(1.-dst);}
// Continue the last fraction of a print unit through the rounded cut.
vec2 paper(vec2 xy,float margin){
 vec2 at=smoothstep(size*.5-vec2(7.),size*.5-vec2(${qn.toFixed(4)}),abs(xy));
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
}`;async function Yg(i,t){let e=i.cloneNode(!0),n=Math.round(t*gi/Cn);e.setAttribute("width",t),e.setAttribute("height",n);let s=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(e)],{type:"image/svg+xml;charset=utf-8"}));try{let r=new Image;r.src=s,await r.decode();let a=document.createElement("canvas");return a.width=t,a.height=n,a.getContext("2d").drawImage(r,0,0,t,n),a}finally{URL.revokeObjectURL(s)}}function ws(i,t=!1){let e=new Sr(i);return e.generateMipmaps=!t,e.magFilter=He,e.minFilter=t?He:Ll,e.anisotropy=t?1:4,e}async function ch(i,t,e){let n=i.querySelector(".volume"),s,r=matchMedia("(pointer:coarse)").matches,a=i.querySelector("#cc-front"),o=i.querySelector("#cc-back"),c=i.querySelector("#portrait"),[h,f,l]=await Promise.all([a.querySelector("svg"),o.querySelector("svg"),i.querySelector(".setting")].map(J=>Yg(J,r?1e3:1320))),m=c.hidden?i.querySelector("#archival"):c;if(!m)return null;m.tagName==="IMG"&&await m.decode();let p=i.foilSheets.map(J=>ws(J,!0)),g=!1,_=()=>{g=!0,i.classList.remove("bound","macro"),e();let J=document.getElementById("inspect-edge");J&&(J.hidden=!0)};if(n.addEventListener("webglcontextlost",_),s=i.engine,!s)return null;s.debug&&(s.debug.onShaderError=(J,G,st,H)=>{console.error("Card edge",J.getShaderInfoLog(st),J.getShaderInfoLog(H),J.getProgramInfoLog(G)),_()}),s.setClearColor(0,0);let d=new Zi,u=new be(32,1,1,2600),y=J=>({value:J}),x={plush:y(null),moving:y(0),sweep:y(new Ht),recto:y(ws(h)),verso:y(ws(f)),inlay:y(ws(l)),figure:y(null),highlights:y(p[0]),parallax:y(new Ht),turn:y(0)},v=new Se({uniforms:x,vertexShader:Xg,fragmentShader:qg}),A=new Me(Wg(),v);d.add(A),u.position.z=$e;let T=new Map,C=!0,L=!0;function S(){let J=c.hidden?i.querySelector("#archival"):c;if(!J||!J.width||!J.height)return;let G=J===c?J.width+"x"+J.height:"archive",st=T.get(G);st?(C||st!==x.figure.value)&&(st.needsUpdate=!0):(st=ws(J,J.width<=500),T.set(G,st)),x.figure.value=st,C=!1}function b(J,G,st,H=!1,P=0,B=!1,D=null){if(g||!i.plush||document.body.classList.contains("solo"))return;let Y=i.cachedW||i.clientWidth;if(!Y&&!D)return;let Q=i.cachedH||i.clientHeight,I=Math.cos(J)<0,O=Math.min(r?1.7:1.85,Math.max(1.55,devicePixelRatio||1)),et=H?400:496,ct=H?580:754,pt=D?D[0]:Math.round(Y*O*et/Cn),xt=D?D[1]:Math.round(Q*O*ct/gi);(n.width!==pt||n.height!==xt)&&s.setSize(pt,xt,!1);let Mt=p[I?1:0];Mt.userData.revision!==Mt.image.revision&&(Mt.needsUpdate=!0,Mt.userData.revision=Mt.image.revision),x.highlights.value=Mt,x.plush.value=i.plush,x.moving.value=i.illumination||0,x.sweep.value.set((I?-1:1)*Math.sin(J),Math.sin(G)),S(),x.turn.value=J,x.parallax.value.set(-Math.sin(J)*1.8/400,-Math.sin(G)*1.4/580),A.rotation.set(-G,J,0,"XYZ"),u.rotation.z=H?-.12:0,u.updateMatrixWorld(),A.updateMatrixWorld();let Rt=0,Et=0,Nt=H?3:lc(J,G);if(H){let ft=new W(Math.sin(J)>0?-Cn/2:Cn/2,P,0).applyMatrix4(A.matrixWorld).applyMatrix4(u.matrixWorldInverse),lt=-$e/ft.z;Rt=ft.x*lt,Et=ft.y*lt}let U=u.near/$e,ut=et/(2*Nt),gt=ct/(2*Nt);if(u.projectionMatrix.makePerspective((Rt-ut)*U,(Rt+ut)*U,(Et+gt)*U,(Et-gt)*U,u.near,u.far),u.projectionMatrixInverse.copy(u.projectionMatrix).invert(),s.render(d,u),L&&!g){L=!1,i.classList.add("bound");let ft=document.getElementById("inspect-edge");ft&&(ft.hidden=!1)}}let R=new Rr,$=new le,N=new W;function Z(J,G){let st=n.getBoundingClientRect();if(!st.width||!st.height)return null;R.setFromCamera({x:2*(J-st.left)/st.width-1,y:1-2*(G-st.top)/st.height},u);let H=R.ray.applyMatrix4($.copy(A.matrixWorld).invert());return H.direction.z>=-1e-5?null:(H.at((_i-H.origin.z)/H.direction.z,N),[Cn/2+N.x,gi/2-N.y])}return{draw:b,paperPoint:Z,refresh(){C=!0,t()},flag(){C=!0}}}function lh(i,t,e,n){let s=t?24:455,r=t?124:102,a=document.createElement("canvas");a.width=Math.round(400*n),a.height=Math.round(r*n);let o=a.getContext("2d");o.setTransform(a.width/400,0,0,a.height/r,0,-s*a.height/r),o.fillStyle=o.strokeStyle="white",o.lineJoin="round";let c=t?e?["name","anni"]:["maison","salon"]:e?["title","number"]:["kanji","zh","line","edition"];for(let h of i.querySelectorAll("g[data-foil]")){let f=h.dataset.foil;if(!c.includes(f)||h.getAttribute("fill")==="white")continue;let l={maison:.79,salon:.75,kanji:.63,edition:.5,zh:.49,line:.415,name:.98,anni:.95,title:.67,number:.76}[f];for(let m of h.querySelectorAll("path")){let p=new Path2D(m.getAttribute("d"));o.save();for(let g of[h,m]){let _=g.transform.baseVal;for(let d=0;d<_.numberOfItems;d++){let{a:u,b:y,c:x,d:v,e:A,f:T}=_.getItem(d).matrix;o.transform(u,y,x,v,A,T)}}o.globalAlpha=l,o.fill(p),e&&t?(o.globalAlpha=.31,o.lineWidth=f==="name"?2.4:3.5,o.stroke(p)):(o.globalAlpha=.32*l,o.lineWidth=1,o.stroke(p)),o.restore()}}if(e&&!t){o.globalAlpha=.87,o.lineWidth=1.03,o.setLineDash([4,5]),o.lineCap="round",o.stroke(new Path2D("M29 521H371")),o.setLineDash([]);let h=i.querySelector('[id$="-paper-tag"]>g:last-of-type path');h&&!h.closest("[data-foil]")&&o.fill(new Path2D(h.getAttribute("d")))}return{mask:a,y0:s,h:r}}var Zg=["M25.8 19.8C24 12.2 12 15 5.4 23.5C-1.1 32 2.3 38.7 9 36.9C14 35.5 18.2 30.9 20.7 27.6C17 36.5 21.4 39.5 29 35.1C32.7 32.9 35.8 29.9 38.5 26.4L37.3 25.6C33.4 30.1 27.8 34.7 25.9 33.9C23.4 32.7 29.2 22.7 32.7 16.8L43.2 0.6L36.1 2.1ZM24.3 20.3C23.2 16 17.2 17.2 11.4 25.3C5 34.3 8.4 38 16.8 29.9C20.4 26.6 22.6 23.3 24.3 20.3Z","M33.1 30.5C37.9 24.6 41.5 16.5 46.8 15.6C50.8 14.9 52.4 17.6 50 21.6C47 27 41.6 34 44.7 34.3C48.9 34.6 56.7 25.6 62.8 16.4L69.3 15.7L58.3 33.6C62.8 32.3 68.7 28.6 73.1 24.7L74.1 25.9C69.1 30.6 62.8 34.1 56.9 36.2C48.9 48.7 41.2 53.8 33.8 52.2C26.4 50.6 30.4 40.7 50.7 35.7L55.2 28.8C50.4 34.2 46.6 36.8 42.6 36.7C36.8 36.6 36.3 32.8 41.4 25.3C46.7 17.6 45.7 16.3 41.6 21C39.3 23.6 36.4 28.8 34.2 31.6ZM49.1 38.1C36.3 41.8 28.7 50.4 35.2 50.7C39.8 50.9 44.4 45.6 49.1 38.1Z","M68.1 30.8L67 29.8C72.2 24.5 74.9 20.7 77.4 16.5L84.2 15.8C80.5 21.1 72.2 33.5 76.2 34.1C80.1 34.7 86.7 29.4 91.1 24.3L92.3 25.3C87.1 31.4 79.8 37.1 73.7 36.8C68 36.4 68.2 32.5 71.9 26.6Z","M86.8 4.4Q86.6 8.2 90.4 9.2Q86.1 10.2 83.3 14Q83.2 10.7 79.7 9.2Q83.1 8.5 86.8 4.4Z","M96.3 14.1L96 12.6C103.1 10.4 108.5 7.6 113.9 4.5L116.5 4.5L101.1 32.3Q100 34.4 108.8 34.6L108.1 36L84.1 36L85 34.5Q92.7 34 94.5 31.1L106.8 10.1Z","M50 46Q79 35 111.2 42C119.6 43.8 124.9 43 130.2 40.2C124.8 45.9 117.6 46.1 109.2 44.8C90.4 41.4 72.1 40.1 50 46Z","M130 23.9Q130.8 32.4 138.3 33Q131.2 34 129.6 41Q128.9 34 122 33Q128.9 32.5 130 23.9Z","M138.4 20.4L139.6 23L142.1 24.1L139.5 25L138.5 27.6L137.5 25L134.9 24.1L137.5 23Z"],$g=i=>i?[300,531.5,.447]:[179.3,553.65,.37];function hh(){let i=Zg.map(t=>new Path2D(t));return(t,e,n,s,r)=>{let[a,o,c]=$g(e),h=1.03*n+(e?.89:0)+(e?-1:1)*s*9+r*4,f=70+103*Math.sin(h);if(f<-28||f>169)return;t.save(),t.translate(a,o),t.scale(c,c);let l=16+s*18,m=t.createLinearGradient(f-39,25-l,f+39,25+l);for(let[p,g]of[[0,0],[.2,.065],[.4,.43],[.5,.94],[.6,.43],[.8,.065],[1,0]])m.addColorStop(p,"rgba(255,255,255,"+g+")");t.globalAlpha=.92,t.fillStyle=t.strokeStyle=m,t.lineWidth=.52,t.lineJoin="round";for(let p of i)t.fill(p,"evenodd"),t.stroke(p);t.restore()}}var{sin:A0,cos:C0,abs:R0,PI:Jg,exp:P0}=Math,uh=i=>Math.min(1,Math.max(0,i));var fh=[[19,19,.55],[381,19,.55],[381,561,.55],[19,561,.55]];function Kg(i,t,e,n,s,r=!1,a=0){if(s<.044)return;i.save(),i.translate(t,e),i.rotate(a),i.scale(n,n);let o=i.createRadialGradient(0,0,.1,0,0,21);o.addColorStop(0,"#fff"),o.addColorStop(.09,r?"#e4f4ffea":"#fff7cee3"),o.addColorStop(.29,r?"#b1dcff6e":"#ffca7d69"),o.addColorStop(1,r?"#a4d4ff00":"#ffbf7b00"),i.globalAlpha=uh(s),i.fillStyle=o,i.fillRect(-22,-22,44,44),i.globalAlpha=uh(s*1.53),i.fillStyle="#fffef4";for(let c=0;c<8;c++){i.rotate(Jg/4);let h=c%2?1.18:.56,f=(c%2?c%4===3?10:14:5.7)*(.48+s*.74);i.beginPath(),i.moveTo(-h,0),i.quadraticCurveTo(-.39,-1.5,0,-f),i.quadraticCurveTo(.39,-1.5,h,0),i.fill()}i.restore()}function hc(i){let t=hh(),[e,n]=Array.from(i.querySelectorAll(".spark")).map(l=>{let m=Math.min(devicePixelRatio||1,1.3);l.width=Math.round(400*m),l.height=Math.round(580*m);let p=l.getContext("2d");return p.setTransform(l.width/400,0,0,l.height/580,0,0),p}),s=i.querySelector("#broche-cloud"),r=new Path2D(s.getAttribute("d")),a=new Path2D;a.rect(0,0,400,580),a.addPath(r);let o=Array.from({length:123},(l,m)=>s.getPointAtLength(s.getTotalLength()*m/123)),h=[...[...i.querySelectorAll(".setting [data-glint]")].map(l=>l.dataset.glint.split(",").map(Number)),...fh],f=Array.from(i.querySelectorAll("#cc-back [data-twinkle]"),l=>l.getAttribute("data-twinkle").split(",").map(Number));return i.foilSheets=[e,n].map((l,m)=>{let p=document.createElement("canvas");p.width=l.canvas.width,p.height=l.canvas.height;let g=p.getContext("2d");g.setTransform(p.width/400,0,0,p.height/580,0,0),g.strokeStyle="#fff3cc",g.fillStyle="#fff",g.lineWidth=1.2;let _=i.querySelector(m?"#cc-back>svg":"#cc-front>svg");for(let u of[!0,!1]){let{mask:y,y0:x,h:v}=lh(_,u,m,p.width/400);g.drawImage(y,0,x,400,v)}let d=_.querySelector("[data-watermark]");if(d){g.save();for(let u of Array.from(d.transform.baseVal)){let y=u.matrix;g.transform(y.a,y.b,y.c,y.d,y.e,y.f)}for(let u of d.querySelectorAll("path"))g.fill(new Path2D(u.getAttribute("d")),"evenodd");g.restore()}g.beginPath(),g.roundRect(13,13,374,554,20),g.stroke(),m||(g.lineWidth=2,g.stroke(r));for(let[u,y,x]of m?f.concat(fh):h)Kg(g,u,y,x,1,!1,.1);return p}),(l,m,p,g,_)=>{i.illumination=_<0?0:1}}var{min:Ur,max:Nr,abs:we,sin:uc,cos:Dr,PI:Fr}=Math,Je=Fr/180,Yn=(i,t=-1,e=1)=>Ur(e,Nr(t,i));function dh({card:i,dlg:t,show:e,project:n,reset:s,restore:r,rotate:a,ready:o}){let c=i.querySelector(".sheet"),h=i.querySelector(".shade"),f=i.querySelector("#cc-front"),l=i.querySelector("#cc-back"),m=i.querySelector(".setting"),p=matchMedia("(prefers-reduced-motion: reduce)"),g=0,_=0,d=0,u=0,y=0,x=null,v=null,A=!1,T=0,C=0,L,S=-200,b=-200,R=!0,$=!1,N=()=>{!T&&!document.hidden&&$&&(!t||t.open)&&(T=requestAnimationFrame(j))},Z=null,J=!1,G=!1,st=104,H=0,P=!1,B,D=V=>document.getElementById(V),Y=D("inspect-edge"),Q=D("edge-angle"),I=ah({button:D("cc-motion"),label:D("cc-motion").querySelector("span"),status:D("cc-motion-status"),available:()=>$&&!G&&(!t||t.open),wake:N,reduced:()=>p.matches}),O=()=>D("cc-hint"),et=i.getAttribute("aria-label"),ct=i.querySelector("#broche-cloud"),pt=new Path2D(ct.getAttribute("d")),xt=document.createElement("canvas").getContext("2d"),Mt=null;function Rt(V){if(!o()||A||G||v)return!1;let z;if(Z&&i.classList.contains("bound"))z=Z.paperPoint(V.clientX,V.clientY);else{let ot=ct.getScreenCTM();if(ot){let yt=new DOMPoint(V.clientX,V.clientY).matrixTransform(ot.inverse());z=[yt.x,yt.y]}else{let yt=i.getBoundingClientRect();z=[400*(V.clientX-yt.left)/yt.width,580*(V.clientY-yt.top)/yt.height]}}return!!z&&xt.isPointInPath(pt,...z)}function Et(){I.center(),Mt=v=x=null,_=g=d=u=y=0,lt(!1,!0),o()&&r(),!t&&location.hash==="#illustration"&&history.replaceState(history.state,"",location.pathname+location.search),U()}function Nt(V,z){let ot=Mt,yt=V.timeStamp;if(yt-z.down>400)return Mt=null,!1;let wt=V.pointerType==="touch"?26:11;return ot&&ot.kind===V.pointerType&&yt-ot.t<360&&Math.hypot(V.clientX-ot.x,V.clientY-ot.y)<=wt?(Et(),!0):(Mt={t:yt,x:V.clientX,y:V.clientY,kind:V.pointerType},!1)}function U(){R=!0,N()}function ut(){J||(J=!0,ch(i,U,()=>{Z=null,ft(!1)}).then(V=>{Z=V,Z&&(i.boundScene=!0,s()),Z&&(location.hash==="#edge"&&!t?ft(!0):U())}).catch(V=>console.warn("\u5361\u8FB9\u6682\u7528\u7EB8\u5F20\u9884\u89C8",V.message)))}function gt(V){st=Yn(Math.round(V*2)/2,39,141),Q.value=String(st),Q.setAttribute("aria-valuetext",st+" \u5EA6"),U()}function ft(V){V&&!Z||V===G||(V&&(P=A),G=V,I.detail(G),B=x=v=Mt=null,d=u=y=0,H=0,i.classList.remove("toy-hit"),i.classList.toggle("macro",G),D("cc-switch").hidden=G,D("edge-ui").hidden=!G,Y.setAttribute("aria-pressed",String(G)),i.setAttribute("aria-label",G?"\u5361\u8FB9\u7279\u5199\u3002\u5DE6\u53F3\u952E\u6539\u53D8\u89D2\u5EA6\uFF0C\u4E0A\u4E0B\u952E\u67E5\u770B\u5706\u89D2\uFF0C\u6309 Esc \u8FD4\u56DE\u6574\u5361\u3002":et),!t&&!G&&location.hash==="#edge"&&history.replaceState(history.state,"",location.pathname+location.search+(P?"#illustration":"")),G?(gt(P?129:121),O()&&(O().textContent="3\xD7\u3000\xB7\u3000\u5DE6\u53F3\u8F6C\u52A8\u3000\xB7\u3000\u4E0A\u4E0B\u770B\u5706\u89D2")):(_=g=P?180:0,lt(P,!0),o()&&s()),U())}Y.onclick=()=>ft(!G),D("edge-exit").onclick=()=>ft(!1),D("edge-mid").onclick=()=>{H=0,gt(90)},Q.oninput=()=>gt(Number(Q.value));let lt=(V,z=!1)=>{(A!==V||z)&&(A=V,f.setAttribute("aria-hidden",String(A)),l.setAttribute("aria-hidden",String(!A)),e(A))},Ct=0,mt=0,w=!1,M=0;function k(V,z=!1){let ot=G?st:_,yt=Math.abs(ot-Ct)+Math.abs(d-mt),wt=!p.matches&&!z&&yt>(I.active&&!x&&!v?.07:.018);Ct=ot,mt=d;function bt(dt,It,Lt){!wt&&!w&&S>=0||(w=wt,L(dt,1.5+It*2.7+Lt*.7,It,Lt,wt?Ur(1,we(It)*4+we(Lt)*6):-1),S=V)}if(ut(),G){let dt=st*Je;st<90&&n(dt,0,!0),L||(L=hc(i)),bt(st>90,Math.sin(dt),0),Z.draw(dt,0,V,!0,H,p.matches);return}let Vt=Dr(_*Je),Ft=uc(_*Je),Jt=uc(d*Je),F=A?-Ft:Ft,At=lc(_*Je,d*Je);Z||(c.style.transform=`scale(${At}) rotateX(${d}deg) rotateY(${_}deg)`);let at=(i.cachedW||i.clientWidth)/400;Z||i.style.setProperty("--distance",at*$e+"px"),Z||i.style.setProperty("--leaf-half",at*_i+"px"),h.style.transform=`translate(${at*(3+5*F)}px,${at*(9+5*we(Ft))}px) scale(${Nr(.004,we(Vt)**.92)*At},${At})`,h.style.opacity=1-.88*we(Ft),A||(Z||(m.style.transform=`translate(${at*1.8*F}px,${-at*1.4*Jt}px)`),!x?.model&&(z||!v?.click&&we(Ft)<.53&&V-b>22)&&(n(Math.atan2(Ft,Vt),d*Je,z),b=V)),L||(L=hc(i)),bt(A,F,Jt),Z?.draw(_*Je,d*Je,V,!1,0,p.matches)}function j(V){if(T=0,!$||document.hidden||t&&!t.open)return;if(V+.35<M){N();return}M=Math.max(M,V-10.4)+1e3/90;let z=R,ot=!1;if(R=!1,G){(z||w)&&k(V),(w||R)&&N();return}let yt=Ur(64,Nr(1,V-C));if(C=V,v){let wt=Yn((V-v.at)/v.ms,0,1),bt=v.click?wt*wt*(3-2*wt):1-(1-wt)**3;_=v.from+(g-v.from)*bt,d=v.pitch*(1-bt)+uc(Fr*wt)*(v.click?3:1.2),wt===1&&(v=null,_=g=g%360,d=0,ot=!0),z=!0}else if(x)z&&(_=x.angle,d=x.pitch,x.model&&x.moved&&x.to!==x.px&&(a((x.to-x.px)*Fr*1.68/x.w,!1),x.px=x.to));else{let wt=p.matches?1:1-Math.exp(-yt*(I.active?.021:.015)),[bt,Vt]=I.sample(),Ft=g+(I.active?bt:u),Jt=I.active?Vt:y,F=Ft-_,At=Jt-d;we(F)+we(At)>.027?(_+=F*wt,d+=At*wt,z=!0):(_!==Ft||d!==Jt)&&(_=Ft,d=Jt,z=ot=!0)}z?(lt(Dr(_*Je)<0),k(V,ot)):w&&k(V),(v||R||w||z&&!x&&!ot)&&N()}function tt(V,z){let ot=we(V-_);u=y=0,x=null,g=V,p.matches||ot<.28?(v=null,_=g,d=0,lt(Dr(_*Je)<0),R=!0,o()&&s()):v={from:_,at:performance.now(),pitch:d,click:z,ms:z?685:Ur(486,204+ot*1.89)},N()}function K(V,z=!0,ot=-1){Mt=null,i.classList.remove("toy-hit"),G&&ft(!1);let yt=V?180:0;if(!z){_=g=yt,d=u=y=0,v=x=null,lt(V,!0),R=!0,N();return}let wt=yt+Math.round((_-yt)/360)*360;we(wt-_)>159&&Math.sign(wt-_)!==ot&&(wt+=ot*360),tt(wt,!0)}function St(V,z=!1){if(G){B=null;return}if(!x||x.id!==V.pointerId)return;let ot=x;if(x=null,z||_t(V,ot),z||ot.moved)Mt=null;else if(Nt(V,ot))return;if(ot.model){ot.moved&&a(z?0:(ot.to-ot.px)*Fr*1.68/ot.w,!0),(V.pointerType!=="mouse"||z||!Rt(V))&&i.classList.remove("toy-hit"),U();return}if(!ot.moved&&!ot.interrupted){N();return}_=ot.angle,d=ot.pitch;let yt=_-ot.anchor,wt=performance.now()-ot.last<130&&we(ot.speed)>.54&&we(yt)>25&&ot.speed*yt>0,bt=!z&&(wt||we(yt)>=89.98);tt(ot.anchor+(bt?Math.sign(yt)*180:0),!1)}function _t(V,z){let ot=V.clientX-z.x,yt=V.clientY-z.y,wt=performance.now(),bt=V.clientX-z.px;if((we(ot)>z.slop||we(yt)>z.slop)&&(z.moved=!0),!!z.moved){if(z.model){z.to=V.clientX;return}we(bt)>.5&&(z.speed=bt/Nr(wt-z.last,10),z.last=wt,z.px=V.clientX),z.angle=z.anchor+Yn(z.orig-z.anchor+ot/z.w*198,-180,180),z.pitch=p.matches?0:Yn(z.origTip-yt/z.w*35,-14,14)}}i.addEventListener("pointerdown",V=>{if(!V.isPrimary||V.button!==0)return;if(G){B={x:V.clientX,y:V.clientY,a:st,h:H,id:V.pointerId},i.setPointerCapture(V.pointerId);return}let z=Rt(V),ot=!!v;i.classList.toggle("toy-hit",z),z||(u=y=0),v=null,x={id:V.pointerId,model:z,interrupted:ot,down:V.timeStamp,slop:V.pointerType==="touch"?6:3,x:V.clientX,y:V.clientY,px:V.clientX,to:V.clientX,w:i.clientWidth,last:performance.now(),speed:0,anchor:Math.round(_/180)*180,orig:_,origTip:d,angle:_,pitch:d,moved:!1},i.setPointerCapture(V.pointerId),N()}),i.addEventListener("pointermove",V=>{if(G){B?.id===V.pointerId&&(H=Yn(B.h+(V.clientY-B.y)*690/i.clientHeight,-278,278),gt(B.a+(V.clientX-B.x)*131/i.clientWidth));return}if(x&&x.id===V.pointerId){_t(V,x),R=!0,N();return}if(!x&&!v&&V.pointerType==="mouse"){if(i.classList.toggle("toy-hit",Rt(V)),p.matches)return;let z=i.getBoundingClientRect();u=Yn((V.clientX-z.left)/z.width-.5,-.5,.5)*37,y=Yn(.5-(V.clientY-z.top)/z.height,-.5,.5)*18.8,N()}}),i.addEventListener("pointerleave",()=>{i.classList.remove("toy-hit"),u=y=0,N()}),i.addEventListener("pointerup",V=>St(V));for(let V of["pointercancel","lostpointercapture"])i.addEventListener(V,z=>St(z,!0));i.addEventListener("dragstart",V=>V.preventDefault()),i.addEventListener("keydown",V=>{if(!(V.metaKey||V.ctrlKey||V.altKey)){if(G){let z={ArrowLeft:-2,ArrowRight:2,ArrowUp:1,ArrowDown:-1}[V.key];V.key==="Escape"&&(V.preventDefault(),ft(!1)),z&&(V.preventDefault(),we(z)===1?(H=Yn(H+z*23,-278,278),U()):gt(st+z));return}if(V.key==="ArrowLeft"||V.key==="ArrowRight"){V.preventDefault();let z=V.key==="ArrowLeft"?-1:1;V.shiftKey&&!A?a(z*.18):v||K(!A,!0,z)}else V.key===" "||V.key==="Enter"?(V.preventDefault(),v||K(!A)):(V.key==="Home"||V.key==="End")&&(V.preventDefault(),V.key==="Home"?Et():K(!0))}});function vt(){G&&ft(!1),v=x=Mt=null,u=y=d=0,_=g=Math.round(_/180)*180%360,lt(Dr(_*Je)<0,!0),R=!0,o()&&s(),N()}return new IntersectionObserver(([V])=>{$=V.isIntersecting,I.sync(),R=!0,$?N():(cancelAnimationFrame(T),T=0)}).observe(i),new ResizeObserver(()=>{i.cachedW=i.clientWidth,i.cachedH=i.clientHeight,R=!0,N()}).observe(i),document.addEventListener("visibilitychange",N),window.addEventListener("beforeprint",vt),p.addEventListener("change",vt),t&&t.addEventListener("close",()=>{I.stop(),vt()}),lt(!1,!0),N(),{go:K,settle:vt,detail:ft,repaint(V){V?Z?.flag():Z?.refresh()}}}function ph(i){let t=ut=>document.getElementById(ut),e=t("collector"),n=t("artwork"),s=n.dataset.no,r=s==="01",a=s==="03",o=t("portrait"),c=o.getContext("2d"),h=t("archival"),f=t("save-status"),l,m,p,g,_,d,u,y=0,x=!1,v=0,A=0,{PI:T,cos:C,sin:L,abs:S}=Math,b=matchMedia("(pointer:coarse)").matches?384:500,R=s==="05"?0:s==="04"?.025:a?.083:r?-.084:-.135,$=Math.min(1120,Math.max(760,Math.round(innerHeight*1.05))),N=ut=>{f.textContent=ut,f.hidden=!ut},Z=sh(n,()=>{x&&p&&O(y)}),J=new Map,G,st=[],H=[],P=[];function B(ut){ut.traverse(gt=>{let ft=gt.geometry;if(!ft?.index)return;let lt=ft.userData.weave;if(lt&&ft.index.count>3600){let{n:Ct,m:mt,columns:w,flip:M}=lt;if(ft.attributes.position.count!==w*(mt+1)||ft.index.count!==6*mt*Ct)return;let k=Ct>=120?3:Ct>=46?2:1,j=mt>=105?3:mt>=32?2:1;if(k*j===1)return;let tt=[];for(let _t=0;_t<mt;_t+=j){let vt=_t*w,V=Math.min(_t+j,mt)*w;for(let z=0;z<Ct;z+=k){let ot=Math.min(z+k,Ct)%w,yt=vt+z,wt=vt+ot,bt=V+z,Vt=V+ot;M?tt.push(yt,bt,wt,wt,bt,Vt):tt.push(yt,wt,bt,wt,Vt,bt)}}let K=ft.index,St=new Le(new K.array.constructor(tt),1);P.push(_t=>{ft.setIndex(_t?St:K)})}else if(ft.isInstancedBufferGeometry&&ft.attributes.rootWidth){let Ct=new Ji,mt=matchMedia("(pointer:coarse)").matches?3:4,w=Math.floor(ft.instanceCount/mt);Ct.instanceCount=w;for(let[j,tt]of Object.entries(ft.attributes)){if(!tt.isInstancedBufferAttribute){Ct.setAttribute(j,tt);continue}let K=tt.itemSize,St=new tt.array.constructor(K*w);for(let _t=0,vt=0;_t<w;_t++,vt+=mt*K){for(let V=0;V<K;V++)St[_t*K+V]=tt.array[vt+V];j==="rootWidth"&&(St[_t*K+3]*=mt===3?1.42:1.55)}Ct.setAttribute(j,new An(St,K,tt.normalized))}let M=ft.attributes.position.count-2,k=2*Math.round(M/4);Ct.setIndex([0,1,k,k,1,k+1,k,k+1,M,M,k+1,M+1]),Ct.boundingSphere=ft.boundingSphere,P.push(j=>{gt.geometry=j?Ct:ft})}})}let D=!1;function Y(ut){if(ut!==D){D=ut;for(let gt of P)gt(ut)}}function Q(){if(!p){let Ct=function(mt,w,M,k,j){st.push(new W(mt,.06,w)),H.push(new W);let tt=new Se({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){vec2 q=2.*v-1.;gl_FragColor=vec4(.29,.105,.16,"+j+"*exp(-4.*dot(q,q))*(1.-smoothstep(.6,1.,length(q))));}"}),K=new Me(new Yi(M*2,k*2),tt);K.rotation.x=-T/2,K.position.set(mt,.06,w),K.renderOrder=-3,lt.add(K)};if(p=i(),n.engine=p.renderer,!p?.renderer||!p?.model)throw Error("WebGL 2 unavailable");_=new Zi,g=new sn,_.add(g);let gt=p.model.clone(),ft=new Map;gt.traverse(mt=>{mt.visible=!0;let w=mt.material;if(s==="05"&&/^(内层|外层)/.test(mt.name)){let M=p.model.getObjectByName(mt.name)?.drape;M&&(mt.geometry=M.rest)}if(w?.isShaderMaterial){if(!ft.has(w)){let M=w.clone();M.vertexShader.includes("attribute vec3 pileN;")&&(M.vertexShader=M.vertexShader.replace("if(tip.w>1.){",`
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
            if(tip.w>1.){`)),M.uniforms.silkEye?.value&&+s<=3?M.fragmentShader=M.fragmentShader.replace("rgb=mix(rgb,vec3(.367,.324,.354)",`
              vec2 glintAt=vec2(u+.284-.136*r.x,f-.345-.088*r.y);
              float gloss=exp(-dot(glintAt,glintAt*vec2(36.,67.)));
              rgb*=vec3(.855,.824,.893);
              rgb+=vec3(.611,.554,.482)*gloss+vec3(.058,.038,.074)*exp(-27.*pow(abs(f+.47-.151*u*u),2.));
              rgb=mix(rgb,vec3(.367,.324,.354)`):M.uniforms.silkEye?.value&&(M.fragmentShader=M.fragmentShader.replace("float windowLine=f+",`
              vec2 lens=vec2(u,f);
              vec2 pin=lens-vec2(-.308+.145*r.x,.395+.086*r.y);
              vec2 bloom=pin*vec2(.91,1.29);
              float glint=exp(-43.*dot(bloom,bloom));
              float soft=exp(-7.*dot(bloom,bloom));
              rgb*=vec3(.844,.80,.874);
              rgb+=vec3(.75,.69,.61)*glint+vec3(.115,.096,.076)*soft;
              rgb+=vec3(.089,.066,.113)*exp(-24.*pow(abs(f+.53-.16*u*u),2.)-2.9*u*u);
              float windowLine=f+`)),M.uniforms.viewGroup&&(M.uniforms.viewGroup.value=0),M.fragmentShader=M.fragmentShader.replace(/}\s*$/,`
           vec3 baseInk = clamp(gl_FragColor.rgb, 0.0, 1.0);
           vec3 levels = baseInk * (1.0 - .63 * (1.0-baseInk) * (1.0-baseInk));
           gl_FragColor.rgb = clamp(mix(vec3(dot(levels,vec3(.299,.587,.114))),levels,1.105),0.,1.);
         }`),ft.set(w,M)}mt.material=ft.get(w)}}),B(gt),g.add(gt),d=new be(28,1,1,4e3),g.scale.setScalar([0,.987,.953,.943,.952,.888][+s]);let lt=new sn;Ct(0,-8,95,80,.25),Ct(-25,46,32,26,.39),Ct(27,46,32,26,.39),g.add(lt)}let ut=p.renderer;u={ratio:ut.getPixelRatio(),size:ut.getSize(new Ht)},ut.setPixelRatio(1),m=0}function I(ut,gt,ft=0,lt=!1,Ct=0){if(v=Ct,A=ft,!p||!x)return;let mt=p.renderer,w=nh(.216*Math.tanh(Ct/.227),.122*Math.tanh(ft/.125));if(g.rotation.set(s==="05"?.115:r?.13:.14,gt,0,"XYZ"),g.position.set(g.scale.x*([0,0,4,7,4,5][+s]*C(gt)-6*L(gt)),[0,-130,-136,-127,-121,-135][+s],-131),ih(d,w),Y(ut<=500),n.boundScene&&!document.body.classList.contains("solo")&&ut!==1520){let j=J.get(ut);j||(j=new on(ut,ut,{samples:2,generateMipmaps:!1}),J.set(ut,j)),mt.setRenderTarget(j),mt.render(_,d),mt.setRenderTarget(null),n.plush=j.texture;let tt=!G||!lt||ut!==m||Math.abs(Ct-G.a)+Math.abs(ft-G.p)>.045;if(m=ut,tt){let K=ut<=500?408:Math.min(ut,860);o.width!==K&&(o.width=o.height=K);for(let St=0;St<H.length;St++)H[St].copy(st[St]).applyMatrix4(g.matrixWorld);Z.compose(c,null,w,K,H),G={a:Ct,p:ft},l?.repaint(lt)}if(o.hidden=!1,h&&(h.hidden=!0),lt)return}else{if(G=null,m=0,(mt.domElement.width!==ut||mt.domElement.height!==ut)&&mt.setSize(ut,ut,!1),mt.render(_,d),window.collectRaw?.(mt.domElement))return;o.width!==ut&&(o.width=o.height=ut);for(let j=0;j<H.length;j++)H[j].copy(st[j]).applyMatrix4(g.matrixWorld);if(Z.compose(c,mt.domElement,w,ut,H),o.hidden=!1,h&&(h.hidden=!0),lt)return}let k=Math.atan2(L(gt),C(gt));t("faceA").setAttribute("aria-pressed",String(S(k-R)<.02)),t("sideCard")&&t("sideCard").setAttribute("aria-pressed",String(S(S(k)-1.19)<.02)),t("faceB").setAttribute("aria-pressed",String(S(S(k)-T)<.02))}function O(ut,gt=$){y=ut,p&&I(gt,ut)}function et(){if(!x){e&&!e.open&&e.showModal(),x=!0;try{Q();let ut=p.reviewYaw?.()??(location.hash==="#back-card"?T:location.hash==="#side-card"?-1.19:R);O(ut),t("pose").hidden=t("cc-front").getAttribute("aria-hidden")==="true"}catch(ut){console.warn("\u4F7F\u7528\u9759\u6001\u6536\u85CF\u5361",ut),p=null,o.hidden=!0,h&&(h.hidden=!1),t("pose").hidden=!0,N("\u5F53\u524D\u8BBE\u5907\u4F7F\u7528\u6A21\u578B\u7684\u6B63\u9762\u6E32\u67D3\u56FE\u3002")}l&&xt(pt)}}e?(t("showCard").onclick=et,t("cardEnd").onclick=()=>e.close(),e.addEventListener("close",()=>{x=!1,p&&u&&(p.renderer.setPixelRatio(u.ratio),p.renderer.setSize(u.size.x,u.size.y,!1),p.refresh())}),e.addEventListener("click",ut=>{ut.target===e&&e.close()}),["#card","#side-card"].includes(location.hash)&&et(),window.addEventListener("hashchange",()=>{["#card","#side-card"].includes(location.hash)&&et()})):et(),window.drawDoll=O,window.startDoll=R,t("faceA").onclick=()=>O(R),t("sideCard")&&(t("sideCard").onclick=()=>O(-1.19)),t("faceB").onclick=()=>O(T);let ct=t("turnCard"),pt=!1;function xt(ut){pt=ut,t("pose").hidden=pt||!p,ct.setAttribute("aria-pressed",String(pt)),ct.querySelector("span").textContent=pt?"\u7FFB\u56DE\u7ED2\u5076":"\u7FFB\u5230\u63D2\u753B",t("cc-hint")&&(t("cc-hint").textContent=pt?"\u5DE6\u53F3\u62D6\u52A8\u7FFB\u56DE\u7ED2\u5076\u3000\xB7\u3000\u53CC\u51FB\u56DE\u6B63":p?"\u7A97\u5185\u8F6C\u73A9\u5076\u3000\xB7\u3000\u7A97\u5916\u7FFB\u5361\u3000\xB7\u3000\u53CC\u51FB\u56DE\u6B63":"\u5DE6\u53F3\u62D6\u52A8\u7FFB\u5361\u3000\xB7\u3000\u53CC\u51FB\u56DE\u6B63")}function Mt(ut,gt,ft){if(!x||!p)return;let lt=(mt,w,M)=>S(mt)<=w?mt:Math.sign(mt)*(w+M*Math.tanh((S(mt)-w)/M));ut=lt(ut,.22,.094),gt=lt(gt,.105,.053),!(S(ut-v)+S(gt-A)<(ft?1e-4:.006)&&(!ft||m===$))&&I(ft?$:b,y,gt,!0,ut)}function Rt(ut,gt=!0){!x||!p||(y=Math.atan2(L(y+ut),C(y+ut)),I(gt?$:b,y,A,!gt,v))}l=dh({card:n,dlg:e,show:xt,project:Mt,reset:()=>O(y),restore:()=>O(R),rotate:Rt,ready:()=>x&&!!p});let Et=l.go;if(ct.onclick=()=>Et(!pt),!e){let ut=t("tagCompare"),gt=t("ref-label"),ft=t("real-tag"),lt=t("ref-progress"),Ct=t("cc-others");Ct.onclick=()=>{let w=t("cc-other");w.hidden=!w.hidden,Ct.setAttribute("aria-expanded",String(!w.hidden))};let mt=w=>{gt.hidden=!w,ut.setAttribute("aria-expanded",String(w)),ut.textContent=w?"\u6536\u8D77\u539F\u56FE":"\u5BF9\u7167\u539F\u56FE",gt.parentElement.classList.toggle("inspecting",w),w&&!ft.getAttribute("src")&&(ft.onload=()=>{lt.hidden=!0,ft.hidden=!1},ft.onerror=()=>{lt.hidden=!1,lt.textContent="\u539F\u56FE\u8F7D\u5165\u5931\u8D25\uFF0C\u53EF\u6253\u5F00\u9650\u5B9A\u51FA\u5904\u67E5\u770B\u3002",ft.removeAttribute("src")},ft.src=ft.dataset.src),matchMedia("(max-width: 741px)").matches&&(matchMedia("(orientation: landscape)").matches&&w?gt:n).scrollIntoView({block:"start"})};ut.onclick=()=>mt(gt.hidden),t("hide-ref").onclick=()=>{mt(!1),ut.focus({preventScroll:!0})},document.addEventListener("keydown",w=>{w.key==="Escape"&&!gt.hidden&&mt(!1)}),location.hash==="#tag"&&mt(!0),Et(location.hash==="#illustration",!1),window.addEventListener("hashchange",()=>location.hash==="#edge"?l.detail(!0):Et(location.hash==="#illustration"))}async function Nt(ut=pt,gt=0){await document.fonts.ready,ut||(await Z.art.decode(),p||await h.decode());let ft=document.createElement("canvas");ft.width=1600,ft.height=2320;let lt=ft.getContext("2d"),Ct=t(ut?"cc-back":"cc-front").querySelector("svg").cloneNode(!0);Ct.setAttribute("width","1600"),Ct.setAttribute("height","2320");let mt=new Image,w=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(Ct)],{type:"image/svg+xml;charset=utf-8"}));try{mt.src=w,await mt.decode(),lt.drawImage(mt,0,0,1600,2320)}finally{URL.revokeObjectURL(w)}if(!ut){p&&I(1520,y,0,!1,gt),lt.drawImage(p?o:h,40,400,1520,1520);let M=n.querySelector("svg.setting").cloneNode(!0);M.setAttribute("width","1600"),M.setAttribute("height","2320");let k=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(M)],{type:"image/svg+xml;charset=utf-8"}));try{let j=new Image;j.src=k,await j.decode(),lt.drawImage(j,0,0,1600,2320)}finally{URL.revokeObjectURL(k)}}return ut||(O(y),l?.repaint(!1)),ft}let U=(ut,gt="image/png")=>new Promise((ft,lt)=>ut.toBlob(Ct=>Ct?ft(Ct):lt(Error(gt)),gt,.98));t("saveCard").onclick=async function(){if(!this.disabled){this.disabled=!0;try{l.settle();let ut=pt,gt=await Nt(ut),ft=await U(gt),lt=URL.createObjectURL(ft),Ct=document.createElement("a");Ct.download=s+"-"+n.dataset.name+(ut?"\xB7\u63D2\u753B\u80CC\u9762":"\xB7\u6536\u85CF\u5361")+".png",Ct.href=lt,document.body.appendChild(Ct),Ct.click(),Ct.remove(),setTimeout(()=>URL.revokeObjectURL(lt),45e3)}catch(ut){N("\u4FDD\u5B58\u672A\u5B8C\u6210\uFF0C\u53EF\u5355\u72EC\u6253\u5F00\u540E\u9009\u62E9\u6253\u5370\u3002"),console.error(ut)}finally{this.disabled=!1}}},t("printer")&&(t("printer").onclick=()=>window.print())}var Qg=(i,t,e)=>new W(i,t,e),{sin:Zn,cos:Es,sqrt:Ts,min:Rn,max:De,floor:As}=Math,ts=(i,t)=>new ge(i,t),jg=2*Math.PI,mh=7121995,Re=()=>(mh=Math.imul(1664525,mh)+1013904223>>>0)/4294967296,oe=i=>[0,2,4].map(t=>parseInt(i.slice(t,t+2),16)/255),Pe=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),gh=`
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
 base+=(.011+.151*lustre)*gleam*vec3(1.,.98,.93);
 base+=vec3(1.,.98,.943)*edge*(.038+.088*velvet+.134*pow(max(c,0.),2.));
 return base*mix(vec3(.72,.641,.669),vec3(1.),oc);
}
`;function t0(i){let t=i.velvet||0,e=i.sheen||0,n=i.metal||0,s=i.glass||0,r=i.alpha!=null;return new Se({side:Ze,transparent:r,depthWrite:!r,uniforms:{sheen:{value:e},nap:{value:t},metal:{value:n},glass:{value:s},alpha:{value:i.alpha??1},sparkle:{value:i.shimmer||0},diffuseVeil:{value:i.veil||0},silkEye:{value:i.eye?1:0},clothType:{value:i.weave||0}},vertexShader:`attribute vec3 tint;attribute float clearance;varying vec3 P,N,V,C;varying float ao;varying vec2 st;
 void main(){vec4 eye=modelViewMatrix*vec4(position,1.);N=normalMatrix*normal;V=-eye.xyz;P=position;C=tint;ao=clearance;st=uv;
 gl_Position=projectionMatrix*eye;}`,fragmentShader:gh+`
 varying vec3 P,N,V,C;varying float ao;varying vec2 st;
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

    float opacity=alpha;
    if(silkEye>.5){
      float u=(P.x-(P.x<0.?-48.35:47.93))/9.61;
      float f=(P.y-151.65)/13.79;
      float rim=smoothstep(.58,.96,st.y);
      vec3 r=reflect(-v,n);
      float lower=.5+.5*dot(n,normalize(vec3(-.52,-.37,.72)));
      float bank=f+.142*u-.121*u*u+.069*r.y+.06;
      float pane=smoothstep(.158,.252,bank)*(1.-smoothstep(.72,1.25,bank));
      float gleam=exp(-6.1*pow(abs(r.x+.31),2.)-13.2*pow(abs(r.y-.281),2.));
      float side=smoothstep(.18,.84,-u)*smoothstep(.22,.62,f);
      rgb=vec3(.39,.384,.428)+vec3(.165,.176,.178)*pow(lower,2.8)-.035*f;
      rgb-=vec3(.061,.062,.067)*pane+.075*rim;
      rgb+=vec3(.182,.19,.203)*gleam+.161*side+.021*(grain-.5)+.055*exp(-6.8*(u+.39)*(u+.39)-14.*(f-.52)*(f-.52));
      rgb+=.059*exp(-460.*(r.x+.11)*(r.x+.11))*pane;
      rgb=mix(rgb,vec3(.367,.324,.354),smoothstep(.74,1.,st.y)*.642);
    }
    if(clothType>.5){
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
         float shift=.5+.5*sin(4.91*(n.x+n.y)+.23*P.x-.14*P.y-.158*P.z);
         rgb=mix(rgb,mix(vec3(.942,.733,.866),vec3(.726,.977,.876),shift),.426);
         rgb+=vec3(.053*weave+.144*fuzz+.137*pow(edge,.685));
      }else if(clothType<6.5){
         float pattern=sin(loom.x*6.2+P.y*1.6)*sin(loom.y*6.2-P.x*1.1);
         rgb+=.135*fuzz+.072*pattern*rate.x*rate.y+.08*weave+.062*max(0.,n.y);
         float satin=pow(max(0.,dot(n,normalize(vec3(-.4,.82,1.1)))),13.);
         rgb+=.213*satin+vec3(.026,.01,.022)*pow(edge,1.14);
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
         rgb+=vec3(.037,.035,.041)*silk+.06*edge;
         opacity*=.524+inter*.626+.088*fuzz;
      
      }
    }
    if(sparkle>.01){
      float twinkle=smoothstep(.91,1.,speckle)*(.4+.6*pow(max(0.,dot(n,normalize(vec3(.4,.3,.7)))),2.));
      rgb+=sparkle*(.031*sin(P.x*16.)*sin(P.y*19.)+.23*twinkle);
    }
    float organza=sin(P.x*9.+P.z*4.)*sin(P.y*10.+P.z*2.);
    rgb+=organza*.018*diffuseVeil;
    opacity=alpha==1.?1.:min(1.,opacity*(.82+grain*.22+.48*edge));
    gl_FragColor=vec4(clamp(rgb,0.,1.),opacity);
 }`})}function e0(i){let r=new Uint8Array(2290176),a=(h,f,l)=>As(h/2.34+72)+144*(As(f/2.34+9)+142*As(l/2.34+53)),o=(h,f,l,m)=>{let p=a(h,f,l);p>=0&&p<r.length&&(r[p]=De(r[p],m))};for(let{geometry:h,style:f}of i){if(f.alpha||f.ignore)continue;let l=h.attributes.position.array,m=h.index.array,p=f.weight||241;for(let g=0;g<m.length;g+=3){let _=m[g]*3,d=m[g+1]*3,u=m[g+2]*3,y=l[_],x=l[_+1],v=l[_+2],A=l[d]-y,T=l[d+1]-x,C=l[d+2]-v,L=l[u]-y,S=l[u+1]-x,b=l[u+2]-v,R=Rn(16,1+As(De(Math.abs(A),Math.abs(T),Math.abs(C),Math.abs(L),Math.abs(S),Math.abs(b))/1.75));if(R===1){o(y,x,v,p);continue}for(let $=0;$<=R;$++)for(let N=0;N<=R-$;N++)o(y+(A*$+L*N)/R,x+(T*$+S*N)/R,v+(C*$+b*N)/R,p)}}let c=[];for(let[h,f]of[[4.42,.62],[8,.47],[14.9,.43],[24,.45]])for(let l=0;l<24;l++){let m=l*2.39996,p=(l+.5)/12-1,g=Ts(1-p*p);c.push([h*g*Es(m),h*p,h*g*Zn(m),f/h])}for(let{geometry:h,style:f}of i){let l=h.attributes.position.array,m=h.attributes.normal.array,p=new Float32Array(l.length/3);for(let _=0,d=0;_<l.length;_+=3,d++){let u=l[_],y=l[_+1],x=l[_+2],v=m[_],A=m[_+1],T=m[_+2],C=0;if(!f.ignore)for(let L=0;L<c.length;L++){let S=c[L],b=v*S[0]+A*S[1]+T*S[2];if(b<1.27)continue;let R=r[a(u+S[0],y+S[1],x+S[2])];R&&(C+=R*S[3]*b)}p[d]=De(.13,Rn(1,1-C*774e-6-.45*Math.exp(-De(0,y)/5.3)))}let g=h.index.array;for(let _=0;_<2;_++){let d=new Float32Array(p.length),u=new Uint16Array(p.length);for(let y=0;y<g.length;y+=3){let x=g[y],v=g[y+1],A=g[y+2];d[x]+=p[v]+p[A],d[v]+=p[A]+p[x],d[A]+=p[x]+p[v],u[x]+=2,u[v]+=2,u[A]+=2}for(let y=0;y<p.length;y++)p[y]=p[y]*.38+.62*(u[y]?d[y]/u[y]:p[y])}h.setAttribute("clearance",ts(p,1))}}function _h(){let i=[],t=new sn,e=(o,c,h)=>{o.index||o.setIndex(Array.from({length:o.attributes.position.count},(m,p)=>p)),o.attributes.normal||o.computeVertexNormals();let f=o.attributes.position;if(!o.attributes.tint){let m=typeof c.color=="string"?oe(c.color):c.color,p=new Float32Array(f.count*3);for(let g=0;g<f.count;g++)p.set(m,3*g);o.setAttribute("tint",ts(p,3))}let l=new Me(o,t0(c));return l.name=h||"Detail",l.renderOrder=c.order||0,t.add(l),i.push({geometry:o,style:c,mesh:l}),l},n=(o,c,h,f,l,m=!1,p=!0)=>{let g=[],_=[],d=[],u=[],y=p?h:h+1,x=typeof c.color=="string"?oe(c.color):c.color;for(let A=0;A<=f;A++)for(let T=0;T<y;T++){let C=jg*T/h,L=A/f,S=l(C,L);if(g.push(...S.slice(0,3)),d.push(T/h,L),_.push(...S[3]||x),A===f||!p&&T===h)continue;let b=A*y+T,R=A*y+(T+1)%y;m?u.push(b,b+y,R,R,b+y,R+y):u.push(b,R,b+y,R,R+y,b+y)}let v=new Be;return v.setAttribute("position",ts(g,3)),v.setAttribute("uv",ts(d,2)),v.setAttribute("tint",ts(_,3)),v.userData.weave={n:h,m:f,columns:y,flip:m},v.setIndex(u),e(v,c,o)},s=(o,c,h,f,l=[0,0,0],m=35)=>{let p=new Tr(1,m,Math.max(12,Math.ceil(m*.66))).scale(...f);return p.applyMatrix4(new le().makeRotationFromEuler(new an(...l))),p.translate(...h),e(p,c,o)},r=(o,c,h,f,l=!1,m=0,p=8)=>{let g=new di(h.map(d=>Qg(...d)),l,"catmullrom",.48),_=new Ar(g,m||De(16,h.length*2),f,p,l);return e(_,c,o)};function a(o=1){e0(i);let c=n0(i,o);return t.add(c),t.name="01 \xB7 \u5F69\u8679\u7CBE\u7075",t}return{ell:s,put:e,sheet:n,pipe:r,finish:a,pieces:i}}function n0(i,t){let e=[],n=0;for(let{geometry:_,style:d,mesh:u}of i){if(!d.pile)continue;let y=_.attributes.position.array,x=_.index.array,v=new Uint16Array(x.length/3),A=t*(d.density||2.9);for(let T=0;T<x.length;T+=3){let C=x[T]*3,L=x[T+1]*3,S=x[T+2]*3,b=y[L]-y[C],R=y[L+1]-y[C+1],$=y[L+2]-y[C+2],N=y[S]-y[C],Z=y[S+1]-y[C+1],J=y[S+2]-y[C+2],G=.5*Ts((R*J-$*Z)**2+($*N-b*J)**2+(b*Z-R*N)**2),st=As(G*A+Re());v[T/3]=st,n+=st}e.push([_,d,v,u.name])}let s=new Ji,r=3,a=[],o=[];for(let _=0;_<=r;_++)if(o.push(-1,_/r,0,1,_/r,0),_<r){let d=2*_;a.push(d,d+1,d+2,d+2,d+1,d+3)}s.setAttribute("position",ts(o,3)),s.setIndex(a);let c=new Float32Array(n*4),h=new Float32Array(n*4),f=new Int8Array(n*3),l=new Uint8Array(n*4),m=0;s.userData.furIntervals=[];for(let[_,d,u,y]of e){let x=m,v=_.index.array,A=_.attributes.position.array,T=_.attributes.normal.array,C=_.attributes.tint.array,L=_.attributes.clearance.array;for(let S=0;S<v.length;S+=3){let b=v[S],R=v[S+1],$=v[S+2],N=3*b,Z=3*R,J=3*$;for(let G=0;G<u[S/3];G++,m++){let st=Ts(Re()),H=1-st,P=st*Re(),B=st-P,D=A[N]*H+A[Z]*P+A[J]*B,Y=A[N+1]*H+A[Z+1]*P+A[J+1]*B,Q=A[N+2]*H+A[Z+2]*P+A[J+2]*B,I=T[N]*H+T[Z]*P+T[J]*B,O=T[N+1]*H+T[Z+1]*P+T[J+1]*B,et=T[N+2]*H+T[Z+2]*P+T[J+2]*B,ct=1/(Ts(I*I+O*O+et*et)||1);I*=ct,O*=ct,et*=ct;let pt=L[b]*H+L[R]*P+L[$]*B,xt=Zn(Y*.16+.91*Es(D*.17)+Q*.11),Mt=Es(D*.19+2.12*xt+Q*.17),Rt=Zn(.44*D+.096*Y+2.3*Es(Q*.287)+1.44*Mt),Et=Es(.351*Y-.29*Q+.8*Rt+Mt),Nt=.3*Rt+.35*Mt+.22*Zn(Q*.21)+.81*(Re()-.5),U=-(d.fall||.59)+.32*Et+.69*(Re()-.5),ut=.32*Zn(D*.26+Et)+.76*(Re()-.5),gt=d.lock?Zn(.749*D-.161*Y+.625*Q+.982*xt+.73*Mt+1.3*Zn(.106*D+.041*Y-.213*Q)):0;if(d.lock&&(Nt=Nt*.68-.438*gt+.112*Math.sign(D),ut=ut*.73-.34*gt),d.napDir===1&&Q>8){let tt=De(-.62,Rn(1,(Y-158)/28));Nt+=D*.005,U+=1.39*tt}else d.napDir===2?(Nt+=D*.0116+.195,U+=.79+.018*(Y-149.6)):d.napDir===3?(Nt+=Math.sign(D)*De(-.17,Rn(.485,(Y-160)*.0127)),U-=.068):d.napDir===4&&(Nt+=.31*Zn(Y*.11+Q*.21));let ft=Nt*I+U*O+ut*et;Nt-=ft*I,U-=ft*O,ut-=ft*et;let lt=(typeof d.pile=="function"?d.pile(D,Y,Q):d.pile)*(.63+Re()*.48+.42*Re()**8)*(.66+.34*pt);if(Y<10&&(lt=Rn(lt,De(.06,Y-.075)*.886)),d.napDir===2){let tt=.99339478*Y-.114746688*(Q-33.5),K=D<0?-48.36:47.88,St=(tt-146)/13.49,_t=(D-K+1.15*St)/9.9,vt=Ts(_t*_t+St*St),V=Math.hypot((D+1.28)/6.37,(tt-136.29)/4.82),z=vt<V,ot=z?vt:V;if(ot<1.72){let yt=De(0,Rn(1,(ot-.77)*4))*De(0,1-(ot-1.08)*1.74),wt=z?_t:(D+1.28)/6.41,bt=z?St:(tt-136.29)/4.87,Vt=yt*(.53+Re()*.47);Nt=Nt*(1-.81*yt)-wt*Vt*(z?.335:.58),U=U*(1-.83*yt)-bt*Vt*(z?.32:.61)-.13*yt;let Ft=Nt*I+U*O+ut*et;Nt-=Ft*I,U-=Ft*O,ut-=Ft*et,lt=Rn(lt,.52+De(0,ot-(z?.787:.719))*(z?8.55:8.62)),lt+=yt*(z?.29:.61)*Re()}}d.ruff&&Y<118&&(lt=Rn(lt,De(.26,(Y-94.9)*.747)));let Ct=d.lock&&lt>2.71&&Re()<.00126;Ct&&(lt*=1.17);let mt=.5*(d.thick||.44)*(.62+.68*Re())/Math.pow(t,.3),w=(d.napDir===2?.549:d.lock?.428:.7)+.23*Re();if(d.napDir===2){let tt=.99339478*Y-.114746688*(Q-33.5),K=D<0?-48.36:47.88,St=(tt-146)/13.5,_t=(D-K+1.15*St)/9.9,vt=Math.hypot(_t,St);if(vt<2.84&&vt>.82){let V=((O*w+U)*.99339478-(et*w+ut)*.114746688)/13.5,z=(I*w+Nt+1.15*V)/9.9,ot=-(V*St+z*_t)/vt;ot>0&&(lt=Rn(lt,De(.39,(vt-.945+.071*Math.abs(Rt)+.029*Et)/ot)))}}if(d.ruff&&Y<126){let tt=I*w+Nt,K=O*w+U,St=et*w+ut,_t=Math.hypot(tt,K,St),vt=lt;for(let V=0;V<=vt;V+=.36)if(Y+V*K-d.ruff(D+V*tt,Q+V*St)-mt-.32<.14+.174*vt*_t*De(0,-O)){vt=De(.04,V-.54);break}for(let V=0;V<9&&vt>.045;V++){let z=!0;for(let ot=1;ot<=9;ot++){let yt=ot/9,wt=yt*(1-yt),bt=vt*_t*.695*wt-.065,Vt=Y+yt*vt*K+O*bt,Ft=d.ruff(D+yt*vt*tt+I*bt,Q+yt*vt*St+et*bt);if(Vt-Ft<mt+.44){z=!1;break}}if(z)break;vt*=.74}lt=vt}if(d.pinLimit&&D>22&&D<118&&Y>193&&Q>-4){let tt=I*w+Nt,K=O*w+U,St=et*w+ut,_t=Math.hypot(tt,K,St);for(let vt=0;vt<14&&lt>.04;vt++){let V=!0;for(let z=1;z<=9;z++){let ot=z/9,yt=ot*(1-ot),wt=yt*lt*_t*.695-.065,bt=d.pinLimit(D+lt*ot*tt+I*wt,Y+lt*ot*K+O*wt);if(Q+lt*ot*St+et*wt+mt+.36>bt){V=!1;break}}if(V)break;lt*=.76}}let M=4*m,k=3*m,j=.926+.095*Re()+.032*Rt+.024*Et+.013*xt+.043*gt;c[M]=D,c[M+1]=Y,c[M+2]=Q,c[M+3]=mt,h[M]=lt*(I*w+Nt),h[M+1]=lt*(O*w+U),h[M+2]=lt*(et*w+ut),h[M+3]=Ct?1.7+Re():Re()-.5,f[k]=I*127,f[k+1]=O*127,f[k+2]=et*127;for(let tt=0;tt<3;tt++)l[M+tt]=Math.min(255,(C[N+tt]*H+C[Z+tt]*P+C[J+tt]*B)*255*j);l[M+3]=pt*255}}s.userData.furIntervals.push([y,x,m])}s.setAttribute("rootWidth",new An(c,4)),s.setAttribute("tip",new An(h,4)),s.setAttribute("pileN",new An(f,3,!0)),s.setAttribute("pigment",new An(l,4,!0)),s.instanceCount=n;let p=new Se({side:Ze,vertexShader:gh+`
 attribute vec4 rootWidth,tip,pigment;attribute vec3 pileN;
 varying vec3 dye;
 void main(){
   float t=position.y;vec3 n=normalize(normalMatrix*pileN),end=normalMatrix*tip.xyz;
   vec3 p=(modelViewMatrix*vec4(rootWidth.xyz,1.)).xyz;
   vec3 v=normalize(-p);
   vec3 right=normalize(cross(v,end+vec3(.0001,.0001,.0001)));
   float bend=t*(1.-t);
   vec3 centre=p+end*t+n*(bend*length(end)*.695-.065)+right*min(tip.w,.5)*bend*2.12;
   centre+=position.x*right*rootWidth.w*(1.-.884*t*t);
   gl_Position=projectionMatrix*vec4(centre,1.);
   dye=lightCloth(pigment.rgb,n,v,pigment.a,0.,1.)*(.897+.128*t+.068*tip.w)+.029*t;
   if(pigment.g>.886)dye+=vec3(.018,.023,.034)*(1.-max(0.,n.y));
   if(rootWidth.y>105. && rootWidth.y<188. && rootWidth.z>12. && abs(rootWidth.x)<77.){
      float bounce=.395*smoothstep(.843,.926,pigment.g)*smoothstep(12.,33.,rootWidth.z);
      dye=mix(dye,vec3(.972,.97,1.),bounce);
   }
   if(tip.w>1.){
      float flash=pow(.5+.5*sin(18.3*dot(n,v)+tip.w*34.),2.);
      dye=mix(dye,vec3(1.13,1.14,1.047)+.096*cos(vec3(.3,2.39,4.23)+tip.w*5.),flash*.93);
   }
 }`,fragmentShader:"varying vec3 dye;void main(){gl_FragColor=vec4(dye,1.);}"}),g=new Me(s,p);return g.name="\u7ED2\u9762",g.frustumCulled=!1,g}var{sin:rt,cos:ht,PI:$t,sqrt:yh,pow:i0,min:xe,max:jt,exp:he,abs:fe}=Math,dn=2*$t,Jn=(...i)=>new W(...i),We=(i,t)=>Array.from({length:i},(e,n)=>t(n*dn/i)),Kn=(i,t)=>Array.from({length:i+1},(e,n)=>t(n/i)),Zt=(i,t,e)=>i+(t-i)*e,es=i=>jt(0,xe(1,i)),Dt=i=>(i=es(i),i*i*(3-2*i)),$n=(i,t)=>Math.sign(i)*fe(i)**t;function Ue(i,t=!1,e=.46){let n=new di(i.map(s=>Jn(...s)),t,"catmullrom",e);return s=>n.getPoint(s)}var fc={color:"fbd7e0",velvet:1,pile:10.3,thick:.633,density:2.83,lock:!0,fall:.44,napDir:1},Cs={color:"fffefd",pile:7,velvet:1,thick:.545,density:3.12,lock:!0,fall:.63},vi={color:"fff8fc",sheen:.45,weave:1,veil:.14},Mh={color:"ffdfeb",sheen:.36,weave:1};var s0={color:"c3af9b",metal:.317,weave:4,shimmer:.79},vh={color:"bab7bc",metal:.48,weave:4,shimmer:.9},bh=.115,Vr=rt(bh),gc=ht(bh),Or=(i,t)=>(i+Vr*(t-33.5))/gc,Ps=(i,t)=>i*gc-Vr*(t-33.5);function r0(i){for(let{geometry:t,style:e}of i){let{position:n,normal:s}=t.attributes;if(typeof e.pile=="function"&&!e.adjusted){let r=e.pile;e.pile=(a,o,c)=>r(a,Ps(o,c),c),e.adjusted=!0}for(let r=0;r<n.count;r++){let a=n.getY(r),o=n.getZ(r),c=Or(a,o),h=Dt((a-9)/25);n.setY(r,jt(.035,Zt(jt(.06,.974*(a-.72)),c,h)));let f=s.getX(r),l=s.getY(r)*Zt(1,gc,h),m=s.getZ(r)-Vr*s.getY(r)*h,p=Math.hypot(f,l,m)||1;s.setXYZ(r,f/p,l/p,m/p)}t.computeBoundingSphere()}}function o0(i){let{sheet:t,ell:e,pipe:n}=i,s=(d,u)=>{let y=d+.61,x=(u-146.05)/42.6,v=2.34*he(-((y/23.1)**2+((u-136.2)/13.66)**2)),A=4.69*he(-(((fe(y)-48.5)/21.43)**2+((u-130.1)/14.88)**2));return 67.86-.00425*y*y-6.87*(x-.83)**2-2.95*jt(-x,0)**4+A+v},r=(d,u)=>{let y=$n(ht(d),.845),x=$n(rt(d),.775),v=(78.27-1.37*x-1.38*fe(x))*y*u-.61,A=146.16+x*(x<0?42.18:41.49)*u+.21*y*u;return[v,A,s(v,A)]},a=[[-48.36,146.14],[47.88,145.91]],o=[-1.28,136.29],c=(d,u)=>{let y=(u-146)/13.2;return xe(Math.hypot((d-(d<0?-48.36:47.88)+1.13*y)/9.82,y),Math.hypot((d+1.28)/6.24,(u-136.29)/4.75))},h=(d,u)=>.43+3.54*Dt((c(d,u)-.81)/.29)+4.08*Dt((c(d,u)-1.11)/.64),f=oe("fffefd"),l=oe("ffafc2");t("\u767D\u7ED2\u8138\u988A\u4E0E\u816E\u7EA2",{...Cs,pile:h,napDir:2,density:4.52,thick:.485},224,74,(d,u)=>{let[y,x,v]=r(d,u),A=1-.206*he(-(((c(y,x)-.978)/.164)**2))-.024*Dt((u-.8)/.18),T=.481*he(-(((fe(y+.61)-47.84)/11.91)**2+((x-124.81)/6.92)**2))*(1-Dt((u-.922)/.078));return[y,x,v,Pe(f,l,T).map(C=>C*A)]},!0);let m=(d,u,y)=>{let x=Math.hypot(d/79.83,(u-146)/(u<146?47:45)),v=2.22+8.01*Dt((x-1.026)/.367),A=Zt(11.62,v,Dt((y+6)/31)),T=Dt((Or(u,y)-93.3)/12.36);return Zt(1.99,A,T)},p=111.36,g=174.23;t("\u5F27\u5F62\u540E\u8111\u4E0E\u7C89\u5934\u5DFE",{...fc,pile:m},272,128,(d,u)=>{let y=$n(ht(d),.886),x=$n(rt(d),.862),v=p*y,A=g+78.82*x,T=-4.98;if(u<=.5){let[Z,J,G]=r(d,1),st=$t*u,H=rt(st),P=ht(st),B=jt(0,x),D=jt(0,-x),Y=T+(G-T)*P+(1.48*B-1.82*D)*rt(2*st),Q=Zt(Or(J,G),A,H)+.72*D**5*rt(2*st),I=1-.097*Dt((Q-214)*.04)*Dt((Y+3)/27)*(1-Dt((fe(Z+6)-61)/22))-.045*Dt((H-.52)/.39)*Dt((fe(v)-83)/19);return[Zt(Z,v,H),Ps(Q,Y),Y,oe(fc.color).map(O=>I*O)]}let C=(u-.5)*$t,L=jt(0,ht(C)),S=rt(C),b=v*L**.895,R=T-65.63*S**.902+1.69*he(-(((b+1.13*rt(7*C))/2.34)**2))*S,$=g+(A-g)*L**.864,N=$-12.38*S*S*Dt((146-$)/38);return[b,Ps(N,R),R]},!0);for(let d of[-1,1]){let u=Ue([[66*d,224,-7],[86.23*d,219.1,-4],[102.53*d,199.41,1.5],[114.89*d,169.37,2.5],[119.74*d,140.76,6.76],[122.53*d,126.95,9.5],[123.97*d,116.39,11.9]]),y=Ue([[7,10,0],[19.34,26.37,0],[20.08,34.54,0],[19.72,35.81,0],[19.63,29.84,0],[14.73,21.93,0],[0,0,0]]);t("\u5782\u8033",{...fc,napDir:3,fall:1.025,density:3.5,pile:11.64,thick:.64},80,65,(x,v)=>{let A=u(v),T=y(v),C=u(xe(1,v+1e-4)).sub(u(jt(0,v-1e-4))).normalize(),L=Jn(-C.y,C.x,0).normalize(),S=C.clone().cross(L);return A.addScaledVector(L,ht(x)*T.x).addScaledVector(S,rt(x)*T.y).toArray()})}for(let[d,u]of a)t("\u5D4C\u5165\u5F0F\u7070\u7D2B\u773C",{color:"898894",eye:!0,weight:120},96,45,(y,x)=>{let v=x*$t/2,A=$n(rt(y),.973)*rt(v),T=d+$n(ht(y),.961)*rt(v)*10.19*(1-.049*A)-1.16*A,C=u+13.89*A,L=3.58*jt(0,ht(v))**.8-.33;return[T,C,s(T,C)+L]},!0);t("\u7ED2\u91CC\u6DE1\u9EC4\u9F3B",{color:"f5dc89",velvet:.85,pile:.83,density:5.7,thick:.32},62,28,(d,u)=>{let y=rt($t*u*.5),x=o[0]+6.68*ht(d)*y,v=o[1]+4.96*rt(d)*y+.074*(x-o[0]);return[x,v,s(x,v)+1.92*yh(jt(0,1-y*y))-.68]},!0);let _=(d,u)=>{let y=rt(d),x=ht(d),v=23*d+.96*rt(6*d)+1.15*rt(3*d+.14)+.46*rt(10*d),[A,T,C]=r(d,1),L=Dt((-y-.118)/.834),S=Zt(11.38+1.78*jt(y,0)+2.48*rt(9*d)+3.52*ht(v)+1.36*ht(2*v+.7),3.82+.69*rt(12*d)+.85*ht(v),L),b=u*S*(1-.24*L),R=u*(4.12-2.64*L)*rt(v+.72)+1.13*u*ht(2*v-.2),N=1.21+5.01*Dt(u*2.7)+u*(1.07+3.51*rt(v-.42)+1.21*rt(2*v))+L*(3.12*Dt(u)+u*2.32*rt(v))+u*jt(0,y)*4.91*rt(v+.58);return[A+b*x-R*y,T+b*y+R*x,C+N*(1-.46*L**3)]};t("\u767D\u8272\u82B1\u8FB9\u7F51\u7EB1",{...vi,alpha:.65,veil:.48,order:6,weave:3},672,20,_);for(let d of[.867,1])n("\u857E\u4E1D\u9501\u8FB9",{...vi,veil:.51},We(722,u=>_(u,d)),d===1?.354:.154,!0,734,5);for(let d=0;d<48;d++)n("\u857E\u4E1D\u523A\u7EE3",{color:"fffaff",alpha:.79,order:7},We(26,u=>_((d+.5+.4*ht(u))*dn/48,.565+.283*rt(u))),.197,!0,28,4)}function a0(i){let{sheet:t,pipe:e}=i,n=.82533561,s=.56464247;function r(h,f,l){let m=4.55-.00655*(f-15)**2-.00266*h*h-238e-9*h**4+l,p=240+n*m-s*f,g=36+s*m+n*f;return[h,Ps(p,g),g]}let a={color:"fff8fb",weave:1,sheen:.36,veil:.46},o=[{rx:53.91,rv:14.95,stretch:12.94,flare:11.9,centre:3.37,folds:13,h:30.04,drift:.23,colour:"ffdae8",amplitude:1,n:554},{rx:37.55,rv:9.15,stretch:7.33,flare:5.6,centre:3,folds:9,h:35.42,drift:1.97,colour:"ffe3ef",amplitude:.82,n:426},{rx:17.4,rv:4.9,stretch:4.6,flare:3.21,centre:2.08,folds:6,h:36.65,drift:3.63,colour:"ffdae5",amplitude:.61,n:288},{rx:6.92,rv:2.07,stretch:3.46,flare:1.28,centre:1.86,folds:3,h:37.98,drift:4.91,colour:"ffeff5",amplitude:.36,n:178}];for(let[h,f]of o.entries()){let l=(g,_)=>{let{rx:d,rv:u,drift:y,amplitude:x}=f,v=f.folds*(g-.133*rt(2*g))+y+.43*rt(5*g+y)+.33*rt(3*g-y),A=v+.78*_*rt(4*g-y)+.18*_*ht(v+.61),T=Dt((_-.672)/.328),C=_*_,L=rt(_*$t),S=x*(.83+4.41*_+1.26*T)*(.91*rt(A)-.099*rt(2*A+.45)),b=-x*(.41+1.21*_+.99*T)*ht(A+.19),R=rt(6*g+y+.78*ht(3*g))+.63*ht(9*g-y),$=ht(g),N=rt(g),Z=-d*N,J=u*$,G=Math.hypot(Z,J),st=Z/G,H=J/G,P=-10.32+d*$+x*(.82*rt(3*g+.56)+1.09*H*rt(v)),B=f.centre+u*N+x*(1.26*ht(4*g+y)-.93*st*rt(v)),D=Dt((N+.27)/1.15),Y=(f.stretch*C+1.94*x*T)*$+H*S+st*b+x*2.8*L*rt(3*g-y)+x*3.61*D*C*R,Q=Dt((-N+.22)/1.03),I=f.flare*C*N+1.43*x*T-st*S+H*b+2.1*x*L*rt(A+.66)+x*D*(8.23*L+2.31*C-4.54*T-3.03*R*T)+x*Q*3.49*T,O=x*(1.8*rt(3*g+.52*y)+1.42*ht(5*g-y)+2.21*rt(A-.6)+.69*ht(2*A-.92)),et=-1.54+f.h*(_+.054*rt(_*$t))+O*_-T*x*(1.19+1.97*ht(A+.51))+x*2.89*L*rt(A+.22)+x*_*((10.18+3.38*R)*D-4.99*Q),[ct,pt,xt]=r(P,B,et),Mt=ct+Y,Rt=Dt((Mt-28.1)/39),Et=xt+n*I-3.1*Rt-5.33*Dt((xt+n*I-65)/28),Nt=Mt-8.17*jt(0,(Mt+20)/87)**1.65+5.41*jt(0,(-Mt-34)/53)**2,U=Zt(Et,30.8+(Et-35)*.272,Dt((Nt-24)/21)),ut=Ps(Or(pt,xt)-s*I,Et),gt=ut-.41*jt(0,ut-(267.4-.00273*ct*ct))-1.83*Rt,ft=1.042-.105*(1-_)**1.5-.052*ht(A-.35)-.034*ht(4*g-y)+.02*_;return[Nt,gt,U,oe(f.colour).map((lt,Ct)=>lt*(ft+(Ct===0?.021:0)))]},m={color:f.colour,weave:7,alpha:[.789,.75,.69,.82][h],order:11-h,sheen:.34,veil:.24};t(["\u7EB1\u82B1\u5916\u7F18","\u7EB1\u82B1\u5377\u74E3","\u7EB1\u82B1\u5185\u74E3","\u7EB1\u82B1\u82B1\u5FC3"][h],m,f.n,33,l,!0);let p=g=>We(f.n,_=>l(_,g).slice(0,3));e("\u6B27\u6839\u7EB1\u5377\u8FB9",a,p(1),h===0?.366:.301,!0,f.n+16,6),e("\u9501\u8FB9\u7EB1\u7EBF",{...a,alpha:.76,order:12},p(.958),.132,!0,f.n+16,5),h===0&&e("\u7EB1\u5E26\u6839\u90E8\u62BD\u8936\u7EBF",vi,p(.055),.51,!0,f.n,5)}let c=(h,f)=>{let l=rt($t*f*.77),m=3*h+.27*rt(2*h),p=1.73+6.99*l+1.64*f*ht(m-.36),g=42.33+p*1.42*ht(h)+1.42*rt(m)*f+1.59*f,_=232.59-1.83*ht(h)+f*(26.83+2.72*rt(m+.21)+2.34*ht(h+.56))+3.44*l,d=31+7.8*f+rt(h)*p*.71+1.12*f*rt(2*m);return[g,_,d]};t("\u8776\u4FA7\u7FFB\u5377\u7EB1\u74E3",{color:"ffe2ee",weave:7,alpha:.74,sheen:.42,order:10,veil:.31},156,35,c);for(let h of[1,.96])e("\u6B27\u6839\u7EB1\u5377\u8FB9",a,We(155,f=>c(f,h)),h===1?.354:.129,!0,177,5)}function c0(i){let{ell:t,sheet:e,pipe:n}=i,s=([l,m,p])=>[l,m-6.8*Vr,p+6.8],r=Ue([[56.7,230.7,47.22],[59.5,232.9,42.8],[62.75,235.1,37.6],[65.66,236.4,32.2],[67.5,237.8,27.72]].map(s)),a={...s0,color:"cbbcae",metal:.38,shimmer:.93};n("\u53D1\u8776\u8EAB\u4F53",a,Kn(42,l=>r(l).toArray()),1.49,!1,52,12),t("\u671D\u540E\u4E0A\u65B9\u7684\u8776\u9996",a,r(1).toArray(),[1.84,1.91,1.91],[0,0,0],32),t("\u53D1\u8776\u5C3E\u73E0",a,r(0).toArray(),[1.55,1.58,1.54],[0,0,0],26);let o=[{root:[59.05,233.35],joint:[55.53,251.22],fore:[[63.7,237.33],[66.54,242.9],[67.52,250.88],[66.88,258.86],[65.86,263.11],[64.24,264.63],[61.3,262.8],[57.77,257.47]],hind:[[51.51,233.14],[47.42,236.77],[46.92,242.17],[48.87,247.03],[52.32,250.3]],seam:[[54.8,244.47],[55.32,237.8]],centres:[[61.24,248.56],[51.73,241.27]]},{root:[60.08,232.9],joint:[75.64,223.67],fore:[[68.74,237.42],[78.74,241.52],[87.15,242.85],[93.06,241.9],[96.02,239.79],[95.31,236.3],[89.46,230.26],[83.28,224.71],[79.78,223.19]],hind:[[58.72,228.08],[60.28,222.84],[65.61,219.62],[71.28,220.84]],seam:[[69.51,226.17],[64.75,229.19]],centres:[[78.55,233.59],[65.34,225.16]]}],c=(l,m)=>{let p=.76*(l-59.55)+.65*(m-233),g=.65*(l-59.55)-.76*(m-233);return s([l,m,42.05-.506*p+.0046*g*g+.42*rt(.167*g)-.53*rt(.221*p)])},h=([l,m])=>[l,m,0],f=[oe("dfaacf"),oe("e8b3df"),oe("dfc7ed")];for(let[l,m]of o.entries()){let{root:p,joint:g,fore:_,hind:d,seam:u,centres:y}=m,x=Ue([g,...u,p].map(h),!1,.45);for(let[v,A]of[_,d].entries()){let T=Ue([p,...A,g].map(h),!1,.465),C=Jn(...h(y[v])),L=R=>R<=.75?T(R/.75):x((R-.75)*4),S=(R,$)=>{let N=C.clone().lerp(L(R/dn),$),Z=c(N.x,N.y);Z[2]+=(v?.83:1.37)*(1-$*$);let J=Pe(f[v],f[2],.25+.24*rt(.32*N.x+.13*N.y));return[...Z,J]};e("\u7C89\u7D2B\u7EE3\u7EB1\u8776\u7FFC",{color:"efd1ea",weave:5,shimmer:.83,sheen:.37,alpha:.774,order:15+2*v+l,veil:.2},144,28,S);let b=v?Kn(108,R=>S(.75*R*dn,1).slice(0,3)):We(144,R=>S(R,1).slice(0,3));n("\u7EC6\u91D1\u4E1D\u5305\u8FB9",a,b,v?1.12:1.24,!v,v?124:168,10)}}n("\u7F1D\u5165\u5934\u5DFE\u7684\u8776\u8EAB\u56FA\u5B9A\u7EBF",Mh,[[58,234,16],[59,234,30],s([60.17,233.26,42.49])],1.28,!1,24)}function l0(i){let e=new Float32Array(8832).fill(1e3);for(let{mesh:s,geometry:r}of i){if(!/粉紫绣纱蝶翼|细金丝包边|发蝶身体|朝后上方的蝶首|发蝶尾珠/.test(s.name))continue;let a=r.attributes.position;for(let o=0;o<a.count;o++){let c=Math.round(a.getX(o))-25,h=Math.round(a.getY(o))-200;for(let f=-2;f<=2;f++)for(let l=-2;l<=2;l++){let m=(h+f)*92+c+l;e[m]=xe(e[m],a.getZ(o)-.92+.115*(f*f+l*l))}}}let n=(s,r)=>s<26||s>115||r<201||r>294?1e3:e[(Math.round(r)-200)*92+Math.round(s)-25];for(let{mesh:s,style:r}of i)/头巾|垂耳/.test(s.name)&&(r.pinLimit=n)}function h0(i){let{ell:t,sheet:e,pipe:n}=i;for(let s of[-1,1]){let r=s<0,a=r?-31.08:22.21,o=r?28.39:29.57,c=(_,d,u)=>{let y=a+(24.91+2.97*d-1.19*jt(0,-d))*_+d*(r?-1.81:3.62),x=o+d*(d<0?o+1.2:27.3)+.95*_*d,v=x<6.3?.68+5.62*(jt(0,x+1.23)/7.53)**1.73:x;return[y,v,42.4+30.94*u-3.03*d+.73*_*s-4.91*_*s]},h=(_,d)=>{let u=(d-o)/27.3,y;for(let x=0;x<4;x++)y=(_-a-u*(r?-1.81:3.62))/(24.91+2.97*u-1.19*jt(0,-u)),u=(d-o)/((u<0?o+1.2:27.3)+.95*y);return c(y,u,yh(jt(0,1-y*y-u*u)))[2]},f=r?[[-32.1,26.93,6.22,8.33,.135],[-41.74,42.4,2.5,3.2,.184],[-32,44.04,2.7,3.87,-.14],[-21.8,39.2,2.39,3.26,.256]]:[[22.67,23.23,5.93,8.17,.241],[11.07,36.82,2.53,3.81,-.461],[21.16,42.17,2.52,3.22,.021],[32.48,38.31,2.4,3.37,.168]];e("\u524D\u4F38\u7684\u7ED2\u811A",{...Cs,pile:(_,d,u)=>{if(u<55)return 5.74;let y=3;for(let[x,v,A,T,C]of f){let L=_-x,S=d-v,b=(L*ht(C)-S*rt(C))/(A+1.7),R=(S*ht(C)+L*rt(C))/(T+1.64);y=xe(y,b*b+R*R)}return .55+6.81*Dt((y-.585)*1.16)},density:3.78,thick:.56,napDir:4},81,64,(_,d)=>{let u=$t*d;return c(rt(u)*ht(_),rt(u)*rt(_),ht(u))},!0),t("\u88D9\u5E95\u63A5\u817F",{...Cs,pile:3.66},[a*.87,37.62,14.7],[25,23.04,25],[0,0,0],31);for(let[_,d,u,y,x]of f){let v=(A,T,C=0)=>{let L=(1+rt(A)*.061)*T*u*$n(ht(A),.932),S=y*T*$n(rt(A),.937),b=_+L*ht(x)+S*rt(x),R=d+S*ht(x)-L*rt(x);return[b,R,h(b,R)+.27+.433*(1-T*T)+C]};e("\u8DB3\u5E95\u7EE3\u9762",{color:"e4c5d0",weave:2,sheen:.24,weight:60},48,9,(A,T)=>v(A,T),!0),n("\u7C89\u8272\u5BC6\u9501\u8FB9",{color:"f1c7d0",weave:4,sheen:.26},We(58,A=>v(A,1,.12)),u>5?.676:.324,!0,63,6)}let m=Ue(r?[[-45,97,-5],[-60,96,5],[-72.5,89,16.74],[-79,84.51,28.61],[-81.33,80.69,37.98],[-82.15,79.02,41.59]]:[[42,97,-10],[58.1,95,-1.6],[69.03,87.79,8.51],[73.92,79.67,18.14],[75.7,76,26.04],[76.08,74.19,31.64]]),p=Ue([[4.28,5.07,0],[14.02,14.27,0],[16.43,17.39,0],[16.4,16.88,0],[10.67,11.44,0],[0,0,0]]);e("\u5F2F\u66F2\u7ED2\u624B\u4E0E\u624B\u8155",{...Cs,pile:(_,d,u)=>{let y=(_+82)*.79+(d-78)*.61;return r&&u>31?1+5.14*Dt((fe(y)-2.2)/5):6.34},fall:.71},55,51,(_,d)=>{let u=m(d),y=Jn(s*.865*(1-d),-.422,1).normalize(),x=Jn(0,1,0).cross(y).normalize(),v=y.clone().cross(x),A=p(d);return u.addScaledVector(x,A.x*ht(_)).addScaledVector(v,A.y*rt(_)).toArray()})}}function u0(i){let{ell:t,pipe:e,sheet:n}=i,s=Ue([[-81.9,76.94,39.91],[-83.84,81.72,41.6],[-90.55,91.56,43.34],[-109.34,112.36,55.84],[-124.18,127.61,62.19]]),r=(d,u)=>{let y=s(xe(1,d+.001)).sub(s(jt(0,d-.001))).normalize(),x=Jn(y.y,-y.x,0).normalize(),v=y.clone().cross(x);return s(d).addScaledVector(x,3.01*ht(u)).addScaledVector(v,1.97*rt(u)).toArray()};n("\u94F6\u7070\u7EC7\u5E26\u6756\u8EAB",vh,40,80,(d,u)=>r(u,d));for(let d of[-1,1]){let u=-$t/2+d*.72;e("\u538B\u7F1D\u6697\u7EBF",{color:"847e87"},Kn(91,y=>r(y,u)),.276,!1,96,5),e("\u94F6\u8272\u660E\u7EBF",{color:"e7e4e3",metal:.29,weave:4},Kn(91,y=>r(y,u+.099)),.244,!1,96,5)}t("\u6756\u67C4\u5706\u5934",vh,s(0).toArray(),[2.99,3.44,2.04],[.11,.25,.39],24);let a={color:"f5b5c5",sheen:.58,weave:6,veil:.16,pile:.76,density:2.89,thick:.24},o=[[0,7.27],[2.93,10.46],[6.73,12.16],[11.41,11.51],[14.69,8.75],[16.03,4.84],[15.21,.09],[12.61,-4.64],[8.34,-9.21],[3.64,-13.08],[0,-15.17]],c=Ue(o.concat(o.slice(1,-1).reverse().map(([d,u])=>[-d,u])).map(([d,u])=>[d,u,0]),!0,.44),h=.484,f=.819,l=Jn(-rt(h)*ht(f),ht(h),-rt(h)*rt(f)),m=Jn(ht(h)*ht(f),rt(h),ht(h)*rt(f)),p=m.clone().cross(l).normalize(),g=s(1);function _(d,u){let y=c(d/dn),x=rt($t*u),v=y.x*x,A=y.y*x,T=he(-((v/3.14)**2))*Dt((A-1.55)/6.7),C=7.45*ht($t*u)*(1+.104*he(-(((fe(v)-6.4)/4.08)**2+((A-4.2)/4.7)**2))-.29*T);return[...g.clone().addScaledVector(l,15.17+A).addScaledVector(m,v).addScaledVector(p,C).toArray(),Pe(oe("ffd8e4"),oe("eba3be"),.23+.4*x**3+.18*T)]}n("\u586B\u68C9\u7EC7\u7EB9\u7231\u5FC3",a,144,56,_,!0),e("\u7231\u5FC3\u5408\u7F1D",{color:"e49fb5",sheen:.34,weave:6},We(168,d=>_(d,.5).slice(0,3)),.244,!0,168,7),t("\u4E1D\u5E26\u7ED3",{color:"efbdce",weave:1},g.toArray(),[3.21,2.54,3.27],[0,0,h],25);for(let d of[-1,1]){let u=Ue([[-124.18+d*.5,126.7,62.19],[-121.89+d*.5,105.72,58.8],[-120.9+d*.53,80.57,59.47],[-121.64+d*1.51,67,60.1],[-123.41+d*5.61,48.27,59.73],[-124.51+d*9.19,34.26,61.16]]),y=(v,A)=>{let T=u(A),C=.145+d*.28*ht(7*A-.57);return[T.x+2.07*v*ht(C),T.y+v*(A*A*d*.65-.11),T.z+v*2.07*rt(C)+.16*v*v]},x={color:"f7c8db",sheen:.41,weave:1,veil:.51};n("\u5782\u4E0B\u7684\u7F0E\u5E26",x,8,67,(v,A)=>y(v/$t-1,A),!1,!1);for(let v of[-1,1])e("\u7F0E\u5E26\u538B\u8FB9",{...x,color:"e9bacc"},Kn(70,A=>y(v,A)),.118,!1,72,4)}}function Sh(i){let t=ht(i),e=Dt((t+.183)/.909),n=16.46+.85*ht(6*i)+.58*ht(10*i)+.38*ht(4*i);return Zt(n,47.19-2.02*ht(8*i)+.75*ht(12*i)-1.44*ht(4*i),e)+1.84*e*rt(6*i)**2-2.18*he(-(((fe(rt(i))-.786)/.156)**2))*Dt((t-.15)/.24)}function ns(i,t){let e=ht(i),n=rt(i),s=es((96.4-t)/(96.4-Sh(i))),r=(.82*ht(10*i)+.46*ht(14*i)+.19*ht(18*i))*(2.24-1.03*s)+.44*ht(6*i),a=(6.4*he(-(((n+.255+.08*s)/.146)**2))+6.1*he(-(((n-.265)/.135)**2))+2.26*he(-((n/.46)**2)))*(1-s)**2,o=5.48*Dt((e-.35)/.41)*(1-s)**2,c=a+o+45.31+42.12*s+2.42*rt($t*s)+r+2.78*s*s+1.74*ht(6*i)*s+.9*ht(16*i)*s,h=44.2+4.57*n*n+(12.69+12.92*n*n)*s+4.05*rt($t*s)-2.18*Dt((s-.79)/.21),l=1.91*(ht(10*i+.49*rt(4*i)+.4*s*rt(2*i))+.68*ht(14*i-1.44*rt(2*i))+.48*ht(6*i))*(1-s)**1.63+1.1*ht(8*i)*(1-s)**2,m=ht(6*i+1.74*s*rt(2*i))+.37*ht(12*i-.5*rt(4*i)),p=h+l+(1.21+.7*n*n)*m*rt(s*$t)+2.93*n**4*Dt((.65-e)/.65)*rt(s*$t),g=Dt((e+.013)/.804),_=(1.85*ht(12*i+1.73*s*rt(2*i))+.73*ht(8*i))*rt($t*s),d=he(-(((e-.35)/.365)**2)),u=he(-(((e+.22)/.377)**2)),y=4.41*d*(1-(1-s)**3)+1.84*u*rt(2*$t*s-2.21)*rt($t*s),x=u*Dt((s-.39)/.44)*1.72*rt(11.21*s+2.2*e),v=2.46*(ht(10*i-.44*rt(4*i)+s*1.33*rt(2*i))+.21*ht(22*i))*s*g;return Zt(p,c+_,g)+y+x+v}var pc=i=>Dt((.092-ht(i))/.61);function f0(i,t,e){let n=pc(i),s=1-.37*n,r=rt(i),a=ht(i),o=e===0?1.94:0,c=e===0?4.73+1.17*ht(8*i):0,h=Dt((a-.396)/.51),f=(9.76*he(-(((r+.341)/.223)**2))-4.1*he(-(((r-.294)/.32)**2)))*h,l=Sh(i)+c*(1-n)+(e===0?.49:1)*f,m=e===0?0:(1-n)*(1.55+.7*ht(12*i)+.51*ht(20*i)+.88*rt(i*7)*h);if(t<=s){let L=Zt(96.4,l,t/s),S=i0(t/s,3),b=e===0?0:3.84*h*he(-(((r+.352*t)/.21)**2))*rt($t*t);return[ns(i,L)-o+S*m+b,L]}let p=(t-s)/.37,g=xe(1,p/.61),_=ns(i,l)-o+m,d=e===0?1.19-.263*Dt((t-.955)/.045):.234,u=44.2+1.1*ht(4*i)+.39*ht(8*i)-.26*o,y=9.96-.89*ht(4*i)+.45*rt(6*i)**2+1.06*o,x=1-g,v=x*x*x*_+3*x*x*g*(_-.61)+3*x*g*g*(u+7.1)+g*g*g*u,A=Dt((p-.61)/.39),T=v-(u-y)*A,C=d+(l-d)*x*x*(1-.27*g)+(.48+.22*ht(8*i))*rt($t*g)**2;return[T,C]}function wh(i){let s=new Float32Array(133225).fill(150);for(let{geometry:r,mesh:a}of i){if(!/头巾|脸颊|花边网纱|蕾丝/.test(a.name))continue;let o=r.attributes.position.array,c=r.index.array;for(let h=0;h<c.length;h+=3){let f=3*c[h],l=3*c[h+1],m=3*c[h+2];if(xe(o[f+1],o[l+1],o[m+1])>134)continue;let p=182+2*o[f],g=182+2*o[f+2],_=2*(o[l]-o[f]),d=2*(o[l+2]-o[f+2]),u=2*(o[m]-o[f]),y=2*(o[m+2]-o[f+2]),x=_*y-d*u;if(fe(x)<1e-7)continue;let v=xe(364,Math.floor(g+jt(0,d,y))),A=xe(364,Math.floor(p+jt(0,_,u)));for(let T=jt(0,Math.ceil(g+xe(0,d,y)));T<=v;T++)for(let C=jt(0,Math.ceil(p+xe(0,_,u)));C<=A;C++){let L=((C-p)*y-(T-g)*u)/x,S=((T-g)*_-(C-p)*d)/x;if(L<0||S<0||L+S>1)continue;let b=C+365*T;s[b]=xe(s[b],o[f+1]*(1-L-S)+o[l+1]*L+o[m+1]*S)}}}return(r,a,o=0)=>{let c=182+r*2,h=182+a*2,f=Math.floor(c),l=Math.floor(h),m=f+365*l;if(f<=o||l<=o||f+o>=363||l+o>=363)return 146;if(!o)return Zt(Zt(s[m],s[m+1],c-f),Zt(s[m+365],s[m+365+1],c-f),h-l);let p=145;for(let g=-o;g<=o;g++)for(let _=-o;_<=o;_++)p=xe(p,s[m+g*365+_]);return p}}var Br=59.35,_c=8.15,mc=.161,Eh=.28,Th=50.6,Hr=Math.atan(Eh),Rs=(_c-mc)/(1-rt(Hr)),zr=Rs*($t/2-Hr),Is=Th+Rs*ht(Hr),Ah=Object.freeze({width:25.7,start:Is,end:Is+13.2}),kr=Br-_c,xh=kr+zr+Ah.end-Is;function dc(i){if(i<=kr){let e=Br-i,n=c=>59.356-.00265*(c-47)**2-xi(c);if(e>=32)return[e,n(e)];let s=32-_c,r=(32-e)/s,a=(n(31.99)-n(32.01))/.02,o=Zt(n(32),Th,Dt(r))+s*r*(1-r)*((1-r)*a-r*Eh);return[e,o]}let t=i-kr;if(t<=zr){let e=Hr+t/Rs;return[mc+Rs*(1-rt(e)),Is-Rs*ht(e)]}return[mc,Is+t-zr]}function d0(i){let{sheet:t,ell:e,pipe:n}=i,s=wh(i.pieces);t("\u6536\u8170\u5750\u8EAB",{...Cs,density:2.1,pile:(P,B,D)=>(2.73-2.22*Dt((B-33)/16))*Dt((B-1.29)/9)},90,62,(P,B)=>{let D=$t*B,Y=49.11+49.07*ht(D),Q=46.92*rt(D)*(1-.079*ht(D))+.84*rt(D),I=Q*rt(P)*.912-5.56,O=1.209+jt(0,Y-10.67)*Dt((Y-10.67)/14)+9.461*Dt((Y-10.67)/20);return[Q*ht(P),O,I]}),t("\u8D34\u9888\u6697\u7F1D",vi,420,12,(P,B)=>{let D=Zt(30.4,ns(P,96.4)-1.94,B),Y=D*rt(P),Q=D*ht(P);return[Y,Zt(s(Y,Q)+.06,96.4,B),Q]},!0),t("\u9886\u5185\u8FDE\u63A5",vi,208,12,(P,B)=>{let D=30.4*rt(B*$t*.5),Y=D*rt(P),Q=D*ht(P);return[Y,s(Y,Q)+.06,Q]},!0);let a=oe("ffdae5"),o=oe("fff9f3"),c=["84cdf4","9fdcef","b3eadc","addbea","deb0da","bfaae6","d4c3f6","f8cedf","ffacc3","ffcbbb","f8e1b0","b8ebce","9adeda"].map(oe);function h(P,B){let D=rt(P),Y=ht(P),Q=es(.5+.49*D+.025*rt(6*P-.63*B)*Y+.018*B)*12,I=xe(11,Math.floor(Q)),O=Pe(c[I],c[I+1],Dt(Q-I)),et=Pe(oe("b6c6fa"),oe("f7b5ce"),.5+.5*ht(4*P-.55*rt(2*P)*B));return Pe(Pe(O,et,Dt((.21-Y)/.88)),o,.113+.269*Dt((B-.26)/.72))}function f(P,B){let D=he(-(((rt(P)+.304+.14*B)/.128)**2)),Y=he(-(((rt(P)-.426-.08*B)/.124)**2));return 1-.11*(1-B)**3-.183*(D+.82*Y)*Dt((ht(P)-.31)/.46)*(1-B)**1.66}let l=(P,B,D)=>{let[Y,Q]=f0(P,B,D),I=xe(1,B/(1-.37*pc(P))),O=he(-(((ht(P)+.06)/.32)**2+((Q-22+8*rt(4*P))/6.1)**2)),et=1-.206*Dt((14-Q)/14)-.076*pc(P)*he(-(((Q-13.6)/8.34)**2))-.079*O,ct=D===0?a:h(P,I);return[Y*rt(P),Q,Y*ht(P),ct.map(pt=>pt*et*f(P,I))]};t("\u6D45\u7C89\u5185\u88D9",{color:"ffdae5",weave:1,veil:.22,sheen:.245},384,100,(P,B)=>l(P,B,0),!0),t("\u5916\u5C42\u5F69\u8272\u8584\u7EB1",{color:"fff9fd",weave:7,sheen:.22,alpha:.592,order:3,veil:.49},384,100,(P,B)=>l(P,B,1),!0);for(let P of[0,1])n(P?"\u8584\u7EB1\u9501\u8FB9":"\u7F0E\u88D9\u9501\u8FB9",P?{color:"fffafe",alpha:.38,order:4,veil:.34}:{color:"f8ccd9",weave:1,veil:.18,sheen:.24},We(576,D=>l(D,1,P).slice(0,3)),P?.088:.206,!0,576,6);let m=Ue([[-56,97,7],[-57,98,17],[-56,101,28],[-53,104,35],[-49,101,38],[-46,98,43],[-40,96.2,46],[-33,95.8,51],[-27,97,55],[-16.6,103.6,59],[-16.5,106,60],[-18.9,111.8,62],[-15.1,112.9,64],[-9.4,114.1,65],[-5.9,112.4,65],[-4.9,109.3,64],[-8.6,104.9,62],[-13.7,102.2,61],[-11,96.6,62],[-3.1,95.4,65],[4,94.4,66],[11,91.3,66],[17.5,92.8,65],[20.5,96.6,62],[17.8,102.3,59],[11.2,104.4,63],[8.2,110.7,65],[14.4,112.6,64],[21.5,113.6,63],[22.1,105.7,61],[26.4,98.2,57],[32,95.2,54],[36,94.9,50],[43,96.2,46],[47.6,100,44],[49.5,103.1,39],[54,102,31],[56,98,20],[56.6,96,9]],!1,.49),p=(P,B)=>{let D=Math.atan2(rt(P),ht(P)),Y=fe(D),Q=1-Dt((Y-1.06)/.42),I=9*P+.44*rt(3*P+.13),O=rt($t*B),et=ns(P,96.4),ct=jt(et+6.1,54.8+2.51*rt(I)),pt=95.37+4.06*ht(I)+.86*ht(2*I+.15),xt=m(es((D+1.48)/2.96)),Mt=Zt(et,ct,B)+O*(.87+.44*rt(I)),Rt=Zt(96.4,pt,B*B)+(2.96+.72*ht(I))*O,Et=es((B-.25)/.75),Nt=es(B/.25),U=Math.asin(xt.x/66.8),ut=1-Dt((Y-.46)/.5),gt=Zt(D+.053*B*rt(I+.21),Zt(D,U,(.58-.19*ut)*Et+(.42+.19*ut)*Dt((Et-.76)/.24)),Q),ft=1-Dt((fe(gt)-.91)/.51),lt=Zt(et,57.96,Nt),Ct=Zt(lt,66.8,Et),mt=he(-(((fe(gt)-.83)/.248)**2)),w=96.4+3.08*Nt+(11.54+1.35*rt(I-.54)-1.65*mt)*Dt((Et-.065)/.508),M=Zt(w,xt.y,Dt((Et-.582)/.418)),k=Zt(Rt,M,ft),j=Zt(Mt,Ct,ft)+ft*.228*(k-103)*Dt((Et-.41)/.59),tt=.058*(Math.hypot(xt.x,xt.z)-64)*Dt((Et-.47)/.53)*Q,K=j*rt(gt),St=j*ht(gt)+Dt((ht(gt)-.12)/.49)*Dt(Et/.57)*(1.9+5.28*he(-(((fe(K)-46)/16.1)**2)))+tt,_t=xe(s(K,St)-1.84,s(K,St,7)-2.12),vt=xe(k,_t)-.22*O*he(-fe(_t-k)*.83),V=.5+.5*ht(D*13-.17),z=Zt(.41,.55+.415*rt(D*4.1-.51),ft),ot=Pe(oe("f4f0fc"),oe("fff5ef"),z),yt=Pe(Pe(a,h(P,0),.48),ot,.29),wt=Pe(yt,ot,Dt((Et-.06)/.54)),bt=Dt((Et-.52)/.42),Vt=(1-Dt((fe(xt.x)-8)/13))*he(-(((xt.y-111.5)/2.02)**2)),Ft=1.006-.032*(1-B)-.029*V*(1-B)-.025*ht(B*$t*2)-.105*bt*Vt;return[K,vt,St,wt.map(Jt=>Ft*Jt)]};t("\u72EC\u7ACB\u8377\u53F6\u9886",{color:"fffaff",weave:1,veil:.33,sheen:.23},384,48,p,!0),n("\u8377\u53F6\u9886\u6298\u8FB9",{color:"fff8f7",weave:1,sheen:.22,veil:.42},We(768,P=>p(P,1).slice(0,3)),.138,!0,820,6);let g=new Float32Array(241*241);for(let{mesh:P,geometry:B}of i.pieces){if(!/荷叶领/.test(P.name))continue;let D=B.attributes.position;for(let Y=0;Y<D.count;Y++){let Q=120+Math.floor(D.getX(Y)),I=D.getY(Y),O=120+Math.floor(D.getZ(Y)+xi(I));for(let et=-2;et<=2;et++)for(let ct=-2;ct<=2;ct++){let pt=(O+et)*241+Q+ct;g[pt]=jt(g[pt],I)}}}for(let{mesh:P,style:B}of i.pieces)/头巾|脸颊/.test(P.name)&&(B.ruff=(D,Y)=>g[(120+Math.floor(Y))*241+120+Math.floor(D)]||0);let _=(P,B,D=0)=>{let Y=ns(P,B);return(Q,I,O=0)=>{let et=P+(ht(D)*Q-rt(D)*I)/Y,ct=B+rt(D)*Q+ht(D)*I,pt=ns(et,ct)+.34+O;return[pt*rt(et),ct,pt*ht(et)]}};function d(P,B,D,Y){let Q=_(P,B,Y),I=Pe(oe(D),oe("fff7f5"),.24);for(let O=0;O<5;O++){let et=O*dn/5,ct=(pt,xt)=>{let Mt=4.28+xt*ht(pt)*4.2,Rt=xt*rt(pt)*(3.44+.49*xt*ht(pt)),Et=1.44+.74*ht(O+.8)+1.15*xt*xt+.36*rt(2*pt)*xt;return[...Q(Rt*ht(et)+Mt*rt(et),Mt*ht(et)-Rt*rt(et),Et),Pe(oe(D),I,xt*xt)]};t("\u82B1\u6735\u7684\u4E1D\u7EF8\u82B1\u74E3",{color:D,veil:.25,weave:1,sheen:.34},38,9,ct),n("\u82B1\u74E3\u5377\u8FB9",{color:I,weave:1,veil:.11},We(45,pt=>ct(pt,1).slice(0,3)),.176,!0,49,4)}e("\u7EE3\u82B1\u4E2D\u5FC3",vi,Q(0,0,2.63),[1.89,1.74,1.88],[0,0,0],24),n("\u82B1\u5FC3\u4E1D\u7EBF",vi,[Q(-1.49,0,.04),Q(-.54,0,3.81),Q(1.09,.15,3.5),Q(1.26,.19,0)],.334,!1,20)}d(-.675,86.51,"8cbfea",-.24),d(.525,83.9,"fba6be",.29);function u(P,B,D,Y){let Q=_(P,B,D),I={color:"fffcf7",sheen:.46,veil:.63,weave:1};for(let O of[-1,1]){let et=(pt,xt)=>{let Mt=xt*$t,Rt=O*(1.06+10.63*rt(Mt)),Et=2.81+2.03*ht(Mt)+.57*rt(2*Mt)+.25*pt,Nt=.4+3.36*rt(Mt)**2+pt*(1.23+1.15*rt(Mt))+2.2*ht(Mt)*rt(Mt);return Q(Y*Rt,Y*Nt,Et*Y)},ct=(pt,xt)=>{let Mt=xt-.048*(1-fe(pt))*xt**6,Rt=O*(1.04+Mt*13.36+1.16*rt(3.8*Mt))+pt*1.41,Et=-(P===.054?O===1?2.24:4.94:O===1?9.85:7.72)*Mt+1.24*rt(Mt*5)+O*pt*1.13;return Q(Y*Rt,Y*Et,Y*(1.79+.97*rt(5*Mt)+.23*pt*rt(8*xt)))};for(let[pt,xt]of[["\u7A84\u7F0E\u8774\u8776\u7ED3\u73AF",et],["\u957F\u98D8\u5E26",ct]]){t(pt,I,12,36,(Mt,Rt)=>xt(Mt/$t-1,Rt),!1,!1);for(let Mt of[-1,1])n("\u7F0E\u5E26\u5305\u8FB9",{...I,color:"fcedef"},Kn(40,Rt=>xt(Mt,Rt)),.116,!1,43,5)}}e("\u7F0E\u7ED3\u4E2D\u5FC3",I,Q(0,0,2.72),[2.23*Y,1.93*Y,2.1*Y],[0,P,D],26)}u(.054,80.25,-.237,.912),u(-.985,61.2,-.43,.984),u(.997,60.48,.37,.955);let y=(P,B)=>[(397-P)*.573,(550.4-B)*.553+2.1],x=new Float32Array(165*141);for(let{mesh:P,geometry:B}of i.pieces){if(!/头巾|荷叶领|外层彩色薄纱/.test(P.name))continue;let D=B.attributes.position.array;for(let Y=0;Y<D.length;Y+=3){let Q=Math.round(D[Y])+82,I=Math.round(D[Y+1]),O=-D[Y+2];if(!(I>128||Q>159||Q<5||O<0))for(let et=-3;et<=3;et++)for(let ct=-3;ct<=3;ct++){let pt=(I+et)*165+Q+ct;x[pt]=jt(x[pt]||0,O-.18*(ct*ct+et*et))}}}let v=x.slice();for(let P=0;P<12;P++){let B=v.slice();for(let D=166;D<v.length-166;D++)B[D]=jt(x[D]-.42,(v[D]*2+v[D-1]+v[D+1]+v[D-165]+v[D+165])/6);v=B}let A=(P,B)=>{P=fe(P);let D=Math.floor(P),Y=Math.floor(B),Q=82+D+Y*165,I=Zt(Zt(v[Q],v[Q+1],P-D),Zt(v[Q+165],v[Q+166],P-D),B-Y),O=Q-2*D,et=Zt(Zt(v[O],v[O-1],P-D),Zt(v[O+165],v[O+164],P-D),B-Y);return jt(I,et,58.43-.00265*(B-47)**2-.00393*P*P)},T=(P,B,D=0)=>{let[Y,Q]=y(P,B);return[Y,Q,-A(Y,Q)-D]},C={color:"cbbdad",weave:4,shimmer:.85,metal:.4},L=[{lower:!0,centre:[359,482],edge:[[391,438],[375,448],[358,457],[341,464],[335,477],[337,492],[345,507],[357,516],[367,510],[377,493],[384,469]]},{lower:!1,centre:[339,421],edge:[[391,438],[375,415],[354,398],[330,386],[309,381],[301,383],[299,391],[303,407],[309,423],[314,436],[322,452],[331,463],[341,464],[358,457],[375,448]]}];for(let{edge:P,centre:B,lower:D}of L)for(let Y of[-1,1]){let Q=([Rt,Et])=>[397+Y*(397-Rt),Et],I=P.map(Q),O=Q(B),et=Ue(I.map(([Rt,Et])=>[Rt,Et,0]),!0,.44),ct=D?Ue(L[1].edge.map(Q).map(([Rt,Et])=>[Rt,Et,0]),!0,.44):null,pt=(Rt,Et,Nt,U)=>{let ut=fe(Rt-397)/103,gt=Zt(2.56+.81*ut**2,4.76+1.18*ut**2,U)+1.17*(1-Nt*Nt)+.23*rt(Et*.11+ut*6.52);return T(Rt,Et,gt)},xt=(Rt,Et)=>{let Nt=Rt/dn*I.length,U=D&&Nt<=3?ct(1-Nt/15):et(Rt/dn),ut=D?Dt((Et-.54)/.46)*(1-Dt(xe(jt(0,Nt-3),I.length-Nt)/1.27)):1,gt=Zt(O[0],U.x,Et),ft=Zt(O[1],U.y,Et),lt=Pe(oe("e9c2db"),oe("abdcbf"),.52+.417*ht(.085*ft+.03*fe(gt-397)));return[...pt(gt,ft,Et,ut),lt]};t("\u540E\u80CC\u73E0\u5149\u7EB1\u7FFC",{color:"fae7f6",weave:5,alpha:D?.689:.72,order:7+(D?0:1),sheen:.53,shimmer:.94},I.length*12,26,xt);let Mt=D?Kn(112,Rt=>xt(dn*(3+8*Rt)/11,1).slice(0,3)):We(180,Rt=>xt(Rt,1).slice(0,3));n("\u80CC\u7FFC\u523A\u7EE3\u8FB9",C,Mt,.923,!D,D?124:181,8)}let S=P=>Zt(5.2,Ah.width*.5,Dt(P/10.7)),b=(P,B,D=1,Y=0)=>{let Q=B*xh,I=S(Q)*P,[O,et]=dc(Q),ct=1-Dt((Q-6.4)/30.25),pt=(.156+.19*ct)*ht(2.28*$t*P+.29)+.105*ht($t*P-.52)+.045*ct*ht(4.56*$t*P+.41),xt=he(-(((fe(P)-.94)/.06)**2)),Mt=Dt((Q-kr+6)/(zr+6)),Rt=Dt((Q-xh+6.7)/6.7),Et=.092*P*P+.086*xt+.068*(1-ht(2*$t*P)),Nt=dc(jt(0,Q-.05)),U=dc(Q+.05),ut=U[0]-Nt[0],gt=U[1]-Nt[1],ft=Math.hypot(ut,gt),Ct=(.43+.73*Dt((Q-22)/19)+.27*Rt)*(1-.28*P**4),mt=Ct*(D-.43*(1-Mt)),w=O+Mt*Et+Rt*(.056+.33*P**8)+mt*gt/ft,k=-(et+(1-Mt)*(pt+.063*xt-.00413*I*I)-Rt*(.58*P*P+1.06*P**8+.64*D)-mt*ut/ft)-xi(w),j=Pe(oe("d2e6df"),oe("f2eee9"),.26+.28*P*P+.09*ht($t*P-.48)),tt=(.984+.103*pt-.127*(1-Dt((Q-6.7)/10.9))-.084*fe(P)**14-.027*Rt+.022*xt)*(.89+.11*D+.036*Y);return[I+Y*P*Ct*.5,w,k,j.map(K=>K*tt)]},R={color:"e8efeb",weave:8,veil:.31,sheen:.18},$={color:"d2d9d0",weave:1,sheen:.14,veil:.34};for(let P of[0,1])t(P?"\u80CC\u8776\u957F\u4E1D\u5E26":"\u4E1D\u5E26\u91CC\u5C42",R,48,164,(B,D)=>b(B/$t-1,D,P),!P,!1),n(P?"\u4E1D\u5E26\u5377\u811A":"\u4E1D\u5E26\u5185\u5507",$,Kn(58,B=>b(2*B-1,1,P).slice(0,3)),.126,!1,64,8);for(let P of[-1,1])t("\u4E1D\u5E26\u7EC7\u8FB9",$,12,164,(B,D)=>b(P,D,.5-.5*ht(B*.5),rt(B*.5)),P<0,!1);for(let{mesh:P,geometry:B}of i.pieces){if(!/外层彩色薄纱|浅粉内裙/.test(P.name))continue;let{position:D,tint:Y}=B.attributes;for(let Q=0;Q<D.count;Q++){let I=D.getX(Q),O=D.getY(Q);if(D.getZ(Q)>-32||O>Br||fe(I)>24)continue;let et=Dt((32-O)/28),ct=2.52+5.23*et,pt=fe(I+.73+.8*et)-S(Br-O),xt=1-(.135-.109*et)*(1-Dt(.5+pt/(ct*2)));Y.setXYZ(Q,Y.getX(Q)*xt,Y.getY(Q)*xt,Y.getZ(Q)*xt)}}let N=T(397,442,6.36),[Z,J,G]=N;e("\u73E0\u6263\u4E0B\u7684\u675F\u8936",Mh,[Z,J,G+4.06],[10.83,7.21,5.67],[0,0,0],38);let st=Ue([[0,8.04,0],[4.38,10.91,0],[10.25,10.45,0],[14.04,6.75,0],[14.52,2.26,0],[12.04,-3.41,0],[5.2,-9.77,0],[0,-12.02,0],[-5.21,-9.77,0],[-12.04,-3.41,0],[-14.52,2.26,0],[-14.04,6.75,0],[-10.25,10.45,0],[-4.38,10.91,0]],!0,.418),H=(P,B)=>{let D=st(P/dn),Y=rt(B*$t),Q=D.x*Y,I=D.y*Y;return[Z+Q,J+I,G-4.74*ht($t*B)+.156*I]};t("\u5FC3\u5F62\u7C89\u73E0",{color:"ffbdcf",sheen:.77,metal:.1,glass:1.04},142,48,H,!0),n("\u73E0\u6263\u9576\u8FB9",{color:"fae4d9",metal:.36},We(148,P=>H(P,.5)),.75,!0,158,8),n("\u5FC3\u5F62\u73E0\u8FB9",{color:"fbd1dc",glass:.71,sheen:.53},We(149,P=>H(P,.358)),.76,!0,161,8)}var xi=i=>13.7*Dt((109-i)/79)-6.8*Dt((i-64)/87);function p0(i){for(let{geometry:t,style:e}of i){let{position:n,normal:s}=t.attributes;if(typeof e.pile=="function"){let r=e.pile;e.pile=(a,o,c)=>r(a,o,c-xi(o))}for(let r=0;r<n.count;r++){let a=n.getY(r),o=s.getX(r),c=s.getZ(r),h=(xi(a+.005)-xi(a-.005))*100;n.setZ(r,n.getZ(r)+xi(a));let f=s.getY(r)-c*h,l=Math.hypot(o,f,c)||1;s.setXYZ(r,o/l,f/l,c/l)}t.computeBoundingSphere()}}function Ch(i=1){let t=_h();o0(t);let e=t.pieces.length;a0(t);for(let s of t.pieces.slice(e))s.geometry.translate(0,2.12,-16.72);c0(t),h0(t),u0(t),r0(t.pieces),d0(t),p0(t.pieces),l0(t.pieces);let n=wh(t.pieces);for(let{mesh:s,geometry:r}of t.pieces)if(/贴颈暗缝|领内连接/.test(s.name)){let a=r.attributes.position;for(let o=0;o<a.count&&!(s.name==="\u8D34\u9888\u6697\u7F1D"&&o>=420);o++)a.setY(o,n(a.getX(o),a.getZ(o))+.06);r.computeVertexNormals()}return t.finish(i)}ph(()=>{let i=new br({canvas:document.querySelector(".volume"),alpha:!0,antialias:!0,powerPreference:"high-performance"});return i.setClearColor(0,0),{renderer:i,model:Ch(matchMedia("(pointer:coarse)").matches?.5:.81)}});})();
