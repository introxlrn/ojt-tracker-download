'use strict';
// Research-only portable inference adapter. No network, student identifiers, training, or record changes.
// Synthetic fixture is never enabled except an explicitly designated fixture test.
(function(root){
 const FEATURES=Object.freeze(['last_ratio','mean_3','mean_7','cumulative_mean','prior_day_count','gap_days']);
 const CAP=480,MAX_PRIOR=3660,MAX_RESIDUALS=4096,MIN_PRIOR=10,SCHEMA='tanaw-day-ratio-v1';
 const clamp=x=>Math.max(0,Math.min(1,x));
 function day(n){const d=new Date(n+'T00:00:00Z');return typeof n==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(n)&&Number.isFinite(+d)&&d.toISOString().slice(0,10)===n?+d/86400000:null}
 function hash(s){let n=2166136261;for(let i=0;i<s.length;i++){n^=s.charCodeAt(i);n=Math.imul(n,16777619)}return n>>>0}
 function rng(seed){let a=seed>>>0;return ()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296}}
 function normalize(items,asOf){
  const map=new Map();for(const e of items||[]){if(!e||day(e.date)===null||e.date>=asOf||!Number.isInteger(e.plannedMinutes)||e.plannedMinutes<=0||e.plannedMinutes>CAP||!Number.isInteger(e.creditedMinutes)||e.creditedMinutes<0)continue;
   const ratio=clamp(e.creditedMinutes/e.plannedMinutes);map.set(e.date,map.has(e.date)?null:{date:e.date,ratio});
  }return [...map.values()].filter(Boolean).sort((a,b)=>a.date.localeCompare(b.date));
 }
 function state(history){return {count:history.length,total:history.reduce((s,o)=>s+o.ratio,0),tail:history.slice(-7).map(o=>o.ratio),last:history.at(-1)?.date}}
 function append(s,date,ratio){return {count:s.count+1,total:s.total+ratio,tail:s.tail.concat(ratio).slice(-7),last:date}}
 function features(s,date){
  const gap=day(date)-day(s.last);
  if(!s.count||!s.tail.length||day(date)===null||day(s.last)===null||gap<1)return null;
  const mean=a=>a.reduce((n,x)=>n+x,0)/a.length;
  return [s.tail.at(-1),mean(s.tail.slice(-3)),mean(s.tail),s.total/s.count,s.count,gap];
 }
 function validM(m,allowFixture=false,allowExternal=false){
  if(!m||m.schema!==SCHEMA||m.target!=='observed_day_attended_ratio'||!Array.isArray(m.feature_names)||m.feature_names.join('|')!==FEATURES.join('|')||typeof m.model_id!=='string'||m.model_id.length>100)return false;
  if(m.status==='synthetic-fixture'){if(!allowFixture)return false}
  else{
   if(!allowExternal||m.status!=='external-domain-research'||m.validated_for_vsu!==false)return false;
   const p=m.provenance,e=m.evaluation;
   if(!p||typeof p.source_url!=='string'||!p.source_url.startsWith('https://')||typeof p.revision!=='string'||!p.revision||typeof p.license!=='string'||!p.license||!e||!Number.isInteger(e.calibration_n)||e.calibration_n!==m.residuals?.length||!Number.isInteger(e.test_n)||e.test_n<1||!Number.isFinite(e.validation_mae)||!Number.isFinite(e.test_mae)||e.transfer_validated!==false)return false;
  }
  if(!Array.isArray(m.residuals)||m.residuals.length<10||m.residuals.length>MAX_RESIDUALS||!m.residuals.every(v=>Number.isFinite(v)&&Math.abs(v)<=1))return false;
  const p=m.model;if(!p)return false;if(p.kind==='last_observed')return true;
  if(p.kind==='linear')return Array.isArray(p.coef)&&p.coef.length===FEATURES.length&&p.coef.every(Number.isFinite)&&Number.isFinite(p.intercept)&&Array.isArray(p.mean)&&p.mean.length===FEATURES.length&&p.mean.every(Number.isFinite)&&Array.isArray(p.scale)&&p.scale.length===FEATURES.length&&p.scale.every(v=>Number.isFinite(v)&&v>0);
  // Optional sklearn decision tree forest serialization: finite leaf values, bounded tree count/node count/depth.
  if((p.kind==='forest'||p.kind==='gradient_boosting'&&Number.isFinite(p.initial)&&Number.isFinite(p.learning_rate)&&p.learning_rate>0&&p.learning_rate<=1)&&Array.isArray(p.trees)&&p.trees.length>=1&&p.trees.length<=200){return p.trees.every(t=>{
   if(!Array.isArray(t)||!t.length||t.length>4096)return false;
   const seen=new Set();function walk(i,d){if(!Number.isInteger(i)||i<0||i>=t.length||d>32||seen.has(i))return false;seen.add(i);const n=t[i];if(!n)return false;if(Object.hasOwn(n,'value'))return Number.isFinite(n.value);return Number.isInteger(n.feature)&&n.feature>=0&&n.feature<FEATURES.length&&Number.isFinite(n.threshold)&&walk(n.left,d+1)&&walk(n.right,d+1)}
   return walk(0,0)&&seen.size===t.length;
  })}return false;
 }
 function predict(m,x){const p=m.model;if(p.kind==='last_observed')return clamp(x[0]);if(p.kind==='linear')return clamp(p.intercept+p.coef.reduce((n,w,i)=>n+w*((x[i]-p.mean[i])/p.scale[i]),0));
  const sum=p.trees.reduce((v,t)=>{let i=0;while(!Object.hasOwn(t[i],'value')){let n=t[i];i=x[n.feature]<=n.threshold?n.left:n.right}return v+t[i].value},0);return clamp(p.kind==='gradient_boosting'?p.initial+p.learning_rate*sum:sum/p.trees.length);
 }
 function forecast(args,baseEngine,m,options={}){
  const baseline=baseEngine.forecast(args),fallback=reason=>({...baseline,method:'empirical-bootstrap',researchModel:{used:false,reason}});
  if(!validM(m,options.allowSyntheticFixture===true,options.allowExternalResearch===true))return fallback('invalid-or-unapproved-model');
  if(baseline.status==='complete'||baseline.status==='no-capacity')return fallback(baseline.status);
  const hist=normalize(args.observations,args.asOf);
  if(hist.length<MIN_PRIOR||hist.length>MAX_PRIOR)return fallback('insufficient-or-oversize-history');
  // Critical: future capacity is derived ONLY from the already-approved app calendar passed through args.
  const seen=new Set(),days=(args.future||[]).filter(d=>d&&day(d.date)!==null&&d.date>args.asOf&&d.date<=args.horizonEnd&&Number.isInteger(d.minutes)&&d.minutes>0&&d.minutes<=CAP&&!seen.has(d.date)&&(seen.add(d.date),true)).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,baseEngine.HORIZON);
  if(!days.length)return fallback('no-capacity');
  const seed=hash(JSON.stringify([SCHEMA,m,args.asOf,baseline.remainingMinutes,hist,days,args.horizonEnd,args.calendarVerifiedUntil]));
  const rand=rng(seed),completionDates=[],firstState=state(hist);let allPredictions=0;
  for(let i=0;i<baseEngine.PATHS;i++){
   let s={...firstState,tail:firstState.tail.slice()},left=baseline.remainingMinutes;
   for(const d of days){
    const x=features(s,d.date);if(!x)return fallback('invalid-feature-history');
    const point=predict(m,x);
    const sample=clamp(point+m.residuals[Math.floor(rand()*m.residuals.length)]);
    const credited=Math.min(d.minutes,Math.floor(d.minutes*sample+1e-9));left-=credited;allPredictions++;
    // Future lag features use only prior simulated draws, never future actual outcomes.
    s=append(s,d.date,credited/d.minutes);
    if(left<=0){completionDates.push(d.date);break}
   }
  }
  completionDates.sort();const q=p=>completionDates[Math.ceil(p*baseEngine.PATHS)-1]??null;
  return {...baseline,method:m.model.kind==='last_observed'?'last-observed-ratio-residual-monte-carlo':'supervised-ratio-residual-monte-carlo',status:'simulated',seed,median:q(.5),p10:q(.1),p90:q(.9),completionDates,pathsCompleted:completionDates.length,pathsUnfinished:baseEngine.PATHS-completionDates.length,observations:hist.length,weekdayStrata:0,researchModel:{used:true,modelId:m.model_id,status:m.status,simulatedDayPredictions:allPredictions,validatedForVSU:false,intervalCalibratedForVSU:false}};
 }
 const api=Object.freeze({forecast,FEATURES,features,state,normalize,predict,validM,SCHEMA});if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.TANAW_RESEARCH_MODEL=api;
})(globalThis);
