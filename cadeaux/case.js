(()=>{
 const body=document.body,el=id=>document.getElementById(id);
 const canvas=el('doll'),ctx=canvas.getContext('2d'),change=el('change');
 let angle=0,frame=0,tracking=null,clicked=0,solo=true;
 el('cc-switch').insertBefore(el('cc-motion'),el('saveCard'));
 const hint=document.createElement('span');hint.textContent='双击回正';el('cc-hint').after(hint);
 // Lock the surface for the lifetime of a viewport, including the greeting.
 let side=0,anim=0,painted=NaN,paintedSide=0;
 function measure(){
   if(!solo||!canvas.clientWidth)return;
   side=Math.min(1152,Math.max(720,Math.round(canvas.clientWidth*2)));
 }
 function render(){
   if(!solo||!window.drawDoll)return;
   if(!side)measure();
   if(!side||painted===angle&&paintedSide===side)return;
   window.drawDoll(angle,side);painted=angle;paintedSide=side
 }
 new ResizeObserver(()=>{if(solo){measure();request()}}).observe(canvas);

 window.greet=()=>{
   const a=angle;
   let begin;
   function tilt(t){
      if(!solo||tracking)return;
      begin??=t;
      const u=Math.min(1,(t-begin)/880);
      angle=a+.31*Math.sin(Math.PI*u)**2;
      if(u<1){render();anim=requestAnimationFrame(tilt)}
      else request()
   }
   anim=requestAnimationFrame(tilt)
 };
 function ready(){parent.postMessage('doll-ready',location.origin)}
 window.collectRaw=source=>{
   if(!solo)return false;
   if(source.width!==canvas.width||source.height!==canvas.height){
     canvas.width=source.width;canvas.height=source.height;
   }
   ctx.clearRect(0,0,canvas.width,canvas.height);
   ctx.drawImage(source,0,0);
   return true
 };
 const draw=()=>{
   frame=0;
   render();
 };
 function request(){if(!frame)frame=requestAnimationFrame(draw)}
 function reset(){cancelAnimationFrame(anim);angle=window.startDoll??0;request()}
 canvas.onpointerdown=e=>{if(!e.isPrimary||e.button!==0||tracking)return;cancelAnimationFrame(anim);canvas.setPointerCapture(e.pointerId);tracking={x:e.clientX,a:angle,id:e.pointerId,w:canvas.clientWidth}};
 canvas.onpointermove=e=>{if(!tracking||e.pointerId!==tracking.id)return;
   angle=tracking.a+(e.clientX-tracking.x)*Math.PI*1.96/tracking.w;request()};
 canvas.onpointerup=e=>{
   if(!tracking||e.pointerId!==tracking.id)return;
   if(Math.abs(e.clientX-tracking.x)<5){
     const ms=performance.now();if(ms-clicked<320)reset();clicked=ms
   }else{clicked=0;angle=tracking.a+(e.clientX-tracking.x)*Math.PI*1.96/tracking.w}
   tracking=null;request()
 };
 canvas.onlostpointercapture=canvas.onpointercancel=e=>{if(e.pointerId===tracking?.id){clicked=0;tracking=null;request()}};
 function swap(){
   cancelAnimationFrame(anim);tracking=null;clicked=0;painted=NaN;solo=!solo;body.classList.toggle('solo',solo);
   change.textContent=solo?'查看收藏卡':'看玩偶';
   if(solo){measure();reset()}
   else{
     if(el('turnCard').getAttribute('aria-pressed')==='true')el('turnCard').click();
     window.drawDoll?.(angle);window.dispatchEvent(new Event('resize'))
   }
 }
 change.onclick=swap;
 addEventListener('keydown',e=>{
    if(e.key==='Escape')parent.postMessage('back-to-tree',location.origin);
    if(!solo)return;
    if(e.key==='Home')reset();
    if(['ArrowLeft','ArrowRight'].includes(e.key)){e.stopImmediatePropagation();angle+=(e.key==='ArrowLeft'?-1:1)*.22;request()}
 },true);
 addEventListener('load',()=>{
    if(!window.drawDoll||canvas.width===300){
       swap();change.hidden=true;
    }else reset();
    ready();
 },{once:true})
})();
