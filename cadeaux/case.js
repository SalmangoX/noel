(()=>{
 const body=document.body,el=id=>document.getElementById(id);
 const canvas=el('doll'),ctx=canvas.getContext('2d'),change=el('change');
 let angle=0,frame=0,tracking=null,clicked=0,solo=true;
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
   if(solo)window.drawDoll?.(angle,tracking?560:Math.min(1230,Math.round(Math.max(840,canvas.clientWidth*2))));
 };
 function request(){if(!frame)frame=requestAnimationFrame(draw)}
 function reset(){angle=window.startDoll??0;request()}
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);tracking={x:e.clientX,a:angle,id:e.pointerId}};
 canvas.onpointermove=e=>{if(!tracking||e.pointerId!==tracking.id)return;
   angle=tracking.a+(e.clientX-tracking.x)*Math.PI*1.96/canvas.clientWidth;request()};
 canvas.onpointerup=e=>{
   if(!tracking)return;
   if(Math.abs(e.clientX-tracking.x)<5){
     const ms=performance.now();if(ms-clicked<320)reset();clicked=ms
   }else clicked=0;
   tracking=null;request()
 };
 canvas.onlostpointercapture=canvas.onpointercancel=()=>{tracking=null;request()};
 function swap(){
   solo=!solo;body.classList.toggle('solo',solo);
   change.textContent=solo?'查看收藏卡':'看玩偶';
   if(solo){el('faceA').click();reset()}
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
