(()=>{var Ka="170";var Dh=0,Pc=1,Uh=2;var Dl=1,Nh=2,Pn=3,jn=0,Ge=1,en=2,Jn=0,qi=1,Ic=2,Lc=3,Dc=4,Fh=5,xi=100,Oh=101,zh=102,Bh=103,kh=104,Vh=200,Hh=201,Gh=202,Wh=203,Ro=204,Po=205,Xh=206,qh=207,Yh=208,Zh=209,$h=210,Jh=211,Kh=212,jh=213,Qh=214,Io=0,Lo=1,Do=2,Ji=3,Uo=4,No=5,Fo=6,Oo=7,Ul=0,tu=1,eu=2,Kn=0,nu=1,iu=2,su=3,ru=4,ou=5,au=6,cu=7;var Nl=300,Ki=301,ji=302,zo=303,Bo=304,Nr=306,ko=1e3,yi=1001,Vo=1002,fn=1003,lu=1004;var Bs=1005;var Ze=1006,$r=1007;var Mi=1008,Fl=1008,Nn=1009,Ol=1010,zl=1011,As=1012,ja=1013,bi=1014,Ln=1015,Ps=1016,Qa=1017,tc=1018,Qi=1020,Bl=35902,kl=1021,Vl=1022,hn=1023,Hl=1024,Gl=1025,Yi=1026,ts=1027,Wl=1028,ec=1029,Xl=1030,nc=1031;var ic=1033,cr=33776,lr=33777,hr=33778,ur=33779,Ho=35840,Go=35841,Wo=35842,Xo=35843,qo=36196,Yo=37492,Zo=37496,$o=37808,Jo=37809,Ko=37810,jo=37811,Qo=37812,ta=37813,ea=37814,na=37815,ia=37816,sa=37817,ra=37818,oa=37819,aa=37820,ca=37821,fr=36492,la=36494,ha=36495,ql=36283,ua=36284,fa=36285,da=36286;var dr=2300,pa=2301,Jr=2302,Uc=2400,Nc=2401,Fc=2402;var hu=3200,uu=3201;var fu=0,du=1,$n="",tn="srgb",as="srgb-linear",Fr="linear",ae="srgb";var Ii=7680;var Oc=519,pu=512,mu=513,gu=514,Yl=515,xu=516,vu=517,_u=518,yu=519,zc=35044;var Bc="300 es",Dn=2e3,pr=2001,Qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Kr=Math.PI/180,ma=180/Math.PI;function Is(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function Fe(i,t,e){return Math.max(t,Math.min(e,i))}function Mu(i,t){return(i%t+t)%t}function jr(i,t,e){return(1-e)*i+e*t}function gs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function He(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Xt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class i{constructor(t,e,n,s,r,o,a,l,u){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,u)}set(t,e,n,s,r,o,a,l,u){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],u=n[1],c=n[4],h=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],b=s[1],M=s[4],_=s[7],R=s[2],T=s[5],C=s[8];return r[0]=o*x+a*b+l*R,r[3]=o*m+a*M+l*T,r[6]=o*p+a*_+l*C,r[1]=u*x+c*b+h*R,r[4]=u*m+c*M+h*T,r[7]=u*p+c*_+h*C,r[2]=d*x+f*b+g*R,r[5]=d*m+f*M+g*T,r[8]=d*p+f*_+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],c=t[8];return e*o*c-e*a*u-n*r*c+n*a*l+s*r*u-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],c=t[8],h=c*o-a*u,d=a*l-c*r,f=u*r-o*l,g=e*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=h*x,t[1]=(s*u-c*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(c*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-u*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*o+u*a)+o+t,-s*u,s*l,-s*(-u*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Qr.makeScale(t,e)),this}rotate(t){return this.premultiply(Qr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Qr=new Kt;function Zl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bu(){let i=mr("canvas");return i.style.display="block",i}var kc={};function Ms(i){i in kc||(kc[i]=!0,console.warn(i))}function Su(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function wu(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Eu(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ee={enabled:!0,workingColorSpace:as,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ae&&(i.r=Un(i.r),i.g=Un(i.g),i.b=Un(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ae&&(i.r=Zi(i.r),i.g=Zi(i.g),i.b=Zi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===$n?Fr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Un(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vc=[.64,.33,.3,.6,.15,.06],Hc=[.2126,.7152,.0722],Gc=[.3127,.329],Wc=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xc=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ee.define({[as]:{primaries:Vc,whitePoint:Gc,transfer:Fr,toXYZ:Wc,fromXYZ:Xc,luminanceCoefficients:Hc,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:Vc,whitePoint:Gc,transfer:ae,toXYZ:Wc,fromXYZ:Xc,luminanceCoefficients:Hc,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}});var Li,ga=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Li===void 0&&(Li=mr("canvas")),Li.width=t.width,Li.height=t.height;let n=Li.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Li}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=mr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Un(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Un(e[n]/255)*255):e[n]=Un(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Au=0,gr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=Is(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(to(s[o].image)):r.push(to(s[o]))}else r=to(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function to(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ga.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Tu=0,$e=class i extends Qn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=yi,s=yi,r=Ze,o=Mi,a=hn,l=Nn,u=i.DEFAULT_ANISOTROPY,c=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=Is(),this.name="",this.source=new gr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ko:t.x=t.x-Math.floor(t.x);break;case yi:t.x=t.x<0?0:1;break;case Vo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ko:t.y=t.y-Math.floor(t.y);break;case yi:t.y=t.y<0?0:1;break;case Vo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=Nl;$e.DEFAULT_ANISOTROPY=1;var ge=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,u=l[0],c=l[4],h=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(c-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(u+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(u+1)/2,_=(f+1)/2,R=(p+1)/2,T=(c+d)/4,C=(h+x)/4,L=(g+m)/4;return M>_&&M>R?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=C/n):_>R?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=L/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=C/r,s=L/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(d-c)*(d-c));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(h-x)/b,this.z=(d-c)/b,this.w=Math.acos((u+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xa=class extends Qn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new $e(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new gr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends xa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},xr=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var va=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],u=n[s+1],c=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=u,t[e+2]=c,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(h!==x||l!==d||u!==f||c!==g){let m=1-a,p=l*d+u*f+c*g+h*x,b=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let R=Math.sqrt(M),T=Math.atan2(R,p*b);m=Math.sin(m*T)/R,a=Math.sin(a*T)/R}let _=a*b;if(l=l*m+d*_,u=u*m+f*_,c=c*m+g*_,h=h*m+x*_,m===1-a){let R=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=R,u*=R,c*=R,h*=R}}t[e]=l,t[e+1]=u,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],u=n[s+2],c=n[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+c*h+l*f-u*d,t[e+1]=l*g+c*d+u*h-a*f,t[e+2]=u*g+c*f+a*d-l*h,t[e+3]=c*g-a*h-l*d-u*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,u=a(n/2),c=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*c*h+u*f*g,this._y=u*f*h-d*c*g,this._z=u*c*g+d*f*h,this._w=u*c*h-d*f*g;break;case"YXZ":this._x=d*c*h+u*f*g,this._y=u*f*h-d*c*g,this._z=u*c*g-d*f*h,this._w=u*c*h+d*f*g;break;case"ZXY":this._x=d*c*h-u*f*g,this._y=u*f*h+d*c*g,this._z=u*c*g+d*f*h,this._w=u*c*h-d*f*g;break;case"ZYX":this._x=d*c*h-u*f*g,this._y=u*f*h+d*c*g,this._z=u*c*g-d*f*h,this._w=u*c*h+d*f*g;break;case"YZX":this._x=d*c*h+u*f*g,this._y=u*f*h+d*c*g,this._z=u*c*g-d*f*h,this._w=u*c*h-d*f*g;break;case"XZY":this._x=d*c*h-u*f*g,this._y=u*f*h-d*c*g,this._z=u*c*g+d*f*h,this._w=u*c*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],u=e[2],c=e[6],h=e[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-u)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(c-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+u)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-u)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+u)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,u=e._z,c=e._w;return this._x=n*c+o*a+s*u-r*l,this._y=s*c+o*l+r*a-n*u,this._z=r*c+o*u+n*l-s*a,this._w=o*c-n*a-s*l-r*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let u=Math.sqrt(l),c=Math.atan2(u,a),h=Math.sin((1-e)*c)/u,d=Math.sin(e*c)/u;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,u=2*(o*s-a*n),c=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*u+o*h-a*c,this.y=n+l*c+a*u-r*h,this.z=s+l*h+r*c-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return eo.copy(this).projectOnVector(t),this.sub(eo)}reflect(t){return this.sub(eo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eo=new H,qc=new ti,Si=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(an.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(an.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=an.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,an):an.fromBufferAttribute(r,o),an.applyMatrix4(t.matrixWorld),this.expandByPoint(an);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ks.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ks.copy(n.boundingBox)),ks.applyMatrix4(t.matrixWorld),this.union(ks)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,an),an.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xs),Vs.subVectors(this.max,xs),Di.subVectors(t.a,xs),Ui.subVectors(t.b,xs),Ni.subVectors(t.c,xs),Gn.subVectors(Ui,Di),Wn.subVectors(Ni,Ui),hi.subVectors(Di,Ni);let e=[0,-Gn.z,Gn.y,0,-Wn.z,Wn.y,0,-hi.z,hi.y,Gn.z,0,-Gn.x,Wn.z,0,-Wn.x,hi.z,0,-hi.x,-Gn.y,Gn.x,0,-Wn.y,Wn.x,0,-hi.y,hi.x,0];return!no(e,Di,Ui,Ni,Vs)||(e=[1,0,0,0,1,0,0,0,1],!no(e,Di,Ui,Ni,Vs))?!1:(Hs.crossVectors(Gn,Wn),e=[Hs.x,Hs.y,Hs.z],no(e,Di,Ui,Ni,Vs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,an).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(an).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},En=[new H,new H,new H,new H,new H,new H,new H,new H],an=new H,ks=new Si,Di=new H,Ui=new H,Ni=new H,Gn=new H,Wn=new H,hi=new H,xs=new H,Vs=new H,Hs=new H,ui=new H;function no(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ui.fromArray(i,r);let a=s.x*Math.abs(ui.x)+s.y*Math.abs(ui.y)+s.z*Math.abs(ui.z),l=t.dot(ui),u=e.dot(ui),c=n.dot(ui);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}var Cu=new Si,vs=new H,io=new H,Ts=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Cu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vs.subVectors(t,this.center);let e=vs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(io.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vs.copy(t.center).add(io)),this.expandByPoint(vs.copy(t.center).sub(io))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},An=new H,so=new H,Gs=new H,Xn=new H,ro=new H,Ws=new H,oo=new H,vr=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,An)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=An.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(An.copy(this.origin).addScaledVector(this.direction,e),An.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){so.copy(t).add(e).multiplyScalar(.5),Gs.copy(e).sub(t).normalize(),Xn.copy(this.origin).sub(so);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Gs),a=Xn.dot(this.direction),l=-Xn.dot(Gs),u=Xn.lengthSq(),c=Math.abs(1-o*o),h,d,f,g;if(c>0)if(h=o*l-a,d=o*a-l,g=r*c,h>=0)if(d>=-g)if(d<=g){let x=1/c;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+u}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+u;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+u;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+u):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+u):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+u);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(so).addScaledVector(Gs,d),f}intersectSphere(t,e){An.subVectors(t.center,this.origin);let n=An.dot(this.direction),s=An.dot(An)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(n=(t.min.x-d.x)*u,s=(t.max.x-d.x)*u):(n=(t.max.x-d.x)*u,s=(t.min.x-d.x)*u),c>=0?(r=(t.min.y-d.y)*c,o=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,o=(t.min.y-d.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,An)!==null}intersectTriangle(t,e,n,s,r){ro.subVectors(e,t),Ws.subVectors(n,t),oo.crossVectors(ro,Ws);let o=this.direction.dot(oo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xn.subVectors(this.origin,t);let l=a*this.direction.dot(Ws.crossVectors(Xn,Ws));if(l<0)return null;let u=a*this.direction.dot(ro.cross(Xn));if(u<0||l+u>o)return null;let c=-a*Xn.dot(oo);return c<0?null:this.at(c/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fe=class i{constructor(t,e,n,s,r,o,a,l,u,c,h,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,u,c,h,d,f,g,x,m)}set(t,e,n,s,r,o,a,l,u,c,h,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=u,p[6]=c,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Fi.setFromMatrixColumn(t,0).length(),r=1/Fi.setFromMatrixColumn(t,1).length(),o=1/Fi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),u=Math.sin(s),c=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*c,f=o*h,g=a*c,x=a*h;e[0]=l*c,e[4]=-l*h,e[8]=u,e[1]=f+g*u,e[5]=d-x*u,e[9]=-a*l,e[2]=x-d*u,e[6]=g+f*u,e[10]=o*l}else if(t.order==="YXZ"){let d=l*c,f=l*h,g=u*c,x=u*h;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*u,e[1]=o*h,e[5]=o*c,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*c,f=l*h,g=u*c,x=u*h;e[0]=d-x*a,e[4]=-o*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*c,e[9]=x-d*a,e[2]=-o*u,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*c,f=o*h,g=a*c,x=a*h;e[0]=l*c,e[4]=g*u-f,e[8]=d*u+x,e[1]=l*h,e[5]=x*u+d,e[9]=f*u-g,e[2]=-u,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*u,g=a*l,x=a*u;e[0]=l*c,e[4]=x-d*h,e[8]=g*h+f,e[1]=h,e[5]=o*c,e[9]=-a*c,e[2]=-u*c,e[6]=f*h+g,e[10]=d-x*h}else if(t.order==="XZY"){let d=o*l,f=o*u,g=a*l,x=a*u;e[0]=l*c,e[4]=-h,e[8]=u*c,e[1]=d*h+x,e[5]=o*c,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*c,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ru,t,Pu)}lookAt(t,e,n){let s=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),qn.crossVectors(n,qe),qn.lengthSq()===0&&(Math.abs(n.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),qn.crossVectors(n,qe)),qn.normalize(),Xs.crossVectors(qe,qn),s[0]=qn.x,s[4]=Xs.x,s[8]=qe.x,s[1]=qn.y,s[5]=Xs.y,s[9]=qe.y,s[2]=qn.z,s[6]=Xs.z,s[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],u=n[12],c=n[1],h=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],b=n[3],M=n[7],_=n[11],R=n[15],T=s[0],C=s[4],L=s[8],v=s[12],y=s[1],w=s[5],P=s[9],D=s[13],B=s[2],Y=s[6],U=s[10],Z=s[14],z=s[3],K=s[7],it=s[11],rt=s[15];return r[0]=o*T+a*y+l*B+u*z,r[4]=o*C+a*w+l*Y+u*K,r[8]=o*L+a*P+l*U+u*it,r[12]=o*v+a*D+l*Z+u*rt,r[1]=c*T+h*y+d*B+f*z,r[5]=c*C+h*w+d*Y+f*K,r[9]=c*L+h*P+d*U+f*it,r[13]=c*v+h*D+d*Z+f*rt,r[2]=g*T+x*y+m*B+p*z,r[6]=g*C+x*w+m*Y+p*K,r[10]=g*L+x*P+m*U+p*it,r[14]=g*v+x*D+m*Z+p*rt,r[3]=b*T+M*y+_*B+R*z,r[7]=b*C+M*w+_*Y+R*K,r[11]=b*L+M*P+_*U+R*it,r[15]=b*v+M*D+_*Z+R*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],u=t[13],c=t[2],h=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*h-s*u*h-r*a*d+n*u*d+s*a*f-n*l*f)+x*(+e*l*f-e*u*d+r*o*d-s*o*f+s*u*c-r*l*c)+m*(+e*u*h-e*a*f-r*o*h+n*o*f+r*a*c-n*u*c)+p*(-s*a*c-e*l*h+e*a*d+s*o*h-n*o*d+n*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],c=t[8],h=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],b=h*m*u-x*d*u+x*l*f-a*m*f-h*l*p+a*d*p,M=g*d*u-c*m*u-g*l*f+o*m*f+c*l*p-o*d*p,_=c*x*u-g*h*u+g*a*f-o*x*f-c*a*p+o*h*p,R=g*h*l-c*x*l-g*a*d+o*x*d+c*a*m-o*h*m,T=e*b+n*M+s*_+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return t[0]=b*C,t[1]=(x*d*r-h*m*r-x*s*f+n*m*f+h*s*p-n*d*p)*C,t[2]=(a*m*r-x*l*r+x*s*u-n*m*u-a*s*p+n*l*p)*C,t[3]=(h*l*r-a*d*r-h*s*u+n*d*u+a*s*f-n*l*f)*C,t[4]=M*C,t[5]=(c*m*r-g*d*r+g*s*f-e*m*f-c*s*p+e*d*p)*C,t[6]=(g*l*r-o*m*r-g*s*u+e*m*u+o*s*p-e*l*p)*C,t[7]=(o*d*r-c*l*r+c*s*u-e*d*u-o*s*f+e*l*f)*C,t[8]=_*C,t[9]=(g*h*r-c*x*r-g*n*f+e*x*f+c*n*p-e*h*p)*C,t[10]=(o*x*r-g*a*r+g*n*u-e*x*u-o*n*p+e*a*p)*C,t[11]=(c*a*r-o*h*r-c*n*u+e*h*u+o*n*f-e*a*f)*C,t[12]=R*C,t[13]=(c*x*s-g*h*s+g*n*d-e*x*d-c*n*m+e*h*m)*C,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*C,t[15]=(o*h*s-c*a*s+c*n*l-e*h*l-o*n*d+e*a*d)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,u=r*o,c=r*a;return this.set(u*o+n,u*a-s*l,u*l+s*a,0,u*a+s*l,c*a+n,c*l-s*o,0,u*l-s*a,c*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,u=r+r,c=o+o,h=a+a,d=r*u,f=r*c,g=r*h,x=o*c,m=o*h,p=a*h,b=l*u,M=l*c,_=l*h,R=n.x,T=n.y,C=n.z;return s[0]=(1-(x+p))*R,s[1]=(f+_)*R,s[2]=(g-M)*R,s[3]=0,s[4]=(f-_)*T,s[5]=(1-(d+p))*T,s[6]=(m+b)*T,s[7]=0,s[8]=(g+M)*C,s[9]=(m-b)*C,s[10]=(1-(d+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Fi.set(s[0],s[1],s[2]).length(),o=Fi.set(s[4],s[5],s[6]).length(),a=Fi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],cn.copy(this);let u=1/r,c=1/o,h=1/a;return cn.elements[0]*=u,cn.elements[1]*=u,cn.elements[2]*=u,cn.elements[4]*=c,cn.elements[5]*=c,cn.elements[6]*=c,cn.elements[8]*=h,cn.elements[9]*=h,cn.elements[10]*=h,e.setFromRotationMatrix(cn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Dn){let l=this.elements,u=2*r/(e-t),c=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s),f,g;if(a===Dn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===pr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Dn){let l=this.elements,u=1/(e-t),c=1/(n-s),h=1/(o-r),d=(e+t)*u,f=(n+s)*c,g,x;if(a===Dn)g=(o+r)*h,x=-2*h;else if(a===pr)g=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Fi=new H,cn=new fe,Ru=new H(0,0,0),Pu=new H(1,1,1),qn=new H,Xs=new H,qe=new H,Yc=new fe,Zc=new ti,dn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],u=s[5],c=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Fe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zc.setFromEuler(this),this.setFromQuaternion(Zc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var Cs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Iu=0,$c=new H,Oi=new ti,Tn=new fe,qs=new H,_s=new H,Lu=new H,Du=new ti,Jc=new H(1,0,0),Kc=new H(0,1,0),jc=new H(0,0,1),Qc={type:"added"},Uu={type:"removed"},zi={type:"childadded",child:null},ao={type:"childremoved",child:null},pn=class i extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=Is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new dn,n=new ti,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new Kt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.premultiply(Oi),this}rotateX(t){return this.rotateOnAxis(Jc,t)}rotateY(t){return this.rotateOnAxis(Kc,t)}rotateZ(t){return this.rotateOnAxis(jc,t)}translateOnAxis(t,e){return $c.copy(t).applyQuaternion(this.quaternion),this.position.add($c.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jc,t)}translateY(t){return this.translateOnAxis(Kc,t)}translateZ(t){return this.translateOnAxis(jc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qs.copy(t):qs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(_s,qs,this.up):Tn.lookAt(qs,_s,this.up),this.quaternion.setFromRotationMatrix(Tn),s&&(Tn.extractRotation(s.matrixWorld),Oi.setFromRotationMatrix(Tn),this.quaternion.premultiply(Oi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qc),zi.child=t,this.dispatchEvent(zi),zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Uu),ao.child=t,this.dispatchEvent(ao),ao.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Tn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qc),zi.child=t,this.dispatchEvent(zi),zi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,t,Lu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,Du,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){let h=l[u];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),u=o(t.textures),c=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),c.length>0&&(n.images=c),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let u in a){let c=a[u];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};pn.DEFAULT_UP=new H(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ln=new H,Cn=new H,co=new H,Rn=new H,Bi=new H,ki=new H,tl=new H,lo=new H,ho=new H,uo=new H,fo=new ge,po=new ge,mo=new ge,vi=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ln.subVectors(t,e),s.cross(ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ln.subVectors(s,e),Cn.subVectors(n,e),co.subVectors(t,e);let o=ln.dot(ln),a=ln.dot(Cn),l=ln.dot(co),u=Cn.dot(Cn),c=Cn.dot(co),h=o*u-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(u*l-a*c)*d,g=(o*c-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Rn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Rn.x),l.addScaledVector(o,Rn.y),l.addScaledVector(a,Rn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return fo.setScalar(0),po.setScalar(0),mo.setScalar(0),fo.fromBufferAttribute(t,e),po.fromBufferAttribute(t,n),mo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(fo,r.x),o.addScaledVector(po,r.y),o.addScaledVector(mo,r.z),o}static isFrontFacing(t,e,n,s){return ln.subVectors(n,e),Cn.subVectors(t,e),ln.cross(Cn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),ln.cross(Cn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Bi.subVectors(s,n),ki.subVectors(r,n),lo.subVectors(t,n);let l=Bi.dot(lo),u=ki.dot(lo);if(l<=0&&u<=0)return e.copy(n);ho.subVectors(t,s);let c=Bi.dot(ho),h=ki.dot(ho);if(c>=0&&h<=c)return e.copy(s);let d=l*h-c*u;if(d<=0&&l>=0&&c<=0)return o=l/(l-c),e.copy(n).addScaledVector(Bi,o);uo.subVectors(t,r);let f=Bi.dot(uo),g=ki.dot(uo);if(g>=0&&f<=g)return e.copy(r);let x=f*u-l*g;if(x<=0&&u>=0&&g<=0)return a=u/(u-g),e.copy(n).addScaledVector(ki,a);let m=c*g-f*h;if(m<=0&&h-c>=0&&f-g>=0)return tl.subVectors(r,s),a=(h-c)/(h-c+(f-g)),e.copy(s).addScaledVector(tl,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(Bi,o).addScaledVector(ki,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$l={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},Ys={h:0,s:0,l:0};function go(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var oe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=Mu(t,1),e=Fe(e,0,1),n=Fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=go(o,r,t+1/3),this.g=go(o,r,t),this.b=go(o,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=tn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){let n=$l[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Un(t.r),this.g=Un(t.g),this.b=Un(t.b),this}copyLinearToSRGB(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return ee.fromWorkingColorSpace(Ne.copy(this),t),Math.round(Fe(Ne.r*255,0,255))*65536+Math.round(Fe(Ne.g*255,0,255))*256+Math.round(Fe(Ne.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Ne.copy(this),e);let n=Ne.r,s=Ne.g,r=Ne.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,u,c=(a+o)/2;if(a===o)l=0,u=0;else{let h=o-a;switch(u=c<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=u,t.l=c,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=tn){ee.fromWorkingColorSpace(Ne.copy(this),t);let e=Ne.r,n=Ne.g,s=Ne.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Yn),this.setHSL(Yn.h+t,Yn.s+e,Yn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yn),t.getHSL(Ys);let n=jr(Yn.h,Ys.h,e),s=jr(Yn.s,Ys.s,e),r=jr(Yn.l,Ys.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ne=new oe;oe.NAMES=$l;var Nu=0,es=class extends Qn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=Is(),this.name="",this.blending=qi,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ro,this.blendDst=Po,this.blendEquation=xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ii,this.stencilZFail=Ii,this.stencilZPass=Ii,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(n.blending=this.blending),this.side!==jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ro&&(n.blendSrc=this.blendSrc),this.blendDst!==Po&&(n.blendDst=this.blendDst),this.blendEquation!==xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ii&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ii&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ii&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},_r=class extends es{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var _e=new H,Zs=new Xt,ye=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zc,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zs.fromBufferAttribute(this,e),Zs.applyMatrix3(t),this.setXY(e,Zs.x,Zs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=He(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gs(e,this.array)),e}setX(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gs(e,this.array)),e}setY(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gs(e,this.array)),e}setW(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array),s=He(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array),s=He(s,this.array),r=He(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zc&&(t.usage=this.usage),t}};var yr=class extends ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Mr=class extends ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Me=class extends ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},Fu=0,Qe=new fe,xo=new pn,Vi=new H,Ye=new Si,ys=new Si,Ae=new H,Oe=class i extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=Is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zl(t)?Mr:yr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qe.makeRotationFromQuaternion(t),this.applyMatrix4(Qe),this}rotateX(t){return Qe.makeRotationX(t),this.applyMatrix4(Qe),this}rotateY(t){return Qe.makeRotationY(t),this.applyMatrix4(Qe),this}rotateZ(t){return Qe.makeRotationZ(t),this.applyMatrix4(Qe),this}translate(t,e,n){return Qe.makeTranslation(t,e,n),this.applyMatrix4(Qe),this}scale(t,e,n){return Qe.makeScale(t,e,n),this.applyMatrix4(Qe),this}lookAt(t){return xo.lookAt(t),xo.updateMatrix(),this.applyMatrix4(xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Me(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ye.setFromBufferAttribute(r),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,Ye.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(Ye.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ys.setFromBufferAttribute(a),this.morphTargetsRelative?(Ae.addVectors(Ye.min,ys.min),Ye.expandByPoint(Ae),Ae.addVectors(Ye.max,ys.max),Ye.expandByPoint(Ae)):(Ye.expandByPoint(ys.min),Ye.expandByPoint(ys.max))}Ye.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ae.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ae));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)Ae.fromBufferAttribute(a,u),l&&(Vi.fromBufferAttribute(t,u),Ae.add(Vi)),s=Math.max(s,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ye(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new H,l[L]=new H;let u=new H,c=new H,h=new H,d=new Xt,f=new Xt,g=new Xt,x=new H,m=new H;function p(L,v,y){u.fromBufferAttribute(n,L),c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,y),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,v),g.fromBufferAttribute(r,y),c.sub(u),h.sub(u),f.sub(d),g.sub(d);let w=1/(f.x*g.y-g.x*f.y);isFinite(w)&&(x.copy(c).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(w),m.copy(h).multiplyScalar(f.x).addScaledVector(c,-g.x).multiplyScalar(w),a[L].add(x),a[v].add(x),a[y].add(x),l[L].add(m),l[v].add(m),l[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let L=0,v=b.length;L<v;++L){let y=b[L],w=y.start,P=y.count;for(let D=w,B=w+P;D<B;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let M=new H,_=new H,R=new H,T=new H;function C(L){R.fromBufferAttribute(s,L),T.copy(R);let v=a[L];M.copy(v),M.sub(R.multiplyScalar(R.dot(v))).normalize(),_.crossVectors(T,v);let w=_.dot(l[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,w)}for(let L=0,v=b.length;L<v;++L){let y=b[L],w=y.start,P=y.count;for(let D=w,B=w+P;D<B;D+=3)C(t.getX(D+0)),C(t.getX(D+1)),C(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,u=new H,c=new H,h=new H;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),c.subVectors(o,r),h.subVectors(s,r),c.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),u.fromBufferAttribute(n,m),a.add(c),l.add(c),u.add(c),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),c.subVectors(o,r),h.subVectors(s,r),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(a,l){let u=a.array,c=a.itemSize,h=a.normalized,d=new u.constructor(l.length*c),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*c;for(let p=0;p<c;p++)d[g++]=u[f++]}return new ye(d,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],u=t(l,n);e.setAttribute(a,u)}let r=this.morphAttributes;for(let a in r){let l=[],u=r[a];for(let c=0,h=u.length;c<h;c++){let d=u[c],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let u=o[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let u=n[l];t.data.attributes[l]=u.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],c=[];for(let h=0,d=u.length;h<d;h++){let f=u[h];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let u in s){let c=s[u];this.setAttribute(u,c.clone(e))}let r=t.morphAttributes;for(let u in r){let c=[],h=r[u];for(let d=0,f=h.length;d<f;d++)c.push(h[d].clone(e));this.morphAttributes[u]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,c=o.length;u<c;u++){let h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},el=new fe,fi=new vr,$s=new Ts,nl=new H,Js=new H,Ks=new H,js=new H,vo=new H,Qs=new H,il=new H,tr=new H,Te=class extends pn{constructor(t=new Oe,e=new _r){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Qs.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let c=a[l],h=r[l];c!==0&&(vo.fromBufferAttribute(h,t),o?Qs.addScaledVector(vo,c):Qs.addScaledVector(vo.sub(e),c))}e.add(Qs)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(r),fi.copy(t.ray).recast(t.near),!($s.containsPoint(fi.origin)===!1&&(fi.intersectSphere($s,nl)===null||fi.origin.distanceToSquared(nl)>(t.far-t.near)**2))&&(el.copy(r).invert(),fi.copy(t.ray).applyMatrix4(el),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,u=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=b,R=M;_<R;_+=3){let T=a.getX(_),C=a.getX(_+1),L=a.getX(_+2);s=er(this,p,t,n,u,c,h,T,C,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let b=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);s=er(this,o,t,n,u,c,h,b,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=b,R=M;_<R;_+=3){let T=_,C=_+1,L=_+2;s=er(this,p,t,n,u,c,h,T,C,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let b=m,M=m+1,_=m+2;s=er(this,o,t,n,u,c,h,b,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ou(i,t,e,n,s,r,o,a){let l;if(t.side===Ge?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===jn,a),l===null)return null;tr.copy(a),tr.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(tr);return u<e.near||u>e.far?null:{distance:u,point:tr.clone(),object:i}}function er(i,t,e,n,s,r,o,a,l,u){i.getVertexPosition(a,Js),i.getVertexPosition(l,Ks),i.getVertexPosition(u,js);let c=Ou(i,t,e,n,Js,Ks,js,il);if(c){let h=new H;vi.getBarycoord(il,Js,Ks,js,h),s&&(c.uv=vi.getInterpolatedAttribute(s,a,l,u,h,new Xt)),r&&(c.uv1=vi.getInterpolatedAttribute(r,a,l,u,h,new Xt)),o&&(c.normal=vi.getInterpolatedAttribute(o,a,l,u,h,new H),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a,b:l,c:u,normal:new H,materialIndex:0};vi.getNormal(Js,Ks,js,d.normal),c.face=d,c.barycoord=h}return c}var Rs=class i extends Oe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],u=[],c=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Me(u,3)),this.setAttribute("normal",new Me(c,3)),this.setAttribute("uv",new Me(h,2));function g(x,m,p,b,M,_,R,T,C,L,v){let y=_/C,w=R/L,P=_/2,D=R/2,B=T/2,Y=C+1,U=L+1,Z=0,z=0,K=new H;for(let it=0;it<U;it++){let rt=it*w-D;for(let vt=0;vt<Y;vt++){let yt=vt*y-P;K[x]=yt*b,K[m]=rt*M,K[p]=B,u.push(K.x,K.y,K.z),K[x]=0,K[m]=0,K[p]=T>0?1:-1,c.push(K.x,K.y,K.z),h.push(vt/C),h.push(1-it/L),Z+=1}}for(let it=0;it<L;it++)for(let rt=0;rt<C;rt++){let vt=d+rt+Y*it,yt=d+rt+Y*(it+1),O=d+(rt+1)+Y*(it+1),J=d+(rt+1)+Y*it;l.push(vt,yt,J),l.push(yt,O,J),z+=6}a.addGroup(f,z,v),f+=z,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ns(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Be(i){let t={};for(let e=0;e<i.length;e++){let n=ns(i[e]);for(let s in n)t[s]=n[s]}return t}function zu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Jl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var Bu={clone:ns,merge:Be},ku=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pe=class extends es{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ku,this.fragmentShader=Vu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=zu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},br=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Dn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zn=new H,sl=new Xt,rl=new Xt,Re=class extends br{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ma*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Kr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ma*2*Math.atan(Math.tan(Kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z)}getViewSize(t,e){return this.getViewBounds(t,sl,rl),e.subVectors(rl,sl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Kr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/u,s*=o.width/l,n*=o.height/u}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Hi=-90,Gi=1,_a=class extends pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Re(Hi,Gi,t,e);s.layers=this.layers,this.add(s);let r=new Re(Hi,Gi,t,e);r.layers=this.layers,this.add(r);let o=new Re(Hi,Gi,t,e);o.layers=this.layers,this.add(o);let a=new Re(Hi,Gi,t,e);a.layers=this.layers,this.add(a);let l=new Re(Hi,Gi,t,e);l.layers=this.layers,this.add(l);let u=new Re(Hi,Gi,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let u of e)this.remove(u);if(t===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,u,c]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,u),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(h,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Sr=class extends $e{constructor(t,e,n,s,r,o,a,l,u,c){t=t!==void 0?t:[],e=e!==void 0?e:Ki,super(t,e,n,s,r,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ya=class extends Fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Sr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ze}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rs(5,5,5),r=new Pe({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:Jn});r.uniforms.tEquirect.value=e;let o=new Te(s,r),a=e.minFilter;return e.minFilter===Mi&&(e.minFilter=Ze),new _a(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},_o=new H,Hu=new H,Gu=new Kt,In=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=_o.subVectors(n,e).cross(Hu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(_o),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gu.getNormalMatrix(t),s=this.coplanarPoint(_o).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},di=new Ts,nr=new H,wr=class{constructor(t=new In,e=new In,n=new In,s=new In,r=new In,o=new In){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Dn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],u=s[4],c=s[5],h=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],b=s[13],M=s[14],_=s[15];if(n[0].setComponents(l-r,d-u,m-f,_-p).normalize(),n[1].setComponents(l+r,d+u,m+f,_+p).normalize(),n[2].setComponents(l+o,d+c,m+g,_+b).normalize(),n[3].setComponents(l-o,d-c,m-g,_-b).normalize(),n[4].setComponents(l-a,d-h,m-x,_-M).normalize(),e===Dn)n[5].setComponents(l+a,d+h,m+x,_+M).normalize();else if(e===pr)n[5].setComponents(a,h,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(t){return di.center.set(0,0,0),di.radius=.7071067811865476,di.applyMatrix4(t.matrixWorld),this.intersectsSphere(di)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(nr.x=s.normal.x>0?t.max.x:t.min.x,nr.y=s.normal.y>0?t.max.y:t.min.y,nr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(nr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Kl(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Wu(i){let t=new WeakMap;function e(a,l){let u=a.array,c=a.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,u,c),a.onUploadCallback();let f;if(u instanceof Float32Array)f=i.FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=i.SHORT;else if(u instanceof Uint32Array)f=i.UNSIGNED_INT;else if(u instanceof Int32Array)f=i.INT;else if(u instanceof Int8Array)f=i.BYTE;else if(u instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,u){let c=l.array,h=l.updateRanges;if(i.bindBuffer(u,a),h.length===0)i.bufferSubData(u,0,c);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let x=h[f];i.bufferSubData(u,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=t.get(a);if(u===void 0)t.set(a,e(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,l),u.version=a.version}}return{get:s,remove:r,update:o}}var is=class i extends Oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),u=a+1,c=l+1,h=t/a,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<c;p++){let b=p*d-o;for(let M=0;M<u;M++){let _=M*h-r;g.push(_,-b,0),x.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let M=b+u*p,_=b+u*(p+1),R=b+1+u*(p+1),T=b+1+u*p;f.push(M,_,T),f.push(_,R,T)}this.setIndex(f),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(x,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Xu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qu=`#ifdef USE_ALPHAHASH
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
#endif`,Yu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$u=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ju=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ku=`#ifdef USE_AOMAP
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
#endif`,ju=`#ifdef USE_AOMAP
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
#endif`,tf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ef=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rf=`#ifdef USE_IRIDESCENCE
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
#endif`,of=`#ifdef USE_BUMPMAP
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
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,mf=`#define PI 3.141592653589793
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
} // validated`,gf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xf=`vec3 transformedNormal = objectNormal;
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
#endif`,vf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_f=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wf=`#ifdef USE_ENVMAP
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
#endif`,Ef=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Af=`#ifdef USE_ENVMAP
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
#endif`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,If=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Df=`#ifdef USE_GRADIENTMAP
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
}`,Uf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Of=`uniform bool receiveShadow;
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
#endif`,zf=`#ifdef USE_ENVMAP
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
material.diffuseColor = diffuseColor.rgb;`,kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gf=`PhysicalMaterial material;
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
#endif`,Wf=`struct PhysicalMaterial {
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
}`,Xf=`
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
#endif`,qf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$f=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qf=`#ifdef USE_MAP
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
#endif`,ed=`#if defined( USE_POINTS_UV )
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
#endif`,nd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,id=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rd=`#if defined( USE_MORPHCOLORS )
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
#endif`,ad=`#ifdef USE_MORPHTARGETS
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
#endif`,ld=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ud=`#ifndef FLAT_SHADED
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
#endif`,dd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pd=`#ifdef USE_NORMALMAP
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
#endif`,md=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gd=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,_d=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Md=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wd=`#ifdef DITHERING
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
#endif`,Ad=`#ifdef USE_ROUGHNESSMAP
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
#endif`,Cd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
}`,Id=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ld=`#ifdef USE_SKINNING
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
#endif`,Dd=`#ifdef USE_SKINNING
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
#endif`,Nd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Od=`#if defined( TONE_MAPPING )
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
#endif`,Vd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qd=`uniform sampler2D t2D;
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
}`,Yd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$d=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kd=`#include <common>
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
}`,tp=`#define DISTANCE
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
}`,ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,np=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ip=`uniform float scale;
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
}`,sp=`uniform vec3 diffuse;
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
}`,rp=`#include <common>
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
}`,op=`uniform vec3 diffuse;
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
}`,ap=`#define LAMBERT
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
}`,cp=`#define LAMBERT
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
}`,lp=`#define MATCAP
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
}`,hp=`#define MATCAP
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
}`,up=`#define NORMAL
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
}`,fp=`#define NORMAL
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
}`,dp=`#define PHONG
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
}`,pp=`#define PHONG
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
}`,mp=`#define STANDARD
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
}`,gp=`#define STANDARD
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
}`,xp=`#define TOON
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
}`,vp=`#define TOON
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
}`,_p=`uniform float size;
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
}`,yp=`uniform vec3 diffuse;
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
}`,Mp=`#include <common>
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
}`,bp=`uniform vec3 color;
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
}`,Sp=`uniform float rotation;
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
}`,wp=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Xu,alphahash_pars_fragment:qu,alphamap_fragment:Yu,alphamap_pars_fragment:Zu,alphatest_fragment:$u,alphatest_pars_fragment:Ju,aomap_fragment:Ku,aomap_pars_fragment:ju,batching_pars_vertex:Qu,batching_vertex:tf,begin_vertex:ef,beginnormal_vertex:nf,bsdfs:sf,iridescence_fragment:rf,bumpmap_pars_fragment:of,clipping_planes_fragment:af,clipping_planes_pars_fragment:cf,clipping_planes_pars_vertex:lf,clipping_planes_vertex:hf,color_fragment:uf,color_pars_fragment:ff,color_pars_vertex:df,color_vertex:pf,common:mf,cube_uv_reflection_fragment:gf,defaultnormal_vertex:xf,displacementmap_pars_vertex:vf,displacementmap_vertex:_f,emissivemap_fragment:yf,emissivemap_pars_fragment:Mf,colorspace_fragment:bf,colorspace_pars_fragment:Sf,envmap_fragment:wf,envmap_common_pars_fragment:Ef,envmap_pars_fragment:Af,envmap_pars_vertex:Tf,envmap_physical_pars_fragment:zf,envmap_vertex:Cf,fog_vertex:Rf,fog_pars_vertex:Pf,fog_fragment:If,fog_pars_fragment:Lf,gradientmap_pars_fragment:Df,lightmap_pars_fragment:Uf,lights_lambert_fragment:Nf,lights_lambert_pars_fragment:Ff,lights_pars_begin:Of,lights_toon_fragment:Bf,lights_toon_pars_fragment:kf,lights_phong_fragment:Vf,lights_phong_pars_fragment:Hf,lights_physical_fragment:Gf,lights_physical_pars_fragment:Wf,lights_fragment_begin:Xf,lights_fragment_maps:qf,lights_fragment_end:Yf,logdepthbuf_fragment:Zf,logdepthbuf_pars_fragment:$f,logdepthbuf_pars_vertex:Jf,logdepthbuf_vertex:Kf,map_fragment:jf,map_pars_fragment:Qf,map_particle_fragment:td,map_particle_pars_fragment:ed,metalnessmap_fragment:nd,metalnessmap_pars_fragment:id,morphinstance_vertex:sd,morphcolor_vertex:rd,morphnormal_vertex:od,morphtarget_pars_vertex:ad,morphtarget_vertex:cd,normal_fragment_begin:ld,normal_fragment_maps:hd,normal_pars_fragment:ud,normal_pars_vertex:fd,normal_vertex:dd,normalmap_pars_fragment:pd,clearcoat_normal_fragment_begin:md,clearcoat_normal_fragment_maps:gd,clearcoat_pars_fragment:xd,iridescence_pars_fragment:vd,opaque_fragment:_d,packing:yd,premultiplied_alpha_fragment:Md,project_vertex:bd,dithering_fragment:Sd,dithering_pars_fragment:wd,roughnessmap_fragment:Ed,roughnessmap_pars_fragment:Ad,shadowmap_pars_fragment:Td,shadowmap_pars_vertex:Cd,shadowmap_vertex:Rd,shadowmask_pars_fragment:Pd,skinbase_vertex:Id,skinning_pars_vertex:Ld,skinning_vertex:Dd,skinnormal_vertex:Ud,specularmap_fragment:Nd,specularmap_pars_fragment:Fd,tonemapping_fragment:Od,tonemapping_pars_fragment:zd,transmission_fragment:Bd,transmission_pars_fragment:kd,uv_pars_fragment:Vd,uv_pars_vertex:Hd,uv_vertex:Gd,worldpos_vertex:Wd,background_vert:Xd,background_frag:qd,backgroundCube_vert:Yd,backgroundCube_frag:Zd,cube_vert:$d,cube_frag:Jd,depth_vert:Kd,depth_frag:jd,distanceRGBA_vert:Qd,distanceRGBA_frag:tp,equirect_vert:ep,equirect_frag:np,linedashed_vert:ip,linedashed_frag:sp,meshbasic_vert:rp,meshbasic_frag:op,meshlambert_vert:ap,meshlambert_frag:cp,meshmatcap_vert:lp,meshmatcap_frag:hp,meshnormal_vert:up,meshnormal_frag:fp,meshphong_vert:dp,meshphong_frag:pp,meshphysical_vert:mp,meshphysical_frag:gp,meshtoon_vert:xp,meshtoon_frag:vp,points_vert:_p,points_frag:yp,shadow_vert:Mp,shadow_frag:bp,sprite_vert:Sp,sprite_frag:wp},Ft={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},vn={basic:{uniforms:Be([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Be([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new oe(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Be([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Be([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Be([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new oe(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Be([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Be([Ft.points,Ft.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Be([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Be([Ft.common,Ft.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Be([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Be([Ft.sprite,Ft.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Be([Ft.common,Ft.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Be([Ft.lights,Ft.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};vn.physical={uniforms:Be([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var ir={r:0,b:0,g:0},pi=new dn,Ep=new fe;function Ap(i,t,e,n,s,r,o){let a=new oe(0),l=r===!0?0:1,u,c,h=null,d=0,f=null;function g(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function x(b){let M=!1,_=g(b);_===null?p(a,l):_&&_.isColor&&(p(_,1),M=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,M){let _=g(M);_&&(_.isCubeTexture||_.mapping===Nr)?(c===void 0&&(c=new Te(new Rs(1,1,1),new Pe({name:"BackgroundCubeMaterial",uniforms:ns(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),pi.copy(M.backgroundRotation),pi.x*=-1,pi.y*=-1,pi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ep.makeRotationFromEuler(pi)),c.material.toneMapped=ee.getTransfer(_.colorSpace)!==ae,(h!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(u===void 0&&(u=new Te(new is(2,2),new Pe({name:"BackgroundMaterial",uniforms:ns(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=_,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.toneMapped=ee.getTransfer(_.colorSpace)!==ae,_.matrixAutoUpdate===!0&&_.updateMatrix(),u.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null))}function p(b,M){b.getRGB(ir,Jl(i)),n.buffers.color.setClear(ir.r,ir.g,ir.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:x,addToRenderList:m}}function Tp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(y,w,P,D,B){let Y=!1,U=h(D,P,w);r!==U&&(r=U,u(r.object)),Y=f(y,D,P,B),Y&&g(y,D,P,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,_(y,w,P,D),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function u(y){return i.bindVertexArray(y)}function c(y){return i.deleteVertexArray(y)}function h(y,w,P){let D=P.wireframe===!0,B=n[y.id];B===void 0&&(B={},n[y.id]=B);let Y=B[w.id];Y===void 0&&(Y={},B[w.id]=Y);let U=Y[D];return U===void 0&&(U=d(l()),Y[D]=U),U}function d(y){let w=[],P=[],D=[];for(let B=0;B<e;B++)w[B]=0,P[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:P,attributeDivisors:D,object:y,attributes:{},index:null}}function f(y,w,P,D){let B=r.attributes,Y=w.attributes,U=0,Z=P.getAttributes();for(let z in Z)if(Z[z].location>=0){let it=B[z],rt=Y[z];if(rt===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(rt=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(rt=y.instanceColor)),it===void 0||it.attribute!==rt||rt&&it.data!==rt.data)return!0;U++}return r.attributesNum!==U||r.index!==D}function g(y,w,P,D){let B={},Y=w.attributes,U=0,Z=P.getAttributes();for(let z in Z)if(Z[z].location>=0){let it=Y[z];it===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(it=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(it=y.instanceColor));let rt={};rt.attribute=it,it&&it.data&&(rt.data=it.data),B[z]=rt,U++}r.attributes=B,r.attributesNum=U,r.index=D}function x(){let y=r.newAttributes;for(let w=0,P=y.length;w<P;w++)y[w]=0}function m(y){p(y,0)}function p(y,w){let P=r.newAttributes,D=r.enabledAttributes,B=r.attributeDivisors;P[y]=1,D[y]===0&&(i.enableVertexAttribArray(y),D[y]=1),B[y]!==w&&(i.vertexAttribDivisor(y,w),B[y]=w)}function b(){let y=r.newAttributes,w=r.enabledAttributes;for(let P=0,D=w.length;P<D;P++)w[P]!==y[P]&&(i.disableVertexAttribArray(P),w[P]=0)}function M(y,w,P,D,B,Y,U){U===!0?i.vertexAttribIPointer(y,w,P,B,Y):i.vertexAttribPointer(y,w,P,D,B,Y)}function _(y,w,P,D){x();let B=D.attributes,Y=P.getAttributes(),U=w.defaultAttributeValues;for(let Z in Y){let z=Y[Z];if(z.location>=0){let K=B[Z];if(K===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(K=y.instanceColor)),K!==void 0){let it=K.normalized,rt=K.itemSize,vt=t.get(K);if(vt===void 0)continue;let yt=vt.buffer,O=vt.type,J=vt.bytesPerElement,ft=O===i.INT||O===i.UNSIGNED_INT||K.gpuType===ja;if(K.isInterleavedBufferAttribute){let ht=K.data,N=ht.stride,X=K.offset;if(ht.isInstancedInterleavedBuffer){for(let j=0;j<z.locationSize;j++)p(z.location+j,ht.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let j=0;j<z.locationSize;j++)m(z.location+j);i.bindBuffer(i.ARRAY_BUFFER,yt);for(let j=0;j<z.locationSize;j++)M(z.location+j,rt/z.locationSize,O,it,N*J,(X+rt/z.locationSize*j)*J,ft)}else{if(K.isInstancedBufferAttribute){for(let ht=0;ht<z.locationSize;ht++)p(z.location+ht,K.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ht=0;ht<z.locationSize;ht++)m(z.location+ht);i.bindBuffer(i.ARRAY_BUFFER,yt);for(let ht=0;ht<z.locationSize;ht++)M(z.location+ht,rt/z.locationSize,O,it,rt*J,rt/z.locationSize*ht*J,ft)}}else if(U!==void 0){let it=U[Z];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(z.location,it);break;case 3:i.vertexAttrib3fv(z.location,it);break;case 4:i.vertexAttrib4fv(z.location,it);break;default:i.vertexAttrib1fv(z.location,it)}}}}b()}function R(){L();for(let y in n){let w=n[y];for(let P in w){let D=w[P];for(let B in D)c(D[B].object),delete D[B];delete w[P]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;let w=n[y.id];for(let P in w){let D=w[P];for(let B in D)c(D[B].object),delete D[B];delete w[P]}delete n[y.id]}function C(y){for(let w in n){let P=n[w];if(P[y.id]===void 0)continue;let D=P[y.id];for(let B in D)c(D[B].object),delete D[B];delete P[y.id]}}function L(){v(),o=!0,r!==s&&(r=s,u(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:v,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function Cp(i,t,e){let n;function s(u){n=u}function r(u,c){i.drawArrays(n,u,c),e.update(c,n,1)}function o(u,c,h){h!==0&&(i.drawArraysInstanced(n,u,c,h),e.update(c,n,h))}function a(u,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,c,0,h);let f=0;for(let g=0;g<h;g++)f+=c[g];e.update(f,n,1)}function l(u,c,h,d){if(h===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<u.length;g++)o(u[g],c[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,u,0,c,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=c[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Rp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==hn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let L=C===Ps&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Nn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ln&&!L)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",c=l(u);c!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);let h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:R,maxSamples:T}}function Pp(i){let t=this,e=null,n=0,s=!1,r=!1,o=new In,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=c(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?c(null):u();else{let b=r?0:n,M=b*4,_=p.clippingState||null;l.value=_,_=c(g,d,M,f);for(let R=0;R!==M;++R)_[R]=e[R];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function u(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(h,d,f,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=f;M!==x;++M,_+=4)o.copy(h[M]).applyMatrix4(b,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Ip(i){let t=new WeakMap;function e(o,a){return a===zo?o.mapping=Ki:a===Bo&&(o.mapping=ji),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===zo||a===Bo)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let u=new ya(l.height);return u.fromEquirectangularTexture(i,o),t.set(o,u),o.addEventListener("dispose",s),e(u.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ma=class extends br{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Xi=4,ol=[.125,.215,.35,.446,.526,.582],_i=20,yo=new Ma,al=new oe,Mo=null,bo=0,So=0,wo=!1,gi=(1+Math.sqrt(5))/2,Wi=1/gi,cl=[new H(-gi,Wi,0),new H(gi,Wi,0),new H(-Wi,0,gi),new H(Wi,0,gi),new H(0,gi,-Wi),new H(0,gi,Wi),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Er=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Mo=this._renderer.getRenderTarget(),bo=this._renderer.getActiveCubeFace(),So=this._renderer.getActiveMipmapLevel(),wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ul(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Mo,bo,So),this._renderer.xr.enabled=wo,t.scissorTest=!1,sr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ki||t.mapping===ji?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Mo=this._renderer.getRenderTarget(),bo=this._renderer.getActiveCubeFace(),So=this._renderer.getActiveMipmapLevel(),wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ze,minFilter:Ze,generateMipmaps:!1,type:Ps,format:hn,colorSpace:as,depthBuffer:!1},s=ll(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ll(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lp(r)),this._blurMaterial=Dp(r,t,e)}return s}_compileMaterial(t){let e=new Te(this._lodPlanes[0],t);this._renderer.compile(e,yo)}_sceneToCubeUV(t,e,n,s){let a=new Re(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,d=c.toneMapping;c.getClearColor(al),c.toneMapping=Kn,c.autoClear=!1;let f=new _r({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),g=new Te(new Rs,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(al),x=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(u[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,u[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,u[p]));let M=this._cubeSize;sr(s,b*M,p>2?M:0,M,M),c.setRenderTarget(s),x&&c.render(g,a),c.render(t,a)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=d,c.autoClear=h,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ki||t.mapping===ji;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ul()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hl());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Te(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;sr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,yo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=cl[(s-r-1)%cl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,h=new Te(this._lodPlanes[s],u),d=u.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*_i-1),x=r/g,m=isFinite(r)?1+Math.floor(c*x):_i;m>_i&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_i}`);let p=[],b=0;for(let C=0;C<_i;++C){let L=C/x,v=Math.exp(-L*L/2);p.push(v),C===0?b+=v:C<m&&(b+=2*v)}for(let C=0;C<p.length;C++)p[C]=p[C]/b;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;let _=this._sizeLods[s],R=3*_*(s>M-Xi?s-M+Xi:0),T=4*(this._cubeSize-_);sr(e,R,T,3*_,2*_),l.setRenderTarget(e),l.render(h,yo)}};function Lp(i){let t=[],e=[],n=[],s=i,r=i-Xi+1+ol.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Xi?l=ol[o-i+Xi-1]:o===0&&(l=0),n.push(l);let u=1/(a-2),c=-u,h=1+u,d=[c,c,h,c,h,h,c,c,h,h,c,h],f=6,g=6,x=3,m=2,p=1,b=new Float32Array(x*g*f),M=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let T=0;T<f;T++){let C=T%3*2/3-1,L=T>2?0:-1,v=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];b.set(v,x*g*T),M.set(d,m*g*T);let y=[T,T,T,T,T,T];_.set(y,p*g*T)}let R=new Oe;R.setAttribute("position",new ye(b,x)),R.setAttribute("uv",new ye(M,m)),R.setAttribute("faceIndex",new ye(_,p)),t.push(R),s>Xi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ll(i,t,e){let n=new Fn(i,t,e);return n.texture.mapping=Nr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Dp(i,t,e){let n=new Float32Array(_i),s=new H(0,1,0);return new Pe({name:"SphericalGaussianBlur",defines:{n:_i,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sc(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function hl(){return new Pe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sc(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function ul(){return new Pe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function sc(){return`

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
	`}function Up(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,u=l===zo||l===Bo,c=l===Ki||l===ji;if(u||c){let h=t.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Er(i)),h=u?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return u&&f&&f.height>0||c&&f&&s(f)?(e===null&&(e=new Er(i)),h=u?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,u=6;for(let c=0;c<u;c++)a[c]!==void 0&&l++;return l===u}function r(a){let l=a.target;l.removeEventListener("dispose",r);let u=t.get(l);u!==void 0&&(t.delete(l),u.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Np(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ms("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Fp(i,t,e,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(h){let d=h.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let f=h.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],i.ARRAY_BUFFER)}}function u(h){let d=[],f=h.index,g=h.attributes.position,x=0;if(f!==null){let b=f.array;x=f.version;for(let M=0,_=b.length;M<_;M+=3){let R=b[M+0],T=b[M+1],C=b[M+2];d.push(R,T,T,C,C,R)}}else if(g!==void 0){let b=g.array;x=g.version;for(let M=0,_=b.length/3-1;M<_;M+=3){let R=M+0,T=M+1,C=M+2;d.push(R,T,T,C,C,R)}}else return;let m=new(Zl(d)?Mr:yr)(d,1);m.version=x;let p=r.get(h);p&&t.remove(p),r.set(h,m)}function c(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&u(h)}else u(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:c}}function Op(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function u(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function c(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function h(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)u(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*x[b];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=h}function zp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Bp(i,t,e){let n=new WeakMap,s=new ge;function r(o,a,l){let u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,d=n.get(a);if(d===void 0||d.count!==h){let v=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let _=a.attributes.position.count*M,R=1;_>t.maxTextureSize&&(R=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*R*4*h),C=new xr(T,_,R,h);C.type=Ln,C.needsUpdate=!0;let L=M*4;for(let y=0;y<h;y++){let w=m[y],P=p[y],D=b[y],B=_*R*4*y;for(let Y=0;Y<w.count;Y++){let U=Y*L;f===!0&&(s.fromBufferAttribute(w,Y),T[B+U+0]=s.x,T[B+U+1]=s.y,T[B+U+2]=s.z,T[B+U+3]=0),g===!0&&(s.fromBufferAttribute(P,Y),T[B+U+4]=s.x,T[B+U+5]=s.y,T[B+U+6]=s.z,T[B+U+7]=0),x===!0&&(s.fromBufferAttribute(D,Y),T[B+U+8]=s.x,T[B+U+9]=s.y,T[B+U+10]=s.z,T[B+U+11]=D.itemSize===4?s.w:1)}}d={count:h,texture:C,size:new Xt(_,R)},n.set(a,d),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<u.length;x++)f+=u[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function kp(i,t,e,n){let s=new WeakMap;function r(l){let u=n.render.frame,c=l.geometry,h=t.get(l,c);if(s.get(h)!==u&&(t.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return h}function o(){s=new WeakMap}function a(l){let u=l.target;u.removeEventListener("dispose",a),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:r,dispose:o}}var Ar=class extends $e{constructor(t,e,n,s,r,o,a,l,u,c=Yi){if(c!==Yi&&c!==ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===Yi&&(n=bi),n===void 0&&c===ts&&(n=Qi),super(null,s,r,o,a,l,c,n,u),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:fn,this.minFilter=l!==void 0?l:fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},jl=new $e,fl=new Ar(1,1),Ql=new xr,th=new va,eh=new Sr,dl=[],pl=[],ml=new Float32Array(16),gl=new Float32Array(9),xl=new Float32Array(4);function cs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=dl[s];if(r===void 0&&(r=new Float32Array(s),dl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Se(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Or(i,t){let e=pl[t];e===void 0&&(e=new Int32Array(t),pl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Vp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Hp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2fv(this.addr,t),Se(e,t)}}function Gp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;i.uniform3fv(this.addr,t),Se(e,t)}}function Wp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4fv(this.addr,t),Se(e,t)}}function Xp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(be(e,n))return;xl.set(n),i.uniformMatrix2fv(this.addr,!1,xl),Se(e,n)}}function qp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(be(e,n))return;gl.set(n),i.uniformMatrix3fv(this.addr,!1,gl),Se(e,n)}}function Yp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(be(e,n))return;ml.set(n),i.uniformMatrix4fv(this.addr,!1,ml),Se(e,n)}}function Zp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function $p(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2iv(this.addr,t),Se(e,t)}}function Jp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3iv(this.addr,t),Se(e,t)}}function Kp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4iv(this.addr,t),Se(e,t)}}function jp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Qp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2uiv(this.addr,t),Se(e,t)}}function tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3uiv(this.addr,t),Se(e,t)}}function em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4uiv(this.addr,t),Se(e,t)}}function nm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(fl.compareFunction=Yl,r=fl):r=jl,e.setTexture2D(t||r,s)}function im(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||th,s)}function sm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||eh,s)}function rm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ql,s)}function om(i){switch(i){case 5126:return Vp;case 35664:return Hp;case 35665:return Gp;case 35666:return Wp;case 35674:return Xp;case 35675:return qp;case 35676:return Yp;case 5124:case 35670:return Zp;case 35667:case 35671:return $p;case 35668:case 35672:return Jp;case 35669:case 35673:return Kp;case 5125:return jp;case 36294:return Qp;case 36295:return tm;case 36296:return em;case 35678:case 36198:case 36298:case 36306:case 35682:return nm;case 35679:case 36299:case 36307:return im;case 35680:case 36300:case 36308:case 36293:return sm;case 36289:case 36303:case 36311:case 36292:return rm}}function am(i,t){i.uniform1fv(this.addr,t)}function cm(i,t){let e=cs(t,this.size,2);i.uniform2fv(this.addr,e)}function lm(i,t){let e=cs(t,this.size,3);i.uniform3fv(this.addr,e)}function hm(i,t){let e=cs(t,this.size,4);i.uniform4fv(this.addr,e)}function um(i,t){let e=cs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function fm(i,t){let e=cs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function dm(i,t){let e=cs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function pm(i,t){i.uniform1iv(this.addr,t)}function mm(i,t){i.uniform2iv(this.addr,t)}function gm(i,t){i.uniform3iv(this.addr,t)}function xm(i,t){i.uniform4iv(this.addr,t)}function vm(i,t){i.uniform1uiv(this.addr,t)}function _m(i,t){i.uniform2uiv(this.addr,t)}function ym(i,t){i.uniform3uiv(this.addr,t)}function Mm(i,t){i.uniform4uiv(this.addr,t)}function bm(i,t,e){let n=this.cache,s=t.length,r=Or(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||jl,r[o])}function Sm(i,t,e){let n=this.cache,s=t.length,r=Or(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||th,r[o])}function wm(i,t,e){let n=this.cache,s=t.length,r=Or(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||eh,r[o])}function Em(i,t,e){let n=this.cache,s=t.length,r=Or(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ql,r[o])}function Am(i){switch(i){case 5126:return am;case 35664:return cm;case 35665:return lm;case 35666:return hm;case 35674:return um;case 35675:return fm;case 35676:return dm;case 5124:case 35670:return pm;case 35667:case 35671:return mm;case 35668:case 35672:return gm;case 35669:case 35673:return xm;case 5125:return vm;case 36294:return _m;case 36295:return ym;case 36296:return Mm;case 35678:case 36198:case 36298:case 36306:case 35682:return bm;case 35679:case 36299:case 36307:return Sm;case 35680:case 36300:case 36308:case 36293:return wm;case 36289:case 36303:case 36311:case 36292:return Em}}var ba=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=om(e.type)}},Sa=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Am(e.type)}},wa=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Eo=/(\w+)(\])?(\[|\.)?/g;function vl(i,t){i.seq.push(t),i.map[t.id]=t}function Tm(i,t,e){let n=i.name,s=n.length;for(Eo.lastIndex=0;;){let r=Eo.exec(n),o=Eo.lastIndex,a=r[1],l=r[2]==="]",u=r[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===s){vl(e,u===void 0?new ba(a,i,t):new Sa(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new wa(a),vl(e,h)),e=h}}}var $i=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Tm(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function _l(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Cm=37297,Rm=0;function Pm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var yl=new Kt;function Im(i){ee._getMatrix(yl,ee.workingColorSpace,i);let t=`mat3( ${yl.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case Fr:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ml(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Pm(i.getShaderSource(t),o)}else return s}function Lm(i,t){let e=Im(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Dm(i,t){let e;switch(t){case nu:e="Linear";break;case iu:e="Reinhard";break;case su:e="Cineon";break;case ru:e="ACESFilmic";break;case au:e="AgX";break;case cu:e="Neutral";break;case ou:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var rr=new H;function Um(){ee.getLuminanceCoefficients(rr);let i=rr.x.toFixed(4),t=rr.y.toFixed(4),e=rr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bs).join(`
`)}function Fm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Om(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function bs(i){return i!==""}function bl(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Sl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ea(i){return i.replace(zm,km)}var Bm=new Map;function km(i,t){let e=jt[t];if(e===void 0){let n=Bm.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ea(e)}var Vm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wl(i){return i.replace(Vm,Hm)}function Hm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function El(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Gm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Dl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Nh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pn&&(t="SHADOWMAP_TYPE_VSM"),t}function Wm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ki:case ji:t="ENVMAP_TYPE_CUBE";break;case Nr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Xm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ji:t="ENVMAP_MODE_REFRACTION";break}return t}function qm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ul:t="ENVMAP_BLENDING_MULTIPLY";break;case tu:t="ENVMAP_BLENDING_MIX";break;case eu:t="ENVMAP_BLENDING_ADD";break}return t}function Ym(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Zm(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Gm(e),u=Wm(e),c=Xm(e),h=qm(e),d=Ym(e),f=Nm(e),g=Fm(r),x=s.createProgram(),m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(bs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(bs).join(`
`),p.length>0&&(p+=`
`)):(m=[El(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bs).join(`
`),p=[El(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?jt.tonemapping_pars_fragment:"",e.toneMapping!==Kn?Dm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Lm("linearToOutputTexel",e.outputColorSpace),Um(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bs).join(`
`)),o=Ea(o),o=bl(o,e),o=Sl(o,e),a=Ea(a),a=bl(a,e),a=Sl(a,e),o=wl(o),a=wl(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=b+m+o,_=b+p+a,R=_l(s,s.VERTEX_SHADER,M),T=_l(s,s.FRAGMENT_SHADER,_);s.attachShader(x,R),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(w){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(x).trim(),D=s.getShaderInfoLog(R).trim(),B=s.getShaderInfoLog(T).trim(),Y=!0,U=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,T);else{let Z=Ml(s,R,"vertex"),z=Ml(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+P+`
`+Z+`
`+z)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(D===""||B==="")&&(U=!1);U&&(w.diagnostics={runnable:Y,programLog:P,vertexShader:{log:D,prefix:m},fragmentShader:{log:B,prefix:p}})}s.deleteShader(R),s.deleteShader(T),L=new $i(s,x),v=Om(s,x)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let v;this.getAttributes=function(){return v===void 0&&C(this),v};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,Cm)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Rm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=T,this}var $m=0,Aa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ta(t),e.set(t,n)),n}},Ta=class{constructor(t){this.id=$m++,this.code=t,this.usedTimes=0}};function Jm(i,t,e,n,s,r,o){let a=new Cs,l=new Aa,u=new Set,c=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return u.add(v),v===0?"uv":`uv${v}`}function m(v,y,w,P,D){let B=P.fog,Y=D.geometry,U=v.isMeshStandardMaterial?P.environment:null,Z=(v.isMeshStandardMaterial?e:t).get(v.envMap||U),z=Z&&Z.mapping===Nr?Z.image.height:null,K=g[v.type];v.precision!==null&&(f=s.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let it=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,rt=it!==void 0?it.length:0,vt=0;Y.morphAttributes.position!==void 0&&(vt=1),Y.morphAttributes.normal!==void 0&&(vt=2),Y.morphAttributes.color!==void 0&&(vt=3);let yt,O,J,ft;if(K){let It=vn[K];yt=It.vertexShader,O=It.fragmentShader}else yt=v.vertexShader,O=v.fragmentShader,l.update(v),J=l.getVertexShaderID(v),ft=l.getFragmentShaderID(v);let ht=i.getRenderTarget(),N=i.state.buffers.depth.getReversed(),X=D.isInstancedMesh===!0,j=D.isBatchedMesh===!0,dt=!!v.map,mt=!!v.matcap,St=!!Z,I=!!v.aoMap,_t=!!v.lightMap,at=!!v.bumpMap,At=!!v.normalMap,ct=!!v.displacementMap,zt=!!v.emissiveMap,Pt=!!v.metalnessMap,A=!!v.roughnessMap,S=v.anisotropy>0,G=v.clearcoat>0,ot=v.dispersion>0,pt=v.iridescence>0,st=v.sheen>0,Ot=v.transmission>0,lt=S&&!!v.anisotropyMap,Ut=G&&!!v.clearcoatMap,q=G&&!!v.clearcoatNormalMap,k=G&&!!v.clearcoatRoughnessMap,ut=pt&&!!v.iridescenceMap,Ct=pt&&!!v.iridescenceThicknessMap,Rt=st&&!!v.sheenColorMap,Et=st&&!!v.sheenRoughnessMap,Wt=!!v.specularMap,Vt=!!v.specularColorMap,Dt=!!v.specularIntensityMap,F=Ot&&!!v.transmissionMap,gt=Ot&&!!v.thicknessMap,$=!!v.gradientMap,et=!!v.alphaMap,Mt=v.alphaTest>0,xt=!!v.alphaHash,wt=!!v.extensions,Zt=Kn;v.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Zt=i.toneMapping);let $t={shaderID:K,shaderType:v.type,shaderName:v.name,vertexShader:yt,fragmentShader:O,defines:v.defines,customVertexShaderID:J,customFragmentShaderID:ft,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:j,batchingColor:j&&D._colorsTexture!==null,instancing:X,instancingColor:X&&D.instanceColor!==null,instancingMorph:X&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:as,alphaToCoverage:!!v.alphaToCoverage,map:dt,matcap:mt,envMap:St,envMapMode:St&&Z.mapping,envMapCubeUVHeight:z,aoMap:I,lightMap:_t,bumpMap:at,normalMap:At,displacementMap:d&&ct,emissiveMap:zt,normalMapObjectSpace:At&&v.normalMapType===du,normalMapTangentSpace:At&&v.normalMapType===fu,metalnessMap:Pt,roughnessMap:A,anisotropy:S,anisotropyMap:lt,clearcoat:G,clearcoatMap:Ut,clearcoatNormalMap:q,clearcoatRoughnessMap:k,dispersion:ot,iridescence:pt,iridescenceMap:ut,iridescenceThicknessMap:Ct,sheen:st,sheenColorMap:Rt,sheenRoughnessMap:Et,specularMap:Wt,specularColorMap:Vt,specularIntensityMap:Dt,transmission:Ot,transmissionMap:F,thicknessMap:gt,gradientMap:$,opaque:v.transparent===!1&&v.blending===qi&&v.alphaToCoverage===!1,alphaMap:et,alphaTest:Mt,alphaHash:xt,combine:v.combine,mapUv:dt&&x(v.map.channel),aoMapUv:I&&x(v.aoMap.channel),lightMapUv:_t&&x(v.lightMap.channel),bumpMapUv:at&&x(v.bumpMap.channel),normalMapUv:At&&x(v.normalMap.channel),displacementMapUv:ct&&x(v.displacementMap.channel),emissiveMapUv:zt&&x(v.emissiveMap.channel),metalnessMapUv:Pt&&x(v.metalnessMap.channel),roughnessMapUv:A&&x(v.roughnessMap.channel),anisotropyMapUv:lt&&x(v.anisotropyMap.channel),clearcoatMapUv:Ut&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:q&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Et&&x(v.sheenRoughnessMap.channel),specularMapUv:Wt&&x(v.specularMap.channel),specularColorMapUv:Vt&&x(v.specularColorMap.channel),specularIntensityMapUv:Dt&&x(v.specularIntensityMap.channel),transmissionMapUv:F&&x(v.transmissionMap.channel),thicknessMapUv:gt&&x(v.thicknessMap.channel),alphaMapUv:et&&x(v.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(At||S),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!Y.attributes.uv&&(dt||et),fog:!!B,useFog:v.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:N,skinning:D.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:vt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:Zt,decodeVideoTexture:dt&&v.map.isVideoTexture===!0&&ee.getTransfer(v.map.colorSpace)===ae,decodeVideoTextureEmissive:zt&&v.emissiveMap.isVideoTexture===!0&&ee.getTransfer(v.emissiveMap.colorSpace)===ae,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===en,flipSided:v.side===Ge,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:wt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&v.extensions.multiDraw===!0||j)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return $t.vertexUv1s=u.has(1),$t.vertexUv2s=u.has(2),$t.vertexUv3s=u.has(3),u.clear(),$t}function p(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let w in v.defines)y.push(w),y.push(v.defines[w]);return v.isRawShaderMaterial===!1&&(b(y,v),M(y,v),y.push(i.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function b(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function M(v,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),v.push(a.mask)}function _(v){let y=g[v.type],w;if(y){let P=vn[y];w=Bu.clone(P.uniforms)}else w=v.uniforms;return w}function R(v,y){let w;for(let P=0,D=c.length;P<D;P++){let B=c[P];if(B.cacheKey===y){w=B,++w.usedTimes;break}}return w===void 0&&(w=new Zm(i,y,v,r),c.push(w)),w}function T(v){if(--v.usedTimes===0){let y=c.indexOf(v);c[y]=c[c.length-1],c.pop(),v.destroy()}}function C(v){l.remove(v)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:R,releaseProgram:T,releaseShaderCache:C,programs:c,dispose:L}}function Km(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function jm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Al(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Tl(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,d,f,g,x,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),t++,p}function a(h,d,f,g,x,m){let p=o(h,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(h,d,f,g,x,m){let p=o(h,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function u(h,d){e.length>1&&e.sort(h||jm),n.length>1&&n.sort(d||Al),s.length>1&&s.sort(d||Al)}function c(){for(let h=t,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:c,sort:u}}function Qm(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Tl,i.set(n,[o])):s>=r.length?(o=new Tl,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function tg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new oe};break;case"SpotLight":e={position:new H,direction:new H,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function eg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ng=0;function ig(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function sg(i){let t=new tg,e=eg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new H);let s=new H,r=new fe,o=new fe;function a(u){let c=0,h=0,d=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,b=0,M=0,_=0,R=0,T=0,C=0;u.sort(ig);for(let v=0,y=u.length;v<y;v++){let w=u[v],P=w.color,D=w.intensity,B=w.distance,Y=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)c+=P.r*D,h+=P.g*D,d+=P.b*D;else if(w.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(w.sh.coefficients[U],D);C++}else if(w.isDirectionalLight){let U=t.get(w);if(U.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let Z=w.shadow,z=e.get(w);z.shadowIntensity=Z.intensity,z.shadowBias=Z.bias,z.shadowNormalBias=Z.normalBias,z.shadowRadius=Z.radius,z.shadowMapSize=Z.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=Y,n.directionalShadowMatrix[f]=w.shadow.matrix,b++}n.directional[f]=U,f++}else if(w.isSpotLight){let U=t.get(w);U.position.setFromMatrixPosition(w.matrixWorld),U.color.copy(P).multiplyScalar(D),U.distance=B,U.coneCos=Math.cos(w.angle),U.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),U.decay=w.decay,n.spot[x]=U;let Z=w.shadow;if(w.map&&(n.spotLightMap[R]=w.map,R++,Z.updateMatrices(w),w.castShadow&&T++),n.spotLightMatrix[x]=Z.matrix,w.castShadow){let z=e.get(w);z.shadowIntensity=Z.intensity,z.shadowBias=Z.bias,z.shadowNormalBias=Z.normalBias,z.shadowRadius=Z.radius,z.shadowMapSize=Z.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=Y,_++}x++}else if(w.isRectAreaLight){let U=t.get(w);U.color.copy(P).multiplyScalar(D),U.halfWidth.set(w.width*.5,0,0),U.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=U,m++}else if(w.isPointLight){let U=t.get(w);if(U.color.copy(w.color).multiplyScalar(w.intensity),U.distance=w.distance,U.decay=w.decay,w.castShadow){let Z=w.shadow,z=e.get(w);z.shadowIntensity=Z.intensity,z.shadowBias=Z.bias,z.shadowNormalBias=Z.normalBias,z.shadowRadius=Z.radius,z.shadowMapSize=Z.mapSize,z.shadowCameraNear=Z.camera.near,z.shadowCameraFar=Z.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=w.shadow.matrix,M++}n.point[g]=U,g++}else if(w.isHemisphereLight){let U=t.get(w);U.skyColor.copy(w.color).multiplyScalar(D),U.groundColor.copy(w.groundColor).multiplyScalar(D),n.hemi[p]=U,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=h,n.ambient[2]=d;let L=n.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==b||L.numPointShadows!==M||L.numSpotShadows!==_||L.numSpotMaps!==R||L.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,L.directionalLength=f,L.pointLength=g,L.spotLength=x,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=b,L.numPointShadows=M,L.numSpotShadows=_,L.numSpotMaps=R,L.numLightProbes=C,n.version=ng++)}function l(u,c){let h=0,d=0,f=0,g=0,x=0,m=c.matrixWorldInverse;for(let p=0,b=u.length;p<b;p++){let M=u[p];if(M.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(M.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Cl(i){let t=new sg(i),e=[],n=[];function s(c){u.camera=c,e.length=0,n.length=0}function r(c){e.push(c)}function o(c){n.push(c)}function a(){t.setup(e)}function l(c){t.setupView(e,c)}let u={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function rg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Cl(i),t.set(s,[a])):r>=o.length?(a=new Cl(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ca=class extends es{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ra=class extends es{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},og=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ag=`uniform sampler2D shadow_pass;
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
}`;function cg(i,t,e){let n=new wr,s=new Xt,r=new Xt,o=new ge,a=new Ca({depthPacking:uu}),l=new Ra,u={},c=e.maxTextureSize,h={[jn]:Ge,[Ge]:jn,[en]:en},d=new Pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:og,fragmentShader:ag}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Oe;g.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Te(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dl;let p=this.type;this.render=function(T,C,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let v=i.getRenderTarget(),y=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Jn),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=p!==Pn&&this.type===Pn,B=p===Pn&&this.type!==Pn;for(let Y=0,U=T.length;Y<U;Y++){let Z=T[Y],z=Z.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let K=z.getFrameExtents();if(s.multiply(K),r.copy(z.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/K.x),s.x=r.x*K.x,z.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/K.y),s.y=r.y*K.y,z.mapSize.y=r.y)),z.map===null||D===!0||B===!0){let rt=this.type!==Pn?{minFilter:fn,magFilter:fn}:{};z.map!==null&&z.map.dispose(),z.map=new Fn(s.x,s.y,rt),z.map.texture.name=Z.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let it=z.getViewportCount();for(let rt=0;rt<it;rt++){let vt=z.getViewport(rt);o.set(r.x*vt.x,r.y*vt.y,r.x*vt.z,r.y*vt.w),P.viewport(o),z.updateMatrices(Z,rt),n=z.getFrustum(),_(C,L,z.camera,Z,this.type)}z.isPointLightShadow!==!0&&this.type===Pn&&b(z,L),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(v,y,w)};function b(T,C){let L=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Fn(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,L,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,L,f,x,null)}function M(T,C,L,v){let y=null,w=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(w!==void 0)y=w;else if(y=L.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let P=y.uuid,D=C.uuid,B=u[P];B===void 0&&(B={},u[P]=B);let Y=B[D];Y===void 0&&(Y=y.clone(),B[D]=Y,C.addEventListener("dispose",R)),y=Y}if(y.visible=C.visible,y.wireframe=C.wireframe,v===Pn?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:h[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let P=i.properties.get(y);P.light=L}return y}function _(T,C,L,v,y){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Pn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);let D=t.update(T),B=T.material;if(Array.isArray(B)){let Y=D.groups;for(let U=0,Z=Y.length;U<Z;U++){let z=Y[U],K=B[z.materialIndex];if(K&&K.visible){let it=M(T,K,v,y);T.onBeforeShadow(i,T,C,L,D,it,z),i.renderBufferDirect(L,null,D,it,T,z),T.onAfterShadow(i,T,C,L,D,it,z)}}}else if(B.visible){let Y=M(T,B,v,y);T.onBeforeShadow(i,T,C,L,D,Y,null),i.renderBufferDirect(L,null,D,Y,T,null),T.onAfterShadow(i,T,C,L,D,Y,null)}}let P=T.children;for(let D=0,B=P.length;D<B;D++)_(P[D],C,L,v,y)}function R(T){T.target.removeEventListener("dispose",R);for(let L in u){let v=u[L],y=T.target.uuid;y in v&&(v[y].dispose(),delete v[y])}}}var lg={[Io]:Lo,[Do]:Fo,[Uo]:Oo,[Ji]:No,[Lo]:Io,[Fo]:Do,[Oo]:Uo,[No]:Ji};function hg(i,t){function e(){let F=!1,gt=new ge,$=null,et=new ge(0,0,0,0);return{setMask:function(Mt){$!==Mt&&!F&&(i.colorMask(Mt,Mt,Mt,Mt),$=Mt)},setLocked:function(Mt){F=Mt},setClear:function(Mt,xt,wt,Zt,$t){$t===!0&&(Mt*=Zt,xt*=Zt,wt*=Zt),gt.set(Mt,xt,wt,Zt),et.equals(gt)===!1&&(i.clearColor(Mt,xt,wt,Zt),et.copy(gt))},reset:function(){F=!1,$=null,et.set(-1,0,0,0)}}}function n(){let F=!1,gt=!1,$=null,et=null,Mt=null;return{setReversed:function(xt){if(gt!==xt){let wt=t.get("EXT_clip_control");gt?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT);let Zt=Mt;Mt=null,this.setClear(Zt)}gt=xt},getReversed:function(){return gt},setTest:function(xt){xt?ht(i.DEPTH_TEST):N(i.DEPTH_TEST)},setMask:function(xt){$!==xt&&!F&&(i.depthMask(xt),$=xt)},setFunc:function(xt){if(gt&&(xt=lg[xt]),et!==xt){switch(xt){case Io:i.depthFunc(i.NEVER);break;case Lo:i.depthFunc(i.ALWAYS);break;case Do:i.depthFunc(i.LESS);break;case Ji:i.depthFunc(i.LEQUAL);break;case Uo:i.depthFunc(i.EQUAL);break;case No:i.depthFunc(i.GEQUAL);break;case Fo:i.depthFunc(i.GREATER);break;case Oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=xt}},setLocked:function(xt){F=xt},setClear:function(xt){Mt!==xt&&(gt&&(xt=1-xt),i.clearDepth(xt),Mt=xt)},reset:function(){F=!1,$=null,et=null,Mt=null,gt=!1}}}function s(){let F=!1,gt=null,$=null,et=null,Mt=null,xt=null,wt=null,Zt=null,$t=null;return{setTest:function(It){F||(It?ht(i.STENCIL_TEST):N(i.STENCIL_TEST))},setMask:function(It){gt!==It&&!F&&(i.stencilMask(It),gt=It)},setFunc:function(It,te,pe){($!==It||et!==te||Mt!==pe)&&(i.stencilFunc(It,te,pe),$=It,et=te,Mt=pe)},setOp:function(It,te,pe){(xt!==It||wt!==te||Zt!==pe)&&(i.stencilOp(It,te,pe),xt=It,wt=te,Zt=pe)},setLocked:function(It){F=It},setClear:function(It){$t!==It&&(i.clearStencil(It),$t=It)},reset:function(){F=!1,gt=null,$=null,et=null,Mt=null,xt=null,wt=null,Zt=null,$t=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,u=new WeakMap,c={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,b=null,M=null,_=null,R=null,T=null,C=new oe(0,0,0),L=0,v=!1,y=null,w=null,P=null,D=null,B=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,Z=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(z)[1]),U=Z>=1):z.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),U=Z>=2);let K=null,it={},rt=i.getParameter(i.SCISSOR_BOX),vt=i.getParameter(i.VIEWPORT),yt=new ge().fromArray(rt),O=new ge().fromArray(vt);function J(F,gt,$,et){let Mt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(F,xt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let wt=0;wt<$;wt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(gt+wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return xt}let ft={};ft[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),ft[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ft[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(i.DEPTH_TEST),o.setFunc(Ji),at(!1),At(Pc),ht(i.CULL_FACE),I(Jn);function ht(F){c[F]!==!0&&(i.enable(F),c[F]=!0)}function N(F){c[F]!==!1&&(i.disable(F),c[F]=!1)}function X(F,gt){return h[F]!==gt?(i.bindFramebuffer(F,gt),h[F]=gt,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=gt),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function j(F,gt){let $=f,et=!1;if(F){$=d.get(gt),$===void 0&&($=[],d.set(gt,$));let Mt=F.textures;if($.length!==Mt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,wt=Mt.length;xt<wt;xt++)$[xt]=i.COLOR_ATTACHMENT0+xt;$.length=Mt.length,et=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,et=!0);et&&i.drawBuffers($)}function dt(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let mt={[xi]:i.FUNC_ADD,[Oh]:i.FUNC_SUBTRACT,[zh]:i.FUNC_REVERSE_SUBTRACT};mt[Bh]=i.MIN,mt[kh]=i.MAX;let St={[Vh]:i.ZERO,[Hh]:i.ONE,[Gh]:i.SRC_COLOR,[Ro]:i.SRC_ALPHA,[$h]:i.SRC_ALPHA_SATURATE,[Yh]:i.DST_COLOR,[Xh]:i.DST_ALPHA,[Wh]:i.ONE_MINUS_SRC_COLOR,[Po]:i.ONE_MINUS_SRC_ALPHA,[Zh]:i.ONE_MINUS_DST_COLOR,[qh]:i.ONE_MINUS_DST_ALPHA,[Jh]:i.CONSTANT_COLOR,[Kh]:i.ONE_MINUS_CONSTANT_COLOR,[jh]:i.CONSTANT_ALPHA,[Qh]:i.ONE_MINUS_CONSTANT_ALPHA};function I(F,gt,$,et,Mt,xt,wt,Zt,$t,It){if(F===Jn){x===!0&&(N(i.BLEND),x=!1);return}if(x===!1&&(ht(i.BLEND),x=!0),F!==Fh){if(F!==m||It!==v){if((p!==xi||_!==xi)&&(i.blendEquation(i.FUNC_ADD),p=xi,_=xi),It)switch(F){case qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ic:i.blendFunc(i.ONE,i.ONE);break;case Lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ic:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}b=null,M=null,R=null,T=null,C.set(0,0,0),L=0,m=F,v=It}return}Mt=Mt||gt,xt=xt||$,wt=wt||et,(gt!==p||Mt!==_)&&(i.blendEquationSeparate(mt[gt],mt[Mt]),p=gt,_=Mt),($!==b||et!==M||xt!==R||wt!==T)&&(i.blendFuncSeparate(St[$],St[et],St[xt],St[wt]),b=$,M=et,R=xt,T=wt),(Zt.equals(C)===!1||$t!==L)&&(i.blendColor(Zt.r,Zt.g,Zt.b,$t),C.copy(Zt),L=$t),m=F,v=!1}function _t(F,gt){F.side===en?N(i.CULL_FACE):ht(i.CULL_FACE);let $=F.side===Ge;gt&&($=!$),at($),F.blending===qi&&F.transparent===!1?I(Jn):I(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let et=F.stencilWrite;a.setTest(et),et&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),zt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):N(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(F){y!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),y=F)}function At(F){F!==Dh?(ht(i.CULL_FACE),F!==w&&(F===Pc?i.cullFace(i.BACK):F===Uh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):N(i.CULL_FACE),w=F}function ct(F){F!==P&&(U&&i.lineWidth(F),P=F)}function zt(F,gt,$){F?(ht(i.POLYGON_OFFSET_FILL),(D!==gt||B!==$)&&(i.polygonOffset(gt,$),D=gt,B=$)):N(i.POLYGON_OFFSET_FILL)}function Pt(F){F?ht(i.SCISSOR_TEST):N(i.SCISSOR_TEST)}function A(F){F===void 0&&(F=i.TEXTURE0+Y-1),K!==F&&(i.activeTexture(F),K=F)}function S(F,gt,$){$===void 0&&(K===null?$=i.TEXTURE0+Y-1:$=K);let et=it[$];et===void 0&&(et={type:void 0,texture:void 0},it[$]=et),(et.type!==F||et.texture!==gt)&&(K!==$&&(i.activeTexture($),K=$),i.bindTexture(F,gt||ft[F]),et.type=F,et.texture=gt)}function G(){let F=it[K];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ot(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ot(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ut(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function q(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function k(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ut(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ct(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Rt(F){yt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),yt.copy(F))}function Et(F){O.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),O.copy(F))}function Wt(F,gt){let $=u.get(gt);$===void 0&&($=new WeakMap,u.set(gt,$));let et=$.get(F);et===void 0&&(et=i.getUniformBlockIndex(gt,F.name),$.set(F,et))}function Vt(F,gt){let et=u.get(gt).get(F);l.get(gt)!==et&&(i.uniformBlockBinding(gt,et,F.__bindingPointIndex),l.set(gt,et))}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},K=null,it={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,b=null,M=null,_=null,R=null,T=null,C=new oe(0,0,0),L=0,v=!1,y=null,w=null,P=null,D=null,B=null,yt.set(0,0,i.canvas.width,i.canvas.height),O.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:N,bindFramebuffer:X,drawBuffers:j,useProgram:dt,setBlending:I,setMaterial:_t,setFlipSided:at,setCullFace:At,setLineWidth:ct,setPolygonOffset:zt,setScissorTest:Pt,activeTexture:A,bindTexture:S,unbindTexture:G,compressedTexImage2D:ot,compressedTexImage3D:pt,texImage2D:ut,texImage3D:Ct,updateUBOMapping:Wt,uniformBlockBinding:Vt,texStorage2D:q,texStorage3D:k,texSubImage2D:st,texSubImage3D:Ot,compressedTexSubImage2D:lt,compressedTexSubImage3D:Ut,scissor:Rt,viewport:Et,reset:Dt}}function Rl(i,t,e,n){let s=ug(n);switch(e){case kl:return i*t;case Hl:return i*t;case Gl:return i*t*2;case Wl:return i*t/s.components*s.byteLength;case ec:return i*t/s.components*s.byteLength;case Xl:return i*t*2/s.components*s.byteLength;case nc:return i*t*2/s.components*s.byteLength;case Vl:return i*t*3/s.components*s.byteLength;case hn:return i*t*4/s.components*s.byteLength;case ic:return i*t*4/s.components*s.byteLength;case cr:case lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hr:case ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Go:case Xo:return Math.max(i,16)*Math.max(t,8)/4;case Ho:case Wo:return Math.max(i,8)*Math.max(t,8)/2;case qo:case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case jo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ta:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ea:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case na:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ia:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case sa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ra:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case oa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case aa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ca:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case fr:case la:case ha:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ql:case ua:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fa:case da:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ug(i){switch(i){case Nn:case Ol:return{byteLength:1,components:1};case As:case zl:case Ps:return{byteLength:2,components:1};case Qa:case tc:return{byteLength:2,components:4};case bi:case ja:case Ln:return{byteLength:4,components:1};case Bl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function fg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Xt,c=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,S){return f?new OffscreenCanvas(A,S):mr("canvas")}function x(A,S,G){let ot=1,pt=Pt(A);if((pt.width>G||pt.height>G)&&(ot=G/Math.max(pt.width,pt.height)),ot<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let st=Math.floor(ot*pt.width),Ot=Math.floor(ot*pt.height);h===void 0&&(h=g(st,Ot));let lt=S?g(st,Ot):h;return lt.width=st,lt.height=Ot,lt.getContext("2d").drawImage(A,0,0,st,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+st+"x"+Ot+")."),lt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(A,S,G,ot,pt=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let st=S;if(S===i.RED&&(G===i.FLOAT&&(st=i.R32F),G===i.HALF_FLOAT&&(st=i.R16F),G===i.UNSIGNED_BYTE&&(st=i.R8)),S===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(st=i.R8UI),G===i.UNSIGNED_SHORT&&(st=i.R16UI),G===i.UNSIGNED_INT&&(st=i.R32UI),G===i.BYTE&&(st=i.R8I),G===i.SHORT&&(st=i.R16I),G===i.INT&&(st=i.R32I)),S===i.RG&&(G===i.FLOAT&&(st=i.RG32F),G===i.HALF_FLOAT&&(st=i.RG16F),G===i.UNSIGNED_BYTE&&(st=i.RG8)),S===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(st=i.RG8UI),G===i.UNSIGNED_SHORT&&(st=i.RG16UI),G===i.UNSIGNED_INT&&(st=i.RG32UI),G===i.BYTE&&(st=i.RG8I),G===i.SHORT&&(st=i.RG16I),G===i.INT&&(st=i.RG32I)),S===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(st=i.RGB8UI),G===i.UNSIGNED_SHORT&&(st=i.RGB16UI),G===i.UNSIGNED_INT&&(st=i.RGB32UI),G===i.BYTE&&(st=i.RGB8I),G===i.SHORT&&(st=i.RGB16I),G===i.INT&&(st=i.RGB32I)),S===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),G===i.UNSIGNED_INT&&(st=i.RGBA32UI),G===i.BYTE&&(st=i.RGBA8I),G===i.SHORT&&(st=i.RGBA16I),G===i.INT&&(st=i.RGBA32I)),S===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),S===i.RGBA){let Ot=pt?Fr:ee.getTransfer(ot);G===i.FLOAT&&(st=i.RGBA32F),G===i.HALF_FLOAT&&(st=i.RGBA16F),G===i.UNSIGNED_BYTE&&(st=Ot===ae?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function _(A,S){let G;return A?S===null||S===bi||S===Qi?G=i.DEPTH24_STENCIL8:S===Ln?G=i.DEPTH32F_STENCIL8:S===As&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===bi||S===Qi?G=i.DEPTH_COMPONENT24:S===Ln?G=i.DEPTH_COMPONENT32F:S===As&&(G=i.DEPTH_COMPONENT16),G}function R(A,S){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==fn&&A.minFilter!==Ze?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function T(A){let S=A.target;S.removeEventListener("dispose",T),L(S),S.isVideoTexture&&c.delete(S)}function C(A){let S=A.target;S.removeEventListener("dispose",C),y(S)}function L(A){let S=n.get(A);if(S.__webglInit===void 0)return;let G=A.source,ot=d.get(G);if(ot){let pt=ot[S.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&v(A),Object.keys(ot).length===0&&d.delete(G)}n.remove(A)}function v(A){let S=n.get(A);i.deleteTexture(S.__webglTexture);let G=A.source,ot=d.get(G);delete ot[S.__cacheKey],o.memory.textures--}function y(A){let S=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(S.__webglFramebuffer[ot]))for(let pt=0;pt<S.__webglFramebuffer[ot].length;pt++)i.deleteFramebuffer(S.__webglFramebuffer[ot][pt]);else i.deleteFramebuffer(S.__webglFramebuffer[ot]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ot])}else{if(Array.isArray(S.__webglFramebuffer))for(let ot=0;ot<S.__webglFramebuffer.length;ot++)i.deleteFramebuffer(S.__webglFramebuffer[ot]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ot=0;ot<S.__webglColorRenderbuffer.length;ot++)S.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ot]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let G=A.textures;for(let ot=0,pt=G.length;ot<pt;ot++){let st=n.get(G[ot]);st.__webglTexture&&(i.deleteTexture(st.__webglTexture),o.memory.textures--),n.remove(G[ot])}n.remove(A)}let w=0;function P(){w=0}function D(){let A=w;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),w+=1,A}function B(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function Y(A,S){let G=n.get(A);if(A.isVideoTexture&&ct(A),A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){let ot=A.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(G,A,S);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+S)}function U(A,S){let G=n.get(A);if(A.version>0&&G.__version!==A.version){O(G,A,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+S)}function Z(A,S){let G=n.get(A);if(A.version>0&&G.__version!==A.version){O(G,A,S);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+S)}function z(A,S){let G=n.get(A);if(A.version>0&&G.__version!==A.version){J(G,A,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+S)}let K={[ko]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[Vo]:i.MIRRORED_REPEAT},it={[fn]:i.NEAREST,[lu]:i.NEAREST_MIPMAP_NEAREST,[Bs]:i.NEAREST_MIPMAP_LINEAR,[Ze]:i.LINEAR,[$r]:i.LINEAR_MIPMAP_NEAREST,[Mi]:i.LINEAR_MIPMAP_LINEAR},rt={[pu]:i.NEVER,[yu]:i.ALWAYS,[mu]:i.LESS,[Yl]:i.LEQUAL,[gu]:i.EQUAL,[_u]:i.GEQUAL,[xu]:i.GREATER,[vu]:i.NOTEQUAL};function vt(A,S){if(S.type===Ln&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Ze||S.magFilter===$r||S.magFilter===Bs||S.magFilter===Mi||S.minFilter===Ze||S.minFilter===$r||S.minFilter===Bs||S.minFilter===Mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,K[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,K[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,K[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,it[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,it[S.minFilter]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,rt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===fn||S.minFilter!==Bs&&S.minFilter!==Mi||S.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function yt(A,S){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",T));let ot=S.source,pt=d.get(ot);pt===void 0&&(pt={},d.set(ot,pt));let st=B(S);if(st!==A.__cacheKey){pt[st]===void 0&&(pt[st]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),pt[st].usedTimes++;let Ot=pt[A.__cacheKey];Ot!==void 0&&(pt[A.__cacheKey].usedTimes--,Ot.usedTimes===0&&v(S)),A.__cacheKey=st,A.__webglTexture=pt[st].texture}return G}function O(A,S,G){let ot=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ot=i.TEXTURE_3D);let pt=yt(A,S),st=S.source;e.bindTexture(ot,A.__webglTexture,i.TEXTURE0+G);let Ot=n.get(st);if(st.version!==Ot.__version||pt===!0){e.activeTexture(i.TEXTURE0+G);let lt=ee.getPrimaries(ee.workingColorSpace),Ut=S.colorSpace===$n?null:ee.getPrimaries(S.colorSpace),q=S.colorSpace===$n||lt===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let k=x(S.image,!1,s.maxTextureSize);k=zt(S,k);let ut=r.convert(S.format,S.colorSpace),Ct=r.convert(S.type),Rt=M(S.internalFormat,ut,Ct,S.colorSpace,S.isVideoTexture);vt(ot,S);let Et,Wt=S.mipmaps,Vt=S.isVideoTexture!==!0,Dt=Ot.__version===void 0||pt===!0,F=st.dataReady,gt=R(S,k);if(S.isDepthTexture)Rt=_(S.format===ts,S.type),Dt&&(Vt?e.texStorage2D(i.TEXTURE_2D,1,Rt,k.width,k.height):e.texImage2D(i.TEXTURE_2D,0,Rt,k.width,k.height,0,ut,Ct,null));else if(S.isDataTexture)if(Wt.length>0){Vt&&Dt&&e.texStorage2D(i.TEXTURE_2D,gt,Rt,Wt[0].width,Wt[0].height);for(let $=0,et=Wt.length;$<et;$++)Et=Wt[$],Vt?F&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Et.width,Et.height,ut,Ct,Et.data):e.texImage2D(i.TEXTURE_2D,$,Rt,Et.width,Et.height,0,ut,Ct,Et.data);S.generateMipmaps=!1}else Vt?(Dt&&e.texStorage2D(i.TEXTURE_2D,gt,Rt,k.width,k.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,k.width,k.height,ut,Ct,k.data)):e.texImage2D(i.TEXTURE_2D,0,Rt,k.width,k.height,0,ut,Ct,k.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Vt&&Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Rt,Wt[0].width,Wt[0].height,k.depth);for(let $=0,et=Wt.length;$<et;$++)if(Et=Wt[$],S.format!==hn)if(ut!==null)if(Vt){if(F)if(S.layerUpdates.size>0){let Mt=Rl(Et.width,Et.height,S.format,S.type);for(let xt of S.layerUpdates){let wt=Et.data.subarray(xt*Mt/Et.data.BYTES_PER_ELEMENT,(xt+1)*Mt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,xt,Et.width,Et.height,1,ut,wt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Et.width,Et.height,k.depth,ut,Et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Rt,Et.width,Et.height,k.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Et.width,Et.height,k.depth,ut,Ct,Et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,Rt,Et.width,Et.height,k.depth,0,ut,Ct,Et.data)}else{Vt&&Dt&&e.texStorage2D(i.TEXTURE_2D,gt,Rt,Wt[0].width,Wt[0].height);for(let $=0,et=Wt.length;$<et;$++)Et=Wt[$],S.format!==hn?ut!==null?Vt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,Et.width,Et.height,ut,Et.data):e.compressedTexImage2D(i.TEXTURE_2D,$,Rt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?F&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Et.width,Et.height,ut,Ct,Et.data):e.texImage2D(i.TEXTURE_2D,$,Rt,Et.width,Et.height,0,ut,Ct,Et.data)}else if(S.isDataArrayTexture)if(Vt){if(Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Rt,k.width,k.height,k.depth),F)if(S.layerUpdates.size>0){let $=Rl(k.width,k.height,S.format,S.type);for(let et of S.layerUpdates){let Mt=k.data.subarray(et*$/k.data.BYTES_PER_ELEMENT,(et+1)*$/k.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,k.width,k.height,1,ut,Ct,Mt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,ut,Ct,k.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Rt,k.width,k.height,k.depth,0,ut,Ct,k.data);else if(S.isData3DTexture)Vt?(Dt&&e.texStorage3D(i.TEXTURE_3D,gt,Rt,k.width,k.height,k.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,ut,Ct,k.data)):e.texImage3D(i.TEXTURE_3D,0,Rt,k.width,k.height,k.depth,0,ut,Ct,k.data);else if(S.isFramebufferTexture){if(Dt)if(Vt)e.texStorage2D(i.TEXTURE_2D,gt,Rt,k.width,k.height);else{let $=k.width,et=k.height;for(let Mt=0;Mt<gt;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,Rt,$,et,0,ut,Ct,null),$>>=1,et>>=1}}else if(Wt.length>0){if(Vt&&Dt){let $=Pt(Wt[0]);e.texStorage2D(i.TEXTURE_2D,gt,Rt,$.width,$.height)}for(let $=0,et=Wt.length;$<et;$++)Et=Wt[$],Vt?F&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,ut,Ct,Et):e.texImage2D(i.TEXTURE_2D,$,Rt,ut,Ct,Et);S.generateMipmaps=!1}else if(Vt){if(Dt){let $=Pt(k);e.texStorage2D(i.TEXTURE_2D,gt,Rt,$.width,$.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,Ct,k)}else e.texImage2D(i.TEXTURE_2D,0,Rt,ut,Ct,k);m(S)&&p(ot),Ot.__version=st.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function J(A,S,G){if(S.image.length!==6)return;let ot=yt(A,S),pt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+G);let st=n.get(pt);if(pt.version!==st.__version||ot===!0){e.activeTexture(i.TEXTURE0+G);let Ot=ee.getPrimaries(ee.workingColorSpace),lt=S.colorSpace===$n?null:ee.getPrimaries(S.colorSpace),Ut=S.colorSpace===$n||Ot===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let q=S.isCompressedTexture||S.image[0].isCompressedTexture,k=S.image[0]&&S.image[0].isDataTexture,ut=[];for(let et=0;et<6;et++)!q&&!k?ut[et]=x(S.image[et],!0,s.maxCubemapSize):ut[et]=k?S.image[et].image:S.image[et],ut[et]=zt(S,ut[et]);let Ct=ut[0],Rt=r.convert(S.format,S.colorSpace),Et=r.convert(S.type),Wt=M(S.internalFormat,Rt,Et,S.colorSpace),Vt=S.isVideoTexture!==!0,Dt=st.__version===void 0||ot===!0,F=pt.dataReady,gt=R(S,Ct);vt(i.TEXTURE_CUBE_MAP,S);let $;if(q){Vt&&Dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Wt,Ct.width,Ct.height);for(let et=0;et<6;et++){$=ut[et].mipmaps;for(let Mt=0;Mt<$.length;Mt++){let xt=$[Mt];S.format!==hn?Rt!==null?Vt?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,0,0,xt.width,xt.height,Rt,xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,Wt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,0,0,xt.width,xt.height,Rt,Et,xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,Wt,xt.width,xt.height,0,Rt,Et,xt.data)}}}else{if($=S.mipmaps,Vt&&Dt){$.length>0&&gt++;let et=Pt(ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Wt,et.width,et.height)}for(let et=0;et<6;et++)if(k){Vt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,ut[et].width,ut[et].height,Rt,Et,ut[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Wt,ut[et].width,ut[et].height,0,Rt,Et,ut[et].data);for(let Mt=0;Mt<$.length;Mt++){let wt=$[Mt].image[et].image;Vt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,0,0,wt.width,wt.height,Rt,Et,wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,Wt,wt.width,wt.height,0,Rt,Et,wt.data)}}else{Vt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Rt,Et,ut[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Wt,Rt,Et,ut[et]);for(let Mt=0;Mt<$.length;Mt++){let xt=$[Mt];Vt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,0,0,Rt,Et,xt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,Wt,Rt,Et,xt.image[et])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),st.__version=pt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function ft(A,S,G,ot,pt,st){let Ot=r.convert(G.format,G.colorSpace),lt=r.convert(G.type),Ut=M(G.internalFormat,Ot,lt,G.colorSpace),q=n.get(S),k=n.get(G);if(k.__renderTarget=S,!q.__hasExternalTextures){let ut=Math.max(1,S.width>>st),Ct=Math.max(1,S.height>>st);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,st,Ut,ut,Ct,S.depth,0,Ot,lt,null):e.texImage2D(pt,st,Ut,ut,Ct,0,Ot,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),At(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,pt,k.__webglTexture,0,at(S)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,pt,k.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(A,S,G){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){let ot=S.depthTexture,pt=ot&&ot.isDepthTexture?ot.type:null,st=_(S.stencilBuffer,pt),Ot=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=at(S);At(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,st,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,st,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,st,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ot,i.RENDERBUFFER,A)}else{let ot=S.textures;for(let pt=0;pt<ot.length;pt++){let st=ot[pt],Ot=r.convert(st.format,st.colorSpace),lt=r.convert(st.type),Ut=M(st.internalFormat,Ot,lt,st.colorSpace),q=at(S);G&&At(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,q,Ut,S.width,S.height):At(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,q,Ut,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ut,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function N(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ot=n.get(S.depthTexture);ot.__renderTarget=S,(!ot.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Y(S.depthTexture,0);let pt=ot.__webglTexture,st=at(S);if(S.depthTexture.format===Yi)At(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0);else if(S.depthTexture.format===ts)At(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0);else throw new Error("Unknown depthTexture format")}function X(A){let S=n.get(A),G=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let ot=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ot){let pt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ot.removeEventListener("dispose",pt)};ot.addEventListener("dispose",pt),S.__depthDisposeCallback=pt}S.__boundDepthTexture=ot}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");N(S.__webglFramebuffer,A)}else if(G){S.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ot]),S.__webglDepthbuffer[ot]===void 0)S.__webglDepthbuffer[ot]=i.createRenderbuffer(),ht(S.__webglDepthbuffer[ot],A,!1);else{let pt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=S.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,st)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ht(S.__webglDepthbuffer,A,!1);else{let ot=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function j(A,S,G){let ot=n.get(A);S!==void 0&&ft(ot.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&X(A)}function dt(A){let S=A.texture,G=n.get(A),ot=n.get(S);A.addEventListener("dispose",C);let pt=A.textures,st=A.isWebGLCubeRenderTarget===!0,Ot=pt.length>1;if(Ot||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=S.version,o.memory.textures++),st){G.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[lt]=[];for(let Ut=0;Ut<S.mipmaps.length;Ut++)G.__webglFramebuffer[lt][Ut]=i.createFramebuffer()}else G.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let lt=0;lt<S.mipmaps.length;lt++)G.__webglFramebuffer[lt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Ot)for(let lt=0,Ut=pt.length;lt<Ut;lt++){let q=n.get(pt[lt]);q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&At(A)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let lt=0;lt<pt.length;lt++){let Ut=pt[lt];G.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[lt]);let q=r.convert(Ut.format,Ut.colorSpace),k=r.convert(Ut.type),ut=M(Ut.internalFormat,q,k,Ut.colorSpace,A.isXRRenderTarget===!0),Ct=at(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,ut,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,G.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(G.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),vt(i.TEXTURE_CUBE_MAP,S);for(let lt=0;lt<6;lt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ut=0;Ut<S.mipmaps.length;Ut++)ft(G.__webglFramebuffer[lt][Ut],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ut);else ft(G.__webglFramebuffer[lt],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let lt=0,Ut=pt.length;lt<Ut;lt++){let q=pt[lt],k=n.get(q);e.bindTexture(i.TEXTURE_2D,k.__webglTexture),vt(i.TEXTURE_2D,q),ft(G.__webglFramebuffer,A,q,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,0),m(q)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(lt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,ot.__webglTexture),vt(lt,S),S.mipmaps&&S.mipmaps.length>0)for(let Ut=0;Ut<S.mipmaps.length;Ut++)ft(G.__webglFramebuffer[Ut],A,S,i.COLOR_ATTACHMENT0,lt,Ut);else ft(G.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,lt,0);m(S)&&p(lt),e.unbindTexture()}A.depthBuffer&&X(A)}function mt(A){let S=A.textures;for(let G=0,ot=S.length;G<ot;G++){let pt=S[G];if(m(pt)){let st=b(A),Ot=n.get(pt).__webglTexture;e.bindTexture(st,Ot),p(st),e.unbindTexture()}}}let St=[],I=[];function _t(A){if(A.samples>0){if(At(A)===!1){let S=A.textures,G=A.width,ot=A.height,pt=i.COLOR_BUFFER_BIT,st=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=n.get(A),lt=S.length>1;if(lt)for(let Ut=0;Ut<S.length;Ut++)e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Ut=0;Ut<S.length;Ut++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Ut]);let q=n.get(S[Ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,q,0)}i.blitFramebuffer(0,0,G,ot,0,0,G,ot,pt,i.NEAREST),l===!0&&(St.length=0,I.length=0,St.push(i.COLOR_ATTACHMENT0+Ut),A.depthBuffer&&A.resolveDepthBuffer===!1&&(St.push(st),I.push(st),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,St))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let Ut=0;Ut<S.length;Ut++){e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Ut]);let q=n.get(S[Ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,q,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function at(A){return Math.min(s.maxSamples,A.samples)}function At(A){let S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ct(A){let S=o.render.frame;c.get(A)!==S&&(c.set(A,S),A.update())}function zt(A,S){let G=A.colorSpace,ot=A.format,pt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==as&&G!==$n&&(ee.getTransfer(G)===ae?(ot!==hn||pt!==Nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function Pt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(u.width=A.naturalWidth||A.width,u.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(u.width=A.displayWidth,u.height=A.displayHeight):(u.width=A.width,u.height=A.height),u}this.allocateTextureUnit=D,this.resetTextureUnits=P,this.setTexture2D=Y,this.setTexture2DArray=U,this.setTexture3D=Z,this.setTextureCube=z,this.rebindTextures=j,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=X,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=At}function dg(i,t){function e(n,s=$n){let r,o=ee.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===Qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ol)return i.BYTE;if(n===zl)return i.SHORT;if(n===As)return i.UNSIGNED_SHORT;if(n===ja)return i.INT;if(n===bi)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===Ps)return i.HALF_FLOAT;if(n===kl)return i.ALPHA;if(n===Vl)return i.RGB;if(n===hn)return i.RGBA;if(n===Hl)return i.LUMINANCE;if(n===Gl)return i.LUMINANCE_ALPHA;if(n===Yi)return i.DEPTH_COMPONENT;if(n===ts)return i.DEPTH_STENCIL;if(n===Wl)return i.RED;if(n===ec)return i.RED_INTEGER;if(n===Xl)return i.RG;if(n===nc)return i.RG_INTEGER;if(n===ic)return i.RGBA_INTEGER;if(n===cr||n===lr||n===hr||n===ur)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ho||n===Go||n===Wo||n===Xo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ho)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qo||n===Yo||n===Zo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qo||n===Yo)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$o||n===Jo||n===Ko||n===jo||n===Qo||n===ta||n===ea||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===ca)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$o)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ko)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ta)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ea)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===na)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ia)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ra)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===aa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ca)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fr||n===la||n===ha)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fr)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===la)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ha)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ql||n===ua||n===fa||n===da)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ua)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===da)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Pa=class extends Re{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},un=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},pg={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(u,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],d=c.position.distanceTo(h.position),f=.02,g=.005;u.inputState.pinching&&d>f+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&d<=f-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new un;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},mg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gg=`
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

}`,Ia=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new $e,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Pe({vertexShader:mg,fragmentShader:gg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new is(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},La=class extends Qn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,u=null,c=null,h=null,d=null,f=null,g=null,x=new Ia,m=e.getContextAttributes(),p=null,b=null,M=[],_=[],R=new Xt,T=null,C=new Re;C.viewport=new ge;let L=new Re;L.viewport=new ge;let v=[C,L],y=new Pa,w=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let J=M[O];return J===void 0&&(J=new Ss,M[O]=J),J.getTargetRaySpace()},this.getControllerGrip=function(O){let J=M[O];return J===void 0&&(J=new Ss,M[O]=J),J.getGripSpace()},this.getHand=function(O){let J=M[O];return J===void 0&&(J=new Ss,M[O]=J),J.getHandSpace()};function D(O){let J=_.indexOf(O.inputSource);if(J===-1)return;let ft=M[J];ft!==void 0&&(ft.update(O.inputSource,O.frame,u||o),ft.dispatchEvent({type:O.type,data:O.inputSource}))}function B(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Y);for(let O=0;O<M.length;O++){let J=_[O];J!==null&&(_[O]=null,M[O].disconnect(J))}w=null,P=null,x.reset(),t.setRenderTarget(p),f=null,d=null,h=null,s=null,b=null,yt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(O){u=O},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){let J={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Fn(f.framebufferWidth,f.framebufferHeight,{format:hn,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let J=null,ft=null,ht=null;m.depth&&(ht=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=m.stencil?ts:Yi,ft=m.stencil?Qi:bi);let N={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};h=new XRWebGLBinding(s,e),d=h.createProjectionLayer(N),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new Fn(d.textureWidth,d.textureHeight,{format:hn,type:Nn,depthTexture:new Ar(d.textureWidth,d.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await s.requestReferenceSpace(a),yt.setContext(s),yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Y(O){for(let J=0;J<O.removed.length;J++){let ft=O.removed[J],ht=_.indexOf(ft);ht>=0&&(_[ht]=null,M[ht].disconnect(ft))}for(let J=0;J<O.added.length;J++){let ft=O.added[J],ht=_.indexOf(ft);if(ht===-1){for(let X=0;X<M.length;X++)if(X>=_.length){_.push(ft),ht=X;break}else if(_[X]===null){_[X]=ft,ht=X;break}if(ht===-1)break}let N=M[ht];N&&N.connect(ft)}}let U=new H,Z=new H;function z(O,J,ft){U.setFromMatrixPosition(J.matrixWorld),Z.setFromMatrixPosition(ft.matrixWorld);let ht=U.distanceTo(Z),N=J.projectionMatrix.elements,X=ft.projectionMatrix.elements,j=N[14]/(N[10]-1),dt=N[14]/(N[10]+1),mt=(N[9]+1)/N[5],St=(N[9]-1)/N[5],I=(N[8]-1)/N[0],_t=(X[8]+1)/X[0],at=j*I,At=j*_t,ct=ht/(-I+_t),zt=ct*-I;if(J.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(zt),O.translateZ(ct),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),N[10]===-1)O.projectionMatrix.copy(J.projectionMatrix),O.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let Pt=j+ct,A=dt+ct,S=at-zt,G=At+(ht-zt),ot=mt*dt/A*Pt,pt=St*dt/A*Pt;O.projectionMatrix.makePerspective(S,G,ot,pt,Pt,A),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function K(O,J){J===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(J.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let J=O.near,ft=O.far;x.texture!==null&&(x.depthNear>0&&(J=x.depthNear),x.depthFar>0&&(ft=x.depthFar)),y.near=L.near=C.near=J,y.far=L.far=C.far=ft,(w!==y.near||P!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),w=y.near,P=y.far),C.layers.mask=O.layers.mask|2,L.layers.mask=O.layers.mask|4,y.layers.mask=C.layers.mask|L.layers.mask;let ht=O.parent,N=y.cameras;K(y,ht);for(let X=0;X<N.length;X++)K(N[X],ht);N.length===2?z(y,C,L):y.projectionMatrix.copy(C.projectionMatrix),it(O,y,ht)};function it(O,J,ft){ft===null?O.matrix.copy(J.matrixWorld):(O.matrix.copy(ft.matrixWorld),O.matrix.invert(),O.matrix.multiply(J.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(J.projectionMatrix),O.projectionMatrixInverse.copy(J.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=ma*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(O){l=O,d!==null&&(d.fixedFoveation=O),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=O)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let rt=null;function vt(O,J){if(c=J.getViewerPose(u||o),g=J,c!==null){let ft=c.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let ht=!1;ft.length!==y.cameras.length&&(y.cameras.length=0,ht=!0);for(let X=0;X<ft.length;X++){let j=ft[X],dt=null;if(f!==null)dt=f.getViewport(j);else{let St=h.getViewSubImage(d,j);dt=St.viewport,X===0&&(t.setRenderTargetTextures(b,St.colorTexture,d.ignoreDepthValues?void 0:St.depthStencilTexture),t.setRenderTarget(b))}let mt=v[X];mt===void 0&&(mt=new Re,mt.layers.enable(X),mt.viewport=new ge,v[X]=mt),mt.matrix.fromArray(j.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(j.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(dt.x,dt.y,dt.width,dt.height),X===0&&(y.matrix.copy(mt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ht===!0&&y.cameras.push(mt)}let N=s.enabledFeatures;if(N&&N.includes("depth-sensing")){let X=h.getDepthInformation(ft[0]);X&&X.isValid&&X.texture&&x.init(t,X,s.renderState)}}for(let ft=0;ft<M.length;ft++){let ht=_[ft],N=M[ft];ht!==null&&N!==void 0&&N.update(ht,J,u||o)}rt&&rt(O,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let yt=new Kl;yt.setAnimationLoop(vt),this.setAnimationLoop=function(O){rt=O},this.dispose=function(){}}},mi=new dn,xg=new fe;function vg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Jl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),c(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,M):p.isSpriteMaterial?u(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ge&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ge&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),M=b.envMap,_=b.envMapRotation;M&&(m.envMap.value=M,mi.copy(_),mi.x*=-1,mi.y*=-1,mi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),m.envMapRotation.value.setFromMatrix4(xg.makeRotationFromEuler(mi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ge&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _g(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let _=M.program;n.uniformBlockBinding(b,_)}function u(b,M){let _=s[b.id];_===void 0&&(g(b),_=c(b),s[b.id]=_,b.addEventListener("dispose",m));let R=M.program;n.updateUBOMapping(b,R);let T=t.render.frame;r[b.id]!==T&&(d(b),r[b.id]=T)}function c(b){let M=h();b.__bindingPointIndex=M;let _=i.createBuffer(),R=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let M=s[b.id],_=b.uniforms,R=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,C=_.length;T<C;T++){let L=Array.isArray(_[T])?_[T]:[_[T]];for(let v=0,y=L.length;v<y;v++){let w=L[v];if(f(w,T,v,R)===!0){let P=w.__offset,D=Array.isArray(w.value)?w.value:[w.value],B=0;for(let Y=0;Y<D.length;Y++){let U=D[Y],Z=x(U);typeof U=="number"||typeof U=="boolean"?(w.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,P+B,w.__data)):U.isMatrix3?(w.__data[0]=U.elements[0],w.__data[1]=U.elements[1],w.__data[2]=U.elements[2],w.__data[3]=0,w.__data[4]=U.elements[3],w.__data[5]=U.elements[4],w.__data[6]=U.elements[5],w.__data[7]=0,w.__data[8]=U.elements[6],w.__data[9]=U.elements[7],w.__data[10]=U.elements[8],w.__data[11]=0):(U.toArray(w.__data,B),B+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,M,_,R){let T=b.value,C=M+"_"+_;if(R[C]===void 0)return typeof T=="number"||typeof T=="boolean"?R[C]=T:R[C]=T.clone(),!0;{let L=R[C];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return R[C]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function g(b){let M=b.uniforms,_=0,R=16;for(let C=0,L=M.length;C<L;C++){let v=Array.isArray(M[C])?M[C]:[M[C]];for(let y=0,w=v.length;y<w;y++){let P=v[y],D=Array.isArray(P.value)?P.value:[P.value];for(let B=0,Y=D.length;B<Y;B++){let U=D[B],Z=x(U),z=_%R,K=z%Z.boundary,it=z+K;_+=K,it!==0&&R-it<Z.storage&&(_+=R-it),P.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=Z.storage}}}let T=_%R;return T>0&&(_+=R-T),b.__size=_,b.__cache={},this}function x(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function m(b){let M=b.target;M.removeEventListener("dispose",m);let _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:u,dispose:p}}var ss=class{constructor(t={}){let{canvas:e=bu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=tn,this.toneMapping=Kn,this.toneMappingExposure=1;let _=this,R=!1,T=0,C=0,L=null,v=-1,y=null,w=new ge,P=new ge,D=null,B=new oe(0),Y=0,U=e.width,Z=e.height,z=1,K=null,it=null,rt=new ge(0,0,U,Z),vt=new ge(0,0,U,Z),yt=!1,O=new wr,J=!1,ft=!1,ht=new fe,N=new fe,X=new H,j=new ge,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function St(){return L===null?z:1}let I=n;function _t(E,W){return e.getContext(E,W)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ka}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),I===null){let W="webgl2";if(I=_t(W,E),I===null)throw _t(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let at,At,ct,zt,Pt,A,S,G,ot,pt,st,Ot,lt,Ut,q,k,ut,Ct,Rt,Et,Wt,Vt,Dt,F;function gt(){at=new Np(I),at.init(),Vt=new dg(I,at),At=new Rp(I,at,t,Vt),ct=new hg(I,at),At.reverseDepthBuffer&&d&&ct.buffers.depth.setReversed(!0),zt=new zp(I),Pt=new Km,A=new fg(I,at,ct,Pt,At,Vt,zt),S=new Ip(_),G=new Up(_),ot=new Wu(I),Dt=new Tp(I,ot),pt=new Fp(I,ot,zt,Dt),st=new kp(I,pt,ot,zt),Rt=new Bp(I,At,A),k=new Pp(Pt),Ot=new Jm(_,S,G,at,At,Dt,k),lt=new vg(_,Pt),Ut=new Qm,q=new rg(at),Ct=new Ap(_,S,G,ct,st,f,l),ut=new cg(_,st,At),F=new _g(I,zt,At,ct),Et=new Cp(I,at,zt),Wt=new Op(I,at,zt),zt.programs=Ot.programs,_.capabilities=At,_.extensions=at,_.properties=Pt,_.renderLists=Ut,_.shadowMap=ut,_.state=ct,_.info=zt}gt();let $=new La(_,I);this.xr=$,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=at.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=at.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(E){E!==void 0&&(z=E,this.setSize(U,Z,!1))},this.getSize=function(E){return E.set(U,Z)},this.setSize=function(E,W,tt=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=E,Z=W,e.width=Math.floor(E*z),e.height=Math.floor(W*z),tt===!0&&(e.style.width=E+"px",e.style.height=W+"px"),this.setViewport(0,0,E,W)},this.getDrawingBufferSize=function(E){return E.set(U*z,Z*z).floor()},this.setDrawingBufferSize=function(E,W,tt){U=E,Z=W,z=tt,e.width=Math.floor(E*tt),e.height=Math.floor(W*tt),this.setViewport(0,0,E,W)},this.getCurrentViewport=function(E){return E.copy(w)},this.getViewport=function(E){return E.copy(rt)},this.setViewport=function(E,W,tt,nt){E.isVector4?rt.set(E.x,E.y,E.z,E.w):rt.set(E,W,tt,nt),ct.viewport(w.copy(rt).multiplyScalar(z).round())},this.getScissor=function(E){return E.copy(vt)},this.setScissor=function(E,W,tt,nt){E.isVector4?vt.set(E.x,E.y,E.z,E.w):vt.set(E,W,tt,nt),ct.scissor(P.copy(vt).multiplyScalar(z).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(E){ct.setScissorTest(yt=E)},this.setOpaqueSort=function(E){K=E},this.setTransparentSort=function(E){it=E},this.getClearColor=function(E){return E.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(E=!0,W=!0,tt=!0){let nt=0;if(E){let V=!1;if(L!==null){let Tt=L.texture.format;V=Tt===ic||Tt===nc||Tt===ec}if(V){let Tt=L.texture.type,Nt=Tt===Nn||Tt===bi||Tt===As||Tt===Qi||Tt===Qa||Tt===tc,kt=Ct.getClearColor(),Bt=Ct.getClearAlpha(),qt=kt.r,Jt=kt.g,Ht=kt.b;Nt?(g[0]=qt,g[1]=Jt,g[2]=Ht,g[3]=Bt,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=qt,x[1]=Jt,x[2]=Ht,x[3]=Bt,I.clearBufferiv(I.COLOR,0,x))}else nt|=I.COLOR_BUFFER_BIT}W&&(nt|=I.DEPTH_BUFFER_BIT),tt&&(nt|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Ut.dispose(),q.dispose(),Pt.dispose(),S.dispose(),G.dispose(),st.dispose(),Dt.dispose(),F.dispose(),Ot.dispose(),$.dispose(),$.removeEventListener("sessionstart",Ke),$.removeEventListener("sessionend",ze),me.stop()};function et(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let E=zt.autoReset,W=ut.enabled,tt=ut.autoUpdate,nt=ut.needsUpdate,V=ut.type;gt(),zt.autoReset=E,ut.enabled=W,ut.autoUpdate=tt,ut.needsUpdate=nt,ut.type=V}function xt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function wt(E){let W=E.target;W.removeEventListener("dispose",wt),Zt(W)}function Zt(E){$t(E),Pt.remove(E)}function $t(E){let W=Pt.get(E).programs;W!==void 0&&(W.forEach(function(tt){Ot.releaseProgram(tt)}),E.isShaderMaterial&&Ot.releaseShaderCache(E))}this.renderBufferDirect=function(E,W,tt,nt,V,Tt){W===null&&(W=dt);let Nt=V.isMesh&&V.matrixWorld.determinant()<0,kt=ke(E,W,tt,nt,V);ct.setMaterial(nt,Nt);let Bt=tt.index,qt=1;if(nt.wireframe===!0){if(Bt=pt.getWireframeAttribute(tt),Bt===void 0)return;qt=2}let Jt=tt.drawRange,Ht=tt.attributes.position,ne=Jt.start*qt,le=(Jt.start+Jt.count)*qt;Tt!==null&&(ne=Math.max(ne,Tt.start*qt),le=Math.min(le,(Tt.start+Tt.count)*qt)),Bt!==null?(ne=Math.max(ne,0),le=Math.min(le,Bt.count)):Ht!=null&&(ne=Math.max(ne,0),le=Math.min(le,Ht.count));let he=le-ne;if(he<0||he===1/0)return;Dt.setup(V,nt,kt,tt,Bt);let Ve,se=Et;if(Bt!==null&&(Ve=ot.get(Bt),se=Wt,se.setIndex(Ve)),V.isMesh)nt.wireframe===!0?(ct.setLineWidth(nt.wireframeLinewidth*St()),se.setMode(I.LINES)):se.setMode(I.TRIANGLES);else if(V.isLine){let Gt=nt.linewidth;Gt===void 0&&(Gt=1),ct.setLineWidth(Gt*St()),V.isLineSegments?se.setMode(I.LINES):V.isLineLoop?se.setMode(I.LINE_LOOP):se.setMode(I.LINE_STRIP)}else V.isPoints?se.setMode(I.POINTS):V.isSprite&&se.setMode(I.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)se.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))se.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Gt=V._multiDrawStarts,wn=V._multiDrawCounts,re=V._multiDrawCount,on=Bt?ot.get(Bt).bytesPerElement:1,Pi=Pt.get(nt).currentProgram.getUniforms();for(let Xe=0;Xe<re;Xe++)Pi.setValue(I,"_gl_DrawID",Xe),se.render(Gt[Xe]/on,wn[Xe])}else if(V.isInstancedMesh)se.renderInstances(ne,he,V.count);else if(tt.isInstancedBufferGeometry){let Gt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,wn=Math.min(tt.instanceCount,Gt);se.renderInstances(ne,he,wn)}else se.render(ne,he)};function It(E,W,tt){E.transparent===!0&&E.side===en&&E.forceSinglePass===!1?(E.side=Ge,E.needsUpdate=!0,bn(E,W,tt),E.side=jn,E.needsUpdate=!0,bn(E,W,tt),E.side=en):bn(E,W,tt)}this.compile=function(E,W,tt=null){tt===null&&(tt=E),p=q.get(tt),p.init(W),M.push(p),tt.traverseVisible(function(V){V.isLight&&V.layers.test(W.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),E!==tt&&E.traverseVisible(function(V){V.isLight&&V.layers.test(W.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();let nt=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let Tt=V.material;if(Tt)if(Array.isArray(Tt))for(let Nt=0;Nt<Tt.length;Nt++){let kt=Tt[Nt];It(kt,tt,V),nt.add(kt)}else It(Tt,tt,V),nt.add(Tt)}),M.pop(),p=null,nt},this.compileAsync=function(E,W,tt=null){let nt=this.compile(E,W,tt);return new Promise(V=>{function Tt(){if(nt.forEach(function(Nt){Pt.get(Nt).currentProgram.isReady()&&nt.delete(Nt)}),nt.size===0){V(E);return}setTimeout(Tt,10)}at.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let te=null;function pe(E){te&&te(E)}function Ke(){me.stop()}function ze(){me.start()}let me=new Kl;me.setAnimationLoop(pe),typeof self<"u"&&me.setContext(self),this.setAnimationLoop=function(E){te=E,$.setAnimationLoop(E),E===null?me.stop():me.start()},$.addEventListener("sessionstart",Ke),$.addEventListener("sessionend",ze),this.render=function(E,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(W),W=$.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,W,L),p=q.get(E,M.length),p.init(W),M.push(p),N.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),O.setFromProjectionMatrix(N),ft=this.localClippingEnabled,J=k.init(this.clippingPlanes,ft),m=Ut.get(E,b.length),m.init(),b.push(m),$.enabled===!0&&$.isPresenting===!0){let Tt=_.xr.getDepthSensingMesh();Tt!==null&&rn(Tt,W,-1/0,_.sortObjects)}rn(E,W,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(K,it),mt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,mt&&Ct.addToRenderList(m,E),this.info.render.frame++,J===!0&&k.beginShadows();let tt=p.state.shadowsArray;ut.render(tt,E,W),J===!0&&k.endShadows(),this.info.autoReset===!0&&this.info.reset();let nt=m.opaque,V=m.transmissive;if(p.setupLights(),W.isArrayCamera){let Tt=W.cameras;if(V.length>0)for(let Nt=0,kt=Tt.length;Nt<kt;Nt++){let Bt=Tt[Nt];Bn(nt,V,E,Bt)}mt&&Ct.render(E);for(let Nt=0,kt=Tt.length;Nt<kt;Nt++){let Bt=Tt[Nt];ci(m,E,Bt,Bt.viewport)}}else V.length>0&&Bn(nt,V,E,W),mt&&Ct.render(E),ci(m,E,W);L!==null&&(A.updateMultisampleRenderTarget(L),A.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(_,E,W),Dt.resetDefaultState(),v=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],J===!0&&k.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function rn(E,W,tt,nt){if(E.visible===!1)return;if(E.layers.test(W.layers)){if(E.isGroup)tt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(W);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||O.intersectsSprite(E)){nt&&j.setFromMatrixPosition(E.matrixWorld).applyMatrix4(N);let Nt=st.update(E),kt=E.material;kt.visible&&m.push(E,Nt,kt,tt,j.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||O.intersectsObject(E))){let Nt=st.update(E),kt=E.material;if(nt&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),j.copy(E.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),j.copy(Nt.boundingSphere.center)),j.applyMatrix4(E.matrixWorld).applyMatrix4(N)),Array.isArray(kt)){let Bt=Nt.groups;for(let qt=0,Jt=Bt.length;qt<Jt;qt++){let Ht=Bt[qt],ne=kt[Ht.materialIndex];ne&&ne.visible&&m.push(E,Nt,ne,tt,j.z,Ht)}}else kt.visible&&m.push(E,Nt,kt,tt,j.z,null)}}let Tt=E.children;for(let Nt=0,kt=Tt.length;Nt<kt;Nt++)rn(Tt[Nt],W,tt,nt)}function ci(E,W,tt,nt){let V=E.opaque,Tt=E.transmissive,Nt=E.transparent;p.setupLightsView(tt),J===!0&&k.setGlobalState(_.clippingPlanes,tt),nt&&ct.viewport(w.copy(nt)),V.length>0&&Mn(V,W,tt),Tt.length>0&&Mn(Tt,W,tt),Nt.length>0&&Mn(Nt,W,tt),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Bn(E,W,tt,nt){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[nt.id]===void 0&&(p.state.transmissionRenderTarget[nt.id]=new Fn(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?Ps:Nn,minFilter:Mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let Tt=p.state.transmissionRenderTarget[nt.id],Nt=nt.viewport||w;Tt.setSize(Nt.z,Nt.w);let kt=_.getRenderTarget();_.setRenderTarget(Tt),_.getClearColor(B),Y=_.getClearAlpha(),Y<1&&_.setClearColor(16777215,.5),_.clear(),mt&&Ct.render(tt);let Bt=_.toneMapping;_.toneMapping=Kn;let qt=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),p.setupLightsView(nt),J===!0&&k.setGlobalState(_.clippingPlanes,nt),Mn(E,tt,nt),A.updateMultisampleRenderTarget(Tt),A.updateRenderTargetMipmap(Tt),at.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Ht=0,ne=W.length;Ht<ne;Ht++){let le=W[Ht],he=le.object,Ve=le.geometry,se=le.material,Gt=le.group;if(se.side===en&&he.layers.test(nt.layers)){let wn=se.side;se.side=Ge,se.needsUpdate=!0,li(he,tt,nt,Ve,se,Gt),se.side=wn,se.needsUpdate=!0,Jt=!0}}Jt===!0&&(A.updateMultisampleRenderTarget(Tt),A.updateRenderTargetMipmap(Tt))}_.setRenderTarget(kt),_.setClearColor(B,Y),qt!==void 0&&(nt.viewport=qt),_.toneMapping=Bt}function Mn(E,W,tt){let nt=W.isScene===!0?W.overrideMaterial:null;for(let V=0,Tt=E.length;V<Tt;V++){let Nt=E[V],kt=Nt.object,Bt=Nt.geometry,qt=nt===null?Nt.material:nt,Jt=Nt.group;kt.layers.test(tt.layers)&&li(kt,W,tt,Bt,qt,Jt)}}function li(E,W,tt,nt,V,Tt){E.onBeforeRender(_,W,tt,nt,V,Tt),E.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(_,W,tt,nt,E,Tt),V.transparent===!0&&V.side===en&&V.forceSinglePass===!1?(V.side=Ge,V.needsUpdate=!0,_.renderBufferDirect(tt,W,nt,V,E,Tt),V.side=jn,V.needsUpdate=!0,_.renderBufferDirect(tt,W,nt,V,E,Tt),V.side=en):_.renderBufferDirect(tt,W,nt,V,E,Tt),E.onAfterRender(_,W,tt,nt,V,Tt)}function bn(E,W,tt){W.isScene!==!0&&(W=dt);let nt=Pt.get(E),V=p.state.lights,Tt=p.state.shadowsArray,Nt=V.state.version,kt=Ot.getParameters(E,V.state,Tt,W,tt),Bt=Ot.getProgramCacheKey(kt),qt=nt.programs;nt.environment=E.isMeshStandardMaterial?W.environment:null,nt.fog=W.fog,nt.envMap=(E.isMeshStandardMaterial?G:S).get(E.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&E.envMap===null?W.environmentRotation:E.envMapRotation,qt===void 0&&(E.addEventListener("dispose",wt),qt=new Map,nt.programs=qt);let Jt=qt.get(Bt);if(Jt!==void 0){if(nt.currentProgram===Jt&&nt.lightsStateVersion===Nt)return Ee(E,kt),Jt}else kt.uniforms=Ot.getUniforms(E),E.onBeforeCompile(kt,_),Jt=Ot.acquireProgram(kt,Bt),qt.set(Bt,Jt),nt.uniforms=kt.uniforms;let Ht=nt.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ht.clippingPlanes=k.uniform),Ee(E,kt),nt.needsLights=kn(E),nt.lightsStateVersion=Nt,nt.needsLights&&(Ht.ambientLightColor.value=V.state.ambient,Ht.lightProbe.value=V.state.probe,Ht.directionalLights.value=V.state.directional,Ht.directionalLightShadows.value=V.state.directionalShadow,Ht.spotLights.value=V.state.spot,Ht.spotLightShadows.value=V.state.spotShadow,Ht.rectAreaLights.value=V.state.rectArea,Ht.ltc_1.value=V.state.rectAreaLTC1,Ht.ltc_2.value=V.state.rectAreaLTC2,Ht.pointLights.value=V.state.point,Ht.pointLightShadows.value=V.state.pointShadow,Ht.hemisphereLights.value=V.state.hemi,Ht.directionalShadowMap.value=V.state.directionalShadowMap,Ht.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ht.spotShadowMap.value=V.state.spotShadowMap,Ht.spotLightMatrix.value=V.state.spotLightMatrix,Ht.spotLightMap.value=V.state.spotLightMap,Ht.pointShadowMap.value=V.state.pointShadowMap,Ht.pointShadowMatrix.value=V.state.pointShadowMatrix),nt.currentProgram=Jt,nt.uniformsList=null,Jt}function Ri(E){if(E.uniformsList===null){let W=E.currentProgram.getUniforms();E.uniformsList=$i.seqWithValue(W.seq,E.uniforms)}return E.uniformsList}function Ee(E,W){let tt=Pt.get(E);tt.outputColorSpace=W.outputColorSpace,tt.batching=W.batching,tt.batchingColor=W.batchingColor,tt.instancing=W.instancing,tt.instancingColor=W.instancingColor,tt.instancingMorph=W.instancingMorph,tt.skinning=W.skinning,tt.morphTargets=W.morphTargets,tt.morphNormals=W.morphNormals,tt.morphColors=W.morphColors,tt.morphTargetsCount=W.morphTargetsCount,tt.numClippingPlanes=W.numClippingPlanes,tt.numIntersection=W.numClipIntersection,tt.vertexAlphas=W.vertexAlphas,tt.vertexTangents=W.vertexTangents,tt.toneMapping=W.toneMapping}function ke(E,W,tt,nt,V){W.isScene!==!0&&(W=dt),A.resetTextureUnits();let Tt=W.fog,Nt=nt.isMeshStandardMaterial?W.environment:null,kt=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:as,Bt=(nt.isMeshStandardMaterial?G:S).get(nt.envMap||Nt),qt=nt.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Jt=!!tt.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Ht=!!tt.morphAttributes.position,ne=!!tt.morphAttributes.normal,le=!!tt.morphAttributes.color,he=Kn;nt.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(he=_.toneMapping);let Ve=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,se=Ve!==void 0?Ve.length:0,Gt=Pt.get(nt),wn=p.state.lights;if(J===!0&&(ft===!0||E!==y)){let je=E===y&&nt.id===v;k.setState(nt,E,je)}let re=!1;nt.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==wn.state.version||Gt.outputColorSpace!==kt||V.isBatchedMesh&&Gt.batching===!1||!V.isBatchedMesh&&Gt.batching===!0||V.isBatchedMesh&&Gt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Gt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Gt.instancing===!1||!V.isInstancedMesh&&Gt.instancing===!0||V.isSkinnedMesh&&Gt.skinning===!1||!V.isSkinnedMesh&&Gt.skinning===!0||V.isInstancedMesh&&Gt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Gt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Gt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Gt.instancingMorph===!1&&V.morphTexture!==null||Gt.envMap!==Bt||nt.fog===!0&&Gt.fog!==Tt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==k.numPlanes||Gt.numIntersection!==k.numIntersection)||Gt.vertexAlphas!==qt||Gt.vertexTangents!==Jt||Gt.morphTargets!==Ht||Gt.morphNormals!==ne||Gt.morphColors!==le||Gt.toneMapping!==he||Gt.morphTargetsCount!==se)&&(re=!0):(re=!0,Gt.__version=nt.version);let on=Gt.currentProgram;re===!0&&(on=bn(nt,W,V));let Pi=!1,Xe=!1,ps=!1,ue=on.getUniforms(),xn=Gt.uniforms;if(ct.useProgram(on.program)&&(Pi=!0,Xe=!0,ps=!0),nt.id!==v&&(v=nt.id,Xe=!0),Pi||y!==E){ct.buffers.depth.getReversed()?(ht.copy(E.projectionMatrix),wu(ht),Eu(ht),ue.setValue(I,"projectionMatrix",ht)):ue.setValue(I,"projectionMatrix",E.projectionMatrix),ue.setValue(I,"viewMatrix",E.matrixWorldInverse);let Vn=ue.map.cameraPosition;Vn!==void 0&&Vn.setValue(I,X.setFromMatrixPosition(E.matrixWorld)),At.logarithmicDepthBuffer&&ue.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&ue.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,Xe=!0,ps=!0)}if(V.isSkinnedMesh){ue.setOptional(I,V,"bindMatrix"),ue.setOptional(I,V,"bindMatrixInverse");let je=V.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),ue.setValue(I,"boneTexture",je.boneTexture,A))}V.isBatchedMesh&&(ue.setOptional(I,V,"batchingTexture"),ue.setValue(I,"batchingTexture",V._matricesTexture,A),ue.setOptional(I,V,"batchingIdTexture"),ue.setValue(I,"batchingIdTexture",V._indirectTexture,A),ue.setOptional(I,V,"batchingColorTexture"),V._colorsTexture!==null&&ue.setValue(I,"batchingColorTexture",V._colorsTexture,A));let ms=tt.morphAttributes;if((ms.position!==void 0||ms.normal!==void 0||ms.color!==void 0)&&Rt.update(V,tt,on),(Xe||Gt.receiveShadow!==V.receiveShadow)&&(Gt.receiveShadow=V.receiveShadow,ue.setValue(I,"receiveShadow",V.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(xn.envMap.value=Bt,xn.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&W.environment!==null&&(xn.envMapIntensity.value=W.environmentIntensity),Xe&&(ue.setValue(I,"toneMappingExposure",_.toneMappingExposure),Gt.needsLights&&Sn(xn,ps),Tt&&nt.fog===!0&&lt.refreshFogUniforms(xn,Tt),lt.refreshMaterialUniforms(xn,nt,z,Z,p.state.transmissionRenderTarget[E.id]),$i.upload(I,Ri(Gt),xn,A)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&($i.upload(I,Ri(Gt),xn,A),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&ue.setValue(I,"center",V.center),ue.setValue(I,"modelViewMatrix",V.modelViewMatrix),ue.setValue(I,"normalMatrix",V.normalMatrix),ue.setValue(I,"modelMatrix",V.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){let je=nt.uniformsGroups;for(let Vn=0,Hn=je.length;Vn<Hn;Vn++){let Rc=je[Vn];F.update(Rc,on),F.bind(Rc,on)}}return on}function Sn(E,W){E.ambientLightColor.needsUpdate=W,E.lightProbe.needsUpdate=W,E.directionalLights.needsUpdate=W,E.directionalLightShadows.needsUpdate=W,E.pointLights.needsUpdate=W,E.pointLightShadows.needsUpdate=W,E.spotLights.needsUpdate=W,E.spotLightShadows.needsUpdate=W,E.rectAreaLights.needsUpdate=W,E.hemisphereLights.needsUpdate=W}function kn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,W,tt){Pt.get(E.texture).__webglTexture=W,Pt.get(E.depthTexture).__webglTexture=tt;let nt=Pt.get(E);nt.__hasExternalTextures=!0,nt.__autoAllocateDepthBuffer=tt===void 0,nt.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),nt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,W){let tt=Pt.get(E);tt.__webglFramebuffer=W,tt.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(E,W=0,tt=0){L=E,T=W,C=tt;let nt=!0,V=null,Tt=!1,Nt=!1;if(E){let Bt=Pt.get(E);if(Bt.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(I.FRAMEBUFFER,null),nt=!1;else if(Bt.__webglFramebuffer===void 0)A.setupRenderTarget(E);else if(Bt.__hasExternalTextures)A.rebindTextures(E,Pt.get(E.texture).__webglTexture,Pt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ht=E.depthTexture;if(Bt.__boundDepthTexture!==Ht){if(Ht!==null&&Pt.has(Ht)&&(E.width!==Ht.image.width||E.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(E)}}let qt=E.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Nt=!0);let Jt=Pt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Jt[W])?V=Jt[W][tt]:V=Jt[W],Tt=!0):E.samples>0&&A.useMultisampledRTT(E)===!1?V=Pt.get(E).__webglMultisampledFramebuffer:Array.isArray(Jt)?V=Jt[tt]:V=Jt,w.copy(E.viewport),P.copy(E.scissor),D=E.scissorTest}else w.copy(rt).multiplyScalar(z).floor(),P.copy(vt).multiplyScalar(z).floor(),D=yt;if(ct.bindFramebuffer(I.FRAMEBUFFER,V)&&nt&&ct.drawBuffers(E,V),ct.viewport(w),ct.scissor(P),ct.setScissorTest(D),Tt){let Bt=Pt.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+W,Bt.__webglTexture,tt)}else if(Nt){let Bt=Pt.get(E.texture),qt=W||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Bt.__webglTexture,tt||0,qt)}v=-1},this.readRenderTargetPixels=function(E,W,tt,nt,V,Tt,Nt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(kt=kt[Nt]),kt){ct.bindFramebuffer(I.FRAMEBUFFER,kt);try{let Bt=E.texture,qt=Bt.format,Jt=Bt.type;if(!At.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!At.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=E.width-nt&&tt>=0&&tt<=E.height-V&&I.readPixels(W,tt,nt,V,Vt.convert(qt),Vt.convert(Jt),Tt)}finally{let Bt=L!==null?Pt.get(L).__webglFramebuffer:null;ct.bindFramebuffer(I.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(E,W,tt,nt,V,Tt,Nt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(kt=kt[Nt]),kt){let Bt=E.texture,qt=Bt.format,Jt=Bt.type;if(!At.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!At.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=E.width-nt&&tt>=0&&tt<=E.height-V){ct.bindFramebuffer(I.FRAMEBUFFER,kt);let Ht=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ht),I.bufferData(I.PIXEL_PACK_BUFFER,Tt.byteLength,I.STREAM_READ),I.readPixels(W,tt,nt,V,Vt.convert(qt),Vt.convert(Jt),0);let ne=L!==null?Pt.get(L).__webglFramebuffer:null;ct.bindFramebuffer(I.FRAMEBUFFER,ne);let le=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Su(I,le,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ht),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Tt),I.deleteBuffer(Ht),I.deleteSync(le),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,W=null,tt=0){E.isTexture!==!0&&(Ms("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,E=arguments[1]);let nt=Math.pow(2,-tt),V=Math.floor(E.image.width*nt),Tt=Math.floor(E.image.height*nt),Nt=W!==null?W.x:0,kt=W!==null?W.y:0;A.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,tt,0,0,Nt,kt,V,Tt),ct.unbindTexture()},this.copyTextureToTexture=function(E,W,tt=null,nt=null,V=0){E.isTexture!==!0&&(Ms("WebGLRenderer: copyTextureToTexture function signature has changed."),nt=arguments[0]||null,E=arguments[1],W=arguments[2],V=arguments[3]||0,tt=null);let Tt,Nt,kt,Bt,qt,Jt,Ht,ne,le,he=E.isCompressedTexture?E.mipmaps[V]:E.image;tt!==null?(Tt=tt.max.x-tt.min.x,Nt=tt.max.y-tt.min.y,kt=tt.isBox3?tt.max.z-tt.min.z:1,Bt=tt.min.x,qt=tt.min.y,Jt=tt.isBox3?tt.min.z:0):(Tt=he.width,Nt=he.height,kt=he.depth||1,Bt=0,qt=0,Jt=0),nt!==null?(Ht=nt.x,ne=nt.y,le=nt.z):(Ht=0,ne=0,le=0);let Ve=Vt.convert(W.format),se=Vt.convert(W.type),Gt;W.isData3DTexture?(A.setTexture3D(W,0),Gt=I.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(A.setTexture2DArray(W,0),Gt=I.TEXTURE_2D_ARRAY):(A.setTexture2D(W,0),Gt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,W.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,W.unpackAlignment);let wn=I.getParameter(I.UNPACK_ROW_LENGTH),re=I.getParameter(I.UNPACK_IMAGE_HEIGHT),on=I.getParameter(I.UNPACK_SKIP_PIXELS),Pi=I.getParameter(I.UNPACK_SKIP_ROWS),Xe=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,he.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,he.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Bt),I.pixelStorei(I.UNPACK_SKIP_ROWS,qt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Jt);let ps=E.isDataArrayTexture||E.isData3DTexture,ue=W.isDataArrayTexture||W.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let xn=Pt.get(E),ms=Pt.get(W),je=Pt.get(xn.__renderTarget),Vn=Pt.get(ms.__renderTarget);ct.bindFramebuffer(I.READ_FRAMEBUFFER,je.__webglFramebuffer),ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,Vn.__webglFramebuffer);for(let Hn=0;Hn<kt;Hn++)ps&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pt.get(E).__webglTexture,V,Jt+Hn),E.isDepthTexture?(ue&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pt.get(W).__webglTexture,V,le+Hn),I.blitFramebuffer(Bt,qt,Tt,Nt,Ht,ne,Tt,Nt,I.DEPTH_BUFFER_BIT,I.NEAREST)):ue?I.copyTexSubImage3D(Gt,V,Ht,ne,le+Hn,Bt,qt,Tt,Nt):I.copyTexSubImage2D(Gt,V,Ht,ne,le+Hn,Bt,qt,Tt,Nt);ct.bindFramebuffer(I.READ_FRAMEBUFFER,null),ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ue?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Gt,V,Ht,ne,le,Tt,Nt,kt,Ve,se,he.data):W.isCompressedArrayTexture?I.compressedTexSubImage3D(Gt,V,Ht,ne,le,Tt,Nt,kt,Ve,he.data):I.texSubImage3D(Gt,V,Ht,ne,le,Tt,Nt,kt,Ve,se,he):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,V,Ht,ne,Tt,Nt,Ve,se,he.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,V,Ht,ne,he.width,he.height,Ve,he.data):I.texSubImage2D(I.TEXTURE_2D,V,Ht,ne,Tt,Nt,Ve,se,he);I.pixelStorei(I.UNPACK_ROW_LENGTH,wn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,re),I.pixelStorei(I.UNPACK_SKIP_PIXELS,on),I.pixelStorei(I.UNPACK_SKIP_ROWS,Pi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Xe),V===0&&W.generateMipmaps&&I.generateMipmap(Gt),ct.unbindTexture()},this.copyTextureToTexture3D=function(E,W,tt=null,nt=null,V=0){return E.isTexture!==!0&&(Ms("WebGLRenderer: copyTextureToTexture3D function signature has changed."),tt=arguments[0]||null,nt=arguments[1]||null,E=arguments[2],W=arguments[3],V=arguments[4]||0),Ms('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,W,tt,nt,V)},this.initRenderTarget=function(E){Pt.get(E).__webglFramebuffer===void 0&&A.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?A.setTextureCube(E,0):E.isData3DTexture?A.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?A.setTexture2DArray(E,0):A.setTexture2D(E,0),ct.unbindTexture()},this.resetState=function(){T=0,C=0,L=null,ct.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var rs=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var On=class extends ye{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Tr=class extends $e{constructor(t,e,n,s,r,o,a,l,u){super(t,e,n,s,r,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,u;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),u=n[s]-o,u<0)a=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let c=n[s],d=n[s+1]-c,f=(o-c)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Xt:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new H,s=[],r=[],o=[],a=new H,l=new fe;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new H)}r[0]=new H,o[0]=new H;let u=Number.MAX_VALUE,c=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);c<=u&&(u=c,n.set(1,0,0)),h<=u&&(u=h,n.set(0,1,0)),d<=u&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Fe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Fe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Cr=class extends mn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Xt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=u-this.aY;l=d*c-f*h+this.aX,u=d*h+f*c+this.aY}return n.set(l,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Da=class extends Cr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function rc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,u){s(o,a,u*(a-r),u*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,u,c,h){let d=(o-r)/u-(a-r)/(u+c)+(a-o)/c,f=(a-o)/c-(l-o)/(c+h)+(l-a)/h;d*=c,f*=c,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var or=new H,Ao=new rc,To=new rc,Co=new rc,ei=class extends mn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let u,c;this.closed||a>0?u=s[(a-1)%r]:(or.subVectors(s[0],s[1]).add(s[0]),u=or);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(or.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=or),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(u.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(c),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ao.initNonuniformCatmullRom(u.x,h.x,d.x,c.x,g,x,m),To.initNonuniformCatmullRom(u.y,h.y,d.y,c.y,g,x,m),Co.initNonuniformCatmullRom(u.z,h.z,d.z,c.z,g,x,m)}else this.curveType==="catmullrom"&&(Ao.initCatmullRom(u.x,h.x,d.x,c.x,this.tension),To.initCatmullRom(u.y,h.y,d.y,c.y,this.tension),Co.initCatmullRom(u.z,h.z,d.z,c.z,this.tension));return n.set(Ao.calc(l),To.calc(l),Co.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Pl(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function yg(i,t){let e=1-i;return e*e*t}function Mg(i,t){return 2*(1-i)*i*t}function bg(i,t){return i*i*t}function ws(i,t,e,n){return yg(i,t)+Mg(i,e)+bg(i,n)}function Sg(i,t){let e=1-i;return e*e*e*t}function wg(i,t){let e=1-i;return 3*e*e*i*t}function Eg(i,t){return 3*(1-i)*i*i*t}function Ag(i,t){return i*i*i*t}function Es(i,t,e,n,s){return Sg(i,t)+wg(i,e)+Eg(i,n)+Ag(i,s)}var Ua=class extends mn{constructor(t=new Xt,e=new Xt,n=new Xt,s=new Xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Xt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Es(t,s.x,r.x,o.x,a.x),Es(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Na=class extends mn{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Es(t,s.x,r.x,o.x,a.x),Es(t,s.y,r.y,o.y,a.y),Es(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fa=class extends mn{constructor(t=new Xt,e=new Xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oa=class extends mn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends mn{constructor(t=new Xt,e=new Xt,n=new Xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Xt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ws(t,s.x,r.x,o.x),ws(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rr=class extends mn{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ws(t,s.x,r.x,o.x),ws(t,s.y,r.y,o.y),ws(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ba=class extends mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Xt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],u=s[o],c=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Pl(a,l.x,u.x,c.x,h.x),Pl(a,l.y,u.y,c.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Xt().fromArray(s))}return this}},Tg=Object.freeze({__proto__:null,ArcCurve:Da,CatmullRomCurve3:ei,CubicBezierCurve:Ua,CubicBezierCurve3:Na,EllipseCurve:Cr,LineCurve:Fa,LineCurve3:Oa,QuadraticBezierCurve:za,QuadraticBezierCurve3:Rr,SplineCurve:Ba});var Pr=class i extends Oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),u=0,c=[],h=new H,d=new H,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let b=[],M=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let R=0;R<=e;R++){let T=R/e;h.x=-t*Math.cos(s+T*r)*Math.sin(o+M*a),h.y=t*Math.cos(o+M*a),h.z=t*Math.sin(s+T*r)*Math.sin(o+M*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(T+_,1-M),b.push(u++)}c.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){let M=c[p][b+1],_=c[p][b],R=c[p+1][b],T=c[p+1][b+1];(p!==0||o>0)&&f.push(M,_,T),(p!==n-1||l<Math.PI)&&f.push(_,R,T)}this.setIndex(f),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(x,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ir=class i extends Oe{constructor(t=new Rr(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,l=new H,u=new Xt,c=new H,h=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Me(h,3)),this.setAttribute("normal",new Me(d,3)),this.setAttribute("uv",new Me(f,2));function x(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),b(),p()}function m(M){c=t.getPointAt(M/e,c);let _=o.normals[M],R=o.binormals[M];for(let T=0;T<=s;T++){let C=T/s*Math.PI*2,L=Math.sin(C),v=-Math.cos(C);l.x=v*_.x+L*R.x,l.y=v*_.y+L*R.y,l.z=v*_.z+L*R.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=c.x+n*l.x,a.y=c.y+n*l.y,a.z=c.z+n*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let _=1;_<=s;_++){let R=(s+1)*(M-1)+(_-1),T=(s+1)*M+(_-1),C=(s+1)*M+_,L=(s+1)*(M-1)+_;g.push(R,T,L),g.push(T,C,L)}}function b(){for(let M=0;M<=e;M++)for(let _=0;_<=s;_++)u.x=M/e,u.y=_/s,f.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Tg[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ar(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Cg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var os=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ka=class extends os{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uc,endingEnd:Uc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nc:r=t,a=2*e-n;break;case Fc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nc:o=t,l=2*n-e;break;case Fc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let u=(n-e)*.5,c=this.valueSize;this._weightPrev=u/(e-a),this._weightNext=u/(l-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,b=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,M=(-1-f)*m+(1.5+f)*x+.5*g,_=f*m-f*x;for(let R=0;R!==a;++R)r[R]=p*o[c+R]+b*o[u+R]+M*o[l+R]+_*o[h+R];return r}},Va=class extends os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,c=(n-e)/(s-e),h=1-c;for(let d=0;d!==a;++d)r[d]=o[u+d]*h+o[l+d]*c;return r}},Ha=class extends os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ar(e,this.TimeBufferType),this.values=ar(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ar(t.times,Array),values:ar(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ka(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case dr:e=this.InterpolantFactoryMethodDiscrete;break;case pa:e=this.InterpolantFactoryMethodLinear;break;case Jr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return pa;case this.InterpolantFactoryMethodSmooth:return Jr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Cg(s))for(let a=0,l=s.length;a!==l;++a){let u=s[a];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jr,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,u=t[a],c=t[a+1];if(u!==c&&(a!==1||u!==t[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let x=e[h+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,u=0;u!==n;++u)e[l+u]=e[a+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=pa;var wi=class extends gn{constructor(t,e,n){super(t,e,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=dr;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends gn{};Ga.prototype.ValueTypeName="color";var Wa=class extends gn{};Wa.prototype.ValueTypeName="number";var Xa=class extends os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),u=t*a;for(let c=u+a;u!==c;u+=4)ti.slerpFlat(r,0,o,u-a,o,u,l);return r}},Lr=class extends gn{InterpolantFactoryMethodLinear(t){return new Xa(this.times,this.values,this.getValueSize(),t)}};Lr.prototype.ValueTypeName="quaternion";Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends gn{constructor(t,e,n){super(t,e,n)}};Ei.prototype.ValueTypeName="string";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=dr;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends gn{};qa.prototype.ValueTypeName="vector";var Ya=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,h){return u.push(c,h),this},this.removeHandler=function(c){let h=u.indexOf(c);return h!==-1&&u.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=u.length;h<d;h+=2){let f=u[h],g=u[h+1];if(f.global&&(f.lastIndex=0),f.test(c))return g}return null}}},Rg=new Ya,Za=class{constructor(t){this.manager=t!==void 0?t:Rg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Za.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dr=class extends Oe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var oc="\\[\\]\\.:\\/",Pg=new RegExp("["+oc+"]","g"),ac="[^"+oc+"]",Ig="[^"+oc.replace("\\.","")+"]",Lg=/((?:WC+[\/:])*)/.source.replace("WC",ac),Dg=/(WCOD+)?/.source.replace("WCOD",Ig),Ug=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ac),Ng=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ac),Fg=new RegExp("^"+Lg+Dg+Ug+Ng+"$"),Og=["material","materials","bones","map"],$a=class{constructor(t,e,n){let s=n||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},de=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Pg,"")}static parseTrackName(t){let e=Fg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Og.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===u){u=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[s];if(o===void 0){let u=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};de.Composite=$a;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x0=new Float32Array(1);var Il=new fe,Ur=class{constructor(t,e,n=0,s=1/0){this.ray=new vr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Cs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Il.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Il),this}intersectObject(t,e=!0,n=[]){return Ja(t,this,n,e),n.sort(Ll),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ja(t[s],this,n,e);return n.sort(Ll),n}};function Ll(i,t){return i.distance-t.distance}function Ja(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ja(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ka}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ka);var{PI:zg,cos:nh,sin:ih,max:sh,min:v0,sqrt:_0,abs:y0}=Math,nn=1220,rh=380;function oh(i=0,t=0){let e=nn*nh(t);return{x:-e*ih(i),y:-nn*ih(t),z:sh(54,e*nh(i))}}function ah(i,t){let{x:e,y:n,z:s}=t,r=rh*.5,o=i.near/s;i.position.set(e,n,s),i.projectionMatrix.makePerspective((-r-e)*o,(r-e)*o,(r-n)*o,(-r-n)*o,i.near,i.far),i.projectionMatrixInverse.copy(i.projectionMatrix).invert()}function ch(i,t){let e=new Path2D(i.querySelector("#broche-cloud").getAttribute("d")),n=new Image;n.onload=t,n.src=i.querySelector("#recto-sky").getAttribute("href");let s=[],r=7225,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let h=0;h<(i.dataset.no==="05"?295:112);h++)s.push([o()*1260-630,o()*574-287,200+o()*215,.31+o()*.95,.15+.65*o()]);let a=[[-149,59,212,5.5],[-168,18,125,3],[87,143,218,4.6],[167,-26,157,6.2],[151,-81,290,3.9],[-155,-91,249,4],[11,175,283,5.4],[211,63,241,4.2],[-247,59,259,3.8],[326,-20,341,5.2],[-344,101,338,5.2]];function l(h,d,f,g){let x=h.createRadialGradient(d,f,0,d,f,g*3);x.addColorStop(0,"#fff9d6ea"),x.addColorStop(.35,"#fad79939"),x.addColorStop(1,"#ffd89400"),h.fillStyle=x,h.fillRect(d-3*g,f-3*g,g*6,g*6),h.fillStyle="#ffefc7",h.save(),h.translate(d,f),h.beginPath(),h.moveTo(0,-g*1.45),h.quadraticCurveTo(.5,-.5,g,0),h.quadraticCurveTo(.5,.5,0,g*1.45),h.quadraticCurveTo(-.5,.5,-g,0),h.quadraticCurveTo(-.5,-.5,0,-g*1.45),h.fill(),h.restore()}let u=(h,d,f,g,x)=>{if(n.naturalWidth!==0){h.save(),h.translate(d,f);for(let m=-2;m<=2;m++)for(let p=-1;p<=1;p++){let b=d+m*g,M=f+p*x;b-g/2>380||b+g/2<20||M-x/2>456||M+x/2<98||(h.save(),h.translate(m*g,p*x),h.scale(m%2?-1:1,p?-1:1),h.drawImage(n,-g*.5-.4,-x*.5-.4,g+.8,x+.8),h.restore())}h.restore()}};function c(h,d,f,g,x,m){let p=h.createRadialGradient(d,f,0,d,f,g);p.addColorStop(0,"rgba(255,218,205,"+m+")"),p.addColorStop(.41,"rgba(255,196,219,"+m*.44+")"),p.addColorStop(1,"#dfbfff00"),h.save(),h.translate(0,f),h.scale(1,x/g),h.translate(0,-f),h.fillStyle=p,h.fillRect(d-g,f-g,g*2,g*2),h.restore()}return{art:n,compose(h,d,f,g,x){let{x:m,y:p,z:b}=f;function M(K,it,rt){let vt=b/(b+rt);return[200+K*vt+m*(1-vt),290-it*vt-p*(1-vt),vt]}let _=g/rh;h.setTransform(_,0,0,_,-10*_,-100*_),h.clearRect(10,100,380,380),h.save(),h.clip(e);let[R,T,C]=M(0,0,35),L=new DOMMatrix().translate(R,T).scale(C).translate(-200,-290),v=new Path2D;v.addPath(e,L);let y=h.createLinearGradient(50+79*m/nn,100,365,438);[[0,"#46445e"],[.24,"#69637e"],[.42,"#a795ad"],[.7,"#615378"],[1,"#514260"]].forEach(([K,it])=>y.addColorStop(K,it)),h.fillStyle=y,h.fillRect(9,96,382,388),h.lineJoin="round";let w=K=>{let[it,rt,vt]=M(0,0,K),yt=new Path2D;return yt.addPath(e,new DOMMatrix().translate(it,rt).scale(vt).translate(-200,-290)),yt};for(let[K,it,rt]of[[8,"#2c244478",1],[10,"#f7e3dfba",.61],[31,"#ecd5d5ad",.75],[34,"#2b2249",1.31]])h.strokeStyle=it,h.lineWidth=rt,h.stroke(w(K));h.save(),h.clip(v),h.fillStyle="#20244c",h.fillRect(10,99,380,381);let[P,D,B]=M(0,9,305);u(h,P,D,575*B,575*B);for(let[K,it,rt,vt,yt]of s){let[O,J,ft]=M(K,it,rt);O<30||O>370||J<100||J>452||(h.globalAlpha=yt,h.fillStyle="#fff6de",h.beginPath(),h.arc(O,J,sh(.17,ft*vt),0,2*zg),h.fill())}h.globalAlpha=1;for(let[K,it,rt,vt]of a){let[yt,O,J]=M(K,it,rt);l(h,yt,O,J*vt*.71)}let[Y,U,Z]=M(3,-144,157);c(h,Y,U,144*Z,35*Z,.84);function z(K,it,rt,vt){let[yt,O,J]=M(K.x,K.y,-K.z);h.save(),h.translate(yt,O),h.scale(J*it,J*rt);let ft=h.createRadialGradient(0,0,0,0,0,1);ft.addColorStop(0,"#251935"),ft.addColorStop(.42,"#44264591"),ft.addColorStop(1,"#5e425d00"),h.globalAlpha=vt,h.fillStyle=ft,h.fillRect(-1,-1,2,2),h.restore()}for(let[K,it]of x.entries())z(it,K?46:100,K?12:19,K?.44:.52),z(it,K?27:71,K?5:8,K?.72:.54);h.save(),h.shadowColor="rgba(15,10,49,.39)",h.shadowBlur=10.5*_,h.shadowOffsetX=(3.2+13*m/nn)*_,h.shadowOffsetY=5.4*_,h.drawImage(d,10,100,380,380),h.restore(),h.strokeStyle="#1d14304c",h.lineWidth=4,h.shadowColor="#140d33dd",h.shadowBlur=11*_,h.shadowOffsetX=2*_,h.shadowOffsetY=4*_,h.stroke(v),h.restore(),h.strokeStyle="#4936539b",h.lineWidth=1.08,h.stroke(v),h.strokeStyle="#20133742",h.lineWidth=4.4,h.stroke(e),b<280&&(h.fillStyle="rgba(20,17,34,"+.64*(280-b)/226+")",h.fillRect(10,100,380,380)),h.restore(),h.setTransform(1,0,0,1,0,0)}}}var ni=Math.PI/180,{sin:ii,cos:Ds,max:Us,min:lh,abs:lc,atan2:Bg,sign:kg,tanh:hc,exp:Vg}=Math,ls=Number.isFinite;function Hg({alpha:i,beta:t,gamma:e}){if(!ls(t)||!ls(e))return null;let n=ls(i)?i*ni:0,s=t*ni,r=e*ni,o=Ds(n),a=ii(n),l=Ds(s),u=ii(s),c=Ds(r),h=ii(r);return[[o*c-a*u*h,a*c+o*u*h,-l*h],[-a*l,o*l,u],[o*h+a*u*c,a*h-o*u*c,l*c]]}var cc=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],hh=(i,t,e)=>[i*Ds(e*ni)-t*ii(e*ni),i*ii(e*ni)+t*Ds(e*ni)];function Gg(i,t,e=0){let n=t[2],s=Us(.15,cc(n,i[2])),[r,o]=hh(cc(n,i[0]),cc(n,i[1]),e),a=(l,u)=>kg(l)*u*hc(Us(0,lc(Bg(l,s)/ni)-.48)*.83/u);return[a(r,16),a(o,10)]}function Wg(i,t,e){let n=Us(0,e)/1e3,s=n>.78?0:1.6*Vg(-6.8*n)*ii(20*n);return[i*s,t*s]}function uh({button:i,label:t,status:e,available:n,wake:s,reduced:r,win:o=window,doc:a=document}){let l=o.screen?.orientation,u=()=>l?.angle??o.orientation??0,c=o.DeviceOrientationEvent,h=o.DeviceMotionEvent,d=typeof c?.requestPermission=="function"?c:h,f=!1,g=!1,x=!1,m=null,p=null,b=[0,0],M,_=-1e5,R=[0,0],T=u(),C=0,L=!1,v=()=>o.performance.now(),y=new URLSearchParams(o.location?.search||"").get("motion")==="demo",w=0,P=y||typeof d?.requestPermission=="function"||o.navigator.maxTouchPoints>0&&(/Mobile|iPhone|iPad|iPod|Android/i.test(o.navigator.userAgent)||o.matchMedia?.("(pointer: coarse)").matches);function D(O=""){e.textContent=O,e.hidden=!O,t.textContent=y?f?"\u505C\u6B62\u9884\u6F14":"\u4F53\u611F\u9884\u6F14":g?"\u7B49\u5F85\u6388\u6743":f?"\u4F53\u611F\u5DF2\u5F00":"\u5F00\u542F\u4F53\u611F",i.setAttribute("aria-pressed",String(f)),i.disabled=g}function B(){m=p=null,b=[0,0],_=-1e5,T=u()}function Y(){m=p,b=[0,0],_=-1e5,s()}function U(){u()!==T&&(B(),s())}function Z(O){let J=Hg(O);if(!x||!J)return;U(),p=J,m||(m=J,o.clearTimeout(M),D(y?"\u6A21\u62DF\u624B\u673A\u503E\u659C\u4E0E\u8F7B\u6447":r()?"\u8F7B\u503E\u624B\u673A \xB7 \u53CC\u51FB\u6821\u51C6":"\u8F7B\u503E\u6216\u8F7B\u6447\u624B\u673A \xB7 \u53CC\u51FB\u6821\u51C6"));let ft=Gg(m,J,T);lc(ft[0]-b[0])+lc(ft[1]-b[1])<.075&&(ft[0]||ft[1])||(b=ft,s())}function z(O){if(!x||!m||r())return;let J=O.acceleration,ft=v();if(!ls(J?.x)||!ls(J?.y)||ft-_<240)return;let[ht,N]=hh(J.x,J.y,T),X=ls(J.z)?J.z:0;Math.hypot(ht,N,X)<2.15||(R=[-7.8*hc(ht*.19),5.7*hc((N-.67*X)*.21)],_=ft,s())}function K(){if(!x||!m)return[0,0];if(r())return[b[0]*.32,b[1]*.32];let[O,J]=Wg(...R,v()-_);return[Us(-19,lh(19,b[0]+O)),Us(-12,lh(12,b[1]+J))]}function it(){let O=v(),J=0;function ft(){if(!x)return;let ht=(v()-O)/1e3,N=ht*Math.PI/3.2;Z({beta:64+11.2*ii(2*N),gamma:23*ii(N),alpha:0}),Math.floor((ht+3.2)/6.4)>J&&(J++,z({acceleration:{x:7,y:-3,z:0}})),w=o.requestAnimationFrame(ft)}ft()}function rt(){let O=f&&n()&&!L&&!a.hidden;O!==x&&(x=O,B(),o.clearTimeout(M),y?O?it():o.cancelAnimationFrame(w):O?(o.addEventListener("deviceorientation",Z),o.addEventListener("devicemotion",z),l?.addEventListener?.("change",U),o.addEventListener("orientationchange",U),M=o.setTimeout(()=>{!m&&x&&vt("\u672A\u6536\u5230\u65B9\u5411\u6570\u636E\uFF0C\u4ECD\u53EF\u624B\u52A8\u7FFB\u5361\u3002\u8F7B\u70B9\u91CD\u8BD5\u3002")},4500)):(o.removeEventListener("deviceorientation",Z),o.removeEventListener("devicemotion",z),l?.removeEventListener?.("change",U),o.removeEventListener("orientationchange",U)),s())}function vt(O=""){C++,f=g=!1,rt(),D(O),s()}async function yt(){if(g)return;if(f)return vt();if(y){f=!0,rt();return}if(!o.isSecureContext)return vt("\u8BF7\u7528 Safari \u6253\u5F00 HTTPS \u9875\u9762\u3002\u5F53\u524D\u53EF\u624B\u52A8\u7FFB\u5361\u3002");if(!c&&!("ondeviceorientation"in o))return vt("\u6B64\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u4F53\u611F\uFF0C\u4ECD\u53EF\u624B\u52A8\u7FFB\u5361\u3002");let O=++C;g=!0,D("\u8BF7\u5141\u8BB8\u8BBF\u95EE\u52A8\u4F5C\u4E0E\u65B9\u5411");try{let J=typeof d?.requestPermission=="function"?await d.requestPermission():"granted";if(O!==C)return;if(J!=="granted")return vt("\u672A\u83B7\u6388\u6743\uFF0C\u8BF7\u5141\u8BB8\u7F51\u7AD9\u4F7F\u7528\u52A8\u4F5C\u4E0E\u65B9\u5411\u3002");g=!1,f=!0,D("\u63E1\u7A33\u624B\u673A\uFF0C\u6B63\u5728\u6821\u51C6\u2026"),rt()}catch{O===C&&vt("\u4F53\u611F\u672A\u80FD\u5F00\u542F\u3002\u53EF\u5728 Safari \u4E2D\u91CD\u8BD5\u6216\u624B\u52A8\u7FFB\u5361\u3002")}}if(i.hidden=!P,P){i.parentElement.classList.add("cc-mobile"),i.addEventListener("click",yt),y&&(D(),r()||yt()),a.addEventListener("visibilitychange",rt);for(let O of["pagehide","beforeprint","pageshow","afterprint"])o.addEventListener(O,()=>{L=O==="pagehide"||O==="beforeprint",rt()})}return{sync:rt,stop:vt,center:Y,sample:K,get active(){return x},detail(O){i.hidden=O||!P,e.hidden=O||!e.textContent,rt()}}}var Ti=.74,zn=400,Ai=580,uc=6.5,si=.225,fc=Ti-si,dc=fc*2+Math.PI*si;function pc(i,t){let e=Math.sin(i),n=Math.cos(i),s=Math.sin(t),r=Math.cos(t),o=1;for(let a of[-zn/2,zn/2])for(let l of[-Ai/2,Ai/2])for(let u of[-Ti,Ti]){let c=-a*e+u*n,h=nn/(nn-c*r+l*s);o=Math.max(o,Math.abs(a*n+u*e)*h/(zn*.519),Math.abs(l*r+c*s)*h/(Ai*.512))}return 1/o}function Xg(){let i=[],t=[],e=[],n=[],s=[];for(let c=0;c<4;c++){let h=(c===0||c===3?1:-1)*(zn/2-uc),d=(c<2?1:-1)*(Ai/2-uc);for(let f=0;f<=16;f++){let g=(c+f/16)*Math.PI/2;s.push([h,d,Math.cos(g),Math.sin(g)])}}let r=s.length;function o(c,h,d){let f=Math.cos(c),g=Math.sin(c),x=uc-si+si*f,m=i.length/3;for(let[p,b,M,_]of s)i.push(p+x*M,b+x*_,h+si*g),t.push(f*M,f*_,g),e.push(M,_,d/dc);if(m>0)for(let p=0;p<r;p++){let b=m+p,M=m+(p+1)%r;n.push(b-r,M-r,b,M-r,M,b)}}let a=12;for(let c=0;c<=a;c++){let h=(c/a-1)*Math.PI/2;o(h,-fc,(h+Math.PI/2)*si)}for(let c=0;c<=a;c++){let h=c/a*Math.PI/2;o(h,fc,dc-si*(Math.PI/2-h))}let l=i.length/3-r;for(let c of[-1,1]){let h=i.length/3;i.push(0,0,c*Ti),t.push(0,0,c),e.push(0,0,c>0?1:0);for(let d=0;d<r;d++){let f=(d+1)%r;c>0?n.push(h,l+d,l+f):n.push(h,f,d)}}let u=new Oe;for(let[c,h]of[["position",i],["normal",t],["trim",e]])u.setAttribute(c,new Me(h,3));return u.setIndex(n),u.computeBoundingSphere(),u}var qg=`
attribute vec3 trim;
varying vec3 base, localN, edge;
varying vec3 vNormal, vToEye;
void main(){
  base=position;localN=normal;edge=trim;
  vec4 eye=modelViewMatrix*vec4(position,1.);
  vToEye=-eye.xyz;
  vNormal=normalMatrix*normal;
  gl_Position=projectionMatrix*eye;
}`,Yg=`
uniform sampler2D recto, verso, inlay, figure, highlights;
uniform vec2 parallax;
uniform float turn;
varying vec3 base,localN,edge,vNormal,vToEye;
const vec2 size=vec2(400.,580.);
const float foldLength=${dc.toFixed(6)};
float light(float v){return exp(-v*v);}
float noise21(vec2 p){
 vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);
}
vec3 over(vec3 dst,vec4 src){return mix(dst,src.rgb,src.a);}
vec3 screen(vec3 dst,vec4 src){return dst+src.rgb*src.a*(1.-dst);}
// Continue the last fraction of a print unit through the rounded cut.
vec2 paper(vec2 xy,float margin){
 vec2 at=smoothstep(size*.5-vec2(7.),size*.5-vec2(${si.toFixed(4)}),abs(xy));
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
}`;async function Zg(i,t){let e=i.cloneNode(!0),n=Math.round(t*Ai/zn);e.setAttribute("width",t),e.setAttribute("height",n);let s=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(e)],{type:"image/svg+xml;charset=utf-8"}));try{let r=new Image;r.src=s,await r.decode();let o=document.createElement("canvas");return o.width=t,o.height=n,o.getContext("2d").drawImage(r,0,0,t,n),o}finally{URL.revokeObjectURL(s)}}function Ns(i,t=!1){let e=new Tr(i);return e.generateMipmaps=!t,e.magFilter=Ze,e.minFilter=t?Ze:Fl,e.anisotropy=t?1:4,e}async function fh(i,t,e){let n=i.querySelector(".volume"),s,r=matchMedia("(pointer:coarse)").matches,o=i.querySelector("#cc-front"),a=i.querySelector("#cc-back"),l=i.querySelector("#portrait"),[u,c,h]=await Promise.all([o.querySelector("svg"),a.querySelector("svg"),i.querySelector(".setting")].map(U=>Zg(U,r?1e3:1320))),d=l.hidden?i.querySelector("#archival"):l;if(!d)return null;d.tagName==="IMG"&&await d.decode();let f=[...i.querySelectorAll(".spark")].map(U=>Ns(U,!0)),g=!1,x=()=>{g=!0,i.classList.remove("bound","macro"),e();let U=document.getElementById("inspect-edge");U&&(U.hidden=!0)};n.addEventListener("webglcontextlost",x);let m=n.getContext("webgl2",{antialias:!0,alpha:!0,depth:!0,stencil:!1,premultipliedAlpha:!0,powerPreference:"low-power"});if(!m)return null;s=new ss({canvas:n,context:m,alpha:!0,antialias:!0}),s.debug&&(s.debug.onShaderError=(U,Z,z,K)=>{console.error("Card edge",U.getShaderInfoLog(z),U.getShaderInfoLog(K),U.getProgramInfoLog(Z)),x()}),s.setClearColor(0,0);let p=new rs,b=new Re(32,1,1,2600),M=U=>({value:U}),_={recto:M(Ns(u)),verso:M(Ns(c)),inlay:M(Ns(h)),figure:M(null),highlights:M(f[0]),parallax:M(new Xt),turn:M(0)},R=new Pe({uniforms:_,vertexShader:qg,fragmentShader:Yg}),T=new Te(Xg(),R);p.add(T),b.position.z=nn;let C=new Map,L=!0,v=!0;function y(){let U=l.hidden?i.querySelector("#archival"):l;if(!U||!U.width||!U.height)return;let Z=U===l?U.width+"x"+U.height:"archive",z=C.get(Z);z?(L||z!==_.figure.value)&&(z.needsUpdate=!0):(z=Ns(U,U.width<=500),C.set(Z,z)),_.figure.value=z,L=!1}function w(U,Z,z,K=!1,it=0,rt=!1,vt=null){if(g)return;let yt=i.clientWidth;if(!yt&&!vt)return;let O=i.clientHeight,J=Math.cos(U)<0,ft=Math.min(r?1.7:1.85,Math.max(1.55,devicePixelRatio||1)),ht=K?400:496,N=K?580:754,X=vt?vt[0]:Math.round(yt*ft*ht/zn),j=vt?vt[1]:Math.round(O*ft*N/Ai);(n.width!==X||n.height!==j)&&s.setSize(X,j,!1);let dt=f[J?1:0];dt.userData.revision!==dt.image.revision&&(dt.needsUpdate=!0,dt.userData.revision=dt.image.revision),_.highlights.value=dt,y(),_.turn.value=U,_.parallax.value.set(-Math.sin(U)*1.8/400,-Math.sin(Z)*1.4/580),T.rotation.set(-Z,U,0,"XYZ"),b.rotation.z=K?-.12:0,b.updateMatrixWorld(),T.updateMatrixWorld();let mt=0,St=0,I=K?3:pc(U,Z);if(K){let ct=new H(Math.sin(U)>0?-zn/2:zn/2,it,0).applyMatrix4(T.matrixWorld).applyMatrix4(b.matrixWorldInverse),zt=-nn/ct.z;mt=ct.x*zt,St=ct.y*zt}let _t=b.near/nn,at=ht/(2*I),At=N/(2*I);if(b.projectionMatrix.makePerspective((mt-at)*_t,(mt+at)*_t,(St+At)*_t,(St-At)*_t,b.near,b.far),b.projectionMatrixInverse.copy(b.projectionMatrix).invert(),s.render(p,b),v&&!g){v=!1,i.classList.add("bound");let ct=document.getElementById("inspect-edge");ct&&(ct.hidden=!1)}}let P=new Ur,D=new fe,B=new H;function Y(U,Z){let z=n.getBoundingClientRect();if(!z.width||!z.height)return null;P.setFromCamera({x:2*(U-z.left)/z.width-1,y:1-2*(Z-z.top)/z.height},b);let K=P.ray.applyMatrix4(D.copy(T.matrixWorld).invert());return K.direction.z>=-1e-5?null:(K.at((Ti-K.origin.z)/K.direction.z,B),[zn/2+B.x,Ai/2-B.y])}return{draw:w,paperPoint:Y,refresh(){L=!0,t()},flag(){L=!0}}}function dh(i,t,e,n){let s=t?24:455,r=t?124:102,o=document.createElement("canvas");o.width=Math.round(400*n),o.height=Math.round(r*n);let a=o.getContext("2d");a.setTransform(o.width/400,0,0,o.height/r,0,-s*o.height/r),a.fillStyle=a.strokeStyle="white",a.lineJoin="round";let l=t?e?["name","anni"]:["maison","salon"]:e?["title","number"]:["kanji","zh","line","edition"];for(let u of i.querySelectorAll("g[data-foil]")){let c=u.dataset.foil;if(!l.includes(c)||u.getAttribute("fill")==="white")continue;let h={maison:.79,salon:.75,kanji:.63,edition:.5,zh:.49,line:.415,name:.98,anni:.95,title:.67,number:.76}[c];for(let d of u.querySelectorAll("path")){let f=new Path2D(d.getAttribute("d"));a.save();for(let g of[u,d]){let x=g.transform.baseVal;for(let m=0;m<x.numberOfItems;m++){let{a:p,b,c:M,d:_,e:R,f:T}=x.getItem(m).matrix;a.transform(p,b,M,_,R,T)}}a.globalAlpha=h,a.fill(f),e&&t?(a.globalAlpha=.31,a.lineWidth=c==="name"?2.4:3.5,a.stroke(f)):(a.globalAlpha=.32*h,a.lineWidth=1,a.stroke(f)),a.restore()}}if(e&&!t){a.globalAlpha=.87,a.lineWidth=1.03,a.setLineDash([4,5]),a.lineCap="round",a.stroke(new Path2D("M29 521H371")),a.setLineDash([]);let u=i.querySelector('[id$="-paper-tag"]>g:last-of-type path');u&&!u.closest("[data-foil]")&&a.fill(new Path2D(u.getAttribute("d")))}return{mask:o,y0:s,h:r}}function ph(i,t){let e=["cc-front","cc-back"].map((s,r)=>{let o=i.querySelector("#"+s+">svg");return[dh(o,!0,r,t),dh(o,!1,r,t)]}),n=[new Path2D("M163 567H49Q13 567 13 531V49Q13 13 49 13H351Q387 13 387 49V531Q387 567 351 567H237"),new Path2D("M49 13H351Q387 13 387 49V531Q387 567 351 567H49Q13 567 13 531V49Q13 13 49 13Z")];return(s,r,o,a,l)=>{let u=r?1:0,c=a*(r?-1:1),h=.232+.075*Math.sin(o*.71)+.31*c,d=200+309*Math.sin(o*.603-.95+u*.34)+c*704+l*97,f=(g,x)=>{let m=s.createLinearGradient(d-g,290-h*g,d+g,290+h*g);for(let[p,b]of[[0,0],[.2,.09],[.38,.36],[.48,.91],[.51,1],[.57,.71],[.71,.15],[1,0]])m.addColorStop(p,"rgba(255,249,237,"+x*b+")");return m};s.save();for(let{mask:g,y0:x,h:m}of e[u])s.drawImage(g,0,x,400,m);s.globalCompositeOperation="source-in",s.fillStyle=f(83,.95),s.fillRect(-1,-1,402,582),s.globalCompositeOperation="source-over",s.lineCap="round",s.strokeStyle=f(87,1),s.lineWidth=1.14,s.stroke(n[u]),s.strokeStyle=f(24,.64),s.lineWidth=1.87,s.stroke(n[u]),s.restore()}}var $g=["M25.8 19.8C24 12.2 12 15 5.4 23.5C-1.1 32 2.3 38.7 9 36.9C14 35.5 18.2 30.9 20.7 27.6C17 36.5 21.4 39.5 29 35.1C32.7 32.9 35.8 29.9 38.5 26.4L37.3 25.6C33.4 30.1 27.8 34.7 25.9 33.9C23.4 32.7 29.2 22.7 32.7 16.8L43.2 0.6L36.1 2.1ZM24.3 20.3C23.2 16 17.2 17.2 11.4 25.3C5 34.3 8.4 38 16.8 29.9C20.4 26.6 22.6 23.3 24.3 20.3Z","M33.1 30.5C37.9 24.6 41.5 16.5 46.8 15.6C50.8 14.9 52.4 17.6 50 21.6C47 27 41.6 34 44.7 34.3C48.9 34.6 56.7 25.6 62.8 16.4L69.3 15.7L58.3 33.6C62.8 32.3 68.7 28.6 73.1 24.7L74.1 25.9C69.1 30.6 62.8 34.1 56.9 36.2C48.9 48.7 41.2 53.8 33.8 52.2C26.4 50.6 30.4 40.7 50.7 35.7L55.2 28.8C50.4 34.2 46.6 36.8 42.6 36.7C36.8 36.6 36.3 32.8 41.4 25.3C46.7 17.6 45.7 16.3 41.6 21C39.3 23.6 36.4 28.8 34.2 31.6ZM49.1 38.1C36.3 41.8 28.7 50.4 35.2 50.7C39.8 50.9 44.4 45.6 49.1 38.1Z","M68.1 30.8L67 29.8C72.2 24.5 74.9 20.7 77.4 16.5L84.2 15.8C80.5 21.1 72.2 33.5 76.2 34.1C80.1 34.7 86.7 29.4 91.1 24.3L92.3 25.3C87.1 31.4 79.8 37.1 73.7 36.8C68 36.4 68.2 32.5 71.9 26.6Z","M86.8 4.4Q86.6 8.2 90.4 9.2Q86.1 10.2 83.3 14Q83.2 10.7 79.7 9.2Q83.1 8.5 86.8 4.4Z","M96.3 14.1L96 12.6C103.1 10.4 108.5 7.6 113.9 4.5L116.5 4.5L101.1 32.3Q100 34.4 108.8 34.6L108.1 36L84.1 36L85 34.5Q92.7 34 94.5 31.1L106.8 10.1Z","M50 46Q79 35 111.2 42C119.6 43.8 124.9 43 130.2 40.2C124.8 45.9 117.6 46.1 109.2 44.8C90.4 41.4 72.1 40.1 50 46Z","M130 23.9Q130.8 32.4 138.3 33Q131.2 34 129.6 41Q128.9 34 122 33Q128.9 32.5 130 23.9Z","M138.4 20.4L139.6 23L142.1 24.1L139.5 25L138.5 27.6L137.5 25L134.9 24.1L137.5 23Z"],Jg=i=>i?[300,531.5,.447]:[179.3,553.65,.37];function mh(){let i=$g.map(t=>new Path2D(t));return(t,e,n,s,r)=>{let[o,a,l]=Jg(e),u=1.03*n+(e?.89:0)+(e?-1:1)*s*9+r*4,c=70+103*Math.sin(u);if(c<-28||c>169)return;t.save(),t.translate(o,a),t.scale(l,l);let h=16+s*18,d=t.createLinearGradient(c-39,25-h,c+39,25+h);for(let[f,g]of[[0,0],[.2,.065],[.4,.43],[.5,.94],[.6,.43],[.8,.065],[1,0]])d.addColorStop(f,"rgba(255,255,255,"+g+")");t.globalAlpha=.92,t.fillStyle=t.strokeStyle=d,t.lineWidth=.52,t.lineJoin="round";for(let f of i)t.fill(f,"evenodd"),t.stroke(f);t.restore()}}var{sin:zr,cos:Br,abs:R0,PI:Fs,exp:Kg}=Math,gc=i=>Math.min(1,Math.max(0,i)),gh=i=>Kg(-i*i);var xh=[[19,19,.55],[381,19,.55],[381,561,.55],[19,561,.55]];function vh(i,t,e,n,s,r=!1,o=0){if(s<.044)return;i.save(),i.translate(t,e),i.rotate(o),i.scale(n,n);let a=i.createRadialGradient(0,0,.1,0,0,21);a.addColorStop(0,"#fff"),a.addColorStop(.09,r?"#e4f4ffea":"#fff7cee3"),a.addColorStop(.29,r?"#b1dcff6e":"#ffca7d69"),a.addColorStop(1,r?"#a4d4ff00":"#ffbf7b00"),i.globalAlpha=gc(s),i.fillStyle=a,i.fillRect(-22,-22,44,44),i.globalAlpha=gc(s*1.53),i.fillStyle="#fffef4";for(let l=0;l<8;l++){i.rotate(Fs/4);let u=l%2?1.18:.56,c=(l%2?l%4===3?10:14:5.7)*(.48+s*.74);i.beginPath(),i.moveTo(-u,0),i.quadraticCurveTo(-.39,-1.5,0,-c),i.quadraticCurveTo(.39,-1.5,u,0),i.fill()}i.restore()}function mc(i,t,e,n,s=.35){let r=i.createLinearGradient(t-e,235-s*e,t+e,235+s*e);return r.addColorStop(0,"#ffbcdf00"),r.addColorStop(.24,"#f3bfff49"),r.addColorStop(.48,"#fff4c8"),r.addColorStop(.57,"#fffef5"),r.addColorStop(.75,"#b6f1ff7d"),r.addColorStop(1,"#aaaeff00"),i.globalAlpha=n,r}function xc(i){let t=mh(),[e,n]=Array.from(i.querySelectorAll(".spark")).map(d=>{let f=Math.min(devicePixelRatio||1,1.3);d.width=Math.round(400*f),d.height=Math.round(580*f);let g=d.getContext("2d");return g.setTransform(d.width/400,0,0,d.height/580,0,0),g}),s=i.querySelector("#broche-cloud"),r=new Path2D(s.getAttribute("d")),o=new Path2D;o.rect(0,0,400,580),o.addPath(r);let a=Array.from({length:123},(d,f)=>s.getPointAtLength(s.getTotalLength()*f/123)),l=ph(i,e.canvas.width/400),u=[...i.querySelectorAll(".setting [data-glint]")].map(d=>d.dataset.glint.split(",").map(Number)),c=[...u,...xh],h=Array.from(i.querySelectorAll("#cc-back [data-twinkle]"),d=>d.getAttribute("data-twinkle").split(",").map(Number));return function(f,g,x,m,p){if(p<0){for(let T of[e,n])T.clearRect(0,0,400,580),T.canvas.revision=(T.canvas.revision||0)+1;return}let b=(f?n:e).canvas;b.revision=(b.revision||0)+1;let M=f?n:e;M.clearRect(0,0,400,580),M.save(),l(M,f,g,x,m);let _=210+211*zr(g*.68-.81)+x*480+m*83,R=zr(g*.46)*.1+x*.44;if(M.lineJoin="round",M.lineCap="round",!f){M.save(),M.translate(x*1.8,-m*1.4),M.strokeStyle=mc(M,_,83,.66,.35+R),M.lineWidth=2.47,M.stroke(r),M.strokeStyle=mc(M,_-13,23,.73,.35+R),M.lineWidth=1.76,M.stroke(r);for(let T=0;T<a.length;T++){let{x:C,y:L}=a[T],v=gh((C+(L-235)*(.35+R)-_)/51);if(v<.07)continue;let y=v*Math.pow(.5+.5*Br(T*7.63+1.9*g+x*12),3);y>.55&&T%6===0?vh(M,C,L,.6,y,!1,R):(M.fillStyle="#fffbd3",M.globalAlpha=y*.55,M.beginPath(),M.arc(C-.4,L-.67,.72,0,2*Fs),M.fill())}if(i.dataset.no==="05"){M.save(),M.translate(325,187),M.rotate(14*Fs/180);for(let T=0;T<10;T++){let C=L=>[zr(L*Fs/5)*(L%2?11:22.8),-Br(L*Fs/5)*(L%2?11:22.8)];M.beginPath(),M.moveTo(0,0),M.lineTo(...C(T)),M.lineTo(...C(T+1)),M.closePath(),M.globalAlpha=.58*Math.pow(.5+.5*Br(g*1.19+T*1.88+x*13-m*8),7),M.fillStyle=T%2?"#ccfaff":"#fff",M.fill()}M.restore()}M.restore()}(f?h.concat(xh):c).forEach(([T,C,L],v)=>{let y=zr(.83*g+v*2.4+x*3.6),w=.5+.5*Br(g*(1.63+v%4*.221)+v*4.082+x*8+m*6),P=.05+.18*y*y+.79*Math.pow(w,8)+.64*gh((T+(C-235)*.35-_)/43),D=!f&&v<u.length;vh(M,T+(D?x*1.8:0),C-(D?m*1.4:0),L,gc(P),v===2||v===3||v===11,.17*y+R)}),p>.02&&!f&&(M.fillStyle=mc(M,208+x*645+m*44,79,.17*p,.44+R),M.fill(o,"evenodd")),M.restore(),t(M,f,g,x,m)}}var{min:Vr,max:Hr,abs:Ie,sin:vc,cos:kr,PI:Gr}=Math,sn=Gr/180,ri=(i,t=-1,e=1)=>Vr(e,Hr(t,i));function _h({card:i,dlg:t,show:e,project:n,reset:s,restore:r,rotate:o,ready:a}){let l=i.querySelector(".sheet"),u=i.querySelector(".shade"),c=i.querySelector("#cc-front"),h=i.querySelector("#cc-back"),d=i.querySelector(".setting"),f=matchMedia("(prefers-reduced-motion: reduce)"),g=0,x=0,m=0,p=0,b=0,M=null,_=null,R=!1,T=0,C=0,L,v=-200,y=-200,w=!0,P=!1,D=()=>{!T&&!document.hidden&&P&&(!t||t.open)&&(T=requestAnimationFrame(ot))},B=null,Y=!1,U=!1,Z=104,z=0,K=!1,it,rt=q=>document.getElementById(q),vt=rt("inspect-edge"),yt=rt("edge-angle"),O=uh({button:rt("cc-motion"),label:rt("cc-motion").querySelector("span"),status:rt("cc-motion-status"),available:()=>P&&!U&&(!t||t.open),wake:D,reduced:()=>f.matches}),J=()=>rt("cc-hint"),ft=i.getAttribute("aria-label"),ht=i.querySelector("#broche-cloud"),N=new Path2D(ht.getAttribute("d")),X=document.createElement("canvas").getContext("2d"),j=null;function dt(q){if(!a()||R||U||_)return!1;let k;if(B&&i.classList.contains("bound"))k=B.paperPoint(q.clientX,q.clientY);else{let ut=ht.getScreenCTM();if(ut){let Ct=new DOMPoint(q.clientX,q.clientY).matrixTransform(ut.inverse());k=[Ct.x,Ct.y]}else{let Ct=i.getBoundingClientRect();k=[400*(q.clientX-Ct.left)/Ct.width,580*(q.clientY-Ct.top)/Ct.height]}}return!!k&&X.isPointInPath(N,...k)}function mt(){O.center(),j=_=M=null,x=g=m=p=b=0,ct(!1,!0),a()&&r(),!t&&location.hash==="#illustration"&&history.replaceState(history.state,"",location.pathname+location.search),I()}function St(q,k){let ut=j,Ct=q.timeStamp;if(Ct-k.down>400)return j=null,!1;let Rt=q.pointerType==="touch"?26:11;return ut&&ut.kind===q.pointerType&&Ct-ut.t<360&&Math.hypot(q.clientX-ut.x,q.clientY-ut.y)<=Rt?(mt(),!0):(j={t:Ct,x:q.clientX,y:q.clientY,kind:q.pointerType},!1)}function I(){w=!0,D()}function _t(){Y||(Y=!0,fh(i,I,()=>{B=null,At(!1)}).then(q=>{B=q,B&&(location.hash==="#edge"&&!t?At(!0):I())}).catch(q=>console.warn("\u5361\u8FB9\u6682\u7528\u7EB8\u5F20\u9884\u89C8",q.message)))}function at(q){Z=ri(Math.round(q*2)/2,39,141),yt.value=String(Z),yt.setAttribute("aria-valuetext",Z+" \u5EA6"),I()}function At(q){q&&!B||q===U||(q&&(K=R),U=q,O.detail(U),it=M=_=j=null,m=p=b=0,z=0,i.classList.remove("toy-hit"),i.classList.toggle("macro",U),rt("cc-switch").hidden=U,rt("edge-ui").hidden=!U,vt.setAttribute("aria-pressed",String(U)),i.setAttribute("aria-label",U?"\u5361\u8FB9\u7279\u5199\u3002\u5DE6\u53F3\u952E\u6539\u53D8\u89D2\u5EA6\uFF0C\u4E0A\u4E0B\u952E\u67E5\u770B\u5706\u89D2\uFF0C\u6309 Esc \u8FD4\u56DE\u6574\u5361\u3002":ft),!t&&!U&&location.hash==="#edge"&&history.replaceState(history.state,"",location.pathname+location.search+(K?"#illustration":"")),U?(at(K?129:121),J()&&(J().textContent="3\xD7\u3000\xB7\u3000\u5DE6\u53F3\u8F6C\u52A8\u3000\xB7\u3000\u4E0A\u4E0B\u770B\u5706\u89D2")):(x=g=K?180:0,ct(K,!0),a()&&s()),I())}vt.onclick=()=>At(!U),rt("edge-exit").onclick=()=>At(!1),rt("edge-mid").onclick=()=>{z=0,at(90)},yt.oninput=()=>at(Number(yt.value));let ct=(q,k=!1)=>{(R!==q||k)&&(R=q,c.setAttribute("aria-hidden",String(R)),h.setAttribute("aria-hidden",String(!R)),e(R))},zt=0,Pt=0,A=!1,S=0;function G(q,k=!1){let ut=U?Z:x,Ct=Math.abs(ut-zt)+Math.abs(m-Pt),Rt=!f.matches&&!k&&Ct>(O.active&&!M&&!_?.07:.018);zt=ut,Pt=m;function Et(et,Mt,xt){!Rt&&!A&&v>=0||(A=Rt,L(et,1.5+Mt*2.7+xt*.7,Mt,xt,Rt?Vr(1,Ie(Mt)*4+Ie(xt)*6):-1),v=q)}if(_t(),U){let et=Z*sn;Z<90&&n(et,0,!0),L||(L=xc(i)),Et(Z>90,Math.sin(et),0),B.draw(et,0,q,!0,z,f.matches);return}let Wt=kr(x*sn),Vt=vc(x*sn),Dt=vc(m*sn),F=R?-Vt:Vt,gt=pc(x*sn,m*sn);l.style.transform=`scale(${gt}) rotateX(${m}deg) rotateY(${x}deg)`;let $=i.clientWidth/400;i.style.setProperty("--distance",$*nn+"px"),i.style.setProperty("--leaf-half",$*Ti+"px"),u.style.transform=`translate(${$*(3+5*F)}px,${$*(9+5*Ie(Vt))}px) scale(${Hr(.004,Ie(Wt)**.92)*gt},${gt})`,u.style.opacity=1-.88*Ie(Vt),R||(d.style.transform=`translate(${$*1.8*F}px,${-$*1.4*Dt}px)`,!M?.model&&(k||!_?.click&&Ie(Vt)<.53&&q-y>36)&&(n(Math.atan2(Vt,Wt),m*sn,k),y=q)),L||(L=xc(i)),Et(R,F,Dt),B?.draw(x*sn,m*sn,q,!1,0,f.matches)}function ot(q){if(T=0,!P||document.hidden||t&&!t.open)return;if(q+.35<S){D();return}S=Math.max(S,q-10.4)+1e3/90;let k=w,ut=!1;if(w=!1,U){(k||A)&&G(q),(A||w)&&D();return}let Ct=Vr(64,Hr(1,q-C));if(C=q,_){let Rt=ri((q-_.at)/_.ms,0,1),Et=_.click?Rt*Rt*(3-2*Rt):1-(1-Rt)**3;x=_.from+(g-_.from)*Et,m=_.pitch*(1-Et)+vc(Gr*Rt)*(_.click?3:1.2),Rt===1&&(_=null,x=g=g%360,m=0,ut=!0),k=!0}else if(M)k&&(x=M.angle,m=M.pitch,M.model&&M.moved&&M.to!==M.px&&(o((M.to-M.px)*Gr*1.68/M.w,!1),M.px=M.to));else{let Rt=f.matches?1:1-Math.exp(-Ct*(O.active?.021:.015)),[Et,Wt]=O.sample(),Vt=g+(O.active?Et:p),Dt=O.active?Wt:b,F=Vt-x,gt=Dt-m;Ie(F)+Ie(gt)>.027?(x+=F*Rt,m+=gt*Rt,k=!0):(x!==Vt||m!==Dt)&&(x=Vt,m=Dt,k=ut=!0)}k?(ct(kr(x*sn)<0),G(q,ut)):A&&G(q),(_||w||A||k&&!M&&!ut)&&D()}function pt(q,k){let ut=Ie(q-x);p=b=0,M=null,g=q,f.matches||ut<.28?(_=null,x=g,m=0,ct(kr(x*sn)<0),w=!0,a()&&s()):_={from:x,at:performance.now(),pitch:m,click:k,ms:k?685:Vr(486,204+ut*1.89)},D()}function st(q,k=!0,ut=-1){j=null,i.classList.remove("toy-hit"),U&&At(!1);let Ct=q?180:0;if(!k){x=g=Ct,m=p=b=0,_=M=null,ct(q,!0),w=!0,D();return}let Rt=Ct+Math.round((x-Ct)/360)*360;Ie(Rt-x)>159&&Math.sign(Rt-x)!==ut&&(Rt+=ut*360),pt(Rt,!0)}function Ot(q,k=!1){if(U){it=null;return}if(!M||M.id!==q.pointerId)return;let ut=M;if(M=null,k||lt(q,ut),k||ut.moved)j=null;else if(St(q,ut))return;if(ut.model){ut.moved&&o(k?0:(ut.to-ut.px)*Gr*1.68/ut.w,!0),(q.pointerType!=="mouse"||k||!dt(q))&&i.classList.remove("toy-hit"),I();return}if(!ut.moved&&!ut.interrupted){D();return}x=ut.angle,m=ut.pitch;let Ct=x-ut.anchor,Rt=performance.now()-ut.last<130&&Ie(ut.speed)>.54&&Ie(Ct)>25&&ut.speed*Ct>0,Et=!k&&(Rt||Ie(Ct)>=89.98);pt(ut.anchor+(Et?Math.sign(Ct)*180:0),!1)}function lt(q,k){let ut=q.clientX-k.x,Ct=q.clientY-k.y,Rt=performance.now(),Et=q.clientX-k.px;if((Ie(ut)>k.slop||Ie(Ct)>k.slop)&&(k.moved=!0),!!k.moved){if(k.model){k.to=q.clientX;return}Ie(Et)>.5&&(k.speed=Et/Hr(Rt-k.last,10),k.last=Rt,k.px=q.clientX),k.angle=k.anchor+ri(k.orig-k.anchor+ut/k.w*198,-180,180),k.pitch=f.matches?0:ri(k.origTip-Ct/k.w*35,-14,14)}}i.addEventListener("pointerdown",q=>{if(!q.isPrimary||q.button!==0)return;if(U){it={x:q.clientX,y:q.clientY,a:Z,h:z,id:q.pointerId},i.setPointerCapture(q.pointerId);return}let k=dt(q),ut=!!_;i.classList.toggle("toy-hit",k),k||(p=b=0),_=null,M={id:q.pointerId,model:k,interrupted:ut,down:q.timeStamp,slop:q.pointerType==="touch"?6:3,x:q.clientX,y:q.clientY,px:q.clientX,to:q.clientX,w:i.clientWidth,last:performance.now(),speed:0,anchor:Math.round(x/180)*180,orig:x,origTip:m,angle:x,pitch:m,moved:!1},i.setPointerCapture(q.pointerId),D()}),i.addEventListener("pointermove",q=>{if(U){it?.id===q.pointerId&&(z=ri(it.h+(q.clientY-it.y)*690/i.clientHeight,-278,278),at(it.a+(q.clientX-it.x)*131/i.clientWidth));return}if(M&&M.id===q.pointerId){lt(q,M),w=!0,D();return}if(!M&&!_&&q.pointerType==="mouse"){if(i.classList.toggle("toy-hit",dt(q)),f.matches)return;let k=i.getBoundingClientRect();p=ri((q.clientX-k.left)/k.width-.5,-.5,.5)*37,b=ri(.5-(q.clientY-k.top)/k.height,-.5,.5)*18.8,D()}}),i.addEventListener("pointerleave",()=>{i.classList.remove("toy-hit"),p=b=0,D()}),i.addEventListener("pointerup",q=>Ot(q));for(let q of["pointercancel","lostpointercapture"])i.addEventListener(q,k=>Ot(k,!0));i.addEventListener("dragstart",q=>q.preventDefault()),i.addEventListener("keydown",q=>{if(!(q.metaKey||q.ctrlKey||q.altKey)){if(U){let k={ArrowLeft:-2,ArrowRight:2,ArrowUp:1,ArrowDown:-1}[q.key];q.key==="Escape"&&(q.preventDefault(),At(!1)),k&&(q.preventDefault(),Ie(k)===1?(z=ri(z+k*23,-278,278),I()):at(Z+k));return}if(q.key==="ArrowLeft"||q.key==="ArrowRight"){q.preventDefault();let k=q.key==="ArrowLeft"?-1:1;q.shiftKey&&!R?o(k*.18):_||st(!R,!0,k)}else q.key===" "||q.key==="Enter"?(q.preventDefault(),_||st(!R)):(q.key==="Home"||q.key==="End")&&(q.preventDefault(),q.key==="Home"?mt():st(!0))}});function Ut(){U&&At(!1),_=M=j=null,p=b=m=0,x=g=Math.round(x/180)*180%360,ct(kr(x*sn)<0,!0),w=!0,a()&&s(),D()}return new IntersectionObserver(([q])=>{P=q.isIntersecting,O.sync(),w=!0,P?D():(cancelAnimationFrame(T),T=0)}).observe(i),new ResizeObserver(()=>{w=!0,D()}).observe(i),document.addEventListener("visibilitychange",D),window.addEventListener("beforeprint",Ut),f.addEventListener("change",Ut),t&&t.addEventListener("close",()=>{O.stop(),Ut()}),ct(!1,!0),D(),{go:st,settle:Ut,detail:At,repaint(q){q?B?.flag():B?.refresh()}}}function yh(i){let t=X=>document.getElementById(X),e=t("collector"),n=t("artwork"),s=n.dataset.no,r=s==="01",o=s==="03",a=t("portrait"),l=a.getContext("2d"),u=t("archival"),c=t("save-status"),h,d,f,g,x,m,p,b=0,M=!1,_=0,R=0,{PI:T,cos:C,sin:L,abs:v}=Math,y=matchMedia("(pointer:coarse)").matches?384:500,w=s==="05"?0:s==="04"?.025:o?.083:r?-.084:-.135,P=Math.min(1120,Math.max(760,Math.round(innerHeight*1.05))),D=X=>{c.textContent=X,c.hidden=!X},B=ch(n,()=>{M&&f&&K(b)}),Y=[],U=[];function Z(){if(!f){let St=function(I,_t,at,At,ct){Y.push(new H(I,.06,_t)),U.push(new H);let zt=new Pe({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){vec2 q=2.*v-1.;gl_FragColor=vec4(.29,.105,.16,"+ct+"*exp(-4.*dot(q,q))*(1.-smoothstep(.6,1.,length(q))));}"}),Pt=new Te(new is(at*2,At*2),zt);Pt.rotation.x=-T/2,Pt.position.set(I,.06,_t),Pt.renderOrder=-3,mt.add(Pt)};if(f=i(),!f?.renderer||!f?.model)throw Error("WebGL 2 unavailable");x=new rs,g=new un,x.add(g);let j=f.model.clone(),dt=new Map;j.traverse(I=>{I.visible=!0;let _t=I.material;if(s==="05"&&/^(内层|外层)/.test(I.name)){let at=f.model.getObjectByName(I.name)?.drape;at&&(I.geometry=at.rest)}if(_t?.isShaderMaterial){if(!dt.has(_t)){let at=_t.clone();at.vertexShader.includes("attribute vec3 pileN;")&&(at.vertexShader=at.vertexShader.replace("if(tip.w>1.){",`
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
         }`),dt.set(_t,at)}I.material=dt.get(_t)}}),g.add(j),m=new Re(28,1,1,4e3),g.scale.setScalar([0,.987,.953,.943,.952,.888][+s]);let mt=new un;St(0,-8,95,80,.25),St(-25,46,32,26,.39),St(27,46,32,26,.39),g.add(mt)}let X=f.renderer;p={ratio:X.getPixelRatio(),size:X.getSize(new Xt)},X.setPixelRatio(1),d=0}function z(X,j,dt=0,mt=!1,St=0){if(_=St,R=dt,!f||!M)return;let I=f.renderer;X!==d&&(I.setSize(X,X,!1),a.width=a.height=X,d=X);let _t=oh(.216*Math.tanh(St/.227),.122*Math.tanh(dt/.125));if(g.rotation.set(s==="05"?.115:r?.13:.14,j,0,"XYZ"),g.position.set(g.scale.x*([0,0,4,7,4,5][+s]*C(j)-6*L(j)),[0,-130,-136,-127,-121,-135][+s],-131),ah(m,_t),I.render(x,m),window.collectRaw?.(I.domElement))return;for(let At=0;At<U.length;At++)U[At].copy(Y[At]).applyMatrix4(g.matrixWorld);if(B.compose(l,I.domElement,_t,X,U),h?.repaint(mt),a.hidden=!1,u&&(u.hidden=!0),mt)return;let at=Math.atan2(L(j),C(j));t("faceA").setAttribute("aria-pressed",String(v(at-w)<.02)),t("sideCard")&&t("sideCard").setAttribute("aria-pressed",String(v(v(at)-1.19)<.02)),t("faceB").setAttribute("aria-pressed",String(v(v(at)-T)<.02))}function K(X,j=P){b=X,f&&z(j,X)}function it(){if(!M){e&&!e.open&&e.showModal(),M=!0;try{Z();let X=f.reviewYaw?.()??(location.hash==="#back-card"?T:location.hash==="#side-card"?-1.19:w);K(X),t("pose").hidden=t("cc-front").getAttribute("aria-hidden")==="true"}catch(X){console.warn("\u4F7F\u7528\u9759\u6001\u6536\u85CF\u5361",X),f=null,a.hidden=!0,u&&(u.hidden=!1),t("pose").hidden=!0,D("\u5F53\u524D\u8BBE\u5907\u4F7F\u7528\u6A21\u578B\u7684\u6B63\u9762\u6E32\u67D3\u56FE\u3002")}h&&yt(vt)}}e?(t("showCard").onclick=it,t("cardEnd").onclick=()=>e.close(),e.addEventListener("close",()=>{M=!1,f&&p&&(f.renderer.setPixelRatio(p.ratio),f.renderer.setSize(p.size.x,p.size.y,!1),f.refresh())}),e.addEventListener("click",X=>{X.target===e&&e.close()}),["#card","#side-card"].includes(location.hash)&&it(),window.addEventListener("hashchange",()=>{["#card","#side-card"].includes(location.hash)&&it()})):it(),window.drawDoll=K,window.startDoll=w,t("faceA").onclick=()=>K(w),t("sideCard")&&(t("sideCard").onclick=()=>K(-1.19)),t("faceB").onclick=()=>K(T);let rt=t("turnCard"),vt=!1;function yt(X){vt=X,t("pose").hidden=vt||!f,rt.setAttribute("aria-pressed",String(vt)),rt.querySelector("span").textContent=vt?"\u7FFB\u56DE\u7ED2\u5076":"\u7FFB\u5230\u63D2\u753B",t("cc-hint")&&(t("cc-hint").textContent=vt?"\u5DE6\u53F3\u62D6\u52A8\u7FFB\u56DE\u7ED2\u5076\u3000\xB7\u3000\u53CC\u51FB\u56DE\u6B63":f?"\u7A97\u5185\u8F6C\u73A9\u5076\u3000\xB7\u3000\u7A97\u5916\u7FFB\u5361\u3000\xB7\u3000\u53CC\u51FB\u56DE\u6B63":"\u5DE6\u53F3\u62D6\u52A8\u7FFB\u5361\u3000\xB7\u3000\u53CC\u51FB\u56DE\u6B63")}function O(X,j,dt){if(!M||!f)return;let mt=(I,_t,at)=>v(I)<=_t?I:Math.sign(I)*(_t+at*Math.tanh((v(I)-_t)/at));X=mt(X,.22,.094),j=mt(j,.105,.053),!(v(X-_)+v(j-R)<(dt?1e-4:.006)&&(!dt||d===P))&&z(dt?P:y,b,j,!0,X)}function J(X,j=!0){!M||!f||(b=Math.atan2(L(b+X),C(b+X)),z(j?P:y,b,R,!j,_))}h=_h({card:n,dlg:e,show:yt,project:O,reset:()=>K(b),restore:()=>K(w),rotate:J,ready:()=>M&&!!f});let ft=h.go;if(rt.onclick=()=>ft(!vt),!e){let X=t("tagCompare"),j=t("ref-label"),dt=t("real-tag"),mt=t("ref-progress"),St=t("cc-others");St.onclick=()=>{let _t=t("cc-other");_t.hidden=!_t.hidden,St.setAttribute("aria-expanded",String(!_t.hidden))};let I=_t=>{j.hidden=!_t,X.setAttribute("aria-expanded",String(_t)),X.textContent=_t?"\u6536\u8D77\u539F\u56FE":"\u5BF9\u7167\u539F\u56FE",j.parentElement.classList.toggle("inspecting",_t),_t&&!dt.getAttribute("src")&&(dt.onload=()=>{mt.hidden=!0,dt.hidden=!1},dt.onerror=()=>{mt.hidden=!1,mt.textContent="\u539F\u56FE\u8F7D\u5165\u5931\u8D25\uFF0C\u53EF\u6253\u5F00\u9650\u5B9A\u51FA\u5904\u67E5\u770B\u3002",dt.removeAttribute("src")},dt.src=dt.dataset.src),matchMedia("(max-width: 741px)").matches&&(matchMedia("(orientation: landscape)").matches&&_t?j:n).scrollIntoView({block:"start"})};X.onclick=()=>I(j.hidden),t("hide-ref").onclick=()=>{I(!1),X.focus({preventScroll:!0})},document.addEventListener("keydown",_t=>{_t.key==="Escape"&&!j.hidden&&I(!1)}),location.hash==="#tag"&&I(!0),ft(location.hash==="#illustration",!1),window.addEventListener("hashchange",()=>location.hash==="#edge"?h.detail(!0):ft(location.hash==="#illustration"))}async function ht(X=vt,j=0){await document.fonts.ready,X||(await B.art.decode(),f||await u.decode());let dt=document.createElement("canvas");dt.width=1600,dt.height=2320;let mt=dt.getContext("2d"),St=t(X?"cc-back":"cc-front").querySelector("svg").cloneNode(!0);St.setAttribute("width","1600"),St.setAttribute("height","2320");let I=new Image,_t=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(St)],{type:"image/svg+xml;charset=utf-8"}));try{I.src=_t,await I.decode(),mt.drawImage(I,0,0,1600,2320)}finally{URL.revokeObjectURL(_t)}if(!X){f&&z(1520,b,0,!1,j),mt.drawImage(f?a:u,40,400,1520,1520);let at=n.querySelector("svg.setting").cloneNode(!0);at.setAttribute("width","1600"),at.setAttribute("height","2320");let At=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(at)],{type:"image/svg+xml;charset=utf-8"}));try{let ct=new Image;ct.src=At,await ct.decode(),mt.drawImage(ct,0,0,1600,2320)}finally{URL.revokeObjectURL(At)}}return dt}let N=(X,j="image/png")=>new Promise((dt,mt)=>X.toBlob(St=>St?dt(St):mt(Error(j)),j,.98));t("saveCard").onclick=async function(){if(!this.disabled){this.disabled=!0;try{h.settle();let X=vt,j=await ht(X),dt=await N(j),mt=URL.createObjectURL(dt),St=document.createElement("a");St.download=s+"-"+n.dataset.name+(X?"\xB7\u63D2\u753B\u80CC\u9762":"\xB7\u6536\u85CF\u5361")+".png",St.href=mt,document.body.appendChild(St),St.click(),St.remove(),setTimeout(()=>URL.revokeObjectURL(mt),45e3)}catch(X){D("\u4FDD\u5B58\u672A\u5B8C\u6210\uFF0C\u53EF\u5355\u72EC\u6253\u5F00\u540E\u9009\u62E9\u6253\u5370\u3002"),console.error(X)}finally{this.disabled=!1}}},t("printer")&&(t("printer").onclick=()=>window.print())}function bh(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Oe,u=0;for(let c=0;c<i.length;++c){let h=i[c],d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,f,c),u+=f}}if(e){let c=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+c);c+=i[d].attributes.position.count}l.setIndex(h)}for(let c in r){let h=Mh(r[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(let c in o){let h=o[c][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<o[c].length;++x)f.push(o[c][x][d]);let g=Mh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}return l}function Mh(i){let t,e,n,s=-1,r=0;for(let u=0;u<i.length;++u){let c=i[u];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let o=new t(r),a=new ye(o,e,n),l=0;for(let u=0;u<i.length;++u){let c=i[u];if(c.isInterleavedBufferAttribute){let h=l/e;for(let d=0,f=c.count;d<f;d++)for(let g=0;g<e;g++){let x=c.getComponent(d,g);a.setComponent(d+h,g,x)}}else o.set(c.array,l);l+=c.count*e}return s!==void 0&&(a.gpuType=s),a}var jg=(i,t,e)=>new H(i,t,e),{sin:_n,cos:Os,sqrt:zs,min:Je,max:xe,floor:oi}=Math,hs=(i,t)=>new Me(i,t),Qg=2*Math.PI,_c=7121995,we=()=>(_c=Math.imul(1664525,_c)+1013904223>>>0)/4294967296,We=i=>[0,2,4].map(t=>parseInt(i.slice(t,t+2),16)/255),Wr=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Sh=`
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
`;function t0(i){let t=i.velvet||0,e=i.sheen||0,n=i.metal||0,s=i.glass||0,r=i.alpha!=null;return new Pe({defines:i.sheerSleeve?{SHEER_SLEEVE:1}:{},side:en,transparent:r,depthWrite:!r||i.weave===18,uniforms:{sheen:{value:e},nap:{value:t},metal:{value:n},glass:{value:s},alpha:{value:i.alpha??1},sparkle:{value:i.shimmer||0},diffuseVeil:{value:i.veil||0},silkEye:{value:i.eye?1:0},clothType:{value:i.weave||0}},vertexShader:`attribute vec2 loomUV;varying vec2 silkUV;attribute vec3 tint;attribute float clearance;varying vec3 P,N,V,C;varying float ao;varying vec2 st;
 void main(){vec4 eye=modelViewMatrix*vec4(position,1.);N=normalMatrix*normal;V=-eye.xyz;P=position;C=tint;ao=clearance;st=uv;silkUV=loomUV;
 gl_Position=projectionMatrix*eye;}`,fragmentShader:Sh+`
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
      float u=(P.x-(P.x<0.?-45.55:43.22))/8.55;
      float f=(P.y-(P.x<0.?161.7:160.8))/12.82;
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
             vec2 cell=cloth*.0875;
             cell.x+=.5*mod(floor(cell.y),2.);
             vec2 id=floor(cell);
             vec2 p=fract(cell)-.5+.28*(vec2(hash(id.xyy),hash(id.yxx+4.6))-.5);
             // Local first fundamental form. Correct stretch in the foil
             // pattern without making the stars turn toward the camera.
             vec2 dx=dFdx(cloth),dy=dFdy(cloth);
             float det=dx.x*dy.y-dx.y*dy.x;
             vec3 U=(dFdx(P)*dy.y-dFdy(P)*dx.y)/max(abs(det),1.e-6);
             vec3 W=(dFdy(P)*dx.x-dFdx(P)*dy.x)/max(abs(det),1.e-6);
             float ux=clamp(length(U),.63,1.83);
             float proj=clamp(dot(U,W)/max(.01,length(U)),-.86,.86);
             float wy=clamp(length(W-proj*normalize(U+vec3(.00001))),.65,1.72);
             p=mix(p,vec2(p.x*ux+p.y*proj,p.y*wy),.71);
             float phi=atan(p.x,p.y)+hash(id.xyx+51.)*3.71;
             float a=abs(mod(phi+.6283185,1.256637)-.6283185);
             float r=(.195+.029*hash(id.yxy+23.))*sin(.326)/sin(.326+a);
             float dist=length(p)-r;
             float aa=clamp(.0305*max(fwidth(cloth.x),fwidth(cloth.y)),.006,.083);
             float star=(1.-smoothstep(-aa,aa,dist))*smoothstep(.002,.045,1.-st.y);
             float stamp=hash(id.xyx+vec3(25.,41.3,8.));
             float crinkle=hash(floor(vec3(cloth*4.,glint*1.76)));
             float k=.701+.102*R.y+.077*R.x+.125*pow(abs(R.z),8.)+.23*(glint-.5)+.341*(crinkle-.5)+.26*(stamp-.5);
             k+=.137*cos(5.*phi+.65*stamp+.82*R.x);
             float ray=smoothstep(.48,.96,sin(R.y*6.+R.x*3.88+stamp*4.5));
             float crushed=.72+.28*cos(cloth.x*19.+sin(14.*cloth.y)*1.8);
             float shine=.53*pow(ray,3.)*crushed+.21*smoothstep(.85,1.,crinkle);
             vec3 gold=vec3(1.043,.735,.272)*(.81*k+.17*ray)+vec3(1.,.926,.647)*shine+.085*lobe;
             rgb=mix(rgb,gold,star);opacity=mix(opacity,.973,star);
           }else{
             float pin=smoothstep(.96,.998,glint);
             rgb=mix(rgb,vec3(.735,.531,.313)+.29*R.y,pin*.57);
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
           rgb=C*value+vec3(1.,.974,1.)*luxury*(.59+.41*ao);

         }else{
           float shift=dot(n,v)*5.46+.074*P.x-.144*P.y+R.y*2.2;
           vec3 spectral=.55+.45*cos(shift+vec3(0.,2.1,4.24));
           rgb=mix(C,vec3(.46,.53,.49)+spectral*.58,.4)+.078*top+.21*lobe+.066*fuzz;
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
    if(sparkle>.01){
      float twinkle=smoothstep(.91,1.,speckle)*(.4+.6*pow(max(0.,dot(n,normalize(vec3(.4,.3,.7)))),2.));
      rgb+=sparkle*(.031*sin(P.x*16.)*sin(P.y*19.)+.23*twinkle);
    }
    float organza=sin(P.x*9.+P.z*4.)*sin(P.y*10.+P.z*2.);
    rgb+=organza*.018*diffuseVeil;
    if(P.y<121.&&P.y>9.){
       float chin=smoothstep(77.,114.,P.y)*(1.-smoothstep(110.,121.,P.y))*(1.-smoothstep(29.,77.,length(P.xz)));
       float cuff=exp(-pow(abs(abs(P.x)-53.)/15.,2.)-pow(abs(P.z-20.)/28.,2.))*smoothstep(44.,77.,P.y);
       rgb*=1.-.194*chin-.139*cuff;
       if(clothType>23.5&&clothType<24.5)rgb=vec3(1.,.899,.435)*(.865+.139*ao+.14*n.y)+vec3(.23)*pow(abs(n.z),12.)+.051*(hash(floor(P*22.))-.5);
    }
    if(clothType>23.5)opacity=1.;
    if(clothType<17.5)opacity=alpha==1.?1.:min(1.,opacity*(.82+grain*.22+.48*edge));
    gl_FragColor=vec4(clamp(rgb,0.,1.),opacity);
 }`})}function e0(i){let r=new Uint8Array(2290176),o=(u,c,h)=>oi(u/2.34+72)+144*(oi(c/2.34+9)+142*oi(h/2.34+53)),a=(u,c,h,d)=>{let f=o(u,c,h);f>=0&&f<r.length&&(r[f]=xe(r[f],d))};for(let{geometry:u,style:c}of i){if(c.alpha&&c.weave!==18||c.ignore)continue;let h=u.attributes.position.array,d=u.index.array,f=c.weight||241;for(let g=0;g<d.length;g+=3){let x=d[g]*3,m=d[g+1]*3,p=d[g+2]*3,b=h[x],M=h[x+1],_=h[x+2],R=h[m]-b,T=h[m+1]-M,C=h[m+2]-_,L=h[p]-b,v=h[p+1]-M,y=h[p+2]-_,w=Je(16,1+oi(xe(Math.abs(R),Math.abs(T),Math.abs(C),Math.abs(L),Math.abs(v),Math.abs(y))/1.75));if(w===1){a(b,M,_,f);continue}for(let P=0;P<=w;P++)for(let D=0;D<=w-P;D++)a(b+(R*P+L*D)/w,M+(T*P+v*D)/w,_+(C*P+y*D)/w,f)}}let l=[];for(let[u,c]of[[4.42,.62],[8,.47],[14.9,.43],[24,.45]])for(let h=0;h<24;h++){let d=h*2.39996,f=(h+.5)/12-1,g=zs(1-f*f);l.push([u*g*Os(d),u*f,u*g*_n(d),c/u])}for(let{geometry:u,style:c}of i){let h=u.attributes.position.array,d=u.attributes.normal.array,f=new Float32Array(h.length/3);for(let x=0,m=0;x<h.length;x+=3,m++){let p=h[x],b=h[x+1],M=h[x+2],_=d[x],R=d[x+1],T=d[x+2],C=0;if(!c.ignore)for(let L=0;L<l.length;L++){let v=l[L],y=_*v[0]+R*v[1]+T*v[2];if(y<1.27)continue;let w=r[o(p+v[0],b+v[1],M+v[2])];w&&(C+=w*v[3]*y)}f[m]=xe(.13,Je(1,1-C*774e-6-.45*Math.exp(-xe(0,b)/5.3)))}let g=u.index.array;for(let x=0;x<2;x++){let m=new Float32Array(f.length),p=new Uint16Array(f.length);for(let b=0;b<g.length;b+=3){let M=g[b],_=g[b+1],R=g[b+2];m[M]+=f[_]+f[R],m[_]+=f[R]+f[M],m[R]+=f[M]+f[_],p[M]+=2,p[_]+=2,p[R]+=2}for(let b=0;b<f.length;b++)f[b]=f[b]*.38+.62*(p[b]?m[b]/p[b]:f[b])}u.setAttribute("clearance",hs(f,1))}}function wh(){_c=7121995;let i=[],t=new un,e=(l,u,c)=>{l.index||l.setIndex(Array.from({length:l.attributes.position.count},(f,g)=>g)),l.attributes.normal||l.computeVertexNormals();let h=l.attributes.position;if(!l.attributes.tint){let f=typeof u.color=="string"?We(u.color):u.color,g=new Float32Array(h.count*3);for(let x=0;x<h.count;x++)g.set(f,3*x);l.setAttribute("tint",hs(g,3))}let d=new Te(l,t0(u));return d.name=c||"Detail",d.renderOrder=u.order||0,t.add(d),i.push({geometry:l,style:u,mesh:d}),d},n=(l,u,c,h,d,f=!1,g=!0)=>{let x=[],m=[],p=[],b=[],M=g?c:c+1,_=typeof u.color=="string"?We(u.color):u.color;for(let T=0;T<=h;T++)for(let C=0;C<M;C++){let L=Qg*C/c,v=T/h,y=d(L,v);if(x.push(...y.slice(0,3)),p.push(C/c,v),m.push(...y[3]||_),T===h||!g&&C===c)continue;let w=T*M+C,P=T*M+(C+1)%M;f?b.push(w,w+M,P,P,w+M,P+M):b.push(w,P,w+M,P,P+M,w+M)}let R=new Oe;return R.setAttribute("position",hs(x,3)),R.setAttribute("uv",hs(p,2)),R.setAttribute("tint",hs(m,3)),R.setIndex(b),e(R,u,l)},s=(l,u,c,h,d=[0,0,0],f=35)=>{let g=new Pr(1,f,Math.max(12,Math.ceil(f*.66))).scale(...h);return g.applyMatrix4(new fe().makeRotationFromEuler(new dn(...d))),g.translate(...c),e(g,u,l)},r=(l,u,c,h,d=!1,f=0,g=8)=>{let x=new ei(c.map(p=>jg(...p)),d,"catmullrom",.48),m=new Ir(x,f||xe(16,c.length*2),h,g,d);return e(m,u,l)};function o(){let l=i.filter(c=>c.mesh.name==="\u8D34\u9762\u5E73\u7EE3");if(!l.length)return;let u=bh(l.map(c=>c.geometry));for(let c of l)i.splice(i.indexOf(c),1),t.remove(c.mesh),c.geometry.dispose(),c.mesh.material.dispose();e(u,l[0].style,"\u8D34\u9762\u5E73\u7EE3")}function a(l=1){o(),e0(i);let u=i0(i,l);return t.add(u),t.name="05 \xB7 \u661F\u306E\u30D5\u30A7\u30A2\u30EA\u30FC",t}return{ell:s,put:e,sheet:n,pipe:r,finish:a,pieces:i}}function n0(i,t,e,n){let s=oi(i),r=oi(t),o=oi(e),a=4;for(let l=s-1;l<=s+1;l++)for(let u=r-1;u<=r+1;u++)for(let c=o-1;c<=o+1;c++){let h=Math.imul(l,73856093)^Math.imul(u,19349663)^Math.imul(c,83492791);h=Math.imul(h^h>>>16,2146121005),h=Math.imul(h^h>>>15,2221713035),h^=h>>>16;let d=l+.13+.0029*(h&255)-i,f=u+.13+.0029*(h>>>8&255)-t,g=c+.13+.0029*(h>>>16&255)-e,x=d*d+f*f+g*g;x<a&&(a=x,n[0]=d,n[1]=f,n[2]=g,n[3]=(h>>>24)/255-.5)}}function i0(i,t){let e=[0,0,0,0],n=[],s=0;for(let{geometry:p,style:b,mesh:M}of i){if(!b.pile)continue;let _=p.attributes.position.array,R=p.index.array,T=new Uint16Array(R.length/3),C=t*(b.density||2.9);for(let L=0;L<R.length;L+=3){let v=R[L]*3,y=R[L+1]*3,w=R[L+2]*3,P=_[y]-_[v],D=_[y+1]-_[v+1],B=_[y+2]-_[v+2],Y=_[w]-_[v],U=_[w+1]-_[v+1],Z=_[w+2]-_[v+2],z=.5*zs((D*Z-B*U)**2+(B*Y-P*Z)**2+(P*U-D*Y)**2),K=oi(z*C+we());T[L/3]=K,s+=K}n.push([p,b,T,M.name])}let r=new Dr,o=4,a=[],l=[];for(let p=0;p<=o;p++)if(l.push(-1,p/o,0,1,p/o,0),p<o){let b=2*p;a.push(b,b+1,b+2,b+2,b+1,b+3)}r.setAttribute("position",hs(l,3)),r.setIndex(a);let u=new Uint8Array(s),c=new Float32Array(s*4),h=new Float32Array(s*4),d=new Int8Array(s*3),f=new Uint8Array(s*4),g=0;r.userData.furIntervals=[];for(let[p,b,M,_]of n){let R=g,T=p.index.array,C=p.attributes.position.array,L=p.attributes.normal.array,v=p.attributes.tint.array,y=p.attributes.clearance.array;for(let w=0;w<T.length;w+=3){let P=T[w],D=T[w+1],B=T[w+2],Y=3*P,U=3*D,Z=3*B;for(let z=0;z<M[w/3];z++,g++){let K=zs(we()),it=1-K,rt=K*we(),vt=K-rt,yt=C[Y]*it+C[U]*rt+C[Z]*vt,O=C[Y+1]*it+C[U+1]*rt+C[Z+1]*vt,J=C[Y+2]*it+C[U+2]*rt+C[Z+2]*vt,ft=L[Y]*it+L[U]*rt+L[Z]*vt,ht=L[Y+1]*it+L[U+1]*rt+L[Z+1]*vt,N=L[Y+2]*it+L[U+2]*rt+L[Z+2]*vt,X=1/(zs(ft*ft+ht*ht+N*N)||1);ft*=X,ht*=X,N*=X;let j=y[P]*it+y[D]*rt+y[B]*vt,dt=_n(O*.16+.91*Os(yt*.17)+J*.11),mt=Os(yt*.19+2.12*dt+J*.17),St=_n(.44*yt+.096*O+2.3*Os(J*.287)+1.44*mt),I=Os(.351*O-.29*J+.8*St+mt),_t=b.napDir||0,at=_t!==0&&b.lock,At=we(),ct=at&&At<.345,zt=at&&At>.943,Pt=ct?.865:zt?.636:.253,A=.248*St+.255*mt+.128*_n(J*.21)+Pt*(we()-.5),S=-(b.fall||.59)+.207*I+Pt*(we()-.5),G=.231*_n(yt*.26+I)+Pt*(we()-.5),ot=b.lock?_n(.749*yt-.161*O+.625*J+.982*dt+.73*mt+1.3*_n(.106*yt+.041*O-.213*J)):0,pt=0,st=0;if(at){let Dt=_t===1?3.98:_t===3?3.89:_t===2?3.47:3.13;n0((yt+.96*dt+1.21*mt)/Dt,(O+.88*St+1.17*dt)/(Dt*1.11),(J+.84*I+.52*mt)/Dt,e);let F=ct?.104:zt?.137:_t===2?.149:_t>=4?.172:.209;st=e[3],pt=Math.sqrt(e[0]**2+e[1]**2+e[2]**2)-.5,A=.8*A+F*e[0]-.153*ot+.221*st,S+=F*e[1]-.061*ot,G+=F*e[2]-.09*ot}if(b.napDir===1&&J>8){let Dt=xe(-.62,Je(1,(O-158)/28));A+=yt*.0034+.131,S+=1.2*Dt+.118*_n(yt*.166+J*.19)}else if(_t===1){let Dt=_n(.086*O-.129*yt+.34*dt);A+=ft*.15+.21*Dt,S+=.32+.22*mt-.25*Dt}else if(_t===6)A+=.026*(O-22.1)+.086*ht,S+=.22-.022*yt+.131*St,G-=.111;else if(b.napDir===2)A+=yt*.0048+.07,S+=.55+.011*(O-149.1)+.143*mt-.32*xe(0,Je(1,(140-O)/13));else if(b.napDir===3){let Dt=xe(0,Je(1,(O-138)/42));A+=Math.sign(yt)*(.03+Dt*(yt<0?.37:.247))+.197*ot+.159*dt,S-=.073+.18*Dt+.122*St,G+=.177*I}else b.napDir===4?(A+=.198*_n(O*.11+J*.21)+.112*ft,S+=.131*mt+.147*ht):_t===5&&(S+=.24+.24*ht,A+=.26*ft);let Ot=A*ft+S*ht+G*N;A-=Ot*ft,S-=Ot*ht,G-=Ot*N;let lt=(typeof b.pile=="function"?b.pile(yt,O,J):b.pile)*(at?ct?.47+.24*we():zt?1.08+.208*we():1.007+.096*st+.286*(we()-.5)-.128*pt:.65+.48*we())*(.69+.31*j);if(O<10&&(lt=Je(lt,xe(.06,O-.075)*.886)),b.napDir===2){let Dt=.99339478*O-.114746688*(J-33.5),F=yt<0?-45.55:43.22,gt=(Dt-(yt<0?155.08:156.44))/13.1,$=(yt-F+(yt<0?-.49:.91)*gt)/9.01,et=zs($*$+gt*gt),Mt=Math.hypot((yt-.8)/6.02,(Dt-144.9)/4.76),xt=et<Mt,wt=xt?et:Mt,Zt=xe(-8.97,Je(9.29,yt)),$t=133.59+2.38*((Zt-.16)/9.13)**2-.075*Zt,It=Math.hypot(yt-Zt,Dt-$t);if(It<12&&(lt=Je(lt,1.17+xe(.12,It-.28)*1.18)),wt<1.72){let te=xe(0,Je(1,(wt-.77)*4))*xe(0,1-(wt-1.08)*1.74),pe=xt?$:(yt-.8)/6.02,Ke=xt?gt:(Dt-144.9)/4.76,ze=te*(.53+we()*.47);A=A*(1-.81*te)-pe*ze*(xt?.335:.46),S=S*(1-.83*te)-Ke*ze*(xt?.32:.42)-.115*te;let me=A*ft+S*ht+G*N;A-=me*ft,S-=me*ht,G-=me*N,lt=Je(lt,.52+xe(0,wt-(xt?.787:.719))*(xt?8.55:6.64)),lt+=te*(xt?.29:.33)*we()}}b.ruff&&O<118&&(lt=Je(lt,xe(.26,(O-94.9)*.747)));let Ut=b.lock&&lt>2.71&&we()<.00126;Ut&&(lt*=1.17);let q=.5*(b.thick||.44)*(.744+.443*we())*(ct?1.31:zt?.49:1)/Math.pow(t,.32),k=(_t===2?.56:b.lock?.42:.7)+.17*we();if(b.napDir===2){let Dt=.99339478*O-.114746688*(J-33.5),F=yt<0?-45.55:43.22,gt=(Dt-(yt<0?155.08:156.44))/13.1,$=(yt-F+(yt<0?-.49:.91)*gt)/9.01,et=Math.hypot($,gt);if(et<2.84&&et>.82){let Mt=((ht*k+S)*.99339478-(N*k+G)*.114746688)/13.1,xt=(ft*k+A+(yt<0?-.49:.91)*Mt)/9.01,wt=-(Mt*gt+xt*$)/et;wt>0&&(lt=Je(lt,xe(.39,(et-.945+.071*Math.abs(St)+.029*I)/wt)))}}if(b.ruff&&O<126){let Dt=ft*k+A,F=ht*k+S,gt=N*k+G,$=Math.hypot(Dt,F,gt),et=lt;for(let Mt=0;Mt<=et;Mt+=.36)if(O+Mt*F-b.ruff(yt+Mt*Dt,J+Mt*gt)-q-.32<.14+.174*et*$*xe(0,-ht)){et=xe(.04,Mt-.54);break}for(let Mt=0;Mt<9&&et>.045;Mt++){let xt=!0;for(let wt=1;wt<=9;wt++){let Zt=wt/9,$t=Zt*(1-Zt),It=et*$*.695*$t-.065,te=O+Zt*et*F+ht*It,pe=b.ruff(yt+Zt*et*Dt+ft*It,J+Zt*et*gt+N*It);if(te-pe<q+.44){xt=!1;break}}if(xt)break;et*=.74}lt=et}let ut=b.pinLimit&&O>154&&J>-46&&J<69,Ct=b.wingLimit&&O<145&&J<-18&&Math.abs(yt)<66;if(ut||Ct){let Dt=Ct?b.wingLimit:b.pinLimit,F=Ct?-1:1,gt=ft*k+A,$=ht*k+S,et=N*k+G,Mt=Math.hypot(gt,$,et);for(let xt=0;xt<14&&lt>.04;xt++){let wt=!0;for(let Zt=1;Zt<=9;Zt++){let $t=Zt/9,It=$t*(1-$t),te=It*lt*Mt*.695-.065,pe=yt+lt*$t*gt+ft*te,Ke=O+lt*$t*$+ht*te,ze=J+lt*$t*et+N*te,me=Ct?Dt(pe,Ke):Dt(pe,ze);if((Ct?-ze:Ke)+q+(Ct?.68:.42)>me){wt=!1;break}}if(wt)break;lt*=.76}}if(b.padMask&&J>47){let Dt=ft*k+A,F=ht*k+S,gt=N*k+G,$=Math.hypot(Dt,F,gt),et=b.padMask(yt,O,J),Mt=.677+.366*St+.109*I+.286*ot;if(et<-.28)lt=.036;else if(et<$*lt+1.28)for(let xt=1;xt<=10;xt++){let wt=xt*.1,Zt=lt*wt,$t=.695*wt*(1-wt)*lt*$;if(b.padMask(yt+Dt*Zt+ft*$t,O+F*Zt+ht*$t,J+gt*Zt+N*$t)<-Mt+q*.12){lt=Math.max(.04,lt*(xt-1)/10);break}}}if(b.rouge){let Dt=yt+.28*lt*(ft*k+A),F=.99339478*O-.114746688*(J-33.5)+.28*lt*(ht*k+S);u[g]=Math.min(255,255*b.rouge(Dt,F)*(.975+.027*St+.021*dt))}if(O<18){let Dt=ft*k+A,F=ht*k+S,gt=N*k+G,$=xe(.05,-F)+Math.hypot(Dt,F,gt)*xe(0,-ht)*.174;lt=Je(lt,xe(0,(O-.085-q)/$))}if(b.atSkirt&&lt>.055){let Dt=ft*k+A,F=ht*k+S,gt=N*k+G,$=lt*Math.hypot(Dt,F,gt),et=3+Math.ceil($*3.7);for(let Mt=0;Mt<=et;Mt++){let xt=Mt/et,wt=$*xt*(1-xt)*.695-.065;if(b.atSkirt(yt+lt*xt*Dt+ft*wt,O+lt*xt*F+ht*wt,J+lt*xt*gt+N*wt)){lt=Math.max(0,lt*(Mt-2)/et);break}}}let Rt=4*g,Et=3*g,Wt=.993+.043*(we()-.5)+.019*St+.015*I+.013*dt+.014*ot+.038*st-.045*pt-(ct?.026:0)+(_t===3||_t===1?.022*St+.024*I+.017*ot+.019*st:0),Vt=b.napDir===2?.28+.724*Wt:_!=="\u674F\u9EC4\u7EE3\u9F3B"?Wt:.476+.57*Wt;c[Rt]=yt,c[Rt+1]=O,c[Rt+2]=J,c[Rt+3]=lt===0?0:q,h[Rt]=lt*(ft*k+A),h[Rt+1]=lt*(ht*k+S),h[Rt+2]=lt*(N*k+G),h[Rt+3]=Ut?1.7+we():.65*(we()-.5)+.34*st,d[Et]=ft*127,d[Et+1]=ht*127,d[Et+2]=N*127;for(let Dt=0;Dt<3;Dt++)f[Rt+Dt]=Math.min(255,(v[Y+Dt]*it+v[U+Dt]*rt+v[Z+Dt]*vt)*255*Vt);f[Rt+3]=j*255}}r.userData.furIntervals.push([_,R,g])}r.setAttribute("rootWidth",new On(c,4)),r.setAttribute("tip",new On(h,4)),r.setAttribute("cheekTone",new On(u,1,!0)),r.setAttribute("pileN",new On(d,3,!0)),r.setAttribute("pigment",new On(f,4,!0)),r.instanceCount=s;let x=new Pe({side:en,vertexShader:Sh+`
 attribute float cheekTone;attribute vec4 rootWidth,tip,pigment;attribute vec3 pileN;
 centroid varying vec3 dye;centroid varying float across;
 void main(){
   across=position.x;
   float t=position.y;vec3 n=normalize(normalMatrix*pileN),end=normalMatrix*tip.xyz;
   vec3 p=(modelViewMatrix*vec4(rootWidth.xyz,1.)).xyz;
   vec3 v=normalize(-p);
   vec3 right=normalize(cross(v,end+vec3(.0001,.0001,.0001)));
   float bend=t*(1.-t);
   vec3 centre=p+end*t+n*(bend*length(end)*.695-.065)+right*min(tip.w,.5)*bend*(1.81+1.95*sin(6.283*t+tip.w*5.91));
   centre+=position.x*right*rootWidth.w*(1.-.197*t-.764*t*t);
   if(rootWidth.y<17.){
      vec3 up=normalize(normalMatrix*vec3(0.,1.,0.));
      centre+=up*max(0.,.016-rootWidth.y-dot(centre-p,up));
   }
   gl_Position=projectionMatrix*vec4(centre,1.);
   dye=lightCloth(pigment.rgb,n,v,pigment.a,0.,1.)*(.911+.103*t+.037*min(.5,tip.w))+.021*t;
   float white=smoothstep(.852,.94,pigment.g);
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
 }`,fragmentShader:"centroid varying vec3 dye;centroid varying float across;void main(){float velvet=.006-.02*min(1.,across*across);gl_FragColor=vec4(dye+velvet,1.);}"}),m=new Te(r,x);return m.name="\u7ED2\u9762",m.frustumCulled=!1,m}var{sin:Q,cos:Lt,PI:Yt,sqrt:ai,pow:$0,min:Ce,max:ie,exp:Le,abs:ce}=Math,ve=2*Yt,De=(...i)=>new H(...i),bc=(i,t)=>Array.from({length:i},(e,n)=>t(n*ve/i)),Sc=(i,t)=>Array.from({length:i+1},(e,n)=>t(n/i)),Qt=(i,t,e)=>i+(t-i)*e,wc=i=>ie(0,Ce(1,i)),bt=i=>(i=wc(i),i*i*(3-2*i)),Ci=(i,t)=>Math.sign(i)*ce(i)**t;function fs(i,t=!1,e=.46){let n=new ei(i.map(s=>De(...s)),t,"catmullrom",e);return s=>n.getPoint(s)}var Eh={color:"f9d5db",velvet:1,pile:9.65,thick:.522,density:4.11,lock:!0,fall:.44,napDir:1},Zr={color:"fffffe",pile:7,velvet:1,thick:.473,density:3.91,lock:!0,fall:.63};var Th=.115,Ec=Q(Th),Ac=Lt(Th),us=(i,t)=>(i+Ec*(t-33.5))/Ac,ds=(i,t)=>i*Ac-Ec*(t-33.5);function s0(i){for(let{geometry:t,style:e}of i){let{position:n,normal:s}=t.attributes;if(typeof e.pile=="function"&&!e.adjusted){let r=e.pile;e.pile=(o,a,l)=>r(o,ds(a,l),l),e.adjusted=!0}for(let r=0;r<n.count;r++){let o=n.getY(r),a=n.getZ(r),l=us(o,a),u=e.foot?bt((o-1)/11)*bt((a-23)/18):bt((o-9)/25);n.setY(r,ie(.035,Qt(ie(.06,.974*(o-.72)),l,u)));let c=s.getX(r),h=s.getY(r)*Qt(1,Ac,u),d=s.getZ(r)-Ec*s.getY(r)*u,f=Math.hypot(c,h,d)||1;s.setXYZ(r,c/f,h/f,d/f)}t.computeBoundingSphere()}}function Ch(i){let s=new Float32Array(133225).fill(150);for(let{geometry:r,mesh:o}of i){if(!/头巾|脸颊/.test(o.name))continue;let a=r.attributes.position.array,l=r.index.array;for(let u=0;u<l.length;u+=3){let c=3*l[u],h=3*l[u+1],d=3*l[u+2];if(Ce(a[c+1],a[h+1],a[d+1])>134)continue;let f=182+2*a[c],g=182+2*a[c+2],x=2*(a[h]-a[c]),m=2*(a[h+2]-a[c+2]),p=2*(a[d]-a[c]),b=2*(a[d+2]-a[c+2]),M=x*b-m*p;if(ce(M)<1e-7)continue;let _=Ce(364,Math.floor(g+ie(0,m,b))),R=Ce(364,Math.floor(f+ie(0,x,p)));for(let T=ie(0,Math.ceil(g+Ce(0,m,b)));T<=_;T++)for(let C=ie(0,Math.ceil(f+Ce(0,x,p)));C<=R;C++){let L=((C-f)*b-(T-g)*p)/M,v=((T-g)*x-(C-f)*m)/M;if(L<0||v<0||L+v>1)continue;let y=C+365*T;s[y]=Ce(s[y],a[c+1]*(1-L-v)+a[h+1]*L+a[d+1]*v)}}}return(r,o,a=0)=>{let l=182+r*2,u=182+o*2,c=Math.floor(l),h=Math.floor(u),d=c+365*h;if(c<=a||h<=a||c+a>=363||h+a>=363)return 146;if(!a)return Qt(Qt(s[d],s[d+1],l-c),Qt(s[d+365],s[d+365+1],l-c),u-h);let f=145;for(let g=-a;g<=a;g++)for(let x=-a;x<=a;x++)f=Ce(f,s[d+g*365+x]);return f}}function yc(i,t,e=1,n=!1){let o=new Float32Array(103874).fill(-160);for(let{geometry:a,mesh:l}of i){if(!t.test(l.name))continue;let u=a.attributes.position.array,c=a.index.array,h=d=>n?ds(u[d+1],u[d+2]):u[d+1];for(let d=0;d<c.length;d+=3){let f=c[d]*3,g=c[d+1]*3,x=c[d+2]*3,m=u[f]+167,p=h(f),b=u[f+2]*e,M=u[g]-u[f],_=h(g)-p,R=u[x]-u[f],T=h(x)-p,C=M*T-_*R;if(!(ce(C)<1e-7))for(let L=Math.ceil(m+Ce(0,M,R));L<=m+ie(0,M,R);L++)for(let v=Math.ceil(p+Ce(0,_,T));v<=p+ie(0,_,T);v++){let y=((L-m)*T-(v-p)*R)/C,w=((v-p)*M-(L-m)*_)/C;if(y<0||w<0||y+w>1||v<0||v>=311)continue;let P=L+334*v;o[P]=ie(o[P],(1-y-w)*b+e*(u[g+2]*y+u[x+2]*w))}}}return(a,l,u=0)=>{let c=Math.round(a)+167,h=Math.round(l);if(!u)return o[c+334*h]??-160;let d=-160;for(let f=-u;f<=u;f++)for(let g=-u;g<=u;g++)d=ie(d,o[c+g+334*(h+f)]??-160);return d}}var Tc=3.76,Cc=i=>(i-692)/Tc,qr=i=>(1255-i)/Tc;function r0(i){let{sheet:t}=i,e=288,n=83,s=181.45,r=v=>[93.95-3.5*v-2.3*v*v,s+v*(70.7+3.95*v)],o=v=>2*(v-s)/(70.7+ai(ie(1,70.7**2+15.8*(v-s)))),a=(v,y)=>{let w=o(y),P=(v+1.1*w)/r(w)[0];return ai(ie(0,1-ce(P)**2.33-ce(w)**(w<0?2.51:2.15)))},l=v=>2.5+.74*bt((v-135)/50)-2.82*bt((v-187)/53),u=(v,y)=>{let w=a(v,y),P=2.26*Le(-(((ce(v)-45)/27)**2+((y-144)/24)**2)),D=3.39*Le(-((v/32)**2+((y-152)/28)**2));return l(y)+w*(68.87+P+D+1.5*bt((y-195)/44))},c=(v,y)=>{let w=56;for(let P=0;P<17;P++)w=u(v,us(y,w));return w},h=(v,y)=>{let w=Ci(Lt(v),.913),P=Ci(Q(v),Q(v)>0?.903:.714),D=y*(w*(73.82-4.33*P-1.16*P*P)-1.27*ie(P,0))-.4,B=155.93+y*(39.3*P+2.69*P*P-.67*w+1.31*w*w*Ce(P,0)*-1.8);return[D,B,c(D,B)]},d=[[-45.55,157.75,1.07],[43.22,156.9,-1.71]],f=146.94,g=(v,y)=>ce((v+.4)/(73.82-4.33*(y-155.93)/39))**2.17+ce((y-155.93+.009*v)/(y<156?36.61:41.99))**(y<156?2.8:2.215),x=(v,y)=>{let[w,P,D]=d[+(v>=0)],B=(y-P)/12.78;return Ce(Math.hypot((v-w-D*B)/8.38,B),Math.hypot((v-.54)/5.83,(y-f)/4.31),Math.hypot((v+.18)/1.38,(y-135.32)/2.57))},m=(v,y)=>{let w=v-(v>0?54.8:-56.2),P=y-(v>0?133.35:133.47)+w*(v>0?.17:-.136),D=(w/11.8)**2+(P/6.89)**2;return(.58*Le(-D)+.16*Le(-.5*D))*(1-bt((g(v,y)-.744)/.257))},p=We("fffefd"),b=We("ffa9c2"),_=t("\u767D\u7ED2\u8138\u988A\u4E0E\u816E\u7EA2",{...Zr,napDir:2,pile:(v,y)=>{let w=x(v,y);return .18+(4.12*bt((w-.82)/.32)+5.86*bt((w-1.1)/.86))*(1-.22*bt((g(v,y)-.7)/.35))*(1+.51*bt((131-y)/11))},rouge:m,density:5.62,thick:.435},e,n,(v,y)=>{let[w,P,D]=h(v,y),B=x(w,P),Y=1-.177*Le(-(((B-.96)/.2)**2));return[w,P,D,Wr(p,b,.34*m(w,P)+.078*bt((y-.88)/.12)).map(U=>U*Y)]},!0),T=t("\u7C89\u7ED2\u5934\u5DFE\u4E0E\u540E\u8111",{...Eh,pile:(v,y,w)=>{let P=1-bt((g(v,y)-1.08)/.62);return 2.1+bt((us(y,w)-108)/12)*(8.87-2.07*P*bt((w-3)/24)-2.44*bt((y-232)/22))}},e,155,(v,y)=>{let w=Ci(Lt(v),.8583690987124464),P=Ci(Q(v),Q(v)<0?2/2.51:2/2.15),[D,B]=r(P),Y=D*w-1.1*P;if(y<=.5){let[vt,yt,O]=h(v,1),J=Q(Yt*y),ft=Qt(vt,Y,J),ht=Qt(us(yt,O),B,J),N=y===0?O:u(ft,ht),X=1-.092*bt((ce(ft)-69)/18)-.024*bt((ht-231)/22)-.059*bt((125-ht)/12);return[ft,ds(ht,N),N,Wr(We("ffdae5"),We("fff7f8"),.38*(1-bt(J/.18))).map(j=>j*X)]}let U=Yt*(y-.5),Z=y===1?0:Lt(U),z=Y*Z,K=s+(B-s)*Z,it=Le(-((z/3.94)**2))*Q(U)**2,rt=l(K)-(63.74+1.18*bt((K-135)/41))*a(z,K)+1.17*it;return[z,ds(K,rt),rt,We("ffdae5").map(vt=>vt*(1-.071*it-.08*bt((ce(z)-72)/19)))]},!0),C=_.geometry.attributes,L=T.geometry.attributes;for(let v=0;v<e;v++){let y=n*e+v,w=De().fromBufferAttribute(C.normal,y).add(De().fromBufferAttribute(L.normal,v)).normalize();C.normal.setXYZ(y,w.x,w.y,w.z),L.normal.setXYZ(v,w.x,w.y,w.z),L.position.copyAt(v,C.position,y)}for(let[v,y,w]of d)t("\u5D4C\u5165\u5F0F\u70DF\u7D2B\u773C",{color:"85808b",eye:!0,weight:94},104,46,(P,D)=>{let B=Q(P)*Q(D*Yt*.5),Y=Ci(Lt(P),.924)*Q(D*Yt*.5),U=v+8.55*Y*(1-.074*B)+w*B,Z=y+B*12.82;return[U,Z,c(U,Z)+3.3*ie(0,Lt(D*Yt*.5))**.79-.24]},!0);t("\u674F\u9EC4\u7EE3\u9F3B",{color:"f2d98d",weave:1,pile:.81,density:5.3,thick:.27,velvet:.75},80,30,(v,y)=>{let w=.54+5.87*Lt(v)*y,P=f+4.78*Q(v)*y-.054*w;return[w,P,c(w,P)+2.44*ai(ie(0,1-y*y))-.16]},!0),t("\u5C0F\u5706\u53E3\u523A\u7EE3",{color:"736875",weave:10},47,22,(v,y)=>{let w=-.18+1.21*Lt(v)*y,P=135.32+2.57*y*Q(v);return[w,P,c(w,P)+.32+1.16*ai(ie(0,1-y*y))]},!0);for(let v of[-1,1]){let y=v<0?[[355,375,375,21,0,0],[368,351,403,23,6,.2],[391,326,409,25,9,.41],[436,288,393,31,13,.55],[490,253,386,35,14,.57],[550,226,373,36,15,.57],[615,211,355,36,15,.48],[677,204,335,35,14,.39],[729,212,324,33,13,.31],[769,229,302,30,8,.19],[777,264,264,29,0,.1]]:[[351,978,978,19,0,.2],[361,1016,954,21,6,.31],[380,1044,963,23,9,.47],[415,1086,982,28,11,.59],[460,1115,994,32,14,.62],[509,1137,1003,32,15,.57],[566,1161,1013,31,15,.44],[630,1179,1021,30,15,.36],[695,1181,1045,29,14,.24],[739,1164,1070,28,11,.17],[756,1141,1090,27,7,.1],[762,1116,1116,25,0,0]],w=fs(y.map(([D,B,Y,U])=>[Cc((B+Y)*.5),qr(D),U]),!1,.42),P=fs(y.map(([,D,B,,Y,U])=>[ce(D-B)*.5/Tc,Y,U]),!1,.42);t(v<0?"\u94F6\u5E3D\u4FA7\u5782\u8033":"\u53F3\u4FA7\u5782\u8033",{...Eh,napDir:3,pile:11.82,fall:.579,density:4.98,thick:.51},158,138,(D,B)=>{let Y=w(B),U=P(B),Z=Q(D),z=Z*U.x,K=Le(-(((Z+.29)/.28)**2+((B-.23)/.16)**2)),it=1-.052*Z*Z-.091*bt((-Z-.5)/.33)-.153*K;return[Y.x+v*z,Y.y+.54*Q(B*Yt)*Lt(Z*4),Y.z-z*U.z+U.y*Lt(D)*(1-.38*K)+1.41*Q(Yt*B)*Lt(5*Z+.37),We("ffdae4").map(rt=>rt*it)]},v>0)}}function Ah(i,t){let{ell:e,sheet:n,pipe:s}=i,r=t<0,o=r?-28.69:24.85,a=r?26.41:29.31,l=r?24.86:23.32,u=_=>(r?25.79:23.94)+.97*_+1.05*_*_,c=_=>_*(r?2.27:4.72)+t*.31*(1-_*_)-t*1.29*bt((-_-.21)/.62),h=(_,R,T)=>49.3+27.72*T+4.91*R+(r?-1.24:-1.33)*t*_-10.84*ie(0,-T)**1.4,d=(_,R)=>{let T=(R-a)/l,C=(_-o-c(T))/u(T);return[C,T,ai(ie(0,1-C*C-T*T))]},g=(r?[[563.1,1186.72,19.02,23.1,-.36],[528.02,1140.19,10.07,14.36,-.28],[566.97,1119.71,11.01,15.69,.12],[601.83,1143.4,10.96,14.5,.156]]:[[821.6,1181.21,16.11,22.53,.699],[791.21,1141.36,9.09,15.6,.321],[827.91,1111.63,8.4,15.62,-.21],[855.65,1129.1,5.79,13.88,.209]]).map(([_,R,T,C,L],v)=>{let y=Cc(_),w=qr(R);for(let P=0;P<8;P++){let D=h(...d(y,w)),B=bt((w-1)/11),Y=ds(Qt(.974*(w-.72),us(w,D),B),D);w+=(qr(R)-Y)*.85}return{x:y,y:w,a:T/3.76,b:C/3.76,ca:Lt(L),sa:Q(L),pad:!v}}),x=(_,R)=>{let T=99;for(let C of g){let L=_-C.x,v=R-C.y,y=(L*C.ca-v*C.sa)/C.a,w=(v*C.ca+L*C.sa)/C.b,P=ai(y*y+w*w);T=Ce(T,(P-1)*C.a)}return T},m=(_,R)=>-.29*Le(-((x(_,R)/1.41)**2))-.16*Le(-((x(_,R)/3.28)**2)),p=(_,R)=>h(...d(_,R))+m(_,R);n("\u524D\u4F38\u7684\u7ED2\u811A",{...Zr,foot:!0,pile:(_,R,T)=>{let C=8.69+1.14*bt((R-12)/12);return T<46?C:.019+(C-.019)*bt((x(_,R)+.72)/2.45)},density:5.38,thick:.487,napDir:4,padMask:(_,R,T)=>{if(T<47)return 25;let C=ds(R,T),L=bt((C-1)/11);return x(_,Qt(R/.974+.72,C,L))},fall:.34},188,141,(_,R)=>{let T=Lt(R*Yt),C=Q(R*Yt)*Lt(_),L=Q(R*Yt)*Q(_),v=o+u(T)*C+c(T),y=a+l*T,w=L>.37?Le(-((x(v,y)/1.63)**2)):0;return[v,y,h(C,T,L)+(L>0?m(v,y)*bt(L/.39):0),We("fffcfd").map(P=>P*(1-.057*w))]});for(let[_,R]of g.entries()){let T=(w,P,D=0)=>{let B=R.a*w*(1+(R.pad?-.094:.061)*P+.024*w*P),Y=R.b*P*(1-.016*w),U=R.x+B*R.ca+Y*R.sa,Z=R.y+Y*R.ca-B*R.sa,z=p(U,Z)+.157+.217*ie(0,1-w*w-P*P);return[U,Z,z+D]},C=R.pad?"e7b5be":"e2b8c0",L=R.pad?"f8dbe3":"fbdce2";n("\u8DB3\u5E95\u7EE3\u9762",{color:C,weave:10,foot:!0,sheen:.19,weight:29},96,25,(w,P)=>T(P*Lt(w),P*Q(w)),!0);let v=R.pad?32:19,y={weave:10,foot:!0,weight:9,sheen:.33};for(let w=0;w<v;w++){let P=(w+.5)/v*2-1,D=ai(1-P*P),B=Sc(20,U=>{let Z=D*(2*U-1),z=Q(Yt*U),K=.061*Z*(1-P*P)+z*.096*D,it=w*.861;return T(.991*Z,P+K+.007*z*Q(it+7*U),.117+.114*z+.039*Q(7*U+it)-.139*(1-bt(Ce(U,1-U)/.113)))}),Y=Wr(We(C),We(L),.34+.113*Lt(3.73*w)+.124*Q(w));s("\u8D34\u9762\u5E73\u7EE3",{...y,color:Y},B,R.b*1.065/v,!1,23,8)}for(let w of[-1,1]){let P=(D,B)=>{let Y=Yt*2*B,U=D*(R.pad?44:29),Z=.987+(w*.019*Q(U)+.035*Lt(Y))*(R.pad?1:1.48);return T(Lt(D)*Z,Q(D)*Z,.366+.088*w*Lt(U)+.161*Q(Y))};n("\u7EE3\u7EBF\u56DE\u9488",{...y,color:w===1?L:C},R.pad?264:174,8,P,!0)}}}var Rh={color:"c6c4d0",weave:19},o0={color:"b5a3b4",weave:15,sheen:.55},Ph={color:"f6cdd8",weave:15,sheen:.48},Mc={color:"ead4dd",weave:20,alpha:.54,weight:52,order:4},Xr={color:"d6cedc",weave:21,sheen:.45},a0={color:"ead7c9",weave:23,alpha:.52,weight:62,order:7},yn=(i,t,e)=>De(Cc(i),us(qr(t),e),e);function c0(i,t,e){let n=i.geometry,s=n.attributes.uv,r=new Float32Array(s.count*2);for(let o=0;o<s.count;o++){let a=s.getY(o),l=ve*s.getX(o);if(t>400){let u=49+a*e;r[2*o]=u*Q(l),r[2*o+1]=u*Lt(l)}else r[2*o]=s.getX(o)*t,r[2*o+1]=a*e}return n.setAttribute("loomUV",new ye(r,2)),i}function Yr(i,t,e,n,s,r,o=0){let a=fs(n.map(u=>u.toArray()),!1,.44),l=(u,c)=>{let h=a(c),d=a(Ce(1,c+.001)).sub(a(ie(0,c-.001))).normalize(),f=d.clone().cross(De(0,0,1)).normalize(),g=f.clone().cross(d).normalize(),x=u/Yt-1,m=r(c),p=x*s;return h.addScaledVector(f,Lt(m)*p).addScaledVector(g,Q(m)*p+.128*Lt(u)+.036*Lt(u*2)).addScaledVector(d,o*bt((c-.87)/.13)*x).toArray()};i.sheet(t,e,22,164,l,!1,!1)}function Ih(i,t,e,n,s,r,o,a=!1){let l=Array.from({length:10},(d,f)=>{let g=f*Yt/5+o,x=s*(f%2?a?.607:.726:.997);return De(Q(g)*x,Lt(g)*x,0)}),u=new ei(l,!0,"catmullrom",.59),c=(d,f)=>{let g=u.getPoint(d/ve),x=Q(Yt*f),m=Lt(Yt*f),p=g.x*x,b=g.y*x;if(a)return[n.x+p,n.y+b,n.z-m*r*(1+.29*x*x)+.109*p-.038*b];let M=.759*p+.651*b,_=m*r*(1+.29*x*x),R=(Lt(.866)-1)*M-Q(.866)*_;return[n.x+p+.759*R,n.y+b+.651*R,n.z+Q(.866)*M+Lt(.866)*_]},h=i.sheet(t,e,180,76,c,!a);if(!a){let d=h.geometry.attributes.position,f=new Float32Array(2*d.count);for(let g=0;g<d.count;g++){let x=d.getX(g)-n.x,m=d.getY(g)-n.y,p=d.getZ(g)-n.z,b=(Lt(.866)-1)*(.759*x+.651*m)+Q(.866)*p;f[2*g]=x+.759*b,f[2*g+1]=m+.651*b}h.geometry.setAttribute("loomUV",new ye(f,2))}i.pipe(t+"\u5305\u7F1D",{color:a?"dec480":"aaa6b7",weave:4,shimmer:.55},bc(170,d=>c(d,.5)),a?.186:.291,!0,220,6)}function l0(i){let t=yn(526,332,33),e=yn(421,86,49.5),n=e.clone().sub(t).normalize(),s=De(n.y,-n.x,0).normalize(),r=s.clone().cross(n).normalize(),o=(c,h,d)=>t.clone().addScaledVector(s,h*Lt(c)).addScaledVector(r,h*.934*Q(c)).addScaledVector(n,d),a=34.75,l=t.distanceTo(e);i.sheet("\u94F6\u4E1D\u5C16\u5E3D",Rh,422,102,(c,h)=>{let d=a*ie(0,1-h)**.811*(1+.109*Q(h*Yt)+.016*Q(4*c+1.7*h)+.012*Q(9*c+3.74*h));return o(c,d,l*h).addScaledVector(s,2.28*Q(h*Yt)).toArray()},!1),i.sheet("\u5E3D\u5E95\u94F6\u7F0E",{color:"ac9fb4",weave:8},156,9,(c,h)=>o(c,h*a*(1+.016*Q(4*c)+.012*Q(9*c)),0).toArray(),!0);for(let c of[0,1]){let h=i.sheet("\u9999\u69DF\u7EB1\u5E3D\u6A90",a0,422,38,(d,f)=>{let g=14*d+c*1.67+.67*Q(5*d)+.85*f*Q(4*d+c),x=Q(g)+.26*Lt(2*g+.44)+.24*Q(7*d+1.17),m=34.85+f*(c?16.9:20.4)+f*(2.42*Q(9*d+c)+1.36*Lt(17*d-c))+.82*f*x,p=(c?6:3)*l/102+f*((c?6.82:-6.08)+(c?6.12:5.38)*x+2.35*Lt(7*d)+.81*Q(26*d-.83*f)),b=bt((-Lt(d)-.29)/.56),M=(c?6:3)/102,_=a*(1-M)**.811*(1+.109*Q(M*Yt)+.016*Q(4*d+1.7*M)+.012*Q(9*d+3.74*M)),R=o(d,m+(_-34.85)*(1-f)-b*f*1.9,p+b*(c?13.7:18.64)*f);return R.y+=2.6*f*bt((-R.z-3)/9),R.addScaledVector(s,(1-f)*2.28*Q(M*Yt)).toArray()},!0);c0(h,271,23)}let u=fs([[338,505,18],[358,417,21],[435,349,23],[551,305,24],[673,290,24],[798,317,26],[887,350,26],[946,400,26],[973,501,21]].map(c=>yn(...c).toArray()));i.sheet("\u70DF\u7D2B\u7F0E\u9762\u5934\u7B8D",o0,26,218,(c,h)=>{let d=u(h),f=(c/Yt-1)*3.26;return[d.x,d.y-.39*f+.24*Lt(c),d.z+f]},!1,!1),Yr(i,"\u5E3D\u5C16\u7C89\u98D8\u5E26",Ph,[[422,111,45],[370,169,47],[310,265,47],[269,352,51],[238,425,55]].map(c=>yn(...c)),2.63,c=>.03+.87*bt(c),-.61),Yr(i,"\u5E3D\u5C16\u70DF\u7D2B\u98D8\u5E26",{color:"705767",weave:15},[[423,123,43],[362,213,45],[333,278,51],[304,393,55],[290,496,61]].map(c=>yn(...c)),2.19,c=>.24+1.2*bt(c*1.36),.32)}function h0(i){let t=yn(398,945,43),e=yn(224,745,68),n=e.clone().sub(t).normalize(),s=n.clone().cross(De(0,0,1)).normalize(),r=s.clone().cross(n);i.pipe("\u661F\u6756\u76F4\u6746",{color:"d3ced6",weave:4,metal:.46},[t.toArray(),e.toArray()],2.64,!1,80,24);for(let o=0;o<9;o++){let a=o*ve/9;i.pipe("\u661F\u6756\u7EDE\u4E1D",{color:o%2?"9e97a2":"e3e1e6",weave:4,shimmer:.58},Sc(76,l=>t.clone().lerp(e,l).addScaledVector(s,2.62*Lt(a)).addScaledVector(r,2.62*Q(a)).toArray()),.206,!1,76,5)}Ih(i,"\u661F\u6756\u94F6\u661F",Rh,yn(201,730,69.1),18.42,6.11,-.66),Yr(i,"\u661F\u6756\u98D8\u5E26",Ph,[[238,775,65],[246,853,66],[247,963,69],[250,1044,68],[256,1114,68]].map(o=>yn(...o)),2.22,o=>.1+.88*Q(Yt*o)*.87,.46),Yr(i,"\u661F\u6756\u98D8\u5E26",{color:"f2b4c9",weave:15},[[241,774,68],[285,867,67],[305,942,66],[289,1041,65],[258,1104,67]].map(o=>yn(...o)),1.99,o=>1.104-.171*Q(o*6.5))}function u0(i){for(let t of[-1,1]){let e=t<0,n=Ch(i.pieces),s=e?De(-56,95.3,24):De(57,95.6,19),r=e?De(-.855,-.177,.491):De(.937,-.219,.274);r.normalize();let o=De(0,1,0).cross(r).normalize(),a=r.clone().cross(o),l=(P,D,B=0)=>{let Y=Q(Yt*D),U=-Lt(Yt*D),Z=(e?15.37:16.11)*Y**.79*(1+.079*U)+B,z=s.clone().addScaledVector(r,U*(e?27.4:22.1)).addScaledVector(a,Lt(P)*Z).addScaledVector(o,Q(P)*Z*1.075),K=bt((.44-U)/1.39);z.z-=15.8*K,z.x-=t*(e?6.85:12.63)*K,z.y+=Y*Y*(e?2.71:1.6)+1.71*K;let it=n(z.x,z.z)-3.5;return z.y-=ie(0,z.y-it)*.94,z.toArray()},u=i.pieces.find(P=>P.mesh.name==="\u73CD\u73E0\u7070\u7D2B\u7F0E\u8EAB").geometry,c=540,h=e?429:112,d=31,f=28,g=20,x=4*(f+g),m=u.attributes.position,p=m.clone(),b=u.index.array,M=[],_=[];for(let P=0;P<b.length;P+=6){let D=b[P],B=D%c-h,Y=Math.floor(D/c)-d;if(!(B>=-f&&B<f&&Y>=-g&&Y<g))for(let U=0;U<6;U++)M.push(b[P+U])}let R=(P,D)=>new H().fromBufferAttribute(p,P+c*D);for(let P=-27;P<=27;P++)for(let D=-39;D<=39;D++){let B=D/f,Y=P/g,U=ie(ce(B),ce(Y));if(U<1||U>1.32)continue;let Z=Qt(U/Math.hypot(B,Y),1,bt((U-1)/.32)),z=h+D*Z,K=d+P*Z,it=Math.floor(z),rt=Math.floor(K),vt=R(it,rt).lerp(R(it+1,rt),z-it).lerp(R(it,rt+1).lerp(R(it+1,rt+1),z-it),K-rt),yt=(d+P)*c+h+D;m.setXYZ(yt,vt.x,vt.y,vt.z),U===1&&_.push({a:(Math.atan2(B,Y)+ve)%ve,pt:new H().fromBufferAttribute(m,yt),l:yt})}_.sort((P,D)=>P.a-D.a),u.setIndex(M),u.computeVertexNormals();let T=_.map(({a:P,pt:D,l:B})=>{let Y=.538+.012*Q(4*P+t)+.009*Lt(3*P-.4),U=De(...l(P,Y)),Z=Lt(P),z=Q(P),K=a.clone().multiplyScalar(Z).addScaledVector(o,z),it=U.clone().sub(D);return{l:B,a:P,sleeve:rt=>{let vt=Q(Yt*rt),yt=Q(7*P+.7*rt)+.46*Q(11*P-.4*rt)+.33*Lt(14*P-1.45*rt),O=.57*Q(5*P+rt*.7)+.47*Lt(3*P+.41),J=vt*(1.87+.44*yt+.31*O+.48*Z)+.79*Q(Yt*2*rt)*vt,ft=(1.49+.46*yt+.32*Q(Yt*rt*2+3*P))*bt(rt/.136)*bt((1-rt)/.12),ht=D.clone().addScaledVector(it,rt).addScaledVector(K,J+ft);return ht.y+=.61*vt,ht.toArray()},plush:rt=>{if(rt>=1)return l(P,Y+(1-Y)*(rt-1));let vt=D.clone().addScaledVector(it,rt),yt=Q(Yt*rt);return vt.addScaledVector(K,-1.68*yt-.47*Q(2*Yt*rt)*yt),vt.y+=.18*yt,vt.toArray()}}}),C=P=>T[Math.round(x*P/ve)%x],L=i.sheet("\u70EB\u91D1\u661F\u7EB1\u8896",{...Mc,sheerSleeve:!0},x,60,(P,D)=>C(P).sleeve(D),!0,!1);L.userData.sewn=T.map(P=>P.l);let v=L.geometry.attributes.uv,y=new Float32Array(v.count*2);for(let P=0;P<v.count;P++){let D=P%(x+1);y[2*P]=(D===x?ve:T[D].a)*16.36,y[2*P+1]=v.getY(P)*27.6}L.geometry.setAttribute("loomUV",new ye(y,2));let w=i.sheet(e?"\u6301\u6756\u7ED2\u624B":"\u7ED2\u624B",{...Zr,pile:8.47,density:5.23,napDir:5,fall:.41},x,124,(P,D)=>{let B=Math.round(124*D);return C(P).plush(B<60?B/60:1+(B-60)/64)},!0);w.userData.cuffRow=60}}function f0(i){let{sheet:t}=i,e=Ch(i.pieces),n=540,s=(N,X,j=3)=>ie(N,X)+ie(0,j-ce(N-X))**2/(4*j),r=(N,X,j=3)=>-s(-N,-X,j);function o(N,X){let j=[];for(let{geometry:mt,mesh:St}of i.pieces)if(N.test(St.name)){let I=mt.attributes.position.array,_t=new Float32Array(I.length);for(let at=0;at<I.length;at+=3)_t[at]=I[at],_t[at+1]=I[at+2]+130,_t[at+2]=I[at+1];j.push({mesh:St,geometry:{index:mt.index,attributes:{position:{array:_t}}}})}let dt=yc(j,N,X);return(mt,St,I=1)=>X*dt(mt,St+130,I)}function a(N){let X=Lt(N),j=Q(N)**2,dt=39.78+1.2*Lt(N*2)+.84*Q(N*9)+.61*Lt(N*16),mt=dt*Q(N),St=dt*X,I=83.9+2.33*X-6.11*j+.61*Q(6*N);return[mt,I,St]}t("\u73CD\u73E0\u7070\u7D2B\u7F0E\u8EAB",Xr,n,60,(N,X)=>{let[j,dt,mt]=a(N),St=1-.169*X+.009*Q(X*Yt),I=e(j*.831,mt*.831)-.16,_t=St+.025*Q(Yt*X)*Q(5*N+.83*X);return[j*_t,Qt(dt,I,X),mt*_t]},!1);function l(N){let X=N.map(([j,dt],mt)=>{if(!mt||mt===N.length-1)return 0;let[St,I]=N[mt-1],[_t,at]=N[mt+1],At=(dt-I)/(j-St),ct=(at-dt)/(_t-j);return At*ct>0?2*At*ct/(At+ct):0});return j=>{if(j<=N[0][0])return N[0][1];for(let dt=1;dt<N.length;dt++)if(j<=N[dt][0]){let[mt,St]=N[dt-1],[I,_t]=N[dt],at=(j-mt)/(I-mt);return Qt(St,_t,bt(at))+at*(1-at)*(I-mt)*((1-at)*X[dt-1]-at*X[dt])}return N.at(-1)[1]}}let u={color:"efe9eb",weave:25,sheen:.48},c=We(u.color),h=l([[0,0],[.14,15.49],[.23,24.69],[.32,32.14],[.418,39.33],[.56,43.21],[.65,42.36],[.81,39.81],[1,39.24]]),d=l([[0,0],[.14,13.15],[.23,19.35],[.32,26.07],[.418,32.62],[.56,36.77],[.65,36.49],[.815,36.6],[1,40.53]]),f=l([[0,.21],[.14,.237],[.225,.41],[.294,1.89],[.35,4.76],[.421,9.85],[.5,15.86],[.61,30.4],[.73,46.6],[.88,65.2],[1,81]]),g=(N,X)=>{let[j,dt,mt]=a(N),St=1-X,I=bt((St-.73)/.27),_t=Q(N),at=Lt(N),At=bt((at+.068)/.98),ct=bt((.12-at)/.91),zt=f(St),Pt=bt(St/.43)*(1-bt((St-.62)/.34)),A=h(St)*_t*(1+.053*at*at-.032*At*Pt)+.28*Pt,S=d(St)*at*(1+.048*_t*_t-.236*At*Pt)-2.27*Pt,G=zt-6.01-.0026*A*A+.51*Q(.16*A)+.015*A,ot=ct*bt((St-.19)/.125)*(1-bt((St-.51)/.09)),pt=Le(-((G/.66)**2))*ot,st=Le(-((G/3.96)**2))*ot,Ot=.72*Q(A*.426+zt*.112)+.38*Q(A*.69-zt*.214)+.33*Lt(.77*A+.125*zt),lt=.56*Lt(5*N+.13*zt)+.49*Q(6*N-.087*zt)+.16*Q(15*N-.19*zt),Ut=Le(-(((ce(A+.18*zt)-28)/2.9)**2))*ct*Le(-(((zt-15)/11)**2)),q=.59*lt*Pt-.99*Ut-.34*pt+.49*st*Ot,k=A+_t*q,ut=S+at*q,Ct=zt+At*Pt*1.28+.11*pt+.23*st*Ot+.32*lt*Pt*bt((St-.24)/.22),Rt=1-.036*pt-.025*st-.049*Ut-.073*bt((zt-27)/43)-.091*ct*Le(-((A/20)**2+((zt-21)/17)**2));return[Qt(k,j,I),Ct+(dt-81)*I,Qt(ut,mt,I),c.map(Et=>Et*Rt)]},x=140,m=t("\u7EF8\u7F0E\u5750\u8EAB",u,n,x,g,!0).geometry,p=n/2-20,b=n/2+20,M=54,_=74,R=[];for(let N=_;N>M;N--)R.push([p,N]);for(let N=p;N<b;N++)R.push([N,M]);for(let N=M;N<_;N++)R.push([b,N]);for(let N=b;N>p;N--)R.push([N,_]);let T=[];for(let N=0;N<x;N++)for(let X=0;X<n;X++){if(X>=p&&X<b&&N>=M&&N<_)continue;let j=6*(N*n+X);for(let dt=0;dt<6;dt++)T.push(m.index.getX(j+dt))}m.setIndex(T),m.computeVertexNormals();let C=R.map(([N,X])=>g(ve*N/n,X/x)),L=22.6,v=C.map(([N,X])=>Math.atan2(X-L,N)),y=l([[0,0],[.17,4.35],[.3,8.59],[.5,15.38],[.69,22.49],[.84,26.42],[.95,28.17],[1,28.39]]),w=l([[0,10],[.21,15.67],[.4,18.55],[.59,19.46],[.76,17.1],[.909,10.68],[.97,6.58],[1,0]]);t("\u88D9\u540E\u7ED2\u5C3E",{...Zr,pile:10.68,density:5.68,thick:.496,napDir:6,fall:.36},R.length,82,(N,X)=>{let j=Math.round(N*R.length/ve)%R.length,[dt,mt,St]=C[j],I=v[j],_t=Q(Yt*X),at=bt(X/.36),At=Q(I),ct=Lt(I),zt=w(X)+_t*(.33*Q(3*I+.42)+.31*Lt(5*I-X*3.44)+.21*Q(8*I+3*X)),Pt=zt*1.058*ct+1.81*X+.87*_t+.91*At*_t,A=L+zt*(.938+.018*At)*At+.73*_t*ct-1.33*X;return[Qt(dt,Pt,at),Qt(mt,A,at),Qt(St,-38.42,bt(X/.34))-y(X)-.63*_t*At-.33*_t*ct]},!0);let P=yc(i.pieces,/绸缎坐身/);for(let{mesh:N,geometry:X}of i.pieces)if(N.name==="\u524D\u4F38\u7684\u7ED2\u811A"){let j=X.attributes.position;for(let dt=0;dt<j.count;dt++){let mt=j.getX(dt),St=j.getY(dt),I=j.getZ(dt);if(I>49)continue;let _t=bt((49-I)/31),at=1-bt((St-11)/30),At=I+_t*(4.22-1.7*at),ct=s(St-_t*(3.85+1.65*at),.48,7.53);j.setY(dt,ct);let zt=Math.floor(mt),Pt=Math.floor(ct),A=(G,ot)=>P(zt+G,Pt+ot,1),S=Qt(Qt(A(0,0),A(1,0),mt-zt),Qt(A(0,1),A(1,1),mt-zt),ct-Pt);j.setZ(dt,s(S+.72,At,4))}X.computeVertexNormals(),X.computeBoundingSphere()}let D=o(/绒脚/,1),B=l([[-180,48],[-168,48.7],[-158,55.2],[-142,39.1],[-135,41.1],[-130,47],[-119,40.35],[-106,61],[-95,49],[-86,44],[-77,37],[-68,37.7],[-58,43],[-51,46.1],[-43,44.2],[-36,48.25],[-27,58.11],[-20,53.2],[-14,48.41],[-7,47.8],[-1,49.2],[11,46.6],[17,46.37],[23,49.2],[33,59.76],[41,55.7],[48,45.1],[58,37.93],[68,36.4],[75,40.68],[89,54],[106,65],[114,51.7],[122,44],[137,53],[149,46],[156,48.6],[164,43.8],[175,47],[180,48]]),Y=l([[-180,80],[-166,82],[-157,76],[-139,89],[-126,83],[-113,101],[-103,100],[-95,110],[-87,114.6],[-76,106.4],[-66,110.6],[-54,98.1],[-44,99],[-31,92.4],[-17,93],[-10,97.6],[0,94.7],[15,97.28],[29,92],[34,95],[43,93.4],[57,101.3],[66,104.8],[78,96.9],[92,98.2],[111,94],[123,95],[135,87],[146,90],[157,78],[168,82],[180,80]]),U=l([[-180,.919],[-170,.82],[-157,.957],[-136,.93],[-122,.863],[-111,.927],[-100,.832],[-84,.952],[-72,.868],[-64,.907],[-49,.941],[-41,.948],[-30,.927],[-20,.881],[-13,.815],[-6,.826],[2,.779],[11,.845],[17,.829],[23,.779],[32,.863],[41,.896],[53,.936],[66,.899],[83,.983],[102,.919],[124,.883],[145,.964],[158,.911],[176,.895],[180,.919]]),Z=l([[-180,4.1],[-168,1.8],[-155,5.3],[-139,2],[-117,7],[-104,2.3],[-94,3.4],[-78,1.9],[-63,4.3],[-48,1.84],[-37,2.41],[-28,1.63],[-20,6.8],[-15,4.5],[-10,1.36],[-6,6.73],[-1,6.72],[4,3.2],[10,1.84],[16,5.12],[24,4.82],[34,1.41],[41,2.68],[53,1.87],[69,4.25],[92,2.3],[121,4.19],[151,1.8],[168,5.2],[180,4.1]]),z=new Float32Array(n*109*2),K=l([[90,38],[102,34.6],[114,30.5],[127,26.9],[138,24.8],[149,23.9],[164,24.8],[175,25.7],[180,25.8]]),it=l([[-180,13.1],[-169,11.41],[-161,4.78],[-154,-1.8],[-145,-1.3],[-138,.65],[-131,2.16],[-126,8.19],[-119,19.6],[-103,29.9],[-93,38],[0,41],[92,37],[111,30.6],[119,23.11],[127,8.8],[133,1.55],[141,-2.51],[150,-2.39],[155,-1.68],[165,7.3],[172,12.93],[180,13.1]]),rt=l([[-180,69.7],[-166,72.52],[-155,78.7],[-146,80.1],[-131,80.8],[-118,79.4],[-98,97],[0,98],[96,95.9],[115,84.4],[127,76.6],[136,78.6],[148,79.74],[154,79.97],[165,73.1],[176,69.9],[180,69.7]]),vt=bc(n,N=>{let X=Math.round(N*n/ve),j=360*X/n-(X>n/2?360:0),[dt,mt,St]=a(N),I=Math.hypot(dt,St),_t=Lt(N),at=Q(N),At=bt((_t-.41)/.47),ct=bt((ce(at)-.58)/.34),zt=bt((-.2-_t)/.72),Pt=bt((ce(j)-84)/(j<0?52:40))*(1-bt((ce(j)-(j<0?136:143))/(j<0?26:22))),A=bt((ce(j)-32)/36)*(1-bt((ce(j)-101)/23)),S=bt((ce(j)-139)/25),G=Qt(B(j),24.06+3.77*Lt(8*N+.52)+2.55*Q(7*N+.52)+3.07*Q(14*N)-at*3.41,Pt),ot=Qt(Y(j),60.67+2.61*Q(8*N+.44)+2.94*Q(12*N-.6),Pt)+6.46*S,pt=Qt(U(j)+.015*At+.021*Q(12*N+.26)*At,.87+.057*Q(11*N+.39),Pt),st=Z(j),Ot=10*N+.81*Lt(3*N)+.46*Q(5*N-.72)-.23,lt=17*N+.84*Q(4*N+.7)+.448*Q(7*N)-.19,Ut=24*N+1.05*Lt(4*N-.9)+.71*Q(9*N+.8),q=Lt(Ot+.38*Q(Ot)),k=ce(j),ut=bt((k-79)/28),Ct=13*N+.68*Lt(5*N-.5)+.7*Q(3*N)+.42*Lt(6*N-.43),Rt=8*N-.4*Lt(4*N+.18)+.58,Et=bt((k-148)/19),Wt=bt((k-116)/19)*bt((167-k)/14),Vt=bt((k-94)/27),Dt=Qt(it(j),K(k),Vt),F=rt(j),gt=Q(Ct+.55)+.47*Lt(19*N+.29*Q(6*N)-.3)+.71*Wt*Q(25*N+2.33*Q(3*N)-.81),$=Dt+(2.57-1.6*Et-1.22*Vt*(1-Et))*gt+1.29*Q(Rt+.72),et=F+(1-.81*Et)*(1-.41*Vt)*(2.26*Lt(Rt+1.7)+1.46*gt+.83*Q(17*N+2)),Mt=wt=>{let Zt=bt(wt/.38),$t=Q(Yt*wt),It=bt(wt/.17)*(1-bt((wt-.18)/.45)),te=Lt(Rt+1.04*wt+.32*Q(4*N-1.27*wt)),pe=Ct+.94*wt+.52*Q(6*N-.58*wt),Ke=Lt(pe+.49*Q(pe+.08)),ze=Q(20*N+1.62*wt+.62*Q(7*N)),me=Q(26*N+2.12*wt+.42*Lt(4*N))+.56*Lt(38*N-1.35*wt),rn=.81*te+3.72*Ke+1.48*ze,ci=wt-.028*$t*Wt,Bn=bt((k-147)/17),Mn=Qt(wt*(1+.17*$t)+.102*Wt*wt*$t,1-(1-wt)**2.24,Bn),li=1.36*Q(17*N-.57*wt)+1.95*Lt(8*N+1.56*wt+.37*Lt(6*N))+.58*Q(26*N+.35*wt),bn=Qt(I,et,Mn),Ri=Q(Yt*wt)*(.58+.42*Zt),Ee=bn+Ri*(2.48*(1-Et)+rn*(1.46-.912*Et)+li*(1-Et)+1.45*Q(4*N+.37)+1.21*te)+1.02*me*It,Sn=Vt*bt((k-111)/32)*(1-.53*Et);Ee+=Sn*(2.44*bt((wt-.43)/.39)-5.56*bt((wt-.82)/.22));let kn=Qt(mt,$,ci)+$t*(1.15+1.34*te-1.18*Ke+1.21*ze)+.66*me*It+Sn*1.1*bt((wt-.93)/.07),E=69.34+2.55*Q(N)*Q(N)-.0178*(kn-21.1)**2-.027*(Ee*at-1.8)**2+1.09*Q(4*N+.6)*Q(wt*Yt);return Ee=s(Ee,E,4.82),De(Ee,kn,0)},xt=Qt(pt,.848+.039*Q(9*N-.36)+.021*Lt(15*N+.32)+.022*Wt,ut);return(wt,Zt,$t)=>{if(!wt)return $t&&(z[2*X]=46*at,z[2*X+1]=46*_t),[dt,mt,St];let It=wt<=108?wt/108*xt:xt+(1-xt)*(wt-108)/(Zt-108),te=Q(Yt*It),pe=bt((It-.48)/.52),Ke=bt((It-.02)/.65),ze=lt+.97*It*Q(4*N+.3)-.84*It,me=Lt(Ot+.43*It+.53*Q(Ot+.29*It)),rn=Lt(ze+.46*Q(ze))+.38*Q(Ut+.75*It),ci=(Q(28*N-3.9*It+Q(3*N))+.44*Lt(34*N+.58+2.3*It))*(1-It)**2*Ce(1,It/.11),Bn=Q(13*N+.73*Lt(4*N)+1.47*It),Mn=bt((_t-.856)/.142),li=(me*(3.97+2.68*zt)+rn*(2.39+.7*At)+1.14*Bn)*(1-.674*Mn)+1.43*Q(13*N-.773)*Mn,bn=Q(Ut+1.41*It)+.41*Lt(31*N-1.71*It)+.35*Q(42*N+2.98*It),Ri=ct*(1.9+1.8*q)+zt*(3.15+1.92*Bn),Ee=Qt(I,ot,It)+te*(6.47+1.82*me+1.1*rn+.34*li)+.84*ci+Ri*4.32*It**4*(1-It),ke=Qt(mt,G,It)+te*(1.35+li+2.34*ct)+ci*1.52+(1-.66*At)*1.6*Bn*pe,Sn=bt((It-.61)/.39),kn=bt((It-.78)/.22);if(Ee+=Pt*(8.83*te+5.7*Sn-10.24*kn)+A*(5.82*Sn-14.64*kn),ke+=Pt*(te*(1.65*me+.3*rn)-.79*Sn)+A*(3.61*Sn-4.44*kn+2.77*te),$t){let V=Qt(2.53,st,Ke)+.77*bn+.41*rn+(.29+1.2*te)*Q(ze-.728+1.24*It),Tt=s(1.394,V,1.73)*bt(It/.128),Nt=wc((.93*A+.68*Pt)*bt((It-.52)/.34)+.59*ai(Pt)*bt((ce(j)-130)/16)*bt((It-.39)/.31));Ee+=Nt*Tt+.32*bt(It/.34),ke+=Tt*(1-1.33*Nt)+At*bt((It-.33)/.39)*(2.28+1.79*Q(18*N+.95)+1.35*bn+1.96*Q(12*N+.07)*te);let kt=46+It*(70.4+4.31*ct-4.1*zt),Bt=.011*te*Q(5*N+.81*It),qt=(wt*n+X)*2;z[qt]=kt*Q(N+Bt),z[qt+1]=kt*Lt(N+Bt)}ke+=At*bt((It-.64)/.32)*(1.72+.67*Q(8*N+.15));let E=Ee*at,W=Ee*_t,tt=bt((_t+.25)/.39)*ct*bt(It/.18)*(1-bt((It-.66)/.3));if(tt>0&&(ke=Qt(ke,r(ke,72.6-4.23*bt((Ee-45)/23)+($t?1.72:0),3.76),tt)),_t>-.08){let V=D(E,W,2);ke=s(ke,V+2.7+.31*Q(7*N+It)+($t?2.33:0),5.12)}let nt=1-.072*Le(-(((It-.16)/.235)**2))-.046*ie(0,-me)*te-.041*ct*Le(-(((It-.42)/.3)**2));if(ut>0){let V=Mt(It);if($t){let Tt=.054+.019*bt((It-.65)/.19)*Wt,Nt=Mt(Ce(1,It+Tt)).sub(Mt(ie(0,It-Tt))).normalize(),kt=1.98+.71*Q(21*N+2.66*It)+.31*Lt(31*N-1.44*It)+.26*Lt(10*N),Bt=s(1.13,kt,.93)*bt(It/.117)*(1-.14*Wt*bt((It-.76)/.14))*(1-.38*Et*(1-bt((It-.19)/.21)));V.x-=Nt.y*Bt,V.y+=Nt.x*Bt}Ee=Qt(Ee,V.x,ut),ke=Qt(ke,V.y,ut)}return[Ee*at,ke,Ee*_t,We($t?Mc.color:Xr.color).map(V=>V*nt)]}}),yt=(N,X)=>(j,dt)=>vt[Math.round(j*n/ve)%n](Math.round(dt*N),N,X),O=t("\u5185\u5C42\u96FE\u7D2B\u7F0E\u88D9",Xr,n,134,yt(134,!1),!0),J=t("\u5916\u5C42\u91D1\u661F\u7F51\u7EB1",Mc,n,108,yt(108,!0),!0);J.geometry.setAttribute("loomUV",new ye(z,2));let ft=N=>{let X=N.geometry,j=X.attributes.position,dt=j.count/n-1,mt=Array.from({length:25},(at,At)=>Math.exp(-.5*((At-12)/5)**2)),St=mt.reduce((at,At)=>at+At),I=new Float64Array(n),_t=new Float64Array(n);for(let at=Math.floor(108*.49);at<=dt;at++){let At=at*n;for(let ct=0;ct<n;ct++)I[ct]=j.getY(At+ct),_t[ct]=Math.hypot(j.getX(At+ct),j.getZ(At+ct));for(let ct=0;ct<n;ct++){let zt=360*Ce(ct,n-ct)/n,Pt=bt((zt-104)/19)*bt((at/108-.51)/.405);if(!Pt)continue;let A=0,S=0;for(let ot=0;ot<mt.length;ot++){let pt=(ct+ot+n-12)%n;A+=_t[pt]*mt[ot],S+=I[pt]*mt[ot]}let G=Qt(_t[ct],A/St,.68*Pt);j.setXYZ(At+ct,G*Q(ct*ve/n),Qt(I[ct],S/St,.88*Pt),G*Lt(ct*ve/n))}}X.computeVertexNormals()};ft(O),ft(J),t("\u62BD\u8936\u8170\u7F1D",Xr,n,10,(N,X)=>{let[j,dt,mt]=a(N),St=Math.hypot(j,mt);return[j*(1+.44*Lt(X*ve)/St),dt+.52+.65*Q(X*ve),mt*(1+.44*Lt(X*ve)/St)]},!0)}function d0(i){let t={color:"997e95",weave:15,sheen:.47},e=-2.6,n=109.48,s=43.31,r=yc(i.pieces,/珍珠灰紫缎身|外层金星网纱|内层雾紫缎裙/);for(let o of[-1,1]){i.sheet("\u80F8\u524D\u70DF\u7D2B\u56DE\u73AF",t,37,119,(c,h)=>{let d=Q(Yt*h),f=Lt(Yt*h),g=(c/Yt-1)*(1.58+2.21*d),x=1.69+(o<0?29.45:26.19)*d-g*d*.16,m=e+o*x,p=n+.66+(o<0?1.66:3.22)*d+g-2.82*f*d+.83*d*Q(c)+.68*f,b=s-9.3*d*d-.71*d+(1.46+5.6*d)*f-.37*g+.37*d*Q(c+.52);return[m,p,b]},o<0,!1);let a=(c,h)=>{let d=Q(Yt*h),f=(c/Yt-1)*(1.54+2.57*bt(h/.28)),g=e+o*(2.42+(o<0?17.25:28.36)*h+1.81*d+.89*f),x=n-2.1-h*(o<0?40.3:32.26)+1.04*d+.49*f;return[g,x,.23*Lt(c)+f*(.13-.21*Lt(3*h))+.16*Q(c+5*h)]},l=Sc(120,c=>{let h=44.25+3.5*c;for(let d=0;d<=10;d++){let[f,g,x]=a(d*ve/10,c);h=ie(h,r(f,g,1)+1.6-x)}return[0,0,h]});for(let c=0;c<230;c++)for(let h=1;h<120;h++)l[h][2]=ie(l[h][2],(l[h-1][2]+l[h+1][2])*.5-.001);let u=fs(l);i.sheet("\u80F8\u524D\u5782\u5E26",t,31,130,(c,h)=>{let[d,f,g]=a(c,h);return[d,f,u(h).z+g]},o<0,!1)}i.sheet("\u70DF\u7D2B\u7F0E\u5E26\u7ED3\u5FC3",t,41,76,(o,a)=>{let l=o/Yt-1,u=Ci(Q(a*ve),.74);return[e+l*(3.27+.36*u*u)-.33*u,n+3.6*u+.29*Lt(o)+.27*l,s+4.17*Ci(Lt(a*ve),.73)+.18*l-1.2*u]},!0,!1),i.ell("\u7ED3\u5FC3\u5185\u8936",t,[e,n,40.21],[3.15,3.21,5.75])}function p0(i){let t=De(0,90.61,-47.66);for(let e of[-1,1])for(let n of[!1,!0]){let r=fs((n?[[0,0],[4,11],[14,18],[27,22],[38,24],[36,11],[30,3],[20,-1],[9,-3]]:[[0,0],[9,1],[20,0],[25,-7],[18,-17],[9,-20],[5,-14],[1,-6]]).map(([a,l])=>[a,l,0]),!0,.51),o=(a,l)=>{let u=r(a/ve),c=Qt(n?18:11,u.x,l),h=Qt(n?8:-8,u.y,l),d=-49.38-.39*c-.042*h-2.74*Q(Yt*l)*Q(.19*c+.58)-.088*ce(h)-(n?0:39*bt((-h+2.82)/18));return[(c+1.02)*e,t.y+(n?h+4.89:.54*h-.41),d+(n?-1.2:1.2)]};i.sheet(n?"\u7409\u7483\u4E0A\u7FFC":"\u7409\u7483\u4E0B\u7FFC",{color:"f5dff2",weave:22,alpha:.73,order:n?9:8},167,44,o,e<0),i.pipe("\u80CC\u7FFC\u9999\u69DF\u9501\u8FB9",{color:"e3cc9c",weave:10,shimmer:.39},bc(187,a=>o(a,1)),.413,!0,222,7)}Ih(i,"\u80CC\u7FFC\u661F\u6263",{color:"ffe693",weave:24,sheen:.52},De(0,92.57,-56.3),8.31,3.46,-.12,!0),i.ell("\u80CC\u7FFC\u6697\u6263",{color:"eadcd9",weave:1},[0,92.1,-45.8],[4.21,3.94,9.38])}function m0(i){let r=new Uint8Array(37762200),o=(l,u,c)=>Math.floor(l/.88+185)+370*(Math.floor(u/.88+4)+378*Math.floor(c/.88+135));for(let{mesh:l,geometry:u}of i){if(!/^(内层|外层|绸缎坐身|珍珠灰紫缎身|胸前|烟紫缎带|结心内褶|星杖|烫金|银丝尖帽|香槟纱|帽尖|琉璃|背翼|烟紫缎面头箍)/.test(l.name))continue;let c=u.attributes.position.array,h=u.index.array;for(let d=0;d<h.length;d+=3){let f=h[d]*3,g=h[d+1]*3,x=h[d+2]*3,m=c[f],p=c[f+1],b=c[f+2],M=c[g]-m,_=c[g+1]-p,R=c[g+2]-b,T=c[x]-m,C=c[x+1]-p,L=c[x+2]-b,v=1+Math.floor(3.5*ie(Math.hypot(M,_,R),Math.hypot(T,C,L)));for(let y=0;y<=v;y++)for(let w=0;w<=v-y;w++){let P=o(m+(y*M+w*T)/v,p+(y*_+w*C)/v,b+(y*R+w*L)/v);if(!(r[P]>=2)){for(let D=-1;D<=1;D++)for(let B=-1;B<=1;B++){let Y=P+D+B*370*378;r[Y-370]|=1,r[Y]|=1,r[Y+370]|=1}r[P]=2}}}}let a=(l,u,c)=>ce(l)<158&&u<323&&u>-1&&c>-112&&c<112&&!!r[o(l,u,c)];for(let{mesh:l,style:u}of i)/前伸的绒脚|裙底接腿|裙后绒尾|绒手|头巾|垂耳|白绒脸颊/.test(l.name)&&(u.atSkirt=a)}function Lh(i=1){let t=wh();r0(t),Ah(t,-1),Ah(t,1),s0(t.pieces),l0(t),h0(t),f0(t),u0(t),d0(t),p0(t);let e=g0(t.pieces);m0([...t.pieces,...e]);let n=t.finish(i);for(let{mesh:s,geometry:r}of e){let o=s.geometry.attributes.clearance.clone();for(let a=0;a<o.count;a++){let l=r.attributes.position,u=s.geometry.attributes.position,c=bt(ce(l.getZ(a)-u.getZ(a))/18);o.setX(a,Qt(o.getX(a),.94,c))}r.setAttribute("clearance",o)}return n}function g0(i){let t=[];for(let{mesh:e,geometry:n}of i){if(!/^(内层雾紫缎裙|外层金星网纱)$/.test(e.name))continue;let s=n.clone(),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o),l=r.getY(o),u=r.getZ(o),c=Math.atan2(a,u),h=ce(c)*180/Yt,d=Math.hypot(a,u),f=bt((h-86)/37),g=bt((h-114)/50),x=f*(1+.09*Q(3*c+.16)+.066*Lt(7*c+.6)),m=wc((72-l)/65),p=d+x*m*m*(17.6+3.86*Q(7*c)),b=l+x*(26.9+11.4*g+2.71*Lt(8*c-.9))*bt(m);r.setXYZ(o,a*p/d,b,u*p/d)}s.computeVertexNormals(),s.computeBoundingSphere(),e.drape={rest:n,lift:s},t.push({mesh:e,geometry:s})}return t}yh(()=>{let i=new ss({alpha:!0,antialias:!0,powerPreference:"high-performance"});return i.setClearColor(0,0),{renderer:i,model:Lh(matchMedia("(pointer:coarse)").matches?.5:.81)}});})();
