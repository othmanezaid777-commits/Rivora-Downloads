/* RIVORA+ — TV version (D-pad / remote, QR sign-in) + phone side "link a TV" */
(() => {
'use strict';
const RV = window.RV; if (!RV) return;
const { ACC, FB, P } = RV;
const TV = window.RIVORA_TV === true || /[?&]tv=1/.test(location.search);
const TX = {
  dar: { linkTv: 'ربط التلفاز', linkTvSub: 'سكاني الكود اللي بان ف التلفاز', scanT: 'سكاني الكود ديال التلفاز', orCode: 'ولا كتب الكود اللي تحت الـ QR', link: 'ربط', linked: 'تربط التلفاز', bad: 'الكود غالط ولا سالا', tvs: 'التلفازات المربوطة', remove: 'حيّد', noCam: 'ماقدرناش نحلو الكاميرا، كتب الكود', qrT: 'دخل لـ RIVORA+ ف التلفاز', qrS: 'حل RIVORA+ ف التلفون ← الإعدادات ← ربط التلفاز، وسكاني هاد الكود', qrCode: 'ولا كتب هاد الكود', waiting: 'كنتسناو التلفون…', unlinked: 'تحيّد الربط ديال هاد التلفاز', tvName: 'تلفاز', needPlan: 'ربط التلفاز خاصو خطة' },
  ar: { linkTv: 'ربط التلفاز', linkTvSub: 'امسح الرمز الظاهر على التلفاز', scanT: 'امسح رمز التلفاز', orCode: 'أو اكتب الرمز الظاهر تحت الـ QR', link: 'ربط', linked: 'تم ربط التلفاز', bad: 'الرمز خاطئ أو منتهٍ', tvs: 'التلفازات المربوطة', remove: 'إزالة', noCam: 'تعذّر فتح الكاميرا، اكتب الرمز', qrT: 'سجّل الدخول إلى RIVORA+ على التلفاز', qrS: 'افتح RIVORA+ على الهاتف ← الإعدادات ← ربط التلفاز، ثم امسح هذا الرمز', qrCode: 'أو اكتب هذا الرمز', waiting: 'في انتظار الهاتف…', unlinked: 'أُزيل ربط هذا التلفاز', tvName: 'تلفاز', needPlan: 'ربط التلفاز يتطلب خطة' },
  fr: { linkTv: 'Connecter une TV', linkTvSub: 'Scannez le code affiché sur la TV', scanT: 'Scannez le code de la TV', orCode: 'ou tapez le code sous le QR', link: 'Connecter', linked: 'TV connectée', bad: 'Code invalide ou expiré', tvs: 'TV connectées', remove: 'Retirer', noCam: 'Caméra indisponible, tapez le code', qrT: 'Connectez-vous à RIVORA+ sur la TV', qrS: 'Ouvrez RIVORA+ sur le téléphone → Réglages → Connecter une TV, puis scannez ce code', qrCode: 'ou tapez ce code', waiting: 'En attente du téléphone…', unlinked: 'Cette TV a été déconnectée', tvName: 'TV', needPlan: 'Connecter une TV nécessite un abonnement' },
  en: { linkTv: 'Link a TV', linkTvSub: 'Scan the code shown on the TV', scanT: 'Scan the TV code', orCode: 'or type the code under the QR', link: 'Link', linked: 'TV linked', bad: 'Wrong or expired code', tvs: 'Linked TVs', remove: 'Remove', noCam: "Can't open the camera, type the code", qrT: 'Sign in to RIVORA+ on your TV', qrS: 'Open RIVORA+ on your phone → Settings → Link a TV, then scan this code', qrCode: 'or type this code', waiting: 'Waiting for your phone…', unlinked: 'This TV was unlinked', tvName: 'TV', needPlan: 'Linking a TV needs a plan' },
  es: { linkTv: 'Vincular una TV', linkTvSub: 'Escanea el código que aparece en la TV', scanT: 'Escanea el código de la TV', orCode: 'o escribe el código bajo el QR', link: 'Vincular', linked: 'TV vinculada', bad: 'Código incorrecto o caducado', tvs: 'TV vinculadas', remove: 'Quitar', noCam: 'No se pudo abrir la cámara, escribe el código', qrT: 'Inicia sesión en RIVORA+ en tu TV', qrS: 'Abre RIVORA+ en el móvil → Ajustes → Vincular una TV y escanea este código', qrCode: 'o escribe este código', waiting: 'Esperando al móvil…', unlinked: 'Esta TV se ha desvinculado', tvName: 'TV', needPlan: 'Vincular una TV requiere un plan' },
  tr: { linkTv: 'TV bağla', linkTvSub: 'TV’de görünen kodu tara', scanT: 'TV kodunu tara', orCode: 'ya da QR’ın altındaki kodu yaz', link: 'Bağla', linked: 'TV bağlandı', bad: 'Kod yanlış ya da süresi dolmuş', tvs: 'Bağlı TV’ler', remove: 'Kaldır', noCam: 'Kamera açılamadı, kodu yaz', qrT: 'TV’de RIVORA+’a giriş yap', qrS: 'Telefonda RIVORA+ → Ayarlar → TV bağla, sonra bu kodu tara', qrCode: 'ya da bu kodu yaz', waiting: 'Telefon bekleniyor…', unlinked: 'Bu TV’nin bağlantısı kaldırıldı', tvName: 'TV', needPlan: 'TV bağlamak için plan gerekir' },
  de: { linkTv: 'Fernseher verbinden', linkTvSub: 'Scanne den Code auf dem Fernseher', scanT: 'TV-Code scannen', orCode: 'oder gib den Code unter dem QR ein', link: 'Verbinden', linked: 'Fernseher verbunden', bad: 'Code falsch oder abgelaufen', tvs: 'Verbundene Fernseher', remove: 'Entfernen', noCam: 'Kamera nicht verfügbar, gib den Code ein', qrT: 'Bei RIVORA+ auf dem Fernseher anmelden', qrS: 'Öffne RIVORA+ auf dem Handy → Einstellungen → Fernseher verbinden und scanne diesen Code', qrCode: 'oder gib diesen Code ein', waiting: 'Warte auf das Handy…', unlinked: 'Dieser Fernseher wurde getrennt', tvName: 'Fernseher', needPlan: 'Für einen Fernseher brauchst du ein Abo' }
};
const tx = (k, ...a) => { let s = (TX[RV.LANG] || TX.en)[k] ?? TX.en[k] ?? k; a.forEach((v, i) => { s = s.split('{' + i + '}').join(v); }); return s; };
const e2 = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const q = (s, r = document) => r.querySelector(s), qa = (s, r = document) => [...r.querySelectorAll(s)];
const ts = () => firebase.firestore.FieldValue.serverTimestamp();
const TVI = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4.5" width="19" height="13" rx="2.5"/><path d="M8 21h8M12 17.5V21"/></svg>';
const genCode = () => Array.from({ length: 6 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.random() * 32 | 0]).join('');
const loadQR = () => RV.loadScript('lib/qrcode.js');
const loadJsQR = () => RV.loadScript('lib/jsQR.js');

window.RVH = window.RVH || {};

/* =================== TV side =================== */
if (TV) {
  document.documentElement.classList.add('tv'); document.body.classList.add('tv');
  let linkUnsub = null;
  // no account on the TV: sign in anonymously, then link through the phone
  window.RVH.noUser = () => { if (FB.ready) FB.auth.signInAnonymously().catch(() => RV.showAuth('login')); return false; };
  window.RVH.authUser = async u => {
    if (!u.isAnonymous) return false;              // a real account typed on the TV: normal flow
    const L = RV.store.get('tvLink', null);
    if (L && L.tv === u.uid && L.owner) {
      try {
        const d = await FB.db.doc('users/' + L.owner).get();
        if (d.exists && (d.data().tvs || []).includes(u.uid)) { await RV.pullAccount({ uid: L.owner, email: L.email || '', displayName: L.name || '' }); RV.afterAuth(); return true; }
      } catch (e) {}
      RV.store.set('tvLink', null); RV.toast(tx('unlinked'));
    }
    showQR(u.uid); return true;
  };
  async function showQR(uid) {
    if (linkUnsub) { linkUnsub(); linkUnsub = null; }
    let code = genCode();
    try { await FB.db.doc('tvlinks/' + code).set({ tv: uid, created: ts(), owner: null }); } catch (e) { code = ''; }
    RV.openGate(`<div class="gwrap tvq"><div class="gbrand">${RV.BRAND}</div>
      <div class="tvq-row"><div class="tvq-qr" id="tvqr"></div><div class="tvq-tx"><h1>${e2(tx('qrT'))}</h1><p>${e2(tx('qrS'))}</p><small>${e2(tx('qrCode'))}</small><div class="tvq-code" dir="ltr">${e2(code.replace(/(...)(...)/, '$1 $2'))}</div><div class="tvq-wait"><i></i>${e2(tx('waiting'))}</div></div></div></div>`);
    try { await loadQR(); const qr = window.qrcode(0, 'M'); qr.addData('RIVORA-TV:' + code); qr.make(); q('#tvqr').innerHTML = qr.createSvgTag({ cellSize: 6, margin: 2, scalable: true }); } catch (e) {}
    if (!code) { const retry = document.createElement('button'); retry.className='btn'; retry.textContent=['dar','ar'].includes(RV.LANG)?'عاود المحاولة':'Retry'; retry.onclick=()=>showQR(uid); q('.tvq-wait').replaceWith(retry); q('#tvqr').hidden=true; return; }
    linkUnsub = FB.db.doc('tvlinks/' + code).onSnapshot(async s => {
      const d = s.data(); if (!d || !d.owner) return;
      linkUnsub(); linkUnsub = null;
      RV.store.set('tvLink', { tv: uid, owner: d.owner, email: d.email || '', name: d.name || '' });
      await RV.pullAccount({ uid: d.owner, email: d.email || '', displayName: d.name || '' });
      RV.closeGate(); RV.afterAuth();
      FB.db.doc('tvlinks/' + code).delete().catch(() => {});
    });
    setTimeout(() => { if (linkUnsub && q('#tvqr')) showQR(uid); }, 10 * 60000);   // fresh code every 10 minutes
  }
  // the sign-in form never shows on the TV: replace it with the QR screen
  new MutationObserver(() => { if (q('#authf') && FB.ready) { const u = FB.auth.currentUser; if (u && u.isAnonymous) showQR(u.uid); else FB.auth.signInAnonymously().catch(() => {}); } }).observe(document.body, { childList: true, subtree: true });
  // signing out on the TV unlinks it
  const origSignOut = RV.signOut;
  window.RVTV = { unlink: () => { RV.store.set('tvLink', null); origSignOut(); } };

  /* ---------- D-pad navigation ---------- */
  const focusable = 'summary,a[href],button,input,select,textarea,[tabindex]:not([tabindex="-1"])';
  const visible = el => el && !el.disabled && !el.closest('[hidden],[inert],.src.dis,#player.idle .pui') &&
    el.getClientRects().length && getComputedStyle(el).visibility === 'visible' && getComputedStyle(el).pointerEvents !== 'none';
  function scope() {
    const overlay = q('#rv-start-error,.rx-block,.rx-pop.in,.rpp-match.in') || q('#layer.open .box') || q('#gate.on');
    if (overlay) return overlay;
    if (P.open && !P.mini) return q('#perr:not([hidden]),#pkeys:not([hidden]),#pdrw.in,#pmenu:not([hidden]),#pask:not([hidden])') || P.el;
    return document;
  }
  const remembered = new WeakMap();
  function focus(el) {
    if (!el) return;
    el.focus({preventScroll:true});
    el.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
  }
  const first = root => {
    const prev = remembered.get(root);
    if (prev && root.contains(prev) && visible(prev)) return prev;
    if (root === P.el) return visible(q('#pbig')) ? q('#pbig') : q('#ppp');
    return qa(focusable,root===document?q('#view'):root).find(visible) || qa(focusable,root).find(visible);
  };
  document.addEventListener('focusin',e=>{
    const r=scope();
    if(r.contains(e.target)) remembered.set(r,e.target);
  });
  let last;
  function sync(){
    const r=scope(), a=document.activeElement;
    if (r===P.el && P.el.classList.contains('idle')) {if(P.el.contains(a)) a.blur();last=r;return;}
    if (last!==r || !r.contains(a) || a===document.body || !visible(a)) {
      last=r;
      if(!a.matches('input,textarea') || !r.contains(a)) focus(first(r));
    }
  }
  let pending=false;
  new MutationObserver(()=>{
    if(pending)return;
    pending=true;
    requestAnimationFrame(()=>{pending=false;sync()});
  }).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden','class','disabled']});
  sync();
  addEventListener('hashchange',()=>requestAnimationFrame(()=>{
    if(scope()===document && !document.activeElement.matches('input,textarea')){
      remembered.delete(document); focus(first(document));
    }
  }));
  function move(k,r) {
    const cur=document.activeElement;
    if(cur===document.body || !r.contains(cur) || !visible(cur)) return focus(first(r));
    const h=k==='ArrowLeft'||k==='ArrowRight', sign=(k==='ArrowLeft'||k==='ArrowUp')?-1:1;
    const box=el=>(el.closest('label.srow')||el).getBoundingClientRect();
    const a=box(cur), side=cur.closest('#side');
    let best, score=Infinity;
    for(const el of qa(focusable,r)){
      if(el===cur || !visible(el))continue;
      const b=box(el), other=el.closest('#side');
      if(!h && side!==other)continue;
      if(!h && (b.right<0 || b.left>innerWidth))continue;
      if(!h && innerWidth>940 && cur.closest('.pref-layout') && cur.closest('section')!==el.closest('section'))continue;
      if(h && side!==other && ((!!other)===(sign===(document.dir==='rtl'?-1:1))))continue;
      const dx=(b.left+b.right-a.left-a.right)/2,dy=(b.top+b.bottom-a.top-a.bottom)/2;
      const dist=sign*(h?dx:dy);
      if(dist<3)continue;
      const cross=Math.abs(h?dy:dx);
      const gap=h?Math.max(b.top-a.bottom,a.top-b.bottom,0):Math.max(b.left-a.right,a.left-b.right,0);
      const cost=dist+cross*.45+gap*5+(gap>0?160:0);
      if(cost<score){score=cost;best=el;}
    }
    focus(best);
  }
  window.rvTvBack=()=>{
    if(q('#splash:not(.out)')){window.skipIntro();return true;}
    const x=q('.rx-pop.in [data-rxx],.rx-pop.in .rx-dim');
    if(x){x.click();return true;}
    if(q('#layer.open'))return false;
    if(P.open && !P.mini){
      const menu=q('#pkeys:not([hidden]),#pmenu:not([hidden])');
      if(menu){menu.hidden=true; RV.poke();return true;}
      if(q('#pdrw.in')){RV.closeDrawer();RV.poke();return true;}
    }
    return false;
  };
  addEventListener('keydown',e=>{
    const k=e.key,a=document.activeElement, r=scope(), arrow=/^Arrow(Left|Right|Up|Down)$/.test(k);
    const ok=k==='Enter'||k==='Select'||e.keyCode===23;
    const consume=()=>{e.preventDefault(); e.stopImmediatePropagation();};
    if (q('#splash:not(.out)') && (ok||arrow)){consume();window.skipIntro();return;}
    if(a.matches('input:not([type=range]),textarea') && (ok||k==='ArrowLeft'||k==='ArrowRight'||k==='Backspace'))return;
    if(['Escape','GoBack','BrowserBack','Backspace'].includes(k)){
      consume(); if(!e.repeat && !window.rvTvBack())history.back();return;
    }
    if(r===P.el){
      const idle=P.el.classList.contains('idle'), v=RV.V;
      if(k.startsWith('Media')||k===' '){
        consume();RV.poke();if(!v)return;
        if(k==='MediaFastForward'||k==='MediaRewind')v.currentTime=Math.max(0,v.currentTime+(k==='MediaFastForward'?30:-30));
        else if(k==='MediaPlay')v.play().catch(()=>{});
        else if(k==='MediaPause')v.pause();
        else if(k==='MediaPlayPause'||k===' ')q('#ppp').click();
        return;
      }
      if(ok||arrow){
        RV.poke();
        if(idle||!P.el.contains(a)){
          consume();
          if(k==='ArrowLeft'||k==='ArrowRight')q('[data-p='+(k==='ArrowLeft'?'b10':'f10')+']').click();
          focus(visible(q('#pbig'))?q('#pbig'):q('#ppp'));return;
        }
      }
    }
    if(arrow){
      if(a.matches('input[type=range]') && (k==='ArrowLeft'||k==='ArrowRight'))return;
      consume();move(k,r);
    }else if(ok && !a.matches('select')){
      consume(); if(e.repeat)return;
      if(a===document.body || !r.contains(a) || !visible(a))focus(first(r));else a.click();
    }
  },true);

}

/* =================== phone side: link a TV =================== */
async function linkCode(code) {
  code = (code || '').toUpperCase().replace(/^RIVORA-TV:/, '').replace(/[^A-Z0-9]/g, '');
  if (code.length < 6) throw new Error('bad');
  const ref = FB.db.doc('tvlinks/' + code);
  const d = await ref.get(); if (!d.exists || d.data().owner) throw new Error('bad');
  const tvUid = d.data().tv;
  await FB.db.doc('users/' + ACC.uid).set({ tvs: firebase.firestore.FieldValue.arrayUnion(tvUid), tvNames: { [tvUid]: { at: Date.now(), name: tx('tvName') } } }, { merge: true });
  await ref.update({ owner: ACC.uid, email: ACC.email || '', name: (RV.curProfile() || {}).name || '', linkedAt: ts() });
}
let stream = null;
function stopCam() { if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; } }
async function linkSheet() {
  if (RV.PLV() < 1) { RV.toast(tx('needPlan')); if (window.RVP) RVP.plansSheet(); return; }
  let tvs = []; try { const u = await FB.db.doc('users/' + ACC.uid).get(); tvs = (u.exists && u.data().tvs) || []; } catch (e) {}
  RV.sheet(`<div class="tvl"><div class="tvl-h"><h3>${TVI}${e2(tx('linkTv'))}</h3><button class="sq" data-close>${RV.I.x}</button></div>
    <div class="tvl-cam"><video id="tvcam" playsinline muted></video><div class="tvl-frame"></div><canvas id="tvcv" hidden></canvas><p id="tvcm">${e2(tx('scanT'))}</p></div>
    <form id="tvlf" class="tvl-f"><label>${e2(tx('orCode'))}</label><div><input dir="ltr" maxlength="7" placeholder="ABC123" autocapitalize="characters"><button class="btn w">${e2(tx('link'))}</button></div><small class="tvl-err"></small></form>
    ${tvs.length ? `<h4>${e2(tx('tvs'))}</h4><div class="tvl-list">${tvs.map((t, i) => `<div>${TVI}<span>${e2(tx('tvName'))} ${i + 1}</span><button class="btn g sm" data-tvrm="${e2(t)}">${e2(tx('remove'))}</button></div>`).join('')}</div>` : ''}</div>`, async box => {
    const done = async c => { try { await linkCode(c); stopCam(); RV.toast(tx('linked')); history.back(); } catch (e) { q('.tvl-err', box).textContent = tx('bad'); } };
    q('#tvlf', box).onsubmit = e => { e.preventDefault(); done(q('#tvlf input', box).value); };
    box.addEventListener('click', async e => { const b = e.target.closest('[data-tvrm]'); if (!b) return; try { await FB.db.doc('users/' + ACC.uid).update({ tvs: firebase.firestore.FieldValue.arrayRemove(b.dataset.tvrm) }); b.parentNode.remove(); } catch (x) {} });
    // camera scanner
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      const v = q('#tvcam', box); v.srcObject = stream; await v.play();
      const det = 'BarcodeDetector' in window ? new window.BarcodeDetector({ formats: ['qr_code'] }) : null;
      if (!det) await loadJsQR();
      const cv = q('#tvcv', box), ctx = cv.getContext('2d', { willReadFrequently: true });
      const tick = async () => {
        if (!stream || !box.isConnected) { stopCam(); return; }
        let txt = '';
        try {
          if (det) { const r = await det.detect(v); if (r[0]) txt = r[0].rawValue; }
          else if (v.videoWidth) { cv.width = 480; cv.height = Math.round(480 * v.videoHeight / v.videoWidth); ctx.drawImage(v, 0, 0, cv.width, cv.height); const r = window.jsQR(ctx.getImageData(0, 0, cv.width, cv.height).data, cv.width, cv.height); if (r) txt = r.data; }
        } catch (x) {}
        if (/^RIVORA-TV:/.test(txt)) { await done(txt); return; }
        if (/^RIVORA-PARTY:/.test(txt) && window.RVParty) { stopCam(); history.back(); RVParty.joinParty(txt.slice(13)); return; }
        setTimeout(tick, 250);
      };
      tick();
    } catch (e) { const m = q('#tvcm', box); if (m) m.textContent = tx('noCam'); q('.tvl-cam', box).classList.add('off'); }
  });
}
addEventListener('popstate', stopCam);
document.addEventListener('click', e => { if (e.target.closest('[data-tvlink]')) { e.preventDefault(); e.stopPropagation(); linkSheet(); } }, true);
function settingsRow() {
  if (TV || !ACC.uid) return;
  const anchor = q('#view .rp-set'); if (!anchor || q('.tvl-row')) return;
  const b = document.createElement('button'); b.className = 'tvl-row gl'; b.dataset.tvlink = '1';
  b.innerHTML = `<span class="tvl-si">${TVI}</span><span class="tvl-st"><b>${e2(tx('linkTv'))}</b><small>${e2(tx('linkTvSub'))}</small></span>`;
  anchor.after(b);
}
let sT = 0; new MutationObserver(() => { clearTimeout(sT); sT = setTimeout(settingsRow, 100); }).observe(document.body, { childList: true, subtree: true });
window.RVTVLink = { linkSheet, linkCode, isTV: TV };
})();

