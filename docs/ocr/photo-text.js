// Local OCR only. No automatic sending or remote OCR.
(() => {
 const base = new URL('./', document.currentScript.src), root = document.querySelector('#dialogContent');
 const tr=(a,b)=>window.OJTLocale?.language==='fil'?b:a;
 const mount=()=>{
   if(!window.Worker||!window.WebAssembly||!window.Tesseract)return;
   const form=document.querySelector('#assistantChatForm');if(!form||form.querySelector('[data-ocr-lab]'))return;
   const menu=form.querySelector('.assistant-suggestions');if(!menu)return;
   const btn=document.createElement('button');btn.type='button';btn.dataset.ocrLab='';btn.textContent=tr('Read text from photo','Basahin ang text sa larawan');menu.append(btn);
   btn.addEventListener('click',()=>open(form));
 };
 const prepareCanvas=(img,angle,max)=>{const scale=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight)),width=Math.round(img.naturalWidth*scale),height=Math.round(img.naturalHeight*scale);const c=document.createElement('canvas');c.width=angle%180?height:width;c.height=angle%180?width:height;const ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height);ctx.translate(c.width/2,c.height/2);ctx.rotate(Math.PI*angle/180);ctx.drawImage(img,-width/2,-height/2,width,height);return c};
 const open=form=>{
   if(form.querySelector('.ocr-test-panel'))return;
   if(form.getAttribute('aria-busy')==='true')return;
   form.querySelector('.assistant-quick').open=false;
   const panel=document.createElement('section');panel.className='ocr-test-panel';panel.setAttribute('aria-label',tr('Read text from photo','Basahin ang text sa larawan'));
   panel.innerHTML='<div class="ocr-test-head"><strong></strong><button type="button" data-cancel aria-label="Cancel">×</button></div><p class="ocr-test-privacy"></p><label class="ocr-file-picker"><span>Choose photo</span><small class="ocr-filename">No photo selected</small><input class="ocr-file" type="file" accept="image/jpeg,image/png,image/webp" aria-label="Choose photo"></label><img class="ocr-test-preview" alt="Selected photo preview" hidden><div class="ocr-test-actions"><button type="button" data-rotate disabled>↻ Rotate</button><button type="button" data-read class="ocr-primary" disabled>Read text</button></div><p class="ocr-test-status" role="status" aria-live="polite"></p><label for="ocr-text">Review extracted text</label><textarea id="ocr-text" maxlength="600" rows="5" placeholder="Review and edit before inserting"></textarea><div class="ocr-test-actions"><button type="button" data-use class="ocr-primary" disabled>Use text</button></div>';
   panel.querySelector('strong').textContent=tr('Read text from photo','Basahin ang text sa larawan');
   panel.querySelector('.ocr-test-privacy').textContent=tr('Offline text reader. The photo stays on this device. Review or remove private details before using text in chat.','Offline na pagbasa ng text. Nananatili sa device ang larawan. Suriin o alisin muna ang pribadong detalye bago gamitin sa chat.');
   form.append(panel);
   const filename=panel.querySelector('.ocr-filename'), input=panel.querySelector('input'), preview=panel.querySelector('img'), output=panel.querySelector('textarea'), status=panel.querySelector('.ocr-test-status'), read=panel.querySelector('[data-read]'), rotate=panel.querySelector('[data-rotate]'), use=panel.querySelector('[data-use]');
   let file=null, url='', angle=0, job=0, worker=null, disposed=false, reading=false;
   const say=s=>status.textContent=s;
   const sync=()=>{read.disabled=!file||reading;rotate.disabled=!file||reading;use.disabled=reading||!output.value.trim();};
   const release=()=>{if(url)URL.revokeObjectURL(url);url='';file=null;preview.removeAttribute('src');preview.hidden=true;output.value='';angle=0;filename.textContent=tr('No photo selected','Walang napiling larawan');};
   const stop=()=>{++job;reading=false;const w=worker;worker=null;if(w)void w.terminate().catch(()=>{});sync()};
   const close=()=>{disposed=true;stop();release();panel.remove();try{form.querySelector('.assistant-plus').focus()}catch{}};
   panel.querySelector('[data-cancel]').onclick=close;
   // If the parent conversation closes/replaces the form, invalidate in-flight work.
   const observer=new MutationObserver(()=>{if(!panel.isConnected||!document.querySelector('#dialog').open){observer.disconnect();if(!disposed)close()}});
   observer.observe(document.querySelector('#dialog'),{attributes:true,childList:true,subtree:true});
   input.onchange=async()=>{
    stop();release();say('');const picked=input.files?.[0];if(!picked){sync();return}
    if(!['image/jpeg','image/png','image/webp'].includes(picked.type)||picked.size>15*1024*1024){say(tr('Choose a JPG, PNG or WebP up to 15 MB.','Pumili ng JPG, PNG o WebP hanggang 15 MB.'));input.value='';sync();return}
    const id=++job;const candidate=URL.createObjectURL(picked);const img=new Image();img.src=candidate;
    try{await img.decode();if(disposed||id!==job){URL.revokeObjectURL(candidate);return}
      if(img.naturalWidth*img.naturalHeight>25_000_000)throw Error('Image too large');
      file=picked;url=candidate;filename.textContent=picked.name;preview.src=url;preview.hidden=false;preview.style.transform='none';say(tr('Photo ready. Tap Read text.','Handa ang larawan. Pindutin ang Read text.'));
    }catch{URL.revokeObjectURL(candidate);if(id===job&&!disposed)say(tr('Could not read this photo. Choose another.','Hindi mabasa ang larawan. Pumili ng iba.'));}
    sync();
   };
   rotate.onclick=async()=>{if(!file||reading)return;const id=job;angle=(angle+90)%360;const currentAngle=angle;output.value='';sync();say(tr('Rotated. Read text again.','Naikot. Basahin muli ang text.'));try{const img=new Image();img.src=url;await img.decode();if(disposed||job!==id||angle!==currentAngle)return;const c=prepareCanvas(img,currentAngle,640);preview.src=c.toDataURL('image/png');c.width=c.height=1;}catch{if(!disposed&&id===job)say('Preview rotation failed.')}}
   output.oninput=sync;
   read.onclick=async()=>{
    if(!file||reading)return;const id=++job;reading=true;output.value='';sync();say(tr('Preparing local OCR…','Inihahanda ang offline OCR…'));
    let w=null;try{
     const img=new Image();img.src=url;await img.decode();if(disposed||id!==job)return;
     const c=prepareCanvas(img,angle,2048);
     w=await Tesseract.createWorker('eng',1,{workerPath:new URL('worker.min.js',base).href,corePath:new URL('tesseract-core-lstm.wasm.js',base).href,langPath:base.href,workerBlobURL:false,cacheMethod:'none',logger:m=>{if(!disposed&&id===job)say(tr('Reading on device… ','Binabasa sa device… ')+Math.round((m.progress||0)*100)+'%')}});
     if(disposed||id!==job){await w.terminate();return}worker=w;
     const result=await w.recognize(c);c.width=c.height=1;
     if(disposed||id!==job)return;
     const detected=result.data.text.trim();
     if(!detected||result.data.confidence<35){say(tr('No readable text. Try a clearer, closer photo.','Walang malinaw na text. Subukang mas malapit at malinaw na larawan.'));return}
     output.value=detected.slice(0,600);say(detected.length>600?tr('Only the first 600 characters fit. Review and select a shorter crop.','Hanggang 600 character lang. Suriin o gumamit ng mas maliit na crop.'):tr('Text extracted. Review accuracy before using.','Nakuhang text. Suriin ang accuracy bago gamitin.'));
    }catch(e){if(!disposed&&id===job)say(tr('Offline OCR failed. Try another photo.','Hindi gumana ang offline OCR. Pumili ng ibang larawan.'))}
    finally{if(w)await w.terminate().catch(()=>{});if(id===job&&!disposed){worker=null;reading=false;sync()}}
   };
   use.onclick=()=>{const text=output.value.trim(),draft=form.querySelector('textarea[name=question]');if(!text||reading||!draft)return;const merged=[draft.value.trim(),text].filter(Boolean).join('\n\n');if(merged.length>600){say(tr('Your draft and extracted text exceed 600 characters. Shorten the extracted text first.','Lampas 600 character ang draft at text. Paikliin muna ang text.'));return}draft.value=merged;draft.dispatchEvent(new Event('input',{bubbles:true}));close();draft.focus();};
   sync();
 };
 new MutationObserver(mount).observe(root,{childList:true,subtree:true});mount();
})();
