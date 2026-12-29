/* Optional Google Drive backup transport. No OAuth token is persisted or logged. */
(function(root,factory){if(typeof module==="object"&&module.exports)module.exports=factory();else root.TrackerDrive=factory()})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
const BASE="https://www.googleapis.com/drive/v3",UPLOAD="https://www.googleapis.com/upload/drive/v3";
const FOLDER="OJT Tracker Backups",MIME="application/vnd.google-apps.folder",MARKER="tracker-backups-v1",MAX=64*1024*1024;
const qlit=s=>"'"+String(s).replace(/\\/g,"\\\\").replace(/'/g,"\\'")+"'";
function url(base,params={}){const u=new URL(base);for(const [k,v] of Object.entries(params))u.searchParams.set(k,String(v));return u.toString()}
function goodId(id){return typeof id==="string"&&/^[A-Za-z0-9_-]{1,200}$/.test(id)}
function uploadLocation(raw){const u=new URL(raw);if(u.protocol!=="https:"||u.hostname!=="www.googleapis.com"||u.port||u.username||u.password||!u.pathname.startsWith("/upload/drive/v3/files"))throw Error("Unrecognized Drive upload URL.");return u.toString()}
class DriveError extends Error{constructor(status,message){super(message);this.name="DriveError";this.status=status}}
function create(token,request=fetch){
 if(typeof token!=="string"||!token.trim())throw Error("Google Drive not connected.");
 async function call(endpoint,options={}){
   const u=new URL(endpoint);if(u.protocol!=="https:"||u.hostname!=="www.googleapis.com"||u.port||u.username||u.password)throw Error("Invalid Drive endpoint.");
   const res=await request(endpoint,{...options,redirect:"error",credentials:"omit",cache:"no-store",headers:{...options.headers,Authorization:"Bearer "+token}});
   if(!res.ok){let m="Google Drive request failed ("+res.status+").";if(res.status===401)m="Google Drive connection expired. Reconnect to continue.";if(res.status===403)m="Google Drive access or quota is restricted.";if(res.status===429)m="Google Drive is busy. Try again later.";throw new DriveError(res.status,m)}
   return res;
 }
 async function list(q,fields="nextPageToken,files(id,name,modifiedTime,size,mimeType,appProperties)",limit=100){
  let files=[],pageToken="";
  for(let i=0;i<10;i++){
   const p={q,fields,pageSize:100,orderBy:"modifiedTime desc",...(pageToken?{pageToken}:{})};
   const r=await(await call(url(BASE+"/files",p))).json();if(!Array.isArray(r.files))throw Error("Unexpected Drive response.");
   files.push(...r.files);if(!r.nextPageToken||files.length>=limit)break;pageToken=r.nextPageToken;
  }
  return files.slice(0,limit);
 }
 async function account(){const r=await(await call(url(BASE+'/about',{fields:'user(displayName,emailAddress,permissionId)'}))).json();if(!r.user||!r.user.permissionId)throw Error('Unable to verify the connected Drive account.');return r.user}
 async function ensureFolder(){
  const rows=await list("'me' in owners and trashed = false and mimeType = "+qlit(MIME)+" and appProperties has { key='trackerFolder' and value="+qlit(MARKER)+" }","nextPageToken,files(id,name,createdTime,appProperties,shared)",100);
  const valid=rows.filter(x=>goodId(x.id)&&x.shared===false).sort((a,b)=>String(a.createdTime).localeCompare(String(b.createdTime)));
  if(valid.length)return valid[0].id;
  if(rows.length)throw Error('The existing Tracker folder is shared or could not be confirmed private. Change its Drive sharing settings before reconnecting.');
  const res=await call(url(BASE+"/files",{fields:"id,name"}),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:FOLDER,mimeType:MIME,appProperties:{trackerFolder:MARKER}})});
  const result=await res.json();if(!goodId(result.id))throw Error("Drive folder creation could not be verified.");return result.id;
 }
 async function backupFiles(folder){
  if(!goodId(folder))throw Error("Invalid backup folder.");
  return (await list("'me' in owners and trashed = false and "+qlit(folder)+" in parents and appProperties has { key='trackerBackup' and value="+qlit(MARKER)+" }")).filter(x=>goodId(x.id)&&Number(x.size)>0&&Number(x.size)<=MAX);
 }
 async function upload(folder,body,operationId){
  if(!goodId(folder)||!goodId(operationId))throw Error("Invalid backup identity.");
  const blob=new Blob([body],{type:"application/json"});if(blob.size<2||blob.size>MAX)throw Error("Backup exceeds app size limit.");
  const old=(await list("'me' in owners and trashed = false and "+qlit(folder)+" in parents and appProperties has { key='trackerOperation' and value="+qlit(operationId)+" }")).find(x=>goodId(x.id)&&Number(x.size)===blob.size);
  if(old)return old;
  const name="OJT_Backup_"+new Date().toISOString().replace(/[:.]/g,"-")+"_"+operationId.slice(-8)+".json";
  const start=await call(url(UPLOAD+"/files",{uploadType:"resumable",fields:"id,name,modifiedTime,size"}),{method:"POST",headers:{"Content-Type":"application/json; charset=UTF-8","X-Upload-Content-Type":"application/json","X-Upload-Content-Length":String(blob.size)},body:JSON.stringify({name,mimeType:"application/json",parents:[folder],appProperties:{trackerBackup:MARKER,trackerOperation:operationId}})});
  const loc=start.headers.get("Location");if(!loc)throw Error("Drive did not return an upload session.");
  const result=await(await call(uploadLocation(loc),{method:"PUT",headers:{"Content-Type":"application/json"},body:blob})).json();
  if(!goodId(result.id)||Number(result.size)!==blob.size)throw Error("Drive upload could not be verified.");return result;
 }
 async function download(folder,id){
  const rows=await backupFiles(folder);const file=rows.find(x=>x.id===id);if(!file)throw Error("Backup is not in your Tracker folder.");
  const res=await call(url(BASE+"/files/"+encodeURIComponent(id),{alt:"media"}));const blob=await res.blob();if(blob.size!==Number(file.size)||blob.size>MAX)throw Error("Backup download size did not match.");return JSON.parse(await blob.text());
 }
 return {account,ensureFolder,backupFiles,upload,download};
}
return {create,DriveError,FOLDER,MAX,goodId};
});
