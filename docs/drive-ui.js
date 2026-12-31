/* Optional Google Drive integration, only on the public web edition. */
const TrackerDriveUI=(()=>{
"use strict";
const CLIENT_ID="1098826103188-848n3jvcgddcbi4m3rfalea1u41td1au.apps.googleusercontent.com";
const SCOPE="https://www.googleapis.com/auth/drive.file";
const HOST="https://introxlrn.github.io";
const POLL=60000,MIN_AUTO=86400000,RETRY=300000;
let loading=false,ready=false,connected=false,busy=false,auto=false,token="",expiry=0,api=null,folder="",folderName="",photoFolder="",photoStatus="",reportFolder="",reportFile="",reportStatus="",user=null,files=[],lastAt=0,lastSignature="",attemptAt=0,photoPending=false,epoch=0,error="",shown=false;
let script=null,authTimeout=0,operation="",step=0,photoDone=0,photoTotal=0,filesDone=0,filesTotal=0;
function supported(){return location.origin===HOST&&typeof OJTNative==="undefined"&&typeof TrackerDrive!=="undefined"}
function active(){return connected&&!!api&&Date.now()<expiry}
function safeText(t){return String(t??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]))}
function displayTime(t){return t?new Intl.DateTimeFormat("en-PH",{dateStyle:"medium",timeStyle:"short",timeZone:"Asia/Manila"}).format(t):tr("No backup found")}
function refresh(){const el=document.getElementById("driveBackupPanel");if(el){el.outerHTML=card();if(typeof positionInfoControls==="function")positionInfoControls(document.getElementById("driveBackupPanel"))}}
function say(msg){if(typeof toast==="function")toast(msg)}
function driveMessage(msg){if(uiLanguage()!=='fil')return msg;const direct=tr(msg);if(direct!==msg)return direct;const m=String(msg).match(/^Google Drive rejected the (file access|file upload|folder creation|folder\/file lookup) \(400\)\. Local records are safe\.$/);if(m)return tr('Google Drive rejected the ')+tr(m[1])+tr(' (400). Local records are safe.');const failed=String(msg).match(/^Google Drive request failed \((\d+)\)(.*)$/);if(failed)return tr('Google Drive request failed (')+failed[1]+')'+failed[2];return msg}
function status(msg){error=driveMessage(msg);refresh()}
function driveRow(icon,title,detail,href){
 const content='<span class="drive-link-icon">'+ico(icon)+'</span><span class="drive-link-copy"><strong>'+safeText(tr(title))+'</strong>'+(detail?'<small>'+safeText(tr(detail))+'</small>':'')+'</span>';
 return href?'<a class="drive-link-row" href="'+href+'" target="_blank" rel="noopener noreferrer">'+content+'<span class="drive-link-next">'+ico('chevron')+'</span></a>':'<div class="drive-link-row drive-link-static">'+content+'</div>';
}
function operationProgress(){
 if(!busy||!operation)return '';
 const backup=operation==='backup',title=backup?[tr('Preparing records'),tr('Backing up records'),tr('Copying documentation photos'),tr('Saving accomplishments PDF')][step]:operation==='list'?tr('Finding Drive backups'):tr('Downloading backup');
 const measured=backup&&filesTotal>0,percent=measured?Math.floor(Math.min(filesDone,filesTotal)/filesTotal*1000)/10:null;
 const value=percent===null?'':percent.toFixed(1).replace(/\.0$/,'')+'%';
 const count=measured?filesDone+' / '+filesTotal+tr(' files verified'):(backup?tr('Preparing…'):tr('Please wait'));
 const detail=backup?(step===0?tr('Validating your data'):step===1?tr('Uploading complete restore file'):step===2?(photoTotal?photoDone+' / '+photoTotal+tr(' photos copied'):tr('Checking documentation photos')):tr('Preparing and uploading PDF')):tr('Your local records remain safe.');
 const progress=measured?'<progress max="'+filesTotal+'" value="'+Math.min(filesDone,filesTotal)+(uiLanguage()==="fil"?"\" aria-label=\"Nasuri ang mga backup file\"></progress>":"\" aria-label=\"Backup files verified\"></progress>"):'<progress aria-label="'+safeText(title)+'"></progress>';
 return '<div class="drive-progress" role="status" aria-live="polite"><div class="drive-progress-heading"><strong>'+safeText(title)+'</strong>'+(measured?'<span class="drive-progress-percent">'+safeText(value)+'</span>':'')+'</div>'+progress+'<div class="drive-progress-detail"><small>'+safeText(detail)+'</small><small>'+safeText(count)+'</small></div></div>';
}
function card(){
 if(!supported())return "";
 if(DEMO)return (uiLanguage()==="fil"?"<section class=\"profile-group drive-panel\"><div class=\"drive-copy\"><strong>Backup sa Google Drive</strong><small>Hindi available sa demo mode. Hindi ina-upload ang mga halimbawang tala.</small></div></section>":"<section class=\"profile-group drive-panel\"><div class=\"drive-copy\"><strong>Google Drive backup</strong><small>Not available in demo mode. Your sample records never upload.</small></div></section>");
 const current=active(),disabled=busy?' disabled':'';
 return (uiLanguage()==="fil"?"<section id=\"driveBackupPanel\" class=\"profile-group drive-panel\" aria-label=\"Backup sa Google Drive\">":"<section id=\"driveBackupPanel\" class=\"profile-group drive-panel\" aria-label=\"Google Drive backup\">")+
 (uiLanguage()==="fil"?"<div class=\"drive-head\"><span class=\"profile-row-icon\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\"><path d=\"M6 17a4 4 0 0 1-.3-8 6 6 0 0 1 11.5 1.3 3.5 3.5 0 0 1 0 7H6Z\"/><path d=\"m9 14 3-3 3 3m-3-3v7\"/></svg></span><div class=\"drive-copy\"><strong>Backup sa Google Drive</strong><small>":"<div class=\"drive-head\"><span class=\"profile-row-icon\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\"><path d=\"M6 17a4 4 0 0 1-.3-8 6 6 0 0 1 11.5 1.3 3.5 3.5 0 0 1 0 7H6Z\"/><path d=\"m9 14 3-3 3 3m-3-3v7\"/></svg></span><div class=\"drive-copy\"><strong>Google Drive backup</strong><small>")+safeText(current?(user?.emailAddress||user?.displayName||tr("Connected to your Drive")):connected?tr("Connection expired · Reconnect"):tr("Optional · Google authorization required"))+'</small></div><span class="drive-status '+(current?"online":"")+'">'+(current?tr("Connected"):navigator.onLine?tr("Not linked"):tr("Offline"))+'</span></div>'+
 (current?(uiLanguage()==="fil"?"<div class=\"drive-meta\"><small>Folder ng backup</small><strong>":"<div class=\"drive-meta\"><small>Backup folder</small><strong>")+'Tanaw Backups</strong><details class="drive-folder-name"><summary>'+safeText(uiLanguage()==='fil'?'Aktuwal na pangalan sa Drive':'Actual Drive folder name')+ico('chevron')+'</summary><p>'+safeText(folderName||'OJT Tracker Backups')+'</p></details></div>'+(uiLanguage()==="fil"?"<div class=\"drive-meta\"><small>Pinakabagong backup sa Drive</small><strong>":"<div class=\"drive-meta\"><small>Latest Drive backup</small><strong>")+safeText(displayTime(lastAt))+'</strong></div><button type="button" class="profile-row profile-toggle-row drive-toggle" data-drive="auto" role="switch" aria-checked="'+auto+'"'+disabled+(uiLanguage()==="fil"?"><span class=\"profile-row-copy\"><strong>Awtomatikong backup</strong><small>Araw-araw pagkatapos ng pagbabago, habang bukas ang app</small></span><span class=\"profile-switch ":"><span class=\"profile-row-copy\"><strong>Automatic backup</strong><small>Daily after changes, while app is open</small></span><span class=\"profile-switch ")+(auto?"on":"")+'"><i></i></span></button><div class="drive-actions"><button type="button" class="btn secondary soft" data-drive="list"'+disabled+(uiLanguage()==="fil"?">Ibalik mula sa Drive</button><button type=\"button\" class=\"btn primary\" data-drive=\"save\"":">Restore from Drive</button><button type=\"button\" class=\"btn primary\" data-drive=\"save\"")+disabled+(uiLanguage()==="fil"?">Mag-backup ngayon</button></div>":">Back up now</button></div>")+operationProgress()+(uiLanguage()==="fil"?"<div class=\"drive-link-group\"><div class=\"drive-link-heading\">Mga file sa Drive</div>":"<div class=\"drive-link-group\"><div class=\"drive-link-heading\">Drive files</div>")+driveRow('file','Backup folder','Complete restore files','https://drive.google.com/drive/folders/'+encodeURIComponent(folder))+(photoFolder||photoStatus?driveRow('image','Documentation photos',photoStatus||'Viewable JPG copies',photoFolder?'https://drive.google.com/drive/folders/'+encodeURIComponent(photoFolder):''):'')+(reportFile||reportStatus?driveRow('clipboard','Accomplishments PDF',reportStatus,reportFile?'https://drive.google.com/file/d/'+encodeURIComponent(reportFile)+'/view':''):'')+'</div><button type="button" class="drive-disconnect" data-drive="disconnect"'+disabled+(uiLanguage()==="fil"?">Idiskonekta</button>":">Disconnect</button>"):(uiLanguage()==="fil"?"<p class=\"drive-summary\">I-save ang mga tala, JPG na larawan, at PDF ng mga nagawa sa pribadong folder sa Google Drive. Magsisimula lamang ang upload kapag pinili o in-enable mo ang backup.</p><button type=\"button\" class=\"btn primary drive-connect\" data-drive=\"connect\"":"<p class=\"drive-summary\">Save records, JPG photos and accomplishment PDFs in a private Google Drive folder. Uploads begin only when you choose or enable backup.</p><button type=\"button\" class=\"btn primary drive-connect\" data-drive=\"connect\"")+(busy||loading?' disabled':'')+'><img class="drive-connect-mark" aria-hidden="true" alt="" src="data:image/png;base64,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">'+(loading?tr("Preparing Google authorization…"):busy?tr("Connecting…"):ready?tr("Continue with Google"):tr("Connect Google Drive"))+'</button>')+
 (error?'<p class="drive-error" role="status">'+safeText(error)+'</p>':'')+
 infoDisclosure('drive-backup-privacy',tr("Backup & privacy"),tr("A JSON file preserves all records and photos for restore. Viewable JPEG copies are saved separately by date in Documentation Photos. A readable accomplishments PDF with daily documentation photos is saved in Accomplishment Reports. PDF copies are not used for restore. Copies are not automatically deleted when local records or photos change. Keep your Drive folder private. Google permissions are optional; offline data remains on this device. Automatic backups run at most once a day after changes while the app is open and the Google connection is valid. Reconnect after the session expires. Restore replaces existing records only after confirmation."))+'</section>';
}
async function loadGIS(){
 if(typeof google!=="undefined"&&google.accounts?.oauth2){ready=true;refresh();return}
 loading=true;refresh();
 try{
  await new Promise((resolve,reject)=>{
   script=document.createElement("script");script.src="https://accounts.google.com/gsi/client";script.async=true;
   const timer=setTimeout(()=>reject(Error(tr("Google authorization timed out. Try again when online."))),15000);
   script.onload=()=>{clearTimeout(timer);resolve()};script.onerror=()=>{clearTimeout(timer);reject(Error(tr("Unable to load Google authorization.")))};document.head.append(script)
  });
  ready=typeof google!=="undefined"&&!!google.accounts?.oauth2;if(!ready)throw Error(tr("Google authorization unavailable."));
  error=tr("Tap Continue with Google to choose your account.");
 }catch(e){script?.remove();script=null;ready=false;error=e.message}
 finally{loading=false;refresh()}
}
function clearSession(){operation="";step=0;photoDone=0;photoTotal=0;filesDone=0;filesTotal=0;clearTimeout(authTimeout);epoch++;connected=false;busy=false;auto=false;token="";expiry=0;api=null;folder="";folderName="";photoFolder="";photoStatus="";reportFolder="";reportFile="";reportStatus="";user=null;files=[];lastAt=0;lastSignature="";attemptAt=0;photoPending=false}
function authError(msg){clearSession();status(msg)}
function connect(){
 if(!supported()||DEMO||loading||busy)return;
 if(!navigator.onLine){status(tr("No internet connection. Your offline records are safe."));return}
 if(!ready){loadGIS();return}
 clearSession();const gen=epoch;busy=true;error="";refresh();
 try{
 const c=google.accounts.oauth2.initTokenClient({client_id:CLIENT_ID,scope:SCOPE,include_granted_scopes:false,callback:async resp=>{
  if(gen!==epoch||!supported()||DEMO)return;
  if(resp.error||!resp.access_token||!google.accounts.oauth2.hasGrantedAllScopes(resp,SCOPE)){authError(tr("Google Drive access not granted. Offline mode still works."));return}
  try{
   token=resp.access_token;expiry=Date.now()+Math.max(0,Number(resp.expires_in||3600)-60)*1000;
   const transport=TrackerDrive.create(token);
   const owner=await transport.account();if(gen!==epoch)return;
   const f=await transport.ensureFolder();if(gen!==epoch)return;
   
   const recent=await transport.backupFiles(f);if(gen!==epoch)return;
   lastAt=recent.length?Math.max(0,...recent.map(x=>Date.parse(x.modifiedTime)||0)):0;
   clearTimeout(authTimeout);api=transport;folder=f;folderName=transport.folderDetails()?.name||"OJT Tracker Backups";photoFolder="";user=owner;connected=true;busy=false;error=transport.folderDetails()?.recovered?tr("Using a verified private backup folder. Older folders and backups remain unchanged. To restore an older backup, download its JSON from Drive and use Restore Backup."):"";refresh();say(tr("Google Drive connected"));
  }catch(e){authError(e.message||tr("Unable to connect to Drive."))}
 },error_callback:()=>{if(gen===epoch)authError(tr("Google sign-in canceled or blocked. Tap Connect to retry."))}});
 authTimeout=setTimeout(()=>{if(gen===epoch&&!connected)authError(tr("Google authorization timed out. Connect again to retry."))},120000);
 c.requestAccessToken({prompt:"select_account"});
 }catch(e){authError(tr("Google authorization unavailable. Please retry."))}
}
function onFailure(e){if(e?.status===401){clearSession();status(tr("Google session expired. Reconnect to continue."))}else status(e?.message||tr("Drive operation failed. Local records were not changed."))}
async function digest(text){const digest=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(text));return Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,"0")).join("")}
async function saveBackup(automatic=false){
 if(DEMO||busy||!active())return;
 if(!navigator.onLine){if(!automatic)status(tr("Offline. Backup is pending until you reconnect."));return}
 if(!docReady||docBusy){if(!automatic)status(tr("Photo storage not ready. Reopen before exporting."));return}
 const sig=backupSignature();if(automatic&&sig===lastSignature&&!photoPending)return;
 if(automatic&&!state.entries.length&&!docCount()&&!Object.values(state.checks||{}).some(Boolean)&&!profileReady())return;
 const gen=epoch;busy=true;operation="backup";step=0;photoDone=0;photoTotal=0;filesDone=0;filesTotal=0;attemptAt=Date.now();error="";refresh();
 try{
  // Snapshot must not include demo or another device's unsaved changes.
  const data=await fullBackupData();if(data.demo||!validateBackup(data))throw Error(tr("Backup validation failed. Existing records are safe."));
  photoTotal=Object.values(data.documentation||{}).reduce((n,list)=>n+list.length,0);const expectsPDF=!!(data.entries.length||photoTotal);filesTotal=1+photoTotal+(expectsPDF?1:0);refresh();
  const body=serializeDocumentationBackup(data),id=await digest(body);if(gen!==epoch||!active())return;
  step=1;refresh();const r=await api.upload(folder,body,id);
  if(gen!==epoch)return;
  filesDone=1;lastAt=Date.now();recordBackupExport(sig,true);photoPending=true;
  const backupCard=document.querySelector('.backup-status-card');if(backupCard&&typeof backupStatusCard==='function')backupCard.outerHTML=backupStatusCard();
  step=2;photoStatus=tr("Records backup saved · Copying JPGs…");reportStatus=tr("Preparing accomplishments PDF…");reportFile="";refresh();
  const failures=[];
  try{
   const result=await api.copyDocumentation(folder,data.documentation||{},(n,total)=>{if(gen===epoch){photoDone=Math.min(photoTotal,Math.max(0,n));filesDone=1+photoDone;photoStatus="Photos "+photoDone+" / "+photoTotal;refresh();}});
   if(gen!==epoch)return;
   photoDone=photoTotal;filesDone=1+photoDone;photoFolder=result.folder;photoStatus=result.total?result.total+" documentation photo"+(result.total===1?"":"s")+" available in Drive.":"No documentation photos yet.";
  }catch(e){if(gen!==epoch)return;photoStatus=tr("Photo copy incomplete · retry backup.");if(e.status===401)throw e;failures.push(e.message||"Photo copy failed.");}
  step=3;refresh();
  try{
   const report=accomplishmentReportData(data);
   if(report.rows.length){
    const reportId=await digest(JSON.stringify(report));
    if(gen!==epoch||!active())return;
    const result=await api.copyAccomplishments(folder,reportId,today(),()=>buildAccomplishmentsPdf(report));
    if(gen!==epoch)return;
    filesDone+=1;reportFolder=result.folder;reportFile=result.file;reportStatus=report.rows.some(row=>row.photos?.length)?"Accomplishments PDF with photos available in Drive.":"Accomplishments PDF available in Drive.";
   }else reportStatus=tr("No attendance or documentation to include in a PDF yet.");
  }catch(e){if(gen!==epoch)return;reportStatus=tr("PDF copy incomplete · retry backup.");if(e.status===401)throw e;failures.push(e.message||"PDF copy failed.");}
  if(gen!==epoch)return;
  if(failures.length){error=tr("JSON backup saved. ")+failures.join(" ");refresh();return;}
  lastSignature=sig;photoPending=false;error="";
  say("100% · Backup complete");if(automatic)error=tr("Automatic backup saved.");

 }catch(e){if(gen===epoch){if(photoStatus.startsWith('Records backup saved')||photoStatus.startsWith('Photos '))photoStatus='JSON backup saved. Photo copy incomplete; tap Back up now to retry.';onFailure(e)}}
 finally{if(gen===epoch){busy=false;operation="";refresh()}}
}
function showBackupFiles(){if(!active())return;const p=listPage(files,'drive-files',8); showDialog((uiLanguage()==="fil"?"<div class=\"dialog-head\"><h2>Ibalik mula sa Google Drive</h2><button class=\"icon\" data-action=\"close\" aria-label=\"Isara\">":"<div class=\"dialog-head\"><h2>Restore from Google Drive</h2><button class=\"icon\" data-action=\"close\" aria-label=\"Close\">")+ico('x')+(uiLanguage()==="fil"?"</button></div><p class=\"muted\">Pumili ng backup na may petsa mula sa nakakonekta mong account. Kailangan mong kumpirmahin bago magbago ang anumang tala.</p><div class=\"drive-file-list\">":"</button></div><p class=\"muted\">Choose a dated backup from your connected account. You will confirm before any records change.</p><div class=\"drive-file-list\">")+(files.length?p.items.map(x=>'<button class="profile-row" data-drive="restore" data-file="'+safeText(x.id)+'"><span class="profile-row-icon">'+ico('file')+'</span><span class="profile-row-copy"><strong>'+safeText(x.modifiedTime?displayTime(Date.parse(x.modifiedTime)):x.name)+'</strong><small>'+safeText((Number(x.size)/1024/1024).toFixed(2))+' MB · JSON backup</small></span><span class="profile-next">'+ico('chevron')+'</span></button>').join("")+listPager(p,'Drive backups'):(uiLanguage()==="fil"?"<p>Walang nahanap na backup. Mag-backup muna ng iyong mga tala.</p>":"<p>No backups found. Back up your records first.</p>"))+'</div>');}
async function listBackups(){
 if(DEMO||busy||!active())return;
 const gen=epoch;busy=true;operation="list";error="";refresh();
 try{files=await api.backupFiles(folder);if(gen!==epoch)return;
 listPageState['drive-files']=1;showBackupFiles();
 }catch(e){if(epoch===gen)onFailure(e)}
 finally{if(epoch===gen){busy=false;operation="";refresh()}}
}
async function restore(id){
 if(DEMO||busy||!active()||!files.some(x=>x.id===id))return;
 const gen=epoch;busy=true;operation="restore";auto=false;error="";refresh();
 try{
 const data=await api.download(folder,id);if(epoch!==gen)return;
 if(data.demo||!validateBackup(data))throw Error(tr("Invalid or incompatible Google Drive backup. Local records were not changed."));
 restoreData=data;confirmAction(tr("Restore Google Drive backup?"),tr("This replaces your records and documentation photos if included. A local recovery copy will be saved first."),"restoreConfirm");
 }catch(e){if(gen===epoch){onFailure(e);say(error)}}
 finally{if(gen===epoch){busy=false;operation="";refresh()}}
}
function disconnect(){if(busy)return;const old=token;clearSession();if(old&&ready)try{google.accounts.oauth2.revoke(old,()=>{})}catch{}error=tr("Disconnected. Your existing Drive backups were not deleted.");refresh();say(tr("Google Drive disconnected"))}
function tick(){
 if(!supported()||DEMO||!connected)return;
 if(!active()){clearSession();status(tr("Google session expired. Reconnect to resume backup."));return}
 if(auto&&!document.hidden&&!document.getElementById('dialog')?.open&&!busy&&navigator.onLine&&(photoPending||Date.now()-lastAt>=MIN_AUTO)&&Date.now()-attemptAt>=RETRY)saveBackup(true);
}
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-drive]");if(!b||!supported()||DEMO)return;
 e.preventDefault();const a=b.dataset.drive;if(a==="connect")connect();else if(a==="save")saveBackup();else if(a==="list")listBackups();else if(a==="restore")restore(b.dataset.file);else if(a==="disconnect")disconnect();else if(a==="auto"&&active()&&!busy){
 auto=!auto;error=auto?tr("Automatic backup enabled for this connected session."):tr("Automatic backup paused.");refresh();if(auto&&(photoPending||Date.now()-lastAt>=MIN_AUTO))saveBackup(true)
 }
});
setInterval(tick,POLL);window.addEventListener("online",tick);
return {card,showBackupFiles};
})();
