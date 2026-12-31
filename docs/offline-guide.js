'use strict';
const GUIDE_SEEN='ojt-track-offline-welcome-v2';
const guidePages=[
 {title:'Your journey starts here.',kicker:'YOUR INTERNSHIP COMPANION',desc:'Track your 486-hour internship with a live clock and session timer. Set up your approved internship details before logging hours.',type:'welcome',button:'Get started',note:'No Tanaw account needed · Works offline'},
 {title:'Make every hour count.',kicker:'ATTENDANCE',desc:'Log your actual morning and afternoon shifts, along with daily accomplishments. Breaks are excluded automatically.',type:'log',button:'Continue',note:'Your records stay on this device'},
 {title:'See how close you are.',kicker:'PROGRESS',desc:'Know your remaining hours and projected finish based on your approved schedule, working days and holidays.',type:'progress',button:'Continue',note:'Based on your recorded hours'},
 {title:'Stay ready for completion.',kicker:'REPORTS & REQUIREMENTS',desc:'Track documents before, during and after OJT. Prepare your reports for supervisor review and keep secure backups.',type:'report',button:'Start tracking',note:'Set up your internship, then open the dashboard'}
];
let guidePage=0;
let guideFirstLaunch=false;
// Exact captures of the current app, rendered with a blank local workspace.
// Separate light and dark images preserve the actual visual treatment.
const guideVisuals={welcome:["dashboard","Dashboard with zero recorded hours and profile setup"],log:["worklog","Actual work log with blank morning and afternoon time fields"],progress:["progress","Projected completion and remaining working days"],report:["requirements","Requirements checklist with the three internship stages"]};
function guideArt(type){
 const [name,alt]=guideVisuals[type],theme=document.documentElement.classList.contains("dark")?"dark":"light";
 return '<div class="guide-real-visual"><img class="guide-live-capture" src="tour/'+name+'-'+theme+'.png" alt="'+safe(tr(alt))+'" decoding="async" draggable="false"></div>'
}
function renderGuide(direction='next'){
 const p=guidePages[guidePage],last=guidePage===guidePages.length-1;
 by('guideContent').innerHTML='<div class="guide-shell"><header class="guide-top"><strong class="responsive-brand navbar-brand-lockup shared-brand-lockup" aria-label="Tanaw"><img class="navbar-wordmark tanaw-navbar-logo" src="logo.png" width="32" height="32" alt="" aria-hidden="true" draggable="false"><span class="navbar-brand-text" aria-hidden="true">Tanaw</span></strong>'+(last?'<small>04 / 04</small>':(uiLanguage()==="fil"?"<button type=\"button\" data-guide=\"skip\">Laktawan</button>":"<button type=\"button\" data-guide=\"skip\">Skip</button>"))+'</header><div class="guide-body guide-slide-'+direction+'"><div class="guide-art guide-'+p.type+'">'+guideArt(p.type)+'</div><div class="guide-copy"><span class="guide-kicker">'+safe(tr(p.kicker))+'</span><div class="guide-welcome-heading"><h1 tabindex="-1" autofocus>'+safe(guidePage===0?(uiLanguage()==='fil'?'Kumusta, maligayang pagdating sa Tanaw!':'Hi, welcome to Tanaw!'):tr(p.title))+'</h1>'+(guidePage===0?silayButton('guide-silay','assistant'):'')+'</div><p>'+safe(tr(p.desc))+'</p>'+(guidePage===0?'<small class="guide-private">'+ico('lock')+(uiLanguage()==="fil"?"Pribado at offline</small>":"Private by design · Offline</small>"):'')+(uiLanguage()==="fil"?"</div></div><div class=\"guide-footer\" role=\"group\" aria-label=\"Nabigasyon ng tour\"><div class=\"guide-dots\" aria-label=\"Step ":"</div></div><div class=\"guide-footer\" role=\"group\" aria-label=\"Tour navigation\"><div class=\"guide-dots\" aria-label=\"Step ")+(guidePage+1)+' of '+guidePages.length+'">'+guidePages.map((_,i)=>'<i class="'+(i===guidePage?'active':'')+'"></i>').join('')+'</div><div class="guide-actions">'+(guidePage?(uiLanguage()==="fil"?"<button type=\"button\" class=\"guide-prev\" data-guide=\"prev\" aria-label=\"Nakaraang hakbang\">":"<button type=\"button\" class=\"guide-prev\" data-guide=\"prev\" aria-label=\"Previous step\">")+ico('back')+'</button>':'')+'<button type="button" class="guide-next" data-guide="'+(last?'finish':'next')+'">'+safe(tr(p.button))+' '+ico('chevron')+'</button></div><small>'+safe(tr(p.note))+'</small></div></div>';
}
function openGuide(first=false){guideFirstLaunch=first;guidePage=0;renderGuide();const d=by('guideDialog');if(!d.open)d.showModal();by('guideContent').querySelector?.('h1')?.focus({preventScroll:true});}
function closeGuide(){try{localStorage.setItem(GUIDE_SEEN,'1')}catch{}if(by('guideDialog').open)by('guideDialog').close();if(typeof OJTNative==='undefined'){try{const u=new URL(location.href);if(u.searchParams.has('tour')){u.searchParams.delete('tour');history.replaceState(null,'',u.href)}}catch{}}if(guideFirstLaunch){guideFirstLaunch=false;if(typeof window!=='undefined'){navigate('overview');if(!DEMO&&!profileReady())openQuickSetup()}}}
by('guideDialog').addEventListener('click',e=>{const a=e.target.closest('[data-guide]')?.dataset.guide;if(!a)return;if(a==='skip'||a==='finish'){closeGuide();return}guidePage=Math.max(0,Math.min(guidePages.length-1,guidePage+(a==='next'?1:-1)));renderGuide(a==='prev'?'prev':'next');});
by('guideDialog').addEventListener('cancel',e=>{e.preventDefault();closeGuide()});
if(typeof OJTNative!=='undefined'){
 try{if(localStorage.getItem(GUIDE_SEEN)!=='1')openGuide(true)}catch{openGuide(true)}
}else if(new URLSearchParams(location.search).get('tour')==='1'){openGuide(false)}
