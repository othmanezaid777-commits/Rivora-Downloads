(()=>{
const standalone=()=>navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
window.rvIOS=/iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const text=(ar,en,fr)=>['dar','ar'].includes(window.RV?.LANG||document.documentElement.lang)?ar:window.RV?.LANG==='fr'?fr:en;
const share='<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M12 15V2m-5 5 5-5 5 5M7 10H4v12h16V10h-3"/></svg>';
window.rvInstallRow=()=>'<button type="button" class="ios-add"><img alt="" src="icons/apple-touch-icon.png"><span>'+text('زيد RIVORA+ للشاشة الرئيسية','Add RIVORA+ to Home Screen','Ajouter RIVORA+ à l’écran d’accueil')+'</span>'+share+'</button>';
document.addEventListener('click',e=>{
 if(!e.target.closest('.ios-add'))return;
 const d=document.createElement('dialog');d.className='ios-sheet';
 const title=text('ثبّت RIVORA+ على iPhone','Install RIVORA+ on iPhone','Installer RIVORA+ sur iPhone');
 const steps=[text('حلّ هاد الصفحة فـ Safari.','Open this page in Safari.','Ouvrez cette page dans Safari.'),text('اختار مشاركة من القائمة.','Choose Share from the menu.','Choisissez Partager dans le menu.'),text('ضغط على «إضافة إلى الشاشة الرئيسية».','Tap Add to Home Screen.','Touchez Sur l’écran d’accueil.'),text('فعّل «فتح كتطبيق ويب» إلا بان ليك، وضغط على «إضافة».','Turn on Open as Web App if shown, then tap Add.','Activez « Ouvrir comme app web » si proposé, puis Ajouter.')];
 d.innerHTML='<img width="72" height="72" alt="" src="icons/apple-touch-icon.png"><h2 id="installHeading">'+title+'</h2><ol>'+steps.map((s,i)=>'<li><span>'+(i===1?share:i+1)+'</span>'+s+'</li>').join('')+'</ol><button class="btn w">'+text('فهمت','Done','Terminé')+'</button>';
 d.setAttribute('aria-labelledby','installHeading');document.body.append(d);d.showModal();
 d.onclick=e=>{if(e.target===d||e.target.closest('button'))d.close()};d.onclose=()=>d.remove();
});
const banner=document.createElement('button');banner.className='ios-network';banner.hidden=true;document.body.append(banner);
let waiting;
function notice(){
 const offline=!navigator.onLine;
 banner.hidden=!offline&&(!waiting||window.RV?.P?.open||document.querySelector('#layer.open'));
 banner.textContent=offline?text('ما كاينش اتصال · عاود المحاولة','Offline · Retry','Hors ligne · Réessayer'):text('نسخة جديدة · حدّث الواجهة','New version · Refresh','Nouvelle version · Actualiser');
}
banner.onclick=()=>{
 if(!navigator.onLine||!waiting)return location.reload();
 if(window.RV?.P?.open)return;
 navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload(),{once:true});
 waiting.postMessage('activate');
};
addEventListener('offline',notice);addEventListener('online',()=>{if(!window.RV?.P?.open)location.reload();else notice()});notice();
if('serviceWorker' in navigator)navigator.serviceWorker.ready.then(reg=>{
 const detected=()=>{if(reg.waiting&&navigator.serviceWorker.controller){waiting=reg.waiting;notice()}};
 detected();reg.addEventListener('updatefound',()=>reg.installing?.addEventListener('statechange',detected));
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){reg.update().catch(()=>{});detected()}});
 new MutationObserver(notice).observe(document.querySelector('#player'),{attributes:true,attributeFilter:['hidden']});
});
})();
