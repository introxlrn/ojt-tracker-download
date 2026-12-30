'use strict';
// TANAW v1: bounded, reproducible offline empirical replay. No device data leaves this module.
(function(root){
 const PATHS=768,MIN_OBSERVATIONS=10,MAX_OBSERVATIONS=60,HORIZON=366,CAP=480;
 function hash(text){let n=2166136261;for(let i=0;i<text.length;i++){n^=text.charCodeAt(i);n=Math.imul(n,16777619)}return n>>>0}
 function rng(seed){let a=seed>>>0;return ()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296}}
 const datePattern=/^\d{4}-\d{2}-\d{2}$/;
 function validDate(d){return typeof d==='string'&&datePattern.test(d)&&Number.isFinite(Date.parse(d+'T00:00:00Z'))&&new Date(d+'T00:00:00Z').toISOString().slice(0,10)===d}
 function dayNumber(d){return new Date(d+'T00:00:00Z').getUTCDay()}
 function normalizeObservations(items){
  const map=new Map();
  for(const i of items||[]){
   if(!i||!validDate(i.date)||!Number.isInteger(i.plannedMinutes)||i.plannedMinutes<1||i.plannedMinutes>CAP||!Number.isInteger(i.creditedMinutes)||i.creditedMinutes<0)continue;
   // An observation represents an already aggregated and reviewed eligible day.
   const value={date:i.date,plannedMinutes:i.plannedMinutes,creditedMinutes:Math.min(i.plannedMinutes,i.creditedMinutes)};
   if(map.has(i.date)){map.set(i.date,null);continue} // conflicting duplicate days are unknown.
   map.set(i.date,value);
  }
  return [...map.values()].filter(Boolean).sort((a,b)=>a.date.localeCompare(b.date)).slice(-MAX_OBSERVATIONS);
 }
 function normalizeFuture(days){
  const seen=new Set(),out=[];
  for(const d of days||[]){
   if(!d||!validDate(d.date)||seen.has(d.date)||!Number.isInteger(d.minutes)||d.minutes<=0||d.minutes>CAP)continue;
   seen.add(d.date);out.push({date:d.date,minutes:d.minutes,weekday:dayNumber(d.date)});
  }
  return out.sort((a,b)=>a.date.localeCompare(b.date)).slice(0,HORIZON);
 }
 function exactDate(days,remaining,credit){let left=remaining;for(const d of days){left-=Math.min(d.minutes,Math.max(0,credit(d)));if(left<=0)return d.date}return null}
 function forecast({asOf,remainingMinutes,observations,future,horizonEnd,calendarVerifiedUntil}){
  const remaining=Math.max(0,Math.floor(Number(remainingMinutes)||0)),obs=normalizeObservations((observations||[]).filter(o=>o?.date<asOf)),days=normalizeFuture((future||[]).filter(d=>d?.date>asOf&&d?.date<=horizonEnd));
  const seed=hash(JSON.stringify(['TANAW-v1',asOf,remaining,obs,days,horizonEnd,calendarVerifiedUntil]));
  const r=rng(seed),recent=obs.slice(-20),mean=recent.length?recent.reduce((n,o)=>n+o.creditedMinutes/o.plannedMinutes,0)/recent.length:null;
  const fixed=remaining===0?asOf:exactDate(days,remaining,d=>d.minutes);
  const meanDate=remaining===0?asOf:mean===null?null:exactDate(days,remaining,d=>Math.floor(d.minutes*mean+1e-9));
  const base={remainingMinutes:remaining,observations:obs.length,recentMeanObservations:recent.length,fullScheduleDate:fixed,recentMeanDate:meanDate,horizonEnd,calendarVerifiedUntil,seed,pathCount:PATHS,minimumObservations:MIN_OBSERVATIONS,pathsCompleted:null,pathsUnfinished:null,median:null,p10:null,p90:null,completionDates:[],weekdayStrata:0};
  if(remaining===0)return {...base,status:'complete'};
  if(!days.length)return {...base,status:'no-capacity'};
  if(obs.length<MIN_OBSERVATIONS)return {...base,status:'sparse'};
  // Use weekday-specific samples only where at least five distinct days are available.
  const weekday=Array.from({length:7},(_,w)=>obs.filter(o=>dayNumber(o.date)===w));
  const strata=weekday.filter(pool=>pool.length>=5).length;
  const completionDates=[];
  for(let path=0;path<PATHS;path++){
   let left=remaining,finished=null;
   for(const d of days){
    const pool=weekday[d.weekday].length>=5?weekday[d.weekday]:obs;
    const sample=pool[Math.floor(r()*pool.length)];
    // Exact integer-minute floor of a bounded observed fraction.
    left-=Math.floor(d.minutes*sample.creditedMinutes/sample.plannedMinutes);
    if(left<=0){finished=d.date;break}
   }
   if(finished)completionDates.push(finished);
  }
  completionDates.sort();
  const q=p=>{const k=Math.ceil(p*PATHS)-1;return completionDates[k]??null};
  return {...base,status:'simulated',pathsCompleted:completionDates.length,pathsUnfinished:PATHS-completionDates.length,median:q(.5),p10:q(.1),p90:q(.9),completionDates,weekdayStrata:strata};
 }
 function deadline(forecastResult,deadlineDate,capacityMinutes,calendarKnown){
  const capacity=Math.max(0,Math.floor(Number(capacityMinutes)||0)),remaining=forecastResult.remainingMinutes;
  const shortfall=Math.max(0,remaining-capacity),base={capacityMinutes:capacity,remainingMinutes:remaining,shortfallMinutes:shortfall,probability:null,reached:null,pathCount:forecastResult.pathCount};
  if(remaining===0)return {...base,status:'complete'};
  if(shortfall>0)return {...base,status:'impossible'};
  if(!calendarKnown||!validDate(deadlineDate)||deadlineDate>forecastResult.horizonEnd)return {...base,status:'calendar-unknown'};
  if(forecastResult.status!=='simulated')return {...base,status:'sparse'};
  const reached=forecastResult.completionDates.filter(d=>d<=deadlineDate).length;
  return {...base,status:reached/forecastResult.pathCount<.8?'at-risk':'feasible',reached,probability:reached/forecastResult.pathCount};
 }
 const api=Object.freeze({forecast,deadline,normalizeObservations,PATHS,MIN_OBSERVATIONS,MAX_OBSERVATIONS,HORIZON});
 if(typeof module!=='undefined'&&module.exports)module.exports=api;
 else root.TANAW_ENGINE=api;
})(globalThis);
