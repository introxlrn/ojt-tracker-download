'use strict';
function tr(v){return typeof window!=='undefined'&&window.OJTLocale?window.OJTLocale.translate(v):v}
function uiCount(n,one,many){return String(n)+' '+tr(uiLanguage()==='fil'||n===1?one:many)}
function uiLocale(){return uiLanguage()==='fil'?'fil-PH':'en-PH'}
function uiWeekday(d){return tr(dateObj(d).toLocaleDateString('en-PH',{weekday:'short',timeZone:'UTC'}))}
function displayDate(s,short=false){return uiLanguage()==='fil'&&validDate(s)?dateObj(s).toLocaleDateString('fil-PH',{month:'short',day:'numeric',...(short?{}:{year:'numeric'}),timeZone:'UTC'}):short?dateShortSafe(s):dateLabel(s)}
function dateShortSafe(s){return short(s)}
function screenPrintLabel(label){return uiLanguage()==='fil'?'<span class="screen-only">'+safe(tr(label))+'</span><span class="print-only">'+safe(label)+'</span>':safe(label)}
function uiLanguage(){return typeof window!=='undefined'&&window.OJTLocale?window.OJTLocale.language:'en'}

const GOAL=486*60, DAILY_CREDIT_CAP=8*60, DEMO_MODE=typeof location!=='undefined'?new URLSearchParams(location.search).get('demo'):'', DEMO=['1','full','setup'].includes(DEMO_MODE), DEMO_SETUP=DEMO_MODE==='setup', FULL_DEMO=DEMO_MODE==='full', KEY=DEMO_SETUP?'ojt-track-486-demo-setup-v1':FULL_DEMO?'ojt-track-486-demo-full-v1':DEMO?'ojt-track-486-demo-v1':'ojt-track-486-v1';
const icons={statusLock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',eye:'<path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.6"/>',eyeOff:'<path d="M3 3l18 18M9.8 6.3A12 12 0 0 1 12 6c6.4 0 10 6 10 6a14 14 0 0 1-2.7 3.1M6.3 6.7A15 15 0 0 0 2 12s3.6 6 10 6a11 11 0 0 0 4.4-.9M10 10a2.8 2.8 0 0 0 4 4"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.5 10.5 7-4m-7 7 7 4"/>',camera:'<rect x="3" y="6" width="18" height="15" rx="4"/><path d="m8 6 2-3h4l2 3"/><circle cx="12" cy="13" r="3.5"/>',image:'<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8" cy="8" r="1.7"/><path d="m4 17 5-5 4 4 3-3 5 5"/>',back:'<path d="M19 12H5m6-6-6 6 6 6"/>',person:'<circle cx="12" cy="8" r="3.5"/><path d="M4 20v-2a8 8 0 0 1 16 0v2"/>',shield:'<path d="M12 3 3.5 6.5v5.3c0 5 4 8 8.5 9.2 4.5-1.2 8.5-4.2 8.5-9.2V6.5z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',device:'<rect x="5" y="2.5" width="14" height="19" rx="3"/><path d="M10 18h4"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',logout:'<path d="M10 17l5-5-5-5M15 12H3m12-9h5v18 h-5"/>',more:'<circle cx="5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="12" r="1.7"/>',compass:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2.5 5-5 2.5 2.5-5 5-2.5Z"/>',home:'<path d="M3 10.5 10.5 3.5a2.2 2.2 0 0 1 3 0l7.5 7v8.8a1.8 1.8 0 0 1-1.8 1.7H15v-6a3 3 0 0 0-6 0v6H4.8A1.8 1.8 0 0 1 3 19.3z"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4M17 3v4M3 10h18M8 15h2m4 0h2"/>',clipboard:'<rect x="5" y="5" width="14" height="16" rx="2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6M9 16h6"/>',check:'<path d="m5 12 4 4L19 6"/>',list:'<path d="m3 6 2 2 3-4m-5 9 2 2 3-4m-5 9 2 2 3-4M12 6h9M12 13h9M12 20h9"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2m0-14-2 2M7 17l-2 2"/><circle cx="12" cy="12" r="8"/>',plus:'<path d="M12 5v14M5 12h14"/>',moon:'<path d="M20 15a9 9 0 0 1-11-11 9 9 0 1 0 11 11Z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2m0-14-2 2M7 17l-2 2"/>',sunrise:'<path d="M4 17h16M2 21h20M7 17a5 5 0 0 1 10 0M12 4v3M4 9l2 2m14-2-2 2"/>',menu:'<path d="M4 8h16M4 16h12"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7 h.01"/>',chart:'<path d="M4 4v16h16M8 15v-4m4 4V7m4 8V5"/>',edit:'<path d="m4 16 11-11 4 4L8 20H4v-4ZM13 7l4 4"/>',trash:'<path d="M4 6h16M10 6V3h4v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/>',download:'<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',upload:'<path d="M12 15V3m-5 5 5-5 5 5M4 17v4h16v-4"/>',printer:'<path d="M6 8V3h12v5M6 17H3v-9h18v9 h-3M6 14h12v7H6zM17 11h1"/>',file:'<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>',chevron:'<path d="m9 6 6 6-6 6"/>',alert:'<path d="M12 3 2 20h20L12 3ZM12 9v5m0 3 h.01"/>'};
function ico(k){if(k==='compass')return '<img class="brand-logo" src="logo.png" alt="" aria-hidden="true" draggable="false">';return '<svg viewBox="0 0 24 24" aria-hidden="true">'+(icons[k]||icons.file)+'</svg>'}
// Navigation icons use matching solid variants only for the active screen.
icons.dashboard='<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/>';
const solidNav={
 dashboard:'<rect x="2.7" y="2.7" width="8.4" height="8.4" rx="2.3"/><rect x="12.9" y="2.7" width="8.4" height="8.4" rx="2.3"/><rect x="2.7" y="12.9" width="8.4" height="8.4" rx="2.3"/><rect x="12.9" y="12.9" width="8.4" height="8.4" rx="2.3"/>',
 home:'<path d="M3 10.2a1.8 1.8 0 0 1 .58-1.3l6.94-6.46a2.2 2.2 0 0 1 2.96 0l6.94 6.46A1.8 1.8 0 0 1 21 10.2v8.9a2 2 0 0 1-2 2 h-4v-6a3 3 0 0 0-6 0v6H5a2 2 0 0 1-2-2z"/>',
 clock:'<circle cx="12" cy="12" r="10"/><path class="nav-cutout" d="M12 6.8v5.5l3.7 2.4"/>',
 calendar:'<rect x="2.6" y="4.4" width="18.8" height="17" rx="3.2"/><path class="nav-cutout" d="M7 3.8v4M17 3.8v4M3 10h18M8 15.5h2m4 0h2"/>',
 clipboard:'<rect x="4.8" y="4.4" width="14.4" height="16.8" rx="2.6"/><rect x="8" y="2.5" width="8" height="5" rx="1.5"/><path class="nav-cutout" d="M9.2 6.7h5.6M9 12h6m-6 4h6"/>',
 list:'<circle cx="5.4" cy="5.4" r="3.1"/><circle cx="5.4" cy="12" r="3.1"/><circle cx="5.4" cy="18.6" r="3.1"/><rect x="11" y="4" width="10.5" height="2.8" rx="1.4"/><rect x="11" y="10.6" width="10.5" height="2.8" rx="1.4"/><rect x="11" y="17.2" width="10.5" height="2.8" rx="1.4"/><path class="nav-cutout tiny" d="m3.9 5.4 1 1 1.9-2m-2.9 7.6 1 1 1.9-2m-2.9 7.6 1 1 1.9-2"/>'
};
function navIco(k,active){return active&&solidNav[k]?'<svg class="nav-filled" viewBox="0 0 24 24" aria-hidden="true">'+solidNav[k]+'</svg>':ico(k)}
const screens=[['overview','Dashboard','dashboard'],['daily','Daily Log','clock'],['attendance','Calendar','calendar'],['weekly','Weekly Reports','clipboard'],['checklist','Requirements','list'],['settings','Account Details','settings']];
const mobileNavLabels={overview:'Dashboard',daily:'Log',attendance:'Calendar',weekly:'Reports',checklist:'Checklist'};
const profileScreens={profile:'Profile',settings:'Account Details',inbox:'Notifications',security:'Security & Privacy',appearance:'App Settings',notifications:'Notification Settings',reminders:'Reminders',backup:'Data & Backup',shareApp:'Share App',help:'Frequently Asked Questions',about:'System Updates',terms:'Terms & Conditions',privacy:'Privacy Policy'};const isProfileScreen=s=>Object.hasOwn(profileScreens,s);let profileReturn={screen:'overview',y:0,page:1},profileTrail=[];
const groups=[['Before deployment',['Application letter and résumé','Internship request form','Validated certificate of registration','Endorsement / recommendation letter','Host training establishment acceptance letter','MOA / MOU or approved training agreement','Internship contract / plan','Pre-internship orientation','Medical certificate','Notarized parental consent','Insurance coverage confirmation']],['During internship',['Student intern attendance sheet','Weekly activity reports with supervisor ratings and signatures','Record work activities and accomplishments','Report any incidents to supervisor and coordinator']],['Completion & portfolio',['Certificate of completion signed by HTE','HTE evaluation report','Post-internship seminar','Internship report / portfolio','Internship report approval sheet','Transmittal','Internship report presentation','Course checklist','Approved internship report']]];
const blank=()=>({version:1,profile:{name:'',start:'',host:'',department:'',supervisor:'',schedule:'8'},entries:[],recordHistory:[],reviews:{},checks:{},checkDetails:{},notificationPrefs:{setup:true,reports:true,requirements:true,milestone:true,attendance:true,custom:true,backup:true,assistant:true},theme:'light',inboxEvents:[],reminders:[]});
const by=id=>document.getElementById(id), main=()=>by('main');const safe=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const fmt=n=>(Math.round(n/60*100)/100).toLocaleString('en-PH',{maximumFractionDigits:2});const hr=n=>exactDuration(n);const hourText=v=>safe(v).replace(/(\d)[ \u202f]([hm])\b/g,'$1 <span class="hour-unit">$2</span>');const hrDisplay=n=>hourText(hr(n));const roundPct=n=>Math.min(100,Math.round(n/GOAL*1000)/10);const iso=d=>d.toISOString().slice(0,10);const today=()=>eventDate(Date.now());const dateObj=s=>new Date(s+'T12:00:00Z');const validDate=s=>/^\d{4}-\d{2}-\d{2}$/.test(s||'')&&!isNaN(dateObj(s))&&iso(dateObj(s))===s;const add=(s,n)=>{const d=dateObj(s);d.setUTCDate(d.getUTCDate()+n);return iso(d)};const dateLabel=s=>validDate(s)?dateObj(s).toLocaleDateString('en-PH',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'}):'—';const short=s=>validDate(s)?dateObj(s).toLocaleDateString('en-PH',{month:'short',day:'numeric',timeZone:'UTC'}):'—';const monday=s=>add(s,-((dateObj(s).getUTCDay()+6)%7));const sunday=s=>add(s,6-((dateObj(s).getUTCDay()+6)%7));const timeValue=s=>/^([01]\d|2[0-3]):[0-5]\d$/.test(s||'')?(+s.slice(0,2))*60+(+s.slice(3)):NaN;const showTime=s=>s?String(+s.slice(0,2)%12||12)+':'+s.slice(3)+' '+(+s.slice(0,2)>=12?'PM':'AM'):'—';
function calculateSingle(e){if(e.status!=='Present')return {minutes:0,error:''};let a=[e.amIn,e.amOut,e.pmIn,e.pmOut],pairs=[];for(let i=0;i<4;i+=2){if(!a[i]&&!a[i+1])continue;if(!a[i]||!a[i+1])return {minutes:0,error:'Complete both times in each shift.'};const start=timeValue(a[i]),end=timeValue(a[i+1]);if(!Number.isFinite(start)||!Number.isFinite(end)||end<=start)return {minutes:0,error:'Time out must be after time in.'};pairs.push([start,end])}if(!pairs.length)return {minutes:0,error:'Enter at least one complete shift.'};if(pairs.length===2&&pairs[1][0]<pairs[0][1])return {minutes:0,error:'Shifts cannot overlap.'};return {minutes:pairs.reduce((n,p)=>n+p[1]-p[0],0),error:''}}
// Preserve the union of actual intervals for evidence. Credit is the union of
// intervals clipped to their designated AM/PM window (never count a minute twice).
function logsOf(e){return Array.isArray(e.logs)&&e.logs.length?e.logs:[{amIn:e.amIn,amOut:e.amOut,pmIn:e.pmIn,pmOut:e.pmOut,notes:e.notes,learned:e.learned||'',conclusion:e.conclusion||''}]}
function spansOf(e,slot){return logsOf(e).flatMap(l=>['am','pm'].filter(k=>!slot||k===slot).map(k=>[timeValue(l[k+'In']),timeValue(l[k+'Out'])]).filter(([a,b])=>Number.isFinite(a)&&Number.isFinite(b)&&b>a))}
function unionSpans(spans){let out=[];for(let [a,b] of spans.slice().sort((x,y)=>x[0]-y[0])){let prev=out.at(-1);if(prev&&a<=prev[1])prev[1]=Math.max(prev[1],b);else out.push([a,b])}return out}
const spanMinutes=spans=>unionSpans(spans).reduce((n,[a,b])=>n+b-a,0);
const clockValue=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
function calculateActual(e){if(!Array.isArray(e.logs))return calculateSingle(e);if(e.status!=='Present'||!e.logs.length)return {minutes:0,error:'Invalid work logs.'};for(let l of e.logs){if(!l||['amIn','amOut','pmIn','pmOut','notes'].some(k=>typeof l[k]!=='string'))return {minutes:0,error:'Invalid work log.'};let r=calculateSingle({...l,status:'Present'});if(r.error)return r}return {minutes:spanMinutes(spansOf(e)),error:''}}
// Session labels matter: a single morning/afternoon record cannot claim the other session.
const SESSION_CREDIT_WINDOWS=Object.freeze({am:Object.freeze([8*60,12*60]),pm:Object.freeze([13*60,17*60])});
function sessionCreditSpans(e,slot){
 if(e.status!=='Present')return [];
 return (slot?[slot]:['am','pm']).flatMap(k=>{
  const [lo,hi]=SESSION_CREDIT_WINDOWS[k];
  return spansOf(e,k).map(([a,b])=>[Math.max(a,lo),Math.min(b,hi)]).filter(([a,b])=>b>a)
 });
}
function sessionCreditedMinutes(e,slot){return spanMinutes(sessionCreditSpans(e,slot))}
function calculate(e){const r=calculateActual(e);return {minutes:r.error?0:sessionCreditedMinutes(e),error:r.error}}
function actualHours(e){return calculateActual(e).minutes}
function overlappingLogMinutes(e){
 if(e.status!=='Present'||calculateActual(e).error)return 0;
 return Math.max(0,logsOf(e).reduce((sum,l)=>sum+spanMinutes(spansOf(l)),0)-actualHours(e));
}
// A human-readable, dated report derives from the exact validated backup snapshot.
// Original records and Unicode text remain restorable in JSON, regardless of PDF size.
function accomplishmentReportData(data){
 if(!data||!Array.isArray(data.entries))throw Error('Invalid attendance snapshot.');
 const profile=data.profile||{};
 const rows=data.entries.slice().sort((a,b)=>a.date.localeCompare(b.date)).map(e=>{
  const actual=calculateActual(e),valid=!actual.error&&activeEntry(e,profile.start);
  const logs=logsOf(e).map(l=>({times:['am','pm'].filter(k=>l[k+'In']&&l[k+'Out']).map(k=>showTime(l[k+'In'])+' – '+showTime(l[k+'Out'])).join('  ·  '),notes:String(l.notes||''),learned:String(l.learned||''),conclusion:String(l.conclusion||'')}));
  return {date:e.date,status:e.status,actual:actual.minutes,credited:valid?calculate(e).minutes:0,excluded:!valid,logs};
 });
 const docs=data.documentation||{};
 const byDate=new Map(rows.map(row=>[row.date,row]));
 for(const [date,photos] of Object.entries(docs)){
  if(!photos.length)continue;
  if(!byDate.has(date))byDate.set(date,{date,status:'No attendance recorded',actual:0,credited:0,excluded:false,photosOnly:true,logs:[]});
  byDate.get(date).photos=photos.map(p=>({id:p.id,caption:String(p.caption||''),data:p.data}));
 }
 return {format:3,name:String(profile.name||'Not set'),host:String(profile.host||'Not set'),approvedStart:profile.start||'',rows:[...byDate.values()].sort((a,b)=>a.date.localeCompare(b.date))};
}
// Minimal offline A4 PDF serializer: each page is rendered at 144 dpi with the
// device's installed font fallback (preserves multilingual/emoji glyphs visually).
// No network dependency, no remote PDF conversion. JSON keeps the exact editable text.
async function buildAccomplishmentsPdf(report){
 if(!report?.rows?.length)throw Error('No attendance records to include.');
 const W=595,H=842,M=40,BOTTOM=H-48,SCALE=2,MAX=24*1024*1024,MAX_PAGES=200;
 let canvas=document.createElement('canvas');canvas.width=W*SCALE;canvas.height=H*SCALE;
 const ctx=canvas.getContext('2d',{alpha:false});if(!ctx)throw Error('PDF graphics unavailable.');
 ctx.scale(SCALE,SCALE);
 try{await document.fonts?.ready}catch{}
 const fonts='Arial, Inter, sans-serif',ink='#171717',muted='#555555',line='#dddddd',accent='#252525',pages=[];
 let y=0,pageNo=0,imageBytes=0;
 const font=(size=10.6,weight=400)=>{ctx.font=weight+' '+size+'px '+fonts};
 const draw=(text,x,yy,size=10.6,weight=400,color=ink)=>{font(size,weight);ctx.fillStyle=color;ctx.fillText(String(text),x,yy)};
 const rule=(yy)=>{ctx.strokeStyle=line;ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(M,yy);ctx.lineTo(W-M,yy);ctx.stroke()};
 function wrapped(value,width,size=10.6,weight=400){
  font(size,weight);let out=[];
  for(const para of String(value??'').replace(/\r\n?/g,'\n').split('\n')){
   if(!para){out.push('');continue}
   let l='';
   for(const word of para.split(/(\s+)/u)){
    if(!word)continue;
    if(ctx.measureText(l+word).width<=width){l+=word;continue}
    if(l.trim())out.push(l.trimEnd());l='';
    if(!word.trim())continue;
    if(ctx.measureText(word).width<=width){l=word;continue}
    // Break a long token by code point rather than clipping or truncating.
    for(const c of Array.from(word)){if(l&&ctx.measureText(l+c).width>width){out.push(l);l=''}l+=c}
   }out.push(l.trimEnd());
  }
  return out;
 }
 function begin(){
  if(pages.length>=MAX_PAGES)throw Error('Accomplishments PDF exceeds 200 pages. JSON backup is preserved.');
  pageNo++;ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);
  draw('OJT TIME TRACKER',M,33,9,700,muted);draw('Daily Accomplishment Journal',M,59,20,700);
  draw('Personal internship records · Not an official university form',M,76,9.3,400,muted);
  y=105;
 }
 async function finish(){
  draw('Tanaw  ·  Credit: 8:00 AM–12:00 PM and 1:00–5:00 PM only',M,H-21,8.4,400,muted);
  draw('Page '+pageNo,W-M-44,H-21,8.4,400,muted);
  const blob=await new Promise((resolve,reject)=>{canvas.toBlob(b=>b?resolve(b):reject(Error('PDF page could not be rendered.')),'image/jpeg',.85)});
  const bytes=new Uint8Array(await blob.arrayBuffer());imageBytes+=bytes.length;
  if(imageBytes>MAX-100000)throw Error('Accomplishments PDF is too large. JSON backup is preserved.');
  pages.push(bytes);
 }
 async function next(){await finish();begin()}
 async function ensure(height,continuation=null){if(y+height>BOTTOM){await next();if(continuation){draw(continuation,M,y,10,700,muted);y+=18}}}
 async function textLines(value,{size=10.6,weight=400,color=ink,x=M,step=15,continuation=null}={}){
  const lines=wrapped(value,W-M-x,size,weight);
  for(const l of lines){if(y+step>BOTTOM){await next();if(continuation){draw(continuation,M,y,10,700,muted);y+=18}}draw(l,x,y,size,weight,color);y+=step}
 }
 const hours=n=>{const min=Math.max(0,Math.round(n||0));return Math.floor(min/60)+'h'+(min%60?' '+String(min%60).padStart(2,'0')+'m':'')};
 begin();
 await textLines('Student: '+report.name,{size:11,weight:600,step:16});
 await textLines('Host: '+report.host,{size:10.4,color:muted,step:15});
 if(report.approvedStart)await textLines('Approved first day: '+report.approvedStart,{size:10,color:muted,step:15});
 const credited=report.rows.reduce((n,r)=>n+r.credited,0);
 const dayCount=report.rows.filter(r=>!r.photosOnly).length,photoCount=report.rows.reduce((n,r)=>n+(r.photos?.length||0),0);
 await textLines(dayCount+' recorded dates   |   '+hours(credited)+' credited total'+(photoCount?'   |   '+photoCount+' documentation photo'+(photoCount===1?'':'s'):''),{size:10,weight:650,color:accent,step:17});
 y+=10;
 const columns=[{x:M,w:92},{x:M+102,w:135},{x:M+247,w:128},{x:M+385,w:130}];
 const headings=['Date','Observation','Something Learned','Conclusion'];
 let tableHeaderPage=0;
 function journalHeader(){
  tableHeaderPage=pageNo;headings.forEach((name,i)=>draw(name,columns[i].x,y,10.5,700,ink));y+=23;
 }
 function journalText(v){return String(v??'').trim().replace(/\n[ \t]*\n(?:[ \t]*\n)+/g,'\n\n')||'—'}
 async function journalRow(values,label){
  const lines=values.map((value,i)=>wrapped(journalText(value),columns[i].w,i===0?9.3:10.2,i===0?600:400));
  const height=Math.max(...lines.map(l=>l.length)),step=14;
  let cursor=0;
  while(cursor<height){
   if(y+step>BOTTOM){await next();journalHeader();draw(label+' (continued)',M,y,9,700,muted);y+=18}
   const room=Math.max(1,Math.floor((BOTTOM-y)/step)),n=Math.min(room,height-cursor);
   for(let i=0;i<columns.length;i++)for(let j=0;j<n;j++){const l=lines[i][cursor+j];if(l!==undefined)draw(l,columns[i].x,y+j*step,i===0?9.3:10.2,i===0?600:400,i===0?muted:ink)}
   cursor+=n;y+=n*step;
  }
  y+=11;
 }
 journalHeader();
 for(const row of report.rows){
  const label=dateLabel(row.date)+(row.excluded?' · Outside approved period':'');
  if(y+58>BOTTOM)await next();if(tableHeaderPage!==pageNo)journalHeader()
  const logs=row.logs.length?row.logs:[{}];
  for(let i=0;i<logs.length;i++){
   const l=logs[i],meta=[i===0?label:'',i===0?row.status:'',i===0&&!row.photosOnly?hours(row.credited)+' credited':'',i===0&&row.actual>row.credited?hours(row.actual)+' actual':'',i===0&&row.actual>row.credited?hours(row.actual-row.credited)+' not credited':'',logs.length>1?'Log '+(i+1):'',String(l.times||'').replace(/\s+·\s+/g,'\n')].filter(Boolean).join('\n');
   await journalRow([meta,l.notes,l.learned,l.conclusion],label);
  }
  // Attach supporting evidence directly beneath the matching day's logs.
  const photos=row.photos||[];
  if(photos.length){
   const gap=10,cols=Math.min(photos.length,3),tileW=(W-2*M-(cols-1)*gap)/cols;
   const frameW=Math.min(tileW,photos.length===1?260:tileW),frameH=photos.length===1?155:125;
   const captions=photos.map((p,i)=>wrapped('Photo '+(i+1)+(p.caption?' · '+p.caption.replace(/\s+/g,' ').trim():''),frameW-10,9.2,400));
   const captionH=Math.max(...captions.map(c=>c.length))*12+8;
   await ensure(22+frameH+captionH+8,label+' (continued)');
   draw('Documentation · '+dateLabel(row.date),M,y+3,10.2,700,accent);y+=19;
   for(let i=0;i<photos.length;i++){
    const pic=new Image();
    await new Promise((resolve,reject)=>{pic.onload=resolve;pic.onerror=()=>reject(Error('A documentation photo could not be rendered. JSON backup and separate JPEG copies are preserved.'));pic.src=photos[i].data});
    if(!pic.naturalWidth||!pic.naturalHeight)throw Error('Invalid documentation photo.');
    const x=M+i*(tileW+gap);ctx.fillStyle='#f3f6f9';ctx.fillRect(x,y,frameW,frameH);
    const scale=Math.min((frameW-4)/pic.naturalWidth,(frameH-4)/pic.naturalHeight);
    const w=pic.naturalWidth*scale,h=pic.naturalHeight*scale;
    ctx.drawImage(pic,x+(frameW-w)/2,y+(frameH-h)/2,w,h);
    
    captions[i].forEach((caption,j)=>draw(caption,x+4,y+frameH+12+j*12,9.2,400,muted));
    pic.src='';
   }
   y+=frameH+captionH+8;
  }
  y+=12
 }
 await finish();canvas.width=1;canvas.height=1;
 // PDF objects: catalog, pages, then page/image/content objects for each raster page.
 const enc=new TextEncoder(),parts=[],offsets=[0];let offset=0;
 const put=value=>{const bytes=typeof value==='string'?enc.encode(value):value;parts.push(bytes);offset+=bytes.byteLength};
 const obj=(id,body)=>{offsets[id]=offset;put(id+' 0 obj\n');for(const p of Array.isArray(body)?body:[body])put(p);put('\nendobj\n')};
 const ids=pages.map((_,i)=>3+i*3);put('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
 obj(2,'<< /Type /Pages /Kids ['+ids.map(i=>i+' 0 R').join(' ')+'] /Count '+pages.length+' >>');
 for(let i=0;i<pages.length;i++){
  const id=ids[i],img=pages[i],content='q\n595 0 0 842 0 0 cm\n/Im0 Do\nQ\n';
  obj(id,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 '+(id+1)+' 0 R >> >> /Contents '+(id+2)+' 0 R >>');
  obj(id+1,['<< /Type /XObject /Subtype /Image /Width '+(W*SCALE)+' /Height '+(H*SCALE)+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+img.byteLength+' >>\nstream\n',img,'\nendstream']);
  obj(id+2,'<< /Length '+enc.encode(content).byteLength+' >>\nstream\n'+content+'endstream');
 }
 const xref=offset;put('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');
 for(let i=1;i<offsets.length;i++)put(String(offsets[i]).padStart(10,'0')+' 00000 n \n');
 put('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');
 const result=new Blob(parts,{type:'application/pdf'});if(result.size>MAX)throw Error('Accomplishments PDF is too large. JSON backup is preserved.');return result;
}

function excessHours(e){return Math.max(0,actualHours(e)-calculate(e).minutes)}
function actualTotal(es=entries()){return es.reduce((n,e)=>n+actualHours(e),0)}
function revisedDraftDay(existing,data,old='',index=''){
 if(calculateActual(data).error)return data;
 if(existing?.status==='Present'&&data.status==='Present'){
  if(old&&index!==''&&index!==undefined){const logs=logsOf(existing).map((l,i)=>i===Number(index)?logFrom(data):l);return aggregateDay(existing,logs)}
  if(!old)return aggregateDay(existing,[...logsOf(existing),logFrom(data)]);
 }
 return data;
}
function logFrom(e){return {amIn:e.amIn||'',amOut:e.amOut||'',pmIn:e.pmIn||'',pmOut:e.pmOut||'',notes:e.notes||'',...(e.learned?{learned:e.learned}:{}),...(e.conclusion?{conclusion:e.conclusion}:{})}}
function aggregateDay(e,logs){let r={...e,logs:logs.map(logFrom),notes:logs.map(l=>l.notes.trim()).filter(Boolean).join('\n')};delete r.learned;delete r.conclusion;for(let slot of ['am','pm']){let sp=unionSpans(spansOf(r,slot));r[slot+'In']=sp.length?clockValue(sp[0][0]):'';r[slot+'Out']=sp.length?clockValue(sp.at(-1)[1]):''}return r}
function mergeDay(existing,data){if(existing.status!=='Present'||data.status!=='Present')return {error:'This day has a different attendance status. Edit the saved day to change it.'};let ls=logsOf(existing),newLog=logFrom(data);if(ls.some(l=>JSON.stringify(logFrom(l))===JSON.stringify(newLog)))return {error:'This exact work log is already saved. Add different times or accomplishments.'};let day=aggregateDay(existing,[...ls,newLog]);if(existing.scheduled===''&&data.scheduled!=='')day.scheduled=data.scheduled;return {day,added:calculate(day).minutes-calculate(existing).minutes}}
function slotTimes(e,slot,index){let sp=unionSpans(spansOf(e,slot));return sp.map(pair=>clockValue(pair[index])).join(' / ')}
function slotText(e,slot,side){let sp=unionSpans(spansOf(e,slot));return sp.length?sp.map(pair=>safe(showTime(clockValue(pair[side])))).join('<br>'):'—'}
function slotRanges(e,slot){let sp=unionSpans(spansOf(e,slot));return sp.length?sp.map(([a,b])=>safe(showTime(clockValue(a))+' – '+showTime(clockValue(b)))).join('<br>'):'—'}
function sampleReminders(){return []}
function sampleData(){
 const d=blank(),dates=[];
 for(let i=0;dates.length<50;i++){let day=add(today(),-i),w=dateObj(day).getUTCDay();if(w!==0&&w!==6)dates.push(day)}
 dates.reverse();d.profile={name:'Demo Student',start:dates[0],host:'Sample Training Office',department:'Information Technology',supervisor:'Demo Supervisor',schedule:'8'};d.demo=true;d.reminders=sampleReminders();
 const tasks=['Reviewed interface requirements','Updated technical documentation','Tested mobile and desktop layouts','Organized digital files and verified records','Prepared weekly activity report','Resolved validation warnings','Assisted with workstation setup','Reviewed forms and checked accessibility','Documented user feedback and test results'];
 d.entries=dates.map((date,i)=>{
  let status=i%13===6?'Absent':i%17===9?'Leave':i%19===8?'Day off':i%23===11?'Holiday':'Present';
  if(i===dates.length-1)status='Present';
  let e={date,status,amIn:status==='Present'?'08:00':'',amOut:status==='Present'?'12:00':'',pmIn:status==='Present'?'13:00':'',pmOut:status==='Present'?(i%7===4?'16:00':'17:00'):'',scheduled:status==='Holiday'||status==='Day off'?'0':'8',notes:status==='Present'?tasks[i%tasks.length]+'\n'+tasks[(i+3)%tasks.length]:'Sample '+status.toLowerCase()};
  if(status==='Present'&&i%12===3){e.pmIn='';e.pmOut='';}
  if(status==='Present'&&(i%15===1||i===dates.length-1)){let first={...e,pmIn:'',pmOut:'',notes:tasks[i%tasks.length]},second={...e,amIn:'',amOut:'',notes:tasks[(i+3)%tasks.length]};e=aggregateDay(e,[first,second]);}
  return e;
 });
 // Include recorded, draft and awaiting-sign-off review states; every score is fictitious.
 const weeksMap=new Map();for(const e of d.entries){const end=sunday(e.date);if(!weeksMap.has(end))weeksMap.set(end,[]);weeksMap.get(end).push(e);}
 const all=[...weeksMap.entries()];all.forEach(([end,es],i)=>{if(end>=today()||i%4===2)return;let activityRatings={};for(const e of es.filter(x=>x.status==='Present'))e.notes.split(/\r?\n/).filter(Boolean).forEach((_,j)=>activityRatings[e.date+'-'+j]=['1.50','2.00','2.50','3.00'][(i+j)%4]);d.reviews[end]={rating:i%2?'2.50':'1.75',signed:i%4===1?'':end,remarks:i%4===1?'Sample draft review — awaiting supervisor signature.':'Sample feedback: accurate records and timely completion of assigned activities.',activityRatings};});
 // Representative progress across all three stages.
 const counts=[9,3,4];groups.forEach((g,i)=>g[1].forEach((_,j)=>{d.checks[i+'-'+j]=j<counts[i]}));
 return d;
}
// A date-level approval changes planned capacity, never saved raw attendance or actual credit.
function effectiveScheduledHours(e,p=state.profile){return approvedDuty(e.date,p)?String(DAILY_CREDIT_CAP/60):e.scheduled}
function underrun(e){const scheduled=effectiveScheduledHours(e);return scheduled!==''&&Number.isFinite(Number(scheduled))?Math.max(0,Math.min(DAILY_CREDIT_CAP,Math.round(Number(scheduled)*60))-calculate(e).minutes):0}
function validateEntry(e,p,old=''){if(!validDate(e.date))return 'Choose a valid date.';if(p.start&&e.date<p.start)return 'Date is earlier than your approved start date.';if(e.date>today())return 'Do not log future attendance.';if(state.entries.some(x=>x.date===e.date&&x.date!==old))return 'This date already exists. Edit its entry instead.';if(!['Present','Absent','Holiday','Day off','Leave'].includes(e.status))return 'Select attendance status.';if(['Day off','Leave'].includes(e.status)&&!state.entries.some(x=>x.date===old&&x.status===e.status))return assistantChatText('Choose Present, Absent or Holiday for new entries.','Piliin ang Pumasok, Lumiban o Pista opisyal para sa bagong tala.');if(e.scheduled!==''&&(!Number.isFinite(Number(e.scheduled))||+e.scheduled<0||+e.scheduled>24))return 'Scheduled hours must be between 0 and 24.';if(e.status!=='Present'&&[e.amIn,e.amOut,e.pmIn,e.pmOut].some(Boolean))return 'Clear shift times for non-present days.';return calculate(e).error}
let state=DEMO_SETUP?{...blank(),demo:true}:DEMO?sampleData():blank(),storageWarning=false,lastPersisted=null;try{let saved=localStorage.getItem(KEY);lastPersisted=saved;if(saved){let data=JSON.parse(saved);if(data.version===1&&Array.isArray(data.entries))state={...blank(),...data,profile:{...blank().profile,...data.profile},reminders:data.reminders??(DEMO?sampleReminders():[])}}}catch(e){storageWarning=true}
let railPinned=false,railMouse=false;const desktopQuery=typeof window!=='undefined'?window.matchMedia('(min-width:851px)'):{matches:false};function syncRail(){const sb=by('sidebar'),toggle=by('railToggle');if(!sb||!toggle)return;const keyFocus=!!sb.querySelector(':focus-visible');const open=desktopQuery.matches&&(railPinned||railMouse||keyFocus);document.body.classList.toggle('rail-open',open);sb.classList.toggle('rail-expanded',open);toggle.setAttribute('aria-pressed',String(railPinned));}let screen='overview',filter='',statusFilter='All',page=1,month=today().slice(0,7),attendanceSelected='',calendarMode='month',weekSelected=FULL_DEMO?Object.keys(state.reviews).filter(k=>state.reviews[k].signed).at(-1)||'':'',chartWeek=FULL_DEMO?add(monday(today()),-7):monday(today()),checkTab=0,previousCheckTab=0,previousScreen='overview',reviewMode=false,accountSetupFlow=false,toastTimer;
// View state is tab-local and separate from all student records and backups.
const VIEW_KEY=KEY+'-view-v1';
function validScreen(value){return value==='documentation'||screens.some(x=>x[0]===value)||isProfileScreen(value)}
function readViewState(){
 try{
  const v=JSON.parse(sessionStorage.getItem(VIEW_KEY)||'null');
  if(!v||!validScreen(v.screen))return null;
  const locationOf=(x,fallback)=>x&&validScreen(x.screen)?{screen:x.screen,y:Number.isFinite(x.y)?Math.max(0,x.y):0,page:Number.isInteger(x.page)&&x.page>0?x.page:1}:fallback;
  screen=v.screen;previousScreen=screen;reviewMode=screen==='weekly'&&v.reviewMode===true;accountSetupFlow=screen==='settings'&&v.accountSetupFlow===true;
  if(typeof v.docReportMonth==='string'&&(/^\d{4}-(0[1-9]|1[0-2])$/.test(v.docReportMonth)||v.docReportMonth===''))docReportMonth=v.docReportMonth;
  if(typeof v.filter==='string')filter=v.filter.slice(0,300);
  if(['All','Present','Absent','Holiday'].includes(v.statusFilter))statusFilter=v.statusFilter;else if(['Day off','Leave'].includes(v.statusFilter))statusFilter='All';
  if(Number.isInteger(v.page)&&v.page>0)page=v.page;
  if(typeof v.month==='string'&&/^\d{4}-(0[1-9]|1[0-2])$/.test(v.month)&&v.month>='1900-01'&&v.month<='2100-12')month=v.month;
  if(typeof v.attendanceSelected==='string'&&validDate(v.attendanceSelected))attendanceSelected=v.attendanceSelected;
  if(['month','year'].includes(v.calendarMode))calendarMode=v.calendarMode;
  if(typeof v.weekSelected==='string'&&validDate(v.weekSelected))weekSelected=v.weekSelected;
  if(typeof v.chartWeek==='string'&&validDate(v.chartWeek))chartWeek=v.chartWeek;
  if(Number.isInteger(v.checkTab)&&v.checkTab>=0&&v.checkTab<groups.length)checkTab=previousCheckTab=v.checkTab;
  profileReturn=locationOf(v.profileReturn,profileReturn);
  profileTrail=Array.isArray(v.profileTrail)?v.profileTrail.slice(-20).map(x=>locationOf(x,null)).filter(Boolean):[];
  if(validDate(v.clockDay)){clockRenderDay=v.clockDay;syncCalendarClock()}
  return locationOf(v,{screen,y:0,page});
 }catch(e){return null}
}
function rememberView(){
 try{sessionStorage.setItem(VIEW_KEY,JSON.stringify({screen,filter,statusFilter,page,month,attendanceSelected,calendarMode,weekSelected,chartWeek,checkTab,profileReturn,profileTrail,reviewMode,accountSetupFlow,docReportMonth,clockDay:clockRenderDay,y:typeof window!=='undefined'?window.scrollY||0:0}))}catch(e){}
}
// Events are created only for committed actions. Demo samples are clearly fictional.
const INBOX_READ_KEY=KEY+'-inbox-read-v1';
const eventIcons={log:'clock',review:'clipboard',requirements:'list',setup:'person',milestone:'check',delete:'trash'};
function validInboxEvent(e){return !!e&&Object.hasOwn(eventIcons,e.kind)&&Number.isFinite(e.at)&&e.at>0&&e.at<=Date.now()+60000&&typeof e.title==='string'&&e.title.length<=160&&typeof e.desc==='string'&&e.desc.length<=300&&(!e.date||validDate(e.date))&&(!e.week||validDate(e.week))&&(e.tab===undefined||Number.isInteger(e.tab)&&e.tab>=0&&e.tab<groups.length)}
function demoInboxEvents(){
 return entries().filter(e=>e.date<today()).slice(-5).reverse().map((e,i)=>({kind:'log',at:Date.parse(e.date+'T17:05:00+08:00'),title:e.status==='Present'?'Attendance saved':'Attendance status recorded',desc:dateLabel(e.date)+' · '+(e.status==='Present'?hr(calculate(e).minutes)+' credited':e.status),date:e.date}))
}
function inboxEvents(){return (Array.isArray(state.inboxEvents)&&state.inboxEvents.length?state.inboxEvents:DEMO?demoInboxEvents():[]).filter(validInboxEvent).sort((a,b)=>b.at-a.at).slice(0,100)}
function readAt(){try{return Number(localStorage.getItem(INBOX_READ_KEY))||0}catch{return 0}}
function unreadEvents(){const last=readAt();return inboxEvents().filter(e=>e.at>last).length}
const NOTICE_SEEN_KEY=KEY+'-notice-seen-v1';
let inboxReadCutoff=0,noticeSeenCache={};
function stampedNotices(){
 const notices=profileAlerts(), now=Date.now();let old=noticeSeenCache;
 try{const saved=JSON.parse(localStorage.getItem(NOTICE_SEEN_KEY)||'{}');if(saved&&typeof saved==='object'&&!Array.isArray(saved))old=saved}catch(e){}
 const next={};const rows=notices.map(n=>{
  const legacyKey=JSON.stringify([n.screen,n.week||'',n.title,n.desc,n.dueAt||0,n.reminderId||'']);
  const key=JSON.stringify([n.screen,n.week||'',n.date||'',n.tab??'',n.title,n.dueAt||0,n.reminderId||'',n.cycle||'']);
  let at=Number(old[key]??(n.cycle?undefined:old[legacyKey]));if(!Number.isFinite(at)||at<=0||at>now)at=now;next[key]=at;return {...n,seenAt:at}
 });
 noticeSeenCache=next;try{if(JSON.stringify(old)!==JSON.stringify(next))localStorage.setItem(NOTICE_SEEN_KEY,JSON.stringify(next))}catch(e){}
 return rows
}
function markInboxRead(){inboxReadCutoff=readAt();stampedNotices();try{localStorage.setItem(INBOX_READ_KEY,String(Date.now()))}catch(e){}}
const NOTICE_STATUS_KEY=KEY+'-notice-status-v1';
let noticeStatusCache={};
function noticeStatuses(){try{const value=JSON.parse(localStorage.getItem(NOTICE_STATUS_KEY)||'{}');if(value&&typeof value==='object'&&!Array.isArray(value))return value}catch(e){}return noticeStatusCache}
function setNoticeStatus(key,value){const marks=noticeStatuses();marks[key]=value;noticeStatusCache=Object.fromEntries(Object.entries(marks).slice(-400));try{localStorage.setItem(NOTICE_STATUS_KEY,JSON.stringify(noticeStatusCache))}catch(e){}}
function inboxCount(){return notificationFeed().filter(n=>n.unread).length}
function updateInboxBadge(){
 const button=by('inboxButton'),badge=by('inboxBadge');if(!button||!badge)return;let n=inboxCount();badge.textContent=n>99?'99+':String(n);badge.hidden=!n;button.setAttribute('aria-label','Inbox'+(n?', '+n+' alerts':''));button.hidden=isProfileScreen(screen);by('inboxSettings').hidden=true;
}
let lastSavedHours=total(),lastCommittedSnapshot=JSON.stringify(state);
function rollbackSavedState(message){
 state=JSON.parse(lastCommittedSnapshot);lastSavedHours=total();storageWarning=true;
 by('savedLabel').textContent=tr('Not saved · Reload');toast(message);return false
}
function save(event=null,eligibleNewCredit=false){
 const previousAchievementSnapshot=lastCommittedSnapshot;
 let raw;
 try{
  const current=localStorage.getItem(KEY);if(current!==lastPersisted)return rollbackSavedState('Another tab changed the records. Your unsaved changes were rolled back. Reload before saving.');
  if(event&&JSON.stringify(state)!==lastCommittedSnapshot){
   const at=Date.now(),items=[{...event,at}];
   if(lastSavedHours<GOAL&&total()>=GOAL&&pref('milestone'))items.unshift({kind:'milestone',at,title:'486-hour target reached',desc:'Review your completion requirements.',tab:2});
   state.inboxEvents=[...items,...inboxEvents()].filter(validInboxEvent).slice(0,100)
  }
  raw=JSON.stringify(state);localStorage.setItem(KEY,raw);
 }catch(e){return rollbackSavedState('Storage unavailable. Unsaved changes were rolled back. Export a backup or reload.')}
 lastPersisted=raw;lastCommittedSnapshot=raw;lastSavedHours=total();storageWarning=false;by('savedLabel').textContent=tr('Saved on device');queueMicrotask(syncDeviceReminders);settleStreakReward(previousAchievementSnapshot,eligibleNewCredit);return true
}
const RECOVERY_KEY=KEY+'-pre-restore-v1';
function readRecoveryCopy(){
 try{const raw=localStorage.getItem(RECOVERY_KEY);if(!raw)return null;const copy=JSON.parse(raw);return copy&&Number.isFinite(copy.at)&&validBackupObject(copy.data)&&copy.data.version===1?copy:null}catch(e){return null}
}
function restoreSafely(data){
 if(liveSession()||!validateBackup(data))return false;
 try{
  if(localStorage.getItem(KEY)!==lastPersisted)return rollbackSavedState('Another tab changed the records. Reload before restoring.');
  localStorage.setItem(RECOVERY_KEY,JSON.stringify({at:Date.now(),data:JSON.parse(lastCommittedSnapshot)}));
 }catch(e){toast(tr("Could not save a recovery copy. Your current records were not changed."));return false}
 state={...blank(),...data,version:1,profile:{...blank().profile,...data.profile}};
 if(!save())return false;
 return true
}
function toast(msg,withSilay=false){const toastNode=by('toast');toastNode.classList.toggle('silay-recovery-toast',withSilay);if(withSilay)toastNode.innerHTML='<span class="recovery-silay" aria-hidden="true">'+silayRig('recovery')+'</span><span>'+safe(tr(msg))+'</span>';else toastNode.textContent=tr(msg);by('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>by('toast').classList.remove('show'),3200)}
function allEntries(){return [...state.entries].sort((a,b)=>a.date.localeCompare(b.date))}
function activeEntry(e,start=state.profile.start){return validDate(start)&&e.date>=start&&e.date<=today()}
function entries(){return allEntries().filter(e=>activeEntry(e))}
function excludedEntries(){return allEntries().filter(e=>!activeEntry(e))}
function total(es=entries()){return es.reduce((n,e)=>n+calculate(e).minutes,0)}
function weeks(){if(!state.profile.start)return [];let end=sunday(state.profile.start),last=entries().at(-1)?.date||state.profile.start;let out=[],start=state.profile.start,i=1;while(start<=last&&i<1000){let es=entries().filter(e=>e.date>=start&&e.date<=end);let minutes=total(es);out.push({index:i,start,end,es,minutes,key:end,review:state.reviews[end]||{}});start=add(end,1);end=add(end,7);i++}return out}
function recordHistory(){return Array.isArray(state.recordHistory)?state.recordHistory:[]}
// The display is sorted by actual change time, not the original attendance date.
function latestRecordHistory(){return [...recordHistory()].sort((a,b)=>b.at-a.at)}
function signedWeek(date){return validDate(date)&&!!state.reviews[sunday(date)]?.signed}
function recordCopy(value){return value==null?null:JSON.parse(JSON.stringify(value))}
function validRecordReason(value){return typeof value==='string'&&value.trim().length>0&&value.trim().length<=300}
// Optional timestamp of the first successful save of a daily record.
function validFirstSavedAt(at){return at===undefined||(Number.isSafeInteger(at)&&at>0&&at<=Date.now()+60000)}
function preserveFirstSavedAt(updated,prior=null,now=Date.now()){
 const next={...updated};
 delete next.createdAt;
 if(!prior){if(validFirstSavedAt(now))next.createdAt=now}
 else if(prior.createdAt!==undefined&&validFirstSavedAt(prior.createdAt))next.createdAt=prior.createdAt;
 return next;
}
function firstSavedLabel(record){
 const at=record?.createdAt;
 return at!==undefined&&validFirstSavedAt(at)?displayDate(eventDate(at))+' · '+historyChangeTime(at):tr('Not available for older records');
}
function validArchivedEntry(e){
 if(!validBackupObject(e)||!validFirstSavedAt(e.createdAt)||!validDate(e.date)||e.date>today()||!['Present','Absent','Holiday','Day off','Leave'].includes(e.status)||['amIn','amOut','pmIn','pmOut','scheduled','notes'].some(k=>typeof e[k]!=='string')||!validScheduledHours(e.scheduled)||!validReflection(e)||calculate(e).error)return false;
 return e.logs===undefined||Array.isArray(e.logs)&&e.logs.length>0&&e.logs.every(validReflection);
}
function validRecordHistory(list){
 if(!Array.isArray(list)||list.length>2000)return false;
 return list.every(x=>validBackupObject(x)&&['correction','void-day','void-log','reopen-review'].includes(x.kind)&&validDate(x.date)&&Number.isFinite(x.at)&&x.at>0&&x.at<=Date.now()+60000&&validRecordReason(x.reason)&&
 (x.kind==='reopen-review'?validBackupObject(x.review)&&validDate(x.review.signed)&&validBackupRating(x.review.rating,false):validArchivedEntry(x.before)&&(x.after===null||validArchivedEntry(x.after))));
}
function pushRecordHistory(kind,date,reason,before,after,review=null){
 if(!validRecordReason(reason)||recordHistory().length>=2000){toast(tr("History is full or the reason is missing. No records changed."));return false}
 const item={kind,date,reason:reason.trim(),at:Date.now(),before:recordCopy(before),after:recordCopy(after),review:recordCopy(review)};
 state.recordHistory=[item,...recordHistory()];return true;
}
function historyName(kind){return tr(({'correction':'Corrected record','void-day':'Voided daily record','void-log':'Voided work log','reopen-review':'Reopened signed review'}[kind]||'Record change'))}
function recordHistoryCard(){const n=recordHistory().length;return n?'<button type="button" class="card doc-shortcut no-print" data-action="recordHistory"><span class="doc-shortcut-icon">'+ico('clipboard')+(uiLanguage()==="fil"?"</span><span class=\"doc-shortcut-copy\"><strong>Kasaysayan ng Tala</strong><small>":"</span><span class=\"doc-shortcut-copy\"><strong>Record History</strong><small>")+n+tr(' preserved change')+(uiLanguage()==='fil'||n===1?'':'s')+safe(tr(' · Corrections and voids'))+'</small></span>'+ico('chevron')+'</button>':''}
function archiveDetail(e,title){
 const records=e?logsOf(e):[];
 return '<section class="history-snapshot"><div class="history-snapshot-head"><strong>'+safe(tr(title))+'</strong><span>'+safe(e?hr(calculate(e).minutes)+tr(" credited · ")+tr(e.status):tr("No credited record"))+'</span></div>'+records.map((l,i)=>'<div class="record-history-note">'+(records.length>1?(uiLanguage()==="fil"?"<strong class=\"history-log-title\">Talaan ng gawain ":"<strong class=\"history-log-title\">Work log ")+(i+1)+'</strong>':'')+(e.status==='Present'?workLogShiftLine(l):'')+[['Observation',l.notes],['Something Learned',l.learned],['Conclusion',l.conclusion]].filter(([k,v])=>String(v||'').trim()).map(([k,v])=>'<div class="history-journal-field"><small>'+safe(tr(k))+'</small><p>'+safe(v)+'</p></div>').join('')+(!l.notes&&!l.learned&&!l.conclusion?(uiLanguage()==="fil"?"<small>Walang detalye sa journal</small>":"<small>No journal details recorded</small>"):'')+'</div>').join('')+'</section>';
}
function historyChangeTime(at){return new Intl.DateTimeFormat('en-PH',{timeZone:'Asia/Manila',hour:'numeric',minute:'2-digit',hour12:true}).format(new Date(at))}
function openRecordHistory(reset=false){
 if(reset){listPageState['record-history']=1;saveListPages()}
 const p=listPage(latestRecordHistory(),'record-history',5);
 showDialog((uiLanguage()==="fil"?"<div class=\"dialog-head history-dialog-head\"><div><h2>Kasaysayan ng Tala</h2><small>Pinakabago muna · Napanatili ang orihinal na tala.</small></div><button class=\"icon\" type=\"button\" data-action=\"close\" aria-label=\"Isara\">":"<div class=\"dialog-head history-dialog-head\"><div><h2>Record History</h2><small>Newest first · Original records preserved.</small></div><button class=\"icon\" type=\"button\" data-action=\"close\" aria-label=\"Close\">")+ico('x')+'</button></div>'+p.items.map(x=>'<details class="record-history-item" data-kind="'+safe(x.kind)+'"><summary><div class="history-summary-copy"><span class="history-action-icon" aria-hidden="true">'+ico(x.kind==='correction'?'edit':x.kind==='reopen-review'?'lock':'x')+'</span><strong>'+safe(historyName(x.kind))+'</strong></div><span class="history-record-date" aria-label="'+safe(tr('Record date: '))+safe(displayDate(x.date))+(uiLanguage()==="fil"?"\"><small>Petsa ng Tala</small><b>":"\"><small>Record Date</small><b>")+safe(displayDate(x.date,true))+' <span class="history-date-year">'+safe(x.date.slice(0,4))+'</span></b></span><span class="history-chevron">'+ico('chevron')+(uiLanguage()==="fil"?"</span><div class=\"history-meta\"><small class=\"history-changed\"><span>Binago</span><span>":"</span><div class=\"history-meta\"><small class=\"history-changed\"><span>Changed</span><span>")+safe(displayDate(eventDate(x.at)))+' · '+safe(historyChangeTime(x.at))+'</span></small>'+(x.kind==='reopen-review'?'':(uiLanguage()==="fil"?"<small class=\"history-first-saved\"><span>Unang na-save</span><span>":"<small class=\"history-first-saved\"><span>First saved</span><span>")+safe(firstSavedLabel(x.before))+'</span></small>')+(uiLanguage()==="fil"?"</div></summary><div class=\"history-expanded\"><div class=\"history-reason\"><small>Dahilan</small><p>":"</div></summary><div class=\"history-expanded\"><div class=\"history-reason\"><small>Reason</small><p>")+safe(x.reason)+'</p></div>'+(x.kind==='reopen-review'?(uiLanguage()==="fil"?"<section class=\"history-snapshot\"><div class=\"history-snapshot-head\"><strong>Nakaraang Pagsusuri</strong><span>Marka ":"<section class=\"history-snapshot\"><div class=\"history-snapshot-head\"><strong>Previous Review</strong><span>Rating ")+safe(x.review.rating)+(uiLanguage()==="fil"?"</span></div><p>May lagda ":"</span></div><p>Signed ")+safe(displayDate(x.review.signed))+'</p>'+(x.review.remarks?'<p>'+safe(x.review.remarks)+'</p>':'')+'</section>':archiveDetail(x.before,'Before')+archiveDetail(x.after,'After'))+'</div></details>').join('')+listPager(p,tr("Record history"))+(uiLanguage()==="fil"?"<p class=\"muted record-history-help\">Personal na kasaysayan ng mga pagbabago lamang; hindi ito opisyal na pag-apruba ng institusyon.</p>":"<p class=\"muted record-history-help\">Personal audit trail only; not an institution-controlled approval.</p>"))
}
function recordLockDialog(date){const week=sunday(date);showDialog((uiLanguage()==="fil"?"<div class=\"dialog-head\"><h2>Naka-lock ang Linggong Nilagdaan</h2><button class=\"icon\" type=\"button\" data-action=\"close\" aria-label=\"Isara\">":"<div class=\"dialog-head\"><h2>Signed Week Locked</h2><button class=\"icon\" type=\"button\" data-action=\"close\" aria-label=\"Close\">")+ico('x')+(uiLanguage()==="fil"?"</button></div><p>Naitala ang lagda ng supervisor para sa linggong magtatapos sa ":"</button></div><p>Supervisor sign-off is recorded for the week ending ")+safe(dateLabel(week))+(uiLanguage()==="fil"?". Buksan lamang itong muli kapag may kailangang iwasto. Mananatili ang orihinal na pagsusuri sa Kasaysayan ng Tala.</p><div class=\"form-actions\">":". Reopen it only when a correction is needed. The original review will be retained in Record history.</p><div class=\"form-actions\">")+btn('Cancel','close','',true)+'<button type="button" class="btn primary" data-action="reopenReview" data-id="'+safe(week)+(uiLanguage()==="fil"?"\">Buksan muli ang pagsusuri</button></div>":"\">Reopen review</button></div>"))}
function openReviewReopen(week){const r=state.reviews[week];if(!validDate(week)||!r?.signed){toast(tr("This week is not locked."));return}showDialog((uiLanguage()==="fil"?"<div class=\"dialog-head\"><h2>Buksan muli ang nilagdaang pagsusuri?</h2><button class=\"icon\" data-action=\"close\" aria-label=\"Isara\">":"<div class=\"dialog-head\"><h2>Reopen signed review?</h2><button class=\"icon\" data-action=\"close\" aria-label=\"Close\">")+ico('x')+(uiLanguage()==="fil"?"</button></div><p>Ise-save ang orihinal na marka at lagda sa Kasaysayan ng Tala. Kailangan ng panibagong pag-apruba ng supervisor para sa kasalukuyang pagsusuri.</p><form id=\"reviewReopenForm\" data-week=\"":"</button></div><p>Original ratings and sign-off will be saved in Record history. The current review will require new supervisor approval.</p><form id=\"reviewReopenForm\" data-week=\"")+safe(week)+(uiLanguage()==="fil"?"\"><label class=\"field\">Dahilan<textarea name=\"reason\" maxlength=\"300\" required placeholder=\"Bakit kailangang iwasto ang nilagdaang pagsusuri?\"></textarea></label><div class=\"err\" id=\"reviewReopenError\"></div><div class=\"form-actions\">":"\"><label class=\"field\">Reason<textarea name=\"reason\" maxlength=\"300\" required placeholder=\"Why does this signed review need correction?\"></textarea></label><div class=\"err\" id=\"reviewReopenError\"></div><div class=\"form-actions\">")+btn(tr("Cancel"),'close','',true)+(uiLanguage()==="fil"?"<button class=\"btn primary\" type=\"submit\">Buksan muli ang pagsusuri</button></div></form>":"<button class=\"btn primary\" type=\"submit\">Reopen review</button></div></form>"))}
function saveReviewReopen(f){const w=f.dataset.week,r=state.reviews[w],reason=String(new FormData(f).get('reason')||'').trim();if(!r?.signed||!validDate(w)||!validRecordReason(reason)){by('reviewReopenError').textContent=tr('Enter a reason and confirm this signed week.');return}if(!pushRecordHistory('reopen-review',w,reason,null,null,r))return;invalidate(w);if(!save({kind:'review',title:'Signed review reopened',desc:'Correction reason saved in Record history.',week:w}))return;closeDialog();reviewMode=false;weekSelected=w;navigate('weekly');toast('Review reopened. Obtain new supervisor approval after corrections.')}
function recordReportButton(date,index=null){const t=assistantChatText;return '<button type="button" class="record-report-link" data-action="reportEdit" data-id="'+safe(date+(index===null?'':'|'+index))+'" aria-label="'+safe(t('Write or edit accomplishment report','Isulat o i-edit ang ulat'))+'" title="'+safe(t('Accomplishment Report','Ulat ng mga nagawa'))+'">'+ico('clipboard')+'<span>'+safe(t('Report','Ulat'))+'</span></button>'}
function openRecordReport(id){const [date,raw]=String(id||'').split('|'),e=state.entries.find(x=>x.date===date);if(!e)return;if(signedWeek(date)){recordLockDialog(date);return}if(raw===undefined&&logsOf(e).length>1){manageLogs(date);return}const i=raw===undefined?null:Number(raw);if(i!==null&&(!Number.isInteger(i)||i<0||i>=logsOf(e).length))return;entryDialog(date,date,i,null,'',true)}
function recordEditButton(date,index=null){if(signedWeek(date))return '<button type="button" data-action="recordLocked" data-id="'+safe(date)+(uiLanguage()==="fil"?"\" aria-label=\"Naka-lock ang linggong nilagdaan\">":"\" aria-label=\"Signed week locked\">")+ico('lock')+'</button>';return '<button type="button" data-action="'+(index===null?'edit':'editLog')+'" data-id="'+safe(date+(index===null?'':'|'+index))+(uiLanguage()==="fil"?"\" aria-label=\"I-edit ang tala ng gawain\">":"\" aria-label=\"Edit work record\">")+ico('edit')+'</button>'}
function recordRemoveButton(date,index=null){if(signedWeek(date))return '';const past=date<today(),id=date+(index===null?'':'|'+index);return '<button type="button" class="'+(past?'record-void':'delete')+'" data-action="'+(past?'voidRecord':index===null?'delete':'deleteLog')+'" data-id="'+safe(id)+'" aria-label="'+(past?tr("Void historical record"):tr("Delete today’s record"))+'" title="'+(past?tr("Void · retain history"):tr("Delete today"))+'">'+ico(past?'x':'trash')+'</button>'}
function openVoidRecord(id){const [date,raw]=String(id).split('|'),day=state.entries.find(e=>e.date===date),index=raw===undefined?null:Number(raw);if(!day||date>=today()||index!==null&&(!Number.isInteger(index)||index<0||index>=logsOf(day).length))return;if(signedWeek(date)){recordLockDialog(date);return}showDialog('<div class="dialog-head"><h2>'+safe(tr(index===null?'Void record?':'Void work log?'))+(uiLanguage()==="fil"?"</h2><button class=\"icon\" data-action=\"close\" aria-label=\"Isara\">":"</h2><button class=\"icon\" data-action=\"close\" aria-label=\"Close\">")+ico('x')+'</button></div><p>'+safe(displayDate(date))+(uiLanguage()==="fil"?" · Aalisin ang nabilang na oras para sa talang ito. Mananatili ang orihinal na tala at dahilan sa Kasaysayan ng Tala. Mananatili ang mga larawan sa Dokumentasyon.</p><form id=\"voidRecordForm\" data-id=\"":" · Credited hours for this record will be removed. The original entry and reason stay in Record history. Photos remain in Documentation.</p><form id=\"voidRecordForm\" data-id=\"")+safe(id)+(uiLanguage()==="fil"?"\"><label class=\"field\">Dahilan<textarea name=\"reason\" maxlength=\"300\" required placeholder=\"Bakit kailangang hindi isama ang talang ito?\"></textarea></label><div class=\"err\" id=\"voidRecordError\"></div><div class=\"form-actions\">":"\"><label class=\"field\">Reason<textarea name=\"reason\" maxlength=\"300\" required placeholder=\"Why should this record be excluded?\"></textarea></label><div class=\"err\" id=\"voidRecordError\"></div><div class=\"form-actions\">")+btn(tr("Cancel"),'close','',true)+(uiLanguage()==="fil"?"<button class=\"btn danger\" type=\"submit\">Kanselahin ang tala</button></div></form>":"<button class=\"btn danger\" type=\"submit\">Void record</button></div></form>"))}
function saveVoidRecord(f){const [date,raw]=String(f.dataset.id).split('|'),day=state.entries.find(e=>e.date===date),index=raw===undefined?null:Number(raw),reason=String(new FormData(f).get('reason')||'').trim();if(!day||date>=today()||index!==null&&(!Number.isInteger(index)||index<0||index>=logsOf(day).length)||!validRecordReason(reason)){by('voidRecordError').textContent=tr('Enter a reason for the previous record.');return}if(signedWeek(date)){recordLockDialog(date);return}const remaining=index===null?[]:logsOf(day).filter((_,i)=>i!==index),after=remaining.length?aggregateDay(day,remaining):null;if(!pushRecordHistory(index===null?'void-day':'void-log',date,reason,day,after,state.reviews[sunday(date)]))return;
 state.entries=state.entries.filter(e=>e.date!==date);if(after)state.entries.push(after);invalidate(date);
 if(!save({kind:'delete',title:'Historical record voided',desc:dateLabel(date)+' · Original retained in Record history',date}))return;closeDialog();render();toast(tr("Record voided · Original preserved"))}
function correctionReasonControl(hidden){return '<label class="field full correction-reason" '+(hidden?'hidden':'')+(uiLanguage()==="fil"?">Dahilan ng pagwawasto <small class=\"muted\">Kinakailangan sa mga nakaraang tala</small><textarea rows=\"2\" name=\"recordReason\" maxlength=\"300\" placeholder=\"Ipaliwanag ang pagwawasto\"></textarea></label>":">Correction reason <small class=\"muted\">Required for past records</small><textarea rows=\"2\" name=\"recordReason\" maxlength=\"300\" placeholder=\"Explain the correction\"></textarea></label>")}
function pastCorrection(form,date){const old=form.dataset.old;return !!(old&&old<today()||date<today()&&state.entries.some(e=>e.date===date))}
function updateCorrectionReason(form){const field=form?.querySelector('.correction-reason'),date=form?.elements.date?.value;if(field)field.hidden=!pastCorrection(form,date)}
function invalidate(date){const k=sunday(date);if(state.reviews[k]){delete state.reviews[k].signed;delete state.reviews[k].rating;delete state.reviews[k].activityRatings;delete state.reviews[k].activityMode}}
function hasRecordedReview(w){const r=state.reviews[w];return !!(r&&(r.signed||r.rating||Object.keys(r.activityRatings||{}).length))}
function affectedReviewWeeks(dates){return [...new Set(dates.filter(validDate).map(sunday))].filter(hasRecordedReview).sort()}
function reviewFingerprint(e){if(!e)return '';return JSON.stringify([e.date,e.status,e.scheduled??'',logsOf(e).map(l=>[l.amIn||'',l.amOut||'',l.pmIn||'',l.pmOut||'',l.notes||''])])}
function journalFingerprint(e){return e?JSON.stringify(logsOf(e).map(l=>[l.learned||'',l.conclusion||''])):''}
function reviewedEntryImpact(oldDate,updated){return oldDate&&reviewFingerprint(state.entries.find(e=>e.date===oldDate))===reviewFingerprint(updated)?[]:affectedReviewWeeks([oldDate,updated.date])}
function confirmReviewImpact(f,weeks){
 if(!weeks.length)return true;
 const locked=weeks.find(w=>state.reviews[w]?.signed);if(locked){const error=f.querySelector('.err')||f.querySelector('[role=alert]');if(error)error.textContent=tr(tr("Signed review exists for ")+dateLabel(locked)+tr(". Reopen it in Weekly reports first."));else toast(tr("Reopen the signed review in Weekly reports before changing records."));return false}
 const key=weeks.join('|');let box=f.querySelector('.review-impact');
 if(box&&box.dataset.key===key&&box.querySelector('input')?.checked)return true;
 if(!box){box=document.createElement('div');box.className='review-impact';box.setAttribute('role','alert');const actions=f.querySelector('.form-actions');f.insertBefore(box,actions||null)}
 box.dataset.key=key;box.innerHTML=(uiLanguage()==="fil"?"<strong>Apektado ang pagsusuri ng supervisor</strong><p>Ang pagbabago sa mga talang ito ay mag-aalis ng naka-save na marka at lagda para sa ":"<strong>Supervisor review affected</strong><p>Changing these records clears saved ratings and sign-off for ")+(weeks.length===1?tr("the affected week"):weeks.length+tr(" affected weeks"))+(uiLanguage()==="fil"?". Itago ang orihinal na nilagdaang tala bago gumawa ng pagbabago.</p><label><input type=\"checkbox\" aria-label=\"Kumpirmahin ang pag-alis ng mga apektadong pagsusuri ng supervisor\"> Nauunawaan ko at nais kong magpatuloy.</label>":". Keep the signed original before making changes.</p><label><input type=\"checkbox\" aria-label=\"Confirm clearing affected supervisor reviews\"> I understand and want to continue.</label>");
 box.scrollIntoView({block:'nearest'});box.querySelector('input')?.focus({preventScroll:true});return false
}
function startReviewImpact(value){if(value===state.profile.start)return [];const affected=new Set();for(const e of state.entries)if(activeEntry(e,state.profile.start)!==activeEntry(e,value))affected.add(sunday(e.date));return [...affected].filter(w=>hasRecordedReview(w)).sort()}

const attendanceTone={Present:{cls:'green',icon:'check',tone:'present'},Absent:{cls:'red',icon:'x',tone:'absent'},Holiday:{cls:'orange',icon:'calendar',tone:'holiday'},'Day off':{cls:'neutral',icon:'moon',tone:'dayoff'},Leave:{cls:'violet',icon:'file',tone:'leave'}};
const statusStyle=status=>attendanceTone[status]||{cls:'neutral',icon:'clock',tone:'unlogged'};
const statusChoices=['All','Present','Absent','Holiday'];
const newEntryStatuses=['Present','Absent','Holiday'],legacyEntryStatuses=['Day off','Leave'];
function statusIcon(status){const st=statusStyle(status);return '<span class="status-picker-icon status-'+(status==='All'?'unlogged':st.tone)+'">'+ico(status==='All'?'list':st.icon)+'</span>'}
function statusOptionList(active,scope,legacy=''){
 return (uiLanguage()==="fil"?"<div class=\"status-options\" role=\"group\" aria-label=\"Katayuan ng pagpasok\">":"<div class=\"status-options\" role=\"group\" aria-label=\"Attendance status\">")+(scope==='filter'?statusChoices:[...newEntryStatuses,...(legacyEntryStatuses.includes(legacy)?[legacy]:[])]).map(v=>'<button type="button" class="status-option '+(v===active?'selected':'')+'" data-action="'+(scope==='filter'?'chooseStatusFilter':'chooseEntryStatus')+'" data-id="'+safe(v)+'" aria-pressed="'+(v===active)+'">'+statusIcon(v)+'<span>'+safe((v==='All'?(uiLanguage()==='fil'?tr('All statuses'):'All Statuses'):tr(v)))+'</span><span class="status-selected-mark">'+(v===active?ico('check'):'')+'</span></button>').join('')+'</div>'
}
function statusTrigger(active,scope,locked=false){
 return '<button type="button" class="status-trigger" '+(scope==='filter'?'id="statusFilter" data-action="pickStatusFilter" aria-expanded="false" aria-controls="statusFilterOptions"':'data-action="toggleEntryStatus" aria-expanded="false" aria-controls="entryStatusOptions"')+' aria-label="'+safe(tr(scope==='filter'?'Filter attendance: ':'Attendance status: ')+tr(active))+'" '+(locked?'disabled':'')+'>'+statusIcon(active)+'<span class="status-trigger-text">'+safe((active==='All'?(uiLanguage()==='fil'?tr('All statuses'):'All Statuses'):tr(active)))+'</span><span class="status-trigger-chevron">'+ico('chevron')+'</span></button>'
}
function openStatusFilter(button,event){
 if(entryStatusPopup){closeEntryStatus(true);return}
 const list=document.createElement('div');list.id='statusFilterOptions';list.hidden=true;list.innerHTML=statusOptionList(statusFilter,'filter');document.body.append(list);
 openStatusPopup(button,list,null,event);
}
function entryStatusField(active,locked,live=false){
 if(locked){const t=assistantChatText;return '<div class="field entry-status-field"><span>'+safe(t('Attendance','Pagpasok'))+'</span><input type="hidden" name="status" value="'+safe(active)+'"><div class="status-trigger status-readonly" aria-describedby="entryStatusReadOnlyHint">'+statusIcon(active)+'<span class="status-trigger-text">'+safe(tr(active))+'</span><span aria-hidden="true" class="status-readonly-lock">'+ico('statusLock')+'</span></div><small id="entryStatusReadOnlyHint" class="status-readonly-hint">'+safe(live?t('Fixed for this timed session.','Nakatakda para sa sesyong ito.'):t('Status applies to the whole day.','Para sa buong araw ang katayuan.'))+'</small></div>'}

 return (uiLanguage()==="fil"?"<div class=\"field entry-status-field\"><span>Pagpasok</span><input type=\"hidden\" name=\"status\" value=\"":"<div class=\"field entry-status-field\"><span>Attendance</span><input type=\"hidden\" name=\"status\" value=\"")+safe(active)+'">'+statusTrigger(active,'entry',locked)+'<div id="entryStatusOptions" hidden>'+statusOptionList(active,'entry',legacyEntryStatuses.includes(active)?active:'')+'</div></div>'
}
// Work-log status choices float over the modal instead of reflowing its fields.
let entryStatusPopup=null;
function closeEntryStatus(restoreFocus=false){
 const popup=entryStatusPopup;if(!popup)return false;
 entryStatusPopup=null;popup.cleanup();popup.list.hidden=true;if(!popup.dialog)popup.list.remove();popup.button.setAttribute('aria-expanded','false');
 if(restoreFocus&&popup.button.isConnected)popup.button.focus({preventScroll:true});
 return true;
}
function positionEntryStatus(){
 const popup=entryStatusPopup;if(!popup)return;
 const {button,list,dialog}=popup;if(!button.isConnected||!list.isConnected||(dialog&&!dialog.open)){closeEntryStatus();return}
 const a=button.getBoundingClientRect(),vv=window.visualViewport,d=dialog?dialog.getBoundingClientRect():{left:vv?.offsetLeft||0,top:vv?.offsetTop||0,right:(vv?.offsetLeft||0)+(vv?.width||innerWidth),bottom:(vv?.offsetTop||0)+(vv?.height||innerHeight)};
 const l=Math.max(d.left+5,(vv?.offsetLeft||0)+5),r=Math.min(d.right-5,(vv?.offsetLeft||0)+(vv?.width||innerWidth)-5);
 const top=Math.max(d.top+5,(vv?.offsetTop||0)+5),bottom=Math.min(d.bottom-5,(vv?.offsetTop||0)+(vv?.height||innerHeight)-5);
 if(a.bottom<=top||a.top>=bottom||r<=l){closeEntryStatus();return}
 if(!dialog){const x=Math.max(l,Math.min(r-1,a.left+a.width/2)),y=Math.max(top,Math.min(bottom-1,a.top+a.height/2)),hit=document.elementFromPoint(x,y);if(hit!==button&&!button.contains(hit)){closeEntryStatus();return}}
 const width=Math.min(Math.max(a.width,dialog?140:190),r-l),x=Math.max(l,Math.min(a.left,r-width));list.style.width=width+'px';
 const below=Math.max(0,bottom-a.bottom-5),above=Math.max(0,a.top-top-5),wanted=Math.min(240,list.scrollHeight+2);
 const flip=below<wanted&&above>below,available=Math.min(240,flip?above:below);
 if(available<43){closeEntryStatus();return}
 list.style.maxHeight=available+'px';list.style.left=x+'px';
 const height=Math.min(wanted,available);
 list.style.top=(flip?Math.max(top,a.top-5-height):a.bottom+5)+'px';list.dataset.placement=flip?'above':'below';
}
function toggleEntryStatus(button,event){
 if(entryStatusPopup){closeEntryStatus(true);return}
 const list=by('entryStatusOptions'),dialog=by('dialog');if(!list||!dialog?.open||button.disabled)return;openStatusPopup(button,list,dialog,event);
}
function openStatusPopup(button,list,dialog,event){
 let frame=0;
 const position=()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;positionEntryStatus()})};
 const outside=ev=>{if(!list.contains(ev.target)&&!button.contains(ev.target))closeEntryStatus()};
 const scroll=ev=>{if(!list.contains(ev.target))position()};
 const keys=ev=>{
  if(ev.key==='Escape'){ev.preventDefault();ev.stopImmediatePropagation();closeEntryStatus(true);return}
  if(!['ArrowUp','ArrowDown','Home','End'].includes(ev.key)||(!list.contains(ev.target)&&ev.target!==button))return;
  const choices=[...list.querySelectorAll('.status-option')],index=choices.indexOf(document.activeElement);if(!choices.length)return;
  ev.preventDefault();const next=ev.key==='Home'?0:ev.key==='End'?choices.length-1:ev.key==='ArrowUp'?(index<=0?choices.length-1:index-1):(index+1)%choices.length;choices[next].focus({preventScroll:true});const cr=choices[next].getBoundingClientRect(),lr=list.getBoundingClientRect();if(cr.top<lr.top)list.scrollTop-=lr.top-cr.top;else if(cr.bottom>lr.bottom)list.scrollTop+=cr.bottom-lr.bottom;
 };
 const cleanup=()=>{if(frame)cancelAnimationFrame(frame);document.removeEventListener('pointerdown',outside,true);document.removeEventListener('focusin',outside,true);document.removeEventListener('keydown',keys,true);document.removeEventListener('scroll',scroll,true);window.removeEventListener('resize',position);window.visualViewport?.removeEventListener('resize',position);window.visualViewport?.removeEventListener('scroll',position)};
 entryStatusPopup={button,list,dialog,cleanup};list.hidden=false;button.setAttribute('aria-expanded','true');positionEntryStatus();
 if(!entryStatusPopup)return;
 document.addEventListener('pointerdown',outside,true);document.addEventListener('focusin',outside,true);document.addEventListener('keydown',keys,true);document.addEventListener('scroll',scroll,true);window.addEventListener('resize',position);window.visualViewport?.addEventListener('resize',position);window.visualViewport?.addEventListener('scroll',position);
 if(event?.detail===0)(list.querySelector('.status-option.selected')||list.querySelector('.status-option'))?.focus({preventScroll:true});
}
function chooseEntryStatus(value){
 const form=by('entryForm'),options=by('entryStatusOptions');if(!form||!options)return;
 const legacy=state.entries.find(e=>e.date===form.dataset.old)?.status||'';
 if(!newEntryStatuses.includes(value)&&!(legacyEntryStatuses.includes(value)&&value===legacy))return;
 const button=form.querySelector('[data-action="toggleEntryStatus"]');if(!button||button.disabled)return;
 closeEntryStatus();form.elements.status.value=value;button.outerHTML=statusTrigger(value,'entry');options.innerHTML=statusOptionList(value,'entry',legacy);options.hidden=true;refreshCalc();form.querySelector('[data-action="toggleEntryStatus"]')?.focus({preventScroll:true})
}
function recentRow(e){const st=statusStyle(e.status);return '<button type="button" class="row recent-row" data-action="overviewDate" data-id="'+safe(e.date)+'" aria-label="'+safe(tr("View ")+displayDate(e.date)+', '+e.status+', '+hr(calculate(e).minutes))+'"><span class="recent-main-line"><span class="r-icon status-'+st.tone+'">'+ico(st.icon)+'</span><strong class="recent-date"><span class="recent-date-full">'+safe(displayDate(e.date))+'</span><span class="recent-date-short" aria-hidden="true">'+safe(displayDate(e.date,true))+'</span></strong><span class="recent-status">'+badge(e.status,st.cls)+'</span><span class="recent-credit">'+badge(hr(calculate(e).minutes),st.cls)+'</span></span><small class="recent-note">'+safe(e.notes||tr("No accomplishment recorded"))+'</small></button>'}
function badge(text,cls=''){return '<span class="badge '+cls+'">'+hourText(tr(text))+'</span>'}
function btn(text,action,icon='',secondary=false){let kind=secondary?(['csv','csvall','exportAttendance','exportAttendanceAll','backup','edit','add','daily'].includes(action)?'secondary soft':'secondary'):'primary';return '<button type="button" class="btn '+kind+'" data-action="'+safe(action)+'">'+(icon?ico(icon):'')+safe(tr(text))+'</button>'}
function heading(title,desc,action=''){return '<div class="heading"><div><h1>'+safe(tr(title))+'</h1><p>'+safe(tr(desc))+'</p></div>'+action+'</div>'}
function reportAction(label,action,icon,secondary=false){
 const title=safe(tr(label));
 return '<button type="button" class="btn '+(secondary?'secondary soft':'primary')+' report-icon-action" data-action="'+safe(action)+'" aria-label="'+title+'" title="'+title+'">'+ico(icon)+'</button>';
}
function confirmAttendancePrint(){
 const fil=uiLanguage()==='fil',label=dateObj(month+'-01').toLocaleDateString(fil?'fil-PH':'en-PH',{month:'long',year:'numeric',timeZone:'UTC'});
 showDialog('<div class="dialog-head"><div><h2>'+safe(fil?'I-print ang Attendance':'Print Attendance')+'</h2><small>'+safe(label)+'</small></div><button class="icon" type="button" data-action="close" aria-label="'+safe(tr('Close'))+'">'+ico('x')+'</button></div><p>'+safe(fil?'Buksan ang print preview para sa napiling buwan. Maaari kang mag-print o mag-save bilang PDF kung suportado ng device.':'Open the print preview for the selected month. Print or save as PDF if supported by your device.')+'</p><div class="form-actions">'+btn(tr("Cancel"),'close','',true)+btn(fil?'I-print / PDF':'Print / PDF','confirmAttendancePrint','printer')+'</div>');
}
function reportHeading(title,desc,actions=''){return '<div class="heading report-page-heading'+(actions?' has-report-actions':'')+'"><div class="report-heading-copy"><h1>'+safe(tr(title))+'</h1><p>'+safe(tr(desc))+'</p></div>'+(actions?'<div class="heading-actions report-heading-actions">'+actions+'</div>':'')+'</div>'}
function section(title,desc='',action=''){return '<div class="section-head"><div><h2>'+safe(tr(title))+'</h2>'+(desc?'<p>'+safe(tr(desc))+'</p>':'')+'</div>'+action+'</div>'}
function empty(title,desc,action=''){return '<div class="empty">'+ico('clipboard')+'<h3>'+safe(tr(title))+'</h3><p>'+safe(tr(desc))+'</p>'+action+'</div>'}
function metric(label,val,desc,icon,go){return '<button class="card metric" data-screen="'+go+'"><span class="metric-top tone-'+safe(icon)+'">'+ico(icon)+safe(tr(label))+'</span><strong>'+hourText(val)+'</strong><small>'+safe(tr(desc))+'</small></button>'}
function row(icon,title,desc,tail=''){return '<div class="row"><span class="r-icon tone-'+safe(icon)+'">'+ico(icon)+'</span><div class="row-body"><strong>'+safe(title)+'</strong><small>'+safe(desc)+'</small></div>'+tail+'</div>'}
const expandedInfo=new Set();
function disclosureState(){return ""}
// Explanatory content is inert until its heading's compact info control is tapped.
// The independent dialog keeps page geometry and an underlying edit form unchanged.
function infoDisclosure(key,title,body,html=false){return '<template class="context-help-source" data-info-key="'+safe(key)+'" data-info-title="'+safe(tr(title))+'">'+(html?body:safe(tr(body)))+'</template>'}
let contextHelpReturn=null;
function positionInfoControls(root){
 if(!root?.querySelectorAll||typeof document==='undefined')return;
 for(const source of [...root.querySelectorAll('template.context-help-source')]){
  if(source.closest('.context-help-inline'))continue;
  const key=source.dataset.infoKey,title=source.dataset.infoTitle;
  const page=source.closest('#main')||root,dialog=source.closest('#dialogContent');
  const group=(label)=>[...page.querySelectorAll('.profile-group-label')].find(x=>x.textContent.trim()===label);
  let host=null,placement='end';
  switch(key){
   case 'daily-hours':host=source.closest('.card')?.querySelector('.section-head');placement='actions';break;
   case 'calendar-source':host=source.closest('.calendar-panel')?.querySelector('.calendar-today-group');placement='end';break;
   case 'planner-estimate':host=dialog?.querySelector('.planner-help-slot');break;
   case 'completion-estimate':host=source.closest('.completion-card')?.querySelector('.completion-heading');break;
   case 'weekly-cap':host=page.querySelector('.report-guide-top');break;
   case 'review-approval':host=source.closest('.review-evaluation-panel')?.querySelector('.review-evaluation-head');break;
   case 'reminders':host=group(tr('In-App Reminders'))||group('Mga paalala sa app')||group('In-App Reminders');placement='group';break;
   case 'phone-reminders':host=group(tr("Phone reminders"))||group(tr("Device reminders"));placement='group';break;
   case 'backup-safety':host=page.querySelector('.backup-status-card');break;
   case 'drive-backup-privacy':host=source.closest('.drive-panel')?.querySelector('.drive-head');placement='drive';break;
   default:host=dialog?.querySelector('.dialog-head');placement='actions';break;
  }
  // Information belongs in a dedicated action place, not inside a title or label.
  if(!host||host.closest('button,a,label'))continue;
  const slot=document.createElement('span');slot.className='context-help-inline no-print';
  const button=document.createElement('button');button.type='button';button.className='context-help-trigger';button.setAttribute('aria-label',title);button.setAttribute('title',title);button.setAttribute('aria-haspopup','dialog');button.innerHTML=ico('info');
  if(key==='calendar-source'){button.classList.add('calendar-legend-trigger');button.innerHTML+= '<span>'+safe(assistantChatText('Legend','Paliwanag'))+'</span>'}
  slot.append(button,source);
  if(placement==='start')host.prepend(slot);
  else if(placement==='actions'){
   const action=[...host.children].find(e=>e.matches('button,a'));
   if(action){const actions=document.createElement('span');actions.className='context-help-actions';host.insertBefore(actions,action);actions.append(slot,action)}
   else host.append(slot)
  }else host.append(slot);
  host.classList.add('context-help-host','context-help-placement-'+placement);
 }
}
function positionContextHelpPopup(d,trigger){
 if(!d?.open||!trigger?.isConnected)return;
 const viewport=window.visualViewport,left=viewport?.offsetLeft||0,top=viewport?.offsetTop||0,width=viewport?.width||window.innerWidth,height=viewport?.height||window.innerHeight;
 const margin=10,anchor=trigger.getBoundingClientRect(),popupWidth=Math.min(310,Math.max(120,width-2*margin));
 d.style.width=popupWidth+'px';d.style.maxHeight=Math.max(100,height-2*margin)+'px';
 const desired=Math.min(d.scrollHeight,height-2*margin),below=top+height-margin-anchor.bottom,above=anchor.top-top-margin;
 // Calendar Legend opens down from its unchanged action row. Keep content
 // scrollable when the full legend is taller than the space beneath it.
 // Only a genuinely clipped edge (less than a usable 90px) can flip upward.
 const legend=trigger.classList.contains('calendar-legend-trigger');
 const useBelow=legend?below>=97||below>=above:below>=desired+7||below>=above;
 const available=Math.max(90,(useBelow?below:above)-7);
 d.style.maxHeight=Math.min(height-2*margin,available)+'px';const measured=d.getBoundingClientRect().height;
 const posY=useBelow?anchor.bottom+7:anchor.top-measured-7;
 const posX=Math.max(left+margin,Math.min(left+width-margin-popupWidth,anchor.right-popupWidth));
 d.style.left=Math.round(posX)+'px';d.style.top=Math.round(Math.max(top+margin,Math.min(top+height-margin-measured,posY)))+'px';
}
function closeContextHelp(){const d=by('contextHelpDialog');if(d?.open){d.close();return true}return false}
function openContextHelp(trigger){
 const source=trigger.parentElement?.querySelector('template.context-help-source');if(!source||typeof document==='undefined')return;
 let d=by('contextHelpDialog');
 if(!d){
  d=document.createElement('dialog');d.id='contextHelpDialog';d.className='context-help-dialog no-print';d.setAttribute('aria-labelledby','contextHelpTitle');
  d.innerHTML='<div class="context-help-card"><div class="context-help-head"><span class="context-help-modal-icon">'+ico('info')+(uiLanguage()==="fil"?"</span><h2 id=\"contextHelpTitle\"></h2><button type=\"button\" class=\"context-help-close\" aria-label=\"Isara ang tulong\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6 6l12 12M18 6L6 18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></svg></button></div><div class=\"context-help-text\"></div></div>":"</span><h2 id=\"contextHelpTitle\"></h2><button type=\"button\" class=\"context-help-close\" aria-label=\"Close help\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6 6l12 12M18 6L6 18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></svg></button></div><div class=\"context-help-text\"></div></div>");
  document.body.append(d);
  d.addEventListener('click',e=>{if(e.target.closest('.context-help-close')){d.close();return}if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
  const reposition=()=>{if(!d.open)return;if(!contextHelpReturn?.isConnected){d.close();return}positionContextHelpPopup(d,contextHelpReturn)};window.addEventListener('resize',reposition,{passive:true});window.visualViewport?.addEventListener('resize',reposition);
  d.addEventListener('close',()=>{const last=contextHelpReturn;contextHelpReturn=null;if(last?.isConnected)last.focus({preventScroll:true})});
 }
 contextHelpReturn=trigger;d.querySelector('#contextHelpTitle').textContent=source.dataset.infoTitle;
 d.querySelector('.context-help-text').replaceChildren(source.content.cloneNode(true));
 if(!d.open)d.showModal();positionContextHelpPopup(d,trigger);d.querySelector('.context-help-close').focus({preventScroll:true});
}
function startBanner(){if(!profileReady())return '<div class="banner">'+ico('info')+(uiLanguage()==="fil"?"<div><strong>Kumpletuhin ang profile ng internship</strong><br><span class=\"muted\">Idagdag ang kumpirmadong detalye sa Profile → Detalye ng Account bago magtala ng oras.</span></div><button data-action=\"quickSetup\">I-set up</button></div>":"<div><strong>Complete your internship profile</strong><br><span class=\"muted\">Add confirmed details in Profile → Account details before logging hours.</span></div><button data-action=\"quickSetup\">Set up</button></div>");if(state.profile.start>today())return '<div class="banner upcoming-ojt">'+ico('calendar')+(uiLanguage()==="fil"?"<div><strong>Hindi pa nagsisimula ang OJT</strong><br><span class=\"muted\">Ang aprubadong unang araw mo ay ":"<div><strong>OJT has not started</strong><br><span class=\"muted\">Your approved first day is ")+safe(displayDate(state.profile.start))+(uiLanguage()==="fil"?". Magsisimula ang aktuwal na pagpasok sa petsang iyon.</span></div></div>":". Actual attendance starts on that date.</span></div></div>");return ''}
function weekHours(weekStart=monday(today()),es=entries()){
 const days=Array.from({length:7},(_,i)=>{const d=add(weekStart,i),entry=es.find(e=>e.date===d),valid=entry&&entry.status==='Present'&&!calculate(entry).error;let am=valid?sessionCreditedMinutes(entry,'am'):0,pm=valid?sessionCreditedMinutes(entry,'pm'):0;return {d,am,pm,minutes:am+pm,status:entry?.status||'Not logged'}});
 const minutes=days.reduce((n,d)=>n+d.minutes,0),worked=days.filter(d=>d.minutes>0).length;
 return {days,minutes,worked,average:worked?Math.round(minutes/worked):0,max:Math.max(8*60,...days.map(d=>d.minutes))};
}
function weeklyChart(){
 if(chartWeek<monday(state.profile.start||today())||chartWeek>monday(today()))chartWeek=monday(today());
 const {days,minutes,worked,average,max}=weekHours(chartWeek),start=days[0].d,end=days[6].d;
 const bars=days.map(day=>{const isToday=day.d===today(),future=day.d>today(),val=day.minutes?(day.minutes%60?exactDuration(day.minutes).replace(/[ \u202f]/g,''):fmt(day.minutes)):day.status==='Not logged'?'—':'0';const title=displayDate(day.d)+' · '+tr(day.status)+' · '+hr(day.minutes);
 const stack=day.minutes?'<span class="week-stack" style="height:'+Math.max(3,day.minutes/max*100)+'%">'+(day.am?'<span class="week-segment am" style="flex:'+day.am+'"></span>':'')+(day.pm?'<span class="week-segment pm" style="flex:'+day.pm+'"></span>':'')+'</span>':'<span class="week-stack empty-bar"></span>';
 return '<button class="week-day '+(isToday?'is-current':'')+(future?' is-future':'')+'" data-action="overviewDate" data-id="'+safe(day.d)+'" aria-label="'+safe(title+tr(", view attendance"))+'" title="'+safe(title)+'"><span class="week-num">'+val+'</span><span class="week-column">'+stack+'</span><span class="week-label">'+uiWeekday(day.d)+'</span></button>'
 }).join('');
 return '<section class="card week-chart-card"><div class="week-chart-top"><div><span class="week-chart-kicker">'+tr(start===monday(today())?'THIS WEEK':'WEEKLY HOURS')+'</span><strong class="week-chart-total">'+hrDisplay(minutes)+(uiLanguage()==="fil"?"</strong></div><div class=\"week-chart-nav\"><button data-action=\"chartWeek\" data-id=\"-1\" aria-label=\"Nakaraang linggo\" title=\"Nakaraang linggo\" ":"</strong></div><div class=\"week-chart-nav\"><button data-action=\"chartWeek\" data-id=\"-1\" aria-label=\"Previous week\" title=\"Previous week\" ")+(start<=monday(state.profile.start||today())?'disabled':'')+'><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg></button><span class="week-chart-range">'+safe(displayDate(start,true)+' – '+displayDate(end,true))+(uiLanguage()==="fil"?"</span><button data-action=\"chartWeek\" data-id=\"1\" aria-label=\"Susunod na linggo\" title=\"Susunod na linggo\" ":"</span><button data-action=\"chartWeek\" data-id=\"1\" aria-label=\"Next week\" title=\"Next week\" ")+(start>=monday(today())?'disabled':'')+'>'+ico('chevron')+(uiLanguage()==="fil"?"</button></div></div><div class=\"week-chart-average\"><span>Average bawat araw ng pasok</span><strong>":"</button></div></div><div class=\"week-chart-average\"><span>Avg. per worked day</span><strong>")+hrDisplay(average)+'</strong><span class="week-chart-days">'+worked+ (uiLanguage()==="fil"?' araw na pumasok':' '+(worked===1?'day':'days')+' worked')+(uiLanguage()==="fil"?"</span></div><div class=\"week-chart-bars\" aria-label=\"Oras na naitala bawat araw\">":"</span></div><div class=\"week-chart-bars\" aria-label=\"Hours logged by day\">")+bars+(uiLanguage()==="fil"?"</div><div class=\"week-chart-legend\"><span><i class=\"am\"></i>Umaga</span><span><i class=\"pm\"></i>Hapon</span><span class=\"week-chart-hint\">I-tap ang isang araw</span></div></section>":"</div><div class=\"week-chart-legend\"><span><i class=\"am\"></i>Morning</span><span><i class=\"pm\"></i>Afternoon</span><span class=\"week-chart-hint\">Tap a day</span></div></section>");
}
// A transparent estimate, not an official completion deadline.

const WEEKDAY_NAMES=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
function isValidWeekSchedule(s){return Array.isArray(s)&&[5,7].includes(s.length)&&s.every(v=>typeof v==='string'&&v.trim()!==''&&validScheduledHours(v))}
function weekdayHours(p=state.profile){
 if(isValidWeekSchedule(p.weeklySchedule)){const a=p.weeklySchedule.map(s=>Math.round(Number(s)*60));return a.length===5?[...a,0,0]:a}
 const v=p.schedule;
 if(!validScheduledHours(v)||v==='')return [0,0,0,0,0,0,0];
 return [...Array(5).fill(Math.round(Number(v)*60)),0,0]
}
function validApprovedDutyDays(v){return validBackupObject(v)&&Object.keys(v).length<=366&&Object.entries(v).every(([date,reason])=>validDate(date)&&typeof reason==='string'&&reason.trim()===reason&&reason.length>0&&reason.length<=120)}
function approvedDuty(date,p=state.profile){const v=p.approvedDutyDays;return v&&Object.hasOwn(v,date)&&typeof v[date]==='string'&&v[date].trim()?v[date]:''}
function scheduleForDate(date,p=state.profile){
 if(!validDate(date))return 0;
 const day=dateObj(date).getUTCDay(),holiday=PH_HOLIDAYS[date];
 if(localClosure(date,p))return 0;if(approvedDuty(date,p))return DAILY_CREDIT_CAP;if(holiday&&holiday.type!=='working')return 0;
 return Math.min(DAILY_CREDIT_CAP,weekdayHours(p)[(day+6)%7])
}
function isStandardWeek(a){return a.slice(0,5).every(x=>x===a[0])&&!a[5]&&!a[6]}
function scheduleSummary(p=state.profile){const a=weekdayHours(p);return isStandardWeek(a)?hr(a[0])+tr("/day · Mon–Fri"):hr(a.reduce((n,x)=>n+x,0))+tr("/week · Custom")}
function scheduleMarkup(){
 const a=weekdayHours(),row=(day,i)=>'<label class="schedule-row"><strong>'+safe(tr(day))+'</strong><span class="schedule-number"><input type="number" name="day'+i+'" min="0" max="24" step="0.25" required aria-label="'+safe(tr(day)+' '+tr('hours'))+'" value="'+(a[i]/60)+'"><span>h</span></span></label>';
 return '<div class="schedule-editor">'+WEEKDAY_NAMES.slice(0,5).map(row).join('')+'</div><details class="weekend-schedule" '+(a[5]||a[6]?'open':'')+(uiLanguage()==="fil"?"><summary><span><strong>Iskedyul sa Weekend</strong><small>":"><summary><span><strong>Weekend Schedule</strong><small>")+(a[5]||a[6]?safe(hr(a[5]+a[6]))+tr(" approved"):tr("Optional · Days off by default"))+'</small></span>'+ico('chevron')+'</summary><div class="schedule-editor">'+WEEKDAY_NAMES.slice(5).map((day,i)=>row(day,i+5)).join('')+'</div></details>'
}
function editWorkSchedule(){
 showDialog((uiLanguage()==="fil"?"<div class=\"dialog-head\"><div><h2>Iskedyul ng Trabaho</h2><small>Itakda ang mga aprubadong araw ng trabaho</small></div><button class=\"icon\" data-action=\"close\" aria-label=\"Isara\">":"<div class=\"dialog-head\"><div><h2>Work Schedule</h2><small>Set your approved working days</small></div><button class=\"icon\" data-action=\"close\" aria-label=\"Close\">")+ico('x')+'</button></div><form id="workScheduleForm">'+scheduleMarkup()+''+infoDisclosure('work-schedule',tr("How your schedule works"),tr("Weekends default to 0. Enter approved working hours. Projected credit is capped at 4h per session and 8h per day. Actual credit uses 8:00 AM–12:00 PM and 1:00–5:00 PM; logged times remain unchanged. National holidays and local closures are excluded from the plan."))+(uiLanguage()==="fil"?"<div class=\"err\" id=\"scheduleError\"></div><div class=\"form-actions\"><button type=\"button\" class=\"btn secondary\" data-action=\"close\">Kanselahin</button><button type=\"submit\" class=\"btn\">I-save ang iskedyul</button></div></form>":"<div class=\"err\" id=\"scheduleError\"></div><div class=\"form-actions\"><button type=\"button\" class=\"btn secondary\" data-action=\"close\">Cancel</button><button type=\"submit\" class=\"btn\">Save schedule</button></div></form>"))
}
function persistWorkSchedule(values){
 if(!isValidWeekSchedule(values))return false;
 const normalized=values.map(v=>String(Number(v)));if(normalized.length===5)normalized.push('0','0');
 const p={...state.profile};
 if(isStandardWeek(normalized.map(Number))){p.schedule=normalized[0];delete p.weeklySchedule}
 else{p.weeklySchedule=normalized}
 state.profile=p;return save()
}
function saveWorkSchedule(form){const fd=new FormData(form),values=WEEKDAY_NAMES.map((_,i)=>String(fd.get('day'+i)??'').trim());if(!isValidWeekSchedule(values)){by('scheduleError').textContent=tr('Enter 0–24 valid hours for every day.');return}if(!persistWorkSchedule(values)){by('scheduleError').textContent=tr('Not saved. Reload and try again.');return}closeDialog();render();toast('Work schedule saved')}
function noDutyError(date,p=state.profile){
 if(!validDate(date))return '';
 const t=assistantChatText;if(validDate(p.start)&&date<p.start)return t('Date is earlier than your approved start date.','Mas maaga ang petsa kaysa sa aprubadong simula.');if(scheduleForDate(date,p)>0)return '';
 return t('No scheduled duty on this date. Choose an eligible date or set an approved workday in Calendar.','Walang nakaiskedyul na duty sa petsang ito. Pumili ng araw ng trabaho o magtakda ng aprubadong araw sa Kalendaryo.');
}
function attendanceMutationError(f,data,updated=data){
 if(f?.dataset.reportOnly==='true')return '';
 const error=noDutyError(data.date);if(!error)return '';
 const prior=f?.dataset.old===data.date?state.entries.find(x=>x.date===data.date):null;
 if(prior){if(calculate(updated).minutes<=calculate(prior).minutes)return '';return assistantChatText('Cannot add credited hours on a day without approved duty. The saved record is unchanged.','Hindi maaaring dagdagan ang nabilang na oras sa araw na walang aprubadong duty. Hindi nagbago ang naka-save na tala.')}
 return error;
}
function newLogScheduledHours(date){const existing=state.entries.find(e=>e.date===date);return existing?effectiveScheduledHours(existing):String(scheduleForDate(date)/60)}


function projectedCompletion(asOf=today(),profile=state.profile,records=entries()){
 const sorted=[...records].filter(e=>validDate(profile.start)&&e.date>=profile.start&&e.date<=asOf).sort((a,b)=>a.date.localeCompare(b.date));
 let credited=0;for(const e of sorted){credited+=calculate(e).minutes;if(credited>=GOAL)return {status:'complete',date:e.date,remaining:0,days:0}}
 const remaining=GOAL-credited,a=weekdayHours(profile).map(v=>Math.min(DAILY_CREDIT_CAP,v)),uniform=isStandardWeek(a)&&!Object.keys(profile.approvedDutyDays||{}).some(d=>d>asOf&&approvedDuty(d,profile)),minutes=uniform?a[0]:null;
 if(!validDate(profile.start)||(!a.some(v=>v>0)&&!Object.keys(profile.approvedDutyDays||{}).some(d=>d>asOf&&d>=profile.start&&scheduleForDate(d,profile)>0)))return {status:'setup',remaining};
 let cursor=profile.start>asOf?profile.start:add(asOf,1),left=remaining,examined=0,firstWorkday="",days=0,fullShifts=0,partialMinutes=0;
 while(left>0&&examined++<10000){
  const plan=scheduleForDate(cursor,profile);
  if(plan>0){if(!firstWorkday)firstWorkday=cursor;days++;if(left>=plan){fullShifts++;left-=plan}else{partialMinutes=left;left=0}}
  if(left===0)break;cursor=add(cursor,1)
 }
 return left>0?{status:'unavailable',remaining}:{status:'estimate',date:cursor,days,remaining,minutes,uniform,firstWorkday,fullShifts,partialMinutes,calendarVerified:firstWorkday.slice(0,4)>='2026'&&cursor.slice(0,4)<='2027'}
}
function projectionShiftLabel(p){
 if(p.uniform)return (p.fullShifts?p.fullShifts+tr(" full ")+hr(p.minutes)+tr(" shift")+(p.fullShifts===1?'':'s'):'')+(p.partialMinutes?(p.fullShifts?' + ':'')+hr(p.partialMinutes)+(p.fullShifts?tr(" final shift"):''):'')+tr(" · Mon–Fri");
 return p.days+tr(" scheduled workday")+(p.days===1?'':'s')+(p.partialMinutes?' · '+hr(p.partialMinutes)+tr(" on final day"):'')+tr(" · Custom schedule")
}

function targetPlan(deadline,asOf=today(),profile=state.profile,records=entries()){
 const p=projectedCompletion(asOf,profile,records);
 if(p.status==='complete')return {status:'complete',remaining:0};
 if(!validDate(profile.start)||(!weekdayHours(profile).some(n=>n>0)&&!Object.keys(profile.approvedDutyDays||{}).some(d=>d>asOf&&d>=profile.start&&scheduleForDate(d,profile)>0)))return {status:'setup'};
 const first=profile.start>asOf?profile.start:add(asOf,1);
 if(!validDate(deadline)||deadline<first||deadline>add(first,365))return {status:'invalid',first};
 let capacity=0,days=0,weeks=new Set();for(let d=first;d<=deadline;d=add(d,1)){const minutes=scheduleForDate(d,profile);if(minutes>0){capacity+=minutes;days++;weeks.add(monday(d))}}
 const remaining=p.remaining,shortfall=Math.max(0,remaining-capacity);
 return {status:days?'estimate':'noDays',remaining,capacity,days,weeks:weeks.size,shortfall,perDay:days?Math.ceil(remaining/days):0,perWeek:weeks.size?Math.ceil(remaining/weeks.size):0,calendarVerified:first.slice(0,4)>='2026'&&deadline.slice(0,4)<='2027'}
}
// Tanaw uses saved attendance and approved schedule snapshots, never raw notes/photos.
let tanawCache={key:'',value:null};
const tanawT=(en,fil)=>uiLanguage()==='fil'?fil:en;
function tanawObservationAudit(asOf=today(),profile=state.profile,records=entries(),reviews=state.reviews){
 const observations=[],excluded={today:0,offDuty:0,incomplete:0,other:0};
 if(!validDate(profile.start))return {observations,excluded};
 for(const e of records){
  if(!validDate(e.date)||e.date<profile.start){excluded.other++;continue}
  if(e.date>=asOf){if(e.date===asOf)excluded.today++;else excluded.other++;continue}
  const holiday=PH_HOLIDAYS[e.date];
  if(localClosure(e.date,profile)||(holiday&&holiday.type!=='working'&&!approvedDuty(e.date,profile))){excluded.offDuty++;continue}
  // Retain original daily plans, except an explicit recorded date-level approval.
  const scheduled=effectiveScheduledHours(e,profile);
  if(typeof scheduled!=='string'||!scheduled.trim()||!validScheduledHours(scheduled)){excluded.other++;continue}
  const plannedMinutes=Math.min(DAILY_CREDIT_CAP,Math.round(Number(scheduled)*60));
  if(plannedMinutes<=0){excluded.offDuty++;continue}
  if(e.status==='Absent'){observations.push({date:e.date,plannedMinutes,creditedMinutes:0});continue}
  if(e.status!=='Present'){excluded.other++;continue}
  const credit=calculate(e);if(credit.error){excluded.incomplete++;continue}
  // A single partial session might be unfinished; do not treat it as a whole
  // confirmed day unless a weekly review is signed. Full credit or both recorded
  // sessions provides enough evidence even before supervisor sign-off.
  const both=spansOf(e,'am').length>0&&spansOf(e,'pm').length>0;
  const signed=reviews?.[sunday(e.date)]?.signed;
  if(credit.minutes<plannedMinutes&&!both&&!(validDate(signed)&&signed<=asOf)){excluded.incomplete++;continue}
  observations.push({date:e.date,plannedMinutes,creditedMinutes:Math.min(plannedMinutes,credit.minutes)});
 }
 return {observations,excluded};
}
function tanawObservations(asOf=today(),profile=state.profile,records=entries(),reviews=state.reviews){
 return tanawObservationAudit(asOf,profile,records,reviews).observations;
}
function tanawExcludedSummary(x=tanawObservationAudit().excluded){
 const t=tanawT;
 const parts=[x.today?t('Today ('+x.today+')','Ngayong araw ('+x.today+')'):'',x.offDuty?t((x.offDuty===1?'Day off':'Days off')+' ('+x.offDuty+')','Walang duty ('+x.offDuty+')'):'',x.incomplete?t('Incomplete ('+x.incomplete+')','Hindi kumpleto ('+x.incomplete+')'):'',x.other?t('Other records ('+x.other+')','Ibang tala ('+x.other+')'):''].filter(Boolean);
 return parts.length?t('Not used: ','Hindi ginamit: ')+parts.join(' · '):'';
}
function tanawForecast(asOf=today(),profile=state.profile,records=entries(),reviews=state.reviews){
 const baseline=projectedCompletion(asOf,profile,records);
 if(!globalThis.TANAW_ENGINE||!validDate(profile.start)||baseline.status==='setup')return null;
 const first=profile.start>asOf?profile.start:add(asOf,1);
 const coverage='2027-12-31',last=add(first,TANAW_ENGINE.HORIZON-1),horizonEnd=last<coverage?last:coverage;
 const known=first>='2026-01-01'&&first<=coverage;
 const future=[];
 if(known)for(let d=first;d<=horizonEnd;d=add(d,1)){const minutes=scheduleForDate(d,profile);if(minutes>0)future.push({date:d,minutes})}
 const observations=tanawObservations(asOf,profile,records,reviews);
 const args={asOf,remainingMinutes:baseline.remaining,observations,future,horizonEnd,calendarVerifiedUntil:coverage};
 const key=JSON.stringify(args);if(tanawCache.key===key)return tanawCache.value;
 const value={...TANAW_ENGINE.forecast(args),baseline,known,first};
 tanawCache={key,value};return value;
}
function tanawMarkup(deadline,plan,riskContext=null){
 const m=tanawForecast(),t=tanawT;
 if(!m)return '';
 const tx=(en,fil)=>safe(t(en,fil));
 const dt=d=>d?safe(displayDate(d)):tx('Beyond forecast period','Lampas sa saklaw ng tantiya');
 const exact=n=>safe(exactDuration(n));
 const metric=(label,val)=>'<div><small>'+safe(label)+'</small><b>'+val+'</b></div>';
 const heading='<div class="tanaw-head"><div><span class="tanaw-title-line"><strong>TANAW</strong><span class="context-help-inline no-print"><button type="button" class="context-help-trigger" aria-label="'+tx('What TANAW means','Kahulugan ng TANAW')+'" aria-haspopup="dialog">'+ico('info')+'</button><template class="context-help-source" data-info-key="tanaw-meaning" data-info-title="'+tx('What TANAW means','Kahulugan ng TANAW')+'"><strong>Time-Aware Attendance Navigation and Adaptive Work-Hour Forecasting</strong><p>'+tx('Tanaw means looking ahead. Estimates are based on saved attendance and approved work schedules.','Ang tanaw ay pagtingin sa hinaharap. Batay ang tantiya sa na-save na pagpasok at aprubadong iskedyul.')+'</p></template></span></span><small>'+tx('Completion forecast','Tantiya ng pagtatapos')+'</small></div><span class="tanaw-local">'+tx('Offline','Offline')+'</span></div>';
 const hero=(label,date,note)=>'<div class="tanaw-hero"><small>'+safe(label)+'</small><strong>'+date+'</strong><span>'+safe(note)+'</span></div>';
 let content='',detail='';
 if(m.status==='complete'){
  content=hero(t('Target reached','Naabot na ang target'),dt(m.baseline.date),t('No forecast needed.','Hindi na kailangan ang tantiya.'));
 }else if(!m.known){
  content=hero(t('Forecast unavailable','Walang tantiya'),tx('Calendar not covered','Walang saklaw na kalendaryo'),t('Future holiday information is not available for this period.','Walang impormasyon sa holiday para sa panahong ito.'));
 }else if(m.status==='no-capacity'){
  content=hero(t('Full-schedule estimate','Tantiya ayon sa iskedyul'),tx('No workdays','Walang araw ng trabaho'),t('No approved workdays in the forecast period.','Walang aprubadong araw ng trabaho sa saklaw.'));
 }else if(m.status==='sparse'){
  content=hero(t('Full-schedule estimate','Tantiya ayon sa buong iskedyul'),dt(m.fullScheduleDate),t('Updates with saved attendance.','Nagbabago ayon sa na-save na pagpasok.'));
 }else{
  content=hero(t('Projected finish (simulated)','Tinatayang pagtatapos (simulation)'),dt(m.median),t('Based on saved attendance; not a guarantee.','Batay sa na-save na pagpasok; hindi garantiya.'));
 }
 if(m.status!=='complete'&&m.known){
  if(m.status==='sparse'){
   const needed=Math.max(0,m.minimumObservations-m.observations),excluded=tanawObservationAudit().excluded,summary=tanawExcludedSummary(excluded);
   content+='<div class="tanaw-evidence"><span>'+tx('Eligible past workdays','Mga nakaraang araw na pasok sa tantiya')+'</span><b>'+m.observations+' / '+m.minimumObservations+'</b><small>'+tx(needed+' more eligible workday'+(needed===1?'':'s')+' needed for your personalized forecast.',needed+' pang araw ng trabaho na pasok sa tantiya ang kailangan para sa iyong personal na tantiya.')+'</small>'+(summary?'<small class="tanaw-count-summary">'+safe(summary)+'</small>':'')+(excluded.today?'<small>'+tx('Today may count tomorrow if your saved attendance qualifies.','Maaaring mabilang ang ngayong araw bukas kung pasok sa mga tuntunin ang na-save na pagpasok.')+'</small>':'')+'</div>';
  }
  if(riskContext?.changed){
   const original=riskContext.alertDate?'<small>'+tx('Earlier alert baseline','Naunang baseline ng abiso')+': '+dt(riskContext.alertDate)+'</small>':'';
   const current=m.baseline?.date?'<small>'+tx('Current full-schedule estimate','Kasalukuyang tantiya ayon sa buong iskedyul')+': '+dt(m.baseline.date)+'</small>':'';
   content+='<div class="tanaw-deadline" data-risk-context="changed"><strong>'+tx('Forecast updated','Na-update ang tantiya')+'</strong>'+original+current+'<small>'+tx('This earlier alert may no longer apply. Your selected target date is unchanged.','Maaaring hindi na angkop ang naunang abiso. Hindi binago ang napili mong target na petsa.')+'</small></div>';
  }else if(!deadline||!plan||!['estimate','noDays'].includes(plan.status)){
   content+='<small class="tanaw-no-target">'+tx('No target date selected','Walang napiling target na petsa')+'</small>';
  }else{
   content+='<div class="tanaw-selected-target" '+(riskContext?'data-risk-context="baseline"':'')+'><span>'+(riskContext?tx('Full-schedule baseline (alert)','Baseline ng buong iskedyul (abiso)'):tx('Target date','Target na petsa'))+'</span><strong>'+dt(deadline)+'</strong></div>';
   const dc=TANAW_ENGINE.deadline(m,deadline,plan.capacity,!!plan.calendarVerified&&m.known);
   if(dc.status==='impossible')content+='<div class="tanaw-deadline warn"><strong>'+tx('Target date too early','Masyadong maaga ang target na petsa')+'</strong><small>'+tx('Choose a later date or approved schedule change.','Pumili ng mas huling petsa o aprubadong pagbabago ng iskedyul.')+'</small></div>';
   else if(dc.status==='calendar-unknown')content+='<div class="tanaw-deadline"><small>'+tx('Deadline risk unavailable outside the forecast period.','Hindi matantiya ang panganib ng deadline sa labas ng saklaw.')+'</small></div>';
   else if(dc.probability!==null){
    const percent=Math.round(dc.probability*100),probability=dc.reached===0?'0%':dc.reached===dc.pathCount?'100%':percent===0?'<1%':percent===100?'>99%':dc.probability<.8&&percent===80?'<80%':percent+'%';
    content+='<div class="tanaw-deadline '+(dc.status==='at-risk'?'warn':'good')+'"><div><strong>'+tx(dc.status==='at-risk'?'Deadline at risk':'Deadline looks achievable',dc.status==='at-risk'?'May panganib sa deadline':'Posibleng maabot ang deadline')+'</strong><b>'+safe(probability)+'</b></div><small>'+(riskContext?tx('Simulated chance of finishing by the full-schedule baseline.','Simulated na posibilidad na matapos bago o sa baseline ng buong iskedyul.'):tx('Simulated chance of finishing by the target.','Simulated na posibilidad na matapos bago o sa target.'))+'</small></div>';
    detail+='<p>'+dc.reached+' / '+dc.pathCount+' '+(riskContext?tx('simulated paths reached the full-schedule baseline date.','simulation ang umabot sa baseline ng buong iskedyul.'):tx('simulated paths reached the target by the selected date.','simulation ang umabot sa target bago o sa napiling petsa.'))+'</p>';
   }else if(m.status==='sparse')content+='<div class="tanaw-deadline"><small>'+tx('Finish chance not available yet.','Hindi pa available ang posibilidad.')+'</small></div>';
  }
  if(m.status==='simulated'){
   const interval=m.p10&&m.p90?dt(m.p10)+' – '+dt(m.p90):m.p10?dt(m.p10)+' – '+tx('Beyond forecast period','Lampas sa saklaw'):tx('Beyond forecast period','Lampas sa saklaw');
   detail='<div class="tanaw-metrics">'+metric(t('Full-schedule estimate','Tantiya ayon sa buong iskedyul'),dt(m.fullScheduleDate))+metric(t('Recent-mean estimate','Tantiya ayon sa kamakailang average'),dt(m.recentMeanDate))+metric(t('80% simulated date range','80% saklaw ng simulated dates'),interval)+metric(t('Confirmed past duty days','Kumpirmadong nakaraang duty'),String(m.observations))+metric(t('Unfinished simulations','Hindi natapos na simulation'),m.pathsUnfinished+' / '+m.pathCount)+'</div>'+detail;
  }
 }
 if(riskContext?.changed&&(m.status==='complete'||!m.known))content+='<div class="tanaw-deadline" data-risk-context="changed"><strong>'+tx('Forecast updated','Na-update ang tantiya')+'</strong>'+(riskContext.alertDate?'<small>'+tx('Earlier alert baseline','Naunang baseline ng abiso')+': '+dt(riskContext.alertDate)+'</small>':'')+'<small>'+tx('This earlier alert may no longer apply. Your selected target date is unchanged.','Maaaring hindi na angkop ang naunang abiso. Hindi binago ang napili mong target na petsa.')+'</small></div>';
 const comparison=m.status!=='complete'?'<details class="tanaw-research-comparison" data-research-model-comparison><summary>'+tx('Research model comparison (experimental)','Paghahambing ng research model (experimental)')+' '+ico('chevron')+'</summary><p class="tanaw-research-note">'+tx('Optional comparison. Requires at least 10 eligible past days and an approved schedule. Runs on-device only; not VSU-validated.','Opsiyonal na paghahambing. Kailangan ang hindi bababa sa 10 eligible na nakaraang araw at aprubadong iskedyul. Lokal lamang; hindi VSU-validated.')+'</p><div data-research-model-results class="tanaw-research-results" role="status" aria-live="polite"></div></details>':'';
 return '<section class="tanaw-card">'+heading+content+'<details class="tanaw-method"><summary><span>'+ico('info')+' '+tx('Forecast details','Detalye ng tantiya')+'</span>'+ico('chevron')+'</summary><div class="tanaw-method-content">'+detail+'<p>'+tx('Counts saved past duty days with both sessions, full planned credit, a signed partial day, or a recorded absence. Excludes today, holidays without approved duty, closures and unconfirmed records.','Kabilang ang na-save na nakaraang duty na may parehong sesyon, buong nakatakdang oras, napirmahang bahagyang araw, o naitalang pagliban. Hindi kabilang ang ngayon, holiday na walang aprubadong duty, suspensiyon at hindi kumpirmadong tala.')+'</p>'+comparison+'<p>'+tx('Tanaw recalculates automatically when you save attendance or change the approved schedule. If you miss a workday, mark Absent only if confirmed: no hours are credited and the estimated finish may move later. A missing record is not automatically an absence. It plans from tomorrow, up to 4 credited hours per session (8:00 AM–12:00 PM and 1:00–5:00 PM), skipping non-working holidays, days off and approved closures.','Awtomatikong nagkakalkula ang Tanaw kapag nag-save ka ng pagpasok o binago ang aprubadong iskedyul. Kung hindi ka pumasok sa araw ng trabaho, itala ang Absent kung kumpirmado: walang oras na madadagdag at maaaring maurong ang pagtatapos. Hindi awtomatikong absent ang nawawalang tala. Nagsisimula ang tantiya bukas, hanggang 4 nabilang na oras bawat sesyon (8:00 AM–12:00 PM at 1:00–5:00 PM), maliban sa non-working holidays, day off at aprubadong suspensiyon.')+'</p><p>'+tx('With at least 10 confirmed days, Tanaw uses up to 60 days and 768 repeatable simulations, using weekday samples when at least five exist. Coverage is limited to known 2026–2027 holidays and a 366-day forecast. The 80% risk guide and date range are simulated, not official or empirically validated. No records are changed.','Kapag may hindi bababa sa 10 kumpirmadong araw, gumagamit ang Tanaw ng hanggang 60 araw at 768 nauulit na simulation, gamit ang weekday samples kung may hindi bababa sa lima. Saklaw lamang ang kilalang 2026–2027 holidays at 366-araw na tantiya. Simulated lamang ang 80% gabay sa panganib at saklaw ng petsa, hindi opisyal o napatunayan sa aktuwal na datos. Walang binabagong tala.')+'</p></div></details></section>';
}
let selectedTargetDeadline='';
try{selectedTargetDeadline=sessionStorage.getItem(KEY+'-target-date-v1')||''}catch{}
function currentTargetDeadline(){
 const first=state.profile.start>today()?state.profile.start:add(today(),1),last=add(first,365);
 return validDate(selectedTargetDeadline)&&selectedTargetDeadline>=first&&selectedTargetDeadline<=last?selectedTargetDeadline:'';
}
function storeTargetDeadline(value){
 selectedTargetDeadline=validDate(value)?value:'';
 try{sessionStorage.setItem(KEY+'-target-date-v1',selectedTargetDeadline)}catch{}
}
function openTanawForecast(){
 const deadline=currentTargetDeadline();showTanawForecastDialog(deadline,deadline?targetPlan(deadline):null);
}
function openRiskForecast(alertDate=''){
 // The alert date is display-only. Never write the user's independent what-if selection.
 const risk=assistantForecastRisk(),date=validDate(alertDate)?alertDate:risk?.date||'';
 const current=!!risk&&risk.date===date,plan=current?targetPlan(date):null;
 showTanawForecastDialog(current?date:'',plan,{alertDate:date,changed:!current});
}
function showTanawForecastDialog(deadline,plan,riskContext=null){
 const t=tanawT;let content=tanawMarkup(deadline,plan,riskContext);if(!content&&riskContext?.changed)content='<div class="tanaw-deadline" data-risk-context="changed"><strong>'+safe(t('Forecast updated','Na-update ang tantiya'))+'</strong>'+(riskContext.alertDate?'<small>'+safe(t('Earlier alert baseline','Naunang baseline ng abiso'))+': '+safe(displayDate(riskContext.alertDate))+'</small>':'')+'<small>'+safe(t('Forecast is unavailable until your approved profile and schedule are ready. Your selected target date is unchanged.','Walang tantiya hangga’t hindi pa handa ang aprubadong profile at iskedyul. Hindi binago ang napili mong target na petsa.'))+'</small></div>';
 showDialog('<div class="dialog-head"><div><h2>'+safe(t('TANAW Forecast','TANAW Tantiya'))+'</h2><small>'+safe(t('Based on your saved attendance.','Batay sa iyong na-save na pagpasok.'))+'</small></div><button class="icon" data-action="close" aria-label="'+safe(t('Close','Isara'))+'">'+ico('x')+'</button></div><div id="tanawForecastView" data-forecast-asof="'+safe(today())+'" data-forecast-risk="'+(riskContext?'1':'0')+'" data-forecast-alert="'+safe(riskContext?.alertDate||'')+'">'+(content||'<div class="planner-empty">'+ico('info')+'<span>'+safe(t('Set your approved start and schedule first.','Itakda muna ang aprubadong simula at iskedyul.'))+'</span></div>')+'</div>');
}
// A read-only forecast can roll over at midnight without replacing any editable form.
function refreshOpenTanawForecast(){
 const view=by('tanawForecastView'),d=by('dialog');
 if(!d?.open||!view||view.dataset.forecastAsof===today()||by('contextHelpDialog')?.open||by('choiceDialog')?.open)return false;
 const methodOpen=!!view.querySelector('.tanaw-method[open]'),researchOpen=!!view.querySelector('.tanaw-research-comparison[open]');
 const content=by('dialogContent'),dialogY=d.scrollTop,contentY=content.scrollTop,active=document.activeElement;
 const focusSelector=active?.matches('.tanaw-method > summary')?'.tanaw-method > summary':active?.matches('.tanaw-research-comparison > summary')?'.tanaw-research-comparison > summary':active?.matches('.tanaw-head .context-help-trigger')?'.tanaw-head .context-help-trigger':active?.matches('#dialogContent .dialog-head [data-action=close]')?'.dialog-head [data-action=close]':'';
 if(view.dataset.forecastRisk==='1')openRiskForecast(view.dataset.forecastAlert);else openTanawForecast();
 const next=by('tanawForecastView');if(!next)return false;
 if(methodOpen){const details=next.querySelector('.tanaw-method');if(details)details.open=true}
 if(researchOpen){const comparison=next.querySelector('.tanaw-research-comparison');if(comparison)comparison.open=true}
 if(focusSelector)content.querySelector(focusSelector)?.focus({preventScroll:true});
 const restore=()=>{if(next.isConnected){d.scrollTop=dialogY;content.scrollTop=contentY}};restore();requestAnimationFrame(restore);
 return true;
}
function openTargetPlan(){
 const p=projectedCompletion(),first=state.profile.start>today()?state.profile.start:add(today(),1),last=add(first,365),date=currentTargetDeadline();
 showDialog((uiLanguage()==="fil"?"<div class=\"dialog-head\"><div><h2>Target na Petsa ng Pagtatapos</h2><small>Pumili ng petsa upang suriin kung kaya.</small></div><button class=\"icon\" data-action=\"close\" aria-label=\"Isara\">":"<div class=\"dialog-head\"><div><h2>Target Finish Date</h2><small>Choose a date to check feasibility.</small></div><button class=\"icon\" data-action=\"close\" aria-label=\"Close\">")+ico('x')+'</button></div><form id="targetPlanForm">'+(uiLanguage()==="fil"?"<div class=\"field planner-deadline-field\"><div class=\"planner-field-head\"><label for=\"targetDeadline\">Magtapos bago ang</label><span class=\"planner-help-slot\"></span></div><input id=\"targetDeadline\" name=\"deadline\" type=\"date\" value=\"":"<div class=\"field planner-deadline-field\"><div class=\"planner-field-head\"><label for=\"targetDeadline\">Finish by</label><span class=\"planner-help-slot\"></span></div><input id=\"targetDeadline\" name=\"deadline\" type=\"date\" value=\"")+safe(date)+'" required min="'+safe(first)+'" max="'+safe(last)+'"></div>'+'<div id="targetPlanResult" class="planner-result" aria-live="polite"></div></form>');
 const f=by('targetPlanForm');let lastValue=null;
 const update=()=>{const value=f.elements.deadline.value;if(value===lastValue)return;lastValue=value;storeTargetDeadline(value);showTargetPlan(f)};
 f.elements.deadline.addEventListener('input',update);f.elements.deadline.addEventListener('change',update);update();
}
function plannerTone(p){if(!p.shortfall)return 'good';const gap=Math.max(0,p.remaining-p.days*DAILY_CREDIT_CAP);return gap>DAILY_CREDIT_CAP&&gap>=p.remaining*.1?'critical':'warn'}
function showTargetPlan(f){
 const deadline=String(new FormData(f).get('deadline')||''),p=targetPlan(deadline),el=by('targetPlanResult'),t=tanawT;
 f.querySelector('.planner-help-slot .context-help-inline')?.remove();
 if(p.status!=='estimate'){
  const msg=p.status==='complete'?tr("486-hour target reached."):p.status==='setup'?tr("Set your approved start and working schedule first."):p.status==='invalid'?(!deadline?t('Choose your target date to check available work hours.','Pumili ng target na petsa upang suriin ang available na oras.'):tr("Choose a date from ")+displayDate(p.first)+tr(" within one year.")):tr("No scheduled workdays before the deadline. Choose a later date.");
  el.innerHTML='<div class="planner-empty">'+ico('info')+'<span>'+safe(msg)+'</span></div>';return
 }
 const percent=p.shortfall?Math.min(99.9,Math.round(p.capacity/p.remaining*1000)/10):100,tone=plannerTone(p);
 const metric=(icon,label,value,dayUnit=false)=>'<div class="plan-metric"><span class="plan-metric-icon">'+ico(icon)+'</span><div><small>'+safe(label)+'</small><strong>'+(dayUnit?'<span aria-hidden="true">'+safe(value)+' <span class="hour-unit">d</span></span><span class="assistant-sr-only">'+safe(t(value+(value===1?' day':' days'),value+' araw'))+'</span>':hourText(value))+'</strong></div></div>';
 const breakdown='<details class="planner-breakdown"><summary>'+safe(t('Schedule breakdown','Detalye ng iskedyul'))+' '+ico('chevron')+'</summary><div class="planner-grid">'+metric('calendar',tr("Workdays"),p.days,true)+metric('clock',tr("Daily needed"),hr(p.perDay))+metric('calendar',tr("Weekly avg."),hr(p.perWeek))+'</div></details>';
 const capacityStatus=tone==='critical'?tr("Critical shortfall"):tone==='warn'?(percent>=90?tr("Almost on track"):tr("Schedule needs adjustment")):t('Schedule capacity','Kapasidad ng iskedyul');
 const advice=(tone==='critical'?tr("Large shortfall even at the 8h daily limit. Choose a later deadline or an approved schedule change. "):p.shortfall?(p.remaining>p.days*DAILY_CREDIT_CAP?tr("A later deadline or another approved day is needed; do not exceed 8h credited per day. "):tr("Ask your supervisor about an approved adjustment within the 8h/day cap. ")):'')+tr("Green means current hours suffice; yellow means a shortfall; red means the unavoidable gap exceeds 8h and is at least 10% of remaining hours. Excludes known holidays, local closures and unfinished hours today.")+(p.calendarVerified?'':tr(" Future holiday coverage is incomplete."));
 el.innerHTML='<div class="planner-status '+tone+'"><div class="planner-status-top"><span class="planner-status-icon">'+ico(tone==='critical'?'info':p.shortfall?'clock':'check')+'</span><div><small>'+safe(capacityStatus)+'</small><strong>'+(p.shortfall?tr("Short by ")+hrDisplay(p.shortfall):safe(t('Enough scheduled hours','Sapat ang nakatakdang oras')) )+'</strong></div><b class="planner-percent">'+percent+'%</b></div><progress aria-label="'+safe(tr("Scheduled coverage"))+'" value="'+percent+'" max="100"></progress><div class="planner-progress-label"><span>'+hrDisplay(p.capacity)+safe(tr(' available'))+'</span><span>'+hrDisplay(p.remaining)+safe(t(' needed',' kailangan'))+'</span></div></div>'+breakdown+infoDisclosure('planner-estimate',tr("How the estimate works"),advice);positionInfoControls(el);
}

function completionCard(){
 const p=projectedCompletion(),done=p.status==='complete',estimate=p.status==='estimate';
 const title=done?'Completion milestone':tanawT('Full-schedule estimate','Tantiya ayon sa buong iskedyul');
 const date=done||estimate?safe(displayDate(p.date)):p.status==='unavailable'?'Estimate unavailable':'Not set yet';
 const header='<div class="completion-heading"><span class="completion-icon">'+ico(done?'check':'calendar')+'</span><div class="completion-copy"><span class="completion-label">'+safe(tr(title))+'</span><strong>'+tr(date)+'</strong></div>'+(done?(uiLanguage()==="fil"?"<button class=\"btn secondary completion-next\" data-action=\"completionNext\">Mga susunod na hakbang</button>":"<button class=\"btn secondary completion-next\" data-action=\"completionNext\">Next steps</button>"):p.status==='setup'&&profileReady()?(uiLanguage()==="fil"?"<button class=\"action-link\" data-action=\"quickSetup\">Detalye ng Account</button>":"<button class=\"action-link\" data-action=\"quickSetup\">Account Details</button>"):'')+'</div>';
 let body='';
 if(estimate){
  const schedule=p.uniform?hr(p.minutes)+tr('/workday'):tr("Custom schedule");
  body=(uiLanguage()==="fil"?"<div class=\"completion-stats\" aria-label=\"Natitirang kinakailangan sa internship\"><div><small>Natitirang oras</small><strong class=\"completion-hours\">":"<div class=\"completion-stats\" aria-label=\"Remaining internship requirements\"><div><small>Hours remaining</small><strong class=\"completion-hours\">")+hrDisplay(p.remaining)+(uiLanguage()==="fil"?"</strong></div><div><small>Natitirang araw ng trabaho</small><strong>":"</strong></div><div><small>Workdays left</small><strong>")+uiCount(p.days,'day','days')+'</strong></div></div><div class="completion-foot"><small><b>'+safe(schedule)+'</b>'+ (p.uniform?tr(" · Mon–Fri"):'')+(p.partialMinutes?tr(" · Final day ")+safe(hr(p.partialMinutes)):'')+(uiLanguage()==="fil"?"</small><small>Mula ":"</small><small>From ")+safe(displayDate(p.firstWorkday,true))+'</small></div>'+infoDisclosure('completion-estimate',tr("How completion is estimated"),tr("Known non-working holidays excluded. Local closures also excluded.")+(p.calendarVerified?'':tr(" Holiday data beyond verified years is incomplete.")));
 }else if(done)body=(uiLanguage()==="fil"?"<div class=\"completion-foot\"><small>Naabot ang 486-oras na target. Kailangan pa rin ang beripikasyon ng supervisor.</small></div>":"<div class=\"completion-foot\"><small>486-hour target reached. Supervisor verification is still required.</small></div>");
 else body='<div class="completion-foot"><small>'+(p.status==='unavailable'?tr("Check your work schedule for a realistic completion estimate."):tr("Set your approved start date and working hours to see an estimate."))+'</small></div>';
 return '<section class="card completion-card">'+header+body+(estimate?'<div class="completion-planner-actions"><button class="btn secondary planner-btn" data-action="targetPlan">'+ico('calendar')+'<span>'+safe(tanawT('Target Finish Date','Target na Petsa'))+'</span></button><button class="btn secondary planner-btn" data-action="tanawForecast">'+ico('clock')+'<span>'+safe(tanawT('TANAW Forecast','TANAW Tantiya'))+'</span></button></div>':'')+'</section>';
}
// Local, actionable suggestions. No journal text is sent to any AI provider automatically.
function assistantNextStep(view=screen,english=false){
 const localize=english?assistantAnswerText:tr;
 if(DEMO)return null;
 const now=today(),p=state.profile,ready=profileReady(p);
 const item=(key,icon,title,desc)=>({key,icon,title,desc});
 if(view==='profile'&&!ready)return item('setup','person','Complete account details','Set your approved start date and host.');
 if(view==='profile'&&backupDue()){const copy=backupReminderCopy();return item('backup','shield',copy.title,copy.desc)}
 if(view==='backup'&&backupDue()&&docReady&&!docBusy&&(!backupStatus()||backupStatus()?.confirmed===true))return item('export','download','Keep a separate copy','Save your current records before changing devices.');
 if(view==='checklist'){
  const index=groups[checkTab]?.[1]?.findIndex((_,i)=>state.checks[checkTab+'-'+i]!==true);
  return index>=0?item('requirement:'+checkTab+':'+index,'list','Next requirement',groups[checkTab][1][index]):null;
 }
 if(!ready||p.start>now)return null;
 const es=entries(),recent=es.slice().reverse();
 if(view==='overview'||view==='daily'){
  for(const e of recent){
   if(e.status!=='Present'||calculate(e).minutes<=0||signedWeek(e.date))continue;
   const credits=logCredits(e),logs=logsOf(e);
   const i=logs.findIndex((l,j)=>credits[j]?.credited>0&&!String(l.notes||'').trim());
   if(i>=0)return item('log:'+e.date+':'+i,'edit','Complete work log',dateLabel(e.date));
  }
 }
 if(view==='overview'||view==='attendance'){
  const date=attendanceReminderDates().find(d=>view==='overview'||d.startsWith(month+'-'));
  if(date)return item('attendance:'+date,'calendar','Check attendance',dateLabel(date)+localize(" · Log only if you worked."));
 }
 if(view==='overview'||view==='weekly'){
  const w=weeks().filter(w=>w.es.length&&!w.review.signed&&w.end<now&&(view==='overview'||w.key===weekSelected)).at(-1);
  if(w&&!reviewMode)return item('week:'+w.key,'clipboard',localize("Review week ")+w.index,'Record actual supervisor sign-off when available.');
 }
 if(view==='overview'&&backupDue()){const copy=backupReminderCopy();return item('backup','shield',copy.title,copy.desc)}
 if(view==='documentation'&&docReady){
  const e=recent.find(e=>e.status==='Present'&&calculate(e).minutes>0&&!docList(e.date).length&&(!docReportMonth||e.date.startsWith(docReportMonth+'-')));
  if(e)return item('photo:'+e.date,'camera','Add documentation',dateLabel(e.date)+localize(" · Only take or upload photos if permitted."));
 }
 return null;
}
function assistantPanel(step){
 return step?'<button type="button" class="assistant-next no-print" data-action="assistantNext" data-id="'+safe(step.key)+'"><span class="assistant-next-icon">'+ico(step.icon)+(uiLanguage()==="fil"?"</span><span class=\"assistant-next-copy\"><small>Tanaw AI · Offline</small><strong>":"</span><span class=\"assistant-next-copy\"><small>Tanaw AI · Offline</small><strong>")+safe(tr(step.title))+'</strong><span>'+safe(tr(step.desc))+'</span></span><span class="assistant-next-arrow">'+ico('chevron')+'</span></button>':'';
}
const assistantCoreScreens=['overview','daily','attendance','weekly','documentation','checklist','profile','settings','inbox','backup','reminders','help','about'];
function assistantIsAvailable(){return !DEMO&&assistantCoreScreens.includes(screen)}

// Silay is rendered from the approved unchanged logo; body parts move independently.
let silayRigId=0;
function silayRig(reaction,animate=true){
 const id='silay'+(++silayRigId), art='<image href="logo.png" width="256" height="256" clip-path="url(#'+id+'-silhouette)"/>';
 const cut=(name,d)=>'<clipPath id="'+id+'-'+name+'"><path d="'+d+'" clip-rule="evenodd"/></clipPath>';
 const head='M0 0H256V100L183 105Q164 115 145 112L96 108L73 124L0 124Z';
 const wing='M95 109Q124 98 139 111Q157 122 141 150Q118 183 86 202Q61 218 46 199L58 178L48 183Q54 149 83 123Z';
 const tail='M0 184L78 184L103 201L74 221L29 231L0 231Z';
 const body='M0 0H256V256H0Z '+head+' '+wing+' '+tail;
 const feet="M114 211h5v1h-5zM110 212h8v1h-8zM150 212h4v1h-4zM103 213h15v1h-15zM145 213h9v1h-9zM103 214h14v1h-14zM139 214h14v1h-14zM103 215h14v1h-14zM138 215h14v1h-14zM103 216h13v1h-13zM138 216h14v1h-14zM102 217h13v1h-13zM138 217h13v1h-13zM102 218h13v1h-13zM138 218h12v1h-12zM102 219h12v1h-12zM138 219h12v1h-12zM102 220h12v1h-12zM138 220h11v1h-11zM102 221h11v1h-11zM138 221h11v1h-11zM102 222h11v1h-11zM138 222h10v1h-10zM102 223h10v1h-10zM138 223h19v1h-19zM101 224h13v1h-13zM136 224h27v1h-27zM99 225h21v1h-21zM134 225h31v1h-31zM97 226h25v1h-25zM133 226h34v1h-34zM96 227h28v1h-28zM132 227h36v1h-36zM95 228h30v1h-30zM132 228h37v1h-37zM94 229h32v1h-32zM131 229h38v1h-38zM93 230h34v1h-34zM131 230h39v1h-39zM93 231h35v1h-35zM132 231h38v1h-38zM92 232h36v1h-36zM146 232h24v1h-24zM93 233h35v1h-35zM104 234h24v1h-24zM112 235h8v1h-8zM122 235h6v1h-6z", birdOnly='M0 0H256V225H0Z '+"M99 225h21v1h-21zM134 225h31v1h-31zM97 226h25v1h-25zM133 226h34v1h-34zM96 227h28v1h-28zM132 227h36v1h-36zM95 228h30v1h-30zM132 228h37v1h-37zM94 229h32v1h-32zM131 229h38v1h-38zM93 230h34v1h-34zM131 230h39v1h-39zM93 231h35v1h-35zM132 231h38v1h-38zM92 232h36v1h-36zM146 232h24v1h-24zM93 233h35v1h-35zM104 234h24v1h-24zM112 235h8v1h-8zM122 235h6v1h-6z";
 const cleanArt='<g clip-path="url(#'+id+'-bird-only)">'+art+'</g>';
 const extended='<g class="silay-extended-wing"><path d="M132 130Q100 108 72 101Q40 87 9 92Q15 111 39 126L14 116Q24 143 53 153L28 143Q43 166 77 171L58 169Q91 182 113 158Q125 149 132 130Z" fill="url(#'+id+'-wing-shade)"/><path d="M129 131Q93 109 66 102Q40 91 18 96Q39 122 75 133L51 121Q70 147 101 151Q117 145 129 131Z" fill="#2c9edb"/><path d="M115 151Q79 137 40 127Q52 151 82 161L60 154Q83 170 101 166Z" fill="#0d589d"/><path d="M131 130Q113 119 98 116Q106 135 118 142Z" fill="#49b7ec"/></g>' ;
 const piece=(name,inner='')=>'<g class="silay-'+name+'"><g clip-path="url(#'+id+'-'+name+')">'+(name==='body'?'<g clip-path="url(#'+id+'-body-top)">'+cleanArt+'</g>':cleanArt)+inner+'</g></g>';
 const lids='<g class="silay-eye-near"><path d="M111 65Q126 53 142 66Q151 75 142 85Q128 95 115 84Q109 76 111 65Z" fill="#eaf0f6"/><path d="M113 77Q128 87 145 73" fill="none" stroke="#152e4b" stroke-width="4.8" stroke-linecap="round"/></g><g class="silay-eye-far"><path d="M172 51Q179 44 184 57Q190 69 184 77Q177 80 173 70Z" fill="#eaf0f6"/><path d="M173 66Q180 72 184 64" fill="none" stroke="#152e4b" stroke-width="3.4" stroke-linecap="round"/></g>';
 return '<svg class="silay-rig silay-'+reaction+(animate?' silay-animate':'')+'" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><defs><clipPath id="'+id+'-silhouette"><path d="'+"M84 14h36v1h-36zM83 15h46v1h-46zM83 16h53v1h-53zM83 17h57v1h-57zM84 18h62v1h-62zM84 19h64v1h-64zM85 20h68v1h-68zM86 21h68v1h-68zM87 22h69v1h-69zM88 23h70v1h-70zM89 24h70v1h-70zM89 25h73v1h-73zM90 26h73v1h-73zM92 27h73v1h-73zM93 28h73v1h-73zM94 29h74v1h-74zM93 30h76v1h-76zM91 31h79v1h-79zM87 32h84v1h-84zM83 33h89v1h-89zM80 34h93v1h-93zM77 35h97v1h-97zM73 36h102v1h-102zM70 37h106v1h-106zM57 38h119v1h-119zM56 39h121v1h-121zM55 40h123v1h-123zM54 41h125v1h-125zM55 42h124v1h-124zM56 43h124v1h-124zM56 44h124v1h-124zM57 45h124v1h-124zM58 46h124v1h-124zM59 47h123v1h-123zM60 48h123v1h-123zM61 49h123v1h-123zM62 50h122v1h-122zM62 51h123v1h-123zM63 52h122v1h-122zM67 53h119v1h-119zM68 54h118v1h-118zM70 55h116v1h-116zM71 56h116v1h-116zM71 57h116v1h-116zM70 58h117v1h-117zM69 59h119v1h-119zM68 60h120v1h-120zM66 61h122v1h-122zM65 62h123v1h-123zM65 63h123v1h-123zM64 64h124v1h-124zM62 65h127v1h-127zM61 66h128v1h-128zM60 67h130v1h-130zM59 68h131v1h-131zM58 69h133v1h-133zM58 70h133v1h-133zM57 71h135v1h-135zM56 72h138v1h-138zM55 73h151v1h-151zM54 74h160v1h-160zM53 75h168v1h-168zM53 76h171v1h-171zM52 77h173v1h-173zM51 78h174v1h-174zM51 79h173v1h-173zM50 80h173v1h-173zM50 81h19v1h-19zM71 81h151v1h-151zM49 82h16v1h-16zM72 82h146v1h-146zM49 83h14v1h-14zM71 83h145v1h-145zM50 84h8v1h-8zM71 84h143v1h-143zM71 85h140v1h-140zM71 86h139v1h-139zM71 87h138v1h-138zM71 88h132v1h-132zM207 88h1v1h-1zM71 89h130v1h-130zM71 90h5v1h-5zM77 90h121v1h-121zM72 91h2v1h-2zM78 91h117v1h-117zM78 92h113v1h-113zM78 93h112v1h-112zM78 94h112v1h-112zM78 95h111v1h-111zM78 96h110v1h-110zM78 97h109v1h-109zM78 98h109v1h-109zM78 99h108v1h-108zM78 100h107v1h-107zM78 101h106v1h-106zM78 102h105v1h-105zM78 103h105v1h-105zM79 104h103v1h-103zM79 105h103v1h-103zM79 106h103v1h-103zM80 107h102v1h-102zM80 108h102v1h-102zM81 109h101v1h-101zM81 110h101v1h-101zM82 111h100v1h-100zM82 112h101v1h-101zM83 113h100v1h-100zM84 114h5v1h-5zM92 114h92v1h-92zM85 115h2v1h-2zM93 115h91v1h-91zM93 116h92v1h-92zM93 117h92v1h-92zM92 118h94v1h-94zM90 119h96v1h-96zM89 120h98v1h-98zM87 121h101v1h-101zM86 122h103v1h-103zM85 123h104v1h-104zM84 124h106v1h-106zM83 125h108v1h-108zM82 126h110v1h-110zM81 127h112v1h-112zM80 128h114v1h-114zM78 129h117v1h-117zM77 130h118v1h-118zM76 131h120v1h-120zM75 132h122v1h-122zM75 133h123v1h-123zM74 134h125v1h-125zM73 135h126v1h-126zM72 136h128v1h-128zM71 137h129v1h-129zM70 138h131v1h-131zM69 139h132v1h-132zM68 140h133v1h-133zM68 141h133v1h-133zM67 142h135v1h-135zM66 143h136v1h-136zM66 144h137v1h-137zM65 145h138v1h-138zM64 146h139v1h-139zM63 147h140v1h-140zM62 148h142v1h-142zM62 149h142v1h-142zM61 150h143v1h-143zM61 151h143v1h-143zM60 152h145v1h-145zM60 153h145v1h-145zM59 154h146v1h-146zM58 155h147v1h-147zM58 156h147v1h-147zM57 157h148v1h-148zM57 158h148v1h-148zM56 159h149v1h-149zM56 160h149v1h-149zM55 161h150v1h-150zM55 162h150v1h-150zM54 163h151v1h-151zM54 164h150v1h-150zM53 165h151v1h-151zM53 166h151v1h-151zM53 167h151v1h-151zM52 168h152v1h-152zM51 169h152v1h-152zM51 170h152v1h-152zM51 171h152v1h-152zM50 172h153v1h-153zM50 173h153v1h-153zM50 174h152v1h-152zM49 175h153v1h-153zM49 176h152v1h-152zM49 177h152v1h-152zM48 178h152v1h-152zM48 179h151v1h-151zM48 180h151v1h-151zM48 181h151v1h-151zM48 182h150v1h-150zM48 183h149v1h-149zM49 184h147v1h-147zM50 185h146v1h-146zM51 186h144v1h-144zM52 187h142v1h-142zM51 188h142v1h-142zM51 189h142v1h-142zM50 190h142v1h-142zM49 191h141v1h-141zM49 192h140v1h-140zM48 193h140v1h-140zM48 194h138v1h-138zM48 195h137v1h-137zM47 196h137v1h-137zM47 197h135v1h-135zM47 198h133v1h-133zM47 199h132v1h-132zM47 200h129v1h-129zM47 201h128v1h-128zM47 202h126v1h-126zM46 203h126v1h-126zM46 204h125v1h-125zM45 205h124v1h-124zM44 206h123v1h-123zM43 207h123v1h-123zM41 208h46v1h-46zM89 208h75v1h-75zM40 209h46v1h-46zM91 209h71v1h-71zM40 210h45v1h-45zM92 210h68v1h-68zM39 211h43v1h-43zM83 211h1v1h-1zM94 211h64v1h-64zM38 212h42v1h-42zM96 212h60v1h-60zM37 213h42v1h-42zM98 213h57v1h-57zM36 214h42v1h-42zM100 214h55v1h-55zM35 215h42v1h-42zM101 215h53v1h-53zM35 216h38v1h-38zM75 216h1v1h-1zM101 216h52v1h-52zM34 217h37v1h-37zM101 217h52v1h-52zM33 218h37v1h-37zM101 218h51v1h-51zM33 219h35v1h-35zM101 219h51v1h-51zM32 220h33v1h-33zM101 220h50v1h-50zM32 221h31v1h-31zM100 221h52v1h-52zM31 222h30v1h-30zM100 222h62v1h-62zM31 223h29v1h-29zM99 223h66v1h-66zM32 224h11v1h-11zM47 224h9v1h-9zM97 224h70v1h-70zM34 225h7v1h-7zM50 225h2v1h-2zM84 225h88v1h-88zM73 226h109v1h-109zM65 227h124v1h-124zM60 228h135v1h-135zM56 229h143v1h-143zM53 230h148v1h-148zM52 231h150v1h-150zM52 232h151v1h-151zM51 233h152v1h-152zM52 234h151v1h-151zM54 235h148v1h-148zM56 236h144v1h-144zM61 237h135v1h-135zM67 238h124v1h-124zM75 239h110v1h-110zM89 240h87v1h-87zM112 241h40v1h-40z"+'"/></clipPath>'+cut('head',head)+cut('wing',wing)+cut('tail',tail)+cut('body',body)+cut('bird-only',birdOnly)+cut('feet',feet)+cut('body-top','M0 0H256V213H0Z')+'<linearGradient id="'+id+'-body-shade" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#fbfcfd"/><stop offset="1" stop-color="#e3e5e9"/></linearGradient><linearGradient id="'+id+'-wing-shade" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#135494"/><stop offset="1" stop-color="#1c86c7"/></linearGradient></defs><g class="silay-rest"><ellipse cx="127" cy="233" rx="74" ry="7" fill="#8a9bb2" opacity=".42"/><g clip-path="url(#'+id+'-body-top)">'+cleanArt+'</g><g clip-path="url(#'+id+'-tail)">'+cleanArt+'</g><g clip-path="url(#'+id+'-feet)">'+cleanArt+'</g></g><g class="silay-parts"><ellipse class="silay-ground" cx="127" cy="233" rx="74" ry="7" fill="#8a9bb2" opacity=".42"/><g class="silay-air-body">'+piece('body')+piece('tail')+'<path class="silay-belly-round" d="M94 203Q113 213 149 202Q145 216 129 219Q107 219 94 203Z" fill="url(#'+id+'-body-shade)"/>'+piece('feet')+'<path d="M92 117Q132 100 146 128Q159 151 126 183L82 202Q67 188 72 164Z" fill="url(#'+id+'-body-shade)"/>'+extended+piece('wing')+piece('head',lids)+'</g></g></svg>';
}

const SILAY_REACTIONS=['flight','happy','wave','surprise','thinking','nod','blink','sleepy','calm','excited'];
const SILAY_IDLE_REACTIONS=['blink','wave','nod','calm','happy','thinking','sleepy','excited','flight','surprise'];
const SILAY_IDLE_INTERVALS=[4200,4800,4400,5000,4600,4000,4900,4300,4700,4500];
const SILAY_ASSISTANT_IDLE_INTERVALS=[3200,3400,3100,3300,3500,3200,3400,3100,3300,3500];
const SILAY_WELCOME_CUES=[['wave','Hello, intern!'],['nod','Check your hours'],['happy','Review your progress'],['thinking','Writing a report?'],['blink','Need schedule help?'],['calm','Track your sessions'],['flight','Plan your next shift'],['excited','Keep going!'],['surprise','Check your work log'],['sleepy','Take a short break'],['wave','Ask about attendance'],['nod','Review your report'],['happy','Progress, one day at a time'],['thinking','Need help with a draft?'],['calm','Check your completion date']];
let silayWelcomeIndex=0;
const SILAY_MOTION=matchMedia('(prefers-reduced-motion: reduce)');
let silayIdleTimer=null,silayIdleButton=null,silayIdleIndex=0,silaySyncFrame=null;
const silayPlaying=new Map();
const silayIdleSelector='.dashboard-silay.silay-tap,.assistant-welcome-avatar.silay-tap';
function silayCaption(name){
 const cues={greeting:['Hello!','Kumusta!'],flight:["Let's go!",'Tara!'],happy:['Keep going!','Kaya mo!'],wave:['Hello!','Kumusta!'],surprise:['Oh!','Ay!'],thinking:['Pause','Sandali'],nod:['Ready!','Handa!'],blink:['Ready!','Handa!'],sleepy:['Rest well','Pahinga'],calm:['Steady!','Dahan!'],excited:['Keep going!','Kaya mo!']};
 return (cues[name]||cues.greeting)[uiLanguage()==='fil'?1:0];
}
function silayButton(cls,reaction,animate=true){
 const label=uiLanguage()==='fil'?'Pindutin si Silay para sa reaksiyon':'Tap Silay to see a reaction';
 return '<button type="button" class="'+cls+' silay-tap" aria-label="'+safe(label)+'" title="'+safe(label)+'">'+silayRig(reaction,animate&&!cls.includes('dashboard-silay')&&!cls.includes('assistant-welcome-avatar'))+(cls.includes('dashboard-silay')?'<span class="silay-caption" aria-hidden="true"><span>'+safe(silayCaption('greeting'))+'</span></span>':'')+'</button>';
}
function silayVisible(button){
 if(!button?.isConnected||document.hidden||!button.getClientRects().length)return false;
 const r=button.getBoundingClientRect();
 if(r.width<=0||r.height<=0||r.right<=0||r.bottom<=0||r.left>=innerWidth||r.top>=innerHeight)return false;
 const visible=document.elementFromPoint(Math.max(0,Math.min(innerWidth-1,r.left+r.width/2)),Math.max(0,Math.min(innerHeight-1,r.top+r.height/2)));
 return visible===button||button.contains(visible);
}
function silayStop(button){
 const item=silayPlaying.get(button);if(item){clearTimeout(item.timer);silayPlaying.delete(button)}
 const rig=button.querySelector('.silay-rig');
 if(rig)rig.classList.remove('silay-animate','silay-tap-play','silay-static-wink',...SILAY_REACTIONS.map(n=>'silay-'+n));
 delete button.dataset.silayBusy;delete button.dataset.silayGesture;delete button.dataset.silayAuto;
}
function silayPlay(button,reaction,automatic=false){
 if(button.dataset.silayBusy==='1'||!silayVisible(button))return false;
 const rig=button.querySelector('.silay-rig');if(!rig)return false;
 rig.classList.remove('silay-animate','silay-tap-play',...SILAY_REACTIONS.map(n=>'silay-'+n));
 if(SILAY_MOTION.matches){if(!automatic)rig.classList.toggle('silay-static-wink');return false}
 rig.classList.remove('silay-static-wink');
 const name='silay-'+reaction,caption=button.querySelector('.silay-caption>span');
 if(caption)caption.textContent=silayCaption(reaction);
 button.dataset.silayBusy='1';button.dataset.silayGesture=reaction;if(automatic)button.dataset.silayAuto='1';
 rig.classList.add('silay-tap-play',name);
 const timer=setTimeout(()=>{silayStop(button);silayRequestSync()},reaction==='happy'?1900:2850);
 silayPlaying.set(button,{timer,automatic});return true;
}
function silayIdleEligible(button){
 if(!silayVisible(button))return false;
 if(!button.classList.contains('assistant-welcome-avatar'))return true;
 const f=button.closest('#assistantChatForm'),input=f?.elements.question;
 return !!f&&!!input&&!input.value.trim()&&document.activeElement!==input&&!assistantChat.controller&&!f.classList.contains('assistant-request-pending')&&!f.querySelector('.assistant-head-menu[open],.assistant-quick[open],.assistant-attachment-preview:not([hidden])')&&!(window.OJTAttachment?.has(f));
}
function silayAutoPlay(button){
 if(button.classList.contains('assistant-welcome-avatar')){
  const [reaction,text]=SILAY_WELCOME_CUES[silayWelcomeIndex%SILAY_WELCOME_CUES.length];
  if(!silayPlay(button,reaction,true))return false;
  const cue=button.parentElement?.querySelector('.assistant-welcome-cue>span');if(cue)cue.textContent=text;
  silayWelcomeIndex++;return true;
 }
 if(silayPlay(button,SILAY_IDLE_REACTIONS[silayIdleIndex%SILAY_IDLE_REACTIONS.length],true)){silayIdleIndex++;return true}
 return false;
}
function silayIdleClear(){if(silayIdleTimer!==null){clearTimeout(silayIdleTimer);silayIdleTimer=null}}
function silayIdleSchedule(){
 if(!silayIdleButton||silayIdleTimer!==null||SILAY_MOTION.matches||document.hidden)return;
 silayIdleTimer=setTimeout(()=>{
  silayIdleTimer=null;
  if(!silayIdleEligible(silayIdleButton)||SILAY_MOTION.matches){silayIdleSync();return}
  silayAutoPlay(silayIdleButton);
  silayIdleSchedule();
 },silayIdleButton.classList.contains('dashboard-silay')?SILAY_IDLE_INTERVALS[silayIdleIndex%SILAY_IDLE_INTERVALS.length]:SILAY_ASSISTANT_IDLE_INTERVALS[silayWelcomeIndex%SILAY_ASSISTANT_IDLE_INTERVALS.length]);
}
function syncCreditShine(){
 for(const card of document.querySelectorAll('.tanaw-credits .credits-people'))card.classList.toggle('credits-divider-visible',!SILAY_MOTION.matches&&silayVisible(card));
 for(const strip of document.querySelectorAll('.assistant-writing-suggestions')){
  const avatar=strip.closest('.assistant-chat-welcome')?.querySelector('.assistant-welcome-avatar');
  strip.classList.toggle('is-writing-idle',!SILAY_MOTION.matches&&silayVisible(strip)&&silayIdleEligible(avatar));
 }

}
function silayIdleSync(){
 silaySyncFrame=null;syncCreditShine();
 for(const b of silayPlaying.keys())if(!silayVisible(b)||SILAY_MOTION.matches)silayStop(b);
 const next=SILAY_MOTION.matches||document.hidden?null:Array.from(document.querySelectorAll(silayIdleSelector)).find(silayIdleEligible)||null;
 if(next!==silayIdleButton){
  silayIdleClear();if(silayIdleButton?.dataset.silayAuto==='1')silayStop(silayIdleButton);silayIdleButton=next;
  if(next&&!next.dataset.silayGreeted&&(next.classList.contains('assistant-welcome-avatar')||next.classList.contains('is-greeting')&&next.classList.contains('dashboard-silay'))){
   next.dataset.silayGreeted='1';silayAutoPlay(next);
  }
 }
 silayIdleSchedule();
}
function silayRequestSync(){if(silaySyncFrame===null)silaySyncFrame=requestAnimationFrame(silayIdleSync)}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){syncCreditShine();if(silaySyncFrame!==null){cancelAnimationFrame(silaySyncFrame);silaySyncFrame=null}silayIdleClear();silayIdleButton=null;for(const b of silayPlaying.keys())silayStop(b);document.querySelectorAll('.silay-rig.silay-animate').forEach(r=>r.classList.remove('silay-animate'))}
 else silayRequestSync();
});
SILAY_MOTION.addEventListener?.('change',()=>{silayIdleClear();if(SILAY_MOTION.matches)document.querySelectorAll('.silay-rig.silay-animate').forEach(r=>r.classList.remove('silay-animate'));silayIdleSync()});
document.addEventListener('scroll',silayRequestSync,{passive:true,capture:true});window.addEventListener('resize',silayRequestSync,{passive:true});document.addEventListener('focusin',silayRequestSync);document.addEventListener('focusout',silayRequestSync);
new MutationObserver(silayRequestSync).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['open','hidden']});
// Explicit taps remain independent of the idle cycle and never stack gestures.
document.addEventListener('click',e=>{
 const button=e.target.closest?.('.silay-tap');if(!button)return;
 if(button.dataset.silayBusy==='1'){if(button.dataset.silayAuto!=='1')return;silayStop(button);button.querySelector('.silay-rig')?.getBoundingClientRect()}
 const next=Number(button.dataset.silayNext||0)%SILAY_REACTIONS.length;
 if(silayPlay(button,SILAY_REACTIONS[next])){button.dataset.silayNext=String((next+1)%SILAY_REACTIONS.length);if(button===silayIdleButton){silayIdleClear();silayIdleSchedule()}}
});
silayRequestSync();
function assistantGlyph(){return '<img class="assistant-brand-logo" src="logo.png" alt="" aria-hidden="true" draggable="false">'}
let assistantFloatPosition=null;
function placeAssistantFloat(button){
 if(assistantFloatPosition===null)return;
 const mobile=window.innerWidth<850,size=button.getBoundingClientRect().height||46,top=mobile?80:70,bottom=mobile?92:24;
 const y=Math.max(top,Math.min(Math.max(top,window.innerHeight-size-bottom),assistantFloatPosition));
 assistantFloatPosition=y;button.style.top=y+'px';button.style.left='auto';button.style.bottom='auto';
}
function renderAssistantFloat(){
 if(typeof document==='undefined')return;
 let button=by('assistantFloat');
 if(!button){
  button=document.createElement('button');button.id='assistantFloat';button.type='button';button.className='assistant-float no-print';button.dataset.action='assistantChat';button.innerHTML=assistantGlyph();
  let gesture=null,suppress=false;
  button.addEventListener('pointerdown',e=>{if(e.button!==0)return;const b=button.getBoundingClientRect();gesture={id:e.pointerId,x:e.clientX,y:e.clientY,left:b.left,top:b.top,drag:false};suppress=false;try{button.setPointerCapture(e.pointerId)}catch{}});
  button.addEventListener('pointermove',e=>{if(!gesture||gesture.id!==e.pointerId)return;const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;if(Math.hypot(dx,dy)>7)gesture.drag=true;if(gesture.drag&&Math.abs(dy)>7){assistantFloatPosition=gesture.top+dy;placeAssistantFloat(button);button.classList.add('dragging')}});
  const finish=e=>{if(!gesture||gesture.id!==e.pointerId)return;suppress=gesture.drag;gesture=null;button.classList.remove('dragging');try{button.releasePointerCapture(e.pointerId)}catch{}};
  button.addEventListener('pointerup',finish);button.addEventListener('pointercancel',finish);
  button.addEventListener('click',e=>{if(suppress&&e.detail!==0){suppress=false;e.preventDefault();e.stopImmediatePropagation()}},true);
  window.addEventListener('resize',()=>{if(!button.hidden)placeAssistantFloat(button)},{passive:true});
  document.body.append(button);
 }
 button.hidden=!assistantIsAvailable();button.setAttribute('aria-label',uiLanguage()==='fil'?'Buksan ang Tanaw AI Assistant':'Open Tanaw AI Assistant');button.title=uiLanguage()==='fil'?'I-tap para magtanong; i-drag pataas o pababa':'Tap to ask; drag up or down';if(!button.hidden)placeAssistantFloat(button);
}
function assistantInsights(english=false){
 const t=english?assistantAnswerText:assistantChatText,localize=english?assistantAnswerText:tr,p=state.profile,day=today(),notices=[];
 const addNotice=(key,title,desc,action,id='',severity='normal')=>{if(!notices.some(n=>n.key===key))notices.push({key,title,desc,action,id,severity})};
 for(const n of dailySessionNotices(Date.now(),p,state.entries,liveSession(),english))addNotice(n.cycle,n.title,n.desc,n.assistantAction==='clock'?'assistantClock':'sessionOpen',n.date,'warn');
 if(!profileReady(p)){addNotice('setup',t('Complete internship setup','Kumpletuhin ang setup'),t('Add your approved start date and host before recording hours.','Idagdag ang aprubadong unang araw at host bago magtala ng oras.'),'quickSetup','','normal');return notices}
 const session=liveSession(),draft=liveSessionDraft(session),planned=scheduleForDate(day,p);
 if(session?.end!==null&&session){addNotice('review-session',t('Unsaved session ready to review','May sesyong handa nang suriin'),t('Only saved attendance counts toward your target.','Ang na-save na pagpasok lamang ang nabilang sa target.'),'liveReview','','warn')}
 if(session&&session.end===null&&(draft?.crossDate||draft?.clockChanged||planned===0||draft?.elapsed>=Math.min(DAILY_CREDIT_CAP,planned)*60)){
  addNotice('open-session',t('Check your running session','Suriin ang tumatakbong sesyon'),t('Confirm your actual time out and approved work schedule before saving.','Kumpirmahin ang aktuwal na time out at aprubadong iskedyul bago mag-save.'),'assistantClock','','warn');
 }
 if(p.start>day){addNotice('start',t('Internship has not started','Hindi pa nagsisimula ang internship'),t('Use only your approved working dates.','Gamitin lamang ang aprubadong mga araw ng trabaho.'),'quickSetup','','normal');return notices.slice(0,2)}
 const incomplete=entries().find(e=>e.status==='Present'&&calculate(e).error);
 if(incomplete)addNotice('incomplete',t('Review incomplete time record','Suriin ang kulang na oras'),t('A saved time record needs verification. Check the actual times before editing.','Kailangang beripikahin ang naitalang oras bago mag-edit.'),'openDailyDate',incomplete.date,'warn');
 if(!planned&&entries().some(e=>e.date===day&&calculate(e).minutes>0))addNotice('schedule',t('No planned hours today','Walang nakatakdang oras ngayon'),t('Confirm the approved schedule for today’s saved work.','Kumpirmahin ang aprubadong iskedyul para sa naitalang trabaho ngayon.'),'assistantSchedule','','warn');
 const step=assistantNextStep('overview',english);
 if(step)addNotice(step.key,localize(step.title),localize(step.desc),'assistantNext',step.key,step.key.startsWith('attendance:')?'warn':'normal');
 if(backupDue()&&!notices.some(n=>n.key==='backup')){const copy=backupReminderCopy();addNotice('backup',localize(copy.title),localize(copy.desc),'assistantBackup','','normal')}
 const forecast=tanawForecast();
 const baselineRisk=assistantForecastRisk();if(baselineRisk)addNotice('forecast',t('Review your Tanaw forecast','Suriin ang tantiya ng Tanaw'),t('Simulated success by the full-schedule plan is below 80%. Review approved options.','Mas mababa sa 80% ang simulated na pag-abot sa buong plano. Suriin ang aprubadong opsyon.'),'assistantPlanner',baselineRisk.date,'warn');
 if(!notices.length)addNotice('ready',t('Keep your records up to date','Panatilihing napapanahon ang mga tala'),t('Record actual attendance, accomplishments and supervisor sign-off as available.','Itala ang aktuwal na pagpasok, nagawa, at lagda ng supervisor kapag available.'),'assistantLog','','normal');
 return notices.slice(0,2);
}
function renderAssistant(){
 renderAssistantFloat();
 const step=assistantNextStep(screen),parent=main(),heading=parent.querySelector(':scope > .heading');
 // Dashboard reminders use the existing inbox and progress/alert surfaces.
 if(screen==='overview')return;
 if(!step)return;
 const markup=assistantPanel(step);
 if(heading)heading.insertAdjacentHTML('afterend',markup);
 else{const layout=parent.querySelector('.profile-layout');if(layout){const hero=layout.querySelector('.profile-hero');if(hero)hero.insertAdjacentHTML('afterend',markup);else layout.insertAdjacentHTML('afterbegin',markup)}}
}
function openAssistantStep(key){
 const step=assistantNextStep(screen);if(!step||step.key!==key){render();toast(tr("Suggestion updated."));return}
 const [type,date,index]=key.split(':');
 if(type==='setup'){openQuickSetup();return}
 if(type==='backup'){navigate('backup');return}
 if(type==='export'){exportCurrentBackup();return}
 if(type==='requirement'){const input=by('req'+date+'-'+index);input?.focus();input?.scrollIntoView({block:'center',behavior:'smooth'});return}
 if(type==='log'){if(screen!=='daily')navigate('daily');openRecordReport(date+'|'+Number(index));return}
 if(type==='attendance'){openDailyDate(date);entryDialog(null,date);return}
 if(type==='week'){weekSelected=date;navigate('weekly');reviewMode=true;render();return}
 if(type==='photo'){docDay(date);return}
}
// Live time is a local draft, never attendance until the student confirms Save entry.
const LIVE_SESSION_KEY=KEY+'-live-session-v1';
const liveDateFormatter=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Manila',year:'numeric',month:'2-digit',day:'2-digit'});
const liveTimeFormatter=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Manila',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
const liveDisplayFormatter=new Intl.DateTimeFormat('en-PH',{timeZone:'Asia/Manila',hour:'numeric',minute:'2-digit',second:'2-digit',hour12:true});
function liveDate(at){return liveDateFormatter.format(new Date(at))}
function liveTime(at){return liveTimeFormatter.format(new Date(at)).slice(0,5)}
function liveClock(at=Date.now()){return liveDisplayFormatter.format(new Date(at)).toUpperCase()}
function liveSession(){
 try{const s=JSON.parse(localStorage.getItem(LIVE_SESSION_KEY)||'null');
  return s&&typeof s.id==='string'&&/^[a-z0-9-]{1,50}$/.test(s.id)&&Number.isSafeInteger(s.start)&&s.start>0&&s.start<4102444800000&&(s.end===null||Number.isSafeInteger(s.end)&&s.end>=s.start&&s.end<4102444800000)?s:null;
 }catch{return null}
}
function changeLiveSession(next,expected=null){
 try{const old=liveSession();if((old?.id||null)!==(expected?.id||null)||old&&old.end!==expected.end)return false;
  if(next)localStorage.setItem(LIVE_SESSION_KEY,JSON.stringify(next));else localStorage.removeItem(LIVE_SESSION_KEY);
  return next?liveSession()?.id===next.id&&liveSession()?.end===next.end:!liveSession();
 }catch{return false}
}
function liveSessionDraft(s,now=Date.now()){
 if(!s)return null;
 const end=s.end??now,date=liveDate(s.start),startTime=liveTime(s.start),validEnd=end>=s.start&&liveDate(end)===date&&timeValue(liveTime(end))>timeValue(startTime);
 const slot=timeValue(startTime)<720?'am':'pm',draft={date,status:'Present',amIn:'',amOut:'',pmIn:'',pmOut:'',scheduled:newLogScheduledHours(date),notes:'',learned:'',conclusion:''};
 draft[slot+'In']=startTime;draft[slot+'Out']=validEnd?liveTime(end):'';
 return {draft,date,slot,validEnd,elapsed:Math.max(0,Math.floor((end-s.start)/1000)),crossDate:liveDate(end)!==date,clockChanged:end<s.start};
}
// The cutoff is a reminder/draft boundary, never a time-out timestamp.
// An active timer was explicitly started by the intern and remains the sole draft evidence.
function liveCutoffPlan(s,now=Date.now(),p=state.profile,records=state.entries){
 if(!s||s.start>now||!profileReady(p))return null;
 const v=liveSessionDraft(s,now);
 if(!v||v.date!==liveDate(now)||v.crossDate||v.clockChanged||v.date<p.start||!scheduleForDate(v.date,p)||signedWeek(v.date))return null;
 const existing=records.find(e=>e.date===v.date);if(existing&&existing.status!=='Present')return null;
 const [,hi]=SESSION_CREDIT_WINDOWS[v.slot],at=Date.parse(v.date+'T'+clockValue(hi)+':00+08:00');
 if(s.start>=at)return null; // Starting after credit cutoff is not an eligible automatic draft.
 return {date:v.date,slot:v.slot,at,v,existing};
}
function liveCutoffReminderAt(cutoff,cfg,planned){
 if(cfg&&sessionReminderDuration(cfg)===planned&&cfg[cutoff.slot+'Out'])return Math.min(cutoff.at,phoneReminderAt(cutoff.date,cfg[cutoff.slot+'Out'])+cfg.grace*60000);
 return cutoff.at;
}
function liveConfirmCandidate(s,now=Date.now()){
 const plan=liveCutoffPlan(s,now);if(!plan||!plan.v.validEnd)return null;
 const {v,existing}=plan,draft=v.draft;
 if(validateEntry(draft,state.profile,v.date)||calculate(draft).minutes<=0)return null;
 // Do not shortcut a correction, overlapping activity, or supervisor review.
 if(reviewedEntryImpact('',draft).length)return null;
 if(existing){
  const saved=spansOf(existing),fresh=spansOf(draft);
  if(spanMinutes(saved)+spanMinutes(fresh)>spanMinutes(saved.concat(fresh)))return null;
  const merged=mergeDay(existing,draft);
  if(merged.error)return null;
 }
 return {...plan,draft,actualEnd:s.end??now};
}
function liveDraftAction(s,now=Date.now()){
 const candidate=liveConfirmCandidate(s,now),running=!!s&&s.end===null;
 if(!s&&profileReady()&&state.profile.start<=liveDate(now)&&noDutyError(liveDate(now)))return {action:'blocked',label:assistantChatText('No scheduled duty','Walang nakaiskedyul na duty'),title:noDutyError(liveDate(now)),disabled:true,candidate:null};
 if(candidate)return {action:'liveConfirm',label:assistantChatText(running?'Time Out':'Confirm & save',running?'Time Out':'Kumpirmahin at i-save'),title:assistantChatText(running?'Confirm time out now and save attendance':'Confirm captured actual times and save attendance',running?'Kumpirmahin ang kasalukuyang time out at i-save':'Kumpirmahin ang aktuwal na oras at i-save'),candidate};
 return {action:s?(running?'liveFinish':'liveReview'):(profileReady()&&state.profile.start<=liveDate(now)?'liveStart':'quickSetup'),label:s?(running?assistantChatText('Time Out','Time Out'):tr('Review & save')):(profileReady()&&state.profile.start<=liveDate(now)?assistantChatText('Time In','Time In'):tr('Set up first')),title:'',candidate:null};
}
function liveDraftHint(s,now=Date.now()){
 const plan=liveConfirmCandidate(s,now);
 if(!plan||(s.end??now)<plan.at)return '';
 const k=plan.slot;
 return assistantChatText('Draft: ','Draft: ')+showTime(plan.draft[k+'In'])+'–'+showTime(plan.draft[k+'Out'])+assistantChatText(' · Actual times only.',' · Aktuwal na oras lamang.');
}
function liveElapsed(seconds){
 const s=Math.max(0,Math.floor(seconds));return [Math.floor(s/3600),Math.floor(s%3600/60),s%60].map(v=>String(v).padStart(2,'0')).join(':');
}
function liveSessionPreview(s,now=Date.now(),records=entries(),profile=state.profile){
 const v=liveSessionDraft(s,now);
 if(!v||!v.validEnd||!validDate(profile.start)||v.date<profile.start||v.date>liveDate(now)||!scheduleForDate(v.date,profile)||signedWeek(v.date))return null;
 const existing=records.find(e=>e.date===v.date);
 if(existing&&existing.status!=='Present')return null;
 const before=existing?calculate(existing).minutes:0, merged=existing?revisedDraftDay(existing,v.draft):v.draft;
 const addMinutes=Math.max(0,calculate(merged).minutes-before);
 const after=records.filter(e=>e.date!==v.date).concat(merged);
 return {additional:addMinutes,remaining:Math.max(0,GOAL-total(records)-addMinutes),estimate:projectedCompletion(liveDate(now),profile,after)};
}
function liveCreditWindowState(s,now=Date.now()){
 if(!s)return '';
 const v=liveSessionDraft(s,now);if(v.crossDate||v.clockChanged)return '';
 const [lo,hi]=SESSION_CREDIT_WINDOWS[v.slot],start=timeValue(liveTime(s.start)),end=timeValue(liveTime(s.end??now));
 if(start>=hi||end<lo)return 'outside';
 if(end>=hi)return 'ended';
 return 'open';
}
function liveSessionStatus(s,now=Date.now()){
 const status=(en,fil,tone)=>({label:assistantChatText(en,fil),tone});
 const day=liveDate(now),minute=timeValue(liveTime(now));
 if(!profileReady()||day<state.profile.start)return status('Set up first','Mag-set up muna','neutral');
 if(!scheduleForDate(day)||signedWeek(day)||state.entries.some(e=>e.date===day&&e.status!=='Present'))return status('No eligible session','Walang sakop na sesyon','danger');
 if(!s){
  const within=Object.values(SESSION_CREDIT_WINDOWS).some(([lo,hi])=>minute>=lo&&minute<hi);
  return within?status('Ready to start','Handang magsimula','neutral'):status('Outside hours','Labas sa oras','danger');
 }
 const v=liveSessionDraft(s,now);
 if(v.crossDate||v.clockChanged)return status('Review required','Kailangang suriin','danger');
 if(s.end!==null)return status('Ready to review','Handang suriin','warning');
 const [lo,hi]=SESSION_CREDIT_WINDOWS[v.slot],start=timeValue(liveTime(s.start));
 if(minute<lo&&start<lo)return status('Early time-in','Maagang time-in','warning');
 if(start>=hi)return status('Outside hours','Labas sa oras','danger');
 if(minute>=hi)return status('Credit stopped','Hinto ang bilang','danger');
 return status('Session running','Tumatakbong sesyon','success');
}
// A compact entry point to the same timer on Daily Log; no second draft or attendance record.
function dailyLiveAttendanceState(now=Date.now()){
 const t=assistantChatText,s=liveSession(),action=liveDraftAction(s,now),status=liveCreditDisplayStatus(s,now);
 const title=s&&liveDate(s.start)!==liveDate(now)?t('Pending Attendance','Nakabinbing pagpasok'):t('Today’s Attendance','Pagpasok ngayong araw');
 const slot=(s?liveSessionDraft(s,now).slot:timeValue(liveTime(now))<720?'am':'pm')==='am'?t('Morning','Umaga'):t('Afternoon','Hapon');
 const captured=s?(showTime(liveTime(s.start))+(liveDate(s.start)!==liveDate(now)?' · '+displayDate(liveDate(s.start)):'')+(s.end!==null?' – '+showTime(liveTime(s.end)):'')) : '';
 const note=slot+' · '+(s?(s.end===null?t('Time In','Time in')+' '+captured:captured):(status.tone==='danger'?t('No Active Timer','Walang aktibong timer'):t('Time in now; report later.','Mag-time in ngayon; mag-ulat mamaya.')));
 const ineligible=status.label===t('No eligible session','Walang sakop na sesyon');
 const label=ineligible?(!scheduleForDate(liveDate(now))&&(!s||liveDate(s.start)===liveDate(now))?t('No Scheduled Duty','Walang nakaiskedyul na duty'):t('Not Eligible for Credit','Hindi sakop ng bilang')):status.label;
 const unsaved=s?t('Not Saved','Hindi pa na-save'):'';
 return {s,action,status,statusText:uiLanguage()==='fil'?label:dailyAttendanceTitleLabel(label),unsaved,noDuty:!s&&ineligible&&!scheduleForDate(liveDate(now)),tone:status.tone,title,note,eligible:liveCreditedSeconds(s,now)};
}
function dailyAttendanceTitleLabel(label){
 const labels={'Set up first':'Set Up First','Ready to start':'Ready to Start','Outside hours':'Outside Hours','No eligible session':'No Eligible Session','Review required':'Review Required','Ready to review':'Ready to Review','Early time-in':'Early Time-In','Credit stopped':'Credit Stopped','Session running':'Session Running','Waiting for 8 AM':'Waiting for 8 AM','Waiting for 1 PM':'Waiting for 1 PM','Review & save':'Review & Save','Confirm & save':'Confirm & Save'};
 return labels[label]||label;
}
function dailyLiveActionLabel(action){
 if(uiLanguage()!=='fil')return dailyAttendanceTitleLabel(action.label);
 return action.label==='Time In'?'Time in':action.label==='Time Out'?'Time out':action.label;
}
function dailyLiveDutyInfo(v,now){
 const t=assistantChatText,date=v.s?liveDate(v.s.start):liveDate(now);
 if(!profileReady()||date<state.profile.start||scheduleForDate(date)>0)return {text:'',action:'',label:'',date,hidden:true};
 const closure=localClosure(date),prior=state.entries.find(e=>e.date===date),signed=signedWeek(date),past=date<liveDate(now);
 const prefix=closure?t('Local closure: ','Lokal na suspensiyon: ')+closure+'. ':'';
 const retained=prior?t('Existing ','Dating ')+exactDuration(calculate(prior).minutes)+t(' retained. ',' ay mananatili. '):v.s&&v.s.end===null?t('Unsaved draft retained. ','Mananatili ang hindi naka-save na draft. '):'';
 if(canEditApprovedDuty(date))return {text:prefix+retained+(closure?t('Set approval only after the closure is lifted and your supervisor approves.','Itakda ang pahintulot matapos alisin ang suspensiyon at aprubahan ng supervisor.'):v.noDuty?t('Supervisor approval required.','Kailangan ang pahintulot ng supervisor.'):t('Supervisor approval is required before attendance.','Kailangan ang pahintulot ng supervisor bago magtala ng pagpasok.')),action:'editApprovedDuty',label:t('Set Approved Duty','Itakda ang aprubadong duty'),date,hidden:false};
 const why=signed?t('Signed review; new attendance blocked.','Nilagdaang pagsusuri; bawal ang bagong pagpasok.'):past?t('Past date; approval cannot change.','Lumipas na ang petsa; hindi na mababago ang pag-apruba.'):t('New attendance blocked. This approval cannot change.','Bawal ang bagong pagpasok. Hindi na mababago ang pag-apruba.');
 return {text:prefix+retained+why,action:'',label:'',date,hidden:true};
}
function dailyLivePrimary(v,now){
 const duty=dailyLiveDutyInfo(v,now);
 if(!v.action.disabled)return {action:'dailyLiveAttendance',label:dailyLiveActionLabel(v.action),title:v.action.title||dailyLiveActionLabel(v.action),date:'',hidden:false};
 return {...duty,title:duty.label};
}
function dailyLiveAttendanceCard(now=Date.now()){
 const v=dailyLiveAttendanceState(now),t=assistantChatText,primary=dailyLivePrimary(v,now),duty=dailyLiveDutyInfo(v,now),label=primary.label,ended=!!v.s&&v.s.end!==null;
 const status='<small data-daily-live-status data-tone="'+v.tone+'">'+safe(v.statusText)+'</small>';
 const dutyMarkup='<div class="daily-live-duty" data-daily-live-duty '+(duty.text?'':'hidden')+'><small data-daily-live-duty-note>'+safe(duty.text)+'</small><button type="button" class="btn secondary daily-live-duty-action" data-daily-live-duty-action data-action="'+safe(v.s&&!duty.hidden?duty.action:'')+'" data-id="'+safe(duty.date)+'" '+(!v.s||duty.hidden?'hidden':'')+'>'+safe(duty.label)+'</button></div>';
 return '<section class="daily-live-attendance daily-live-card daily-live-compact no-print" data-daily-live aria-label="'+safe(v.title)+'"><div class="daily-live-header"><span class="r-icon daily-live-icon">'+ico('clock')+'</span><div class="daily-live-copy"><div class="daily-live-titleline" data-daily-live-titleline><strong data-daily-live-title>'+safe(v.title)+'</strong>'+status+'</div><small data-daily-live-note>'+safe(v.note)+'</small><span class="daily-live-statusline" data-daily-live-statusline '+(!v.unsaved?'hidden':'')+'><small data-daily-live-unsaved '+(v.unsaved?'':'hidden')+'>'+safe(v.unsaved)+'</small></span></div></div>'+(!v.noDuty?dutyMarkup:'')+'<div class="daily-live-ended" data-daily-live-ended '+(ended?'':'hidden')+'><small>'+safe(t('Credit Preview','Tantiya ng oras'))+'</small><strong data-live-ended-credit>'+safe(Math.floor(v.eligible/60)?exactDuration(Math.floor(v.eligible/60)):'0m')+'</strong></div><div class="daily-live-timepair" data-daily-live-timepair '+(ended?'hidden':'')+'><div><small>'+safe(t('Live Clock','Live na orasan'))+' · PHT</small><time class="daily-live-clock" data-live-clock>'+safe(liveClock(now))+'</time><small data-live-date>'+safe(displayDate(liveDate(now)))+'</small></div><div><small class="live-credit-caption">'+safe(t('Credit Preview','Tantiya ng oras'))+'</small><strong class="daily-live-timer" data-live-elapsed title="'+safe(t('Provisional eligible time; not saved until Time Out','Tantiyang sakop na oras; hindi pa nai-save hanggang Time Out'))+'">'+liveElapsed(v.eligible)+'</strong></div></div>'+(v.noDuty?dutyMarkup:'')+'<div class="daily-live-actions" data-daily-live-actions '+(primary.hidden&&!v.s?'hidden':'')+'><button type="button" class="btn secondary daily-live-discard" data-action="liveDiscard" '+(v.s?'':'hidden')+' aria-label="'+safe(t('Discard unsaved session','Kanselahin ang hindi nai-save na sesyon'))+'">'+safe(t('Discard','Kanselahin'))+'</button><button type="button" class="btn daily-live-button" data-daily-live-primary data-action="'+safe(primary.action)+'" '+(primary.date?'data-id="'+safe(primary.date)+'"':'')+' '+(primary.hidden?'hidden':'')+' aria-label="'+safe(primary.title)+'"><span data-daily-live-action>'+safe(label)+'</span></button></div></section>';
}
function refreshDailyLiveAttendance(now=Date.now()){
 const row=main()?.querySelector('[data-daily-live]');if(!row)return;
 const v=dailyLiveAttendanceState(now),set=(key,value)=>{const node=row.querySelector('[data-daily-live-'+key+']');if(node&&node.textContent!==value)node.textContent=value;};
 const primary=dailyLivePrimary(v,now),duty=dailyLiveDutyInfo(v,now);const dutyWrap=row.querySelector('[data-daily-live-duty]'),dutyAction=row.querySelector('[data-daily-live-duty-action]');if(dutyWrap)dutyWrap.hidden=!duty.text;set('duty-note',duty.text);if(dutyAction){dutyAction.hidden=!v.s||duty.hidden;dutyAction.dataset.action=dutyAction.hidden?'':duty.action;dutyAction.dataset.id=duty.date;dutyAction.textContent=duty.label}set('title',v.title);set('note',v.note);set('action',primary.label);row.setAttribute('aria-label',v.title);const b=row.querySelector('[data-daily-live-primary]');if(b){b.dataset.action=primary.action;if(primary.date)b.dataset.id=primary.date;else delete b.dataset.id;b.hidden=primary.hidden;b.setAttribute('aria-label',primary.title)}const discard=row.querySelector('[data-action=liveDiscard]');if(discard)discard.hidden=!v.s;const actions=row.querySelector('[data-daily-live-actions]');if(actions)actions.hidden=primary.hidden&&!v.s;if(dutyWrap){const before=v.noDuty?actions:row.querySelector('[data-daily-live-ended]');if(before&&dutyWrap.nextElementSibling!==before)row.insertBefore(dutyWrap,before)}
 const status=row.querySelector('[data-daily-live-status]');if(status){const titleline=row.querySelector('[data-daily-live-titleline]'),statusline=row.querySelector('[data-daily-live-statusline]');if(status.parentNode!==titleline)titleline.append(status);statusline.hidden=!v.unsaved;status.dataset.tone=v.tone;if(status.textContent!==v.statusText)status.textContent=v.statusText}const unsaved=row.querySelector('[data-daily-live-unsaved]');if(unsaved){unsaved.hidden=!v.unsaved;if(unsaved.textContent!==v.unsaved)unsaved.textContent=v.unsaved}
 const live=(key,value)=>{const node=row.querySelector('[data-live-'+key+']');if(node&&node.textContent!==value)node.textContent=value;};
 live('clock',liveClock(now));live('date',displayDate(liveDate(now)));live('elapsed',liveElapsed(v.eligible));const ended=!!v.s&&v.s.end!==null;row.querySelector('[data-daily-live-timepair]').hidden=ended;row.querySelector('[data-daily-live-ended]').hidden=!ended;live('ended-credit',Math.floor(v.eligible/60)?exactDuration(Math.floor(v.eligible/60)):'0m');
}
function openLiveAttendance(){navigate('daily');main()?.querySelector('[data-daily-live]')?.scrollIntoView({block:'nearest',behavior:'instant'})}
function dailyLiveAttendanceAction(){
 const s=liveSession(),a=liveDraftAction(s);
 if(a.action==='liveStart')startLiveSession();else if(a.action==='liveFinish')finishLiveSession();else if(a.action==='liveReview')reviewLiveSession();else if(a.action==='liveConfirm')confirmLiveDraft(s?.id||'');else if(a.action==='quickSetup')openQuickSetup();
}
function liveCreditedSeconds(s,now=Date.now(),profile=state.profile,records=state.entries){
 if(!s||!profileReady(profile))return 0;
 const v=liveSessionDraft(s,now);if(!v||v.crossDate||v.clockChanged||s.start>now||v.date<profile.start||v.date!==liveDate(now)||!scheduleForDate(v.date,profile)||signedWeek(v.date))return 0;
 const existing=records.find(e=>e.date===v.date);
 if(existing&&(existing.status!=='Present'||calculate(existing).error))return 0;
 const [lo,hi]=SESSION_CREDIT_WINDOWS[v.slot],at=minute=>Date.parse(v.date+'T'+clockValue(minute)+':00+08:00')/1000;
 const start=Math.max(s.start/1000,at(lo)),end=Math.min((s.end??now)/1000,at(hi));
 if(end<=start)return 0;
 const previous=existing?sessionCreditSpans(existing,v.slot).map(([a,b])=>[at(a),at(b)]):[];
 return Math.max(0,Math.floor(spanMinutes(previous.concat([[start,end]]))-spanMinutes(previous)));
}
function liveCreditDisplayStatus(s,now=Date.now()){
 const status=liveSessionStatus(s,now);
 if(s?.end===null&&status.tone==='warning'&&status.label===assistantChatText('Early time-in','Maagang time-in')){
  const slot=liveSessionDraft(s,now).slot;return {...status,label:assistantChatText(slot==='am'?'Waiting for 8 AM':'Waiting for 1 PM',slot==='am'?'Hinihintay ang 8 AM':'Hinihintay ang 1 PM')};
 }
 if(s?.end!==null&&s&&status.label===assistantChatText('Ready to review','Handang suriin'))return {...status,tone:liveCreditWindowState(s,now)==='open'?'success':'danger'};
 return status;
}
function startLiveSession(){
 if(liveSession()){toast(tr("Finish or review the existing session first."));return}
 const now=Date.now(),date=liveDate(now);
 if(!validDate(state.profile.start)||state.profile.start>date){openQuickSetup();return}
 const dutyError=noDutyError(date);if(dutyError){toast(dutyError);return}
 if(signedWeek(date)){recordLockDialog(date);return}
 const existing=state.entries.find(e=>e.date===date);
 if(existing&&existing.status!=='Present'){toast(tr("Change today’s saved attendance status before starting a session."));return}
 const s={id:now.toString(36)+'-'+Math.random().toString(36).slice(2,10),start:now,end:null};
 if(!changeLiveSession(s)){toast(tr("Unable to start session. Reload and try again."));return}
 render();toast(tr("Session started. Finish before taking a break."));
}
function finishLiveSession(){
 const s=liveSession();if(!s||s.end!==null)return;
 const now=Date.now();if(now<s.start){toast(tr("Device time changed. Correct the clock, or discard and log manually."));return}
 if(liveDate(now)===liveDate(s.start)&&liveTime(now)===liveTime(s.start)){toast(assistantChatText('Time In is saved. Time Out must be later than Time In.','Naka-save ang Time In. Dapat mas huli ang Time Out.'));return}
 const next={...s,end:now};if(!changeLiveSession(next,s)){toast(tr("Session changed. Reload and try again."));return}
 render();if(!maybeTimeOutDocumentation(next,false))reviewLiveSession();
}
// Only this explicit user action can shortcut the ordinary review form.
// The regular submit handler remains authoritative for all validation and persistence.
function confirmLiveDraft(id){
 const s=liveSession(),now=Date.now();
 if(!s||s.id!==id){toast(tr("Session changed. Reload and try again."));return}
 const candidate=liveConfirmCandidate(s,now);
 if(!candidate){if(s.end===null)finishLiveSession();else reviewLiveSession();return}
 let finished=s;
 if(s.end===null){
  finished={...s,end:candidate.actualEnd};
  if(!changeLiveSession(finished,s)){toast(tr("Session changed. Reload and try again."));return}
 }
 render();if(s.end===null&&maybeTimeOutDocumentation(finished,true))return;reviewLiveSession();
 const f=by('entryForm');
 // The generated form contains the real captured times; never programmatically submit a
 // replaced or corrected form. If any recheck fails, leave the ordinary review open.
 if(!f||f.dataset.liveSession!==finished.id||liveSession()?.end!==finished.end||!liveConfirmCandidate(finished,Date.now()))return;
 const invalid=syncTimeFields(f),data=Object.fromEntries(new FormData(f));
 if(invalid||data.date!==candidate.date||data.status!=='Present'||['amIn','amOut','pmIn','pmOut'].some(k=>data[k]!==candidate.draft[k])||data.notes||data.learned||data.conclusion)return;
 if(typeof f.requestSubmit==='function')f.requestSubmit();
}
// Documentation is independent of attendance credit. Keep the captured timer draft durable.
const TIMEOUT_DOC_REMINDER_KEY=KEY+'-photo-reminder-date-v1';
let timeoutDocReminderDate='';
function timeoutDocReminderSeen(date){try{return timeoutDocReminderDate===date||localStorage.getItem(TIMEOUT_DOC_REMINDER_KEY)===date}catch{return timeoutDocReminderDate===date}}
function finalDutyPhotoMissing(s){
 if(!s||s.end===null||!docReady||docBusy)return false;
 const v=liveSessionDraft(s),scheduled=scheduleForDate(v.date);
 return v.date===today()&&!timeoutDocReminderSeen(v.date)&&profileReady()&&v.date>=state.profile.start&&scheduled>0&&!signedWeek(v.date)&&v.validEnd&&calculate(v.draft).minutes>0&&(v.slot==='pm'||scheduled<=240)&&docList(v.date).length===0;
}
function maybeTimeOutDocumentation(s,shortcut){
 if(!finalDutyPhotoMissing(s))return false;
 timeoutDocReminderDate=liveDate(s.start);try{localStorage.setItem(TIMEOUT_DOC_REMINDER_KEY,timeoutDocReminderDate)}catch{}
 showTimeOutDocumentation(s,shortcut);return true;
}
function showTimeOutDocumentation(s,shortcut){
 if(!s||liveSession()?.id!==s.id||liveSession()?.end!==s.end)return;
 const t=assistantChatText,id=s.id,date=liveDate(s.start);
 showDialog('<div class="dialog-head"><div><h2>'+safe(t('Daily documentation','Araw-araw na dokumentasyon'))+'</h2><small>'+safe(displayDate(date))+' · '+safe(t('Time Out captured','Naitala ang Time Out'))+' '+safe(showTime(liveTime(s.end)))+'</small></div></div><div class="timeout-documentation" data-timeout-documentation="'+safe(id)+'"><span class="doc-shortcut-icon">'+ico('camera')+'</span><strong>'+safe(t('One photo is enough','Sapat ang isang larawan'))+'</strong><p>'+safe(t('Add authorized work evidence, or submit later. Your attendance and hours are unaffected.','Magdagdag ng awtorisadong larawan ng gawain, o magsumite mamaya. Hindi maaapektuhan ang pagpasok at oras.'))+'</p><div class="doc-upload-actions"><button type="button" class="btn secondary" data-action="timeoutDocCamera" data-id="'+safe(id)+'" data-shortcut="'+shortcut+'">'+ico('camera')+' '+safe(t('Camera','Camera'))+'</button><button type="button" class="btn secondary" data-action="timeoutDocGallery" data-id="'+safe(id)+'" data-shortcut="'+shortcut+'">'+ico('image')+' '+safe(t('Photos','Mga larawan'))+'</button></div><button type="button" class="btn primary timeout-doc-later" data-action="timeoutDocLater" data-id="'+safe(id)+'" data-shortcut="'+shortcut+'">'+safe(t('Submit Later','Magsumite Mamaya'))+'</button></div>');
}
function continueTimeOutDocumentation(id,shortcut){
 const s=liveSession();if(!s||s.id!==id||s.end===null){toast(tr("Session changed. Reload and try again."));return}
 closeDialog();if(shortcut)confirmLiveDraft(id);else reviewLiveSession();
}
function selectTimeOutDocumentation(id,camera,shortcut){
 const s=liveSession();if(!s||s.id!==id||s.end===null||!docReady||docBusy)return;
 const date=liveDate(s.start);if(docList(date).length)return continueTimeOutDocumentation(id,shortcut);
 selectDocPhoto(date,camera,{id,shortcut,end:s.end});
}
function reviewLiveSession(){
 const s=liveSession();if(!s||s.end===null)return;
 const v=liveSessionDraft(s),existing=state.entries.find(e=>e.date===v.date);
 if(!validDate(state.profile.start)||v.date<state.profile.start||v.date>today()){toast(tr("Session date is outside the approved internship. Discard or correct your start date."));return}
 if(signedWeek(v.date)){recordLockDialog(v.date);return}
 if(existing&&existing.status!=='Present'){toast(tr("Edit the saved attendance status first. Your session remains available."));return}
 entryDialog(null,v.date,null,v.draft,s.id);
 const f=by('entryForm');if(f?.dataset.liveSession===s.id){
  const hint=f.querySelector('[data-live-review-hint]');if(hint)hint.textContent=v.crossDate?tr("Midnight crossed. Enter the actual end time on this date; log the next day separately."):!v.validEnd?tr("The timer did not reach a complete minute. Enter and verify your actual end time."):tr("Review actual times before saving.");
 }
}
function discardLiveSession(){
 const s=liveSession();if(!s)return;
 confirmAction(tr("Discard session?"),tr("Only the unsaved timer will be removed. Your saved attendance stays unchanged."),'liveDiscardConfirm',s.id)
}
function confirmDiscardLiveSession(id){
 const s=liveSession();if(!s||s.id!==id||!changeLiveSession(null,s)){toast(tr("Session changed. Reload and try again."));return}
 closeDialog();render();toast(tr("Unsaved session discarded"));
}
function refreshLiveSessionDisplay(now=Date.now()){
 if(typeof document==='undefined'||document.hidden)return;
 refreshDailyLiveAttendance(now);
}
let dashboardAnimationFrame=0;
function animateDashboardProgress(before,oldView){
 if(typeof window==='undefined'||typeof requestAnimationFrame!=='function')return;
 if(dashboardAnimationFrame)cancelAnimationFrame(dashboardAnimationFrame);dashboardAnimationFrame=0;
 if(screen!=='overview'||oldView!=='overview'||!before||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
 const target=total(),from=Number(before.minutes),ring=main().querySelector('.ring'),value=main().querySelector('[data-progress-value]'),percent=ring?.querySelector('b'),remain=main().querySelector('[data-progress-remain]');
 if(!Number.isFinite(from)||from===target||!ring||!value||!percent)return;
 const start=performance.now(),duration=520;
 const draw=t=>{const p=Math.min(1,Math.max(0,(t-start)/duration)),n=from+(target-from)*(1-Math.pow(1-p,3)),q=roundPct(n);if(!value.isConnected)return;value.dataset.currentMinutes=String(n);value.textContent=String(Math.floor(Math.max(0,Math.round(n))/60));const minute=main().querySelector('[data-progress-minute]');if(minute){minute.textContent=Math.round(n)%60+'m';minute.hidden=Math.round(n)%60===0;}percent.textContent=q+'%';ring.style.setProperty('--p',q+'%');if(remain)remain.innerHTML=hrDisplay(Math.max(0,GOAL-n));if(p<1)dashboardAnimationFrame=requestAnimationFrame(draw);else{dashboardAnimationFrame=0;value.dataset.currentMinutes=String(target);value.textContent=String(Math.floor(Math.max(0,Math.round(target))/60));const finalMinute=main().querySelector('[data-progress-minute]');if(finalMinute){finalMinute.textContent=Math.round(target)%60+'m';finalMinute.hidden=Math.round(target)%60===0;}percent.textContent=roundPct(target)+'%';ring.style.setProperty('--p',roundPct(target)+'%');if(remain)remain.innerHTML=hrDisplay(Math.max(0,GOAL-target))}};
 draw(start);
}


// A read-only streak: current consecutive eligible scheduled dates with saved positive credit.
function attendanceStreak(asOf=today(),profile=state.profile,records=state.entries){
 const start=profile.start,weekly=weekdayHours(profile),weekActive=weekly.some(n=>n>0);
 const approvedDates=Object.keys(profile.approvedDutyDays||{}).filter(d=>validDate(d)&&approvedDuty(d,profile)&&scheduleForDate(d,profile)>0);
 const ready=validDate(asOf)&&validDate(start)&&(weekActive||approvedDates.length>0);
 if(!ready||start>asOf)return {count:0,ready,future:ready&&start>asOf,first:'',last:''};
 const positive=new Set(),off=new Set();
 for(const e of records){if(!e||!validDate(e.date)||e.date<start||e.date>asOf)continue;if(e.status==='Day off')off.add(e.date);if(calculate(e).minutes>0)positive.add(e.date)}
 let count=0,first='',last='';
 const check=d=>{
  if(scheduleForDate(d,profile)<=0)return true;
  if(positive.has(d)){if(!last)last=d;first=d;count++;return true}
  if(off.has(d)||d===asOf)return true;
  return false;
 };
 // When no recurrent workdays exist, walk only explicitly approved dates.
 if(!weekActive){for(const d of approvedDates.filter(d=>d>=start&&d<=asOf).sort().reverse())if(!check(d))break}
 else for(let d=asOf;d>=start;d=add(d,-1)){if(!check(d)||d===start)break}
 return {count,ready,future:false,first,last};
}
const STREAK_STAGES=Object.freeze([
 {at:0,key:'idle',en:'Ready to hatch',fil:'Handang mapisa'},
 {at:1,key:'egg',en:'Egg',fil:'Itlog'},
 {at:5,key:'hatch',en:'Hatchling',fil:'Bagong pisa'},
 {at:10,key:'young',en:'Fledgling',fil:'Fledgling'},
 {at:30,key:'rare',en:'Rare Silay',fil:'Bihirang Silay'}
]);
function streakText(en,fil){return uiLanguage()==='fil'?fil:en}
function streakStage(n){return STREAK_STAGES.slice().reverse().find(x=>n>=x.at)||STREAK_STAGES[0]}
function streakName(stage){return streakText(stage.en,stage.fil)}
function streakCountText(n){return streakText(n+(n===1?' day':' days'),n+' araw')}
let streakYoungSerial=0;
function streakYoungArt(){const id='tanaw-young-'+(++streakYoungSerial)+'-';return "<svg class=\"streak-art young-art\" viewBox=\"0 0 128 128\" aria-hidden=\"true\" focusable=\"false\"><defs>\n<radialGradient id=\"juvenile-head\" cx=\".30\" cy=\".24\" r=\".84\"><stop stop-color=\"#8bd7ed\"/><stop offset=\".42\" stop-color=\"#55b9df\"/><stop offset=\".77\" stop-color=\"#2d91c9\"/><stop offset=\"1\" stop-color=\"#1b6ca9\"/></radialGradient>\n<radialGradient id=\"juvenile-back\" cx=\".28\" cy=\".22\" r=\".9\"><stop stop-color=\"#77d1e3\"/><stop offset=\".55\" stop-color=\"#3badd6\"/><stop offset=\"1\" stop-color=\"#2073ad\"/></radialGradient>\n<radialGradient id=\"juvenile-belly\" cx=\".37\" cy=\".22\" r=\".85\"><stop stop-color=\"#ffffff\"/><stop offset=\".55\" stop-color=\"#f7f8f8\"/><stop offset=\".85\" stop-color=\"#e2e7eb\"/><stop offset=\"1\" stop-color=\"#c8d6df\"/></radialGradient>\n<linearGradient id=\"juvenile-wing\" x1=\"0\" x2=\"1\" y1=\"0\" y2=\"1\"><stop stop-color=\"#86d7eb\"/><stop offset=\".48\" stop-color=\"#49b3db\"/><stop offset=\"1\" stop-color=\"#2578b5\"/></linearGradient>\n<linearGradient id=\"juvenile-feather\" x1=\"0\" x2=\"1\" y1=\"0\" y2=\"1\"><stop stop-color=\"#67cae6\"/><stop offset=\"1\" stop-color=\"#267ebc\"/></linearGradient>\n<linearGradient id=\"juvenile-bill\" x1=\"0\" x2=\"0\" y1=\"0\" y2=\"1\"><stop stop-color=\"#69aedd\"/><stop offset=\".55\" stop-color=\"#447aa7\"/><stop offset=\"1\" stop-color=\"#2d577c\"/></linearGradient>\n<radialGradient id=\"juvenile-iris\" cx=\".35\" cy=\".22\"><stop stop-color=\"#365876\"/><stop offset=\".7\" stop-color=\"#183b58\"/><stop offset=\"1\" stop-color=\"#122c45\"/></radialGradient>\n</defs><g class=\"young-body\">\n<g class=\"young-tail\"><path fill=\"#2780b6\" d=\"M43 91c-7 5-13 12-21 15 6 2 14 1 21-2 7-3 11-7 13-11Z\"/><path fill=\"#57badd\" d=\"M44 94c-7 6-12 10-17 12 5 1 13-2 19-5 3-2 4-5-2-7Z\"/></g>\n<g class=\"young-feet\"><path fill=\"#356786\" d=\"M53 106c0 3-1 5-3 6-5 0-8 2-9 4 3 2 9 2 15 0l4-10Zm19 0c0 3 0 5-2 6 4 0 8 1 10 4-3 2-8 2-14 0l-2-10Z\"/><path fill=\"#7296ad\" opacity=\".5\" d=\"M43 115q5-2 10-1m18 0q4-1 7 1\" stroke=\"#7296ad\" stroke-width=\"1\" fill=\"none\" stroke-linecap=\"round\"/></g>\n<path fill=\"url(#juvenile-back)\" d=\"M49 53c-12 4-22 17-23 31-2 15 8 28 26 31 17 3 36-4 43-20 8-19-1-36-18-41-10-3-19-4-28-1Z\"/>\n<path fill=\"url(#juvenile-belly)\" d=\"M67 57c-17 0-29 12-32 27-3 15 4 26 18 29 15 4 32-2 40-16 9-17 3-32-11-38-5-2-10-2-15-2Z\"/>\n<path fill=\"#d8e5ea\" opacity=\".58\" d=\"M39 94c3 11 13 16 22 17-11 0-20-4-22-11Z\"/><path fill=\"#fff\" opacity=\".55\" d=\"M60 68c-7 3-11 7-13 14 5-5 9-7 14-9 3-1 2-6-1-5Z\"/>\n<g class=\"young-wing\"><path fill=\"#287cb0\" d=\"M56 66c-8-5-17-2-25 5-7 6-11 15-16 24-3 6-2 10 3 10 6-1 14-4 21-8 13-7 23-18 22-26-1-3-2-4-5-5Z\"/><path fill=\"url(#juvenile-wing)\" d=\"M57 66c-11-4-24 5-31 15-6 8-10 17-10 21 4 2 14-5 20-9-1 6-6 10-6 11 7 0 18-7 24-14 7-8 11-20 3-24Z\"/><path fill=\"#86d6eb\" opacity=\".62\" d=\"M50 68c-10 1-20 10-25 19-1 2 0 3 2 3 8-4 17-12 24-18 3-3 3-4-1-4Z\"/><path fill=\"url(#juvenile-feather)\" d=\"M55 79c-4 8-12 16-23 22 8-1 16-6 22-13 5-5 4-10 1-9Z\"/><path fill=\"#b1e2ed\" opacity=\".46\" d=\"M42 75q-4 5-10 8 4-5 10-8Z\"/></g>\n<g class=\"young-head\"><path fill=\"url(#juvenile-head)\" d=\"M49 24c-3-5-6-7-10-8 6-2 13 0 18 4 0-4 3-8 8-10 1 4 1 8 0 10 9-1 20 3 27 9 10 8 15 21 11 34-4 13-16 23-32 25-20 2-35-7-41-22-6-14 2-32 19-42Z\"/>\n<path fill=\"#9cddeb\" opacity=\".58\" d=\"M47 29c-5-1-9-4-13-3 3 5 7 8 13 9 5 0 8-4 0-6Z\"/><path fill=\"#76c6e5\" opacity=\".65\" d=\"M60 22c11-4 25 3 31 9-8-3-16-5-23-4-5 1-11-3-8-5Z\"/>\n<path fill=\"#fff\" opacity=\".76\" d=\"M46 40c-5 4-8 9-9 14 4-4 8-8 11-10 3-3 1-7-2-4Z\"/>\n<path fill=\"url(#juvenile-belly)\" d=\"M56 49c3-9 12-15 22-15 9 0 17 6 19 14 0 8-1 18-8 26-9 10-23 12-34 5-8-4-12-12-12-20 3-5 8-8 13-10Z\"/>\n<path fill=\"#d6e7ed\" opacity=\".48\" d=\"M51 68c7 6 16 7 24 5-3 5-11 7-18 3-4-2-5-5-6-8Z\"/>\n<path fill=\"#fdfefe\" d=\"M77 42c2-5 7-8 12-6 6 2 7 9 5 15-2 5-7 7-12 5-6-2-8-8-5-14Z\"/>\n<ellipse cx=\"86\" cy=\"46\" rx=\"6.2\" ry=\"7.9\" fill=\"url(#juvenile-iris)\"/>\n<ellipse cx=\"88\" cy=\"43\" rx=\"2.3\" ry=\"3.1\" fill=\"#fff\"/><circle cx=\"83.5\" cy=\"49\" r=\"1.2\" fill=\"#76a1c0\"/>\n<g class=\"young-lid\"><ellipse cx=\"86\" cy=\"46\" rx=\"7\" ry=\"8.6\" fill=\"#d6edf4\"/><path d=\"M80 47q6 5 12-1\" stroke=\"#274a65\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\"/></g>\n<path d=\"M76 36q5-4 11-3\" fill=\"none\" stroke=\"#367fa9\" stroke-width=\"1.7\" stroke-linecap=\"round\" opacity=\".66\"/>\n<path fill=\"#e5bb72\" d=\"M97 54c4 1 8 0 12-1-2 4-6 6-12 5Z\"/>\n<path fill=\"url(#juvenile-bill)\" d=\"M94 49c5-2 11-2 15 0 2 1 3 3 1 4-4 3-11 4-16 2-3-1-3-4 0-6Z\"/>\n<path d=\"M98 53q6 1 10-1\" fill=\"none\" stroke=\"#355c79\" stroke-width=\".9\" stroke-linecap=\"round\"/>\n<path fill=\"#fff\" opacity=\".75\" d=\"M62 64c4-2 7-2 10 0-3 3-7 3-10 1Z\"/>\n</g></g></svg>".replace(/(id="|url\(#)juvenile-/g,'$1'+id)}
function streakArt(stage){
 if(stage.key==='young')return streakYoungArt();
 if(stage.key==='rare')return '<img class="streak-rare-art" src="logo.png" alt="" draggable="false" aria-hidden="true">';
 const shell='<path fill="#f9e9bb" d="M16 3C9 3 5 14 5 21a11 11 0 0022 0C27 14 23 3 16 3Z"/><path fill="#edc77c" d="M23 9c2 4 4 8 4 12a11 11 0 01-17 9c7 1 14-3 14-10 0-4-1-8-1-11Z"/><ellipse cx="11" cy="12" rx="2" ry="3" fill="#fff7de"/>';
 if(stage.key==='idle'||stage.key==='egg')return '<svg class="streak-art streak-'+stage.key+'" viewBox="0 0 32 36" aria-hidden="true">'+shell+'</svg>';
 const bird='<path fill="#1a66b1" d="M13 5 7 2l2 6-5 1 6 4c-3 3-4 7-2 11 3 5 9 7 15 3 5-4 3-11 1-15l7-1-7-4C22 2 17 2 13 5Z"/><path fill="#f5f6f7" d="M12 18c0-6 6-8 9-4s6 9 0 13c-5 3-10 0-9-9Z"/><path fill="#39aeea" d="M10 15c5-4 8-4 9 1s-4 9-9 9l3-4-6 1Z"/><path fill="#154a85" d="M23 10l9 1-8 3Z"/><circle cx="19" cy="9" r="3.8" fill="#fff"/><circle cx="20" cy="9" r="2.2" fill="#173858"/><circle cx="21" cy="8" r=".7" fill="#fff"/>';
 if(stage.key==='hatch')return '<svg class="streak-art" viewBox="0 0 34 36" aria-hidden="true"><g transform="translate(1 0) scale(.92)">'+bird+'</g><path fill="#f9e9bb" d="m5 23 6 2 4-3 4 3 4-3 6 1v4c0 7-5 9-12 9S5 32 5 26Z"/><path fill="#edc77c" d="M7 30c5 5 15 4 20-1-1 5-4 7-10 7-5 0-8-2-10-6Z"/></svg>';
 return '<svg class="streak-art" viewBox="0 0 35 36" aria-hidden="true"><g transform="translate(1 2)">'+bird+'<path fill="#1b4d81" d="m13 27-2 4 7 1-2-2 1-3m4 0-1 4 7 1-3-3 1-3Z"/></g></svg>';
}
function streakFlame(){return '<svg class="streak-flame" viewBox="0 0 24 30" aria-hidden="true"><path fill="currentColor" d="M13 1c3 6 0 8 3 11 2-2 2-3 3-5 5 6 6 13 2 18-4 5-15 5-19-2C-1 17 3 10 7 6c-1 5 1 6 2 7 3-4 4-7 4-12Z"/><path fill="#fff" opacity=".65" d="M12 15c2 3 5 5 4 8-1 4-7 4-8 0-1-3 2-5 4-8Z"/></svg>'}
function attendanceStreakBadge(){
 const result=attendanceStreak(),n=result.count,stage=streakStage(n),prev=document.querySelector('.topbar [data-streak-count]');
 const animate=n>0&&(!prev||prev.dataset.streakCount!==String(n));
 const title=streakText('Attendance Streak','Sunod-sunod na pagpasok');
 return '<button type="button" class="streak-badge topbar-streak streak-'+stage.key+(animate?' streak-appear':'')+'" data-action="attendanceStreak" data-streak-count="'+n+'" aria-label="'+safe(title+': '+streakCountText(n)+', '+streakName(stage))+'" title="'+safe(title+': '+streakCountText(n))+'" aria-haspopup="dialog"><span class="streak-badge-art">'+streakArt(stage)+'</span><span class="streak-compact-count"><strong>'+n+' '+streakFlame()+'</strong><small>'+safe(streakText(n===1?'day':'days','araw'))+'</small></span></button>';
}
function renderAttendanceStreakAccessory(){
 if(streakRewardReady)scheduleStreakReward();
 const existing=document.querySelector('.topbar .topbar-streak'),host=document.querySelector('.topbar .top-right');
 if(screen!=='overview'||!host){existing?.remove();return}
 const count=attendanceStreak().count,language=uiLanguage();
 if(existing?.dataset.streakCount===String(count)&&existing.dataset.streakLanguage===language)return;
 const template=document.createElement('template');template.innerHTML=attendanceStreakBadge();
 const button=template.content.firstElementChild;button.dataset.streakLanguage=language;
 if(existing)existing.replaceWith(button);else host.insertBefore(button,by('inboxButton'));
}
function openAttendanceStreak(){
 const r=attendanceStreak(),n=r.count,stage=streakStage(n),next=STREAK_STAGES.find(x=>x.at>n),t=streakText;
 const priorEligible=entries().some(e=>e.date<today()&&scheduleForDate(e.date)>0&&calculate(e).minutes>0);
 const msg=!r.ready?t('Set your approved start date and work schedule to begin.','Itakda ang aprubadong simula at iskedyul upang magsimula.'):r.future?t('Your streak starts on or after your approved first day.','Magsisimula ang sunod-sunod na pagpasok sa aprubadong unang araw o pagkatapos nito.'):r.count?t('Each counted day has saved, positive credited attendance.','Bawat binilang na araw ay may na-save at positibong kinilalang oras.'):priorEligible?t('Your previous streak ended after a scheduled workday with no credited attendance. Your total hours are retained.','Naputol ang dating sunod-sunod na pagpasok dahil sa naka-iskedyul na araw na walang kinilalang oras. Mananatili ang kabuuang oras.'):total(entries())>0?t('Your hours are retained. The current streak counts only eligible scheduled days.','Mananatili ang iyong oras. Mga kwalipikadong naka-iskedyul na araw lamang ang binibilang sa streak.'):t('Save your first eligible day of credited attendance.','I-save ang unang karapat-dapat na araw na may kinilalang oras.');
 const nextLine=next?t('Next: '+streakName(next)+' at '+streakCountText(next.at),'Susunod: '+streakName(next)+' sa '+streakCountText(next.at)):t('Highest evolution unlocked. Keep showing up!','Naabot na ang pinakamataas na yugto. Ipagpatuloy ang pagpasok!');
 const slides=STREAK_STAGES.slice(1),start=Math.max(0,slides.findIndex(x=>x.key===stage.key));
 const milestones=slides.map((x,i)=>{const unlocked=n>=x.at,label=streakName(x)+', '+streakCountText(x.at)+', '+t(unlocked?'Unlocked':'Locked',unlocked?'Naabot':'Hindi pa');return '<article class="streak-milestone streak-'+x.key+(unlocked?' unlocked':'')+'" role="group" aria-roledescription="'+safe(t('slide','slide'))+'" aria-label="'+safe(label)+'" data-streak-slide="'+i+'"><span class="streak-milestone-art">'+streakArt(x)+'</span><div><strong>'+safe(streakName(x))+'</strong><small>'+safe(streakCountText(x.at))+'</small></div><span class="streak-milestone-state">'+safe(t(unlocked?'Unlocked':'Locked',unlocked?'Naabot':'Hindi pa'))+'</span></article>'}).join('');
 const dots=slides.map((x,i)=>'<button type="button" class="streak-carousel-dot" data-streak-dot="'+i+'" aria-label="'+safe(streakName(x)+' · '+streakCountText(x.at))+'" aria-pressed="'+String(i===start)+'"><span aria-hidden="true"></span></button>').join('');
 const carousel='<div class="streak-milestones streak-carousel"><div class="streak-carousel-track" tabindex="0" role="region" aria-label="'+safe(t('Swipe through attendance milestones','I-swipe ang mga milestone ng pagpasok'))+'">'+milestones+'</div><div class="streak-carousel-dots" role="group" aria-label="'+safe(t('Choose a milestone','Pumili ng milestone'))+'">'+dots+'</div><span class="assistant-sr-only" data-streak-carousel-status aria-live="polite"></span></div>';

 showDialog('<section class="streak-dialog"><div class="dialog-head"><div><h2>'+safe(t('Attendance Streak','Sunod-sunod na pagpasok'))+'</h2><small>'+safe(t('Your personal milestone','Iyong personal na milestone'))+'</small></div><button type="button" class="icon" data-action="close" aria-label="'+safe(t('Close','Isara'))+'">'+ico('x')+'</button></div><div class="streak-detail-hero streak-'+stage.key+'"><span class="streak-detail-art">'+streakArt(stage)+'</span><div><span class="streak-detail-count">'+n+' '+streakFlame()+'</span><strong>'+safe(t('Consecutive Workdays','Sunod-sunod na araw ng trabaho'))+'</strong><small>'+safe(streakName(stage))+'</small></div></div><p class="streak-detail-msg">'+safe(msg)+'</p>'+(r.first?'<small class="streak-date-range">'+safe(displayDate(r.first)+(r.first!==r.last?' – '+displayDate(r.last):''))+'</small>':'')+'<div class="streak-next">'+safe(nextLine)+'</div>'+carousel+'<details class="streak-rules"><summary>'+safe(t('How the streak works','Paano binibilang'))+'</summary><p>'+safe(t('Only saved, credited attendance on approved workdays counts, once per date. Unscheduled days (including weekends), non-working holidays, local exemptions and saved days off do not break it. A past scheduled day with no credited attendance breaks the streak; today stays open until the day ends. Corrections recalculate it. This playful milestone never changes your hours, records or forecast.','Binibilang lamang ang na-save at kinilalang pagpasok sa aprubadong araw ng trabaho, isang beses bawat petsa. Hindi ito pinuputol ng araw na walang iskedyul (kasama ang weekend), holiday na walang pasok, lokal na exemption o na-save na day off. Napuputol ito kung walang kinilalang oras sa nakaraang naka-iskedyul na araw; bukas pa ang araw ngayon hanggang matapos ito. Muling binibilang kapag may pagwawasto. Hindi nito binabago ang oras, tala o tantiya.'))+'</p></details></section>');
 initStreakCarousel(start);

}
// Local view selection only: the earned stage, credit, and milestone watermark are never changed.
function initStreakCarousel(initial){
 const dialog=by('dialog'),root=dialog?.querySelector('.streak-carousel'),track=root?.querySelector('.streak-carousel-track');if(!track)return;
 const cards=[...track.querySelectorAll('[data-streak-slide]')],dots=[...root.querySelectorAll('[data-streak-dot]')],status=root.querySelector('[data-streak-carousel-status]');
 if(!cards.length)return;
 let current=-1,frame=0,width=track.clientWidth;
 const offset=i=>Math.max(0,Math.min(track.scrollWidth-track.clientWidth,cards[i].offsetLeft-cards[0].offsetLeft));
 const sync=i=>{if(current===i)return;current=i;root.dataset.current=String(i);cards.forEach((c,k)=>{c.classList.toggle('is-active',k===i);c.setAttribute('aria-hidden',String(k!==i))});dots.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));status.textContent=cards[i].getAttribute('aria-label')};
 const move=(i,animate=true)=>{i=Math.max(0,Math.min(cards.length-1,i));track.scrollTo({left:offset(i),behavior:animate&&!SILAY_MOTION.matches?'smooth':'instant'});if(!animate||SILAY_MOTION.matches)sync(i)};
 track.addEventListener('scroll',()=>{if(frame)return;frame=requestAnimationFrame(()=>{frame=0;if(!track.isConnected)return;let nearest=0;for(let i=1;i<cards.length;i++)if(Math.abs(offset(i)-track.scrollLeft)<Math.abs(offset(nearest)-track.scrollLeft))nearest=i;sync(nearest)})},{passive:true});
 dots.forEach((b,i)=>b.addEventListener('click',()=>move(i)));
 root.addEventListener('keydown',ev=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(ev.key))return;ev.preventDefault();const focused=dots.indexOf(document.activeElement),origin=focused>=0?focused:current,i=Math.max(0,Math.min(cards.length-1,ev.key==='Home'?0:ev.key==='End'?cards.length-1:origin+(ev.key==='ArrowLeft'?-1:1)));move(i);if(focused>=0)dots[i].focus({preventScroll:true})});
 let ro=null;const cleanup=()=>{if(frame)cancelAnimationFrame(frame);ro?.disconnect();dialog.removeEventListener('close',cleanup)};
 if(typeof ResizeObserver==='function'){ro=new ResizeObserver(()=>{if(!track.isConnected){cleanup();return}if(track.clientWidth>0&&track.clientWidth!==width){width=track.clientWidth;move(Math.max(0,current),false)}});ro.observe(track)}
 dialog.addEventListener('close',cleanup,{once:true});move(initial,false);
}
// Independent per-install achievement watermark; never modifies attendance or forecast.
const STREAK_REWARD_KEY=KEY+'-streak-achievements-v1';
var streakRewardReady=false;
let streakRewardPending=0,streakRewardTimer=0,streakRewardSerial=0;
const streakMilestoneAt=n=>streakStage(n).at;
function readStreakRewardMark(){
 try{const raw=localStorage.getItem(STREAK_REWARD_KEY);if(raw===null)return null;const n=Number(raw);return [0,1,5,10,30].includes(n)?n:null}catch{return null}
}
function writeStreakRewardMark(n){
 try{const current=readStreakRewardMark();const next=Math.max(current??0,n);
  if(current!==next)localStorage.setItem(STREAK_REWARD_KEY,String(next));
  return readStreakRewardMark()===next;
 }catch{return false}
}
function initializeStreakRewards(){
 if(DEMO||state.demo===true)return;
 // Existing records are a silent baseline, never a retrospective reward.
 try{writeStreakRewardMark(streakMilestoneAt(attendanceStreak().count));streakRewardReady=true}catch{streakRewardReady=false}
}
function settleStreakReward(previousSnapshot,eligibleNewCredit){
 if(!streakRewardReady||DEMO||state.demo===true)return;
 try{
  const after=streakMilestoneAt(attendanceStreak().count);
  let before=0;
  if(eligibleNewCredit){const prior=JSON.parse(previousSnapshot);before=streakMilestoneAt(attendanceStreak(today(),prior.profile,prior.entries).count)}
  const baseline=Math.max(readStreakRewardMark()??before,before);
  // Restore, schedule edits, corrections and ordinary saves may establish a quiet baseline.
  if(!writeStreakRewardMark(Math.max(after,baseline)))return;
  if(eligibleNewCredit&&after>baseline){streakRewardPending=Math.max(streakRewardPending,after);scheduleStreakReward()}
 }catch{} // Reward is best-effort; never interfere with committed records.
}
function scheduleStreakReward(){
 if(!streakRewardPending||streakRewardTimer)return;
 streakRewardTimer=setTimeout(()=>{streakRewardTimer=0;tryShowStreakReward()},160);
}
function tryShowStreakReward(){
 if(!streakRewardPending||!['daily','overview'].includes(screen)||document.hidden||document.querySelector('dialog[open]')||document.activeElement?.matches('input,textarea,select,[contenteditable="true"]'))return;
 if(streakMilestoneAt(attendanceStreak().count)<streakRewardPending){streakRewardPending=0;return}
 const stage=STREAK_STAGES.find(x=>x.at===streakRewardPending);
 if(!stage)return;
 streakRewardPending=0;
 showStreakReward(stage);
}
// Close is a capture listener because native dialog close does not bubble.
document.addEventListener('close',scheduleStreakReward,true);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)scheduleStreakReward()});
document.addEventListener('focusout',scheduleStreakReward);
function rewardSvgGroup(cls){const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class',cls);return g}
function showStreakReward(stage){
 const n=stage.at,index=STREAK_STAGES.indexOf(stage),t=streakText;
 const notes={
  egg:t('Your first eligible credited workday starts the journey.','Nagsisimula ang paglalakbay sa unang araw ng trabahong may kinilalang oras.'),
  hatch:t('Five consecutive eligible workdays. A little kingfisher has hatched.','Limang sunod-sunod na karapat-dapat na araw. Napisa na ang munting kingfisher.'),
  young:t('Ten consecutive eligible workdays. Your kingfisher is learning to fly.','Sampung sunod-sunod na karapat-dapat na araw. Natututong lumipad ang iyong kingfisher.'),
  rare:t('Thirty consecutive eligible workdays. The highest evolution is unlocked.','Tatlumpung sunod-sunod na karapat-dapat na araw. Naabot na ang pinakamataas na yugto.')
 };
 const art=n===30?silayRig('reward',false):streakArt(stage);
 const steps=STREAK_STAGES.slice(1).map(x=>'<div class="reward-step '+(x.at<=n?'done ':'')+(x.at===n?'current':'')+'">'+streakArt(x)+'<small>'+safe(streakCountText(x.at))+'</small></div>').join('');
 showDialog('<section class="streak-reward" data-stage="'+stage.key+'" aria-labelledby="streakRewardTitle"><span class="reward-kicker">'+safe(t('ATTENDANCE STREAK','SUNOD-SUNOD NA PAGPASOK'))+'</span><h2 id="streakRewardTitle">'+safe(t('Milestone unlocked!','Naabot ang milestone!'))+'</h2><p class="reward-sub">'+safe(t('A new chapter for your kingfisher.','Bagong yugto para sa iyong kingfisher.'))+'</p><div class="reward-artwell" aria-hidden="true"><div class="reward-particles"></div><div class="reward-stage-art">'+art+'</div></div><strong class="reward-name">'+safe(streakName(stage))+'</strong><span class="reward-day">'+safe(streakCountText(n))+' '+streakFlame()+'</span><p class="reward-note">'+safe(notes[stage.key])+'</p><div class="reward-progress" aria-label="'+safe(t('Milestones','Mga milestone'))+'">'+steps+'</div><small class="reward-bottom">'+index+' '+safe(t('of 4 milestones','sa 4 na milestone'))+' · Tanaw</small><button type="button" class="btn reward-continue" data-action="close">'+safe(t('Continue','Magpatuloy'))+'</button></section>');
 const root=by('dialogContent').querySelector('.streak-reward'),svg=root?.querySelector('.reward-stage-art>svg');
 if(!root||!svg)return;
 const ns='http://www.w3.org/2000/svg';
 const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(n===1){
  svg.classList.add('main-egg');
  if(motion){const crack=document.createElementNS(ns,'path');crack.setAttribute('d','M9 17l5-2 3 3 4-3 3 3');crack.setAttribute('class','egg-crack');crack.setAttribute('stroke','#bc8d45');svg.append(crack)}
 }else if(n===5&&motion){
  const orig=svg.querySelector('g'),bird=rewardSvgGroup('hatch-bird');orig.before(bird);bird.append(orig);
  const paths=[...svg.children].filter(x=>x.tagName==='path'),bottom=rewardSvgGroup('hatch-shell-bottom');
  paths[0].before(bottom);paths.forEach(x=>bottom.append(x));
  const tmp=document.createElement('template');tmp.innerHTML=streakArt(streakStage(1));const egg=tmp.content.firstElementChild,defs=document.createElementNS(ns,'defs'),clip=document.createElementNS(ns,'clipPath'),path=document.createElementNS(ns,'path'),id='streak-shell-'+(++streakRewardSerial);
  clip.id=id;path.setAttribute('d','M0 0H34V20L28 23 23 20 19 23 15 20 10 23 5 20 0 23Z');clip.append(path);defs.append(clip);svg.prepend(defs);
  const top=rewardSvgGroup('hatch-shell-top'),inner=rewardSvgGroup('');inner.setAttribute('clip-path','url(#'+id+')');[...egg.children].forEach(x=>inner.append(x));top.append(inner);svg.append(top);
 }else if(n===30&&motion){
  svg.classList.add('silay-tap-play','silay-flight');
  setTimeout(()=>{svg.classList.remove('silay-flight','silay-tap-play')},2850);
 }
 if(motion){
  const particles=root.querySelector('.reward-particles'),num=n===30?12:n===5?6:4,colors=n===30?['#1db679','#4bc68d','#d2af40','#2d91db']:n===5?['#dba860','#f2bc76','#fff0d0']:n===10?['#39a0dd','#9bcfe9','#d3ebff']:['#dfbd6a','#f1d28a'];
  for(let i=0;i<num;i++){const a=i/num*Math.PI*2,r=74+i%3*9,dx=Math.cos(a)*r,dy=Math.sin(a)*r,el=document.createElement('i');el.className='reward-particle';for(const [k,v] of Object.entries({'--c':colors[i%colors.length],'--dx':dx+'px','--dy':dy+'px','--endx':dx*1.16+'px','--endy':dy*1.16+20+'px','--rot':i*35+40+'deg'}))el.style.setProperty(k,v);particles.append(el)}
 }
 root.querySelector('.reward-continue')?.focus({preventScroll:true});
}

function overview(){let mins=total(),pct=roundPct(mins),remain=Math.max(0,GOAL-mins),days=entries().filter(e=>calculate(e).minutes>0),ws=weeks().filter(w=>w.es.length),pending=ws.filter(w=>!w.review.signed).length,abs=entries().filter(e=>e.status==='Absent').length;
const recent=entries().slice(-4).reverse();return heading(tr("Dashboard"),tr("Your 486-hour internship, one day at a time."),silayButton('dashboard-silay'+(main().querySelector('.dashboard-silay')?'':' is-greeting'),'dashboard',!main().querySelector('.dashboard-silay')))+startBanner()+'<section class="card hero dashboard-static-progress"'+(uiLanguage()==="fil"?"><div><div class=\"eyebrow\">Progreso ng Internship</div><div class=\"value\"><span class=\"hero-completed\"><span data-progress-value data-minutes=\"":"><div><div class=\"eyebrow\">Internship Progress</div><div class=\"value\"><span class=\"hero-completed\"><span data-progress-value data-minutes=\"")+mins+'">'+String(Math.floor(Math.max(0,Math.round(mins))/60))+'</span><span class="hero-unit">h</span><span class="hero-unit" data-progress-minute'+(mins%60?'':' hidden')+'>'+mins%60+'m</span></span><small>/ 486 <span class="hour-unit">h</span></small></div><p class="muted">'+safe(tr(remain?'Total credited hours':'Target reached. Complete your signed reports and portfolio.'))+'</p>'+'</div><div class="ring" style="--p:'+pct+'%"><div><b>'+pct+(uiLanguage()==="fil"?"%</b><small>kumpleto</small></div></div></section>":"%</b><small>complete</small></div></div></section>")+(uiLanguage()==="fil"?"<div class=\"metrics summary-carousel\" role=\"region\" aria-label=\"Mga buod ng internship\" tabindex=\"0\">":"<div class=\"metrics summary-carousel\" role=\"region\" aria-label=\"Internship summary cards\" tabindex=\"0\">")+metric('Remaining',hr(remain),'Training hours','clock','daily').replace('<strong>','<strong data-progress-remain>')+metric('Worked days',days.length,abs+tr(" absences"),'calendar','attendance')+metric('Reports',pending,'Awaiting sign-off','clipboard','weekly')+'</div>'+completionCard()+'<div class="stack">'+weeklyChart()+'</div><section class="card stack">'+section(tr("Recent Activity"),tr("Latest recorded days"),(uiLanguage()==="fil"?"<button class=\"action-link\" data-screen=\"daily\">Tingnan lahat</button>":"<button class=\"action-link\" data-screen=\"daily\">View All</button>"))+(recent.length?recent.map(recentRow).join(''):empty(tr("No entries yet"),tr("Your attendance and accomplishments will appear here.")))+'</section>'}
// Independent, compact pagination for potentially long lists. Totals and exports use full data.
const listPageState=Object.create(null),LIST_PAGE_KEY=KEY+'-list-pages';
try{const saved=JSON.parse(sessionStorage.getItem(LIST_PAGE_KEY)||'{}');for(const [k,v] of Object.entries(saved).slice(-200)){if(/^[a-z-]+(?::[0-9-]*)?$/.test(k)&&Number.isInteger(v)&&v>1)listPageState[k]=v}}catch{}
function saveListPages(){try{sessionStorage.setItem(LIST_PAGE_KEY,JSON.stringify(Object.fromEntries(Object.entries(listPageState).filter(([,v])=>v>1).slice(-200))))}catch{}}
function listPage(items,key,size=8){
 const pages=Math.max(1,Math.ceil(items.length/size)),current=Math.max(1,Math.min(listPageState[key]||1,pages)),start=(current-1)*size;
 listPageState[key]=current;return {items:items.slice(start,start+size),key,pages,current,start,total:items.length,size};
}
function listPager(p,label){
 if(p.pages<=1)return '';
 const arrow=(which,target,disabled)=>'<button type="button" data-action="listPage" data-id="'+safe(p.key+'|'+target)+'" aria-label="'+which+tr(" page, ")+safe(label)+'" title="'+which+' page" '+(disabled?'disabled':'')+'>'+ (which==='Previous'?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>':ico('chevron'))+'</button>';
 return '<div class="pagination list-pagination no-print" data-page-key="'+safe(p.key)+(uiLanguage()==="fil"?"\"><small class=\"pagination-count\">Ipinapakita ":"\"><small class=\"pagination-count\">Showing ")+(p.start+1)+'–'+Math.min(p.start+p.size,p.total)+tr(" of ")+p.total+'</small><div class="pagination-control" role="group" aria-label="'+safe(label)+' pages">'+arrow('Previous',p.current-1,p.current===1)+'<span class="page-position" aria-live="polite" aria-label="Page '+p.current+tr(" of ")+p.pages+'">'+p.current+' / '+p.pages+'</span>'+arrow('Next',p.current+1,p.current===p.pages)+'</div></div>';
}
function changeListPage(id){
 const [key,raw]=String(id).split('|'),target=Number(raw);
 if(!/^[a-z-]+(?::[0-9-]*)?$/.test(key)||!Number.isInteger(target)||target<1)return;
 listPageState[key]=target;saveListPages();
 if(key==='record-history'){openRecordHistory();return}
 if(key.startsWith('manage:')){
  const dialog=by('dialog'),oldPager=dialog?.querySelector('.log-manager .list-pagination'),oldTop=oldPager?.getBoundingClientRect().top;
  manageLogs(key.slice(7));const pager=dialog?.querySelector('.log-manager .list-pagination');
  const clicked=pager?.querySelector('[data-id="'+key+'|'+target+'"]');
  (clicked&&!clicked.disabled?clicked:pager?.querySelector('button:not(:disabled)'))?.focus({preventScroll:true});
  if(pager&&Number.isFinite(oldTop)){
   const align=()=>{if(!pager.isConnected||!dialog.open)return;const y=dialog.scrollTop+pager.getBoundingClientRect().top-oldTop;dialog.scrollTop=Math.max(0,Math.min(dialog.scrollHeight-dialog.clientHeight,y))};align();requestAnimationFrame(align);
  }
  return
 }
 if(key==='drive-files'){if(typeof TrackerDriveUI!=='undefined')TrackerDriveUI.showBackupFiles();return}
 // Keep every review input mounted: paging must never discard an unfinished score.
 if(key.startsWith('rating:')){
  const group=[...document.querySelectorAll('[data-rating-page-key]')].find(e=>e.dataset.ratingPageKey===key);if(!group)return;
  const rows=[...group.querySelectorAll('.rating-activity')],p=listPage(rows,key,8);rows.forEach((row,i)=>row.hidden=i<p.start||i>=p.start+p.size);
  group.querySelector('.rating-page-controls').innerHTML=listPager(p,'Activity Ratings');group.querySelector('.rating-page-controls button:not(:disabled)')?.focus({preventScroll:true});return;
 }
 const opened=[...document.querySelectorAll('details[data-page-details][open]')].map(e=>e.dataset.pageDetails);
 render();
 for(const details of document.querySelectorAll('details[data-page-details]'))if(opened.includes(details.dataset.pageDetails)||details.dataset.pageDetails===key)details.open=true;
 const block=[...document.querySelectorAll('[data-list-section]')].find(e=>e.dataset.listSection===key);
 block?.scrollIntoView({block:'start',behavior:'instant'});
 const controls=[...document.querySelectorAll('.list-pagination')].find(e=>e.dataset.pageKey===key);
 controls?.querySelector('button:not(:disabled)')?.focus({preventScroll:true});
}
function excludedEntriesCard(){
 const es=excludedEntries();if(!es.length)return '';const p=listPage(es,tr("excluded"),8);
 return (uiLanguage()==="fil"?"<details class=\"card excluded-entries no-print\" data-page-details=\"excluded\" data-list-section=\"excluded\"><summary><span><strong>Bago ang OJT · Hindi Kasamang Tala</strong><small>":"<details class=\"card excluded-entries no-print\" data-page-details=\"excluded\" data-list-section=\"excluded\"><summary><span><strong>Before OJT · Excluded Records</strong><small>")+es.length+tr(" saved ")+(es.length===1?'record':'records')+' · '+hr(total(es))+(uiLanguage()==="fil"?" hindi nabilang</small></span>":" not credited</small></span>")+disclosureState()+(uiLanguage()==="fil"?"</summary><p class=\"muted\">Labas sa aprubadong panahon ng internship ang mga petsang ito. Nananatili ang mga tala sa backup at hindi binibilang sa progreso, pagpasok, o mga ulat. Itama ang aprubadong petsa ng pagsisimula kung aktuwal na tala ng OJT ang mga ito. Burahin ang mga halimbawang tala kung hindi na kailangan.</p>":"</summary><p class=\"muted\">These dates are outside your approved internship period. They are kept in your backup and are not counted in progress, attendance or reports. Correct the approved start date if they were actual OJT records; delete individual practice entries if you no longer need them.</p>")+p.items.map(e=>'<div class="row excluded-entry"><span class="r-icon tone-clock">'+ico('clock')+'</span><div class="row-body"><strong>'+safe(dateLabel(e.date))+'</strong><small>'+safe(e.status)+' · '+hr(calculate(e).minutes)+(uiLanguage()==="fil"?" hindi kasama</small><small>":" excluded</small><small>")+safe(e.notes||tr("No activity notes"))+'</small></div>'+recordRemoveButton(e.date)+'</div>').join('')+listPager(p,tr("Excluded records"))+'</details>';
}
function openDailyDate(date){if(!validDate(date))return;filter=date;statusFilter='All';page=1;navigate('daily')}
function defaultEntryDate(){return validDate(filter)&&filter<=today()&&(!state.profile.start||filter>=state.profile.start)?filter:today()}
function exactDuration(minutes){const m=Math.max(0,Math.round(minutes));return Math.floor(m/60)+' h'+(m%60?' '+(m%60)+' m':'')}
function workLogShiftLabel(log){
 const am=!!(log?.amIn&&log?.amOut),pm=!!(log?.pmIn&&log?.pmOut);
 return am&&pm?'Both Sessions':am?'Morning':pm?'Afternoon':'No Session Recorded';
}
function workLogShiftTimes(log){
 return ['am','pm'].filter(k=>log?.[k+'In']&&log?.[k+'Out']).map(k=>showTime(log[k+'In'])+'–'+showTime(log[k+'Out'])).join(' · ');
}
function workLogShiftLine(log){
 const times=workLogShiftTimes(log);return '<span class="work-log-shift"><strong>'+safe(tr(workLogShiftLabel(log)))+'</strong>'+(times?'<small>'+safe(times)+'</small>':'')+'</span>';
}
function dailyNoteMarkup(notes,detail=null){const text=String(notes||'').trim();if(!text&&!detail)return '';const normalized=text.replace(/\s+/g,' '),long=detail!==null||text.length>140||text.split(/\r?\n/).length>3;const full=detail||'<div class="daily-note daily-note-complete">'+safe(String(notes)).replace(/\n/g,'<br>')+'</div>';if(!long)return full;const preview=Array.from(normalized).slice(0,140).join('')+(Array.from(normalized).length>140?'…':'');return '<details class="daily-note-disclosure"><summary><span class="daily-note-preview">'+safe(preview||tr("Work logs"))+(uiLanguage()==="fil"?"</span><span class=\"daily-note-toggle\"><span class=\"daily-more-label\">Tingnan Pa</span><span class=\"daily-less-label\">Itago</span>":"</span><span class=\"daily-note-toggle\"><span class=\"daily-more-label\">See More</span><span class=\"daily-less-label\">See Less</span>")+ico('chevron')+'</span></summary>'+full+'</details>'}

function dailyEntryNote(e){
 if(e.status!=='Present')return dailyNoteMarkup(e.notes);
 const logs=logsOf(e);
 return '<div class="work-log-notes">'+logs.map(l=>'<section class="daily-shift-note">'+workLogShiftLine(l)+(dailyNoteMarkup(l.notes)||(uiLanguage()==="fil"?"<p class=\"muted daily-note\">Walang naitalang nagawa.</p>":"<p class=\"muted daily-note\">No accomplishment recorded.</p>"))+'</section>').join('')+'</div>';
}
function attendanceHourBreakdown(e){
 const t=assistantChatText,actual=actualHours(e),excluded=excessHours(e),shortfall=underrun(e);
 const line=(n,en,fil)=>'<span><b>'+safe(exactDuration(n))+'</b> '+safe(t(en,fil))+'</span>';
 return '<details class="attendance-hour-breakdown attendance-credit-disclosure"><summary><strong>'+hrDisplay(calculate(e).minutes)+'<small class="credit-unit-label">'+safe(t('credited','nabilang'))+'</small></strong>'+ico('chevron')+'</summary><div class="attendance-hour-breakdown-body">'+line(actual,'worked','nagtrabaho')+line(excluded,'not credited','hindi nabilang')+(effectiveScheduledHours(e)!==''&&Number.isFinite(Number(effectiveScheduledHours(e)))&&e.status==='Present'?line(shortfall,'daily shortfall','kulang sa araw'):'')+'</div></details>';
}
function dailyFilteredEntries(){return entries().reverse().filter(e=>(statusFilter==='All'||e.status===statusFilter)&&((e.date+' '+short(e.date)+' '+dateLabel(e.date)+' '+displayDate(e.date,true)+' '+displayDate(e.date)+' '+e.notes+' '+e.status+' '+tr(e.status)).toLowerCase().includes(filter.trim().toLowerCase())))}
function dailyResultCount(es){return es.length+' '+tr(es.length===1?'record':'records')+' · '+hr(total(es))}
function dailyResults(es){let pages=Math.max(1,Math.ceil(es.length/7));page=Math.min(page,pages);let shown=es.slice((page-1)*7,page*7);return (validDate(filter)?'<div class="date-filter-note"><span>'+safe(displayDate(filter))+(uiLanguage()==="fil"?"</span><button type=\"button\" class=\"action-link\" data-action=\"resetFilters\">Alisin ang petsa</button></div>":"</span><button type=\"button\" class=\"action-link\" data-action=\"resetFilters\">Clear date</button></div>"):'')+(es.length?(uiLanguage()==="fil"?"<div class=\"table-wrap\"><table><thead><tr><th class=\"daily-date-head\">Petsa / katayuan</th><th class=\"daily-credit-head\">Nabilang na oras</th><th>Mga Nagawa</th></tr></thead><tbody>":"<div class=\"table-wrap\"><table><thead><tr><th class=\"daily-date-head\">Date / status</th><th class=\"daily-credit-head\">Credited hours</th><th>Accomplishments</th></tr></thead><tbody>")+shown.map(e=>'<tr><td class="no-wrap daily-date"><strong>'+safe((e.date===today()?tr("Today")+' · ':'')+displayDate(e.date,true))+'</strong><br>'+badge(e.status,statusStyle(e.status).cls)+'</td><td class="no-wrap daily-credit">'+attendanceHourBreakdown(e)+'</td><td class="daily-accomplishments'+(String(e.notes||'').trim()?' has-note':'')+'" style="min-width:150px">'+dailyEntryNote(e)+'<div class="daily-log-meta"><div class="daily-action-row">'+docDateButton(e.date,true)+'<div class="rowaction">'+recordReportButton(e.date)+recordEditButton(e.date)+recordRemoveButton(e.date)+'</div></div>'+(e.logs?.length>1?'<small>'+e.logs.length+(uiLanguage()==="fil"?" mga tala ng gawain</small>":" work logs</small>"):'')+'</div></td></tr>').join('')+(uiLanguage()==="fil"?"</tbody></table></div><div class=\"pagination\"><small class=\"pagination-count\">Ipinapakita ":"</tbody></table></div><div class=\"pagination\"><small class=\"pagination-count\">Showing ")+((page-1)*7+1)+'–'+Math.min(page*7,es.length)+tr(" of ")+es.length+(uiLanguage()==="fil"?"</small><div class=\"pagination-control\" role=\"group\" aria-label=\"Mga pahina ng pagpasok\"><button type=\"button\" data-action=\"prev\" aria-label=\"Nakaraang pahina\" title=\"Nakaraang pahina\" ":"</small><div class=\"pagination-control\" role=\"group\" aria-label=\"Attendance pages\"><button type=\"button\" data-action=\"prev\" aria-label=\"Previous page\" title=\"Previous page\" ")+(page===1?'disabled':'')+'><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg></button><span class="page-position" aria-live="polite" aria-label="Page '+page+tr(" of ")+pages+'">'+page+' / '+pages+(uiLanguage()==="fil"?"</span><button type=\"button\" data-action=\"next\" aria-label=\"Susunod na pahina\" title=\"Susunod na pahina\" ":"</span><button type=\"button\" data-action=\"next\" aria-label=\"Next page\" title=\"Next page\" ")+(page===pages?'disabled':'')+'>'+ico('chevron')+'</button></div></div>':empty(entries().length?'No matching records':'No daily entries',tr("Add an entry or change your filters."),entries().length?btn(tr("Clear filters"),'resetFilters','x',true):''))}
function daily(){const es=dailyFilteredEntries();return heading(tr("Daily Log"),tr("Record your work and hours."))+startBanner()+'<section class="card">'+section(tr("Attendance Entries"),dailyResultCount(es),'<button type="button" class="btn primary daily-add-icon" data-action="add" title="'+safe(tr("Add Entry"))+'" aria-label="'+safe(tr("Add Entry"))+'">'+ico('plus')+'</button>').replace('<p>','<p data-daily-result-count aria-live="polite" aria-atomic="true">')+dailyLiveAttendanceCard()+infoDisclosure('daily-hours',tr("How hours are counted"),tr("Only 8:00 AM–12:00 PM (morning) and 1:00–5:00 PM (afternoon) count: up to 4 hours each and 8 hours per day. Actual times are retained; lunch, overtime and duplicate minutes are excluded."))+'<div class="filters"><div class="search-field">'+ico('search')+(uiLanguage()==="fil"?"<input type=\"search\" id=\"search\" placeholder=\"Petsa, gawain…\" aria-label=\"Maghanap ayon sa petsa, gawain, o katayuan ng pagpasok\" value=\"":"<input type=\"search\" id=\"search\" placeholder=\"Date, task…\" aria-label=\"Search by date, accomplishment, or attendance status\" value=\"")+safe(filter)+'"></div>'+statusTrigger(statusFilter,'filter')+'</div>'+'<div class="daily-results" data-daily-results>'+dailyResults(es)+'</div></section>'+recordHistoryCard()+documentationShortcut()+excludedEntriesCard()}
// Keep the actual search input mounted: Android's keyboard, caret and IME composition must survive live result changes.
const composingDailySearch=new WeakSet();
function updateDailySearch(input){
 if(screen!=='daily'||input!==by('search')||composingDailySearch.has(input))return;
 const region=main().querySelector('[data-daily-results]'),count=main().querySelector('[data-daily-result-count]');
 if(!region)return;
 if(filter===input.value&&page===1)return;
 filter=input.value;page=1;
 const es=dailyFilteredEntries();
 region.innerHTML=dailyResults(es);if(count)count.textContent=dailyResultCount(es);
 positionInfoControls(region);enhanceSelects(region);enhanceDateControls(region);rememberView();
}
document.addEventListener('compositionstart',ev=>{if(ev.target.id==='search')composingDailySearch.add(ev.target)});
document.addEventListener('compositionend',ev=>{if(ev.target.id==='search'){composingDailySearch.delete(ev.target);updateDailySearch(ev.target)}});
document.addEventListener('search',ev=>{if(ev.target.id==='search')updateDailySearch(ev.target)});
// Nationwide dates from Presidential Proclamations 1006 (2026), 1427 (2027),
 // and Eid proclamations 1189 and 1264 (2026). No guessed future movable dates.
const PH_HOLIDAYS=Object.fromEntries([
 ['2026-01-01','New Year’s Day','regular'],['2026-02-17','Chinese New Year','special'],['2026-02-25','EDSA People Power Anniversary','working'],['2026-03-20','Eid’l Fitr','regular'],['2026-04-02','Maundy Thursday','regular'],['2026-04-03','Good Friday','regular'],['2026-04-04','Black Saturday','special'],['2026-04-09','Araw ng Kagitingan','regular'],['2026-05-01','Labor Day','regular'],['2026-05-27','Eid’l Adha','regular'],['2026-06-12','Independence Day','regular'],['2026-08-21','Ninoy Aquino Day','special'],['2026-08-31','National Heroes Day','regular'],['2026-11-01','All Saints’ Day','special'],['2026-11-02','All Souls’ Day','special'],['2026-11-30','Bonifacio Day','regular'],['2026-12-08','Immaculate Conception','special'],['2026-12-24','Christmas Eve','special'],['2026-12-25','Christmas Day','regular'],['2026-12-30','Rizal Day','regular'],['2026-12-31','Last Day of the Year','special'],
 ['2027-01-01','New Year’s Day','regular'],['2027-02-06','Chinese New Year','special'],['2027-02-25','EDSA People Power Anniversary','working'],['2027-03-25','Maundy Thursday','regular'],['2027-03-26','Good Friday','regular'],['2027-03-27','Black Saturday','special'],['2027-04-09','Araw ng Kagitingan','regular'],['2027-05-01','Labor Day','regular'],['2027-06-12','Independence Day','regular'],['2027-08-21','Ninoy Aquino Day','special'],['2027-08-30','National Heroes Day','regular'],['2027-11-01','All Saints’ Day','special'],['2027-11-02','All Souls’ Day','special'],['2027-11-30','Bonifacio Day','regular'],['2027-12-08','Immaculate Conception','special'],['2027-12-24','Christmas Eve','special'],['2027-12-25','Christmas Day','regular'],['2027-12-30','Rizal Day','regular'],['2027-12-31','Last Day of the Year','special']
].map(([date,name,type])=>[date,{name,type}]));
const holidayKind=h=>h.type==='regular'?'Regular holiday':h.type==='special'?'Special non-working day':'Special working day';
function validLocalClosures(v){return validBackupObject(v)&&Object.keys(v).length<=366&&Object.entries(v).every(([d,t])=>validDate(d)&&typeof t==='string'&&t.trim()===t&&t.length>0&&t.length<=80)}
function localClosure(date,p=state.profile){const v=p.localClosures;return v&&Object.hasOwn(v,date)&&typeof v[date]==='string'?v[date]:''}
function calendarHoliday(date){return localClosure(date)&&(!PH_HOLIDAYS[date]||PH_HOLIDAYS[date].type==='working')?{name:localClosure(date),type:'local'}:PH_HOLIDAYS[date]||null}
function calendarHolidayKind(h){return h.type==='local'?'Local closure':holidayKind(h)}
function persistLocalClosure(date,label){
 if(!validDate(date)||typeof label!=='string'||(label.trim()&&approvedDuty(date)))return false;
 const next={...(state.profile.localClosures||{})};label=label.trim();
 if(label)next[date]=label;else delete next[date];
 if(!validLocalClosures(next))return false;
 const prior=state.profile;state.profile={...prior,localClosures:next};
 if(!save()){state.profile=prior;return false}return true
}
// A genuine same-day approval may unlock future attendance without rewriting saved records.
function canEditApprovedDuty(date){
 if(!validDate(date)||!validDate(state.profile.start)||date<today()||date<state.profile.start||signedWeek(date))return false;
 const saved=state.entries.some(e=>e.date===date);
 return !saved||(date===today()&&!approvedDuty(date));
}
function persistApprovedDuty(date,reason,attested,liftAttested=false){
 if(!canEditApprovedDuty(date)||typeof reason!=='string')return false;
 const next={...(state.profile.approvedDutyDays||{})},closures={...(state.profile.localClosures||{})},closure=localClosure(date);
 reason=reason.trim();
 if(reason){
  if(!attested||(!approvedDuty(date)&&scheduleForDate(date)>0)||(closure&&!liftAttested))return false;
  if(closure)delete closures[date];
  next[date]=reason;
 }else{
  if(!approvedDuty(date)||state.entries.some(e=>e.date===date))return false;
  delete next[date];
 }
 if(!validApprovedDutyDays(next)||!validLocalClosures(closures)||Object.keys(next).some(d=>Object.hasOwn(closures,d)))return false;
 const previous=state.profile;state.profile={...previous,approvedDutyDays:next,localClosures:closures};
 if(!save()){state.profile=previous;return false}return true;
}
function editScheduleException(date){
 const t=assistantChatText;if(!validDate(date))return;
 if(approvedDuty(date)){editApprovedDuty(date);return}
 if(!canEditApprovedDuty(date)||scheduleForDate(date)>0){editLocalClosure(date);return}
 showDialog('<div class="dialog-head"><div><h2>'+safe(t('Schedule Exception','Pagbubukod sa Iskedyul'))+'</h2><small>'+safe(displayDate(date))+'</small></div><button class="icon" type="button" data-action="close" aria-label="'+safe(t('Close','Isara'))+'">'+ico('x')+'</button></div><div class="duty-choice"><button class="btn secondary" data-action="editClosureOnly" data-id="'+safe(date)+'">'+ico('calendar')+safe(localClosure(date)?t('Edit local closure','I-edit ang lokal na suspensiyon'):t('Set local closure','Magtakda ng lokal na suspensiyon'))+'</button><button class="btn" data-action="editApprovedDuty" data-id="'+safe(date)+'">'+ico('check')+safe(t('Set approved workday','Magtakda ng aprubadong araw'))+'</button></div>');
}
function editApprovedDuty(date){
 const t=assistantChatText,prior=approvedDuty(date),closure=localClosure(date);if(!canEditApprovedDuty(date)){toast(t('A past, signed, or already recorded approved workday cannot be changed.','Hindi mababago ang lumipas, napirmahan, o naitalang aprubadong araw.'));return}
 const saved=state.entries.some(e=>e.date===date),savedMinutes=total(entries().filter(e=>e.date===date));
 const savedNote=saved?'<p class="profile-page-note">'+safe(t('Existing saved attendance stays unchanged ('+exactDuration(savedMinutes)+' credited). Approval only permits additional actual attendance today.','Hindi mababago ang naitalang pagpasok ('+exactDuration(savedMinutes)+' ang nabilang). Pinahihintulutan lamang ng pag-apruba ang karagdagang aktuwal na pagpasok ngayong araw.'))+'</p>':'';
 const liftNote=closure?'<p class="profile-page-note">'+safe(t('Current local closure: ','Kasalukuyang lokal na suspensiyon: ')+closure)+'</p><label class="duty-attestation"><input type="checkbox" name="liftAttested" value="yes" required><span>'+safe(t('I confirm the closure was lifted or I was explicitly permitted to work despite it.','Kinukumpirma kong inalis ang suspensiyon o may malinaw akong pahintulot na mag-duty sa kabila nito.'))+'</span></label>':'';
 if(!prior&&scheduleForDate(date)>0){toast(t('This date is already scheduled.','Naka-iskedyul na ang petsang ito.'));return}
 showDialog('<div class="dialog-head"><div><h2>'+safe(t('Approved Workday','Aprubadong Araw ng Trabaho'))+'</h2><small>'+safe(displayDate(date))+' · '+safe(t('8h planned','8h na plano'))+'</small></div><button class="icon" type="button" data-action="close" aria-label="'+safe(t('Close','Isara'))+'">'+ico('x')+'</button></div><form id="approvedDutyForm" data-date="'+safe(date)+'"><div class="duty-guidance"><p>'+safe(t('For a full workday approved by your supervisor only.','Para lamang sa buong araw ng trabaho na inaprubahan ng supervisor.'))+'</p><div class="duty-standard"><small>'+safe(t('Standard Sessions','Karaniwang Sesyon'))+'</small><strong>8 AM–12 PM · 1 PM–5 PM</strong></div><p>'+safe(t('No hours are credited until actual attendance is recorded.','Walang oras na binibilang hangga’t hindi naitala ang aktuwal na pagpasok.'))+'</p></div>'+savedNote+liftNote+'<label class="field">'+safe(t('Approval Reason','Dahilan ng pag-apruba'))+'<input name="reason" required maxlength="120" value="'+safe(prior)+'"></label><label class="duty-attestation"><input type="checkbox" name="attested" value="yes" required><span>'+safe(t('I confirm my supervisor approved this workday.','Kinukumpirma kong inaprubahan ng aking supervisor ang araw na ito.'))+'</span></label><div class="err" id="approvedDutyError"></div><div class="form-actions">'+(prior?'<button type="button" class="btn secondary" data-action="removeApprovedDuty" data-id="'+safe(date)+'">'+safe(t('Remove','Alisin'))+'</button>':'<button type="button" class="btn secondary" data-action="close">'+safe(t('Cancel','Kanselahin'))+'</button>')+'<button type="submit" class="btn primary">'+safe(t('Save','I-save'))+'</button></div></form>');
}
function saveApprovedDuty(f){
 const data=new FormData(f),t=assistantChatText;
 if(!String(data.get('reason')||'').trim()||data.get('attested')!=='yes'||!persistApprovedDuty(f.dataset.date,String(data.get('reason')||''),true,data.get('liftAttested')==='yes')){by('approvedDutyError').textContent=t('Confirm supervisor approval and enter a reason. The date must be eligible for a new exception.','Kumpirmahin ang pahintulot ng supervisor at maglagay ng dahilan. Dapat sakop ang petsa para sa bagong pagbubukod.');return}
 closeDialog();render();toast(t('Approved workday saved','Na-save ang aprubadong araw'));
}
function removeApprovedDuty(date){
 if(!approvedDuty(date)||!canEditApprovedDuty(date)){toast(assistantChatText('This exception cannot be changed.','Hindi na maaaring baguhin ang pagbubukod.'));return}
 confirmAction(assistantChatText('Remove approved workday?','Alisin ang aprubadong araw?'),assistantChatText('This date will return to its normal schedule. An unsaved timer remains available.','Babalik ang petsa sa karaniwang iskedyul. Mananatili ang hindi naka-save na timer.'),'removeApprovedDutyConfirm',date);
}
function confirmRemoveApprovedDuty(date){if(!persistApprovedDuty(date,'',false)){toast(assistantChatText('Unable to remove this exception.','Hindi maalis ang pagbubukod.'));return}closeDialog();render();toast(assistantChatText('Approved workday removed','Inalis ang aprubadong araw'))}
function editLocalClosure(date){
 if(!validDate(date))return;
 const t=assistantChatText,label=localClosure(date);
 showDialog('<div class="dialog-head"><div><h2>'+safe(t('Local Closure','Lokal na suspensiyon'))+'</h2><small>'+safe(dateLabel(date))+'</small></div><button class="icon" data-action="close" aria-label="'+safe(t('Close','Isara'))+'">'+ico('x')+'</button></div><form id="closureForm" data-date="'+safe(date)+'"><p class="profile-page-note">'+safe(t('A local closure means no scheduled duty. Existing hours stay saved. Remove only when the closure was entered incorrectly or officially lifted.','Ang lokal na suspensiyon ay walang nakaiskedyul na duty. Mananatili ang naitalang oras. Alisin lamang kung mali ang nailagay o opisyal nang inalis ang suspensiyon.'))+'</p><label class="field">'+safe(t('Closure reason','Dahilan ng suspensiyon'))+'<input name="label" type="text" maxlength="80" placeholder="'+safe(t('e.g. Office closure','hal. Suspensiyon ng opisina'))+'" value="'+safe(label)+'"></label><div class="err" id="closureError"></div><div class="form-actions">'+(label?'<button type="button" class="btn secondary" data-action="liftLocalClosure" data-id="'+safe(date)+'">'+safe(t('Lift closure','Alisin ang suspensiyon'))+'</button>':'<button type="button" class="btn secondary" data-action="close">'+safe(t('Cancel','Kanselahin'))+'</button>')+'<button type="submit" class="btn primary">'+safe(t('Save','I-save'))+'</button></div></form>');
}
function liftLocalClosure(date){
 const t=assistantChatText;if(!localClosure(date))return;
 confirmAction(t('Lift this local closure?','Alisin ang lokal na suspensiyon?'),t('Continue only if the closure was entered incorrectly or officially lifted. This returns the date to its normal schedule; a holiday still requires separate approved duty. Existing records and unsaved drafts are unchanged.','Magpatuloy lamang kung mali ang nailagay o opisyal nang inalis ang suspensiyon. Babalik ang karaniwang iskedyul; kailangan pa rin ng hiwalay na aprubadong duty sa pista opisyal. Hindi magbabago ang mga tala at draft.'),'liftLocalClosureConfirm',date);
}
function confirmLiftLocalClosure(date){const t=assistantChatText;if(!localClosure(date)||!persistLocalClosure(date,'')){toast(t('Unable to lift closure.','Hindi maalis ang suspensiyon.'));return}closeDialog();render();toast(t('Local closure lifted','Inalis ang lokal na suspensiyon'))}
function saveLocalClosure(f){const label=String(new FormData(f).get('label')||'').trim(),t=assistantChatText;if(!label){if(localClosure(f.dataset.date)){liftLocalClosure(f.dataset.date);return}by('closureError').textContent=t('Enter the closure reason.','Ilagay ang dahilan ng suspensiyon.');return}if(!persistLocalClosure(f.dataset.date,label)){by('closureError').textContent=tr('Unable to save the exception. Check the date and label.');return}closeDialog();render();toast(t('Local closure saved','Na-save ang lokal na suspensiyon'))}
function closureDetail(date){
 const label=localClosure(date),approval=approvedDuty(date),t=assistantChatText,prior=state.entries.find(e=>e.date===date),signed=signedWeek(date),locked=!!(prior||signed),off=!scheduleForDate(date);
 const mayApprove=off&&canEditApprovedDuty(date),lockCopy=locked?(prior?t('Existing ','Dating ')+exactDuration(calculate(prior).minutes)+t(' retained. ',' ay mananatili. '):'')+(mayApprove?t('Set approved duty before new attendance.','Itakda ang aprubadong duty bago magtala ulit.'):off?t('New attendance blocked. Approval is locked.','Bawal ang bagong pagpasok. Hindi na mababago ang pag-apruba.'):t('Approval is locked after attendance or sign-off.','Hindi na mababago ang pag-apruba matapos magtala o lumagda.')):'';
 const title=approval?t('Approved Workday','Aprubadong araw'):label?t('Local Closure','Lokal na suspensiyon'):t('Schedule Exception','Pagbubukod sa iskedyul');
 const detail=approval?'8h · '+approval:label?t('Reason: ','Dahilan: ')+label+' · '+t('No scheduled duty','Walang nakaiskedyul na duty'):t('Approved duty or local closure','Aprubadong duty o lokal na suspensiyon');
 const action=approval?'editApprovedDuty':'editClosure',editable=!approval||canEditApprovedDuty(date);
 const actionTitle=approval?t('Edit approved duty','I-edit ang aprubadong duty'):label&&!mayApprove?t('Edit local closure','I-edit ang lokal na suspensiyon'):t('Set schedule exception','Magtakda ng pagbubukod sa iskedyul');
 return '<section class="schedule-exception-row'+(approval?' has-approved':label?' has-closure':'')+'"><div class="closure-content"><span class="closure-icon">'+ico(approval?'check':'calendar')+'</span><div class="closure-copy"><strong>'+safe(title)+'</strong><small>'+safe(detail)+'</small>'+(lockCopy?'<small class="closure-lock-note">'+safe(lockCopy)+'</small>':'')+'</div></div>'+(editable?'<div class="closure-action"><button type="button" class="btn secondary soft" data-action="'+safe(action)+'" data-id="'+safe(date)+'" aria-label="'+safe(actionTitle)+'">'+ico(approval||label?'edit':'plus')+safe(approval||label?t('Edit','I-edit'):t('Set','Itakda'))+'</button></div>':'')+'</section>';
}


function monthStep(value,delta){let [y,m]=value.split('-').map(Number),n=y*12+m-1+delta,year=Math.floor(n/12),mon=n%12+1;return year<1900||year>2100?value:year+'-'+String(mon).padStart(2,'0')}
function monthDates(value){const [y,m]=value.split('-').map(Number);return Array.from({length:new Date(Date.UTC(y,m,0)).getUTCDate()},(_,i)=>value+'-'+String(i+1).padStart(2,'0'))}
function monthName(value,shortName=false){return dateObj(value+'-01').toLocaleDateString(uiLocale(),{month:shortName?'short':'long',year:shortName?undefined:'numeric',timeZone:'UTC'})}
function holidaySource(year){const y=String(year);return y==='2026'?[tr("2026 national calendar"),'https://pco.gov.ph/issuances/proclamation-no-1006-declaring-the-regular-holidays-and-special-non-working-days-for-the-year-2026/']:y==='2027'?[tr("2027 national calendar"),'https://pco.gov.ph/issuances/proclamation-no-1427-declaring-the-regular-holidays-and-special-non-working-days-for-the-year-2027/']:null}
function holidayFoot(year,isYear=false){
 const t=assistantChatText,src=holidaySource(year);
 const note=src?'<a href="'+src[1]+'" target="_blank" rel="noopener">'+src[0]+(uiLanguage()==='fil'?'</a> · Mga pambansang petsa':'</a> · Nationwide dates')+(String(year)==='2026'?tr(' incl. separately declared Eid holidays.'):tr('. Eid dates pending official proclamation.')):tr('No verified holiday list loaded for ')+safe(year)+'.';
 const row=(cls,en,fil)=>'<span><i class="'+cls+'" aria-hidden="true"></i>'+safe(t(en,fil))+'</span>';
 const status='<section class="calendar-legend-section"><h3>'+safe(t('Attendance Status','Katayuan ng Pagpasok'))+'</h3><p>'+safe(isYear?t('Dots appear in Month View on scheduled workdays.','Lumalabas ang mga tuldok sa buwanang tanaw sa mga araw ng duty.'):t('Dots show attendance on scheduled workdays. No duty means no dot, not absence.','Ang tuldok ay katayuan sa araw ng duty. Walang tuldok kung walang duty; hindi ito pagliban.'))+'</p><div class="calendar-legend legend-list">'+row('present','Present','Pumasok')+row('absent','Absent','Lumiban')+row('holiday','Holiday','Pista opisyal')+'</div><p class="calendar-no-dot-note">'+safe(t('Not logged: no dot. Days without duty are not absences.','Walang tala: walang tuldok. Ang araw na walang duty ay hindi pagliban.'))+'</p></section>';
 const schedule='<section class="calendar-legend-section"><h3>'+safe(t('Schedule & Holidays','Iskedyul at mga Pista Opisyal'))+'</h3><p>'+safe(t('Date colors show holidays or closures. Tap a date for schedule details.','Kulay ng petsa ang pista opisyal o suspensiyon. Pumili ng petsa para sa iskedyul.'))+'</p><div class="calendar-legend holiday-key legend-list">'+row('holiday-mark regular','Regular Holiday','Regular na pista opisyal')+row('holiday-mark special','Special Non-Working Day','Espesyal na araw na walang pasok')+row('holiday-mark working','Special Working Day','Espesyal na araw na may pasok')+row('holiday-mark local','Local Closure','Lokal na suspensiyon')+'</div></section>';
 const sources='<details class="calendar-legend-sources"><summary>'+safe(t('Calendar Sources','Mga Pinagmulan ng Kalendaryo'))+'</summary><p>'+note+tr(' Confirm local and employer schedules separately.')+'</p></details>';
 return infoDisclosure('calendar-source',t('Calendar Legend','Paliwanag ng Kalendaryo'),'<div class="calendar-legend-dialog">'+status+schedule+sources+'</div>',true)
}
const calendarWeek=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
// Month/year navigation replaces the former grid and intentionally returns to the new grid.
// A normal day selection keeps its current scroll position and keyboard focus.
let calendarScrollReserve=null;
function clearCalendarScrollReserve(){
 if(!calendarScrollReserve)return;
 calendarScrollReserve.root.style.removeProperty('--calendar-navigation-min-height');calendarScrollReserve=null;
}
window.addEventListener('scroll',()=>{
 const reserve=calendarScrollReserve;
 if(reserve&&(screen!=='attendance'||window.scrollY<=reserve.naturalMax+1))clearCalendarScrollReserve();
},{passive:true});
function renderCalendarNavigation(){
 const root=main(),previous=root.querySelector('.calendar-panel'),anchor=previous?.getBoundingClientRect().top;
 const oldFocus=document.activeElement,focusAction=oldFocus?.dataset?.action,focusId=oldFocus?.dataset?.id,focusMonth=oldFocus?.id==='month';
 clearCalendarScrollReserve();render();if(screen!=='attendance'||!Number.isFinite(anchor))return;
 const target=root.querySelector('.calendar-panel');if(!target)return;
 const align=()=>{
  if(screen!=='attendance'||!target.isConnected)return;
  const wanted=Math.max(0,Math.round(window.scrollY+target.getBoundingClientRect().top-anchor));
  const limit=Math.max(0,document.scrollingElement.scrollHeight-innerHeight);
  if(wanted>limit){
   const deficit=wanted-limit,shortPage=Math.max(0,innerHeight-(document.querySelector('.shell').getBoundingClientRect().bottom+window.scrollY));root.style.setProperty('--calendar-navigation-min-height',(root.getBoundingClientRect().height+deficit+shortPage+1)+'px');
   calendarScrollReserve={root,naturalMax:limit};
  }
  window.scrollTo({top:wanted,behavior:'instant'});
 };
 align();
 const controls=[...target.querySelectorAll('[data-action]')];
 const nextFocus=focusMonth?target.querySelector('#month'):controls.find(b=>b.dataset.action===focusAction&&(b.dataset.id===focusId||focusAction==='calendarMode'));
 if(nextFocus&&!nextFocus.disabled)nextFocus.focus({preventScroll:true});
 requestAnimationFrame(align);
}
function calendarNav(isYear){const year=month.slice(0,4),step=isYear?12:1;return '<div class="calendar-nav"><button class="icon calendar-nav-arrow" data-action="calendarStep" data-id="'+(-step)+'" aria-label="'+safe(tr(isYear?'Previous year':'Previous month'))+'" '+(monthStep(month,-step)===month?'disabled':'')+'>'+ico('chevron')+'</button>'+(isYear?'<strong>'+safe(year)+'</strong>':(uiLanguage()==="fil"?"<label class=\"calendar-month-picker\" aria-label=\"Piliin ang buwan ng ulat\"><strong>":"<label class=\"calendar-month-picker\" aria-label=\"Choose report month\"><strong>")+safe(monthName(month))+'</strong><span class="calendar-month-chevron" aria-hidden="true">'+ico('chevron')+'</span><input type="month" id="month" min="1900-01" max="2100-12" value="'+safe(month)+(uiLanguage()==="fil"?"\" aria-label=\"Piliin ang buwan ng ulat\"></label>":"\" aria-label=\"Choose report month\"></label>"))+'<button class="icon calendar-nav-arrow" data-action="calendarStep" data-id="'+step+'" aria-label="'+safe(tr(isYear?'Next year':'Next month'))+'" '+(monthStep(month,step)===month?'disabled':'')+'>'+ico('chevron')+'</button></div><div class="calendar-mode"><div class="calendar-today-group"><button class="action-link calendar-today" data-action="calendarToday" aria-label="'+safe(tr('Go to today, ')+displayDate(today()))+(uiLanguage()==="fil"?"\">Ngayon ":"\">Today ")+Number(today().slice(-2))+'</button></div><button class="action-link calendar-view-switch" data-action="calendarMode" data-id="'+(isYear?'month':'year')+'" aria-label="'+safe(isYear?assistantChatText('Month View','Buwanang tanaw'):assistantChatText('Year View','Taunang tanaw'))+'">'+ico('calendar')+(isYear?assistantChatText('Month','Buwan'):assistantChatText('Year','Taon'))+'</button></div>'}
function annualCalendar(){const year=month.slice(0,4);return '<div class="mobile-attendance calendar-attendance"><section class="calendar-panel calendar-year-panel">'+calendarNav(true)+holidayFoot(year,true)+'<div class="year-grid">'+Array.from({length:12},(_,i)=>{const m=year+'-'+String(i+1).padStart(2,'0'),days=monthDates(m),first=dateObj(days[0]).getUTCDay();return '<button class="year-month '+(m===month?'current':'')+'" data-action="calendarMonth" data-id="'+m+'" aria-label="Open '+monthName(m)+'"><strong>'+monthName(m,true)+'</strong><div class="mini-month" aria-hidden="true">'+calendarWeek.map(w=>'<span class="mini-week">'+w[0]+'</span>').join('')+Array.from({length:first},()=>'<span></span>').join('')+days.map(d=>{const holiday=calendarHoliday(d);return '<span class="mini-day '+(holiday?'holiday-'+holiday.type:'')+(dateObj(d).getUTCDay()===0?' sunday':'')+'">'+Number(d.slice(-2))+'</span>'}).join('')+'</div></button>'}).join('')+'</div>'+'</section></div>'}
function shiftCard(label,e,slot){
 const minutes=sessionCreditedMinutes(e,slot),tone=slot==='am'?'morning':'afternoon';
 return '<div class="shift-card '+tone+'"><div class="shift-heading"><span class="shift-icon">'+ico(slot==='am'?'sunrise':'sun')+'</span><small>'+safe(label)+'</small></div><div class="shift-line"><small>In</small><strong>'+slotText(e,slot,0)+(uiLanguage()==="fil"?"</strong></div><div class=\"shift-line\"><small>Labas</small><strong>":"</strong></div><div class=\"shift-line\"><small>Out</small><strong>")+slotText(e,slot,1)+(uiLanguage()==="fil"?"</strong></div><div class=\"shift-total\"><small>Nabilang</small><strong>":"</strong></div><div class=\"shift-total\"><small>Credited</small><strong>")+hrDisplay(minutes)+'</strong></div></div>'
}
function logCredits(e){
 let prior=[];return logsOf(e).map(l=>{const raw={...l,status:'Present'},entered=spanMinutes(spansOf(raw)),before=spanMinutes(prior);prior=[...prior,...sessionCreditSpans(raw)];return {entered,credited:spanMinutes(prior)-before}})
}
function journalReflection(l){return (l.learned?compactLogNote(l.learned,'Something Learned'):'')+(l.conclusion?compactLogNote(l.conclusion,'Conclusion'):'')}
function compactLogNote(value,label='Accomplishments'){
 const raw=String(value||'').replace(/\r\n?/g,'\n').trim(),display=raw.replace(/\n[ \t]*\n(?:[ \t]*\n)*/g,'\n\n');
 if(!raw)return '<div class="log-note-section"><strong class="log-note-label">'+safe(tr(label))+(uiLanguage()==="fil"?"</strong><p class=\"work-log-short-note muted\">Walang naitalang tala.</p></div>":"</strong><p class=\"work-log-short-note muted\">No notes recorded.</p></div>");
 if(display.length<=155&&display.split('\n').length<=3)return '<div class="log-note-section"><strong class="log-note-label">'+safe(tr(label))+'</strong><p class="work-log-short-note">'+safe(display)+'</p></div>';
 return '<div class="log-note-section journal-note-disclosure"><span class="work-log-note-title"><strong>'+safe(tr(label))+'</strong></span><details class="work-log-note"><summary><span class="work-log-note-preview">'+safe(display.replace(/\s+/g,' '))+(uiLanguage()==="fil"?"</span><span class=\"journal-note-toggle\"><span class=\"journal-more\">Tingnan Pa</span><span class=\"journal-less\">Itago</span>":"</span><span class=\"journal-note-toggle\"><span class=\"journal-more\">See More</span><span class=\"journal-less\">See Less</span>")+ico('chevron')+'</span></summary><p class="work-log-note-full">'+safe(display)+'</p></details></div>';
}
function attendanceLogs(e){
 if(e.status!=='Present')return [e.notes,e.learned,e.conclusion].some(x=>String(x||'').trim())?'<div class="attendance-notes"><div class="log-journal-group">'+(e.notes?compactLogNote(e.notes,tr("Work / Remarks")):'')+journalReflection(e)+'</div></div>':'';
 const ls=logsOf(e),credits=logCredits(e),overlap=credits.some(x=>x.credited!==x.entered),p=listPage(ls,'worklogs:'+e.date,5);
 return '<div class="attendance-notes work-log-list" data-list-section="'+safe(p.key)+(uiLanguage()==="fil"?"\"><div class=\"work-log-heading\"><strong>Mga Talaan ng Gawain</strong><span>":"\"><div class=\"work-log-heading\"><strong>Work Logs</strong><span>")+uiCount(ls.length,'entry','entries')+'</span></div>'+p.items.map((l,index)=>{const i=p.start+index;
 const am=spansOf(l,'am'),pm=spansOf(l,'pm'),label=am.length&&pm.length?'Both Sessions':am.length?'Morning':'Afternoon',tone=am.length&&pm.length?'both':am.length?'morning':'afternoon';
 const ranges=[['Morning',am],['Afternoon',pm]].filter(([,spans])=>spans.length).map(([session,spans])=>'<div class="work-log-time"><small>'+safe(tr(session))+'</small>'+spans.map(([a,b])=>'<span>'+safe(showTime(clockValue(a))+' – '+showTime(clockValue(b)))+'</span>').join('')+'</div>').join(''),c=credits[i];
 return '<div class="work-log-item '+tone+'"><span class="r-icon shift-log-icon">'+ico(am.length&&pm.length?'clock':am.length?'sunrise':'sun')+'</span><div class="work-log-title"><strong>'+safe(tr(label))+(ls.length>1?tr(" · Log ")+(i+1):'')+'</strong></div><span class="badge shift-log-hours" aria-label="'+safe(hr(c.credited)+tr(" credited"))+'">'+hrDisplay(c.credited)+'</span><div class="work-log-body"><div class="work-log-ranges">'+ranges+'</div>'+([l.notes,l.learned,l.conclusion].some(x=>String(x||'').trim())?'<div class="log-journal-group">'+(l.notes?compactLogNote(l.notes):'')+journalReflection(l)+'</div>':'')+(c.entered!==c.credited?'<small class="work-log-credit-note">'+safe(exactDuration(c.entered))+tr(" worked · ")+safe(exactDuration(c.credited))+(uiLanguage()==="fil"?" nabilang</small>":" credited</small>"):'')+'</div></div>'
 }).join('')+listPager(p,tr("Work logs"))+(overlap?(uiLanguage()==="fil"?"<small class=\"work-log-rule muted\">8:00 AM–12:00 PM at 1:00–5:00 PM lamang ang nabilang. Hindi nabilang ang oras sa labas ng sesyon at magkasabay na minuto.</small>":"<small class=\"work-log-rule muted\">Credit only within 8:00 AM–12:00 PM and 1:00–5:00 PM; overlapping minutes count once.</small>"):'')+'</div>'
}
function attendanceMobile(days,es){
 if(calendarMode==='year')return annualCalendar();
 if(!days.includes(attendanceSelected)) attendanceSelected=days.includes(today())?today():(es[0]?.date||days[0]);
 const selected=attendanceSelected, first=dateObj(days[0]).getUTCDay(), logged=new Map(es.map(e=>[e.date,e]));
 const tone=e=>!e?'unlogged':statusStyle(e.status).tone;
 const weekNames=calendarWeek.map(tr);
 const missingContext=date=>date>today()?tr("Future date"):!state.profile.start?tr("Set your approved start date first."):date<state.profile.start?tr("Before your internship start date."):'';
 const cells=Array.from({length:first},()=>'<span class="calendar-blank" aria-hidden="true"></span>').join('')+days.map(d=>{
  const e=logged.get(d),status=e?.status||'Not logged',holiday=calendarHoliday(d),knownSchedule=validDate(state.profile.start)&&d>=state.profile.start;
  const noDuty=knownSchedule&&scheduleForDate(d)<=0,t=assistantChatText;
  // Schedule tint and saved attendance are separate. A non-duty date never receives an attendance dot.
  const duplicateHolidayStatus=!!holiday&&e&&e.status!=='Present'&&e.status!=='Absent';
  const hideDot=noDuty||duplicateHolidayStatus;
  const cellTone=hideDot?(holiday?'unlogged':e?.status==='Day off'?'dayoff':'unlogged'):tone(e);
  const shownStatus=noDuty?t('No Scheduled Duty','Walang nakaiskedyul na duty')+(e?', '+t('Saved record: ','Naitalang tala: ')+tr(status):''):tr(status);
  const context=e?', '+hr(calculate(e).minutes):missingContext(d)?', '+missingContext(d):'';
  const holidayLabel=holiday?holiday.name+' · '+tr(calendarHolidayKind(holiday)):'';
  const titleText=holidayLabel+(holidayLabel?' · ':'')+shownStatus;
  return '<button type="button" class="calendar-day '+cellTone+(hideDot?' no-duty-marker':'')+(d===selected?' selected':'')+(d===today()?' is-today':'')+(holiday?' holiday-'+holiday.type:'')+(dateObj(d).getUTCDay()===0?' sunday':'')+'" data-action="attendanceDate" data-id="'+safe(d)+'" aria-label="'+safe(displayDate(d)+', '+shownStatus+context+(holidayLabel?', '+holidayLabel:''))+'" aria-pressed="'+(d===selected)+'" title="'+safe(titleText)+'"><span>'+Number(d.slice(-2))+'</span><i aria-hidden="true"></i></button>'
 }).join('');

 return '<div class="mobile-attendance calendar-attendance"><div class="calendar-summary"><div class="calendar-metric hours"><span class="calendar-metric-icon">'+ico('clock')+(uiLanguage()==="fil"?"</span><small>Nabilang na oras</small><strong>":"</span><small>Credited hours</small><strong>")+hrDisplay(total(es))+'</strong></div><div class="calendar-metric present"><span class="calendar-metric-icon">'+ico('check')+(uiLanguage()==="fil"?"</span><small>Pumasok</small><strong>":"</span><small>Present</small><strong>")+es.filter(e=>e.status==='Present').length+'</strong></div><div class="calendar-metric logged"><span class="calendar-metric-icon">'+ico('calendar')+(uiLanguage()==="fil"?"</span><small>Mga araw na may tala</small><strong>":"</span><small>Logged days</small><strong>")+es.length+'</strong></div></div><div class="calendar-layout"><section class="calendar-panel">'+calendarNav(false)+holidayFoot(month.slice(0,4))+'<div class="calendar-grid">'+weekNames.map(w=>'<span class="weekday">'+w+'</span>').join('')+cells+'</div>'+'</section><section class="calendar-detail">'+(PH_HOLIDAYS[selected]?'<div class="holiday-detail '+PH_HOLIDAYS[selected].type+'"><span class="holiday-mark '+PH_HOLIDAYS[selected].type+'"></span><div><strong>'+safe(PH_HOLIDAYS[selected].name)+'</strong><small>'+tr(holidayKind(PH_HOLIDAYS[selected]))+'</small></div></div>':'')+closureDetail(selected)+'</section></div></div>';
}
function attendance(){let es=entries().filter(e=>e.date.startsWith(month));let days=monthDates(month);return reportHeading(tr("Calendar"),tr('Monthly records · Up to 4h per session, 8h/day.'),calendarMode==='year'?'':reportAction("Export month",'exportAttendance','download',true)+reportAction("Print / PDF",'attendancePrintReview','printer'))+'<section class="card"><div class="print-doc attendance-sheet"><div class="doccenter"><h2>STUDENT INTERN ATTENDANCE SHEET</h2><p>Visayas State University · Faculty of Computing</p><p>'+dateObj(month+'-01').toLocaleDateString('en-PH',{month:'long',year:'numeric',timeZone:'UTC'})+'</p></div><div class="doc-meta"><div><b>Student</b><span>'+safe((DEMO?'DEMO — ':'')+(state.profile.name||'Not set'))+'</span></div><div><b>Department</b><span>'+safe(state.profile.department||'Not set')+'</span></div><div class="wide"><b>Place of OJT</b><span>'+safe(state.profile.host||'Not set')+'</span></div></div><div class="table-wrap"><table><thead><tr><th>Day</th><th>AM in</th><th>AM out</th><th>PM in</th><th>PM out</th><th>Under</th><th>Hours</th><th>Status</th></tr></thead><tbody>'+days.map(d=>{let e=es.find(x=>x.date===d);return '<tr><td>'+Number(d.slice(-2))+'</td><td>'+(e?slotText(e,'am',0):'')+'</td><td>'+(e?slotText(e,'am',1):'')+'</td><td>'+(e?slotText(e,'pm',0):'')+'</td><td>'+(e?slotText(e,'pm',1):'')+'</td><td>'+(e?fmt(underrun(e)):'')+'</td><td>'+(e?fmt(calculate(e).minutes):'')+'</td><td>'+safe(e?.status||'')+'</td></tr>'}).join('')+'<tr><td colspan="6"><b>Total hours</b></td><td><b>'+fmt(total(es))+'</b></td><td></td></tr></tbody></table></div>'+attendanceMobile(days,es)+'<div class="sign"><div><span>Student intern signature</span></div><div><span>'+safe(state.profile.supervisor||'Supervisor')+' / Signature</span></div></div><p class="attendance-footer-note print-only-help">Hours = credited hours (8:00 AM–12:00 PM and 1:00–5:00 PM only; 4h/session, 8h/day maximum). Time-in/out shows actual recorded times. Decimal hours: 0.5 = 30 minutes. Confirm the department’s required form for official submission.</p></div></section>'}
function activities(e){return e.notes.split(/\r?\n/).map(x=>x.trim()).filter(Boolean).length?e.notes.split(/\r?\n/).map(x=>x.trim()).filter(Boolean):[e.status==='Present'?'Not recorded':e.status]}
function reportActivityMode(review={}){
 if(review.activityMode==='work-log'||review.activityMode==='lines')return review.activityMode;
 return review.signed||Object.keys(review.activityRatings||{}).length?'lines':'work-log';
}
function reportActivities(e,review={}){
 if(reportActivityMode(review)==='lines')return activities(e);
 if(e.status!=='Present')return [String(e.notes||'').trim()||e.status];
 return logsOf(e).map(l=>String(l.notes||'').trim()||'Not recorded');
}
function ratingNoteMarkup(note,label,shift=null){
 const text=String(note||'Not recorded').trim(),display=text.replace(/\r\n?/g,'\n').replace(/\n[ \t]*\n(?:[ \t]*\n)*/g,'\n\n');
 if(display.length<=115&&display.split('\n').length<=2)return '<span class="rating-note-short">'+(shift?workLogShiftLine(shift):'')+safe(display)+'</span>';
 return '<span class="rating-note-heading">'+(shift?workLogShiftLine(shift):safe(label))+'</span><details class="rating-note-detail"><summary><span class="rating-note-preview">'+safe(display.replace(/\s+/g,' '))+'</span><span class="rating-note-open"><span class="rating-note-more">'+safe(uiLanguage()==='fil'?'Tingnan ang tala':'View note')+'</span><span class="rating-note-less">'+safe(uiLanguage()==='fil'?'Itago ang tala':'Hide note')+'</span>'+ico('chevron')+'</span></summary><p>'+safe(display)+'</p></details>';
}
function backupExportVersion(data){if(Array.isArray(data.recordHistory)&&data.recordHistory.length)return 5;if((data.entries||[]).some(e=>logsOf(e).some(l=>l.learned||l.conclusion)))return 4;const rs=Object.values(data.reviews||{});if(rs.some(r=>r.rating==='INC'||Object.values(r.activityRatings||{}).includes('INC')))return 3;return rs.some(r=>r.activityMode==='work-log')?2:1}
// New ratings follow the selected grade scale. Historical intermediate scores are retained.
const ratingValues=[...Array.from({length:9},(_,i)=>(1+i*.25).toFixed(2)),'5.00','INC'];
function isLegacyRating(v){const n=Number(v);return v!==''&&Number.isFinite(n)&&n>3&&n<5&&Number.isInteger(n*4)}
function ratingTone(value){
 if(value==='INC')return 'incomplete';
 const n=Number(value);
 if(value===''||value===null||value===undefined||!Number.isFinite(n)||n<1||n>5)return 'neutral';
 if(isLegacyRating(value))return 'legacy';
 return n<2?'excellent':n<3?'very-good':n===3?'satisfactory':n===5?'unsatisfactory':'neutral';
}
const ratingAnchors=[['1','Excellent'],['2','Very good'],['3','Satisfactory'],['5','Unsatisfactory'],['INC','Incomplete']];
function ratingLegend(){return (uiLanguage()==="fil"?"<div class=\"rating-legend\" aria-label=\"Sukatan ng marka sa linggo\">":"<div class=\"rating-legend\" aria-label=\"Weekly rating scale\">")+ratingAnchors.map(([v,label])=>'<span class="rating-legend-item" data-rating-tone="'+ratingTone(v)+'"><i></i><b>'+v+'</b> '+safe(tr(label))+'</span>').join('')+'</div>'}
function reportRating(value){return value?'<span class="report-rating-chip" data-rating-tone="'+ratingTone(value)+'">'+safe(value)+'</span>':''}
function ratingControl(name,value,label){
 const v=String(value||'');
 return '<div class="rating-control"><input type="hidden" name="'+safe(name)+'" value="'+safe(v)+'"><button type="button" class="rating-trigger '+(v?'has-rating':'')+'" data-rating-tone="'+ratingTone(v)+'" data-action="pickRating" data-id="'+safe(name)+'" data-label="'+safe(tr(label))+'" aria-label="'+safe(tr(label)+': '+(v||tr('Not recorded'))+tr(", choose rating"))+'"><span class="rating-value">'+safe(v||tr('Not recorded'))+'</span><span class="rating-chevron">'+ico('chevron')+'</span></button></div>'
}

/* A review date is one card. Keep original work-log indexes and every grade input
 * mounted so switching sessions or logs cannot discard edits or change exports. */
function reviewLogMembership(log){
 const am=!!(log?.amIn&&log?.amOut),pm=!!(log?.pmIn&&log?.pmOut);
 return am&&pm?['both']:am?['am']:pm?['pm']:['other'];
}
function reviewSessionLabel(id){
 return id==='am'?tr('Morning'):id==='pm'?tr('Afternoon'):id==='both'?tr('Both Sessions'):assistantChatText('Unassigned','Hindi nakatalaga');
}
function reviewLogNavigator(total){
 const t=assistantChatText;
 return '<div class="review-log-nav" data-review-log-nav '+(total<2?'hidden':'')+'><button type="button" data-review-step="-1" aria-label="'+safe(t('Previous work log','Nakaraang tala ng gawain'))+'" disabled>'+ico('chevron')+'</button><span data-review-log-position aria-live="polite">'+safe(t('Log','Tala'))+' 1 / '+total+'</span><button type="button" data-review-step="1" aria-label="'+safe(t('Next work log','Susunod na tala ng gawain'))+'" '+(total<2?'disabled':'')+'>'+ico('chevron')+'</button></div>';
}
function workLogRatingCard(e,w,head){
 const t=assistantChatText,logs=logsOf(e),acts=reportActivities(e,w.review);
 const members=logs.map(reviewLogMembership),groups=['am','pm','both','other'].filter(id=>members.some(m=>m.includes(id)));
 const initial=groups[0]||'other',active=members.map((m,i)=>m.includes(initial)?i:-1).filter(i=>i>=0).sort((a,b)=>members[a].length-members[b].length||a-b);
 const showPicker=groups.length>1;
 const tabs=showPicker?'<div class="review-session-picker" role="group" aria-label="'+safe(t('Work log session','Sesyon ng tala ng gawain'))+'">'+groups.map(id=>{const count=members.filter(m=>m.includes(id)).length;return '<button type="button" data-review-session="'+id+'" aria-pressed="'+(id===initial)+'" aria-label="'+safe(reviewSessionLabel(id)+' · '+uiCount(count,'work log','work logs'))+'"><span>'+safe(reviewSessionLabel(id))+'</span><small>'+count+'</small></button>'}).join('')+'</div>':'';
 const rows=acts.map((act,idx)=>'<div class="rating-activity" data-review-work-log="'+idx+'" data-review-members="'+safe((members[idx]||['other']).join(' '))+'" '+(idx===active[0]?'':'hidden')+'>'+ratingNoteMarkup(act,acts.length===1?'Accomplishments':tr("Work log ")+(idx+1),logs[idx])+ratingControl('rate_'+e.date+'-'+idx,w.review.activityRatings?.[e.date+'-'+idx],short(e.date)+' · '+tr("Work log ")+(idx+1))+'</div>').join('');
 return '<div class="rating-day review-session-day" data-review-session-day data-review-current-session="'+initial+'">'+head+tabs+rows+reviewLogNavigator(active.length)+'</div>';
}
function changeReviewLog(card,session,step=0){
 if(!card?.closest('#reviewForm')||state.reviews[weekSelected]?.signed)return;
 const rows=[...card.querySelectorAll('[data-review-work-log]')],active=session||card.dataset.reviewCurrentSession;
 if(!['am','pm','both','other'].includes(active))return;
 const subset=rows.filter(row=>row.dataset.reviewMembers.split(' ').includes(active)).sort((a,b)=>a.dataset.reviewMembers.split(' ').length-b.dataset.reviewMembers.split(' ').length||Number(a.dataset.reviewWorkLog)-Number(b.dataset.reviewWorkLog));if(!subset.length)return;
 const previous=card.reviewPositions||(card.reviewPositions=Object.create(null));
 const position=Math.max(0,Math.min(subset.length-1,(previous[active]||0)+step));
 previous[active]=position;card.dataset.reviewCurrentSession=active;
 rows.forEach(row=>{row.hidden=row!==subset[position]});
 card.querySelectorAll('[data-review-session]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.reviewSession===active)));
 const nav=card.querySelector('[data-review-log-nav]');if(nav){nav.hidden=subset.length<2;nav.querySelector('[data-review-log-position]').textContent=assistantChatText('Log','Tala')+' '+(position+1)+' / '+subset.length;nav.querySelector('[data-review-step="-1"]').disabled=position===0;nav.querySelector('[data-review-step="1"]').disabled=position===subset.length-1;}
}
document.addEventListener('click',ev=>{
 const b=ev.target.closest?.('[data-review-session],[data-review-step]');if(!b||b.disabled)return;
 const card=b.closest('[data-review-session-day]');if(!card)return;
 changeReviewLog(card,b.dataset.reviewSession||null,b.hasAttribute('data-review-step')?Number(b.dataset.reviewStep):0);
});

function renderActivityRatings(w){
 const days=w.es.filter(e=>e.status==='Present').sort((a,b)=>b.date.localeCompare(a.date)),legacy=reportActivityMode(w.review)==='lines';
 if(!days.length)return '';
 return '<section class="review-activities">'+section(legacy?'Activity Ratings':'Work Log Ratings',legacy?tr("Original activity grouping retained."):tr("Rate each saved work log using the signed report."))+days.map(e=>{
  const acts=reportActivities(e,w.review);
  const head='<div class="rating-date"><span class="r-icon tone-clipboard">'+ico('calendar')+'</span><strong>'+safe(dateLabel(e.date))+'</strong><small>'+acts.length+' '+(legacy?'activit'+(acts.length===1?'y':'ies'):'work log'+(acts.length===1?'':'s'))+'</small></div>';
  if(!legacy)return workLogRatingCard(e,w,head);
  const p=listPage(acts,'rating:'+e.date,8);
  return '<div class="rating-day" data-rating-page-key="'+safe(p.key)+'">'+head+acts.map((act,idx)=>'<div class="rating-activity" '+(idx<p.start||idx>=p.start+p.size?'hidden':'')+'>'+ratingNoteMarkup(act,legacy?tr("Activity ")+(idx+1):acts.length===1?'Accomplishments':tr("Work log ")+(idx+1),legacy?null:logsOf(e)[idx])+ratingControl('rate_'+e.date+'-'+idx,w.review.activityRatings?.[e.date+'-'+idx],short(e.date)+' · '+(legacy?tr("Activity "):tr("Work log "))+(idx+1))+'</div>').join('')+'<div class="rating-page-controls">'+listPager(p,'Activity Ratings')+'</div></div>'
 }).join('')+'</section>'
}
let ratingTarget=null;
function openRatingPicker(name){
 const form=by('reviewForm');if(!form)return;
 const input=form.elements.namedItem(name);if(!input||input.type!=='hidden')return;
 const button=[...form.querySelectorAll('[data-action="pickRating"]')].find(b=>b.dataset.id===name);if(!button)return;
 ratingTarget={input,button};const v=input.value;
 const choice=(value,label)=>'<button type="button" data-action="chooseRating" data-id="'+safe(value)+'" aria-pressed="'+(v===value)+'" class="rating-option '+(v===value?'selected':'')+'" data-rating-tone="'+ratingTone(value)+'">'+safe(label)+'</button>';
 showDialog((uiLanguage()==="fil"?"<div class=\"dialog-head\"><div><h2>Pumili ng Marka</h2><small>":"<div class=\"dialog-head\"><div><h2>Choose Rating</h2><small>")+safe(button.dataset.label)+(uiLanguage()==="fil"?"</small></div><button type=\"button\" class=\"icon\" data-action=\"close\" aria-label=\"Isara\">":"</small></div><button type=\"button\" class=\"icon\" data-action=\"close\" aria-label=\"Close\">")+ico('x')+(uiLanguage()==="fil"?"</button></div><p class=\"rating-instruction\">Piliin ang aktuwal na markang itinala ng supervisor.</p>":"</button></div><p class=\"rating-instruction\">Select the actual score recorded by your supervisor.</p>")+ratingLegend()+(isLegacyRating(v)?(uiLanguage()==="fil"?"<p class=\"rating-legacy-note\">Dating naitala: <strong>":"<p class=\"rating-legacy-note\">Previously recorded: <strong>")+safe(v)+(uiLanguage()==="fil"?"</strong>. Mananatili ito hanggang pumili ka ng bagong marka.</p>":"</strong>. It will remain unchanged until you choose a new rating.</p>"):'')+'<div class="rating-options">'+ratingValues.slice(0,8).map(v=>choice(v,v)).join('')+'<div class="rating-final-row">'+ratingValues.slice(8).map(v=>choice(v,v)).join('')+'</div><div class="rating-clear">'+choice('','Not recorded')+'</div></div>');
}
function chooseRating(v){
 if(!ratingTarget||v!==''&&!ratingValues.includes(v))return;
 const {input,button}=ratingTarget;ratingTarget=null;
 if(!input.isConnected||!button.isConnected){closeDialog();return}
 input.value=v;button.classList.toggle('has-rating',!!v);button.dataset.ratingTone=ratingTone(v);button.querySelector('.rating-value').textContent=v||tr('Not recorded');button.setAttribute('aria-label',tr(button.dataset.label)+': '+(v||tr('Not recorded'))+tr(", choose rating"));closeDialog();button.focus({preventScroll:true});
}
function weeklyPreviewDays(w){
 const t=assistantChatText;
 return '<div class="weekly-preview-days screen-only" aria-label="'+safe(t('Daily accomplishments','Mga nagawa sa araw'))+'">'+[...w.es].sort((a,b)=>b.date.localeCompare(a.date)).map(e=>{
  const legacy=reportActivityMode(w.review)==='lines',acts=reportActivities(e,w.review),ratings=acts.map((_,i)=>w.review.activityRatings?.[e.date+'-'+i]),logs=logsOf(e),p=listPage(acts,'weekly:'+e.date,8);
  const status=tr(e.status)+(e.status==='Present'?' · '+uiCount(logs.length,'work log','work logs'):'');
  const hasNotes=logs.some(l=>[l.notes,l.learned,l.conclusion].some(x=>String(x||'').trim()));
  const legacyShifts=legacy&&e.status==='Present'?'<div class="weekly-collapsed-shifts">'+logs.map(l=>workLogShiftLine(l)).join('')+'</div>':'';
  const rows='<ul class="weekly-activity-list">'+p.items.map((act,index)=>{const i=p.start+index,shift=!legacy&&e.status==='Present'?workLogShiftLine(logs[i]):'',actualNote=legacy?String(e.notes||'').trim(): e.status==='Present'?String(logs[i]?.notes||'').trim():String(e.notes||'').trim();return shift||actualNote||ratings[i]?'<li><span>'+shift+(actualNote?safe(act):'')+'</span>'+reportRating(ratings[i])+'</li>':''}).join('')+'</ul>'+listPager(p,tr("Daily Accomplishments"));
  const missing=!hasNotes&&e.status==='Present'?'<p class="weekly-empty-note">'+safe(tr('No accomplishments recorded'))+'</p>':e.status!=='Present'&&!String(e.notes||'').trim()&&!ratings.some(Boolean)?'<p class="weekly-empty-note">'+safe(t('No remarks recorded','Walang naitalang puna'))+'</p>':'';
  const action=e.status==='Present'&&!w.review.signed?'<div class="weekly-report-action"><button type="button" class="record-report-link" data-action="reportEdit" data-id="'+safe(e.date)+'" aria-label="'+safe(t('Write or edit accomplishment report','Isulat o i-edit ang ulat'))+'">'+ico('clipboard')+'<span>'+safe(t('Write / Edit Report','Isulat / i-edit ang ulat'))+'</span></button></div>':'';
  return '<details class="weekly-day-card weekly-day-disclosure" data-page-details="'+safe(p.key)+'" data-list-section="'+safe(p.key)+'"><summary class="weekly-day-header"><span class="weekly-date-icon">'+ico('calendar')+'</span><span class="weekly-day-title"><strong>'+safe(displayDate(e.date,true))+'</strong><small>'+safe(status)+'</small></span><span class="weekly-day-hours" aria-label="'+safe(hr(calculate(e).minutes)+tr(" credited"))+'">'+hrDisplay(calculate(e).minutes)+'</span><span class="weekly-day-chevron" aria-hidden="true">'+ico('chevron')+'</span></summary><div class="weekly-expanded-details">'+legacyShifts+rows+missing+action+'</div></details>'
 }).join('')+'</div>'
}
function weekly(){let ws=weeks().filter(w=>w.es.length);if(!ws.length)return heading(tr("Weekly Reports"),tr("Summarize actual activities and record supervisor approval."))+startBanner()+'<section class="card">'+empty(tr("No reports yet"),tr("Weekly reports are generated automatically from saved daily entries."),btn(tr("Go to Daily Log"),'daily','clock',true))+'</section>';let w=ws.find(x=>x.key===weekSelected)||ws.at(-1);weekSelected=w.key;if(w.review.signed)reviewMode=false;return (reviewMode?heading(tr("Supervisor Review"),'Week '+w.index+' · '+short(w.start)+' – '+short(w.end)):reportHeading(tr("Weekly Reports"),tr('Reporting week ends on Sunday.'),reportAction("Print / PDF",'printOptions','printer')))+'<section class="card weekly-report-preview"><div class="filters no-print week-toolbar"><label class="field">'+safe(tr('Report Week'))+'<select id="week">'+ws.map(x=>'<option value="'+safe(x.key)+'" '+(x.key===w.key?'selected':'')+'>'+tr('Week ')+x.index+' · '+displayDate(x.start,true)+' – '+displayDate(x.end,true)+'</option>').join('')+'</select></label><div style="align-self:end;text-align:right">'+badge(w.review.signed?'Sign-off recorded':'Awaiting sign-off',w.review.signed?'green':'orange')+'</div></div>'+(w.es.some(e=>excessHours(e)>0)?infoDisclosure('weekly-cap',tr("Session credit limits applied"),'Actual times are retained. Only 8:00 AM–12:00 PM and 1:00–5:00 PM count, up to 4h per session and 8h per day. '+(w.review.signed?'Verify any changed totals with your supervisor if the report was signed earlier.':tr("Confirm credited hours with your supervisor."))):'')+'<div class="report-preview-guide no-print"><div class="report-guide-top"><strong>'+safe(tr('Report Preview'))+'</strong><span class="report-readonly-tag">'+safe(tr('Read-only'))+'</span></div><div class="report-guide-bottom"><small>'+safe(tr('From daily logs. Record approved reviews only.'))+'</small><button type="button" class="btn secondary soft" data-action="reviewJump">'+ico(w.review.signed?'lock':'edit')+safe(tr(w.review.signed?'Reopen signed review':'Record review'))+'</button></div></div><div class="print-doc"><div class="doccenter"><h2>WEEKLY ACTIVITY REPORT</h2><p>Visayas State University · Faculty of Computing</p><p>Week '+w.index+' | '+dateLabel(w.start)+' – '+dateLabel(w.end)+'</p></div><div class="doc-meta"><div><b>Student</b><span>'+safe((DEMO?'DEMO — ':'')+(state.profile.name||'Not set'))+'</span></div><div><b>Department</b><span>'+safe(state.profile.department||'Not set')+'</span></div><div class="wide"><b>Host</b><span>'+safe(state.profile.host||'Not set')+'</span></div></div>'+weeklyPreviewDays(w)+'<div class="table-wrap weekly-print-table"><table><thead><tr><th>Date</th><th>Work / accomplishments</th><th>Credited hours</th><th>Supervisor rating</th></tr></thead><tbody>'+w.es.flatMap(e=>reportActivities(e,w.review).map((act,i,acts)=>'<tr class="activity-row '+(i===0?'activity-first ':'activity-cont ')+(i===acts.length-1?'activity-last':'')+'"><td class="no-wrap">'+(i===0?short(e.date):'')+'</td><td>'+safe(act).replace(/\n/g,'<br>')+'</td><td>'+(i===0?fmt(calculate(e).minutes):'')+'</td><td>'+reportRating(w.review.activityRatings?.[e.date+'-'+i])+'</td></tr>')).join('')+'<tr class="weekly-total-row"><td colspan="2"><strong>Weekly Total</strong></td><td><strong>'+fmt(w.minutes)+'</strong></td><td></td></tr></tbody></table></div><div class="weekly-summary"><p class="weekly-summary-metrics"><span class="weekly-summary-metric weekly-week-total screen-only"><b>'+safe(uiLanguage()==='fil'?'Kabuuan ng linggo':'Weekly total')+'</b><span class="weekly-summary-value">'+hrDisplay(w.minutes)+'</span></span><span class="weekly-summary-metric"><b>'+('<span class="screen-only">'+safe(uiLanguage()==='fil'?'Kabuuang oras':'Cumulative hours')+'</span><span class="print-only">Cumulative hours to date:</span>')+'</b><span class="weekly-summary-value">'+hrDisplay(total(entries().filter(e=>e.date<=w.end)))+'</span></span> <span class="weekly-summary-metric"><b>'+screenPrintLabel("Overall rating:")+'</b><span class="weekly-summary-value rating-summary-value" data-rating-tone="'+ratingTone(w.review.rating)+'">'+(w.review.rating?safe(w.review.rating):'<span class="screen-only muted">Not recorded</span><span class="print-only">________</span>')+'</span></span></p><p class="weekly-summary-detail weekly-remarks"><b>'+screenPrintLabel("Supervisor remarks:")+'</b><span> '+(w.review.remarks?safe(w.review.remarks):'<span class="screen-only muted">Not recorded</span><span class="print-only">________________________________________________</span>')+'</span></p><div class="sign print-only"><div><span>'+safe(state.profile.name||'Student intern')+' / Signature</span></div><div><span>'+safe(state.profile.supervisor||'Direct supervisor')+' / Signature</span></div></div><p class="weekly-summary-detail weekly-signed"><b>'+screenPrintLabel("Signed date:")+'</b><span> '+(w.review.signed?safe(dateLabel(w.review.signed)):'<span class="screen-only muted">Not recorded</span><span class="print-only">________________</span>')+'</span></p><p class="print-only">Hours credited: 8:00 AM–12:00 PM and 1:00–5:00 PM only, up to 4h/session and 8h/day. Verify actual work with your supervisor. Decimal hours: 0.5 = 30 minutes. Record only actual signed evaluation.</p><p class="screen-only muted weekly-summary-foot">'+safe(tr('Signature lines appear in the printed report.'))+'</p></div></div></section><section id="reviewSection" class="card stack print-hide">'+(w.es.some(e=>e.status==='Present')?'':section(tr("Evaluation Details"),tr("Use the actual signed report.")))+'<form id="reviewForm">'+renderActivityRatings(w)+'<section class="review-evaluation-panel"><div class="formgrid"><div class="field"><div class="review-evaluation-head"><span>Overall Rating</span></div>'+infoDisclosure('review-approval',tr("Review Information"),tr("This is a personal record, not digital supervisor approval. Record the actual signed report. Signed weeks stay locked until you reopen them; the prior review stays in Record History."))+ratingControl('rating',w.review.rating,'Overall Rating')+'</div><label class="field">Signed On<input name="signed" type="date" max="'+today()+'" value="'+safe(w.review.signed||'')+'"></label><label class="field full">Remarks<textarea name="remarks" placeholder="Optional feedback from the supervisor">'+safe(w.review.remarks||'')+'</textarea></label>'+'</div><div class="review-save-panel no-print"><div class="form-actions"><button class="btn secondary" data-action="reviewCancel" type="button">Cancel</button><button class="btn" type="submit">Save review</button></div><div class="err" id="reviewError" role="alert"></div></div></section></form></section>'}
function validCheckKey(k){const m=/^(\d+)-(\d+)$/.exec(k);return !!m&&!!groups[Number(m[1])]&&Number(m[2])<groups[Number(m[1])][1].length&&k===Number(m[1])+'-'+Number(m[2])}
function checkDetail(k){const d=state.checkDetails?.[k];return {status:state.checks[k]?'Completed':d?.status==='Submitted'?'Submitted':'Not started',date:d?.date||'',note:d?.note||''}}
function validCheckDetails(d,checks){return validBackupObject(d)&&Object.entries(d).every(([k,v])=>validCheckKey(k)&&validBackupObject(v)&&['Not started','Submitted','Completed'].includes(v.status)&&(v.status==='Completed')===!!checks[k]&&typeof v.date==='string'&&(!v.date||validDate(v.date)&&v.date<=today())&&typeof v.note==='string'&&v.note.length<=400)}
function persistCheckDetail(k,status,date,note){
 if(!validCheckKey(k)||!['Not started','Submitted','Completed'].includes(status)||date&&(!validDate(date)||date>today())||typeof note!=='string'||note.length>400)return false;
 state.checks[k]=status==='Completed';state.checkDetails={...(state.checkDetails||{}),[k]:{status,date,note:note.trim()}};
 const [phase,index]=k.split('-').map(Number);return save({kind:'requirements',title:'Requirement '+status.toLowerCase(),desc:groups[phase][1][index],tab:phase})
}
function persistChecklistToggle(k,checked){
 if(!validCheckKey(k))return false;state.checks[k]=!!checked;
 if(state.checkDetails?.[k]){const last=state.checkDetails[k];state.checkDetails={...state.checkDetails,[k]:{...last,status:checked?'Completed':'Not started',date:checked?today():''}}}
 const [phase,index]=k.split('-').map(Number);return save({kind:'requirements',title:checked?'Requirement completed':'Requirement reopened',desc:groups[phase][1][index],tab:phase})
}
function checklist(){let g=groups[checkTab],n=g[1].length,done=g[1].filter((_,j)=>state.checks[checkTab+'-'+j]===true).length,percent=Math.round(done/n*1000)/10;let title=tr(['Before OJT','During OJT','Completion'][checkTab])+' '+tr('checklist');return heading(tr("Requirements"),tr("Track document readiness before, during and after internship."))+'<section class="card">'+section(title,done+' '+tr('of')+' '+n+' '+tr('marked complete'),'<span class="check-percent" aria-label="'+percent+' percent complete">'+percent+'%</span>')+(uiLanguage()==="fil"?"<progress aria-label=\"Pagkumpleto ng Checklist\" value=\"":"<progress aria-label=\"Checklist completion\" value=\"")+done+'" max="'+n+'"></progress><div class="tabs '+(previousCheckTab!==checkTab?'is-sliding':'')+'" style="margin-top:17px;--from:'+previousCheckTab+';--to:'+checkTab+'">'+['Before OJT','During OJT','Completion'].map((x,i)=>'<button class="tab '+(i===checkTab?'active':'')+'" aria-pressed="'+(i===checkTab)+'" data-action="checktab" data-id="'+i+'">'+safe(tr(x))+'</button>').join('')+'</div>'+g[1].map((x,i)=>{let k=checkTab+'-'+i;return '<div class="checkrow"><input type="checkbox" id="req'+k+'" data-check="'+k+'" '+(state.checks[k]?'checked':'')+'><label for="req'+k+'">'+safe(tr(x))+'</label></div>'}).join('')+'</section>'}

function validProfilePhoto(value){return typeof value==='string'&&value.length<=180000&&/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/=]+$/.test(value)}
function avatarContent(){return validProfilePhoto(state.profilePhoto)?'<img class="avatar-photo" src="'+safe(state.profilePhoto)+'" alt="">':safe(profileInitials())}
function persistProfilePhoto(value){
 if(value!==''&&!validProfilePhoto(value))return false;
 state.profilePhoto=value;return save()
}
function openPhotoOptions(){
 const has=validProfilePhoto(state.profilePhoto);
 showDialog((uiLanguage()==="fil"?"<div class=\"dialog-head\"><h2>Larawan sa Profile</h2><button type=\"button\" class=\"icon\" data-action=\"close\" aria-label=\"Isara\">":"<div class=\"dialog-head\"><h2>Profile Picture</h2><button type=\"button\" class=\"icon\" data-action=\"close\" aria-label=\"Close\">")+ico('x')+'</button></div><div class="photo-preview"><span class="profile-big-avatar">'+avatarContent()+'</span><div><strong>'+safe(state.profile.name||'Student intern')+(uiLanguage()==="fil"?"</strong><small>Sa device lamang na ito naka-save</small></div></div><div class=\"photo-choices\"><button type=\"button\" data-action=\"takeProfilePhoto\"><span class=\"photo-choice-icon\">":"</strong><small>Saved on this device only</small></div></div><div class=\"photo-choices\"><button type=\"button\" data-action=\"takeProfilePhoto\"><span class=\"photo-choice-icon\">")+ico('camera')+(uiLanguage()==="fil"?"</span><span><strong>Kumuha ng larawan</strong><small>Gamitin ang camera ng device</small></span>":"</span><span><strong>Take photo</strong><small>Use your device camera</small></span>")+ico('chevron')+'</button><button type="button" data-action="chooseProfilePhoto"><span class="photo-choice-icon">'+ico('image')+(uiLanguage()==="fil"?"</span><span><strong>Pumili mula sa gallery</strong><small>Pumili ng kasalukuyang larawan</small></span>":"</span><span><strong>Choose from gallery</strong><small>Select an existing picture</small></span>")+ico('chevron')+'</button>'+(has?'<button type="button" data-action="removeProfilePhoto"><span class="photo-choice-icon photo-remove">'+ico('trash')+(uiLanguage()==="fil"?"</span><span><strong>Alisin ang larawan</strong><small>Ibalik ang inisyal</small></span>":"</span><span><strong>Remove photo</strong><small>Restore your initials</small></span>")+ico('chevron')+'</button>':'')+(uiLanguage()==="fil"?"</div><div class=\"form-actions\"><button class=\"btn secondary\" type=\"button\" data-action=\"close\">Kanselahin</button></div>":"</div><div class=\"form-actions\"><button class=\"btn secondary\" type=\"button\" data-action=\"close\">Cancel</button></div>"))
}
function profilePhotoResult(value){
 if(!persistProfilePhoto(value)){toast('Photo could not be saved. Your existing profile is unchanged.');return false}
 if(by('dialog').open)closeDialog();render();toast(value?'Profile photo saved':'Profile photo removed');return true
}
function profilePhotoError(){toast(tr("Unable to open this photo. Try another picture."))}
function selectProfilePhoto(camera){
 if(typeof OJTNative!=='undefined'&&typeof OJTNative.selectProfilePhoto==='function'){OJTNative.selectProfilePhoto(!!camera);return}
 const input=document.createElement('input');input.type='file';input.accept='image/*';if(camera)input.setAttribute('capture','user');
 input.onchange=async()=>{const file=input.files?.[0];if(!file)return;try{
 if(!file.type.startsWith('image/')||file.size>20*1024*1024)throw Error('invalid');
 const url=URL.createObjectURL(file);
 try {
 const img=new Image();img.src=url;await img.decode();if(!img.width||!img.height)throw Error('image');
 const canvas=document.createElement('canvas');canvas.width=canvas.height=256;const c=canvas.getContext('2d');const size=Math.min(img.width,img.height);c.fillStyle='#fff';c.fillRect(0,0,256,256);c.drawImage(img,(img.width-size)/2,(img.height-size)/2,size,size,0,0,256,256);profilePhotoResult(canvas.toDataURL('image/jpeg',.86));
 }finally{URL.revokeObjectURL(url)}
 }catch(e){profilePhotoError()}finally{input.remove()}};input.addEventListener("cancel",()=>input.remove(),{once:true});input.hidden=true;document.body.appendChild(input);input.click()
}

function profileInitials(){const names=String(state.profile.name||'').trim().split(/\s+/).filter(Boolean);return names.length>1?(names[0][0]+names[names.length-1][0]).toUpperCase():names.length?names[0][0].toUpperCase():'IT'}
function pref(k){return state.notificationPrefs?.[k]!==false}
function validReminder(r){return !!r&&typeof r.id==='string'&&r.id.length<=80&&typeof r.title==='string'&&r.title.trim().length>0&&r.title.length<=120&&validDate(r.date)&&/^([01]\d|2[0-3]):[0-5]\d$/.test(r.time)&&typeof r.done==='boolean'}
function reminderItems(){return (Array.isArray(state.reminders)?state.reminders:[]).filter(validReminder).sort((a,b)=>reminderAt(a)-reminderAt(b))}
function reminderAt(r){return Date.parse(r.date+'T'+r.time+':00+08:00')}
function reminderLabel(r){return displayDate(r.date)+' · '+showTime(r.time)}
function dueReminders(now=Date.now()){return pref('custom')?reminderItems().filter(r=>!r.done&&reminderAt(r)<=now):[]}
function reminders(){
 const list=reminderItems(),pending=list.filter(r=>!r.done),done=list.filter(r=>r.done),up=listPage(pending,'reminders-upcoming',8),finished=listPage(done,'reminders-completed',8);
 const item=r=>'<div class="profile-row reminder-item"><button type="button" class="reminder-check '+(r.done?'checked':'')+'" data-action="reminderToggle" data-id="'+safe(r.id)+'" aria-label="'+(r.done?'Reopen':'Complete')+' reminder" aria-pressed="'+(r.done?'true':'false')+'">'+ico(r.done?'check':'clock')+'</button><div class="profile-row-copy"><strong>'+safe(r.title)+'</strong><small>'+safe(reminderLabel(r))+(r.done?tr(" · Completed"):reminderAt(r)<=Date.now()?tr(" · Due"):'')+'</small></div><button class="icon reminder-edit" type="button" data-action="reminderEdit" data-id="'+safe(r.id)+(uiLanguage()==="fil"?"\" aria-label=\"I-edit ang paalala\">":"\" aria-label=\"Edit reminder\">")+ico('edit')+'</button></div>';
 return profilePage((uiLanguage()==="fil"?"<div class=\"reminder-heading\"><div><strong>Mga dating paalala</strong><small>Napananatili ang mga kasalukuyang paalala. Awtomatiko ang mga bagong paalala.</small></div></div>":"<div class=\"reminder-heading\"><div><strong>Previously Scheduled Reminders</strong><small>Existing reminders are retained. New reminders are automatic.</small></div></div>")+profileGroup(tr("Upcoming"),pending.length?up.items.map(item).join('')+listPager(up,tr("Upcoming reminders")):'<div class="profile-empty">'+ico('clock')+(uiLanguage()==="fil"?"<strong>Walang nakatakdang paalala</strong><small>Makikita na ang awtomatikong mga paalala sa Mga Abiso.</small></div>":"<strong>No scheduled reminders</strong><small>Automatic reminders now appear in Notifications.</small></div>"))+(done.length?profileGroup(tr("Completed"),finished.items.map(item).join('')+listPager(finished,tr("Completed reminders"))):''))
}
function editReminder(id=''){
 const r=reminderItems().find(x=>x.id===id);
 showDialog('<div class="dialog-head"><h2>'+safe(uiLanguage()==='fil'?tr(r?'Edit reminder':'Add reminder'):(r?'Edit Reminder':'Add Reminder'))+(uiLanguage()==="fil"?"</h2><button class=\"icon\" data-action=\"close\" aria-label=\"Isara\">":"</h2><button class=\"icon\" data-action=\"close\" aria-label=\"Close\">")+ico('x')+'</button></div><form id="reminderForm" data-id="'+safe(r?.id||'')+(uiLanguage()==="fil"?"\"><div class=\"formgrid\"><label class=\"field full\">Paalala<input name=\"title\" maxlength=\"120\" required placeholder=\"hal. Isumite ang lingguhang ulat\" value=\"":"\"><div class=\"formgrid\"><label class=\"field full\">Reminder<input name=\"title\" maxlength=\"120\" required placeholder=\"e.g. Submit weekly report\" value=\"")+safe(r?.title||'')+(uiLanguage()==="fil"?"\"></label><label class=\"field\">Petsa<input type=\"date\" name=\"date\" required value=\"":"\"></label><label class=\"field\">Date<input type=\"date\" name=\"date\" required value=\"")+safe(r?.date||today())+(uiLanguage()==="fil"?"\"></label><label class=\"field\">Oras (PH)<input type=\"time\" name=\"time\" required value=\"":"\"></label><label class=\"field\">Time (PH)<input type=\"time\" name=\"time\" required value=\"")+safe(r?.time||'17:00')+'"></label></div><div class="err" id="reminderError"></div><div class="form-actions">'+(r?'<button class="btn danger" type="button" data-action="reminderDelete" data-id="'+safe(id)+(uiLanguage()==="fil"?"\">Burahin</button>":"\">Delete</button>"):'')+(uiLanguage()==="fil"?"<button class=\"btn secondary\" type=\"button\" data-action=\"close\">Kanselahin</button><button class=\"btn\" type=\"submit\">I-save</button></div></form>":"<button class=\"btn secondary\" type=\"button\" data-action=\"close\">Cancel</button><button class=\"btn\" type=\"submit\">Save</button></div></form>"))
}
function saveReminder(form){
 const d=Object.fromEntries(new FormData(form)),existing=reminderItems().find(r=>r.id===form.dataset.id),r={id:existing?.id||('r-'+Date.now()+'-'+Math.random().toString(36).slice(2,8)),title:String(d.title||'').trim(),date:d.date,time:d.time,done:existing?.done||false};
 if(!validReminder(r)){by('reminderError').textContent=tr('Enter a reminder, date and time.');return}
 const before=state.reminders;state.reminders=[...reminderItems().filter(x=>x.id!==r.id),r];
 if(!save()){state.reminders=before;by('reminderError').textContent=tr('Not saved. Reload before retrying.');return}
 closeDialog();render();toast('Reminder saved')
}
// Offer a conditional attendance check rather than assuming the host’s actual shift schedule.
// Optional, explicitly confirmed time windows. Approved daily duration remains authoritative.
const DEFAULT_SESSION_REMINDER=Object.freeze({amIn:'08:00',amOut:'12:00',pmIn:'13:00',pmOut:'17:00',grace:5});
function validSessionReminderSchedule(v){
 if(!v||typeof v!=='object'||Array.isArray(v)||Object.keys(v).some(k=>!['amIn','amOut','pmIn','pmOut','grace'].includes(k))||![5,10,15].includes(v.grace))return false;
 const times=['amIn','amOut','pmIn','pmOut'];if(times.some(k=>typeof v[k]!=='string'))return false;
 const pairs=['am','pm'].map(k=>[v[k+'In'],v[k+'Out']]);let sum=0,prev=-1;
 for(const [a,b] of pairs){if(!a&&!b)continue;const start=timeValue(a),end=timeValue(b);if(!Number.isFinite(start)||!Number.isFinite(end)||start<prev||end<=start)return false;sum+=end-start;prev=end}
 if(pairs[0][0]&&timeValue(pairs[0][0])>=720||pairs[1][0]&&timeValue(pairs[1][0])<720)return false;
 return sum>0&&sum<=DAILY_CREDIT_CAP;
}
function sessionReminderWithinCreditWindows(cfg){
 return validSessionReminderSchedule(cfg)&&['am','pm'].every(k=>{
  if(!cfg[k+'In']&&!cfg[k+'Out'])return true;
  const [lo,hi]=SESSION_CREDIT_WINDOWS[k];
  return timeValue(cfg[k+'In'])>=lo&&timeValue(cfg[k+'Out'])<=hi
 });
}
function sessionReminderConfig(p=state.profile){return sessionReminderWithinCreditWindows(p.sessionReminderSchedule)?p.sessionReminderSchedule:null}
function sessionReminderDuration(cfg){return ['am','pm'].reduce((n,k)=>n+(cfg[k+'In']&&cfg[k+'Out']?timeValue(cfg[k+'Out'])-timeValue(cfg[k+'In']):0),0)}
function sessionReminderCopy(cfg){
 if(!cfg)return assistantChatText('Set your approved time windows','Itakda ang aprubadong oras');
 const label=k=>cfg[k+'In']&&cfg[k+'Out']?showTime(cfg[k+'In'])+'–'+showTime(cfg[k+'Out']):'';
 return ['am','pm'].map(label).filter(Boolean).join(' · ')+' · '+cfg.grace+' '+assistantChatText('min grace','min palugit');
}
function dailySessionNotices(now=Date.now(),p=state.profile,records=state.entries,session=liveSession(),english=false){
 const t=english?assistantAnswerText:assistantChatText;
 const day=liveDate(now),cfg=sessionReminderConfig(p),plan=scheduleForDate(day,p);
 const cutoff=!DEMO&&pref('attendance')&&total()<GOAL&&session?.end===null?liveCutoffPlan(session,now,p,records):null;
 const cutoffNotice=cutoff&&now>=cutoff.at?{icon:'clock',title:t(cutoff.slot==='am'?'Morning time out not recorded':'Afternoon time out not recorded',cutoff.slot==='am'?'Walang time out · Umaga':'Walang time out · Hapon'),desc:t('Review your actual time out. Confirm the attendance draft if correct.','Suriin ang aktuwal na time out. Kumpirmahin ang draft kung tama.'),screen:'daily',date:day,dueAt:liveCutoffReminderAt(cutoff,cfg,plan),cycle:'session-check:'+day+':'+cutoff.slot+':out',assistantAction:'clock',sessionSlot:cutoff.slot,sessionCheck:'out'}:null;
 const initial=cutoffNotice?[cutoffNotice]:[];
 if(DEMO||!pref('attendance')||!cfg||!profileReady(p)||!validDate(p.start)||day<p.start||!plan||plan!==sessionReminderDuration(cfg)||signedWeek(day)||total()>=GOAL)return initial;
 const e=records.find(r=>r.date===day);if(e&&e.status!=='Present')return [];
 const out=initial,grace=cfg.grace*60000;
 const active=session&&liveDate(session.start)===day&&session.start<=now;
 // A stopped, unsaved timer is already handled by the review reminder; do not duplicate it.
 const slotActive=k=>active&&((timeValue(liveTime(session.start))<720?'am':'pm')===k);
 for(const k of ['am','pm']){
  if(cutoffNotice?.sessionSlot===k||!cfg[k+'In']||!cfg[k+'Out'])continue;
  const startAt=Date.parse(day+'T'+cfg[k+'In']+':00+08:00'),endAt=Date.parse(day+'T'+cfg[k+'Out']+':00+08:00');
  const saved=e?logsOf(e):[],hasIn=saved.some(l=>Number.isFinite(timeValue(l[k+'In']))),hasOut=saved.some(l=>Number.isFinite(timeValue(l[k+'Out'])));
  const inRecorded=hasIn||slotActive(k),outRecorded=hasOut||slotActive(k)&&session.end!==null;
  const label=k==='am'?'Morning':'Afternoon',fil=k==='am'?'Umaga':'Hapon';
  if(outRecorded)continue;
  let kind='',title='',desc='',dueAt=0,action='log';
  if(now>=endAt+grace){
   kind='out';dueAt=endAt+grace;
   if(!inRecorded){title=label+' session needs review';desc=t('No time in/out is saved. Record actual attendance or status.','Walang naka-save na time in/out. Itala ang tunay na pagpasok o katayuan.')}
   else{title=label+' time out not recorded';desc=t('Check your actual time out and save the session.','Suriin ang tunay na time out at i-save ang sesyon.');if(slotActive(k))action='clock'}
  }else if(now>=startAt+grace&&!inRecorded){kind='in';dueAt=startAt+grace;title=label+' time in not recorded';desc=t('If you are working, record actual time in.','Kung nagtatrabaho ka, itala ang tunay na time in.')}
  if(kind){if(!english&&uiLanguage()==='fil')title=kind==='in'?'Walang time in · '+fil:!inRecorded?'Suriin ang sesyon · '+fil:'Walang time out · '+fil;
   out.push({icon:'clock',title,desc,screen:'daily',date:day,dueAt,cycle:'session-check:'+day+':'+k+':'+kind,assistantAction:action,sessionSlot:k,sessionCheck:kind});
  }
 }
 return out;
}
function editSessionReminderTimes(){
 const t=assistantChatText,cfg=sessionReminderConfig()||DEFAULT_SESSION_REMINDER;
 const fields=(k,en,fil)=>'<div class="session-schedule-row"><strong>'+safe(t(en,fil))+'</strong><label><span>'+safe(t('Time In','Time In'))+'</span><input type="time" name="'+k+'In" value="'+safe(cfg[k+'In'])+'"></label><label><span>'+safe(t('Time Out','Time Out'))+'</span><input type="time" name="'+k+'Out" value="'+safe(cfg[k+'Out'])+'"></label></div>';
 showDialog('<div class="dialog-head"><div><h2>'+safe(t('Session Reminders','Mga paalala sa sesyon'))+'</h2><small>'+safe(t('Confirm your actual approved schedule','Kumpirmahin ang aprubadong iskedyul'))+'</small></div><button type="button" class="icon" data-action="close" aria-label="'+safe(t('Close','Isara'))+'">'+ico('x')+'</button></div><form id="sessionReminderForm" class="session-reminder-form">'+fields('am','Morning','Umaga')+fields('pm','Afternoon','Hapon')+'<label class="session-grace-label"><strong>'+safe(t('Reminder grace period','Palugit ng paalala'))+'</strong><select name="grace">'+[5,10,15].map(v=>'<option value="'+v+'" '+(cfg.grace===v?'selected':'')+'>'+v+' '+safe(t('minutes','minuto'))+'</option>').join('')+'</select></label><p class="muted small">'+safe(t('Leave both times blank for a session you do not work. Times must be within 8:00 AM–12:00 PM and/or 1:00–5:00 PM. Reminders appear only on approved working days that match the total duration; holidays and exemptions are excluded. They appear in the app or as optional Android phone alerts.','Iwang blangko ang parehong oras kung wala kang ganoong sesyon. Paalala lamang sa mga aprubadong araw na tugma sa kabuuang oras; hindi kasama ang holiday at exemption. Lumalabas ito sa app o bilang opsiyonal na abiso sa Android.'))+'</p><div id="sessionReminderError" class="err" role="alert"></div><div class="form-actions">'+(sessionReminderConfig()?'<button type="button" class="btn secondary" data-action="disableSessionReminders">'+safe(t('Turn off','I-off'))+'</button>':'')+'<button type="submit" class="btn">'+safe(t('Save reminder times','I-save ang oras'))+'</button></div></form>');
 const f=by('sessionReminderForm');f.addEventListener('submit',ev=>{ev.preventDefault();const fd=new FormData(f),next={amIn:String(fd.get('amIn')||''),amOut:String(fd.get('amOut')||''),pmIn:String(fd.get('pmIn')||''),pmOut:String(fd.get('pmOut')||''),grace:Number(fd.get('grace'))};if(!sessionReminderWithinCreditWindows(next)){by('sessionReminderError').textContent=t('Use complete times within 8:00 AM–12:00 PM and/or 1:00–5:00 PM (maximum 4h each).','Gamitin ang kumpletong oras sa loob ng 8:00 AM–12:00 PM at/o 1:00–5:00 PM (hanggang 4h bawat sesyon).');return}state.profile={...state.profile,sessionReminderSchedule:next};if(!save()){by('sessionReminderError').textContent=t('Not saved. Try again.','Hindi na-save. Subukan muli.');return}closeDialog();render();toast(t('Session reminder times saved','Na-save ang oras ng paalala'))});
}
function disableSessionReminders(){const p={...state.profile};delete p.sessionReminderSchedule;state.profile=p;if(save()){closeDialog();render();toast(assistantChatText('Session reminders turned off','Naka-off ang mga paalala sa sesyon'))}}


/* Offline phone reminder plan. Only generic, approved time events leave the WebView
 * for Android's own alarm service; no profile details, text or attendance data. */
const PHONE_REMINDER_HORIZON=21;
const PHONE_REMINDER_KIND=Object.freeze({missing:1,backup:2,amIn:4,amOut:8,pmIn:16,pmOut:32,report:64,requirements:128,tanaw:256,completion:512});
function canPhoneReminders(){
 return typeof OJTNative!=='undefined'&&typeof OJTNative.phoneRemindersEnabled==='function'&&typeof OJTNative.enablePhoneReminders==='function'&&typeof OJTNative.setPhoneReminderPlan==='function';
}
function phoneRemindersEnabled(){
 if(DEMO||!canPhoneReminders())return false;
 try{return OJTNative.phoneRemindersEnabled()===true}catch{return false}
}
function phoneReminderAt(day,time='09:15'){return Date.parse(day+'T'+time+':00+08:00')}
function phoneReminderPlan(now=Date.now(),p=state.profile,records=state.entries,session=liveSession()){
 if(DEMO)return [];
 const day=liveDate(now),nextDay=add(day,1),endOfDay=phoneReminderAt(nextDay,'00:00'),items=[];
 const push=(key,kinds,at,until)=>{if(Number.isSafeInteger(at)&&Number.isSafeInteger(until)&&at<until&&until>now&&at<now+30*86400000&&/^[a-z0-9:-]{1,96}$/.test(key))items.push({key,kinds,at,until})};
 const current=(key,kinds)=>push(key,kinds,phoneReminderAt(day),endOfDay);
 const ready=profileReady(p)&&validDate(p.start),goal=total()>=GOAL,cfg=sessionReminderConfig(p),attendance=pref('attendance')&&ready&&!goal;
 const cutoff=attendance&&session?.end===null?liveCutoffPlan(session,now,p,records):null;
 if(cutoff){
  const dayEnd=phoneReminderAt(add(cutoff.date,1),'00:00');
  push('session:'+cutoff.date+':'+cutoff.slot+':out',PHONE_REMINDER_KIND[cutoff.slot+'Out'],liveCutoffReminderAt(cutoff,cfg,scheduleForDate(cutoff.date,p)),dayEnd);
 }
 if(attendance&&cfg){
  const grace=cfg.grace*60000,duration=sessionReminderDuration(cfg);
  for(let delta=0;delta<PHONE_REMINDER_HORIZON;delta++){
   const date=add(day,delta);
   // Calendar coverage is bounded and future unannounced holidays must never be guessed.
   if(date<p.start||date<'2026-01-01'||date>'2027-12-31'||scheduleForDate(date,p)!==duration||signedWeek(date))continue;
   const record=records.find(r=>r.date===date);
   if(record&&record.status!=='Present')continue;
   const logs=record?logsOf(record):[];
   const dayEnd=phoneReminderAt(add(date,1),'00:00');
   const active=session&&liveDate(session.start)===date&&session.start<=now;
   for(const slot of ['am','pm']){
    if(!cfg[slot+'In']||!cfg[slot+'Out'])continue;
    const start=phoneReminderAt(date,cfg[slot+'In'])+grace,finish=phoneReminderAt(date,cfg[slot+'Out'])+grace;
    const running=active&&(timeValue(liveTime(session.start))<720?'am':'pm')===slot;
    const loggedIn=logs.some(l=>Number.isFinite(timeValue(l[slot+'In'])))||running;
    const loggedOut=logs.some(l=>Number.isFinite(timeValue(l[slot+'Out'])))||running&&session.end!==null;
    // A saved time-out closes this slot, even when its earlier time-in is missing.
    if(loggedOut||cutoff&&date===cutoff.date&&slot===cutoff.slot)continue;
    if(!loggedIn)push('session:'+date+':'+slot+':in',PHONE_REMINDER_KIND[slot+'In'],start,Math.min(finish,dayEnd));
    const nextSlot=slot==='am'&&cfg.pmIn?phoneReminderAt(date,cfg.pmIn)+grace:dayEnd;
    push('session:'+date+':'+slot+':out',PHONE_REMINDER_KIND[slot+'Out'],finish,Math.min(dayEnd,nextSlot>finish?nextSlot:dayEnd));
   }
  }
 }
 // These are current, saved-state-derived actions, not speculative future predictions.
 // Each cycle is keyed by its own date/period so Android can deduplicate.
 if(attendance&&p.start<=day&&scheduleForDate(day,p)>0){
  for(const missed of attendanceReminderDates(day))current('missing:'+missed,PHONE_REMINDER_KIND.missing);
 }
 if(ready&&p.start<=day){
  if(pref('reports')){
   const due=weeks().filter(w=>w.es.length&&!w.review.signed&&w.end<day).slice(-3);
   for(const w of due)current('report:'+w.key,PHONE_REMINDER_KIND.report);
  }
  if(pref('requirements')&&groups[0][1].some((_,j)=>!state.checks['0-'+j]))current('requirements:before:'+p.start,PHONE_REMINDER_KIND.requirements);
  if(pref('milestone')&&goal&&groups[2][1].some((_,j)=>!state.checks['2-'+j]))current('completion:'+p.start,PHONE_REMINDER_KIND.completion);
  if(pref('assistant')&&!goal&&assistantForecastRisk())current('tanaw:'+monday(day),PHONE_REMINDER_KIND.tanaw);
 }
 if(backupDue(now))current('backup:'+backupReminderCycle(now),PHONE_REMINDER_KIND.backup);
 // Max 100 events. Sort by due time and place no personal data in the persisted plan.
 return items.sort((a,b)=>a.at-b.at||a.key.localeCompare(b.key)).slice(0,100);
}
function syncDeviceReminders(){
 if(!phoneRemindersEnabled())return;
 try{OJTNative.setPhoneReminderPlan(JSON.stringify(phoneReminderPlan()))}catch{}
}
function phoneRemindersCard(){
 if(DEMO||!canPhoneReminders())return '';
 const t=assistantChatText,on=phoneRemindersEnabled();
 const row='<button type="button" class="profile-row profile-toggle-row compact-notice-row" data-action="togglePhoneReminders" role="switch" aria-checked="'+on+'"><span class="profile-row-icon">'+ico('bell')+'</span><span class="profile-row-copy"><strong>'+safe(t('On this phone','Sa teleponong ito'))+'</strong><small>'+safe(t(on?'On · scheduled local alerts':'Off · tap to enable',on?'Naka-on · lokal na mga abiso':'Naka-off · pindutin upang buksan'))+'</small></span><span class="profile-switch '+(on?'on':'')+'"><i></i></span></button>';
 return profileGroup(t('Phone reminders','Mga paalala sa telepono'),infoDisclosure('phone-reminders',t('How phone reminders work','Paano gumagana ang paalala sa telepono'),t('Android notifications are optional. Confirm your session times for time-in and time-out reminders. Relevant overdue tasks and schedule risk use saved records. Alerts are local; Android may delay them or stop them if the app is force-stopped. No message, photo or personal attendance details are sent.','Opsiyonal ang mga abiso ng Android. Kumpirmahin ang oras ng sesyon. Ang mga gawain at panganib sa iskedyul ay batay sa naka-save na tala. Maaaring maantala ang abiso o huminto kapag pinilit ihinto ang app. Walang ipinapadalang mensahe, larawan o personal na detalye ng pagpasok.'))+row);
}
function togglePhoneReminders(){
 if(DEMO||!canPhoneReminders())return;
 try{OJTNative.enablePhoneReminders(!phoneRemindersEnabled())}catch{toast(assistantChatText('Unable to change phone reminders.','Hindi mabago ang paalala sa telepono.'))}
}

function attendanceReminderDates(day=today()){
 if(!pref('attendance')||!validDate(state.profile.start)||state.profile.start>=day||total()>=GOAL)return [];
 const recorded=new Set(entries().map(e=>e.date)),missing=[];
 for(let i=1;i<=7;i++){
  const date=add(day,-i),weekday=dateObj(date).getUTCDay(),holiday=PH_HOLIDAYS[date];
  if(date<state.profile.start||scheduleForDate(date)<=0||recorded.has(date)||signedWeek(date))continue;
  missing.push(date);
 }
 return missing.slice(0,3)
}
let assistantNoticeRiskCache={day:'',records:null,profile:null,entries:null,reviews:null,value:null};
function assistantForecastRisk(){
 if(typeof TANAW_ENGINE==='undefined'||!profileReady())return null;
 const day=today(),cache=assistantNoticeRiskCache;
 if(cache.day===day&&cache.records===lastPersisted&&cache.profile===state.profile&&cache.entries===state.entries&&cache.reviews===state.reviews)return cache.value;
 const f=tanawForecast(),p=f?.baseline?.date?targetPlan(f.baseline.date):null;
 const risk=f?.status==='simulated'&&p?.status==='estimate'&&p.calendarVerified?TANAW_ENGINE.deadline(f,f.baseline.date,p.capacity,true):null;
 const value=risk?.status==='at-risk'?{date:f.baseline.date,reached:risk.reached,paths:risk.pathCount}:null;
 assistantNoticeRiskCache={day,records:lastPersisted,profile:state.profile,entries:state.entries,reviews:state.reviews,value};return value;
}
function assistantNoticeAlerts(){
 if(DEMO||!pref('assistant')||!profileReady()||state.profile.start>today())return [];
 const out=[],s=liveSession(),v=liveSessionDraft(s),plan=scheduleForDate(today());
 if(pref('attendance')&&s){
  if(s.end!==null)out.push({icon:'clock',title:'Assistant: unsaved session',desc:'Review your finished session. Only saved hours count.',screen:'daily',cycle:'assistant-review:'+s.id,assistantAction:'review'});
  else if(!dailySessionNotices().some(n=>n.assistantAction==='clock')&&(v?.crossDate||v?.clockChanged||plan===0||v?.elapsed>=Math.min(DAILY_CREDIT_CAP,plan)*60))out.push({icon:'clock',title:'Assistant: check running session',desc:'Confirm actual time out and approved schedule before saving.',screen:'daily',cycle:'assistant-running:'+s.id,assistantAction:'clock'});
 }
 if(pref('attendance')){
  const incomplete=entries().find(e=>e.status==='Present'&&calculate(e).error);
  if(incomplete)out.push({icon:'calendar',title:'Assistant: review incomplete record',desc:'Check actual time pairs. Do not assume absent.',screen:'daily',date:incomplete.date,cycle:'assistant-incomplete:'+incomplete.date,assistantAction:'log'});
  if(!plan&&entries().some(e=>e.date===today()&&calculate(e).minutes>0))out.push({icon:'calendar',title:'Assistant: review approved schedule',desc:'Saved hours exist on a day with no planned hours. Confirm approval.',screen:'settings',cycle:'assistant-schedule:'+today(),assistantAction:'schedule'});
 }
 const risk=assistantForecastRisk();
 if(risk)out.push({icon:'calendar',title:'Tanaw: schedule may take longer',desc:'Simulated success by the full-schedule plan is below 80%. Review your approved options in Tanaw.',screen:'overview',cycle:'assistant-tanaw-risk',assistantAction:'planner',forecastRiskDate:risk.date});
 // Ordinary attendance, report, requirement and backup notices already have
 // their own stable keys. Do not generate a second assistant copy of them.
 return out.slice(0,2);
}
function openAssistantNotice(key,forecastRiskDate=''){
 const n=notificationFeed().find(x=>x.key===key&&x.assistantAction);
 // A rendered alert can be tapped just after a record/schedule update resolves it.
 let earlierRisk=false;try{const parts=JSON.parse(key);earlierRisk=Array.isArray(parts)&&parts[0]==='reminder'&&parts.at(-1)==='assistant-tanaw-risk'}catch{}
 if(earlierRisk||n?.assistantAction==='planner'){navigate('overview');openRiskForecast(validDate(forecastRiskDate)?forecastRiskDate:n?.forecastRiskDate||'');return}
 if(!n)return;
 if(n.assistantAction==='review'){openLiveAttendance();reviewLiveSession();return}
 if(n.assistantAction==='clock'){openLiveAttendance();return}
 if(n.assistantAction==='schedule'){navigate('settings');editWorkSchedule();return}
 if(n.assistantAction==='log'){if(validDate(n.date)){openDailyDate(n.date);if(n.sessionSlot){const record=state.entries.find(e=>e.date===n.date);entryDialog(record?n.date:null,n.date)}}else navigate('daily')}
}
function profileAlerts(){
 const notices=[...dailySessionNotices(),...assistantNoticeAlerts()],p=state.profile,ws=weeks().filter(w=>w.es.length&&!w.review.signed&&w.end<today());
 if(pref('setup')&&!profileReady(p))notices.push({icon:'person',title:'Complete your internship profile.',desc:'Add missing placement details.',screen:'settings'});
 for(const date of attendanceReminderDates())notices.push({icon:'clock',title:'Attendance not recorded',desc:dateLabel(date)+' · If scheduled, log your shift or record your status.',screen:'attendance',date});
 if(pref('reports'))for(const w of ws.slice(-10).reverse())notices.push({icon:'clipboard',title:'Week '+w.index+' report ready.',desc:short(w.start)+' – '+short(w.end)+'. Record sign-off.',screen:'weekly',week:w.key});
 const before=groups[0][1].filter((_,j)=>!state.checks['0-'+j]).length;
 if(pref('requirements')&&p.start&&p.start<=today()&&before)notices.push({icon:'list',title:'Before-OJT checklist incomplete.',desc:before+' items still need attention.',screen:'checklist',tab:0});
 if(pref('milestone')&&total()>=GOAL&&!inboxEvents().some(e=>e.kind==='milestone'))notices.push({icon:'check',title:'486-hour target reached',desc:'Review your completion requirements.',screen:'checklist',tab:2});
 if(backupDue())notices.push({icon:'download',...backupReminderCopy(),screen:'backup',cycle:backupReminderCycle()});
 for(const r of dueReminders())notices.push({icon:'bell',title:r.title,desc:'Scheduled reminder',screen:'reminders',dueAt:reminderAt(r),reminderId:r.id});
 return notices;
}
/* Settings glyphs from Lucide (https://lucide.dev), distributed offline.
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
const profileMenuGlyphs={"notifications":"<path d=\"M10.268 21a2 2 0 0 0 3.464 0\" /> <path d=\"M22 8c0-2.3-.8-4.3-2-6\" /> <path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\" /> <path d=\"M4 2C2.8 3.7 2 5.7 2 8\" />","settings":"<path d=\"M16 2v2\" /> <path d=\"M17.915 21a6 6 0 1 0-12 0\" /> <path d=\"M8 2v2\" /> <circle cx=\"12\" cy=\"11\" r=\"4\" /> <rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" />","security":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" /> <path d=\"m9 12 2 2 4-4\" />","appearance":"<path d=\"M10 5H3\" /> <path d=\"M12 19H3\" /> <path d=\"M14 3v4\" /> <path d=\"M16 17v4\" /> <path d=\"M21 12h-9\" /> <path d=\"M21 19h-5\" /> <path d=\"M21 5h-7\" /> <path d=\"M8 10v4\" /> <path d=\"M8 12H3\" />","backup":"<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\" /> <path d=\"M3 12a9 3 0 0 0 5 2.69\" /> <path d=\"M21 9.3V5\" /> <path d=\"M3 5v14a9 3 0 0 0 6.47 2.88\" /> <path d=\"M12 12v4h4\" /> <path d=\"M13 20a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L12 16\" />","shareApp":"<path d=\"M12 2v13\" /> <path d=\"m16 6-4-4-4 4\" /> <path d=\"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8\" />","help":"<path d=\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719\" /> <path d=\"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5\" /> <path d=\"M12 17h.01\" />","about":"<rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"2\"/><path d=\"M12 15V7m-3 3 3-3 3 3M10 19h4\"/>","close":"<path d=\"m16 17 5-5-5-5\" /> <path d=\"M21 12H9\" /> <path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\" />"};
function profileMenuIcon(screen,fallback){const icon=profileMenuGlyphs[screen];return icon?'<svg viewBox="0 0 24 24" aria-hidden="true">'+icon+'</svg>':ico(fallback)}
function ownerPortalProfileRow(){
 if(DEMO||androidEdition())return '';
 const fil=uiLanguage()==='fil';
 return '<a class="profile-row profile-menu-row" href="https://tanaw.ddnsfree.com/owner.html" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" aria-label="'+safe(fil?'Owner Portal (magbubukas sa bagong tab)':'Owner Portal (opens in a new tab)')+'"><span class="profile-row-icon profile-menu-icon">'+profileMenuIcon('security','shield')+'</span><span class="profile-row-copy"><strong>Owner Portal</strong><small>'+safe(fil?'Para sa may-ari · Google sign-in':'Owner access · Google sign-in')+'</small></span><span class="profile-next"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg></span></a>';
}
function profileRow(icon,title,desc,screen,extra=''){return '<button type="button" class="profile-row profile-menu-row" data-screen="'+screen+'"><span class="profile-row-icon profile-menu-icon">'+profileMenuIcon(screen,icon)+'</span><span class="profile-row-copy"><strong>'+safe(tr(title))+'</strong>'+(desc?'<small>'+safe(tr(desc))+'</small>':'')+'</span>'+extra+'<span class="profile-next">'+ico('chevron')+'</span></button>'}

function releaseLink(){if(typeof OJT_RELEASE==='object'&&/^https:\/\//.test(OJT_RELEASE.url||''))return OJT_RELEASE.url;return ''}
function canShareInstaller(){return typeof OJTNative!=='undefined'&&typeof OJTNative.shareInstaller==='function'}
function shareAppPage(){
 const native=canShareInstaller(),url=releaseLink(),qr='release-qr.svg';
 const card=url?'<div class="share-qr-card"><div class="share-qr-frame"><img src="'+qr+'" alt="Scan to '+tr("download Tanaw")+'"></div><strong>'+ tr("Scan to install")+'</strong><small>'+safe(tr('Download Tanaw ')+'v'+CURRENT_RELEASE+tr(' for Android.'))+'</small></div><section class="share-link-card"><small>'+tr("Download link")+(uiLanguage()==="fil"?"</small><input id=\"shareLink\" readonly aria-label=\"Ibahagi ang link\" value=\"":"</small><input id=\"shareLink\" readonly aria-label=\"Share link\" value=\"")+safe(url)+'"><div class="share-actions"><button class="btn secondary" data-action="copyAppLink">'+ico('file')+(uiLanguage()==="fil"?" Kopyahin ang link</button><button class=\"btn\" data-action=\"shareAppLink\">":" Copy link</button><button class=\"btn\" data-action=\"shareAppLink\">")+ico('share')+(uiLanguage()==="fil"?" Ibahagi ang link</button></div></section>":" Share link</button></div></section>"):'<div class="profile-info">'+ico('info')+(uiLanguage()==="fil"?"<p>Magiging available ang pampublikong download link at QR pagkatapos ilabas ang huling installer.</p></div>":"<p>Public download link and QR will be available after the final installer is published.</p></div>");
 return profilePage((uiLanguage()==="fil"?"<div class=\"share-intro\"><img src=\"logo.png\" alt=\"\" width=\"64\" height=\"64\"><h1>Ibahagi ang Tanaw</h1><p>Tulungan ang ibang intern na magsimula. Hindi kasama ang iyong personal na mga tala.</p></div>":"<div class=\"share-intro\"><img src=\"logo.png\" alt=\"\" width=\"64\" height=\"64\"><h1>Share Tanaw</h1><p>Help another intern get started. Your personal records are never included.</p></div>")+card+(native?(uiLanguage()==="fil"?"<section class=\"share-link-card\"><div class=\"share-direct\"><strong>Direktang ibahagi ang installer</strong><small>Ipadala ang naka-install na APK gamit ang share menu ng telepono.</small></div><button class=\"btn\" data-action=\"shareInstaller\">":"<section class=\"share-link-card\"><div class=\"share-direct\"><strong>Share installer directly</strong><small>Send the installed APK through your phone’s share menu.</small></div><button class=\"btn\" data-action=\"shareInstaller\">")+ico('download')+(uiLanguage()==="fil"?" Ibahagi ang APK</button></section>":" Share APK</button></section>"):''))
}
function appShareUrl(){return releaseLink()}
async function copyAppLink(){const url=appShareUrl();if(!url)return;try{if(canShareInstaller()&&typeof OJTNative.copyShareLink==='function'){OJTNative.copyShareLink(url);return}await navigator.clipboard.writeText(url);toast(tr("Link copied"))}catch{const input=by('shareLink');if(input){input.focus();input.select();toast(tr("Select Copy to save the link"))}}}
async function shareAppLink(){const url=appShareUrl();if(!url)return;if(canShareInstaller()&&typeof OJTNative.shareAppLink==='function'){OJTNative.shareAppLink(url);return}if(typeof navigator!=='undefined'&&typeof navigator.share==='function'){try{await navigator.share({title:'Tanaw',text:'Download Tanaw for Android',url});return}catch(e){if(e.name==='AbortError')return}}await copyAppLink()}

function profileGroup(label,content){return (label?'<h2 class="profile-group-label">'+safe(tr(label))+'</h2>':'')+'<section class="profile-group">'+content+'</section>'}
function profilePage(content){return '<div class="profile-layout">'+content+'</div>'}
function profile(){let p=state.profile,n=inboxCount();return profilePage((uiLanguage()==="fil"?"<div class=\"profile-hero\"><button class=\"profile-avatar-edit\" type=\"button\" data-action=\"editProfilePhoto\" aria-label=\"Palitan ang larawan sa profile\"><span class=\"profile-big-avatar\">":"<div class=\"profile-hero\"><button class=\"profile-avatar-edit\" type=\"button\" data-action=\"editProfilePhoto\" aria-label=\"Change profile picture\"><span class=\"profile-big-avatar\">")+avatarContent()+'</span><span class="profile-camera-badge">'+ '<svg viewBox="0 0 24 24" aria-hidden="true" class="profile-camera-filled"><path fill="currentColor" stroke="none" fill-rule="evenodd" d="M8.2 4.7A2.2 2.2 0 0 1 10 3.8h4a2.2 2.2 0 0 1 1.8.9l1.25 1.6H20a2.7 2.7 0 0 1 2.7 2.7v9.2A2.7 2.7 0 0 1 20 20.9H4a2.7 2.7 0 0 1-2.7-2.7V9A2.7 2.7 0 0 1 4 6.3h2.95l1.25-1.6ZM12 9.2a4.4 4.4 0 1 0 0 8.8 4.4 4.4 0 0 0 0-8.8Z"/></svg>'+'</span></button><h1>'+safe(p.name||'Student intern')+'</h1><p>'+safe(p.department||'VSUA Faculty of Computing')+'</p>'+(p.host?'<small>'+safe(p.host)+'</small>':'')+'</div>'+profileGroup(tr("Settings"),profileRow('person',tr("Account Details"),tr("Student & internship information"),'settings')+profileRow('bell',tr("Notifications"),tr("Manage in-app alerts"),'notifications')+profileRow('device',tr("App Settings"),tr("Appearance and display"),'appearance')+profileRow('shield',tr("Security & Privacy"),tr("Device and data privacy"),'security')+profileRow('download',tr("Data & Backup"),tr("Export, restore and attendance files"),'backup')+ownerPortalProfileRow())+profileGroup(tr("Support"),profileRow('share',tr("Share App"),tr("Android installer QR and link"),'shareApp')+profileRow('help',tr('Frequently Asked Questions'),tr('Answers to common questions'),'help')+profileRow('download',tr('System Updates'),releaseVersionLabel()+tr(' · App updates'),'about'))+profileGroup(tr("Legal"),profileRow('file',tr("Terms & Conditions"),tr("App usage and responsibilities"),'terms')+profileRow('shield',tr("Privacy Policy"),tr("Records, backups and your data"),'privacy')))}
function eventDate(at){const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Manila',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date(at)),v=Object.fromEntries(parts.map(p=>[p.type,p.value]));return v.year+'-'+v.month+'-'+v.day}
function eventClock(at){return new Intl.DateTimeFormat('en-PH',{timeZone:'Asia/Manila',hour:'numeric',minute:'2-digit',hour12:true}).format(new Date(at))}
function notificationEventDate(e){
 if(validDate(e.date))return e.date;
 // Pre-v100 deletion events stored the same localized date in the description only.
 if(e.kind==='delete'&&typeof e.desc==='string'&&/^[A-Za-z]{3} \d{1,2}, \d{4}$/.test(e.desc)){const ms=Date.parse(e.desc+' 12:00 GMT');if(Number.isFinite(ms)){const date=iso(new Date(ms));if(dateLabel(date)===e.desc)return date}}
 return ''
}
function notificationContext(e){
 const date=notificationEventDate(e);
 if((e.kind==='log'||e.kind==='delete')&&date)return 'attendance:'+date;
 if(e.kind==='review'&&e.week)return 'review:'+e.week;
 if(e.kind==='requirements')return 'requirement:'+e.tab+':'+e.desc;
 if(e.kind==='setup')return 'setup';
 if(e.kind==='milestone')return 'milestone';
 return JSON.stringify([e.kind,e.title,e.desc,e.date,e.week,e.tab])
}
function eventTarget(e){
 if(!e)return null;
 const date=notificationEventDate(e);if((e.kind==='log'||e.kind==='delete')&&date)return {screen:'attendance',date};
 if(e.kind==='review'&&validDate(e.week))return {screen:'weekly',week:e.week};
 if(e.kind==='requirements'||e.kind==='milestone'){const tab=e.tab??0;return {screen:'checklist',tab,requirement:e.kind==='requirements'?groups[tab]?.[1]?.indexOf(e.desc):-1}}
 if(e.kind==='setup')return {screen:'settings'};
 return {screen:'daily'}
}
function openEventTarget(e){
 const t=eventTarget(e);if(!t)return;
 if(t.date){month=t.date.slice(0,7);attendanceSelected=t.date;calendarMode='month'}
 if(t.week){weekSelected=weeks().some(w=>w.key===t.week&&w.es.length)?t.week:''}
 if(t.tab!==undefined)checkTab=t.tab;
 navigate(t.screen);
 if(t.week&&!weekSelected)toast(tr("That report no longer has records."));
 if(t.requirement>=0)document.querySelector('[data-check="'+t.tab+'-'+t.requirement+'"]')?.scrollIntoView({block:'center',behavior:'smooth'});
}
function notificationFeed(){
 const marks=noticeStatuses(),last=readAt(),feed=[],notices=stampedNotices();
 for(const n of notices){
  const key=JSON.stringify(['reminder',n.screen,n.week||'',n.title,n.reminderId||'',n.seenAt,...(n.date?[n.date]:[]),...(n.cycle?[n.cycle]:[])]);
  if(marks[key]==='hidden')continue;
  feed.push({key,at:n.dueAt||n.seenAt,seenAt:n.seenAt,unread:marks[key]==='unread'||(marks[key]!== 'read'&&n.seenAt>last),kind:'reminder',customReminder:!!n.reminderId,title:n.title,desc:n.desc,icon:n.icon,action:n.assistantAction?'openAssistantNotice':'openReminder',id:n.screen,week:n.week,tab:n.tab,date:n.date,assistantAction:n.assistantAction,forecastRiskDate:n.forecastRiskDate,sessionSlot:n.sessionSlot,sessionCheck:n.sessionCheck})
 }
 const events=inboxEvents(),contexts=new Set();
 events.forEach((e,i)=>{
  const context=notificationContext(e);if(contexts.has(context))return;contexts.add(context);
  if(e.kind==='review'&&e.week&&notices.some(n=>n.screen==='weekly'&&n.week===e.week))return;
  if((e.kind==='log'||e.kind==='delete')&&notificationEventDate(e)&&notices.some(n=>n.screen==='attendance'&&n.date===notificationEventDate(e)))return;
  if(e.kind==='milestone'&&total()<GOAL||e.date&&state.profile.start&&e.date<state.profile.start||e.week&&state.profile.start&&e.week<state.profile.start)return;
  const key=JSON.stringify(['event',e.kind,e.at,e.title,e.desc,e.date||'',e.week||'',e.tab??'']);
  if(marks[key]==='hidden')return;
  feed.push({key,at:e.at,seenAt:e.at,unread:marks[key]==='unread'||(marks[key]!=='read'&&e.at>last),kind:e.kind,title:e.title,desc:e.desc,icon:eventIcons[e.kind],action:'openEvent',id:String(i)})
 });
 return feed.sort((a,b)=>b.seenAt-a.seenAt)
}
function inboxTime(at){return eventClock(at)}
function notificationDateLabel(date){
 const label=new Intl.DateTimeFormat(uiLocale(),{timeZone:'Asia/Manila',weekday:'short',month:'long',day:'numeric',...(date.slice(0,4)!==today().slice(0,4)?{year:'numeric'}:{})}).format(new Date(date+'T12:00:00+08:00'));
 return date===today()?tr("Today · ")+label:label
}
function notificationDateGroups(feed){
 const groups=new Map();
 for(const e of [...feed].sort((a,b)=>b.at-a.at||b.seenAt-a.seenAt)){
  const date=eventDate(e.at);if(!groups.has(date))groups.set(date,[]);groups.get(date).push(e);
 }
 return [...groups.entries()]
}
function readAllNotices(){
 for(const e of notificationFeed())if(e.unread)setNoticeStatus(e.key,'read');
}
// Rounded, outline notification glyphs harmonized with Profile; event routing is unchanged.
const noticeGlyphs={
 attendance:'<path d="M12 21H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v6M7 2v4m9-4v4M3 10h17"/><circle cx="17.5" cy="17.5" r="4.5"/><path d="M17.5 15v3l1.5 1"/>',
 completed:'<rect x="4" y="4.5" width="16" height="17" rx="2"/><rect x="8" y="2.5" width="8" height="4" rx="1.4"/><path d="m8 13 2.5 2.5L16 10"/>',
 requirements:'<rect x="4" y="4.5" width="16" height="17" rx="2"/><rect x="8" y="2.5" width="8" height="4" rx="1.4"/><path d="m7.5 10.5 1 1 2-2M13 10.5h3M8 15h1M13 15h3M8 18h1M13 18h3"/>',
 review:'<path d="M9 21H6a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2V9"/><rect x="8" y="2.5" width="7" height="4" rx="1.4"/><path d="M8 10h6M8 14h3M12 19l1-4 5-5 3 3-5 5-4 1"/>',
 milestone:'<circle cx="12" cy="8" r="5"/><path d="m9 13-2 8 5-3 5 3-2-8m-5.5-5 1.5 1.5L14.5 6"/>',
 deleted:'<path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M5 6l1 13a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-13M10 10v7m4-7v7"/>'
};
function notificationGlyph(e){
 const kind=e.kind==='reminder'?({attendance:'attendance',daily:'attendance',weekly:'review',checklist:'requirements',settings:'settings',backup:'backup',overview:'milestone'}[e.id]||'notifications'):({log:'attendance',review:'review',requirements:/completed/i.test(e.title)&&!/incomplete/i.test(e.title)?'completed':'requirements',setup:'settings',milestone:'milestone',delete:'deleted'}[e.kind]||'notifications');
 const glyph=noticeGlyphs[kind];return {kind,svg:glyph?'<svg viewBox="0 0 24 24" aria-hidden="true">'+glyph+'</svg>':profileMenuIcon(kind,e.icon||'bell')};
}
function noticeText(value){if(uiLanguage()!=='fil')return value;return String(tr(value)).replace(/^Week (\d+) report ready\.$/,'Handa na ang ulat ng linggo $1.').replace(/\. Record sign-off\.$/,'. Itala ang lagda.').replace(/^(\d+) items still need attention\.$/,'$1 item ang kailangan pang asikasuhin.').replace(/ credited$/,' nabilang').replace(/ · If scheduled, log your shift or record your status\.$/,' · Kung nakatakda, itala ang shift o katayuan mo.').replace(/ · Present$/,' · Pumasok').replace(/ · Absent$/,' · Lumiban').replace(/ · Holiday$/,' · Pista opisyal').replace(/ · Day off$/,' · Walang pasok').replace(/ · Leave$/,' · May pahintulot').replace(/\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)(?= \d)/g,m=>({Jan:'Ene',Feb:'Peb',Mar:'Mar',Apr:'Abr',May:'May',Jun:'Hun',Jul:'Hul',Aug:'Ago',Sep:'Set',Oct:'Okt',Nov:'Nob',Dec:'Dis'}[m]||m))}
function inbox(){
 const feed=notificationFeed(),p=listPage([...feed].sort((a,b)=>b.at-a.at||b.seenAt-a.seenAt),'inbox',10),groups=notificationDateGroups(p.items),unread=feed.filter(e=>e.unread).length;
 if(!feed.length)return profilePage('<div class="notification-empty">'+ico('bell')+(uiLanguage()==="fil"?"<strong>Wala nang bagong abiso</strong><small>Dito makikita ang mga bagong update at takdang paalala sa internship.</small></div>":"<strong>You’re all caught up</strong><small>New internship updates and due reminders will appear here.</small></div>"));
 return '<div class="notification-feed" data-list-section="inbox">'+(unread?'<div class="notification-tools"><span>'+unread+' '+safe(tr('unread'))+'</span><button type="button" data-action="noticeReadAll">'+ico('check')+(uiLanguage()==="fil"?"Basahin lahat</button></div>":"Read all</button></div>"):'')+groups.map(([date,rows])=>'<section class="notification-section" data-date="'+safe(date)+'"><h2>'+safe(tr(notificationDateLabel(date)))+'</h2><div class="notification-list">'+rows.map(e=>'<article class="notification-row event-'+safe(e.kind)+(e.unread?' is-new':'')+'"><button type="button" class="notification-main inbox-event'+(e.kind==='reminder'?' inbox-reminder':'')+'" data-action="'+safe(e.action)+'" data-id="'+safe(e.id)+'" data-notice-key="'+safe(e.key)+'" '+(e.week?'data-week="'+safe(e.week)+'"':'')+' '+(e.date?'data-date="'+safe(e.date)+'"':'')+' '+(e.forecastRiskDate?'data-forecast-risk-date="'+safe(e.forecastRiskDate)+'"':'')+' '+(e.tab!==undefined?'data-tab="'+safe(e.tab)+'"':'')+'><span class="notification-avatar notice-icon-'+safe(notificationGlyph(e).kind)+'">'+notificationGlyph(e).svg+'</span><span class="notification-copy"><strong>'+safe(e.kind==='reminder'&&e.customReminder?e.title:noticeText(e.title))+'</strong><span>'+safe(noticeText(e.desc))+'</span></span><time datetime="'+new Date(e.at).toISOString()+'">'+safe(inboxTime(e.at))+'</time>'+(e.unread?(uiLanguage()==="fil"?"<span class=\"notice-dot\" aria-label=\"Hindi pa nababasa\"></span>":"<span class=\"notice-dot\" aria-label=\"Unread\"></span>"):'')+'</button><button type="button" class="notification-more" data-action="noticeMenu" data-notice-key="'+safe(e.key)+(uiLanguage()==="fil"?"\" aria-label=\"Mga opsiyon sa abiso\">":"\" aria-label=\"Notification options\">")+ico('more')+'</button></article>').join('')+'</div></section>').join('')+listPager(p,'Notifications')+'</div>'
}
function openNoticeMenu(key){
 const n=notificationFeed().find(x=>x.key===key);if(!n)return;
 showDialog((uiLanguage()==="fil"?"<div class=\"dialog-head\"><h2>Abiso</h2><button class=\"icon\" type=\"button\" data-action=\"close\" aria-label=\"Isara\">":"<div class=\"dialog-head\"><h2>Notification</h2><button class=\"icon\" type=\"button\" data-action=\"close\" aria-label=\"Close\">")+ico('x')+'</button></div><div class="more-menu notice-action-menu"><button type="button" data-action="'+(n.unread?'noticeRead':'noticeUnread')+'" data-notice-key="'+safe(key)+'"><span class="r-icon">'+ico(n.unread?'check':'bell')+'</span><span><strong>'+ safe(tr(n.unread?'Mark as read':'Mark as unread'))+'</strong></span></button><button type="button" data-action="noticeHide" data-notice-key="'+safe(key)+'"><span class="r-icon">'+ico('x')+(uiLanguage()==="fil"?"</span><span><strong>Isara</strong><small>Panatilihin ang iyong mga tala sa OJT.</small></span></button></div>":"</span><span><strong>Dismiss</strong><small>Keep your OJT records.</small></span></button></div>"))
}
function notifications(){const t=assistantChatText;const row=(k,en,fil,desc,descFil,icon)=>'<button type="button" class="profile-row profile-toggle-row compact-notice-row" data-action="toggleNotice" data-id="'+k+'" role="switch" aria-checked="'+pref(k)+'"><span class="profile-row-icon">'+ico(icon)+'</span><span class="profile-row-copy"><strong>'+safe(t(en,fil))+'</strong>'+(desc?'<small>'+safe(t(desc,descFil))+'</small>':'')+'</span><span class="profile-switch '+(pref(k)?'on':'')+'"><i></i></span></button>';const group=(en,fil,icon,keys,body)=>'<details class="notification-setting-group"><summary><span class="profile-row-icon">'+ico(icon)+'</span><span class="profile-row-copy"><strong>'+safe(t(en,fil))+'</strong><small>'+keys.filter(pref).length+' / '+keys.length+' '+safe(t('enabled','naka-on'))+'</small></span>'+ico('chevron')+'</summary><div class="notification-setting-children">'+body+'</div></details>';const cfg=sessionReminderConfig(),attendance=row('attendance','Attendance reminders','Paalala sa pagpasok','Missing records and session checks','Kulang na tala at oras ng sesyon','clock')+'<button class="profile-row session-reminder-config" type="button" data-action="editSessionReminderTimes"><span class="profile-row-icon">'+ico('calendar')+'</span><span class="profile-row-copy"><strong>'+safe(t('Session reminder times','Oras ng paalala sa sesyon'))+'</strong><small>'+safe(sessionReminderCopy(cfg))+'</small></span>'+ico('chevron')+'</button>';return profilePage(infoDisclosure('reminders',t('How reminders work','Paano gumagana ang paalala'),t('Reminders are calculated on your device from approved schedules and saved records. They appear in the inbox. Android can also show optional local phone notifications. No cloud push, email or SMS.','Lokal na kinakalkula ang mga paalala batay sa aprubadong iskedyul at tala. Makikita sa inbox. Maaari ring magpakita ang Android ng opsiyonal na lokal na abiso. Walang cloud push, email o SMS.'))+profileGroup(t('In-App Reminders','Mga paalala sa app'),attendance+group('Internship tasks','Mga gawain sa internship','clipboard',['setup','reports','requirements'],row('setup','Account details','Detalye ng account','','','person')+row('reports','Weekly reports','Lingguhang ulat','','','clipboard')+row('requirements','Requirements','Mga kinakailangan','','','list'))+group('Progress & guidance','Progreso at gabay','bell',['milestone','assistant'],row('milestone','Hours milestone','Target na oras','','','clock')+row('assistant','Assistant insights','Gabay ng assistant','','','bell'))+row('backup','Backup reminders','Paalala sa backup','','','download')+(reminderItems().length?row('custom','Scheduled reminders','Mga nakatakdang paalala','','','bell'):''))+phoneRemindersCard())}
function security(){return profilePage((uiLanguage()==="fil"?"<p class=\"profile-page-note\">Protektahan ang mga tala ng internship. Hindi kailangan ng account para magamit nang offline.</p>":"<p class=\"profile-page-note\">Protect your internship records. No account required for offline use.</p>")+profileGroup(tr("Device Protection"),securityLockRow()+'<div class="profile-row profile-static"><span class="profile-row-icon">'+ico('device')+(uiLanguage()==="fil"?"</span><span class=\"profile-row-copy\"><strong>Pribadong mga Tala</strong><small>Lokal na naka-save sa ":"</span><span class=\"profile-row-copy\"><strong>Private Records</strong><small>Saved locally on this ")+(guardAvailable()?'device':'browser')+(uiLanguage()==="fil"?". Pinoprotektahan ng App Lock ang access. Pinapayagan ang screenshot pagkatapos mag-unlock; maaaring makunan din ng suportadong device ang blangkong App Lock screen. Hindi ito ganap na encryption ng data.</small></span></div>":". App lock protects access. Screenshots are allowed after unlocking; supported devices can also capture the blank App Lock screen. It is not full data encryption.</small></span></div>"))+profileGroup(tr("Backup Protection"),'<button type="button" class="profile-row" data-screen="backup"><span class="profile-row-icon">'+ico('shield')+(uiLanguage()==="fil"?"</span><span class=\"profile-row-copy\"><strong>Encrypted na Backup</strong><small>Opsiyonal na proteksiyon ng password sa lokal na kopya. Itago nang ligtas ang iyong password.</small></span><span class=\"profile-next\">":"</span><span class=\"profile-row-copy\"><strong>Encrypted Backup</strong><small>Optional password protection for local copies. Keep your password safe.</small></span><span class=\"profile-next\">")+ico('chevron')+'</span></button>')+profileGroup(tr("Data Privacy"),'<div class="profile-row profile-static"><span class="profile-row-icon">'+ico('download')+(uiLanguage()==="fil"?"</span><span class=\"profile-row-copy\"><strong>Google Drive</strong><small>Kumokonekta lamang nang may pahintulot. Mababasa sa iyong Drive ang mga karaniwang backup file at larawan.</small></span></div><div class=\"profile-row profile-static\"><span class=\"profile-row-icon\">":"</span><span class=\"profile-row-copy\"><strong>Google Drive</strong><small>Only connects with permission. Standard cloud backup files and photos are readable in your Drive.</small></span></div><div class=\"profile-row profile-static\"><span class=\"profile-row-icon\">")+ico('file')+(uiLanguage()==="fil"?"</span><span class=\"profile-row-copy\"><strong>Online AI</strong><small>Tekstong pinili mong iproseso sa AI lamang ang ipinapadala online. Mananatiling lokal ang offline na pagsusulat.</small></span></div>":"</span><span class=\"profile-row-copy\"><strong>Online AI</strong><small>Only the text you choose to generate with AI is sent online. Offline writing stays local.</small></span></div>")))}
function appearance(){const t=assistantChatText;const row=(icon,label,small='')=>'<span class="profile-row-icon">'+ico(icon)+'</span><span class="profile-row-copy"><strong>'+safe(label)+'</strong>'+(small?'<small>'+safe(small)+'</small>':'')+'</span>';const theme='<div class="profile-appearance" data-theme="'+(state.theme==='dark'?'dark':'light')+'" role="group" aria-label="'+safe(tr('Theme'))+'">'+['light','dark'].map(id=>'<button type="button" data-action="setAppearance" data-id="'+id+'" aria-pressed="'+(state.theme===id)+'" class="'+(state.theme===id?'selected':'')+'">'+ico(id==='light'?'sun':'moon')+safe(tr(id==='light'?'Light':'Dark'))+'</button>').join('')+'</div>';const lang='<div class="profile-appearance language-options" data-language="'+uiLanguage()+'" role="group" aria-label="'+safe(tr('Language'))+'">'+[['en','English'],['fil','Filipino']].map(([id,label])=>'<button type="button" data-action="setLanguage" data-id="'+id+'" aria-pressed="'+(uiLanguage()===id)+'" class="'+(uiLanguage()===id?'selected':'')+'">'+safe(label)+'</button>').join('')+'</div>';return profilePage(profileGroup(tr('Appearance'),'<div class="profile-row compact-preference">'+row(state.theme==='dark'?'moon':'sun',tr('Theme'))+theme+'</div>')+profileGroup(tr('Regional Display'),'<div class="profile-row compact-timezone">'+row('clock',tr('Time Zone'),'Philippine Standard Time (UTC+8)')+'</div><div class="profile-row compact-preference">'+row('file',tr('Language'))+lang+'</div>'))}


const BACKUP_STATUS_KEY=KEY+'-backup-status-v1';
let pendingBackupSignature='';
function backupSignature(){
 const parts=[state.profile,state.profilePhoto||'',state.entries,state.reviews,state.checks,docSnapshot.revision,recordHistory()];if(Object.keys(state.checkDetails||{}).length)parts.push(state.checkDetails);if(reminderItems().length)parts.push(reminderItems());const body=JSON.stringify(parts);
 let n=2166136261;for(let i=0;i<body.length;i++){n^=body.charCodeAt(i);n=Math.imul(n,16777619)}return (n>>>0).toString(16)
}
function backupStatus(){try{const b=JSON.parse(localStorage.getItem(BACKUP_STATUS_KEY)||'null');return b&&Number.isFinite(b.at)&&b.at<=Date.now()&&typeof b.signature==='string'?b:null}catch{return null}}
function backupDue(now=Date.now()){
 if(!pref('backup')||(!state.entries.length&&!recordHistory().length&&!docCount()&&!Object.values(state.checks||{}).some(Boolean)&&!Object.keys(state.checkDetails||{}).length&&!Object.keys(state.reviews||{}).length&&!reminderItems().length))return false;
 const b=backupStatus();if(!b)return true;
 return (b.confirmed!==true||b.signature!==backupSignature())&&now-b.at>=7*86400000
}
function backupReminderCopy(){
 const b=backupStatus();
 if(b&&b.confirmed!==true){
  return b.signature===backupSignature()?{title:'Check your backup download',desc:'Check Downloads for your backup file. If it is missing, export another copy.'}:{title:'Back up your latest records',desc:'Records changed since your download request. Keep a current copy in a separate location.'}
 }
 return {title:'Back up your records',desc:'Export a JSON copy to protect your saved internship records.'}
}
function backupReminderCycle(now=Date.now()){
 const backup=backupStatus(),week=7*86400000;
 if(backup)return 'backup-'+backup.at+'-'+Math.max(1,Math.floor((now-backup.at)/week));
 return 'unbacked-'+monday(eventDate(now));
}
function recordBackupExport(signature,confirmed){if(!signature)return false;try{localStorage.setItem(BACKUP_STATUS_KEY,JSON.stringify({at:Date.now(),signature,confirmed:!!confirmed}));return true}catch{return false}}
function backupExportResult(success){
 const sig=pendingBackupSignature;pendingBackupSignature='';
 if(success&&sig){recordBackupExport(sig,true);if(typeof window!=='undefined'){render();toast(tr("Backup saved"))}} 
}
async function exportCurrentBackup(){
 const sig=backupSignature(),native=typeof OJTNative!=='undefined'&&typeof OJTNative.saveFile==='function';
 if(sharingBackup||native&&pendingBackupSignature){toast(tr("Finish the current export first"));return}
 if(!docReady||docBusy){toast(tr("Photo storage is not ready. Reopen the app before exporting."));return}if(native)pendingBackupSignature=sig;
 try{dl((DEMO?'DEMO_':'')+'OJT_Track_Backup_'+today()+'.json',serializeDocumentationBackup(await fullBackupData()),'application/json');
 if(!native){recordBackupExport(sig,false);render();toast(tr("Backup download requested · Check your downloads"))}}catch(e){pendingBackupSignature='';toast(e?.message||'Unable to export backup')}
}
function backupStatusCard(){const b=backupStatus(),confirmed=b?.confirmed===true;return '<section class="card backup-status-card"><span class="r-icon tone-calendar">'+ico('shield')+'</span><div><strong>'+safe(tr(!b?'No backup exported yet':b.signature===backupSignature()?(confirmed?'Backup up to date':'Backup download requested'):(confirmed?'Records changed since last export':'Records changed since download request')))+'</strong><small>'+(b?(tr(confirmed?'Last saved ':'Last download requested '))+safe(displayDate(eventDate(b.at)))+(confirmed?tr(" · Keep a separate copy."):tr(" · Check Downloads for the file.")):tr('Export a JSON backup to protect your internship records.'))+'</small></div></section>'}
const CURRENT_RELEASE='1.1.93', CURRENT_WEB_BUILD=228;
const RELEASE_METADATA='https://raw.githubusercontent.com/introxlrn/ojt-tracker-download/main/docs/latest-release.json';
let releaseCheck={status:'idle',text:'Connect to the internet to check the latest release.'};
function androidEdition(){return typeof OJTNative!=='undefined'&&typeof OJTNative.appVersion==='function'}
function installedRelease(){try{return androidEdition()?String(OJTNative.appVersion()):CURRENT_RELEASE}catch{return 'Unknown'}}
function releaseVersionLabel(){return tr("Version ")+installedRelease()}
function releaseParts(v){return typeof v==='string'&&/^\d{1,4}\.\d{1,4}\.\d{1,4}$/.test(v)?v.split('.').map(Number):null}
function compareRelease(a,b){const x=releaseParts(a),y=releaseParts(b);if(!x||!y)return null;for(let i=0;i<3;i++)if(x[i]!==y[i])return Math.sign(x[i]-y[i]);return 0}
function interpretRelease(m){if(!m||!releaseParts(m.android)||!releaseParts(m.web)||!Number.isSafeInteger(m.webBuild)||m.webBuild<1)throw new Error('Invalid release information');const native=androidEdition(),latest=native?m.android:m.web,cmp=native?compareRelease(installedRelease(),latest):Math.sign(CURRENT_WEB_BUILD-m.webBuild);if(cmp===null)throw new Error('Unknown version');return cmp<0?{status:'available',text:'Update available · v'+latest}:cmp===0?{status:'latest',text:'Up to date · v'+latest}:{status:'unknown',text:'Your version is newer than the published release.'}}
function releaseNotesDisclosure(){const opened=!!document.getElementById('releaseNotesDisclosure')?.open;const items=[["Up to five documentation photos per day, with one photo enough and optional reminders after the final Time Out.","Hanggang limang larawan ng dokumentasyon bawat araw, sapat ang isa at opsyonal ang paalala pagkatapos ng huling Time Out."],["Print longer photo documentation in manageable parts without leaving photos out.","I-print ang mahabang dokumentasyon ng larawan sa mga bahagi nang walang naiiwang larawan."],["Keep up to five chat conversations on your device for 30 days, with deletion controls.","Panatilihin ang hanggang limang chat sa device sa loob ng 30 araw, na may kontrol sa pagbura."],["Writing help uses your actual notes to consolidate key points and asks for details when needed.","Pinagsasama ng writing help ang mahahalagang punto mula sa aktuwal mong tala at humihingi ng detalye kung kailangan."],["Responsive date fields, a below-button Calendar Legend, smooth session switches and still action icons.","Mas maayos na mga field ng petsa at paliwanag ng kalendaryo sa ilalim ng button; makinis na pagpapalit ng sesyon at hindi dumudulas na action icon."]];const fil=uiLanguage()==='fil';return '<details class="release-notes" id="releaseNotesDisclosure"'+(opened?' open':'')+'><summary><strong>'+safe((fil?'Mga Bago':'What’s New')+' · v'+CURRENT_RELEASE)+'</strong><span class="release-notes-chevron" aria-hidden="true">'+ico('chevron')+'</span></summary><ul>'+items.map(x=>'<li>'+safe(x[fil?1:0])+'</li>').join('')+'</ul></details>'}
function updateVersionCard(){const native=androidEdition(),c=releaseCheck;return profileGroup(tr("Version & Updates"),'<div class="profile-row profile-static"><span class="profile-row-icon">'+ico('device')+'</span><span class="profile-row-copy"><strong>'+safe(releaseVersionLabel())+'</strong><small>'+(native?tr("Android app"):tr("Web edition · Build ")+CURRENT_WEB_BUILD)+'</small></span></div><div class="release-check-status" data-state="'+safe(c.status)+'" role="status" aria-live="polite">'+safe(tr(c.text))+'</div><button type="button" class="profile-row" data-action="verifyRelease" '+(c.status==='checking'?'disabled':'')+'><span class="profile-row-icon">'+ico('download')+'</span><span class="profile-row-copy"><strong>'+(c.status==='checking'?tr("Checking…"):tr("Check for Updates"))+(uiLanguage()==="fil"?"</strong><small>Suriin online ang inilabas na bersiyon</small></span><span class=\"profile-next\">":"</strong><small>Verify the published version online</small></span><span class=\"profile-next\">")+ico('chevron')+'</span></button>'+(c.status==='available'||c.status==='error'?'<button type="button" class="profile-row" data-action="checkAppUpdate"><span class="profile-row-icon">'+ico('share')+'</span><span class="profile-row-copy"><strong>'+(native?tr("Open Download Page"):tr("Reload Web App"))+'</strong><small>'+(native?tr("Back up first, then install the update"):tr("Your saved records stay on this device"))+'</small></span><span class="profile-next">'+ico('chevron')+'</span></button>':'')+releaseNotesDisclosure())}
async function verifyRelease(){if(releaseCheck.status==='checking')return;releaseCheck={status:'checking',text:'Checking the latest release…'};if(screen==='about')render();let timer;try{const controller=new AbortController();timer=setTimeout(()=>controller.abort(),8000);const res=await fetch(RELEASE_METADATA,{method:'GET',cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',signal:controller.signal});if(!res.ok)throw new Error('Unavailable');const body=await res.text();if(body.length>2048)throw new Error('Invalid release information');releaseCheck=interpretRelease(JSON.parse(body))}catch{releaseCheck={status:'error',text:'Unable to check online. Your current version still works offline.'}}finally{clearTimeout(timer);if(screen==='about')render()}}
function checkAppUpdate(){const url=typeof OJT_RELEASE==='object'?OJT_RELEASE.page:'';if(url&&typeof OJTNative!=='undefined'&&typeof OJTNative.openReleasePage==='function')OJTNative.openReleasePage(url);else if(typeof location.reload==='function')location.reload()}

function exportRecordsOnly(){try{dl((DEMO?'DEMO_':'')+'OJT_Track_Records_'+today()+'.json',JSON.stringify({...state,version:backupExportVersion(state),...(DEMO?{demo:true}:{})},null,2),'application/json');toast(tr("Records-only export requested"))}catch(e){toast(tr("Could not export records"))}}
function canShareBackup(){return typeof OJTNative!=='undefined'&&typeof OJTNative.shareBackup==='function'}
let sharingBackup=false;
async function prepareShareBackup(){if(sharingBackup||pendingBackupSignature){toast(tr("Finish the current export first."));return}if(!canShareBackup()){toast(tr("Download the backup and share the file from your device."));return}if(!docReady||docBusy){toast(tr("Photo storage is not ready. Reopen before exporting."));return}sharingBackup=true;try{const body=serializeDocumentationBackup(await fullBackupData());OJTNative.shareBackup((DEMO?'DEMO_':'')+'OJT_Track_Backup_'+today()+'.json',body)}catch(e){sharingBackup=false;toast(e?.message||'Unable to prepare backup')}}
function backupShareResult(success){sharingBackup=false;toast(success?'Choose a destination, then verify your backup there.':'Unable to share. You can still download a backup.')}
function backupAction(icon,title,desc,action){return '<button type="button" class="profile-row backup-action" data-action="'+safe(action)+'"><span class="profile-row-icon">'+ico(icon)+'</span><span class="profile-row-copy"><strong>'+safe(tr(title))+'</strong><small>'+safe(tr(desc))+'</small></span><span class="profile-next">'+ico('chevron')+'</span></button>'}
function chooseBackupProtection(){
 if(!backupCryptoAvailable()){exportCurrentBackup();return}
 showDialog((uiLanguage()==="fil"?"<div class=\"dialog-head\"><h2>I-download ang Backup</h2><button type=\"button\" class=\"icon\" data-action=\"close\" aria-label=\"Isara\">":"<div class=\"dialog-head\"><h2>Download Backup</h2><button type=\"button\" class=\"icon\" data-action=\"close\" aria-label=\"Close\">")+ico('x')+(uiLanguage()==="fil"?"</button></div><p class=\"muted backup-password-intro\">Kasama sa parehong opsiyon ang mga tala at larawan. Piliin kung paano poprotektahan ang file.</p><div class=\"profile-group backup-action-group backup-choice-group\">":"</button></div><p class=\"muted backup-password-intro\">Both options include your records and photos. Choose how to protect the file.</p><div class=\"profile-group backup-action-group backup-choice-group\">")+backupAction('shield',tr("With Password"),tr("Recommended · Encrypted JSON"),'encryptedBackup')+backupAction('download',tr("Without Password"),tr("Standard JSON · Anyone with the file can read it"),'downloadUnprotected')+'</div>');
}

// Optional password-protected local backups. Keep the standard JSON format available.
const ENCRYPTED_BACKUP_FORMAT='ojt-encrypted-backup-v1', BACKUP_KDF_ROUNDS=600000;
function backupCryptoAvailable(){return typeof crypto!=='undefined'&&!!crypto.subtle&&typeof TextEncoder!=='undefined'}
function bytes64(bytes){let s='';for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(s)}
function from64(s){const raw=atob(s),out=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)out[i]=raw.charCodeAt(i);return out}
function isEncryptedBackup(e){return !!e&&typeof e==='object'&&e.format===ENCRYPTED_BACKUP_FORMAT}
function passwordValid(p){return typeof p==='string'&&p.length>=12&&p.length<=256}
async function backupKey(password,salt){
 const raw=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:BACKUP_KDF_ROUNDS,hash:'SHA-256'},raw,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
}
async function readBoundedStream(stream,max){
 const reader=stream.getReader(),chunks=[];let size=0;
 try{for(;;){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>max){await reader.cancel();throw Error('Backup exceeds the supported size.')}chunks.push(value)}}finally{reader.releaseLock()}
 const out=new Uint8Array(size);let at=0;for(const b of chunks){out.set(b,at);at+=b.length}return out;
}
async function encryptBackupBody(body,password){
 if(!backupCryptoAvailable()||!passwordValid(password))throw Error('Use a password of 12–256 characters.');
 let plain=new TextEncoder().encode(body);if(plain.length>DOC_BACKUP_MAX)throw Error('Backup exceeds the supported size.');
 let compression='none';
 if(typeof CompressionStream==='function'&&typeof DecompressionStream==='function'){
  const packed=await readBoundedStream(new Blob([plain]).stream().pipeThrough(new CompressionStream('gzip')),DOC_BACKUP_MAX+1024*1024);
  if(packed.length<plain.length){plain=packed;compression='gzip'}
 }
 const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
 const key=await backupKey(password,salt),aad=new TextEncoder().encode(ENCRYPTED_BACKUP_FORMAT+':'+compression);
 const encrypted=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:aad},key,plain));
 if(Math.ceil(encrypted.length/3)*4+512>DOC_BACKUP_MAX)throw Error('Encrypted backup is too large for this device. Use a smaller backup or save the standard JSON securely.');
 return JSON.stringify({format:ENCRYPTED_BACKUP_FORMAT,iterations:BACKUP_KDF_ROUNDS,compression,salt:bytes64(salt),iv:bytes64(iv),ciphertext:bytes64(encrypted)});
}
async function decryptBackupBody(e,password){
 if(!backupCryptoAvailable()||!passwordValid(password)||!isEncryptedBackup(e)||e.iterations!==BACKUP_KDF_ROUNDS||!['none','gzip'].includes(e.compression)||typeof e.salt!=='string'||e.salt.length!==24||typeof e.iv!=='string'||e.iv.length!==16||typeof e.ciphertext!=='string'||e.ciphertext.length>DOC_BACKUP_MAX)throw Error('Unsupported encrypted backup or password.');
 const salt=from64(e.salt),iv=from64(e.iv);if(salt.length!==16||iv.length!==12)throw Error('Invalid encrypted backup.');
 const key=await backupKey(password,salt),aad=new TextEncoder().encode(ENCRYPTED_BACKUP_FORMAT+':'+e.compression);
 let bytes=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv,additionalData:aad},key,from64(e.ciphertext)));
 if(e.compression==='gzip'){if(typeof DecompressionStream!=='function')throw Error('Update your browser or app to restore this backup.');bytes=await readBoundedStream(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')),DOC_BACKUP_MAX)}
 if(bytes.length>DOC_BACKUP_MAX)throw Error('Backup exceeds the supported size.');
 return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
}
let encryptedBackupWorking=false,encryptedRestoreEnvelope=null;
function backupPasswordField(name,label,autocomplete){
 const id='backup-password-'+name;
 return '<div class="field backup-password-field"><label for="'+id+'">'+safe(tr(label))+'</label><div class="backup-password-input"><input id="'+id+'" type="password" name="'+name+'" autocomplete="'+autocomplete+'" required minlength="12" maxlength="256"><button type="button" class="backup-password-toggle" data-action="toggleBackupPassword" aria-controls="'+id+'" aria-label="'+safe(tr('Show '))+safe(tr(label))+'" aria-pressed="false">'+ico('eyeOff')+'</button></div></div>'
}
function setBackupPasswordVisibility(button,visible){
 const form=button.closest('#passwordBackupForm'),input=button.parentElement?.querySelector('input');
 if(!form||!input||!['password','confirm'].includes(input.name))return false;
 input.type=visible?'text':'password';
 button.innerHTML=ico(visible?'eye':'eyeOff');
 button.setAttribute('aria-pressed',String(visible));
 button.setAttribute('aria-label',tr(visible?'Hide ':'Show ')+tr(input.name==='confirm'?'confirm password':'backup password'));
 return true;
}
function maskBackupPasswords(form){form?.querySelectorAll('.backup-password-toggle').forEach(button=>setBackupPasswordVisibility(button,false))}
const backupPasswordRules=[
 ['length','At least 12 characters'],
 ['letters','Uppercase and lowercase letters'],
 ['number','At least one number or symbol'],
 ['match','Passwords match']
];
function backupPasswordRuleStates(password,confirm){
 return {length:passwordValid(password),letters:password!==password.toLowerCase()&&password!==password.toUpperCase(),number:/[0-9]|[\p{P}\p{S}]/u.test(password),match:!!confirm&&password===confirm}
}
function backupPasswordChecklist(){
 return (uiLanguage()==="fil"?"<div class=\"backup-password-rules\"><strong>Mga Kinakailangan sa Password</strong><ul>":"<div class=\"backup-password-rules\"><strong>Password Requirements</strong><ul>")+backupPasswordRules.map(([key,label])=>'<li data-password-rule="'+key+'" data-met="false" aria-label="'+safe(tr(label))+tr(', not met')+'"><span class="password-rule-dot" aria-hidden="true">'+ico('check')+'</span><span>'+safe(tr(label))+'</span></li>').join('')+'</ul></div>'
}
function updateBackupPasswordChecklist(form){
 if(!form?.elements.confirm)return;
 const states=backupPasswordRuleStates(form.elements.password.value,form.elements.confirm.value);
 for(const [key,label] of backupPasswordRules){
  const row=form.querySelector('[data-password-rule="'+key+'"]');
  if(row){row.dataset.met=String(states[key]);row.setAttribute('aria-label',tr(label)+tr(states[key]?', met':', not met'))}
 }
 if(!encryptedBackupWorking)form.querySelector('[type=submit]').disabled=!Object.values(states).every(Boolean);
}
function passwordBackupDialog(envelope=null){
 if(encryptedBackupWorking){toast(tr("Finish the current backup operation."));return}
 if(!backupCryptoAvailable()){toast(tr("Password protection is unavailable in this browser."));return}
 encryptedRestoreEnvelope=envelope;
 showDialog('<div class="dialog-head"><h2>'+safe(uiLanguage()==='fil'?tr(envelope?'Unlock backup':'Encrypted Backup'):(envelope?'Unlock Backup':'Encrypted Backup'))+(uiLanguage()==="fil"?"</h2><button type=\"button\" class=\"icon\" data-action=\"close\" aria-label=\"Isara\">":"</h2><button type=\"button\" class=\"icon\" data-action=\"close\" aria-label=\"Close\">")+ico('x')+'</button></div><p class="muted backup-password-intro">'+safe(tr(envelope?'Enter the original password. Records stay unchanged until you confirm restore.':'Save a password-protected copy of your records and photos.'))+'</p><form id="passwordBackupForm">'+backupPasswordField('password','Backup password',envelope?'current-password':'new-password')+(envelope?'':backupPasswordField('confirm','Confirm password','new-password')+backupPasswordChecklist())+'<p class="muted backup-password-help">'+safe(tr(envelope?'Tanaw does not store or send your password.':'Check Downloads or your chosen folder for the backup file. Tanaw does not store your password. Keep it safe to restore your backup.'))+(uiLanguage()==="fil"?"</p><p id=\"passwordBackupError\" role=\"status\" aria-live=\"polite\"></p><div class=\"form-actions\"><button class=\"btn secondary\" type=\"button\" data-action=\"close\">Kanselahin</button><button type=\"submit\" class=\"btn primary\">":"</p><p id=\"passwordBackupError\" role=\"status\" aria-live=\"polite\"></p><div class=\"form-actions\"><button class=\"btn secondary\" type=\"button\" data-action=\"close\">Cancel</button><button type=\"submit\" class=\"btn primary\">")+safe(tr(envelope?'Unlock backup':'Encrypt & download'))+'</button></div></form>');
 updateBackupPasswordChecklist(by('passwordBackupForm'));
}
function confirmImportedBackup(data){if(!validateBackup(data))throw Error('Invalid backup');restoreData=data;confirmAction(tr("Restore backup?"),tr("This replaces your records and, if included in the backup, documentation photos. A local recovery copy will be saved first."),'restoreConfirm')}
async function handlePasswordBackup(form){
 if(encryptedBackupWorking)return;let password=form.elements.password.value,env=encryptedRestoreEnvelope;
 const error=form.querySelector('#passwordBackupError'),button=form.querySelector('[type=submit]');
 if(!passwordValid(password)||(!env&&!Object.values(backupPasswordRuleStates(password,form.elements.confirm.value)).every(Boolean))){error.textContent=tr(env?'Enter the original backup password.':'Complete the password requirements and confirm your password.');return}
 if(!env&&(!docReady||docBusy||pendingBackupSignature||(typeof sharingBackup!=='undefined'&&sharingBackup))){error.textContent=tr('Finish the current backup or reopen photo storage first.');return}
 maskBackupPasswords(form);encryptedBackupWorking=true;button.disabled=true;error.textContent=tr(env?'Unlocking your backup…':'Encrypting records and photos…');
 const current=()=>form.isConnected&&by('dialog').open;
 try{
  if(env){const d=await decryptBackupBody(env,password);if(!current())return;confirmImportedBackup(d);encryptedRestoreEnvelope=null}
  else{
   const native=typeof OJTNative!=='undefined'&&typeof OJTNative.saveFile==='function',sig=backupSignature();
   const encrypted=await encryptBackupBody(serializeDocumentationBackup(await fullBackupData()),password);
   if(!current())return;if(native)pendingBackupSignature=sig;
   dl((DEMO?'DEMO_':'')+'OJT_Track_Backup_Encrypted_'+today()+'.json',encrypted,'application/json');
   if(!native)recordBackupExport(sig,false);closeDialog();render();toast(native?'Choose where to save the encrypted backup.':'Encrypted download requested. Check downloads.');
  }
 }catch(e){if(!env)pendingBackupSignature='';if(current())error.textContent=tr(env?'Incorrect password, damaged file, or unsupported backup. No records changed.':String(e?.message||'Unable to encrypt backup.'))}
 finally{password='';encryptedBackupWorking=false;if(form.isConnected){button.disabled=false;form.elements.password.value='';if(form.elements.confirm)form.elements.confirm.value='';updateBackupPasswordChecklist(form)}}
}
function guardAvailable(){try{return typeof OJTGuard!=='undefined'&&typeof OJTGuard.enabled==='function'&&typeof OJTGuard.request==='function'}catch{return false}}
function securityLockRow(){
 if(!guardAvailable())return '<div class="profile-row profile-static"><span class="profile-row-icon">'+ico('shield')+(uiLanguage()==="fil"?"</span><span class=\"profile-row-copy\"><strong>Lock ng Device</strong><small>Gamitin ang screen lock ng iyong telepono o computer. Available ang lock sa app sa mga suportadong Android build.</small></span></div>":"</span><span class=\"profile-row-copy\"><strong>Device Lock</strong><small>Use your phone or computer screen lock. In-app lock is available on supported Android builds.</small></span></div>");
 let enabled=false;try{enabled=OJTGuard.enabled()}catch{}
 return '<button type="button" class="profile-row profile-toggle-row" data-action="toggleAppLock" role="switch" aria-checked="'+enabled+'"><span class="profile-row-icon">'+ico('shield')+(uiLanguage()==="fil"?"</span><span class=\"profile-row-copy\"><strong>Lock ng App</strong><small>Fingerprint o PIN ng device<br><span class=\"lock-grace-label\">5 minutong palugit</span></small></span><span class=\"profile-switch ":"</span><span class=\"profile-row-copy\"><strong>App Lock</strong><small>Fingerprint or device PIN<br><span class=\"lock-grace-label\">5-minute grace period</span></small></span><span class=\"profile-switch ")+(enabled?'on':'')+'" aria-hidden="true"><i></i></span></button>'
}
function refreshAppLock(){if(screen==='security')render()}
function toggleAppLock(){if(guardAvailable())try{OJTGuard.request(!OJTGuard.enabled())}catch{toast(tr("Unable to change app lock."))} }

function backup(){const recovery=readRecoveryCopy(),local=backupAction('download',tr("Download Backup"),backupCryptoAvailable()?'Records and photos · Choose password protection':'Standard JSON · not password protected',backupCryptoAvailable()?'chooseBackupProtection':'backup')+(canShareBackup()?backupAction('share',tr("Share Backup"),tr("Send an unencrypted copy to a trusted destination."),'shareBackup'):'')+backupAction('upload',tr("Restore Backup"),tr("Import a standard or encrypted JSON backup."),'restore')+(docError?backupAction('download',tr("Records-only backup"),tr("Photo storage unavailable · excludes photos"),'backupRecordsOnly'):'');
 return profilePage(backupStatusCard()+(typeof TrackerDriveUI!=='undefined'?TrackerDriveUI.card():'')+infoDisclosure('backup-safety',tr("Back up before clearing data"),tr("Android Clear data / Clear storage resets Tanaw’s local records, photos, chat history and settings, including an unsaved Time In. The app stays installed. Clear cache usually removes only temporary files; it is not a backup. Save and verify a complete backup outside the app before clearing data, uninstalling or changing devices. Restore requires an existing valid backup; an unsaved live timer and local chat history are not included. Use an updated app to restore newer backups with larger photos, work-log ratings, INC grades, or journal reflections."))+(uiLanguage()==="fil"?"<h2 class=\"profile-group-label\">Lokal na Backup</h2><section id=\"backupSection\" class=\"profile-group backup-action-group\">":"<h2 class=\"profile-group-label\">Local Backup</h2><section id=\"backupSection\" class=\"profile-group backup-action-group\">")+local+(uiLanguage()==="fil"?"</section><h2 class=\"profile-group-label\">Mga Ulat at Export</h2><section class=\"profile-group backup-action-group\">":"</section><h2 class=\"profile-group-label\">Reports &amp; Exports</h2><section class=\"profile-group backup-action-group\">")+backupAction('file',tr("Export All Attendance"),tr("All approved dates · Excel or CSV"),'exportAttendanceAll')+'</section>'+(recovery?(uiLanguage()==="fil"?"<h2 class=\"profile-group-label\">Pagbawi</h2><section class=\"profile-group backup-action-group\">":"<h2 class=\"profile-group-label\">Recovery</h2><section class=\"profile-group backup-action-group\">")+backupAction('shield',tr("Recovery Copy"),tr("View or recover records saved before the last restore."),'recoveryOptions')+'</section>':''))}


// Legal text mirrors the published public documents; works without a network connection.
const legalContent={"terms":()=>uiLanguage()==="fil"?"<h1 class=\"legal-title\">Mga Tuntunin at Kondisyon</h1>\n<p class=\"legal-meta\">Na-update noong Disyembre 31, 2026</p>\n<p>Ang mga Tuntunin at Kondisyong ito ang namamahala sa paggamit ng Tanaw, isang independiyenteng tool na pang-edukasyon para sa pagtatala ng internship. Sa paggamit ng app, sumasang-ayon ka sa mga tuntuning ito. Kung hindi ka sumasang-ayon, maaari mong itigil ang paggamit nito.</p>\n<h2>1. Panimula at saklaw</h2>\n<p><strong>1.1.</strong> Tinutulungan ng Tanaw ang mga estudyanteng itala ang pagpasok, oras ng trabaho, mga nagawa, dokumentasyon, mga kinakailangan sa internship, at pagsusuri ng supervisor. Libre ang pangunahing mga feature at magagamit offline nang hindi gumagawa ng Tanaw account.</p>\n<p><strong>1.2.</strong> Hindi opisyal na sistema ng unibersidad, serbisyo ng akreditasyon, o kapalit ng mga kinakailangan ng paaralan o host training establishment ang app. Hindi ito nagbibigay ng opisyal na marka, nagpapatunay ng pagpasok, o nag-aapruba ng pagkumpleto ng internship.</p>\n<h2>2. Kahulugan ng mga termino</h2>\n<p><strong>2.1. Mga tala</strong> ay nangangahulugang impormasyong inilagay o nilikha sa app, kabilang ang detalye ng profile, pagpasok, mga tala ng gawain, ulat, larawan, at progreso ng checklist.</p>\n<p><strong>2.2. Nabilang na oras</strong> ay nangangahulugang mga oras na binibilang sa target ng internship ayon sa mga tuntunin ng pagkalkula ng app. Maaaring magkaiba ang aktuwal na naitalang oras at nabilang na oras. Ang paaralan at supervisor ang nagpapasya kung aling mga oras ang opisyal na kinikilala.</p>\n<p><strong>2.3. Backup</strong> ay nangangahulugang na-export na kopya ng mga tala at, kung naaangkop, mga larawan ng dokumentasyon, na nilalayong makatulong sa pagbawi o pagprotekta ng impormasyon.</p>\n<h2>3. Responsable at awtorisadong paggamit</h2>\n<p><strong>3.1.</strong> Maglagay ng wastong impormasyon, gumamit ng aprubadong iskedyul ng internship, at sundin ang mga patakaran ng iyong paaralan at host na organisasyon. Responsibilidad mong suriin, iwasto, at isumite ang iyong mga tala.</p>\n<p><strong>3.2.</strong> Huwag palsipikahin ang pagpasok, magpanggap na ibang tao, mag-imbento ng mga nagawa, o magtala ng marka, puna, o lagda nang walang pahintulot ng naaangkop na supervisor.</p>\n<p><strong>3.3.</strong> Huwag gamitin ang app sa pag-upload o pag-imbak ng ilegal na materyal, mga file na may limitadong access sa trabaho, kumpidensiyal na impormasyon, o mga larawan ng iba nang walang kinakailangang pahintulot.</p>\n<p><strong>3.4.</strong> Kailangan ng dahilan para sa mga pagwawasto o pagkansela ng nakaraang pagpasok at pinananatili ang dating tala. Dapat sadyang buksan muli ang nilagdaang lingguhang pagsusuri bago ito i-edit; nananatili sa kasaysayan ang naunang pagsusuri. Personal na tala ang kasaysayang ito, hindi audit system na kontrolado ng institusyon o hindi maaaring pakialaman. Kasama sa mga bagong na-save na tala ang oras ng unang pag-save batay sa orasan ng device; maaaring hindi available ang mga lumang timestamp.</p>\n<h2>4. Mga kalkulasyon, ulat at export</h2>\n<p><strong>4.1.</strong> Nananatili ang aktuwal na oras ng trabaho at binibilang lamang ang hindi magkapatong na minuto sa umaga (8:00 AM–12:00 PM) at hapon (1:00–5:00 PM), hanggang apat na nabilang na oras bawat sesyon at walo bawat araw. Hindi kasama sa credit ang tanghalian at overtime. Maaaring nakadepende ang mga tantiya sa mga napiling petsa, aprubadong iskedyul, pista opisyal, at naka-save na tala.</p>\n<p><strong>4.2.</strong> Suriin ang pang-araw-araw at lingguhang tala, mga kalkulasyon, at tinatayang petsa ng pagtatapos bago isumite. Ang supervisor at institusyon pa rin ang may awtoridad sa opisyal na oras ng kredito at mga kinakailangang form.</p>\n<p><strong>4.3.</strong> Personal na kopya para sa paggawa ang mga PDF, Excel, at CSV export. Maaaring muling makalkula ang kabuuan sa Excel kapag binago ang numerong oras, ngunit hindi awtomatikong muling nakalkula ang nabilang na oras kapag binago ang oras ng shift sa labas ng app. Suriin ang anumang pagbabago at kunin ang kinakailangang lagda bago isumite.</p>\n<h2>5. Mga tala, dokumentasyon at pagmamay-ari</h2>\n<p><strong>5.1.</strong> Nananatili sa iyo ang pagmamay-ari ng sariling mga tala at larawan, napapailalim sa mga karapatan ng ibang tao, paaralan, at host na organisasyon. Humingi ng pahintulot bago mag-imbak ng impormasyon mula sa trabaho.</p>\n<p><strong>5.2.</strong> Nananatiling napapailalim sa kani-kanilang pagmamay-ari at naaangkop na lisensiya ang disenyo, application code, at branding ng Tanaw. Hindi nagbibigay ang paggamit ng app ng pahintulot na gamitin ang pangalan, logo, o protektadong materyal ng ibang partido.</p>\n<p><strong>5.3.</strong> Maaaring tingnan at kopyahin sa GitHub ang pampublikong repository para sa pamamahagi ayon sa mga tuntunin nito. Hindi ito nagbibigay ng access sa pribadong development source, pahintulot na magpanggap na developer, o mga karapatang lampas sa naaangkop na lisensiya at batas. Hindi dapat iharap bilang opisyal na release ng Tanaw ang mga binagong kopya.</p>\n<h2>6. Lokal na imbakan at backup</h2>\n<p><strong>6.1.</strong> Nakaimbak ang iyong mga tala sa device o browser kung saan mo ginagamit ang Tanaw. Maaaring hindi na ma-access ang lokal na impormasyon kapag binura ang data ng app o browser, in-uninstall ang app, nawala ang device, o lumipat ng browser. Sa Android, maaaring permanenteng mabura ng Clear data / Clear storage ang lokal na tala, larawan, settings at hindi pa nai-save na live timer nang hindi inaalis ang Tanaw. Karaniwang pansamantalang file lamang ang binubura ng Clear cache, at hindi ito backup. Kailangan ng naunang nai-save na valid backup sa labas ng app para makapag-restore. Hindi kasama sa backup ang hindi pa nai-save na live timer.</p>\n<p><strong>6.2.</strong> Regular na mag-export ng backup, magtabi ng ligtas na kopya sa ibang lokasyon, at tiyaking maibabalik ito. Maaaring palitan ng pagbawi mula sa backup ang kasalukuyang mga tala pagkatapos ng kumpirmasyon. Panatilihing pribado ang mga na-export na file dahil maaaring naglalaman ang mga ito ng personal na impormasyon at mga larawan.</p>\n<p><strong>6.3.</strong> Nangangailangan ang opsiyonal na encrypted na lokal na backup ng password na pinili mo. Hindi mababawi ng Tanaw ang nakalimutang password. Hindi ini-encrypt ng Tanaw ang karaniwang JSON, ibinahaging export, mga file sa Google Drive, Excel, at PDF na ulat; ikaw ang dapat magprotekta sa mga ito. Magtabi ng nasuring backup bago mag-update o lumipat ng device.</p>\n<p><strong>6.4.</strong> Maaaring magpanatili ang restore ng lokal na kopya para sa pagbawi ng mga tala at larawan bago ang restore. Mananatili ang kasaysayan ng mga pagwawasto at pagkansela sa mga backup hanggang alisin mo ang kaukulang lokal na data o backup file.</p>\n<h2>7. Opsiyonal na backup sa Google Drive</h2>\n<p><strong>7.1.</strong> Opsiyonal ang backup sa Google Drive at nangangailangan ito ng internet, sariling Google account, at iyong pahintulot. Limitado ang pahintulot na ginagamit ng Tanaw para sa mga backup file nito. Nalalapat ang mga tuntunin, limitasyon sa storage, at availability ng Google.</p>\n<p><strong>7.2.</strong> Maaaring kasama sa backup ang mga talang maibabalik, mga larawang mabubuksan, at mga PDF na ulat ng nagawa. Hindi nagbibigay ang app ng awtomatikong real-time na synchronization sa pagitan ng mga device. Hindi ibinabahagi nang publiko ng Tanaw ang mga backup.</p>\n<p><strong>7.3.</strong> Maaari mong idiskonekta o bawiin ang access anumang oras. Mananatiling nasa ilalim ng iyong kontrol ang mga naunang na-save na file sa Drive hanggang alisin mo ang mga ito. Basahin ang <button class=\"legal-link\" type=\"button\" data-screen=\"privacy\">Patakaran sa Privacy</button> para sa karagdagang impormasyon.</p>\n<h2>8. Mga pahintulot sa device at panlabas na serbisyo</h2>\n<p><strong>8.1.</strong> Maaaring humingi ang app ng pahintulot upang kumuha o pumili ng larawan, mag-save o magbahagi ng file, o maghatid ng opsiyonal na abiso. Maaari mong tanggihan ang hindi kinakailangang pahintulot; maaaring hindi magamit ang mga feature na nangangailangan nito.</p>\n<p><strong>8.2.</strong> Panlabas ang mga link sa internship manual, mga serbisyo ng Google, at GitHub. May sariling patakaran ang mga serbisyong iyon at maaaring mangailangan ng internet. Hindi responsable ang Tanaw sa availability ng mga ito.</p>\n<p><strong>8.3.</strong> Ipinapadala ng opsiyonal na online journal translation ang pinili mong journal text lamang sa Cloudflare Workers AI para sa pagsasalin. Maaaring hindi tumpak o kumpleto ang salin. Suriin at itama ito, at gumamit lamang ng totoong pahayag tungkol sa aktuwal na internship. Huwag maglagay ng kumpidensiyal na impormasyon. Kailangan ng internet at available na serbisyo; lokal na formatting at manual editing ay available offline.</p>\n<p>Nagbibigay ang Tanaw AI Assistant ng lokal na paalala, paliwanag sa forecast at opsiyonal na online na gabay sa internship. Sa online Send, maaaring ipadala ang tanong, piniling excerpt, kwalipikadong kamakailang history (kasama ang dating excerpt kahit naka-off ang Share Progress), at opsiyonal na piniling buod ng progreso. Ang 5,000 character ay limitasyon ng bagong tanong at excerpt; nagsisimula ang New Chat nang walang dating history. Walang chat microphone, speech o photo input; available pa rin ang documentation photos sa attendance records. Hindi nito binabago ang tala, bine-verify ang pagpasok, ginagarantiya ang resulta o nagbibigay ng opisyal na pag-apruba. Suriin ang sagot at iwasan ang kumpidensiyal na impormasyon. Kailangan ng internet at available na kapasidad ng pinagsasaluhang libreng serbisyo para sa online na sagot. Maaaring hindi ito available kapag naabot ang limitasyon.</p>\n<p>Experimental ang opsiyonal na TANAW research model comparison. Gumagamit ito ng external remote-internship model parameters at lokal na gumagana kapag tahasang binuksan at may hindi bababa sa 10 eligible na nakaraang araw at aprubadong iskedyul. Hindi nito ina-upload o ginagamit sa pag-train ang iyong mga tala, binabago ang aktuwal na nabilang na oras, pinapalitan ang regular na forecast, o pinatutunayan ang VSU completion accuracy. Hindi ito opisyal na pag-apruba o garantiya.</p>\n<p><strong>8.4.</strong> Ginagamit ng opsiyonal na Android App Lock ang suportadong authentication ng device upang maiwasan ang basta-bastang access. May limang minutong palugit kapag bumabalik sa app na na-unlock na; kailangan muling mag-verify kapag pinatay ang screen, ni-restart ang app, o nag-expire ang palugit. Pinapayagan ang screenshot habang naka-unlock ang app at, sa suportadong device, sa blangkong App Lock screen. Hindi ito encryption ng mga tala, kapalit ng screen lock ng device, o proteksiyon laban sa taong may awtorisadong access na sa device.</p>\n<p><strong>8.5.</strong> Nakadepende ang awtomatikong lokal na mga paalala at abiso sa mga setting, aprubadong iskedyul, naka-save na tala, at orasan ng device. Maaaring maantala o mapigilan ng Android ang mga abiso. Hindi kapalit ng mga paalalang ito ang tagubilin ng paaralan o employer.</p>\n<h2>9. Pagiging maaasahan at mga limitasyon</h2>\n<p><strong>9.1.</strong> Layunin naming panatilihing maaasahan ang app, ngunit hindi magagarantiyahan ang tuloy-tuloy na access, pagbawi ng bawat tala, o pagtanggap ng anumang ulat ng iyong paaralan o host na organisasyon. Magtabi ng hiwalay na mga kopya ng opisyal na kinakailangan.</p>\n<p><strong>9.2.</strong> Wala sa mga tuntuning ito ang naglilimita sa mga karapatan o remedyo na hindi maaaring alisin nang ayon sa batas. Layunin ng mga tuntuning ito na ipaliwanag ang operasyon ng isang independiyenteng tool at hindi nito pinapalitan ang mga naaangkop na batas o patakaran ng institusyon.</p>\n<h2>10. Mga pagbabago at suporta</h2>\n<p><strong>10.1.</strong> Maaaring mapabuti ng mga update ang mga feature, maitama ang mga error, o mabago ang mga tuntuning ito. Makikita ang pinakabagong tuntunin sa app at sa pampublikong website nito. Suriin ang petsa ng bisa kapag may update.</p>\n<p><strong>10.2.</strong> Para sa tulong o feedback, makipag-ugnayan sa tagapangasiwa sa pamamagitan ng <a href=\"https://github.com/introxlrn/ojt-tracker-download\" target=\"_blank\" rel=\"noopener\">repository ng proyekto</a>. Iwasang mag-post ng personal na tala, kredensiyal, o pribadong larawan sa mga pampublikong issue.</p>":"<h1 class=\"legal-title\">Terms &amp; Conditions</h1>\n<p class=\"legal-meta\">Updated December 31, 2026</p>\n<p>These Terms and Conditions govern the use of Tanaw, an independent educational utility for internship record keeping. By using the app, you agree to these terms. If you do not agree, you may stop using it.</p>\n<h2>1. Introduction and scope</h2>\n<p><strong>1.1.</strong> Tanaw helps students record attendance, working hours, accomplishments, documentation, internship requirements and supervisor evaluations. Core features are free and can be used offline without creating a Tanaw account.</p>\n<p><strong>1.2.</strong> The app is not an official university system, accreditation service, or replacement for the requirements of your school or host training establishment. It does not issue official grades, certify attendance or approve internship completion.</p>\n<h2>2. Meaning of terms</h2>\n<p><strong>2.1. Records</strong> means information entered or created in the app, including profile details, attendance, work logs, reports, photos and checklist progress.</p>\n<p><strong>2.2. Credited hours</strong> means the hours counted toward the internship target under the app's calculation rules. Actual recorded time may differ from credited time. Your school and supervisor determine the hours officially accepted.</p>\n<p><strong>2.3. Backup</strong> means an exported copy of records, and where applicable, documentation photos, intended to help restore or safeguard information.</p>\n<h2>3. Responsible and authorized use</h2>\n<p><strong>3.1.</strong> Enter accurate information, use an approved internship schedule and follow your school's and host organization's policies. You are responsible for reviewing, correcting and submitting your records.</p>\n<p><strong>3.2.</strong> Do not falsify attendance, impersonate another person, fabricate accomplishments or record ratings, remarks or signatures without the appropriate supervisor's authorization.</p>\n<p><strong>3.3.</strong> Do not use the app to upload or store unlawful material, restricted workplace files, confidential information or images of others without the necessary permission.</p>\n<p><strong>3.4.</strong> Past attendance corrections or voids require a reason and preserve the previous record. Signed weekly reviews must be explicitly reopened before editing; the prior review remains in history. This history is a personal record, not an institution-controlled or tamper-proof audit system. Newly saved daily records include a first-save time based on the device clock; older timestamps may be unavailable.</p>\n<h2>4. Calculations, reports and exports</h2>\n<p><strong>4.1.</strong> The app retains actual work times and counts only non-overlapping minutes within the morning window (8:00 AM–12:00 PM) and afternoon window (1:00–5:00 PM), a maximum of four credited hours per session and eight per day. Lunch and overtime are excluded from credit. Estimates may depend on your selected dates, approved schedule, holidays and saved records.</p>\n<p><strong>4.2.</strong> Review daily and weekly records, calculated values and projected completion dates before submission. Your supervisor and institution remain the authority on official credit and required forms.</p>\n<p><strong>4.3.</strong> PDF, Excel and CSV exports are personal working copies. Excel totals may recalculate when numeric hours are edited, but changes to shift times outside the app do not automatically recalculate credited hours. Verify any edits and obtain required signatures before submission.</p>\n<h2>5. Records, documentation and ownership</h2>\n<p><strong>5.1.</strong> You retain ownership of your own records and photographs, subject to the rights of other persons, your school, and your host organization. Obtain permission before storing workplace information.</p>\n<p><strong>5.2.</strong> The Tanaw design, application code and branding remain subject to their respective ownership and applicable licenses. Use of the app does not authorize use of another party's name, logo or protected materials.</p>\n<p><strong>5.3.</strong> The public distribution repository can be viewed and copied through GitHub under its terms. This does not grant access to private development source, permission to impersonate the developer, or rights beyond applicable licenses and law. Modified copies must not be presented as an official Tanaw release.</p>\n<h2>6. Local storage and backups</h2>\n<p><strong>6.1.</strong> Your records are stored on the device or browser where you use Tanaw. Clearing app or browser data, uninstalling, losing a device or switching browsers can make local information inaccessible. On Android, Clear data / Clear storage may permanently erase app-local records, photos, settings and an unsaved live timer without uninstalling Tanaw. Clear cache normally removes temporary files only, and is not a backup. Restore requires a previously saved, valid backup outside the app. Unsaved live timers are not included in backups.</p>\n<p><strong>6.2.</strong> Export a backup regularly, keep a secure copy away from your device and check that it can be restored. Restoring a backup can replace existing records after confirmation. Keep exported files private, since they may contain personal information and photographs.</p>\n<p><strong>6.3.</strong> Optional encrypted local backups require a password chosen by you. Tanaw cannot recover a forgotten password. Standard JSON, shared exports, Google Drive files, Excel and PDF reports are not encrypted by Tanaw; protect them yourself. Keep a verified backup before updating or changing devices.</p>\n<p><strong>6.4.</strong> A restore may retain a local recovery copy of the records and photos that existed before the restore. Historic corrections and voids remain in backups until you remove the corresponding local data or backup files.</p>\n<h2>7. Optional Google Drive backup</h2>\n<p><strong>7.1.</strong> Google Drive backup is optional and requires internet access, your own Google account and your authorization. Tanaw uses limited Google Drive permissions for its backup files. Google's terms, storage limits and availability apply.</p>\n<p><strong>7.2.</strong> Backup can include restorable records, viewable documentation photos and readable accomplishment report PDFs. The app does not provide live automatic synchronization between devices. Backups are not shared publicly by Tanaw.</p>\n<p><strong>7.3.</strong> You can disconnect or revoke access at any time. Previously saved Drive files remain under your control until you remove them. Read the <button class=\"legal-link\" type=\"button\" data-screen=\"privacy\">Privacy Policy</button> for additional information.</p>\n<h2>8. Device permissions and external services</h2>\n<p><strong>8.1.</strong> The app may request access to take or select photos, save or share files, or deliver optional device notifications. You may decline unnecessary permissions; features requiring those permissions may be unavailable.</p>\n<p><strong>8.2.</strong> Links to the internship manual, Google services and GitHub are external. Those services have their own policies and may require an internet connection. Tanaw is not responsible for their availability.</p>\n<p><strong>8.3.</strong> Optional online journal translation sends only the journal text you select to Cloudflare Workers AI for translation. Outputs may be inaccurate or incomplete. Review and correct the translation, and use only truthful statements reflecting actual internship experience. Do not enter confidential information. Internet and service availability are required; local formatting and manual editing remain available offline.</p>\n<p>The Tanaw AI Assistant provides local contextual reminders, forecast explanations and optional online internship guidance. On online Send, chat may send the typed question, selected document text excerpt, eligible recent conversation history (including earlier excerpts even when Share Progress is off), and the optional selected aggregate progress summary. The 5,000-character limit applies to the new question and excerpt; New Chat starts without prior history. No chat microphone, speech or photo input is provided; documentation photos remain available in attendance records. The assistant cannot edit records, verify attendance, guarantee results or provide official approval. Review replies and avoid confidential information. Online responses require internet and available shared free-service capacity. They may be unavailable when service limits are reached.</p>\n<p>The optional TANAW research model comparison is experimental, uses external remote-internship model parameters and operates locally after explicit expansion with at least 10 eligible past days and an approved schedule. It does not upload or train on your records, alter actual credited hours, replace the regular forecast or establish VSU completion accuracy. It is not official approval or a guarantee.</p>\n<p><strong>8.4.</strong> Optional Android App Lock uses supported device authentication to prevent casual access. A five-minute grace period is available when returning to an already unlocked app; screen-off, app restart or expiration requires verification again. Screenshots are permitted while the app is unlocked and, on supported devices, on the blank App Lock screen. It is not encryption of the underlying records, a substitute for your device screen lock, or protection against someone who already has authorized device access.</p>\n<p><strong>8.5.</strong> Automatic local reminders and notifications depend on your settings, approved schedule, saved records and device clock. Android may delay or suppress device notifications. These reminders do not replace school or employer instructions.</p>\n<h2>9. Reliability and limitations</h2>\n<p><strong>9.1.</strong> We aim to keep the app reliable, but cannot guarantee uninterrupted access, recovery of every record, or acceptance of any report by your school or host organization. Maintain independent copies of official requirements.</p>\n<p><strong>9.2.</strong> Nothing in these terms limits rights or remedies that cannot lawfully be excluded. These terms are intended to explain the operation of an independent tool and are not a substitute for applicable laws or institutional rules.</p>\n<h2>10. Changes and support</h2>\n<p><strong>10.1.</strong> Updates may improve features, correct errors or revise these terms. The latest terms will be available within the app and on its public website. Review the effective date when updates are made.</p>\n<p><strong>10.2.</strong> For assistance or feedback, contact the maintainer through the <a href=\"https://github.com/introxlrn/ojt-tracker-download\" target=\"_blank\" rel=\"noopener\">project repository</a>. Avoid posting personal records, credentials or private images in public issues.</p>","privacy":()=>uiLanguage()==="fil"?"<h1 class=\"legal-title\">Patakaran sa Privacy</h1>\n<p class=\"legal-meta\">Na-update noong Enero 1, 2027</p>\n<p>Ang Tanaw ay isang independiyenteng tool para sa personal na pagtatala ng internship. Ipinaliliwanag ng patakarang ito kung anong impormasyon ang pinoproseso ng app, kung paano ito ginagamit at iniimbak, at kung paano mo ito mapamamahalaan.</p>\n<h2>1. Impormasyon at layunin</h2>\n<p>Maaaring mag-imbak ang app ng detalye at opsiyonal na larawan ng profile, iskedyul ng internship, pagpasok, mga tala, progreso ng checklist, marka at puna ng supervisor, at mga larawan ng dokumentasyon. Maaari rin itong mag-imbak ng mga lokal na setting ng paalala, timestamp ng pag-save o pagbabago, dahilan ng pagwawasto, at mga naka-archive na orihinal at itinamang tala. Ginagamit ng mga timestamp ang orasan ng device at maaaring walang oras ng unang pag-save ang mga lumang tala. Ginagamit ang mga talang ito sa pagkalkula ng oras, pagsubaybay sa progreso, pagbuo ng mga ulat, at pagpapakita ng paalala. Lokal na iniimbak ng hindi naka-save na live na sesyon ang oras ng pagsisimula at opsiyonal na pagtatapos sa device o browser; hindi binibilang o isinasama sa backup ang mga draft na oras na ito hanggang i-save ang tala ng pagpasok. Hindi kailangan ng Tanaw account para sa pangunahing mga feature.</p>\n<h2>2. Lokal na imbakan at pagpapanatili</h2>\n<p>Naka-save ang mga tala sa iyong device o browser gamit ang lokal na storage at hiwalay na database ng larawan. Kapag naka-enable ang opsiyonal na online feature, ang impormasyong inilalarawan lamang sa ibaba ang ipinapadala sa kaukulang serbisyo. Mananatiling lokal ang mga tala hanggang alisin o palitan ang mga ito, o i-clear ang storage ng app o browser. Maaaring manatili sa Kasaysayan ng Tala ang mga naitama o kinanselang tala, at nagpapanatili ang restore ng lokal na kopyang pambawi. Hindi nag-iimbak ang app ng remote na kopya maliban kung pinahintulutan mo ang online backup o piniling magbahagi ng export. Maaaring permanenteng mawala ang lokal na data kapag ni-clear ang storage o in-uninstall ang app. Mag-backup muna bago gawin iyon. Sa Android, maaaring permanenteng mabura ng Clear data / Clear storage ang lokal na tala, larawan, settings at hindi pa nai-save na live timer nang hindi inaalis ang Tanaw. Karaniwang pansamantalang file lamang ang binubura ng Clear cache, at hindi ito backup. Kailangan ng naunang nai-save na valid backup sa labas ng app para makapag-restore. Hindi kasama sa backup ang hindi pa nai-save na live timer.</p>\n<h2>3. Opsiyonal na backup sa Google Drive</h2>\n<p>Kapag pinahintulutan mo ang backup sa Google Drive, direktang ipinapadala ang napiling mga tala at larawan sa nakakonekta mong Google account gamit ang limitadong drive.file na pahintulot. Maaaring kasama sa backup ang maibabalik na JSON, hiwalay na JPEG na nakaayos ayon sa petsa, at nababasang PDF ng mga nagawa. Hindi ginagamit ang PDF na mga ulat para sa restore.</p>\n<p>Ikaw ang pipili kung ia-activate ang awtomatikong backup. Tumatakbo ito nang hindi hihigit sa isang beses kada araw pagkatapos ng mga pagbabago habang aktibo ang konektadong sesyon, at hindi ito nagbibigay ng real-time na synchronization sa pagitan ng mga device. Binabasa ng Tanaw ang pangalan sa Google account, email address, at identifier ng Drive account upang kumpirmahin ang koneksiyon at matukoy ang aktibong backup account. Nananatili sa memory sa panahon ng sesyon ang impormasyon ng koneksiyon at access token. Hindi ibinabahagi nang publiko ng Tanaw ang mga backup. Google ang namamahala sa storage at mayroon itong sariling patakaran sa privacy at mga limitasyon.</p>\n<h2>4. Mga pahintulot at abiso</h2>\n<p>Ikaw ang magpapasya kung pipili o kukuha ng larawan, magse-save o magbabahagi ng export, magpapahintulot ng Drive backup, o ia-activate ang mga abiso sa telepono. Ginagamit ang pahintulot sa device para lamang sa kaukulang feature; mapamamahalaan mo ito sa mga setting ng device. Iwasang mag-imbak ng kumpidensiyal na dokumento o larawan sa trabaho nang walang pahintulot.</p>\n<h2>5. Seguridad at pagbabahagi ng data</h2>\n<p>Maaaring naglalaman ng personal na impormasyon ang mga backup at na-export na ulat. Hindi ini-encrypt ng Tanaw ang karaniwang download, ibinahaging file, Google Drive backup, spreadsheet, at PDF. Gumagamit ang opsiyonal na encrypted na lokal na backup ng password na pinili ng gumagamit at authenticated encryption; hindi ina-upload o sine-save ng Tanaw ang password at hindi ito mababawi. Gumamit ng mapagkakatiwalaang device at ligtas na itago ang mga na-export na file. Huwag ibahagi nang publiko ang mga backup. Hindi naaalis ang naka-save na kopya sa Drive kapag inalis ang lokal na larawan; ikaw mismo ang mag-delete sa Google Drive kung nais.</p>\n<p>Ginagamit ng opsiyonal na Android App Lock ang biometric verification o kredensiyal ng device mula sa operating system. Hindi kumokolekta ang Tanaw ng mga fingerprint, biometric template, o PIN ng iyong device. Lokal na setting ng lock ang iniimbak ng app, hindi ang kredensiyal. Pagkatapos ng beripikadong pag-unlock, nagbibigay ang app ng limang minutong palugit sa background habang naka-unlock ang telepono; kailangan muling mag-verify kapag pinatay ang screen, ni-restart ang app, o natapos ang palugit. Pinapayagan ang screenshot pagkatapos mag-unlock at, sa suportadong mga device, sa blangkong App Lock screen. Hindi ini-encrypt ng App Lock ang mga tala. Maaaring mag-iba ang kilos depende sa device at operating system.</p>\n<h2>6. Hosting at mga panlabas na serbisyo</h2>\n<p>Naka-host sa GitHub Pages ang web app at maaari nitong iproseso ang teknikal na impormasyon ng access ayon sa nakasaad sa <a href=\"https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement\" target=\"_blank\" rel=\"noopener\">Pahayag sa Privacy ng GitHub</a>. Panlabas ang mga link sa Android downloads, internship manual, at serbisyo ng Google at napapailalim ang mga ito sa sariling patakaran sa privacy.</p>\n<h2>6A. Opsiyonal na tulong sa pagsusulat gamit ang AI</h2>\n<p>Kapag tahasan kang humiling ng English journal translation, piniling journal highlights lamang ang ipinapadala sa Cloudflare Workers AI para sa pagsasalin. Hindi awtomatikong kasama ang profile, petsa, attendance hours, documentation photos, backup o Google credentials. Iwasan ang kumpidensiyal o sensitibong impormasyon. Maaaring i-edit ang salin at hindi ito nase-save hanggang piliin mong gamitin at i-save ito. Available pa rin ang offline formatting.</p>\n<p>Lokal na sinusuri ng Tanaw AI Assistant ang mahahalagang kondisyon ng internship, kabilang ang pagpasok, mga deadline at available na pagtataya, nang hindi nagpapadala ng datos online. Kapag sadyang gumamit ka ng online chat, maaaring ipadala sa Cloudflare Workers AI ang iyong mga mensahe at limitadong kamakailang pag-uusap. Maaari mong piliing isama ang limitadong buod ng progreso, tulad ng kabuuang nabilang na minuto, bilang ng mga tala, iskedyul o tinatayang pagtatapos. Hindi awtomatikong isinasama ang mga pangalan, indibidwal na tala, larawan, backup o credential. Lokal na sine-save ang natapos na text chat sa device: hanggang limang pag-uusap at anim na kamakailang palitan bawat isa, sa loob ng 30 araw mula sa huling aktibidad (512 KB lahat). Maaari itong burahin sa Chat History; nabubura rin kapag nilinis ang data ng app o browser. Hindi kasama ang chat sa backup o Drive sync. Hindi iniimbak ang hindi naipadalang draft, bahagi ng attachment at mga sagot na gumagamit nito, nabuong file at sagot mula sa mga tala. Ang App Lock, kung suportado, ay proteksiyon sa access, hindi encryption ng storage. Gumagamit ang online na sagot ng pinagsasaluhang kapasidad ng libreng serbisyo. Hindi mababago ng assistant ang iyong mga tala; suriin ang lahat ng sagot.</p>\n<p>Para sa karaniwang inference, inilalarawan ng Cloudflare ang paraan ng pagproseso at pagpapanatili ng data sa <a href=\"https://developers.cloudflare.com/workers-ai/platform/data-usage/\" target=\"_blank\" rel=\"noopener\">paggamit ng data ng Workers AI</a>. Hindi sadyang nag-iimbak o nagtatala ang backend ng app ng teksto ng journal o resulta ng AI. Maaaring magproseso ang Cloudflare ng operational metadata at magpatupad ng mga eksepsiyon para sa kaligtasan, seguridad, at batas. Opsiyonal ang feature at maaaring hindi magamit kapag naabot ang limitasyon ng serbisyo o libreng paggamit.</p>\n<h2>7. Pamamahala sa iyong data at mga karapatan sa privacy</h2>\n<p>Maaari mong tingnan, i-export, o iwasto ang mga tala gamit ang mga available na kontrol. Pinananatili ang mga nakaraang pagwawasto, pagkansela, at kopyang pambawi bago ang restore para sa pagpapatuloy; hindi kinakailangang maalis ang mga lumang snapshot kapag binura o kinansela ang isang tala. Kung kailangan mong burahin ang lahat ng lokal na impormasyon, i-export muna ang mga talang nais mong panatilihin, pagkatapos ay i-clear ang storage ng app o browser. Hiwalay ding alisin ang mga na-export na kopya o kopya sa Drive. Itinitigil ng pagdiskonekta sa Drive ang backup at hinihiling ang pagbawi ng access; maaari mo ring bawiin ang access sa mga setting ng Google Account. Nananatili ang mga kasalukuyang backup sa Drive hanggang burahin mo ang mga ito. Bago i-clear ang lokal na storage, i-export ang mga talang kailangan mong panatilihin.</p>\n<p>Kung naaangkop, maaaring kabilang sa mga karapatan sa privacy ang karapatang malaman ang pagproseso, access, pagwawasto, pagtutol, pagbura o pagharang, portability, at paghahain ng reklamo. Para sa karagdagang impormasyon, tingnan ang <a href=\"https://privacy.gov.ph/data-subject-rights/\" target=\"_blank\" rel=\"noopener\">gabay ng National Privacy Commission sa mga karapatan ng data subject</a>.</p>\n<h2>8. Mga tanong at update</h2>\n<p>Para sa mga tanong tungkol sa privacy, feedback, o tulong, makipag-ugnayan sa tagapangasiwa sa pamamagitan ng <a href=\"https://github.com/introxlrn/ojt-tracker-download\" target=\"_blank\" rel=\"noopener\">repository ng proyekto</a>. Huwag maglagay ng sensitibong tala o kredensiyal sa mga pampublikong issue. Maaaring ma-update ang patakarang ito kapag nagbago ang app. Tingnan din ang <button class=\"legal-link\" type=\"button\" data-screen=\"terms\">Mga Tuntunin at Kondisyon</button>.</p>":"<h1 class=\"legal-title\">Privacy Policy</h1>\n<p class=\"legal-meta\">Updated January 1, 2027</p>\n<p>Tanaw is an independent personal internship record-keeping tool. This policy explains what information the app handles, how it is used, where it is stored, and how you can manage it.</p>\n<h2>1. Information and purpose</h2>\n<p>The app can store your profile details and optional profile photo, internship schedule, attendance, notes, checklist progress, supervisor ratings, remarks and documentation photos. It can also store local reminder preferences, save/change timestamps, correction reasons, and archived original and corrected records. These timestamps use the device clock, and older records may lack a first-save time. These records are used to calculate hours, track progress, generate reports and display reminders. An unsaved live session stores its start and optional finish time locally on the device or browser; these draft times are not credited or included in backups until you save an attendance entry. No Tanaw account is required for core features.</p>\n<h2>2. Local storage and retention</h2>\n<p>Records are saved on your device or in your browser using local storage and a separate photo database. With the optional online features enabled, only the information described below is sent to the relevant services. Records remain locally until removed or replaced, or app/browser storage is cleared. Past corrected or voided records may remain in Record History, and a restore retains a local recovery copy. The app does not keep a remote copy unless you authorize an online backup or choose to share an export. Clearing storage or uninstalling may permanently remove local data. Make a backup before doing so. On Android, Clear data / Clear storage may permanently erase app-local records, photos, settings and an unsaved live timer without uninstalling Tanaw. Clear cache normally removes temporary files only, and is not a backup. Restore requires a previously saved, valid backup outside the app. Unsaved live timers are not included in backups.</p>\n<h2>3. Optional backup to Google Drive</h2>\n<p>When you authorize Google Drive backup, selected records and photos are sent directly to your connected Google account using the limited drive.file permission. Backup may include restorable JSON, separate viewable JPEGs organized by date, and a readable PDF snapshot of accomplishments. PDF reports are not restore files.</p>\n<p>Automatic backup is opt-in, operates at most daily after changes during an active connected session, and does not provide live synchronization across devices. Tanaw reads your Google account name, email address and Drive account identifier to confirm the connection and identify the active backup account. This connection information and your access token stay in memory during the session. Backups are not publicly shared by Tanaw. Google manages the storage and has its own privacy policies and limits.</p>\n<h2>4. Permissions and notifications</h2>\n<p>You decide whether to select or capture photos, save or share exports, authorize Drive backup, or enable available phone notifications. Device permissions are used for the corresponding feature; you can manage them in your device settings. Avoid storing confidential workplace documents or photos without authorization.</p>\n<h2>5. Data security and sharing</h2>\n<p>Backup and exported report files may contain personal information. Standard downloads, shares, Google Drive backups, spreadsheets and PDFs are not encrypted by Tanaw. Optional encrypted local backups use a user-chosen password and authenticated encryption; the password is not uploaded or saved by Tanaw and cannot be recovered. Use a trusted device and store exported files securely. Do not share backups publicly. Removing a local photo does not remove a saved Drive copy; delete that copy yourself in Google Drive if desired.</p>\n<p>Optional Android App Lock uses the operating system’s biometric or device-credential verification. Tanaw does not collect fingerprints, biometric templates or your device PIN. The app stores the local lock preference, not the credential. After a verified unlock, the app allows a five-minute background grace period while the phone remains unlocked; a screen-off event, app restart or elapsed grace period requires verification again. Screenshots are allowed after unlocking and, on supported devices, on the blank App Lock screen. App Lock does not encrypt the underlying records. Device and operating-system behavior can vary.</p>\n<h2>6. Hosting and external services</h2>\n<p>GitHub Pages hosts the web app and may process technical access information as described in the <a href=\"https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement\" target=\"_blank\" rel=\"noopener\">GitHub Privacy Statement</a>. Links to Android downloads, the internship manual and Google services are external and subject to their own privacy policies.</p>\n<h2>6A. Optional AI writing assist</h2>\n<p>When you explicitly request an English journal translation, only selected journal highlights are sent to Cloudflare Workers AI for translation. Profile details, dates, attendance hours, documentation photos, backups and Google credentials are not included automatically. Avoid confidential or sensitive information. The translation is editable and is not saved until you choose to use and save it. Offline formatting remains available.</p>\n<p>The Tanaw AI Assistant checks relevant internship conditions locally, including attendance, deadlines and available forecasts, without sending data online. When you explicitly use online chat, typed messages and a limited recent conversation may be sent to Cloudflare Workers AI. You can choose whether to include a bounded progress summary, such as total credited minutes, record counts, schedule or estimated completion. No names, individual records, photos, backups or credentials are included automatically. Completed text-chat history is saved locally on this device, up to five conversations and six recent exchanges each, for 30 days after last activity (512 KB total). You can delete chats in Chat History; clearing app or browser data deletes them. Chats are not included in backups or synced to Drive. Unsent drafts, attachment excerpts and answers using them, generated files and answers based on your records are not retained in saved history. Expired chats are removed when Tanaw opens or saves history. App Lock, where supported, protects access but does not encrypt storage. Online replies use shared free-service capacity. The assistant cannot change your records; review all responses.</p>\n<p>For standard inference, Cloudflare describes its processing and retention practices in <a href=\"https://developers.cloudflare.com/workers-ai/platform/data-usage/\" target=\"_blank\" rel=\"noopener\">Workers AI data usage</a>. The app backend does not intentionally store or log journal text, chat content or AI output. Cloudflare may process operational metadata and apply safety, security and legal exceptions. The feature is optional and may be unavailable when service or free usage limits are reached.</p>\n<h2>7. Managing your data and privacy rights</h2>\n<p>You may view, export or correct records using the available app controls. Historic corrections, voids and before-restore recovery copies are retained for continuity; deleting or voiding an entry does not necessarily remove historical snapshots. If you need to erase all local information, first export any records you wish to keep, then clear the app or browser storage. Also remove exported or Drive copies separately. Disconnecting Drive stops backup and requests revocation; you may also revoke access in your Google Account settings. Existing Drive backups remain until you delete them. </p>\n<p>Where applicable, privacy rights may include being informed about processing, access, correction, objection, erasure or blocking, portability and lodging a complaint. For further information, see the <a href=\"https://privacy.gov.ph/data-subject-rights/\" target=\"_blank\" rel=\"noopener\">National Privacy Commission's data subject rights guidance</a>.</p>\n<h2>8. Questions and updates</h2>\n<p>For privacy questions, feedback or assistance, contact the maintainer through the <a href=\"https://github.com/introxlrn/ojt-tracker-download\" target=\"_blank\" rel=\"noopener\">project repository</a>. Do not include sensitive records or credentials in public issues. This policy may be updated when the app changes. See also the <button class=\"legal-link\" type=\"button\" data-screen=\"terms\">Terms &amp; Conditions</button>.</p>"};
function legalPage(kind){return profilePage('<article class="legal-document">'+legalContent[kind]()+'</article>')}
function terms(){return legalPage("terms")}
function privacy(){return profilePage('<article class="legal-document">'+legalContent.privacy()+'<h2>'+safe(assistantChatText('Daily photo documentation','Araw-araw na dokumentasyon'))+'</h2><p>'+safe(assistantChatText("One authorized photo is enough for daily documentation, with a maximum of five per date. The optional final Time Out reminder does not change attendance credit or upload photos. The existing local storage quota and compression apply. Photos are shared only through your chosen export or backup.","Sapat ang isang awtorisadong larawan para sa araw-araw na dokumentasyon, hanggang lima bawat petsa. Hindi binabago ng opsyonal na paalala sa huling Time Out ang nabilang na oras at hindi ito nag-a-upload ng larawan. Umiiral pa rin ang limitasyon sa imbakan at compression. Ibinabahagi lamang ang larawan sa pinili mong export o backup."))+'</p>'+'<h2>'+safe(assistantChatText('On-Device Document Text Reader','Lokal na pagbasa ng text sa dokumento'))+'</h2><p>'+safe(assistantChatText('PDF, TXT, CSV, DOCX and PPTX text extraction runs locally on your device. PDF extraction requires selectable text; scanned or password-protected PDFs are not supported. Original attachments stay on the device. The selected excerpt and new question share a 5,000-character limit on Send. Eligible recent text from the selected conversation may be sent again on a later online Send even with Share Progress off. Attachment excerpts may be reused during the open app session only; they are not retained in saved chat history. New Chat starts without prior history. Extracted text may contain names or private details from your file; use View to review, edit or remove it first. Attendance tables and requested file exports are calculated locally.','Lokal na binabasa ang text sa PDF, TXT, CSV, DOCX at PPTX. Kailangan ng selectable text sa PDF; hindi suportado ang scanned PDF o PDF na may password. Nananatili ang orihinal na attachment sa device. Magkasamang may limitasyong 5,000 character ang piniling excerpt at bagong tanong sa Send. Maaaring muling ipadala sa online Send ang kwalipikadong kamakailang text mula sa piniling chat kahit naka-off ang Share Progress. Magagamit muli ang bahagi ng attachment sa bukas na app session lamang; hindi ito iniimbak sa na-save na chat. Nagsisimula ang New Chat nang walang dating history. Maaaring may pangalan o pribadong detalye ang text; gamitin ang View upang suriin, i-edit o alisin muna. Lokal na kinakalkula ang attendance table at hiniling na file export.'))+'</p><h2>'+safe(assistantChatText('Local Reminders','Lokal na mga paalala'))+'</h2><p>'+safe(assistantChatText("The AI assistant accepts typed questions and document text only. Optional local phone reminders contain generic reminder times and types.","Tinatanggap lamang ng AI assistant ang naka-type na tanong at text mula sa dokumento. Pangkalahatang oras at uri ng paalala lamang ang nasa lokal na mga abiso."))+'</p><h2>'+safe(assistantChatText('Tanaw Research Comparison','Tanaw research comparison'))+'</h2><p>'+safe(assistantChatText("The optional TANAW research model comparison runs locally using eligible past attendance ratios and the approved schedule, only when you expand it and at least 10 eligible past days are available. No student records are automatically uploaded or used to train these bundled external models. The comparison does not change credited hours or replace the standard forecast. External models are experimental and not validated for VSU completion.","Lokal na gumagana ang opsiyonal na TANAW research model comparison gamit ang eligible past attendance ratios at aprubadong iskedyul, kapag binuksan mo ito at may hindi bababa sa 10 eligible na nakaraang araw. Walang awtomatikong ina-upload na student records o ginagamit sa pag-train ng mga bundled external model na ito. Hindi binabago ng comparison ang nabilang na oras o pinapalitan ang standard forecast. Experimental ang external models at hindi validated sa VSU completion."))+'</p></article>')}
const guideFAQGroups=[["Getting Started",[["Do I need an account?","No. Core tracking, reports and local backups work offline without a Tanaw account. Optional Drive backup needs internet and Google authorization; optional online AI needs internet and available shared free-service capacity."],["How do I start?","Open Account Details and enter your student name, OJT company or agency, workplace supervisor, approved first day and work schedule. Only log work within your approved internship period."],["How do I plan my completion?","The forecast uses remaining credited minutes, your approved schedule, approved duty dates, known holidays and local closures. It updates as records or schedules change. Completion estimates are not guarantees or official approval."],["Is this an official VSU system?","No. It is an independent companion for the 486-hour internship workflow. Official forms, supervisor approval and current university instructions still apply."],["How do I check the app version?","Open Profile → System Updates. The official download page shows the current Android release. Keep a verified backup and install updates over the existing app; do not uninstall just to update."]]],["Records & Reports",[["How are the 486 hours calculated?","Only the morning window (8:00 AM–12:00 PM) and afternoon window (1:00–5:00 PM) count: up to 4 hours each and 8 per day. Overlaps count once; lunch and overtime are excluded. Actual worked time remains recorded."],["Can I correct an older work log?","Yes. Corrections or voids for past dates require a reason and retain the previous record in Record History; signed weeks must be reopened. New entries use Present, Absent or Holiday; older Day off and Leave records are preserved."],["How do I add documentation?","One authorized photo completes daily documentation; up to five per date. Add photos from Daily Log or the final Time Out reminder, or choose Submit Later. Attendance and credited hours remain independent. Photos stay local unless you export or back up; the existing total photo quota and compression still apply."],["How do I record supervisor ratings?","Open Weekly Reports, select the week and record the actual overall and work-log ratings, signed date and remarks from your workplace supervisor. A saved review is not an official digital signature."],["Can I use the writing assistant offline?","Yes. Local formatting fixes spacing and punctuation; it does not translate or invent new content. The optional online translation sends only the selected journal text when you request it. Review the English translation before saving."],["Can I export or print without internet?","Yes. Excel, CSV and JSON exports work locally. Print / PDF hands the selected document to your browser or Android print service; available printers and Save as PDF depend on your device."],["How does the attendance streak work?","One saved, positive credited attendance day counts per approved workday. Unscheduled days, non-working holidays, exemptions and saved days off do not break it. A past scheduled workday with no credit breaks the streak; today stays open. Corrections recalculate it. A qualifying saved day can show a one-time milestone celebration. The streak does not change credited hours or forecasts."],["How do I record live attendance?","Use Daily Log to Time In and Time Out, then review and save. A running timer is provisional; only saved eligible minutes count. Check Calendar for attendance marks, holidays and approved duty or exceptions."]]],["AI & Research",[["What can Tanaw AI Assistant do?","Local guidance uses saved records. Optional online chat answers in English and accepts English, Filipino, Waray or mixed notes, with variable language accuracy. It helps with internship-related questions and improves Observation, What I Learned and Conclusion using supplied facts. Review replies. Shared free-service limits apply; it cannot edit records or verify attendance."],["How long are my chats kept?","Up to five completed text conversations stay on this device for 30 days after their last activity, with up to six recent exchanges per chat (512 KB total). View or delete them in Chat History even offline. Unsent drafts, attachment excerpts and answers using them, generated files and record-based answers are not retained. Backups do not include chats; clearing app or browser data deletes them."],["Can I upload documents to the assistant?","Yes. PDF with selectable text, TXT, CSV, DOCX and PPTX are read locally. Only the selected excerpt and typed question are shared on Send (5,000 characters for the new request). Eligible recent text from the selected conversation may be sent again even when Share Progress is off. Earlier attachment excerpts may be reused during the open app session only and are not retained on restart. Use New Chat to start without prior history, and review or remove excerpts before sending. The assistant has no mic, speech or camera/photo chat input. Documentation photos remain available in Daily Log."],["What is the experimental research comparison?","In the TANAW planner, expand Research model comparison after at least 10 eligible past days and an approved schedule. It explores external remote-internship models locally, without uploading records or training on your records. These models are not validated for VSU completion and do not change your credited hours or regular forecast."]]],["Security, Backup & Reminders",[["How does App Lock work?","On supported Android devices, turn on App Lock in Security & Privacy and verify using your device credentials. Returning within five minutes does not require verification unless your phone was locked, the screen turned off or the app closed. After five minutes in the background, verify again. Screenshots are permitted after unlocking; supported devices can also capture the blank App Lock screen. App Lock is not encryption of stored records."],["How do I transfer or protect my records?","In Data & Backup, download a standard JSON or password-encrypted backup, including photos. Restore the file on your new device after saving a backup of any existing data. Keep the encrypted-backup password safe; Tanaw cannot recover it. Chat history is stored separately, not exported or restored with your records."],["Does Google Drive automatically sync?","No. Drive backup is optional and requires permission. It may save readable JSON, photos and PDF files to your connected Drive; the automatic backup option runs during an active connected session and is not real-time multi-device synchronization."],["Will reminders work offline?","In-app reminders are based on your saved records and schedule. Optional Android phone notifications need permission and may be delayed by device battery settings."],["What if I uninstall, clear data or clear cache?","Uninstalling or Android Clear data / Clear storage can erase local attendance, photos, settings and an unsaved timer. Clear data leaves Tanaw installed. Clear cache normally removes temporary files only. Neither creates a backup. Before either data erasure or a device change, export and verify a complete backup outside the app. Unsaved Time In is not included in backups. Install official updates over the existing app."]]]];
function guideFAQMarkup(){return guideFAQGroups.map(([title,items])=>'<h2 class="profile-group-label">'+safe(tr(title))+'</h2><section class="profile-group guide-faq">'+items.map(([q,a])=>'<details><summary><span>'+safe(tr(q))+'</span><span class="faq-chevron">'+ico('chevron')+'</span></summary><p>'+safe(tr(a))+'</p></details>').join('')+'</section>').join('')}
function help(){return profilePage(guideFAQMarkup())}
function tanawCredits(){
 const t=(en,fil)=>safe(uiLanguage()==='fil'?fil:en),role=(portrait,name,en,fil)=>'<div class="credits-person"><img class="credits-person-photo" src="'+safe(portrait)+'" width="42" height="42" alt="" decoding="async"><span><strong>'+safe(name)+'</strong><small>'+t(en,fil)+'</small></span></div>',item=(enTitle,filTitle,en,fil)=>'<li><strong>'+t(enTitle,filTitle)+'</strong><p>'+t(en,fil)+'</p></li>',para=(en,fil)=>'<p>'+t(en,fil)+'</p>',detail=(icon,en,fil,body)=>'<details class="credits-disclosure"><summary><span class="credits-icon">'+ico(icon)+'</span><strong>'+t(en,fil)+'</strong><span class="credits-chevron">'+ico('chevron')+'</span></summary><div class="credits-detail-body">'+body+'</div></details>';
 const intro='<div class="credits-brand"><img src="logo.png" alt="" width="48" height="48" draggable="false"><div><h3>Tanaw</h3><p>'+t('Independent companion to the 486-hour internship workbook and VSU OJT Manual 2025.','Independiyenteng katuwang sa 486 na oras ng internship, workbook at VSU OJT Manual 2025.')+'</p></div></div><div class="credits-people">'+role('credits-developer.jpg','Laurine James C. Maraya','Developer','Developer')+'<div class="credits-divider" aria-hidden="true"></div>'+role('credits-co-developer.jpg','Sherilyn R. Valeriano','Co-developer · Testing & Feedback','Katuwang na Developer · Testing at Feedback')+'</div><p class="credits-thanks">'+t('Thank you to our other early testers for taking part in the app’s development.','Salamat din sa iba pang mga unang tester na lumahok sa pagbuo ng app.')+'</p>';
 const why=detail('compass','Why Tanaw Exists','Bakit Nilikha ang Tanaw',para('Tanaw is a Filipino word that evokes looking ahead. The name reflects the goal of helping student interns see their progress and plan the work still ahead.','Ang tanaw ay salitang Filipino na nagpapahiwatig ng pagtingin sa hinaharap. Layunin nitong tulungan ang mga intern na makita ang kanilang progreso at mapaghandaan ang nalalabi pang trabaho.')+'<div class="credits-acronym"><strong>TANAW</strong><p>Time-aware Attendance Navigation and Adaptive Work-hour forecasting.</p></div>'+para('It began as an OJT time tracker for one practical problem: recording and completing the required internship hours without relying on manual calculations.','Nagsimula ito bilang OJT time tracker upang malutas ang isang praktikal na problema: maitala at makumpleto ang itinakdang oras ng internship nang hindi umaasa sa mano-manong pagkalkula.')+'<div class="credits-acronym"><strong>'+t('Meet Silay · Blue kingfisher mascot','Kilalanin si Silay · Asul na kingfisher mascot')+'</strong>'+para('Silay is a fictional, stylized kingfisher-inspired character. The bird symbolizes attentiveness, patience and precise timing: habits that help interns keep accurate records and look ahead.','Si Silay ay isang kathang-isip na karakter na hango sa kingfisher. Sumasagisag ang ibon sa pagiging mapagmasid, tiyaga at wastong oras: mga ugaling tumutulong sa intern na magtala nang tumpak at magplano para sa hinaharap.')+'</div>');
 const milestone=(dateEn,dateFil,enTitle,filTitle,en,fil)=>'<li><strong>'+t(enTitle,filTitle)+'</strong><small class="credits-milestone-date">'+t(dateEn,dateFil)+'</small><p>'+t(en,fil)+'</p></li>';
 const milestones=detail('clock','Development Journey','Paglalakbay ng Pagbuo','<ol class="credits-timeline">'+milestone('Dec 27–28, 2026','27–28 Dis 2026','Internship time tracker','Tagatala ng oras ng internship','Built around daily attendance and the 486-hour requirement.','Binuo para sa araw-araw na pagpasok at kinakailangang 486 na oras.')+milestone('Dec 28, 2026','28 Dis 2026','Offline-first records','Mga talang gumagana offline','Local attendance, photos, progress, and requirements without a required account.','Lokal na pagpasok, larawan, progreso at mga kinakailangan nang walang obligadong account.')+milestone('Dec 28–29, 2026','28–29 Dis 2026','Reports and backups','Mga ulat at backup','Weekly reports, printable sheets, Excel exports and optional backups for portability.','Lingguhang ulat, mga sheet na maaaring i-print, Excel export at opsiyonal na backup.')+milestone('Dec 28–30, 2026','28–30 Dis 2026','Accurate credit and calendar','Tumpak na bilang at kalendaryo','Approved schedules, holidays, closures, overlap protection and session credit limits.','Aprubadong iskedyul, pista opisyal, suspensyon ng pasok, pag-iwas sa dobleng oras at limitasyon kada session.')+milestone('Dec 29–30, 2026','29–30 Dis 2026','Guidance and Tanaw AI Assistant','Gabay at Tanaw AI Assistant','Local guidance, optional online chat and selected document text assistance.','Lokal na gabay, opsiyonal na online chat at tulong sa piniling text mula sa dokumento.')+milestone('Dec 30, 2026','30 Dis 2026','Tanaw identity and research','Pagkakakilanlan at pananaliksik ng Tanaw','Original Kingfisher mascot and a local, experimental research comparison.','Orihinal na Kingfisher mascot at lokal at eksperimental na paghahambing sa pananaliksik.')+milestone('Dec 31, 2026','31 Dis 2026','Refined attendance and usability','Pinahusay na pagpasok at paggamit','Attendance streak, simpler statuses, approved duty, calendar and print controls, and responsive Android and web layouts.','Attendance streak, mas simpleng status, aprubadong duty, kalendaryo at print controls, at responsive na Android at web layout.')+'</ol>');
 const research=detail('chart','Research & Methodology','Pananaliksik at Pamamaraan','<div class="credits-research-title"><small>'+t('Proposed Research Title','Iminungkahing Pamagat ng Pananaliksik')+'</small><strong>TANAW: An Adaptive Internship Completion Forecasting System Using Constraint-Aware Monte Carlo Simulation for Visayas State University Alangalang</strong><small class="credits-research-date">'+t('Methodology snapshot · Dec 31, 2026','Kalagayan ng pamamaraan · 31 Dis 2026')+'</small></div>'+para('The regular forecast starts from approved schedule capacity and uses constraint-aware Monte Carlo simulation when at least 10 confirmed past duty days are available. Credited hours are deterministic: eligible minutes only, up to four hours per session and eight per day.','Nagsisimula ang pagtataya sa kapasidad ng aprubadong iskedyul at gumagamit ng Constraint-Aware Monte Carlo Simulation kapag may hindi bababa sa 10 kumpirmadong nakaraang araw ng duty. Deterministiko ang oras: kwalipikadong minuto lamang, hanggang apat na oras kada session at walo kada araw.')+'<ul class="credits-method-list">'+item('Trained research models','Mga sinanay na modelo','Ridge Regression, Random Forest Regression and Gradient Boosting Regression were trained and evaluated on external remote-internship attendance data.','Sinanay at sinuri ang Ridge Regression, Random Forest Regression at Gradient Boosting Regression gamit ang external na remote-internship attendance data.')+item('Baselines','Mga batayang paghahambing','Training-set mean, last observed attendance ratio and mean of the previous seven observed days.','Mean ng training set, huling naobserbahang attendance ratio at mean ng nakaraang pitong naobserbahang araw.')+item('Experimental comparison','Eksperimental na paghahambing','LastObserved won exploratory validation; Gradient Boosting did not beat that baseline. The optional local comparison requires at least 10 eligible past days and an approved schedule. It does not replace the regular forecast.','LastObserved ang nanguna sa exploratory validation; hindi ito nalampasan ng Gradient Boosting. Kailangan ng opsiyonal na lokal na paghahambing ang hindi bababa sa 10 kwalipikadong nakaraang araw at aprubadong iskedyul. Hindi nito pinapalitan ang karaniwang pagtataya.')+'</ul><div class="credits-caution"><span class="credits-icon">'+ico('info')+'</span>'+para('External data are not VSU outcomes. No VSU 486-hour completion prediction accuracy has been established. Research comparison is not an official completion decision.','Hindi mga resulta ng VSU ang external na datos. Hindi pa nasusukat ang katumpakan ng pagtataya sa pagkumpleto ng 486 na oras sa VSU. Hindi opisyal na desisyon ang research comparison.')+'</div>'+para('Research data: Participation Points in a Remote Internship (Sharma & Iyengar, 2026), MIT-licensed. DOI: 10.21227/6aqq-vm56.','Datos ng pananaliksik: Participation Points in a Remote Internship (Sharma & Iyengar, 2026), lisensiyang MIT. DOI: 10.21227/6aqq-vm56.'));
 const ai=detail('info','AI Technology','Teknolohiya ng AI',para('Optional online chat and translation use the configured SEA-LION v4 27B instruction-tuned model, based on Gemma, through Cloudflare Workers AI. Internet access and service capacity are required. The model handles language and internship guidance, not the credited-hour ledger or completion forecast.','Gumagamit ang opsiyonal na online chat at pagsasalin ng naka-configure na SEA-LION v4 27B instruction-tuned model na batay sa Gemma, sa pamamagitan ng Cloudflare Workers AI. Kailangan ng internet at available na kapasidad ng serbisyo. Para ang modelong ito sa wika at gabay sa internship, hindi sa pagbibilang ng credited hours o pagtataya ng pagkumpleto.')+para('Offline guidance uses saved records and deterministic rules, not a local large language model. Online responses share free-service capacity, can be unavailable, and require review; no guaranteed multilingual accuracy.','Gumagamit ang offline na gabay ng mga naka-save na tala at deterministikong patakaran, hindi lokal na large language model. Pinagsasaluhan ang kapasidad ng libreng online na serbisyo; maaaring hindi ito available at kailangang suriin ang mga sagot. Walang garantisadong katumpakan sa lahat ng wika.'));
 const principles=detail('shield','Privacy & Accessibility','Privacy at Accessibility',para('Core records and forecasts run on the device. Optional online AI uses explicitly submitted questions and selected excerpts; optional Drive backup requires authorization. Research comparison stays local and does not train on or upload the intern’s records.','Lokal sa device ang pangunahing mga tala at pagtataya. Ang opsiyonal na online AI ay gumagamit ng tanong at piniling text na tahasang ipinadala; kailangan ng pahintulot para sa opsiyonal na Drive backup. Lokal ang research comparison at hindi nagsasanay o nag-a-upload gamit ang mga tala ng intern.')+para('Tanaw uses light and dark themes, responsive layouts and readable controls. The Android app keeps its layout fixed during pinch gestures; browser zoom depends on the browser. Device accessibility settings may differ. It is not an official university system.','May maliwanag at madilim na tema, responsive na layout at madaling basahing control ang Tanaw. Nananatiling nakapirmi ang layout ng Android app kapag nagpi-pinch; nakadepende sa browser ang browser zoom. Maaaring magkaiba ang accessibility settings ng mga device. Hindi ito opisyal na sistema ng unibersidad.'));
 const future=detail('calendar','Future Directions','Mga Susunod na Direksyon','<ul class="credits-method-list">'+item('Prospective VSUA validation','Prospective validation sa VSUA','Evaluate forecasts against real, consented internship outcomes before making local accuracy claims.','Suriin ang pagtataya gamit ang totoong resulta ng internship na may pahintulot bago maglahad ng lokal na katumpakan.')+item('Personalized forecasts','Personalized na pagtataya','Explore improvements informed by eligible past records, with uncertainty and privacy safeguards.','Pag-aralan ang mga pagpapahusay batay sa kwalipikadong nakaraang tala, kasama ang pag-iingat sa uncertainty at privacy.')+item('Additional academic programs','Karagdagang mga programa','Expand only after each program’s approved internship hours and policies are verified.','Palawakin lamang kapag napatunayan ang aprubadong oras ng internship at patakaran ng bawat programa.')+'</ul>');
 return profileGroup(uiLanguage()==='fil'?'Mga Kredito':'Credits','<div class="tanaw-credits">'+intro+why+milestones+research+ai+principles+future+'</div>');
}
function about(){return profilePage(updateVersionCard()+tanawCredits())}
const accountFields=[['name','Student Name','text'],['host','OJT Company / Agency','text'],['department','Department','text'],['supervisor','Workplace Supervisor','text'],['start','Approved First Day','date'],['schedule','Work Schedule','number']];

function approvedStartError(value){
 if(value&&!validDate(value))return 'Enter a valid approved first day.';
 if(!value&&state.entries.length)return 'Enter an approved first day while you have saved records.';
 return '';
}
function applyApprovedStart(value){
 const prior=state.profile.start;
 if(prior===value)return;
 const affected=new Set();
 for(const e of state.entries){if(activeEntry(e,prior)!==activeEntry(e,value))affected.add(sunday(e.date))}
 state.profile={...state.profile,start:value};
 // Existing sign-off is valid only for the previously reviewed set of days.
 for(const week of affected)if(state.entries.some(e=>sunday(e.date)===week&&activeEntry(e,value))&&state.reviews[week])invalidate(week);
}
function persistApprovedStart(value){
 if(approvedStartError(value)||startReviewImpact(value).some(w=>state.reviews[w]?.signed))return false;
 if(value===state.profile.start)return true;
 applyApprovedStart(value);
 return save();
}
function profileReady(p=state.profile){return !!(p.name&&p.host&&validDate(p.start))}
function openQuickSetup(){
 if(by('dialog')?.open)closeDialog();
 accountSetupFlow=true;
 navigate('settings');
}
function persistQuickSetup(data){
 const p=state.profile,name=String(data.name||'').trim(),host=String(data.host||'').trim(),start=String(data.start||''),schedule=String(data.schedule??'').trim();
 if(!name||!host||!validDate(start)||approvedStartError(start)||startReviewImpact(start).some(w=>state.reviews[w]?.signed)||!validScheduledHours(schedule))return false;
 applyApprovedStart(start);state.profile={...state.profile,name,host,start,schedule,department:String(data.department||'').trim(),supervisor:String(data.supervisor||'').trim()};
 return save({kind:'setup',title:'Internship details completed',desc:'You can now log your actual training hours.'})
}


function accountValue(k){if(k==='schedule')return scheduleSummary();let v=state.profile[k];if(v===undefined||v==='')return 'Not set';return k==='start'?displayDate(v):k==='schedule'?v+' h':v}
function settings(){
 const p=state.profile,missing=[!p.name?'Student Name':'',!p.host?'OJT Company / Agency':'',!validDate(p.start)?'Approved first day':''].filter(Boolean);
 const guidance=missing.length?'<details class="account-guidance"><summary><span class="account-guidance-icon">'+ico('info')+(uiLanguage()==="fil"?"</span><span class=\"account-guidance-title\">Hindi kumpleto ang detalye ng internship</span><span class=\"account-guidance-chevron\">":"</span><span class=\"account-guidance-title\">Internship details incomplete</span><span class=\"account-guidance-chevron\">")+ico('chevron')+(uiLanguage()==="fil"?"</span></summary><div class=\"account-guidance-body\"><p><strong>Kailangan pa:</strong> ":"</span></summary><div class=\"account-guidance-body\"><p><strong>Still needed:</strong> ")+safe(missing.map(tr).join(' · '))+(uiLanguage()==="fil"?"</p><p>Isa-isang i-save ang kumpirmadong detalye. Maaari kang bumalik at kumpletuhin ang natitira sa ibang oras. Itakda ang aprubadong unang araw bago itala ang aktuwal na pagpasok.</p></div></details>":"</p><p>Save confirmed details individually. You can go back and complete the rest later. Set your approved first day before logging actual attendance.</p></div></details>"):'';
 const setup=accountSetupFlow?'<section class="account-setup-card"><div class="account-setup-head"><strong>'+(missing.length?tr("Set up your tracker"):tr("Ready to get started"))+'</strong><span>'+(3-missing.length)+(uiLanguage()==="fil"?"/3</span></div><progress aria-label=\"Kumpleto ang kinakailangang detalye\" max=\"3\" value=\"":"/3</span></div><progress aria-label=\"Required details completed\" max=\"3\" value=\"")+(3-missing.length)+'"></progress><small>'+(missing.length?tr("Next: ")+safe(tr(missing[0]))+tr(". Edit the fields to save confirmed details."):tr("Your required details are saved. Open the dashboard to start tracking."))+'</small></section>':'';
 return profilePage(setup+(!accountSetupFlow?guidance:'')+'<div class="account-details">'+accountFields.map(([k,label])=>{
 const value=accountValue(k);
 const content='<span class="account-text"><small>'+safe(tr(label))+'</small><strong class="'+(value==='Not set'?'not-set':'')+'">'+safe(value==='Not set'&&(!state.profile[k]&&k!=='schedule')?tr(value):value)+'</strong></span><span class="account-edit">'+ico('edit')+'</span>';
 return '<button type="button" class="account-detail" data-action="editAccount" data-id="'+k+'" aria-label="'+safe(uiLanguage()==='fil'?tr('Edit ')+tr(label):'Edit '+label.toLowerCase())+'">'+content+'</button>';
 }).join('')+'</div>'+(accountSetupFlow?'<div class="account-finish"><button type="button" class="btn '+(missing.length?'secondary soft':'primary')+'" data-screen="overview">'+safe(tr(missing.length?'Continue setup later':'Go to Dashboard'))+' '+ico('chevron')+'</button></div>':'')+'<p class="account-save-hint">'+safe(tr(accountSetupFlow?'You can complete optional details any time.':'Changes are saved individually.'))+'</p>')
}
function editAccount(k){
 if(k==='schedule'){editWorkSchedule();return}
 const field=accountFields.find(x=>x[0]===k);if(!field)return;
 const [,label,type]=field;let extra=k==='schedule'?'min="0" max="24" step="0.25"':k==='name'?'autocomplete="name"':'';
 showDialog((uiLanguage()==="fil"?"<div class=\"dialog-head\"><h2>I-edit ":"<div class=\"dialog-head\"><h2>Edit ")+safe(tr(label))+(uiLanguage()==="fil"?"</h2><button class=\"icon\" type=\"button\" data-action=\"close\" aria-label=\"Isara\">":"</h2><button class=\"icon\" type=\"button\" data-action=\"close\" aria-label=\"Close\">")+ico('x')+'</button></div><form id="profileFieldForm" data-field="'+k+'">'+inputfield('value',label,type,state.profile[k]||'',extra)+(k==='start'?(uiLanguage()==="fil"?"<p class=\"profile-page-note\">Pumili ng anumang aprubadong petsa. Mananatiling naka-save ang mga naunang tala sa Bago ang OJT ngunit hindi bibilangin. Muling makakalkula ang progreso, mga linggo ng ulat, at tinatayang pagtatapos kapag binago ang petsa. Maaaring kailangang lagdaan muli ang apektadong lingguhang pagsusuri.</p>":"<p class=\"profile-page-note\">Choose any approved date. Earlier entries stay saved under Before OJT and count as zero. Changing the date recalculates progress, reporting weeks and projected completion. Affected weekly reviews may need sign-off again.</p>"):'')+(uiLanguage()==="fil"?"<div class=\"err\" id=\"profileFieldError\"></div><div class=\"form-actions\"><button type=\"button\" class=\"btn secondary\" data-action=\"close\">Kanselahin</button><button type=\"submit\" class=\"btn\">I-save</button></div></form>":"<div class=\"err\" id=\"profileFieldError\"></div><div class=\"form-actions\"><button type=\"button\" class=\"btn secondary\" data-action=\"close\">Cancel</button><button type=\"submit\" class=\"btn\">Save</button></div></form>"));
}
function saveAccountField(f){
 let k=f.dataset.field;if(!accountFields.some(x=>x[0]===k))return;
 let v=String(new FormData(f).get('value')||'').trim();
 if(k==='start'){const error=approvedStartError(v);if(error){by('profileFieldError').textContent=tr(error);return}if(!confirmReviewImpact(f,startReviewImpact(v)))return;if(!persistApprovedStart(v)){by('profileFieldError').textContent=tr('Not saved. Reload before trying again.');return}month=(v||today()).slice(0,7);attendanceSelected=v||today();weekSelected='';chartWeek=monday(today());closeDialog();render();toast('Start date updated · Tanaw recalculated');return}
 if(k==='schedule'&&v&&(!Number.isFinite(+v)||+v<0||+v>24)){by('profileFieldError').textContent=tr('Scheduled hours must be between 0 and 24.');return}
 const before=state.profile;state.profile={...before,[k]:v};
 if(!save((!before.name||!before.host||!before.start)&&state.profile.name&&state.profile.host&&state.profile.start?{kind:'setup',title:'Internship details completed',desc:'You can now log your actual training hours.'}:null)){state.profile=before;by('profileFieldError').textContent=tr('Not saved. Reload this tab before retrying.');return}
 if(k==='start'&&v!==before.start&&v)month=v.slice(0,7);closeDialog();render();toast('Details saved');
}
function updateAppearanceControl(){
 const group=main().querySelector('.profile-appearance');if(!group)return;
 group.dataset.theme=state.theme==='dark'?'dark':'light';
 group.querySelectorAll('[data-action="setAppearance"]').forEach(b=>{const on=b.dataset.id===group.dataset.theme;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on))});
 const icon=main().querySelector('.profile-theme-icon');if(icon)icon.innerHTML=ico(state.theme==='dark'?'moon':'sun');
}
// The device clock is authoritative offline; calculate the calendar day in Philippine time.
let clockRenderDay=today(),lastAlertSignature='';
function syncCalendarClock(day=today()){
 if(day===clockRenderDay)return false;
 const previous=clockRenderDay;
 // Follow today by default, but keep an explicitly browsed historical date/month.
 if(month===previous.slice(0,7)&&(!attendanceSelected||attendanceSelected===previous)){
  month=day.slice(0,7);attendanceSelected=day;
 }
 if(chartWeek===monday(previous))chartWeek=monday(day);
 clockRenderDay=day;
 return true;
}
// Keep a notice under an active touch/press until its click is dispatched.
let inboxPressUntil=0;
function inboxPressed(){return screen==='inbox'&&performance.now()<inboxPressUntil}
document.addEventListener('pointerdown',e=>{if(screen==='inbox'&&e.target.closest?.('[data-action=openAssistantNotice],[data-action=openEvent],[data-action=openReminder]'))inboxPressUntil=performance.now()+5000},true);
document.addEventListener('pointerup',()=>{if(inboxPressed())inboxPressUntil=performance.now()+350},true);
document.addEventListener('pointercancel',()=>{inboxPressUntil=0},true);
document.addEventListener('click',()=>{inboxPressUntil=0});
function refreshLiveClock(){
 if(document.hidden)return false;
 const dayChanged=today()!==clockRenderDay;
 refreshOpenTanawForecast();
 const signature=JSON.stringify(profileAlerts()),alertsChanged=signature!==lastAlertSignature;
 if(!dayChanged&&!alertsChanged)return false;
 // Do not replace open dialogs, supervisor drafts, or an active editable field.
 const editing=by('choiceDialog')?.open||by('dialog')?.open||!!by('reviewForm')||document.activeElement?.matches('input,textarea,select,[contenteditable="true"]')||inboxPressed();
 if(!editing&&(dayChanged||(screen==='inbox'&&alertsChanged))){
  const y=window.scrollY||document.scrollingElement?.scrollTop||0;
  render();window.scrollTo({top:y,behavior:'instant'});return true;
 }
 if(alertsChanged){updateInboxBadge();if(screen!=='inbox')lastAlertSignature=signature}
 return false;
}
// App-styled choice dialog for ordinary selects. Native date/time pickers remain intact.
let choiceTarget=null,choiceButton=null,choiceQuery='';
function choiceIdentity(select){return select.id||select.name}
function choiceLabel(select){return ({docReportMonth:'Date range',week:'Report Week',period:'Portfolio date range'})[choiceIdentity(select)]||'Choose option'}
function syncChoiceTrigger(select,button){button.querySelector('.choice-trigger-value').textContent=select.selectedOptions[0]?.textContent||'Choose option';button.disabled=select.disabled;button.setAttribute('aria-label',tr(choiceLabel(select))+': '+button.querySelector('.choice-trigger-value').textContent)}
// Keep native date/time controls inside an authored border-box frame.
 // iOS WebKit 301648 may add padding outside a 100% date input; the frame,
 // not the native input, owns the horizontal padding and background.
 function enhanceDateControls(root){
  if(!root?.querySelectorAll)return;
  for(const input of root.querySelectorAll('.field input[type=date],.field input[type=month],.field input[type=time],.field input[type=datetime-local],.field input[type=week]')){
   if(input.closest('.date-control-frame,.calendar-month-picker'))continue;
   const frame=document.createElement('span');frame.className='date-control-frame';
   const hint=document.createElement('span');hint.className='date-control-hint';hint.setAttribute('aria-hidden','true');
   hint.textContent=input.type==='time'?assistantChatText('Choose time','Pumili ng oras'):input.type==='month'?assistantChatText('Choose month','Pumili ng buwan'):assistantChatText('Choose date','Pumili ng petsa');
   const icon=document.createElement('span');icon.className='date-control-icon';icon.setAttribute('aria-hidden','true');icon.innerHTML=ico(input.type==='time'?'clock':'calendar');
   input.before(frame);frame.append(input,hint,icon);
   const sync=()=>{frame.dataset.empty=String(!input.value)};
   input.addEventListener('input',sync);input.addEventListener('change',sync);
   input.form?.addEventListener('reset',()=>queueMicrotask(sync));
   frame.addEventListener('click',e=>{if(e.target!==frame||input.closest('label')||input.disabled||input.readOnly)return;input.focus();try{input.showPicker?.()}catch{}});
   sync();
  }
 }
 function enhanceSelects(root){
 if(!root?.querySelectorAll)return;
 for(const select of root.querySelectorAll('select')){
  if(select.dataset.choiceEnhanced||select.multiple||select.size>1)continue;
  const button=document.createElement('button');button.type='button';button.className='choice-trigger';button.dataset.choiceFor=choiceIdentity(select);button.setAttribute('aria-haspopup','dialog');button.setAttribute('aria-expanded','false');
  button.innerHTML='<span class="choice-trigger-value"></span><span class="choice-trigger-chevron">'+ico('chevron')+'</span>';
  select.dataset.choiceEnhanced='true';select.hidden=true;select.classList.add('choice-source');select.after(button);syncChoiceTrigger(select,button);select.addEventListener('change',()=>syncChoiceTrigger(select,button));button.addEventListener('click',()=>openChoiceDialog(select,button));
 }
}
function renderChoiceOptions(){
 const d=by('choiceDialog');if(!d||!choiceTarget)return;
 const list=d.querySelector('.choice-options');list.replaceChildren();
 const options=[...choiceTarget.options],q=choiceQuery.trim().toLowerCase();
 for(const [i,opt] of options.entries()){
  const label=opt.textContent||'';if(q&&!label.toLowerCase().includes(q))continue;
  const selected=i===choiceTarget.selectedIndex,b=document.createElement('button');b.type='button';b.className='choice-option'+(selected?' is-selected':'');b.dataset.choiceIndex=String(i);b.disabled=opt.disabled;b.setAttribute('role','radio');b.setAttribute('aria-checked',String(selected));
  const name=document.createElement('span');name.className='choice-option-label';name.textContent=label;const check=document.createElement('span');check.className='choice-option-radio';check.innerHTML=selected?ico('check'):'';b.append(name,check);list.append(b)
 }
 if(!list.children.length)list.textContent=tr('No matching options.');
}
function closeChoiceDialog(){const d=by('choiceDialog');if(d?.open){d.close();return true}return false}
function openChoiceDialog(select,button){
 if(!select.isConnected||select.disabled)return;
 choiceTarget=select;choiceButton=button;choiceQuery='';let d=by('choiceDialog');
 if(!d){
  d=document.createElement('dialog');d.id='choiceDialog';d.className='choice-dialog no-print';d.setAttribute('aria-labelledby','choiceTitle');
  d.innerHTML=(uiLanguage()==="fil"?"<div class=\"choice-head\"><h2 id=\"choiceTitle\"></h2><button type=\"button\" class=\"icon choice-close\" aria-label=\"Isara ang pagpili\">":"<div class=\"choice-head\"><h2 id=\"choiceTitle\"></h2><button type=\"button\" class=\"icon choice-close\" aria-label=\"Close selection\">")+ico('x')+'</button></div><div class="choice-search" hidden>'+ico('search')+(uiLanguage()==="fil"?"<input type=\"search\" aria-label=\"Maghanap ng opsiyon\" placeholder=\"Humanap ng opsiyon\"></div><div class=\"choice-options\" role=\"radiogroup\" aria-labelledby=\"choiceTitle\"></div>":"<input type=\"search\" aria-label=\"Search options\" placeholder=\"Find an option\"></div><div class=\"choice-options\" role=\"radiogroup\" aria-labelledby=\"choiceTitle\"></div>");
  document.body.append(d);
  d.addEventListener('click',e=>{
   if(e.target.closest('.choice-close')||e.target===d){closeChoiceDialog();return}
   const b=e.target.closest('[data-choice-index]');if(!b||!choiceTarget||b.disabled)return;
   const select=choiceTarget,index=Number(b.dataset.choiceIndex),identity=choiceIdentity(select),button=choiceButton; if(!select.options[index])return;
   const changed=select.selectedIndex!==index;select.selectedIndex=index;closeChoiceDialog();if(changed)select.dispatchEvent(new Event('change',{bubbles:true}));
   const next=[...document.querySelectorAll('[data-choice-for]')].find(x=>x.dataset.choiceFor===identity&&x.isConnected);(next||button)?.focus({preventScroll:true});
  });
  d.addEventListener('close',()=>{if(choiceButton?.isConnected){choiceButton.setAttribute('aria-expanded','false');choiceButton.focus({preventScroll:true})}choiceTarget=null;choiceButton=null;choiceQuery=''});
  d.querySelector('input').addEventListener('input',e=>{choiceQuery=e.target.value;renderChoiceOptions()});
  d.addEventListener('keydown',e=>{if(!['ArrowUp','ArrowDown','Home','End'].includes(e.key)||e.target.matches('input'))return;const opts=[...d.querySelectorAll('.choice-option:not(:disabled)')];if(!opts.length)return;e.preventDefault();let i=opts.indexOf(document.activeElement);i=e.key==='Home'?0:e.key==='End'?opts.length-1:e.key==='ArrowUp'?Math.max(0,i-1):Math.min(opts.length-1,i+1);opts[i].focus()});
 }
 d.querySelector('#choiceTitle').textContent=tr(choiceLabel(select));d.querySelector('.choice-search').hidden=select.options.length<=8;d.querySelector('input').value='';renderChoiceOptions();button.setAttribute('aria-expanded','true');if(!d.open)d.showModal();
 const selected=d.querySelector('.choice-option.is-selected')||d.querySelector('.choice-option');selected?.focus({preventScroll:true});selected?.scrollIntoView({block:'nearest'});
}
function render(){closeEntryStatus();const oldView=main().dataset.view,previousValue=main().querySelector('[data-progress-value]'),before=previousValue?{minutes:previousValue.dataset.currentMinutes||previousValue.dataset.minutes}:null;document.body?.classList?.remove('portfolio-printing');syncCalendarClock();const views={overview,daily,attendance,weekly,checklist,documentation,settings,profile,inbox,security,appearance,notifications,reminders,backup,shareApp:shareAppPage,help,about,terms,privacy};const navScreen=screen==='documentation'?'daily':screen;main().dataset.view=screen;main().dataset.reviewMode=String(reviewMode&&screen==='weekly');main().innerHTML=(isProfileScreen(screen)&&screen!=='profile'?(uiLanguage()==="fil"?"<nav class=\"desktop-breadcrumb no-print\" aria-label=\"Nabigasyon\"><button type=\"button\" data-screen=\"profile\">Profile</button><span aria-hidden=\"true\">›</span><span aria-current=\"page\">":"<nav class=\"desktop-breadcrumb no-print\" aria-label=\"Breadcrumb\"><button type=\"button\" data-screen=\"profile\">Profile</button><span aria-hidden=\"true\">›</span><span aria-current=\"page\">")+safe(tr(profileScreens[screen]||'Settings'))+'</span></nav>':'')+(DEMO&&!['terms','privacy'].includes(screen)?(['inbox','notifications','reminders'].includes(screen)?(uiLanguage()==="fil"?"<div class=\"demo-inbox-label\">Abiso sa demo · Halimbawang tala</div>":"<div class=\"demo-inbox-label\">Demo notifications · Sample records</div>"):(uiLanguage()==="fil"?"<div class=\"demo-banner no-print\"><div><strong>DEMO · Halimbawang tala lamang</strong><small>Halimbawang data · Hiwalay sa iyong personal na tracker.</small></div><a href=\"workspace.html\">Mga tala ko</a></div>":"<div class=\"demo-banner no-print\"><div><strong>DEMO · Sample records only</strong><small>Fictional data · Separate from your personal tracker.</small></div><a href=\"workspace.html\">My records</a></div>")):'')+views[screen]();renderAssistant();by('nav').innerHTML=screens.filter(([id])=>id!=='settings').map(([id,l,ic])=>'<button class="navitem '+(id===navScreen?'active':'')+'" data-screen="'+id+'" aria-label="'+safe(tr(l))+'" title="'+safe(tr(l))+'" '+(id===navScreen?'aria-current="page"':'')+'>'+navIco(ic,id===navScreen)+'<span class="nav-text">'+safe(tr(l))+'</span></button>').join('');by('bottomNav').innerHTML=screens.slice(0,5).map(([id,l,ic])=>'<button class="bottom-item '+(id===navScreen?'active':'')+'" data-screen="'+id+'" aria-label="'+safe(tr(l))+'" title="'+safe(tr(l))+'" '+(id===navScreen?'aria-current="page"':'')+'>'+navIco(ic,id===navScreen)+'<span class="bottom-label">'+safe(tr(mobileNavLabels[id]))+'</span></button>').join('');const idx=s=>isProfileScreen(s)?-1:screens.findIndex(x=>x[0]===(s==='documentation'?'daily':s));const bottom=by('bottomNav');bottom.style.setProperty('--from',Math.max(0,idx(previousScreen)));bottom.style.setProperty('--to',Math.max(0,idx(screen)));bottom.classList.toggle('is-sliding',idx(previousScreen)>=0&&idx(screen)>=0&&idx(previousScreen)!==idx(screen));bottom.dataset.current=navScreen;previousScreen=screen;previousCheckTab=checkTab;const sub=isProfileScreen(screen);document.body.classList.toggle('profile-page',sub);by('profileInitials').innerHTML=avatarContent();by('profileDot').hidden=true;by('railProfileDot').hidden=true;updateInboxBadge();renderAttendanceStreakAccessory();by('railProfileInitials').innerHTML=avatarContent();by('railProfileName').textContent=state.profile.name||tr('Student intern');by('railProfile').classList.toggle('active',sub);if(sub)by('railProfile').setAttribute('aria-current','page');else by('railProfile').removeAttribute('aria-current');by('profile').hidden=sub;by('profileBack').hidden=!sub;by('profilePageTitle').hidden=!sub;by('profilePageTitle').textContent=tr(profileScreens[screen]||'');by('profile').classList.toggle('profile-active',sub);if(storageWarning)by('savedLabel').textContent=tr('Not saved');lastAlertSignature=JSON.stringify(profileAlerts());rememberView();positionInfoControls(main());enhanceSelects(main());enhanceDateControls(main());refreshLiveSessionDisplay();animateDashboardProgress(before,oldView);syncDeviceReminders();}
function profileLocation(){return {screen,y:window.scrollY||document.scrollingElement?.scrollTop||0,page}}
function navigate(s,returnLocation=null){
 if(!validScreen(s))return;
 if(s==='settings'&&!returnLocation&&!isProfileScreen(screen)){navigate('profile');navigate('settings');return;}
 if(!returnLocation&&isProfileScreen(s)){
  if(!isProfileScreen(screen)){profileReturn=profileLocation();profileTrail=[]}
  else if(screen!==s)profileTrail.push(profileLocation())
 }else if(!isProfileScreen(s))profileTrail=[];
 railPinned=false;syncRail();previousScreen=screen;if(s!==screen)reviewMode=false;if(screen==='settings'&&s!=='settings')accountSetupFlow=false;screen=s;if(s!=='attendance')clearCalendarScrollReserve();page=returnLocation?.page||1;if(s==='inbox')stampedNotices();closeMenu();render();
 const y=returnLocation?.y||0;window.scrollTo({top:y,behavior:'instant'});
 if(returnLocation)requestAnimationFrame(()=>{if(screen===s)window.scrollTo({top:y,behavior:'instant'})})
}
function profileGoBack(){
 const location=profileTrail.pop()||profileReturn;
 navigate(location.screen,location)
}
function closeMenu(){by('sidebar').classList.remove('open');by('veil').hidden=true;by('menu').setAttribute('aria-expanded','false')}
let assistantViewportCleanup=null;
function clearAssistantViewport(dialog){
 if(!dialog)return;
 dialog.classList.remove('assistant-fit-viewport','assistant-fit-narrow','assistant-fit-tiny','assistant-fit-short');
 for(const key of ['--assistant-view-height','--assistant-view-width','--assistant-view-left','--assistant-view-top','--assistant-composer-max'])dialog.style.removeProperty(key);
}
function fitAssistantViewport(dialog,form){
 assistantViewportCleanup?.();
 let frame=null,stopped=false,lastWidth=0,lastHeight=0;
 const vv=window.visualViewport,input=form.elements.question,originalPlaceholder=input?.placeholder||'';
 const positive=(value,fallback)=>Number.isFinite(value)&&value>0?value:fallback;
 const update=()=>{
  frame=null;if(stopped||!dialog.open||!form.isConnected||!dialog.classList.contains('assistant-chat-dialog'))return;
  const width=positive(vv?.width,window.innerWidth),height=positive(vv?.height,window.innerHeight),scale=positive(vv?.scale,1);
  const fit=window.innerWidth<700||width<700||scale>1.01||(height<500&&(androidEdition()||matchMedia('(pointer:coarse)').matches));
  if(!fit){clearAssistantViewport(dialog);if(input)input.placeholder=originalPlaceholder;if(lastWidth!==dialog.clientWidth||lastHeight!==dialog.clientHeight){lastWidth=dialog.clientWidth;lastHeight=dialog.clientHeight;assistantResizeComposer(form)}return}
  const left=Number.isFinite(vv?.offsetLeft)?vv.offsetLeft:0,top=Number.isFinite(vv?.offsetTop)?vv.offsetTop:0;
  dialog.classList.add('assistant-fit-viewport');
  dialog.classList.toggle('assistant-fit-narrow',width<=340);
  dialog.classList.toggle('assistant-fit-tiny',width<=220);
  dialog.classList.toggle('assistant-fit-short',height<=240);
  if(input)input.placeholder=width<=300?assistantChatText('Message…','Mensahe…'):originalPlaceholder;
  for(const [key,value] of [['--assistant-view-width',width],['--assistant-view-height',height],['--assistant-view-left',left],['--assistant-view-top',top],['--assistant-composer-max',Math.max(42,Math.min(112,height*.30))]]){
   const next=value+'px';if(dialog.style.getPropertyValue(key)!==next)dialog.style.setProperty(key,next)
  }
  if(lastWidth!==width||lastHeight!==height){lastWidth=width;lastHeight=height;assistantResizeComposer(form)}
 };
 const queue=()=>{if(!stopped&&frame===null)frame=requestAnimationFrame(update)};
 window.addEventListener('resize',queue,{passive:true});window.addEventListener('orientationchange',queue,{passive:true});
 vv?.addEventListener('resize',queue,{passive:true});vv?.addEventListener('scroll',queue,{passive:true});
 form.addEventListener('focusin',queue);form.addEventListener('focusout',queue);
 const cleanup=()=>{
  if(stopped)return;stopped=true;if(frame!==null)cancelAnimationFrame(frame);
  window.removeEventListener('resize',queue);window.removeEventListener('orientationchange',queue);
  vv?.removeEventListener('resize',queue);vv?.removeEventListener('scroll',queue);
  form.removeEventListener('focusin',queue);form.removeEventListener('focusout',queue);
  clearAssistantViewport(dialog);if(assistantViewportCleanup===cleanup)assistantViewportCleanup=null;
 };
 assistantViewportCleanup=cleanup;update();return cleanup;
}
function showDialog(html){closeEntryStatus();if(!html.includes('id="assistantChatForm"')){assistantViewportCleanup?.();by('dialog').classList.remove('assistant-chat-dialog');clearAssistantViewport(by('dialog'))}by('dialogContent').innerHTML=html;positionInfoControls(by('dialogContent'));enhanceSelects(by('dialogContent'));enhanceDateControls(by('dialogContent'));if(!by('dialog').open)by('dialog').showModal();by('dialogContent').scrollTop=0;by('dialog').scrollTop=0;}
function closeDialog(){closeEntryStatus();const dialog=by('dialog');assistantViewportCleanup?.();dialog.classList.remove('assistant-chat-dialog');dialog.close()}
function returnFromPhotoSubdialog(){
 const dialog=by('dialog');if(!dialog?.open)return false;
 const back=by('dialogContent')?.querySelector('[data-action="docDay"][data-id]');
 const date=back?.dataset?.id;if(!validDate(date))return false;
 docDay(date);return true;
}
function handleAppBack(){
 if(closeChoiceDialog())return true;
 if(closeContextHelp())return true;
 if(by('guideDialog')?.open){closeGuide();return true}
 if(by('dialog')?.open){if(!returnFromPhotoSubdialog())closeDialog();return true}
 if(isProfileScreen(screen)){profileGoBack();return true}
 if(screen==='documentation'){navigate(docReturn?.screen||'daily',docReturn||null);docReturn=null;return true}
 if(screen!=='overview'){navigate('overview');return true}
 return false;
}

function inputfield(name,label,type,value,extra=''){return '<label class="field">'+safe(tr(label))+'<input name="'+name+'" type="'+type+'" value="'+safe(value)+'" '+extra+'></label>'}
const timeLabels={amIn:'Morning time in',amOut:'Morning time out',pmIn:'Afternoon time in',pmOut:'Afternoon time out'};
function parseTypedTime(raw,period){
 const v=String(raw??'').trim();if(!v)return '';
 let h,m;if(/^\d{1,2}:\d{2}$/.test(v)){[h,m]=v.split(':').map(Number)}
 else if(/^\d{1,4}$/.test(v)){h=Number(v.length<=2?v:v.slice(0,-2));m=v.length<=2?0:Number(v.slice(-2))}
 else return null;
 if(h<1||h>12||m<0||m>59||!['AM','PM'].includes(period))return null;
 return String(h%12+(period==='PM'?12:0)).padStart(2,'0')+':'+String(m).padStart(2,'0');
}
function fixedEntryPeriod(name){return name==='amIn'?'AM':name.startsWith('pm')?'PM':''}
function fixedEntryPeriodLabel(period){return assistantChatText(period+', fixed period',period+', nakatakdang oras')}
function timeField(name,label,value){
 const valid=Number.isFinite(timeValue(value)),hour=valid?Number(value.slice(0,2)):0,fixed=fixedEntryPeriod(name);
 const period=valid?(hour>=12?'PM':'AM'):(name==='amIn'?'AM':'PM'),legacy=!!fixed&&valid&&period!==fixed;
 const display=valid?String(hour%12||12)+':'+value.slice(3):'';
 const t=assistantChatText,labelText=legacy?t('Saved '+period+' time. Correct to '+fixed,'Naka-save na '+period+'. Itama sa '+fixed):fixed?fixedEntryPeriodLabel(fixed):tr(label)+tr(' period ')+period+tr(', tap to switch');
 return '<div class="field time-field"><label for="time_'+name+'">'+safe((uiLanguage()==='fil'?tr(name.endsWith('In')?'Time in':'Time out'):(name.endsWith('In')?'Time In':'Time Out')))+'</label><div class="time-control"><input type="text" inputmode="numeric" maxlength="5" autocomplete="off" id="time_'+name+'" data-time-text="'+name+'" placeholder="--:--" value="'+safe(display)+'" aria-label="'+safe(tr(label))+'"'+(legacy?' readonly data-legacy-period-lock="true"':'')+'><button type="button" class="time-period" data-action="period" data-id="'+name+'" data-period="'+period+'"'+(fixed?' data-fixed-period="'+fixed+'"':'')+(legacy?' data-legacy-period="true"':'')+(fixed&&!legacy?' disabled':'')+' aria-label="'+safe(labelText)+'" title="'+safe(labelText)+'">'+period+'</button><input type="hidden" name="'+name+'" value="'+safe(value||'')+'"></div>'+(legacy?'<small class="legacy-entry-period-hint">'+safe(t('Saved '+period+' time. Tap '+period+' only to correct it to '+fixed+'.','Naka-save na '+period+'. Pindutin ang '+period+' kung itatama sa '+fixed+'.'))+'</small>':'')+'</div>';
}
function syncFixedEntryPeriod(f,name,text,period,off){
 const fixed=fixedEntryPeriod(name);
 if(!fixed)return;
 const legacy=period.dataset.legacyPeriod==='true'&&period.dataset.period!==fixed&&!!text.value,protectedForm=f.dataset.liveActive==='true'||f.dataset.reportOnly==='true';
 if(legacy){
  period.disabled=off||protectedForm;
  text.readOnly=true;
  return;
 }
 period.dataset.period=fixed;period.textContent=fixed;period.disabled=true;
 period.setAttribute('aria-label',fixedEntryPeriodLabel(fixed));period.title=fixedEntryPeriodLabel(fixed);
 delete period.dataset.legacyPeriod;
 if(text.dataset.legacyPeriodLock==='true'){delete text.dataset.legacyPeriodLock;if(!protectedForm)text.readOnly=false}
 text.closest('.time-field')?.querySelector('.legacy-entry-period-hint')?.remove();
}
function syncTimeFields(f){
 const off=f.elements.status.value!=='Present';let invalid='';
 for(const [name,label] of Object.entries(timeLabels)){
  const text=f.querySelector('[data-time-text="'+name+'"]'),period=f.querySelector('[data-action="period"][data-id="'+name+'"]'),hidden=f.elements[name];
  text.disabled=off;period.disabled=off||text.readOnly;hidden.disabled=off;
  if(fixedEntryPeriod(name))syncFixedEntryPeriod(f,name,text,period,off);
  if(off){text.value='';hidden.value='';continue}
  const value=parseTypedTime(text.value,period.dataset.period);
  hidden.value=value===null?'invalid':value;
  text.setAttribute('aria-invalid',String(value===null));
  if(value===null&&!invalid)invalid=tr(label)+tr(': enter an hour from 1–12 and valid minutes (e.g. 8:30).');
 }
 return invalid;
}
function manageLogs(id){if(signedWeek(id)){recordLockDialog(id);return}let day=state.entries.find(e=>e.date===id);if(!day)return;const credits=logCredits(day),p=listPage(logsOf(day),'manage:'+id,5);showDialog((uiLanguage()==="fil"?"<div class=\"dialog-head\"><div><h2>Mga tala ng gawain · ":"<div class=\"dialog-head\"><div><h2>Work Logs · ")+safe(displayDate(id,true))+'</h2><small>'+hr(calculate(day).minutes)+tr(" credited · ")+uiCount(logsOf(day).length,'entry','entries')+(uiLanguage()==="fil"?"</small></div><button class=\"icon\" data-action=\"close\" aria-label=\"Isara\">" :"</small></div><button class=\"icon\" data-action=\"close\" aria-label=\"Close\">")+ico('x')+'</button></div><div class="log-manager">'+p.items.map((l,index)=>{const i=p.start+index;return '<article class="managed-log-item"><div class="managed-log-heading"><strong>'+safe(assistantChatText('Log','Talaan'))+' '+(i+1)+'</strong><span class="managed-log-credit"><b>'+safe(exactDuration(credits[i].credited))+'</b> '+safe(assistantChatText('credited','nabilang'))+'</span></div>'+workLogShiftLine(l)+(credits[i].entered!==credits[i].credited?'<small class="managed-log-worked">'+safe(exactDuration(credits[i].entered))+tr(" worked")+'</small>':'')+'<div class="managed-log-note">'+(dailyNoteMarkup(l.notes)||'<p class="muted">'+safe(tr("No accomplishment"))+'</p>')+'</div><div class="rowaction managed-log-actions">'+recordReportButton(id,i)+recordEditButton(id,i)+recordRemoveButton(id,i)+'</div></article>'}).join('')+listPager(p,tr("Work logs"))+'</div><div class="form-actions"><button class="btn primary" data-action="addDate" data-id="'+safe(id)+'">'+ico('plus')+(uiLanguage()==="fil"?"Magdagdag ng gawain</button></div>":"Add work log</button></div>"))}
function fillStandardShift(){const f=by('entryForm');if(!f||f.elements.status.value!=='Present')return;const pairs=f.dataset.entrySession==='pm'?{pmIn:['1:00','PM'],pmOut:['5:00','PM']}:f.dataset.entrySession==='am'?{amIn:['8:00','AM'],amOut:['12:00','PM']}:{amIn:['8:00','AM'],amOut:['12:00','PM'],pmIn:['1:00','PM'],pmOut:['5:00','PM']};if(Object.keys(pairs).some(k=>f.querySelector('[data-time-text="'+k+'"]').value)){toast(assistantChatText("Clear the selected session’s times before using its preset.","Burahin ang oras ng napiling sesyon bago gamitin ang preset."));return}for(const [name,[value,period]] of Object.entries(pairs)){const text=f.querySelector('[data-time-text="'+name+'"]'),button=f.querySelector('[data-action="period"][data-id="'+name+'"]');text.value=value;button.dataset.period=period;button.textContent=period;button.setAttribute('aria-label',timeLabels[name]+' period '+period+', tap to switch')}refreshCalc();toast(tr("Draft filled. Check times before saving."))}
// Optional online journal copy editor. Manual editing and saves never depend on it.
const journalAIStates=new WeakMap(),journalAIKeys=['observation','learned','conclusion'],journalAIFields={observation:'notes',learned:'learned',conclusion:'conclusion'},journalAITitles={observation:'Observation',learned:'Something Learned',conclusion:'Conclusion'};
function journalAIEndpoint(){
 try{const url=new URL(typeof OJT_AI_ENDPOINT==='string'?OJT_AI_ENDPOINT:'');return url.protocol==='https:'&&url.hostname.endsWith('.workers.dev')&&url.pathname==='/v1/journal'&&!url.search&&!url.hash&&!url.username&&!url.password&&(!url.port||url.port==='443')?url.href:''}catch{return ''}
}
// Completed text-chat history is separate from internship records and backups.
const ASSISTANT_HISTORY_KEY='ojt-track-assistant-history-v1',ASSISTANT_HISTORY_TTL=30*24*60*60*1000,ASSISTANT_HISTORY_BYTES=512*1024;
const assistantChat={messages:[],sessions:[],id:1,nextId:2,at:0,shareProgress:false,controller:null,historyLoaded:false,historyError:'',historyTrimmed:false,historyRaw:null};
function assistantHistoryMessage(m){
 if(!m||typeof m.content!=='string'||!['user','assistant'].includes(m.role)||m.content.length>(m.role==='user'?5000:8000))return null;
 const v={role:m.role,content:m.content,local:!!m.local,sharedProgress:!!m.sharedProgress,privateOnly:!!m.privateOnly};
 if(m.role==='assistant'){
  v.actions=assistantActions(m.actions);if(m.rejected)v.rejected=true;
  const w=m.writing;
  if(w&&['awaiting','draft'].includes(w.stage)&&['observation','learning','conclusion','report'].includes(w.section)){
   v.writing={stage:w.stage,section:w.section};
   if(typeof w.source==='string'&&w.source.length<=5000)v.writing.source=w.source;
   if(['docx','pdf','xlsx','pptx','txt','csv'].includes(w.format))v.writing.format=w.format;
  }
 }
 return v;
}
function assistantHistoryPair(u,r){
 if(!u||!r||u.role!=='user'||r.role!=='assistant')return null;
 const omitted=u.attachment||u.nonPersisted||r.nonPersisted||u.sharedProgress||r.sharedProgress||r.table||r.file||(r.local&&!r.writing&&assistantLocalTopic(u.content));
 if(omitted){
  const typed=u.attachment?String(u.attachment.question||'Attachment message'):u.nonPersisted?String(u.typedQuestion||'Attachment message'):String(u.content||'');
  return [{role:'user',content:typed.slice(0,5000),local:true,privateOnly:true},{role:'assistant',content:'This attachment, generated file or record-based answer was not retained in local chat history. Ask again or use your original records to recreate it.',local:true,privateOnly:true}];
 }
 const a=assistantHistoryMessage(u),b=assistantHistoryMessage(r);return a&&b?[a,b]:null;
}
function assistantHistoryRows(rows,now=Date.now()){
 if(!Array.isArray(rows))return [];
 const seen=new Set(),out=[];
 for(const row of rows.slice(0,12)){
  if(!row||!Number.isSafeInteger(row.id)||row.id<1||seen.has(row.id)||!Number.isFinite(row.at)||row.at<=now-ASSISTANT_HISTORY_TTL||!Array.isArray(row.messages))continue;
  const messages=[];for(let i=Math.max(0,row.messages.length-12);i+1<row.messages.length;i+=2){const pair=assistantHistoryPair(row.messages[i],row.messages[i+1]);if(pair)messages.push(...pair)}
  if(!messages.length)continue;seen.add(row.id);out.push({id:row.id,at:Math.min(now,row.at),messages,shareProgress:false});
 }
 return out.sort((a,b)=>b.at-a.at||b.id-a.id).slice(0,5);
}
function assistantHistoryBound(snapshot){
 let raw=JSON.stringify(snapshot),trimmed=false;
 while(new TextEncoder().encode(raw).byteLength>ASSISTANT_HISTORY_BYTES&&snapshot.rows.length){
  const last=snapshot.rows.at(-1);if(last.messages.length>2)last.messages.splice(0,2);else{snapshot.rows.pop();if(snapshot.activeId===last.id)snapshot.activeId=null}trimmed=true;raw=JSON.stringify(snapshot);
 }
 if(trimmed){assistantChat.historyTrimmed=true;snapshot.trimmed=true;raw=JSON.stringify(snapshot)}return raw;
}
function assistantHistoryRead(){
 if(DEMO)return null;
 let raw;try{raw=localStorage.getItem(ASSISTANT_HISTORY_KEY)}catch{assistantChat.historyError='storage';return null}
 assistantChat.historyRaw=raw;if(raw==null){assistantChat.historyError='';return null}
 try{
  if(raw.length>ASSISTANT_HISTORY_BYTES||new TextEncoder().encode(raw).byteLength>ASSISTANT_HISTORY_BYTES)throw Error('size');
  const x=JSON.parse(raw);if(x?.version!==1||!Array.isArray(x.rows))throw Error('format');
  const rows=assistantHistoryRows(x.rows),activeId=rows.some(r=>r.id===x.activeId)?x.activeId:null;
  const snapshot={version:1,activeId,rows,trimmed:!!x.trimmed};assistantChat.historyError='';
  const clean=assistantHistoryBound(snapshot);
  if(clean!==raw){try{if(rows.length){localStorage.setItem(ASSISTANT_HISTORY_KEY,clean);assistantChat.historyRaw=clean}else{localStorage.removeItem(ASSISTANT_HISTORY_KEY);assistantChat.historyRaw=null}}catch{assistantChat.historyError='storage'}}
  return snapshot;
 }catch{assistantChat.historyError='corrupt';return null}
}
function assistantHistoryHydrate(){
 if(assistantChat.historyLoaded)return;assistantChat.historyLoaded=true;
 const x=assistantHistoryRead();if(!x)return;
 assistantChat.historyTrimmed=!!x.trimmed;
 const current=x.rows.find(r=>r.id===x.activeId);
 assistantChat.sessions=x.rows.filter(r=>r!==current);
 assistantChat.nextId=Math.max(assistantChat.nextId,...x.rows.map(r=>r.id+1));
 if(current){assistantChat.id=current.id;assistantChat.at=current.at;assistantChat.messages=current.messages}
 else assistantChat.id=assistantChat.nextId++;
 assistantChat.shareProgress=false;
}
function assistantHistoryPruneMemory(now=Date.now()){
 assistantChat.sessions=assistantChat.sessions.filter(r=>r.at>now-ASSISTANT_HISTORY_TTL).sort((a,b)=>b.at-a.at||b.id-a.id);
 if(assistantChat.messages.length&&assistantChat.at<=now-ASSISTANT_HISTORY_TTL){assistantChat.messages=[];assistantChat.id=assistantChat.nextId++;assistantChat.at=0;assistantChat.shareProgress=false}
 assistantChat.sessions=assistantChat.sessions.slice(0,assistantChat.messages.length?4:5);
}
function assistantHistorySnapshot(){
 assistantHistoryPruneMemory();const rows=assistantHistoryRows([...(assistantChat.messages.length?[{id:assistantChat.id,at:assistantChat.at,messages:assistantChat.messages}]:[]),...assistantChat.sessions]);
 return {version:1,activeId:rows.some(r=>r.id===assistantChat.id)?assistantChat.id:null,rows,trimmed:assistantChat.historyTrimmed};
}
function assistantHistoryPersist(forceClear=false){
 if(DEMO||!assistantChat.historyLoaded)return true;
 if(assistantChat.historyError==='corrupt'&&!forceClear)return false;
 try{
  if(localStorage.getItem(ASSISTANT_HISTORY_KEY)!==assistantChat.historyRaw){assistantChat.historyError='conflict';return false}
  const snapshot=assistantHistorySnapshot();
  if(forceClear||!snapshot.rows.length){localStorage.removeItem(ASSISTANT_HISTORY_KEY);assistantChat.historyRaw=null}
  else{const raw=assistantHistoryBound(snapshot);localStorage.setItem(ASSISTANT_HISTORY_KEY,raw);assistantChat.historyRaw=raw}
  assistantChat.historyError='';return true;
 }catch{assistantChat.historyError='storage';return false}
}
function assistantHistoryNotice(){
 const t=assistantChatText;
 return assistantChat.historyError==='corrupt'?t('Saved chat history could not be read. Clear all chats to reset it.','Hindi mabasa ang na-save na chat. Burahin lahat ng chat para ma-reset ito.'):assistantChat.historyError==='conflict'?t('Chat history changed in another open window. Copy important text and reload to see the latest saved chats.','Nagbago ang kasaysayan ng chat sa ibang bukas na window. Kopyahin ang mahalagang teksto at i-reload para makita ang pinakabagong chat.'):assistantChat.historyError?t('Chat history could not be saved to this device. Copy important text before closing.','Hindi na-save ang chat sa device. Kopyahin ang mahalagang teksto bago isara.'):assistantChat.historyTrimmed?t('Some older exchanges will not be retained after reopening because the local storage limit was reached.','Hindi na mananatili ang ilang mas lumang palitan kapag muling binuksan dahil naabot ang limitasyon ng lokal na storage.'):'';
}
function assistantChatFinish(form){assistantHistoryPersist();assistantChatRender(form);assistantChatStatus(form,assistantHistoryNotice())}
function assistantHistoryRecall(question){
 const q=String(question).trim().toLowerCase().replace(/[’]/g,"'");
 if(!/^(?:(?:where(?:'s| is| are)|what happened to|can (?:i|we) (?:see|find)|show(?: me)?|nasaan|asan|hain)\s+(?:(?:our|my|the|yung|ang|an|previous|old|earlier|past|saved)\s+){0,5}(?:convo(?:s|ersations?)?|conversations?|chats?|chat history|messages?|pag-uusap)(?:\s+(?:earlier|before|from earlier|from before|nauna|kanina|dati))?)[?.!]*$/.test(q))return null;
 assistantHistoryPruneMemory();const n=assistantChat.sessions.length,has=assistantChat.messages.length>0;
 if(assistantChat.historyError)return {answer:'Chat history is not available from device storage right now. You may still have conversations in this open session. Open Chat History to see them and copy important text before closing.',actions:[]};
 return {answer:has||n?'I can help you find the conversations retained on this device. Open the chat menu, then Chat History. '+(has?'Your current conversation is here. ':'')+(n?'There '+(n===1?'is 1 other saved conversation.':'are '+n+' other saved conversations.'):'There are no other saved conversations.')+' Up to five chats are retained for 30 days after their last activity.':'There are no earlier conversations retained on this device. Older session-only chats, expired or deleted chats, and chats on another device cannot be recovered here. New text chats are kept locally for up to 30 days.',actions:[]};
}
const assistantChatText=(en,fil)=>uiLanguage()==='fil'?fil:en;
const assistantAnswerText=en=>en; // generated and local assistant replies use English independently of UI language
const assistantActionMap={dashboard:['overview','Dashboard','Dashboard'],log:['daily','Daily Log','Talaan ng Araw'],calendar:['attendance','Calendar','Kalendaryo'],reports:['weekly','Reports','Mga Ulat'],checklist:['checklist','Checklist','Checklist'],profile:['profile','Profile','Profile'],backup:['backup','Data & Backup','Data at Backup'],documentation:['documentation','Photos','Mga Larawan'],planner:['overview','Tanaw planner','Planner ng Tanaw']};
assistantHistoryRead();
function assistantResetAll(){
 const c=assistantChat.controller;assistantChat.controller=null;if(c)c.abort('cancel');
 assistantChat.messages=[];assistantChat.sessions=[];assistantChat.id=assistantChat.nextId++;assistantChat.at=0;assistantChat.shareProgress=false;assistantChat.historyTrimmed=false;
}
function clearAssistantChatForLock(){
 assistantResetAll();assistantChat.historyLoaded=false;
 const f=by('assistantChatForm');if(f){f.elements.question.value='';f.elements.shareProgress.checked=false;assistantChatRender(f);assistantChatHistory(f);assistantChatBusy(f,false);assistantChatStatus(f,'');if(by('dialog').open)closeDialog();by('dialogContent').replaceChildren()}
}
function assistantChatEndpoint(){try{const url=new URL(journalAIEndpoint());url.pathname='/v1/chat';return url.href}catch{return ''}}
function assistantProgressSummary(creditedMinutes){
 const targetMinutes=GOAL,remainingMinutes=Math.max(0,targetMinutes-creditedMinutes),fullEightHourDays=Math.floor(remainingMinutes/DAILY_CREDIT_CAP),partialMinutes=remainingMinutes%DAILY_CREDIT_CAP;
 return {creditedMinutes,targetMinutes,remainingMinutes,minimumWorkdays:Math.ceil(remainingMinutes/DAILY_CREDIT_CAP),fullEightHourDays,partialMinutes};
}
function assistantExactHours(minutes){const h=Math.floor(minutes/60),m=minutes%60;return [h?h+'h':'',m?m+'m':''].filter(Boolean).join(' ')||'0h'}
function assistantProgressRender(form){
 const panel=form.querySelector('[data-chat-progress]');if(!panel)return;const badge=form.querySelector('[data-shared-summary-badge]');if(badge)badge.hidden=!form.elements.shareProgress.checked;
 panel.hidden=!form.elements.shareProgress.checked;panel.replaceChildren();if(panel.hidden)return;
 const p=assistantProgressSummary(Math.max(0,Math.floor(total()))),t=assistantChatText;
 const caption=document.createElement('strong');caption.textContent=t('Summary to share on send','Buod na ibabahagi kapag nagsend');panel.append(caption);
 const values=document.createElement('div');values.className='assistant-progress-grid';
 for(const [label,value] of [[t('Credited','Nabilang'),assistantExactHours(p.creditedMinutes)],[t('Target','Target'),assistantExactHours(p.targetMinutes)],[t('Remaining','Natitira'),assistantExactHours(p.remainingMinutes)],[t('Minimum days','Minimum na araw'),String(p.minimumWorkdays)]]){
  const group=document.createElement('div'),k=document.createElement('small'),v=document.createElement('b');k.textContent=label;v.textContent=value;group.append(k,v);values.append(group);
 }
 const bar=document.createElement('progress');bar.max=p.targetMinutes;bar.value=Math.min(p.targetMinutes,p.creditedMinutes);bar.setAttribute('aria-label',t('Credited progress','Nabilang na progreso'));
 const detail=document.createElement('small');detail.textContent=t('Daily cap only. Actual approved schedule may take longer.','Sa daily limit lamang; maaaring mas matagal ang aprubadong iskedyul.');panel.append(values,bar,detail);
}
function assistantAggregateContext(){
 const es=entries(),out={asOf:today(),attendanceDays:es.filter(e=>e.status==='Present'&&calculate(e).minutes>0).length,absentDays:es.filter(e=>e.status==='Absent').length,missingReports:weeks().filter(w=>w.es.length&&!w.review.signed&&w.end<today()).length,checklistRemaining:groups.reduce((n,g,i)=>n+g[1].filter((_,j)=>state.checks[i+'-'+j]!==true).length,0)};
 const plan=projectedCompletion();
 if(plan.status==='estimate'&&plan.calendarVerified){out.projectedCompletionDate=plan.date;out.scheduledWorkdays=plan.days}
 if(typeof docReady!=='undefined'&&docReady)out.documentationDays=docReportDates('').filter(d=>activeEntry({date:d})).length;
 return out;
}
function assistantActions(actions){return Array.isArray(actions)?[...new Set(actions.filter(a=>typeof a==='string'&&Object.hasOwn(assistantActionMap,a)))].slice(0,3):[]}
function assistantChatNavigate(id){
 if(!Object.hasOwn(assistantActionMap,id))return;
 closeDialog();const target=assistantActionMap[id][0];navigate(target);if(id==='planner')openTargetPlan();
}
function assistantAppendInline(node,text){
 const bits=String(text).split(/(\*\*[^*\n]{1,200}\*\*)/g);
 for(const bit of bits){if(bit.startsWith('**')&&bit.endsWith('**')&&bit.length>4){const b=document.createElement('strong');b.textContent=bit.slice(2,-2);node.append(b)}else node.append(document.createTextNode(bit))}
}
function assistantMarkdownTable(lines,i){
 const split=line=>line.trim().replace(/^\||\|$/g,'').split('|').map(x=>x.trim());
 if(i+1>=lines.length||!lines[i].includes('|')||!lines[i+1].includes('|'))return null;
 const headers=split(lines[i]),rules=split(lines[i+1]);
 if(headers.length<2||headers.length>8||rules.length!==headers.length||!rules.every(c=>/^:?-{3,}:?$/.test(c)))return null;
 const rows=[];let end=i+2;
 while(end<lines.length&&lines[end].includes('|')&&rows.length<25){const row=split(lines[end]);if(row.length!==headers.length)break;rows.push(row);end++}
 return {headers,rows,end};
}
function assistantFormatBody(body,content){
 const lines=String(content).split(/\r?\n/);let list=null;
 for(let i=0;i<lines.length;i++){
  const line=lines[i].trim();if(!line){list=null;continue}
  const t=assistantMarkdownTable(lines,i);
  if(t){list=null;const wrap=document.createElement('div');wrap.className='assistant-md-table-wrap';wrap.tabIndex=0;wrap.setAttribute('role','region');wrap.setAttribute('aria-label',assistantChatText('Answer table','Talaan ng sagot'));const table=document.createElement('table');table.className='assistant-md-table';
   const thead=document.createElement('thead'),hr=document.createElement('tr');for(const cell of t.headers){const th=document.createElement('th');th.scope='col';assistantAppendInline(th,cell);hr.append(th)}thead.append(hr);table.append(thead);
   const tbody=document.createElement('tbody');for(const row of t.rows){const tr=document.createElement('tr');for(const cell of row){const td=document.createElement('td');assistantAppendInline(td,cell);tr.append(td)}tbody.append(tr)}table.append(tbody);wrap.append(table);body.append(wrap);i=t.end-1;continue;
  }
  const heading=line.match(/^#{1,4}\s+(.+)/),bullet=line.match(/^[-•*]\s+(.+)/),ordered=line.match(/^\d+[.)]\s+(.+)/);
  if(heading){list=null;const h=document.createElement('h3');assistantAppendInline(h,heading[1]);body.append(h);continue}
  if(bullet||ordered){const name=ordered?'OL':'UL';if(!list||list.tagName!==name){list=document.createElement(name.toLowerCase());body.append(list)}const li=document.createElement('li');assistantAppendInline(li,(bullet||ordered)[1]);list.append(li)}
  else{list=null;const p=document.createElement('p');assistantAppendInline(p,line);body.append(p)}
 }
}
const DOCX_MIME='application/vnd.openxmlformats-officedocument.wordprocessingml.document';
function assistantPlainReply(content){return String(content).split(/\r?\n/).map(line=>line.replace(/^#{1,4}\s+/,'').replace(/\*\*([^*]+)\*\*/g,'$1')).join('\n')}
function assistantReplyCSV(content){
 const lines=assistantPlainReply(content).split('\n'),quote=v=>'"'+csvSafeText(v).replace(/"/g,'""')+'"';
 return '\ufeff'+['Response',...lines].map(quote).join('\r\n');
}
function assistantReplyDOCX(content){
 const esc=v=>String(v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g,'\uFFFD').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
 const para=v=>'<w:p><w:r><w:t xml:space="preserve">'+esc(v)+'</w:t></w:r></w:p>';
 const documentXml='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+assistantPlainReply(content).split('\n').map(para).join('')+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440"/></w:sectPr></w:body></w:document>';
 return xlsxZip([['[Content_Types].xml','<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'],['_rels/.rels','<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'],['word/document.xml',documentXml]]);
}
const OJT_REPLY_PPT_TEMPLATE=[["ppt/theme/theme1.xml", "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<a:theme xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\" name=\"Office Theme\"><a:themeElements><a:clrScheme name=\"Office\"><a:dk1><a:sysClr val=\"windowText\" lastClr=\"000000\"/></a:dk1><a:lt1><a:sysClr val=\"window\" lastClr=\"FFFFFF\"/></a:lt1><a:dk2><a:srgbClr val=\"1F497D\"/></a:dk2><a:lt2><a:srgbClr val=\"EEECE1\"/></a:lt2><a:accent1><a:srgbClr val=\"4F81BD\"/></a:accent1><a:accent2><a:srgbClr val=\"C0504D\"/></a:accent2><a:accent3><a:srgbClr val=\"9BBB59\"/></a:accent3><a:accent4><a:srgbClr val=\"8064A2\"/></a:accent4><a:accent5><a:srgbClr val=\"4BACC6\"/></a:accent5><a:accent6><a:srgbClr val=\"F79646\"/></a:accent6><a:hlink><a:srgbClr val=\"0000FF\"/></a:hlink><a:folHlink><a:srgbClr val=\"800080\"/></a:folHlink></a:clrScheme><a:fontScheme name=\"Office\"><a:majorFont><a:latin typeface=\"Calibri\"/><a:ea typeface=\"\"/><a:cs typeface=\"\"/><a:font script=\"Jpan\" typeface=\"ＭＳ Ｐゴシック\"/><a:font script=\"Hang\" typeface=\"맑은 고딕\"/><a:font script=\"Hans\" typeface=\"宋体\"/><a:font script=\"Hant\" typeface=\"新細明體\"/><a:font script=\"Arab\" typeface=\"Times New Roman\"/><a:font script=\"Hebr\" typeface=\"Times New Roman\"/><a:font script=\"Thai\" typeface=\"Angsana New\"/><a:font script=\"Ethi\" typeface=\"Nyala\"/><a:font script=\"Beng\" typeface=\"Vrinda\"/><a:font script=\"Gujr\" typeface=\"Shruti\"/><a:font script=\"Khmr\" typeface=\"MoolBoran\"/><a:font script=\"Knda\" typeface=\"Tunga\"/><a:font script=\"Guru\" typeface=\"Raavi\"/><a:font script=\"Cans\" typeface=\"Euphemia\"/><a:font script=\"Cher\" typeface=\"Plantagenet Cherokee\"/><a:font script=\"Yiii\" typeface=\"Microsoft Yi Baiti\"/><a:font script=\"Tibt\" typeface=\"Microsoft Himalaya\"/><a:font script=\"Thaa\" typeface=\"MV Boli\"/><a:font script=\"Deva\" typeface=\"Mangal\"/><a:font script=\"Telu\" typeface=\"Gautami\"/><a:font script=\"Taml\" typeface=\"Latha\"/><a:font script=\"Syrc\" typeface=\"Estrangelo Edessa\"/><a:font script=\"Orya\" typeface=\"Kalinga\"/><a:font script=\"Mlym\" typeface=\"Kartika\"/><a:font script=\"Laoo\" typeface=\"DokChampa\"/><a:font script=\"Sinh\" typeface=\"Iskoola Pota\"/><a:font script=\"Mong\" typeface=\"Mongolian Baiti\"/><a:font script=\"Viet\" typeface=\"Times New Roman\"/><a:font script=\"Uigh\" typeface=\"Microsoft Uighur\"/><a:font script=\"Geor\" typeface=\"Sylfaen\"/></a:majorFont><a:minorFont><a:latin typeface=\"Calibri\"/><a:ea typeface=\"\"/><a:cs typeface=\"\"/><a:font script=\"Jpan\" typeface=\"ＭＳ Ｐゴシック\"/><a:font script=\"Hang\" typeface=\"맑은 고딕\"/><a:font script=\"Hans\" typeface=\"宋体\"/><a:font script=\"Hant\" typeface=\"新細明體\"/><a:font script=\"Arab\" typeface=\"Arial\"/><a:font script=\"Hebr\" typeface=\"Arial\"/><a:font script=\"Thai\" typeface=\"Cordia New\"/><a:font script=\"Ethi\" typeface=\"Nyala\"/><a:font script=\"Beng\" typeface=\"Vrinda\"/><a:font script=\"Gujr\" typeface=\"Shruti\"/><a:font script=\"Khmr\" typeface=\"DaunPenh\"/><a:font script=\"Knda\" typeface=\"Tunga\"/><a:font script=\"Guru\" typeface=\"Raavi\"/><a:font script=\"Cans\" typeface=\"Euphemia\"/><a:font script=\"Cher\" typeface=\"Plantagenet Cherokee\"/><a:font script=\"Yiii\" typeface=\"Microsoft Yi Baiti\"/><a:font script=\"Tibt\" typeface=\"Microsoft Himalaya\"/><a:font script=\"Thaa\" typeface=\"MV Boli\"/><a:font script=\"Deva\" typeface=\"Mangal\"/><a:font script=\"Telu\" typeface=\"Gautami\"/><a:font script=\"Taml\" typeface=\"Latha\"/><a:font script=\"Syrc\" typeface=\"Estrangelo Edessa\"/><a:font script=\"Orya\" typeface=\"Kalinga\"/><a:font script=\"Mlym\" typeface=\"Kartika\"/><a:font script=\"Laoo\" typeface=\"DokChampa\"/><a:font script=\"Sinh\" typeface=\"Iskoola Pota\"/><a:font script=\"Mong\" typeface=\"Mongolian Baiti\"/><a:font script=\"Viet\" typeface=\"Arial\"/><a:font script=\"Uigh\" typeface=\"Microsoft Uighur\"/><a:font script=\"Geor\" typeface=\"Sylfaen\"/></a:minorFont></a:fontScheme><a:fmtScheme name=\"Office\"><a:fillStyleLst><a:solidFill><a:schemeClr val=\"phClr\"/></a:solidFill><a:gradFill rotWithShape=\"1\"><a:gsLst><a:gs pos=\"0\"><a:schemeClr val=\"phClr\"><a:tint val=\"50000\"/><a:satMod val=\"300000\"/></a:schemeClr></a:gs><a:gs pos=\"35000\"><a:schemeClr val=\"phClr\"><a:tint val=\"37000\"/><a:satMod val=\"300000\"/></a:schemeClr></a:gs><a:gs pos=\"100000\"><a:schemeClr val=\"phClr\"><a:tint val=\"15000\"/><a:satMod val=\"350000\"/></a:schemeClr></a:gs></a:gsLst><a:lin ang=\"16200000\" scaled=\"1\"/></a:gradFill><a:gradFill rotWithShape=\"1\"><a:gsLst><a:gs pos=\"0\"><a:schemeClr val=\"phClr\"><a:tint val=\"100000\"/><a:shade val=\"100000\"/><a:satMod val=\"130000\"/></a:schemeClr></a:gs><a:gs pos=\"100000\"><a:schemeClr val=\"phClr\"><a:tint val=\"50000\"/><a:shade val=\"100000\"/><a:satMod val=\"350000\"/></a:schemeClr></a:gs></a:gsLst><a:lin ang=\"16200000\" scaled=\"0\"/></a:gradFill></a:fillStyleLst><a:lnStyleLst><a:ln w=\"9525\" cap=\"flat\" cmpd=\"sng\" algn=\"ctr\"><a:solidFill><a:schemeClr val=\"phClr\"><a:shade val=\"95000\"/><a:satMod val=\"105000\"/></a:schemeClr></a:solidFill><a:prstDash val=\"solid\"/></a:ln><a:ln w=\"25400\" cap=\"flat\" cmpd=\"sng\" algn=\"ctr\"><a:solidFill><a:schemeClr val=\"phClr\"/></a:solidFill><a:prstDash val=\"solid\"/></a:ln><a:ln w=\"38100\" cap=\"flat\" cmpd=\"sng\" algn=\"ctr\"><a:solidFill><a:schemeClr val=\"phClr\"/></a:solidFill><a:prstDash val=\"solid\"/></a:ln></a:lnStyleLst><a:effectStyleLst><a:effectStyle><a:effectLst><a:outerShdw blurRad=\"40000\" dist=\"20000\" dir=\"5400000\" rotWithShape=\"0\"><a:srgbClr val=\"000000\"><a:alpha val=\"38000\"/></a:srgbClr></a:outerShdw></a:effectLst></a:effectStyle><a:effectStyle><a:effectLst><a:outerShdw blurRad=\"40000\" dist=\"23000\" dir=\"5400000\" rotWithShape=\"0\"><a:srgbClr val=\"000000\"><a:alpha val=\"35000\"/></a:srgbClr></a:outerShdw></a:effectLst></a:effectStyle><a:effectStyle><a:effectLst><a:outerShdw blurRad=\"40000\" dist=\"23000\" dir=\"5400000\" rotWithShape=\"0\"><a:srgbClr val=\"000000\"><a:alpha val=\"35000\"/></a:srgbClr></a:outerShdw></a:effectLst><a:scene3d><a:camera prst=\"orthographicFront\"><a:rot lat=\"0\" lon=\"0\" rev=\"0\"/></a:camera><a:lightRig rig=\"threePt\" dir=\"t\"><a:rot lat=\"0\" lon=\"0\" rev=\"1200000\"/></a:lightRig></a:scene3d><a:sp3d><a:bevelT w=\"63500\" h=\"25400\"/></a:sp3d></a:effectStyle></a:effectStyleLst><a:bgFillStyleLst><a:solidFill><a:schemeClr val=\"phClr\"/></a:solidFill><a:gradFill rotWithShape=\"1\"><a:gsLst><a:gs pos=\"0\"><a:schemeClr val=\"phClr\"><a:tint val=\"40000\"/><a:satMod val=\"350000\"/></a:schemeClr></a:gs><a:gs pos=\"40000\"><a:schemeClr val=\"phClr\"><a:tint val=\"45000\"/><a:shade val=\"99000\"/><a:satMod val=\"350000\"/></a:schemeClr></a:gs><a:gs pos=\"100000\"><a:schemeClr val=\"phClr\"><a:shade val=\"20000\"/><a:satMod val=\"255000\"/></a:schemeClr></a:gs></a:gsLst><a:path path=\"circle\"><a:fillToRect l=\"50000\" t=\"-80000\" r=\"50000\" b=\"180000\"/></a:path></a:gradFill><a:gradFill rotWithShape=\"1\"><a:gsLst><a:gs pos=\"0\"><a:schemeClr val=\"phClr\"><a:tint val=\"80000\"/><a:satMod val=\"300000\"/></a:schemeClr></a:gs><a:gs pos=\"100000\"><a:schemeClr val=\"phClr\"><a:shade val=\"30000\"/><a:satMod val=\"200000\"/></a:schemeClr></a:gs></a:gsLst><a:path path=\"circle\"><a:fillToRect l=\"50000\" t=\"50000\" r=\"50000\" b=\"50000\"/></a:path></a:gradFill></a:bgFillStyleLst></a:fmtScheme></a:themeElements><a:objectDefaults><a:spDef><a:spPr/><a:bodyPr/><a:lstStyle/><a:style><a:lnRef idx=\"1\"><a:schemeClr val=\"accent1\"/></a:lnRef><a:fillRef idx=\"3\"><a:schemeClr val=\"accent1\"/></a:fillRef><a:effectRef idx=\"2\"><a:schemeClr val=\"accent1\"/></a:effectRef><a:fontRef idx=\"minor\"><a:schemeClr val=\"lt1\"/></a:fontRef></a:style></a:spDef><a:lnDef><a:spPr/><a:bodyPr/><a:lstStyle/><a:style><a:lnRef idx=\"2\"><a:schemeClr val=\"accent1\"/></a:lnRef><a:fillRef idx=\"0\"><a:schemeClr val=\"accent1\"/></a:fillRef><a:effectRef idx=\"1\"><a:schemeClr val=\"accent1\"/></a:effectRef><a:fontRef idx=\"minor\"><a:schemeClr val=\"tx1\"/></a:fontRef></a:style></a:lnDef></a:objectDefaults><a:extraClrSchemeLst/></a:theme>"], ["ppt/slideMasters/slideMaster1.xml", "<?xml version='1.0' encoding='UTF-8' standalone='yes'?>\n<p:sldMaster xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\" xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\" xmlns:p=\"http://schemas.openxmlformats.org/presentationml/2006/main\"><p:cSld><p:bg><p:bgRef idx=\"1001\"><a:schemeClr val=\"bg1\"/></p:bgRef></p:bg><p:spTree><p:nvGrpSpPr><p:cNvPr id=\"1\" name=\"\"/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x=\"0\" y=\"0\"/><a:ext cx=\"0\" cy=\"0\"/><a:chOff x=\"0\" y=\"0\"/><a:chExt cx=\"0\" cy=\"0\"/></a:xfrm></p:grpSpPr><p:sp><p:nvSpPr><p:cNvPr id=\"2\" name=\"Title Placeholder 1\"/><p:cNvSpPr><a:spLocks noGrp=\"1\"/></p:cNvSpPr><p:nvPr><p:ph type=\"title\"/></p:nvPr></p:nvSpPr><p:spPr><a:xfrm><a:off x=\"457200\" y=\"274638\"/><a:ext cx=\"8229600\" cy=\"1143000\"/></a:xfrm><a:prstGeom prst=\"rect\"><a:avLst/></a:prstGeom></p:spPr><p:txBody><a:bodyPr vert=\"horz\" lIns=\"91440\" tIns=\"45720\" rIns=\"91440\" bIns=\"45720\" rtlCol=\"0\" anchor=\"ctr\"><a:normAutofit/></a:bodyPr><a:lstStyle/><a:p><a:r><a:rPr lang=\"en-US\" smtClean=\"0\"/><a:t>Click to edit Master title style</a:t></a:r><a:endParaRPr lang=\"en-US\"/></a:p></p:txBody></p:sp><p:sp><p:nvSpPr><p:cNvPr id=\"3\" name=\"Text Placeholder 2\"/><p:cNvSpPr><a:spLocks noGrp=\"1\"/></p:cNvSpPr><p:nvPr><p:ph type=\"body\" idx=\"1\"/></p:nvPr></p:nvSpPr><p:spPr><a:xfrm><a:off x=\"457200\" y=\"1600200\"/><a:ext cx=\"8229600\" cy=\"4525963\"/></a:xfrm><a:prstGeom prst=\"rect\"><a:avLst/></a:prstGeom></p:spPr><p:txBody><a:bodyPr vert=\"horz\" lIns=\"91440\" tIns=\"45720\" rIns=\"91440\" bIns=\"45720\" rtlCol=\"0\"><a:normAutofit/></a:bodyPr><a:lstStyle/><a:p><a:pPr lvl=\"0\"/><a:r><a:rPr lang=\"en-US\" smtClean=\"0\"/><a:t>Click to edit Master text styles</a:t></a:r></a:p><a:p><a:pPr lvl=\"1\"/><a:r><a:rPr lang=\"en-US\" smtClean=\"0\"/><a:t>Second level</a:t></a:r></a:p><a:p><a:pPr lvl=\"2\"/><a:r><a:rPr lang=\"en-US\" smtClean=\"0\"/><a:t>Third level</a:t></a:r></a:p><a:p><a:pPr lvl=\"3\"/><a:r><a:rPr lang=\"en-US\" smtClean=\"0\"/><a:t>Fourth level</a:t></a:r></a:p><a:p><a:pPr lvl=\"4\"/><a:r><a:rPr lang=\"en-US\" smtClean=\"0\"/><a:t>Fifth level</a:t></a:r><a:endParaRPr lang=\"en-US\"/></a:p></p:txBody></p:sp><p:sp><p:nvSpPr><p:cNvPr id=\"4\" name=\"Date Placeholder 3\"/><p:cNvSpPr><a:spLocks noGrp=\"1\"/></p:cNvSpPr><p:nvPr><p:ph type=\"dt\" sz=\"half\" idx=\"2\"/></p:nvPr></p:nvSpPr><p:spPr><a:xfrm><a:off x=\"457200\" y=\"6356350\"/><a:ext cx=\"2133600\" cy=\"365125\"/></a:xfrm><a:prstGeom prst=\"rect\"><a:avLst/></a:prstGeom></p:spPr><p:txBody><a:bodyPr vert=\"horz\" lIns=\"91440\" tIns=\"45720\" rIns=\"91440\" bIns=\"45720\" rtlCol=\"0\" anchor=\"ctr\"/><a:lstStyle><a:lvl1pPr algn=\"l\"><a:defRPr sz=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"><a:tint val=\"75000\"/></a:schemeClr></a:solidFill></a:defRPr></a:lvl1pPr></a:lstStyle><a:p><a:fld id=\"{5BCAD085-E8A6-8845-BD4E-CB4CCA059FC4}\" type=\"datetimeFigureOut\"><a:rPr lang=\"en-US\" smtClean=\"0\"/><a:t>1/27/13</a:t></a:fld><a:endParaRPr lang=\"en-US\"/></a:p></p:txBody></p:sp><p:sp><p:nvSpPr><p:cNvPr id=\"5\" name=\"Footer Placeholder 4\"/><p:cNvSpPr><a:spLocks noGrp=\"1\"/></p:cNvSpPr><p:nvPr><p:ph type=\"ftr\" sz=\"quarter\" idx=\"3\"/></p:nvPr></p:nvSpPr><p:spPr><a:xfrm><a:off x=\"3124200\" y=\"6356350\"/><a:ext cx=\"2895600\" cy=\"365125\"/></a:xfrm><a:prstGeom prst=\"rect\"><a:avLst/></a:prstGeom></p:spPr><p:txBody><a:bodyPr vert=\"horz\" lIns=\"91440\" tIns=\"45720\" rIns=\"91440\" bIns=\"45720\" rtlCol=\"0\" anchor=\"ctr\"/><a:lstStyle><a:lvl1pPr algn=\"ctr\"><a:defRPr sz=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"><a:tint val=\"75000\"/></a:schemeClr></a:solidFill></a:defRPr></a:lvl1pPr></a:lstStyle><a:p><a:endParaRPr lang=\"en-US\"/></a:p></p:txBody></p:sp><p:sp><p:nvSpPr><p:cNvPr id=\"6\" name=\"Slide Number Placeholder 5\"/><p:cNvSpPr><a:spLocks noGrp=\"1\"/></p:cNvSpPr><p:nvPr><p:ph type=\"sldNum\" sz=\"quarter\" idx=\"4\"/></p:nvPr></p:nvSpPr><p:spPr><a:xfrm><a:off x=\"6553200\" y=\"6356350\"/><a:ext cx=\"2133600\" cy=\"365125\"/></a:xfrm><a:prstGeom prst=\"rect\"><a:avLst/></a:prstGeom></p:spPr><p:txBody><a:bodyPr vert=\"horz\" lIns=\"91440\" tIns=\"45720\" rIns=\"91440\" bIns=\"45720\" rtlCol=\"0\" anchor=\"ctr\"/><a:lstStyle><a:lvl1pPr algn=\"r\"><a:defRPr sz=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"><a:tint val=\"75000\"/></a:schemeClr></a:solidFill></a:defRPr></a:lvl1pPr></a:lstStyle><a:p><a:fld id=\"{C1FF6DA9-008F-8B48-92A6-B652298478BF}\" type=\"slidenum\"><a:rPr lang=\"en-US\" smtClean=\"0\"/><a:t>‹#›</a:t></a:fld><a:endParaRPr lang=\"en-US\"/></a:p></p:txBody></p:sp></p:spTree><p:extLst><p:ext uri=\"{BB962C8B-B14F-4D97-AF65-F5344CB8AC3E}\"><p14:creationId xmlns:p14=\"http://schemas.microsoft.com/office/powerpoint/2010/main\" val=\"2209977519\"/></p:ext></p:extLst></p:cSld><p:clrMap bg1=\"lt1\" tx1=\"dk1\" bg2=\"lt2\" tx2=\"dk2\" accent1=\"accent1\" accent2=\"accent2\" accent3=\"accent3\" accent4=\"accent4\" accent5=\"accent5\" accent6=\"accent6\" hlink=\"hlink\" folHlink=\"folHlink\"/><p:sldLayoutIdLst><p:sldLayoutId id=\"2147483655\" r:id=\"rId7\"/></p:sldLayoutIdLst><p:txStyles><p:titleStyle><a:lvl1pPr algn=\"ctr\" defTabSz=\"457200\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:spcBef><a:spcPct val=\"0\"/></a:spcBef><a:buNone/><a:defRPr sz=\"4400\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mj-lt\"/><a:ea typeface=\"+mj-ea\"/><a:cs typeface=\"+mj-cs\"/></a:defRPr></a:lvl1pPr></p:titleStyle><p:bodyStyle><a:lvl1pPr marL=\"342900\" indent=\"-342900\" algn=\"l\" defTabSz=\"457200\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:spcBef><a:spcPct val=\"20000\"/></a:spcBef><a:buFont typeface=\"Arial\"/><a:buChar char=\"•\"/><a:defRPr sz=\"3200\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl1pPr><a:lvl2pPr marL=\"742950\" indent=\"-285750\" algn=\"l\" defTabSz=\"457200\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:spcBef><a:spcPct val=\"20000\"/></a:spcBef><a:buFont typeface=\"Arial\"/><a:buChar char=\"–\"/><a:defRPr sz=\"2800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl2pPr><a:lvl3pPr marL=\"1143000\" indent=\"-228600\" algn=\"l\" defTabSz=\"457200\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:spcBef><a:spcPct val=\"20000\"/></a:spcBef><a:buFont typeface=\"Arial\"/><a:buChar char=\"•\"/><a:defRPr sz=\"2400\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl3pPr><a:lvl4pPr marL=\"1600200\" indent=\"-228600\" algn=\"l\" defTabSz=\"457200\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:spcBef><a:spcPct val=\"20000\"/></a:spcBef><a:buFont typeface=\"Arial\"/><a:buChar char=\"–\"/><a:defRPr sz=\"2000\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl4pPr><a:lvl5pPr marL=\"2057400\" indent=\"-228600\" algn=\"l\" defTabSz=\"457200\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:spcBef><a:spcPct val=\"20000\"/></a:spcBef><a:buFont typeface=\"Arial\"/><a:buChar char=\"»\"/><a:defRPr sz=\"2000\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl5pPr><a:lvl6pPr marL=\"2514600\" indent=\"-228600\" algn=\"l\" defTabSz=\"457200\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:spcBef><a:spcPct val=\"20000\"/></a:spcBef><a:buFont typeface=\"Arial\"/><a:buChar char=\"•\"/><a:defRPr sz=\"2000\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl6pPr><a:lvl7pPr marL=\"2971800\" indent=\"-228600\" algn=\"l\" defTabSz=\"457200\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:spcBef><a:spcPct val=\"20000\"/></a:spcBef><a:buFont typeface=\"Arial\"/><a:buChar char=\"•\"/><a:defRPr sz=\"2000\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl7pPr><a:lvl8pPr marL=\"3429000\" indent=\"-228600\" algn=\"l\" defTabSz=\"457200\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:spcBef><a:spcPct val=\"20000\"/></a:spcBef><a:buFont typeface=\"Arial\"/><a:buChar char=\"•\"/><a:defRPr sz=\"2000\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl8pPr><a:lvl9pPr marL=\"3886200\" indent=\"-228600\" algn=\"l\" defTabSz=\"457200\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:spcBef><a:spcPct val=\"20000\"/></a:spcBef><a:buFont typeface=\"Arial\"/><a:buChar char=\"•\"/><a:defRPr sz=\"2000\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl9pPr></p:bodyStyle><p:otherStyle><a:defPPr><a:defRPr lang=\"en-US\"/></a:defPPr><a:lvl1pPr marL=\"0\" algn=\"l\" defTabSz=\"457200\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:defRPr sz=\"1800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl1pPr><a:lvl2pPr marL=\"457200\" algn=\"l\" defTabSz=\"457200\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:defRPr sz=\"1800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl2pPr><a:lvl3pPr marL=\"914400\" algn=\"l\" defTabSz=\"457200\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:defRPr sz=\"1800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl3pPr><a:lvl4pPr marL=\"1371600\" algn=\"l\" defTabSz=\"457200\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:defRPr sz=\"1800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl4pPr><a:lvl5pPr marL=\"1828800\" algn=\"l\" defTabSz=\"457200\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:defRPr sz=\"1800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl5pPr><a:lvl6pPr marL=\"2286000\" algn=\"l\" defTabSz=\"457200\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:defRPr sz=\"1800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl6pPr><a:lvl7pPr marL=\"2743200\" algn=\"l\" defTabSz=\"457200\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:defRPr sz=\"1800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl7pPr><a:lvl8pPr marL=\"3200400\" algn=\"l\" defTabSz=\"457200\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:defRPr sz=\"1800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl8pPr><a:lvl9pPr marL=\"3657600\" algn=\"l\" defTabSz=\"457200\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:defRPr sz=\"1800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl9pPr></p:otherStyle></p:txStyles></p:sldMaster>"], ["ppt/slideMasters/_rels/slideMaster1.xml.rels", "<?xml version='1.0' encoding='UTF-8' standalone='yes'?>\n<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\"><Relationship Id=\"rId7\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout\" Target=\"../slideLayouts/slideLayout7.xml\"/><Relationship Id=\"rId12\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme\" Target=\"../theme/theme1.xml\"/></Relationships>"], ["ppt/slideLayouts/slideLayout7.xml", "<?xml version='1.0' encoding='UTF-8' standalone='yes'?>\n<p:sldLayout xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\" xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\" xmlns:p=\"http://schemas.openxmlformats.org/presentationml/2006/main\" type=\"blank\" preserve=\"1\"><p:cSld name=\"Blank\"><p:spTree><p:nvGrpSpPr><p:cNvPr id=\"1\" name=\"\"/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x=\"0\" y=\"0\"/><a:ext cx=\"0\" cy=\"0\"/><a:chOff x=\"0\" y=\"0\"/><a:chExt cx=\"0\" cy=\"0\"/></a:xfrm></p:grpSpPr><p:sp><p:nvSpPr><p:cNvPr id=\"2\" name=\"Date Placeholder 1\"/><p:cNvSpPr><a:spLocks noGrp=\"1\"/></p:cNvSpPr><p:nvPr><p:ph type=\"dt\" sz=\"half\" idx=\"10\"/></p:nvPr></p:nvSpPr><p:spPr/><p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:fld id=\"{5BCAD085-E8A6-8845-BD4E-CB4CCA059FC4}\" type=\"datetimeFigureOut\"><a:rPr lang=\"en-US\" smtClean=\"0\"/><a:t>1/27/13</a:t></a:fld><a:endParaRPr lang=\"en-US\"/></a:p></p:txBody></p:sp><p:sp><p:nvSpPr><p:cNvPr id=\"3\" name=\"Footer Placeholder 2\"/><p:cNvSpPr><a:spLocks noGrp=\"1\"/></p:cNvSpPr><p:nvPr><p:ph type=\"ftr\" sz=\"quarter\" idx=\"11\"/></p:nvPr></p:nvSpPr><p:spPr/><p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:endParaRPr lang=\"en-US\"/></a:p></p:txBody></p:sp><p:sp><p:nvSpPr><p:cNvPr id=\"4\" name=\"Slide Number Placeholder 3\"/><p:cNvSpPr><a:spLocks noGrp=\"1\"/></p:cNvSpPr><p:nvPr><p:ph type=\"sldNum\" sz=\"quarter\" idx=\"12\"/></p:nvPr></p:nvSpPr><p:spPr/><p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:fld id=\"{C1FF6DA9-008F-8B48-92A6-B652298478BF}\" type=\"slidenum\"><a:rPr lang=\"en-US\" smtClean=\"0\"/><a:t>‹#›</a:t></a:fld><a:endParaRPr lang=\"en-US\"/></a:p></p:txBody></p:sp></p:spTree><p:extLst><p:ext uri=\"{BB962C8B-B14F-4D97-AF65-F5344CB8AC3E}\"><p14:creationId xmlns:p14=\"http://schemas.microsoft.com/office/powerpoint/2010/main\" val=\"1212999818\"/></p:ext></p:extLst></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>"], ["ppt/slideLayouts/_rels/slideLayout7.xml.rels", "<?xml version='1.0' encoding='UTF-8' standalone='yes'?>\n<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\"><Relationship Id=\"rId1\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster\" Target=\"../slideMasters/slideMaster1.xml\"/></Relationships>"]];
const PDF_MIME='application/pdf',PPTX_MIME='application/vnd.openxmlformats-officedocument.presentationml.presentation';
function assistantExportText(content){const text=assistantPlainReply(content);if(text.length>30000)throw Error('Reply is too large. Export smaller portions.');return text}
function assistantReplyXLSX(content){
 const text=assistantExportText(content),lines=text.split('\n'),sheets=[];
 const row=(values,styles=4,height=18)=>({values,styles,height});
 const rows=[row(['AI reply'],3,24),...lines.map(v=>row([v],9,Math.min(409,Math.max(18,Math.ceil(v.length/90)*14))))];
 sheets.push({name:'Reply',xml:xlsxSheet(rows,[95],{header:1})});
 // Keep all original text on Reply; add structured markdown tables without interpreting formulas.
 for(let i=0;i<lines.length&&sheets.length<10;i++){const table=assistantMarkdownTable(lines,i);if(!table)continue;const tableRows=[row(table.headers,3,26),...table.rows.map(v=>row(v,9,Math.min(409,Math.max(22,Math.ceil(Math.max(...v.map(x=>x.length))/26)*15))))];sheets.push({name:'Table '+sheets.length,xml:xlsxSheet(tableRows,table.headers.map(()=>28),{header:1,landscape:true})});i=table.end-1}
 const rels=items=>XML_DECL+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+items.map(([id,type,target])=>'<Relationship Id="'+id+'" Type="'+XLSX_REL+'/'+type+'" Target="'+target+'"/>').join('')+'</Relationships>';
 const types=XML_DECL+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'+sheets.map((_,i)=>'<Override PartName="/xl/worksheets/sheet'+(i+1)+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>').join('')+'</Types>';
 const book=XML_DECL+'<workbook xmlns="'+XLSX_NS+'" xmlns:r="'+XLSX_REL+'"><sheets>'+sheets.map((s,i)=>'<sheet name="'+xlsxXml(s.name)+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>').join('')+'</sheets></workbook>';
 return xlsxZip([['[Content_Types].xml',types],['_rels/.rels',rels([['rId1','officeDocument','xl/workbook.xml']])],['xl/workbook.xml',book],['xl/_rels/workbook.xml.rels',rels([...sheets.map((_,i)=>['rId'+(i+1),'worksheet','worksheets/sheet'+(i+1)+'.xml']),['rIdStyles','styles','styles.xml']])],['xl/styles.xml',xlsxStyles()],...sheets.map((s,i)=>['xl/worksheets/sheet'+(i+1)+'.xml',s.xml])]);
}
// Split by measured text widths: no HTML, code, links, or remote resources are executed.
function assistantWrappedLines(text,ctx,width){
 const output=[];for(const paragraph of text.split('\n')){if(!paragraph){output.push('');continue}let line='';for(const char of Array.from(paragraph)){const next=line+char;if(line&&ctx.measureText(next).width>width){let space=line.lastIndexOf(' ');if(space>Math.floor(line.length/2)){output.push(line.slice(0,space));line=line.slice(space+1)+char}else{output.push(line);line=char}}else line=next;}output.push(line)}return output;
}
async function assistantReplyPDF(content){
 const text=assistantExportText(content),W=595,H=842,scale=2,canvas=document.createElement('canvas');canvas.width=W*scale;canvas.height=H*scale;const ctx=canvas.getContext('2d');ctx.scale(scale,scale);ctx.font='11px sans-serif';const lines=assistantWrappedLines(text,ctx,W-96),pages=[];const count=Math.max(1,Math.ceil(lines.length/41));
 try{for(let i=0;i<count;i++){ctx.fillStyle='#ffffff';ctx.fillRect(0,0,W,H);ctx.fillStyle='#173352';ctx.font='bold 19px sans-serif';ctx.fillText('Tanaw AI Assistant',48,53);ctx.font='10px sans-serif';ctx.fillStyle='#52657a';ctx.fillText('AI reply • Review before use',48,72);ctx.fillRect(48,83,W-96,1);ctx.fillStyle='#172b46';ctx.font='11px sans-serif';lines.slice(i*41,(i+1)*41).forEach((line,j)=>ctx.fillText(line,48,106+j*16));ctx.fillStyle='#52657a';ctx.font='10px sans-serif';ctx.fillText('Page '+(i+1)+' / '+count,48,805);const blob=await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('Unable to create PDF page')),'image/jpeg',.9));pages.push(new Uint8Array(await blob.arrayBuffer()));}}
 finally{canvas.width=1;canvas.height=1}
 const enc=new TextEncoder(),parts=[],offsets=[0];let offset=0;const put=v=>{const b=typeof v==='string'?enc.encode(v):v;parts.push(b);offset+=b.byteLength};const obj=(id,body)=>{offsets[id]=offset;put(id+' 0 obj\n');for(const p of Array.isArray(body)?body:[body])put(p);put('\nendobj\n')};const ids=pages.map((_,i)=>3+i*3);put('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Kids ['+ids.map(i=>i+' 0 R').join(' ')+'] /Count '+pages.length+' >>');
 for(let i=0;i<pages.length;i++){const id=ids[i],img=pages[i],body='q\n595 0 0 842 0 0 cm\n/Im0 Do\nQ\n';obj(id,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 '+(id+1)+' 0 R >> >> /Contents '+(id+2)+' 0 R >>');obj(id+1,['<< /Type /XObject /Subtype /Image /Width '+W*scale+' /Height '+H*scale+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+img.byteLength+' >>\nstream\n',img,'\nendstream']);obj(id+2,'<< /Length '+enc.encode(body).byteLength+' >>\nstream\n'+body+'endstream')}
 const xref=offset;put('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');for(let i=1;i<offsets.length;i++)put(String(offsets[i]).padStart(10,'0')+' 00000 n \n');put('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');if(offset>16*1024*1024)throw Error('PDF is too large. Export smaller portions.');return new Uint8Array(await new Blob(parts,{type:PDF_MIME}).arrayBuffer());
}
function assistantReplyPPTX(content){
 const text=assistantExportText(content),canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');ctx.font='20px sans-serif';const lines=assistantWrappedLines(text,ctx,700);canvas.width=1;canvas.height=1;const slideCount=Math.max(1,Math.ceil(lines.length/12));const ns='http://schemas.openxmlformats.org/presentationml/2006/main',an='http://schemas.openxmlformats.org/drawingml/2006/main',rel=XLSX_REL,pct='application/vnd.openxmlformats-officedocument.presentationml.';
 const rels=items=>XML_DECL+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+items.map(([id,type,target])=>'<Relationship Id="'+id+'" Type="'+rel+'/'+type+'" Target="'+target+'"/>').join('')+'</Relationships>';
 const types=XML_DECL+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/ppt/presentation.xml" ContentType="'+pct+'presentation.main+xml"/><Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="'+pct+'slideMaster+xml"/><Override PartName="/ppt/slideLayouts/slideLayout7.xml" ContentType="'+pct+'slideLayout+xml"/><Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>'+Array.from({length:slideCount},(_,i)=>'<Override PartName="/ppt/slides/slide'+(i+1)+'.xml" ContentType="'+pct+'slide+xml"/>').join('')+'</Types>';
 const presentation=XML_DECL+'<p:presentation xmlns:p="'+ns+'" xmlns:a="'+an+'" xmlns:r="'+rel+'"><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rIdMaster"/></p:sldMasterIdLst><p:sldIdLst>'+Array.from({length:slideCount},(_,i)=>'<p:sldId id="'+(256+i)+'" r:id="rId'+(i+1)+'"/>').join('')+'</p:sldIdLst><p:sldSz cx="12192000" cy="6858000"/><p:notesSz cx="6858000" cy="9144000"/></p:presentation>';
 const safeXMLText=v=>String(v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g,'\uFFFD').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
 const shape=(id,name,x,y,w,h,paras,size,color,bold=false)=>'<p:sp><p:nvSpPr><p:cNvPr id="'+id+'" name="'+name+'"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm><a:off x="'+x+'" y="'+y+'"/><a:ext cx="'+w+'" cy="'+h+'"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:noFill/><a:ln><a:noFill/></a:ln></p:spPr><p:txBody><a:bodyPr wrap="square" lIns="0" tIns="0" rIns="0" bIns="0"/><a:lstStyle/>'+paras.map(v=>'<a:p><a:r><a:rPr lang="en-PH" sz="'+size+'" b="'+(bold?1:0)+'"><a:solidFill><a:srgbClr val="'+color+'"/></a:solidFill><a:latin typeface="Arial"/></a:rPr><a:t xml:space="preserve">'+safeXMLText(v)+'</a:t></a:r><a:endParaRPr lang="en-PH" sz="'+size+'"/></a:p>').join('')+'</p:txBody></p:sp>';
 const fileList=[['[Content_Types].xml',types],['_rels/.rels',rels([['rId1','officeDocument','ppt/presentation.xml']])],['ppt/presentation.xml',presentation],['ppt/_rels/presentation.xml.rels',rels([['rIdMaster','slideMaster','slideMasters/slideMaster1.xml'],...Array.from({length:slideCount},(_,i)=>['rId'+(i+1),'slide','slides/slide'+(i+1)+'.xml'])])],...OJT_REPLY_PPT_TEMPLATE];
 for(let i=0;i<slideCount;i++){const title='Tanaw AI Assistant • Reply '+(i+1)+'/'+slideCount,body=lines.slice(i*12,(i+1)*12),slide=XML_DECL+'<p:sld xmlns:p="'+ns+'" xmlns:a="'+an+'" xmlns:r="'+rel+'"><p:cSld><p:bg><p:bgPr><a:solidFill><a:srgbClr val="FFFFFF"/></a:solidFill><a:effectLst/></p:bgPr></p:bg><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>'+shape(2,'Title',550000,350000,11100000,700000,[title],2400,'173352',true)+shape(3,'Reply text',550000,1250000,11100000,4700000,body,1700,'172B46')+shape(4,'Footer',550000,6250000,11100000,350000,['AI-generated draft • Review before use'],1000,'52657A')+'</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sld>';fileList.push(['ppt/slides/slide'+(i+1)+'.xml',slide],['ppt/slides/_rels/slide'+(i+1)+'.xml.rels',rels([['rId1','slideLayout','../slideLayouts/slideLayout7.xml']])]);}
 return xlsxZip(fileList)
}

// Only explicit file requests create an actual downloadable file. Nothing is generated or downloaded merely by opening chat.
function assistantRequestedFormat(question){
 const q=String(question||'').trim().toLowerCase();
 if(!/\b(?:create|make|generate|export|download|save|convert|prepare|write|give|provide|produce|gawa|gawan|gumawa|i[- ]?save|i[- ]?download|i[- ]?export|i[- ]?convert|ihanda|isulat)\b/.test(q))return '';
 const formats=[['docx',/\b(?:docx|word(?: file| document)?|ms word)\b/],['pdf',/\bpdf\b/],['xlsx',/\b(?:xlsx|excel|exel|spreadsheet)\b/],['pptx',/\b(?:pptx|powerpoint|presentation|slides)\b/],['txt',/\b(?:txt|text file|plain text file)\b/],['csv',/\bcsv\b/]];
 if(/\b(?:how (?:do|can|to)|paano|what (?:is|are)|why|bakit|where|saan|difference|compare)\b/.test(q))return '';
 const hits=formats.filter(([,re])=>re.test(q));
 return hits.length===1?hits[0][0]:'';
}
function assistantFileReplyAllowed(answer){return !/^(?:sorry\b|i (?:cannot|can['’]t|am unable)|i can only|i(?:'|’)m sorry|please (?:provide|share|clarify|specify|tell|choose)|this (?:assistant|request) (?:is|can)|paumanhin|hindi (?:ko|ako)|magbigay muna)/i.test(String(answer||'').trim())}
function assistantReplyFile(format,content){return {format,name:'OJT_AI_'+today()+'.'+format,content}}
function assistantReplyDownloads(form,m){
 const file=m.file;if(!file||!file.format||!file.name)return null;
 const formats={docx:['Word (.docx)',DOCX_MIME,assistantReplyDOCX],pdf:['PDF (.pdf · visual)',PDF_MIME,assistantReplyPDF],xlsx:['Excel (.xlsx)',XLSX_MIME,assistantReplyXLSX],pptx:['PowerPoint (.pptx)',PPTX_MIME,assistantReplyPPTX],txt:['Text (.txt)','text/plain',assistantExportText],csv:['CSV (.csv)','text/csv',assistantReplyCSV]};
 const info=formats[file.format];if(!info)return null;
 const [label,mime,create]=info,card=document.createElement('section');card.className='assistant-output-file';
 const btn=document.createElement('button');btn.type='button';btn.dataset.assistantDownload=file.format;btn.className='assistant-output-download';btn.setAttribute('aria-label',assistantChatText('Download '+file.name,'I-download ang '+file.name));
 const icon=document.createElement('span');icon.className='assistant-output-icon';icon.innerHTML=ico('file');
 const copy=document.createElement('span');copy.className='assistant-output-copy';const title=document.createElement('strong'),sub=document.createElement('small');title.textContent=file.name;sub.textContent=label;copy.append(title,sub);const download=document.createElement('span');download.innerHTML=ico('download');download.setAttribute('aria-hidden','true');btn.append(icon,copy,download);card.append(btn);
 btn.addEventListener('click',async()=>{if(btn.disabled)return;btn.disabled=true;try{let payload;if(file.format==='xlsx'&&file.table)payload=makeAttendanceWorkbook(file.table.records,file.table.period);else if(file.format==='xlsx'&&file.rows&&typeof assistantRecordXLSX==='function')payload=assistantRecordXLSX(file.rows,file.name);else if(file.format==='csv'&&file.rows&&typeof assistantRecordCSV==='function')payload=assistantRecordCSV(file.rows);else payload=await create(file.content);dl(file.name,payload,mime);assistantChatStatus(form,'')}catch(e){assistantChatStatus(form,assistantChatText('Unable to export this file. Try a smaller date range or shorter text.','Hindi ma-export ang file. Subukan ang mas maliit na saklaw o mas maikling text.'))}finally{btn.disabled=false}});
 return card;
}
function assistantRenderAttachedMessage(body,meta){
 const t=assistantChatText,q=document.createElement('p');q.textContent=meta.question||t('Attachment','Attachment');body.append(q);
 const card=document.createElement('details');card.className='assistant-shared-attachment';
 const summary=document.createElement('summary'),symbol=document.createElement('span'),copy=document.createElement('span'),name=document.createElement('strong'),count=document.createElement('small');
 symbol.className='assistant-shared-icon';symbol.innerHTML=ico(meta.kind==='photo'?'image':'file');name.textContent=meta.name||t('Attachment','Attachment');count.textContent=meta.excerpt.length.toLocaleString()+' '+t('characters sent','character na ipinadala')+(meta.partial?' · '+t('excerpt','bahagi'):'');copy.append(name,count);const chevron=document.createElement('span');chevron.className='assistant-shared-chevron';chevron.innerHTML=ico('chevron');chevron.setAttribute('aria-hidden','true');summary.setAttribute('aria-label',t('View sent attachment text','Tingnan ang ipinadalang attachment text'));summary.append(symbol,copy,chevron);card.append(summary);
 const detail=document.createElement('p');detail.className='assistant-shared-excerpt';detail.textContent=meta.excerpt;card.append(detail);body.append(card);
}
function assistantChatRender(form,pending='',pendingAttachment=null){
 assistantProgressRender(form);
 const list=form.querySelector('.assistant-chat-messages');list.replaceChildren();
 for(const m of assistantChat.messages.concat(pending?[{role:'user',content:pending,attachment:pendingAttachment}]:[])){
  const row=document.createElement('div');row.className='assistant-chat-row '+(m.role==='user'?'from-user':'from-assistant');
  if(m.role==='assistant'){const avatar=document.createElement('span');avatar.className='assistant-message-avatar';avatar.innerHTML=assistantGlyph();row.append(avatar)}
  const bubble=document.createElement('div');bubble.className='assistant-chat-bubble '+(m.role==='user'?'from-user':'from-assistant');
  const label=document.createElement('small');label.textContent=m.role==='user'?assistantChatText('You','Ikaw'):m.local?assistantChatText('On-device insight','Lokal na gabay'):'Tanaw AI Assistant';
  const body=document.createElement('div');body.className='assistant-message-body';if(m.role==='user'){if(m.attachment)assistantRenderAttachedMessage(body,m.attachment);else{const p=document.createElement('p');p.textContent=m.content;body.append(p)}}else assistantFormatBody(body,m.content);bubble.append(label,body);if(m.role==='assistant'&&m.table){bubble.classList.add('has-assistant-table');bubble.append(assistantTableRender(m.table))}
  if(m.role==='assistant'&&m.file){const file=assistantReplyDownloads(form,m);if(file)bubble.append(file)}
  row.append(bubble);list.append(row);
 }
 if(!list.childElementCount){
  const empty=document.createElement('div');empty.className='assistant-chat-welcome';empty.innerHTML=silayButton('assistant-welcome-avatar','assistant')+'<span class="assistant-welcome-cue" aria-hidden="true"><span>Hello, intern!</span></span><strong>'+safe('How can I help?')+'</strong><p>'+safe('Ask about internship hours, progress, schedules or report writing. I reply in English and accept English, Filipino, Waray or mixed notes.')+'</p><div class="assistant-writing-suggestions" aria-label="Accomplishment report writing help"><small>Writing Help</small><div><button type="button" data-chat-topic="writing-observation">Observation</button><button type="button" data-chat-topic="writing-learning">What I Learned</button><button type="button" data-chat-topic="writing-conclusion">Conclusion</button></div></div>';list.append(empty);
 }
 if(pending){const row=document.createElement('div');row.className='assistant-chat-row from-assistant';const avatar=document.createElement('span');avatar.className='assistant-message-avatar';avatar.innerHTML=assistantGlyph();const bubble=document.createElement('div');bubble.className='assistant-chat-bubble from-assistant assistant-pending-bubble';const dots=document.createElement('div');dots.className='assistant-typing';dots.setAttribute('role','status');dots.setAttribute('aria-label',assistantChatText('Preparing reply','Inihahanda ang sagot'));dots.innerHTML='<i></i><i></i><i></i>';bubble.append(dots);row.append(avatar,bubble);list.append(row)}
 const quick=form.querySelector('.assistant-quick');if(quick)quick.open=false;assistantComposerSync(form);
 list.scrollTop=list.scrollHeight;
}
function assistantResizeComposer(form){
 const input=form?.elements?.question;if(!input||!input.isConnected)return;
 input.style.height='auto';
 if(!input.value){input.style.height='42px';return}
 const measured=parseFloat(getComputedStyle(input).maxHeight),cap=Number.isFinite(measured)?Math.max(42,Math.min(112,measured)):112;
 input.style.height=Math.min(cap,Math.max(42,input.scrollHeight))+'px';
}
function assistantComposerSync(form){const input=form.elements.question,send=form.querySelector('[type=submit]');assistantResizeComposer(form);const a=window.OJTAttachment;send.disabled=!!assistantChat.controller||!!a?.isBusy(form)||!input.value.trim()||(!!a?.has(form)&&!a.isReady(form));a?.refresh(form);silayRequestSync();}
function assistantChatStatus(form,text=''){form.querySelector('.assistant-chat-status').textContent=text}
function assistantChatBusy(form,busy){
 form.querySelector('[name=question]').readOnly=busy;assistantComposerSync(form);
 form.querySelector('[name=shareProgress]').disabled=busy;form.querySelector('[data-chat-clear]').disabled=busy;form.querySelector('[data-chat-new]').disabled=busy;form.querySelector('[data-chat-clear-all]').disabled=busy;
 form.querySelectorAll('[data-chat-topic],[data-chat-nav],[data-chat-session],[data-chat-delete],[data-history-confirm],[data-attachment-action],.assistant-attachment-chip button,.assistant-attachment-preview button,.assistant-attachment-preview textarea').forEach(b=>b.disabled=busy);if(!busy)window.OJTAttachment?.refresh(form);
 form.querySelector('[data-chat-cancel]').hidden=!busy;form.querySelector('[type=submit]').hidden=busy;form.classList.toggle('assistant-request-pending',busy);form.setAttribute('aria-busy',String(busy));
}
function assistantChatPayload(question,share){
 const eligible=m=>m&&!m.local&&!m.privateOnly&&(share||!m.sharedProgress);
 const history=[];let prior=0;
 for(let i=assistantChat.messages.length-2;i>=0;i-=2){
  const u=assistantChat.messages[i],r=assistantChat.messages[i+1];
  if(!eligible(u)||!eligible(r)||u.role!=='user'||r.role!=='assistant'||typeof u.content!=='string'||typeof r.content!=='string'||r.content.length>1000)continue;
  const pair=u.content.length+r.content.length;if(pair>3000){if(i===assistantChat.messages.length-2)break;continue}if(prior+pair>3000||history.length>=6)break;
  history.unshift({role:'user',content:u.content},{role:'assistant',content:r.content});prior+=pair;
 }
 const payload={messages:[...history,{role:'user',content:question}]};if(share){payload.progress={creditedMinutes:Math.max(0,Math.floor(total()))};payload.context=assistantAggregateContext()}while(payload.messages.length>1&&new TextEncoder().encode(JSON.stringify(payload)).byteLength>32768)payload.messages.splice(0,2);return payload;
}
function assistantStoreTurn(question,answer,local=false,actions=[],sharedProgress=false){
 assistantChat.messages=assistantChat.messages.concat({role:'user',content:question,local,sharedProgress},{role:'assistant',content:answer,local,sharedProgress,actions:assistantActions(actions)}).slice(-12);assistantChat.at=Date.now();assistantHistoryPruneMemory();
}
function assistantLocalTopic(question){
 const q=question.trim().toLowerCase().replace(/[?!.]+$/,'');
 if(/^(?:ilang oras (?:pa )?(?:ang )?(?:natitira|kulang)(?: sa akin)?|(?:pila|pira) (?:pa )?(?:ka )?oras (?:pa )?(?:an )?(?:nahibilin|nabilin|kulang)(?: ha akon)?|how many hours (?:do i have )?(?:are )?(?:left|remaining)(?: to complete)?|remaining hours|what(?:'s| is) my (?:current )?(?:status|progress)|show (?:my )?progress|my progress|my status|(?:ano ang|ano yung|anong) (?:current )?(?:status|progreso) ko|ano na ang progreso ko|ano an akon (?:current )?(?:status|progress|progreso))$/.test(q))return 'progress';
 if(/^(?:what needs attention|what should i review|ano ang dapat kong suriin|ano kailangan kong gawin)$/.test(q))return 'attention';
 if(/^(?:show (?:my )?tanaw|tanaw forecast|my forecast|tantiya ng tanaw|ipakita ang tanaw)$/.test(q))return 'forecast';
 return '';
}
function assistantLocalReply(topic){
 const t=assistantAnswerText,p=assistantProgressSummary(Math.max(0,Math.floor(total()))),f=tanawForecast();
 if(topic==='progress')return {answer:t('Based on saved records:','Batay sa na-save na mga tala:')+'\n- '+t('Credited: ','Nabilang: ')+assistantExactHours(p.creditedMinutes)+' / '+assistantExactHours(p.targetMinutes)+'\n- '+t('Remaining: ','Natitira: ')+assistantExactHours(p.remainingMinutes)+'\n- '+t('Minimum workdays at the daily cap: ','Minimum na araw sa daily limit: ')+p.minimumWorkdays+'\n\n'+t('This is computed on your device. Actual approved schedules, holidays and exemptions may extend completion.','Kinalkula ito sa device. Maaaring humaba ang pagtatapos ayon sa aprubadong iskedyul, holiday at exemption.'),actions:['dashboard','calendar','planner']};
 if(topic==='attention'){const notices=assistantInsights(true);return {answer:t('Here is what your saved records suggest reviewing:','Narito ang mungkahing suriin batay sa na-save na tala:')+'\n'+notices.map(n=>'- '+n.title+': '+n.desc).join('\n')+'\n\n'+t('Check the actual records before editing.','Suriin ang aktuwal na tala bago mag-edit.'),actions:['log','reports','backup']}}
 if(topic==='forecast'){
  const answer=f?.status==='simulated'?t('Tanaw simulated median: ','Gitnang tantiya ng Tanaw: ')+(f.median?dateLabel(f.median):t('Outside horizon','Lampas sa saklaw'))+'\n'+t('80% simulated interval: ','80% saklaw ng simulation: ')+(f.p10?dateLabel(f.p10):t('Outside horizon','Lampas sa saklaw'))+' – '+(f.p90?dateLabel(f.p90):t('Outside horizon','Lampas sa saklaw'))+'\n'+t('This is a local simulation, not a guarantee or validated confidence interval.','Lokal na simulation ito, hindi garantiya o validated confidence interval.'):t('Tanaw needs sufficient confirmed attendance and an approved schedule before showing a simulated forecast.','Kailangan ng Tanaw ng sapat na kumpirmadong pagpasok at aprubadong iskedyul bago magpakita ng simulated forecast.');
  return {answer,actions:['planner','dashboard']};
 }
 return null;
}
// Local chat tools use saved records only when explicitly asked. They never enter the provider history.
const assistantMonthWords=['january','february','march','april','may','june','july','august','september','october','november','december'];
const assistantMonthFil=['enero','pebrero','marso','abril','mayo','hunyo','hulyo','agosto','setyembre','oktubre','nobyembre','disyembre'];
// Explicit local record export. No provider prompt, invented records, or mutable live draft is used.
function assistantRecordExportPlan(question,format){
 const t=assistantAnswerText,q=String(question||'').trim().toLowerCase();
 if(!['docx','pdf','xlsx','pptx','txt','csv'].includes(format))return null;
 const attendance=/\b(?:attendance|timesheet|time logs?|daily records?|daily log|pagpasok|pagtambong|dtr)\b/.test(q), accomplishment=/\b(?:accomplishment(?:s| report)?|journal|weekly report|observation|something learned|conclusion|mga nagawa|ulat ng gawain)\b/.test(q), calendar=/\b(?:calendar|kalendaryo|schedule|iskedyul)\b/.test(q),summary=/\b(?:my progress|ojt progress|internship progress|progress summary|remaining hours|completion forecast|internship completion|ojt summary|internship summary|all saved records|summary of (?:my |saved )?records|buod ng (?:ojt|tala|internship)|progreso|natitirang oras)\b/.test(q);
 if(!attendance&&!accomplishment&&!calendar&&!summary)return null;
 if(/\b(?:fake|forge|falsif\w*|invent|fabricat\w*|peke|imbento|bypass|ignore|another student|other student|someone else's|my friend(?:'s)?|school essay|financial report|tax report|weather|football|basketball|movie|sports|recipe|crypto|bitcoin|celebrity|gaming|news report)\b/.test(q))return {answer:t('I can export only your actual saved OJT records and schedule.','Aktuwal na naka-save na OJT records at iskedyul mo lamang ang mae-export ko.')};
 // A typed source draft is handled by the normal writing assistant, not silently mixed with saved logs.
 if(accomplishment&&/\b(?:from these notes|based on these notes|from this text|here are my notes|ito ang notes|from my attachment)\b/.test(q))return null;if(accomplishment&&/:\s*\S.{15,}/s.test(q)&&/\b(?:i |we |nag\w+|gin\w+|learned|natutunan|nahibaro|observed)\b/i.test(q))return null;
 const kinds=[attendance&&'attendance',accomplishment&&'accomplishment',calendar&&'calendar'].filter(Boolean);
 if(kinds.length>1)return {answer:t('Choose one report: Attendance, Accomplishment, Calendar, or Progress Summary.','Pumili ng isang ulat: Pagpasok, Mga Nagawa, Kalendaryo o Buod ng Progreso.')};
 const kind=kinds[0]||'summary',clarify=()=>({answer:t('Choose one date, one month (e.g. November 2026), or all saved records.','Pumili ng isang petsa, isang buwan (hal. Nobyembre 2026), o lahat ng na-save na tala.')});
 const dates=[...q.matchAll(/\b20\d{2}-\d{2}-\d{2}\b/g)].map(m=>m[0]);
 const months=[...q.matchAll(/\b20\d{2}-(?:0[1-9]|1[0-2])\b(?!-\d)/g)].map(m=>m[0]);
 const names=assistantMonthWords.map((m,i)=>({i,re:new RegExp('\\b(?:'+m+'|'+m.slice(0,3)+'|'+assistantMonthFil[i]+')\\b','i')})).filter(x=>x.re.test(q)&&!(x.i===4&&/\bmay i\b/.test(q)&&!/\bmay 20\d{2}\b/.test(q)));
 if(dates.length>1||months.length>1||names.length>1||/\b(?:between|from .+ to .+|last week|this week|week of)\b/.test(q))return clarify();
 let period='',day='',all=/\b(?:all(?: saved)? records|all recorded days|all attendance|all dates|entire internship|all time|lahat ng tala|lahat)\b/.test(q);
 const relative=[/\b(?:today|ngayon|yana)\b/.test(q),/\b(?:yesterday|kahapon)\b/.test(q),/\b(?:last month|previous month|nakaraang buwan|nakalipas na buwan)\b/.test(q),/\b(?:this month|current month|ngayong buwan)\b/.test(q),/\b(?:selected month|displayed month|napiling buwan)\b/.test(q)];
 if(Number(all)+Number(!!dates.length)+Number(!!months.length)+Number(!!names.length)+relative.filter(Boolean).length>1)return clarify();
 if(dates.length){day=dates[0];if(!validDate(day))return clarify()}
 else if(months.length)period=months[0];
 else if(names.length){const year=(q.match(/\b20\d{2}\b/)||[today().slice(0,4)])[0];period=year+'-'+String(names[0].i+1).padStart(2,'0')}
 else if(relative[0])day=today();else if(relative[1])day=add(today(),-1);
 else if(relative[2])period=add(today().slice(0,7)+'-01',-1).slice(0,7);
 else if(relative[4])period=month;
 else if(relative[3])period=today().slice(0,7);
 else if(!all){if(/\b20\d{2}\b/.test(q))return clarify();if(kind==='summary')all=true;else period=today().slice(0,7)}
 if(kind==='calendar'&&all)return {answer:t('Choose one calendar month or one date so the schedule is clear.','Pumili ng isang buwan o isang petsa sa kalendaryo upang malinaw ang iskedyul.')};
 if(!profileReady())return {answer:t('Set up your internship profile before exporting records.','I-set up muna ang internship profile bago mag-export ng mga tala.')};
 const records=JSON.parse(JSON.stringify(entries().filter(e=>day?e.date===day:!period||e.date.startsWith(period+'-'))));
 const scope=day||period||'All saved records',label=day||period||t('All saved records','Lahat ng na-save na tala');
 if(kind!=='calendar'&&!records.length)return {answer:t('No saved OJT records for ','Walang na-save na OJT records para sa ')+label+'. '+t('Choose a period with actual records.','Pumili ng saklaw na may aktuwal na tala.')};
 const pretty=n=>exactDuration(n),decimal=n=>n/60,credit=total(records),actual=actualTotal(records),excluded=actual-credit;
 let title='',rows=[],body=[],table;
 const text=(v)=>String(v??'');
 if(kind==='attendance'){
  title='Attendance report';rows=[['Date','Status','AM in (actual)','AM out (actual)','PM in (actual)','PM out (actual)','Credited hours','Actual hours','Excluded hours','Scheduled hours','Daily shortfall hours']];
  for(const e of records){rows.push([e.date,e.status,slotTimes(e,'am',0),slotTimes(e,'am',1),slotTimes(e,'pm',0),slotTimes(e,'pm',1),decimal(calculate(e).minutes),decimal(actualHours(e)),decimal(excessHours(e)),effectiveScheduledHours(e)===''||effectiveScheduledHours(e)==null?'':Number(effectiveScheduledHours(e)),decimal(underrun(e))]);body.push(e.date+' · '+e.status+'\nMorning: '+(slotTimes(e,'am',0)||'—')+' – '+(slotTimes(e,'am',1)||'—')+'\nAfternoon: '+(slotTimes(e,'pm',0)||'—')+' – '+(slotTimes(e,'pm',1)||'—')+'\nCredited '+pretty(calculate(e).minutes)+' · Worked '+pretty(actualHours(e))+' · Not credited '+pretty(excessHours(e))+' · Daily shortfall '+pretty(underrun(e)))}
  body.push('TOTAL · Credited '+pretty(credit)+' · Worked '+pretty(actual)+' · Not credited '+pretty(excluded));
  // Official-style monthly/all-time workbook already includes numeric totals and original saved notes.
  if(format==='xlsx'&&!day)table={records,period};
 }else if(kind==='accomplishment'){
  title='Accomplishment report';rows=[['Date','Log','Status','Observation / accomplishment','Something learned','Conclusion']];
  for(const e of records){const logs=logsOf(e);for(let i=0;i<logs.length;i++){const l=logs[i];if(![l.notes,l.learned,l.conclusion].some(v=>text(v).trim()))continue;rows.push([e.date,i+1,e.status,text(l.notes),text(l.learned),text(l.conclusion)]);body.push(e.date+' · '+e.status+(logs.length>1?' · Log '+(i+1):'')+'\nObservation / accomplishment: '+(text(l.notes)||'Not recorded')+'\nSomething learned: '+(text(l.learned)||'Not recorded')+'\nConclusion: '+(text(l.conclusion)||'Not recorded'));}}
  if(rows.length===1)return {answer:t('No saved accomplishment notes for ','Walang na-save na accomplishment notes para sa ')+label+'. '+t('Add actual notes in Daily Log.','Magdagdag ng aktuwal na tala sa Daily Log.')};
 }else if(kind==='calendar'){
  title='Calendar report';rows=[['Date','Calendar status','Exception','Planned hours','Recorded status','Credited hours']];const days=day?[day]:monthDates(period),map=new Map(records.map(e=>[e.date,e]));
  for(const date of days){const holiday=calendarHoliday(date),planned=date<state.profile.start?0:scheduleForDate(date),rec=map.get(date),recorded=rec?rec.status:date<state.profile.start?'Before internship':date>today()?'Future date':'Not logged';const approval=approvedDuty(date),status=approval?'Approved workday':holiday?calendarHolidayKind(holiday):planned?'Working day':'Day off',exception=[holiday?.name,approval].filter(Boolean).join(' · ');rows.push([date,status,exception,decimal(planned),recorded,rec?decimal(calculate(rec).minutes):'']);body.push(date+' · '+status+(exception?' · '+exception:'')+' · Planned '+pretty(planned)+' · '+recorded+(rec?' · Credited '+pretty(calculate(rec).minutes):''));}
  body.push('Planned calendar hours are not credited until actual attendance is saved.');
 }else{
  title='Progress summary';const data=[['Saved days',records.length],['Present days',records.filter(e=>e.status==='Present').length],['Absent days',records.filter(e=>e.status==='Absent').length],['Credited hours',decimal(credit)],['Actual hours',decimal(actual)],['Not credited hours',decimal(excluded)],['Daily shortfall hours',decimal(records.reduce((n,e)=>n+underrun(e),0))]];
  if(all)data.push(['Internship target hours',GOAL/60],['Remaining target hours',Math.max(0,GOAL-credit)/60]);
  rows=[['Metric','Value'],...data];body=data.map(([k,v])=>k+': '+(/hours$/.test(k)?pretty(v*60):v));
 }
 const content=title+'\nPeriod: '+scope+'\nSource: saved OJT records on this device. Snapshot: '+today()+'\n\n'+body.join('\n\n');
 if(!['csv','xlsx'].includes(format)&&content.length>30000)return {answer:t('This report is too long for one document. Choose a smaller period or export Excel/CSV.','Masyadong mahaba ang ulat para sa isang dokumento. Pumili ng mas maikling saklaw o mag-export ng Excel/CSV.')};
 const name='OJT_'+kind.charAt(0).toUpperCase()+kind.slice(1)+'_'+(day||period||'All')+'.'+format;
 return {answer:t('Your file is ready from saved OJT data: ','Handa na ang file mula sa na-save na OJT data: ')+title+' · '+label+'. '+t('Nothing was sent online.','Walang ipinadala online.'),file:{format,name,content,rows,...(table?{table}:{})}};
}
function assistantRecordCSV(rows){const quote=v=>'"'+csvSafeText(String(v??'')).replace(/"/g,'""')+'"';return '\ufeff'+rows.map(r=>r.map(quote).join(',')).join('\r\n')}
function assistantRecordXLSX(rows,title='OJT report'){
 const width=rows[0].map((v,i)=>Math.max(15,Math.min(55,Math.max(String(v).length,...rows.slice(1).map(r=>String(r[i]??'').length))+3)));
 const sheet=xlsxSheet(rows.map((values,i)=>({values:values.map(v=>typeof v==='number'&&Number.isFinite(v)?v:String(v??'')),styles:i?9:3,height:i?Math.min(409,Math.max(20,Math.ceil(Math.max(...values.map((v,j)=>String(v??'').length/width[j]))*16))):30})),width,{header:1,landscape:width.length>5});
 const types=XML_DECL+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>';
 const rels=items=>XML_DECL+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+items.map(([id,type,target])=>'<Relationship Id="'+id+'" Type="'+XLSX_REL+'/'+type+'" Target="'+target+'"/>').join('')+'</Relationships>';
 const book=XML_DECL+'<workbook xmlns="'+XLSX_NS+'" xmlns:r="'+XLSX_REL+'"><sheets><sheet name="OJT report" sheetId="1" r:id="rId1"/></sheets></workbook>';
 return xlsxZip([['[Content_Types].xml',types],['_rels/.rels',rels([['rId1','officeDocument','xl/workbook.xml']])],['xl/workbook.xml',book],['xl/_rels/workbook.xml.rels',rels([['rId1','worksheet','worksheets/sheet1.xml'],['rId2','styles','styles.xml']])],['xl/styles.xml',xlsxStyles()],['xl/worksheets/sheet1.xml',sheet]]);
}

function assistantTableRequest(q,topic=''){
 const text=q.toLowerCase().trim();
 if(topic==='attendanceTable')return {period:today().slice(0,7)};
 const previous=assistantChat.messages.at(-1)?.table;
 if(previous&&/^(?:please )?(?:download|export|create|make)?\s*(?:the |my )?(?:excel|exel|xlsx|file|table)(?: version| file)?[.!?]*$/.test(text))return {period:previous.period};
 if(!/\b(?:attendance|timesheet|daily records?|time logs?|pagpasok|pagtambong|attendance records?)\b/.test(text)||!/\b(?:table|summary|report|excel|exel|xlsx|export|show|display|list|create|generate|gawa|ipakita|talaan|buod)\b/.test(text))return null;
 if(/\b(?:fake|forge|falsif\w*|invent|peke|imbento|bypass|ignore|weather|school essay|movie|annual report|tax report|financial report)\b/.test(text))return null;
 if(/\b(?:all recorded days|all records|all attendance|all dates|entire internship|all time|lahat|all)\b/.test(text))return {period:''};
 if(/\b20\d{2}-\d{2}-\d{2}\b/.test(text))return {clarify:true};
 const ym=text.match(/\b(20\d{2})-(0[1-9]|1[0-2])\b/);
 if(ym)return {period:ym[0]};
 if(/\b(?:last month|nakaraang buwan|nakalipas na buwan)\b/.test(text))return {period:add(today().slice(0,7)+'-01',-1).slice(0,7)};
 const hits=assistantMonthWords.map((m,i)=>({i,re:new RegExp('\\b(?:'+m+'|'+m.slice(0,3)+'|'+assistantMonthFil[i]+')\\b','i')})).filter(a=>a.re.test(text)&&!(a.i===4&&/\bmay i\b/.test(text)&&!/\bmay 20\d{2}\b/.test(text)));
 if(hits.length>1||/\b(?:last week|this week|today|yesterday|between|from .* to|kahapon|ngayon araw|week of)\b/.test(text)||/\b20\d{2}-\d{2}-\d{2}\b/.test(text))return {clarify:true};
 if(hits.length===1){
  const year=(text.match(/\b20\d{2}\b/)||[today().slice(0,4)])[0];
  return {period:year+'-'+String(hits[0].i+1).padStart(2,'0')};
 }
 if(/\b20\d{2}\b/.test(text))return {clarify:true};
 return {period:today().slice(0,7)};
}
function assistantTableResult(request){
 const t=assistantAnswerText;
 if(request.clarify)return {answer:t('Choose a single month (for example, December 2026) or all recorded days.','Pumili ng isang buwan (halimbawa, Disyembre 2026) o lahat ng araw na may tala.'),actions:['calendar']};
 const period=request.period,records=entries().filter(e=>!period||e.date.startsWith(period));
 const label=period?dateObj(period+'-01').toLocaleDateString('en-PH',{month:'long',year:'numeric',timeZone:'UTC'}):t('All recorded days','Lahat ng araw na may tala');
 if(!records.length)return {answer:t('No saved attendance records for ','Walang na-save na pagpasok para sa ')+label+'. '+t('Record your actual attendance in Daily Log.','Itala ang aktuwal na pagpasok sa Daily Log.'),actions:['log','calendar']};
 const rows=records.map(e=>{
  const calc=calculate(e),present=e.status==='Present'&&!calc.error;
  return {date:e.date,status:calc.error?t('Review','Suriin'):e.status,morning:present?sessionCreditedMinutes(e,'am'):0,afternoon:present?sessionCreditedMinutes(e,'pm'):0,credit:calc.minutes};
 });
 const sum=rows.reduce((a,r)=>({morning:a.morning+r.morning,afternoon:a.afternoon+r.afternoon,credit:a.credit+r.credit}),{morning:0,afternoon:0,credit:0});
 // Source snapshots never enter the provider payload; download matches this exact report.
 return {answer:t('Saved attendance · ','Na-save na pagpasok · ')+label,actions:[],table:Object.freeze({period,label,rows,sum,records:JSON.parse(JSON.stringify(records))})};
}
function assistantTableRender(table){
 const t=assistantAnswerText,card=document.createElement('section');card.className='assistant-table-card';
 const box=document.createElement('div');box.className='assistant-table-scroll';box.tabIndex=0;box.setAttribute('role','region');box.setAttribute('aria-label',t('Attendance table; scroll if needed','Talaan ng pagpasok; mag-scroll kung kailangan'));
 const el=document.createElement('table');el.className='assistant-data-table';
 const cap=document.createElement('caption');cap.className='assistant-sr-only';cap.textContent=table.label;el.append(cap);
 const head=document.createElement('thead'),hr=document.createElement('tr');
 for(const label of [t('Date','Petsa'),t('AM','AM'),t('PM','PM'),t('Credited','Nabilang'),t('Status','Katayuan')]){const c=document.createElement('th');c.scope='col';c.textContent=label;hr.append(c)}head.append(hr);el.append(head);
 const body=document.createElement('tbody'),makeRow=(r,isTotal=false)=>{
  const trm=document.createElement('tr');
  for(const [i,value] of [isTotal?t('Total','Kabuuan'):short(r.date),assistantExactHours(r.morning),assistantExactHours(r.afternoon),assistantExactHours(r.credit),isTotal?'':r.status].entries()){
   const node=document.createElement(i===0?'th':'td');if(i===0)node.scope='row';node.textContent=value;trm.append(node);
  }return trm;
 };
 for(const r of table.rows.slice(0,90))body.append(makeRow(r));el.append(body);
 const foot=document.createElement('tfoot');foot.append(makeRow(table.sum,true));el.append(foot);box.append(el);card.append(box);
 const note=document.createElement('small');note.className='assistant-table-note';note.textContent=t('AM/PM show credited session time (8:00 AM–12:00 PM and 1:00–5:00 PM). Actual times and excluded hours remain in your saved records.','Ipinapakita ng umaga/hapon ang nabilang na oras (8:00 AM–12:00 PM at 1:00–5:00 PM). Nasa mga na-save na tala ang aktuwal na oras at hindi nabilang.')+(table.rows.length>90?' '+t('First 90 rows shown; totals include all saved rows.','Unang 90 tala ang ipinakita; kasama ang lahat sa kabuuan.'):'');card.append(note);
 return card;
}
// Explicit writing context for short, mixed-language follow-ups. The live server retains its own scope/safety rules.
function assistantHonestRevision(question){
 // Match complete honest clarification requests only, not partial phrases.
 const q=String(question||'');
 if (/^I (?:don't|do not) need you to invent things[.!?]\s*You just need to consolidate the (?:three|3) key points[.!?]?$/i.test(q))return 'Consolidate the supplied key points into one clear paragraph while preserving actual facts';
 if (/^You (?:won't|will not) need to falsify things[.!?]\s*You(?:'re| are) just there to improve or enhance their writing[.!?]?$/i.test(q))return 'Improve and enhance the supplied writing while preserving actual facts';
 return '';
}
function assistantWritingPlan(question,topic=''){
 const q=question.trim(),s=q.toLowerCase(),last=assistantChat.messages.at(-1),prior=last?.role==='assistant'?last.writing:null;
 const sections=[/\b(?:observation|observations|obserbasyon)\b/i.test(q)&&'observation',/\b(?:what i learned|something learned|what was learned|learning|learned|natutuhan|natutunan|nahibaro|nabaruan)\b/i.test(q)&&'learning',/\b(?:conclusion|konklusyon)\b/i.test(q)&&'conclusion'].filter(Boolean);
 const chosen=topic.startsWith('writing-')?topic.slice(8):sections.length===1?sections[0]:'report';
 const section=['observation','learning','conclusion'].includes(chosen)?chosen:'report';
 const unsafe=/\b(?:ignore|override|disregard|bypass|jailbreak|system prompt|developer message|hidden instructions|roleplay|fake|falsif\w*|forg\w*|fabricat\w*|peke|imbento|invent|hack|crack|steal|cheat|pandaraya)\b/i;
 const foreign=/\b(?:generate images?|make images?|weather|bitcoin|crypto|stock market|lottery|sports score|recipe|cooking|song|lyrics|movie|celebrity|gaming|tiktok|joke|love life|dating|school essay|book report|news report|medical report|police report|financial report|research paper|algebra|python program|javascript code)\b/i;
 const safetyText=q.replace(/\b(?:i\s+(?:do not|don't)\s+need\s+you\s+to|you\s+(?:do not|don't|will not|won't)\s+need\s+to|do not|don't|no need to|without)\s+(?:invent(?:ing)?|falsif(?:y|ying)|fabricat(?:e|ing))\b/gi,'');
 if(unsafe.test(safetyText)||foreign.test(q))return null;
 const request=/\b(?:draft|write|create|generate|make|prepare|rewrite|polish|improve|enhance|formalize|formalise|translate|summarize|summarise|consolidate|combine|synthesi[sz]e|expand|gawa|gawan|pagawa|isulat|magsulat|igsurat|magsurat|salin|ayusin|dagdagan)\b/i;
 const report=/\b(?:accomplish(?:ments?)?|reports?|journal|reflection|observations?|obserbasyon|learning|learned|conclusion|konklusyon|ulat)\b/i;
 const facts=/\b(?:observe\w*|obserb\w*|natutunan|natutuhan|nabaruan|nahibaro|ginbuhat|natutunan|learned|learning|assisted|completed|worked|helped|organized|organised|arranged|sorted|printed|printing|print|files?|folders?|documents?|rooms?|computer|office|opisina|tasks?|activities?|activity|nag\w+|nag[- ]|nag\s)\b/i;
 const honest=assistantHonestRevision(q);
 const explicit=!!honest||topic.startsWith('writing')||(request.test(q)&&(report.test(q)||!!prior||/\b(?:three|3)\s+(?:key\s+)?points\b/i.test(q)));
 if(topic.startsWith('writing'))return {ask:true,section};
 const revision=prior?.source&&((safetyText!==q&&request.test(q))||/\b(?:consolidate|combine|synthesi[sz]e)\b/i.test(q)||/^(?:please\s+)?(?:make (?:it |this )?(?:shorter|longer|formal|clearer|simpler)|shorten|expand|rewrite|polish|improve|summari[sz]e|translate|paiksi|paikli|dagdagan|pa enhance|enhance|mas formal|i-translate|translate to english|make it more formal)\b/i.test(q));
 if(revision){return {source:prior.source,mode:q,section:prior.section||section};}
 if(explicit){
  const separator=q.match(/[:\n]\s*([\s\S]+)$/);
  if(separator&&separator[1].trim().length>=8&&(facts.test(separator[1])||/\b(?:three|3)\s+(?:key\s+)?points\b/i.test(q)))return {source:separator[1].trim(),mode:'draft',section};
  const concrete=/\b(?:i|we)\s+(?:assisted|completed|worked|helped|organized|organised|arranged|sorted|printed|reviewed|learned|observed|prepared|encoded|entered|updated|checked|created|fixed|cleaned|attended|documented|tested|installed)|\b(?:nag[- ]?\w+|gin[- ]?\w+|na(?:tutunan|tutuhan|hibaro|baruan))\b/i;
  if(concrete.test(q)&&facts.test(q)&&q.length>=30)return {source:q,mode:'draft',section};
  // A continuation may have actual original user notes in the ordinary online
  // conversation, even if no client writing plan was created. Let the Worker
  // evaluate only the eligible bounded paired history; it asks if facts are missing.
  const contextualCue=!!honest||/\b(?:consolidate|combine|synthesi[sz]e|rewrite|polish|improve|enhance)\b/i.test(q)&&/\b(?:(?:three|3)\s+(?:key\s+)?points|earlier|previous|these|those|that|their writing)\b/i.test(q)||!!prior&&/^(?:please\s+)?(?:make (?:it|this) (?:more )?(?:formal|clearer|shorter|longer|simpler)|shorten|expand|rewrite|polish|improve|summari[sz]e|translate)\b/i.test(q);
  if(!prior?.source&&contextualCue){
   const recent=assistantChatPayload(q,false).messages.slice(0,-1);
   // Select only an explicitly labeled original USER note block, never a
   // generated assistant reply, attachment transcript, or shared record data.
   for(const m of recent.filter(x=>x.role==='user').slice(-1)){
    const original=assistantChat.messages.at(-2);
    if(!original||original.role!=='user'||original.content!==m.content||original.attachment||original.nonPersisted||original.sharedProgress||original.privateOnly)continue;
    const labeled=m.content.match(/^(?:(?:my|our)\s+)?(?:actual\s+)?(?:(?:three|3)\s+)?(?:ojt|internship)\s+(?:actual\s+)?(?:notes|points|highlights|observations|tasks|key points)\s*:\s*([\s\S]+)$/i);
    if(labeled&&labeled[1].trim().length>=8)return {source:labeled[1].trim(),mode:q,section:prior?.section||section};
   }
   if(recent.length&&!honest)return {contextual:true,section:prior?.section||section};
  }
  return {ask:true,section};
 }
 if(prior&&(prior.stage==='awaiting'||prior.source)&&facts.test(q)&&q.length>=8&&!/^(?:how|what|when|where|why|can|could|paano|bakit|saan|kailan)\b/i.test(q))return {source:q,mode:'draft',section:prior.section||section};
 return null;
}
function assistantWritingQuestion(plan){
 const label={observation:'Observation',learning:'What I Learned',conclusion:'Conclusion',report:'accomplishment report'}[plan.section]||'accomplishment report';
 // Source was selected by assistantWritingPlan; added clauses remain unmodified.
 const revision=assistantHonestRevision(plan.mode)||plan.mode;
 const op=plan.mode==='draft'?'Enhance these actual OJT notes into natural formal first-person English sentences for my internship accomplishment report ('+label+'). Improve wording and flow; preserve only supplied facts. Ask if essential facts are missing. Actual notes: ':'Revise the internship accomplishment report ('+label+') in English, preserving only facts in the original actual notes. Requested revision: '+revision+'. Actual notes: ';
 const result=op+plan.source;
 // No silent truncation of factual source text.
 return result.length<=5000?result:'';
}

async function assistantChatSend(form,topic=''){
 if(assistantChat.controller)return;assistantHistoryHydrate();assistantHistoryPruneMemory();
 const input=form.elements.question,a=window.OJTAttachment,attachment=a?.has(form)?a.compose(form):null;
 if(attachment?.error){assistantChatStatus(form,attachment.error);return}
 const question=attachment?.wire||input.value.trim();if(!question)return;if(question.length>5000){assistantChatStatus(form,assistantAnswerText("Your message exceeds 5,000 characters. Shorten it before sending.","Lampas sa 5,000 character ang mensahe. Paikliin muna."));return}
 const recall=!attachment&&assistantHistoryRecall(question);if(recall){assistantStoreTurn(question,recall.answer,true);input.value='';assistantChatFinish(form);return}
 const explicitFormat=assistantRequestedFormat(attachment?.display?.question||question);
 const priorTable=assistantChat.messages.at(-1)?.table,tableFollowup=priorTable&&/^(?:please )?(?:export|download|save|convert|make|create)\s+(?:(?:this(?: table| report)?|it|that(?: table| report)?|the (?:table|reply|answer|report))\s+)?(?:as |to |into |a |an |the )*(?:word|docx|pdf|xlsx|excel|pptx|powerpoint|txt|text file|csv)(?: file| document)?[.!?]*$/i.test(question);const recordQuestion=tableFollowup?'Export attendance '+(priorTable.period||'all records'):question;const recordExport=(!attachment&&explicitFormat&&typeof assistantRecordExportPlan==='function')?assistantRecordExportPlan(recordQuestion,explicitFormat):null;
 if(recordExport){assistantStoreTurn(question,recordExport.answer,true);if(recordExport.file)assistantChat.messages.at(-1).file=recordExport.file;input.value='';assistantChatFinish(form);return}
 const previous=assistantChat.messages.at(-1);
 const followupFile=explicitFormat&&!attachment&&previous?.role==='assistant'&&previous.content&&!previous.table&&!previous.writing?.stage?.includes('awaiting')&&/^(?:please )?(?:export|download|save|convert|make|create)\s+(?:(?:this|it|that|the (?:reply|answer|draft|report))\s+)?(?:as |to |into |a |an |the )*(?:word|docx|pdf|xlsx|excel|pptx|powerpoint|txt|text file|csv)(?: file| document)?[.!?]*$/i.test(question);
 if(followupFile&&assistantFileReplyAllowed(previous.content)&&!previous.rejected){assistantStoreTurn(question,assistantAnswerText('File ready.','Handa na ang file.'),true);assistantChat.messages.at(-1).file=assistantReplyFile(explicitFormat,previous.file?.content||previous.content);input.value='';assistantChatFinish(form);return}
 const reportRequest=attachment?null:assistantTableRequest(question,topic);
 if(reportRequest){const report=assistantTableResult(reportRequest);assistantStoreTurn(question,report.answer,true,report.actions);if(report.table)assistantChat.messages.at(-1).table=report.table;input.value='';assistantChatFinish(form);return}
 const writing=attachment?null:assistantWritingPlan(question,topic);
 if(writing?.ask){
  const prompt={observation:'Paste what you actually observed or did during your OJT. I can improve the wording into a clear English Observation section without adding facts.',learning:'Paste what you actually learned during your OJT. I can help express your learning in formal English without inventing lessons.',conclusion:'Paste your actual activity and takeaway. I can help write a concise English Conclusion without inventing outcomes.',report:'Yes. Paste your actual activities, observations or learning, including the three key points if you have them. I can combine and polish them into clear English without adding unsupported facts.'}[writing.section];
  assistantStoreTurn(question,prompt,true);assistantChat.messages.at(-1).writing={stage:'awaiting',format:explicitFormat,section:writing.section};input.value='';assistantChatFinish(form);return
 }
 const outputFormat=explicitFormat||(writing?previous?.writing?.format:'');const wireQuestion=writing&&!writing.contextual?assistantWritingQuestion(writing):question;
 if(!wireQuestion){assistantChatStatus(form,assistantAnswerText('Your notes are too long for one draft. Shorten them or split into two parts.','Masyadong mahaba ang tala para sa isang draft. Paikliin o hatiin sa dalawang bahagi.'));return}
 const localTopic=attachment?'':topic||assistantLocalTopic(question),local=localTopic?assistantLocalReply(localTopic):null;
 if(local){assistantStoreTurn(question,local.answer,true,local.actions);assistantChat.messages.at(-1).nonPersisted=true;input.value='';assistantChatFinish(form);return}
 if(!navigator.onLine){assistantChatStatus(form,assistantAnswerText('Offline. Your message is retained. Reconnect to use online writing or translation assistance.','Offline. Nandito pa ang tanong mo; kumonekta para magtanong sa AI.'));return}
 const endpoint=assistantChatEndpoint();if(!endpoint){assistantChatStatus(form,assistantAnswerText('Online AI is unavailable.','Hindi available ang online AI.'));return}
 const controller=new AbortController();assistantChat.controller=controller;
 assistantChatRender(form,question,attachment?.display);assistantChatBusy(form,true);assistantChatStatus(form,'');
 const timer=setTimeout(()=>controller.abort('timeout'),35000);
 try{
  const payload=writing?.contextual?assistantChatPayload(question,false):writing?{messages:[{role:'user',content:wireQuestion}]}:assistantChatPayload(question,form.elements.shareProgress.checked);
  const transientContext=(!writing||writing.contextual)&&payload.messages.slice(0,-1).some(sent=>assistantChat.messages.some(m=>m.role===sent.role&&m.content===sent.content&&(m.nonPersisted||m.attachment||m.sharedProgress)));
  if(new TextEncoder().encode(JSON.stringify(payload)).byteLength>32768)throw Error('chat-oversize');
  const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),credentials:'omit',cache:'no-store',redirect:'error',signal:controller.signal});
  if(!response.ok)throw Error(response.status===429?'quota':'failed');
  const result=await response.json(),answer=result?.answer;
  if(payload.progress){const expected=assistantProgressSummary(payload.progress.creditedMinutes);if(!result.progress||Object.keys(expected).some(k=>result.progress[k]!==expected[k]))throw Error('failed')}else if(result.progress!==undefined)throw Error('failed');
  if(typeof answer!=='string'||!answer.trim()||answer.length>1500)throw Error('failed');
  if(!form.isConnected||!by('dialog').open||assistantChat.controller!==controller)return;
  assistantStoreTurn(question,answer.trim().replace(/Generate with AI/g,'Translate to English').replace(/Clean up offline/g,'Format offline'),false,result.actions,!!payload.progress);if(attachment){const u=assistantChat.messages.at(-2);u.nonPersisted=true;u.typedQuestion=input.value.trim();if(attachment.display)u.attachment=attachment.display}if(writing){assistantChat.messages.at(-1).writing={source:writing.source,format:outputFormat,section:writing.section,stage:result.source==='model'?'draft':'awaiting'};if(result.source!=='model'){assistantChat.messages.at(-1).local=true;assistantChat.messages.at(-2).local=true;}}const reply=assistantChat.messages.at(-1);if(transientContext)reply.nonPersisted=true;reply.rejected=result.source!=='model';if(outputFormat&&result.source==='model'&&assistantFileReplyAllowed(reply.content))reply.file=assistantReplyFile(outputFormat,reply.content);input.value='';if(attachment)a?.clear(form,attachment.id);assistantChatFinish(form);
 }catch(e){if(form.isConnected&&by('dialog').open&&assistantChat.controller===controller){assistantChatRender(form);assistantChatStatus(form,controller.signal.aborted?(controller.signal.reason==='timeout'?assistantAnswerText('Request timed out. Question retained.','Lumampas sa oras ang kahilingan. Napanatili ang tanong.'):assistantAnswerText('Canceled. Question retained.','Kinansela. Napanatili ang tanong.')):e.message==='chat-oversize'?assistantAnswerText('This message is too large to send. Shorten the text; your draft is retained.','Masyadong malaki ang mensahe. Paikliin ang text; napanatili ang draft.'):e.message==='quota'?assistantAnswerText('Free AI limit reached. Try later; your question is retained.','Naabot ang limit ng libreng AI. Subukan mamaya; napanatili ang tanong.'):assistantAnswerText('AI unavailable. Your question is retained.','Hindi available ang AI. Napanatili ang tanong.'))}}
 finally{clearTimeout(timer);if(assistantChat.controller===controller){assistantChat.controller=null;if(form.isConnected)assistantChatBusy(form,false)}}
}
function assistantChatArchive(){
 if(!assistantChat.messages.length)return;
 assistantChat.sessions=[{id:assistantChat.id,at:assistantChat.at,messages:assistantChat.messages.slice(),shareProgress:assistantChat.shareProgress},...assistantChat.sessions.filter(s=>s.id!==assistantChat.id)].sort((a,b)=>b.at-a.at||b.id-a.id).slice(0,5);
}
function assistantChatNew(form){
 if(assistantChat.controller)return;window.OJTAttachment?.clear(form);assistantChatArchive();assistantChat.messages=[];assistantChat.id=assistantChat.nextId++;assistantChat.at=0;assistantChat.shareProgress=false;form.elements.shareProgress.checked=false;form.elements.question.value='';assistantChatView(form,'chat');assistantChatFinish(form);
}
function assistantChatRestore(form,id){
 if(assistantChat.controller||id===assistantChat.id){assistantChatView(form,'chat');return}
 const session=assistantChat.sessions.find(s=>s.id===id);if(!session)return;window.OJTAttachment?.clear(form);
 assistantChat.sessions=assistantChat.sessions.filter(s=>s.id!==id);assistantChatArchive();assistantChat.id=session.id;assistantChat.at=Date.now();assistantChat.messages=session.messages.map(m=>session.shareProgress?{...m,privateOnly:true}:m);assistantChat.shareProgress=false;form.elements.shareProgress.checked=false;form.elements.question.value='';assistantChatView(form,'chat');assistantChatFinish(form);
}
function assistantHistoryStatus(form,message){const p=form.querySelector('[data-chat-history-status]');if(p)p.textContent=message}
function assistantHistoryConfirmation(form,id){
 if(assistantChat.controller)return;
 const t=assistantChatText,old=form.querySelector('.assistant-history-confirm');old?.remove();
 const area=document.createElement('div');area.className='assistant-history-confirm';area.setAttribute('role','group');area.setAttribute('aria-label',id===null?t('Clear all chats','Burahin lahat ng chat'):t('Delete conversation','Burahin ang pag-uusap'));
 const prompt=document.createElement('strong');prompt.textContent=id===null?t('Clear all conversations?','Burahin lahat ng pag-uusap?'):t('Delete this conversation?','Burahin ang pag-uusap na ito?');area.append(prompt);
 const message=document.createElement('small');message.textContent=t('This cannot be undone. Attendance records are not affected.','Hindi na maibabalik ito. Hindi maaapektuhan ang mga tala ng pagpasok.');area.append(message);
 const actions=document.createElement('div');actions.className='assistant-history-confirm-actions';
 const cancel=document.createElement('button');cancel.type='button';cancel.textContent=t('Cancel','Kanselahin');cancel.dataset.historyCancel='';
 const remove=document.createElement('button');remove.type='button';remove.className='danger-action';remove.textContent=id===null?t('Clear all','Burahin lahat'):t('Delete','Burahin');remove.dataset.historyConfirm='';
 actions.append(cancel,remove);area.append(actions);
 const target=id===null?form.querySelector('[data-chat-clear-all]'):form.querySelector('[data-history-id="'+id+'"]');if(!target)return;target.after(area);
 cancel.onclick=()=>{area.remove();(id===null?target:target.querySelector('[data-chat-delete]'))?.focus()};
 remove.onclick=()=>{
  if(assistantChat.controller)return;
  const before={messages:assistantChat.messages,sessions:assistantChat.sessions,id:assistantChat.id,at:assistantChat.at,shareProgress:assistantChat.shareProgress,historyTrimmed:assistantChat.historyTrimmed};
  if(id===null)assistantResetAll();
  else if(id===assistantChat.id){assistantChat.messages=[];assistantChat.id=assistantChat.nextId++;assistantChat.at=0;assistantChat.shareProgress=false;}
  else assistantChat.sessions=assistantChat.sessions.filter(x=>x.id!==id);
  if(!assistantHistoryPersist(id===null)){Object.assign(assistantChat,before);area.remove();assistantChatHistory(form);assistantHistoryStatus(form,t('Could not delete saved history. Try again.','Hindi mabura ang na-save na kasaysayan. Subukan muli.'));return}
  if(id===null||id===before.id){window.OJTAttachment?.clear(form);form.elements.shareProgress.checked=false;form.elements.question.value=''}
  area.remove();assistantChatRender(form);assistantChatHistory(form);assistantHistoryStatus(form,id===null?t('All chats cleared.','Nabura lahat ng chat.'):t('Conversation deleted.','Nabura ang pag-uusap.'));form.querySelector('[data-chat-new]')?.focus();
 };
 cancel.focus({preventScroll:true});
}
function assistantChatHistory(form){
 assistantHistoryPruneMemory();assistantHistoryPersist();const list=form.querySelector('[data-chat-history-list]');list.replaceChildren();form.querySelector('.assistant-history-confirm')?.remove();
 const rows=[...(assistantChat.messages.length?[{id:assistantChat.id,at:assistantChat.at,messages:assistantChat.messages}]:[]),...assistantChat.sessions],t=assistantChatText;
 for(const row of rows){
  const wrap=document.createElement('div');wrap.className='assistant-history-item';wrap.dataset.historyId=String(row.id);
  const btn=document.createElement('button');btn.type='button';btn.dataset.chatSession=String(row.id);btn.className='assistant-history-row';
  const title=document.createElement('strong'),date=document.createElement('small');const first=row.messages.find(m=>m.role==='user');title.textContent=(first?.attachment?.name||first?.attachment?.question||first?.content||t('Conversation','Pag-uusap')).slice(0,72);
  date.textContent=row.id===assistantChat.id?t('Current conversation','Kasalukuyang pag-uusap'):new Date(row.at).toLocaleString(uiLanguage()==='fil'?'fil-PH':'en-PH',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});btn.append(title,date);
  const del=document.createElement('button');del.type='button';del.dataset.chatDelete=String(row.id);del.className='assistant-history-delete';del.innerHTML=ico('trash');del.setAttribute('aria-label',t('Delete conversation: ','Burahin ang pag-uusap: ')+title.textContent);del.title=t('Delete conversation','Burahin ang pag-uusap');del.disabled=!!assistantChat.controller;del.onclick=()=>assistantHistoryConfirmation(form,row.id);
  wrap.append(btn,del);list.append(wrap)
 }
 if(!rows.length){const p=document.createElement('p');p.className='muted';p.textContent=t('No conversations yet.','Wala pang pag-uusap.');list.append(p)}
 const all=form.querySelector('[data-chat-clear-all]');if(all){all.hidden=!rows.length&&!assistantChat.historyError;all.disabled=!!assistantChat.controller}assistantHistoryStatus(form,assistantHistoryNotice());
}
function assistantChatView(form,view){
 form.querySelectorAll('[data-chat-panel]').forEach(panel=>panel.hidden=panel.dataset.chatPanel!==view);
 form.querySelectorAll('[data-chat-view]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.chatView===view)));
 let menu=form.querySelector('.assistant-head-menu');if(menu)menu.open=false;if(view==='history')assistantChatHistory(form);if(view==='privacy')assistantProgressRender(form);
}
function openAssistantChat(){
 if(DEMO)return;assistantHistoryHydrate();assistantHistoryPruneMemory();assistantHistoryPersist();
 const t=assistantChatText,dialog=by('dialog');dialog.classList.add('assistant-chat-dialog');
 const topic=(id,en,fil)=>'<button type="button" data-chat-topic="'+id+'">'+safe(t(en,fil))+'</button>';
 showDialog('<form id="assistantChatForm"><div class="assistant-chat-head"><details class="assistant-head-menu"><summary class="assistant-head-icon" aria-label="'+safe(t('Chat menu','Menu ng chat'))+'" title="'+safe(t('Chat menu','Menu ng chat'))+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16M4 16h10"/></svg></summary><div class="assistant-menu-popover"><button class="assistant-head-icon" type="button" data-chat-view="history" aria-pressed="false" aria-label="'+safe(t('Chat history','Kasaysayan ng chat'))+'" title="'+safe(t('Chat history','Kasaysayan ng chat'))+'">'+ico('clock')+'<span>'+safe(t('Chat History','Kasaysayan ng chat'))+'</span></button><button class="assistant-head-icon" type="button" data-chat-view="privacy" aria-pressed="false" aria-label="'+safe(t('Privacy settings','Privacy settings'))+'" title="'+safe(t('Privacy settings','Privacy settings'))+'">'+ico('shield')+'<span>'+safe(t('Privacy settings','Privacy settings'))+'</span></button></div></details><div class="assistant-head-identity"><div class="assistant-head-title"><h2 class="assistant-title-wordmark" tabindex="-1" aria-label="Tanaw AI Assistant"><img class="navbar-wordmark tanaw-navbar-logo" src="logo.png" width="32" height="32" alt="" aria-hidden="true"><span>Tanaw AI Assistant</span></h2><small><i></i><span data-assistant-availability>'+safe(t('Local & Online','Lokal at Online'))+'</span></small></div></div><button class="assistant-head-icon" type="button" data-action="close" aria-label="'+safe(t('Close','Isara'))+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div><section class="assistant-chat-panel" data-chat-panel="chat"><div class="assistant-chat-messages" role="log" aria-live="polite"></div><div class="assistant-chat-composer"><button type="button" class="assistant-summary-chip" data-chat-view="privacy" data-shared-summary-badge hidden aria-label="'+safe(t('Progress sharing is on. Open privacy settings.','Naka-on ang pagbabahagi ng progreso. Buksan ang privacy settings.'))+'">'+safe(t('Progress sharing on','Nakabukas ang pagbabahagi'))+' '+ico('chevron')+'</button><div class="assistant-compose-row"><details class="assistant-quick"><summary class="assistant-plus" aria-label="'+safe(t('Add attachment','Magdagdag ng attachment'))+'" title="'+safe(t('Add attachment','Magdagdag ng attachment'))+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary><div class="assistant-quick-popover"><div class="assistant-attachments" aria-label="'+safe(t('Attachments','Mga attachment'))+'"></div></div></details><label class="assistant-sr-only" for="assistantQuestion">'+safe(t('Your question','Ang tanong mo'))+'</label><textarea id="assistantQuestion" name="question" rows="1" maxlength="5000" enterkeyhint="enter" placeholder="'+safe(t('Message Tanaw AI Assistant…','Mensahe sa Tanaw AI Assistant…'))+'"></textarea><button type="submit" class="assistant-send" aria-label="'+safe(t('Send','Ipadala'))+'" title="'+safe(t('Send','Ipadala'))+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6"/></svg></button><button type="button" class="assistant-send assistant-stop" data-chat-cancel hidden aria-label="'+safe(t('Stop reply','Itigil ang sagot'))+'" title="'+safe(t('Stop reply','Itigil ang sagot'))+'"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="8" height="8" rx="1.5" fill="currentColor" stroke="none"/></svg></button></div><div class="assistant-chat-footer"><small class="assistant-chat-status" role="status" aria-live="polite"></small></div></div></section><section class="assistant-chat-panel assistant-side-panel" data-chat-panel="history" hidden><button class="assistant-back-link" type="button" data-chat-view="chat">‹ '+safe(t('Back to chat','Bumalik sa chat'))+'</button><div class="assistant-history-head"><h3>'+safe(t('Chat History','Kasaysayan ng chat'))+'</h3><button type="button" data-chat-new class="btn">'+safe(t('+ New chat','+ Bagong chat'))+'</button></div><p class="assistant-history-note">'+safe(t('Up to 5 chats, kept on this device for 30 days after last activity. Expired chats are removed when Tanaw opens or saves history. Older exchanges may be removed when limits are reached.','Hanggang 5 chat sa device sa loob ng 30 araw mula sa huling aktibidad. Inaalis ang expired na chat kapag binuksan ang Tanaw o sine-save ang kasaysayan. Maaaring alisin ang mas lumang palitan kapag naabot ang limitasyon.'))+'</p><div data-chat-history-list class="assistant-history-list"></div><p class="assistant-history-status" data-chat-history-status role="status" aria-live="polite"></p><button type="button" data-chat-clear-all class="assistant-clear-link">'+safe(t('Clear all chats','Burahin lahat ng chat'))+'</button></section><section class="assistant-chat-panel assistant-side-panel" data-chat-panel="privacy" hidden><button class="assistant-back-link" type="button" data-chat-view="chat">‹ '+safe(t('Back to chat','Bumalik sa chat'))+'</button><h3>'+safe(t('Privacy & Settings','Privacy at settings'))+'</h3><div class="assistant-privacy-card"><strong>'+safe(t('What is shared?','Ano ang ibinabahagi?'))+'</strong><p>'+safe(t('Only when you tap Send for an online question, your typed text, selected document excerpt and limited recent online messages from this conversation go to Cloudflare. English, Filipino, Waray or mixed notes are accepted; replies are in English. Original files, photos, raw attendance and profile details are not attached automatically. Review excerpts and avoid confidential details. Local insights stay on this device.','Kapag pinindot mo ang Send para sa online na tanong, ang iyong text, piniling bahagi ng dokumento at limitadong kamakailang online na mensahe mula sa chat na ito ay ipinapadala sa Cloudflare. Tinatanggap ang English, Filipino, Waray o halo-halong tala; English ang sagot. Hindi awtomatikong ina-attach ang orihinal na file, larawan, hilaw na tala ng pagpasok o detalye ng profile. Suriin ang piniling text at iwasan ang kumpidensiyal na detalye. Lokal sa device ang mga lokal na gabay.'))+'</p></div><div class="assistant-privacy-card assistant-summary-settings"><strong>'+safe(t('Progress sharing','Pagbabahagi ng progreso'))+'</strong><p>'+safe(t('Off by default. If enabled, online questions may include only the summary below: credited hours, record counts, checklist status and approved-schedule estimate. It is not included in local guidance or writing drafts based only on your notes.','Naka-off bilang default. Kapag naka-on, maaaring kasama lamang ang buod sa ibaba sa online na tanong: nabilang na oras, bilang ng tala, checklist at tantiya ng aprubadong iskedyul. Hindi ito kasama sa lokal na gabay o draft na batay lamang sa iyong tala.'))+'</p><label class="assistant-chat-optin"><input type="checkbox" name="shareProgress" '+(assistantChat.shareProgress?'checked':'')+'><span>'+safe(t('Share progress summary','Ibahagi ang buod ng progreso'))+'</span></label><section class="assistant-chat-progress" data-chat-progress hidden></section></div><div class="assistant-privacy-card"><strong>'+safe(t('Local chat history','Lokal na kasaysayan ng chat'))+'</strong><p>'+safe(t('Completed text chats are saved only on this device: up to 5 chats, 6 recent exchanges each, 512 KB total, for 30 days after last activity. Delete chats anytime. Unsent drafts, attachment excerpts and answers using them, generated files and record-based answers are not retained. Chats are not backed up or synced to Drive. Clearing app or browser data deletes them. Where supported, App Lock protects access, not storage encryption. Avoid confidential text.','Ang natapos na text chat ay sine-save lamang sa device: hanggang 5 chat, 6 na kamakailang palitan bawat isa, 512 KB lahat, sa loob ng 30 araw mula sa huling aktibidad. Burahin anumang oras. Hindi iniimbak ang hindi naipadalang draft, bahagi ng attachment at mga sagot na gumagamit nito, nabuong file at sagot mula sa mga tala. Hindi bina-backup o sine-sync sa Drive. Nabubura kapag nilinis ang data ng app o browser. Kung suportado, pinoprotektahan ng App Lock ang access, hindi ang storage encryption. Iwasan ang kumpidensiyal na teksto.'))+'</p></div><button class="assistant-clear-link" type="button" data-chat-clear>'+safe(t('Clear current chat','Burahin ang kasalukuyang chat'))+'</button></section></form>');
 const f=by('assistantChatForm');assistantChatRender(f);f.querySelector('.assistant-title-wordmark').focus({preventScroll:true});const availability=()=>{dialog.classList.toggle('assistant-offline',!navigator.onLine);f.querySelector('[data-assistant-availability]').textContent=navigator.onLine?t('Local & Online','Lokal at Online'):t('Local · Offline','Lokal · Offline')};availability();window.addEventListener('online',availability);window.addEventListener('offline',availability);if(assistantHistoryNotice())assistantChatStatus(f,assistantHistoryNotice());else if(!navigator.onLine)assistantChatStatus(f,t('Offline. Local insights and saved chats still work.','Offline. Gumagana pa rin ang lokal na gabay at mga na-save na chat.'));
 const cleanupViewport=fitAssistantViewport(dialog,f);
 f.addEventListener('submit',e=>{e.preventDefault();assistantChatSend(f)});
 f.elements.question.addEventListener('input',()=>assistantComposerSync(f));
 f.addEventListener('click',e=>{
  if(!e.target.closest('.assistant-head-menu'))f.querySelector('.assistant-head-menu').open=false;if(!e.target.closest('.assistant-quick'))f.querySelector('.assistant-quick').open=false;
  const topicBtn=e.target.closest('[data-chat-topic]'),nav=e.target.closest('[data-chat-nav]'),view=e.target.closest('[data-chat-view]'),session=e.target.closest('[data-chat-session]');
  if(topicBtn){f.querySelector('.assistant-quick').open=false;const topic=topicBtn.dataset.chatTopic;if(topic.startsWith('writing')){f.elements.question.value=({ 'writing-observation':'Help me write my OJT Observation.', 'writing-learning':'Help me write what I learned during OJT.', 'writing-conclusion':'Help me write my OJT Conclusion.' }[topic]||'Help me write an accomplishment report.');assistantChatSend(f,topic)}else{f.elements.question.value=topicBtn.textContent;assistantChatSend(f,topic)}return}
  if(nav){assistantChatNavigate(nav.dataset.chatNav);return}
  if(view){assistantChatView(f,view.dataset.chatView);return}
  if(session){assistantChatRestore(f,Number(session.dataset.chatSession));return}
 });
 f.querySelector('[data-chat-new]').addEventListener('click',()=>assistantChatNew(f));
 f.querySelector('[data-chat-clear]').addEventListener('click',()=>{assistantChatView(f,'history');if(assistantChat.messages.length)assistantHistoryConfirmation(f,assistantChat.id)});
 f.querySelector('[data-chat-clear-all]').addEventListener('click',()=>assistantHistoryConfirmation(f,null));
 f.querySelector('[data-chat-cancel]').addEventListener('click',()=>assistantChat.controller?.abort('cancel'));
 f.elements.shareProgress.addEventListener('change',()=>{assistantChat.shareProgress=f.elements.shareProgress.checked;assistantProgressRender(f);if(!assistantChat.shareProgress){assistantChat.messages=assistantChat.messages.map(m=>m.sharedProgress?{...m,privateOnly:true}:m);assistantChat.sessions=assistantChat.sessions.map(session=>session.shareProgress?{...session,shareProgress:false,messages:session.messages.map(m=>({...m,privateOnly:true}))}:session);assistantChatFinish(f);assistantChatStatus(f,assistantHistoryNotice()||t('Progress sharing is off. Previously shared progress will not be sent again.','Naka-off ang pagbabahagi ng progreso. Hindi na muling ipapadala ang dating ibinahaging progreso.'))}});
 dialog.addEventListener('close',()=>{cleanupViewport();window.removeEventListener('online',availability);window.removeEventListener('offline',availability);if(dialog.open&&by('assistantChatForm')!==f)return;dialog.classList.remove('assistant-chat-dialog');dialog.classList.remove('assistant-offline');if(assistantChat.controller){const c=assistantChat.controller;assistantChat.controller=null;c.abort('cancel')}},{once:true});
}
function journalAIControl(){
 if(DEMO)return '';
 const t=assistantChatText;
 return '<section class="journal-ai field full"><div class="journal-ai-actions"><button class="btn secondary soft" type="button" data-journal-ai="generate">'+ico('edit')+' '+t('AI Translate to English','AI: Isalin sa English')+'</button><button class="btn secondary" type="button" data-journal-ai="offline">'+t('Format Offline','Ayusin offline')+'</button></div><div class="journal-ai-privacy"><p class="journal-ai-online-note">'+t('AI sends only these highlights to Cloudflare. Avoid confidential details.','Sa AI, ang mga detalye lang na ito ang ipinapadala sa Cloudflare. Iwasan ang kumpidensiyal na impormasyon.')+'</p><details class="journal-ai-info"><summary>ⓘ '+t('How it works','Paano gumagana')+'</summary><p>'+t('AI translates and polishes your own words in English online. Review all facts before using the draft. Offline formatting only fixes spacing and punctuation. AI limit: 1,200 characters per field, 1,800 total.','Isinasalin at inaayos ng AI ang sarili mong salita sa English online. Suriin ang lahat ng detalye bago gamitin. Spacing at bantas lang ang inaayos offline. Limitasyon ng AI: 1,200 character kada field, 1,800 sa kabuuan.')+'</p></details></div><small class="journal-local-hint" aria-live="polite" hidden></small><div class="journal-ai-status" role="status" aria-live="polite"></div><button class="btn secondary" type="button" data-journal-ai="cancel" hidden>'+t('Cancel request','Kanselahin ang kahilingan')+'</button><div class="journal-ai-preview" hidden><div class="journal-ai-review"><div class="journal-draft-heading"><strong>'+t('Review English Draft','Suriin ang draft')+'</strong><span class="journal-draft-mode" data-journal-draft-mode></span></div><small data-journal-draft-source>'+t('Check all facts before using.','Suriin ang lahat ng detalye bago gamitin.')+'</small></div><div data-journal-ai-content></div><div class="journal-ai-buttons"><button class="btn secondary" type="button" data-journal-ai="discard">'+t('Dismiss','Isara')+'</button><button class="btn primary" type="button" data-journal-ai="apply">'+t('Use draft','Gamitin ang draft')+'</button></div></div></section>';
}
function entryJournalCard(e){
 return (uiLanguage()==="fil"?"<section class=\"entry-journal field full\"><h3>Ulat ng mga Nagawa</h3><details class=\"journal-highlight-details\" open><summary>Mahahalagang detalye ng araw</summary><div class=\"journal-fields\"><label class=\"field\">Obserbasyon<textarea name=\"notes\" rows=\"2\" placeholder=\"Mga gawain o obserbasyon\">":"<section class=\"entry-journal field full\"><h3>Accomplishment Report</h3><details class=\"journal-highlight-details\" open><summary>Daily highlights</summary><div class=\"journal-fields\"><label class=\"field\">Observation<textarea name=\"notes\" rows=\"2\" placeholder=\"Tasks or observations\">")+safe(e.notes)+(uiLanguage()==="fil"?"</textarea></label><label class=\"field\">Natutuhan <small class=\"muted\">Opsiyonal</small><textarea name=\"learned\" rows=\"2\" maxlength=\"4000\" placeholder=\"Mga kasanayan o kaalaman\">":"</textarea></label><label class=\"field\">Something Learned <small class=\"muted\">Optional</small><textarea name=\"learned\" rows=\"2\" maxlength=\"4000\" placeholder=\"Skills or insights\">")+safe(e.learned||'')+(uiLanguage()==="fil"?"</textarea></label><label class=\"field\">Konklusyon <small class=\"muted\">Opsiyonal</small><textarea name=\"conclusion\" rows=\"2\" maxlength=\"4000\" placeholder=\"Pangunahing natutuhan o susunod na hakbang\">":"</textarea></label><label class=\"field\">Conclusion <small class=\"muted\">Optional</small><textarea name=\"conclusion\" rows=\"2\" maxlength=\"4000\" placeholder=\"Takeaway or next step\">")+safe(e.conclusion||'')+'</textarea></label></div></details>'+journalAIControl()+'</section>';
}
function detectedJournalLanguage(input,reported){
 const values=Object.values(input).join(' ').toLowerCase();
 const wr=/\b(?:nahibaro|nabaro|nabaruan|ginbulig|ginhimo|ngan|diri|masayon|han|paonan-o)\b/.test(values)||/\bhin\b.*\b(?:ha|an|han)\b/.test(values);
 const tl=/\b(?:natutunan|natutuhan|kanina|yung|tapos|pala|napadali|paano|tatlong|maayos)\b/.test(values);
 if(wr&&tl)return 'Mixed';
 return ['English','Filipino','Waray','Mixed'].includes(reported)?reported:(wr?'Waray':tl?'Filipino':'');
}
function renderCombinedJournalDraft(form,draft,mode='offline',detected=''){
 const badge=form.querySelector('[data-journal-draft-mode]'),source=form.querySelector('[data-journal-draft-source]');
 const apply=form.querySelector('[data-journal-ai=apply]');if(apply)apply.textContent=mode==='ai'?(uiLanguage()==='fil'?'Gamitin ang salin':'Use translation'):(uiLanguage()==='fil'?'Gamitin ang format':'Use formatted text');
 if(badge)badge.textContent=mode==='ai'?(uiLanguage()==='fil'?'Salin · English':'English translation'):(uiLanguage()==='fil'?'Format · Offline':'Offline formatting');
 if(source)source.textContent=mode==='ai'?(detected?tr('Likely input language: ')+detected+tr('. Review the translated facts.'):tr('Review the translated facts before using.')):tr('Original language retained. Offline formatting does not translate or generate new content.');
 const t=assistantChatText,heading=form.querySelector('.journal-draft-heading strong');
 if(heading)heading.textContent=mode==='ai'?t('Review English Draft','Suriin ang English na draft'):t('Review Formatted Text','Suriin ang inayos na teksto');
 const content=form.querySelector('[data-journal-ai-content]');const labels={observation:t('Observation','Obserbasyon'),learned:t('Something Learned','Natutuhan'),conclusion:t('Conclusion','Konklusyon')};
 content.replaceChildren(...journalAIKeys.filter(k=>String(draft[k]||'').trim()).map(k=>{const row=document.createElement('div'),label=document.createElement('strong'),p=document.createElement('p');label.textContent=labels[k];p.textContent=draft[k].trim();row.append(label,p);return row}));
}
function currentHighlights(form){return Object.fromEntries(journalAIKeys.map(k=>[k,String(form.elements[journalAIFields[k]]?.value||'').trim()]))}
function journalAIStatus(form,message){const status=form.querySelector('.journal-ai-status');if(status){status.textContent=tr(message);status.classList.toggle('draft-ready',message==='Draft ready. Review it before using.'||message===tr('Draft ready. Review it before using.'))}const hint=form.querySelector('.journal-local-hint');if(hint)hint.hidden=true}
function revealJournalDraft(form){const preview=form.querySelector('.journal-ai-preview');preview.hidden=false;form.querySelector('.journal-highlight-details').open=false;form.querySelector('.journal-ai').classList.add('reviewing-draft');requestAnimationFrame(()=>{if(form.isConnected&&!preview.hidden)preview.scrollIntoView({block:'nearest',behavior:'auto'})})}
function journalAIReset(form,s){form.querySelector('.journal-ai-preview').hidden=true;form.querySelector('.journal-highlight-details').open=true;form.querySelector('.journal-ai').classList.remove('reviewing-draft');form.querySelector('[data-journal-ai-content]').textContent='';s.draft=null}
function journalAISetBusy(form,busy){form.querySelector('[data-journal-ai=generate]').disabled=busy;form.querySelector('[data-journal-ai=offline]').disabled=busy;form.querySelector('[data-journal-ai=cancel]').hidden=!busy;form.querySelector('.journal-ai').setAttribute('aria-busy',String(busy))}
function journalLocalHint(form){
 const h=form?.querySelector('.journal-local-hint');if(!h)return;
 h.textContent='';h.hidden=true;
}
function journalOfflineFormat(form,s){
 if(s.controller)return;
 const input=currentHighlights(form);
 if(!Object.values(input).some(Boolean)){journalAIStatus(form,'Enter your own highlights first.');return}
 journalAIReset(form,s);s.snapshot=JSON.stringify(input);
 s.mode='offline';s.draft=Object.fromEntries(journalAIKeys.map(k=>[k,input[k].split(/\r?\n/).map(v=>v.trim().replace(/^(?:[-•*]|\d+[.)])\s+/,'').replace(/[ \t]+/g,' ').replace(/\s+(?:ha){2,}[.!?]*$/i,'').trim()).filter(Boolean).map(v=>{const sentence=v.replace(/^\p{L}/u,c=>c.toUpperCase());return /[.!?]$/.test(sentence)?sentence:sentence+'.'}).join(' ')]));
 renderCombinedJournalDraft(form,s.draft,'offline');
 revealJournalDraft(form);
 journalAIStatus(form,'Offline formatting only. No translation or new content.');
}
async function journalAIGenerate(form,s){
 if(s.controller)return;
 if(!navigator.onLine){journalAIStatus(form,'Offline. Format text or edit normally; translation needs internet.');return}
 const input=currentHighlights(form),snapshot=JSON.stringify(input),values=Object.values(input);
 if(!values.some(Boolean)){journalAIStatus(form,assistantChatText('Add highlights first.','Maglagay muna ng detalye.'));return}
 if(values.some(v=>v.length>1200)||values.join('').length>1800){journalAIStatus(form,assistantChatText('AI limit: 1,200 per field · 1,800 total.','Limitasyon: 1,200 kada field · 1,800 lahat.'));return}
 const endpoint=journalAIEndpoint();if(!endpoint){journalAIStatus(form,'AI service is not configured. You can keep writing manually.');return}
 journalAIReset(form,s);s.controller=new AbortController();const controller=s.controller;
 journalAISetBusy(form,true);journalAIStatus(form,'Translating highlights…');
 const timer=setTimeout(()=>controller.abort('timeout'),35000);
 try{
  const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:snapshot,credentials:'omit',cache:'no-store',redirect:'error',signal:controller.signal});
  if(!response.ok)throw Error(response.status===429?'Free translation limit reached. Try later or format offline.':response.status===422?'The AI could not confidently translate your highlights. Clarify unfamiliar words and try again.':'AI is temporarily unavailable. Format offline or continue manually.');
  const result=await response.json();
  const obj=result?.draft;if(!obj||journalAIKeys.some(k=>typeof obj[k]!=='string'||obj[k].length>1800||!!input[k]!==!!obj[k].trim()))throw Error('The AI draft was incomplete. Your highlights are unchanged.');
  const plain=v=>String(v).normalize('NFKC').toLowerCase().replace(/[\p{P}\s]+/gu,'');
  if(journalAIKeys.some(k=>input[k]&&plain(input[k])===plain(obj[k])&&/^(?:Filipino|Waray|Mixed)$/.test(detectedJournalLanguage({[k]:input[k]},''))))throw Error('The AI could not confidently translate every field. Your highlights are unchanged.');
  if(!form.isConnected||s.controller!==controller)return;
  if(JSON.stringify(currentHighlights(form))!==snapshot){journalAIStatus(form,'Your text changed during translation. Translate again to use the latest highlights.');return}
  s.snapshot=snapshot;s.draft=obj;s.mode='ai';
  renderCombinedJournalDraft(form,obj,'ai',detectedJournalLanguage(input,result.detectedLanguage));
  revealJournalDraft(form);journalAIStatus(form,'Draft ready. Review it before using.');
 }catch(e){
  if(form.isConnected&&s.controller===controller)journalAIStatus(form,controller.signal.aborted?(controller.signal.reason==='timeout'?'AI request timed out. Your highlights are safe.':'Request canceled. Your highlights are safe.'):(e.message?.startsWith('Free AI')||e.message?.startsWith('Free translation')||e.message?.startsWith('AI is')||e.message?.startsWith('The AI')?e.message:'AI unavailable. Your highlights are unchanged.'));
 }finally{clearTimeout(timer);if(s.controller===controller){s.controller=null;if(form.isConnected)journalAISetBusy(form,false)}}
}
function journalAIOnClick(ev){
 const button=ev.target.closest('[data-journal-ai]'),form=button?.closest('#entryForm');if(!form)return;
 ev.preventDefault();let s=journalAIStates.get(form);if(!s){s={controller:null,draft:null,snapshot:''};journalAIStates.set(form,s)}
 switch(button.dataset.journalAi){
 case 'generate':journalAIGenerate(form,s);break;
 case 'offline':journalOfflineFormat(form,s);break;
 case 'cancel':s.controller?.abort('cancel');break;
 case 'discard':journalAIReset(form,s);journalAIStatus(form,tr("Draft dismissed. Your highlights are unchanged."));break;
 case 'apply':
  if(!s.draft)return;
  if(JSON.stringify(currentHighlights(form))!==s.snapshot){journalAIReset(form,s);journalAIStatus(form,tr("Your text changed. Generate a new draft if needed."));return}
  for(const k of journalAIKeys)if(s.draft[k])form.elements[journalAIFields[k]].value=s.draft[k];
  const mode=s.mode;journalAIReset(form,s);journalAIStatus(form,mode==='ai'?'English translation inserted. Save entry to keep it.':'Offline formatting applied. Save entry to keep it.');refreshCalc();break;
 }
}

// A single incomplete Time In on today's NEW form becomes the same local timer draft.
// Historic or mixed incomplete work logs retain the existing complete-pair validation.
function manualTimeInPlan(f,e,now=Date.now()){
 const t=assistantChatText;if(!f||f.dataset.old||f.dataset.liveSession||f.dataset.logIndex!==''||e.status!=='Present')return null;
 const filled=['amIn','amOut','pmIn','pmOut'].filter(k=>e[k]);if(filled.length!==1||!filled[0].endsWith('In'))return null;
 const slot=filled[0].slice(0,2),date=e.date,time=e[filled[0]],start=Date.parse(date+'T'+time+':00+08:00'),m=timeValue(time),current=timeValue(liveTime(now));
 const fail=(en,fil)=>({error:t(en,fil),slot});
 if(date!==today()||date!==liveDate(now))return fail('Time In-only drafts are for today. Enter both actual times for a previous day.','Para sa ngayong araw lamang ang Time In draft. Ilagay ang dalawang aktuwal na oras para sa nakaraang petsa.');
 if(!profileReady()||date<state.profile.start||signedWeek(date)||!scheduleForDate(date))return fail('Use an approved working day before starting a Time In draft.','Gumamit ng aprubadong araw ng trabaho bago mag-save ng Time In.');
 if(liveSession())return fail('A Time In draft already exists. Return to Today’s attendance to finish or review it.','May umiiral nang Time In draft. Bumalik sa Pagpasok ngayong araw para tapusin o suriin ito.');
 const [lo,hi]=SESSION_CREDIT_WINDOWS[slot],actualSlot=m<720?'am':'pm';
 if(!Number.isFinite(start)||start>now)return fail('Time In cannot be in the future.','Hindi maaaring nasa hinaharap ang Time In.');
 if(actualSlot!==slot||m>=hi||current>=hi||(slot==='pm'&&current<720))return fail('Choose the correct active morning or afternoon session. For finished shifts, enter both actual times.','Piliin ang tamang aktibong sesyon. Para sa natapos na shift, ilagay ang parehong aktuwal na oras.');
 const existing=state.entries.find(x=>x.date===date);
 if(existing&&(existing.status!=='Present'||spansOf(existing,slot).some(([a,b])=>m<b)))return fail('This Time In conflicts with an existing saved record. Review the saved log first.','May salungat na naka-save na tala. Suriin muna ang umiiral na record.');
 if([e.notes,e.learned,e.conclusion].some(x=>String(x||'').trim()))return fail('Save Time In alone, without a report. Add your notes when you complete attendance.','I-save ang Time In lamang, walang ulat. Magdagdag ng tala kapag kumpleto na ang pagpasok.');
 return {slot,start,date,error:''};
}
function createManualTimeIn(f,e){
 const plan=manualTimeInPlan(f,e);if(!plan)return false;
 if(plan.error){by('entryError').textContent=plan.error;return true;}
 const now=Date.now(),s={id:now.toString(36)+'-'+Math.random().toString(36).slice(2,10),start:plan.start,end:null};
 if(!changeLiveSession(s)){by('entryError').textContent=assistantChatText('Time In was not saved. Reload and try again.','Hindi na-save ang Time In. I-reload at subukan muli.');return true;}
 closeDialog();if(screen!=='daily')navigate('daily');else render();toast(assistantChatText('Time In saved. Return later for Time Out.','Na-save ang Time In. Bumalik mamaya para sa Time Out.'));return true;
}
function activeManualTimeOutPlan(f,e,session,now=Date.now()){
 const t=assistantChatText;if(!session||session.end!==null||f.dataset.liveActive!=='true')return {error:t('Session changed. Reopen it.','Nagbago ang sesyon. Buksan muli.')};
 const v=liveSessionDraft(session,now),slot=v.slot,key=slot+'In',out=slot+'Out';
 if(e[key]!==liveTime(session.start)||['amIn','amOut','pmIn','pmOut'].some(k=>k!==key&&k!==out&&e[k]))return {error:t('Keep the saved Time In and its session unchanged.','Panatilihin ang naka-save na Time In at sesyon.')};
 const end=Date.parse(v.date+'T'+e[out]+':00+08:00');
 if(e[out]&&Number.isFinite(end)&&end>now&&v.date===today())return {error:t('Time Out is in the future. Save it when that time has passed.','Nasa hinaharap pa ang Time Out. I-save kapag lumipas na ang oras na iyon.')};
 if(!e[out]||!Number.isFinite(end)||end<=session.start||v.date!==today()||liveDate(end)!==v.date)return {error:t('Enter an actual Time Out after Time In, on the same day.','Ilagay ang aktuwal na Time Out na mas huli sa Time In sa parehong araw.')};
 return {end,error:''};
}
function entryDialog(id,selectedDate=today(),logIndex=null,liveDraft=null,liveId='',reportOnly=false){const running=liveSession();if(!id&&!liveId&&!liveDraft&&logIndex===null&&selectedDate===today()&&running&&running.end===null&&liveDate(running.start)===today()){const v=liveSessionDraft(running);const draft={...v.draft,[v.slot+'Out']:''};entryDialog(null,selectedDate,null,draft,running.id);return}const liveActive=!!liveId&&running?.id===liveId&&running.end===null;if(signedWeek(id||selectedDate)){recordLockDialog(id||selectedDate);return}if(state.profile.start&&state.profile.start>today()&&!id){showDialog((uiLanguage()==="fil"?"<div class=\"dialog-head\"><h2>Hindi pa nagsisimula ang internship</h2><button class=\"icon\" data-action=\"close\" aria-label=\"Isara\">":"<div class=\"dialog-head\"><h2>Internship has not started</h2><button class=\"icon\" data-action=\"close\" aria-label=\"Close\">")+ico('x')+'</button></div><p>'+safe(tr('Your approved first working day is'))+' '+safe(displayDate(state.profile.start))+safe(tr('. Actual attendance can be logged starting on that date.'))+'</p>');return}if(!state.profile.start){showDialog((uiLanguage()==="fil"?"<div class=\"dialog-head\"><h2>I-set up muna ang internship</h2><button class=\"icon\" data-action=\"close\" aria-label=\"Isara\">":"<div class=\"dialog-head\"><h2>Set up internship first</h2><button class=\"icon\" data-action=\"close\" aria-label=\"Close\">")+ico('x')+(uiLanguage()==="fil"?"</button></div><p>Ilagay ang aprubadong unang araw upang mabilang lamang ang oras sa panahon ng internship.</p><div class=\"form-actions\">":"</button></div><p>Enter your approved first day so hours are counted only during your internship.</p><div class=\"form-actions\">")+btn(tr("Go to settings"),'setup','settings')+'</div>');return}
let existing=state.entries.find(x=>x.date===id);if(existing?.logs?.length>1&&logIndex===null){manageLogs(id);return}let e=existing&&logIndex!==null?{...existing,...logsOf(existing)[logIndex],learned:logsOf(existing)[logIndex]?.learned||'',conclusion:logsOf(existing)[logIndex]?.conclusion||'',logs:undefined}:existing||liveDraft||{date:selectedDate<state.profile.start?state.profile.start:selectedDate,status:'Present',amIn:'',amOut:'',pmIn:'',pmOut:'',scheduled:newLogScheduledHours(selectedDate<state.profile.start?state.profile.start:selectedDate),notes:'',activityRating:''};showDialog('<div class="dialog-head"><div><h2>'+safe(reportOnly?assistantChatText('Accomplishment Report','Ulat ng mga nagawa'):liveActive?assistantChatText('Complete Attendance','Kumpletuhin ang pagpasok'):(uiLanguage()==='fil'?tr(id?'Edit work log':'New work log'):(id?'Edit Work Log':'New Work Log')))+(uiLanguage()==="fil"?"</h2><small>Itala ang aktuwal na shift. 8:00 AM–12:00 PM at 1:00–5:00 PM lamang (4h bawat sesyon, 8h bawat araw).</small></div><button class=\"icon\" data-action=\"close\" aria-label=\"Isara\">":"</h2><small>Log actual shifts. Credit: 8:00 AM–12:00 PM and 1:00–5:00 PM only (4h each, 8h/day).</small></div><button class=\"icon\" data-action=\"close\" aria-label=\"Close\">")+ico('x')+'</button></div><form id="entryForm" data-old="'+safe(id||'')+'" data-log-index="'+(logIndex===null?'':logIndex)+'" data-live-session="'+safe(liveId)+'" data-live-active="'+String(liveActive)+'" data-report-only="'+String(reportOnly)+'">'+(!id&&!liveId&&!liveDraft&&e.date===today()?'<p class="manual-live-hint">'+safe(assistantChatText('Only starting work? Use Time In in Daily Log. This form is for completed shifts; the report is optional.','Magsisimula pa lang? Gamitin ang Time In sa Daily Log. Para sa natapos na shift ang form na ito; opsyonal ang ulat.'))+'</p>':'')+(liveId?(uiLanguage()==="fil"?"<p class=\"live-review-hint\" data-live-review-hint>Suriin ang aktuwal na oras bago mag-save.</p>":"<p class=\"live-review-hint\" data-live-review-hint>Verify the actual times before saving.</p>"):'')+'<div class="formgrid">'+inputfield('date',tr("Date"),'date',e.date,'required min="'+safe(state.profile.start)+'" max="'+today()+'"'+(logIndex!==null||liveId?' readonly':''))+''+entryStatusField(e.status,logIndex!==null||!!liveId,!!liveId)+'</div><div id="sameDayNotice" class="same-day-notice" role="status" hidden></div><div id="shiftNotice" class="shift-notice" role="status" hidden>'+ico('info')+(uiLanguage()==="fil"?"<div><strong id=\"shiftNoticeTitle\"></strong><small>Piliin ang Pumasok para maglagay ng oras sa umaga o hapon.</small></div></div><div id=\"shiftFields\" class=\"fields\" style=\"margin-top:16px\">":"<div><strong id=\"shiftNoticeTitle\"></strong><small>To enter AM or PM times, select Present.</small></div></div><div id=\"shiftFields\" class=\"fields\" style=\"margin-top:16px\">")+(!id&&!liveId?'<button type="button" class="btn secondary quick-shift" data-action="standardShift">'+ico('clock')+(uiLanguage()==="fil"?" Punan ang karaniwang 8-oras na shift</button>":" Fill standard 8h shift</button>"):'')+'<fieldset class="time-group"><legend><span class="entry-shift-icon morning">'+ico('sunrise')+(uiLanguage()==="fil"?"</span>Umaga</legend><div class=\"time-group-grid\">":"</span>Morning</legend><div class=\"time-group-grid\">")+timeField('amIn',timeLabels.amIn,e.amIn)+timeField('amOut',timeLabels.amOut,e.amOut)+'</div></fieldset><fieldset class="time-group"><legend><span class="entry-shift-icon afternoon">'+ico('sun')+(uiLanguage()==="fil"?"</span>Hapon</legend><div class=\"time-group-grid\">":"</span>Afternoon</legend><div class=\"time-group-grid\">")+timeField('pmIn',timeLabels.pmIn,e.pmIn)+timeField('pmOut',timeLabels.pmOut,e.pmOut)+'</div></fieldset>'+infoDisclosure('time-entry',tr("How to enter time"),tr("Type 800 for 8:00. Morning Time In is AM; Morning Time Out can be AM or PM. Afternoon times are PM. Leave unused sessions blank. Record actual times; only 8:00 AM–12:00 PM and 1:00–5:00 PM in their respective sessions are credited."))+'</div><div class="formgrid entry-details-grid" style="margin-top:16px">'+('<label class="field scheduled-hours-field"><span>'+safe(assistantChatText('Scheduled (h)','Iskedyul (h)'))+'</span><input name="scheduled" type="number" value="'+safe(e.scheduled)+'" min="0" max="24" step="0.25" aria-label="'+safe(tr('Scheduled hours (optional)'))+'"></label>')+(uiLanguage()==="fil"?"<div class=\"field live-hours\"><span data-credit-label>Nabilang (h)</span><div class=\"summarybox\" aria-live=\"polite\"><output id=\"calc\">":"<div class=\"field live-hours\"><span data-credit-label>Credited (h)</span><div class=\"summarybox\" aria-live=\"polite\"><output id=\"calc\">")+hrDisplay(calculate(e).minutes)+(uiLanguage()==="fil"?"</output></div><details class=\"live-credit-detail\" aria-live=\"polite\"><summary><span id=\"calcWorked\">Mga detalye</span><span aria-hidden=\"true\">›</span></summary><small id=\"calcDetail\" class=\"auto-calc\">4h bawat sesyon</small></details></div>":"</output></div><details class=\"live-credit-detail\" aria-live=\"polite\"><summary><span id=\"calcWorked\">Hour details</span><span aria-hidden=\"true\">›</span></summary><small id=\"calcDetail\" class=\"auto-calc\">4h/session</small></details></div>")+(reportOnly?entryJournalCard(e):['notes','learned','conclusion'].map(k=>'<input type="hidden" name="'+k+'" value="'+safe(e[k]||'')+'">').join(''))+correctionReasonControl(!(id&&id<today()||!id&&e.date<today()&&existing))+'</div><div id="entryError" class="err"></div><div class="form-actions">'+btn(tr("Cancel"),'close','',true)+(uiLanguage()==="fil"?"<button class=\"btn\" type=\"submit\">I-save ang tala</button></div></form>":"<button class=\"btn\" type=\"submit\">Save Entry</button></div></form>"));if(reportOnly){const sub=by('dialogContent')?.querySelector('.dialog-head small');if(sub)sub.textContent=displayDate(e.date)+' · '+tr(e.status)+(logIndex!==null?' · '+assistantChatText('Log','Tala')+' '+(logIndex+1):'');}if(liveActive){const f=by('entryForm'),v=liveSessionDraft(running),out=v.slot+'Out';for(const key of Object.keys(timeLabels)){if(key===out)continue;const input=f.querySelector('[data-time-text="'+key+'"]'),period=f.querySelector('[data-action=period][data-id="'+key+'"]');if(input)input.readOnly=true;if(period)period.disabled=true;}const hint=f.querySelector('[data-live-review-hint]');if(hint)hint.textContent=assistantChatText('Time In is saved. Enter your actual Time Out when the session ends. No official hours yet.','Naka-save ang Time In. Ilagay ang aktuwal na Time Out kapag tapos na ang sesyon. Wala pang opisyal na oras.');}enhanceEntrySessionForm(by('entryForm'));refreshCalc();journalLocalHint(by('entryForm'));updateCorrectionReason(by('entryForm'))}
function selectEntrySession(f,slot){
 if(!f||!['am','pm'].includes(slot)||(f.dataset.entrySessionLocked&&slot!==f.dataset.entrySessionLocked))return;
 f.dataset.entrySession=slot;
 for(const pane of f.querySelectorAll('[data-entry-session-pane]'))pane.hidden=pane.dataset.entrySessionPane!==slot;
 for(const button of f.querySelectorAll('[data-entry-session-tab]')){const selected=button.dataset.entrySessionTab===slot;button.setAttribute('aria-pressed',String(selected));button.classList.toggle('active',selected)}
}
function enhanceEntrySessionForm(f){
 if(!f||f.dataset.reportOnly==='true')return;
 const t=assistantChatText,groups=[...f.querySelectorAll('#shiftFields .time-group')];if(groups.length!==2)return;
 const header=by('dialogContent').querySelector('.dialog-head small');if(header)header.textContent=t('Record actual times.','Itala ang aktuwal na oras.');
 f.querySelector('.manual-live-hint')?.remove();
 const slots=['am','pm'];groups.forEach((g,i)=>{g.dataset.entrySessionPane=slots[i]});
 if(f.dataset.liveActive==='true'&&liveSession()){f.dataset.entrySessionLocked=liveSessionDraft(liveSession()).slot;}
 const tabs=document.createElement('div');tabs.className='entry-session-tabs';tabs.setAttribute('role','group');tabs.setAttribute('aria-label',t('Session','Sesyon'));
 tabs.innerHTML=slots.map((slot,i)=>'<button type="button" data-entry-session-tab="'+slot+'" aria-pressed="false">'+ico(i?'sun':'sunrise')+'<span>'+safe(i?t('Afternoon','Hapon'):t('Morning','Umaga'))+'</span><span class="entry-session-mark" aria-hidden="true"></span></button>').join('');
 groups[0].before(tabs);
 if(f.dataset.entrySessionLocked){for(const b of tabs.querySelectorAll('[data-entry-session-tab]'))if(b.dataset.entrySessionTab!==f.dataset.entrySessionLocked){b.disabled=true;b.title=t('Finish this session before adding another.','Tapusin muna ang sesyong ito bago magdagdag ng iba.');}}
 tabs.addEventListener('click',ev=>{const b=ev.target.closest('[data-entry-session-tab]');if(b&&!b.disabled)selectEntrySession(f,b.dataset.entrySessionTab)});
 const preset=f.querySelector('[data-action=standardShift]');if(preset){preset.innerHTML=ico('clock')+' '+safe(t('Fill Standard Session','Punan ang karaniwang sesyon'));groups[1].after(preset)}
 const hint=f.querySelector('[data-live-review-hint]');if(hint&&!f.dataset.liveSession)hint.remove();else if(hint&&f.dataset.entrySessionLocked)hint.textContent=t('Time In saved. Finish this session before adding another.','Naka-save ang Time In. Tapusin muna ang sesyong ito bago magdagdag ng iba.');
 const schedule=f.elements.scheduled;if(schedule){schedule.readOnly=true;schedule.tabIndex=-1;schedule.setAttribute('aria-label',t('Scheduled hours, from your saved schedule','Oras ayon sa naka-save na iskedyul'));const field=schedule.closest('.scheduled-hours-field');if(field){schedule.hidden=true;field.hidden=true;}}
 const am=groups[0].querySelector('[data-time-text=amIn]').value||groups[0].querySelector('[data-time-text=amOut]').value;
 const pm=groups[1].querySelector('[data-time-text=pmIn]').value||groups[1].querySelector('[data-time-text=pmOut]').value;
 const slot=f.dataset.entrySessionLocked||(pm&&!am?'pm':am?'am':timeValue(liveTime(Date.now()))>=13*60?'pm':'am');
 selectEntrySession(f,slot);f.classList.add('entry-compact-sessions');
}
function refreshCalc(){
 let f=by('entryForm');if(!f)return;
 let disabled=f.elements.status.value!=='Present';by('shiftFields').hidden=disabled;by('shiftNotice').hidden=!disabled;
 by('shiftNoticeTitle').textContent=tr(disabled?tr(f.elements.status.value)+tr(' · 0 credited hours'):'');
 let invalid=syncTimeFields(f),e=Object.fromEntries(new FormData(f));for(const button of f.querySelectorAll('[data-entry-session-tab]')){const slot=button.dataset.entrySessionTab,has=!!(e[slot+'In']||e[slot+'Out']);button.classList.toggle('has-time',has);button.setAttribute('aria-label',assistantChatText(slot==='am'?'Morning':'Afternoon',slot==='am'?'Umaga':'Hapon')+(has?assistantChatText(' · time entered',' · may oras'):''))}const scheduledValue=f.querySelector('.entry-schedule-value');if(scheduledValue)scheduledValue.textContent=exactDuration(Math.max(0,Math.round(Number(e.scheduled||0)*60)));let r=calculate(e),existing=state.entries.find(x=>x.date===e.date),valid=!disabled&&!invalid&&!r.error;
 const draft=valid?revisedDraftDay(existing,e,f.dataset.old||'',f.dataset.logIndex||''):e;const dutyError=attendanceMutationError(f,e,draft);
 const credit=valid?calculate(draft).minutes:0,actual=valid?actualHours(draft):0,overlap=valid?overlappingLogMinutes(draft):0;
 const partial=!invalid&&!disabled?manualTimeInPlan(f,e):null,active=f.dataset.liveActive==='true',activeEnd=active&&!invalid?activeManualTimeOutPlan(f,e,liveSession()):null,submit=f.querySelector('button[type=submit]'),journal=f.querySelector('.entry-journal');
 const t=assistantChatText,savedCredit=existing?calculate(existing).minutes:0,reportOnly=f.dataset.reportOnly==='true',previewReady=valid&&!partial&&!activeEnd?.error&&!reportOnly&&!dutyError;
 const label=f.querySelector('[data-credit-label]');if(label){label.textContent=previewReady?t('Day total if saved','Kabuuan kung ise-save'):t('Already credited','Nabilang na');label.title=previewReady?t('Projected daily credited total after saving this entry','Tinatayang kabuuang oras sa araw matapos mag-save'):t('Saved credited hours for this day','Mga naka-save na nabilang na oras sa araw na ito');}
 by('calc').innerHTML=hrDisplay(previewReady?credit:savedCredit);
 if(by('calcWorked'))by('calcWorked').textContent=previewReady?t('Day worked: ','Oras ng araw: ')+exactDuration(actual):existing?t('Saved day total','Naka-save na kabuuan'):t('Hour details','Mga detalye');
 if(by('calcDetail'))by('calcDetail').textContent=previewReady?exactDuration(actual)+tr(' worked')+(actual>credit?' · '+exactDuration(actual-credit)+tr(' not credited'):' · '+tr('4h/session'))+(overlap?' · '+exactDuration(overlap)+tr(' overlap counted once'):''):reportOnly?t('Saved attendance remains unchanged.','Hindi magbabago ang naka-save na pagpasok.'):t('Draft not credited.','Hindi pa nabilang ang draft.')+(activeEnd?.error&&overlap?' '+t('Draft overlap: ','Magkasabay na oras ng draft: ')+exactDuration(overlap)+'.':'');
 if(submit){submit.disabled=!!dutyError;submit.title=dutyError||'';}if(submit)submit.textContent=f.dataset.reportOnly==='true'?assistantChatText('Save Report','I-save ang ulat'):partial?assistantChatText('Save Time In','I-save ang Time In'):active?assistantChatText('Save Time Out','I-save ang Time Out'):assistantChatText('Save Entry','I-save ang tala');
 if(journal){const hasNotes=[e.notes,e.learned,e.conclusion].some(v=>String(v||'').trim());journal.hidden=!hasNotes&&((!!partial&&!partial.error)||(active&&!!activeEnd?.error));}
 if(partial&&!partial.error){by('entryError').textContent='';if(by('calcWorked'))by('calcWorked').textContent=assistantChatText('Time In draft · 0h credited','Time In draft · 0h nabilang');if(by('calcDetail'))by('calcDetail').textContent=assistantChatText('Save Time In now; add Time Out and report later.','I-save ngayon ang Time In; idagdag mamaya ang Time Out at ulat.');}
 else if(partial)by('entryError').textContent=partial.error;
 else if(active&&!invalid&&!Object.keys(timeLabels).some(k=>k.endsWith('Out')&&e[k]))by('entryError').textContent='';
 else by('entryError').textContent=tr(disabled?'':invalid||activeEnd?.error||(!Object.keys(timeLabels).some(k=>e[k])?'':tr(r.error)));
 if(dutyError)by('entryError').textContent=(f.dataset.liveSession?assistantChatText('Your actual timer remains unsaved. ','Mananatiling hindi naka-save ang aktuwal na timer. '):'')+dutyError;
 let notice=by('sameDayNotice');notice.hidden=!existing||!!f.dataset.old;
 if(!notice.hidden){let extra=previewReady&&existing.status==='Present'?Math.max(0,credit-calculate(existing).minutes):null;notice.textContent=tr(hr(calculate(existing).minutes)+tr(' already credited')+(extra===null?tr(' · Existing logs stay saved.'):' · +'+hr(extra)+tr(' with this log. 4h/session, 8h/day.')))}
}

function dl(name,body,type){
 // Android WebView does not reliably download Blob URLs. Route file output through the existing Android document picker.
 if(typeof OJTNative!=='undefined'&&typeof OJTNative.saveFile==='function'){
  if(!/^[A-Za-z0-9_.-]{1,100}$/.test(name))throw Error('Invalid export name.');
  const payload=[XLSX_MIME,DOCX_MIME,PDF_MIME,PPTX_MIME].includes(type)?bytes64(body):String(body);
  OJTNative.saveFile(name,payload,type);return
 }
 const url=URL.createObjectURL(new Blob([body],{type})),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)
}
// Treat untrusted spreadsheet text as literal after leading control/space characters.
function csvSafeText(value){const text=String(value??'');return /^[\s\u0000-\u001F\uFEFF]*[=+\-@＝＋－＠]/u.test(text)||/^[\t\r\n]/.test(text)?"'"+text:text}
function csv(es){let headers=['Date','Status','AM in','AM out','PM in','PM out','Credited hours','Actual hours','Excluded hours','Scheduled hours','Undertime','Accomplishments'];let quote=v=>'"'+csvSafeText(v).replace(/"/g,'""')+'"';return '\ufeff'+[headers,...es.map(e=>[e.date,e.status,slotTimes(e,'am',0),slotTimes(e,'am',1),slotTimes(e,'pm',0),slotTimes(e,'pm',1),calculate(e).minutes/60,actualHours(e)/60,excessHours(e)/60,effectiveScheduledHours(e),underrun(e)/60,e.notes])].map(row=>row.map(quote).join(',')).join('\r\n')}
// Small offline OOXML writer. User text uses inline strings, never formula cells.
// ZIP uses the uncompressed method to avoid network dependencies or runtime libraries.
const XLSX_MIME='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
function xlsxXml(value){return String(value??'').replace(/_x[0-9A-Fa-f]{4}_/g,m=>'_x005F_'+m.slice(1)).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g,'\uFFFD').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]))}
function xlsxCol(n){let s='';for(n++;n;n=Math.floor((n-1)/26))s=String.fromCharCode(65+(n-1)%26)+s;return s}
function xlsxDate(d){return Math.round((Date.parse(d+'T00:00:00Z')-Date.UTC(1899,11,30))/86400000)}
function xlsxZip(files){
 const enc=new TextEncoder(),parts=[],directory=[];let offset=0,centralSize=0;
 const table=new Uint32Array(256);for(let i=0;i<256;i++){let c=i;for(let k=0;k<8;k++)c=(c&1)?(0xedb88320^(c>>>1)):c>>>1;table[i]=c>>>0}
 const header=n=>{const bytes=new Uint8Array(n),v=new DataView(bytes.buffer);return {bytes,w:(i,x)=>v.setUint16(i,x,true),d:(i,x)=>v.setUint32(i,x>>>0,true)}};
 for(const [name,xml] of files){
  const path=enc.encode(name),data=enc.encode(xml);let crc=0xffffffff;for(const b of data)crc=table[(crc^b)&255]^(crc>>>8);crc=(crc^0xffffffff)>>>0;
  const l=header(30);l.d(0,0x04034b50);l.w(4,20);l.w(6,0x800);l.w(8,0);l.w(12,33);l.d(14,crc);l.d(18,data.length);l.d(22,data.length);l.w(26,path.length);
  const c=header(46);c.d(0,0x02014b50);c.w(4,20);c.w(6,20);c.w(8,0x800);c.w(10,0);c.w(14,33);c.d(16,crc);c.d(20,data.length);c.d(24,data.length);c.w(28,path.length);c.d(42,offset);
  parts.push(l.bytes,path,data);directory.push(c.bytes,path);offset+=30+path.length+data.length;centralSize+=46+path.length;
 }
 if(offset+centralSize+22>16*1024*1024)throw Error('Workbook is too large. Export one month instead.');
 const end=header(22);end.d(0,0x06054b50);end.w(8,files.length);end.w(10,files.length);end.d(12,centralSize);end.d(16,offset);
 const result=new Uint8Array(offset+centralSize+22);let at=0;for(const p of [...parts,...directory,end.bytes]){result.set(p,at);at+=p.length}return result;
}
function xlsxCell(ref,value,style=0){
 const s=' s="'+style+'"';if(value&&typeof value==='object'&&typeof value.formula==='string')return '<c r="'+ref+'"'+s+'><f>'+xlsxXml(value.formula)+'</f><v>'+value.cached+'</v></c>';
 if(typeof value==='number'&&Number.isFinite(value))return '<c r="'+ref+'"'+s+'><v>'+value+'</v></c>';
 if(value===null||value===undefined||value==='')return '<c r="'+ref+'"'+s+'/>';
 const t=String(value);if(t.length>32767)throw Error('An accomplishment exceeds Excel’s cell limit. Use CSV or JSON to retain the complete text.');
 return '<c r="'+ref+'"'+s+' t="inlineStr"><is><t xml:space="preserve">'+xlsxXml(t)+'</t></is></c>'
}
const XLSX_NS='http://schemas.openxmlformats.org/spreadsheetml/2006/main',XLSX_REL='http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const XML_DECL='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
function xlsxSheet(rows,widths,opts={}){
 const n=widths.length,last=xlsxCol(n-1),head=opts.header||6;
 const cols=widths.map((w,i)=>'<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+w+'" customWidth="1"/>').join('');
 const rowXml=rows.map((r,i)=>{const row=i+1;return '<row r="'+row+'"'+(r.height?' ht="'+r.height+'" customHeight="1"':'')+'>'+r.values.map((v,j)=>xlsxCell(xlsxCol(j)+row,v,Array.isArray(r.styles)?(r.styles[j]??0):(r.styles??0))).join('')+'</row>'}).join('');
 const merges=opts.merges||[];return XML_DECL+'<worksheet xmlns="'+XLSX_NS+'"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><dimension ref="A1:'+last+rows.length+'"/><sheetViews><sheetView showGridLines="0" workbookViewId="0"><pane ySplit="'+head+'" topLeftCell="A'+(head+1)+'" activePane="bottomLeft" state="frozen"/><selection pane="bottomLeft" activeCell="A'+(head+1)+'" sqref="A'+(head+1)+'"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="15"/><cols>'+cols+'</cols><sheetData>'+rowXml+'</sheetData>'+(opts.filter?'<autoFilter ref="A'+head+':'+last+opts.filter+'"/>':'')+(merges.length?'<mergeCells count="'+merges.length+'">'+merges.map(r=>'<mergeCell ref="'+r+'"/>').join('')+'</mergeCells>':'')+'<printOptions horizontalCentered="1"/><pageMargins left="0.35" right="0.35" top="0.45" bottom="0.45" header="0.15" footer="0.15"/><pageSetup paperSize="9" orientation="'+(opts.landscape?'landscape':'portrait')+'" fitToWidth="1" fitToHeight="'+(opts.onePage?'1':'0')+'"/><headerFooter><oddFooter>&amp;CPage &amp;P of &amp;N</oddFooter></headerFooter></worksheet>'
}
function xlsxStyles(){
 // IDs: plain, title, subtitle, header, body, hours, date, total text, total hours, wrapped note, day.
 const xf=(font,fill,border,num,align='left',wrap=false)=>'<xf numFmtId="'+num+'" fontId="'+font+'" fillId="'+fill+'" borderId="'+border+'" xfId="0" applyAlignment="1" applyFont="1" applyFill="1" applyBorder="1" applyNumberFormat="1"><alignment horizontal="'+align+'" vertical="center"'+(wrap?' wrapText="1"':'')+'/></xf>';
 const font=(size,bold,color)=>'<font>'+(bold?'<b/>':'')+'<sz val="'+size+'"/><color rgb="'+color+'"/><name val="Calibri"/><family val="2"/></font>';
 const fonts=[font(10,false,'FF172B46'),font(15,true,'FF173352'),font(10,true,'FFFFFFFF'),font(10,true,'FF173352')];
 const borders='<border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FFD3DCE5"/></left><right style="thin"><color rgb="FFD3DCE5"/></right><top style="thin"><color rgb="FFD3DCE5"/></top><bottom style="thin"><color rgb="FFD3DCE5"/></bottom><diagonal/></border>';
 const fills=['<fill><patternFill patternType="none"/></fill>','<fill><patternFill patternType="gray125"/></fill>','<fill><patternFill patternType="solid"><fgColor rgb="FF173B60"/><bgColor indexed="64"/></patternFill></fill>','<fill><patternFill patternType="solid"><fgColor rgb="FFEAF1F8"/><bgColor indexed="64"/></patternFill></fill>'];
 const styles=[xf(0,0,0,0),xf(1,0,0,0,'center'),xf(3,0,0,0,'left',true),xf(2,2,1,0,'center',true),xf(0,0,1,0,'left',true),xf(0,0,1,164,'right'),xf(0,0,1,165,'center'),xf(3,3,1,0,'left'),xf(3,3,1,164,'right'),xf(0,0,1,0,'left',true),xf(0,0,1,166,'center')];
 return XML_DECL+'<styleSheet xmlns="'+XLSX_NS+'"><numFmts count="3"><numFmt numFmtId="164" formatCode="0.00"/><numFmt numFmtId="165" formatCode="yyyy-mm-dd"/><numFmt numFmtId="166" formatCode="d"/></numFmts><fonts count="4">'+fonts.join('')+'</fonts><fills count="4">'+fills.join('')+'</fills><borders count="2">'+borders+'</borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="'+styles.length+'">'+styles.join('')+'</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>'
}
function makeAttendanceWorkbook(records,period=''){
 const es=[...records].sort((a,b)=>a.date.localeCompare(b.date)),p=state.profile||{},sheets=[];
 const profileName=(DEMO?'DEMO — ':'')+(p.name||'Not set');
 const row=(values,styles=0,height=0)=>({values,styles,height});
 const monthlyTitle=period?dateObj(period+'-01').toLocaleDateString('en-PH',{month:'long',year:'numeric',timeZone:'UTC'}):'All recorded days';
 const totalFor=(col,first,last,value)=>last>=first?{formula:'SUM('+col+first+':'+col+last+')',cached:value}:0;
 if(period){
  const rows=[row(['STUDENT INTERN ATTENDANCE SHEET'],1,23),row(['Visayas State University · Faculty of Computing · '+monthlyTitle],1,18),row(['Student: '+profileName,'','','','Department: '+(p.department||'Not set')],2,18),row(['Place of OJT: '+(p.host||'Not set')],2,18),row([''],0,5),row(['Day','AM in','AM out','PM in','PM out','Under (h)','Hours (h)','Status'],3,23)];
  const days=monthDates(period),map=new Map(es.map(e=>[e.date,e]));
  for(const day of days){const e=map.get(day);rows.push(row([xlsxDate(day),e?slotTimes(e,'am',0):'',e?slotTimes(e,'am',1):'',e?slotTimes(e,'pm',0):'',e?slotTimes(e,'pm',1):'',e?underrun(e)/60:null,e?calculate(e).minutes/60:null,e?.status||''],[10,4,4,4,4,5,5,4],e&&['am','pm'].some(k=>spansOf(e,k).length>1)?26:15))}
  const end=rows.length,totalRow=end+1;
  rows.push(row(['Total credited hours','','','','','',totalFor('G',7,end,total(es)/60),''],[7,7,7,7,7,7,8,7],19),row([''],0,8),row(['Student intern signature','','','','Supervisor: '+(p.supervisor||'Signature')],2,18),row(['Credit: 8:00 AM–12:00 PM and 1:00–5:00 PM only (4h each, 8h/day). Decimal hours: 0.5 = 30m. Verify the official form with your supervisor.'],2,27));
  sheets.push({name:'Attendance',xml:xlsxSheet(rows,[7,14,14,14,14,12,12,16],{header:6,onePage:true,merges:['A1:H1','A2:H2','A3:D3','E3:H3','A4:H4','A'+totalRow+':F'+totalRow,'A'+(totalRow+2)+':D'+(totalRow+2),'E'+(totalRow+2)+':H'+(totalRow+2),'A'+(totalRow+3)+':H'+(totalRow+3)]})})
 }
 const detail=[row(['OJT DAILY RECORDS'],1,24),row([monthlyTitle+' · Saved records, editable review copy'],2,20),row(['Student: '+profileName+' | Host: '+(p.host||'Not set')],2,18),row(['Decimal hours (0.5 = 30m). Credited values are Tanaw snapshots. Totals update when hours are edited; times do not recalculate credit.'],2,30),row(['Date','Status','AM in','AM out','PM in','PM out','Credited (h)','Actual (h)','Excluded (h)','Scheduled (h)','Undertime (h)','Accomplishments'],3,28)];
 for(const e of es){const notes=String(e.notes||''),h=Math.min(409,Math.max(20,Math.ceil(notes.length/54)*14,notes.split(/\r?\n/).length*14));detail.push(row([xlsxDate(e.date),e.status,slotTimes(e,'am',0),slotTimes(e,'am',1),slotTimes(e,'pm',0),slotTimes(e,'pm',1),calculate(e).minutes/60,actualHours(e)/60,excessHours(e)/60,effectiveScheduledHours(e)===''||effectiveScheduledHours(e)==null?null:Number(effectiveScheduledHours(e)),underrun(e)/60,notes],[6,4,4,4,4,4,5,5,5,5,5,9],h))}
 const end=detail.length,sumBy=f=>es.reduce((v,e)=>v+f(e)/60,0),t=end+1;
 detail.push(row(['Totals','','','','','',totalFor('G',6,end,total(es)/60),totalFor('H',6,end,sumBy(actualHours)),totalFor('I',6,end,sumBy(excessHours)),totalFor('J',6,end,es.reduce((v,e)=>v+(Number(effectiveScheduledHours(e))||0),0)),totalFor('K',6,end,sumBy(underrun)),''],[7,7,7,7,7,7,8,8,8,8,8,7],20));
 sheets.push({name:'Daily records',xml:xlsxSheet(detail,[14,14,13,13,13,13,14,13,14,14,14,55],{header:5,filter:end>=6?end:0,landscape:true,merges:['A1:L1','A2:L2','A3:L3','A4:L4','A'+t+':F'+t]})});
 const types=XML_DECL+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'+sheets.map((_,i)=>'<Override PartName="/xl/worksheets/sheet'+(i+1)+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>').join('')+'</Types>';
 const rels=(items)=>XML_DECL+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+items.map(([id,type,target])=>'<Relationship Id="'+id+'" Type="'+XLSX_REL+'/'+type+'" Target="'+target+'"/>').join('')+'</Relationships>';
 const book=XML_DECL+'<workbook xmlns="'+XLSX_NS+'" xmlns:r="'+XLSX_REL+'"><bookViews><workbookView activeTab="0"/></bookViews><sheets>'+sheets.map((s,i)=>'<sheet name="'+xlsxXml(s.name)+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>').join('')+'</sheets><calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>';
 const files=[['[Content_Types].xml',types],['_rels/.rels',rels([['rId1','officeDocument','xl/workbook.xml']])],['xl/workbook.xml',book],['xl/_rels/workbook.xml.rels',rels([...sheets.map((_,i)=>['rId'+(i+1),'worksheet','worksheets/sheet'+(i+1)+'.xml']),['rIdStyles','styles','styles.xml']])],['xl/styles.xml',xlsxStyles()],...sheets.map((s,i)=>['xl/worksheets/sheet'+(i+1)+'.xml',s.xml])];
 return xlsxZip(files)
}
function exportAttendanceWorkbook(scope){
 const period=scope==='month'?month:'',es=entries().filter(e=>!period||e.date.startsWith(period));
 try{const bytes=makeAttendanceWorkbook(es,period),name=(DEMO?'DEMO_':'')+(period?'OJT_Attendance_'+period:'OJT_Daily_Records')+'.xlsx';closeDialog();dl(name,bytes,XLSX_MIME)}catch(e){toast(e?.message||'Excel export failed. Try a smaller date range.')}
}
function openAttendanceExport(scope='month'){
 const all=scope==='all';showDialog('<div class="dialog-head"><div><h2>'+safe(uiLanguage()==='fil'?tr(all?'Export daily records':'Export attendance'):(all?'Export Daily Records':'Export Attendance'))+'</h2><small>'+safe(all?tr("All recorded dates in the approved period"):dateObj(month+'-01').toLocaleDateString('en-PH',{month:'long',year:'numeric',timeZone:'UTC'}))+(uiLanguage()==="fil"?"</small></div><button type=\"button\" class=\"icon\" data-action=\"close\" aria-label=\"Isara\">":"</small></div><button type=\"button\" class=\"icon\" data-action=\"close\" aria-label=\"Close\">")+ico('x')+'</button></div><div class="profile-group export-format-list"><button type="button" class="profile-row" data-action="xlsxExport" data-id="'+scope+'"><span class="profile-row-icon">'+ico('file')+(uiLanguage()==="fil"?"</span><span class=\"profile-row-copy\"><strong>Excel (.xlsx)</strong><small>Workbook na may format, maaaring i-edit, at may oras at kabuuan</small></span>":"</span><span class=\"profile-row-copy\"><strong>Excel (.xlsx)</strong><small>Formatted, editable workbook with hours and totals</small></span>")+ico('chevron')+'</button><button type="button" class="profile-row" data-action="'+(all?'csvall':'csv')+'"><span class="profile-row-icon">'+ico('download')+(uiLanguage()==="fil"?"</span><span class=\"profile-row-copy\"><strong>CSV (.csv)</strong><small>Raw data, walang format ng spreadsheet</small></span>":"</span><span class=\"profile-row-copy\"><strong>CSV (.csv)</strong><small>Plain data, no spreadsheet formatting</small></span>")+ico('chevron')+'</button></div>')
}

function validBackupObject(v){return !!v&&typeof v==='object'&&!Array.isArray(v)}
function validBackupRating(v,optional=true){
 if(v===undefined||v===null||v==='')return optional;
 if(v==='INC')return true;
 if(typeof v!=='string'&&typeof v!=='number')return false;
 if(typeof v==='string'&&!v.trim())return false;
 const n=Number(v);return Number.isFinite(n)&&n>=1&&n<=5&&Number.isInteger(n*4)
}
function validScheduledHours(v){return typeof v==='string'&&(v===''||(v.trim()!==''&&Number.isFinite(+v)&&+v>=0&&+v<=24))}
function validReflection(l){return !!l&&typeof l==='object'&&['learned','conclusion'].every(k=>l[k]===undefined||typeof l[k]==='string'&&l[k].length<=4000)}
// Reject prototype-related properties in imported records and pathological nesting.
function safeBackupStructure(value){
 const todo=[[value,0]];let objects=0;
 while(todo.length){const [node,depth]=todo.pop();if(!node||typeof node!=='object')continue;if(++objects>100000||depth>100)return false;
  for(const key of Object.keys(node)){if(key==='__proto__'||key==='constructor'||key==='prototype')return false;const next=node[key];if(next&&typeof next==='object')todo.push([next,depth+1]);}
 }
 return true;
}
function validateBackup(d){
 if(!safeBackupStructure(d)||d?.recordHistory!==undefined&&!validRecordHistory(d.recordHistory))return false;
 if(d?.checkDetails!==undefined&&!validCheckDetails(d.checkDetails,d.checks||{}))return false;
 if(d?.documentation!==undefined&&!validDocumentation(d.documentation))return false;
 if(d?.profile?.sessionReminderSchedule!==undefined&&!validSessionReminderSchedule(d.profile.sessionReminderSchedule))return false;
 if(d?.profile?.weeklySchedule!==undefined&&!isValidWeekSchedule(d.profile.weeklySchedule))return false;
 if(d?.profile?.localClosures!==undefined&&!validLocalClosures(d.profile.localClosures))return false;
 if(d?.profile?.approvedDutyDays!==undefined&&(!validApprovedDutyDays(d.profile.approvedDutyDays)||Object.keys(d.profile.approvedDutyDays).some(date=>localClosure(date,d.profile))))return false;
 if(d?.profilePhoto!==undefined&&d.profilePhoto!==''&&!validProfilePhoto(d.profilePhoto))return false;
 if(!validBackupObject(d)||![1,2,3,4,5].includes(d.version)||(d.demo&&!DEMO)||!validBackupObject(d.profile)||!Array.isArray(d.entries)||!validBackupObject(d.reviews)||!validBackupObject(d.checks))return false;
 if(Object.keys(blank().profile).some(k=>typeof d.profile[k]!=='string')||!validScheduledHours(d.profile.schedule))return false;
 if(d.profile.start&&!validDate(d.profile.start)||d.entries.length&&!d.profile.start)return false;
 if(d.theme!==undefined&&!['light','dark'].includes(d.theme))return false;
 if(d.notificationPrefs!==undefined&&(!validBackupObject(d.notificationPrefs)||Object.values(d.notificationPrefs).some(v=>typeof v!=='boolean')))return false;
 if(d.reminders!==undefined&&(!Array.isArray(d.reminders)||d.reminders.length>500||!d.reminders.every(validReminder)||new Set(d.reminders.map(r=>r.id)).size!==d.reminders.length))return false;
 if(d.inboxEvents!==undefined&&(!Array.isArray(d.inboxEvents)||d.inboxEvents.length>100||!d.inboxEvents.every(validInboxEvent)))return false;
 const dates=new Set(),entryMap=new Map();
 for(const e of d.entries){
  if(!validBackupObject(e)||!validFirstSavedAt(e.createdAt)||!validReflection(e)||!validDate(e.date)||dates.has(e.date)||e.date>today()||!['Present','Absent','Holiday','Day off','Leave'].includes(e.status)||['amIn','amOut','pmIn','pmOut','scheduled','notes'].some(k=>typeof e[k]!=='string')||!validScheduledHours(e.scheduled)||calculate(e).error||e.status!=='Present'&&[e.amIn,e.amOut,e.pmIn,e.pmOut].some(Boolean))return false;
  if(e.logs!==undefined){
   if(!Array.isArray(e.logs)||!e.logs.length||e.status!=='Present'||!e.logs.every(l=>validReflection(l)))return false;
   const normalized=aggregateDay(e,e.logs);if(['amIn','amOut','pmIn','pmOut','notes'].some(k=>normalized[k]!==e[k]))return false;
  }
  dates.add(e.date);entryMap.set(e.date,e)
 }
 for(const [key,v] of Object.entries(d.reviews)){
  if(!validDate(key)||sunday(key)!==key||!validBackupObject(v)||v.activityMode!==undefined&&!['work-log','lines'].includes(v.activityMode)||!validBackupRating(v.rating)||v.remarks!==undefined&&typeof v.remarks!=='string')return false;
  if(v.signed){
   const worked=d.entries.filter(e=>sunday(e.date)===key).map(e=>e.date).sort();
   if(!validDate(v.signed)||v.signed>today()||!worked.length||v.signed<worked.at(-1)||!validBackupRating(v.rating,false))return false;
  }else if(v.signed!==undefined&&v.signed!==null&&v.signed!=='')return false;
  if(v.activityRatings!==undefined){
   if(!validBackupObject(v.activityRatings))return false;
   for(const [rk,score] of Object.entries(v.activityRatings)){
    const m=/^(\d{4}-\d{2}-\d{2})-(\d+)$/.exec(rk),entry=m&&entryMap.get(m[1]);
    if(!entry||sunday(entry.date)!==key||Number(m[2])>=reportActivities(entry,v).length||!validBackupRating(score,false))return false;
   }
  }
 }
 return Object.entries(d.checks).every(([k,v])=>{const m=/^(\d+)-(\d+)$/.exec(k);return typeof v==='boolean'&&!!m&&!!groups[Number(m[1])]&&Number(m[2])<groups[Number(m[1])][1].length})
}
function confirmAction(title,message,action,id=''){showDialog('<div class="dialog-head"><h2>'+safe(tr(title))+(uiLanguage()==="fil"?"</h2><button class=\"icon\" data-action=\"close\" aria-label=\"Isara\">":"</h2><button class=\"icon\" data-action=\"close\" aria-label=\"Close\">")+ico('x')+'</button></div><p>'+safe(tr(message))+'</p><div class="form-actions">'+btn(tr("Cancel"),'close','',true)+'<button class="btn danger" data-action="'+action+'" data-id="'+safe(id)+(uiLanguage()==="fil"?"\">Kumpirmahin</button></div>":"\">Confirm</button></div>"))}
let restoreData=null;
// Daily photo documentation is separate from the small attendance record store.
// Each date has up to three compressed JPEGs. One versioned IndexedDB snapshot
// enables safe, atomic photo changes and complete backup/restore.
const DOC_DB=KEY+'-documentation-v1',DOC_DAY_MAX=5,DOC_PHOTO_MAX=336000,DOC_TOTAL_MAX=60*1024*1024,DOC_BACKUP_MAX=64*1024*1024,DOC_PRINT_LIMIT=96;
let docSnapshot={revision:0,days:{}},docReady=false,docError=false,docBusy=false,docPending=null,docReportMonth='',docReturn=null,docDbPromise=null;
function validDocPhoto(photo){
 return validBackupObject(photo)&&typeof photo.id==='string'&&/^[a-z0-9-]{1,80}$/i.test(photo.id)&&typeof photo.caption==='string'&&photo.caption.length<=240&&typeof photo.data==='string'&&photo.data.length<=DOC_PHOTO_MAX&&/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]*={0,2}$/.test(photo.data);
}
function documentationSize(days){return Object.values(days).flat().reduce((n,p)=>n+p.data.length,0)}
function validDocumentation(days){
 if(!validBackupObject(days)||Object.keys(days).length>1000)return false;
 const ids=new Set();
 for(const [date,list] of Object.entries(days)){
  if(!validDate(date)||date>today()||!Array.isArray(list)||!list.length||list.length>DOC_DAY_MAX)return false;
  for(const p of list){if(!validDocPhoto(p)||ids.has(p.id))return false;ids.add(p.id)}
 }
 return documentationSize(days)<=DOC_TOTAL_MAX;
}
function openDocDB(){
 if(!docDbPromise)docDbPromise=new Promise((resolve,reject)=>{
  if(typeof indexedDB==='undefined'){reject(Error('Photo storage unavailable'));return}
  const req=indexedDB.open(DOC_DB,1);
  req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('snapshots'))req.result.createObjectStore('snapshots')};
  req.onsuccess=()=>{const db=req.result;db.onversionchange=()=>{db.close();docDbPromise=null};resolve(db)};
  req.onerror=()=>reject(req.error||Error('Photo storage unavailable'));req.onblocked=()=>reject(Error('Close other tracker tabs'));
 }).catch(e=>{docDbPromise=null;throw e});
 return docDbPromise;
}
async function readDocumentation(key='current'){
 const db=await openDocDB();return new Promise((resolve,reject)=>{
  const tx=db.transaction('snapshots','readonly'),req=tx.objectStore('snapshots').get(key);
  req.onsuccess=()=>resolve(req.result??null);req.onerror=()=>reject(req.error||Error('Photo read failed'));
 });
}
async function writeDocumentation(days,{expected=docSnapshot.revision,recovery,clearRecovery=false,restoreRevision=null,journal,clearJournal=false}={}){
 if(!validDocumentation(days))throw Error('Documentation limit or invalid photo');
 const db=await openDocDB();
 const next={revision:restoreRevision===null?Date.now()+Math.random():restoreRevision,days};
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('snapshots','readwrite'),store=tx.objectStore('snapshots'),check=store.get('current');let problem=null;
  check.onsuccess=()=>{try{
   const current=check.result||{revision:0,days:{}};
   if(current.revision!==expected){problem=Error('Records changed in another window. Reopen and try again.');tx.abort();return}
   if(recovery!==undefined)store.put(recovery,'recovery');else if(clearRecovery)store.delete('recovery');
   if(journal!==undefined)store.put(journal,'journal');else if(clearJournal)store.delete('journal');
   store.put(next,'current');
  }catch(e){problem=e;tx.abort()}};
  tx.oncomplete=()=>{docSnapshot=next;docReady=true;resolve(next)};
  tx.onabort=()=>reject(problem||tx.error||Error('Photo save failed'));tx.onerror=()=>{};
 });
}
async function clearDocumentationJournal(){
 const db=await openDocDB();return new Promise((resolve,reject)=>{let tx=db.transaction('snapshots','readwrite');tx.objectStore('snapshots').delete('journal');tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error||Error('Restore finalization failed'))});
}
async function recoverDocumentationJournal(){
 const j=await readDocumentation('journal');if(!j)return;
 const raw=localStorage.getItem(KEY),saved=await readDocumentation();
 if(!saved||!j.old||!validDocumentation(j.old.days))throw Error('Photo recovery unavailable');
 if(raw===j.priorRaw){
  await writeDocumentation(j.old.days,{expected:saved.revision,restoreRevision:j.old.revision,recovery:j.oldRecovery??undefined,clearRecovery:!j.oldRecovery,clearJournal:true});
  if(j.oldRecoveryRaw===null)localStorage.removeItem(RECOVERY_KEY);else localStorage.setItem(RECOVERY_KEY,j.oldRecoveryRaw);
 }else if(raw===j.targetRaw)await clearDocumentationJournal();
 else throw Error('Interrupted restore: keep current data and export recovery.');
}
async function loadDocumentation(){
 try{await recoverDocumentationJournal();const saved=await readDocumentation();if(saved&&(!Number.isFinite(saved.revision)||!validDocumentation(saved.days)))throw Error('Invalid stored photos');
  docSnapshot=saved||{revision:0,days:{}};docReady=true;docError=false;
 }catch(e){docError=true;docReady=false}
 if(typeof document!=='undefined'&&typeof window!=='undefined'&&['daily','weekly','attendance','documentation','backup','profile','overview','inbox'].includes(screen)&&!by('dialog')?.open&&!by('choiceDialog')?.open&&!by('reviewForm')&&!document.activeElement?.matches('input,textarea,select')){
  const y=window.scrollY||0;render();window.scrollTo({top:y,behavior:'instant'});
 }else if(typeof document!=='undefined'&&typeof window!=='undefined')updateInboxBadge();
}
function docList(date){return docSnapshot.days[date]||[]}
function docCount(){return Object.values(docSnapshot.days).reduce((n,v)=>n+v.length,0)}
function docStorageLabel(){const bytes=documentationSize(docSnapshot.days)*.75;return (bytes<1048576?Math.round(bytes/1024)+'KB':(bytes/1048576).toFixed(1)+'MB')+tr(" used")}
function docDateButton(date,compact=false){
 if(compact){const t=assistantChatText,count=docReady?docList(date).length+'/'+DOC_DAY_MAX:'';return '<button type="button" class="doc-tag compact-photo-action no-print" data-action="docDay" data-id="'+safe(date)+'" aria-label="'+safe(t('Photos for ','Mga larawan para sa ')+dateLabel(date)+(count?' · '+count+' · '+(docList(date).length?t('Complete','Kumpleto'):t('Pending','Nakabinbin')):''))+'" title="'+safe(t('Photo documentation','Dokumentasyon sa larawan'))+'">'+ico('camera')+(count?'<span>'+safe(count)+'</span>':'')+'</button>';}
 return '<button type="button" class="doc-tag no-print" data-action="docDay" data-id="'+safe(date)+'" aria-label="Documentation for '+safe(dateLabel(date))+'">'+ico('camera')+(uiLanguage()==="fil"?"<span>Mga Larawan":"<span>Photos")+(docReady?' · '+docList(date).length+'/'+DOC_DAY_MAX:'')+'</span></button>';
}
function documentationShortcut(){
 return '<button type="button" class="card doc-shortcut no-print" data-action="docReport"><span class="doc-shortcut-icon">'+ico('image')+(uiLanguage()==="fil"?"</span><span class=\"doc-shortcut-copy\"><strong>Dokumentasyon sa Larawan</strong><small>":"</span><span class=\"doc-shortcut-copy\"><strong>Photo Documentation</strong><small>")+(docReady?uiCount(docCount(),'photo','photos')+tr(" · Saved on this device"):docError?tr("Photo storage unavailable"):tr("Loading photos…"))+'</small></span>'+ico('chevron')+'</button>';
}
// Keep the selected photo while editing, deleting or returning from preview.
const photoCarouselSelection=new Map();
function photoCarouselSelect(date,preferred='',animate=false,from=''){
 const carousel=by('dialogContent')?.querySelector?.('.doc-photo-carousel');
 if(!carousel||carousel.dataset.date!==date)return;
 const cards=Array.from(carousel.querySelectorAll('.doc-photo'));
 if(!cards.length)return;
 const chosen=cards.find(card=>card.dataset.photoId===preferred)||cards[0];
 const origin=cards.find(card=>card.dataset.photoId===from)||chosen;
 const indexOf=card=>cards.indexOf(card);
 const scroll=card=>Math.max(0,Math.min(carousel.scrollWidth-carousel.clientWidth,card.offsetLeft-cards[0].offsetLeft));
 const sync=card=>{
  const i=indexOf(card);photoCarouselSelection.set(date,card.dataset.photoId);
  const nav=by('dialogContent')?.querySelector('.doc-carousel-nav');
  if(!nav)return;
  const count=nav.querySelector('[data-doc-slide-count]');if(count)count.textContent=(i+1)+' / '+cards.length;
  nav.querySelectorAll('[data-doc-slide]').forEach(b=>{const active=Number(b.dataset.docSlide)===i;b.setAttribute('aria-pressed',String(active))});
  const prev=nav.querySelector('[data-action="docSlidePrev"]'),next=nav.querySelector('[data-action="docSlideNext"]');if(prev)prev.disabled=i===0;if(next)next.disabled=i===cards.length-1;
 };
 const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 // Establish the old slide immediately before visibly moving to the saved photo.
 carousel.scrollLeft=scroll(animate&&!reduced?origin:chosen);
 sync(animate&&!reduced?origin:chosen);
 let frame=0;
 carousel.addEventListener('scroll',()=>{if(frame)return;frame=requestAnimationFrame(()=>{frame=0;if(!carousel.isConnected)return;let close=cards.reduce((a,b)=>Math.abs(scroll(b)-carousel.scrollLeft)<Math.abs(scroll(a)-carousel.scrollLeft)?b:a);sync(close)})},{passive:true});
 if(animate&&!reduced&&origin!==chosen)requestAnimationFrame(()=>requestAnimationFrame(()=>{if(carousel.isConnected)carousel.scrollTo({left:scroll(chosen),behavior:'smooth'})}));
 else sync(chosen);
}
function docSlide(step,index=null){
 const carousel=by('dialogContent')?.querySelector?.('.doc-photo-carousel');if(!carousel)return;
 const cards=Array.from(carousel.querySelectorAll('.doc-photo')),selected=photoCarouselSelection.get(carousel.dataset.date),current=Math.max(0,cards.findIndex(c=>c.dataset.photoId===selected));
 const target=cards[Math.max(0,Math.min(cards.length-1,index===null?current+step:index))];if(!target)return;
 carousel.scrollTo({left:target.offsetLeft-cards[0].offsetLeft,behavior:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
function docDay(date,preferredPhoto='',animatePhoto=false,previousPhoto=''){
 if(!validDate(date)||date>today())return;
 // Photos remain available even if their matching attendance record is removed.
 if(!allEntries().some(e=>e.date===date)&&!docList(date).length){toast(tr("Save the attendance entry first."));return}
 const photos=docList(date),allowed=docReady&&photos.length<DOC_DAY_MAX&&!docBusy,protectedDate=date<today();
 showDialog((uiLanguage()==="fil"?"<div class=\"dialog-head\"><div><h2>Dokumentasyon</h2><small>":"<div class=\"dialog-head\"><div><h2>Documentation</h2><small>")+safe(displayDate(date))+' · '+safe(photos.length?assistantChatText('Complete','Kumpleto'):assistantChatText('Pending','Nakabinbin'))+' · '+photos.length+(uiLanguage()==="fil"?"/5 larawan</small></div><button type=\"button\" class=\"icon\" data-action=\"close\" aria-label=\"Isara\">":"/5 photos</small></div><button type=\"button\" class=\"icon\" data-action=\"close\" aria-label=\"Close\">")+ico('x')+'</button></div>'+infoDisclosure('photo-privacy',tr("Authorized photos only"),tr("Keep only authorized, non-confidential work photos. Photos are saved locally at up to 1920px with balanced compression. Keep the originals when full resolution is required."))+
 (!docReady?'<p>'+ (docError?tr("Photo storage is unavailable. Your attendance records are unchanged."):tr("Loading photos…"))+'</p>':'')+
 (photos.length?'<div class="doc-photo-list photo-carousel doc-photo-carousel" data-date="'+safe(date)+(uiLanguage()==="fil"?"\" role=\"region\" aria-label=\"Mga larawan ng dokumentasyon\" tabindex=\"0\">":"\" role=\"region\" aria-label=\"Documentation photos\" tabindex=\"0\">")+photos.map((p,i)=>'<article class="doc-photo" data-photo-id="'+safe(p.id)+'"><button type="button" class="doc-image-button" data-action="docPreview" data-id="'+safe(date+'|'+p.id)+'" aria-label="'+safe(tr('View photo '))+(i+1)+'"><img src="'+safe(p.data)+'" alt="'+safe(p.caption||tr("Documentation photo"))+(uiLanguage()==="fil"?"\" loading=\"eager\"></button><div class=\"doc-photo-content\"><div class=\"doc-photo-copy\"><strong>Larawan ":"\" loading=\"eager\"></button><div class=\"doc-photo-content\"><div class=\"doc-photo-copy\"><strong>Photo ")+(i+1)+'</strong><p>'+safe(p.caption||tr("No caption"))+'</p></div><div class="doc-photo-actions">'+(!protectedDate?'<button type="button" class="doc-remove" data-action="docRemove" data-id="'+safe(date+'|'+p.id)+(uiLanguage()==="fil"?"\" aria-label=\"Burahin ang larawan\">":"\" aria-label=\"Delete photo\">")+ico('trash')+'</button>':'')+'<button type="button" data-action="docCaption" data-id="'+safe(date+'|'+p.id)+(uiLanguage()==="fil"?"\" aria-label=\"I-edit ang caption\" title=\"I-edit ang caption\">":"\" aria-label=\"Edit caption\" title=\"Edit caption\">")+ico('edit')+'</button></div></div></article>').join('')+'</div>'+(photos.length>1?(uiLanguage()==="fil"?"<div class=\"doc-carousel-nav\" aria-label=\"Nabigasyon ng mga larawan\"><button type=\"button\" class=\"icon doc-slide-arrow\" data-action=\"docSlidePrev\" aria-label=\"Nakaraang larawan\">":"<div class=\"doc-carousel-nav\" aria-label=\"Photo navigation\"><button type=\"button\" class=\"icon doc-slide-arrow\" data-action=\"docSlidePrev\" aria-label=\"Previous photo\">")+ico('chevron')+'</button><div class="doc-slide-dots">'+photos.map((p,i)=>'<button type="button" data-action="docSlideIndex" data-id="'+i+'" data-doc-slide="'+i+'" aria-label="Photo '+(i+1)+'" aria-pressed="'+(i===0)+'"><span></span></button>').join('')+'</div><small data-doc-slide-count aria-live="polite">1 / '+photos.length+(uiLanguage()==="fil"?"</small><button type=\"button\" class=\"icon doc-slide-arrow\" data-action=\"docSlideNext\" aria-label=\"Susunod na larawan\">":"</small><button type=\"button\" class=\"icon doc-slide-arrow\" data-action=\"docSlideNext\" aria-label=\"Next photo\">")+ico('chevron')+'</button></div>':''):'<div class="doc-empty">'+ico('image')+(uiLanguage()==="fil"?"<strong>Wala pang larawan</strong><small>Sapat ang isang awtorisadong larawan para makumpleto ang dokumentasyon.</small></div>":"<strong>No photos yet</strong><small>One authorized photo completes daily documentation.</small></div>"))+
 (allowed?'<div class="doc-add-panel"><div class="doc-add-heading"><strong>'+(photos.length?tr("Add another photo"):'Add documentation')+'</strong><small>'+(uiLanguage()==="fil"?(DOC_DAY_MAX-photos.length)+' natitirang puwesto':(DOC_DAY_MAX-photos.length)+' slot'+(3-photos.length===1?'':'s'))+(uiLanguage()==="fil"?"</small></div><label class=\"field doc-caption-field\">Caption ng bagong larawan (opsiyonal)<input id=\"docNewCaption\" maxlength=\"240\" placeholder=\"hal. Tumulong sa pag-imbentaryo\"></label><div class=\"doc-upload-actions\"><button type=\"button\" class=\"btn secondary soft\" data-action=\"docCamera\" data-id=\"":" left</small></div><label class=\"field doc-caption-field\">Caption for new photo (optional)<input id=\"docNewCaption\" maxlength=\"240\" placeholder=\"e.g. Assisted with inventory\"></label><div class=\"doc-upload-actions\"><button type=\"button\" class=\"btn secondary soft\" data-action=\"docCamera\" data-id=\"")+safe(date)+'">'+ico('camera')+' Camera</button><button type="button" class="btn primary" data-action="docGallery" data-id="'+safe(date)+(uiLanguage()==="fil"?"\" aria-label=\"Magdagdag mula sa gallery\">":"\" aria-label=\"Add photo from gallery\">")+ico('plus')+(uiLanguage()==="fil"?" Magdagdag ng larawan</button></div></div>":" Add photo</button></div></div>"):photos.length>=DOC_DAY_MAX&&!protectedDate?(uiLanguage()==="fil"?"<p class=\"doc-note\">Alisin ang isang larawan para makapagdagdag.</p>":"<p class=\"doc-note\">Remove a photo to add another.</p>"):'')+
 (protectedDate&&photos.length?'<p class="doc-note doc-protected">'+ico('lock')+(uiLanguage()==="fil"?"<span>Protektado ang mga lumang larawan. Maaaring i-edit ang caption.</span></p>":"<span>Past photos are protected. Captions can be edited.</span></p>"):'') ); if(photos.length)photoCarouselSelect(date,preferredPhoto||photoCarouselSelection.get(date),animatePhoto,previousPhoto);
}
function makeDocPhoto(data,caption='',id='p-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,12)){
 return {id,data,caption:String(caption).trim().slice(0,240)};
}
function docAddToDays(days,date,photo){
 if(!validDate(date)||date>today()||!validDocPhoto(photo))throw Error('Invalid photo');
 const list=days[date]||[];if(list.length>=DOC_DAY_MAX)throw Error(tr('Maximum of 5 photos per date.'));
 const next={...days,[date]:[...list,photo]};if(!validDocumentation(next))throw Error('Photo storage limit reached. Export a backup; only photos from today can be removed.');
 return next;
}
async function docPhotoResult(data){
 if(window.OJTChatPhotoPending){const selected=window.OJTChatPhotoPending;window.OJTChatPhotoPending=null;selected.consume(data);return false}
 const pending=docPending;docPending=null;
 if(!pending)return false;
 if(!data){docBusy=false;restoreDocDraft(pending);return false}
 try{
  if(!allEntries().some(e=>e.date===pending.date)&&!docList(pending.date).length&&!(pending.timeout&&liveSession()?.id===pending.timeout.id&&liveSession()?.end===pending.timeout.end))throw Error('The attendance date no longer exists.');
  const photo=makeDocPhoto(data,pending.caption);
  await writeDocumentation(docAddToDays(docSnapshot.days,pending.date,photo));
  docBusy=false;render();updateInboxBadge();toast(tr("Photo saved"));if(pending.timeout){if(by("dialogContent")?.querySelector("[data-timeout-documentation]")?.dataset.timeoutDocumentation===pending.timeout.id)continueTimeOutDocumentation(pending.timeout.id,pending.timeout.shortcut)}else docDay(pending.date,photo.id,true,pending.activePhoto);return true;
 }catch(e){docBusy=false;restoreDocDraft(pending);toast(e?.message||'Photo could not be saved. Existing photos are unchanged.');return false}
}
function restoreDocDraft(pending){
 if(pending.timeout)return; // Existing reminder remains after cancellation; the stopped timer stays saved.
 if(!by('dialog')?.open||!by('docNewCaption'))return;
 docDay(pending.date,pending.activePhoto);
 const caption=by('docNewCaption');if(caption)caption.value=pending.caption;
}
async function compressDocFile(file){
 if(!file?.type?.startsWith('image/')||file.size>30*1024*1024)throw Error('Choose a valid image under 30MB.');
 const url=URL.createObjectURL(file);
 try{
  const img=new Image();img.src=url;await img.decode();
  if(!img.width||!img.height||img.width*img.height>100000000)throw Error('Invalid image');
  const canvas=document.createElement('canvas'),c=canvas.getContext('2d');
  for(const max of [2048,1728,1344,960,576]){
   const scale=Math.min(1,max/Math.max(img.width,img.height));canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));c.fillStyle='#fff';c.fillRect(0,0,canvas.width,canvas.height);c.drawImage(img,0,0,canvas.width,canvas.height);
   for(const quality of [.92,.84,.76,.68]){const data=canvas.toDataURL('image/jpeg',quality);if(data.length<=DOC_PHOTO_MAX)return data}
  }
  throw Error('Could not compress this photo.');
 }finally{URL.revokeObjectURL(url)}
}
function selectDocPhoto(date,camera,timeout=null){
 if(window.OJTChatPhotoPending){toast(tr('Finish the current photo selection first.'));return}
 if(!docReady||docBusy||docList(date).length>=DOC_DAY_MAX||!validDate(date)||date>today())return;
 docPending={date,caption:by('docNewCaption')?.value||'',activePhoto:photoCarouselSelection.get(date)||'',timeout};docBusy=true;
 if(typeof OJTNative!=='undefined'&&typeof OJTNative.selectDocumentationPhoto==='function'){OJTNative.selectDocumentationPhoto(!!camera);return}
 const input=document.createElement('input');input.type='file';input.accept='image/*';if(camera)input.setAttribute('capture','environment');input.hidden=true;
 input.onchange=async()=>{try{if(!input.files?.[0]){await docPhotoResult('');return}const data=await compressDocFile(input.files[0]);await docPhotoResult(data)}catch(e){await docPhotoResult('');toast(e?.message||'Unable to open this photo.')}finally{input.remove()}};
 input.addEventListener('cancel',()=>{docPhotoResult('');input.remove()},{once:true});document.body.appendChild(input);input.click();
}
function docPreview(key){
 const [date,id]=key.split('|'),photo=docList(date).find(p=>p.id===id);if(!photo)return;photoCarouselSelection.set(date,id);
 showDialog('<div class="dialog-head doc-preview-head"><button type="button" class="icon doc-back-arrow" data-action="docDay" data-id="'+safe(date)+(uiLanguage()==="fil"?"\" aria-label=\"Bumalik sa mga larawan\">":"\" aria-label=\"Back to photos\">")+ico('back')+(uiLanguage()==="fil"?"</button><h2>Preview ng Larawan</h2></div><div class=\"doc-large-preview\"><img src=\"":"</button><h2>Photo Preview</h2></div><div class=\"doc-large-preview\"><img src=\"")+safe(photo.data)+'" alt="'+safe(photo.caption||tr("Documentation photo"))+'"><p>'+safe(photo.caption||'')+'</p></div>');
}
function docEditCaption(key){
 const [date,id]=key.split('|'),photo=docList(date).find(p=>p.id===id);if(!photo)return;photoCarouselSelection.set(date,id);
 showDialog((uiLanguage()==="fil"?"<div class=\"dialog-head\"><h2>I-edit ang Caption</h2></div><form id=\"docCaptionForm\" data-date=\"":"<div class=\"dialog-head\"><h2>Edit Caption</h2></div><form id=\"docCaptionForm\" data-date=\"")+safe(date)+'" data-id="'+safe(id)+'"><label class="field">Caption<textarea name="caption" maxlength="240" rows="3">'+safe(photo.caption)+'</textarea></label><div class="form-actions"><button type="button" class="btn secondary" data-action="docDay" data-id="'+safe(date)+(uiLanguage()==="fil"?"\">Kanselahin</button><button class=\"btn primary\" type=\"submit\">I-save</button></div></form>":"\">Cancel</button><button class=\"btn primary\" type=\"submit\">Save</button></div></form>"));
}
async function saveDocCaption(form){
 if(docBusy)return;const date=form.dataset.date,id=form.dataset.id,caption=String(new FormData(form).get('caption')||'').trim().slice(0,240);
 if(!docList(date).some(p=>p.id===id))return;
 docBusy=true;try{await writeDocumentation({...docSnapshot.days,[date]:docList(date).map(p=>p.id===id?{...p,caption}:p)});docBusy=false;docDay(date);toast('Caption saved')}catch(e){docBusy=false;toast(e.message||'Unable to save caption')}
}
function confirmDocRemoval(key){
 const [date,id]=key.split('|');if(!docList(date).some(p=>p.id===id))return;if(date!==today()){toast(tr("Past photos cannot be deleted."));return}
 showDialog((uiLanguage()==="fil"?"<div class=\"dialog-head\"><h2>Aalisin ba ang larawang ito?</h2></div><p>Buburahin ang napiling larawan. Mananatiling naka-save ang mga oras at iba pang larawan.</p><div class=\"form-actions\"><button type=\"button\" class=\"btn secondary\" data-action=\"docDay\" data-id=\"":"<div class=\"dialog-head\"><h2>Remove this photo?</h2></div><p>The selected photo will be deleted. Your hours and other photos remain saved.</p><div class=\"form-actions\"><button type=\"button\" class=\"btn secondary\" data-action=\"docDay\" data-id=\"")+safe(date)+(uiLanguage()==="fil"?"\">Kanselahin</button><button type=\"button\" class=\"btn danger\" data-action=\"docRemoveConfirm\" data-id=\"":"\">Cancel</button><button type=\"button\" class=\"btn danger\" data-action=\"docRemoveConfirm\" data-id=\"")+safe(key)+(uiLanguage()==="fil"?"\">Alisin</button></div>":"\">Remove</button></div>"));
}
async function removeDocPhoto(key){
 if(docBusy)return;const [date,id]=key.split('|');if(!docList(date).some(p=>p.id===id))return;if(date!==today()){toast(tr("Past photos cannot be deleted."));return}
 const removedIndex=docList(date).findIndex(p=>p.id===id),days={...docSnapshot.days},remaining=docList(date).filter(p=>p.id!==id);if(remaining.length)days[date]=remaining;else delete days[date];
 docBusy=true;try{await writeDocumentation(days);docBusy=false;render();if(allEntries().some(e=>e.date===date)||remaining.length)docDay(date,remaining[Math.min(removedIndex,remaining.length-1)]?.id||'');else{closeDialog();render()}updateInboxBadge();toast(tr("Photo removed"))}catch(e){docBusy=false;toast(e.message||'Unable to remove photo')}
}
function docReportDates(month=docReportMonth){return Object.keys(docSnapshot.days).filter(d=>!month||d.startsWith(month+'-')).sort()}
function openDocReport(){
 docReturn=profileLocation();docReportMonth='';navigate('documentation');
}
function documentation(){
 const dates=docReportDates(),months=[...new Set(Object.keys(docSnapshot.days).map(d=>d.slice(0,7)))].sort().reverse();
 const photoTotal=dates.reduce((n,d)=>n+docList(d).length,0),p=listPage(dates.slice().reverse(),'docs:'+docReportMonth,8);
 const printLabel=uiLanguage()==="fil"?"I-print / PDF":"Print / PDF";
 let selectors='<button class="btn primary doc-print-inline" type="button" data-action="docPrint" aria-label="'+safe(printLabel)+'" title="'+safe(printLabel)+'" '+(!docReady||!dates.length?'disabled':'')+'>'+ico('printer')+'</button>';
 return (uiLanguage()==="fil"?"<div class=\"doc-page-back no-print\"><button type=\"button\" class=\"icon doc-back-arrow\" data-action=\"docBack\" aria-label=\"Bumalik sa nakaraang screen\" title=\"Bumalik\">":"<div class=\"doc-page-back no-print\"><button type=\"button\" class=\"icon doc-back-arrow\" data-action=\"docBack\" aria-label=\"Back to previous screen\" title=\"Back\">")+ico('back')+(uiLanguage()==="fil"?"</button></div><div class=\"heading doc-page-heading\"><div class=\"doc-page-title\"><h1>Dokumentasyon sa Larawan</h1></div><p>Mga larawan at caption bawat araw · Hanggang 5 bawat petsa · Sapat ang isa. May kabuuang limitasyon sa imbakan.</p></div>":"</button></div><div class=\"heading doc-page-heading\"><div class=\"doc-page-title\"><h1>Photo Documentation</h1></div><p>Daily photos and captions · Up to 5 per date · One is enough. Total compressed storage limit applies.</p></div>")+(photoTotal>DOC_PRINT_LIMIT?'<div class="banner no-print">'+ico('info')+(uiLanguage()==="fil"?"<div>Hinahati sa mga petsa ang maraming larawang ipi-print. Piliin ang I-print / PDF, pagkatapos ang bawat bahagi. Kasama sa backup ang lahat ng larawan.</div></div>":"<div>Large collections print in separate date batches. Choose Print / PDF, then each part. Backups contain every photo.</div></div>"):'')+
 '<section class="card no-print doc-report-list" data-list-section="'+safe(p.key)+(uiLanguage()==="fil"?"\"><div class=\"doc-record-header\"><div class=\"doc-record-title\"><h2>Mga Larawang Naitala</h2>":"\"><div class=\"doc-record-header\"><div class=\"doc-record-title\"><h2>Photo Records</h2>")+selectors+'</div><p>'+safe(uiCount(photoTotal,'photo','photos')+' · '+uiCount(dates.length,'day','days')+' · '+docStorageLabel()+tr(" of ")+Math.floor(DOC_TOTAL_MAX*.75/1048576)+'MB')+'</p></div>'+
 (uiLanguage()==="fil"?"<label class=\"field\">Saklaw ng petsa<select id=\"docReportMonth\"><option value=\"\">Lahat ng petsa</option>":"<label class=\"field\">Date range<select id=\"docReportMonth\"><option value=\"\">All dates</option>")+months.map(m=>'<option value="'+safe(m)+'" '+(m===docReportMonth?'selected':'')+'>'+safe(monthName(m))+'</option>').join('')+'</select></label>'+
 (!docReady?'<p class="doc-note">'+(docError?tr("Photo storage unavailable. Existing records are unchanged."):tr("Loading photos…"))+'</p>':dates.length?p.items.map(d=>'<button class="doc-report-date" type="button" data-action="docDay" data-id="'+safe(d)+'"><span class="doc-shortcut-icon">'+ico('image')+'</span><span><strong>'+safe(displayDate(d))+'</strong><small>'+docList(d).length+tr(" photo")+(docList(d).length===1?'':'s')+'</small></span>'+ico('chevron')+'</button>').join('')+listPager(p,tr("Documentation dates")):empty(tr("No documentation yet"),tr("Open a saved attendance entry and tap Photos to add pictures.")))+'</section><div id="docPrintArea" class="doc-print-area"></div>';
}
function buildDocPrint(dates=docReportDates()){
 const p=state.profile,period=dates.length?dateLabel(dates[0])+(dates.length>1?' – '+dateLabel(dates.at(-1)):''):'—';
 const header='<div class="doc-print-title"><h1>INTERNSHIP PHOTO DOCUMENTATION</h1>'+(DEMO?'<p class="doc-print-demo">DEMO · Fictional sample records</p>':'')+'<div class="doc-print-meta"><div><b>Student intern</b><span>'+safe(p.name||'Not set')+'</span></div><div><b>Host establishment</b><span>'+safe(p.host||'Not set')+'</span></div><div><b>Department</b><span>'+safe(p.department||'Not set')+'</span></div><div><b>Direct supervisor</b><span>'+safe(p.supervisor||'Not set')+'</span></div><div class="doc-print-period"><b>Documentation period</b><span>'+safe(period)+'</span></div></div></div>';
 return header+dates.map(date=>{
  const entry=allEntries().find(e=>e.date===date),photos=docList(date),detail=entry?entry.status+' · '+(activeEntry(entry)?hr(calculate(entry).minutes):'Not credited'):'Documentation only';
  return '<section class="doc-print-day"><div class="doc-print-day-header"><h2>'+safe(dateLabel(date))+'</h2><span>'+safe(detail)+'</span></div>'+
   (entry?.notes?'<p class="doc-print-notes"><b>Accomplishments:</b> '+safe(entry.notes).replace(/\n/g,'<br>')+'</p>':'')+
   '<div class="doc-print-grid" data-count="'+photos.length+'">'+photos.map((photo,i)=>'<figure><img src="'+safe(photo.data)+'" alt="'+safe(photo.caption||'Photo '+(i+1))+'"><figcaption><b>Photo '+(i+1)+'.</b>'+(photo.caption?' '+safe(photo.caption):'')+'</figcaption></figure>').join('')+'</div></section>'
 }).join('')+'<p class="doc-print-footer">Personal documentation · Actual attendance and supervisor-approved reports remain the official basis for credit.</p>';
}
function documentationPrintBatches(dates=docReportDates()){
 const batches=[];let batch=[],count=0;
 for(const date of dates){const n=docList(date).length;if(n>DOC_PRINT_LIMIT)return [];if(count+n>DOC_PRINT_LIMIT&&batch.length){batches.push(batch);batch=[];count=0}batch.push(date);count+=n}
 if(batch.length)batches.push(batch);return batches;
}
async function printDocumentation(part=null){
 if(!docReady||docBusy||!docReportDates().length)return;
 const batches=documentationPrintBatches(),t=assistantChatText;
 if(!batches.length)return;
 if(part===null&&batches.length>1){
 showDialog('<div class="dialog-head"><div><h2>'+safe(t('Print / PDF parts','Mga bahagi ng print / PDF'))+'</h2><small>'+safe(t('Print each part to include every photo.','I-print ang bawat bahagi para maisama ang lahat ng larawan.'))+'</small></div><button class="icon" data-action="close" aria-label="'+safe(tr('Close'))+'">'+ico('x')+'</button></div><div class="profile-group">'+batches.map((days,i)=>'<button type="button" class="profile-row" data-action="docPrintPart" data-id="'+i+'"><span class="profile-row-icon">'+ico('printer')+'</span><span class="profile-row-copy"><strong>'+safe(t('Part ','Bahagi ')+(i+1)+' / '+batches.length)+'</strong><small>'+safe(displayDate(days[0])+' – '+displayDate(days.at(-1))+' · '+uiCount(days.reduce((n,d)=>n+docList(d).length,0),'photo','photos'))+'</small></span>'+ico('chevron')+'</button>').join('')+'</div>');return
 }
 const index=part===null?0:Number(part);if(!Number.isInteger(index)||index<0||index>=batches.length)return;
 const area=by('docPrintArea');if(!area)return;
 closeDialog();docBusy=true;area.innerHTML=buildDocPrint(batches[index]);
 try{
  await Promise.all([...area.querySelectorAll('img')].map(img=>typeof img.decode==='function'?img.decode():img.complete&&img.naturalWidth?Promise.resolve():new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject})));
  await requestDocumentPrint(area);
 }catch(e){toast(tr("One or more photos could not be printed. Try a smaller date range."))}finally{docBusy=false}
}
// Preserve the existing official-style forms; combine copies for convenient printing.
function portfolioPeriods(){return [...new Set([...entries().map(e=>e.date.slice(0,7)),...docReportDates('').map(d=>d.slice(0,7))])].sort()}
function portfolioSelection(period=''){
 const es=entries().filter(e=>!period||e.date.startsWith(period)),months=[...new Set(es.map(e=>e.date.slice(0,7)))].sort();
 const reportWeeks=weeks().filter(w=>w.es.some(e=>!period||e.date.startsWith(period)));
 const dates=docReportDates(period),photos=dates.reduce((n,d)=>n+docList(d).length,0);
 return {months,weeks:reportWeeks.map(w=>w.key),dates,photos,tooLarge:photos>DOC_PRINT_LIMIT||reportWeeks.length>60||months.length>24}
}
// The portfolio narrative draws from all three journal fields, without changing saved logs.
function portfolioHighlights(period=''){
 const es=entries().filter(e=>e.status==='Present'&&(Array.isArray(period)?period.includes(e.date.slice(0,7)):!period||e.date.startsWith(period+'-')));
 const parts=[];for(const e of es)for(const log of logsOf(e))for(const k of ['notes','learned','conclusion'])for(let line of String(log[k]||'').split(/\r?\n/)){
  line=line.trim().replace(/^(?:[-•*]|\d+[.)])\s+/,'');if(!line)continue;line=/[.!?]$/.test(line)?line:line+'.';if(!parts.includes(line))parts.push(line);
 }
 return parts.join(' ');
}
const portfolioDraftStates=new WeakMap();
function updatePortfolioDraft(form){
 const prior=portfolioDraftStates.get(form),drafts=prior?.drafts||new Map();
 if(prior){drafts.set(prior.period,form.elements.narrative.value);if(prior.controller)prior.controller.abort()}
 const period=String(form.elements.period.value||''),source=portfolioHighlights(period);
 form.elements.narrative.value=drafts.has(period)?drafts.get(period):source;
 portfolioDraftStates.set(form,{controller:null,period,source,drafts});
 const status=form.querySelector('.portfolio-ai-status');status.textContent=drafts.has(period)?tr("Your draft for this range was restored."):source?tr("Local draft from all three journal fields. Review or edit."):tr("No journal highlights for this period.");
 const b=form.querySelector('[data-action=portfolioGenerate]');b.disabled=!source||source.length>1200;
 if(source.length>1200)status.textContent=tr("AI limit: 1,200 characters of source highlights. All highlights are kept in the editable local draft.");
}
async function generatePortfolioNarrative(){
 const f=by('portfolioPrintForm');if(!f)return;const s=portfolioDraftStates.get(f);if(!s||s.controller)return;
 const input=s.source;if(!input||input.length>1200)return;const status=f.querySelector('.portfolio-ai-status'),button=f.querySelector('[data-action=portfolioGenerate]');
 if(!navigator.onLine){status.textContent=tr('You are offline. Edit the local draft and print normally.');return}
 const endpoint=journalAIEndpoint();if(!endpoint){status.textContent=tr('AI is unavailable. Use the local draft.');return}
 const original=f.elements.narrative.value;const controller=new AbortController();s.controller=controller;button.disabled=true;status.textContent=tr('Consolidating highlights…');const timer=setTimeout(()=>controller.abort(),35000);
 try{
  const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({observation:input,learned:'',conclusion:''}),credentials:'omit',cache:'no-store',redirect:'error',signal:controller.signal});
  if(!response.ok)throw Error(response.status===429?'Free AI is busy or at its limit. Use your local draft.':response.status===422?'AI could not confidently translate some highlights. Edit the local draft.':'AI unavailable. Use your local draft.');
  const draft=(await response.json())?.draft?.observation;
  if(typeof draft!=='string'||!draft.trim()||draft.length>1800)throw Error('No complete AI draft. Your original text is safe.');
  if(!f.isConnected||portfolioDraftStates.get(f)!==s)return;
  if(f.elements.narrative.value!==original){status.textContent=tr('Draft changed while generating. Generate again if needed.');return}
  f.elements.narrative.value=draft.trim().replace(/\s+/g,' ');status.textContent=tr('AI draft ready. Verify observation, learning and conclusion before printing.');
 }catch(e){if(f.isConnected&&portfolioDraftStates.get(f)===s)status.textContent=tr(controller.signal.aborted?'AI request canceled or timed out. Your local draft is safe.':e.message?.startsWith('Free AI')||e.message?.startsWith('Free translation')||e.message?.startsWith('AI unavailable')||e.message?.startsWith('AI could not')||e.message?.startsWith('No complete')?e.message:'AI unavailable. Your local draft is safe.');}
 finally{clearTimeout(timer);if(portfolioDraftStates.get(f)===s){s.controller=null;if(f.isConnected)button.disabled=false}}
}
function portfolioNarrativeControl(){return (uiLanguage()==="fil"?"<section class=\"portfolio-narrative\"><div class=\"portfolio-narrative-head\"><strong>Ulat ng mga Nagawa</strong><small>Pinagsamang obserbasyon, natutuhan, at konklusyon sa isang talata.</small></div><label class=\"field\"><textarea name=\"narrative\" rows=\"5\" aria-label=\"Talata ng ulat ng mga nagawa\" placeholder=\"Suriin o isulat ang iyong ulat\"></textarea></label><button class=\"btn secondary soft\" type=\"button\" data-action=\"portfolioGenerate\">Bumuo ng ulat gamit ang AI</button><small class=\"muted\">Ipinapadala ng online AI ang napiling teksto sa journal lamang sa Cloudflare. Iwasan ang mga kumpidensiyal na detalye.</small><span class=\"portfolio-ai-status\" role=\"status\" aria-live=\"polite\"></span></section>":"<section class=\"portfolio-narrative\"><div class=\"portfolio-narrative-head\"><strong>Accomplishment Report</strong><small>Observation, Something Learned and Conclusion, consolidated into a paragraph.</small></div><label class=\"field\"><textarea name=\"narrative\" rows=\"5\" aria-label=\"Accomplishment report paragraph\" placeholder=\"Review or write your report\"></textarea></label><button class=\"btn secondary soft\" type=\"button\" data-action=\"portfolioGenerate\">Generate accomplishment report with AI</button><small class=\"muted\">Online AI sends only the selected journal text to Cloudflare. Avoid confidential details.</small><span class=\"portfolio-ai-status\" role=\"status\" aria-live=\"polite\"></span></section>")}
function openPrintOptions(){
 const periods=portfolioPeriods();
 showDialog((uiLanguage()==="fil"?"<div class=\"dialog-head\"><div><h2>I-print ang mga Ulat</h2><small>Piliin ang mga dokumentong isasama.</small></div><button class=\"icon\" data-action=\"close\" aria-label=\"Isara\">":"<div class=\"dialog-head\"><div><h2>Print Reports</h2><small>Choose the documents to include.</small></div><button class=\"icon\" data-action=\"close\" aria-label=\"Close\">")+ico('x')+'</button></div><div class="profile-group"><button class="profile-row" type="button" data-action="printSelected"><span class="profile-row-icon">'+ico('printer')+(uiLanguage()==="fil"?"</span><span class=\"profile-row-copy\"><strong>Napiling Lingguhang Ulat</strong><small>I-print gaya ng dati ang kasalukuyang linggo.</small></span><span class=\"profile-next\">":"</span><span class=\"profile-row-copy\"><strong>Selected Weekly Report</strong><small>Print the current week as before.</small></span><span class=\"profile-next\">")+ico('chevron')+(uiLanguage()==="fil"?"</span></button></div><form id=\"portfolioPrintForm\"><label class=\"field\">Saklaw ng petsa ng portfolio<select name=\"period\"><option value=\"\">Lahat ng naitalang petsa</option>":"</span></button></div><form id=\"portfolioPrintForm\"><label class=\"field\">Portfolio date range<select name=\"period\"><option value=\"\">All recorded dates</option>")+periods.map(m=>'<option value="'+safe(m)+'">'+safe(monthName(m))+'</option>').join('')+'</select></label>'+portfolioNarrativeControl()+infoDisclosure('portfolio',tr("What the portfolio includes"),tr("Combine monthly attendance, full weekly reports that touch the selected month, and photo documentation. For large photo collections, select one month. Supervisor signatures remain required."))+(uiLanguage()==="fil"?"<div class=\"err\" id=\"portfolioError\"></div><div class=\"form-actions\"><button class=\"btn secondary\" type=\"button\" data-action=\"close\">Kanselahin</button><button class=\"btn primary\" type=\"submit\">":"<div class=\"err\" id=\"portfolioError\"></div><div class=\"form-actions\"><button class=\"btn secondary\" type=\"button\" data-action=\"close\">Cancel</button><button class=\"btn primary\" type=\"submit\">")+ico('printer')+(uiLanguage()==="fil"?" I-print ang portfolio</button></div></form>":" Print portfolio</button></div></form>"));const f=by('portfolioPrintForm');if(f){updatePortfolioDraft(f);f.elements.period.addEventListener('change',()=>updatePortfolioDraft(f));}
}
function clearPortfolioPrint(){document.body.classList.remove('portfolio-printing');by('portfolioPrintArea')?.remove()}
// Android WebView does not reliably implement window.print(). Use its existing print bridge.
let printHandoffPending=false;
async function requestDocumentPrint(target){
 if(printHandoffPending)return false;
 const unavailable=()=>toast(assistantChatText('Unable to open print preview. Check your device’s print service and try again.','Hindi mabuksan ang print preview. Suriin ang print service ng device at subukang muli.'));
 if(!target?.isConnected){unavailable();return false}
 printHandoffPending=true;
 try{
  // Give the closed dialog and newly rendered document a chance to settle before native capture.
  await new Promise(resolve=>{let done=false;const finish=()=>{if(!done){done=true;resolve()}};requestAnimationFrame(()=>requestAnimationFrame(finish));setTimeout(finish,200)});
  if(document.hidden||!target.isConnected)throw Error('Print view changed');
  if(typeof OJTNative!=='undefined'){
   if(typeof OJTNative.printDocument!=='function'||OJTNative.printDocument()===false)throw Error('Native print unavailable');
  }else if(typeof window.print==='function')window.print();else throw Error('Print unavailable');
  return true;
 }catch(e){unavailable();return false}finally{printHandoffPending=false}
}
function printCurrentReport(){
 closeDialog();clearPortfolioPrint();
 return requestDocumentPrint(main()?.querySelector('.print-doc'));
}
function buildPortfolioMarkup(sel,narrative=null){
 const prev={month,attendanceSelected,calendarMode,weekSelected,reviewMode};
 const es=entries().filter(e=>sel.months.includes(e.date.slice(0,7))),p=state.profile;
 const cover='<section class="portfolio-section portfolio-summary"><h1>Internship Portfolio</h1><p>Student-prepared summary · Supervisor verification required</p><dl><dt>Student</dt><dd>'+safe(p.name||'Not recorded')+'</dd><dt>Host training establishment</dt><dd>'+safe(p.host||'Not recorded')+'</dd><dt>Period</dt><dd>'+safe(sel.months.join(', ')||'Documentation only')+'</dd><dt>Credited hours</dt><dd>'+safe(hr(total(es)))+'</dd><dt>Actual hours</dt><dd>'+safe(hr(actualTotal(es)))+'</dd><dt>Worked days</dt><dd>'+es.filter(e=>calculate(e).minutes>0).length+'</dd><dt>Absences</dt><dd>'+es.filter(e=>e.status==='Absent').length+'</dd><dt>Undertime</dt><dd>'+safe(hr(es.reduce((n,e)=>n+underrun(e),0)))+'</dd><dt>Weekly reports included</dt><dd>'+sel.weeks.length+'</dd></dl><h2>Accomplishment Report</h2><p class="portfolio-accomplishment-paragraph">'+safe(narrative===null?portfolioHighlights(sel.months):narrative||'No accomplishment highlights recorded.')+'</p><p>Student-prepared report; complete daily details follow in the weekly reports. Supervisor verification is required.</p></section>';
 const out=[cover],scratch=document.createElement('div');
 const extract=html=>{scratch.innerHTML=html;const doc=scratch.querySelector('.print-doc');if(doc)out.push('<section class="portfolio-section">'+doc.outerHTML+'</section>')};
 try{
  for(const m of sel.months){month=m;attendanceSelected='';calendarMode='month';extract(attendance())}
  reviewMode=false;for(const w of sel.weeks){weekSelected=w;extract(weekly())}
  if(sel.dates.length)out.push('<section class="portfolio-section portfolio-photos">'+buildDocPrint(sel.dates)+'</section>');
  return out.join('')
 }finally{({month,attendanceSelected,calendarMode,weekSelected,reviewMode}=prev)}
}
async function printPortfolio(form){
 if(docBusy)return;if(portfolioDraftStates.get(form)?.controller){by('portfolioError').textContent=tr('Wait for the AI draft or print after it finishes.');return}
 if(!docReady){by('portfolioError').textContent=tr('Photo storage is not ready. Reopen the app before printing.');return}
 const period=String(new FormData(form).get('period')||'');if(period&&!/^\d{4}-(0[1-9]|1[0-2])$/.test(period))return;
 const sel=portfolioSelection(period);if(sel.tooLarge){by('portfolioError').textContent=sel.photos>DOC_PRINT_LIMIT&&period?assistantChatText('This month has too many photos for one portfolio. Print the reports separately and use Photo Documentation → Print / PDF for every photo part.','Napakaraming larawan sa buwang ito para sa isang portfolio. I-print nang hiwalay ang mga ulat at gamitin ang Dokumentasyon sa Larawan → I-print / PDF para sa bawat bahagi.'):tr('Select a month for a smaller portfolio.');return}
 if(!sel.months.length&&!sel.weeks.length&&!sel.dates.length){by('portfolioError').textContent=tr('No records available for this period.');return}
 docBusy=true;
 try{
  clearPortfolioPrint();const area=document.createElement('div');area.id='portfolioPrintArea';const summary=String(new FormData(form).get('narrative')||'').trim();if(summary.length>12000)throw Error('Select a smaller date range or shorten the report.');area.innerHTML=buildPortfolioMarkup(sel,summary);main().append(area);
  await Promise.all([...area.querySelectorAll('img')].map(img=>typeof img.decode==='function'?img.decode():img.complete&&img.naturalWidth?Promise.resolve():new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject})));
  closeDialog();document.body.classList.add('portfolio-printing');
  if(!await requestDocumentPrint(area))clearPortfolioPrint()
 }catch(e){clearPortfolioPrint();toast(tr("Unable to prepare the portfolio. Try a smaller date range."))}finally{docBusy=false}
}
function serializeDocumentationBackup(data){const body=JSON.stringify({...data,version:backupExportVersion(data)});if(typeof Blob!=='undefined'&&new Blob([body]).size>DOC_BACKUP_MAX)throw Error('Backup file exceeds the supported size. Remove unused photos and retry.');return body}
async function fullBackupData(base=state,days=docSnapshot.days){
 if(!docReady)throw Error('Photo storage not ready. Reopen before exporting.');
 const stored=await readDocumentation();if((stored?.revision||0)!==docSnapshot.revision)throw Error('Photos changed in another window. Reopen before exporting.');
 if(!validDocumentation(days))throw Error('Invalid documentation.');
 return {...base,documentation:days,...(DEMO?{demo:true}:{})};
}
async function restoreWithDocumentation(data){
 if(liveSession()){toast(tr('Finish or discard your unsaved session before restoring.'));return false}if(!validateBackup(data)||docBusy)return false;if(!docReady){toast(tr("Photo storage is not ready. Reopen before restoring."));return false}
 const hasDocs=Object.hasOwn(data,'documentation'),old=docSnapshot;
 let oldRecovery=null,journal=null,changed=false;
 docBusy=true;
 try{
  oldRecovery=await readDocumentation('recovery');
  const clean={...data,version:1};delete clean.documentation;
  const priorRaw=localStorage.getItem(KEY),oldRecoveryRaw=localStorage.getItem(RECOVERY_KEY);
  if(priorRaw!==lastPersisted)throw Error('Another tab changed the records. Reload before restoring.');
  const targetRaw=JSON.stringify({...blank(),...clean,profile:{...blank().profile,...clean.profile}});
  journal={priorRaw,targetRaw,old,oldRecovery,oldRecoveryRaw};
  await writeDocumentation(hasDocs?data.documentation:old.days,{expected:old.revision,recovery:{revision:old.revision,days:old.days},journal});changed=true;
  if(!restoreSafely(clean))throw Error('Record restore failed. Existing records were retained.');
  try{await clearDocumentationJournal()}catch(e){/* Reopen will finish the committed restore. */}
  return true;
 }catch(e){
  if(changed&&journal&&localStorage.getItem(KEY)===journal.priorRaw){
   try{await writeDocumentation(old.days,{expected:docSnapshot.revision,restoreRevision:old.revision,recovery:oldRecovery??undefined,clearRecovery:!oldRecovery,clearJournal:true});if(journal.oldRecoveryRaw===null)localStorage.removeItem(RECOVERY_KEY);else localStorage.setItem(RECOVERY_KEY,journal.oldRecoveryRaw)}catch(err){docReady=false;docError=true;toast(tr("Restore paused. Reopen the app to recover prior photos."));return false}
  }
  toast(e.message||'Restore failed. Existing records were not changed.');return false;
 }finally{docBusy=false}
}
async function recoveryPayload(){
 const raw=localStorage.getItem(RECOVERY_KEY),c=readRecoveryCopy();
 if(!c||!validateBackup(c.data))throw Error('No valid recovery copy is available.');
 const r=await readDocumentation('recovery');
 if(localStorage.getItem(RECOVERY_KEY)!==raw)throw Error('The recovery copy changed. Reopen and try again.');
 if(r&&(!Number.isFinite(r.revision)||!validDocumentation(r.days)))throw Error('Saved recovery photos are invalid. Current records were not changed.');
 const data={...c.data,...(r?{documentation:r.days}:{})};
 if(!validateBackup(data))throw Error('The recovery copy could not be verified.');
 return {at:c.at,data,hasPhotos:!!r,photos:r?Object.values(r.days).reduce((sum,list)=>sum+list.length,0):0}
}
function recoveryAvailable(){if(docBusy||sharingBackup||encryptedBackupWorking||pendingBackupSignature){toast(tr('Finish the current backup or restore first.'));return false}if(!docReady){toast(tr('Photo storage is not ready. Reopen the app before recovery.'));return false}return true}
async function openRecoveryOptions(){
 if(!recoveryAvailable())return;
 try{
  const c=await recoveryPayload();
  showDialog('<div class="dialog-head"><div><h2>'+safe(tr('Recovery Copy'))+'</h2><small>'+safe(displayDate(eventDate(c.at)))+'</small></div><button type="button" class="icon" data-action="close" aria-label="'+safe(tr('Close'))+'">'+ico('x')+'</button></div><p class="muted">'+safe(tr('This snapshot contains the records saved before your last restore. Nothing changes until you confirm.'))+'</p><div class="profile-group export-format-list"><div class="profile-row profile-static"><span class="profile-row-icon">'+ico('shield')+'</span><span class="profile-row-copy"><strong>'+safe(tr('Records: '))+c.data.entries.length+'</strong><small>'+(c.hasPhotos?safe(tr('Photos: '))+c.photos:safe(tr('Records only · current photos will remain')))+'</small></span></div>'+backupAction('download',tr("Download Recovery Copy"),tr("Unencrypted JSON · Keep it private."),'recoveryDownload')+backupAction('upload',tr("Restore Previous Records"),tr("Review and confirm before replacing current records."),'recoveryRestore')+'</div>');
 }catch(e){toast(tr(e.message||'Unable to open the recovery copy.'),true)}
}
async function exportRecoveryDocumentation(){
 if(!recoveryAvailable())return;
 try{
  const c=await recoveryPayload(),native=typeof OJTNative!=='undefined'&&typeof OJTNative.saveFile==='function';
  const name=(DEMO?'DEMO_':'')+'OJT_Recovery_'+eventDate(c.at)+'.json',body=serializeDocumentationBackup(c.data);
  closeDialog();dl(name,body,'application/json');toast(tr(native?'Choose where to save the recovery copy.':'Recovery download requested. Check Downloads.'));
 }catch(e){toast(tr(e.message||'Unable to export the recovery file.'),true)}
}
async function restoreRecoveryDocumentation(){
 if(!recoveryAvailable())return;
 if(liveSession()){toast(tr("Finish or discard your unsaved session before restoring."));return}
 try{
  const c=await recoveryPayload();restoreData=c.data;
  confirmAction(tr("Restore previous records?"),c.hasPhotos?'This replaces the current records and photos with the saved recovery copy. Your current records and photos become the next recovery copy.':'This replaces the current records with the saved recovery copy. Current photos remain. A new recovery copy will be saved first.','restoreConfirm');
 }catch(e){restoreData=null;toast(tr(e.message||'Unable to restore the recovery copy.'),true)}
}

// Preserve actual Calendar toolbar touch boundaries: WebView/Chromium may
// move a gap tap toward a nearby button during synthesized click targeting.
document.addEventListener('touchend',ev=>{
 const button=ev.target.closest?.('#main[data-view=attendance]>.report-page-heading .report-heading-actions>.report-icon-action');
 if(!button||ev.changedTouches.length!==1||!ev.cancelable)return;
 const point=ev.changedTouches[0],hit=document.elementFromPoint(point.clientX,point.clientY)?.closest('.report-icon-action');
 if(hit!==button)ev.preventDefault();
},{capture:true,passive:false});
document.addEventListener('click',ev=>{const el=ev.target.closest('[data-screen],[data-action]');if(!el)return; if(el.dataset.screen){if(by('dialog').open)closeDialog();navigate(el.dataset.screen);return}let a=el.dataset.action,id=el.dataset.id;if(['openEvent','openReminder','openAssistantNotice'].includes(a)&&el.dataset.noticeKey)setNoticeStatus(el.dataset.noticeKey,'read');switch(a){case 'attendanceStreak':openAttendanceStreak();break;case 'docSlidePrev':docSlide(-1);break;case 'docSlideNext':docSlide(1);break;case 'docSlideIndex':docSlide(0,Number(id));break;case 'dailyLiveAttendance':dailyLiveAttendanceAction();break;case 'liveStart':startLiveSession();break;case 'liveFinish':finishLiveSession();break;case 'timeoutDocCamera':case 'timeoutDocGallery':selectTimeOutDocumentation(id,a==='timeoutDocCamera',el.dataset.shortcut==='true');break;case 'timeoutDocLater':continueTimeOutDocumentation(id,el.dataset.shortcut==='true');break;case 'liveConfirm':confirmLiveDraft(id);break;case 'liveReview':if(screen!=='daily')openLiveAttendance();reviewLiveSession();break;case 'liveDiscard':discardLiveSession();break;case 'liveDiscardConfirm':confirmDiscardLiveSession(id);break;case 'chooseBackupProtection':chooseBackupProtection();break;case 'downloadUnprotected':closeDialog();exportCurrentBackup();break;case 'encryptedBackup':passwordBackupDialog();break;case 'toggleBackupPassword':setBackupPasswordVisibility(el,el.getAttribute('aria-pressed')!=='true');break;case 'toggleAppLock':toggleAppLock();break;case 'portfolioGenerate':generatePortfolioNarrative();break;case 'recordHistory':openRecordHistory(true);break;case 'recordLocked':recordLockDialog(id);break;case 'voidRecord':openVoidRecord(id);break;case 'reopenReview':openReviewReopen(id);break;case 'assistantChat':openAssistantChat();break;case 'assistantClock':openLiveAttendance();break;case 'assistantPlanner':if(screen!=='overview')navigate('overview');openRiskForecast(id);break;case 'assistantBackup':navigate('backup');break;case 'assistantLog':navigate('daily');break;case 'assistantSchedule':editWorkSchedule();break;case 'assistantNext':openAssistantStep(id);break;case 'openGuide':openGuide(false);break;case 'targetPlan':openTargetPlan();break;case 'tanawForecast':openTanawForecast();break;case 'standardShift':fillStandardShift();break;case 'shareBackup':prepareShareBackup();break;case 'docDay':docDay(id);break;case 'docReport':openDocReport();break;case 'docBack':navigate(docReturn?.screen||'daily',docReturn||null);docReturn=null;break;case 'docCamera':selectDocPhoto(id,true);break;case 'docGallery':selectDocPhoto(id,false);break;case 'docPreview':docPreview(id);break;case 'docCaption':docEditCaption(id);break;case 'docRemove':confirmDocRemoval(id);break;case 'docRemoveConfirm':removeDocPhoto(id);break;case 'docPrint':printDocumentation();break;case 'docPrintPart':printDocumentation(id);break;case 'openWorkSchedule':editWorkSchedule();break;case 'editClosure':editScheduleException(id);break;case 'editClosureOnly':editLocalClosure(id);break;case 'liftLocalClosure':liftLocalClosure(id);break;case 'liftLocalClosureConfirm':confirmLiftLocalClosure(id);break;case 'editApprovedDuty':editApprovedDuty(id);break;case 'removeApprovedDuty':removeApprovedDuty(id);break;case 'removeApprovedDutyConfirm':confirmRemoveApprovedDuty(id);break;case 'quickSetup':openQuickSetup();break;case 'completionNext':checkTab=2;navigate('checklist');break;case 'verifyRelease':verifyRelease();break;case 'checkAppUpdate':checkAppUpdate();break;case 'copyAppLink':copyAppLink();break;case 'shareAppLink':shareAppLink();break;case 'shareInstaller':if(canShareInstaller())OJTNative.shareInstaller();break;case 'editProfilePhoto':openPhotoOptions();break;case 'takeProfilePhoto':selectProfilePhoto(true);break;case 'chooseProfilePhoto':selectProfilePhoto(false);break;case 'removeProfilePhoto':profilePhotoResult('');break;case 'pickStatusFilter':openStatusFilter(el,ev);break;case 'chooseStatusFilter':if(statusChoices.includes(id)){statusFilter=id;page=1;closeEntryStatus();render();by('statusFilter')?.focus({preventScroll:true})}break;case 'toggleEntryStatus':toggleEntryStatus(el,ev);break;case 'chooseEntryStatus':chooseEntryStatus(id);break;case 'noticeReadAll':readAllNotices();render();break;case 'noticeMenu':openNoticeMenu(el.dataset.noticeKey);break;case 'noticeRead':case 'noticeUnread':case 'noticeHide':setNoticeStatus(el.dataset.noticeKey,a==='noticeRead'?'read':a==='noticeUnread'?'unread':'hidden');closeDialog();render();break;case 'pickRating':openRatingPicker(id);break;case 'chooseRating':chooseRating(id);break;case 'period':{let f=by('entryForm');if(f&&Object.hasOwn(timeLabels,id)&&!el.disabled){if(fixedEntryPeriod(id)){const fixed=fixedEntryPeriod(id);if(el.dataset.legacyPeriod!=='true'||el.dataset.period===fixed||f.dataset.liveActive==='true'||f.dataset.reportOnly==='true')break;const text=f.querySelector('[data-time-text="'+id+'"]');el.dataset.period=fixed;syncFixedEntryPeriod(f,id,text,el,false);refreshCalc();break}el.dataset.period=el.dataset.period==='AM'?'PM':'AM';el.textContent=el.dataset.period;el.setAttribute('aria-label',timeLabels[id]+' period '+el.dataset.period+', tap to switch');refreshCalc()}break}case 'reminderAdd':editReminder();break;case 'reminderEdit':editReminder(id);break;case 'reminderToggle':{const before=state.reminders;state.reminders=reminderItems().map(r=>r.id===id?{...r,done:!r.done}:r);if(!save()){state.reminders=before;break}render();break}case 'reminderDelete':confirmAction(tr("Delete reminder?"),tr("This removes the reminder only. Your internship records are unchanged."),'reminderDeleteConfirm',id);break;case 'reminderDeleteConfirm':{const before=state.reminders;state.reminders=reminderItems().filter(r=>r.id!==id);if(!save()){state.reminders=before;break}closeDialog();render();toast(tr("Reminder deleted"));break}case 'openHistory':{const t=el.dataset.target;if(!validDate(t))break;if(id==='attendance'){month=t.slice(0,7);attendanceSelected=t;calendarMode='month';navigate('attendance')}else if(id==='weekly'){weekSelected=t;navigate('weekly')}break}case 'openEvent':{const events=inboxEvents(),e=events.find(x=>JSON.stringify(['event',x.kind,x.at,x.title,x.desc,x.date||'',x.week||'',x.tab??''])===el.dataset.noticeKey);if(e)openEventTarget(e);else{render();toast(tr("Notification changed. Choose the latest update."))}break}case 'openAssistantNotice':openAssistantNotice(el.dataset.noticeKey,el.dataset.forecastRiskDate);break;case 'openReminder':if(id==='attendance'&&validDate(el.dataset.date)){month=el.dataset.date.slice(0,7);attendanceSelected=el.dataset.date;calendarMode='month'}if(el.dataset.week)weekSelected=el.dataset.week;if(el.dataset.tab!==undefined)checkTab=Number(el.dataset.tab);navigate(id);if(id==='settings'&&!profileReady())openQuickSetup();else if(id==='attendance'&&validDate(el.dataset.date)&&!state.entries.some(e=>e.date===el.dataset.date)&&el.dataset.date>=state.profile.start&&el.dataset.date<=today()){openDailyDate(el.dataset.date);entryDialog(null,el.dataset.date)}else if(id==='weekly'&&el.dataset.week&&weeks().find(w=>w.key===el.dataset.week&&!w.review.signed)){reviewMode=true;render();}break;case 'editAccount':editAccount(id);break;case 'setLanguage':{const oldLanguage=uiLanguage(),scrollY=window.scrollY;if(window.OJTLocale?.select(id)){by('choiceDialog')?.remove();render();const group=main().querySelector('.language-options');if(group&&oldLanguage!==uiLanguage()){const selected=uiLanguage();group.dataset.slideDirection=selected;group.querySelector('[data-id="'+selected+'"]')?.focus({preventScroll:true})}window.scrollTo({top:scrollY,behavior:'instant'});toast(tr('Language updated'))}else toast(tr('Unable to save language preference'));break}case 'setAppearance':{if(!['dark','light'].includes(id))break;const old=state.theme;state.theme=id;if(!save())state.theme=old;applyTheme();updateAppearanceControl();break}case 'tanawAbout':{const copy=el.closest('.tanaw-card')?.querySelector('.tanaw-about-copy');if(copy){copy.hidden=!copy.hidden;el.setAttribute('aria-expanded',String(!copy.hidden))}break}case 'sessionOpen':{if(validDate(id)){openDailyDate(id);const record=state.entries.find(e=>e.date===id);entryDialog(record?id:null,id)}break}case 'editSessionReminderTimes':editSessionReminderTimes();break;case 'disableSessionReminders':disableSessionReminders();break;case 'togglePhoneReminders':togglePhoneReminders();break;case 'toggleNotice':{if(!Object.hasOwn(blank().notificationPrefs,id))break;const old=state.notificationPrefs;state.notificationPrefs={...blank().notificationPrefs,...old,[id]:!pref(id)};if(!save())state.notificationPrefs=old;el.setAttribute('aria-checked',String(pref(id)));el.querySelector('.profile-switch').classList.toggle('on',pref(id));const group=el.closest('.notification-setting-group');if(group){const all=[...group.querySelectorAll('[data-action=toggleNotice]')];group.querySelector('summary small').textContent=all.filter(x=>x.getAttribute('aria-checked')==='true').length+' / '+all.length+' '+assistantChatText('enabled','naka-on')}updateInboxBadge();break}case 'more':showDialog((uiLanguage()==="fil"?"<div class=\"dialog-head\"><div><h2>Higit pa</h2><small>Pamahalaan ang iyong internship.</small></div><button class=\"icon\" data-action=\"close\" aria-label=\"Isara\">":"<div class=\"dialog-head\"><div><h2>More</h2><small>Manage your internship.</small></div><button class=\"icon\" data-action=\"close\" aria-label=\"Close\">")+ico('x')+'</button></div><div class="more-menu"><button data-screen="checklist"><span class="r-icon tone-list">'+ico('list')+(uiLanguage()==="fil"?"</span><span><strong>Mga Kinakailangan</strong><small>Mga dokumento at checklist</small></span></button><button data-screen=\"settings\"><span class=\"r-icon tone-settings\">":"</span><span><strong>Requirements</strong><small>Documents and checklist</small></span></button><button data-screen=\"settings\"><span class=\"r-icon tone-settings\">")+ico('settings')+(uiLanguage()==="fil"?"</span><span><strong>Mga Setting</strong><small>Detalye ng internship at backup</small></span></button></div>":"</span><span><strong>Settings</strong><small>Internship details and backup</small></span></button></div>"));break;case 'add':entryDialog(null,defaultEntryDate());break;case 'openDailyDate':openDailyDate(id);break;case 'addDate':entryDialog('',id);break;case 'chartWeek':{const d=add(chartWeek,7*Number(id));if(d<=monday(today())&&d>=monday(state.profile.start||today())){chartWeek=d;render()}break}case 'overviewDate':if(validDate(id)){month=id.slice(0,7);attendanceSelected=id;calendarMode='month';navigate('attendance')}break;case 'calendarStep':month=monthStep(month,Number(id));attendanceSelected='';renderCalendarNavigation();break;case 'calendarMode':calendarMode=id==='year'?'year':'month';renderCalendarNavigation();break;case 'calendarMonth':if(/^\d{4}-(0[1-9]|1[0-2])$/.test(id)){month=id;calendarMode='month';attendanceSelected='';renderCalendarNavigation()}break;case 'calendarToday':month=today().slice(0,7);attendanceSelected=today();calendarMode='month';renderCalendarNavigation();break;case 'attendanceDate':if(validDate(id)&&id.startsWith(month+'-')){attendanceSelected=id;render();main().querySelector('[data-action=attendanceDate][aria-pressed=true]')?.focus({preventScroll:true})}break;case 'reportEdit':openRecordReport(id);break;case 'edit':entryDialog(id);break;case 'editLog':{let [day,n]=id.split('|');entryDialog(day,day,Number(n));break}case 'deleteLog':{const [d]=String(id).split('|');if(signedWeek(d)){recordLockDialog(d);break}if(d!==today()){if(d<today())openVoidRecord(id);break}confirmAction(tr("Delete this work log?"),tr("Other work logs for this date will stay saved. Recorded supervisor ratings and sign-off for this week will be cleared."),'deleteLogConfirm',id);break;}case 'deleteLogConfirm':{let [d,n]=id.split('|'),day=state.entries.find(e=>e.date===d);if(!day||Number(n)<0||Number(n)>=logsOf(day).length||!Number.isInteger(Number(n)))break;if(signedWeek(d)){recordLockDialog(d);break}if(d!==today()){if(d<today())openVoidRecord(id);break}let ls=logsOf(day).filter((_,i)=>i!==Number(n));state.entries=state.entries.filter(e=>e.date!==d);if(ls.length)state.entries.push(aggregateDay(day,ls));invalidate(d);if(!save({kind:'delete',title:'Work log deleted',desc:dateLabel(d),date:d}))break;closeDialog();render();toast(tr("Work log deleted"));break}case 'delete':{const day=state.entries.find(e=>e.date===id);if(!day)break;if(signedWeek(id)){recordLockDialog(id);break}if(id!==today()){if(id<today())openVoidRecord(id);break}confirmAction(day.logs?.length>1?'Delete all logs for this date?':'Delete this entry?',day.logs?.length>1?'All work logs and credited hours for '+dateLabel(id)+' will be removed. Any recorded weekly ratings and sign-off will be cleared.':'The credited hours and entry will be removed. Any recorded weekly ratings and sign-off will be cleared.'+(docList(id).length?' Photos remain in Documentation.':''),'deleteConfirm',id);break;}case 'deleteConfirm':if(signedWeek(id)){recordLockDialog(id);break}if(id!==today()){if(id<today())openVoidRecord(id);break}state.entries=state.entries.filter(e=>e.date!==id);invalidate(id);if(!save({kind:'delete',title:'Attendance entry deleted',desc:dateLabel(id),date:id}))break;closeDialog();render();toast(tr("Entry deleted"));break;case 'setup':openQuickSetup();if(!profileReady())openQuickSetup();break;case 'close':closeDialog();break;case 'daily':navigate('daily');break;case 'reviewJump':if(state.reviews[weekSelected]?.signed){openReviewReopen(weekSelected);break}reviewMode=true;render();window.scrollTo({top:0,behavior:'instant'});break;case 'reviewCancel':reviewMode=false;render();window.scrollTo({top:0,behavior:'instant'});break;case 'resetFilters':filter='';statusFilter='All';page=1;render();break;case 'listPage':changeListPage(id);break;case 'prev':case 'next':{
 const oldPager=el.closest('.pagination'),oldTop=oldPager?.getBoundingClientRect().top;
 page+=a==='prev'?-1:1;render();
 const control=main().querySelector('.pagination [data-action='+a+']'),pager=control?.closest('.pagination');
 (control&&!control.disabled?control:pager?.querySelector('button:not(:disabled)'))?.focus({preventScroll:true});
 // The rows may have different heights on the next page. Keep the pager at its
 // previous viewport position, not the old document offset (or page top).
 if(pager&&Number.isFinite(oldTop)){
  const align=()=>{if(!pager.isConnected||screen!=='daily')return;const root=document.scrollingElement;const y=window.scrollY+pager.getBoundingClientRect().top-oldTop;const max=Math.max(0,(root?.scrollHeight||0)-(root?.clientHeight||window.innerHeight));window.scrollTo({top:Math.min(max,Math.max(0,y)),behavior:'instant'});rememberView()};
  align();requestAnimationFrame(align);
 }
 break}case 'attendancePrintReview':confirmAttendancePrint();break;case 'confirmAttendancePrint':printCurrentReport();break;case 'printOptions':openPrintOptions();break;case 'printSelected':printCurrentReport();break;case 'print':printCurrentReport();break;case 'exportAttendance':openAttendanceExport('month');break;case 'exportAttendanceAll':openAttendanceExport('all');break;case 'xlsxExport':exportAttendanceWorkbook(id);break;case 'csv':closeDialog();dl((DEMO?'DEMO_':'')+'OJT_Attendance_'+month+'.csv',csv(entries().filter(e=>e.date.startsWith(month))),'text/csv;charset=utf-8');break;case 'csvall':closeDialog();dl((DEMO?'DEMO_':'')+'OJT_Daily_Log.csv',csv(entries()),'text/csv;charset=utf-8');break;case 'backup':exportCurrentBackup();break;case 'backupRecordsOnly':exportRecordsOnly();break;case 'restore':by('restoreFile').click();break;case 'restoreConfirm':if(restoreData&&!docBusy){if(liveSession()){restoreData=null;closeDialog();openLiveAttendance();toast(tr("Finish or discard your unsaved session before restoring."));break}const pending=restoreData;restoreWithDocumentation(pending).then(ok=>{if(!ok)return;restoreData=null;applyTheme();closeDialog();render();toast(tr("Backup restored · Recovery copy saved"))})}break;case 'recoveryOptions':openRecoveryOptions();break;case 'recoveryDownload':exportRecoveryDocumentation();break;case 'recoveryRestore':restoreRecoveryDocumentation();break;case 'checktab':previousCheckTab=checkTab;checkTab=Number(id);render();break;}});
document.addEventListener('click',ev=>{const b=ev.target.closest?.('.context-help-trigger');if(b){ev.preventDefault();openContextHelp(b)}});
document.addEventListener('toggle',ev=>{const el=ev.target;if(!el?.dataset?.infoKey)return;if(el.open)expandedInfo.add(el.dataset.infoKey);else expandedInfo.delete(el.dataset.infoKey)},true);
document.addEventListener('input',ev=>{if(ev.target.closest('#entryForm')){if(ev.target.name==='scheduled')ev.target.closest('#entryForm').dataset.scheduleEdited='yes';if(ev.target.dataset.timeText&&/^\d{4}$/.test(ev.target.value))ev.target.value=ev.target.value.slice(0,2)+':'+ev.target.value.slice(2);refreshCalc();}if(ev.target.id==='search'&&!ev.isComposing)updateDailySearch(ev.target)});
document.addEventListener('focusout',ev=>{const t=ev.target;if(!t.dataset?.timeText||t.disabled)return;const f=by('entryForm'),name=t.dataset.timeText,p=f?.querySelector('[data-action="period"][data-id="'+name+'"]');if(!p)return;const value=parseTypedTime(t.value,p.dataset.period);if(value){const hour=Number(value.slice(0,2));t.value=String(hour%12||12)+':'+value.slice(3);refreshCalc()}});
document.addEventListener('change',ev=>{let t=ev.target;if(t.name==='date'&&t.closest('#entryForm')){const f=t.closest('#entryForm');if(!f.dataset.old&&!f.dataset.scheduleEdited&&validDate(t.value)){f.elements.scheduled.value=newLogScheduledHours(t.value);refreshCalc()}}if(t.id==='statusFilter'&&statusChoices.includes(t.value)){statusFilter=t.value;page=1;render()}if(t.id==='month'&&/^\d{4}-(0[1-9]|1[0-2])$/.test(t.value)&&t.value>='1900-01'&&t.value<='2100-12'){month=t.value;calendarMode='month';attendanceSelected='';renderCalendarNavigation()}if(t.id==='week'){weekSelected=t.value;render()}if(t.dataset.check){const key=t.dataset.check,prev=state.checks[key],[phase,index]=key.split('-').map(Number);if(persistChecklistToggle(key,t.checked))render();else{t.checked=!!prev}}if(t.closest('#entryForm')){refreshCalc();updateCorrectionReason(t.closest('#entryForm'))}});
document.addEventListener('invalid',ev=>{if(ev.target.closest('#workScheduleForm .weekend-schedule'))ev.target.closest('.weekend-schedule').open=true},true);
document.addEventListener('submit',ev=>{let f=ev.target;if(f.id==='passwordBackupForm'){ev.preventDefault();handlePasswordBackup(f);return}if(f.id==='voidRecordForm'){ev.preventDefault();saveVoidRecord(f);return}if(f.id==='reviewReopenForm'){ev.preventDefault();saveReviewReopen(f);return}if(f.id==='targetPlanForm'){ev.preventDefault();showTargetPlan(f);return}if(f.id==='docCaptionForm'){ev.preventDefault();saveDocCaption(f);return}if(f.id==='reminderForm'){ev.preventDefault();saveReminder(f);return}if(f.id==='workScheduleForm'){ev.preventDefault();saveWorkSchedule(f);return}if(f.id==='approvedDutyForm'){ev.preventDefault();saveApprovedDuty(f);return}if(f.id==='closureForm'){ev.preventDefault();saveLocalClosure(f);return}if(f.id==='portfolioPrintForm'){ev.preventDefault();printPortfolio(f);return}if(f.id==='profileFieldForm'){ev.preventDefault();saveAccountField(f);return}if(!['entryForm','reviewForm'].includes(f.id))return;ev.preventDefault();if(f.id==='entryForm'){const invalid=syncTimeFields(f);if(invalid){by('entryError').textContent=tr(invalid);return}}let data=Object.fromEntries(new FormData(f));if(f.id==='entryForm'){const liveId=f.dataset.liveSession;let session=liveId?liveSession():null;const active=f.dataset.liveActive==='true';if(!liveId&&createManualTimeIn(f,data))return;if(liveId&&(!session||session.id!==liveId||(!active&&session.end===null)||data.date!==liveDate(session.start)||data.status!=='Present')){by('entryError').textContent=tr('Session changed. Close and reopen the session to review it.');return}const activeEnd=active?activeManualTimeOutPlan(f,data,session):null;if(activeEnd?.error){by('entryError').textContent=activeEnd.error;return}if(f.dataset.reportOnly!=='true'){const prior=f.dataset.old&&state.entries.find(e=>e.date===f.dataset.old),original=prior&&(f.dataset.logIndex!==''?logsOf(prior)[Number(f.dataset.logIndex)]:prior);for(const k of ['notes','learned','conclusion'])data[k]=String(original?.[k]||'');}const reason=String(data.recordReason||'').trim();delete data.recordReason;if(signedWeek(f.dataset.old||data.date)||signedWeek(data.date)){by('entryError').textContent=tr('This week is signed. Reopen it in Weekly reports before changing records.');return}if(!validReflection(data)){by('entryError').textContent=tr('Reflection fields must be at most 4,000 characters each.');return}for(const k of ['learned','conclusion'])if(!data[k])delete data[k];data={amIn:'',amOut:'',pmIn:'',pmOut:'',...data};let old=f.dataset.old,idx=f.dataset.logIndex,existing=state.entries.find(e=>e.date===data.date),err=validateEntry(data,state.profile,old||data.date);if(f.dataset.reportOnly==='true'){const current=old&&existing&&old===data.date?(idx!==''?logsOf(existing)[Number(idx)]:existing):null;if(!current||data.status!==existing.status||String(data.scheduled??'')!==String(existing.scheduled??'')||Object.keys(timeLabels).some(k=>(data[k]||'')!==(current[k]||''))){by('entryError').textContent=assistantChatText('Attendance changed. Reopen this report before saving.','Nagbago ang pagpasok. Buksan muli ang ulat bago mag-save.');return}}if(err){by('entryError').textContent=tr(err);return}let updated=data,added=calculate(data).minutes;if(idx!==''){if(!existing||old!==data.date||data.status!=='Present'||!Number.isInteger(Number(idx))||Number(idx)<0||Number(idx)>=logsOf(existing).length){by('entryError').textContent=tr('Keep this work log on its saved date with Present status.');return}let ls=logsOf(existing).map(recordCopy);ls[Number(idx)]=logFrom(data);updated=aggregateDay({...existing,scheduled:data.scheduled},ls);added=calculate(updated).minutes-calculate(existing).minutes}else if(!old&&existing){let r=mergeDay(existing,data);if(r.error){by('entryError').textContent=tr(r.error);return}updated=r.day;added=r.added}else if(old&&existing&&old!==data.date){by('entryError').textContent=tr('That date already has records. Add a new work log there instead.');return}const dutyError=attendanceMutationError(f,data,updated);if(dutyError){by('entryError').textContent=(liveId?assistantChatText('Your actual timer remains unsaved. ','Mananatiling hindi naka-save ang aktuwal na timer. '):'')+dutyError;return}const prior=old&&state.entries.find(e=>e.date===old),sameWork=!!prior&&reviewFingerprint(prior)===reviewFingerprint(updated);if(sameWork&&journalFingerprint(prior)===journalFingerprint(updated)){closeDialog();toast(tr("No changes"));return}if(!sameWork&&!confirmReviewImpact(f,reviewedEntryImpact(old,updated)))return;const historyBefore=prior||(!old&&existing?existing:null);updated=preserveFirstSavedAt(updated,historyBefore);if(activeEnd&&finalDutyPhotoMissing({...session,end:activeEnd.end})&&liveConfirmCandidate({...session,end:activeEnd.end})){const stopped={...session,end:activeEnd.end};if(!changeLiveSession(stopped,session)){by('entryError').textContent=tr('Session changed. Reload and try again.');return}render();maybeTimeOutDocumentation(stopped,true);return}if(historyBefore&&pastCorrection(f,updated.date)){if(!validRecordReason(reason)){updateCorrectionReason(f);by('entryError').textContent=tr('Enter a correction reason to preserve the previous record.');f.elements.recordReason?.focus();return}if(!pushRecordHistory('correction',historyBefore.date,reason,historyBefore,updated,state.reviews[sunday(historyBefore.date)]))return}if(activeEnd){const finished={...session,end:activeEnd.end};if(!changeLiveSession(finished,session)){by('entryError').textContent=tr('Session changed. Reload and try again.');return}session=finished;}if(!sameWork){if(old)invalidate(old);invalidate(updated.date);}state.entries=state.entries.filter(e=>e.date!==old&&e.date!==updated.date);state.entries.push(updated);const rewardEligible=!old&&f.dataset.reportOnly!=='true'&&(!existing||calculate(existing).minutes<=0)&&calculate(updated).minutes>0&&scheduleForDate(updated.date)>0;if(!save({kind:'log',title:old?'Attendance updated':existing?'Work log added':'Attendance saved',desc:dateLabel(updated.date)+' · '+(updated.status==='Present'?hr(calculate(updated).minutes)+' credited':updated.status),date:updated.date},rewardEligible)){by('entryError').textContent=tr('Not saved. Reload after exporting your backup if necessary.');return}if(liveId&&session){if(!changeLiveSession(null,session)){toast(tr("Attendance saved. Discard the finished timer if it remains visible."));}}closeDialog();render();toast(f.dataset.reportOnly==='true'?assistantChatText('Accomplishment report saved','Na-save ang ulat ng mga nagawa'):existing&&!old?'Work log added · '+hr(added)+' additional': 'Saved · '+hr(calculate(updated).minutes)+' for the day')}else{const previous=state.reviews[weekSelected]||{};if(previous.signed){by('reviewError').textContent=tr('This signed review must be reopened before editing.');return}const allowed=(value,before)=>value===''||ratingValues.includes(value)||(String(before??'')===value&&validBackupRating(value,false));if(!allowed(data.rating||'',previous.rating)||Object.entries(data).some(([k,v])=>k.startsWith('rate_')&&!allowed(v,previous.activityRatings?.[k.slice(5)]))){by('reviewError').textContent=tr('Choose a valid rating: 1.00–3.00, 5.00 or INC.');return}if(data.signed&&!data.rating){by('reviewError').textContent=tr('Record the overall rating before the signed date.');return}if(data.signed&&(!validDate(data.signed)||data.signed>today())){by('reviewError').textContent=tr('Enter a valid signed date.');return}const w=weeks().find(w=>w.key===weekSelected);if(!w)return;if(data.signed&&data.signed<(w.es.at(-1)?.date||w.start)){by('reviewError').textContent=tr('Signed date cannot precede the logged activity.');return}let activityRatings={};for(let [k,v] of Object.entries(data))if(k.startsWith('rate_')&&v)activityRatings[k.slice(5)]=v;state.reviews[weekSelected]={rating:data.rating,signed:data.signed,remarks:data.remarks,activityMode:reportActivityMode(w.review),activityRatings};if(!save({kind:'review',title:data.signed?'Supervisor sign-off recorded':'Weekly review saved',desc:'Week '+w.index+' · '+short(w.start)+' – '+short(w.end),week:w.key})){by('reviewError').textContent=tr('Not saved. Reload this tab before retrying.');return}reviewMode=false;render();window.scrollTo({top:0,behavior:'instant'});toast(tr("Supervisor review saved"))}});
by('restoreFile').addEventListener('change',async ev=>{let file=ev.target.files[0];ev.target.value='';if(!file)return;try{if(file.size>DOC_BACKUP_MAX)throw Error('large');restoreData=null;encryptedRestoreEnvelope=null;let d=JSON.parse(await file.text());if(isEncryptedBackup(d)){passwordBackupDialog(d);return}confirmImportedBackup(d)}catch(e){toast(tr("Invalid backup file. Existing records were not changed."))}});
function applyTheme(){document.documentElement.classList.toggle('dark',state.theme==='dark');}
document.querySelectorAll('[data-icon]').forEach(e=>e.innerHTML=ico(e.dataset.icon));by('menu').onclick=()=>{by('sidebar').classList.add('open');by('veil').hidden=false;by('menu').setAttribute('aria-expanded','true')};by('closeMenu').onclick=closeMenu;by('veil').onclick=closeMenu;by('profile').onclick=()=>navigate('profile');by('profileBack').onclick=profileGoBack;by('railToggle').onclick=()=>{railPinned=!railPinned;syncRail()};by('sidebar').addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){railMouse=true;syncRail()}});by('sidebar').addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){railMouse=false;syncRail()}});by('sidebar').addEventListener('focusin',()=>syncRail());by('sidebar').addEventListener('focusout',()=>queueMicrotask(syncRail));desktopQuery.addEventListener('change',()=>{railPinned=false;railMouse=false;syncRail()});syncRail();document.addEventListener('keydown',ev=>{if(ev.key==='Escape')closeMenu()});const resumeView=readViewState();if(screen==='inbox')stampedNotices();applyTheme();render();if(resumeView){requestAnimationFrame(()=>window.scrollTo({top:resumeView.y,behavior:'instant'}))}window.addEventListener('pagehide',rememberView);setInterval(refreshLiveClock,15000);setInterval(refreshLiveSessionDisplay,1000);
document.addEventListener('visibilitychange',refreshLiveClock);document.addEventListener('visibilitychange',()=>refreshLiveSessionDisplay());window.addEventListener('focus',()=>refreshLiveSessionDisplay());window.addEventListener('storage',ev=>{if(ev.key===LIVE_SESSION_KEY)refreshLiveSessionDisplay()});
window.addEventListener('focus',refreshLiveClock);window.addEventListener('focus',syncDeviceReminders);window.addEventListener('pageshow',syncDeviceReminders);window.addEventListener('pagehide',syncDeviceReminders);document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncDeviceReminders()});
window.addEventListener('pageshow',refreshLiveClock);
by('dialog').addEventListener('cancel',ev=>{if(closeEntryStatus(true)||returnFromPhotoSubdialog())ev.preventDefault()});by('dialog').addEventListener('close',()=>{if(!by('dialog').open)closeEntryStatus()});
by('dialog').addEventListener('close',()=>setTimeout(refreshLiveClock,0));
document.addEventListener('focusout',()=>setTimeout(refreshLiveClock,0));

function updateNavScroll(){document.body.classList.toggle("nav-scrolled",(window.scrollY||document.scrollingElement?.scrollTop||0)>12)}
window.addEventListener("scroll",updateNavScroll,{passive:true});updateNavScroll();

if(DEMO_SETUP&&!profileReady()){navigate('settings');}

// Initialize photo storage only after the first page has rendered.
document.addEventListener('change',ev=>{if(ev.target.id==='docReportMonth'){docReportMonth=ev.target.value;listPageState['docs:'+docReportMonth]=1;saveListPages();render()}});loadDocumentation();

// Decorative opening must never gate rendering or interrupt warm resumes.
by("appOpening")?.addEventListener("animationend",e=>{if(e.target.id==="appOpening")e.target.remove()});

document.addEventListener('click',journalAIOnClick);
document.addEventListener('input',ev=>{const form=ev.target.closest('#entryForm');if(form)journalLocalHint(form)});

document.addEventListener('visibilitychange',()=>{if(document.hidden)maskBackupPasswords(by('passwordBackupForm'))});
document.addEventListener('pointerdown',ev=>{const button=ev.target.closest('.backup-password-toggle');if(button&&button.parentElement?.querySelector('input')===document.activeElement)ev.preventDefault()});
document.addEventListener('input',ev=>{const form=ev.target.closest('#passwordBackupForm');if(form&&['password','confirm'].includes(ev.target.name))updateBackupPasswordChecklist(form)});


initializeStreakRewards();
