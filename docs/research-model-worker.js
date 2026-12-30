'use strict';
// Same-origin local worker. Inputs contain only eligible dates, planned and credited minutes.
// No fetch, storage, provider or account access. The worker cannot change app records.
importScripts('tanaw.js','model-adapter.js','external-research-models.js');
self.onmessage=event=>{
 const args=event.data?.args;
 try{
  if(!args||args.observations?.length<10||!Array.isArray(args.future)||args.future.length>TANAW_ENGINE.HORIZON)throw Error('insufficient or invalid input');
  const results={};
  for(const name of ['baseline','gbr']){
   const r=TANAW_RESEARCH_MODEL.forecast(args,TANAW_ENGINE,TANAW_EXTERNAL_RESEARCH_MODELS[name],{allowExternalResearch:true});
   if(!r.researchModel?.used||r.researchModel.validatedForVSU!==false)throw Error('model unavailable');
   results[name]={median:r.median,modelId:r.researchModel.modelId};
  }
  self.postMessage({ok:true,results});
 }catch(e){self.postMessage({ok:false})}
};
