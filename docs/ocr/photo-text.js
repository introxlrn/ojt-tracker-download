// On-device attachment text extraction. No file or image is uploaded, and no automatic chat send.
(() => {
 'use strict';
 const base=new URL('./',document.currentScript.src), root=document.querySelector('#dialogContent');
 const tr=(a,b)=>window.OJTLocale?.language==='fil'?b:a;
 const MAX_WIRE=5000,MAX_PREVIEW=12000,MAX_FILE=8*1024*1024,MAX_XML=2*1024*1024,MAX_ZIP_TOTAL=40*1024*1024;
 const states=new WeakMap();
 const clean=s=>String(s??'').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g,'').replace(/\r\n?/g,'\n').trim();
 function state(form){let s=states.get(form);if(!s){s={serial:0,worker:null,pdfTask:null,attachment:null,input:null};states.set(form,s)}return s}
 function announce(form,english,filipino){if(form.isConnected)assistantChatStatus(form,tr(english,filipino))}
 function stop(s){s.serial++;if(s.worker){const w=s.worker;s.worker=null;void w.terminate().catch(()=>{})}if(s.pdfTask){const task=s.pdfTask;s.pdfTask=null;void task.destroy().catch(()=>{})}s.input?.remove();s.input=null}
 function clear(form,expectedId){const s=state(form);if(expectedId!==undefined&&s.attachment?.id!==expectedId)return;stop(s);s.attachment=null;form.querySelector('.assistant-attachment-chip')?.remove();form.querySelector('.assistant-attachment-preview')?.remove();if(form.isConnected)assistantComposerSync(form)}
 const current=(form,s,id)=>s.serial===id&&form.isConnected&&document.querySelector('#dialog')?.open;
 const isBusy=form=>state(form).attachment?.status==='reading';
 const isReady=form=>state(form).attachment?.status==='ready'&&!!state(form).attachment.text;
 function makeWire(form){
  const a=state(form).attachment;if(!a)return null;
  if(a.status!=='ready'||!a.text)return {error:tr('Wait for the attachment to finish reading.','Hintayin mabasa ang attachment.')};
  const question=form.elements.question.value.trim()||tr('Explain the useful details in this internship attachment for my accomplishment report.','Ipaliwanag ang mahalagang detalye ng internship attachment para sa ulat ng mga nagawa ko.');
  const head='Explain this internship attachment:\nQuestion: '+question+'\n\nExtracted local text (may be incomplete):\n';
  const room=MAX_WIRE-head.length;if(room<24)return {error:tr('Shorten your question to fit the 5,000-character limit, including attachment text.','Paikliin ang tanong upang magkasya sa 5,000 character, kasama ang attachment text.')};
  let excerpt=a.text.slice(0,room);if(/[\uD800-\uDBFF]$/.test(excerpt))excerpt=excerpt.slice(0,-1);
  if(a.kind==='file'&&/\.csv$/i.test(a.name)&&a.text.length>room){const n=excerpt.lastIndexOf('\n');if(n>24)excerpt=excerpt.slice(0,n)}
  const partial=!!a.clipped||a.text.length>excerpt.length;
  return {wire:head+excerpt,excerpt,partial,id:a.id,display:{question,name:a.name,kind:a.kind,excerpt,partial}};
 }
 function refresh(form){
  const s=state(form),a=s.attachment,chip=form.querySelector('.assistant-attachment-chip');if(!chip||!a)return;
  const label=chip.querySelector('[data-attachment-status]'),preview=chip.querySelector('[data-attachment-preview]');
  if(a.status==='reading'){label.textContent=a.progress||tr('Reading on device…','Binabasa sa device…');preview.disabled=true;return}
  if(a.status==='error'){label.textContent=a.error||tr('Unable to read','Hindi mabasa');preview.disabled=true;return}
  const result=makeWire(form);label.textContent=result.error?result.error:result.partial?tr('Text excerpt · Send shares '+result.excerpt.length.toLocaleString()+' characters','Bahagi ng text · '+result.excerpt.length.toLocaleString()+' character ang ipapadala'):tr('Text ready · '+result.excerpt.length.toLocaleString()+' characters only','Handa ang text · '+result.excerpt.length.toLocaleString()+' character lang');
  preview.disabled=false;const editor=form.querySelector('.assistant-attachment-preview');if(editor){editor.querySelector('[data-preview-count]').textContent=result.error||tr(result.excerpt.length+' of '+a.text.length+' characters will be sent.','Ipapadala ang '+result.excerpt.length+' sa '+a.text.length+' character.')+(a.clipped?' '+tr('File preview is limited.','Limitado ang preview.'):'')}
 }
 function openPreview(form){
  const s=state(form),a=s.attachment;if(!a||a.status!=='ready'||form.getAttribute('aria-busy')==='true')return;
  const previous=form.querySelector('.assistant-attachment-preview');if(previous){previous.remove();return}
  const pane=document.createElement('section');pane.className='assistant-attachment-preview';pane.setAttribute('aria-label',tr('Review attachment text','Suriin ang attachment text'));
  const head=document.createElement('div'),label=document.createElement('strong'),done=document.createElement('button');
  label.textContent=tr('Extracted text','Nakuhang text');done.type='button';done.textContent=tr('Done','Tapos');done.onclick=()=>{pane.remove();form.querySelector('[data-attachment-preview]')?.focus()};head.append(label,done);
  const info=document.createElement('p');info.textContent=tr('Optional: edit the text before Send. Only the excerpt is shared, never the original photo or file.','Opsiyonal: i-edit ang text bago ipadala. Bahagi lang ng text ang ibabahagi, hindi ang orihinal na larawan o file.');
  const edit=document.createElement('textarea');edit.rows=4;edit.maxLength=MAX_PREVIEW;edit.value=a.text;edit.setAttribute('aria-label',tr('Editable attachment text','Attachment text na maaaring i-edit'));
  const count=document.createElement('small');count.dataset.previewCount='';pane.append(head,info,edit,count);
  edit.oninput=()=>{a.text=edit.value;refresh(form);assistantComposerSync(form)};form.querySelector('.assistant-attachment-chip').after(pane);refresh(form);edit.focus();
 }
 function renderChip(form){
  const a=state(form).attachment;if(!a)return;form.querySelector('.assistant-attachment-chip')?.remove();form.querySelector('.assistant-attachment-preview')?.remove();
  const chip=document.createElement('div');chip.className='assistant-attachment-chip';chip.setAttribute('aria-live','polite');
  const icon=document.createElement('span');icon.className='attachment-icon';icon.innerHTML=ico(a.kind==='photo'?'image':'file');
  const copy=document.createElement('span');copy.className='attachment-chip-copy';const name=document.createElement('strong');name.textContent=a.name;const status=document.createElement('small');status.dataset.attachmentStatus='';copy.append(name,status);
  const preview=document.createElement('button');preview.type='button';preview.dataset.attachmentPreview='';preview.textContent=tr('View','Tingnan');preview.onclick=()=>openPreview(form);preview.setAttribute('aria-label',tr('Review or edit attachment text','Suriin o i-edit ang attachment text'));
  const remove=document.createElement('button');remove.type='button';remove.className='attachment-remove';remove.innerHTML=ico('x');remove.setAttribute('aria-label',tr('Remove attachment','Alisin ang attachment'));remove.onclick=()=>clear(form);
  chip.append(icon,copy,preview,remove);form.querySelector('.assistant-compose-row').before(chip);refresh(form);assistantComposerSync(form);
 }
 function finish(form,s,id,raw,clipped=false){if(!current(form,s,id))return;let v=clean(raw);if(!v)throw Error('unreadable');s.attachment.text=v.slice(0,MAX_PREVIEW);s.attachment.clipped=clipped||v.length>MAX_PREVIEW;s.attachment.status='ready';refresh(form);assistantComposerSync(form)}
 function fail(form,s,id,message){if(!current(form,s,id))return;s.attachment.status='error';s.attachment.error=message;refresh(form);assistantComposerSync(form)}
 async function readPhoto(form,s,id,file){
  if(!window.Worker||!window.WebAssembly||!window.Tesseract)throw Error('ocr');
  if(!/^image\/(?:jpeg|png|webp|gif|bmp|heic|heif|avif)$/i.test(file.type)&&!(/\.(?:jpe?g|png|webp|gif|bmp|heic|heif|avif)$/i.test(file.name)&&!file.type))throw Error('image');
  if(file.size>15*1024*1024)throw Error('size');
  const url=URL.createObjectURL(file);let w=null,canvas=null;
  try{
   const img=new Image();img.src=url;await img.decode();if(!current(form,s,id))return;
   if(!img.naturalWidth||!img.naturalHeight||img.naturalWidth*img.naturalHeight>25_000_000)throw Error('size');
   const scale=Math.min(1,2048/Math.max(img.naturalWidth,img.naturalHeight));canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
   w=await Tesseract.createWorker('eng',1,{workerPath:new URL('worker.min.js',base).href,corePath:new URL('tesseract-core-lstm.wasm.js',base).href,langPath:base.href,workerBlobURL:false,cacheMethod:'none',logger:m=>{if(current(form,s,id)){s.attachment.progress=tr('Reading on device… ','Binabasa sa device… ')+Math.round((m.progress||0)*100)+'%';refresh(form)}}});
   if(!current(form,s,id))return;s.worker=w;const result=await w.recognize(canvas);
   if(!current(form,s,id))return;if(!result.data.text?.trim()||result.data.confidence<35)throw Error('unreadable');finish(form,s,id,result.data.text);
  }finally{URL.revokeObjectURL(url);if(canvas)canvas.width=canvas.height=1;if(w)await w.terminate().catch(()=>{});if(s.worker===w)s.worker=null}
 }
 function openZip(bytes){
  const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength),n=bytes.length;
  const u16=o=>v.getUint16(o,true),u32=o=>v.getUint32(o,true);
  if(n<22)throw Error('zip');let e=-1;for(let p=n-22;p>=Math.max(0,n-65557);p--)if(u32(p)===0x06054b50&&p+22+u16(p+20)===n){e=p;break}
  if(e<0||u16(e+4)||u16(e+6))throw Error('zip');let count=u16(e+10),size=u32(e+12),start=u32(e+16);
  if(!count||count>400||u16(e+8)!==count||start+size!==e||size>2*1024*1024)throw Error('zip');
  const files=new Map(),decoder=new TextDecoder('utf-8',{fatal:true});let at=start,total=0;
  for(let i=0;i<count;i++){
   if(at+46>e||u32(at)!==0x02014b50)throw Error('zip');const flags=u16(at+8),method=u16(at+10),compressed=u32(at+20),original=u32(at+24),nameLen=u16(at+28),extra=u16(at+30),comment=u16(at+32),offset=u32(at+42),end=at+46+nameLen+extra+comment;
   if(end>e||flags&1||u16(at+34)||offset+30>start||![0,8].includes(method)||compressed>MAX_FILE||original>MAX_ZIP_TOTAL||!nameLen)throw Error('zip');
   const name=decoder.decode(bytes.subarray(at+46,at+46+nameLen));if(name.includes('\\')||name.startsWith('/')||name.split('/').includes('..')||/\u0000/.test(name)||files.has(name))throw Error('zip');
   total+=original;if(total>MAX_ZIP_TOTAL)throw Error('size');if(/vbaProject|vbaData\.xml/i.test(name))throw Error('macro');
   if(u32(offset)!==0x04034b50||u16(offset+8)!==method||u16(offset+6)&1)throw Error('zip');
   const localName=u16(offset+26),localExtra=u16(offset+28),data=offset+30+localName+localExtra;
   if(data+compressed>start||decoder.decode(bytes.subarray(offset+30,offset+30+localName))!==name)throw Error('zip');
   files.set(name,{method,compressed,original,data,crc:u32(at+16)});at=end;
  }
  if(at!==e||!files.has('[Content_Types].xml'))throw Error('zip');
  const crcTable=new Uint32Array(256);for(let i=0;i<256;i++){let c=i;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;crcTable[i]=c>>>0}
  function check(f,out){let crc=0xffffffff;for(const b of out)crc=crcTable[(crc^b)&255]^(crc>>>8);if(out.length!==f.original||((crc^0xffffffff)>>>0)!==f.crc)throw Error('zip');return decoder.decode(out)}
  async function xml(name){const f=files.get(name);if(!f||f.original>MAX_XML)throw Error('size');const packed=bytes.subarray(f.data,f.data+f.compressed);if(f.method===0)return check(f,packed);
   if(typeof DecompressionStream!=='function')throw Error('compression');
   const read=new Blob([packed]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();let len=0,parts=[];
   try{while(true){const r=await read.read();if(r.done)break;len+=r.value.length;if(len>f.original||len>MAX_XML){await read.cancel();throw Error('size')}parts.push(r.value)}}
   finally{read.releaseLock()}
   const full=new Uint8Array(len);let p=0;for(const x of parts){full.set(x,p);p+=x.length}return check(f,full);
  }
  return {files,xml};
 }
 function safeXml(source){if(/<!DOCTYPE|<!ENTITY/i.test(source))throw Error('xml');const x=new DOMParser().parseFromString(source,'application/xml');if(x.getElementsByTagName('parsererror').length)throw Error('xml');return x}
 function extractParagraphs(x,namespace){return Array.from(x.getElementsByTagNameNS(namespace,'p'),p=>Array.from(p.getElementsByTagNameNS(namespace,'t'),t=>t.textContent).join('')).filter(x=>x.trim()).join('\n')}
 async function readPDF(file,form,s,id){
  let lib;try{lib=await import(new URL('pdfjs/pdf.min.mjs',base).href)}catch(e){throw Error('pdf-runtime')}
  if(!current(form,s,id))throw Error('cancel');
  lib.GlobalWorkerOptions.workerSrc=new URL('pdfjs/pdf.worker.min.mjs',base).href;
  const data=new Uint8Array(await file.arrayBuffer());if(!current(form,s,id))throw Error('cancel');
  let task=null,passwordRequired=false,timer=null;
  try{
   task=lib.getDocument({data,disableFontFace:true,useSystemFonts:false,useWorkerFetch:false,useWasm:false,isEvalSupported:false,enableXfa:false,disableRange:true,disableStream:true,disableAutoFetch:true,stopAtErrors:true,isOffscreenCanvasSupported:false,isImageDecoderSupported:false,maxImageSize:10000000});s.pdfTask=task;
   task.onPassword=()=>{passwordRequired=true;void task.destroy().catch(()=>{})};
   const parse=async()=>{
    const doc=await task.promise;if(!current(form,s,id))throw Error('cancel');
    if(await doc.getPermissions()!==null)throw Error('encrypted');
    const maxPages=Math.min(doc.numPages,60);let text='',clipped=doc.numPages>maxPages;
    for(let i=1;i<=maxPages;i++){
     if(!current(form,s,id))throw Error('cancel');
     s.attachment.progress=tr('Reading PDF page ','Binabasa ang PDF page ')+i+'/'+maxPages;refresh(form);
     const page=await doc.getPage(i);try{
      const content=await page.getTextContent({includeMarkedContent:false});
      for(const item of content.items){if(typeof item.str!=='string')continue;const part=item.str+(item.hasEOL?'\n':' ');if(text.length+part.length>MAX_PREVIEW){text+=part.slice(0,MAX_PREVIEW-text.length);clipped=true;break}text+=part}
      if(text.length>=MAX_PREVIEW){if(i<doc.numPages)clipped=true;break}text+='\n';
     }finally{page.cleanup()}
    }
    if(!clean(text))throw Error('scanned');return {text,clipped};
   };
   return await Promise.race([parse(),new Promise((_,reject)=>{timer=setTimeout(()=>{void task.destroy().catch(()=>{});reject(Error('pdf-timeout'))},20000)})]);
  }catch(e){if(passwordRequired||e.name==='PasswordException')throw Error('encrypted');throw e}
  finally{clearTimeout(timer);if(s.pdfTask===task)s.pdfTask=null;if(task)await task.destroy().catch(()=>{})}
 }
 async function readDocument(file,form,s,id){
  if(file.size>MAX_FILE)throw Error('size');
  const ext=file.name.toLowerCase().split('.').pop();
  if(ext==='pdf')return readPDF(file,form,s,id);
  if(ext==='txt'||ext==='csv'){const text=new TextDecoder('utf-8',{fatal:true}).decode(await file.arrayBuffer());if(/\u0000/.test(text))throw Error('binary');return {text,clipped:false}}
  if(ext!=='docx'&&ext!=='pptx')throw Error('unsupported');
  const zip=openZip(new Uint8Array(await file.arrayBuffer())),parts=[];
  const types=await zip.xml('[Content_Types].xml');safeXml(types);if(/macroEnabled/i.test(types))throw Error('macro');
  if(ext==='docx'){if(!zip.files.has('word/document.xml'))throw Error('zip');const x=safeXml(await zip.xml('word/document.xml'));parts.push(extractParagraphs(x,'http://schemas.openxmlformats.org/wordprocessingml/2006/main'))}
  else{const slides=[...zip.files.keys()].filter(k=>/^ppt\/slides\/slide\d+\.xml$/.test(k)).sort((a,b)=>Number(a.match(/slide(\d+)/)[1])-Number(b.match(/slide(\d+)/)[1]));
   if(!slides.length||slides.length>100)throw Error('zip');for(let i=0;i<slides.length;i++){const x=safeXml(await zip.xml(slides[i]));const t=extractParagraphs(x,'http://schemas.openxmlformats.org/drawingml/2006/main');if(t)parts.push('Slide '+(i+1)+'\n'+t);if(parts.join('\n\n').length>MAX_PREVIEW)return {text:parts.join('\n\n'),clipped:i<slides.length-1}}
  }
  return {text:parts.join('\n\n'),clipped:false}
 }
 async function picked(form,file,kind){
  if(!file||form.getAttribute('aria-busy')==='true')return;
  const s=state(form);stop(s);const id=++s.serial;s.attachment={id,kind,name:file.name||tr('Photo','Larawan'),status:'reading',text:'',progress:'',clipped:false};renderChip(form);announce(form,'','');
  try{if(kind==='photo')await readPhoto(form,s,id,file);else{const result=await readDocument(file,form,s,id);finish(form,s,id,result.text,result.clipped)}}
  catch(e){const msg=e.message==='size'?tr('File or image is too large. Try a smaller one.','Masyadong malaki ang file o larawan. Pumili ng mas maliit.'):e.message==='encrypted'?tr('Password-protected PDF. Use an unencrypted copy.','May password ang PDF. Gumamit ng kopyang walang password.'):e.message==='scanned'?tr('No selectable PDF text. Scanned PDFs are not supported; use a clear photo instead.','Walang nababasang PDF text. Hindi suportado ang scanned PDF; gumamit ng malinaw na larawan.'):e.message==='pdf-timeout'?tr('PDF reading timed out. Try a smaller file.','Natagalan ang pagbasa ng PDF. Pumili ng mas maliit na file.'):e.message==='pdf-runtime'?tr('PDF reader is unavailable on this device.','Hindi available ang PDF reader sa device na ito.'):kind==='photo'?tr('No readable photo text. Try a clearer image.','Walang malinaw na text. Subukang mas malinaw ang larawan.'):tr('Unable to read this file. Use a valid PDF, TXT, CSV, DOCX or PPTX.','Hindi mabasa ang file. Gumamit ng wastong PDF, TXT, CSV, DOCX o PPTX.');fail(form,s,id,msg)}
 }
 function choose(form,mode){
  if(form.getAttribute('aria-busy')==='true')return;
  form.querySelector('.assistant-quick').open=false;const s=state(form);if(s.input)s.input.remove();
  const input=document.createElement('input');input.type='file';input.className='assistant-hidden-file';input.tabIndex=-1;input.setAttribute('aria-hidden','true');
  const isPhoto=mode!=='files';input.accept=isPhoto?'image/*':'.pdf,.txt,.csv,.docx,.pptx,application/pdf,text/plain,text/csv,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.presentationml.presentation';
  if(mode==='camera')input.setAttribute('capture','environment');
  s.input=input;form.append(input);
  const cleanup=()=>{if(s.input===input)s.input=null;input.remove()};input.addEventListener('cancel',cleanup,{once:true});input.addEventListener('change',()=>{const f=input.files?.[0];cleanup();if(f)void picked(form,f,isPhoto?'photo':'file')},{once:true});input.click();
 }
 function mount(){
  const form=document.querySelector('#assistantChatForm');if(!form||form.querySelector('[data-attachment-mounted]'))return;
  const menu=form.querySelector('.assistant-attachments');if(!menu)return;menu.dataset.attachmentMounted='';
  const option=(key,title,sub,icon,fn)=>{const b=document.createElement('button');b.type='button';b.dataset.attachmentAction=key;const sym=document.createElement('span');sym.className='attachment-icon';sym.innerHTML=ico(icon);const c=document.createElement('span');c.className='attachment-copy';const h=document.createElement('strong');h.textContent=title;const p=document.createElement('small');p.textContent=sub;c.append(h,p);b.append(sym,c);b.onclick=e=>{e.stopPropagation();if(form.getAttribute('aria-busy')!=='true')fn()};return b};
  function mainMenu(){menu.replaceChildren();menu.append(option('camera',tr('Camera','Camera'),tr('Take a photo · read text locally','Kumuha ng larawan · lokal na text'),'camera',()=>choose(form,'camera')),option('photos',tr('Photos','Mga larawan'),tr('Choose from gallery · read text','Pumili sa gallery · basahin ang text'),'image',()=>choose(form,'photos')),option('files',tr('Files','Mga file'),tr('PDF, TXT, CSV, Word or PowerPoint','PDF, TXT, CSV, Word o PowerPoint'),'file',()=>choose(form,'files')))}
  mainMenu();form.querySelector('.assistant-quick').addEventListener('toggle',()=>{if(!form.querySelector('.assistant-quick').open)mainMenu()});
  document.querySelector('#dialog').addEventListener('close',()=>clear(form),{once:true});
 }
 window.OJTAttachment={clear,isReady,isBusy,has:form=>!!state(form).attachment,compose:makeWire,refresh};
 new MutationObserver(mount).observe(root,{childList:true,subtree:true});mount();
})();
