(()=>{var $a="170";var wh=0,bc=1,Eh=2;var El=1,Ah=2,An=3,Zn=0,Ge=1,je=2,qn=0,Vi=1,Sc=2,wc=3,Ec=4,Th=5,ui=100,Ch=101,Rh=102,Ph=103,Ih=104,Lh=200,Dh=201,Uh=202,Nh=203,To=204,Co=205,Fh=206,Oh=207,Bh=208,zh=209,kh=210,Vh=211,Hh=212,Gh=213,Wh=214,Ro=0,Po=1,Io=2,Xi=3,Lo=4,Do=5,Uo=6,No=7,Al=0,Xh=1,qh=2,Yn=0,Yh=1,Zh=2,$h=3,Jh=4,Kh=5,Qh=6,jh=7;var Tl=300,qi=301,Yi=302,Fo=303,Oo=304,Ur=306,Bo=1e3,pi=1001,zo=1002,ln=1003,tu=1004;var Bs=1005;var Ze=1006,Yr=1007;var mi=1008,Cl=1008,In=1009,Rl=1010,Pl=1011,Ms=1012,Ja=1013,gi=1014,Cn=1015,Es=1016,Ka=1017,Qa=1018,Zi=1020,Il=35902,Ll=1021,Dl=1022,an=1023,Ul=1024,Nl=1025,Hi=1026,$i=1027,Fl=1028,ja=1029,Ol=1030,tc=1031;var ec=1033,ar=33776,cr=33777,lr=33778,hr=33779,ko=35840,Vo=35841,Ho=35842,Go=35843,Wo=36196,Xo=37492,qo=37496,Yo=37808,Zo=37809,$o=37810,Jo=37811,Ko=37812,Qo=37813,jo=37814,ta=37815,ea=37816,na=37817,ia=37818,sa=37819,ra=37820,oa=37821,ur=36492,aa=36494,ca=36495,Bl=36283,la=36284,ha=36285,ua=36286;var fr=2300,fa=2301,Zr=2302,Ac=2400,Tc=2401,Cc=2402;var eu=3200,nu=3201;var iu=0,su=1,Xn="",Qe="srgb",ns="srgb-linear",Nr="linear",le="srgb";var Ai=7680;var Rc=519,ru=512,ou=513,au=514,zl=515,cu=516,lu=517,hu=518,uu=519,Pc=35044;var Ic="300 es",Rn=2e3,dr=2001,$n=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var $r=Math.PI/180,da=180/Math.PI;function As(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function Fe(i,t,e){return Math.max(t,Math.min(e,i))}function fu(i,t){return(i%t+t)%t}function Jr(i,t,e){return(1-e)*i+e*t}function us(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function He(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Yt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class i{constructor(t,e,n,s,r,o,a,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h)}set(t,e,n,s,r,o,a,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],c=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],b=s[1],_=s[4],v=s[7],I=s[2],T=s[5],w=s[8];return r[0]=o*x+a*b+l*I,r[3]=o*m+a*_+l*T,r[6]=o*p+a*v+l*w,r[1]=h*x+c*b+u*I,r[4]=h*m+c*_+u*T,r[7]=h*p+c*v+u*w,r[2]=d*x+f*b+g*I,r[5]=d*m+f*_+g*T,r[8]=d*p+f*v+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*a*h-n*r*c+n*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=c*o-a*h,d=a*l-c*r,f=h*r-o*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*h-c*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(c*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-h*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Kr.makeScale(t,e)),this}rotate(t){return this.premultiply(Kr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Kr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Kr=new Qt;function kl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function du(){let i=pr("canvas");return i.style.display="block",i}var Lc={};function gs(i){i in Lc||(Lc[i]=!0,console.warn(i))}function pu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function mu(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function gu(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ne={enabled:!0,workingColorSpace:ns,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===le&&(i.r=Pn(i.r),i.g=Pn(i.g),i.b=Pn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===le&&(i.r=Gi(i.r),i.g=Gi(i.g),i.b=Gi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xn?Nr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Pn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Dc=[.64,.33,.3,.6,.15,.06],Uc=[.2126,.7152,.0722],Nc=[.3127,.329],Fc=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oc=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[ns]:{primaries:Dc,whitePoint:Nc,transfer:Nr,toXYZ:Fc,fromXYZ:Oc,luminanceCoefficients:Uc,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:Dc,whitePoint:Nc,transfer:le,toXYZ:Fc,fromXYZ:Oc,luminanceCoefficients:Uc,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}});var Ti,pa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ti===void 0&&(Ti=pr("canvas")),Ti.width=t.width,Ti.height=t.height;let n=Ti.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ti}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=pr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pn(e[n]/255)*255):e[n]=Pn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xu=0,mr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=As(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Qr(s[o].image)):r.push(Qr(s[o]))}else r=Qr(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Qr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vu=0,$e=class i extends $n{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=pi,s=pi,r=Ze,o=mi,a=an,l=In,h=i.DEFAULT_ANISOTROPY,c=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=As(),this.name="",this.source=new mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bo:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bo:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=Tl;$e.DEFAULT_ANISOTROPY=1;var xe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(h+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(h+1)/2,v=(f+1)/2,I=(p+1)/2,T=(c+d)/4,w=(u+x)/4,A=(g+m)/4;return _>v&&_>I?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=T/n,r=w/n):v>I?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=A/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=w/r,s=A/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-c)*(d-c));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-x)/b,this.z=(d-c)/b,this.w=Math.acos((h+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ma=class extends $n{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new $e(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new mr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends ma{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},gr=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ga=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],h=n[s+1],c=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||h!==f||c!==g){let m=1-a,p=l*d+h*f+c*g+u*x,b=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let I=Math.sqrt(_),T=Math.atan2(I,p*b);m=Math.sin(m*T)/I,a=Math.sin(a*T)/I}let v=a*b;if(l=l*m+d*v,h=h*m+f*v,c=c*m+g*v,u=u*m+x*v,m===1-a){let I=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=I,h*=I,c*=I,u*=I}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],h=n[s+2],c=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+c*u+l*f-h*d,t[e+1]=l*g+c*d+h*u-a*f,t[e+2]=h*g+c*f+a*d-l*u,t[e+3]=c*g-a*u-l*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(n/2),c=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*c*u+h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u-d*f*g;break;case"YXZ":this._x=d*c*u+h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u+d*f*g;break;case"ZXY":this._x=d*c*u-h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u-d*f*g;break;case"ZYX":this._x=d*c*u-h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u+d*f*g;break;case"YZX":this._x=d*c*u+h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u-d*f*g;break;case"XZY":this._x=d*c*u-h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(c-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+h)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-h)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-n*h,this._z=r*c+o*h+n*l-s*a,this._w=o*c-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,a),u=Math.sin((1-e)*c)/h,d=Math.sin(e*c)/h;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*n),c=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*h+o*u-a*c,this.y=n+l*c+a*h-r*u,this.z=s+l*u+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return jr.copy(this).projectOnVector(t),this.sub(jr)}reflect(t){return this.sub(jr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jr=new V,Bc=new Jn,xi=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,sn):sn.fromBufferAttribute(r,o),sn.applyMatrix4(t.matrixWorld),this.expandByPoint(sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zs.copy(n.boundingBox)),zs.applyMatrix4(t.matrixWorld),this.union(zs)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,sn),sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fs),ks.subVectors(this.max,fs),Ci.subVectors(t.a,fs),Ri.subVectors(t.b,fs),Pi.subVectors(t.c,fs),zn.subVectors(Ri,Ci),kn.subVectors(Pi,Ri),si.subVectors(Ci,Pi);let e=[0,-zn.z,zn.y,0,-kn.z,kn.y,0,-si.z,si.y,zn.z,0,-zn.x,kn.z,0,-kn.x,si.z,0,-si.x,-zn.y,zn.x,0,-kn.y,kn.x,0,-si.y,si.x,0];return!to(e,Ci,Ri,Pi,ks)||(e=[1,0,0,0,1,0,0,0,1],!to(e,Ci,Ri,Pi,ks))?!1:(Vs.crossVectors(zn,kn),e=[Vs.x,Vs.y,Vs.z],to(e,Ci,Ri,Pi,ks))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Mn=[new V,new V,new V,new V,new V,new V,new V,new V],sn=new V,zs=new xi,Ci=new V,Ri=new V,Pi=new V,zn=new V,kn=new V,si=new V,fs=new V,ks=new V,Vs=new V,ri=new V;function to(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ri.fromArray(i,r);let a=s.x*Math.abs(ri.x)+s.y*Math.abs(ri.y)+s.z*Math.abs(ri.z),l=t.dot(ri),h=e.dot(ri),c=n.dot(ri);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var _u=new xi,ds=new V,eo=new V,bs=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):_u.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ds.subVectors(t,this.center);let e=ds.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ds,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(eo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ds.copy(t.center).add(eo)),this.expandByPoint(ds.copy(t.center).sub(eo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},bn=new V,no=new V,Hs=new V,Vn=new V,io=new V,Gs=new V,so=new V,xr=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bn.copy(this.origin).addScaledVector(this.direction,e),bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){no.copy(t).add(e).multiplyScalar(.5),Hs.copy(e).sub(t).normalize(),Vn.copy(this.origin).sub(no);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Hs),a=Vn.dot(this.direction),l=-Vn.dot(Hs),h=Vn.lengthSq(),c=Math.abs(1-o*o),u,d,f,g;if(c>0)if(u=o*l-a,d=o*a-l,g=r*c,u>=0)if(d>=-g)if(d<=g){let x=1/c;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+h}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+h):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(no).addScaledVector(Hs,d),f}intersectSphere(t,e){bn.subVectors(t.center,this.origin);let n=bn.dot(this.direction),s=bn.dot(bn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),c>=0?(r=(t.min.y-d.y)*c,o=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,o=(t.min.y-d.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bn)!==null}intersectTriangle(t,e,n,s,r){io.subVectors(e,t),Gs.subVectors(n,t),so.crossVectors(io,Gs);let o=this.direction.dot(so),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vn.subVectors(this.origin,t);let l=a*this.direction.dot(Gs.crossVectors(Vn,Gs));if(l<0)return null;let h=a*this.direction.dot(io.cross(Vn));if(h<0||l+h>o)return null;let c=-a*Vn.dot(so);return c<0?null:this.at(c/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class i{constructor(t,e,n,s,r,o,a,l,h,c,u,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h,c,u,d,f,g,x,m)}set(t,e,n,s,r,o,a,l,h,c,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=h,p[6]=c,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ii.setFromMatrixColumn(t,0).length(),r=1/Ii.setFromMatrixColumn(t,1).length(),o=1/Ii.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*c,f=o*u,g=a*c,x=a*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=f+g*h,e[5]=d-x*h,e[9]=-a*l,e[2]=x-d*h,e[6]=g+f*h,e[10]=o*l}else if(t.order==="YXZ"){let d=l*c,f=l*u,g=h*c,x=h*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*h,e[1]=o*u,e[5]=o*c,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*c,f=l*u,g=h*c,x=h*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*c,e[9]=x-d*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*c,f=o*u,g=a*c,x=a*u;e[0]=l*c,e[4]=g*h-f,e[8]=d*h+x,e[1]=l*u,e[5]=x*h+d,e[9]=f*h-g,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*h,g=a*l,x=a*h;e[0]=l*c,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*c,e[9]=-a*c,e[2]=-h*c,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*h,g=a*l,x=a*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+x,e[5]=o*c,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*c,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yu,t,Mu)}lookAt(t,e,n){let s=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),Hn.crossVectors(n,qe),Hn.lengthSq()===0&&(Math.abs(n.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),Hn.crossVectors(n,qe)),Hn.normalize(),Ws.crossVectors(qe,Hn),s[0]=Hn.x,s[4]=Ws.x,s[8]=qe.x,s[1]=Hn.y,s[5]=Ws.y,s[9]=qe.y,s[2]=Hn.z,s[6]=Ws.z,s[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],c=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],b=n[3],_=n[7],v=n[11],I=n[15],T=s[0],w=s[4],A=s[8],y=s[12],M=s[1],R=s[5],F=s[9],U=s[13],H=s[2],K=s[6],D=s[10],it=s[14],k=s[3],et=s[7],ct=s[11],gt=s[15];return r[0]=o*T+a*M+l*H+h*k,r[4]=o*w+a*R+l*K+h*et,r[8]=o*A+a*F+l*D+h*ct,r[12]=o*y+a*U+l*it+h*gt,r[1]=c*T+u*M+d*H+f*k,r[5]=c*w+u*R+d*K+f*et,r[9]=c*A+u*F+d*D+f*ct,r[13]=c*y+u*U+d*it+f*gt,r[2]=g*T+x*M+m*H+p*k,r[6]=g*w+x*R+m*K+p*et,r[10]=g*A+x*F+m*D+p*ct,r[14]=g*y+x*U+m*it+p*gt,r[3]=b*T+_*M+v*H+I*k,r[7]=b*w+_*R+v*K+I*et,r[11]=b*A+_*F+v*D+I*ct,r[15]=b*y+_*U+v*it+I*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*h*u-r*a*d+n*h*d+s*a*f-n*l*f)+x*(+e*l*f-e*h*d+r*o*d-s*o*f+s*h*c-r*l*c)+m*(+e*h*u-e*a*f-r*o*u+n*o*f+r*a*c-n*h*c)+p*(-s*a*c-e*l*u+e*a*d+s*o*u-n*o*d+n*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],b=u*m*h-x*d*h+x*l*f-a*m*f-u*l*p+a*d*p,_=g*d*h-c*m*h-g*l*f+o*m*f+c*l*p-o*d*p,v=c*x*h-g*u*h+g*a*f-o*x*f-c*a*p+o*u*p,I=g*u*l-c*x*l-g*a*d+o*x*d+c*a*m-o*u*m,T=e*b+n*_+s*v+r*I;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/T;return t[0]=b*w,t[1]=(x*d*r-u*m*r-x*s*f+n*m*f+u*s*p-n*d*p)*w,t[2]=(a*m*r-x*l*r+x*s*h-n*m*h-a*s*p+n*l*p)*w,t[3]=(u*l*r-a*d*r-u*s*h+n*d*h+a*s*f-n*l*f)*w,t[4]=_*w,t[5]=(c*m*r-g*d*r+g*s*f-e*m*f-c*s*p+e*d*p)*w,t[6]=(g*l*r-o*m*r-g*s*h+e*m*h+o*s*p-e*l*p)*w,t[7]=(o*d*r-c*l*r+c*s*h-e*d*h-o*s*f+e*l*f)*w,t[8]=v*w,t[9]=(g*u*r-c*x*r-g*n*f+e*x*f+c*n*p-e*u*p)*w,t[10]=(o*x*r-g*a*r+g*n*h-e*x*h-o*n*p+e*a*p)*w,t[11]=(c*a*r-o*u*r-c*n*h+e*u*h+o*n*f-e*a*f)*w,t[12]=I*w,t[13]=(c*x*s-g*u*s+g*n*d-e*x*d-c*n*m+e*u*m)*w,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*w,t[15]=(o*u*s-c*a*s+c*n*l-e*u*l-o*n*d+e*a*d)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,h=r*o,c=r*a;return this.set(h*o+n,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+n,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,c=o+o,u=a+a,d=r*h,f=r*c,g=r*u,x=o*c,m=o*u,p=a*u,b=l*h,_=l*c,v=l*u,I=n.x,T=n.y,w=n.z;return s[0]=(1-(x+p))*I,s[1]=(f+v)*I,s[2]=(g-_)*I,s[3]=0,s[4]=(f-v)*T,s[5]=(1-(d+p))*T,s[6]=(m+b)*T,s[7]=0,s[8]=(g+_)*w,s[9]=(m-b)*w,s[10]=(1-(d+x))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ii.set(s[0],s[1],s[2]).length(),o=Ii.set(s[4],s[5],s[6]).length(),a=Ii.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],rn.copy(this);let h=1/r,c=1/o,u=1/a;return rn.elements[0]*=h,rn.elements[1]*=h,rn.elements[2]*=h,rn.elements[4]*=c,rn.elements[5]*=c,rn.elements[6]*=c,rn.elements[8]*=u,rn.elements[9]*=u,rn.elements[10]*=u,e.setFromRotationMatrix(rn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Rn){let l=this.elements,h=2*r/(e-t),c=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,g;if(a===Rn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===dr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Rn){let l=this.elements,h=1/(e-t),c=1/(n-s),u=1/(o-r),d=(e+t)*h,f=(n+s)*c,g,x;if(a===Rn)g=(o+r)*u,x=-2*u;else if(a===dr)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ii=new V,rn=new pe,yu=new V(0,0,0),Mu=new V(1,1,1),Hn=new V,Ws=new V,qe=new V,zc=new pe,kc=new Jn,hn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kc.setFromEuler(this),this.setFromQuaternion(kc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var Ss=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bu=0,Vc=new V,Li=new Jn,Sn=new pe,Xs=new V,ps=new V,Su=new V,wu=new Jn,Hc=new V(1,0,0),Gc=new V(0,1,0),Wc=new V(0,0,1),Xc={type:"added"},Eu={type:"removed"},Di={type:"childadded",child:null},ro={type:"childremoved",child:null},un=class i extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=As(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new hn,n=new Jn,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new Qt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ss,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.multiply(Li),this}rotateOnWorldAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.premultiply(Li),this}rotateX(t){return this.rotateOnAxis(Hc,t)}rotateY(t){return this.rotateOnAxis(Gc,t)}rotateZ(t){return this.rotateOnAxis(Wc,t)}translateOnAxis(t,e){return Vc.copy(t).applyQuaternion(this.quaternion),this.position.add(Vc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hc,t)}translateY(t){return this.translateOnAxis(Gc,t)}translateZ(t){return this.translateOnAxis(Wc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xs.copy(t):Xs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(ps,Xs,this.up):Sn.lookAt(Xs,ps,this.up),this.quaternion.setFromRotationMatrix(Sn),s&&(Sn.extractRotation(s.matrixWorld),Li.setFromRotationMatrix(Sn),this.quaternion.premultiply(Li.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xc),Di.child=t,this.dispatchEvent(Di),Di.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Eu),ro.child=t,this.dispatchEvent(ro),ro.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xc),Di.child=t,this.dispatchEvent(Di),Di.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,t,Su),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,wu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};un.DEFAULT_UP=new V(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var on=new V,wn=new V,oo=new V,En=new V,Ui=new V,Ni=new V,qc=new V,ao=new V,co=new V,lo=new V,ho=new xe,uo=new xe,fo=new xe,fi=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),on.subVectors(t,e),s.cross(on);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){on.subVectors(s,e),wn.subVectors(n,e),oo.subVectors(t,e);let o=on.dot(on),a=on.dot(wn),l=on.dot(oo),h=wn.dot(wn),c=wn.dot(oo),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(h*l-a*c)*d,g=(o*c-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,En)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,En.x),l.addScaledVector(o,En.y),l.addScaledVector(a,En.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ho.setScalar(0),uo.setScalar(0),fo.setScalar(0),ho.fromBufferAttribute(t,e),uo.fromBufferAttribute(t,n),fo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ho,r.x),o.addScaledVector(uo,r.y),o.addScaledVector(fo,r.z),o}static isFrontFacing(t,e,n,s){return on.subVectors(n,e),wn.subVectors(t,e),on.cross(wn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return on.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),on.cross(wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ui.subVectors(s,n),Ni.subVectors(r,n),ao.subVectors(t,n);let l=Ui.dot(ao),h=Ni.dot(ao);if(l<=0&&h<=0)return e.copy(n);co.subVectors(t,s);let c=Ui.dot(co),u=Ni.dot(co);if(c>=0&&u<=c)return e.copy(s);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return o=l/(l-c),e.copy(n).addScaledVector(Ui,o);lo.subVectors(t,r);let f=Ui.dot(lo),g=Ni.dot(lo);if(g>=0&&f<=g)return e.copy(r);let x=f*h-l*g;if(x<=0&&h>=0&&g<=0)return a=h/(h-g),e.copy(n).addScaledVector(Ni,a);let m=c*g-f*u;if(m<=0&&u-c>=0&&f-g>=0)return qc.subVectors(r,s),a=(u-c)/(u-c+(f-g)),e.copy(s).addScaledVector(qc,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(Ui,o).addScaledVector(Ni,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},qs={h:0,s:0,l:0};function po(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var oe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=fu(t,1),e=Fe(e,0,1),n=Fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=po(o,r,t+1/3),this.g=po(o,r,t),this.b=po(o,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=Qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){let n=Vl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pn(t.r),this.g=Pn(t.g),this.b=Pn(t.b),this}copyLinearToSRGB(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return ne.fromWorkingColorSpace(Ne.copy(this),t),Math.round(Fe(Ne.r*255,0,255))*65536+Math.round(Fe(Ne.g*255,0,255))*256+Math.round(Fe(Ne.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Ne.copy(this),e);let n=Ne.r,s=Ne.g,r=Ne.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let u=o-a;switch(h=c<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=Qe){ne.fromWorkingColorSpace(Ne.copy(this),t);let e=Ne.r,n=Ne.g,s=Ne.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gn),this.setHSL(Gn.h+t,Gn.s+e,Gn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gn),t.getHSL(qs);let n=Jr(Gn.h,qs.h,e),s=Jr(Gn.s,qs.s,e),r=Jr(Gn.l,qs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ne=new oe;oe.NAMES=Vl;var Au=0,Ji=class extends $n{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=As(),this.name="",this.blending=Vi,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=To,this.blendDst=Co,this.blendEquation=ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=Xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ai,this.stencilZFail=Ai,this.stencilZPass=Ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(n.blending=this.blending),this.side!==Zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==To&&(n.blendSrc=this.blendSrc),this.blendDst!==Co&&(n.blendDst=this.blendDst),this.blendEquation!==ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},vr=class extends Ji{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var _e=new V,Ys=new Yt,Pe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pc,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ys.fromBufferAttribute(this,e),Ys.applyMatrix3(t),this.setXY(e,Ys.x,Ys.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=us(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=He(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=us(e,this.array)),e}setX(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=us(e,this.array)),e}setY(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=us(e,this.array)),e}setZ(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=us(e,this.array)),e}setW(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array),s=He(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array),s=He(s,this.array),r=He(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Pc&&(t.usage=this.usage),t}};var _r=class extends Pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var yr=class extends Pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ye=class extends Pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Tu=0,Ke=new pe,mo=new un,Fi=new V,Ye=new xi,ms=new xi,Ee=new V,Oe=class i extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=As(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kl(t)?yr:_r)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ke.makeRotationFromQuaternion(t),this.applyMatrix4(Ke),this}rotateX(t){return Ke.makeRotationX(t),this.applyMatrix4(Ke),this}rotateY(t){return Ke.makeRotationY(t),this.applyMatrix4(Ke),this}rotateZ(t){return Ke.makeRotationZ(t),this.applyMatrix4(Ke),this}translate(t,e,n){return Ke.makeTranslation(t,e,n),this.applyMatrix4(Ke),this}scale(t,e,n){return Ke.makeScale(t,e,n),this.applyMatrix4(Ke),this}lookAt(t){return mo.lookAt(t),mo.updateMatrix(),this.applyMatrix4(mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fi).negate(),this.translate(Fi.x,Fi.y,Fi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ye(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ye.setFromBufferAttribute(r),this.morphTargetsRelative?(Ee.addVectors(this.boundingBox.min,Ye.min),this.boundingBox.expandByPoint(Ee),Ee.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(Ee)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(Ye.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ms.setFromBufferAttribute(a),this.morphTargetsRelative?(Ee.addVectors(Ye.min,ms.min),Ye.expandByPoint(Ee),Ee.addVectors(Ye.max,ms.max),Ye.expandByPoint(Ee)):(Ye.expandByPoint(ms.min),Ye.expandByPoint(ms.max))}Ye.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ee.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ee));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)Ee.fromBufferAttribute(a,h),l&&(Fi.fromBufferAttribute(t,h),Ee.add(Fi)),s=Math.max(s,n.distanceToSquared(Ee))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new V,l[A]=new V;let h=new V,c=new V,u=new V,d=new Yt,f=new Yt,g=new Yt,x=new V,m=new V;function p(A,y,M){h.fromBufferAttribute(n,A),c.fromBufferAttribute(n,y),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,y),g.fromBufferAttribute(r,M),c.sub(h),u.sub(h),f.sub(d),g.sub(d);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(x.copy(c).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(c,-g.x).multiplyScalar(R),a[A].add(x),a[y].add(x),a[M].add(x),l[A].add(m),l[y].add(m),l[M].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let A=0,y=b.length;A<y;++A){let M=b[A],R=M.start,F=M.count;for(let U=R,H=R+F;U<H;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let _=new V,v=new V,I=new V,T=new V;function w(A){I.fromBufferAttribute(s,A),T.copy(I);let y=a[A];_.copy(y),_.sub(I.multiplyScalar(I.dot(y))).normalize(),v.crossVectors(T,y);let R=v.dot(l[A])<0?-1:1;o.setXYZW(A,_.x,_.y,_.z,R)}for(let A=0,y=b.length;A<y;++A){let M=b[A],R=M.start,F=M.count;for(let U=R,H=R+F;U<H;U+=3)w(t.getX(U+0)),w(t.getX(U+1)),w(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,h=new V,c=new V,u=new V;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,m),a.add(c),l.add(c),h.add(c),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ee.fromBufferAttribute(t,e),Ee.normalize(),t.setXYZ(e,Ee.x,Ee.y,Ee.z)}toNonIndexed(){function t(a,l){let h=a.array,c=a.itemSize,u=a.normalized,d=new h.constructor(l.length*c),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*c;for(let p=0;p<c;p++)d[g++]=h[f++]}return new Pe(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,u=h.length;c<u;c++){let d=h[c],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],u=r[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yc=new pe,oi=new xr,Zs=new bs,Zc=new V,$s=new V,Js=new V,Ks=new V,go=new V,Qs=new V,$c=new V,js=new V,Ae=class extends un{constructor(t=new Oe,e=new vr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Qs.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=a[l],u=r[l];c!==0&&(go.fromBufferAttribute(u,t),o?Qs.addScaledVector(go,c):Qs.addScaledVector(go.sub(e),c))}e.add(Qs)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere),Zs.applyMatrix4(r),oi.copy(t.ray).recast(t.near),!(Zs.containsPoint(oi.origin)===!1&&(oi.intersectSphere(Zs,Zc)===null||oi.origin.distanceToSquared(Zc)>(t.far-t.near)**2))&&(Yc.copy(r).invert(),oi.copy(t.ray).applyMatrix4(Yc),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,oi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=b,I=_;v<I;v+=3){let T=a.getX(v),w=a.getX(v+1),A=a.getX(v+2);s=tr(this,p,t,n,h,c,u,T,w,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let b=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);s=tr(this,o,t,n,h,c,u,b,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=b,I=_;v<I;v+=3){let T=v,w=v+1,A=v+2;s=tr(this,p,t,n,h,c,u,T,w,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let b=m,_=m+1,v=m+2;s=tr(this,o,t,n,h,c,u,b,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Cu(i,t,e,n,s,r,o,a){let l;if(t.side===Ge?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Zn,a),l===null)return null;js.copy(a),js.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(js);return h<e.near||h>e.far?null:{distance:h,point:js.clone(),object:i}}function tr(i,t,e,n,s,r,o,a,l,h){i.getVertexPosition(a,$s),i.getVertexPosition(l,Js),i.getVertexPosition(h,Ks);let c=Cu(i,t,e,n,$s,Js,Ks,$c);if(c){let u=new V;fi.getBarycoord($c,$s,Js,Ks,u),s&&(c.uv=fi.getInterpolatedAttribute(s,a,l,h,u,new Yt)),r&&(c.uv1=fi.getInterpolatedAttribute(r,a,l,h,u,new Yt)),o&&(c.normal=fi.getInterpolatedAttribute(o,a,l,h,u,new V),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a,b:l,c:h,normal:new V,materialIndex:0};fi.getNormal($s,Js,Ks,d.normal),c.face=d,c.barycoord=u}return c}var ws=class i extends Oe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ye(h,3)),this.setAttribute("normal",new ye(c,3)),this.setAttribute("uv",new ye(u,2));function g(x,m,p,b,_,v,I,T,w,A,y){let M=v/w,R=I/A,F=v/2,U=I/2,H=T/2,K=w+1,D=A+1,it=0,k=0,et=new V;for(let ct=0;ct<D;ct++){let gt=ct*R-U;for(let Et=0;Et<K;Et++){let St=Et*M-F;et[x]=St*b,et[m]=gt*_,et[p]=H,h.push(et.x,et.y,et.z),et[x]=0,et[m]=0,et[p]=T>0?1:-1,c.push(et.x,et.y,et.z),u.push(Et/w),u.push(1-ct/A),it+=1}}for(let ct=0;ct<A;ct++)for(let gt=0;gt<w;gt++){let Et=d+gt+K*ct,St=d+gt+K*(ct+1),B=d+(gt+1)+K*(ct+1),J=d+(gt+1)+K*ct;l.push(Et,St,J),l.push(St,B,J),k+=6}a.addGroup(f,k,y),f+=k,d+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ki(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ze(i){let t={};for(let e=0;e<i.length;e++){let n=Ki(i[e]);for(let s in n)t[s]=n[s]}return t}function Ru(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Hl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var Pu={clone:Ki,merge:ze},Iu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ie=class extends Ji{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Iu,this.fragmentShader=Lu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ki(t.uniforms),this.uniformsGroups=Ru(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Mr=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Rn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wn=new V,Jc=new Yt,Kc=new Yt,Re=class extends Mr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=da*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return da*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z),Wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z)}getViewSize(t,e){return this.getViewBounds(t,Jc,Kc),e.subVectors(Kc,Jc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($r*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/h,s*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Oi=-90,Bi=1,xa=class extends un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Re(Oi,Bi,t,e);s.layers=this.layers,this.add(s);let r=new Re(Oi,Bi,t,e);r.layers=this.layers,this.add(r);let o=new Re(Oi,Bi,t,e);o.layers=this.layers,this.add(o);let a=new Re(Oi,Bi,t,e);a.layers=this.layers,this.add(a);let l=new Re(Oi,Bi,t,e);l.layers=this.layers,this.add(l);let h=new Re(Oi,Bi,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},br=class extends $e{constructor(t,e,n,s,r,o,a,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:qi,super(t,e,n,s,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},va=class extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new br(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ze}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ws(5,5,5),r=new Ie({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:qn});r.uniforms.tEquirect.value=e;let o=new Ae(s,r),a=e.minFilter;return e.minFilter===mi&&(e.minFilter=Ze),new xa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},xo=new V,Du=new V,Uu=new Qt,Tn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=xo.subVectors(n,e).cross(Du.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(xo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Uu.getNormalMatrix(t),s=this.coplanarPoint(xo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ai=new bs,er=new V,Sr=class{constructor(t=new Tn,e=new Tn,n=new Tn,s=new Tn,r=new Tn,o=new Tn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Rn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],c=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],b=s[13],_=s[14],v=s[15];if(n[0].setComponents(l-r,d-h,m-f,v-p).normalize(),n[1].setComponents(l+r,d+h,m+f,v+p).normalize(),n[2].setComponents(l+o,d+c,m+g,v+b).normalize(),n[3].setComponents(l-o,d-c,m-g,v-b).normalize(),n[4].setComponents(l-a,d-u,m-x,v-_).normalize(),e===Rn)n[5].setComponents(l+a,d+u,m+x,v+_).normalize();else if(e===dr)n[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(t){return ai.center.set(0,0,0),ai.radius=.7071067811865476,ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(er.x=s.normal.x>0?t.max.x:t.min.x,er.y=s.normal.y>0?t.max.y:t.min.y,er.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(er)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Gl(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Nu(i){let t=new WeakMap;function e(a,l){let h=a.array,c=a.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,c),a.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,h){let c=l.array,u=l.updateRanges;if(i.bindBuffer(h,a),u.length===0)i.bufferSubData(h,0,c);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];i.bufferSubData(h,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}var Qi=class i extends Oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),h=a+1,c=l+1,u=t/a,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<c;p++){let b=p*d-o;for(let _=0;_<h;_++){let v=_*u-r;g.push(v,-b,0),x.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let _=b+h*p,v=b+h*(p+1),I=b+1+h*(p+1),T=b+1+h*p;f.push(_,v,T),f.push(v,I,T)}this.setIndex(f),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(x,3)),this.setAttribute("uv",new ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Fu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ou=`#ifdef USE_ALPHAHASH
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
#endif`,Bu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ku=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hu=`#ifdef USE_AOMAP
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
#endif`,Gu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wu=`#ifdef USE_BATCHING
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
#endif`,Xu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$u=`#ifdef USE_IRIDESCENCE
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
#endif`,Ju=`#ifdef USE_BUMPMAP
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
#endif`,Ku=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ju=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ef=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,of=`#define PI 3.141592653589793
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
} // validated`,af=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cf=`vec3 transformedNormal = objectNormal;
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
#endif`,lf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ff=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,df="gl_FragColor = linearToOutputTexel( gl_FragColor );",pf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xf=`#ifdef USE_ENVMAP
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
#endif`,vf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_f=`#ifdef USE_ENVMAP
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
#endif`,yf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wf=`#ifdef USE_GRADIENTMAP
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
}`,Ef=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Af=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cf=`uniform bool receiveShadow;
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
#endif`,Rf=`#ifdef USE_ENVMAP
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
#endif`,Pf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,If=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Uf=`PhysicalMaterial material;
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
#endif`,Nf=`struct PhysicalMaterial {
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
}`,Ff=`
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
#endif`,Of=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qf=`#if defined( USE_POINTS_UV )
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
#endif`,Yf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$f=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qf=`#ifdef USE_MORPHTARGETS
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
#endif`,jf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,td=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ed=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,id=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rd=`#ifdef USE_NORMALMAP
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
#endif`,od=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ad=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ld=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ud=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,md=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_d=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Md=`float getShadowMask() {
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
}`,bd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sd=`#ifdef USE_SKINNING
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
#endif`,wd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ed=`#ifdef USE_SKINNING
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
#endif`,Ad=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Td=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pd=`#ifdef USE_TRANSMISSION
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
#endif`,Id=`#ifdef USE_TRANSMISSION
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
#endif`,Ld=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ud=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Od=`uniform sampler2D t2D;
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
}`,Bd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,kd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hd=`#include <common>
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
}`,Gd=`#if DEPTH_PACKING == 3200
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
}`,Wd=`#define DISTANCE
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
}`,Xd=`#define DISTANCE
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
}`,qd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zd=`uniform float scale;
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
}`,$d=`uniform vec3 diffuse;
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
}`,Jd=`#include <common>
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
}`,Kd=`uniform vec3 diffuse;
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
}`,Qd=`#define LAMBERT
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
}`,jd=`#define LAMBERT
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
}`,tp=`#define MATCAP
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
}`,ep=`#define MATCAP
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
}`,np=`#define NORMAL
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
}`,ip=`#define NORMAL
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
}`,sp=`#define PHONG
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
}`,rp=`#define PHONG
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
}`,op=`#define STANDARD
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
}`,ap=`#define STANDARD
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
}`,cp=`#define TOON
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
}`,lp=`#define TOON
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
}`,hp=`uniform float size;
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
}`,up=`uniform vec3 diffuse;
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
}`,fp=`#include <common>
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
}`,dp=`uniform vec3 color;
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
}`,pp=`uniform float rotation;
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
}`,mp=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Fu,alphahash_pars_fragment:Ou,alphamap_fragment:Bu,alphamap_pars_fragment:zu,alphatest_fragment:ku,alphatest_pars_fragment:Vu,aomap_fragment:Hu,aomap_pars_fragment:Gu,batching_pars_vertex:Wu,batching_vertex:Xu,begin_vertex:qu,beginnormal_vertex:Yu,bsdfs:Zu,iridescence_fragment:$u,bumpmap_pars_fragment:Ju,clipping_planes_fragment:Ku,clipping_planes_pars_fragment:Qu,clipping_planes_pars_vertex:ju,clipping_planes_vertex:tf,color_fragment:ef,color_pars_fragment:nf,color_pars_vertex:sf,color_vertex:rf,common:of,cube_uv_reflection_fragment:af,defaultnormal_vertex:cf,displacementmap_pars_vertex:lf,displacementmap_vertex:hf,emissivemap_fragment:uf,emissivemap_pars_fragment:ff,colorspace_fragment:df,colorspace_pars_fragment:pf,envmap_fragment:mf,envmap_common_pars_fragment:gf,envmap_pars_fragment:xf,envmap_pars_vertex:vf,envmap_physical_pars_fragment:Rf,envmap_vertex:_f,fog_vertex:yf,fog_pars_vertex:Mf,fog_fragment:bf,fog_pars_fragment:Sf,gradientmap_pars_fragment:wf,lightmap_pars_fragment:Ef,lights_lambert_fragment:Af,lights_lambert_pars_fragment:Tf,lights_pars_begin:Cf,lights_toon_fragment:Pf,lights_toon_pars_fragment:If,lights_phong_fragment:Lf,lights_phong_pars_fragment:Df,lights_physical_fragment:Uf,lights_physical_pars_fragment:Nf,lights_fragment_begin:Ff,lights_fragment_maps:Of,lights_fragment_end:Bf,logdepthbuf_fragment:zf,logdepthbuf_pars_fragment:kf,logdepthbuf_pars_vertex:Vf,logdepthbuf_vertex:Hf,map_fragment:Gf,map_pars_fragment:Wf,map_particle_fragment:Xf,map_particle_pars_fragment:qf,metalnessmap_fragment:Yf,metalnessmap_pars_fragment:Zf,morphinstance_vertex:$f,morphcolor_vertex:Jf,morphnormal_vertex:Kf,morphtarget_pars_vertex:Qf,morphtarget_vertex:jf,normal_fragment_begin:td,normal_fragment_maps:ed,normal_pars_fragment:nd,normal_pars_vertex:id,normal_vertex:sd,normalmap_pars_fragment:rd,clearcoat_normal_fragment_begin:od,clearcoat_normal_fragment_maps:ad,clearcoat_pars_fragment:cd,iridescence_pars_fragment:ld,opaque_fragment:hd,packing:ud,premultiplied_alpha_fragment:fd,project_vertex:dd,dithering_fragment:pd,dithering_pars_fragment:md,roughnessmap_fragment:gd,roughnessmap_pars_fragment:xd,shadowmap_pars_fragment:vd,shadowmap_pars_vertex:_d,shadowmap_vertex:yd,shadowmask_pars_fragment:Md,skinbase_vertex:bd,skinning_pars_vertex:Sd,skinning_vertex:wd,skinnormal_vertex:Ed,specularmap_fragment:Ad,specularmap_pars_fragment:Td,tonemapping_fragment:Cd,tonemapping_pars_fragment:Rd,transmission_fragment:Pd,transmission_pars_fragment:Id,uv_pars_fragment:Ld,uv_pars_vertex:Dd,uv_vertex:Ud,worldpos_vertex:Nd,background_vert:Fd,background_frag:Od,backgroundCube_vert:Bd,backgroundCube_frag:zd,cube_vert:kd,cube_frag:Vd,depth_vert:Hd,depth_frag:Gd,distanceRGBA_vert:Wd,distanceRGBA_frag:Xd,equirect_vert:qd,equirect_frag:Yd,linedashed_vert:Zd,linedashed_frag:$d,meshbasic_vert:Jd,meshbasic_frag:Kd,meshlambert_vert:Qd,meshlambert_frag:jd,meshmatcap_vert:tp,meshmatcap_frag:ep,meshnormal_vert:np,meshnormal_frag:ip,meshphong_vert:sp,meshphong_frag:rp,meshphysical_vert:op,meshphysical_frag:ap,meshtoon_vert:cp,meshtoon_frag:lp,points_vert:hp,points_frag:up,shadow_vert:fp,shadow_frag:dp,sprite_vert:pp,sprite_frag:mp},Nt={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},xn={basic:{uniforms:ze([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:ze([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new oe(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:ze([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:ze([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:ze([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new oe(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:ze([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:ze([Nt.points,Nt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:ze([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:ze([Nt.common,Nt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:ze([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:ze([Nt.sprite,Nt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:ze([Nt.common,Nt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:ze([Nt.lights,Nt.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};xn.physical={uniforms:ze([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var nr={r:0,b:0,g:0},ci=new hn,gp=new pe;function xp(i,t,e,n,s,r,o){let a=new oe(0),l=r===!0?0:1,h,c,u=null,d=0,f=null;function g(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?e:t).get(_)),_}function x(b){let _=!1,v=g(b);v===null?p(a,l):v&&v.isColor&&(p(v,1),_=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,_){let v=g(_);v&&(v.isCubeTexture||v.mapping===Ur)?(c===void 0&&(c=new Ae(new ws(1,1,1),new Ie({name:"BackgroundCubeMaterial",uniforms:Ki(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),ci.copy(_.backgroundRotation),ci.x*=-1,ci.y*=-1,ci.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(gp.makeRotationFromEuler(ci)),c.material.toneMapped=ne.getTransfer(v.colorSpace)!==le,(u!==v||d!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(h===void 0&&(h=new Ae(new Qi(2,2),new Ie({name:"BackgroundMaterial",uniforms:Ki(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=v,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.toneMapped=ne.getTransfer(v.colorSpace)!==le,v.matrixAutoUpdate===!0&&v.updateMatrix(),h.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null))}function p(b,_){b.getRGB(nr,Hl(i)),n.buffers.color.setClear(nr.r,nr.g,nr.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:x,addToRenderList:m}}function vp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,R,F,U,H){let K=!1,D=u(U,F,R);r!==D&&(r=D,h(r.object)),K=f(M,U,F,H),K&&g(M,U,F,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,v(M,R,F,U),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function h(M){return i.bindVertexArray(M)}function c(M){return i.deleteVertexArray(M)}function u(M,R,F){let U=F.wireframe===!0,H=n[M.id];H===void 0&&(H={},n[M.id]=H);let K=H[R.id];K===void 0&&(K={},H[R.id]=K);let D=K[U];return D===void 0&&(D=d(l()),K[U]=D),D}function d(M){let R=[],F=[],U=[];for(let H=0;H<e;H++)R[H]=0,F[H]=0,U[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:F,attributeDivisors:U,object:M,attributes:{},index:null}}function f(M,R,F,U){let H=r.attributes,K=R.attributes,D=0,it=F.getAttributes();for(let k in it)if(it[k].location>=0){let ct=H[k],gt=K[k];if(gt===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(gt=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(gt=M.instanceColor)),ct===void 0||ct.attribute!==gt||gt&&ct.data!==gt.data)return!0;D++}return r.attributesNum!==D||r.index!==U}function g(M,R,F,U){let H={},K=R.attributes,D=0,it=F.getAttributes();for(let k in it)if(it[k].location>=0){let ct=K[k];ct===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor));let gt={};gt.attribute=ct,ct&&ct.data&&(gt.data=ct.data),H[k]=gt,D++}r.attributes=H,r.attributesNum=D,r.index=U}function x(){let M=r.newAttributes;for(let R=0,F=M.length;R<F;R++)M[R]=0}function m(M){p(M,0)}function p(M,R){let F=r.newAttributes,U=r.enabledAttributes,H=r.attributeDivisors;F[M]=1,U[M]===0&&(i.enableVertexAttribArray(M),U[M]=1),H[M]!==R&&(i.vertexAttribDivisor(M,R),H[M]=R)}function b(){let M=r.newAttributes,R=r.enabledAttributes;for(let F=0,U=R.length;F<U;F++)R[F]!==M[F]&&(i.disableVertexAttribArray(F),R[F]=0)}function _(M,R,F,U,H,K,D){D===!0?i.vertexAttribIPointer(M,R,F,H,K):i.vertexAttribPointer(M,R,F,U,H,K)}function v(M,R,F,U){x();let H=U.attributes,K=F.getAttributes(),D=R.defaultAttributeValues;for(let it in K){let k=K[it];if(k.location>=0){let et=H[it];if(et===void 0&&(it==="instanceMatrix"&&M.instanceMatrix&&(et=M.instanceMatrix),it==="instanceColor"&&M.instanceColor&&(et=M.instanceColor)),et!==void 0){let ct=et.normalized,gt=et.itemSize,Et=t.get(et);if(Et===void 0)continue;let St=Et.buffer,B=Et.type,J=Et.bytesPerElement,ht=B===i.INT||B===i.UNSIGNED_INT||et.gpuType===Ja;if(et.isInterleavedBufferAttribute){let P=et.data,Y=P.stride,O=et.offset;if(P.isInstancedInterleavedBuffer){for(let $=0;$<k.locationSize;$++)p(k.location+$,P.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let $=0;$<k.locationSize;$++)m(k.location+$);i.bindBuffer(i.ARRAY_BUFFER,St);for(let $=0;$<k.locationSize;$++)_(k.location+$,gt/k.locationSize,B,ct,Y*J,(O+gt/k.locationSize*$)*J,ht)}else{if(et.isInstancedBufferAttribute){for(let P=0;P<k.locationSize;P++)p(k.location+P,et.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let P=0;P<k.locationSize;P++)m(k.location+P);i.bindBuffer(i.ARRAY_BUFFER,St);for(let P=0;P<k.locationSize;P++)_(k.location+P,gt/k.locationSize,B,ct,gt*J,gt/k.locationSize*P*J,ht)}}else if(D!==void 0){let ct=D[it];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(k.location,ct);break;case 3:i.vertexAttrib3fv(k.location,ct);break;case 4:i.vertexAttrib4fv(k.location,ct);break;default:i.vertexAttrib1fv(k.location,ct)}}}}b()}function I(){A();for(let M in n){let R=n[M];for(let F in R){let U=R[F];for(let H in U)c(U[H].object),delete U[H];delete R[F]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let R=n[M.id];for(let F in R){let U=R[F];for(let H in U)c(U[H].object),delete U[H];delete R[F]}delete n[M.id]}function w(M){for(let R in n){let F=n[R];if(F[M.id]===void 0)continue;let U=F[M.id];for(let H in U)c(U[H].object),delete U[H];delete F[M.id]}}function A(){y(),o=!0,r!==s&&(r=s,h(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:y,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function _p(i,t,e){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),e.update(c,n,1)}function o(h,c,u){u!==0&&(i.drawArraysInstanced(n,h,c,u),e.update(c,n,u))}function a(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,u);let f=0;for(let g=0;g<u;g++)f+=c[g];e.update(f,n,1)}function l(h,c,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<h.length;g++)o(h[g],c[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,h,0,c,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=c[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function yp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==an&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let A=w===Es&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==In&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Cn&&!A)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:I,maxSamples:T}}function Mp(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Tn,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?c(null):h();else{let b=r?0:n,_=b*4,v=p.clippingState||null;l.value=v,v=c(g,d,_,f);for(let I=0;I!==_;++I)v[I]=e[I];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=f;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(b,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function bp(i){let t=new WeakMap;function e(o,a){return a===Fo?o.mapping=qi:a===Oo&&(o.mapping=Yi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Fo||a===Oo)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new va(l.height);return h.fromEquirectangularTexture(i,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var _a=class extends Mr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ki=4,Qc=[.125,.215,.35,.446,.526,.582],di=20,vo=new _a,jc=new oe,_o=null,yo=0,Mo=0,bo=!1,hi=(1+Math.sqrt(5))/2,zi=1/hi,tl=[new V(-hi,zi,0),new V(hi,zi,0),new V(-zi,0,hi),new V(zi,0,hi),new V(0,hi,-zi),new V(0,hi,zi),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],wr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){_o=this._renderer.getRenderTarget(),yo=this._renderer.getActiveCubeFace(),Mo=this._renderer.getActiveMipmapLevel(),bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=il(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_o,yo,Mo),this._renderer.xr.enabled=bo,t.scissorTest=!1,ir(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qi||t.mapping===Yi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_o=this._renderer.getRenderTarget(),yo=this._renderer.getActiveCubeFace(),Mo=this._renderer.getActiveMipmapLevel(),bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ze,minFilter:Ze,generateMipmaps:!1,type:Es,format:an,colorSpace:ns,depthBuffer:!1},s=el(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=el(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sp(r)),this._blurMaterial=wp(r,t,e)}return s}_compileMaterial(t){let e=new Ae(this._lodPlanes[0],t);this._renderer.compile(e,vo)}_sceneToCubeUV(t,e,n,s){let a=new Re(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,d=c.toneMapping;c.getClearColor(jc),c.toneMapping=Yn,c.autoClear=!1;let f=new vr({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),g=new Ae(new ws,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(jc),x=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(h[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,h[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,h[p]));let _=this._cubeSize;ir(s,b*_,p>2?_:0,_,_),c.setRenderTarget(s),x&&c.render(g,a),c.render(t,a)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=d,c.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===qi||t.mapping===Yi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=il()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nl());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ae(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;ir(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,vo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=tl[(s-r-1)%tl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new Ae(this._lodPlanes[s],h),d=h.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*di-1),x=r/g,m=isFinite(r)?1+Math.floor(c*x):di;m>di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${di}`);let p=[],b=0;for(let w=0;w<di;++w){let A=w/x,y=Math.exp(-A*A/2);p.push(y),w===0?b+=y:w<m&&(b+=2*y)}for(let w=0;w<p.length;w++)p[w]=p[w]/b;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let v=this._sizeLods[s],I=3*v*(s>_-ki?s-_+ki:0),T=4*(this._cubeSize-v);ir(e,I,T,3*v,2*v),l.setRenderTarget(e),l.render(u,vo)}};function Sp(i){let t=[],e=[],n=[],s=i,r=i-ki+1+Qc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ki?l=Qc[o-i+ki-1]:o===0&&(l=0),n.push(l);let h=1/(a-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],f=6,g=6,x=3,m=2,p=1,b=new Float32Array(x*g*f),_=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let T=0;T<f;T++){let w=T%3*2/3-1,A=T>2?0:-1,y=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];b.set(y,x*g*T),_.set(d,m*g*T);let M=[T,T,T,T,T,T];v.set(M,p*g*T)}let I=new Oe;I.setAttribute("position",new Pe(b,x)),I.setAttribute("uv",new Pe(_,m)),I.setAttribute("faceIndex",new Pe(v,p)),t.push(I),s>ki&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function el(i,t,e){let n=new Ln(i,t,e);return n.texture.mapping=Ur,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ir(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function wp(i,t,e){let n=new Float32Array(di),s=new V(0,1,0);return new Ie({name:"SphericalGaussianBlur",defines:{n:di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nc(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function nl(){return new Ie({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nc(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function il(){return new Ie({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function nc(){return`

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
	`}function Ep(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,h=l===Fo||l===Oo,c=l===qi||l===Yi;if(h||c){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new wr(i)),u=h?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return h&&f&&f.height>0||c&&f&&s(f)?(e===null&&(e=new wr(i)),u=h?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,h=6;for(let c=0;c<h;c++)a[c]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Ap(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&gs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Tp(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],i.ARRAY_BUFFER)}}function h(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let b=f.array;x=f.version;for(let _=0,v=b.length;_<v;_+=3){let I=b[_+0],T=b[_+1],w=b[_+2];d.push(I,T,T,w,w,I)}}else if(g!==void 0){let b=g.array;x=g.version;for(let _=0,v=b.length/3-1;_<v;_+=3){let I=_+0,T=_+1,w=_+2;d.push(I,T,T,w,w,I)}}else return;let m=new(kl(d)?yr:_r)(d,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function c(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&h(u)}else h(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:c}}function Cp(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function h(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function c(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)h(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*x[b];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function Rp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Pp(i,t,e){let n=new WeakMap,s=new xe;function r(o,a,l){let h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,d=n.get(a);if(d===void 0||d.count!==u){let y=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,I=1;v>t.maxTextureSize&&(I=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*I*4*u),w=new gr(T,v,I,u);w.type=Cn,w.needsUpdate=!0;let A=_*4;for(let M=0;M<u;M++){let R=m[M],F=p[M],U=b[M],H=v*I*4*M;for(let K=0;K<R.count;K++){let D=K*A;f===!0&&(s.fromBufferAttribute(R,K),T[H+D+0]=s.x,T[H+D+1]=s.y,T[H+D+2]=s.z,T[H+D+3]=0),g===!0&&(s.fromBufferAttribute(F,K),T[H+D+4]=s.x,T[H+D+5]=s.y,T[H+D+6]=s.z,T[H+D+7]=0),x===!0&&(s.fromBufferAttribute(U,K),T[H+D+8]=s.x,T[H+D+9]=s.y,T[H+D+10]=s.z,T[H+D+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:w,size:new Yt(v,I)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<h.length;x++)f+=h[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ip(i,t,e,n){let s=new WeakMap;function r(l){let h=n.render.frame,c=l.geometry,u=t.get(l,c);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function o(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var Er=class extends $e{constructor(t,e,n,s,r,o,a,l,h,c=Hi){if(c!==Hi&&c!==$i)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===Hi&&(n=gi),n===void 0&&c===$i&&(n=Zi),super(null,s,r,o,a,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ln,this.minFilter=l!==void 0?l:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Wl=new $e,sl=new Er(1,1),Xl=new gr,ql=new ga,Yl=new br,rl=[],ol=[],al=new Float32Array(16),cl=new Float32Array(9),ll=new Float32Array(4);function is(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=rl[s];if(r===void 0&&(r=new Float32Array(s),rl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Se(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Fr(i,t){let e=ol[t];e===void 0&&(e=new Int32Array(t),ol[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Lp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Dp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2fv(this.addr,t),Se(e,t)}}function Up(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;i.uniform3fv(this.addr,t),Se(e,t)}}function Np(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4fv(this.addr,t),Se(e,t)}}function Fp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(be(e,n))return;ll.set(n),i.uniformMatrix2fv(this.addr,!1,ll),Se(e,n)}}function Op(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(be(e,n))return;cl.set(n),i.uniformMatrix3fv(this.addr,!1,cl),Se(e,n)}}function Bp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(be(e,n))return;al.set(n),i.uniformMatrix4fv(this.addr,!1,al),Se(e,n)}}function zp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function kp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2iv(this.addr,t),Se(e,t)}}function Vp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3iv(this.addr,t),Se(e,t)}}function Hp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4iv(this.addr,t),Se(e,t)}}function Gp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Wp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2uiv(this.addr,t),Se(e,t)}}function Xp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3uiv(this.addr,t),Se(e,t)}}function qp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4uiv(this.addr,t),Se(e,t)}}function Yp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(sl.compareFunction=zl,r=sl):r=Wl,e.setTexture2D(t||r,s)}function Zp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ql,s)}function $p(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Yl,s)}function Jp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Xl,s)}function Kp(i){switch(i){case 5126:return Lp;case 35664:return Dp;case 35665:return Up;case 35666:return Np;case 35674:return Fp;case 35675:return Op;case 35676:return Bp;case 5124:case 35670:return zp;case 35667:case 35671:return kp;case 35668:case 35672:return Vp;case 35669:case 35673:return Hp;case 5125:return Gp;case 36294:return Wp;case 36295:return Xp;case 36296:return qp;case 35678:case 36198:case 36298:case 36306:case 35682:return Yp;case 35679:case 36299:case 36307:return Zp;case 35680:case 36300:case 36308:case 36293:return $p;case 36289:case 36303:case 36311:case 36292:return Jp}}function Qp(i,t){i.uniform1fv(this.addr,t)}function jp(i,t){let e=is(t,this.size,2);i.uniform2fv(this.addr,e)}function tm(i,t){let e=is(t,this.size,3);i.uniform3fv(this.addr,e)}function em(i,t){let e=is(t,this.size,4);i.uniform4fv(this.addr,e)}function nm(i,t){let e=is(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function im(i,t){let e=is(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function sm(i,t){let e=is(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function rm(i,t){i.uniform1iv(this.addr,t)}function om(i,t){i.uniform2iv(this.addr,t)}function am(i,t){i.uniform3iv(this.addr,t)}function cm(i,t){i.uniform4iv(this.addr,t)}function lm(i,t){i.uniform1uiv(this.addr,t)}function hm(i,t){i.uniform2uiv(this.addr,t)}function um(i,t){i.uniform3uiv(this.addr,t)}function fm(i,t){i.uniform4uiv(this.addr,t)}function dm(i,t,e){let n=this.cache,s=t.length,r=Fr(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Wl,r[o])}function pm(i,t,e){let n=this.cache,s=t.length,r=Fr(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ql,r[o])}function mm(i,t,e){let n=this.cache,s=t.length,r=Fr(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Yl,r[o])}function gm(i,t,e){let n=this.cache,s=t.length,r=Fr(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Xl,r[o])}function xm(i){switch(i){case 5126:return Qp;case 35664:return jp;case 35665:return tm;case 35666:return em;case 35674:return nm;case 35675:return im;case 35676:return sm;case 5124:case 35670:return rm;case 35667:case 35671:return om;case 35668:case 35672:return am;case 35669:case 35673:return cm;case 5125:return lm;case 36294:return hm;case 36295:return um;case 36296:return fm;case 35678:case 36198:case 36298:case 36306:case 35682:return dm;case 35679:case 36299:case 36307:return pm;case 35680:case 36300:case 36308:case 36293:return mm;case 36289:case 36303:case 36311:case 36292:return gm}}var ya=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Kp(e.type)}},Ma=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xm(e.type)}},ba=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},So=/(\w+)(\])?(\[|\.)?/g;function hl(i,t){i.seq.push(t),i.map[t.id]=t}function vm(i,t,e){let n=i.name,s=n.length;for(So.lastIndex=0;;){let r=So.exec(n),o=So.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){hl(e,h===void 0?new ya(a,i,t):new Ma(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new ba(a),hl(e,u)),e=u}}}var Wi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);vm(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function ul(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var _m=37297,ym=0;function Mm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var fl=new Qt;function bm(i){ne._getMatrix(fl,ne.workingColorSpace,i);let t=`mat3( ${fl.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case Nr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function dl(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Mm(i.getShaderSource(t),o)}else return s}function Sm(i,t){let e=bm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function wm(i,t){let e;switch(t){case Yh:e="Linear";break;case Zh:e="Reinhard";break;case $h:e="Cineon";break;case Jh:e="ACESFilmic";break;case Qh:e="AgX";break;case jh:e="Neutral";break;case Kh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var sr=new V;function Em(){ne.getLuminanceCoefficients(sr);let i=sr.x.toFixed(4),t=sr.y.toFixed(4),e=sr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Am(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xs).join(`
`)}function Tm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Cm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function xs(i){return i!==""}function pl(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ml(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Rm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sa(i){return i.replace(Rm,Im)}var Pm=new Map;function Im(i,t){let e=jt[t];if(e===void 0){let n=Pm.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Sa(e)}var Lm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gl(i){return i.replace(Lm,Dm)}function Dm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Um(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===El?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ah?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===An&&(t="SHADOWMAP_TYPE_VSM"),t}function Nm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qi:case Yi:t="ENVMAP_TYPE_CUBE";break;case Ur:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Fm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Yi:t="ENVMAP_MODE_REFRACTION";break}return t}function Om(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Al:t="ENVMAP_BLENDING_MULTIPLY";break;case Xh:t="ENVMAP_BLENDING_MIX";break;case qh:t="ENVMAP_BLENDING_ADD";break}return t}function Bm(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function zm(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Um(e),h=Nm(e),c=Fm(e),u=Om(e),d=Bm(e),f=Am(e),g=Tm(r),x=s.createProgram(),m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xs).join(`
`),p.length>0&&(p+=`
`)):(m=[xl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),p=[xl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?jt.tonemapping_pars_fragment:"",e.toneMapping!==Yn?wm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Sm("linearToOutputTexel",e.outputColorSpace),Em(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xs).join(`
`)),o=Sa(o),o=pl(o,e),o=ml(o,e),a=Sa(a),a=pl(a,e),a=ml(a,e),o=gl(o),a=gl(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=b+m+o,v=b+p+a,I=ul(s,s.VERTEX_SHADER,_),T=ul(s,s.FRAGMENT_SHADER,v);s.attachShader(x,I),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(R){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(x).trim(),U=s.getShaderInfoLog(I).trim(),H=s.getShaderInfoLog(T).trim(),K=!0,D=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,I,T);else{let it=dl(s,I,"vertex"),k=dl(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+it+`
`+k)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(U===""||H==="")&&(D=!1);D&&(R.diagnostics={runnable:K,programLog:F,vertexShader:{log:U,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(I),s.deleteShader(T),A=new Wi(s,x),y=Cm(s,x)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,_m)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ym++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=T,this}var km=0,wa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ea(t),e.set(t,n)),n}},Ea=class{constructor(t){this.id=km++,this.code=t,this.usedTimes=0}};function Vm(i,t,e,n,s,r,o){let a=new Ss,l=new wa,h=new Set,c=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return h.add(y),y===0?"uv":`uv${y}`}function m(y,M,R,F,U){let H=F.fog,K=U.geometry,D=y.isMeshStandardMaterial?F.environment:null,it=(y.isMeshStandardMaterial?e:t).get(y.envMap||D),k=it&&it.mapping===Ur?it.image.height:null,et=g[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let ct=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,gt=ct!==void 0?ct.length:0,Et=0;K.morphAttributes.position!==void 0&&(Et=1),K.morphAttributes.normal!==void 0&&(Et=2),K.morphAttributes.color!==void 0&&(Et=3);let St,B,J,ht;if(et){let Bt=xn[et];St=Bt.vertexShader,B=Bt.fragmentShader}else St=y.vertexShader,B=y.fragmentShader,l.update(y),J=l.getVertexShaderID(y),ht=l.getFragmentShaderID(y);let P=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),O=U.isInstancedMesh===!0,$=U.isBatchedMesh===!0,st=!!y.map,xt=!!y.matcap,At=!!it,L=!!y.aoMap,ut=!!y.lightMap,at=!!y.bumpMap,Ct=!!y.normalMap,vt=!!y.displacementMap,pt=!!y.emissiveMap,wt=!!y.metalnessMap,E=!!y.roughnessMap,S=y.anisotropy>0,G=y.clearcoat>0,rt=y.dispersion>0,dt=y.iridescence>0,ot=y.sheen>0,Ut=y.transmission>0,lt=S&&!!y.anisotropyMap,Lt=G&&!!y.clearcoatMap,X=G&&!!y.clearcoatNormalMap,z=G&&!!y.clearcoatRoughnessMap,ft=dt&&!!y.iridescenceMap,Tt=dt&&!!y.iridescenceThicknessMap,bt=ot&&!!y.sheenColorMap,Rt=ot&&!!y.sheenRoughnessMap,qt=!!y.specularMap,zt=!!y.specularColorMap,Dt=!!y.specularIntensityMap,N=Ut&&!!y.transmissionMap,mt=Ut&&!!y.thicknessMap,Z=!!y.gradientMap,Q=!!y.alphaMap,yt=y.alphaTest>0,_t=!!y.alphaHash,Ot=!!y.extensions,Zt=Yn;y.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Zt=i.toneMapping);let Gt={shaderID:et,shaderType:y.type,shaderName:y.name,vertexShader:St,fragmentShader:B,defines:y.defines,customVertexShaderID:J,customFragmentShaderID:ht,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:$,batchingColor:$&&U._colorsTexture!==null,instancing:O,instancingColor:O&&U.instanceColor!==null,instancingMorph:O&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:P===null?i.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ns,alphaToCoverage:!!y.alphaToCoverage,map:st,matcap:xt,envMap:At,envMapMode:At&&it.mapping,envMapCubeUVHeight:k,aoMap:L,lightMap:ut,bumpMap:at,normalMap:Ct,displacementMap:d&&vt,emissiveMap:pt,normalMapObjectSpace:Ct&&y.normalMapType===su,normalMapTangentSpace:Ct&&y.normalMapType===iu,metalnessMap:wt,roughnessMap:E,anisotropy:S,anisotropyMap:lt,clearcoat:G,clearcoatMap:Lt,clearcoatNormalMap:X,clearcoatRoughnessMap:z,dispersion:rt,iridescence:dt,iridescenceMap:ft,iridescenceThicknessMap:Tt,sheen:ot,sheenColorMap:bt,sheenRoughnessMap:Rt,specularMap:qt,specularColorMap:zt,specularIntensityMap:Dt,transmission:Ut,transmissionMap:N,thicknessMap:mt,gradientMap:Z,opaque:y.transparent===!1&&y.blending===Vi&&y.alphaToCoverage===!1,alphaMap:Q,alphaTest:yt,alphaHash:_t,combine:y.combine,mapUv:st&&x(y.map.channel),aoMapUv:L&&x(y.aoMap.channel),lightMapUv:ut&&x(y.lightMap.channel),bumpMapUv:at&&x(y.bumpMap.channel),normalMapUv:Ct&&x(y.normalMap.channel),displacementMapUv:vt&&x(y.displacementMap.channel),emissiveMapUv:pt&&x(y.emissiveMap.channel),metalnessMapUv:wt&&x(y.metalnessMap.channel),roughnessMapUv:E&&x(y.roughnessMap.channel),anisotropyMapUv:lt&&x(y.anisotropyMap.channel),clearcoatMapUv:Lt&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:X&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&x(y.sheenRoughnessMap.channel),specularMapUv:qt&&x(y.specularMap.channel),specularColorMapUv:zt&&x(y.specularColorMap.channel),specularIntensityMapUv:Dt&&x(y.specularIntensityMap.channel),transmissionMapUv:N&&x(y.transmissionMap.channel),thicknessMapUv:mt&&x(y.thicknessMap.channel),alphaMapUv:Q&&x(y.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Ct||S),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!K.attributes.uv&&(st||Q),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Y,skinning:U.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Et,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Zt,decodeVideoTexture:st&&y.map.isVideoTexture===!0&&ne.getTransfer(y.map.colorSpace)===le,decodeVideoTextureEmissive:pt&&y.emissiveMap.isVideoTexture===!0&&ne.getTransfer(y.emissiveMap.colorSpace)===le,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===je,flipSided:y.side===Ge,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ot&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&y.extensions.multiDraw===!0||$)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Gt.vertexUv1s=h.has(1),Gt.vertexUv2s=h.has(2),Gt.vertexUv3s=h.has(3),h.clear(),Gt}function p(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)M.push(R),M.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(b(M,y),_(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function b(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function _(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){let M=g[y.type],R;if(M){let F=xn[M];R=Pu.clone(F.uniforms)}else R=y.uniforms;return R}function I(y,M){let R;for(let F=0,U=c.length;F<U;F++){let H=c[F];if(H.cacheKey===M){R=H,++R.usedTimes;break}}return R===void 0&&(R=new zm(i,M,y,r),c.push(R)),R}function T(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),y.destroy()}}function w(y){l.remove(y)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:I,releaseProgram:T,releaseShaderCache:w,programs:c,dispose:A}}function Hm(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Gm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function vl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _l(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function h(u,d){e.length>1&&e.sort(u||Gm),n.length>1&&n.sort(d||vl),s.length>1&&s.sort(d||vl)}function c(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:c,sort:h}}function Wm(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new _l,i.set(n,[o])):s>=r.length?(o=new _l,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Xm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new oe};break;case"SpotLight":e={position:new V,direction:new V,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function qm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ym=0;function Zm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $m(i){let t=new Xm,e=qm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new V);let s=new V,r=new pe,o=new pe;function a(h){let c=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,b=0,_=0,v=0,I=0,T=0,w=0;h.sort(Zm);for(let y=0,M=h.length;y<M;y++){let R=h[y],F=R.color,U=R.intensity,H=R.distance,K=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)c+=F.r*U,u+=F.g*U,d+=F.b*U;else if(R.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(R.sh.coefficients[D],U);w++}else if(R.isDirectionalLight){let D=t.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let it=R.shadow,k=e.get(R);k.shadowIntensity=it.intensity,k.shadowBias=it.bias,k.shadowNormalBias=it.normalBias,k.shadowRadius=it.radius,k.shadowMapSize=it.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=R.shadow.matrix,b++}n.directional[f]=D,f++}else if(R.isSpotLight){let D=t.get(R);D.position.setFromMatrixPosition(R.matrixWorld),D.color.copy(F).multiplyScalar(U),D.distance=H,D.coneCos=Math.cos(R.angle),D.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),D.decay=R.decay,n.spot[x]=D;let it=R.shadow;if(R.map&&(n.spotLightMap[I]=R.map,I++,it.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[x]=it.matrix,R.castShadow){let k=e.get(R);k.shadowIntensity=it.intensity,k.shadowBias=it.bias,k.shadowNormalBias=it.normalBias,k.shadowRadius=it.radius,k.shadowMapSize=it.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=K,v++}x++}else if(R.isRectAreaLight){let D=t.get(R);D.color.copy(F).multiplyScalar(U),D.halfWidth.set(R.width*.5,0,0),D.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=D,m++}else if(R.isPointLight){let D=t.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),D.distance=R.distance,D.decay=R.decay,R.castShadow){let it=R.shadow,k=e.get(R);k.shadowIntensity=it.intensity,k.shadowBias=it.bias,k.shadowNormalBias=it.normalBias,k.shadowRadius=it.radius,k.shadowMapSize=it.mapSize,k.shadowCameraNear=it.camera.near,k.shadowCameraFar=it.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=R.shadow.matrix,_++}n.point[g]=D,g++}else if(R.isHemisphereLight){let D=t.get(R);D.skyColor.copy(R.color).multiplyScalar(U),D.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[p]=D,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==b||A.numPointShadows!==_||A.numSpotShadows!==v||A.numSpotMaps!==I||A.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+I-T,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=w,A.directionalLength=f,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=b,A.numPointShadows=_,A.numSpotShadows=v,A.numSpotMaps=I,A.numLightProbes=w,n.version=Ym++)}function l(h,c){let u=0,d=0,f=0,g=0,x=0,m=c.matrixWorldInverse;for(let p=0,b=h.length;p<b;p++){let _=h[p];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(_.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function yl(i){let t=new $m(i),e=[],n=[];function s(c){h.camera=c,e.length=0,n.length=0}function r(c){e.push(c)}function o(c){n.push(c)}function a(){t.setup(e)}function l(c){t.setupView(e,c)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Jm(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new yl(i),t.set(s,[a])):r>=o.length?(a=new yl(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Aa=class extends Ji{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=eu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ta=class extends Ji{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Km=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qm=`uniform sampler2D shadow_pass;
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
}`;function jm(i,t,e){let n=new Sr,s=new Yt,r=new Yt,o=new xe,a=new Aa({depthPacking:nu}),l=new Ta,h={},c=e.maxTextureSize,u={[Zn]:Ge,[Ge]:Zn,[je]:je},d=new Ie({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:Km,fragmentShader:Qm}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Oe;g.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ae(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=El;let p=this.type;this.render=function(T,w,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let y=i.getRenderTarget(),M=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),F=i.state;F.setBlending(qn),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let U=p!==An&&this.type===An,H=p===An&&this.type!==An;for(let K=0,D=T.length;K<D;K++){let it=T[K],k=it.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let et=k.getFrameExtents();if(s.multiply(et),r.copy(k.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/et.x),s.x=r.x*et.x,k.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/et.y),s.y=r.y*et.y,k.mapSize.y=r.y)),k.map===null||U===!0||H===!0){let gt=this.type!==An?{minFilter:ln,magFilter:ln}:{};k.map!==null&&k.map.dispose(),k.map=new Ln(s.x,s.y,gt),k.map.texture.name=it.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let ct=k.getViewportCount();for(let gt=0;gt<ct;gt++){let Et=k.getViewport(gt);o.set(r.x*Et.x,r.y*Et.y,r.x*Et.z,r.y*Et.w),F.viewport(o),k.updateMatrices(it,gt),n=k.getFrustum(),v(w,A,k.camera,it,this.type)}k.isPointLightShadow!==!0&&this.type===An&&b(k,A),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,M,R)};function b(T,w){let A=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ln(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(w,null,A,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(w,null,A,f,x,null)}function _(T,w,A,y){let M=null,R=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)M=R;else if(M=A.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let F=M.uuid,U=w.uuid,H=h[F];H===void 0&&(H={},h[F]=H);let K=H[U];K===void 0&&(K=M.clone(),H[U]=K,w.addEventListener("dispose",I)),M=K}if(M.visible=w.visible,M.wireframe=w.wireframe,y===An?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:u[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=i.properties.get(M);F.light=A}return M}function v(T,w,A,y,M){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===An)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let U=t.update(T),H=T.material;if(Array.isArray(H)){let K=U.groups;for(let D=0,it=K.length;D<it;D++){let k=K[D],et=H[k.materialIndex];if(et&&et.visible){let ct=_(T,et,y,M);T.onBeforeShadow(i,T,w,A,U,ct,k),i.renderBufferDirect(A,null,U,ct,T,k),T.onAfterShadow(i,T,w,A,U,ct,k)}}}else if(H.visible){let K=_(T,H,y,M);T.onBeforeShadow(i,T,w,A,U,K,null),i.renderBufferDirect(A,null,U,K,T,null),T.onAfterShadow(i,T,w,A,U,K,null)}}let F=T.children;for(let U=0,H=F.length;U<H;U++)v(F[U],w,A,y,M)}function I(T){T.target.removeEventListener("dispose",I);for(let A in h){let y=h[A],M=T.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}var tg={[Ro]:Po,[Io]:Uo,[Lo]:No,[Xi]:Do,[Po]:Ro,[Uo]:Io,[No]:Lo,[Do]:Xi};function eg(i,t){function e(){let N=!1,mt=new xe,Z=null,Q=new xe(0,0,0,0);return{setMask:function(yt){Z!==yt&&!N&&(i.colorMask(yt,yt,yt,yt),Z=yt)},setLocked:function(yt){N=yt},setClear:function(yt,_t,Ot,Zt,Gt){Gt===!0&&(yt*=Zt,_t*=Zt,Ot*=Zt),mt.set(yt,_t,Ot,Zt),Q.equals(mt)===!1&&(i.clearColor(yt,_t,Ot,Zt),Q.copy(mt))},reset:function(){N=!1,Z=null,Q.set(-1,0,0,0)}}}function n(){let N=!1,mt=!1,Z=null,Q=null,yt=null;return{setReversed:function(_t){if(mt!==_t){let Ot=t.get("EXT_clip_control");mt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT);let Zt=yt;yt=null,this.setClear(Zt)}mt=_t},getReversed:function(){return mt},setTest:function(_t){_t?P(i.DEPTH_TEST):Y(i.DEPTH_TEST)},setMask:function(_t){Z!==_t&&!N&&(i.depthMask(_t),Z=_t)},setFunc:function(_t){if(mt&&(_t=tg[_t]),Q!==_t){switch(_t){case Ro:i.depthFunc(i.NEVER);break;case Po:i.depthFunc(i.ALWAYS);break;case Io:i.depthFunc(i.LESS);break;case Xi:i.depthFunc(i.LEQUAL);break;case Lo:i.depthFunc(i.EQUAL);break;case Do:i.depthFunc(i.GEQUAL);break;case Uo:i.depthFunc(i.GREATER);break;case No:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=_t}},setLocked:function(_t){N=_t},setClear:function(_t){yt!==_t&&(mt&&(_t=1-_t),i.clearDepth(_t),yt=_t)},reset:function(){N=!1,Z=null,Q=null,yt=null,mt=!1}}}function s(){let N=!1,mt=null,Z=null,Q=null,yt=null,_t=null,Ot=null,Zt=null,Gt=null;return{setTest:function(Bt){N||(Bt?P(i.STENCIL_TEST):Y(i.STENCIL_TEST))},setMask:function(Bt){mt!==Bt&&!N&&(i.stencilMask(Bt),mt=Bt)},setFunc:function(Bt,ce,Me){(Z!==Bt||Q!==ce||yt!==Me)&&(i.stencilFunc(Bt,ce,Me),Z=Bt,Q=ce,yt=Me)},setOp:function(Bt,ce,Me){(_t!==Bt||Ot!==ce||Zt!==Me)&&(i.stencilOp(Bt,ce,Me),_t=Bt,Ot=ce,Zt=Me)},setLocked:function(Bt){N=Bt},setClear:function(Bt){Gt!==Bt&&(i.clearStencil(Bt),Gt=Bt)},reset:function(){N=!1,mt=null,Z=null,Q=null,yt=null,_t=null,Ot=null,Zt=null,Gt=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,h=new WeakMap,c={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,b=null,_=null,v=null,I=null,T=null,w=new oe(0,0,0),A=0,y=!1,M=null,R=null,F=null,U=null,H=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,it=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(k)[1]),D=it>=1):k.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),D=it>=2);let et=null,ct={},gt=i.getParameter(i.SCISSOR_BOX),Et=i.getParameter(i.VIEWPORT),St=new xe().fromArray(gt),B=new xe().fromArray(Et);function J(N,mt,Z,Q){let yt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(N,_t),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<Z;Ot++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(mt+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return _t}let ht={};ht[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),P(i.DEPTH_TEST),o.setFunc(Xi),at(!1),Ct(bc),P(i.CULL_FACE),L(qn);function P(N){c[N]!==!0&&(i.enable(N),c[N]=!0)}function Y(N){c[N]!==!1&&(i.disable(N),c[N]=!1)}function O(N,mt){return u[N]!==mt?(i.bindFramebuffer(N,mt),u[N]=mt,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=mt),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function $(N,mt){let Z=f,Q=!1;if(N){Z=d.get(mt),Z===void 0&&(Z=[],d.set(mt,Z));let yt=N.textures;if(Z.length!==yt.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Ot=yt.length;_t<Ot;_t++)Z[_t]=i.COLOR_ATTACHMENT0+_t;Z.length=yt.length,Q=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,Q=!0);Q&&i.drawBuffers(Z)}function st(N){return g!==N?(i.useProgram(N),g=N,!0):!1}let xt={[ui]:i.FUNC_ADD,[Ch]:i.FUNC_SUBTRACT,[Rh]:i.FUNC_REVERSE_SUBTRACT};xt[Ph]=i.MIN,xt[Ih]=i.MAX;let At={[Lh]:i.ZERO,[Dh]:i.ONE,[Uh]:i.SRC_COLOR,[To]:i.SRC_ALPHA,[kh]:i.SRC_ALPHA_SATURATE,[Bh]:i.DST_COLOR,[Fh]:i.DST_ALPHA,[Nh]:i.ONE_MINUS_SRC_COLOR,[Co]:i.ONE_MINUS_SRC_ALPHA,[zh]:i.ONE_MINUS_DST_COLOR,[Oh]:i.ONE_MINUS_DST_ALPHA,[Vh]:i.CONSTANT_COLOR,[Hh]:i.ONE_MINUS_CONSTANT_COLOR,[Gh]:i.CONSTANT_ALPHA,[Wh]:i.ONE_MINUS_CONSTANT_ALPHA};function L(N,mt,Z,Q,yt,_t,Ot,Zt,Gt,Bt){if(N===qn){x===!0&&(Y(i.BLEND),x=!1);return}if(x===!1&&(P(i.BLEND),x=!0),N!==Th){if(N!==m||Bt!==y){if((p!==ui||v!==ui)&&(i.blendEquation(i.FUNC_ADD),p=ui,v=ui),Bt)switch(N){case Vi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sc:i.blendFunc(i.ONE,i.ONE);break;case wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ec:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ec:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}b=null,_=null,I=null,T=null,w.set(0,0,0),A=0,m=N,y=Bt}return}yt=yt||mt,_t=_t||Z,Ot=Ot||Q,(mt!==p||yt!==v)&&(i.blendEquationSeparate(xt[mt],xt[yt]),p=mt,v=yt),(Z!==b||Q!==_||_t!==I||Ot!==T)&&(i.blendFuncSeparate(At[Z],At[Q],At[_t],At[Ot]),b=Z,_=Q,I=_t,T=Ot),(Zt.equals(w)===!1||Gt!==A)&&(i.blendColor(Zt.r,Zt.g,Zt.b,Gt),w.copy(Zt),A=Gt),m=N,y=!1}function ut(N,mt){N.side===je?Y(i.CULL_FACE):P(i.CULL_FACE);let Z=N.side===Ge;mt&&(Z=!Z),at(Z),N.blending===Vi&&N.transparent===!1?L(qn):L(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Q=N.stencilWrite;a.setTest(Q),Q&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),pt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?P(i.SAMPLE_ALPHA_TO_COVERAGE):Y(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(N){M!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),M=N)}function Ct(N){N!==wh?(P(i.CULL_FACE),N!==R&&(N===bc?i.cullFace(i.BACK):N===Eh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Y(i.CULL_FACE),R=N}function vt(N){N!==F&&(D&&i.lineWidth(N),F=N)}function pt(N,mt,Z){N?(P(i.POLYGON_OFFSET_FILL),(U!==mt||H!==Z)&&(i.polygonOffset(mt,Z),U=mt,H=Z)):Y(i.POLYGON_OFFSET_FILL)}function wt(N){N?P(i.SCISSOR_TEST):Y(i.SCISSOR_TEST)}function E(N){N===void 0&&(N=i.TEXTURE0+K-1),et!==N&&(i.activeTexture(N),et=N)}function S(N,mt,Z){Z===void 0&&(et===null?Z=i.TEXTURE0+K-1:Z=et);let Q=ct[Z];Q===void 0&&(Q={type:void 0,texture:void 0},ct[Z]=Q),(Q.type!==N||Q.texture!==mt)&&(et!==Z&&(i.activeTexture(Z),et=Z),i.bindTexture(N,mt||ht[N]),Q.type=N,Q.texture=mt)}function G(){let N=ct[et];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function rt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function dt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ot(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ut(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Lt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function X(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function z(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Tt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function bt(N){St.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),St.copy(N))}function Rt(N){B.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),B.copy(N))}function qt(N,mt){let Z=h.get(mt);Z===void 0&&(Z=new WeakMap,h.set(mt,Z));let Q=Z.get(N);Q===void 0&&(Q=i.getUniformBlockIndex(mt,N.name),Z.set(N,Q))}function zt(N,mt){let Q=h.get(mt).get(N);l.get(mt)!==Q&&(i.uniformBlockBinding(mt,Q,N.__bindingPointIndex),l.set(mt,Q))}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},et=null,ct={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,b=null,_=null,v=null,I=null,T=null,w=new oe(0,0,0),A=0,y=!1,M=null,R=null,F=null,U=null,H=null,St.set(0,0,i.canvas.width,i.canvas.height),B.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:P,disable:Y,bindFramebuffer:O,drawBuffers:$,useProgram:st,setBlending:L,setMaterial:ut,setFlipSided:at,setCullFace:Ct,setLineWidth:vt,setPolygonOffset:pt,setScissorTest:wt,activeTexture:E,bindTexture:S,unbindTexture:G,compressedTexImage2D:rt,compressedTexImage3D:dt,texImage2D:ft,texImage3D:Tt,updateUBOMapping:qt,uniformBlockBinding:zt,texStorage2D:X,texStorage3D:z,texSubImage2D:ot,texSubImage3D:Ut,compressedTexSubImage2D:lt,compressedTexSubImage3D:Lt,scissor:bt,viewport:Rt,reset:Dt}}function Ml(i,t,e,n){let s=ng(n);switch(e){case Ll:return i*t;case Ul:return i*t;case Nl:return i*t*2;case Fl:return i*t/s.components*s.byteLength;case ja:return i*t/s.components*s.byteLength;case Ol:return i*t*2/s.components*s.byteLength;case tc:return i*t*2/s.components*s.byteLength;case Dl:return i*t*3/s.components*s.byteLength;case an:return i*t*4/s.components*s.byteLength;case ec:return i*t*4/s.components*s.byteLength;case ar:case cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case lr:case hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vo:case Go:return Math.max(i,16)*Math.max(t,8)/4;case ko:case Ho:return Math.max(i,8)*Math.max(t,8)/2;case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case jo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ta:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ea:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case na:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ia:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ra:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case oa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ur:case aa:case ca:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Bl:case la:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ha:case ua:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ng(i){switch(i){case In:case Rl:return{byteLength:1,components:1};case Ms:case Pl:case Es:return{byteLength:2,components:1};case Ka:case Qa:return{byteLength:2,components:4};case gi:case Ja:case Cn:return{byteLength:4,components:1};case Il:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function ig(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Yt,c=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,S){return f?new OffscreenCanvas(E,S):pr("canvas")}function x(E,S,G){let rt=1,dt=wt(E);if((dt.width>G||dt.height>G)&&(rt=G/Math.max(dt.width,dt.height)),rt<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ot=Math.floor(rt*dt.width),Ut=Math.floor(rt*dt.height);u===void 0&&(u=g(ot,Ut));let lt=S?g(ot,Ut):u;return lt.width=ot,lt.height=Ut,lt.getContext("2d").drawImage(E,0,0,ot,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+ot+"x"+Ut+")."),lt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function b(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(E,S,G,rt,dt=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ot=S;if(S===i.RED&&(G===i.FLOAT&&(ot=i.R32F),G===i.HALF_FLOAT&&(ot=i.R16F),G===i.UNSIGNED_BYTE&&(ot=i.R8)),S===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(ot=i.R8UI),G===i.UNSIGNED_SHORT&&(ot=i.R16UI),G===i.UNSIGNED_INT&&(ot=i.R32UI),G===i.BYTE&&(ot=i.R8I),G===i.SHORT&&(ot=i.R16I),G===i.INT&&(ot=i.R32I)),S===i.RG&&(G===i.FLOAT&&(ot=i.RG32F),G===i.HALF_FLOAT&&(ot=i.RG16F),G===i.UNSIGNED_BYTE&&(ot=i.RG8)),S===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(ot=i.RG8UI),G===i.UNSIGNED_SHORT&&(ot=i.RG16UI),G===i.UNSIGNED_INT&&(ot=i.RG32UI),G===i.BYTE&&(ot=i.RG8I),G===i.SHORT&&(ot=i.RG16I),G===i.INT&&(ot=i.RG32I)),S===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),G===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),G===i.UNSIGNED_INT&&(ot=i.RGB32UI),G===i.BYTE&&(ot=i.RGB8I),G===i.SHORT&&(ot=i.RGB16I),G===i.INT&&(ot=i.RGB32I)),S===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),G===i.UNSIGNED_INT&&(ot=i.RGBA32UI),G===i.BYTE&&(ot=i.RGBA8I),G===i.SHORT&&(ot=i.RGBA16I),G===i.INT&&(ot=i.RGBA32I)),S===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),S===i.RGBA){let Ut=dt?Nr:ne.getTransfer(rt);G===i.FLOAT&&(ot=i.RGBA32F),G===i.HALF_FLOAT&&(ot=i.RGBA16F),G===i.UNSIGNED_BYTE&&(ot=Ut===le?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function v(E,S){let G;return E?S===null||S===gi||S===Zi?G=i.DEPTH24_STENCIL8:S===Cn?G=i.DEPTH32F_STENCIL8:S===Ms&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===gi||S===Zi?G=i.DEPTH_COMPONENT24:S===Cn?G=i.DEPTH_COMPONENT32F:S===Ms&&(G=i.DEPTH_COMPONENT16),G}function I(E,S){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==ln&&E.minFilter!==Ze?Math.log2(Math.max(S.width,S.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?S.mipmaps.length:1}function T(E){let S=E.target;S.removeEventListener("dispose",T),A(S),S.isVideoTexture&&c.delete(S)}function w(E){let S=E.target;S.removeEventListener("dispose",w),M(S)}function A(E){let S=n.get(E);if(S.__webglInit===void 0)return;let G=E.source,rt=d.get(G);if(rt){let dt=rt[S.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&y(E),Object.keys(rt).length===0&&d.delete(G)}n.remove(E)}function y(E){let S=n.get(E);i.deleteTexture(S.__webglTexture);let G=E.source,rt=d.get(G);delete rt[S.__cacheKey],o.memory.textures--}function M(E){let S=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(S.__webglFramebuffer[rt]))for(let dt=0;dt<S.__webglFramebuffer[rt].length;dt++)i.deleteFramebuffer(S.__webglFramebuffer[rt][dt]);else i.deleteFramebuffer(S.__webglFramebuffer[rt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[rt])}else{if(Array.isArray(S.__webglFramebuffer))for(let rt=0;rt<S.__webglFramebuffer.length;rt++)i.deleteFramebuffer(S.__webglFramebuffer[rt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let rt=0;rt<S.__webglColorRenderbuffer.length;rt++)S.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[rt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let G=E.textures;for(let rt=0,dt=G.length;rt<dt;rt++){let ot=n.get(G[rt]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),o.memory.textures--),n.remove(G[rt])}n.remove(E)}let R=0;function F(){R=0}function U(){let E=R;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),R+=1,E}function H(E){let S=[];return S.push(E.wrapS),S.push(E.wrapT),S.push(E.wrapR||0),S.push(E.magFilter),S.push(E.minFilter),S.push(E.anisotropy),S.push(E.internalFormat),S.push(E.format),S.push(E.type),S.push(E.generateMipmaps),S.push(E.premultiplyAlpha),S.push(E.flipY),S.push(E.unpackAlignment),S.push(E.colorSpace),S.join()}function K(E,S){let G=n.get(E);if(E.isVideoTexture&&vt(E),E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){let rt=E.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(G,E,S);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+S)}function D(E,S){let G=n.get(E);if(E.version>0&&G.__version!==E.version){B(G,E,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+S)}function it(E,S){let G=n.get(E);if(E.version>0&&G.__version!==E.version){B(G,E,S);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+S)}function k(E,S){let G=n.get(E);if(E.version>0&&G.__version!==E.version){J(G,E,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+S)}let et={[Bo]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[zo]:i.MIRRORED_REPEAT},ct={[ln]:i.NEAREST,[tu]:i.NEAREST_MIPMAP_NEAREST,[Bs]:i.NEAREST_MIPMAP_LINEAR,[Ze]:i.LINEAR,[Yr]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},gt={[ru]:i.NEVER,[uu]:i.ALWAYS,[ou]:i.LESS,[zl]:i.LEQUAL,[au]:i.EQUAL,[hu]:i.GEQUAL,[cu]:i.GREATER,[lu]:i.NOTEQUAL};function Et(E,S){if(S.type===Cn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Ze||S.magFilter===Yr||S.magFilter===Bs||S.magFilter===mi||S.minFilter===Ze||S.minFilter===Yr||S.minFilter===Bs||S.minFilter===mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,et[S.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,et[S.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,et[S.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ct[S.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ct[S.minFilter]),S.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,gt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ln||S.minFilter!==Bs&&S.minFilter!==mi||S.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function St(E,S){let G=!1;E.__webglInit===void 0&&(E.__webglInit=!0,S.addEventListener("dispose",T));let rt=S.source,dt=d.get(rt);dt===void 0&&(dt={},d.set(rt,dt));let ot=H(S);if(ot!==E.__cacheKey){dt[ot]===void 0&&(dt[ot]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),dt[ot].usedTimes++;let Ut=dt[E.__cacheKey];Ut!==void 0&&(dt[E.__cacheKey].usedTimes--,Ut.usedTimes===0&&y(S)),E.__cacheKey=ot,E.__webglTexture=dt[ot].texture}return G}function B(E,S,G){let rt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(rt=i.TEXTURE_3D);let dt=St(E,S),ot=S.source;e.bindTexture(rt,E.__webglTexture,i.TEXTURE0+G);let Ut=n.get(ot);if(ot.version!==Ut.__version||dt===!0){e.activeTexture(i.TEXTURE0+G);let lt=ne.getPrimaries(ne.workingColorSpace),Lt=S.colorSpace===Xn?null:ne.getPrimaries(S.colorSpace),X=S.colorSpace===Xn||lt===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let z=x(S.image,!1,s.maxTextureSize);z=pt(S,z);let ft=r.convert(S.format,S.colorSpace),Tt=r.convert(S.type),bt=_(S.internalFormat,ft,Tt,S.colorSpace,S.isVideoTexture);Et(rt,S);let Rt,qt=S.mipmaps,zt=S.isVideoTexture!==!0,Dt=Ut.__version===void 0||dt===!0,N=ot.dataReady,mt=I(S,z);if(S.isDepthTexture)bt=v(S.format===$i,S.type),Dt&&(zt?e.texStorage2D(i.TEXTURE_2D,1,bt,z.width,z.height):e.texImage2D(i.TEXTURE_2D,0,bt,z.width,z.height,0,ft,Tt,null));else if(S.isDataTexture)if(qt.length>0){zt&&Dt&&e.texStorage2D(i.TEXTURE_2D,mt,bt,qt[0].width,qt[0].height);for(let Z=0,Q=qt.length;Z<Q;Z++)Rt=qt[Z],zt?N&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Rt.width,Rt.height,ft,Tt,Rt.data):e.texImage2D(i.TEXTURE_2D,Z,bt,Rt.width,Rt.height,0,ft,Tt,Rt.data);S.generateMipmaps=!1}else zt?(Dt&&e.texStorage2D(i.TEXTURE_2D,mt,bt,z.width,z.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,z.width,z.height,ft,Tt,z.data)):e.texImage2D(i.TEXTURE_2D,0,bt,z.width,z.height,0,ft,Tt,z.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){zt&&Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,bt,qt[0].width,qt[0].height,z.depth);for(let Z=0,Q=qt.length;Z<Q;Z++)if(Rt=qt[Z],S.format!==an)if(ft!==null)if(zt){if(N)if(S.layerUpdates.size>0){let yt=Ml(Rt.width,Rt.height,S.format,S.type);for(let _t of S.layerUpdates){let Ot=Rt.data.subarray(_t*yt/Rt.data.BYTES_PER_ELEMENT,(_t+1)*yt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,_t,Rt.width,Rt.height,1,ft,Ot)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Rt.width,Rt.height,z.depth,ft,Rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,bt,Rt.width,Rt.height,z.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Rt.width,Rt.height,z.depth,ft,Tt,Rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Z,bt,Rt.width,Rt.height,z.depth,0,ft,Tt,Rt.data)}else{zt&&Dt&&e.texStorage2D(i.TEXTURE_2D,mt,bt,qt[0].width,qt[0].height);for(let Z=0,Q=qt.length;Z<Q;Z++)Rt=qt[Z],S.format!==an?ft!==null?zt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,Rt.width,Rt.height,ft,Rt.data):e.compressedTexImage2D(i.TEXTURE_2D,Z,bt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?N&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Rt.width,Rt.height,ft,Tt,Rt.data):e.texImage2D(i.TEXTURE_2D,Z,bt,Rt.width,Rt.height,0,ft,Tt,Rt.data)}else if(S.isDataArrayTexture)if(zt){if(Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,bt,z.width,z.height,z.depth),N)if(S.layerUpdates.size>0){let Z=Ml(z.width,z.height,S.format,S.type);for(let Q of S.layerUpdates){let yt=z.data.subarray(Q*Z/z.data.BYTES_PER_ELEMENT,(Q+1)*Z/z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,z.width,z.height,1,ft,Tt,yt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,ft,Tt,z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,bt,z.width,z.height,z.depth,0,ft,Tt,z.data);else if(S.isData3DTexture)zt?(Dt&&e.texStorage3D(i.TEXTURE_3D,mt,bt,z.width,z.height,z.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,ft,Tt,z.data)):e.texImage3D(i.TEXTURE_3D,0,bt,z.width,z.height,z.depth,0,ft,Tt,z.data);else if(S.isFramebufferTexture){if(Dt)if(zt)e.texStorage2D(i.TEXTURE_2D,mt,bt,z.width,z.height);else{let Z=z.width,Q=z.height;for(let yt=0;yt<mt;yt++)e.texImage2D(i.TEXTURE_2D,yt,bt,Z,Q,0,ft,Tt,null),Z>>=1,Q>>=1}}else if(qt.length>0){if(zt&&Dt){let Z=wt(qt[0]);e.texStorage2D(i.TEXTURE_2D,mt,bt,Z.width,Z.height)}for(let Z=0,Q=qt.length;Z<Q;Z++)Rt=qt[Z],zt?N&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,ft,Tt,Rt):e.texImage2D(i.TEXTURE_2D,Z,bt,ft,Tt,Rt);S.generateMipmaps=!1}else if(zt){if(Dt){let Z=wt(z);e.texStorage2D(i.TEXTURE_2D,mt,bt,Z.width,Z.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Tt,z)}else e.texImage2D(i.TEXTURE_2D,0,bt,ft,Tt,z);m(S)&&p(rt),Ut.__version=ot.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function J(E,S,G){if(S.image.length!==6)return;let rt=St(E,S),dt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+G);let ot=n.get(dt);if(dt.version!==ot.__version||rt===!0){e.activeTexture(i.TEXTURE0+G);let Ut=ne.getPrimaries(ne.workingColorSpace),lt=S.colorSpace===Xn?null:ne.getPrimaries(S.colorSpace),Lt=S.colorSpace===Xn||Ut===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let X=S.isCompressedTexture||S.image[0].isCompressedTexture,z=S.image[0]&&S.image[0].isDataTexture,ft=[];for(let Q=0;Q<6;Q++)!X&&!z?ft[Q]=x(S.image[Q],!0,s.maxCubemapSize):ft[Q]=z?S.image[Q].image:S.image[Q],ft[Q]=pt(S,ft[Q]);let Tt=ft[0],bt=r.convert(S.format,S.colorSpace),Rt=r.convert(S.type),qt=_(S.internalFormat,bt,Rt,S.colorSpace),zt=S.isVideoTexture!==!0,Dt=ot.__version===void 0||rt===!0,N=dt.dataReady,mt=I(S,Tt);Et(i.TEXTURE_CUBE_MAP,S);let Z;if(X){zt&&Dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,qt,Tt.width,Tt.height);for(let Q=0;Q<6;Q++){Z=ft[Q].mipmaps;for(let yt=0;yt<Z.length;yt++){let _t=Z[yt];S.format!==an?bt!==null?zt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt,0,0,_t.width,_t.height,bt,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt,qt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt,0,0,_t.width,_t.height,bt,Rt,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt,qt,_t.width,_t.height,0,bt,Rt,_t.data)}}}else{if(Z=S.mipmaps,zt&&Dt){Z.length>0&&mt++;let Q=wt(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,qt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(z){zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ft[Q].width,ft[Q].height,bt,Rt,ft[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,qt,ft[Q].width,ft[Q].height,0,bt,Rt,ft[Q].data);for(let yt=0;yt<Z.length;yt++){let Ot=Z[yt].image[Q].image;zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt+1,0,0,Ot.width,Ot.height,bt,Rt,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt+1,qt,Ot.width,Ot.height,0,bt,Rt,Ot.data)}}else{zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,bt,Rt,ft[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,qt,bt,Rt,ft[Q]);for(let yt=0;yt<Z.length;yt++){let _t=Z[yt];zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt+1,0,0,bt,Rt,_t.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt+1,qt,bt,Rt,_t.image[Q])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),ot.__version=dt.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function ht(E,S,G,rt,dt,ot){let Ut=r.convert(G.format,G.colorSpace),lt=r.convert(G.type),Lt=_(G.internalFormat,Ut,lt,G.colorSpace),X=n.get(S),z=n.get(G);if(z.__renderTarget=S,!X.__hasExternalTextures){let ft=Math.max(1,S.width>>ot),Tt=Math.max(1,S.height>>ot);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,ot,Lt,ft,Tt,S.depth,0,Ut,lt,null):e.texImage2D(dt,ot,Lt,ft,Tt,0,Ut,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),Ct(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,dt,z.__webglTexture,0,at(S)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,dt,z.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function P(E,S,G){if(i.bindRenderbuffer(i.RENDERBUFFER,E),S.depthBuffer){let rt=S.depthTexture,dt=rt&&rt.isDepthTexture?rt.type:null,ot=v(S.stencilBuffer,dt),Ut=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=at(S);Ct(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,ot,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,ot,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ot,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,E)}else{let rt=S.textures;for(let dt=0;dt<rt.length;dt++){let ot=rt[dt],Ut=r.convert(ot.format,ot.colorSpace),lt=r.convert(ot.type),Lt=_(ot.internalFormat,Ut,lt,ot.colorSpace),X=at(S);G&&Ct(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,X,Lt,S.width,S.height):Ct(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,X,Lt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Y(E,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=n.get(S.depthTexture);rt.__renderTarget=S,(!rt.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),K(S.depthTexture,0);let dt=rt.__webglTexture,ot=at(S);if(S.depthTexture.format===Hi)Ct(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0);else if(S.depthTexture.format===$i)Ct(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function O(E){let S=n.get(E),G=E.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==E.depthTexture){let rt=E.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),rt){let dt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,rt.removeEventListener("dispose",dt)};rt.addEventListener("dispose",dt),S.__depthDisposeCallback=dt}S.__boundDepthTexture=rt}if(E.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Y(S.__webglFramebuffer,E)}else if(G){S.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[rt]),S.__webglDepthbuffer[rt]===void 0)S.__webglDepthbuffer[rt]=i.createRenderbuffer(),P(S.__webglDepthbuffer[rt],E,!1);else{let dt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=S.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,ot)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),P(S.__webglDepthbuffer,E,!1);else{let rt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function $(E,S,G){let rt=n.get(E);S!==void 0&&ht(rt.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&O(E)}function st(E){let S=E.texture,G=n.get(E),rt=n.get(S);E.addEventListener("dispose",w);let dt=E.textures,ot=E.isWebGLCubeRenderTarget===!0,Ut=dt.length>1;if(Ut||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=S.version,o.memory.textures++),ot){G.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[lt]=[];for(let Lt=0;Lt<S.mipmaps.length;Lt++)G.__webglFramebuffer[lt][Lt]=i.createFramebuffer()}else G.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let lt=0;lt<S.mipmaps.length;lt++)G.__webglFramebuffer[lt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let lt=0,Lt=dt.length;lt<Lt;lt++){let X=n.get(dt[lt]);X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&Ct(E)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let lt=0;lt<dt.length;lt++){let Lt=dt[lt];G.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[lt]);let X=r.convert(Lt.format,Lt.colorSpace),z=r.convert(Lt.type),ft=_(Lt.internalFormat,X,z,Lt.colorSpace,E.isXRRenderTarget===!0),Tt=at(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,ft,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,G.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),P(G.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),Et(i.TEXTURE_CUBE_MAP,S);for(let lt=0;lt<6;lt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Lt=0;Lt<S.mipmaps.length;Lt++)ht(G.__webglFramebuffer[lt][Lt],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Lt);else ht(G.__webglFramebuffer[lt],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let lt=0,Lt=dt.length;lt<Lt;lt++){let X=dt[lt],z=n.get(X);e.bindTexture(i.TEXTURE_2D,z.__webglTexture),Et(i.TEXTURE_2D,X),ht(G.__webglFramebuffer,E,X,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,0),m(X)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(lt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,rt.__webglTexture),Et(lt,S),S.mipmaps&&S.mipmaps.length>0)for(let Lt=0;Lt<S.mipmaps.length;Lt++)ht(G.__webglFramebuffer[Lt],E,S,i.COLOR_ATTACHMENT0,lt,Lt);else ht(G.__webglFramebuffer,E,S,i.COLOR_ATTACHMENT0,lt,0);m(S)&&p(lt),e.unbindTexture()}E.depthBuffer&&O(E)}function xt(E){let S=E.textures;for(let G=0,rt=S.length;G<rt;G++){let dt=S[G];if(m(dt)){let ot=b(E),Ut=n.get(dt).__webglTexture;e.bindTexture(ot,Ut),p(ot),e.unbindTexture()}}}let At=[],L=[];function ut(E){if(E.samples>0){if(Ct(E)===!1){let S=E.textures,G=E.width,rt=E.height,dt=i.COLOR_BUFFER_BIT,ot=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(E),lt=S.length>1;if(lt)for(let Lt=0;Lt<S.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Lt=0;Lt<S.length;Lt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Lt]);let X=n.get(S[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,X,0)}i.blitFramebuffer(0,0,G,rt,0,0,G,rt,dt,i.NEAREST),l===!0&&(At.length=0,L.length=0,At.push(i.COLOR_ATTACHMENT0+Lt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(At.push(ot),L.push(ot),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,At))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let Lt=0;Lt<S.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Lt]);let X=n.get(S[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,X,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let S=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function at(E){return Math.min(s.maxSamples,E.samples)}function Ct(E){let S=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function vt(E){let S=o.render.frame;c.get(E)!==S&&(c.set(E,S),E.update())}function pt(E,S){let G=E.colorSpace,rt=E.format,dt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||G!==ns&&G!==Xn&&(ne.getTransfer(G)===le?(rt!==an||dt!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function wt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(h.width=E.naturalWidth||E.width,h.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(h.width=E.displayWidth,h.height=E.displayHeight):(h.width=E.width,h.height=E.height),h}this.allocateTextureUnit=U,this.resetTextureUnits=F,this.setTexture2D=K,this.setTexture2DArray=D,this.setTexture3D=it,this.setTextureCube=k,this.rebindTextures=$,this.setupRenderTarget=st,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=O,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=Ct}function sg(i,t){function e(n,s=Xn){let r,o=ne.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===Ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Il)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rl)return i.BYTE;if(n===Pl)return i.SHORT;if(n===Ms)return i.UNSIGNED_SHORT;if(n===Ja)return i.INT;if(n===gi)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===Es)return i.HALF_FLOAT;if(n===Ll)return i.ALPHA;if(n===Dl)return i.RGB;if(n===an)return i.RGBA;if(n===Ul)return i.LUMINANCE;if(n===Nl)return i.LUMINANCE_ALPHA;if(n===Hi)return i.DEPTH_COMPONENT;if(n===$i)return i.DEPTH_STENCIL;if(n===Fl)return i.RED;if(n===ja)return i.RED_INTEGER;if(n===Ol)return i.RG;if(n===tc)return i.RG_INTEGER;if(n===ec)return i.RGBA_INTEGER;if(n===ar||n===cr||n===lr||n===hr)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ko||n===Vo||n===Ho||n===Go)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ko)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wo||n===Xo||n===qo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wo||n===Xo)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yo||n===Zo||n===$o||n===Jo||n===Ko||n===Qo||n===jo||n===ta||n===ea||n===na||n===ia||n===sa||n===ra||n===oa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$o)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ko)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ta)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ea)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===na)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ia)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ra)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ur||n===aa||n===ca)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ur)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===aa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ca)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bl||n===la||n===ha||n===ua)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ur)return r.COMPRESSED_RED_RGTC1_EXT;if(n===la)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ua)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ca=class extends Re{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},cn=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},rg={type:"move"},vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(h,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,g=.005;h.inputState.pinching&&d>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new cn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},og=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ag=`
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

}`,Ra=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new $e,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ie({vertexShader:og,fragmentShader:ag,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new Qi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pa=class extends $n{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,u=null,d=null,f=null,g=null,x=new Ra,m=e.getContextAttributes(),p=null,b=null,_=[],v=[],I=new Yt,T=null,w=new Re;w.viewport=new xe;let A=new Re;A.viewport=new xe;let y=[w,A],M=new Ca,R=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let J=_[B];return J===void 0&&(J=new vs,_[B]=J),J.getTargetRaySpace()},this.getControllerGrip=function(B){let J=_[B];return J===void 0&&(J=new vs,_[B]=J),J.getGripSpace()},this.getHand=function(B){let J=_[B];return J===void 0&&(J=new vs,_[B]=J),J.getHandSpace()};function U(B){let J=v.indexOf(B.inputSource);if(J===-1)return;let ht=_[J];ht!==void 0&&(ht.update(B.inputSource,B.frame,h||o),ht.dispatchEvent({type:B.type,data:B.inputSource}))}function H(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",K);for(let B=0;B<_.length;B++){let J=v[B];J!==null&&(v[B]=null,_[B].disconnect(J))}R=null,F=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,b=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(B){h=B},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",H),s.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let J={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Ln(f.framebufferWidth,f.framebufferHeight,{format:an,type:In,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let J=null,ht=null,P=null;m.depth&&(P=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=m.stencil?$i:Hi,ht=m.stencil?Zi:gi);let Y={colorFormat:e.RGBA8,depthFormat:P,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Y),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new Ln(d.textureWidth,d.textureHeight,{format:an,type:In,depthTexture:new Er(d.textureWidth,d.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),St.setContext(s),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function K(B){for(let J=0;J<B.removed.length;J++){let ht=B.removed[J],P=v.indexOf(ht);P>=0&&(v[P]=null,_[P].disconnect(ht))}for(let J=0;J<B.added.length;J++){let ht=B.added[J],P=v.indexOf(ht);if(P===-1){for(let O=0;O<_.length;O++)if(O>=v.length){v.push(ht),P=O;break}else if(v[O]===null){v[O]=ht,P=O;break}if(P===-1)break}let Y=_[P];Y&&Y.connect(ht)}}let D=new V,it=new V;function k(B,J,ht){D.setFromMatrixPosition(J.matrixWorld),it.setFromMatrixPosition(ht.matrixWorld);let P=D.distanceTo(it),Y=J.projectionMatrix.elements,O=ht.projectionMatrix.elements,$=Y[14]/(Y[10]-1),st=Y[14]/(Y[10]+1),xt=(Y[9]+1)/Y[5],At=(Y[9]-1)/Y[5],L=(Y[8]-1)/Y[0],ut=(O[8]+1)/O[0],at=$*L,Ct=$*ut,vt=P/(-L+ut),pt=vt*-L;if(J.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(pt),B.translateZ(vt),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),Y[10]===-1)B.projectionMatrix.copy(J.projectionMatrix),B.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let wt=$+vt,E=st+vt,S=at-pt,G=Ct+(P-pt),rt=xt*st/E*wt,dt=At*st/E*wt;B.projectionMatrix.makePerspective(S,G,rt,dt,wt,E),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function et(B,J){J===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(J.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let J=B.near,ht=B.far;x.texture!==null&&(x.depthNear>0&&(J=x.depthNear),x.depthFar>0&&(ht=x.depthFar)),M.near=A.near=w.near=J,M.far=A.far=w.far=ht,(R!==M.near||F!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,F=M.far),w.layers.mask=B.layers.mask|2,A.layers.mask=B.layers.mask|4,M.layers.mask=w.layers.mask|A.layers.mask;let P=B.parent,Y=M.cameras;et(M,P);for(let O=0;O<Y.length;O++)et(Y[O],P);Y.length===2?k(M,w,A):M.projectionMatrix.copy(w.projectionMatrix),ct(B,M,P)};function ct(B,J,ht){ht===null?B.matrix.copy(J.matrixWorld):(B.matrix.copy(ht.matrixWorld),B.matrix.invert(),B.matrix.multiply(J.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(J.projectionMatrix),B.projectionMatrixInverse.copy(J.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=da*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(B){l=B,d!==null&&(d.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let gt=null;function Et(B,J){if(c=J.getViewerPose(h||o),g=J,c!==null){let ht=c.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let P=!1;ht.length!==M.cameras.length&&(M.cameras.length=0,P=!0);for(let O=0;O<ht.length;O++){let $=ht[O],st=null;if(f!==null)st=f.getViewport($);else{let At=u.getViewSubImage(d,$);st=At.viewport,O===0&&(t.setRenderTargetTextures(b,At.colorTexture,d.ignoreDepthValues?void 0:At.depthStencilTexture),t.setRenderTarget(b))}let xt=y[O];xt===void 0&&(xt=new Re,xt.layers.enable(O),xt.viewport=new xe,y[O]=xt),xt.matrix.fromArray($.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray($.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(st.x,st.y,st.width,st.height),O===0&&(M.matrix.copy(xt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),P===!0&&M.cameras.push(xt)}let Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")){let O=u.getDepthInformation(ht[0]);O&&O.isValid&&O.texture&&x.init(t,O,s.renderState)}}for(let ht=0;ht<_.length;ht++){let P=v[ht],Y=_[ht];P!==null&&Y!==void 0&&Y.update(P,J,h||o)}gt&&gt(B,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let St=new Gl;St.setAnimationLoop(Et),this.setAnimationLoop=function(B){gt=B},this.dispose=function(){}}},li=new hn,cg=new pe;function lg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Hl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),c(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,_):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ge&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ge&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),_=b.envMap,v=b.envMapRotation;_&&(m.envMap.value=_,li.copy(v),li.x*=-1,li.y*=-1,li.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),m.envMapRotation.value.setFromMatrix4(cg.makeRotationFromEuler(li)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ge&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,_){let v=_.program;n.uniformBlockBinding(b,v)}function h(b,_){let v=s[b.id];v===void 0&&(g(b),v=c(b),s[b.id]=v,b.addEventListener("dispose",m));let I=_.program;n.updateUBOMapping(b,I);let T=t.render.frame;r[b.id]!==T&&(d(b),r[b.id]=T)}function c(b){let _=u();b.__bindingPointIndex=_;let v=i.createBuffer(),I=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,I,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let _=s[b.id],v=b.uniforms,I=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,w=v.length;T<w;T++){let A=Array.isArray(v[T])?v[T]:[v[T]];for(let y=0,M=A.length;y<M;y++){let R=A[y];if(f(R,T,y,I)===!0){let F=R.__offset,U=Array.isArray(R.value)?R.value:[R.value],H=0;for(let K=0;K<U.length;K++){let D=U[K],it=x(D);typeof D=="number"||typeof D=="boolean"?(R.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,F+H,R.__data)):D.isMatrix3?(R.__data[0]=D.elements[0],R.__data[1]=D.elements[1],R.__data[2]=D.elements[2],R.__data[3]=0,R.__data[4]=D.elements[3],R.__data[5]=D.elements[4],R.__data[6]=D.elements[5],R.__data[7]=0,R.__data[8]=D.elements[6],R.__data[9]=D.elements[7],R.__data[10]=D.elements[8],R.__data[11]=0):(D.toArray(R.__data,H),H+=it.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,_,v,I){let T=b.value,w=_+"_"+v;if(I[w]===void 0)return typeof T=="number"||typeof T=="boolean"?I[w]=T:I[w]=T.clone(),!0;{let A=I[w];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return I[w]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function g(b){let _=b.uniforms,v=0,I=16;for(let w=0,A=_.length;w<A;w++){let y=Array.isArray(_[w])?_[w]:[_[w]];for(let M=0,R=y.length;M<R;M++){let F=y[M],U=Array.isArray(F.value)?F.value:[F.value];for(let H=0,K=U.length;H<K;H++){let D=U[H],it=x(D),k=v%I,et=k%it.boundary,ct=k+et;v+=et,ct!==0&&I-ct<it.storage&&(v+=I-ct),F.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=it.storage}}}let T=v%I;return T>0&&(v+=I-T),b.__size=v,b.__cache={},this}function x(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function m(b){let _=b.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:h,dispose:p}}var ji=class{constructor(t={}){let{canvas:e=du(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,b=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qe,this.toneMapping=Yn,this.toneMappingExposure=1;let v=this,I=!1,T=0,w=0,A=null,y=-1,M=null,R=new xe,F=new xe,U=null,H=new oe(0),K=0,D=e.width,it=e.height,k=1,et=null,ct=null,gt=new xe(0,0,D,it),Et=new xe(0,0,D,it),St=!1,B=new Sr,J=!1,ht=!1,P=new pe,Y=new pe,O=new V,$=new xe,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function At(){return A===null?k:1}let L=n;function ut(C,W){return e.getContext(C,W)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${$a}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),L===null){let W="webgl2";if(L=ut(W,C),L===null)throw ut(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let at,Ct,vt,pt,wt,E,S,G,rt,dt,ot,Ut,lt,Lt,X,z,ft,Tt,bt,Rt,qt,zt,Dt,N;function mt(){at=new Ap(L),at.init(),zt=new sg(L,at),Ct=new yp(L,at,t,zt),vt=new eg(L,at),Ct.reverseDepthBuffer&&d&&vt.buffers.depth.setReversed(!0),pt=new Rp(L),wt=new Hm,E=new ig(L,at,vt,wt,Ct,zt,pt),S=new bp(v),G=new Ep(v),rt=new Nu(L),Dt=new vp(L,rt),dt=new Tp(L,rt,pt,Dt),ot=new Ip(L,dt,rt,pt),bt=new Pp(L,Ct,E),z=new Mp(wt),Ut=new Vm(v,S,G,at,Ct,Dt,z),lt=new lg(v,wt),Lt=new Wm,X=new Jm(at),Tt=new xp(v,S,G,vt,ot,f,l),ft=new jm(v,ot,Ct),N=new hg(L,pt,Ct,vt),Rt=new _p(L,at,pt),qt=new Cp(L,at,pt),pt.programs=Ut.programs,v.capabilities=Ct,v.extensions=at,v.properties=wt,v.renderLists=Lt,v.shadowMap=ft,v.state=vt,v.info=pt}mt();let Z=new Pa(v,L);this.xr=Z,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=at.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=at.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(C){C!==void 0&&(k=C,this.setSize(D,it,!1))},this.getSize=function(C){return C.set(D,it)},this.setSize=function(C,W,tt=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=C,it=W,e.width=Math.floor(C*k),e.height=Math.floor(W*k),tt===!0&&(e.style.width=C+"px",e.style.height=W+"px"),this.setViewport(0,0,C,W)},this.getDrawingBufferSize=function(C){return C.set(D*k,it*k).floor()},this.setDrawingBufferSize=function(C,W,tt){D=C,it=W,k=tt,e.width=Math.floor(C*tt),e.height=Math.floor(W*tt),this.setViewport(0,0,C,W)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(gt)},this.setViewport=function(C,W,tt,nt){C.isVector4?gt.set(C.x,C.y,C.z,C.w):gt.set(C,W,tt,nt),vt.viewport(R.copy(gt).multiplyScalar(k).round())},this.getScissor=function(C){return C.copy(Et)},this.setScissor=function(C,W,tt,nt){C.isVector4?Et.set(C.x,C.y,C.z,C.w):Et.set(C,W,tt,nt),vt.scissor(F.copy(Et).multiplyScalar(k).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(C){vt.setScissorTest(St=C)},this.setOpaqueSort=function(C){et=C},this.setTransparentSort=function(C){ct=C},this.getClearColor=function(C){return C.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor.apply(Tt,arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha.apply(Tt,arguments)},this.clear=function(C=!0,W=!0,tt=!0){let nt=0;if(C){let q=!1;if(A!==null){let Pt=A.texture.format;q=Pt===ec||Pt===tc||Pt===ja}if(q){let Pt=A.texture.type,Ft=Pt===In||Pt===gi||Pt===Ms||Pt===Zi||Pt===Ka||Pt===Qa,kt=Tt.getClearColor(),Vt=Tt.getClearAlpha(),$t=kt.r,Kt=kt.g,Ht=kt.b;Ft?(g[0]=$t,g[1]=Kt,g[2]=Ht,g[3]=Vt,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=$t,x[1]=Kt,x[2]=Ht,x[3]=Vt,L.clearBufferiv(L.COLOR,0,x))}else nt|=L.COLOR_BUFFER_BIT}W&&(nt|=L.DEPTH_BUFFER_BIT),tt&&(nt|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Lt.dispose(),X.dispose(),wt.dispose(),S.dispose(),G.dispose(),ot.dispose(),Dt.dispose(),N.dispose(),Ut.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",vn),Z.removeEventListener("sessionend",mn),ee.stop()};function Q(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let C=pt.autoReset,W=ft.enabled,tt=ft.autoUpdate,nt=ft.needsUpdate,q=ft.type;mt(),pt.autoReset=C,ft.enabled=W,ft.autoUpdate=tt,ft.needsUpdate=nt,ft.type=q}function _t(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ot(C){let W=C.target;W.removeEventListener("dispose",Ot),Zt(W)}function Zt(C){Gt(C),wt.remove(C)}function Gt(C){let W=wt.get(C).programs;W!==void 0&&(W.forEach(function(tt){Ut.releaseProgram(tt)}),C.isShaderMaterial&&Ut.releaseShaderCache(C))}this.renderBufferDirect=function(C,W,tt,nt,q,Pt){W===null&&(W=st);let Ft=q.isMesh&&q.matrixWorld.determinant()<0,kt=Fn(C,W,tt,nt,q);vt.setMaterial(nt,Ft);let Vt=tt.index,$t=1;if(nt.wireframe===!0){if(Vt=dt.getWireframeAttribute(tt),Vt===void 0)return;$t=2}let Kt=tt.drawRange,Ht=tt.attributes.position,ie=Kt.start*$t,ue=(Kt.start+Kt.count)*$t;Pt!==null&&(ie=Math.max(ie,Pt.start*$t),ue=Math.min(ue,(Pt.start+Pt.count)*$t)),Vt!==null?(ie=Math.max(ie,0),ue=Math.min(ue,Vt.count)):Ht!=null&&(ie=Math.max(ie,0),ue=Math.min(ue,Ht.count));let fe=ue-ie;if(fe<0||fe===1/0)return;Dt.setup(q,nt,kt,tt,Vt);let Ve,se=Rt;if(Vt!==null&&(Ve=rt.get(Vt),se=qt,se.setIndex(Ve)),q.isMesh)nt.wireframe===!0?(vt.setLineWidth(nt.wireframeLinewidth*At()),se.setMode(L.LINES)):se.setMode(L.TRIANGLES);else if(q.isLine){let Wt=nt.linewidth;Wt===void 0&&(Wt=1),vt.setLineWidth(Wt*At()),q.isLineSegments?se.setMode(L.LINES):q.isLineLoop?se.setMode(L.LINE_LOOP):se.setMode(L.LINE_STRIP)}else q.isPoints?se.setMode(L.POINTS):q.isSprite&&se.setMode(L.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)se.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))se.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Wt=q._multiDrawStarts,yn=q._multiDrawCounts,re=q._multiDrawCount,nn=Vt?rt.get(Vt).bytesPerElement:1,Ei=wt.get(nt).currentProgram.getUniforms();for(let Xe=0;Xe<re;Xe++)Ei.setValue(L,"_gl_DrawID",Xe),se.render(Wt[Xe]/nn,yn[Xe])}else if(q.isInstancedMesh)se.renderInstances(ie,fe,q.count);else if(tt.isInstancedBufferGeometry){let Wt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,yn=Math.min(tt.instanceCount,Wt);se.renderInstances(ie,fe,yn)}else se.render(ie,fe)};function Bt(C,W,tt){C.transparent===!0&&C.side===je&&C.forceSinglePass===!1?(C.side=Ge,C.needsUpdate=!0,he(C,W,tt),C.side=Zn,C.needsUpdate=!0,he(C,W,tt),C.side=je):he(C,W,tt)}this.compile=function(C,W,tt=null){tt===null&&(tt=C),p=X.get(tt),p.init(W),_.push(p),tt.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),C!==tt&&C.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let nt=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Pt=q.material;if(Pt)if(Array.isArray(Pt))for(let Ft=0;Ft<Pt.length;Ft++){let kt=Pt[Ft];Bt(kt,tt,q),nt.add(kt)}else Bt(Pt,tt,q),nt.add(Pt)}),_.pop(),p=null,nt},this.compileAsync=function(C,W,tt=null){let nt=this.compile(C,W,tt);return new Promise(q=>{function Pt(){if(nt.forEach(function(Ft){wt.get(Ft).currentProgram.isReady()&&nt.delete(Ft)}),nt.size===0){q(C);return}setTimeout(Pt,10)}at.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let ce=null;function Me(C){ce&&ce(C)}function vn(){ee.stop()}function mn(){ee.start()}let ee=new Gl;ee.setAnimationLoop(Me),typeof self<"u"&&ee.setContext(self),this.setAnimationLoop=function(C){ce=C,Z.setAnimationLoop(C),C===null?ee.stop():ee.start()},Z.addEventListener("sessionstart",vn),Z.addEventListener("sessionend",mn),this.render=function(C,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(W),W=Z.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,W,A),p=X.get(C,_.length),p.init(W),_.push(p),Y.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),B.setFromProjectionMatrix(Y),ht=this.localClippingEnabled,J=z.init(this.clippingPlanes,ht),m=Lt.get(C,b.length),m.init(),b.push(m),Z.enabled===!0&&Z.isPresenting===!0){let Pt=v.xr.getDepthSensingMesh();Pt!==null&&_n(Pt,W,-1/0,v.sortObjects)}_n(C,W,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(et,ct),xt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,xt&&Tt.addToRenderList(m,C),this.info.render.frame++,J===!0&&z.beginShadows();let tt=p.state.shadowsArray;ft.render(tt,C,W),J===!0&&z.endShadows(),this.info.autoReset===!0&&this.info.reset();let nt=m.opaque,q=m.transmissive;if(p.setupLights(),W.isArrayCamera){let Pt=W.cameras;if(q.length>0)for(let Ft=0,kt=Pt.length;Ft<kt;Ft++){let Vt=Pt[Ft];Fs(nt,q,C,Vt)}xt&&Tt.render(C);for(let Ft=0,kt=Pt.length;Ft<kt;Ft++){let Vt=Pt[Ft];as(m,C,Vt,Vt.viewport)}}else q.length>0&&Fs(nt,q,C,W),xt&&Tt.render(C),as(m,C,W);A!==null&&(E.updateMultisampleRenderTarget(A),E.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(v,C,W),Dt.resetDefaultState(),y=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],J===!0&&z.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function _n(C,W,tt,nt){if(C.visible===!1)return;if(C.layers.test(W.layers)){if(C.isGroup)tt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(W);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||B.intersectsSprite(C)){nt&&$.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Y);let Ft=ot.update(C),kt=C.material;kt.visible&&m.push(C,Ft,kt,tt,$.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||B.intersectsObject(C))){let Ft=ot.update(C),kt=C.material;if(nt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),$.copy(C.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),$.copy(Ft.boundingSphere.center)),$.applyMatrix4(C.matrixWorld).applyMatrix4(Y)),Array.isArray(kt)){let Vt=Ft.groups;for(let $t=0,Kt=Vt.length;$t<Kt;$t++){let Ht=Vt[$t],ie=kt[Ht.materialIndex];ie&&ie.visible&&m.push(C,Ft,ie,tt,$.z,Ht)}}else kt.visible&&m.push(C,Ft,kt,tt,$.z,null)}}let Pt=C.children;for(let Ft=0,kt=Pt.length;Ft<kt;Ft++)_n(Pt[Ft],W,tt,nt)}function as(C,W,tt,nt){let q=C.opaque,Pt=C.transmissive,Ft=C.transparent;p.setupLightsView(tt),J===!0&&z.setGlobalState(v.clippingPlanes,tt),nt&&vt.viewport(R.copy(nt)),q.length>0&&wi(q,W,tt),Pt.length>0&&wi(Pt,W,tt),Ft.length>0&&wi(Ft,W,tt),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Fs(C,W,tt,nt){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[nt.id]===void 0&&(p.state.transmissionRenderTarget[nt.id]=new Ln(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?Es:In,minFilter:mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let Pt=p.state.transmissionRenderTarget[nt.id],Ft=nt.viewport||R;Pt.setSize(Ft.z,Ft.w);let kt=v.getRenderTarget();v.setRenderTarget(Pt),v.getClearColor(H),K=v.getClearAlpha(),K<1&&v.setClearColor(16777215,.5),v.clear(),xt&&Tt.render(tt);let Vt=v.toneMapping;v.toneMapping=Yn;let $t=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),p.setupLightsView(nt),J===!0&&z.setGlobalState(v.clippingPlanes,nt),wi(C,tt,nt),E.updateMultisampleRenderTarget(Pt),E.updateRenderTargetMipmap(Pt),at.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Ht=0,ie=W.length;Ht<ie;Ht++){let ue=W[Ht],fe=ue.object,Ve=ue.geometry,se=ue.material,Wt=ue.group;if(se.side===je&&fe.layers.test(nt.layers)){let yn=se.side;se.side=Ge,se.needsUpdate=!0,Os(fe,tt,nt,Ve,se,Wt),se.side=yn,se.needsUpdate=!0,Kt=!0}}Kt===!0&&(E.updateMultisampleRenderTarget(Pt),E.updateRenderTargetMipmap(Pt))}v.setRenderTarget(kt),v.setClearColor(H,K),$t!==void 0&&(nt.viewport=$t),v.toneMapping=Vt}function wi(C,W,tt){let nt=W.isScene===!0?W.overrideMaterial:null;for(let q=0,Pt=C.length;q<Pt;q++){let Ft=C[q],kt=Ft.object,Vt=Ft.geometry,$t=nt===null?Ft.material:nt,Kt=Ft.group;kt.layers.test(tt.layers)&&Os(kt,W,tt,Vt,$t,Kt)}}function Os(C,W,tt,nt,q,Pt){C.onBeforeRender(v,W,tt,nt,q,Pt),C.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(v,W,tt,nt,C,Pt),q.transparent===!0&&q.side===je&&q.forceSinglePass===!1?(q.side=Ge,q.needsUpdate=!0,v.renderBufferDirect(tt,W,nt,q,C,Pt),q.side=Zn,q.needsUpdate=!0,v.renderBufferDirect(tt,W,nt,q,C,Pt),q.side=je):v.renderBufferDirect(tt,W,nt,q,C,Pt),C.onAfterRender(v,W,tt,nt,q,Pt)}function he(C,W,tt){W.isScene!==!0&&(W=st);let nt=wt.get(C),q=p.state.lights,Pt=p.state.shadowsArray,Ft=q.state.version,kt=Ut.getParameters(C,q.state,Pt,W,tt),Vt=Ut.getProgramCacheKey(kt),$t=nt.programs;nt.environment=C.isMeshStandardMaterial?W.environment:null,nt.fog=W.fog,nt.envMap=(C.isMeshStandardMaterial?G:S).get(C.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&C.envMap===null?W.environmentRotation:C.envMapRotation,$t===void 0&&(C.addEventListener("dispose",Ot),$t=new Map,nt.programs=$t);let Kt=$t.get(Vt);if(Kt!==void 0){if(nt.currentProgram===Kt&&nt.lightsStateVersion===Ft)return ke(C,kt),Kt}else kt.uniforms=Ut.getUniforms(C),C.onBeforeCompile(kt,v),Kt=Ut.acquireProgram(kt,Vt),$t.set(Vt,Kt),nt.uniforms=kt.uniforms;let Ht=nt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ht.clippingPlanes=z.uniform),ke(C,kt),nt.needsLights=qr(C),nt.lightsStateVersion=Ft,nt.needsLights&&(Ht.ambientLightColor.value=q.state.ambient,Ht.lightProbe.value=q.state.probe,Ht.directionalLights.value=q.state.directional,Ht.directionalLightShadows.value=q.state.directionalShadow,Ht.spotLights.value=q.state.spot,Ht.spotLightShadows.value=q.state.spotShadow,Ht.rectAreaLights.value=q.state.rectArea,Ht.ltc_1.value=q.state.rectAreaLTC1,Ht.ltc_2.value=q.state.rectAreaLTC2,Ht.pointLights.value=q.state.point,Ht.pointLightShadows.value=q.state.pointShadow,Ht.hemisphereLights.value=q.state.hemi,Ht.directionalShadowMap.value=q.state.directionalShadowMap,Ht.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ht.spotShadowMap.value=q.state.spotShadowMap,Ht.spotLightMatrix.value=q.state.spotLightMatrix,Ht.spotLightMap.value=q.state.spotLightMap,Ht.pointShadowMap.value=q.state.pointShadowMap,Ht.pointShadowMatrix.value=q.state.pointShadowMatrix),nt.currentProgram=Kt,nt.uniformsList=null,Kt}function ge(C){if(C.uniformsList===null){let W=C.currentProgram.getUniforms();C.uniformsList=Wi.seqWithValue(W.seq,C.uniforms)}return C.uniformsList}function ke(C,W){let tt=wt.get(C);tt.outputColorSpace=W.outputColorSpace,tt.batching=W.batching,tt.batchingColor=W.batchingColor,tt.instancing=W.instancing,tt.instancingColor=W.instancingColor,tt.instancingMorph=W.instancingMorph,tt.skinning=W.skinning,tt.morphTargets=W.morphTargets,tt.morphNormals=W.morphNormals,tt.morphColors=W.morphColors,tt.morphTargetsCount=W.morphTargetsCount,tt.numClippingPlanes=W.numClippingPlanes,tt.numIntersection=W.numClipIntersection,tt.vertexAlphas=W.vertexAlphas,tt.vertexTangents=W.vertexTangents,tt.toneMapping=W.toneMapping}function Fn(C,W,tt,nt,q){W.isScene!==!0&&(W=st),E.resetTextureUnits();let Pt=W.fog,Ft=nt.isMeshStandardMaterial?W.environment:null,kt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ns,Vt=(nt.isMeshStandardMaterial?G:S).get(nt.envMap||Ft),$t=nt.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Kt=!!tt.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Ht=!!tt.morphAttributes.position,ie=!!tt.morphAttributes.normal,ue=!!tt.morphAttributes.color,fe=Yn;nt.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(fe=v.toneMapping);let Ve=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,se=Ve!==void 0?Ve.length:0,Wt=wt.get(nt),yn=p.state.lights;if(J===!0&&(ht===!0||C!==M)){let Je=C===M&&nt.id===y;z.setState(nt,C,Je)}let re=!1;nt.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==yn.state.version||Wt.outputColorSpace!==kt||q.isBatchedMesh&&Wt.batching===!1||!q.isBatchedMesh&&Wt.batching===!0||q.isBatchedMesh&&Wt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Wt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Wt.instancing===!1||!q.isInstancedMesh&&Wt.instancing===!0||q.isSkinnedMesh&&Wt.skinning===!1||!q.isSkinnedMesh&&Wt.skinning===!0||q.isInstancedMesh&&Wt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Wt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Wt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Wt.instancingMorph===!1&&q.morphTexture!==null||Wt.envMap!==Vt||nt.fog===!0&&Wt.fog!==Pt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==z.numPlanes||Wt.numIntersection!==z.numIntersection)||Wt.vertexAlphas!==$t||Wt.vertexTangents!==Kt||Wt.morphTargets!==Ht||Wt.morphNormals!==ie||Wt.morphColors!==ue||Wt.toneMapping!==fe||Wt.morphTargetsCount!==se)&&(re=!0):(re=!0,Wt.__version=nt.version);let nn=Wt.currentProgram;re===!0&&(nn=he(nt,W,q));let Ei=!1,Xe=!1,ls=!1,de=nn.getUniforms(),gn=Wt.uniforms;if(vt.useProgram(nn.program)&&(Ei=!0,Xe=!0,ls=!0),nt.id!==y&&(y=nt.id,Xe=!0),Ei||M!==C){vt.buffers.depth.getReversed()?(P.copy(C.projectionMatrix),mu(P),gu(P),de.setValue(L,"projectionMatrix",P)):de.setValue(L,"projectionMatrix",C.projectionMatrix),de.setValue(L,"viewMatrix",C.matrixWorldInverse);let On=de.map.cameraPosition;On!==void 0&&On.setValue(L,O.setFromMatrixPosition(C.matrixWorld)),Ct.logarithmicDepthBuffer&&de.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&de.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,Xe=!0,ls=!0)}if(q.isSkinnedMesh){de.setOptional(L,q,"bindMatrix"),de.setOptional(L,q,"bindMatrixInverse");let Je=q.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),de.setValue(L,"boneTexture",Je.boneTexture,E))}q.isBatchedMesh&&(de.setOptional(L,q,"batchingTexture"),de.setValue(L,"batchingTexture",q._matricesTexture,E),de.setOptional(L,q,"batchingIdTexture"),de.setValue(L,"batchingIdTexture",q._indirectTexture,E),de.setOptional(L,q,"batchingColorTexture"),q._colorsTexture!==null&&de.setValue(L,"batchingColorTexture",q._colorsTexture,E));let hs=tt.morphAttributes;if((hs.position!==void 0||hs.normal!==void 0||hs.color!==void 0)&&bt.update(q,tt,nn),(Xe||Wt.receiveShadow!==q.receiveShadow)&&(Wt.receiveShadow=q.receiveShadow,de.setValue(L,"receiveShadow",q.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(gn.envMap.value=Vt,gn.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&W.environment!==null&&(gn.envMapIntensity.value=W.environmentIntensity),Xe&&(de.setValue(L,"toneMappingExposure",v.toneMappingExposure),Wt.needsLights&&cs(gn,ls),Pt&&nt.fog===!0&&lt.refreshFogUniforms(gn,Pt),lt.refreshMaterialUniforms(gn,nt,k,it,p.state.transmissionRenderTarget[C.id]),Wi.upload(L,ge(Wt),gn,E)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Wi.upload(L,ge(Wt),gn,E),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&de.setValue(L,"center",q.center),de.setValue(L,"modelViewMatrix",q.modelViewMatrix),de.setValue(L,"normalMatrix",q.normalMatrix),de.setValue(L,"modelMatrix",q.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){let Je=nt.uniformsGroups;for(let On=0,Bn=Je.length;On<Bn;On++){let Mc=Je[On];N.update(Mc,nn),N.bind(Mc,nn)}}return nn}function cs(C,W){C.ambientLightColor.needsUpdate=W,C.lightProbe.needsUpdate=W,C.directionalLights.needsUpdate=W,C.directionalLightShadows.needsUpdate=W,C.pointLights.needsUpdate=W,C.pointLightShadows.needsUpdate=W,C.spotLights.needsUpdate=W,C.spotLightShadows.needsUpdate=W,C.rectAreaLights.needsUpdate=W,C.hemisphereLights.needsUpdate=W}function qr(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,W,tt){wt.get(C.texture).__webglTexture=W,wt.get(C.depthTexture).__webglTexture=tt;let nt=wt.get(C);nt.__hasExternalTextures=!0,nt.__autoAllocateDepthBuffer=tt===void 0,nt.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),nt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,W){let tt=wt.get(C);tt.__webglFramebuffer=W,tt.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(C,W=0,tt=0){A=C,T=W,w=tt;let nt=!0,q=null,Pt=!1,Ft=!1;if(C){let Vt=wt.get(C);if(Vt.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(L.FRAMEBUFFER,null),nt=!1;else if(Vt.__webglFramebuffer===void 0)E.setupRenderTarget(C);else if(Vt.__hasExternalTextures)E.rebindTextures(C,wt.get(C.texture).__webglTexture,wt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ht=C.depthTexture;if(Vt.__boundDepthTexture!==Ht){if(Ht!==null&&wt.has(Ht)&&(C.width!==Ht.image.width||C.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(C)}}let $t=C.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Ft=!0);let Kt=wt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Kt[W])?q=Kt[W][tt]:q=Kt[W],Pt=!0):C.samples>0&&E.useMultisampledRTT(C)===!1?q=wt.get(C).__webglMultisampledFramebuffer:Array.isArray(Kt)?q=Kt[tt]:q=Kt,R.copy(C.viewport),F.copy(C.scissor),U=C.scissorTest}else R.copy(gt).multiplyScalar(k).floor(),F.copy(Et).multiplyScalar(k).floor(),U=St;if(vt.bindFramebuffer(L.FRAMEBUFFER,q)&&nt&&vt.drawBuffers(C,q),vt.viewport(R),vt.scissor(F),vt.setScissorTest(U),Pt){let Vt=wt.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+W,Vt.__webglTexture,tt)}else if(Ft){let Vt=wt.get(C.texture),$t=W||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Vt.__webglTexture,tt||0,$t)}y=-1},this.readRenderTargetPixels=function(C,W,tt,nt,q,Pt,Ft){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=wt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ft!==void 0&&(kt=kt[Ft]),kt){vt.bindFramebuffer(L.FRAMEBUFFER,kt);try{let Vt=C.texture,$t=Vt.format,Kt=Vt.type;if(!Ct.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ct.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=C.width-nt&&tt>=0&&tt<=C.height-q&&L.readPixels(W,tt,nt,q,zt.convert($t),zt.convert(Kt),Pt)}finally{let Vt=A!==null?wt.get(A).__webglFramebuffer:null;vt.bindFramebuffer(L.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(C,W,tt,nt,q,Pt,Ft){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=wt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ft!==void 0&&(kt=kt[Ft]),kt){let Vt=C.texture,$t=Vt.format,Kt=Vt.type;if(!Ct.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ct.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=C.width-nt&&tt>=0&&tt<=C.height-q){vt.bindFramebuffer(L.FRAMEBUFFER,kt);let Ht=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ht),L.bufferData(L.PIXEL_PACK_BUFFER,Pt.byteLength,L.STREAM_READ),L.readPixels(W,tt,nt,q,zt.convert($t),zt.convert(Kt),0);let ie=A!==null?wt.get(A).__webglFramebuffer:null;vt.bindFramebuffer(L.FRAMEBUFFER,ie);let ue=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await pu(L,ue,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ht),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Pt),L.deleteBuffer(Ht),L.deleteSync(ue),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,W=null,tt=0){C.isTexture!==!0&&(gs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,C=arguments[1]);let nt=Math.pow(2,-tt),q=Math.floor(C.image.width*nt),Pt=Math.floor(C.image.height*nt),Ft=W!==null?W.x:0,kt=W!==null?W.y:0;E.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,tt,0,0,Ft,kt,q,Pt),vt.unbindTexture()},this.copyTextureToTexture=function(C,W,tt=null,nt=null,q=0){C.isTexture!==!0&&(gs("WebGLRenderer: copyTextureToTexture function signature has changed."),nt=arguments[0]||null,C=arguments[1],W=arguments[2],q=arguments[3]||0,tt=null);let Pt,Ft,kt,Vt,$t,Kt,Ht,ie,ue,fe=C.isCompressedTexture?C.mipmaps[q]:C.image;tt!==null?(Pt=tt.max.x-tt.min.x,Ft=tt.max.y-tt.min.y,kt=tt.isBox3?tt.max.z-tt.min.z:1,Vt=tt.min.x,$t=tt.min.y,Kt=tt.isBox3?tt.min.z:0):(Pt=fe.width,Ft=fe.height,kt=fe.depth||1,Vt=0,$t=0,Kt=0),nt!==null?(Ht=nt.x,ie=nt.y,ue=nt.z):(Ht=0,ie=0,ue=0);let Ve=zt.convert(W.format),se=zt.convert(W.type),Wt;W.isData3DTexture?(E.setTexture3D(W,0),Wt=L.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(E.setTexture2DArray(W,0),Wt=L.TEXTURE_2D_ARRAY):(E.setTexture2D(W,0),Wt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,W.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,W.unpackAlignment);let yn=L.getParameter(L.UNPACK_ROW_LENGTH),re=L.getParameter(L.UNPACK_IMAGE_HEIGHT),nn=L.getParameter(L.UNPACK_SKIP_PIXELS),Ei=L.getParameter(L.UNPACK_SKIP_ROWS),Xe=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,fe.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,fe.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Vt),L.pixelStorei(L.UNPACK_SKIP_ROWS,$t),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Kt);let ls=C.isDataArrayTexture||C.isData3DTexture,de=W.isDataArrayTexture||W.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let gn=wt.get(C),hs=wt.get(W),Je=wt.get(gn.__renderTarget),On=wt.get(hs.__renderTarget);vt.bindFramebuffer(L.READ_FRAMEBUFFER,Je.__webglFramebuffer),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let Bn=0;Bn<kt;Bn++)ls&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,wt.get(C).__webglTexture,q,Kt+Bn),C.isDepthTexture?(de&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,wt.get(W).__webglTexture,q,ue+Bn),L.blitFramebuffer(Vt,$t,Pt,Ft,Ht,ie,Pt,Ft,L.DEPTH_BUFFER_BIT,L.NEAREST)):de?L.copyTexSubImage3D(Wt,q,Ht,ie,ue+Bn,Vt,$t,Pt,Ft):L.copyTexSubImage2D(Wt,q,Ht,ie,ue+Bn,Vt,$t,Pt,Ft);vt.bindFramebuffer(L.READ_FRAMEBUFFER,null),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else de?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(Wt,q,Ht,ie,ue,Pt,Ft,kt,Ve,se,fe.data):W.isCompressedArrayTexture?L.compressedTexSubImage3D(Wt,q,Ht,ie,ue,Pt,Ft,kt,Ve,fe.data):L.texSubImage3D(Wt,q,Ht,ie,ue,Pt,Ft,kt,Ve,se,fe):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,q,Ht,ie,Pt,Ft,Ve,se,fe.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,q,Ht,ie,fe.width,fe.height,Ve,fe.data):L.texSubImage2D(L.TEXTURE_2D,q,Ht,ie,Pt,Ft,Ve,se,fe);L.pixelStorei(L.UNPACK_ROW_LENGTH,yn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,re),L.pixelStorei(L.UNPACK_SKIP_PIXELS,nn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ei),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Xe),q===0&&W.generateMipmaps&&L.generateMipmap(Wt),vt.unbindTexture()},this.copyTextureToTexture3D=function(C,W,tt=null,nt=null,q=0){return C.isTexture!==!0&&(gs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),tt=arguments[0]||null,nt=arguments[1]||null,C=arguments[2],W=arguments[3],q=arguments[4]||0),gs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,W,tt,nt,q)},this.initRenderTarget=function(C){wt.get(C).__webglFramebuffer===void 0&&E.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?E.setTextureCube(C,0):C.isData3DTexture?E.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?E.setTexture2DArray(C,0):E.setTexture2D(C,0),vt.unbindTexture()},this.resetState=function(){T=0,w=0,A=null,vt.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var ts=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Dn=class extends Pe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Ar=class extends $e{constructor(t,e,n,s,r,o,a,l,h){super(t,e,n,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let c=n[s],d=n[s+1]-c,f=(o-c)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Yt:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new V,s=[],r=[],o=[],a=new V,l=new pe;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new V)}r[0]=new V,o[0]=new V;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),d<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Fe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Fe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Tr=class extends fn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Yt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=h-this.aY;l=d*c-f*u+this.aX,h=d*u+f*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ia=class extends Tr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ic(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,c,u){let d=(o-r)/h-(a-r)/(h+c)+(a-o)/c,f=(a-o)/c-(l-o)/(c+u)+(l-a)/u;d*=c,f*=c,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var rr=new V,wo=new ic,Eo=new ic,Ao=new ic,vi=class extends fn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new V){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,c;this.closed||a>0?h=s[(a-1)%r]:(rr.subVectors(s[0],s[1]).add(s[0]),h=rr);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(rr.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=rr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(c),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),wo.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,g,x,m),Eo.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,g,x,m),Ao.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,g,x,m)}else this.curveType==="catmullrom"&&(wo.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),Eo.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),Ao.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return n.set(wo.calc(l),Eo.calc(l),Ao.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bl(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function ug(i,t){let e=1-i;return e*e*t}function fg(i,t){return 2*(1-i)*i*t}function dg(i,t){return i*i*t}function _s(i,t,e,n){return ug(i,t)+fg(i,e)+dg(i,n)}function pg(i,t){let e=1-i;return e*e*e*t}function mg(i,t){let e=1-i;return 3*e*e*i*t}function gg(i,t){return 3*(1-i)*i*i*t}function xg(i,t){return i*i*i*t}function ys(i,t,e,n,s){return pg(i,t)+mg(i,e)+gg(i,n)+xg(i,s)}var La=class extends fn{constructor(t=new Yt,e=new Yt,n=new Yt,s=new Yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Yt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ys(t,s.x,r.x,o.x,a.x),ys(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Da=class extends fn{constructor(t=new V,e=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ys(t,s.x,r.x,o.x,a.x),ys(t,s.y,r.y,o.y,a.y),ys(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ua=class extends fn{constructor(t=new Yt,e=new Yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Na=class extends fn{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fa=class extends fn{constructor(t=new Yt,e=new Yt,n=new Yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Yt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(_s(t,s.x,r.x,o.x),_s(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cr=class extends fn{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(_s(t,s.x,r.x,o.x),_s(t,s.y,r.y,o.y),_s(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oa=class extends fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Yt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],c=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(bl(a,l.x,h.x,c.x,u.x),bl(a,l.y,h.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Yt().fromArray(s))}return this}},vg=Object.freeze({__proto__:null,ArcCurve:Ia,CatmullRomCurve3:vi,CubicBezierCurve:La,CubicBezierCurve3:Da,EllipseCurve:Tr,LineCurve:Ua,LineCurve3:Na,QuadraticBezierCurve:Fa,QuadraticBezierCurve3:Cr,SplineCurve:Oa});var Rr=class i extends Oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,c=[],u=new V,d=new V,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let b=[],_=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let I=0;I<=e;I++){let T=I/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(T+v,1-_),b.push(h++)}c.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){let _=c[p][b+1],v=c[p][b],I=c[p+1][b],T=c[p+1][b+1];(p!==0||o>0)&&f.push(_,v,T),(p!==n-1||l<Math.PI)&&f.push(v,I,T)}this.setIndex(f),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(x,3)),this.setAttribute("uv",new ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Pr=class i extends Oe{constructor(t=new Cr(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,l=new V,h=new Yt,c=new V,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ye(u,3)),this.setAttribute("normal",new ye(d,3)),this.setAttribute("uv",new ye(f,2));function x(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),b(),p()}function m(_){c=t.getPointAt(_/e,c);let v=o.normals[_],I=o.binormals[_];for(let T=0;T<=s;T++){let w=T/s*Math.PI*2,A=Math.sin(w),y=-Math.cos(w);l.x=y*v.x+A*I.x,l.y=y*v.y+A*I.y,l.z=y*v.z+A*I.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=c.x+n*l.x,a.y=c.y+n*l.y,a.z=c.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=e;_++)for(let v=1;v<=s;v++){let I=(s+1)*(_-1)+(v-1),T=(s+1)*_+(v-1),w=(s+1)*_+v,A=(s+1)*(_-1)+v;g.push(I,T,A),g.push(T,w,A)}}function b(){for(let _=0;_<=e;_++)for(let v=0;v<=s;v++)h.x=_/e,h.y=v/s,f.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new vg[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function or(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _g(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var es=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ba=class extends es{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ac,endingEnd:Ac}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tc:r=t,a=2*e-n;break;case Cc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tc:o=t,l=2*n-e;break;case Cc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,b=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-f)*m+(1.5+f)*x+.5*g,v=f*m-f*x;for(let I=0;I!==a;++I)r[I]=p*o[c+I]+b*o[h+I]+_*o[l+I]+v*o[u+I];return r}},za=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=(n-e)/(s-e),u=1-c;for(let d=0;d!==a;++d)r[d]=o[h+d]*u+o[l+d]*c;return r}},ka=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},dn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=or(e,this.TimeBufferType),this.values=or(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:or(t.times,Array),values:or(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ba(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case fr:e=this.InterpolantFactoryMethodDiscrete;break;case fa:e=this.InterpolantFactoryMethodLinear;break;case Zr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return fa;case this.InterpolantFactoryMethodSmooth:return Zr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&_g(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Zr,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],c=t[a+1];if(h!==c&&(a!==1||h!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=fa;var _i=class extends dn{constructor(t,e,n){super(t,e,n)}};_i.prototype.ValueTypeName="bool";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=fr;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends dn{};Va.prototype.ValueTypeName="color";var Ha=class extends dn{};Ha.prototype.ValueTypeName="number";var Ga=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),h=t*a;for(let c=h+a;h!==c;h+=4)Jn.slerpFlat(r,0,o,h-a,o,h,l);return r}},Ir=class extends dn{InterpolantFactoryMethodLinear(t){return new Ga(this.times,this.values,this.getValueSize(),t)}};Ir.prototype.ValueTypeName="quaternion";Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends dn{constructor(t,e,n){super(t,e,n)}};yi.prototype.ValueTypeName="string";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=fr;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends dn{};Wa.prototype.ValueTypeName="vector";var Xa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let f=h[u],g=h[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return g}return null}}},yg=new Xa,qa=class{constructor(t){this.manager=t!==void 0?t:yg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};qa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lr=class extends Oe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var sc="\\[\\]\\.:\\/",Mg=new RegExp("["+sc+"]","g"),rc="[^"+sc+"]",bg="[^"+sc.replace("\\.","")+"]",Sg=/((?:WC+[\/:])*)/.source.replace("WC",rc),wg=/(WCOD+)?/.source.replace("WCOD",bg),Eg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rc),Ag=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rc),Tg=new RegExp("^"+Sg+wg+Eg+Ag+"$"),Cg=["material","materials","bones","map"],Ya=class{constructor(t,e,n){let s=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Mg,"")}static parseTrackName(t){let e=Tg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Cg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=Ya;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var c0=new Float32Array(1);var Sl=new pe,Dr=class{constructor(t,e,n=0,s=1/0){this.ray=new xr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ss,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Sl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sl),this}intersectObject(t,e=!0,n=[]){return Za(t,this,n,e),n.sort(wl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Za(t[s],this,n,e);return n.sort(wl),n}};function wl(i,t){return i.distance-t.distance}function Za(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Za(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$a}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$a);var{PI:Rg,cos:Zl,sin:$l,max:Jl,min:l0,sqrt:h0,abs:u0}=Math,tn=1220,Kl=380;function Ql(i=0,t=0){let e=tn*Zl(t);return{x:-e*$l(i),y:-tn*$l(t),z:Jl(54,e*Zl(i))}}function jl(i,t){let{x:e,y:n,z:s}=t,r=Kl*.5,o=i.near/s;i.position.set(e,n,s),i.projectionMatrix.makePerspective((-r-e)*o,(r-e)*o,(r-n)*o,(-r-n)*o,i.near,i.far),i.projectionMatrixInverse.copy(i.projectionMatrix).invert()}function th(i,t){let e=new Path2D(i.querySelector("#broche-cloud").getAttribute("d")),n=new Image;n.onload=t,n.src=i.querySelector("#recto-sky").getAttribute("href");let s=[],r=7225,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let u=0;u<(i.dataset.no==="05"?295:112);u++)s.push([o()*1260-630,o()*574-287,200+o()*215,.31+o()*.95,.15+.65*o()]);let a=[[-149,59,212,5.5],[-168,18,125,3],[87,143,218,4.6],[167,-26,157,6.2],[151,-81,290,3.9],[-155,-91,249,4],[11,175,283,5.4],[211,63,241,4.2],[-247,59,259,3.8],[326,-20,341,5.2],[-344,101,338,5.2]];function l(u,d,f,g){let x=u.createRadialGradient(d,f,0,d,f,g*3);x.addColorStop(0,"#fff9d6ea"),x.addColorStop(.35,"#fad79939"),x.addColorStop(1,"#ffd89400"),u.fillStyle=x,u.fillRect(d-3*g,f-3*g,g*6,g*6),u.fillStyle="#ffefc7",u.save(),u.translate(d,f),u.beginPath(),u.moveTo(0,-g*1.45),u.quadraticCurveTo(.5,-.5,g,0),u.quadraticCurveTo(.5,.5,0,g*1.45),u.quadraticCurveTo(-.5,.5,-g,0),u.quadraticCurveTo(-.5,-.5,0,-g*1.45),u.fill(),u.restore()}let h=(u,d,f,g,x)=>{if(n.naturalWidth!==0){u.save(),u.translate(d,f);for(let m=-2;m<=2;m++)for(let p=-1;p<=1;p++){let b=d+m*g,_=f+p*x;b-g/2>380||b+g/2<20||_-x/2>456||_+x/2<98||(u.save(),u.translate(m*g,p*x),u.scale(m%2?-1:1,p?-1:1),u.drawImage(n,-g*.5-.4,-x*.5-.4,g+.8,x+.8),u.restore())}u.restore()}};function c(u,d,f,g,x,m){let p=u.createRadialGradient(d,f,0,d,f,g);p.addColorStop(0,"rgba(255,218,205,"+m+")"),p.addColorStop(.41,"rgba(255,196,219,"+m*.44+")"),p.addColorStop(1,"#dfbfff00"),u.save(),u.translate(0,f),u.scale(1,x/g),u.translate(0,-f),u.fillStyle=p,u.fillRect(d-g,f-g,g*2,g*2),u.restore()}return{art:n,compose(u,d,f,g,x){let{x:m,y:p,z:b}=f;function _(et,ct,gt){let Et=b/(b+gt);return[200+et*Et+m*(1-Et),290-ct*Et-p*(1-Et),Et]}let v=g/Kl;u.setTransform(v,0,0,v,-10*v,-100*v),u.clearRect(10,100,380,380),u.save(),u.clip(e);let[I,T,w]=_(0,0,35),A=new DOMMatrix().translate(I,T).scale(w).translate(-200,-290),y=new Path2D;y.addPath(e,A);let M=u.createLinearGradient(50+79*m/tn,100,365,438);[[0,"#46445e"],[.24,"#69637e"],[.42,"#a795ad"],[.7,"#615378"],[1,"#514260"]].forEach(([et,ct])=>M.addColorStop(et,ct)),u.fillStyle=M,u.fillRect(9,96,382,388),u.lineJoin="round";let R=et=>{let[ct,gt,Et]=_(0,0,et),St=new Path2D;return St.addPath(e,new DOMMatrix().translate(ct,gt).scale(Et).translate(-200,-290)),St};for(let[et,ct,gt]of[[8,"#2c244478",1],[10,"#f7e3dfba",.61],[31,"#ecd5d5ad",.75],[34,"#2b2249",1.31]])u.strokeStyle=ct,u.lineWidth=gt,u.stroke(R(et));u.save(),u.clip(y),u.fillStyle="#20244c",u.fillRect(10,99,380,381);let[F,U,H]=_(0,9,305);h(u,F,U,575*H,575*H);for(let[et,ct,gt,Et,St]of s){let[B,J,ht]=_(et,ct,gt);B<30||B>370||J<100||J>452||(u.globalAlpha=St,u.fillStyle="#fff6de",u.beginPath(),u.arc(B,J,Jl(.17,ht*Et),0,2*Rg),u.fill())}u.globalAlpha=1;for(let[et,ct,gt,Et]of a){let[St,B,J]=_(et,ct,gt);l(u,St,B,J*Et*.71)}let[K,D,it]=_(3,-144,157);c(u,K,D,144*it,35*it,.84);function k(et,ct,gt,Et){let[St,B,J]=_(et.x,et.y,-et.z);u.save(),u.translate(St,B),u.scale(J*ct,J*gt);let ht=u.createRadialGradient(0,0,0,0,0,1);ht.addColorStop(0,"#251935"),ht.addColorStop(.42,"#44264591"),ht.addColorStop(1,"#5e425d00"),u.globalAlpha=Et,u.fillStyle=ht,u.fillRect(-1,-1,2,2),u.restore()}for(let[et,ct]of x.entries())k(ct,et?46:100,et?12:19,et?.44:.52),k(ct,et?27:71,et?5:8,et?.72:.54);u.save(),u.shadowColor="rgba(15,10,49,.39)",u.shadowBlur=10.5*v,u.shadowOffsetX=(3.2+13*m/tn)*v,u.shadowOffsetY=5.4*v,u.drawImage(d,10,100,380,380),u.restore(),u.strokeStyle="#1d14304c",u.lineWidth=4,u.shadowColor="#140d33dd",u.shadowBlur=11*v,u.shadowOffsetX=2*v,u.shadowOffsetY=4*v,u.stroke(y),u.restore(),u.strokeStyle="#4936539b",u.lineWidth=1.08,u.stroke(y),u.strokeStyle="#20133742",u.lineWidth=4.4,u.stroke(e),b<280&&(u.fillStyle="rgba(20,17,34,"+.64*(280-b)/226+")",u.fillRect(10,100,380,380)),u.restore(),u.setTransform(1,0,0,1,0,0)}}}var Kn=Math.PI/180,{sin:Qn,cos:Cs,max:Rs,min:eh,abs:ac,atan2:Pg,sign:Ig,tanh:cc,exp:Lg}=Math,ss=Number.isFinite;function Dg({alpha:i,beta:t,gamma:e}){if(!ss(t)||!ss(e))return null;let n=ss(i)?i*Kn:0,s=t*Kn,r=e*Kn,o=Cs(n),a=Qn(n),l=Cs(s),h=Qn(s),c=Cs(r),u=Qn(r);return[[o*c-a*h*u,a*c+o*h*u,-l*u],[-a*l,o*l,h],[o*u+a*h*c,a*u-o*h*c,l*c]]}var oc=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],nh=(i,t,e)=>[i*Cs(e*Kn)-t*Qn(e*Kn),i*Qn(e*Kn)+t*Cs(e*Kn)];function Ug(i,t,e=0){let n=t[2],s=Rs(.15,oc(n,i[2])),[r,o]=nh(oc(n,i[0]),oc(n,i[1]),e),a=(l,h)=>Ig(l)*h*cc(Rs(0,ac(Pg(l,s)/Kn)-.48)*.83/h);return[a(r,16),a(o,10)]}function Ng(i,t,e){let n=Rs(0,e)/1e3,s=n>.78?0:1.6*Lg(-6.8*n)*Qn(20*n);return[i*s,t*s]}function ih({button:i,label:t,status:e,available:n,wake:s,reduced:r,win:o=window,doc:a=document}){let l=o.screen?.orientation,h=()=>l?.angle??o.orientation??0,c=o.DeviceOrientationEvent,u=o.DeviceMotionEvent,d=typeof c?.requestPermission=="function"?c:u,f=!1,g=!1,x=!1,m=null,p=null,b=[0,0],_,v=-1e5,I=[0,0],T=h(),w=0,A=!1,y=()=>o.performance.now(),M=new URLSearchParams(o.location?.search||"").get("motion")==="demo",R=0,F=M||typeof d?.requestPermission=="function"||o.navigator.maxTouchPoints>0&&(/Mobile|iPhone|iPad|iPod|Android/i.test(o.navigator.userAgent)||o.matchMedia?.("(pointer: coarse)").matches);function U(B=""){e.textContent=B,e.hidden=!B,t.textContent=M?f?"\u505C\u6B62\u9884\u6F14":"\u4F53\u611F\u9884\u6F14":g?"\u7B49\u5F85\u6388\u6743":f?"\u4F53\u611F\u5DF2\u5F00":"\u5F00\u542F\u4F53\u611F",i.setAttribute("aria-pressed",String(f)),i.disabled=g}function H(){m=p=null,b=[0,0],v=-1e5,T=h()}function K(){m=p,b=[0,0],v=-1e5,s()}function D(){h()!==T&&(H(),s())}function it(B){let J=Dg(B);if(!x||!J)return;D(),p=J,m||(m=J,o.clearTimeout(_),U(M?"\u6A21\u62DF\u624B\u673A\u503E\u659C\u4E0E\u8F7B\u6447":r()?"\u8F7B\u503E\u624B\u673A \xB7 \u53CC\u51FB\u6821\u51C6":"\u8F7B\u503E\u6216\u8F7B\u6447\u624B\u673A \xB7 \u53CC\u51FB\u6821\u51C6"));let ht=Ug(m,J,T);ac(ht[0]-b[0])+ac(ht[1]-b[1])<.075&&(ht[0]||ht[1])||(b=ht,s())}function k(B){if(!x||!m||r())return;let J=B.acceleration,ht=y();if(!ss(J?.x)||!ss(J?.y)||ht-v<240)return;let[P,Y]=nh(J.x,J.y,T),O=ss(J.z)?J.z:0;Math.hypot(P,Y,O)<2.15||(I=[-7.8*cc(P*.19),5.7*cc((Y-.67*O)*.21)],v=ht,s())}function et(){if(!x||!m)return[0,0];if(r())return[b[0]*.32,b[1]*.32];let[B,J]=Ng(...I,y()-v);return[Rs(-19,eh(19,b[0]+B)),Rs(-12,eh(12,b[1]+J))]}function ct(){let B=y(),J=0;function ht(){if(!x)return;let P=(y()-B)/1e3,Y=P*Math.PI/3.2;it({beta:64+11.2*Qn(2*Y),gamma:23*Qn(Y),alpha:0}),Math.floor((P+3.2)/6.4)>J&&(J++,k({acceleration:{x:7,y:-3,z:0}})),R=o.requestAnimationFrame(ht)}ht()}function gt(){let B=f&&n()&&!A&&!a.hidden;B!==x&&(x=B,H(),o.clearTimeout(_),M?B?ct():o.cancelAnimationFrame(R):B?(o.addEventListener("deviceorientation",it),o.addEventListener("devicemotion",k),l?.addEventListener?.("change",D),o.addEventListener("orientationchange",D),_=o.setTimeout(()=>{!m&&x&&Et("\u672A\u6536\u5230\u65B9\u5411\u6570\u636E\uFF0C\u4ECD\u53EF\u624B\u52A8\u7FFB\u5361\u3002\u8F7B\u70B9\u91CD\u8BD5\u3002")},4500)):(o.removeEventListener("deviceorientation",it),o.removeEventListener("devicemotion",k),l?.removeEventListener?.("change",D),o.removeEventListener("orientationchange",D)),s())}function Et(B=""){w++,f=g=!1,gt(),U(B),s()}async function St(){if(g)return;if(f)return Et();if(M){f=!0,gt();return}if(!o.isSecureContext)return Et("\u8BF7\u7528 Safari \u6253\u5F00 HTTPS \u9875\u9762\u3002\u5F53\u524D\u53EF\u624B\u52A8\u7FFB\u5361\u3002");if(!c&&!("ondeviceorientation"in o))return Et("\u6B64\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u4F53\u611F\uFF0C\u4ECD\u53EF\u624B\u52A8\u7FFB\u5361\u3002");let B=++w;g=!0,U("\u8BF7\u5141\u8BB8\u8BBF\u95EE\u52A8\u4F5C\u4E0E\u65B9\u5411");try{let J=typeof d?.requestPermission=="function"?await d.requestPermission():"granted";if(B!==w)return;if(J!=="granted")return Et("\u672A\u83B7\u6388\u6743\uFF0C\u8BF7\u5141\u8BB8\u7F51\u7AD9\u4F7F\u7528\u52A8\u4F5C\u4E0E\u65B9\u5411\u3002");g=!1,f=!0,U("\u63E1\u7A33\u624B\u673A\uFF0C\u6B63\u5728\u6821\u51C6\u2026"),gt()}catch{B===w&&Et("\u4F53\u611F\u672A\u80FD\u5F00\u542F\u3002\u53EF\u5728 Safari \u4E2D\u91CD\u8BD5\u6216\u624B\u52A8\u7FFB\u5361\u3002")}}if(i.hidden=!F,F){i.parentElement.classList.add("cc-mobile"),i.addEventListener("click",St),M&&(U(),r()||St()),a.addEventListener("visibilitychange",gt);for(let B of["pagehide","beforeprint","pageshow","afterprint"])o.addEventListener(B,()=>{A=B==="pagehide"||B==="beforeprint",gt()})}return{sync:gt,stop:Et,center:K,sample:et,get active(){return x},detail(B){i.hidden=B||!F,e.hidden=B||!e.textContent,gt()}}}var bi=.74,Un=400,Mi=580,lc=6.5,jn=.225,hc=bi-jn,uc=hc*2+Math.PI*jn;function fc(i,t){let e=Math.sin(i),n=Math.cos(i),s=Math.sin(t),r=Math.cos(t),o=1;for(let a of[-Un/2,Un/2])for(let l of[-Mi/2,Mi/2])for(let h of[-bi,bi]){let c=-a*e+h*n,u=tn/(tn-c*r+l*s);o=Math.max(o,Math.abs(a*n+h*e)*u/(Un*.519),Math.abs(l*r+c*s)*u/(Mi*.512))}return 1/o}function Fg(){let i=[],t=[],e=[],n=[],s=[];for(let c=0;c<4;c++){let u=(c===0||c===3?1:-1)*(Un/2-lc),d=(c<2?1:-1)*(Mi/2-lc);for(let f=0;f<=16;f++){let g=(c+f/16)*Math.PI/2;s.push([u,d,Math.cos(g),Math.sin(g)])}}let r=s.length;function o(c,u,d){let f=Math.cos(c),g=Math.sin(c),x=lc-jn+jn*f,m=i.length/3;for(let[p,b,_,v]of s)i.push(p+x*_,b+x*v,u+jn*g),t.push(f*_,f*v,g),e.push(_,v,d/uc);if(m>0)for(let p=0;p<r;p++){let b=m+p,_=m+(p+1)%r;n.push(b-r,_-r,b,_-r,_,b)}}let a=12;for(let c=0;c<=a;c++){let u=(c/a-1)*Math.PI/2;o(u,-hc,(u+Math.PI/2)*jn)}for(let c=0;c<=a;c++){let u=c/a*Math.PI/2;o(u,hc,uc-jn*(Math.PI/2-u))}let l=i.length/3-r;for(let c of[-1,1]){let u=i.length/3;i.push(0,0,c*bi),t.push(0,0,c),e.push(0,0,c>0?1:0);for(let d=0;d<r;d++){let f=(d+1)%r;c>0?n.push(u,l+d,l+f):n.push(u,f,d)}}let h=new Oe;for(let[c,u]of[["position",i],["normal",t],["trim",e]])h.setAttribute(c,new ye(u,3));return h.setIndex(n),h.computeBoundingSphere(),h}var Og=`
attribute vec3 trim;
varying vec3 base, localN, edge;
varying vec3 vNormal, vToEye;
void main(){
  base=position;localN=normal;edge=trim;
  vec4 eye=modelViewMatrix*vec4(position,1.);
  vToEye=-eye.xyz;
  vNormal=normalMatrix*normal;
  gl_Position=projectionMatrix*eye;
}`,Bg=`
uniform sampler2D recto, verso, inlay, figure, highlights;
uniform vec2 parallax;
uniform float turn;
varying vec3 base,localN,edge,vNormal,vToEye;
const vec2 size=vec2(400.,580.);
const float foldLength=${uc.toFixed(6)};
float light(float v){return exp(-v*v);}
float noise21(vec2 p){
 vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);
}
vec3 over(vec3 dst,vec4 src){return mix(dst,src.rgb,src.a);}
vec3 screen(vec3 dst,vec4 src){return dst+src.rgb*src.a*(1.-dst);}
// Continue the last fraction of a print unit through the rounded cut.
vec2 paper(vec2 xy,float margin){
 vec2 at=smoothstep(size*.5-vec2(7.),size*.5-vec2(${jn.toFixed(4)}),abs(xy));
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
}`;async function zg(i,t){let e=i.cloneNode(!0),n=Math.round(t*Mi/Un);e.setAttribute("width",t),e.setAttribute("height",n);let s=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(e)],{type:"image/svg+xml;charset=utf-8"}));try{let r=new Image;r.src=s,await r.decode();let o=document.createElement("canvas");return o.width=t,o.height=n,o.getContext("2d").drawImage(r,0,0,t,n),o}finally{URL.revokeObjectURL(s)}}function Ps(i,t=!1){let e=new Ar(i);return e.generateMipmaps=!t,e.magFilter=Ze,e.minFilter=t?Ze:Cl,e.anisotropy=t?1:4,e}async function sh(i,t,e){let n=i.querySelector(".volume"),s,r=matchMedia("(pointer:coarse)").matches,o=i.querySelector("#cc-front"),a=i.querySelector("#cc-back"),l=i.querySelector("#portrait"),[h,c,u]=await Promise.all([o.querySelector("svg"),a.querySelector("svg"),i.querySelector(".setting")].map(D=>zg(D,r?1e3:1320))),d=l.hidden?i.querySelector("#archival"):l;if(!d)return null;d.tagName==="IMG"&&await d.decode();let f=[...i.querySelectorAll(".spark")].map(D=>Ps(D,!0)),g=!1,x=()=>{g=!0,i.classList.remove("bound","macro"),e();let D=document.getElementById("inspect-edge");D&&(D.hidden=!0)};n.addEventListener("webglcontextlost",x);let m=n.getContext("webgl2",{antialias:!0,alpha:!0,depth:!0,stencil:!1,premultipliedAlpha:!0,powerPreference:"low-power"});if(!m)return null;s=new ji({canvas:n,context:m,alpha:!0,antialias:!0}),s.debug&&(s.debug.onShaderError=(D,it,k,et)=>{console.error("Card edge",D.getShaderInfoLog(k),D.getShaderInfoLog(et),D.getProgramInfoLog(it)),x()}),s.setClearColor(0,0);let p=new ts,b=new Re(32,1,1,2600),_=D=>({value:D}),v={recto:_(Ps(h)),verso:_(Ps(c)),inlay:_(Ps(u)),figure:_(null),highlights:_(f[0]),parallax:_(new Yt),turn:_(0)},I=new Ie({uniforms:v,vertexShader:Og,fragmentShader:Bg}),T=new Ae(Fg(),I);p.add(T),b.position.z=tn;let w=new Map,A=!0,y=!0;function M(){let D=l.hidden?i.querySelector("#archival"):l;if(!D||!D.width||!D.height)return;let it=D===l?D.width+"x"+D.height:"archive",k=w.get(it);k?(A||k!==v.figure.value)&&(k.needsUpdate=!0):(k=Ps(D,D.width<=500),w.set(it,k)),v.figure.value=k,A=!1}function R(D,it,k,et=!1,ct=0,gt=!1,Et=null){if(g)return;let St=i.clientWidth;if(!St&&!Et)return;let B=i.clientHeight,J=Math.cos(D)<0,ht=Math.min(r?1.7:1.85,Math.max(1.55,devicePixelRatio||1)),P=et?400:496,Y=et?580:754,O=Et?Et[0]:Math.round(St*ht*P/Un),$=Et?Et[1]:Math.round(B*ht*Y/Mi);(n.width!==O||n.height!==$)&&s.setSize(O,$,!1);let st=f[J?1:0];st.userData.revision!==st.image.revision&&(st.needsUpdate=!0,st.userData.revision=st.image.revision),v.highlights.value=st,M(),v.turn.value=D,v.parallax.value.set(-Math.sin(D)*1.8/400,-Math.sin(it)*1.4/580),T.rotation.set(-it,D,0,"XYZ"),b.rotation.z=et?-.12:0,b.updateMatrixWorld(),T.updateMatrixWorld();let xt=0,At=0,L=et?3:fc(D,it);if(et){let vt=new V(Math.sin(D)>0?-Un/2:Un/2,ct,0).applyMatrix4(T.matrixWorld).applyMatrix4(b.matrixWorldInverse),pt=-tn/vt.z;xt=vt.x*pt,At=vt.y*pt}let ut=b.near/tn,at=P/(2*L),Ct=Y/(2*L);if(b.projectionMatrix.makePerspective((xt-at)*ut,(xt+at)*ut,(At+Ct)*ut,(At-Ct)*ut,b.near,b.far),b.projectionMatrixInverse.copy(b.projectionMatrix).invert(),s.render(p,b),y&&!g){y=!1,i.classList.add("bound");let vt=document.getElementById("inspect-edge");vt&&(vt.hidden=!1)}}let F=new Dr,U=new pe,H=new V;function K(D,it){let k=n.getBoundingClientRect();if(!k.width||!k.height)return null;F.setFromCamera({x:2*(D-k.left)/k.width-1,y:1-2*(it-k.top)/k.height},b);let et=F.ray.applyMatrix4(U.copy(T.matrixWorld).invert());return et.direction.z>=-1e-5?null:(et.at((bi-et.origin.z)/et.direction.z,H),[Un/2+H.x,Mi/2-H.y])}return{draw:R,paperPoint:K,refresh(){A=!0,t()},flag(){A=!0}}}function rh(i,t,e,n){let s=t?24:455,r=t?124:102,o=document.createElement("canvas");o.width=Math.round(400*n),o.height=Math.round(r*n);let a=o.getContext("2d");a.setTransform(o.width/400,0,0,o.height/r,0,-s*o.height/r),a.fillStyle=a.strokeStyle="white",a.lineJoin="round";let l=t?e?["name","anni"]:["maison","salon"]:e?["title","number"]:["kanji","zh","line","edition"];for(let h of i.querySelectorAll("g[data-foil]")){let c=h.dataset.foil;if(!l.includes(c)||h.getAttribute("fill")==="white")continue;let u={maison:.79,salon:.75,kanji:.63,edition:.5,zh:.49,line:.415,name:.98,anni:.95,title:.67,number:.76}[c];for(let d of h.querySelectorAll("path")){let f=new Path2D(d.getAttribute("d"));a.save();for(let g of[h,d]){let x=g.transform.baseVal;for(let m=0;m<x.numberOfItems;m++){let{a:p,b,c:_,d:v,e:I,f:T}=x.getItem(m).matrix;a.transform(p,b,_,v,I,T)}}a.globalAlpha=u,a.fill(f),e&&t?(a.globalAlpha=.31,a.lineWidth=c==="name"?2.4:3.5,a.stroke(f)):(a.globalAlpha=.32*u,a.lineWidth=1,a.stroke(f)),a.restore()}}if(e&&!t){a.globalAlpha=.87,a.lineWidth=1.03,a.setLineDash([4,5]),a.lineCap="round",a.stroke(new Path2D("M29 521H371")),a.setLineDash([]);let h=i.querySelector('[id$="-paper-tag"]>g:last-of-type path');h&&!h.closest("[data-foil]")&&a.fill(new Path2D(h.getAttribute("d")))}return{mask:o,y0:s,h:r}}function oh(i,t){let e=["cc-front","cc-back"].map((s,r)=>{let o=i.querySelector("#"+s+">svg");return[rh(o,!0,r,t),rh(o,!1,r,t)]}),n=[new Path2D("M163 567H49Q13 567 13 531V49Q13 13 49 13H351Q387 13 387 49V531Q387 567 351 567H237"),new Path2D("M49 13H351Q387 13 387 49V531Q387 567 351 567H49Q13 567 13 531V49Q13 13 49 13Z")];return(s,r,o,a,l)=>{let h=r?1:0,c=a*(r?-1:1),u=.232+.075*Math.sin(o*.71)+.31*c,d=200+309*Math.sin(o*.603-.95+h*.34)+c*704+l*97,f=(g,x)=>{let m=s.createLinearGradient(d-g,290-u*g,d+g,290+u*g);for(let[p,b]of[[0,0],[.2,.09],[.38,.36],[.48,.91],[.51,1],[.57,.71],[.71,.15],[1,0]])m.addColorStop(p,"rgba(255,249,237,"+x*b+")");return m};s.save();for(let{mask:g,y0:x,h:m}of e[h])s.drawImage(g,0,x,400,m);s.globalCompositeOperation="source-in",s.fillStyle=f(83,.95),s.fillRect(-1,-1,402,582),s.globalCompositeOperation="source-over",s.lineCap="round",s.strokeStyle=f(87,1),s.lineWidth=1.14,s.stroke(n[h]),s.strokeStyle=f(24,.64),s.lineWidth=1.87,s.stroke(n[h]),s.restore()}}var kg=["M25.8 19.8C24 12.2 12 15 5.4 23.5C-1.1 32 2.3 38.7 9 36.9C14 35.5 18.2 30.9 20.7 27.6C17 36.5 21.4 39.5 29 35.1C32.7 32.9 35.8 29.9 38.5 26.4L37.3 25.6C33.4 30.1 27.8 34.7 25.9 33.9C23.4 32.7 29.2 22.7 32.7 16.8L43.2 0.6L36.1 2.1ZM24.3 20.3C23.2 16 17.2 17.2 11.4 25.3C5 34.3 8.4 38 16.8 29.9C20.4 26.6 22.6 23.3 24.3 20.3Z","M33.1 30.5C37.9 24.6 41.5 16.5 46.8 15.6C50.8 14.9 52.4 17.6 50 21.6C47 27 41.6 34 44.7 34.3C48.9 34.6 56.7 25.6 62.8 16.4L69.3 15.7L58.3 33.6C62.8 32.3 68.7 28.6 73.1 24.7L74.1 25.9C69.1 30.6 62.8 34.1 56.9 36.2C48.9 48.7 41.2 53.8 33.8 52.2C26.4 50.6 30.4 40.7 50.7 35.7L55.2 28.8C50.4 34.2 46.6 36.8 42.6 36.7C36.8 36.6 36.3 32.8 41.4 25.3C46.7 17.6 45.7 16.3 41.6 21C39.3 23.6 36.4 28.8 34.2 31.6ZM49.1 38.1C36.3 41.8 28.7 50.4 35.2 50.7C39.8 50.9 44.4 45.6 49.1 38.1Z","M68.1 30.8L67 29.8C72.2 24.5 74.9 20.7 77.4 16.5L84.2 15.8C80.5 21.1 72.2 33.5 76.2 34.1C80.1 34.7 86.7 29.4 91.1 24.3L92.3 25.3C87.1 31.4 79.8 37.1 73.7 36.8C68 36.4 68.2 32.5 71.9 26.6Z","M86.8 4.4Q86.6 8.2 90.4 9.2Q86.1 10.2 83.3 14Q83.2 10.7 79.7 9.2Q83.1 8.5 86.8 4.4Z","M96.3 14.1L96 12.6C103.1 10.4 108.5 7.6 113.9 4.5L116.5 4.5L101.1 32.3Q100 34.4 108.8 34.6L108.1 36L84.1 36L85 34.5Q92.7 34 94.5 31.1L106.8 10.1Z","M50 46Q79 35 111.2 42C119.6 43.8 124.9 43 130.2 40.2C124.8 45.9 117.6 46.1 109.2 44.8C90.4 41.4 72.1 40.1 50 46Z","M130 23.9Q130.8 32.4 138.3 33Q131.2 34 129.6 41Q128.9 34 122 33Q128.9 32.5 130 23.9Z","M138.4 20.4L139.6 23L142.1 24.1L139.5 25L138.5 27.6L137.5 25L134.9 24.1L137.5 23Z"],Vg=i=>i?[300,531.5,.447]:[179.3,553.65,.37];function ah(){let i=kg.map(t=>new Path2D(t));return(t,e,n,s,r)=>{let[o,a,l]=Vg(e),h=1.03*n+(e?.89:0)+(e?-1:1)*s*9+r*4,c=70+103*Math.sin(h);if(c<-28||c>169)return;t.save(),t.translate(o,a),t.scale(l,l);let u=16+s*18,d=t.createLinearGradient(c-39,25-u,c+39,25+u);for(let[f,g]of[[0,0],[.2,.065],[.4,.43],[.5,.94],[.6,.43],[.8,.065],[1,0]])d.addColorStop(f,"rgba(255,255,255,"+g+")");t.globalAlpha=.92,t.fillStyle=t.strokeStyle=d,t.lineWidth=.52,t.lineJoin="round";for(let f of i)t.fill(f,"evenodd"),t.stroke(f);t.restore()}}var{sin:Or,cos:Br,abs:y0,PI:Is,exp:Hg}=Math,pc=i=>Math.min(1,Math.max(0,i)),ch=i=>Hg(-i*i);var lh=[[19,19,.55],[381,19,.55],[381,561,.55],[19,561,.55]];function hh(i,t,e,n,s,r=!1,o=0){if(s<.044)return;i.save(),i.translate(t,e),i.rotate(o),i.scale(n,n);let a=i.createRadialGradient(0,0,.1,0,0,21);a.addColorStop(0,"#fff"),a.addColorStop(.09,r?"#e4f4ffea":"#fff7cee3"),a.addColorStop(.29,r?"#b1dcff6e":"#ffca7d69"),a.addColorStop(1,r?"#a4d4ff00":"#ffbf7b00"),i.globalAlpha=pc(s),i.fillStyle=a,i.fillRect(-22,-22,44,44),i.globalAlpha=pc(s*1.53),i.fillStyle="#fffef4";for(let l=0;l<8;l++){i.rotate(Is/4);let h=l%2?1.18:.56,c=(l%2?l%4===3?10:14:5.7)*(.48+s*.74);i.beginPath(),i.moveTo(-h,0),i.quadraticCurveTo(-.39,-1.5,0,-c),i.quadraticCurveTo(.39,-1.5,h,0),i.fill()}i.restore()}function dc(i,t,e,n,s=.35){let r=i.createLinearGradient(t-e,235-s*e,t+e,235+s*e);return r.addColorStop(0,"#ffbcdf00"),r.addColorStop(.24,"#f3bfff49"),r.addColorStop(.48,"#fff4c8"),r.addColorStop(.57,"#fffef5"),r.addColorStop(.75,"#b6f1ff7d"),r.addColorStop(1,"#aaaeff00"),i.globalAlpha=n,r}function mc(i){let t=ah(),[e,n]=Array.from(i.querySelectorAll(".spark")).map(d=>{let f=Math.min(devicePixelRatio||1,1.3);d.width=Math.round(400*f),d.height=Math.round(580*f);let g=d.getContext("2d");return g.setTransform(d.width/400,0,0,d.height/580,0,0),g}),s=i.querySelector("#broche-cloud"),r=new Path2D(s.getAttribute("d")),o=new Path2D;o.rect(0,0,400,580),o.addPath(r);let a=Array.from({length:123},(d,f)=>s.getPointAtLength(s.getTotalLength()*f/123)),l=oh(i,e.canvas.width/400),h=[...i.querySelectorAll(".setting [data-glint]")].map(d=>d.dataset.glint.split(",").map(Number)),c=[...h,...lh],u=Array.from(i.querySelectorAll("#cc-back [data-twinkle]"),d=>d.getAttribute("data-twinkle").split(",").map(Number));return function(f,g,x,m,p){if(p<0){for(let T of[e,n])T.clearRect(0,0,400,580),T.canvas.revision=(T.canvas.revision||0)+1;return}let b=(f?n:e).canvas;b.revision=(b.revision||0)+1;let _=f?n:e;_.clearRect(0,0,400,580),_.save(),l(_,f,g,x,m);let v=210+211*Or(g*.68-.81)+x*480+m*83,I=Or(g*.46)*.1+x*.44;if(_.lineJoin="round",_.lineCap="round",!f){_.save(),_.translate(x*1.8,-m*1.4),_.strokeStyle=dc(_,v,83,.66,.35+I),_.lineWidth=2.47,_.stroke(r),_.strokeStyle=dc(_,v-13,23,.73,.35+I),_.lineWidth=1.76,_.stroke(r);for(let T=0;T<a.length;T++){let{x:w,y:A}=a[T],y=ch((w+(A-235)*(.35+I)-v)/51);if(y<.07)continue;let M=y*Math.pow(.5+.5*Br(T*7.63+1.9*g+x*12),3);M>.55&&T%6===0?hh(_,w,A,.6,M,!1,I):(_.fillStyle="#fffbd3",_.globalAlpha=M*.55,_.beginPath(),_.arc(w-.4,A-.67,.72,0,2*Is),_.fill())}if(i.dataset.no==="05"){_.save(),_.translate(325,187),_.rotate(14*Is/180);for(let T=0;T<10;T++){let w=A=>[Or(A*Is/5)*(A%2?11:22.8),-Br(A*Is/5)*(A%2?11:22.8)];_.beginPath(),_.moveTo(0,0),_.lineTo(...w(T)),_.lineTo(...w(T+1)),_.closePath(),_.globalAlpha=.58*Math.pow(.5+.5*Br(g*1.19+T*1.88+x*13-m*8),7),_.fillStyle=T%2?"#ccfaff":"#fff",_.fill()}_.restore()}_.restore()}(f?u.concat(lh):c).forEach(([T,w,A],y)=>{let M=Or(.83*g+y*2.4+x*3.6),R=.5+.5*Br(g*(1.63+y%4*.221)+y*4.082+x*8+m*6),F=.05+.18*M*M+.79*Math.pow(R,8)+.64*ch((T+(w-235)*.35-v)/43),U=!f&&y<h.length;hh(_,T+(U?x*1.8:0),w-(U?m*1.4:0),A,pc(F),y===2||y===3||y===11,.17*M+I)}),p>.02&&!f&&(_.fillStyle=dc(_,208+x*645+m*44,79,.17*p,.44+I),_.fill(o,"evenodd")),_.restore(),t(_,f,g,x,m)}}var{min:kr,max:Vr,abs:Le,sin:gc,cos:zr,PI:Hr}=Math,en=Hr/180,ti=(i,t=-1,e=1)=>kr(e,Vr(t,i));function uh({card:i,dlg:t,show:e,project:n,reset:s,restore:r,rotate:o,ready:a}){let l=i.querySelector(".sheet"),h=i.querySelector(".shade"),c=i.querySelector("#cc-front"),u=i.querySelector("#cc-back"),d=i.querySelector(".setting"),f=matchMedia("(prefers-reduced-motion: reduce)"),g=0,x=0,m=0,p=0,b=0,_=null,v=null,I=!1,T=0,w=0,A,y=-200,M=-200,R=!0,F=!1,U=()=>{!T&&!document.hidden&&F&&(!t||t.open)&&(T=requestAnimationFrame(rt))},H=null,K=!1,D=!1,it=104,k=0,et=!1,ct,gt=X=>document.getElementById(X),Et=gt("inspect-edge"),St=gt("edge-angle"),B=ih({button:gt("cc-motion"),label:gt("cc-motion").querySelector("span"),status:gt("cc-motion-status"),available:()=>F&&!D&&(!t||t.open),wake:U,reduced:()=>f.matches}),J=()=>gt("cc-hint"),ht=i.getAttribute("aria-label"),P=i.querySelector("#broche-cloud"),Y=new Path2D(P.getAttribute("d")),O=document.createElement("canvas").getContext("2d"),$=null;function st(X){if(!a()||I||D||v)return!1;let z;if(H&&i.classList.contains("bound"))z=H.paperPoint(X.clientX,X.clientY);else{let ft=P.getScreenCTM();if(ft){let Tt=new DOMPoint(X.clientX,X.clientY).matrixTransform(ft.inverse());z=[Tt.x,Tt.y]}else{let Tt=i.getBoundingClientRect();z=[400*(X.clientX-Tt.left)/Tt.width,580*(X.clientY-Tt.top)/Tt.height]}}return!!z&&O.isPointInPath(Y,...z)}function xt(){B.center(),$=v=_=null,x=g=m=p=b=0,vt(!1,!0),a()&&r(),!t&&location.hash==="#illustration"&&history.replaceState(history.state,"",location.pathname+location.search),L()}function At(X,z){let ft=$,Tt=X.timeStamp;if(Tt-z.down>400)return $=null,!1;let bt=X.pointerType==="touch"?26:11;return ft&&ft.kind===X.pointerType&&Tt-ft.t<360&&Math.hypot(X.clientX-ft.x,X.clientY-ft.y)<=bt?(xt(),!0):($={t:Tt,x:X.clientX,y:X.clientY,kind:X.pointerType},!1)}function L(){R=!0,U()}function ut(){K||(K=!0,sh(i,L,()=>{H=null,Ct(!1)}).then(X=>{H=X,H&&(location.hash==="#edge"&&!t?Ct(!0):L())}).catch(X=>console.warn("\u5361\u8FB9\u6682\u7528\u7EB8\u5F20\u9884\u89C8",X.message)))}function at(X){it=ti(Math.round(X*2)/2,39,141),St.value=String(it),St.setAttribute("aria-valuetext",it+" \u5EA6"),L()}function Ct(X){X&&!H||X===D||(X&&(et=I),D=X,B.detail(D),ct=_=v=$=null,m=p=b=0,k=0,i.classList.remove("toy-hit"),i.classList.toggle("macro",D),gt("cc-switch").hidden=D,gt("edge-ui").hidden=!D,Et.setAttribute("aria-pressed",String(D)),i.setAttribute("aria-label",D?"\u5361\u8FB9\u7279\u5199\u3002\u5DE6\u53F3\u952E\u6539\u53D8\u89D2\u5EA6\uFF0C\u4E0A\u4E0B\u952E\u67E5\u770B\u5706\u89D2\uFF0C\u6309 Esc \u8FD4\u56DE\u6574\u5361\u3002":ht),!t&&!D&&location.hash==="#edge"&&history.replaceState(history.state,"",location.pathname+location.search+(et?"#illustration":"")),D?(at(et?129:121),J()&&(J().textContent="3\xD7\u3000\xB7\u3000\u5DE6\u53F3\u8F6C\u52A8\u3000\xB7\u3000\u4E0A\u4E0B\u770B\u5706\u89D2")):(x=g=et?180:0,vt(et,!0),a()&&s()),L())}Et.onclick=()=>Ct(!D),gt("edge-exit").onclick=()=>Ct(!1),gt("edge-mid").onclick=()=>{k=0,at(90)},St.oninput=()=>at(Number(St.value));let vt=(X,z=!1)=>{(I!==X||z)&&(I=X,c.setAttribute("aria-hidden",String(I)),u.setAttribute("aria-hidden",String(!I)),e(I))},pt=0,wt=0,E=!1,S=0;function G(X,z=!1){let ft=D?it:x,Tt=Math.abs(ft-pt)+Math.abs(m-wt),bt=!f.matches&&!z&&Tt>(B.active&&!_&&!v?.07:.018);pt=ft,wt=m;function Rt(Q,yt,_t){!bt&&!E&&y>=0||(E=bt,A(Q,1.5+yt*2.7+_t*.7,yt,_t,bt?kr(1,Le(yt)*4+Le(_t)*6):-1),y=X)}if(ut(),D){let Q=it*en;it<90&&n(Q,0,!0),A||(A=mc(i)),Rt(it>90,Math.sin(Q),0),H.draw(Q,0,X,!0,k,f.matches);return}let qt=zr(x*en),zt=gc(x*en),Dt=gc(m*en),N=I?-zt:zt,mt=fc(x*en,m*en);l.style.transform=`scale(${mt}) rotateX(${m}deg) rotateY(${x}deg)`;let Z=i.clientWidth/400;i.style.setProperty("--distance",Z*tn+"px"),i.style.setProperty("--leaf-half",Z*bi+"px"),h.style.transform=`translate(${Z*(3+5*N)}px,${Z*(9+5*Le(zt))}px) scale(${Vr(.004,Le(qt)**.92)*mt},${mt})`,h.style.opacity=1-.88*Le(zt),I||(d.style.transform=`translate(${Z*1.8*N}px,${-Z*1.4*Dt}px)`,!_?.model&&(z||!v?.click&&Le(zt)<.53&&X-M>36)&&(n(Math.atan2(zt,qt),m*en,z),M=X)),A||(A=mc(i)),Rt(I,N,Dt),H?.draw(x*en,m*en,X,!1,0,f.matches)}function rt(X){if(T=0,!F||document.hidden||t&&!t.open)return;if(X+.35<S){U();return}S=Math.max(S,X-10.4)+1e3/90;let z=R,ft=!1;if(R=!1,D){(z||E)&&G(X),(E||R)&&U();return}let Tt=kr(64,Vr(1,X-w));if(w=X,v){let bt=ti((X-v.at)/v.ms,0,1),Rt=v.click?bt*bt*(3-2*bt):1-(1-bt)**3;x=v.from+(g-v.from)*Rt,m=v.pitch*(1-Rt)+gc(Hr*bt)*(v.click?3:1.2),bt===1&&(v=null,x=g=g%360,m=0,ft=!0),z=!0}else if(_)z&&(x=_.angle,m=_.pitch,_.model&&_.moved&&_.to!==_.px&&(o((_.to-_.px)*Hr*1.68/_.w,!1),_.px=_.to));else{let bt=f.matches?1:1-Math.exp(-Tt*(B.active?.021:.015)),[Rt,qt]=B.sample(),zt=g+(B.active?Rt:p),Dt=B.active?qt:b,N=zt-x,mt=Dt-m;Le(N)+Le(mt)>.027?(x+=N*bt,m+=mt*bt,z=!0):(x!==zt||m!==Dt)&&(x=zt,m=Dt,z=ft=!0)}z?(vt(zr(x*en)<0),G(X,ft)):E&&G(X),(v||R||E||z&&!_&&!ft)&&U()}function dt(X,z){let ft=Le(X-x);p=b=0,_=null,g=X,f.matches||ft<.28?(v=null,x=g,m=0,vt(zr(x*en)<0),R=!0,a()&&s()):v={from:x,at:performance.now(),pitch:m,click:z,ms:z?685:kr(486,204+ft*1.89)},U()}function ot(X,z=!0,ft=-1){$=null,i.classList.remove("toy-hit"),D&&Ct(!1);let Tt=X?180:0;if(!z){x=g=Tt,m=p=b=0,v=_=null,vt(X,!0),R=!0,U();return}let bt=Tt+Math.round((x-Tt)/360)*360;Le(bt-x)>159&&Math.sign(bt-x)!==ft&&(bt+=ft*360),dt(bt,!0)}function Ut(X,z=!1){if(D){ct=null;return}if(!_||_.id!==X.pointerId)return;let ft=_;if(_=null,z||lt(X,ft),z||ft.moved)$=null;else if(At(X,ft))return;if(ft.model){ft.moved&&o(z?0:(ft.to-ft.px)*Hr*1.68/ft.w,!0),(X.pointerType!=="mouse"||z||!st(X))&&i.classList.remove("toy-hit"),L();return}if(!ft.moved&&!ft.interrupted){U();return}x=ft.angle,m=ft.pitch;let Tt=x-ft.anchor,bt=performance.now()-ft.last<130&&Le(ft.speed)>.54&&Le(Tt)>25&&ft.speed*Tt>0,Rt=!z&&(bt||Le(Tt)>=89.98);dt(ft.anchor+(Rt?Math.sign(Tt)*180:0),!1)}function lt(X,z){let ft=X.clientX-z.x,Tt=X.clientY-z.y,bt=performance.now(),Rt=X.clientX-z.px;if((Le(ft)>z.slop||Le(Tt)>z.slop)&&(z.moved=!0),!!z.moved){if(z.model){z.to=X.clientX;return}Le(Rt)>.5&&(z.speed=Rt/Vr(bt-z.last,10),z.last=bt,z.px=X.clientX),z.angle=z.anchor+ti(z.orig-z.anchor+ft/z.w*198,-180,180),z.pitch=f.matches?0:ti(z.origTip-Tt/z.w*35,-14,14)}}i.addEventListener("pointerdown",X=>{if(!X.isPrimary||X.button!==0)return;if(D){ct={x:X.clientX,y:X.clientY,a:it,h:k,id:X.pointerId},i.setPointerCapture(X.pointerId);return}let z=st(X),ft=!!v;i.classList.toggle("toy-hit",z),z||(p=b=0),v=null,_={id:X.pointerId,model:z,interrupted:ft,down:X.timeStamp,slop:X.pointerType==="touch"?6:3,x:X.clientX,y:X.clientY,px:X.clientX,to:X.clientX,w:i.clientWidth,last:performance.now(),speed:0,anchor:Math.round(x/180)*180,orig:x,origTip:m,angle:x,pitch:m,moved:!1},i.setPointerCapture(X.pointerId),U()}),i.addEventListener("pointermove",X=>{if(D){ct?.id===X.pointerId&&(k=ti(ct.h+(X.clientY-ct.y)*690/i.clientHeight,-278,278),at(ct.a+(X.clientX-ct.x)*131/i.clientWidth));return}if(_&&_.id===X.pointerId){lt(X,_),R=!0,U();return}if(!_&&!v&&X.pointerType==="mouse"){if(i.classList.toggle("toy-hit",st(X)),f.matches)return;let z=i.getBoundingClientRect();p=ti((X.clientX-z.left)/z.width-.5,-.5,.5)*37,b=ti(.5-(X.clientY-z.top)/z.height,-.5,.5)*18.8,U()}}),i.addEventListener("pointerleave",()=>{i.classList.remove("toy-hit"),p=b=0,U()}),i.addEventListener("pointerup",X=>Ut(X));for(let X of["pointercancel","lostpointercapture"])i.addEventListener(X,z=>Ut(z,!0));i.addEventListener("dragstart",X=>X.preventDefault()),i.addEventListener("keydown",X=>{if(!(X.metaKey||X.ctrlKey||X.altKey)){if(D){let z={ArrowLeft:-2,ArrowRight:2,ArrowUp:1,ArrowDown:-1}[X.key];X.key==="Escape"&&(X.preventDefault(),Ct(!1)),z&&(X.preventDefault(),Le(z)===1?(k=ti(k+z*23,-278,278),L()):at(it+z));return}if(X.key==="ArrowLeft"||X.key==="ArrowRight"){X.preventDefault();let z=X.key==="ArrowLeft"?-1:1;X.shiftKey&&!I?o(z*.18):v||ot(!I,!0,z)}else X.key===" "||X.key==="Enter"?(X.preventDefault(),v||ot(!I)):(X.key==="Home"||X.key==="End")&&(X.preventDefault(),X.key==="Home"?xt():ot(!0))}});function Lt(){D&&Ct(!1),v=_=$=null,p=b=m=0,x=g=Math.round(x/180)*180%360,vt(zr(x*en)<0,!0),R=!0,a()&&s(),U()}return new IntersectionObserver(([X])=>{F=X.isIntersecting,B.sync(),R=!0,F?U():(cancelAnimationFrame(T),T=0)}).observe(i),new ResizeObserver(()=>{R=!0,U()}).observe(i),document.addEventListener("visibilitychange",U),window.addEventListener("beforeprint",Lt),f.addEventListener("change",Lt),t&&t.addEventListener("close",()=>{B.stop(),Lt()}),vt(!1,!0),U(),{go:ot,settle:Lt,detail:Ct,repaint(X){X?H?.flag():H?.refresh()}}}function fh(i){let t=O=>document.getElementById(O),e=t("collector"),n=t("artwork"),s=n.dataset.no,r=s==="01",o=s==="03",a=t("portrait"),l=a.getContext("2d"),h=t("archival"),c=t("save-status"),u,d,f,g,x,m,p,b=0,_=!1,v=0,I=0,{PI:T,cos:w,sin:A,abs:y}=Math,M=matchMedia("(pointer:coarse)").matches?384:500,R=s==="05"?0:s==="04"?.025:o?.083:r?-.084:-.135,F=Math.min(1120,Math.max(760,Math.round(innerHeight*1.05))),U=O=>{c.textContent=O,c.hidden=!O},H=th(n,()=>{_&&f&&et(b)}),K=[],D=[];function it(){if(!f){let At=function(L,ut,at,Ct,vt){K.push(new V(L,.06,ut)),D.push(new V);let pt=new Ie({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){vec2 q=2.*v-1.;gl_FragColor=vec4(.29,.105,.16,"+vt+"*exp(-4.*dot(q,q))*(1.-smoothstep(.6,1.,length(q))));}"}),wt=new Ae(new Qi(at*2,Ct*2),pt);wt.rotation.x=-T/2,wt.position.set(L,.06,ut),wt.renderOrder=-3,xt.add(wt)};if(f=i(),!f?.renderer||!f?.model)throw Error("WebGL 2 unavailable");x=new ts,g=new cn,x.add(g);let $=f.model.clone(),st=new Map;$.traverse(L=>{L.visible=!0;let ut=L.material;if(s==="05"&&/^(内层|外层)/.test(L.name)){let at=f.model.getObjectByName(L.name)?.drape;at&&(L.geometry=at.rest)}if(ut?.isShaderMaterial){if(!st.has(ut)){let at=ut.clone();at.vertexShader.includes("attribute vec3 pileN;")&&(at.vertexShader=at.vertexShader.replace("if(tip.w>1.){",`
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
            if(tip.w>1.){`)),at.uniforms.silkEye?.value&&+s<=3?at.fragmentShader=at.fragmentShader.replace("rgb=mix(rgb,vec3(.367,.324,.354)",`
              vec2 glintAt=vec2(u+.284-.136*r.x,f-.345-.088*r.y);
              float gloss=exp(-dot(glintAt,glintAt*vec2(36.,67.)));
              rgb*=vec3(.855,.824,.893);
              rgb+=vec3(.611,.554,.482)*gloss+vec3(.058,.038,.074)*exp(-27.*pow(abs(f+.47-.151*u*u),2.));
              rgb=mix(rgb,vec3(.367,.324,.354)`):at.uniforms.silkEye?.value&&(at.fragmentShader=at.fragmentShader.replace("float windowLine=f+",`
              vec2 lens=vec2(u,f);
              vec2 pin=lens-vec2(-.308+.145*r.x,.395+.086*r.y);
              vec2 bloom=pin*vec2(.91,1.29);
              float glint=exp(-43.*dot(bloom,bloom));
              float soft=exp(-7.*dot(bloom,bloom));
              rgb*=vec3(.844,.80,.874);
              rgb+=vec3(.75,.69,.61)*glint+vec3(.115,.096,.076)*soft;
              rgb+=vec3(.089,.066,.113)*exp(-24.*pow(abs(f+.53-.16*u*u),2.)-2.9*u*u);
              float windowLine=f+`)),at.uniforms.viewGroup&&(at.uniforms.viewGroup.value=0),at.fragmentShader=at.fragmentShader.replace(/}\s*$/,`
           vec3 baseInk = clamp(gl_FragColor.rgb, 0.0, 1.0);
           vec3 levels = baseInk * (1.0 - .63 * (1.0-baseInk) * (1.0-baseInk));
           gl_FragColor.rgb = clamp(mix(vec3(dot(levels,vec3(.299,.587,.114))),levels,1.105),0.,1.);
         }`),st.set(ut,at)}L.material=st.get(ut)}}),g.add($),m=new Re(28,1,1,4e3),g.scale.setScalar([0,.987,.953,.943,.952,.888][+s]);let xt=new cn;At(0,-8,95,80,.25),At(-25,46,32,26,.39),At(27,46,32,26,.39),g.add(xt)}let O=f.renderer;p={ratio:O.getPixelRatio(),size:O.getSize(new Yt)},O.setPixelRatio(1),d=0}function k(O,$,st=0,xt=!1,At=0){if(v=At,I=st,!f||!_)return;let L=f.renderer;O!==d&&(L.setSize(O,O,!1),a.width=a.height=O,d=O);let ut=Ql(.216*Math.tanh(At/.227),.122*Math.tanh(st/.125));if(g.rotation.set(s==="05"?.115:r?.13:.14,$,0,"XYZ"),g.position.set(g.scale.x*([0,0,4,7,4,5][+s]*w($)-6*A($)),[0,-130,-136,-127,-121,-135][+s],-131),jl(m,ut),L.render(x,m),window.collectRaw?.(L.domElement))return;for(let Ct=0;Ct<D.length;Ct++)D[Ct].copy(K[Ct]).applyMatrix4(g.matrixWorld);if(H.compose(l,L.domElement,ut,O,D),u?.repaint(xt),a.hidden=!1,h&&(h.hidden=!0),xt)return;let at=Math.atan2(A($),w($));t("faceA").setAttribute("aria-pressed",String(y(at-R)<.02)),t("sideCard")&&t("sideCard").setAttribute("aria-pressed",String(y(y(at)-1.19)<.02)),t("faceB").setAttribute("aria-pressed",String(y(y(at)-T)<.02))}function et(O,$=F){b=O,f&&k($,O)}function ct(){if(!_){e&&!e.open&&e.showModal(),_=!0;try{it();let O=f.reviewYaw?.()??(location.hash==="#back-card"?T:location.hash==="#side-card"?-1.19:R);et(O),t("pose").hidden=t("cc-front").getAttribute("aria-hidden")==="true"}catch(O){console.warn("\u4F7F\u7528\u9759\u6001\u6536\u85CF\u5361",O),f=null,a.hidden=!0,h&&(h.hidden=!1),t("pose").hidden=!0,U("\u5F53\u524D\u8BBE\u5907\u4F7F\u7528\u6A21\u578B\u7684\u6B63\u9762\u6E32\u67D3\u56FE\u3002")}u&&St(Et)}}e?(t("showCard").onclick=ct,t("cardEnd").onclick=()=>e.close(),e.addEventListener("close",()=>{_=!1,f&&p&&(f.renderer.setPixelRatio(p.ratio),f.renderer.setSize(p.size.x,p.size.y,!1),f.refresh())}),e.addEventListener("click",O=>{O.target===e&&e.close()}),["#card","#side-card"].includes(location.hash)&&ct(),window.addEventListener("hashchange",()=>{["#card","#side-card"].includes(location.hash)&&ct()})):ct(),window.drawDoll=et,window.startDoll=R,t("faceA").onclick=()=>et(R),t("sideCard")&&(t("sideCard").onclick=()=>et(-1.19)),t("faceB").onclick=()=>et(T);let gt=t("turnCard"),Et=!1;function St(O){Et=O,t("pose").hidden=Et||!f,gt.setAttribute("aria-pressed",String(Et)),gt.querySelector("span").textContent=Et?"\u7FFB\u56DE\u7ED2\u5076":"\u7FFB\u5230\u63D2\u753B",t("cc-hint")&&(t("cc-hint").textContent=Et?"\u5DE6\u53F3\u62D6\u52A8\u7FFB\u56DE\u7ED2\u5076\u3000\xB7\u3000\u53CC\u51FB\u56DE\u6B63":f?"\u7A97\u5185\u8F6C\u73A9\u5076\u3000\xB7\u3000\u7A97\u5916\u7FFB\u5361\u3000\xB7\u3000\u53CC\u51FB\u56DE\u6B63":"\u5DE6\u53F3\u62D6\u52A8\u7FFB\u5361\u3000\xB7\u3000\u53CC\u51FB\u56DE\u6B63")}function B(O,$,st){if(!_||!f)return;let xt=(L,ut,at)=>y(L)<=ut?L:Math.sign(L)*(ut+at*Math.tanh((y(L)-ut)/at));O=xt(O,.22,.094),$=xt($,.105,.053),!(y(O-v)+y($-I)<(st?1e-4:.006)&&(!st||d===F))&&k(st?F:M,b,$,!0,O)}function J(O,$=!0){!_||!f||(b=Math.atan2(A(b+O),w(b+O)),k($?F:M,b,I,!$,v))}u=uh({card:n,dlg:e,show:St,project:B,reset:()=>et(b),restore:()=>et(R),rotate:J,ready:()=>_&&!!f});let ht=u.go;if(gt.onclick=()=>ht(!Et),!e){let O=t("tagCompare"),$=t("ref-label"),st=t("real-tag"),xt=t("ref-progress"),At=t("cc-others");At.onclick=()=>{let ut=t("cc-other");ut.hidden=!ut.hidden,At.setAttribute("aria-expanded",String(!ut.hidden))};let L=ut=>{$.hidden=!ut,O.setAttribute("aria-expanded",String(ut)),O.textContent=ut?"\u6536\u8D77\u539F\u56FE":"\u5BF9\u7167\u539F\u56FE",$.parentElement.classList.toggle("inspecting",ut),ut&&!st.getAttribute("src")&&(st.onload=()=>{xt.hidden=!0,st.hidden=!1},st.onerror=()=>{xt.hidden=!1,xt.textContent="\u539F\u56FE\u8F7D\u5165\u5931\u8D25\uFF0C\u53EF\u6253\u5F00\u9650\u5B9A\u51FA\u5904\u67E5\u770B\u3002",st.removeAttribute("src")},st.src=st.dataset.src),matchMedia("(max-width: 741px)").matches&&(matchMedia("(orientation: landscape)").matches&&ut?$:n).scrollIntoView({block:"start"})};O.onclick=()=>L($.hidden),t("hide-ref").onclick=()=>{L(!1),O.focus({preventScroll:!0})},document.addEventListener("keydown",ut=>{ut.key==="Escape"&&!$.hidden&&L(!1)}),location.hash==="#tag"&&L(!0),ht(location.hash==="#illustration",!1),window.addEventListener("hashchange",()=>location.hash==="#edge"?u.detail(!0):ht(location.hash==="#illustration"))}async function P(O=Et,$=0){await document.fonts.ready,O||(await H.art.decode(),f||await h.decode());let st=document.createElement("canvas");st.width=1600,st.height=2320;let xt=st.getContext("2d"),At=t(O?"cc-back":"cc-front").querySelector("svg").cloneNode(!0);At.setAttribute("width","1600"),At.setAttribute("height","2320");let L=new Image,ut=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(At)],{type:"image/svg+xml;charset=utf-8"}));try{L.src=ut,await L.decode(),xt.drawImage(L,0,0,1600,2320)}finally{URL.revokeObjectURL(ut)}if(!O){f&&k(1520,b,0,!1,$),xt.drawImage(f?a:h,40,400,1520,1520);let at=n.querySelector("svg.setting").cloneNode(!0);at.setAttribute("width","1600"),at.setAttribute("height","2320");let Ct=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(at)],{type:"image/svg+xml;charset=utf-8"}));try{let vt=new Image;vt.src=Ct,await vt.decode(),xt.drawImage(vt,0,0,1600,2320)}finally{URL.revokeObjectURL(Ct)}}return st}let Y=(O,$="image/png")=>new Promise((st,xt)=>O.toBlob(At=>At?st(At):xt(Error($)),$,.98));t("saveCard").onclick=async function(){if(!this.disabled){this.disabled=!0;try{u.settle();let O=Et,$=await P(O),st=await Y($),xt=URL.createObjectURL(st),At=document.createElement("a");At.download=s+"-"+n.dataset.name+(O?"\xB7\u63D2\u753B\u80CC\u9762":"\xB7\u6536\u85CF\u5361")+".png",At.href=xt,document.body.appendChild(At),At.click(),At.remove(),setTimeout(()=>URL.revokeObjectURL(xt),45e3)}catch(O){U("\u4FDD\u5B58\u672A\u5B8C\u6210\uFF0C\u53EF\u5355\u72EC\u6253\u5F00\u540E\u9009\u62E9\u6253\u5370\u3002"),console.error(O)}finally{this.disabled=!1}}},t("printer")&&(t("printer").onclick=()=>window.print())}function ph(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Oe,h=0;for(let c=0;c<i.length;++c){let u=i[c],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,f,c),h+=f}}if(e){let c=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+c);c+=i[d].attributes.position.count}l.setIndex(u)}for(let c in r){let u=dh(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in o){let u=o[c][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[c].length;++x)f.push(o[c][x][d]);let g=dh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}return l}function dh(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let c=i[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let o=new t(r),a=new Pe(o,e,n),l=0;for(let h=0;h<i.length;++h){let c=i[h];if(c.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=c.count;d<f;d++)for(let g=0;g<e;g++){let x=c.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(c.array,l);l+=c.count*e}return s!==void 0&&(a.gpuType=s),a}var Gg=(i,t,e)=>new V(i,t,e),{sin:Nn,cos:Ls,sqrt:Ds,min:pn,max:De,floor:ei}=Math,rs=(i,t)=>new ye(i,t),Wg=2*Math.PI,xc=7121995,we=()=>(xc=Math.imul(1664525,xc)+1013904223>>>0)/4294967296,We=i=>[0,2,4].map(t=>parseInt(i.slice(t,t+2),16)/255),Gr=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),mh=`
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
`;function Xg(i){let t=i.velvet||0,e=i.sheen||0,n=i.metal||0,s=i.glass||0,r=i.alpha!=null;return new Ie({side:je,transparent:r,depthWrite:!r||i.weave===18,uniforms:{sheen:{value:e},nap:{value:t},metal:{value:n},glass:{value:s},alpha:{value:i.alpha??1},sparkle:{value:i.shimmer||0},diffuseVeil:{value:i.veil||0},silkEye:{value:i.eye?1:0},clothType:{value:i.weave||0}},vertexShader:`attribute vec2 loomUV;varying vec2 silkUV;attribute vec3 tint;attribute float clearance;varying vec3 P,N,V,C;varying float ao;varying vec2 st;
 void main(){vec4 eye=modelViewMatrix*vec4(position,1.);N=normalMatrix*normal;V=-eye.xyz;P=position;C=tint;ao=clearance;st=uv;silkUV=loomUV;
 gl_Position=projectionMatrix*eye;}`,fragmentShader:mh+`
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
      float u=(P.x-(P.x<0.?-45.62:44.93))/9.12;
      float f=(P.y-(P.x<0.?158.64:160.08))/13.31;
      float rim=smoothstep(.58,.96,st.y);
      vec3 r=reflect(-v,n);
      float lower=.5+.5*dot(n,normalize(vec3(-.52,-.37,.72)));
      float bank=f+.142*u-.121*u*u+.069*r.y+.06;
      float pane=smoothstep(-.49,.52,bank)*(1.-smoothstep(.47,1.28,bank));
      float gleam=exp(-6.1*pow(abs(r.x+.31),2.)-13.2*pow(abs(r.y-.281),2.));
      float side=smoothstep(.18,.84,-u)*smoothstep(.22,.62,f);
      rgb=vec3(.409,.399,.441)+vec3(.106,.108,.115)*pow(lower,2.8)-.007*f;
      rgb-=vec3(.028,.028,.028)*pane+.061*rim;
      rgb+=vec3(.051,.052,.059)*gleam+.072*side+.022*(grain-.5)+.057*exp(-6.8*(u+.39)*(u+.39)-14.*(f-.52)*(f-.52));
      rgb+=.048*exp(-16.*(u+.25)*(u+.25)-29.*(f-.54)*(f-.54));
      float windowLine=f+.18*u-.154*u*u+.12;
      rgb-=.043*smoothstep(-.04,.041,windowLine)*(1.-smoothstep(.29,.96,abs(u+.11)));
      rgb+=.079*exp(-90.*pow(abs(f-.67-.05*u),2.))*smoothstep(.05,.64,-u);
      rgb+=.019*exp(-70.*(r.x+.11)*(r.x+.11))*pane;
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
         rgb+=compression*(.013*foldLine+.018*lustre+.012*slope);
         rgb-=vec3(.058,.082,.059)*exp(-.48*max(P.y,0.));
         float narrowLip=(1.-smoothstep(.002,.009+fwidth(st.y),1.-st.y))*smoothstep(2.,14.,36.-P.y);
         rgb+=vec3(.032,.019,.023)*narrowLip;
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
         float light=.713+.144*ao+.101*n.z+.076*dot(n,H);
         float sheenBand=band*.172+fill*.082+.043*edge;
         rgb=(C*light+vec3(1.,.946,.975)*sheenBand*(.4+.6*ao))*shadow;
         rgb+=.026*lines.x+.014*lines.y+.024*fuzz+.036*(grain-.5);
         rgb+=.072*hem-.066*bind;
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
      }else if(clothType>8.5){
         // Chiffon. Filter warp and weft at viewing distance; the upward
         // return of the cut edge catches a fine, broken line of light.
         vec2 silk=vec2(.86*P.x+.39*P.y+.43*P.z,P.y+.78*P.z-.41*P.x)*1.87;
         vec2 cover=1.-smoothstep(vec2(.16),vec2(.63),fwidth(silk));
         float warp=cos(6.283*silk.x)*cover.x;
         float weft=sin(6.283*silk.y)*cover.y;
         float face=.5+.5*dot(n,normalize(vec3(-.58,.54,.8)));
         float glow=pow(max(.0,face),2.);
         float lip=smoothstep(.972,1.,st.y);
         rgb=C*(vec3(.886,.858,.84)+glow*vec3(.129,.156,.177))*(.74+.26*ao);
         rgb+=vec3(.027,.028,.033)*edge+.032*lip+.013*(warp+weft)+.045*fuzz;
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
    if(sparkle>.01){
      float twinkle=smoothstep(.91,1.,speckle)*(.4+.6*pow(max(0.,dot(n,normalize(vec3(.4,.3,.7)))),2.));
      rgb+=sparkle*(.031*sin(P.x*16.)*sin(P.y*19.)+.23*twinkle);
    }
    float organza=sin(P.x*9.+P.z*4.)*sin(P.y*10.+P.z*2.);
    rgb+=organza*.018*diffuseVeil;
    if(clothType<17.5)opacity=alpha==1.?1.:min(1.,opacity*(.82+grain*.22+.48*edge));
    gl_FragColor=vec4(clamp(rgb,0.,1.),opacity);
 }`})}function qg(i){let r=new Uint8Array(2290176),o=(h,c,u)=>ei(h/2.34+72)+144*(ei(c/2.34+9)+142*ei(u/2.34+53)),a=(h,c,u,d)=>{let f=o(h,c,u);f>=0&&f<r.length&&(r[f]=De(r[f],d))};for(let{geometry:h,style:c}of i){if(c.alpha&&c.weave!==18||c.ignore)continue;let u=h.attributes.position.array,d=h.index.array,f=c.weight||241;for(let g=0;g<d.length;g+=3){let x=d[g]*3,m=d[g+1]*3,p=d[g+2]*3,b=u[x],_=u[x+1],v=u[x+2],I=u[m]-b,T=u[m+1]-_,w=u[m+2]-v,A=u[p]-b,y=u[p+1]-_,M=u[p+2]-v,R=pn(16,1+ei(De(Math.abs(I),Math.abs(T),Math.abs(w),Math.abs(A),Math.abs(y),Math.abs(M))/1.75));if(R===1){a(b,_,v,f);continue}for(let F=0;F<=R;F++)for(let U=0;U<=R-F;U++)a(b+(I*F+A*U)/R,_+(T*F+y*U)/R,v+(w*F+M*U)/R,f)}}let l=[];for(let[h,c]of[[4.42,.62],[8,.47],[14.9,.43],[24,.45]])for(let u=0;u<24;u++){let d=u*2.39996,f=(u+.5)/12-1,g=Ds(1-f*f);l.push([h*g*Ls(d),h*f,h*g*Nn(d),c/h])}for(let{geometry:h,style:c}of i){let u=h.attributes.position.array,d=h.attributes.normal.array,f=new Float32Array(u.length/3);for(let x=0,m=0;x<u.length;x+=3,m++){let p=u[x],b=u[x+1],_=u[x+2],v=d[x],I=d[x+1],T=d[x+2],w=0;if(!c.ignore)for(let A=0;A<l.length;A++){let y=l[A],M=v*y[0]+I*y[1]+T*y[2];if(M<1.27)continue;let R=r[o(p+y[0],b+y[1],_+y[2])];R&&(w+=R*y[3]*M)}f[m]=De(.13,pn(1,1-w*774e-6-.45*Math.exp(-De(0,b)/5.3)))}let g=h.index.array;for(let x=0;x<2;x++){let m=new Float32Array(f.length),p=new Uint16Array(f.length);for(let b=0;b<g.length;b+=3){let _=g[b],v=g[b+1],I=g[b+2];m[_]+=f[v]+f[I],m[v]+=f[I]+f[_],m[I]+=f[_]+f[v],p[_]+=2,p[v]+=2,p[I]+=2}for(let b=0;b<f.length;b++)f[b]=f[b]*.38+.62*(p[b]?m[b]/p[b]:f[b])}h.setAttribute("clearance",rs(f,1))}}function gh(){xc=7121995;let i=[],t=new cn,e=(l,h,c)=>{l.index||l.setIndex(Array.from({length:l.attributes.position.count},(f,g)=>g)),l.attributes.normal||l.computeVertexNormals();let u=l.attributes.position;if(!l.attributes.tint){let f=typeof h.color=="string"?We(h.color):h.color,g=new Float32Array(u.count*3);for(let x=0;x<u.count;x++)g.set(f,3*x);l.setAttribute("tint",rs(g,3))}let d=new Ae(l,Xg(h));return d.name=c||"Detail",d.renderOrder=h.order||0,t.add(d),i.push({geometry:l,style:h,mesh:d}),d},n=(l,h,c,u,d,f=!1,g=!0)=>{let x=[],m=[],p=[],b=[],_=g?c:c+1,v=typeof h.color=="string"?We(h.color):h.color;for(let T=0;T<=u;T++)for(let w=0;w<_;w++){let A=Wg*w/c,y=T/u,M=d(A,y);if(x.push(...M.slice(0,3)),p.push(w/c,y),m.push(...M[3]||v),T===u||!g&&w===c)continue;let R=T*_+w,F=T*_+(w+1)%_;f?b.push(R,R+_,F,F,R+_,F+_):b.push(R,F,R+_,F,F+_,R+_)}let I=new Oe;return I.setAttribute("position",rs(x,3)),I.setAttribute("uv",rs(p,2)),I.setAttribute("tint",rs(m,3)),I.setIndex(b),e(I,h,l)},s=(l,h,c,u,d=[0,0,0],f=35)=>{let g=new Rr(1,f,Math.max(12,Math.ceil(f*.66))).scale(...u);return g.applyMatrix4(new pe().makeRotationFromEuler(new hn(...d))),g.translate(...c),e(g,h,l)},r=(l,h,c,u,d=!1,f=0,g=8)=>{let x=new vi(c.map(p=>Gg(...p)),d,"catmullrom",.48),m=new Pr(x,f||De(16,c.length*2),u,g,d);return e(m,h,l)};function o(){let l=i.filter(c=>c.mesh.name==="\u8D34\u9762\u5E73\u7EE3");if(!l.length)return;let h=ph(l.map(c=>c.geometry));for(let c of l)i.splice(i.indexOf(c),1),t.remove(c.mesh),c.geometry.dispose(),c.mesh.material.dispose();e(h,l[0].style,"\u8D34\u9762\u5E73\u7EE3")}function a(l=1){o(),qg(i);let h=Zg(i,l);return t.add(h),t.name="04 \xB7 \u3044\u3061\u3054\u306E\u30D5\u30A7\u30A2\u30EA\u30FC",t}return{ell:s,put:e,sheet:n,pipe:r,finish:a,pieces:i}}function Yg(i,t,e,n){let s=ei(i),r=ei(t),o=ei(e),a=4;for(let l=s-1;l<=s+1;l++)for(let h=r-1;h<=r+1;h++)for(let c=o-1;c<=o+1;c++){let u=Math.imul(l,73856093)^Math.imul(h,19349663)^Math.imul(c,83492791);u=Math.imul(u^u>>>16,2146121005),u=Math.imul(u^u>>>15,2221713035),u^=u>>>16;let d=l+.13+.0029*(u&255)-i,f=h+.13+.0029*(u>>>8&255)-t,g=c+.13+.0029*(u>>>16&255)-e,x=d*d+f*f+g*g;x<a&&(a=x,n[0]=d,n[1]=f,n[2]=g,n[3]=(u>>>24)/255-.5)}}function Zg(i,t){let e=[0,0,0,0],n=[],s=0;for(let{geometry:p,style:b,mesh:_}of i){if(!b.pile)continue;let v=p.attributes.position.array,I=p.index.array,T=new Uint16Array(I.length/3),w=t*(b.density||2.9);for(let A=0;A<I.length;A+=3){let y=I[A]*3,M=I[A+1]*3,R=I[A+2]*3,F=v[M]-v[y],U=v[M+1]-v[y+1],H=v[M+2]-v[y+2],K=v[R]-v[y],D=v[R+1]-v[y+1],it=v[R+2]-v[y+2],k=.5*Ds((U*it-H*D)**2+(H*K-F*it)**2+(F*D-U*K)**2),et=ei(k*w+we());T[A/3]=et,s+=et}n.push([p,b,T,_.name])}let r=new Lr,o=4,a=[],l=[];for(let p=0;p<=o;p++)if(l.push(-1,p/o,0,1,p/o,0),p<o){let b=2*p;a.push(b,b+1,b+2,b+2,b+1,b+3)}r.setAttribute("position",rs(l,3)),r.setIndex(a);let h=new Uint8Array(s),c=new Float32Array(s*4),u=new Float32Array(s*4),d=new Int8Array(s*3),f=new Uint8Array(s*4),g=0;r.userData.furIntervals=[];for(let[p,b,_,v]of n){let I=g,T=p.index.array,w=p.attributes.position.array,A=p.attributes.normal.array,y=p.attributes.tint.array,M=p.attributes.clearance.array;for(let R=0;R<T.length;R+=3){let F=T[R],U=T[R+1],H=T[R+2],K=3*F,D=3*U,it=3*H;for(let k=0;k<_[R/3];k++,g++){let et=Ds(we()),ct=1-et,gt=et*we(),Et=et-gt,St=w[K]*ct+w[D]*gt+w[it]*Et,B=w[K+1]*ct+w[D+1]*gt+w[it+1]*Et,J=w[K+2]*ct+w[D+2]*gt+w[it+2]*Et,ht=A[K]*ct+A[D]*gt+A[it]*Et,P=A[K+1]*ct+A[D+1]*gt+A[it+1]*Et,Y=A[K+2]*ct+A[D+2]*gt+A[it+2]*Et,O=1/(Ds(ht*ht+P*P+Y*Y)||1);ht*=O,P*=O,Y*=O;let $=M[F]*ct+M[U]*gt+M[H]*Et,st=Nn(B*.16+.91*Ls(St*.17)+J*.11),xt=Ls(St*.19+2.12*st+J*.17),At=Nn(.44*St+.096*B+2.3*Ls(J*.287)+1.44*xt),L=Ls(.351*B-.29*J+.8*At+xt),ut=b.napDir||0,at=ut!==0&&b.lock,Ct=we(),vt=at&&Ct<.28,pt=at&&Ct>.952,wt=vt?.68:pt?.77:.284,E=.248*At+.255*xt+.128*Nn(J*.21)+wt*(we()-.5),S=-(b.fall||.59)+.207*L+wt*(we()-.5),G=.231*Nn(St*.26+L)+wt*(we()-.5),rt=b.lock?Nn(.749*St-.161*B+.625*J+.982*st+.73*xt+1.3*Nn(.106*St+.041*B-.213*J)):0,dt=0,ot=0;if(at){let Dt=ut===1?5.18:ut===3?5.07:ut===2?4.68:3.61;Yg((St+.96*st+1.21*xt)/Dt,(B+.88*At+1.17*st)/(Dt*1.11),(J+.84*L+.52*xt)/Dt,e);let N=vt?.12:pt?.16:ut===2?.231:ut>=4?.221:.315;ot=e[3],dt=Math.sqrt(e[0]**2+e[1]**2+e[2]**2)-.5,E=.79*E+N*e[0]-.179*rt+.29*ot,S+=N*e[1]-.061*rt,G+=N*e[2]-.09*rt}if(b.napDir===1&&J>8){let Dt=De(-.62,pn(1,(B-158)/28));E+=St*.0049+.187,S+=1.44*Dt+.118*Nn(St*.166+J*.19)}else if(b.napDir===2)E+=St*.0048+.07,S+=.55+.011*(B-149.1)+.143*xt;else if(b.napDir===3){let Dt=De(0,pn(1,(B-138)/42));E+=Math.sign(St)*(.04+Dt*(St<0?.49:.294))+.156*rt,S-=.067+.33*Dt}else b.napDir===4?(E+=.28*Nn(B*.11+J*.21),S+=.099*xt):ut===5&&(S+=.24+.24*P,E+=.26*ht);let Ut=E*ht+S*P+G*Y;E-=Ut*ht,S-=Ut*P,G-=Ut*Y;let lt=(typeof b.pile=="function"?b.pile(St,B,J):b.pile)*(at?vt?.47+.24*we():pt?1.08+.208*we():.97+.133*ot+.213*(we()-.5)-.176*dt:.65+.48*we())*(.69+.31*$);if(B<10&&(lt=pn(lt,De(.06,B-.075)*.886)),b.napDir===2){let Dt=.99339478*B-.114746688*(J-33.5),N=St<0?-45.62:44.93,mt=(Dt-(St<0?155.08:156.44))/13.1,Z=(St-N+(St<0?-.49:.91)*mt)/9.01,Q=Ds(Z*Z+mt*mt),yt=Math.hypot((St-.8)/6.02,(Dt-144.9)/4.76),_t=Q<yt,Ot=_t?Q:yt,Zt=De(-8.97,pn(9.29,St)),Gt=133.59+2.38*((Zt-.16)/9.13)**2-.075*Zt,Bt=Math.hypot(St-Zt,Dt-Gt);if(Bt<12&&(lt=pn(lt,1.17+De(.12,Bt-.28)*1.18)),Ot<1.72){let ce=De(0,pn(1,(Ot-.77)*4))*De(0,1-(Ot-1.08)*1.74),Me=_t?Z:(St-.8)/6.02,vn=_t?mt:(Dt-144.9)/4.76,mn=ce*(.53+we()*.47);E=E*(1-.81*ce)-Me*mn*(_t?.335:.46),S=S*(1-.83*ce)-vn*mn*(_t?.32:.42)-.115*ce;let ee=E*ht+S*P+G*Y;E-=ee*ht,S-=ee*P,G-=ee*Y,lt=pn(lt,.52+De(0,Ot-(_t?.787:.719))*(_t?8.55:6.64)),lt+=ce*(_t?.29:.33)*we()}}b.ruff&&B<118&&(lt=pn(lt,De(.26,(B-94.9)*.747)));let Lt=b.lock&&lt>2.71&&we()<.00126;Lt&&(lt*=1.17);let X=.5*(b.thick||.44)*(.744+.443*we())*(vt?1.31:pt?.49:1)/Math.pow(t,.32),z=(ut===2?.56:b.lock?.42:.7)+.17*we();if(b.napDir===2){let Dt=.99339478*B-.114746688*(J-33.5),N=St<0?-45.62:44.93,mt=(Dt-(St<0?155.08:156.44))/13.1,Z=(St-N+(St<0?-.49:.91)*mt)/9.01,Q=Math.hypot(Z,mt);if(Q<2.84&&Q>.82){let yt=((P*z+S)*.99339478-(Y*z+G)*.114746688)/13.1,_t=(ht*z+E+(St<0?-.49:.91)*yt)/9.01,Ot=-(yt*mt+_t*Z)/Q;Ot>0&&(lt=pn(lt,De(.39,(Q-.945+.071*Math.abs(At)+.029*L)/Ot)))}}if(b.ruff&&B<126){let Dt=ht*z+E,N=P*z+S,mt=Y*z+G,Z=Math.hypot(Dt,N,mt),Q=lt;for(let yt=0;yt<=Q;yt+=.36)if(B+yt*N-b.ruff(St+yt*Dt,J+yt*mt)-X-.32<.14+.174*Q*Z*De(0,-P)){Q=De(.04,yt-.54);break}for(let yt=0;yt<9&&Q>.045;yt++){let _t=!0;for(let Ot=1;Ot<=9;Ot++){let Zt=Ot/9,Gt=Zt*(1-Zt),Bt=Q*Z*.695*Gt-.065,ce=B+Zt*Q*N+P*Bt,Me=b.ruff(St+Zt*Q*Dt+ht*Bt,J+Zt*Q*mt+Y*Bt);if(ce-Me<X+.44){_t=!1;break}}if(_t)break;Q*=.74}lt=Q}let ft=b.pinLimit&&B>154&&J>-46&&J<69,Tt=b.wingLimit&&B<145&&J<-18&&Math.abs(St)<66;if(ft||Tt){let Dt=Tt?b.wingLimit:b.pinLimit,N=Tt?-1:1,mt=ht*z+E,Z=P*z+S,Q=Y*z+G,yt=Math.hypot(mt,Z,Q);for(let _t=0;_t<14&&lt>.04;_t++){let Ot=!0;for(let Zt=1;Zt<=9;Zt++){let Gt=Zt/9,Bt=Gt*(1-Gt),ce=Bt*lt*yt*.695-.065,Me=St+lt*Gt*mt+ht*ce,vn=B+lt*Gt*Z+P*ce,mn=J+lt*Gt*Q+Y*ce,ee=Tt?Dt(Me,vn):Dt(Me,mn);if((Tt?-mn:vn)+X+(Tt?.68:.42)>ee){Ot=!1;break}}if(Ot)break;lt*=.76}}if(b.padMask&&J>47){let Dt=ht*z+E,N=P*z+S,mt=Y*z+G,Z=Math.hypot(Dt,N,mt),Q=b.padMask(St,B,J),yt=.56+.36*At+.16*L+.36*rt;if(Q<-.28)lt=.036;else if(Q<Z*lt+1.28)for(let _t=1;_t<=10;_t++){let Ot=_t*.1,Zt=lt*Ot,Gt=.695*Ot*(1-Ot)*lt*Z;if(b.padMask(St+Dt*Zt+ht*Gt,B+N*Zt+P*Gt,J+mt*Zt+Y*Gt)<-yt+X*.12){lt=Math.max(.04,lt*(_t-1)/10);break}}}if(b.rouge){let Dt=St+.28*lt*(ht*z+E),N=.99339478*B-.114746688*(J-33.5)+.28*lt*(P*z+S);h[g]=Math.min(255,255*b.rouge(Dt,N)*(.975+.027*At+.021*st))}if(b.atSkirt&&B<134&&lt>.055){let Dt=ht*z+E,N=P*z+S,mt=Y*z+G,Z=lt*Math.hypot(Dt,N,mt),Q=3+Math.ceil(Z*3.7);for(let yt=0;yt<=Q;yt++){let _t=yt/Q,Ot=Z*_t*(1-_t)*.695-.065;if(b.atSkirt(St+lt*_t*Dt+ht*Ot,B+lt*_t*N+P*Ot,J+lt*_t*mt+Y*Ot)){lt=Math.max(.022,lt*(yt-2)/Q);break}}}let bt=4*g,Rt=3*g,qt=.987+.05*(we()-.5)+.026*At+.024*L+.017*st+.015*rt+.061*ot-.068*dt-(vt?.035:0),zt=b.napDir===2?.28+.724*qt:v!=="\u67D4\u7C89\u7EE3\u9F3B"?qt:.476+.57*qt;c[bt]=St,c[bt+1]=B,c[bt+2]=J,c[bt+3]=X,u[bt]=lt*(ht*z+E),u[bt+1]=lt*(P*z+S),u[bt+2]=lt*(Y*z+G),u[bt+3]=Lt?1.7+we():.65*(we()-.5)+.34*ot,d[Rt]=ht*127,d[Rt+1]=P*127,d[Rt+2]=Y*127;for(let Dt=0;Dt<3;Dt++)f[bt+Dt]=Math.min(255,(y[K+Dt]*ct+y[D+Dt]*gt+y[it+Dt]*Et)*255*zt);f[bt+3]=$*255}}r.userData.furIntervals.push([v,I,g])}r.setAttribute("rootWidth",new Dn(c,4)),r.setAttribute("tip",new Dn(u,4)),r.setAttribute("cheekTone",new Dn(h,1,!0)),r.setAttribute("pileN",new Dn(d,3,!0)),r.setAttribute("pigment",new Dn(f,4,!0)),r.instanceCount=s;let x=new Ie({side:je,vertexShader:mh+`
 attribute float cheekTone;attribute vec4 rootWidth,tip,pigment;attribute vec3 pileN;
 centroid varying vec3 dye;centroid varying float across;
 void main(){
   across=position.x;
   float t=position.y;vec3 n=normalize(normalMatrix*pileN),end=normalMatrix*tip.xyz;
   vec3 p=(modelViewMatrix*vec4(rootWidth.xyz,1.)).xyz;
   vec3 v=normalize(-p);
   vec3 right=normalize(cross(v,end+vec3(.0001,.0001,.0001)));
   float bend=t*(1.-t);
   vec3 centre=p+end*t+n*(bend*length(end)*.695-.065)+right*min(tip.w,.5)*bend*2.12;
   centre+=position.x*right*rootWidth.w*(1.-.925*t*t);
   gl_Position=projectionMatrix*vec4(centre,1.);
   dye=lightCloth(pigment.rgb,n,v,pigment.a,0.,1.)*(.911+.103*t+.037*min(.5,tip.w))+.025*t;
   float white=smoothstep(.852,.94,pigment.g);
   dye+=vec3(.021,.025,.031)*(1.-max(0.,n.y))*white;
   if(rootWidth.y>104.){
      float outside=smoothstep(74.,105.,abs(rootWidth.x));
      float dusk=(1.-white)*smoothstep(193.,232.,rootWidth.y);
      dye-=vec3(.035,.032,.032)*dusk;
      dye+=vec3(.009,.004,.008)*(1.-white)*(.74+.57*outside);
   }else{
      dye=mix(dye,vec3(.969,.962,.987),.238*white);
      dye-=vec3(.044,.041,.03)*white*smoothstep(57.,78.,rootWidth.y);
   }
   if(rootWidth.y>105. && rootWidth.y<188. && rootWidth.z>12. && abs(rootWidth.x)<77.){
      float bounce=.316*smoothstep(.842,.914,pigment.g)*smoothstep(12.,33.,rootWidth.z);
      dye=mix(dye,vec3(.967,.95,.992),bounce);
   }
   if(cheekTone>.0){
      float velvet=.029*(tip.w-.25)+.045*(t-.52);
      vec3 powder=vec3(.996,.789,.843)+velvet;
      dye=mix(dye,powder,clamp(.743*cheekTone+.104*sqrt(cheekTone),0.,.938));
   }
   if(tip.w>1.){
      float flash=pow(.5+.5*sin(18.3*dot(n,v)+tip.w*34.),2.);
      dye=mix(dye,vec3(1.13,1.14,1.047)+.096*cos(vec3(.3,2.39,4.23)+tip.w*5.),flash*.93);
   }
 }`,fragmentShader:"centroid varying vec3 dye;centroid varying float across;void main(){float velvet=.004-.014*min(1.,across*across);gl_FragColor=vec4(dye+velvet,1.);}"}),m=new Ae(r,x);return m.name="\u7ED2\u9762",m.frustumCulled=!1,m}var{sin:j,cos:It,PI:Xt,sqrt:Si,pow:$g,min:ae,max:Jt,exp:Te,abs:ve}=Math,Ce=2*Xt,Be=(...i)=>new V(...i),Jg=(i,t)=>Array.from({length:i},(e,n)=>t(n*Ce/i)),ii=(i,t)=>Array.from({length:i+1},(e,n)=>t(n/i)),te=(i,t,e)=>i+(t-i)*e,vc=i=>Jt(0,ae(1,i)),Mt=i=>(i=vc(i),i*i*(3-2*i)),ni=(i,t)=>Math.sign(i)*ve(i)**t;function os(i,t=!1,e=.46){let n=new vi(i.map(s=>Be(...s)),t,"catmullrom",e);return s=>n.getPoint(s)}var xh={color:"fad6dd",velvet:1,pile:9.65,thick:.678,density:3.21,lock:!0,fall:.44,napDir:1},Us={color:"fffffe",pile:7,velvet:1,thick:.545,density:3.12,lock:!0,fall:.63};var Kg={color:"bab7bc",metal:.48,weave:4,shimmer:.9},yh=.115,_c=j(yh),yc=It(yh),Wr=(i,t)=>(i+_c*(t-33.5))/yc,Ns=(i,t)=>i*yc-_c*(t-33.5);function Qg(i){for(let{geometry:t,style:e}of i){let{position:n,normal:s}=t.attributes;if(typeof e.pile=="function"&&!e.adjusted){let r=e.pile;e.pile=(o,a,l)=>r(o,Ns(a,l),l),e.adjusted=!0}for(let r=0;r<n.count;r++){let o=n.getY(r),a=n.getZ(r),l=Wr(o,a),h=e.foot?Mt((o-1)/11)*Mt((a-23)/18):Mt((o-9)/25);n.setY(r,Jt(.035,te(Jt(.06,.974*(o-.72)),l,h)));let c=s.getX(r),u=s.getY(r)*te(1,yc,h),d=s.getZ(r)-_c*s.getY(r)*h,f=Math.hypot(c,u,d)||1;s.setXYZ(r,c/f,u/f,d/f)}t.computeBoundingSphere()}}function Mh(i){let s=new Float32Array(133225).fill(150);for(let{geometry:r,mesh:o}of i){if(!/头巾|脸颊/.test(o.name))continue;let a=r.attributes.position.array,l=r.index.array;for(let h=0;h<l.length;h+=3){let c=3*l[h],u=3*l[h+1],d=3*l[h+2];if(ae(a[c+1],a[u+1],a[d+1])>134)continue;let f=182+2*a[c],g=182+2*a[c+2],x=2*(a[u]-a[c]),m=2*(a[u+2]-a[c+2]),p=2*(a[d]-a[c]),b=2*(a[d+2]-a[c+2]),_=x*b-m*p;if(ve(_)<1e-7)continue;let v=ae(364,Math.floor(g+Jt(0,m,b))),I=ae(364,Math.floor(f+Jt(0,x,p)));for(let T=Jt(0,Math.ceil(g+ae(0,m,b)));T<=v;T++)for(let w=Jt(0,Math.ceil(f+ae(0,x,p)));w<=I;w++){let A=((w-f)*b-(T-g)*p)/_,y=((T-g)*x-(w-f)*m)/_;if(A<0||y<0||A+y>1)continue;let M=w+365*T;s[M]=ae(s[M],a[c+1]*(1-A-y)+a[u+1]*A+a[d+1]*y)}}}return(r,o,a=0)=>{let l=182+r*2,h=182+o*2,c=Math.floor(l),u=Math.floor(h),d=c+365*u;if(c<=a||u<=a||c+a>=363||u+a>=363)return 146;if(!a)return te(te(s[d],s[d+1],l-c),te(s[d+365],s[d+365+1],l-c),h-u);let f=145;for(let g=-a;g<=a;g++)for(let x=-a;x<=a;x++)f=ae(f,s[d+g*365+x]);return f}}function Xr(i,t,e=1,n=!1){let o=new Float32Array(103874).fill(-160);for(let{geometry:a,mesh:l}of i){if(!t.test(l.name))continue;let h=a.attributes.position.array,c=a.index.array,u=d=>n?Ns(h[d+1],h[d+2]):h[d+1];for(let d=0;d<c.length;d+=3){let f=c[d]*3,g=c[d+1]*3,x=c[d+2]*3,m=h[f]+167,p=u(f),b=h[f+2]*e,_=h[g]-h[f],v=u(g)-p,I=h[x]-h[f],T=u(x)-p,w=_*T-v*I;if(!(ve(w)<1e-7))for(let A=Math.ceil(m+ae(0,_,I));A<=m+Jt(0,_,I);A++)for(let y=Math.ceil(p+ae(0,v,T));y<=p+Jt(0,v,T);y++){let M=((A-m)*T-(y-p)*I)/w,R=((y-p)*_-(A-m)*v)/w;if(M<0||R<0||M+R>1||y<0||y>=311)continue;let F=A+334*y;o[F]=Jt(o[F],(1-M-R)*b+e*(h[g+2]*M+h[x+2]*R))}}}return(a,l,h=0)=>{let c=Math.round(a)+167,u=Math.round(l);if(!h)return o[c+334*u]??-160;let d=-160;for(let f=-h;f<=h;f++)for(let g=-h;g<=h;g++)d=Jt(d,o[c+g+334*(u+f)]??-160);return d}}var vh=[[-45.62,155.08,.49],[44.93,156.44,-.91]];function jg(i){let{sheet:t}=i,e=177,n=256,s=80,r=w=>2.41+1.94*Mt((181-w)/69)-1.48*Mt((w-186)/68),o=(w,A)=>{let y=2*(A-e)/(Si(5613.0064+21.36*(A-e))+74.92),M=w/(94.26-4.73*y);return Si(Jt(0,1-ve(M)**(2/.854)-ve(y)**(2/(y<0?.853:.927))))},a=(w,A)=>{let y=o(w,A),M=3.34*Te(-(((A-149)/33.8)**2))+.43*Te(-(((ve(w)-49)/22)**2)),R=1.63*Te(-(((A-147)/20)**2+(w/30.08)**2)),F=2.17*Mt((A-177)/72);return r(A)+(68.41+M+R+F)*y},l=(w,A)=>{let y=58;for(let M=0;M<14;M++)y=a(w,Wr(A,y));return y},h=(w,A)=>{let y=ni(It(w),.931),M=ni(j(w),j(w)<0?.806:.955),R=-1.24+A*y*(71.13+.86*M*M-2.79*M)+3.29*A*Jt(0,M)+.31*A*y*y,F=152.51+A*M*(42.49+1.32*M)+.93*y*A+2.03*Jt(0,-M)*y*y*A;return[R,F,l(R,F)]},c=(w,A)=>{let y=(A-152.51-.0126*w)/42.49;return ve((w+1.24)/(71.13+.86*y*y-2.79*y))**(2/.931)+ve(y)**(2/(y<0?.806:.955))};function u(w,A){let[y,M,R]=vh[+(w>=0)],F=(A-M)/13.1;return ae(Math.hypot((w-y-R*F)/9.01,F),Math.hypot((w-.8)/6.02,(A-144.9)/4.76))}let d=w=>133.59+2.38*((w-.16)/9.13)**2-.075*w,f=(w,A)=>Math.hypot(Jt(0,ve(w-.16)-9.13),A-d(ae(9.29,Jt(-8.97,w)))),g=(w,A)=>.33+(.27+.73*Mt((f(w,A)-.46)/2.94))*(3.52*Mt((u(w,A)-.83)/.27)+5.94*Mt((u(w,A)-1.14)/.71))*(1-(.32-.22*Mt((134-A)/16))*Mt((c(w,A)-.687)/.335)),x=(w,A)=>{let y=w-(w<0?-55.88:58.79),M=A-(w<0?132.28:135.18)+y*(w<0?.098:-.125),R=(y/11.62)**2+(M/6.57)**2,F=c(w,A);return(w<0?.829:.76)*(1-Mt((F-.735)/.252))*(.84*Te(-R)+.16*Te(-.45*R))},m=We("fffefe"),p=We("ff9fb7"),b=t("\u767D\u7ED2\u8138\u988A\u4E0E\u816E\u7EA2",{...Us,pile:g,napDir:2,density:4.87,thick:.564,rouge:x},n,s,(w,A)=>{let[y,M,R]=h(w,A),F=1-.224*Te(-(((u(y,M)-.987)/.154)**2))-.026*Mt((A-.92)/.08);return[y,M,R,Gr(m,p,.336*x(y,M)+.109*Mt((A-.906)/.094)).map(U=>U*F)]},!0),v=t("\u5F27\u5F62\u540E\u8111\u4E0E\u7C89\u5934\u5DFE",{...xh,pile:(w,A,y)=>{let M=c(w,A),R=Mt((Wr(A,y)-98.21)/14),F=Mt((y-3)/21)*(1-Mt((M-.995)/.56));return 1.65+R*(10.52-3.27*F-3.72*Te(-(((w+21)/20)**2))*Mt((A-223)/28))}},n,152,(w,A)=>{let y=ni(It(w),.854),M=ni(j(w),j(w)<0?.853:.927),R=(94.26-4.73*M)*y,F=e+(74.92+5.34*M)*M;if(A<=.5){let[St,B,J]=h(w,1),ht=j(Xt*A),P=te(Wr(B,J),F,ht),Y=te(St,R,ht),O=A===0?J:a(Y,P),$=Mt((ve(Y)-73)/19)*Mt((203-P)/38)*Mt((P-111)/27),st=1-.055*Mt((P-217)/21)-.048*Mt((ve(R)-69)/19)*ht-.142*$,xt=.49*(1-Mt((ht-.005)/.157))*(1-Mt((-M-.56)/.36)),At=Gr(We("fbd6de"),We("fff6f6"),xt);return[Y,Ns(P,O),O,At.map(L=>st*L)]}let U=(A-.5)*Xt,H=A===1?0:It(U),K=R*H,D=e+(F-e)*H,it=o(K,D),k=.92*Te(-((K/3.85)**2))*it*it,et=65.37-3.21*Mt((149-D)/39)+.84*Mt((D-185)/65),ct=r(D)-et*it+k,gt=Te(-((K/5.41)**2))*it*Mt((D-110)/23),Et=.083*Mt((ve(K)-74)/12)*Mt((205-D)/39);return[K,Ns(D,ct),ct,We("fbd6de").map(St=>St*(1-Et-.071*gt))]},!0),I=b.geometry.attributes,T=v.geometry.attributes;for(let w=0;w<n;w++){let A=s*n+w,y=Be().fromBufferAttribute(I.normal,A).add(Be().fromBufferAttribute(T.normal,w)).normalize();I.normal.setXYZ(A,...y.toArray()),T.normal.setXYZ(w,...y.toArray()),T.position.copyAt(w,I.position,A)}for(let[w,A,y]of vh)t("\u5D4C\u5165\u5F0F\u7070\u7D2B\u773C",{color:"797882",eye:!0,weight:104},92,40,(M,R)=>{let F=j(M)*j(R*Xt/2),U=ni(It(M),.89)*j(R*Xt/2),H=w+U*9.12*(1-.036*F)+y*F,K=A+13.31*F;return[H,K,l(H,K)+3.49*Jt(0,It(R*Xt/2))**.771-.25]},!0);t("\u67D4\u7C89\u7EE3\u9F3B",{color:"ffcad4",pile:.614,thick:.252,density:4.33,velvet:.67,weave:1,veil:.69},74,29,(w,A)=>{let y=j(.5*Xt*A),M=.8+6.3*y*It(w),R=144.9+4.86*y*j(w)+.051*M;return[M,R,l(M,R)+2.57*Si(Jt(0,1-y*y))-.34]},!0),i.pipe("\u70DF\u7070\u5FAE\u7B11\u7EE3\u7EBF",{color:"715f6a",weave:10},ii(82,w=>{let A=-8.97+18.26*w,y=d(A);return[A,y,l(A,y)+1.59+.16*j(Xt*w)-1.55*ve(2*w-1)**16]}),.649,!1,111,9);for(let w of[-1,1]){let A=w<0,y=A?[[291,410,410,23,0,0],[301,370,429,24.7,6.3,.35],[322,315,431,28.4,10.2,.53],[357,277,423,31.9,11.47,.64],[401,253,414,33.1,12.3,.63],[448,226,396,32.2,12.55,.61],[495,193,381,30.8,13.27,.535],[542,172,365,29.2,13.57,.418],[583,162,342,28.3,13.27,.339],[619,161,314,27.8,11.85,.25],[642,176,285,28.1,9.24,.22],[655,194,249,28.69,5.11,.18],[659,218,218,29.1,0,.14]]:[[287,981,981,23,0,0],[297,1014,958,25.08,5.55,.39],[317,1045,962,27.42,9.65,.51],[354,1079,970,30.1,11.55,.56],[397,1111,981,30.6,12.59,.58],[451,1144,987,29.7,13.1,.554],[501,1165,1e3,28.6,13.48,.51],[546,1178,1017,26.6,13.76,.476],[591,1188,1048,24.26,13.32,.382],[625,1184,1077,23.62,11.75,.32],[653,1169,1103,22.84,8.89,.238],[664,1153,1124,22.64,4.91,.153],[667,1139,1139,22.53,0,.106]],M=os(y.map(([F,U,H,K])=>[((U+H)*.5-694)/3.65,(1155-F)/3.65,K]),!1,.476),R=os(y.map(([,F,U,,H,K])=>[ve(F-U)/7.3,H,K]),!1,.476);t(A?"\u6301\u6756\u4FA7\u5782\u8033":"\u53F3\u4FA7\u5782\u8033",{...xh,napDir:3,pile:10.06,fall:.712,density:3.94,thick:.642},150,124,(F,U)=>{let H=M(U),K=R(U),D=j(F),it=It(F),k=j(Xt*U),et=K.x*D,ct=Te(-(((D+.06+.12*U)/.284)**2+((U-.206)/.189)**2)),gt=1.41*k*It(5.6*D+.41)*Mt((.8-U)/.6),Et=H.x+w*et,St=H.y+.39*k*It(D*3.42),B=H.z-et*K.z+it*K.y*(1-.255*ct)+gt+1.68*k*D*D,ht=1-.078*(Te(-(((D+.81)/.279)**2))*Mt((.87-U)/.51))-.048*D*D-.126*ct-.031*Mt((.24-U)/.18);return[Et,St,B,We("fcd8e1").map((P,Y)=>P*(1-(1-ht)*(Y===0?.77:1.04)))]},w>0)}}function _h(i,t){let{ell:e,sheet:n,pipe:s}=i,r=t<0,o=r?-25.43:29.69,a=r?29.03:31.05,l=a-1.42,h=v=>(r?28.24:27.98)-.25*v+1.47*v*v,c=v=>v*(r?3.61:4.58)+t*.83*(1-v*v),u=(v,I,T)=>52.6+30.41*T-2.01*I-1.61*v*t,d=(v,I)=>{let T=(I-a)/l,w=(v-o-c(T))/h(T);return[w,T,Si(Jt(0,1-w*w-T*T))]},f=t*.094,g=[[0,-6.6,6.14,6.58,0],[-10.65,5.8,3.32,4.31,-.296],[0,10.65,3.64,4.53,0],[10.65,5.8,3.32,4.31,.296]].map(([v,I,T,w,A],y)=>{let M=o+.57*t+v*It(f)+I*j(f),R=a-1.37+I*It(f)-v*j(f);return{x:M,y:R,a:T,b:w,ca:It(f+A),sa:j(f+A),pad:!y}}),x=(v,I)=>{let T=99;for(let w of g){let A=v-w.x,y=I-w.y,M=(A*w.ca-y*w.sa)/w.a,R=(y*w.ca+A*w.sa)/w.b,F=Si(M*M+R*R);T=ae(T,(F-1)*w.a)}return T},m=(v,I)=>-.465*Te(-((x(v,I)/1.26)**2)),p=(v,I)=>u(...d(v,I))+m(v,I);n("\u524D\u4F38\u7684\u7ED2\u811A",{...Us,foot:!0,pile:(v,I,T)=>{let w=6.53+.94*Mt((I-12)/12);return T<46?w:.049+(w-.049)*Mt((x(v,I)+.81)/1.86)},density:4.84,thick:.593,napDir:4,padMask:(v,I,T)=>{if(T<47)return 25;let w=Ns(I,T),A=Mt((w-1)/11);return x(v,te(I/.974+.72,w,A))},fall:.42},148,111,(v,I)=>{let T=It(I*Xt),w=j(I*Xt)*It(v),A=j(I*Xt)*j(v),y=o+h(T)*w+c(T),M=a+l*T;return[y,M,u(w,T,A)+(A>0?m(y,M)*Mt(A/.39):0)]}),e("\u88D9\u5E95\u63A5\u817F",{...Us,pile:4.36,napDir:4},[o*.91,33.4,19.8],[26,22,26.73],[0,0,0],31);for(let[v,I]of g.entries()){let T=(R,F,U=0)=>{let H=I.a*R*(1+(I.pad?.065:.055)*F),K=I.b*F,D=I.x+H*I.ca+K*I.sa,it=I.y+K*I.ca-H*I.sa,k=p(D,it)+.22+.22*(1-R*R-F*F);return[D,it,k+U]},w=I.pad?"e5a7b8":"e6aaba",A=I.pad?"f2ced9":"f4d6de";n("\u8DB3\u5E95\u7EE3\u9762",{color:w,weave:10,foot:!0,sheen:.19,weight:36},80,19,(R,F)=>T(F*It(R),F*j(R)),!0);let y=I.pad?30:20;for(let R=0;R<y;R++){let F=(R+.5)/y*2-1,U=Si(1-F*F),H=ii(14,D=>{let it=U*(2*D-1),k=j(Xt*D);return T(it*.967,F+.013*k*j(R*.46)+.007*U*k,.061+k*.099)}),K=Gr(We(w),We(A),.4+.36*It(3.73*R)+.158*j(R));s("\u8D34\u9762\u5E73\u7EE3",{color:K,weave:10,foot:!0,weight:10,sheen:.24},H,I.b*.935/y,!1,20,7)}n("\u7EE3\u7EBF\u56DE\u9488",{color:A,weave:10,foot:!0,sheen:.23,weight:22},114,10,(R,F)=>{let U=Xt*2*F,H=.994+It(U)*(I.pad?.059:.088);return T(It(R)*H,j(R)*H,.091+.212*j(U))},!0)}}function bh(i,t,e,n,s,r,o){let a=Be(It(r),j(r),0),l=Be(-j(r)*It(o),It(r)*It(o),j(o)),h=a.clone().cross(l),c=(p,b,_)=>Be(...e).addScaledVector(a,p*n).addScaledVector(l,b*s).addScaledVector(h,_*n*.645),u=n/19,d=(p,b,_=0)=>{let v=Si(Jt(0,1-b*b))*(.988+.249*b-.098*b*b)+_,I=.14*(1-Mt((1-b)/.19));return c(It(p)*v,b-I,v*j(p))},f={color:u>.78?"ffc6d9":"ffd1dc",velvet:.95,weave:1,pile:1.56*u,thick:.287,density:7.34,fall:.51};i.sheet(t+"\u77ED\u7ED2\u679C\u5B9E",f,100,71,(p,b)=>{let _=It(b*Xt),v=d(p,_),I=.15*Te(-((j(p)*19)**2)),T=We(f.color).map(w=>w*(1-.048*I-.059*Mt((_-.68)/.24)));return[...v.toArray(),T]});let g={color:"ffebcf",weave:10,sheen:.4,shimmer:.33};for(let[p,b,_]of[[.385,6,.31],[.007,7,-.055],[-.451,5,.394]])for(let v=0;v<b;v++){let I=_+Ce*v/b,T=p+.034*j(v*3.92+p);i.sheet(t+"\u7C73\u91D1\u7C7D\u7EE3",g,17,10,(w,A)=>{let y=j(A*Xt),M=It(A*Xt),R=I+.068*M*(1+.13*y*j(w));return d(R,T+.102*y*It(w),.039+.047*y*j(w)).toArray()})}let x={color:"e1e8a1",velvet:.67,weave:1,pile:.69*u,density:4.2,thick:.201},m=(p,b,_)=>{let v=b*(.538+.279*ni(It(6*p+.65),.67)+.034*It(3*p)),I=1.048-.194*v*v+.093*j(4*p+.37)*b*b+.044*It(p*6)*b;return c(It(p)*v,I+_,j(p)*v*1.27).toArray()};for(let p of[-1,1])i.sheet(t+"\u6D45\u53F6\u843C",x,144,20,(b,_)=>m(b,_,p*.034),p<0);i.sheet(t+"\u843C\u7247\u5207\u8FB9",x,144,5,(p,b)=>m(p,1,(2*b-1)*.034)),i.ell(t+"\u53F6\u5FC3",x,c(0,.934,0).toArray(),[3.55*u,3.64*u,3.15*u])}function t0(i){let t={color:"fff0fa",weave:16,alpha:.73,sheen:.44,order:7},e={color:"fff7fc",weave:1,sheen:.34};for(let n of[-1,1]){let s=n<0,r=s?68.2:67.65,o=s?234.23:236.88,a=(h,c,u)=>{let d=ve(r+h),f=Jt(0,1-(d/90.7)**2.34-((u-1.44)/70.74)**2),g=178.91+74.92*f**.4635+5.34*f**.927,x=238.32-.018*(d-81)**2-.073*(u-22.9)**2,m=Jt(g,x)+2.17,p=o+c;return[n*(r+h),Jt(p,m)+1.57*Math.log1p(Te(-ve(p-m)/1.57)),u]},l=(h,c,u)=>{i.sheet("\u8033\u7ED3"+h,{...t,order:u},40,114,(d,f)=>c(d/Xt-1,f),s,!1);for(let d of[-1,1])i.pipe("\u8033\u7ED3\u7EC7\u8FB9",e,ii(124,f=>c(d,f)),.273,!1,130,6)};for(let h of[-1,1]){let c=h<0,u=c?s?23.78:27.3:s?32.11:27.9;l("\u56DE\u73AF",(d,f)=>{let g=Xt*f,x=j(g),m=-It(g),p=1.66+8.66*$g(x,.73),b=h*(1.81+u*x+.76*x*m+d*x*(c?3.11:1.24)),_=(c?s?15.37:9.82:s?6.72:7.4)*x+m*(1.7+3.84*x)-d*p*(c?.65:.34)+1.71*j(2*Xt*d+.3)*Te(-6*x)+.89*It(d*Xt)*x,v=29.61+(c?5.14:-10.81)*x+m*(3.4+2.34*x)+d*p*(c?.87:1.06)+.65*j(Xt*d+.92*x)*x;return a(b,_,v)},8),l("\u7EB1\u5C3E",(d,f)=>{let g=Mt(f/.44),x=j(Xt*f),m=2.54+8.37*g,p=c?-(3.1+(s?16.2:31.3)*f)+d*m*(s?.578:.324):1.03+(s?35.62:15.27)*f+d*m*(s?.51:.86),b=c?-2.8-f*(s?17.99:9.1)-d*m*(s?.71:.91)+2.28*x:-3.41-f*(s?15.88:27.34)+d*m*(s?.47:.21)+2.47*x,_=c?34.1+27.6*f+6*x+d*m*.48:36.16+(s?16.51:22.91)*f+7*x-d*m*.424;return a(p,b,_+.8*j(d*Xt+.344)*g+1.63*j(f*4.21)*x)},6)}i.ell("\u8033\u7ED3\u6697\u6263",{color:"f6d3de",weave:15},a(0,1.87,33.56),[6.25,4.16,8.71],[0,0,-n*.26],28),bh(i,"\u8033\u7ED3",a(0,3.33,42.31),12.44,9.68,-.322*n,.225)}}function e0(i){let t=/耳结/,e=[];for(let{mesh:s,geometry:r}of i.pieces)if(t.test(s.name)){let o=r.attributes.position,a=new Float32Array(o.count*3);for(let l=0;l<o.count;l++)a[l*3]=o.getX(l),a[l*3+1]=o.getZ(l)+120,a[l*3+2]=o.getY(l)-145;e.push({mesh:s,geometry:{attributes:{position:{array:a}},index:r.index}})}let n=Xr(e,t,-1);for(let{mesh:s,style:r}of i.pieces)/头巾|垂耳/.test(s.name)&&(r.pinLimit=(o,a)=>144.64-n(o,a+120,2))}function n0(i){let t=Be(-84.61,84.67,49.88),e=Be(-123.04,130.5,65.4),n=e.clone().sub(t).normalize(),s=n.clone().cross(Be(0,0,1)).normalize(),r=n.clone().cross(s);i.pipe("\u76F4\u94F6\u8393\u6756",{color:"ada8ad",weave:4,metal:.47,shimmer:.66},[t.toArray(),e.toArray()],2.97,!1,72,26),i.ell("\u8393\u6756\u5706\u5934",Kg,t.toArray(),[2.97,2.97,2.97]);for(let o=0;o<8;o++){let a=o*Xt/4;i.pipe("\u94F6\u7EBF\u7EDE\u4E1D",{color:o%2?"e2dbdf":"726677",weave:4,metal:.4,shimmer:.75},ii(82,l=>t.clone().lerp(e,l).addScaledVector(s,2.868*It(a)).addScaledVector(r,2.868*j(a)).toArray()),.278,!1,81,5)}bh(i,"\u8393\u6756",[-134.59,149.25,71.79],20.35,20.16,Xt+.566,-.036);for(let o=0;o<2;o++){let a=os(o?[[-122.1,131,69],[-114.52,112.3,66.1],[-108.4,85.68,63.6],[-111.8,61,62.74],[-115.21,44.7,64.75]]:[[-124,131,68],[-120.66,110.65,69.3],[-121.4,85.91,66],[-125.6,60.2,64],[-130.1,46.8,63]]),l=(h,c)=>{let u=a(c),d=a(ae(1,c+.001)).sub(a(Jt(0,c-.001))).normalize(),f=(o?.53:-.04)+(o?.51:1.39)*j(c*5.83+.39*o),g=1.16*h;return u.addScaledVector(Be(-d.y,d.x,0),It(f)*g).addScaledVector(Be(0,0,1),g*j(f)).toArray()};i.sheet("\u8393\u6756\u53CC\u98D8\u5E26",{color:o?"f3bdcf":"faa9c5",weave:8,sheen:.55},10,108,(h,c)=>l(h/Xt-1,c),!0,!1);for(let h of[-1,1])i.pipe("\u98D8\u5E26\u7EC6\u8FB9",{color:"fac7d5",weave:1},ii(99,c=>l(h,c)),.093,!1,99,5)}}function i0(i){let r=new Uint8Array(10846800),o=(l,h,c)=>Math.floor(l/.74+132)+262*(Math.floor(h/.74+4)+180*Math.floor(c/.74+110));for(let{mesh:l,geometry:h}of i){if(!/^(雪纺|领结)/.test(l.name))continue;let c=h.attributes.position.array,u=h.index.array;for(let d=0;d<u.length;d+=3){let f=u[d]*3,g=u[d+1]*3,x=u[d+2]*3,m=c[f],p=c[f+1],b=c[f+2],_=c[g]-m,v=c[g+1]-p,I=c[g+2]-b,T=c[x]-m,w=c[x+1]-p,A=c[x+2]-b,y=1+Math.floor(3.5*Jt(Math.hypot(_,v,I),Math.hypot(T,w,A)));for(let M=0;M<=y;M++)for(let R=0;R<=y-M;R++){let F=o(m+(M*_+R*T)/y,p+(M*v+R*w)/y,b+(M*I+R*A)/y);if(!(r[F]>=2)){for(let U=-1;U<=1;U++)for(let H=-1;H<=1;H++){let K=F+U+H*262*180;r[K-262]|=1,r[K]|=1,r[K+262]|=1}r[F]=2}}}}let a=(l,h,c)=>ve(l)<94&&h<122&&h>-1&&c>-76&&c<84&&!!r[o(l,h,c)];for(let{mesh:l,style:h}of i)/前伸的绒脚|裙底接腿|裙后绒尾|绒手|头巾|白绒脸颊/.test(l.name)&&(h.atSkirt=a)}function s0(i){let{sheet:t,ell:e}=i,n=Mh(i.pieces),s={color:"ffd2dc",weave:9},r=(P,Y,O=1.8)=>Jt(P,Y)+Jt(0,O-ve(P-Y))**2/(4*O),o=(P,Y,O=1.8)=>-r(-P,-Y,O),a=P=>{let Y=P.slice(1).map(([$,st],xt)=>(st-P[xt][1])/($-P[xt][0])),O=P.map(($,st)=>st?st===Y.length?Y[st-1]:Y[st-1]*Y[st]<=0?0:2*Y[st-1]*Y[st]/(Y[st-1]+Y[st]):Y[0]);return $=>{if($<=P[0][0])return P[0][1];let st=1;for(;st<P.length&&P[st][0]<$;)st++;if(st===P.length)return P[st-1][1];let xt=P[st][0]-P[st-1][0],At=($-P[st-1][0])/xt;return te(P[st-1][1],P[st][1],Mt(At))+xt*At*(1-At)*((1-At)*O[st-1]-At*O[st])}},l=a([[2.35,0],[2.39,13],[2.57,22],[3.16,28],[4.4,32],[7.4,36.2],[12,39],[21,41.5],[31,42.8],[43,42.1],[57,39.7],[72,35.1],[88,31.6],[103,29.4],[121,28.5]]),h=(P,Y)=>{let O=Mt((-It(P)+.11)/.84),$=Mt((It(P)-.04)/.91);return l(Y)*(1-.082*O-.084*$+.016*It(2*P+.35)*Mt((63-Y)/38)+.008*j(5*P-.049*Y)*Mt((63-Y)/38))};t("\u5750\u8EAB\u4E0E\u8393\u7C89\u8863\u91CC",s,264,130,(P,Y)=>{let O=1-Y,$=2.35+117.2*O**2.71,st=h(P,$),xt=j(P)*st,At=It(P)*st;return[xt,ae($,n(xt,At)+1.2),At]},!0);let c=576,u=[45,53,62,110],d=(P,Y)=>Array.from({length:P},(O,$)=>Y(Ce*$/P,$)),f=P=>Math.acos(Jt(-1,ae(1,It(P))))*180/Xt,g=(P,Y,O)=>{let $=[12,16,18,23][Y],st=.92*j(3*P+1.83*Y)+.37*j(6*P-.3*Y),xt=$*P+[1.91,.37,-1.43,.97][Y]+st+.47*It(5*P+2.52*Y)+.45*O*j(7*P+3.51*Y)+.51*O*It(P*2+Y),At=.38+.21*j(5*P+.85*Y+.5*O),L=xt-At*j(xt)+.12*j(2*xt+.52*O);return[(.73+.23*It(4*P-2.73*Y))*It(L)+.175*j(2*L+.91)+.21*j(9*P+.6*Y+O),j(L+.6)+.68*j(5*P+1.84*Y)+.47*j(8*P+.83*Y)+.26*j(L*2-.59)]},x=[[[0,116.4],[52,115.2],[90,110],[180,114.5]],[[0,108.6],[54,104],[88,100.3],[180,103]],[[0,94.1],[43,93.3],[69,81.2],[91,78],[180,86]],[[0,78],[39,77.3],[61,69],[85,60.5],[180,62.4]]].map(a),m=[[[0,100],[11,103],[26,100],[47,107],[59,100],[85,94],[138,97],[180,95]],[[0,82],[8,88],[21,84],[40,87],[54,86],[67,78],[90,72],[145,69],[180,72]],[[0,68],[13,66],[28,68],[47,71],[56,62],[69,54],[85,39],[111,31],[134,34],[157,32],[180,35]]].map(a),p=[[[0,52.8],[18,53.4],[39,59.8],[51,59.4],[68,41],[85,34],[104,34],[134,41],[180,36]],[[0,57.1],[20,59.8],[44,62.4],[57,63.5],[73,49],[93,42],[128,50.5],[180,40.2]],[[0,63.4],[21,64.6],[44,66],[62,74.5],[80,70],[105,62.1],[139,56.5],[180,48.5]]].map(a),b=a([[0,54.2],[12,59],[25,61.4],[35,59],[43,56.1],[49,46],[58,35],[67,29.4],[73,27],[82,23],[93,21],[135,18.55],[154,16.2],[174,14.7],[180,14.9]]),_=a([[0,42],[8,55],[20,62],[30,64.3],[40,62.6],[47,60],[51,56.9],[55,53],[59,48],[62,43],[65,32],[71,0],[180,0]]),v=a([[0,49],[10,56],[20,59],[31,59],[40,57],[48,54],[52,48],[56,39],[61,29],[66,0],[180,0]]),I=a([[0,66.4],[20,65.9],[40,71.8],[51,77],[65,76.8],[72,67.8],[79,57.8],[90,54.2],[118,50.3],[150,48.89],[180,46.6]]),T=a([[0,0],[.28,.24],[.52,.51],[.68,.72],[.82,.89],[.94,.976],[1,1]]),w=a([[0,0],[.16,.15],[.28,.29],[.49,.56],[.68,.79],[.82,.926],[1,1]]),A=a([[63,76],[77,68],[86,63],[104,63.6],[119,65.2],[136,65.7],[146,60.5],[156,54.4],[169,50.3],[180,48.3]]),y=a([[60,36],[71,21],[84,18.8],[96,14.2],[112,2.68],[129,.25],[146,.29],[154,.42],[164,1.71],[176,2.17],[180,2.17]]),M=P=>.515;function R(P,Y,O,$,st){let xt=j(P),At=It(P),L=Mt((Y-140)/32),ut=1-L,at=.69*j(3*P+.4)+.52*It(6*P+1.31)+.37*j(2*P),Ct=16*P+at+1.08*j(4*P-.7)+.46*It(8*P-1.3)+.72,vt=9*P+.69*j(4*P-.4)-.76,pt=Ct+(.77*j(3*P-.93)+.72)*O+.46*j(vt+O*1.35),wt=It(pt+.37*j(pt)),E=j(vt+1.05*O+.27*j(6*P)),S=j(26*P+1.4*j(4*P)-2.05*O+.62*It(Ct)),G=A(Y)+ut*(1.32*j(5*P+.5)+.68*xt+.69*It(7*P)),rt=Mt((Y-77)/33)*Mt((169-Y)/22),dt=G+(.11+.89*ut)*(2.22*E+2.11*wt+.63*S+.38*j(21*P+O)),ot=Ct+1.04+.77*j(3*P-.93)+.46*j(vt+1.35),lt=(.5+.5*It(ot+.64*j(ot)))**1.19*(3.41+1.62*j(vt)+1.06*It(5*P-.8)),Lt=y(Y)+(.91+.49*rt)*(lt+1.19*j(vt+1.36)+.52*j(23*P-.13)+.93*It(6*P+.7))-.95*rt,X=r(.145+.032*It(6*P),Lt,1.75),z=Mt((O-.635)/.365),ft=.694-.065*rt+.069*L,Tt=1-(1-O)**1.35,bt=te(Tt,1-(1-O)**2.13,rt*Mt((O-.23)/.74)),Rt=.83*j(22*P-1.14*O+.9*j(6*P))+.44*It(31*P+.5*O),qt=4.72*wt+1.69*E+1.01*S+Rt,zt=te($,te(45.6,54.1,ut),Mt(O/ft)),Dt=qt*j(Xt*O)*(.97+.38*ut)+.64*j(Xt*O*2)*E,N=ut*(.34+2.32*(1-rt))*j(Xt*O),mt=te(zt,dt,O**(3.42-.5*rt))+Dt+N+rt*z*(.85*E-1.42*wt)*j(Xt*z),Z=te(st,X,bt)+j(Xt*O)*(1-.91*z)*(.82*E+.84*S+1.12*wt)+rt*z*(.73+.65*It(Ct-.53))*j(Xt*z);return[mt,r(Z,.105,.26)]}let F=Array.from({length:c},()=>new Float32Array(144).fill(115));for(let{mesh:P,geometry:Y}of i.pieces){if(!/绒手/.test(P.name))continue;let O=Y.attributes.position;for(let $=0;$<O.count;$++){let st=(Math.atan2(O.getX($),O.getZ($))+Ce)%Ce,xt=Math.round(st*c/Ce),At=Math.round(O.getY($)),L=Math.hypot(O.getX($),O.getZ($));for(let ut=-6;ut<=6;ut++)for(let at=-4;at<=4;at++){let Ct=F[(xt+ut+c)%c];Ct[At+at]=ae(Ct[At+at],L-1.38+.049*ut*ut+.107*at*at)}}}for(let P=0;P<11;P++){let Y=F.map(O=>O.slice());for(let O=0;O<c;O++)for(let $=50;$<125;$++){let st=Y[O],xt=(Y[(O+1)%c][$]+Y[(O+c-1)%c][$]+st[$+1]+st[$-1])*.25;F[O][$]=ae(st[$]+.04,xt,st[$+1]+1.5,st[$-1]+1.5,Y[(O+1)%c][$]+1.25,Y[(O+c-1)%c][$]+1.25)}}let U=(P,Y)=>{let O=Math.floor(Y),$=F[P];return te($[O],$[O+1],Y-O)},H=[[[-65,96],[-50,106],[-44,107],[-24,103],[-6,101],[1,98.1],[8,104],[25,99],[40,109],[53,105],[62,95]],[[-64,87],[-53,91],[-41,96],[-30,90],[-14,87],[-7,89],[-5,82.4],[-1,82.3],[8,90],[14,89],[24,85],[43,88],[52,104],[60,90]],[[-75,53],[-62,67],[-47,76],[-36,68],[-24,64],[-18,65],[-15,70],[-13,69],[-6,68],[4,75],[7,72],[10,65],[16,68],[27,75],[41,73],[53,78],[61,66],[73,56]]].map(a),K=14,D=3*K,it=d(c,(P,Y)=>{let O=f(P),$=1-Mt((O-37)/47),st=Mt((O-50)/28)*Mt((135-O)/35),xt=n(j(P)*29,It(P)*29)-1.43,At=[];for(let ut=0;ut<4;ut++){let at=j(3*P+.68*ut)+.38*It(6*P+1.68*ut),Ct=o(x[ut](O)+.35*at,xt-5.9*ut),vt=[0,1.72,3.05,4.42][ut]+$*[.35,4.47,9.28,14.1][ut],pt=.44*j(17*P+.04*Ct)+.63*It(8*P+2.1)+.37*j(24*P+1.7),wt=h(P,Ct)+.89+vt+pt*ut*.49;At.push({y:Ct,r:wt})}let L=[];for(let ut=0;ut<=D;ut++){let at=ae(2,Math.floor(ut/K)),Ct=ut/K-at,vt=te(At[at].y,At[at+1].y,Ct),pt=r(o(te(At[at].r,At[at+1].r,Ct),U(Y,vt)-4.32,2.25),h(P,vt)+.79,1.03);L.push({y:vt,r:pt,press:0,color:We("f5aec1")})}return L}),k=[];for(let P=3;P>=0;P--){let Y=u[P],O=Y+(P===3?D:0),$=k[P+1],st=d(c,(pt,wt)=>{let E=f(pt),S=Mt((It(pt)-.08)/.72),G=Mt((-It(pt)-.16)/.71),rt=j(3*pt+.68*P)+.38*It(6*pt+1.68*P),dt=n(j(pt)*29,It(pt)*29)-1.43,ot=it[wt][P*K],Ut=ot.y,[lt,Lt]=g(pt,P,1),X=j(pt),z=Mt((E-48)/32)*(1-Mt((E-109)/42)),ft=P===3?M(E):1,Tt=b(E)+Lt*(1.6+1.88*z)*(1-Mt((E-68)/31)),bt=P===3?r(10.15+.86*j(3*pt),r(Tt,(X>0?_:v)(E)+1.7,3.21)):o(Ut-3.8,r(m[P](E)+Lt*[1.86,2.69,2.52][P]+.8*rt,P===2?(X>0?_:v)(E)+3:0));P<3&&(bt=te(bt,o(Ut-2.7,r(H[P](X<0?-E:E)+.67*Lt,P===2?(X>0?_:v)(E)+2.64:0)),1-Mt((E-49)/17)));let Rt=1-Mt((E-45)/23),qt=Mt((E-48)/20)*Mt((140-E)/29);if(P<3){let Z=[4.7,3.48,2.2][P]*Rt+[5.7,5.7,5.28][P]*qt+G*[1.9,1.7,1.8][P],Q=2.45*j((9+P*2)*pt+2.4*P)+1.63*j(6*pt+P*.89)+.73*It(19*pt+.33*P);bt=o(bt-Z+Q*.73,Ut-[10.65,15.4,13.9][P]),P===2&&(bt=r(bt,(X>0?_:v)(E)+3.88,2.8))}let zt=P===3?I(E)-4.17*X*z:p[P](E)-(P===2?4.27:1.12)*X*z,Dt=We(["ffc5d4","ffb8cd","ffbed2","ffbfd1"][P]),N=P===3?it[wt].slice(0,D):[],mt=0;for(let Z=0;Z<=Y;Z++){let Q=Z/Y,yt=Q*ft,_t=P===3?ae(1,yt/.515):Q,[Ot,Zt]=g(pt,P,_t),Gt=_t,Bt=te(Ut,bt,T(Gt))+(P===3?.65:.24)*j(Xt*Gt)*Zt,ce=ot.r,Me=[7.48,8.44,8.61,7.04][P]*(1-.47*G)*(P===3?1-.35*z:1),vn=Mt((E-67)/25),mn=(1.48+1.48*Ot)*j(Xt*Gt)*Gt,ee=te(P===3?te(ce,h(pt,Ut)+.68,Mt(Gt/.78)):ce,zt,te(w(Gt),Gt,.2))+(Me*Ot+.85*j(Xt*Gt)*Zt)*Gt+mn+(P===3?(4.68+1.65*Zt)*j(Xt*Gt)**2*vn*(1-.89*G):0);if(P<3){let he=1-(1-Gt)**1.37,ge=Mt((Gt-.63)/.37),ke=.86+.25*j(8*pt+.53*P)+.22*It(4*pt+P),Fn=zt-[2.4,3.45,1.9][P]*Rt-[2.4,3.9,3.95][P]*qt,cs=j(2.16*pt+1.82*P+.41*Gt)+.5*It(8*pt+.5*P-1.39*Gt),qr=j(18*pt+2.12*P+.49*It(10*pt))+j(12*pt+.79*P+1.07*Gt),C=Me*.95*Ot+1.62*qr+1.1*cs;ee=te(ce,Fn,he)+C*(.5*he+.5*Gt)+j(Xt*Gt)*(1.06*Zt+1.25*ke)+1.28*j(Xt*Gt)**2-ge*(1.12+qt*1.42)*ke,Bt=te(Ut,bt,Gt)+.65*Zt*j(Xt*Gt)}if(P===3){let he=Mt((Gt-.74)/.26)*Mt((E-30)/24)*Mt((82-E)/12);ee-=(2.85+1.52*j(6*pt)+.6*j(16*pt))*he;let ge=Mt((E-64)/19);if(ge>0){let[ke,Fn]=R(pt,E,Q,ce,Ut);ee=te(ee,ke,ge),Bt=te(Bt,Fn,ge)}}if(Bt>2.35&&(ee=r(ee,h(pt,Bt)+.57,1.8)),P===3&&E>60&&E<117){let he=X>0?54.3:50.8,ge=Mt((E-60)/13)*Mt((117-E)/21)*Mt((Bt-9)/12)*Mt((57-Bt)/13);ee=te(ee,r(ee,he-.018*(Bt-34)**2,4.8),ge)}if(P>=2&&E>145&&Bt>10){let he=Mt((E-149)/21)*Mt((Bt-10)/14)*Mt((59-Bt)/12);ee=te(ee,o(ee,(P===2?46.1:44.6)+.0079*(Bt-36)**2,3),he)}let _n=0;if($){let he=$[wt];for(;mt<he.length-1&&he[mt+1].y>Bt;)mt++;if(Bt<=he[0].y&&mt<he.length-1){let ge=he[mt],ke=he[mt+1];_n=te(ge.r,ke.r,vc((ge.y-Bt)/Jt(.001,ge.y-ke.y)))+1.04*ae(1,Gt*13),ee=r(ee,_n,3.2)}}let as=U(wt,Bt)-P*.99;if(ee=r(o(ee,as,2.5),Jt(Bt>2.35?h(pt,Bt)+.49:0,_n),.87),P<3){let he=k[3][wt],ge=P*K;for(;ge<he.length-2&&he[ge+1].y>Bt;)ge++;let ke=he[ge],Fn=he[ge+1],cs=te(ke.r,Fn.r,vc((ke.y-Bt)/Jt(.001,ke.y-Fn.y)));ee=r(ee,cs+ae(1,Gt*13)*.94,1.41*ae(1,Gt*10)+.001)}Z===0&&(ee=ce,Bt=Ut);let Fs=1-Mt((Gt-.14)/.59),wi=P===0?0:.196*(1-Mt((Gt-.14)/.526)),Os=.174*Fs+.1*(1-Ot)*.91+wi*.87;N.push({r:ee,y:Bt,below:_n,cap:as,color:Dt.map((he,ge)=>he*(1-Os*(ge===0?.42:.96)))})}return N});k[P]=st;let At=t("\u96EA\u7EBA\u7B2C"+(P+1)+"\u5C42",{color:"ffc0d0",weave:18,alpha:.62,weight:102,order:3.5-P},c,O,(pt,wt)=>{let E=st[Math.round(pt/Ce*c)%c][Math.round(wt*O)],S=j(pt)*E.r,G=It(pt)*E.r,rt=(P===3?.016:.042)*j(.112*E.y+.45*j(3*pt))*Mt((38-E.y)/32)+Mt((It(pt)-.45)/.37)*Mt((E.y-62)/10)*Mt((112-E.y)/9)*(.046*j(.176*E.y+5*pt)+.033*j(.288*E.y-7*pt)),dt=S*It(rt)+G*j(rt),ot=G*It(rt)-S*j(rt),Ut=Mt((E.y-65)/33),lt=r(ot,29,5)-29,X=Mt((ot-18)/24)*Mt((E.y-61)/13)*Mt((111-E.y)/12)*(1.36*j(.29*dt+.121*E.y)+.63*j(.71*dt-.16*E.y)+1.86*j(.185*dt+.2*E.y)),z=Mt((E.r-37)/19)*Mt((E.y-60)/12)*Mt((110-E.y)/12),ft=It(15*pt+.21*E.y+1.05*j(6*pt))+.65*It(16*pt+.043*E.y),Tt=z*(1.3*j(15*pt+.1*E.y)+1.11*It(7*pt+.18*E.y)+1.04*j(29*pt+.14*E.y)+.86*ft),Rt=Mt((E.r-38)/19)*Mt((E.y-66)/12)*Mt((112-E.y)/8)*(1.67+1.41*j(11*pt+E.y*.071))*.69;return[dt+.57*X,E.y+Tt-Rt,ot-.445*lt*Ut+.57*X,E.color]},!0).geometry,L=At.attributes.position,ut=new Float32Array(L.count*2),at=(pt,wt)=>Math.hypot(L.getX(pt)-L.getX(wt),L.getY(pt)-L.getY(wt),L.getZ(pt)-L.getZ(wt)),Ct=new Float32Array(c);for(let pt=0;pt<=O;pt++){let wt=pt*c;for(let E=0;E<c;E++){let S=wt+E;pt&&(ut[S*2+1]=ut[(S-c)*2+1]+at(S,S-c)*1.93),pt>=O*.5&&(Ct[E]+=at(S,wt+(E+1)%c)*2/O)}}let vt=0;for(let pt=0;pt<c;pt++){let wt=(pt+Math.floor(c/2))%c;for(let E=0;E<=O;E++)ut[(E*c+wt)*2]=vt*1.86;vt+=Ct[wt]}At.setAttribute("loomUV",new Pe(ut,2))}let et={color:"fff4f7",weave:15,sheen:.57},ct=1.32,gt=102.68,Et=Xr(i.pieces.filter(({mesh:P})=>/雪纺/.test(P.name)).map(({mesh:P,geometry:Y})=>{let O=Y.attributes.position,$=new Float32Array(O.count*3);for(let st=0;st<O.count;st++)$[3*st]=O.getX(st)*3.65,$[3*st+1]=(O.getY(st)-58)*4,$[3*st+2]=O.getZ(st);return{mesh:P,geometry:{attributes:{position:{array:$}},index:Y.index}}}),/雪纺/),St=(P,Y,O=1)=>Et(P*3.65,(Y-58)*4,O),B=(P,Y,O)=>45.08+(P<0?-1.81:1.46)*j(1.79*Y)-3.42*Y**2+.45*j(Y*5.2)-(.71-.27*Y)*O;for(let P of[-1,1]){let Y=P<0;t("\u9886\u7ED3\u56DE\u73AF",et,42,124,(L,ut)=>{let at=j(Xt*ut),Ct=It(Xt*ut),vt=L/Xt-1,pt=Y?22.3:26.75,wt=vt*(1.66+2.62*at),E=ct+P*(1.49+at*pt-.32*at*wt),S=.64+at*(Y?2.28:1.83)+wt+.5*at*j(L)+.58*Ct*at-1.17*j(Xt*at)*(Y?1:.58)+.43*at*It(1.5*L)+at*.4*It(2*L+.26),G=gt+S,rt=1.18+2.93*at+.84*at*j(L+.43),dt=B(P,at,wt)-Ct*rt+.36*at*j(L+.27)+(Y?0:1.23*Te(-((at-.28)**2)/.056));return[E,G,dt]},P>0,!1);let O=(L,ut)=>{let at=Mt(L/.39),Ct=j(Xt*L),vt=(ut/Xt-1)*(1.42+2.18*at),pt=ct+P*(1.68+(Y?37.8:34.87)*L+1.57*Ct+.644*vt),wt=gt-2.67-(Y?22.55:26.85)*L-1.4*L*L-.61*Ct+.739*vt,E=.213*It(ut)+vt*(.14*j(L*6.1+.4)-.24+.25*at)+.274*j(L*8+.92*ut)*Ct;return[pt,wt,E]},$=122,st=ii($,L=>{let ut=34;for(let at=0;at<=15;at++){let[Ct,vt,pt]=O(L,at*Ce/15);ut=Jt(ut,St(Ct,vt,2)+.63-pt)}return Jt(ut,45.98+1.2*j(2.9*L)-8*L*L)}),xt=st.slice();for(let L=0;L<155;L++)for(let ut=1;ut<=$;ut++){let at=(xt[ut-1]+xt[ae(ut+1,$)])*.5;xt[ut]=Jt(st[ut],at-.002)}let At=os(xt.map((L,ut)=>[ut/$,0,L+.22]));t("\u9886\u7ED3\u767D\u7F0E\u5C3E",et,38,143,(L,ut)=>{let[at,Ct,vt]=O(ut,L);return[at,Ct,At(ut).z+vt]},P<0,!1)}let J=(P,Y)=>{let O=P/Xt-1,$=It(Y*Ce),st=j(Y*Ce),xt=ni(st,.72),At=ct+O*(2.99+.43*st*st)+.5*xt,L=gt+.07+3.68*xt-.31*O+.19*It(P),ut=46.59+2.78*ni($,.72)+.24*It(P+.24)*$-2.96*xt+.36*O;return[At,L,ut]},ht=1e3;for(let P=0;P<=112;P++)for(let Y=0;Y<=36;Y++){let[O,$,st]=J(Ce*Y/36,P/112);ht=ae(ht,st-St(O,$))}t("\u9886\u7ED3\u4E2D\u6263",et,36,112,(P,Y)=>{let[O,$,st]=J(P,Y);return[O,$,st+.21-ht]},!0,!1);for(let P of[-1,1])t("\u9886\u7ED3\u4E2D\u6263\u5185\u8936",{...et,color:"efdae0"},112,17,(Y,O)=>{let $=1-O,[st,xt,At]=J(P<0?0:Ce,Y/Ce),L=(.72+.17*j(4*Y+.85))*j(O*Xt);return[te(ct+2.37*P,st,$)-P*L,te(gt,xt,$),te(46.59,At,$)+.21-ht]},P<0,!0)}function r0(i){let r=[new Float32Array(59400),new Float32Array(59400)];for(let{mesh:o,geometry:a}of i){if(!/雪纺|衣里/.test(o.name))continue;let l=a.attributes.position.array,h=a.index.array;for(let c=0;c<h.length;c+=3){let u=3*h[c],d=3*h[c+1],f=3*h[c+2];if(Jt(l[u+1],l[d+1],l[f+1])<58)continue;let g=r[l[u]>0?1:0],x=110+3*l[u+2],m=3*(l[u+1]-56),p=3*(l[d+2]-l[u+2]),b=3*(l[d+1]-l[u+1]),_=3*(l[f+2]-l[u+2]),v=3*(l[f+1]-l[u+1]),I=p*v-b*_;if(!(ve(I)<1e-7))for(let T=Jt(0,Math.ceil(x+ae(0,p,_)));T<=ae(299,x+Jt(0,p,_));T++)for(let w=Jt(0,Math.ceil(m+ae(0,b,v)));w<=ae(197,m+Jt(0,b,v));w++){let A=((T-x)*v-(w-m)*_)/I,y=((w-m)*p-(T-x)*b)/I;if(A<0||y<0||A+y>1)continue;let M=T+300*w;g[M]=Jt(g[M],ve(l[u]*(1-A-y)+l[d]*A+l[f]*y))}}}return(o,a,l)=>{let h=r[o>0?1:0],c=110+l*3,u=(a-56)*3,d=Math.round(c),f=Math.round(u),g=0;for(let x=d-4;x<=d+4;x++)for(let m=f-4;m<=f+4;m++)g=Jt(g,h[x+m*300]-.087*((x-c)**2+(m-u)**2));return g}}function o0(i){let t=[];for(let e of[-1,1]){let n=e<0,s=160,r=96,o=(b,_,v)=>n?1.24+5.39*Mt((Math.hypot(b+84.61+.838*(_-84.67),v-49.88-.34*(_-84.67))-3)/4.3):6.57,a=n?Be(-34,96.8,3.7):Be(34.7,94.4,1.8),l=n?Be(-76.4,90.1,37.1):Be(68.2,81,18.1),h=l.clone().sub(a),c=h.length();h.normalize();let u=Be(0,1,0).cross(h).normalize(),d=h.clone().cross(u),f=n?12.8:13.35,g=n?16.75:17.25,x=(b,_)=>{let v=Jt(0,(_-c)/g),I=te(f,g,Mt((_+3)/(c+3)))*It(v);return a.clone().addScaledVector(h,_<c?_:c+g*j(v)).addScaledVector(u,I*It(b)).addScaledVector(d,I*j(b))},m=(b,_)=>x(b,15+_*(c-15+.5*Xt*g)).toArray(),p=i.sheet(n?"\u6301\u6756\u7ED2\u624B":"\u7ED2\u624B",{...Us,density:4.46,napDir:5,fall:.44,pile:o},s,r,m);t.push((b,_)=>{let v=p.geometry,I=v.attributes.position,T=[],w=(A,y)=>{let M=x(A,y),R=_(M.x,M.z)-.35;return M.y=ae(M.y,R)-Jt(0,1.78-ve(M.y-R))**2/7.12,M};for(let A=0;A<s;A++){let y=Ce*A/s,M=U=>{let H=w(y,U);return H.x*e-b(e,H.y,H.z)>.12},R=c;for(;R>-23&&M(R);)R-=.5;let F=R+.5;for(let U=0;U<14;U++){let H=(F+R)/2;M(H)?F=H:R=H}T.push(F)}for(let A=0;A<s;A++){let y=Ce*A/s,M=T[A];for(let R=0;R<=r;R++){let F=R<60?te(M,c,R/60):c+.5*Xt*g*(R-60)/(r-60),U=w(y,F);I.setXYZ(A+s*R,U.x,U.y,U.z)}}v.computeVertexNormals(),v.computeBoundingBox(),v.computeBoundingSphere(),v.userData.seam=T,v.userData.straight=[a.toArray(),l.toArray()]})}return()=>{let e=r0(i.pieces),n=Mh(i.pieces);for(let s of t)s(e,n)}}function a0(i){let e={color:"d6c7af",metal:.49,weave:4,shimmer:.78},n=Xr(i.pieces,/衣里|雪纺/,-1),s=[[[6.77,8.63],[12.55,21.62],[21.72,33.49],[30.51,37.09],[36.13,35.65],[39.32,31.6],[39.71,25.5],[42.41,21.4],[42.28,15.3],[40.04,10.3],[40.54,4.08],[38.7,-.09],[35.56,-3.2]],[[6.4,-6.2],[8.93,-14.51],[13.07,-22.45],[18.62,-26.66],[23.31,-26.8],[27.49,-24.2],[29.1,-20.17],[33.82,-18.25],[35.71,-13.7],[35.53,-8.8]]],r=c=>-4.69*((c-3)/29)**1.7;for(let c of[-1,1]){let u=(d,f)=>{let g=Mt((d-3)/31),x=1-Te(-(((f-r(d))/7.51)**2)),m=-53.93-(7.12+2.67*j(f*.127+d*.131))*g+9.33*(1-g)*(1-x)-8.9*Mt((f-5)/32)-7.6*Mt((-f+2)/27)-x*(.86+2.25*It(.17*d-.13*f));return[c*d,81.7+f,m]};for(let d=0;d<2;d++){let f=os([[3,0,0],...s[d].map(([x,m])=>[x,m,0]),[32,-4.69,0]],!1,.401),g=(x,m)=>{let p=x/Ce,b=3+29*p,_=f(p);return u(te(b,_.x,m),te(r(b),_.y,m))};i.sheet("\u80CC\u8776"+(d?"\u4E0B\u7FFC":"\u4E0A\u7FFC"),{color:"ffdcf1",alpha:.757,weave:11,shimmer:.27,sheen:.33,order:5-d},152,49,g,!!d,!1),i.pipe("\u80CC\u8776\u5305\u8FB9",e,ii(168,x=>g(x*Ce,1)),.57,!1,209,7)}i.pipe("\u80CC\u8776\u5408\u7F1D",e,ii(64,d=>u(3+d*29,r(3+d*29))),.392,!1,73,7)}let o={color:"ffbada",weave:15,sheen:.4};i.ell("\u80CC\u8776\u6697\u6263",o,[0,81.7,(-46-n(0,81.7))/2],[5.4,5.3,Jt(3,(47-n(0,81.7))/2)]);let a=os([[0,5.62,0],[3.16,8.17,0],[7.37,8.44,0],[10.24,6.31,0],[11,2.38,0],[9.84,-1.05,0],[6.67,-5,0],[0,-10.66,0],[-6.67,-5,0],[-9.84,-1.05,0],[-11,2.38,0],[-10.24,6.31,0],[-7.37,8.44,0],[-3.16,8.17,0]],!0,.435),l=(c,u)=>{let d=a(c/Ce),f=j(Xt*u),g=d.x*f,x=d.y*f;return[g,81.7+x,-50.73-4.6*It(u*Xt)-.16*x+1.32*Te(-((g/3.48)**2))*Mt((x-1)/6)]};i.sheet("\u80CC\u8776\u7C89\u7F0E\u5FC3\u6263",{color:"ffc3d7",weave:1,glass:.26,sheen:.51},132,56,l,!0),i.pipe("\u80CC\u8776\u5FC3\u6263\u7EE3\u8FB9",{color:"ffdfec",weave:10,sheen:.42},Jg(197,c=>l(c,.365)),.51,!0,230,7),i.ell("\u80CC\u8776\u7ED3\u82AF",o,[0,81.7,-46.2],[4.73,4.51,5.61]),i.ell("\u88D9\u540E\u7ED2\u5C3E",{...Us,napDir:4,pile:(c,u,d)=>3.68+3.21*Mt((52-u)/11),density:4.65,thick:.58},[0,35.68,-64.1],[17.29,16.33,15.54],[.17,0,0],60),i.ell("\u5C3E\u6839\u7F1D\u8FB9",{color:"fff4f6",velvet:1},[0,35.68,-51.4],[6.9,6.2,6.4]);let h=Xr(i.pieces,/背蝶上翼|背蝶包边/,1);for(let{mesh:c,style:u}of i.pieces)c.name.includes("\u5934\u5DFE")&&(u.wingLimit=(d,f)=>-h(d,f,2))}function Sh(i=1){let t=gh();jg(t),_h(t,-1),_h(t,1),t0(t),n0(t),Qg(t.pieces),e0(t);let e=o0(t);return s0(t),e(),a0(t),i0(t.pieces),t.finish(i)}fh(()=>{let i=new ji({alpha:!0,antialias:!0,powerPreference:"high-performance"});return i.setClearColor(0,0),{renderer:i,model:Sh(matchMedia("(pointer:coarse)").matches?.5:.81)}});})();
