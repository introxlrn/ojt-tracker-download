(function(){
 const key='ojt-track-486-v1',root=document.documentElement;
 const previews={
  dashboard:['Actual blank dashboard showing zero recorded hours and internship profile setup','Fresh workspace with no attendance records.'],
  worklog:['Actual daily work log time-entry form','Log morning and afternoon shifts, with hours calculated automatically.'],
  progress:['Actual projected-completion planner interface','Plan your expected completion using your approved schedule.'],
  requirements:['Actual internship requirements checklist','Track preparation, training and completion requirements.']
 };
 let dark=false,selected='dashboard';
 try{dark=JSON.parse(localStorage.getItem(key)||'{}').theme==='dark'}catch(e){}
 const picture=document.querySelector('#landingPreview'), caption=document.querySelector('#landingPreviewCaption');
 const tabs=document.querySelector('.landing-preview-tabs');
 const buttons=Array.from(tabs.querySelectorAll('[data-preview]'));
 function placeIndicator(){
  const active=buttons.find(b=>b.dataset.preview===selected);
  if(!active)return;
  // Use the actual selected button geometry, including fractional grid widths.
  const frame=tabs.getBoundingClientRect(),target=active.getBoundingClientRect();
  if(!target.width||!target.height)return;
  tabs.style.setProperty('--preview-x',(target.left-frame.left-tabs.clientLeft)+'px');
  tabs.style.setProperty('--preview-y',(target.top-frame.top-tabs.clientTop)+'px');
  tabs.style.setProperty('--preview-w',target.width+'px');
  tabs.style.setProperty('--preview-h',target.height+'px');
  tabs.classList.add('sliding-preview-ready');
 }
 function setPreview(name){
  if(!Object.prototype.hasOwnProperty.call(previews,name))return;
  selected=name;
  const [alt,desc]=previews[name];
  picture.src='tour/'+name+'-'+(dark?'dark':'light')+'.png';
  picture.alt=window.OJTLocale?.translate(alt)||alt;caption.textContent=window.OJTLocale?.translate(desc)||desc;
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.preview===name)));
  placeIndicator();
 }
 function setTheme(){
  root.classList.toggle('dark',dark);
  const b=document.querySelector('#welcomeTheme');
  b.setAttribute('aria-label',window.OJTLocale?.translate(dark?'Switch to light mode':'Switch to dark mode')||(dark?'Switch to light mode':'Switch to dark mode'));
  b.innerHTML=dark?'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2m0-14-2 2M5 19l2-2"/></svg>':'<svg viewBox="0 0 24 24"><path d="M20 15a9 9 0 0 1-11-11 9 9 0 1 0 11 11Z"/></svg>';
  setPreview(selected);
 }
 document.querySelector('#welcomeTheme').addEventListener('click',()=>{dark=!dark;setTheme();try{const prev=JSON.parse(localStorage.getItem(key)||'null');if(prev&&prev.version===1){prev.theme=dark?'dark':'light';localStorage.setItem(key,JSON.stringify(prev))}}catch(e){}});
 buttons.forEach(b=>b.addEventListener('click',()=>setPreview(b.dataset.preview)));
 if(typeof ResizeObserver==='function'){const observer=new ResizeObserver(placeIndicator);observer.observe(tabs);buttons.forEach(b=>observer.observe(b))}
 window.addEventListener('resize',placeIndicator);
 if(typeof OJT_RELEASE!=='undefined')document.querySelector('.landing-download').href=OJT_RELEASE.url;
 setTheme();
 // Paint the initial pill before enabling transitions, avoiding an opening jump.
 requestAnimationFrame(()=>requestAnimationFrame(()=>tabs.classList.add('sliding-preview-motion')));
})();
