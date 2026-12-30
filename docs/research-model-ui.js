'use strict';
/* Research comparison is deliberately opt-in and runs locally only. No trained model modifies Tanaw's default forecast. */
(()=>{
 const jobs=new Map(),t=(en,fil)=>uiLanguage()==='fil'?fil:en;
 function end(el){const job=jobs.get(el);if(job){clearTimeout(job.timer);job.worker.terminate();jobs.delete(el)}}
 function text(el,message){el.querySelector('[data-research-model-results]').textContent=message}
 function show(el,result){
  const out=el.querySelector('[data-research-model-results]');out.replaceChildren();
  const date=d=>d?displayDate(d):t('Beyond forecast period','Lampas sa saklaw ng tantiya');
  const rows=[
   [t('Current Tanaw (empirical sampling)','Kasalukuyang Tanaw (empirical sampling)'),date(result.current)],
   [t('External Last Observed (benchmark)','External Last Observed (benchmark)'),date(result.models.baseline.median)],
   [t('External Gradient Boosting (trained candidate)','External Gradient Boosting (trained candidate)'),date(result.models.gbr.median)]
  ];
  for(let [label,value] of rows){const row=document.createElement('div');row.className='tanaw-research-model-row';const name=document.createElement('span'),number=document.createElement('strong');name.textContent=label;number.textContent=value;row.append(name,number);out.append(row);}
  const note=document.createElement('p');note.className='tanaw-research-note';note.textContent=t('External dates are illustrative transfer experiments only. Remote internship tests favored the simple Last Observed benchmark on validation MAE (5.17 vs 8.76 percentage points for Gradient Boosting). Neither candidate has verified VSU completion outcomes. No external probability or calibrated interval is provided. Source: Sharma & Iyengar, Participation Points in a Remote Internship (MIT), DOI 10.21227/6aqq-vm56.','Halimbawang transfer experiment lamang ang external dates. Sa remote internship validation, mas mababa ang MAE ng Last Observed (5.17 vs 8.76 percentage points ng Gradient Boosting). Wala pang napatunayang VSU completion outcome sa alinman. Walang external probability o calibrated interval. Pinagmulan: Sharma & Iyengar, Participation Points in a Remote Internship (MIT), DOI 10.21227/6aqq-vm56.');out.append(note);if(DEMO){const demo=document.createElement('p');demo.className='tanaw-research-note';demo.textContent=t('Fictional demonstration records only.','Halimbawang tala lamang.');out.append(demo)}
 }
 function start(el){
  if(!el.open||!el.isConnected)return;
  end(el);
  const current=tanawForecast(),asOf=today();
  if(!current||current.status!=='simulated'||current.observations<10||!current.known){text(el,t('No experimental estimate yet. ' + (current?.observations||0) + '/10 eligible days; an approved schedule is required.','Wala pang experimental estimate. ' + (current?.observations||0) + '/10 eligible days; kailangan ang aprubadong iskedyul.'));return}
  const observations=tanawObservations(asOf),future=[];
  for(let d=current.first;d<=current.horizonEnd;d=add(d,1)){const minutes=scheduleForDate(d);if(minutes>0)future.push({date:d,minutes})}
  const args={asOf,remainingMinutes:current.baseline.remaining,observations,future,horizonEnd:current.horizonEnd,calendarVerifiedUntil:current.calendarVerifiedUntil};
  text(el,t('Comparing experimental models locally…','Lokal na inihahambing ang experimental models…'));
  let worker;
  try{worker=new Worker(new URL('research-model-worker.js',location.href));}catch(e){text(el,t('Local comparison is unavailable on this device. Tanaw’s regular forecast is unchanged.','Hindi available ang lokal na comparison sa device na ito. Hindi nagbago ang regular na forecast ng Tanaw.'));return}
  const fail=()=>{if(el.isConnected&&el.open)text(el,t('Local comparison is unavailable. Tanaw’s regular forecast is unchanged.','Hindi available ang lokal na comparison. Hindi nagbago ang regular na forecast ng Tanaw.'));end(el)};
  const timer=setTimeout(fail,25000);jobs.set(el,{worker,timer});
  worker.onerror=fail;worker.onmessage=ev=>{if(!el.isConnected||!el.open){end(el);return}if(ev.data?.ok!==true||!ev.data.results?.baseline||!ev.data.results?.gbr){fail();return}show(el,{current:current.median,models:ev.data.results});end(el)};
  worker.postMessage({args});
 }
 document.addEventListener('toggle',event=>{const el=event.target;if(el instanceof HTMLDetailsElement&&el.hasAttribute('data-research-model-comparison')){if(el.open)start(el);else end(el)}},true);
 // Close/re-render/lock cancels the local job; no results or record details retained.
 new MutationObserver(()=>{for(const el of jobs.keys())if(!el.isConnected||!el.open)end(el)}).observe(document.body,{childList:true,subtree:true});
 window.addEventListener('pagehide',()=>{for(const el of jobs.keys())end(el)});
})();
