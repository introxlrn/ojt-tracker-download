(function(){
 const key='ojt-track-486-v1',root=document.documentElement;
 let dark=false;
 try{dark=JSON.parse(localStorage.getItem(key)||'{}').theme==='dark'}catch(e){}
 function setTheme(){root.classList.toggle('dark',dark);let b=document.querySelector('#welcomeTheme');b.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');b.innerHTML=dark?'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2m0-14-2 2M5 19l2-2"/></svg>':'<svg viewBox="0 0 24 24"><path d="M20 15a9 9 0 0 1-11-11 9 9 0 1 0 11 11Z"/></svg>';}
 document.querySelector('#welcomeTheme').addEventListener('click',()=>{dark=!dark;setTheme();try{const prev=JSON.parse(localStorage.getItem(key)||'null');if(prev&&prev.version===1){prev.theme=dark?'dark':'light';localStorage.setItem(key,JSON.stringify(prev))}}catch(e){}});
 setTheme();
})();
