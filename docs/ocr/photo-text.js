// Local OCR only. No automatic sending or remote OCR.
(() => {
 const base = new URL('./', document.currentScript.src), root = document.querySelector('#dialogContent');
 const tr=(a,b)=>window.OJTLocale?.language==='fil'?b:a;
 const mount=()=>{
   const form=document.querySelector('#assistantChatForm');if(!form||form.querySelector('[data-attachment-mounted]'))return;
   const menu=form.querySelector('.assistant-attachments');if(!menu)return;menu.dataset.attachmentMounted='';
   const canRead=!!(window.Worker&&window.WebAssembly&&window.Tesseract);
   const option=(key,title,sub,icon,handler,enabled=true)=>{
    const btn=document.createElement('button');btn.type='button';btn.dataset.attachmentAction=key;
    if(key==='photos')btn.dataset.ocrLab='';
    btn.disabled=!enabled;
    const sym=document.createElement('span');sym.className='attachment-icon';sym.innerHTML=ico(icon);
    const copy=document.createElement('span');copy.className='attachment-copy';
    const name=document.createElement('strong');name.textContent=title;const small=document.createElement('small');small.textContent=sub;copy.append(name,small);btn.append(sym,copy);menu.append(btn);
    btn.addEventListener('click',()=>{if(form.getAttribute('aria-busy')!=='true')handler()});
   };
   const imageSub=canRead?tr('Read text on device','Basahin ang text sa device'):tr('Photo reader unavailable','Hindi available ang photo reader');
   option('camera',tr('Camera','Camera'),imageSub,'camera',()=>open(form,'camera'),canRead);
   option('photos',tr('Photos','Mga larawan'),imageSub,'image',()=>open(form,'photos'),canRead);
   option('files',tr('Files','Mga file'),tr('TXT or CSV · local preview','TXT o CSV · lokal na preview'),'file',()=>openTextFile(form));
 };
 const openTextFile=form=>{
   if(form.querySelector('.ocr-test-panel')||form.getAttribute('aria-busy')==='true')return;
   form.querySelector('.assistant-quick').open=false;
   const panel=document.createElement('section');panel.className='ocr-test-panel file-text-panel';panel.setAttribute('aria-label',tr('Read text file','Basahin ang text file'));
   panel.innerHTML='<div class="ocr-test-head"><strong></strong><button type="button" data-cancel aria-label="Cancel">×</button></div><p class="ocr-test-privacy"></p><label class="ocr-file-picker"><span></span><small class="ocr-filename"></small><input class="ocr-file" type="file" accept=".txt,.csv,text/plain,text/csv" aria-label="Choose text or CSV file"></label><p class="ocr-test-status" role="status"></p><label for="file-text"></label><textarea id="file-text" maxlength="600" rows="8"></textarea><button type="button" class="ocr-primary" data-use disabled></button>';
   panel.querySelector('strong').textContent=tr('Read text file','Basahin ang text file');
   panel.querySelector('.ocr-test-privacy').textContent=tr('TXT and CSV only. Files stay on this device. Review and choose text before sending.','TXT at CSV lamang. Nananatili sa device ang file. Suriin muna ang text bago ipadala.');
   panel.querySelector('.ocr-file-picker span').textContent=tr('Choose file','Pumili ng file');
   panel.querySelector('.ocr-filename').textContent=tr('No file selected','Walang napiling file');
   panel.querySelector('label[for=file-text]').textContent=tr('Review text','Suriin ang text');
   const input=panel.querySelector('input'),out=panel.querySelector('textarea'),use=panel.querySelector('[data-use]'),status=panel.querySelector('.ocr-test-status');
   use.textContent=tr('Use text','Gamitin ang text');
   form.append(panel);
   let disposed=false,sequence=0;
   const close=()=>{disposed=true;sequence++;panel.remove();try{form.querySelector('.assistant-plus').focus()}catch{}};
   panel.querySelector('[data-cancel]').onclick=close;
   const obs=new MutationObserver(()=>{if(!panel.isConnected||!document.querySelector('#dialog').open){obs.disconnect();if(!disposed)close()}});obs.observe(document.querySelector('#dialog'),{attributes:true,subtree:true,childList:true});
   input.onchange=async()=>{const id=++sequence;out.value='';use.disabled=true;status.textContent='';const f=input.files?.[0];if(!f)return;
    if(!/\.(txt|csv)$/i.test(f.name)||f.size>1024*1024){status.textContent=tr('Choose a TXT or CSV file up to 1 MB.','Pumili ng TXT o CSV hanggang 1 MB.');input.value='';return}
    try{const v=await f.text();if(disposed||id!==sequence)return;if(!v.trim()||/\u0000|\ufffd/.test(v))throw Error('not text');panel.querySelector('.ocr-filename').textContent=f.name;out.value=v.slice(0,600);use.disabled=!out.value.trim();status.textContent=v.length>600?tr('Preview limited to 600 characters. Select a smaller file or edit the preview.','Hanggang 600 character lang. Pumili ng mas maliit na file o i-edit ang preview.'):tr('Review before using.','Suriin bago gamitin.')}catch(e){if(!disposed&&id===sequence)status.textContent=tr('Could not read this text file.','Hindi mabasa ang file.')}
   };
   out.oninput=()=>use.disabled=!out.value.trim();
   use.onclick=()=>{const q=form.elements.question,merged=[q.value.trim(),out.value.trim()].filter(Boolean).join('\n\n');if(merged.length>600){status.textContent=tr('Your draft exceeds 600 characters. Shorten the text.','Lampas 600 character. Paikliin ang text.');return}q.value=merged;q.dispatchEvent(new Event('input',{bubbles:true}));close();q.focus()};
   input.click();
 };
 const prepareCanvas=(img,angle,max)=>{const scale=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight)),width=Math.round(img.naturalWidth*scale),height=Math.round(img.naturalHeight*scale);const c=document.createElement('canvas');c.width=angle%180?height:width;c.height=angle%180?width:height;const ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height);ctx.translate(c.width/2,c.height/2);ctx.rotate(Math.PI*angle/180);ctx.drawImage(img,-width/2,-height/2,width,height);return c};
 const open=(form,source)=>{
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
   const choose=async(picked)=>{
    stop();release();say('');if(!picked){sync();return}
    if(!['image/jpeg','image/png','image/webp'].includes(picked.type)||picked.size>15*1024*1024){say(tr('Choose a JPG, PNG or WebP up to 15 MB.','Pumili ng JPG, PNG o WebP hanggang 15 MB.'));input.value='';sync();return}
    const id=++job;const candidate=URL.createObjectURL(picked);const img=new Image();img.src=candidate;
    try{await img.decode();if(disposed||id!==job){URL.revokeObjectURL(candidate);return}
      if(img.naturalWidth*img.naturalHeight>25_000_000)throw Error('Image too large');
      file=picked;url=candidate;filename.textContent=picked.name;preview.src=url;preview.hidden=false;preview.style.transform='none';say(tr('Photo ready. Tap Read text.','Handa ang larawan. Pindutin ang Read text.'));
    }catch{URL.revokeObjectURL(candidate);if(id===job&&!disposed)say(tr('Could not read this photo. Choose another.','Hindi mabasa ang larawan. Pumili ng iba.'));}
    sync();
   };
   input.onchange=()=>choose(input.files?.[0]);
   const nativePicker=typeof OJTNative!=='undefined'&&typeof OJTNative.selectDocumentationPhoto==='function';
   const launch=mode=>{
    if(disposed||reading)return;
    if(nativePicker){
     if(window.OJTChatPhotoPending||(typeof docBusy!=='undefined'&&docBusy)){say(tr('Finish the open photo selection first.','Tapusin muna ang pagpili ng larawan.'));return}
     say(tr('Opening photo picker…','Binubuksan ang pagpili ng larawan…'));
     read.disabled=true;rotate.disabled=true;use.disabled=true;
     window.OJTChatPhotoPending={consume(data){
      if(disposed)return;
      if(!data){say(tr('Photo selection canceled.','Kinansela ang pagpili ng larawan.'));sync();return}
      try{if(typeof data!=='string'||!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(data)||data.length>21*1024*1024)throw Error('invalid');const raw=atob(data.split(',')[1]);const bytes=Uint8Array.from(raw,c=>c.charCodeAt(0));void choose(new File([bytes],'Photo.jpg',{type:'image/jpeg'}))}
      catch{say(tr('Could not read this photo.','Hindi mabasa ang larawan.'));sync()}
     }};
     try{OJTNative.selectDocumentationPhoto(mode==='camera')}catch(e){window.OJTChatPhotoPending=null;say(tr('Photo picker unavailable.','Hindi available ang photo picker.'));sync()}
    }else{input.value='';if(mode==='camera')input.setAttribute('capture','environment');else input.removeAttribute('capture');input.click()}
   };
   if(nativePicker){input.style.pointerEvents='none';panel.querySelector('.ocr-file-picker').addEventListener('click',e=>{e.preventDefault();launch('photos')});input.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();launch('photos')})}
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
   sync();launch(source||'photos');
 };
 new MutationObserver(mount).observe(root,{childList:true,subtree:true});mount();
})();
