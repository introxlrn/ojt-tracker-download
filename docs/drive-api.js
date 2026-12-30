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
   if(!res.ok){let m="Google Drive request failed ("+res.status+").";if(res.status===400){const operation=u.pathname.startsWith("/upload/")?"file upload":u.pathname.endsWith("/files")&&options.method==="POST"?"folder creation":u.pathname.endsWith("/files")?"folder/file lookup":"file access";m="Google Drive rejected the "+operation+" (400). Local records are safe.";}if(res.status===401)m="Google Drive connection expired. Reconnect to continue.";if(res.status===403)m="Google Drive denied access or quota. If using a school/work account, its administrator may restrict third-party access.";if(res.status===429)m="Google Drive is busy. Try again later.";throw new DriveError(res.status,m)}
   return res;
 }
 async function list(q,fields="nextPageToken,files(id,name,modifiedTime,size,mimeType,appProperties)",limit=100){
  let files=[],pageToken="";
  for(let i=0;i<40;i++){
   const p={q,fields,pageSize:100,orderBy:"modifiedTime desc",...(pageToken?{pageToken}:{})};
   const r=await(await call(url(BASE+"/files",p))).json();if(!Array.isArray(r.files))throw Error("Unexpected Drive response.");
   files.push(...r.files);if(!r.nextPageToken||files.length>=limit)break;pageToken=r.nextPageToken;
  }
  return files.slice(0,limit);
 }
 let ownerPermissionId="";const verifiedOwnedFolders=new Set();
 const privacyFields="id,shared,ownedByMe,driveId,trashed,parents,permissionIds,permissions(id,type,role)";
 async function account(){const r=await(await call(url(BASE+'/about',{fields:'user(displayName,emailAddress,permissionId)'}))).json();if(!r.user||!r.user.permissionId)throw Error('Unable to verify the connected Drive account.');ownerPermissionId=String(r.user.permissionId);return r.user}
 // Missing booleans are not proof of privacy. Re-read metadata and accept
 // only positive evidence: explicit private status, or a verified owner-only ACL.
 function unsafe(row){return row?.shared===true||row?.ownedByMe===false||!!row?.driveId||row?.trashed===true||Array.isArray(row?.permissionIds)&&row.permissionIds.length>1||Array.isArray(row?.permissions)&&row.permissions.some(p=>p.role!=="owner"||p.type!=="user")}
 async function privacyStatus(row,owned=false){
  if(!goodId(row?.id))return "unknown";
  if(unsafe(row))return "shared";
  if(row.shared===false&&(owned||row.ownedByMe===true))return "private";
  let meta;
  try{meta=await(await call(url(BASE+"/files/"+encodeURIComponent(row.id),{fields:privacyFields}))).json()}
  catch(e){if(e?.status===403||e?.status===404)return "unknown";throw e}
  if(meta?.id!==row.id)return "unknown";
  if(unsafe(meta))return "shared";
  const permissions=Array.isArray(meta.permissions)?meta.permissions:null,ids=Array.isArray(meta.permissionIds)?meta.permissionIds:null;
  if(permissions?.some(p=>p.role!=="owner"||p.type!=="user"))return "shared";
  if(ids&&ids.length>1)return "shared";
  if(meta.shared===false&&(owned||meta.ownedByMe===true))return "private";
  if(!ownerPermissionId)await account();
  const ownerOnly=permissions?.length===1&&String(permissions[0].id)===ownerPermissionId;
  const idsOnly=ids?.length===1&&String(ids[0])===ownerPermissionId;
  if(ids?.length&& !idsOnly)return "shared";
  if(ownerOnly&&(!ids||idsOnly)||idsOnly&&meta.ownedByMe===true&&(!permissions||ownerOnly))return "private";
  return "unknown";
 }
 async function requirePrivate(id){if(!goodId(id))throw Error("Invalid backup folder.");const status=await privacyStatus({id},verifiedOwnedFolders.has(id));if(status!=="private")throw Error(status==="shared"?"Backup folder is shared. Open Google Drive, set Manage access to Restricted and remove other shared access before reconnecting.":"Drive could not confirm folder privacy. Retry connection or check Manage access. Local records are safe.")}
 async function verifyNewFolder(row){
  for(let attempt=0;attempt<3;attempt++){
   const status=await privacyStatus(row,true);
   if(status==="private"){verifiedOwnedFolders.add(row.id);return true}
   if(status==="shared")return false;
   if(attempt<2)await new Promise(resolve=>setTimeout(resolve,attempt?500:200));
  }
  return false;
 }
 // A Workspace domain may make new files visible by default. Always request
 // private-by-default creation; still verify the returned permissions, since
 // parent permissions and organization restrictions remain authoritative.
 const RECOVERY_KEY="trackerPrivateRecovery";
 const recoveryRow=row=>row?.appProperties?.[RECOVERY_KEY]==="1";
 let rootInfo=null;
 async function choosePrivate(rows){
  // Prefer an already verified replacement so backups stay in one destination.
  for(const row of [...rows].sort((a,b)=>Number(recoveryRow(b))-Number(recoveryRow(a))||String(a.createdTime).localeCompare(String(b.createdTime)))){
   const status=await privacyStatus(row,true);
   if(status==="private"){verifiedOwnedFolders.add(row.id);return row;}
  }
  return null;
 }
 function recoveryName(name,rows){return rows.length?name+" (Private)":name}
 function recoveryProps(props,rows){return rows.length?{...props,[RECOVERY_KEY]:"1"}:props}
 function requireRecoveryAvailable(rows,subject){
  if(rows.some(recoveryRow))throw Error(subject+" could not be verified private, including the replacement folder. Your school/work account may have sharing restrictions. Check Manage access or connect a personal Google account. No backup uploaded.");
 }
 async function ensureFolder(){
  const rows=await list("'me' in owners and trashed = false and mimeType = "+qlit(MIME)+" and appProperties has { key='trackerFolder' and value="+qlit(MARKER)+" }","nextPageToken,files(id,name,createdTime,appProperties,shared,ownedByMe,driveId,permissionIds,permissions(id,type,role))",100);
  const valid=await choosePrivate(rows);
  if(valid){rootInfo={name:valid.name||FOLDER,recovered:recoveryRow(valid)};return valid.id}
  requireRecoveryAvailable(rows,"The backup folder");
  const name=recoveryName(FOLDER,rows),props=recoveryProps({trackerFolder:MARKER},rows);
  const res=await call(url(BASE+"/files",{fields:"id,name,shared,ownedByMe,driveId",ignoreDefaultVisibility:true}),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name,mimeType:MIME,appProperties:props})});
  const result=await res.json();
  if(!goodId(result.id)||!await verifyNewFolder(result))throw Error("New backup folder privacy could not be verified. Your school/work account may enforce shared access. Try a personal Google account or check Manage access. No records uploaded.");
  rootInfo={name:result.name||name,recovered:rows.length>0};
  return result.id;
 }
 function folderDetails(){return rootInfo?{...rootInfo}:null}
 async function backupFiles(folder){
  if(!goodId(folder))throw Error("Invalid backup folder.");
  return (await list("'me' in owners and trashed = false and "+qlit(folder)+" in parents and appProperties has { key='trackerBackup' and value="+qlit(MARKER)+" }")).filter(x=>goodId(x.id)&&Number(x.size)>0&&Number(x.size)<=MAX);
 }
 async function upload(folder,body,operationId){
  if(!goodId(folder)||!goodId(operationId))throw Error("Invalid backup identity.");await requirePrivate(folder);
  const blob=new Blob([body],{type:"application/json"});if(blob.size<2||blob.size>MAX)throw Error("Backup exceeds app size limit.");
  const old=(await list("'me' in owners and trashed = false and "+qlit(folder)+" in parents and appProperties has { key='trackerOperation' and value="+qlit(operationId)+" }","nextPageToken,files(id,name,modifiedTime,size,mimeType,appProperties,shared,ownedByMe,driveId)")).find(x=>goodId(x.id)&&Number(x.size)===blob.size);
  if(old&&await privacyStatus(old,true)==="private")return old;
  const name="OJT_Backup_"+new Date().toISOString().replace(/[:.]/g,"-")+"_"+operationId.slice(-8)+".json";
  const start=await call(url(UPLOAD+"/files",{uploadType:"resumable",ignoreDefaultVisibility:true,fields:"id,name,modifiedTime,size,shared,ownedByMe,driveId"}),{method:"POST",headers:{"Content-Type":"application/json; charset=UTF-8","X-Upload-Content-Type":"application/json","X-Upload-Content-Length":String(blob.size)},body:JSON.stringify({name,mimeType:"application/json",parents:[folder],appProperties:{trackerBackup:MARKER,trackerOperation:operationId}})});
  const loc=start.headers.get("Location");if(!loc)throw Error("Drive did not return an upload session.");
  const result=await(await call(uploadLocation(loc),{method:"PUT",headers:{"Content-Type":"application/json"},body:blob})).json();
  if(!goodId(result.id)||Number(result.size)!==blob.size||await privacyStatus(result,true)!=="private")throw Error("Drive upload or file privacy could not be verified. Local records are safe.");return result;
 }
 async function download(folder,id){
  const rows=await backupFiles(folder);const file=rows.find(x=>x.id===id);if(!file)throw Error("Backup is not in your Tracker folder.");
  const res=await call(url(BASE+"/files/"+encodeURIComponent(id),{alt:"media"}));const blob=await res.blob();if(blob.size!==Number(file.size)||blob.size>MAX)throw Error("Backup download size did not match.");return JSON.parse(await blob.text());
 }

 async function taggedFolder(parent,name,key,value){
  if(!goodId(parent)||!['trackerPhotoFolder','trackerPhotoDate','trackerReportsFolder'].includes(key))throw Error('Invalid documentation folder.');await requirePrivate(parent);
  const q="'me' in owners and trashed = false and "+qlit(parent)+" in parents and mimeType = "+qlit(MIME)+" and appProperties has { key="+qlit(key)+" and value="+qlit(value)+" }";
  const rows=await list(q,"nextPageToken,files(id,name,createdTime,shared,ownedByMe,driveId,appProperties,permissionIds,permissions(id,type,role))",100);
  const valid=await choosePrivate(rows);
  if(valid)return valid.id;
  requireRecoveryAvailable(rows,"The backup subfolder");
  const result=await(await call(url(BASE+"/files",{fields:"id,name,shared,ownedByMe,driveId",ignoreDefaultVisibility:true}),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:recoveryName(name,rows),mimeType:MIME,parents:[parent],appProperties:recoveryProps({[key]:value},rows)})})).json();
  if(!goodId(result.id)||!await verifyNewFolder(result))throw Error("New backup subfolder privacy could not be verified. Check Drive Manage access and reconnect.");return result.id;
 }
 async function photoRoot(folder){return taggedFolder(folder,"Documentation Photos","trackerPhotoFolder",MARKER)}
 function jpegBlob(raw){
  if(typeof raw!=="string"||raw.length>336000||!/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]*={0,2}$/.test(raw))throw Error("Invalid documentation image.");
  const bytes=Uint8Array.from(atob(raw.slice(23)),c=>c.charCodeAt(0));
  if(bytes[0]!==255||bytes[1]!==216||bytes[2]!==255)throw Error("Invalid JPEG data.");
  return new Blob([bytes],{type:"image/jpeg"});
 }
 async function copyDocumentation(folder,days,progress=()=>{}){
  const root=await photoRoot(folder),entries=Object.entries(days||{}).sort(([a],[b])=>a.localeCompare(b)),total=entries.reduce((n,[,photos])=>n+photos.length,0);
  let copied=0,reused=0;
  // Drive appProperties searches require an exact key/value. Scope to each
  // date folder rather than issuing an unsupported key-only search across Drive.
  for(const [date,images] of entries){
   if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Array.isArray(images)||images.length>3)throw Error("Invalid documentation date.");
   if(!images.length)continue;
   const day=await taggedFolder(root,date,"trackerPhotoDate",date);
   const photos=await list("'me' in owners and trashed = false and "+qlit(day)+" in parents and mimeType = 'image/jpeg' and appProperties has { key='trackerPhoto' and value="+qlit(MARKER)+" }","nextPageToken,files(id,parents,size,shared,appProperties)",1000);
   for(const [i,p] of images.entries()){
    if(!goodId(p.id))throw Error("Invalid documentation photo identity.");
    const image=jpegBlob(p.data),bytes=await image.arrayBuffer(),hash=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",bytes)),n=>n.toString(16).padStart(2,"0")).join("");
    const photoId=p.id.length<=100?p.id:Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(p.id))),n=>n.toString(16).padStart(2,"0")).join("");
    const same=photos.find(x=>Array.isArray(x.parents)&&x.parents.includes(day)&&x.appProperties?.trackerPhotoId===photoId&&x.appProperties?.trackerPhotoHash===hash&&Number(x.size)===image.size);
    if(same&&await privacyStatus(same,true)==="private"){reused++;progress(copied+reused,total);continue;}
    const name=date+"_Photo_"+String(i+1).padStart(2,"0")+"_"+p.id.slice(-8)+".jpg",metadata={name,mimeType:"image/jpeg",parents:[day],description:String(p.caption||"").slice(0,240),appProperties:{trackerPhoto:MARKER,trackerPhotoId:photoId,trackerPhotoHash:hash}};
    const start=await call(url(UPLOAD+"/files",{uploadType:"resumable",ignoreDefaultVisibility:true,fields:"id,name,size,shared,mimeType"}),{method:"POST",headers:{"Content-Type":"application/json; charset=UTF-8","X-Upload-Content-Type":"image/jpeg","X-Upload-Content-Length":String(image.size)},body:JSON.stringify(metadata)});
    const loc=start.headers.get("Location");if(!loc)throw Error("Drive did not return a photo upload session.");
    const result=await(await call(uploadLocation(loc),{method:"PUT",headers:{"Content-Type":"image/jpeg"},body:image})).json();
    if(!goodId(result.id)||Number(result.size)!==image.size||await privacyStatus(result,true)!=="private"||result.mimeType!=="image/jpeg")throw Error("Photo copy could not be verified. Retry backup.");
    copied++;photos.push({...result,parents:[day],appProperties:metadata.appProperties});progress(copied+reused,total);
   }
  }
  return {folder:root,copied,reused,total};
 }
 async function copyAccomplishments(folder,reportId,generatedDate,build){
  if(!goodId(folder)||!/^[a-f0-9]{64}$/.test(reportId)||!/^\d{4}-\d{2}-\d{2}$/.test(generatedDate)||typeof build!=='function')throw Error("Invalid accomplishments report identity.");
  const root=await taggedFolder(folder,"Accomplishment Reports","trackerReportsFolder",MARKER);
  const rows=await list("'me' in owners and trashed = false and "+qlit(root)+" in parents and mimeType = 'application/pdf' and appProperties has { key='trackerReportHash' and value="+qlit(reportId)+" }","nextPageToken,files(id,name,size,mimeType,shared,parents,appProperties)",100);
  const reused=rows.find(x=>goodId(x.id)&&x.mimeType==="application/pdf"&&x.parents?.includes(root)&&Number(x.size)>0&&Number(x.size)<=24*1024*1024&&x.appProperties?.trackerReport===MARKER);
  if(reused&&await privacyStatus(reused,true)==="private")return {folder:root,file:reused.id,reused:true};
  // Do not reuse a shared file. Create a fresh private copy without modifying it.
  const pdf=await build();if(!(pdf instanceof Blob)||pdf.type!=="application/pdf"||pdf.size<32||pdf.size>24*1024*1024||await pdf.slice(0,5).text()!=="%PDF-")throw Error("Invalid accomplishments PDF.");
  const name="Accomplishments_"+generatedDate+"_"+reportId.slice(0,10)+".pdf",meta={name,mimeType:"application/pdf",parents:[root],appProperties:{trackerReport:MARKER,trackerReportHash:reportId}};
  const start=await call(url(UPLOAD+"/files",{uploadType:"resumable",ignoreDefaultVisibility:true,fields:"id,name,size,shared,mimeType"}),{method:"POST",headers:{"Content-Type":"application/json; charset=UTF-8","X-Upload-Content-Type":"application/pdf","X-Upload-Content-Length":String(pdf.size)},body:JSON.stringify(meta)});
  const loc=start.headers.get("Location");if(!loc)throw Error("Drive did not return a PDF upload session.");
  const file=await(await call(uploadLocation(loc),{method:"PUT",headers:{"Content-Type":"application/pdf"},body:pdf})).json();
  if(!goodId(file.id)||Number(file.size)!==pdf.size||await privacyStatus(file,true)!=="private"||file.mimeType!=="application/pdf")throw Error("Accomplishments PDF copy could not be verified.");
  return {folder:root,file:file.id,reused:false};
 }
 return {account,ensureFolder,folderDetails,backupFiles,upload,download,photoRoot,copyDocumentation,copyAccomplishments};
}
return {create,DriveError,FOLDER,MAX,goodId};
});
