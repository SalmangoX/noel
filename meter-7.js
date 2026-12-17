// A short, opt-in preflight before Safari hands the model to Quick Look.
// Sampled colours never leave this page. Only one USDZ is downloaded.
(()=>{
 const dialog=document.getElementById('quick'),tree=document.getElementById('arTree');
 const control=document.getElementById('arMeasure'),hint=document.getElementById('arReading');
 if(!dialog||!tree||!control||!navigator.mediaDevices?.getUserMedia||!window.isSecureContext)return;
 const prompt=hint.textContent,original=tree.getAttribute('href');
 const names={snow:'自然光',warm:'暖光',dusk:'微光'};
 const stop=s=>s?.getTracks().forEach(t=>t.stop());
 let current;
 document.getElementById('arLight').hidden=false;
 function finish(job){
   clearTimeout(job.limit);clearTimeout(job.tick);
   stop(job.stream);
   if(job.video){job.video.pause();job.video.srcObject=null;job.video.remove()}
   if(current!==job)return;
   current=null;dialog.removeAttribute('aria-busy');
   control.textContent='重新测光';
 }
 function cancel(reset){
   if(current)finish(current);
   if(reset){tree.setAttribute('href',original);hint.textContent=prompt;control.textContent='为圣诞树测光'}
 }
 function fail(job){
   if(current!==job)return;
   finish(job);tree.setAttribute('href',original);
   hint.textContent='未能测光，可直接轻点圣诞树放置';
 }
 function analyse(data){
   const luma=[],tone=[];
   for(let i=0;i<data.length;i+=4){
     const r=data[i],g=data[i+1],b=data[i+2];
     const y=.2126*r+.7152*g+.0722*b;
     luma.push(y);
     // Avoid treating a single red furnishing or a clipped lamp as the illuminant.
     if(y>38&&y<235&&Math.max(r,g,b)-Math.min(r,g,b)<.66*y&&Math.abs(g-(r+b)/2)<.16*y)
       tone.push((r-b)/(r+b+1));
   }
   const median=a=>a.sort((a,b)=>a-b)[a.length>>1];
   return [median(luma)*.74+luma[Math.floor(luma.length*.8)]*.26,tone.length>luma.length*.08?median(tone):0]
 }
 async function measure(){
   if(current){cancel(true);return}
   const job=current={};dialog.setAttribute('aria-busy','true');
   control.textContent='取消测光';hint.textContent='请允许使用后置摄像头';
   job.limit=setTimeout(()=>fail(job),18000);
   try{
     const stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:320},height:{ideal:240},frameRate:{ideal:12}}});
     if(job!==current||!dialog.open||document.hidden){stop(stream);if(current===job)cancel(true);return}
     job.stream=stream;
     const video=job.video=document.createElement('video');
     video.muted=true;video.playsInline=true;video.autoplay=true;
     video.style.cssText='position:absolute;pointer-events:none;opacity:.01;width:2px;height:2px;bottom:0;left:0';
     dialog.appendChild(video);
     hint.textContent='请对准摆放处，保持一秒…';
     video.srcObject=stream;await video.play();
     if(current!==job)return;
     const canvas=document.createElement('canvas');canvas.width=32;canvas.height=24;
     const ctx=canvas.getContext('2d',{willReadFrequently:true}),readings=[];
     const tick=()=>{
       if(current!==job)return;
       try{
         if(video.readyState>=2&&video.videoWidth){
           ctx.drawImage(video,0,0,32,24);readings.push(analyse(ctx.getImageData(0,0,32,24).data))
         }
         if(readings.length<7){job.tick=setTimeout(tick,110);return}
         const median=k=>readings.map(a=>a[k]).sort((a,b)=>a-b)[3];
         const key=median(0)<72?'dusk':median(1)>.086?'warm':'snow';
         tree.setAttribute('href','art/sapin-7-'+key+'.usdz');
         hint.textContent='已匹配'+names[key]+'，轻点圣诞树放置';
         finish(job)
       }catch{fail(job)}
     };
     job.tick=setTimeout(tick,410)
   }catch{fail(job)}
 }
 control.addEventListener('click',measure);
 dialog.querySelector('.objects').addEventListener('click',e=>{
   if(current){e.preventDefault();hint.textContent='测光中，可先取消再放置'}
 });
 dialog.addEventListener('close',()=>cancel(true));
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&current)cancel(true)});
 addEventListener('pagehide',()=>cancel(true));
})();
